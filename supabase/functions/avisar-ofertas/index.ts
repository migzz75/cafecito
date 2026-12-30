// Cafecito · envía los avisos de ofertas. La llama cada día el reloj de la base de datos (supabase/avisos-hora.sql).
// Desplegar SIN «Verify JWT»: se protege con la clave de avisos_config, que solo conoce la base de datos.
// Web: estándar Web Push (RFC 8291 y 8292), con claves que crea ella misma la primera vez. APK: solo si existe el secreto FCM_CUENTA_SERVICIO.
declare const Deno: { env: { get(k: string): string | undefined }; serve(f: (r: Request) => Promise<Response>): void };
type Bytes = Uint8Array<ArrayBuffer>;
interface Aviso { token: string; plataforma: 'web' | 'android'; p256dh: string; auth: string; titulo: string; texto: string }
const WEB = 'https://migzz75.github.io/cafecito/';
const te = new TextEncoder();
const b64 = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b as ArrayBuffer))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const de64 = (s: string): Bytes => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const une = (...p: Uint8Array[]): Bytes => { const r = new Uint8Array(p.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of p) { r.set(x, i); i += x.length; } return r; };
const EC = { name: 'ECDSA', namedCurve: 'P-256' }, DH = { name: 'ECDH', namedCurve: 'P-256' };

async function hkdf(sal: Bytes, clave: Bytes, info: Uint8Array, n: number): Promise<Bytes> {
  const k = await crypto.subtle.importKey('raw', clave, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: sal, info: une(info) }, k, n * 8));
}
export async function cifrar(texto: string, p256dh: string, auth: string): Promise<Bytes> {
  const suya = de64(p256dh), sal = crypto.getRandomValues(new Uint8Array(16));
  const mia = await crypto.subtle.generateKey(DH, true, ['deriveBits']) as CryptoKeyPair;
  const publica = new Uint8Array(await crypto.subtle.exportKey('raw', mia.publicKey));
  const comun = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', suya, DH, false, []) }, mia.privateKey, 256));
  const ikm = await hkdf(de64(auth), comun, une(te.encode('WebPush: info\0'), suya, publica), 32);
  const cek = await hkdf(sal, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16), nonce = await hkdf(sal, ikm, te.encode('Content-Encoding: nonce\0'), 12);
  const k = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, k, une(te.encode(texto), new Uint8Array([2]))));
  return une(sal, new Uint8Array([0, 0, 16, 0, 65]), publica, c);
}
export async function firmar(cab: object, datos: object, clave: CryptoKey, alg: AlgorithmIdentifier | EcdsaParams): Promise<string> {
  const t = `${b64(te.encode(JSON.stringify(cab)))}.${b64(te.encode(JSON.stringify(datos)))}`;
  return `${t}.${b64(await crypto.subtle.sign(alg, clave, te.encode(t)))}`;
}
export async function crearVapid() {
  const k = await crypto.subtle.generateKey(EC, true, ['sign', 'verify']) as CryptoKeyPair;
  return { vapid: await crypto.subtle.exportKey('jwk', k.privateKey), publica: b64(await crypto.subtle.exportKey('raw', k.publicKey)) };
}
export async function enviarWeb(a: Aviso, vapid: JsonWebKey, publica: string): Promise<number> {
  const clave = await crypto.subtle.importKey('jwk', vapid, EC, false, ['sign']);
  const jwt = await firmar({ typ: 'JWT', alg: 'ES256' }, { aud: new URL(a.token).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: WEB }, clave, { name: 'ECDSA', hash: 'SHA-256' });
  const r = await fetch(a.token, { method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10_000), body: await cifrar(JSON.stringify({ titulo: a.titulo, texto: a.texto, url: WEB }), a.p256dh, a.auth),
    headers: { Authorization: `vapid t=${jwt}, k=${publica}`, 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '43200' } });
  return r.status;
}
interface Cuenta { client_email: string; private_key: string; project_id: string }
async function accesoGoogle(c: Cuenta): Promise<string> {
  const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, ya = Math.floor(Date.now() / 1000);
  const k = await crypto.subtle.importKey('pkcs8', de64(c.private_key.replace(/-----[^-]+-----|\s/g, '')), alg, false, ['sign']);
  const jwt = await firmar({ alg: 'RS256', typ: 'JWT' }, { iss: c.client_email, scope: 'https://www.googleapis.com/auth/firebase.messaging', aud: 'https://oauth2.googleapis.com/token', iat: ya, exp: ya + 3600 }, k, alg);
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }) });
  if (!r.ok) throw new Error('Google no acepta la cuenta de servicio');
  return (await r.json()).access_token;
}

