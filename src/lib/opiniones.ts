import { METODOS, ORIGENES, SABORES, type Metodo, type MiCata, type Molino, type Origen, type Sabor } from '../data/catas';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { Capacitor } from '@capacitor/core';
import { abrirGoogleEnMovil } from './googleMovil';
import { hayGoogleNativo, tokenGoogleNativo } from './googleNativo';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './supabase-config';
import type { TagId } from '../data/tipos';
import { TAGS } from '../data/etiquetas';
import type { QueAviso } from './avisar';

/* ---------- Qué se puntúa ---------- */
export type Dimension = 'general' | 'cafe' | 'trabajar' | 'trato' | 'insta' | 'roll' | 'matcha';

export const DIMENSIONES: { id: Dimension; label: string; pregunta: string; opcional: boolean; soloSi?: TagId }[] = [
  { id: 'general', label: 'General', pregunta: '¿Qué tal en general?', opcional: false },
  { id: 'cafe', label: 'Café', pregunta: '¿Qué tal el café?', opcional: true },
  { id: 'trabajar', label: 'Para currar', pregunta: '¿Se puede ir a trabajar? (wifi, enchufes, calma)', opcional: true },
  { id: 'trato', label: 'Barista y trato', pregunta: '¿Qué tal el barista y el trato?', opcional: true },
  { id: 'insta', label: 'Aesthetic', pregunta: '¿Es instagrameable?', opcional: true },
  { id: 'roll', label: 'Cinnamon roll', pregunta: '¿Y el cinnamon roll?', opcional: true, soloSi: 'canela' },
  { id: 'matcha', label: 'Matcha', pregunta: '¿Y el matcha?', opcional: true, soloSi: 'matcha' },
];
const DIMS: Dimension[] = DIMENSIONES.map(d => d.id);

export type Valoracion = { general: number } & Partial<Record<Exclude<Dimension, 'general'>, number | null>> & { precio?: number | null };

export interface Resumen {
  votos: number;
  notas: Partial<Record<Dimension, number>>;
  precios: number;
  precioMediano: number | null;
  portada: string | null;
  /** Etiquetas que ha marcado la gente y cuántas personas */
  etiquetas: Partial<Record<TagId, number>>;
}

/** `mini`: la misma foto en pequeño, para listas y galerías (en las antiguas, la grande) */
export interface Foto { id: string; url: string; mini: string; mia: boolean; votos: number; votada: boolean }

/** Sitio que añade la gente (en la app se convierte en Cafe). */
export interface SitioGente {
  id: string;
  nombre: string;
  zona: string;
  direccion: string;
  ll: [number, number];
  precio: number | null;
  tags: TagId[];
  descripcion: string;
  /** Usuario de Instagram, sin @ */
  instagram: string;
  mio: boolean;
}
export type NuevoSitio = Omit<SitioGente, 'id' | 'mio'>;

/** Cuenta con la que se ha entrado. Sin cuenta de Google se sigue siendo anónimo. */
export interface MiVisita { ciudad: string; cafe: string; dia: string }
export interface MiValoracion { ciudad: string; cafe: string; dia: string; general: number }
export interface MisPuntos { puntos: number; valoraciones: number; visitas: number; retos: number;
  /** Cuánto llevas de cada reto, por su id */
  avances?: Record<string, number> }

/** Un reto (tabla retos_defs). Con «hasta» es especial: solo dura unos días */
export interface Reto {
  id: string; orden: number; titulo: string; pista: string; meta: number; premio: number; desde: string | null; hasta: string | null;
  medida: 'valorar' | 'precio' | 'visitar' | 'temprano' | 'catas' | 'espresso' | 'origenes' | 'metodos' | 'ciudades' | 'fotos' | 'estrenar' | 'rolls' | 'matchas';
}

export interface Cuenta {
  id: string;
  google: boolean;
  nombre: string | null;
  foto: string | null;
}

/** `lugar`: la ciudad, para distinguirlos. El id «propio» es «Lo tuestan ellos» */
export interface Tostador { id: string; nombre: string; lugar: string | null }
let tostadores: Tostador[] | null = null;

