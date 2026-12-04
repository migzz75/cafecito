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