const PROYECTO = { client_email: 'firebase-adminsdk-fbsvc@named-aspect-517410-v6.iam.gserviceaccount.com', project_id: 'named-aspect-517410-v6' };
/** Una clave mal pegada no puede dejar sin avisos a la web: se sigue sin Android y se dice qué falla, nunca el contenido */
export function leerCuenta(t: string | undefined): [Cuenta | null, string] {
  if (!t?.trim()) return [null, 'sin clave'];
  // También vale solo el campo «private_key», tal cual sale en el archivo: lo demás no es secreto
  const pem = t.trim().startsWith('{') ? null : t.replace(/\\n/g, '\n').match(/-----BEGIN PRIVATE KEY-----[A-Za-z0-9+/=\s]+-----END PRIVATE KEY-----/);
  if (pem) return [{ ...PROYECTO, private_key: pem[0] }, 'bien'];
  let c: Cuenta;
  try { c = JSON.parse(t.trim()); } catch { return [null, `la clave no es un JSON completo (${t.trim().length} letras, ${t.trim().startsWith('{') ? 'empieza bien' : 'no empieza por {'}, ${t.trim().endsWith('}') ? 'acaba bien' : 'no acaba en }'})`]; }
  const faltan = (['client_email', 'private_key', 'project_id'] as const).filter(k => typeof c?.[k] !== 'string');
  return faltan.length ? [null, `a la clave le falta ${faltan.join(', ')}`] : [c, 'bien'];
}

export async function atender(req: Request): Promise<Response> {
  const base = Deno.env.get('SUPABASE_URL')!, sr = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? Object.values(JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}') as Record<string, string>)[0];
  const api = async (ruta: string, method = 'GET', body?: unknown) => {
    const r = await fetch(`${base}/rest/v1/${ruta}`, { method, body: body === undefined ? undefined : JSON.stringify(body), headers: { apikey: sr, Authorization: `Bearer ${sr}`, 'Content-Type': 'application/json' } });
    if (!r.ok) throw new Error(`${ruta.split('?')[0]}: ${r.status}`);
    const t = await r.text(); return t ? JSON.parse(t) : null;
  };
  let [c] = await api('avisos_config?select=clave,vapid,publica,android');
  if (!c || req.headers.get('x-clave') !== c.clave) return new Response('No autorizado', { status: 401 });
  let [fcm, android] = leerCuenta(Deno.env.get('FCM_CUENTA_SERVICIO')), acceso = '';
  if (fcm) try { acceso = await accesoGoogle(fcm); } catch { fcm = null; android = 'Google no acepta la clave'; }
  if (!c.vapid || c.android !== !!fcm) {
    const cambio = { ...(c.vapid ? {} : await crearVapid()), android: !!fcm };
    await api('avisos_config?id=eq.true', 'PATCH', cambio); c = { ...c, ...cambio };
  }
  const avisos: Aviso[] = await api('rpc/tomar_avisos', 'POST', { p_android: !!fcm });
  let enviados = 0; const fuera: string[] = [];
  const uno = async (a: Aviso) => {
    const st = a.plataforma === 'web' ? await enviarWeb(a, c.vapid, c.publica)
      : (await fetch(`https://fcm.googleapis.com/v1/projects/${fcm!.project_id}/messages:send`, { method: 'POST', headers: { Authorization: `Bearer ${acceso}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: { token: a.token, notification: { title: a.titulo, body: a.texto } } }) })).status;
    if (st >= 200 && st < 300) enviados++; else if (st === 404 || st === 410) fuera.push(a.token); // desinstalado o permiso retirado
  };
  for (let i = 0; i < avisos.length; i += 20) await Promise.allSettled(avisos.slice(i, i + 20).map(uno));
  for (const t of new Set(fuera)) await api(`dispositivos?token=eq.${encodeURIComponent(t)}`, 'DELETE');
  return Response.json({ pendientes: avisos.length, enviados, borrados: fuera.length, android });
}
if (typeof Deno !== 'undefined') Deno.serve(atender);