export interface Backend {
  /** true si se comparte con todos (Supabase); false en el modo local de pruebas */
  remoto: boolean;
  cuenta(): Promise<Cuenta | null>;
  /** Avisa cuando se entra o se sale. Devuelve la función para dejar de escuchar. */
  alCambiarCuenta(cb: () => void): () => void;
  /** Lleva a Google. Si eras anónimo, tus valoraciones y fotos pasan a tu cuenta. */
  /** true si ya se ha entrado (acceso nativo); false si se ha abierto Google y la vuelta llega después */
  entrarGoogle(): Promise<boolean>;
  /** Al volver de Google (en el APK, con el enlace de vuelta): cierra la sesión pendiente y resuelve los casos raros. Devuelve un aviso para enseñar, o null. */
  vueltaDeGoogle(enlace?: string): Promise<string | null>;
  salir(): Promise<void>;
  resumen(ciudad: string): Promise<Record<string, Resumen>>;
  /** Lo que ya habías puesto. Falla si no se puede leer: dar por hecho que no hay nada haría que guardar lo pisara. `sinCuenta`: aún no se sabe */
  mia(cafeId: string): Promise<{ v: Valoracion | null; tags: TagId[]; sinCuenta?: boolean }>;
  guardar(cafeId: string, ciudad: string, v: Valoracion, tags: TagId[]): Promise<void>;
  fotos(cafeId: string): Promise<Foto[]>;
  subirFoto(cafeId: string, ciudad: string, imagen: Blob): Promise<void>;
  denunciar(fotoId: string): Promise<void>;
  /** Votar (o quitar el voto) a la mejor foto: la más votada es la portada */
  votarFoto(fotoId: string, votar: boolean): Promise<void>;
  sitios(ciudad: string): Promise<SitioGente[]>;
  proponerSitio(ciudad: string, s: NuevoSitio): Promise<void>;
  borrarSitio(id: string): Promise<void>;
  denunciarSitio(id: string): Promise<void>;
  /** «Ha cerrado», «el horario no es ese»… (supabase/propuestas/avisos-sitio.sql) */
  avisarSitio(ciudad: string, sitio: string, que: QueAviso): Promise<void>;
  /** Guarda el token de notificaciones de este móvil (FCM) para poder avisarle */
  /** «ciudad»: de cuál quiere ofertas; null deja la que hubiera */
  guardarDispositivo(token: string, plataforma: 'android' | 'web', ciudad: string | null, claves?: { p256dh: string; auth: string }): Promise<void>;
  quitarAviso(token: string): Promise<void>;
  avisosDisponibles(): Promise<{ web: string | null; android: boolean } | null>;
  recordatorios(): Promise<string[]>;
  recordar(oferta: string, si: boolean): Promise<void>;
  /** Ofertas en marcha (supabase/portal.sql). Sin cuenta, el servidor no manda el texto */
  ofertas(ciudad: string): Promise<OfertaPublica[]>;
  /* Puntos de cafetero (supabase/puntos.sql). Si el servidor aún no los tiene, null o 0: la app sigue igual, sin puntos */
  misVisitas(): Promise<MiVisita[] | null>;
  /** Cuántas eran nuevas */
  apuntarVisitas(v: MiVisita[]): Promise<number>;
  /** true si se acaba de completar */
  completarReto(ciudad: string, tema: string, cafes: string[], delMes: boolean): Promise<boolean>;
  misPuntos(): Promise<MisPuntos | null>;
  /** Los del camino y los especiales que estén en marcha hoy */
  retos(): Promise<Reto[]>;
  misValoraciones(): Promise<MiValoracion[]>;
  borrarVisitas(): Promise<void>;
  /* Catas (supabase/catas.sql) */
  molinos(ciudad: string): Promise<Record<string, Molino>>;
  apuntarCata(ciudad: string, cafe: string, c: Pick<MiCata, 'origen' | 'metodo' | 'sabores'>, tostador: { id: string } | { propuesta: string } | null): Promise<{ nueva: boolean; primera: boolean; propuesto?: boolean }>;
  /** La lista de supabase/tostadores.sql; vacía si no se puede leer */
  tostadores(): Promise<Tostador[]>;
  misCatas(): Promise<MiCata[]>;
  borrarCata(id: string): Promise<void>;
}

export interface OfertaPublica {
  id: string; sitio: string; texto: string | null; condiciones: string | null; imagen: number | null;
  hasta: string; ambito: 'barrio' | 'ciudad'; primera: boolean; logo: string | null;
}

/** Enlace con el que Google vuelve al APK (declarado en AndroidManifest.xml y permitido en Supabase) */
export const VUELTA_APP = 'es.cafecito.app://login';

/** Evento que lanza el acceso a datos cuando hace falta entrar con Google para aportar */
export const PEDIR_CUENTA = 'cafecito:pedir-cuenta';

