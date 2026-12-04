import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './supabase-config';

/* ---------- Qué se puntúa ---------- */
export type Dimension = 'general' | 'cafe' | 'trabajar' | 'trato' | 'insta' | 'roll';

export const DIMENSIONES: { id: Dimension; label: string; pregunta: string; opcional: boolean }[] = [
  { id: 'general', label: 'General', pregunta: '¿Qué tal en general?', opcional: false },
  { id: 'cafe', label: 'Café', pregunta: '¿Qué tal el café?', opcional: true },
  { id: 'trabajar', label: 'Para currar', pregunta: '¿Se puede ir a trabajar? (wifi, enchufes, calma)', opcional: true },
  { id: 'trato', label: 'Barista y trato', pregunta: '¿Qué tal el barista y el trato?', opcional: true },
  { id: 'insta', label: 'Aesthetic', pregunta: '¿Es instagrameable?', opcional: true },
  { id: 'roll', label: 'Cinnamon roll', pregunta: '¿Y el cinnamon roll?', opcional: true },
];

export type Valoracion = { general: number } & Partial<Record<Exclude<Dimension, 'general'>, number | null>> & { precio?: number | null };

export interface Resumen {
  votos: number;
  notas: Partial<Record<Dimension, number>>;
  precios: number;
  precioMediano: number | null;
  portada: string | null;
}

export interface Foto { id: string; url: string; mia: boolean }

export interface Backend {
  /** true si se comparte con todos (Supabase); false en el modo local de pruebas */
  remoto: boolean;
  resumen(ciudad: string): Promise<Record<string, Resumen>>;
  mia(cafeId: string): Promise<Valoracion | null>;
  guardar(cafeId: string, ciudad: string, v: Valoracion): Promise<void>;
  fotos(cafeId: string): Promise<Foto[]>;
  subirFoto(cafeId: string, ciudad: string, imagen: Blob): Promise<void>;
  denunciar(fotoId: string): Promise<void>;
}

/* ---------- Fotos: se reducen y se vuelven a codificar en el móvil (quita también los datos GPS de la foto) ---------- */
export async function comprimir(archivo: File, lado = 1600, calidad = 0.82): Promise<Blob> {
  const bmp = await createImageBitmap(archivo);
  const k = Math.min(1, lado / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bmp.width * k);
  canvas.height = Math.round(bmp.height * k);
  canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  bmp.close();
  return new Promise((ok, mal) => canvas.toBlob(b => (b ? ok(b) : mal(new Error('No se pudo preparar la foto'))), 'image/jpeg', calidad));
}

const DIMS_NOTA: Dimension[] = ['general', 'cafe', 'trabajar', 'trato', 'insta', 'roll'];

