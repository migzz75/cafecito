import type { Ciudad } from '../data/tipos';

/* Direcciones de las páginas públicas. Las usan la app, para compartir, y scripts/paginas.mjs, que las crea: si cambian, cambian a la vez */
export const slug = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const rutaCiudad = (c: Ciudad) => `cafes/${slug(c.nombre)}/`;
export const rutaSitio = (c: Ciudad, id: string) => `${rutaCiudad(c)}sitio/${id}/`;
/** La que se manda por WhatsApp: corta, con su propia tarjeta (scripts/tarjetas.mjs), y pasa sola a la app. El nombre corto de un sitio no se repite en toda España */
export const rutaCorta = (id: string) => `c/${id}/`;