const esTag = (t: string): t is TagId => t in TAGS;
const vacio = (): Resumen => ({ votos: 0, notas: {}, precios: 0, precioMediano: null, portada: null, etiquetas: {} });

/* ---------- Fotos: se reducen y se vuelven a codificar en el móvil (quita también los datos GPS de la foto) ----------
 * Objetivo: unos 150-250 KB por foto, para que el almacenamiento y el tráfico gratis de Supabase duren.
 * Si con el tamaño y la calidad pedidos pasa de `maxBytes`, prueba con menos calidad y luego con menos lado. */
export async function comprimir(archivo: File, lado = 1280, calidad = 0.72, maxBytes = 250_000): Promise<Blob> {
  const bmp = await createImageBitmap(archivo).catch(() => { throw new Error('Tu móvil no puede leer esa foto. Prueba con otra o con una captura de pantalla.'); });
  const codificar = (l: number, q: number) => {
    const k = Math.min(1, l / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * k);
    canvas.height = Math.round(bmp.height * k);
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    return new Promise<Blob>((ok, mal) => canvas.toBlob(b => (b ? ok(b) : mal(new Error('No se pudo preparar la foto'))), 'image/jpeg', q));
  };
  try {
    let blob = await codificar(lado, calidad);
    for (const [l, q] of [[lado, 0.6], [Math.round(lado * 0.8), 0.6]] as const) {
      if (blob.size <= maxBytes) break;
      blob = await codificar(l, q);
    }
    return blob;
  } finally {
    bmp.close();
  }
}

/* Cada foto se sube dos veces: grande (…-m.jpg) y pequeña (…-mini.jpg). La terminación «-m» dice que tiene pequeña:
 * las fotos de antes no la tienen y se siguen viendo en grande. Las listas solo bajan la pequeña. */
export const rutaMini = (ruta: string) => ruta.replace(/-m\.jpg$/, '-mini.jpg');
/** Una foto nunca cambia: una semana sin volver a pedirla. No más, para que una foto borrada no siga guardada meses por ahí */
const GUARDAR_FOTO = String(7 * 24 * 3600);

/* ---------- Supabase ---------- */
/** Si el servidor no contesta, se corta y se avisa, en vez de quedarse en «Guardando…». Las fotos tienen más margen */
const conLimite: typeof fetch = (dir, op) => {
  if (!AbortSignal.timeout) return fetch(dir, op);
  const fin = AbortSignal.timeout(String(dir).includes('/storage/') ? 60_000 : 15_000);
  return fetch(dir, { ...op, signal: op?.signal && AbortSignal.any ? AbortSignal.any([op.signal, fin]) : op?.signal ?? fin });
};

