import type { Cafe, Ciudad, TagId } from './tipos';
import { TOSTADOR_LOCAL } from './tostadores-locales';

/*
 * Listas para ir tachando: «10 cafés con cinnamon rolls en Madrid que no te puedes perder».
 * Salen solas de los datos de cada ciudad, así que se actualizan al añadir sitios. Las usan la portada y las páginas para buscadores.
 */
/** «tueste» no es una etiqueta: sale de tostadores-locales.ts */
export type Tema = TagId | 'tueste';
export interface Articulo { tema: Tema; titulo: string; cafes: Cafe[]; ruta: string }

const MINIMO = 5, MAXIMO = 10;

/** Orden de la portada. ruta: la misma dirección que la página del tema */
const LISTAS: { tema: Tema; ruta: string; que: string }[] = [
  { tema: 'canela', ruta: 'cinnamon-rolls', que: 'con cinnamon rolls' },
  { tema: 'matcha', ruta: 'matcha', que: 'con matcha' },
  { tema: 'brunch', ruta: 'brunch', que: 'para un brunch' },
  { tema: 'insta', ruta: 'bonitas', que: 'bonitos de foto' },
  { tema: 'portatil', ruta: 'para-trabajar', que: 'para ir con el portátil' },
  { tema: 'especialidad', ruta: 'cafe-de-especialidad', que: 'de especialidad' },
  { tema: 'tueste', ruta: 'tuestan-su-cafe', que: 'que tuestan su café' },
  { tema: 'tartaqueso', ruta: 'tarta-de-queso', que: 'con tarta de queso' },
  { tema: 'cookies', ruta: 'cookies', que: 'con cookies' },
  { tema: 'terraza', ruta: 'con-terraza', que: 'con terraza' },
];

/** Nota de Google, con más peso cuanta más gente opina: un 5,0 con 20 reseñas no gana a un 4,8 con 2.000 */
const peso = (c: Cafe) => c.google ? (c.google[0] * c.google[1] + 4.4 * 150) / (c.google[1] + 150) : 0;

export const deTema = (ciudad: Ciudad, c: Cafe, t: Tema) => t === 'tueste' ? TOSTADOR_LOCAL[ciudad.id]?.[c.id] === 'propio' : c.tags.includes(t);

export function articulos(ciudad: Ciudad, en = ciudad.nombre): Articulo[] {
  return LISTAS.flatMap(l => {
    const v = ciudad.cafes.filter(c => c.ll && deTema(ciudad, c, l.tema)).sort((a, b) => peso(b) - peso(a)).slice(0, MAXIMO);
    return v.length < MINIMO ? [] : [{ tema: l.tema, ruta: l.ruta, cafes: v, titulo: `${v.length} ${l.tema === 'tueste' ? 'cafeterías' : 'cafés'} ${l.que} en ${en} que no te puedes perder` }];
  });
}
