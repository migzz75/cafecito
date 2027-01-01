/*
 * Revisión del mes: qué se ha podido quedar viejo. La ejecuta .github/workflows/revision-mensual.yml; también a mano:
 *   node scripts/revision.mjs        Escribe revision/informe.md. Solo toca src/data/cerradas.json, y ese cambio hay que aprobarlo.
 * Mira: lo que avisa la gente, webs propias de los locales (si hay scripts/webs-locales.json), fechas de los datos y retos con fecha.
 * Suma, si están, las tiendas de café (revisar-tiendas.mjs) y los límites gratis (limites.mjs), para que haya un solo aviso.
 * Lee una página por local, sin prisa, y respeta robots.txt. No usa Google Maps ni Instagram: no permiten lectura automática.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const UA = 'revision-enlaces/1.0', MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const CERRADO = /cerrad[oa]s? (definitiva|permanente)mente|cierre definitivo|hemos cerrado (para siempre|definitivamente|nuestras puertas)|cerramos (para siempre|definitivamente)|permanently closed|closed (permanently|for good)/i;

/** ¿Lo prohíbe robots.txt? Solo el grupo «*»; manda la regla más larga y, si empatan, la que permite */
export function prohibido(robots, ruta) {
  let mia = false, enCabecera = false; const reglas = [];
  for (const l of robots.split(/\r?\n/)) {
    const [, k, v] = l.replace(/#.*/, '').match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/) ?? [];
    if (!k) continue;
    if (/^user-agent$/i.test(k)) { mia = (enCabecera && mia) || v === '*'; enCabecera = true; continue; }
    enCabecera = false;
    if (mia && v && /^(dis)?allow$/i.test(k)) reglas.push([v, /^dis/i.test(k)]);
  }
  const vale = reglas.filter(([v]) => new RegExp('^' + v.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$')).test(ruta));
  return vale.sort((a, b) => b[0].length - a[0].length || a[1] - b[1])[0]?.[1] ?? false;
}
/** Meses desde «octubre de 2026»; null si no se entiende */
export function antiguedad(txt, hoy = new Date()) {
  const [, mes, anio] = txt?.match(/([a-zñ]+) de (\d{4})/i) ?? [], i = MESES.indexOf(mes?.toLowerCase());
  return i < 0 ? null : (hoy.getFullYear() - Number(anio)) * 12 + hoy.getMonth() - i;
}
/** Qué se propone quitar: dos personas dicen que ha cerrado, o una y además lo dice su web. El resto, solo se enseña */
export function proponer(avisos, webs, existe) {
  const cierres = new Map(avisos.filter(a => a.que === 'cerrado').map(a => [`${a.ciudad}/${a.sitio}`, Number(a.personas)])), suWeb = new Set(webs.filter(w => w.cerrado).map(w => w.id));
  return [...new Set([...cierres.keys(), ...suWeb])].filter(existe).map(id => ({ id, personas: cierres.get(id) ?? 0, web: suWeb.has(id) })).map(x => ({ ...x, quitar: x.personas >= 2 || (x.personas >= 1 && x.web) }));
}

const baja = async u => { const r = await fetch(u, { headers: { 'User-Agent': UA, 'Accept-Language': 'es' }, signal: AbortSignal.timeout(20_000) }); return { estado: r.status, txt: await r.text() }; };
async function mirar(id, u) {
  const { origin, pathname, search } = new URL(u);
  try {
    const robots = await baja(`${origin}/robots.txt`).then(r => r.estado === 200 && !/<html/i.test(r.txt) ? r.txt : '');
    if (prohibido(robots, pathname + search)) return null;
    const r = await baja(u);
    if ([404, 410].includes(r.estado)) return { id, u, nota: `su web responde ${r.estado}` };
    if (r.estado !== 200) return null;   // 403, 503…: no quiere lecturas automáticas o está ocupada; no dice nada del local
    const t = r.txt.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    return CERRADO.test(t) ? { id, u, cerrado: true, nota: 'su web habla de un cierre definitivo' } : null;
  } catch (e) { return e.cause?.code === 'ENOTFOUND' ? { id, u, nota: 'su web ya no existe' } : null; }
}
/** Otro revisor, si existe: lo que escriba entra en el informe aunque termine con error */
function otro(script, env = {}) {
  if (!existsSync(script)) return null;
  try { execFileSync(process.execPath, [script], { encoding: 'utf8', timeout: 300_000, env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] }); return null; }
  catch (e) { return String(e.stdout || e.message).trim(); }
}

export async function revisar({ url, clave, hoy = new Date() }) {
  const { createServer } = await import('vite');
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
  const { CIUDADES } = await vite.ssrLoadModule('/src/data/ciudades.ts'); await vite.close();
  const sitio = id => { const [c, s] = id.split('/'), x = CIUDADES[c]?.cafes.find(o => o.id === s); return x && { ...x, ciudad: CIUDADES[c].nombre }; };
  const nombre = id => { const x = sitio(id); return `[${x.nombre}, ${x.zona}](https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${x.nombre} ${x.direccion} ${x.ciudad}`)})`; };
  const partes = [], sin = [];

  let avisos = [];
  try {
    const r = await fetch(`${url}/rest/v1/rpc/avisos_sitio_resumen`, { method: 'POST', body: '{}', headers: { apikey: clave, 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(20_000) });
    if (!r.ok) throw new Error(String(r.status));
    avisos = (await r.json()).filter(a => sitio(`${a.ciudad}/${a.sitio}`));
  } catch (e) { sin.push(`avisos de la gente (${e.message})`); }

  const webs = [];
  if (existsSync('scripts/webs-locales.json')) {
    const cola = Object.entries(JSON.parse(readFileSync('scripts/webs-locales.json', 'utf8'))).filter(([id, u]) => sitio(id) && !/instagram|facebook|google|tiktok/.test(u));
    await Promise.all(Array.from({ length: 4 }, async () => { for (let x; (x = cola.shift());) { const r = await mirar(...x); if (r) webs.push(r); } }));
  } else sin.push('webs de los locales (no está scripts/webs-locales.json)');

  const cierres = proponer(avisos, webs, sitio), quitar = cierres.filter(c => c.quitar), dudas = cierres.filter(c => !c.quitar);
  const linea = c => `- [ ] ${nombre(c.id)}: ${[c.personas && `${c.personas} ${c.personas === 1 ? 'persona avisa' : 'personas avisan'} de que ha cerrado`, c.web && 'su web habla de un cierre'].filter(Boolean).join(' y ')}`;
  if (quitar.length) partes.push('## Parece que han cerrado', 'Aprobar este cambio las quita de la app. Si alguna sigue abierta, borra su línea de `src/data/cerradas.json` antes. Cada nombre lleva a Google Maps.', ...quitar.map(linea));
  if (dudas.length) partes.push('## Por comprobar: no se quitan', ...dudas.map(linea));
  const rotas = webs.filter(w => !w.cerrado);
  if (rotas.length) partes.push('## Webs que ya no van', ...rotas.map(w => `- [ ] ${nombre(w.id)}: ${w.nota}`));
  const cambios = avisos.filter(a => a.que !== 'cerrado');
  if (cambios.length) partes.push('## La gente dice que algo ha cambiado', ...cambios.map(a => `- [ ] ${nombre(`${a.ciudad}/${a.sitio}`)}: ${a.que === 'horario' ? 'el horario' : 'otra cosa'} (${a.personas})`));

  const viejas = Object.values(CIUDADES).map(c => ({ c, m: antiguedad(c.actualizado, hoy) })).filter(x => x.m === null || x.m >= 9).sort((a, b) => (b.m ?? 99) - (a.m ?? 99));
  if (viejas.length) partes.push('## Ciudades que llevan nueve meses o más sin repaso', `${viejas.length} en total. Toca repasar primero, por tamaño: ${viejas.sort((a, b) => b.c.cafes.length - a.c.cafes.length).slice(0, 8).map(x => `${x.c.nombre} (${x.m ?? '¿?'} meses)`).join(', ')}.`);
  const precios = Object.values(CIUDADES).flatMap(c => c.cafes.filter(x => antiguedad(x.precioVisto, hoy) >= 24)).length;
  if (precios) partes.push('## Precios de hace dos años o más', `${precios} precios ya no son de fiar.`);
  const ultimo = [...readFileSync('supabase/retos.sql', 'utf8').matchAll(/'(\d{4}-\d\d-\d\d)', '(\d{4}-\d\d-\d\d)'\)/g)].map(x => x[2]).sort().at(-1);
  if (ultimo && (Date.parse(ultimo) - hoy) / 864e5 < 60) partes.push('## Retos con fecha', `El último programado termina el ${ultimo}. Faltan los del año siguiente (supabase/retos.sql).`);
  const tiendas = otro('scripts/revisar-tiendas.mjs'), limites = otro('scripts/limites.mjs', { URL_SUPABASE: url, CLAVE: clave });
  if (tiendas) partes.push('## Tiendas de café', '```', tiendas, '```');
  if (limites) partes.push('## Límites gratis', limites);
  return { quitar: quitar.map(c => c.id), informe: partes.length ? [...partes, sin.length ? `\n_No se ha podido mirar: ${sin.join('; ')}._` : ''].join('\n\n') : '', sin };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = await revisar({ url: process.env.URL_SUPABASE, clave: process.env.CLAVE });
  if (r.quitar.length) {
    const ya = JSON.parse(readFileSync('src/data/cerradas.json', 'utf8'));
    for (const id of r.quitar) { const [c, s] = id.split('/'); (ya[c] ??= []).push(s); }
    writeFileSync('src/data/cerradas.json', JSON.stringify(ya, null, 2) + '\n');
  }
  mkdirSync('revision', { recursive: true }); writeFileSync('revision/informe.md', r.informe);
  console.log(r.informe || 'Nada que revisar este mes.'); if (!r.informe && r.sin.length) console.log('Sin mirar:', r.sin.join('; '));
}