function backendSupabase(url: string, clave: string): Backend {
  // PKCE: Google vuelve con ?code= y no pisa el #explorar de la navegación de la app
  const sb: SupabaseClient = createClient(url, clave, { auth: { persistSession: true, autoRefreshToken: true, flowType: 'pkce' }, global: { fetch: conLimite } });
  /** Google devuelve aquí: la misma página en la que se estaba (web publicada o localhost) */
  const volver = () => location.origin + location.pathname;

  /**
   * Abre Google para entrar (o para enlazar Google al usuario anónimo). En el APK, Google no deja
   * entrar dentro de la WebView: se abre en el navegador del sistema y vuelve con es.cafecito.app://login.
   */
  async function abrirGoogle(enlazar: boolean): Promise<boolean> {
    const nativo = Capacitor.isNativePlatform();
    const options = { redirectTo: nativo ? VUELTA_APP : volver(), skipBrowserRedirect: nativo };
    const r = enlazar
      ? await sb.auth.linkIdentity({ provider: 'google', options })
      : await sb.auth.signInWithOAuth({ provider: 'google', options });
    if (r.error) return false;
    const destino = r.data?.url;
    if (!destino) return false;
    if (nativo) await abrirGoogleEnMovil(destino);
    return true;
  }

  /**
   * Aportar (valorar, fotos, votos, denuncias, sitios) exige cuenta de Google: así no se puede votar con multicuentas.
   * Si no la hay, se pide a la app que abra el login (evento PEDIR_CUENTA) y la acción no sigue.
   */
  async function conCuenta(): Promise<string> {
    const u = (await sb.auth.getSession()).data.session?.user;
    if (u && !u.is_anonymous) return u.id;
    window.dispatchEvent(new CustomEvent(PEDIR_CUENTA));
    throw new Error('Entra con Google para valorar, subir fotos o proponer sitios.');
  }

  /** Usuario anónimo (solo para registrar el móvil para avisos): se crea la primera vez que hace falta. */
  async function yo(): Promise<string> {
    const { data } = await sb.auth.getSession();
    if (data.session) {
      const { data: u, error } = await sb.auth.getUser();
      if (!error && u.user) return u.user.id;
      await sb.auth.signOut({ scope: 'local' }); // sesión caducada o borrada: empezamos de nuevo
    }
    const { data: d, error } = await sb.auth.signInAnonymously();
    if (error || !d.user) throw new Error('No se pudo conectar. Prueba otra vez en un momento.');
    return d.user.id;
  }
  const uidActual = async () => (await sb.auth.getSession()).data.session?.user.id;
  const urlFoto = (ruta: string) => sb.storage.from('fotos').getPublicUrl(ruta).data.publicUrl;

  return {
    remoto: true,
    async cuenta() {
      const u = (await sb.auth.getSession()).data.session?.user;
      if (!u) return null;
      const m = u.user_metadata ?? {};
      return {
        id: u.id,
        google: (u.identities ?? []).some(i => i.provider === 'google'),
        nombre: m.full_name || m.name || null,
        foto: m.avatar_url || m.picture || null,
      };
    },
    alCambiarCuenta(cb) {
      const { data } = sb.auth.onAuthStateChange(() => { setTimeout(cb, 0); });
      return () => data.subscription.unsubscribe();
    },
    async entrarGoogle() {
      const u = (await sb.auth.getSession()).data.session?.user;
      // APK nuevo: ventana de cuentas de Google de Android, sin navegador ni dirección de Supabase
      if (hayGoogleNativo()) {
        const token = await tokenGoogleNativo();
        if (!token) throw new Error('Has cancelado la entrada con Google.');
        if (u?.is_anonymous) {
          const { error } = await sb.auth.linkIdentity({ provider: 'google', token });
          if (!error) return true;
          // Esa cuenta de Google ya estaba en Cafecito (p. ej. desde otro móvil): se entra en ella
          if (error.code !== 'identity_already_exists') throw new Error('No se pudo entrar con Google. Prueba otra vez.');
        }
        const { error } = await sb.auth.signInWithIdToken({ provider: 'google', token });
        if (error) throw new Error('No se pudo entrar con Google. Prueba otra vez.');
        return true;
      }
      // Anónimo: se le añade Google a su mismo usuario, así no pierde valoraciones, fotos ni sitios
      if (u?.is_anonymous && await abrirGoogle(true)) return false;
      if (!await abrirGoogle(false)) throw new Error('No se pudo abrir Google. Prueba otra vez.');
      return false;
    },
    async vueltaDeGoogle(enlace) {
      // Web: Google vuelve a esta misma página. APK: vuelve con el enlace es.cafecito.app://login
      const u = new URL(enlace ?? location.href);
      const q = new URLSearchParams(u.search);
      const h = new URLSearchParams(u.hash.slice(1));
      if (enlace && Capacitor.getPlatform() === 'ios') {
        void import('@capacitor/browser').then(({ Browser }) => Browser.close()).catch(() => {});
      }
      if (!enlace && (q.has('error') || h.has('error'))) {
        history.replaceState(null, '', location.pathname);
      }
      const codigo = q.get('error_code') || h.get('error_code');
      const error = codigo || q.get('error') || h.get('error');
      if (!error) {
        // En la web, supabase-js canjea el código de la URL; en el APK lo recibe Capacitor.
        if (!enlace) return null;
        const code = q.get('code') || h.get('code');
        if (!code) return 'Google volvió a Cafecito sin completar el acceso. Vuelve a intentarlo.';
        const { error: e } = await sb.auth.exchangeCodeForSession(code);
        if (e?.code === 'pkce_code_verifier_not_found' || e?.code === 'flow_state_not_found' || e?.code === 'flow_state_expired') {
          return 'No se pudo recuperar el intento de acceso. Inícialo otra vez desde Cafecito.';
        }
        return e ? 'Cafecito no pudo guardar la sesión de Google. Vuelve a intentarlo.' : null;
      }
      // Esa cuenta de Google ya estaba en Cafecito (p. ej. desde otro móvil): se entra en ella
      if (codigo === 'identity_already_exists') {
        return await abrirGoogle(false) ? null : 'No se pudo volver a abrir Google. Vuelve a intentarlo.';
      }
      return error === 'access_denied' ? 'Has cancelado la entrada con Google.' : 'No se pudo entrar con Google. Prueba otra vez.';
    },
    async salir() {
      await sb.auth.signOut({ scope: 'local' });
    },
    async resumen(ciudad) {
      const [{ data: filas, error }, { data: fotos }, { data: etqs }] = await Promise.all([
        sb.from('resumen_valoraciones').select('*').eq('ciudad', ciudad),
        sb.from('fotos_ranking').select('cafe_id, ruta').eq('ciudad', ciudad).order('votos', { ascending: false }).order('creado', { ascending: false }).limit(500),
        sb.from('resumen_etiquetas').select('*').eq('ciudad', ciudad),
      ]);
      if (error) throw error;
      const out: Record<string, Resumen> = {};
      for (const f of filas ?? []) {
        const r = (out[f.cafe_id] = vacio());
        r.votos = f.votos; r.precios = f.precios;
        r.precioMediano = f.precio_mediano === null ? null : Number(f.precio_mediano);
        for (const d of DIMS) if (f[d] !== null && f[d] !== undefined) r.notas[d] = Number(f[d]);
      }
      for (const f of fotos ?? []) (out[f.cafe_id] ??= vacio()).portada ??= urlFoto(rutaMini(f.ruta));
      for (const e of etqs ?? []) {
        const tag: string = e.tag;
        if (esTag(tag)) (out[e.cafe_id] ??= vacio()).etiquetas[tag] = e.votos;
      }
      return out;
    },
    async mia(cafeId) {
      const uid = await uidActual();
      if (!uid) return { v: null, tags: [], sinCuenta: true };
      const [{ data, error }, { data: etqs, error: e2 }] = await Promise.all([
        sb.from('valoraciones').select('*').eq('cafe_id', cafeId).maybeSingle(),
        sb.from('etiquetas_gente').select('tag').eq('cafe_id', cafeId),
      ]);
      if (error || e2) throw new Error('No hemos podido ver si ya la habías valorado. Prueba otra vez en un momento.');
      const v = data ? { general: data.general, cafe: data.cafe, trabajar: data.trabajar, trato: data.trato, insta: data.insta,
        roll: data.roll, matcha: data.matcha, precio: data.precio === null ? null : Number(data.precio) } : null;
      return { v, tags: (etqs ?? []).map(e => e.tag).filter(esTag) };
    },
    async guardar(cafeId, ciudad, v, tags) {
      const user_id = await conCuenta();
      const { error } = await sb.from('valoraciones').upsert(
        { cafe_id: cafeId, ciudad, user_id, ...v, actualizado: new Date().toISOString() },
        { onConflict: 'cafe_id,user_id' },
      );
      if (error) throw new Error('No se pudo guardar tu valoración. Prueba otra vez.');
      // Etiquetas: se sustituyen las tuyas por las marcadas ahora
      await sb.from('etiquetas_gente').delete().eq('cafe_id', cafeId).eq('user_id', user_id);
      if (tags.length) {
        const { error: e2 } = await sb.from('etiquetas_gente').insert(tags.map(tag => ({ cafe_id: cafeId, ciudad, user_id, tag })));
        if (e2) throw new Error('Se guardaron las notas, pero no lo que tienen. Prueba otra vez.');
      }
    },
    async fotos(cafeId) {
      const uid = await uidActual();
      const [{ data, error }, mios] = await Promise.all([
        sb.from('fotos_ranking').select('id, ruta, user_id, votos').eq('cafe_id', cafeId)
          .order('votos', { ascending: false }).order('creado', { ascending: false }).limit(30),
        uid ? sb.from('fotos_votos').select('foto_id') : Promise.resolve({ data: [] as { foto_id: string }[] }),
      ]);
      if (error) throw error;
      const votadas = new Set((mios.data ?? []).map(v => v.foto_id));
      return (data ?? []).map(f => ({ id: f.id, url: urlFoto(f.ruta), mini: urlFoto(rutaMini(f.ruta)), mia: f.user_id === uid, votos: f.votos, votada: votadas.has(f.id) }));
    },
    async votarFoto(fotoId, votar) {
      await conCuenta();
      const { error } = votar
        ? await sb.from('fotos_votos').insert({ foto_id: fotoId })
        : await sb.from('fotos_votos').delete().eq('foto_id', fotoId);
      if (error && error.code !== '23505') throw new Error('No se pudo guardar tu voto.');
    },
    async subirFoto(cafeId, ciudad, imagen) {
      const uid = await conCuenta();
      const base = `${uid}/${cafeId}-${Date.now()}`;
      const subir = (ruta: string, foto: Blob) =>
        sb.storage.from('fotos').upload(ruta, foto, { contentType: 'image/jpeg', upsert: false, cacheControl: GUARDAR_FOTO });
      // Si la pequeña falla, la foto se sube igual, sin ella
      const mini = await comprimir(new File([imagen], 'f.jpg', { type: 'image/jpeg' }), 720, 0.7, 70_000).then(m => subir(`${base}-mini.jpg`, m)).catch(() => null);
      const ruta = mini && !mini.error ? `${base}-m.jpg` : `${base}.jpg`;
      const up = await subir(ruta, imagen);
      if (up.error) throw new Error('No se pudo subir la foto. Prueba con otra o más tarde.');
      const { error } = await sb.from('fotos').insert({ cafe_id: cafeId, ciudad, ruta });
      if (error) throw new Error('La foto se subió pero no se pudo guardar. Prueba otra vez.');
    },
    async denunciar(fotoId) {
      await conCuenta();
      const { error } = await sb.from('denuncias').insert({ foto_id: fotoId });
      if (error && error.code !== '23505') throw new Error('No se pudo enviar la denuncia.');
    },
    async sitios(ciudad) {
      const uid = await uidActual();
      const { data, error } = await sb.from('sitios').select('*').eq('ciudad', ciudad).order('creado', { ascending: false }).limit(500);
      if (error) throw error;
      return (data ?? []).filter(s => !s.oculta || s.user_id === uid).map(s => ({
        id: s.id, nombre: s.nombre, zona: s.zona, direccion: s.direccion, ll: [s.lat, s.lng] as [number, number],
        precio: s.precio === null ? null : Number(s.precio), tags: (s.tags as string[]).filter(esTag),
        descripcion: s.descripcion, instagram: s.instagram ?? '', mio: s.user_id === uid,
      }));
    },
    async proponerSitio(ciudad, s) {
      await conCuenta();
      const { error } = await sb.from('sitios').insert({
        ciudad, nombre: s.nombre, zona: s.zona, direccion: s.direccion, lat: s.ll[0], lng: s.ll[1],
        precio: s.precio, tags: s.tags, descripcion: s.descripcion, instagram: s.instagram || null,
      });
      if (error) throw new Error(error.message.includes('Demasiados') ? 'Has añadido muchos sitios hoy. Prueba mañana.' : 'No se pudo añadir el sitio. Prueba otra vez.');
    },
    async borrarSitio(id) {
      await conCuenta();
      const { error } = await sb.from('sitios').delete().eq('id', id);
      if (error) throw new Error('No se pudo borrar el sitio.');
    },
    async denunciarSitio(id) {
      await conCuenta();
      const { error } = await sb.from('denuncias_sitios').insert({ sitio_id: id });
      if (error && error.code !== '23505') throw new Error('No se pudo enviar la denuncia.');
    },
    async avisarSitio(ciudad, sitio, que) {
      await conCuenta();
      const { error } = await sb.rpc('avisar_sitio', { p_ciudad: ciudad, p_sitio: sitio, p_que: que });
      if (error) throw new Error(error.code === 'P0001' ? error.message : 'No se pudo enviar. Prueba otra vez.');
    },
    async ofertas(ciudad) {
      const { data, error } = await sb.rpc('ofertas_activas', { p_ciudad: ciudad });
      if (error) return [];
      return (data as OfertaPublica[]).map(o => ({ ...o, logo: o.logo && sb.storage.from('logos').getPublicUrl(o.logo).data.publicUrl }));
    },
    async misVisitas() {
      const { data, error } = await sb.from('visitas').select('ciudad,cafe_id,dia');
      return error ? null : data.map(v => ({ ciudad: v.ciudad, cafe: v.cafe_id, dia: v.dia }));
    },
    async apuntarVisitas(v) {
      const { data, error } = await sb.rpc('apuntar_visitas', { p_visitas: v.slice(0, 200) });
      return error ? 0 : Number(data);
    },
    async completarReto(ciudad, tema, cafes, delMes) {
      const { data, error } = await sb.rpc('completar_reto', { p_ciudad: ciudad, p_tema: tema, p_cafes: cafes, p_del_mes: delMes });
      return !error && data === true;
    },
    async retos() {
      const { data, error } = await sb.from('retos_defs').select('*').order('orden');
      return error ? [] : data as Reto[];
    },
    async misPuntos() {
      const { data, error } = await sb.rpc('mis_puntos');
      return error ? null : data as MisPuntos;
    },
    async misValoraciones() {
      const { data, error } = await sb.from('valoraciones').select('ciudad,cafe_id,general,creado');
      return error ? [] : data.map(v => ({ ciudad: v.ciudad, cafe: v.cafe_id, general: v.general, dia: String(v.creado).slice(0, 10) }));
    },
    async borrarVisitas() {
      const uid = await uidActual();
      if (!uid) return;
      const r = await Promise.all([sb.from('visitas').delete().eq('user_id', uid), sb.from('retos').delete().eq('user_id', uid)]);
      if (r.some(x => x.error)) throw new Error('No se pudieron borrar. Prueba otra vez.');
    },
    async molinos(ciudad) {
      const { data, error } = await sb.rpc('catas_ciudad', { p_ciudad: ciudad });
      if (error) return {};
      const filas = data as { sitio: string; origenes: Record<string, string>; metodos: string[]; sabores: string[]; tostadores?: Molino['tostadores'] }[];
      return Object.fromEntries(filas.map(f => [f.sitio, {
        origenes: Object.entries(f.origenes).filter(([o]) => o in ORIGENES).map(([id, dia]) => ({ id: id as Origen, dia })).sort((a, b) => b.dia.localeCompare(a.dia)),
        metodos: f.metodos.filter((m): m is Metodo => m in METODOS), sabores: f.sabores.filter((x): x is Sabor => x in SABORES), tostadores: f.tostadores ?? [],
      }]));
    },
    async apuntarCata(ciudad, cafe, c, t) {
      await conCuenta();
      const { data, error } = await sb.rpc('apuntar_cata', { p_ciudad: ciudad, p_cafe: cafe, p_origen: c.origen, p_metodo: c.metodo, p_sabores: c.sabores,
        ...(t && ('id' in t ? { p_tostador: t.id } : { p_propuesta: t.propuesta })) });
      if (error) throw new Error(error.code === 'P0001' ? error.message : 'No se pudo guardar la cata. Prueba otra vez.');
      return data as { nueva: boolean; primera: boolean; propuesto?: boolean };
    },
    async tostadores() {
      if (tostadores) return tostadores;
      const { data, error } = await sb.from('tostadores').select('id,nombre,lugar').order('nombre');
      return error ? [] : (tostadores = data as Tostador[]);
    },
    async misCatas() {
      const { data, error } = await sb.from('catas').select('*').order('dia', { ascending: false });
      return error ? [] : data.map(c => ({ id: c.id, ciudad: c.ciudad, cafe: c.cafe_id, dia: c.dia, origen: c.origen, metodo: c.metodo, sabores: c.sabores, tostador: c.tostador ?? null }) as MiCata);
    },
    async borrarCata(id) {
      const { error } = await sb.from('catas').delete().eq('id', id);
      if (error) throw new Error('No se pudo borrar la cata.');
    },
    async guardarDispositivo(token, plataforma, ciudad, claves) {
      await yo();
      const { error } = await sb.rpc('guardar_aviso', { p_token: token, p_plataforma: plataforma, p_ciudad: ciudad, p_p256dh: claves?.p256dh ?? null, p_auth: claves?.auth ?? null });
      if (error) throw new Error('No se pudieron activar los avisos. Prueba otra vez.');
    },
    async quitarAviso(token) {
      const { error } = await sb.rpc('quitar_aviso', { p_token: token });
      if (error) throw new Error('No se pudieron quitar los avisos. Prueba otra vez.');
    },
    async avisosDisponibles() { return (await sb.rpc('avisos_disponibles')).data; },
    async recordatorios() { return ((await sb.from('recordatorios').select('oferta_id')).data ?? []).map(x => x.oferta_id as string); },
    async recordar(oferta, si) {
      const { error } = await sb.rpc('recordar_oferta', { p_oferta: oferta, p_si: si });
      if (error) throw new Error('No se pudo guardar el recordatorio. Prueba otra vez.');
    },
  };
}

