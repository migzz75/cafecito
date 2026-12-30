import { createClient } from '@supabase/supabase-js';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../lib/supabase-config';
import type { Ambito } from './precios';

/** El enlace del correo vuelve con el error en la dirección si ha caducado: se mira antes de que Supabase la limpie */
export const enlaceCaducado = /error_code=|error_description=/.test(location.hash);

/* Sesión aparte de la de la app (misma web, otra clave). «implicit»: el enlace del correo vale aunque se abra en otro móvil */
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { storageKey: 'cafecito-cafeterias', flowType: 'implicit', persistSession: true, autoRefreshToken: true },
});
export const volver = () => location.origin + location.pathname;

export interface Local { id: string; ciudad: string; sitio: string; nombre: string; prueba: string; estado: 'pendiente' | 'aprobado' | 'rechazado'; logo: string | null; saldo: number; user_id: string }
export interface Oferta {
  id: string; local_id: string; texto: string; condiciones: string; imagen: number; desde: string; dias: number; ambito: Ambito;
  primera: boolean; precio: number; logo: string | null; estado: 'revision' | 'aprobada' | 'rechazada'; motivo: string;
}
export type Tipo = 'vista' | 'ficha' | 'llegar' | 'promo' | 'carrusel';
export interface Cifras { dias: { dia: string; tipo: Tipo; n: number }[]; horas: { hora: number; tipo: Tipo; n: number }[]; dist: { distancia: number; tipo: Tipo; n: number }[] }

const GENERICO = 'No se ha podido. Comprueba la conexión y prueba otra vez.';
/** Los avisos escritos por nosotros en la base de datos llegan con el código P0001; el resto no se enseña tal cual */
export async function rpc<T>(f: string, args: Record<string, unknown>): Promise<T> {
  const { data, error } = await sb.rpc(f, args);
  if (error) throw new Error(error.code === 'P0001' ? error.message : GENERICO);
  return data as T;
}
export async function cargar(): Promise<{ locales: Local[]; ofertas: Oferta[]; admin: boolean }> {
  const [l, o, a] = await Promise.all([
    sb.from('locales').select('*').order('creado'),
    sb.from('ofertas').select('*').order('creado', { ascending: false }),
    sb.rpc('es_admin'),
  ]);
  if (l.error || o.error || a.error) throw new Error(GENERICO);
  return { locales: l.data as Local[], ofertas: o.data as Oferta[], admin: a.data === true };
}
export const logoUrl = (ruta: string | null) => (ruta ? `${SUPABASE_URL}/storage/v1/object/public/logos/${ruta}` : null);
export async function subirLogo(local: Local, png: Blob) {
  const ruta = `${local.user_id}/${crypto.randomUUID()}.png`;
  const { error } = await sb.storage.from('logos').upload(ruta, png, { contentType: 'image/png' });
  if (error) throw new Error('No se ha podido subir el logo. Prueba otra vez.');
  await rpc('poner_logo', { p_local: local.id, p_logo: ruta });
}

const AUTH: Record<string, string> = {
  invalid_credentials: 'El correo o la contraseña no coinciden.',
  email_not_confirmed: 'Falta confirmar tu correo: abre el enlace que te enviamos.',
  weak_password: 'Esa contraseña es fácil de adivinar. Prueba con una más larga.',
  same_password: 'Esa ya era tu contraseña. Elige otra.',
  user_already_exists: 'Ya hay una cuenta con ese correo. Entra o recupera la contraseña.',
  over_email_send_rate_limit: 'Hemos enviado demasiados correos. Espera un rato y prueba otra vez.',
  over_request_rate_limit: 'Demasiados intentos. Espera un poco y prueba otra vez.',
};
export const errorCuenta = (e: { code?: string }) => AUTH[e.code ?? ''] ?? GENERICO;

/** aaaa-mm-dd en hora local */
export const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const mas = (dia: string, n: number) => { const [a, m, d] = dia.split('-').map(Number); return iso(new Date(a, m - 1, d + n)); };
export const eur = (n: number) => n.toLocaleString('es-ES', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';
export const num = (n: number) => n.toLocaleString('es-ES', { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions);
export const dias = (n: number) => (n === 1 ? '1 día' : `${n} días`);
