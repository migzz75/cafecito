/*
 * Proyecto de Supabase de Cafecito.
 * Son datos PÚBLICOS: la URL y la clave «anon/publishable» van dentro de la app por diseño;
 * lo que protege los datos son las reglas (RLS) de supabase/esquema.sql.
 * NUNCA poner aquí la clave service_role / secret.
 * Se pueden sobrescribir con VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.
 */
export const SUPABASE_URL: string =
  import.meta.env.VITE_SUPABASE_URL || 'https://dxckjpdjbdjkaklvbnad.supabase.co';

export const SUPABASE_ANON_KEY: string =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_0FhlDHo7yxpJoo9042Hdhg_NNEy5BZv';

/**
 * ID de cliente WEB de Google (el mismo que usa Supabase para «Entrar con Google»). Es público: va en la app.
 * Con él, el APK pide la cuenta con la ventana de Google de Android (sale «Cafecito», no la dirección de Supabase).
 * Vacío = se usa el acceso de siempre por el navegador.
 */
export const GOOGLE_WEB_CLIENT_ID: string = import.meta.env.VITE_GOOGLE_WEB_CLIENT_ID || '604287943474-lf8suiuce1c7l7s8nek4bv05e5dq08hb.apps.googleusercontent.com';