/* ---------- Modo local de pruebas: todo se queda en este navegador ---------- */
function backendLocal(): Backend {
  const CLAVE = 'cafecito-local-opiniones';
  type Datos = {
    vals: Record<string, Valoracion & { ciudad: string; tags?: TagId[] }>;
    fotos: { id: string; cafeId: string; url: string }[];
    votadas?: string[];
    sitios?: (SitioGente & { ciudad: string })[];
  };
  const leer = (): Datos => { try { return JSON.parse(localStorage.getItem(CLAVE) || '') as Datos; } catch { return { vals: {}, fotos: [] }; } };
  const escribir = (d: Datos) => { try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch { throw new Error('No queda espacio en este navegador.'); } };
  const aDataUrl = (b: Blob) => new Promise<string>(ok => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.readAsDataURL(b); });

  return {
    remoto: false,
    async cuenta() { return null; },
    alCambiarCuenta() { return () => {}; },
    async entrarGoogle(): Promise<boolean> { throw new Error('En el modo local de pruebas no hay cuentas.'); },
    async vueltaDeGoogle() { return null; },
    async salir() { /* en local no hay cuentas */ },
    async resumen(ciudad) {
      const d = leer();
      const out: Record<string, Resumen> = {};
      for (const [id, v] of Object.entries(d.vals)) {
        if (v.ciudad !== ciudad) continue;
        const r = (out[id] = vacio());
        r.votos = 1; r.precios = v.precio ? 1 : 0; r.precioMediano = v.precio ?? null;
        for (const k of DIMS) { const n = v[k]; if (typeof n === 'number') r.notas[k] = n; }
        for (const t of v.tags ?? []) r.etiquetas[t] = 1;
      }
      const votadas = new Set(d.votadas ?? []);
      const orden = [...d.fotos].reverse().sort((a, b) => Number(votadas.has(b.id)) - Number(votadas.has(a.id)));
      for (const f of orden) (out[f.cafeId] ??= vacio()).portada ??= f.url;
      return out;
    },
    async mia(cafeId) { const v = leer().vals[cafeId]; return { v: v ?? null, tags: v?.tags ?? [] }; },
    async guardar(cafeId, ciudad, v, tags) { const d = leer(); d.vals[cafeId] = { ...v, ciudad, tags }; escribir(d); },
    async fotos(cafeId) {
      const d = leer(); const votadas = new Set(d.votadas ?? []);
      return d.fotos.filter(f => f.cafeId === cafeId).reverse()
        .map(f => ({ id: f.id, url: f.url, mini: f.url, mia: true, votos: votadas.has(f.id) ? 1 : 0, votada: votadas.has(f.id) }))
        .sort((a, b) => b.votos - a.votos);
    },
    async votarFoto(fotoId, votar) {
      const d = leer(); const s = new Set(d.votadas ?? []);
      if (votar) s.add(fotoId); else s.delete(fotoId);
      d.votadas = [...s]; escribir(d);
    },
    async subirFoto(cafeId, _ciudad, imagen) {
      const d = leer();
      const pequeña = await comprimir(new File([imagen], 'f.jpg', { type: 'image/jpeg' }), 720, 0.7);
      d.fotos.push({ id: crypto.randomUUID(), cafeId, url: await aDataUrl(pequeña) });
      d.fotos = d.fotos.slice(-12);
      escribir(d);
    },
    async denunciar() { /* en local no hay a quién avisar */ },
    async sitios(ciudad) { return (leer().sitios ?? []).filter(s => s.ciudad === ciudad); },
    async proponerSitio(ciudad, s) { const d = leer(); (d.sitios ??= []).push({ ...s, id: crypto.randomUUID(), mio: true, ciudad }); escribir(d); },
    async borrarSitio(id) { const d = leer(); d.sitios = (d.sitios ?? []).filter(s => s.id !== id); escribir(d); },
    async denunciarSitio() { /* en local no hay a quién avisar */ },
    async avisarSitio() { /* en local no hay a quién avisar */ },
    async ofertas() { return []; },
    async misVisitas() { return null; },
    async apuntarVisitas() { return 0; },
    async completarReto() { return false; },
    async retos() { return []; },
    async misPuntos() { return null; },
    async misValoraciones() { return []; },
    async borrarVisitas() { /* en local solo están en el móvil */ },
    async molinos() { return {}; },
    async apuntarCata() { throw new Error('En el modo local de pruebas no se guardan catas.'); },
    async tostadores() { return []; },
    async misCatas() { return []; },
    async borrarCata() { /* en local no hay catas */ },
    async guardarDispositivo() { /* en local no hay avisos */ },
    async quitarAviso() {},
    async avisosDisponibles() { return null; },
    async recordatorios() { return []; },
    async recordar() {},
  };
}

export const backend: Backend = SUPABASE_URL && SUPABASE_ANON_KEY
  ? backendSupabase(SUPABASE_URL, SUPABASE_ANON_KEY)
  : backendLocal();