/* ---------- Supabase ---------- */
function backendSupabase(url: string, clave: string): Backend {
  const sb: SupabaseClient = createClient(url, clave, { auth: { persistSession: true, autoRefreshToken: true } });

  /** Usuario anónimo: se crea la primera vez que alguien valora o sube una foto. */
  async function yo(): Promise<string> {
    const { data } = await sb.auth.getSession();
    if (data.session) return data.session.user.id;
    const { data: d, error } = await sb.auth.signInAnonymously();
    if (error || !d.user) throw new Error('No se pudo conectar. Prueba otra vez en un momento.');
    return d.user.id;
  }
  const urlFoto = (ruta: string) => sb.storage.from('fotos').getPublicUrl(ruta).data.publicUrl;

  return {
    remoto: true,
    async resumen(ciudad) {
      const [{ data: filas, error }, { data: fotos }] = await Promise.all([
        sb.from('resumen_valoraciones').select('*').eq('ciudad', ciudad),
        sb.from('fotos').select('cafe_id, ruta').eq('ciudad', ciudad).eq('oculta', false).order('creado', { ascending: false }).limit(300),
      ]);
      if (error) throw error;
      const out: Record<string, Resumen> = {};
      for (const f of filas ?? []) {
        const notas: Resumen['notas'] = {};
        for (const d of DIMS_NOTA) if (f[d] !== null) notas[d] = Number(f[d]);
        out[f.cafe_id] = { votos: f.votos, notas, precios: f.precios, precioMediano: f.precio_mediano === null ? null : Number(f.precio_mediano), portada: null };
      }
      for (const f of fotos ?? []) {
        out[f.cafe_id] ??= { votos: 0, notas: {}, precios: 0, precioMediano: null, portada: null };
        out[f.cafe_id].portada ??= urlFoto(f.ruta);
      }
      return out;
    },
    async mia(cafeId) {
      const { data: s } = await sb.auth.getSession();
      if (!s.session) return null;
      const { data } = await sb.from('valoraciones').select('*').eq('cafe_id', cafeId).maybeSingle();
      return data ? { general: data.general, cafe: data.cafe, trabajar: data.trabajar, trato: data.trato, insta: data.insta, roll: data.roll, precio: data.precio === null ? null : Number(data.precio) } : null;
    },
    async guardar(cafeId, ciudad, v) {
      const user_id = await yo();
      const { error } = await sb.from('valoraciones').upsert(
        { cafe_id: cafeId, ciudad, user_id, ...v, actualizado: new Date().toISOString() },
        { onConflict: 'cafe_id,user_id' },
      );
      if (error) throw new Error('No se pudo guardar tu valoración. Prueba otra vez.');
    },
    async fotos(cafeId) {
      const { data: s } = await sb.auth.getSession();
      const uid = s.session?.user.id;
      const { data, error } = await sb.from('fotos').select('id, ruta, user_id').eq('cafe_id', cafeId).order('creado', { ascending: false }).limit(30);
      if (error) throw error;
      return (data ?? []).map(f => ({ id: f.id, url: urlFoto(f.ruta), mia: f.user_id === uid }));
    },
    async subirFoto(cafeId, ciudad, imagen) {
      const uid = await yo();
      const ruta = `${uid}/${cafeId}-${Date.now()}.jpg`;
      const up = await sb.storage.from('fotos').upload(ruta, imagen, { contentType: 'image/jpeg', upsert: false });
      if (up.error) throw new Error('No se pudo subir la foto. Prueba con otra o más tarde.');
      const { error } = await sb.from('fotos').insert({ cafe_id: cafeId, ciudad, ruta });
      if (error) throw new Error('La foto se subió pero no se pudo guardar. Prueba otra vez.');
    },
    async denunciar(fotoId) {
      await yo();
      const { error } = await sb.from('denuncias').insert({ foto_id: fotoId });
      if (error && error.code !== '23505') throw new Error('No se pudo enviar la denuncia.');
    },
  };
}

/* ---------- Modo local de pruebas: todo se queda en este navegador ---------- */
function backendLocal(): Backend {
  const CLAVE = 'cafecito-local-opiniones';
  type Datos = { vals: Record<string, Valoracion & { ciudad: string }>; fotos: { id: string; cafeId: string; url: string }[] };
  const leer = (): Datos => { try { return JSON.parse(localStorage.getItem(CLAVE) || '') as Datos; } catch { return { vals: {}, fotos: [] }; } };
  const escribir = (d: Datos) => { try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch { throw new Error('No queda espacio en este navegador para más fotos.'); } };
  const aDataUrl = (b: Blob) => new Promise<string>(ok => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.readAsDataURL(b); });

  return {
    remoto: false,
    async resumen(ciudad) {
      const d = leer();
      const out: Record<string, Resumen> = {};
      for (const [id, v] of Object.entries(d.vals)) {
        if (v.ciudad !== ciudad) continue;
        const notas: Resumen['notas'] = {};
        for (const k of DIMS_NOTA) { const n = v[k]; if (typeof n === 'number') notas[k] = n; }
        out[id] = { votos: 1, notas, precios: v.precio ? 1 : 0, precioMediano: v.precio ?? null, portada: null };
      }
      for (const f of [...d.fotos].reverse()) {
        out[f.cafeId] ??= { votos: 0, notas: {}, precios: 0, precioMediano: null, portada: null };
        out[f.cafeId].portada ??= f.url;
      }
      return out;
    },
    async mia(cafeId) { return leer().vals[cafeId] ?? null; },
    async guardar(cafeId, ciudad, v) { const d = leer(); d.vals[cafeId] = { ...v, ciudad }; escribir(d); },
    async fotos(cafeId) { return leer().fotos.filter(f => f.cafeId === cafeId).reverse().map(f => ({ id: f.id, url: f.url, mia: true })); },
    async subirFoto(cafeId, _ciudad, imagen) {
      const d = leer();
      // En local, fotos pequeñas y como mucho 12 para no llenar el navegador
      const pequeña = await comprimir(new File([imagen], 'f.jpg', { type: 'image/jpeg' }), 720, 0.7);
      d.fotos.push({ id: crypto.randomUUID(), cafeId, url: await aDataUrl(pequeña) });
      d.fotos = d.fotos.slice(-12);
      escribir(d);
    },
    async denunciar() { /* en local no hay a quién avisar */ },
  };
}

export const backend: Backend = SUPABASE_URL && SUPABASE_ANON_KEY
  ? backendSupabase(SUPABASE_URL, SUPABASE_ANON_KEY)
  : backendLocal();
