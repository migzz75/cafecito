import type { Cafe, Ciudad, TagId } from './tipos';
import { TOSTADOR_LOCAL } from './tostadores-locales';

/*
 * Listas para ir tachando: «10 cafés con cinnamon rolls en Madrid que no te puedes perder».
 * Salen solas de los datos de cada ciudad, así que se actualizan al añadir sitios. Las usan la portada y las páginas para buscadores.
 */
/** «tueste» y «descubrir» no son etiquetas: salen de tostadores-locales.ts y de las notas de Google */
export type Tema = TagId | 'tueste' | 'descubrir';
export interface Articulo { tema: Tema; titulo: string; cafes: Cafe[]; ruta: string; frase?: string }

const MINIMO = 5, MAXIMO = 10;

/** Orden de la portada. ruta: la misma dirección que la página del tema */
const LISTAS: { tema: Tema; ruta: string; que: string }[] = [
  { tema: 'descubrir', ruta: 'por-descubrir', que: '' },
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

/** Por descubrir: muy buena nota, todavía pocas reseñas y sin más locales de la marca */
const porDescubrir = (c: Cafe) => !!c.google && c.google[0] >= 4.6 && c.google[1] >= 50 && c.google[1] <= 200 && !c.marca;

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
/** Precio visto hace 12 meses o menos. Sin mes («2025») no se sabe, así que no cuenta */
export function precioReciente(c: Cafe, hoy = new Date()): boolean {
  const m = c.precioVisto?.match(/^([a-z]+) de ([0-9]{4})$/), mes = m ? MESES.indexOf(m[1]) : -1;
  return !!c.precio && !!m && mes >= 0 && (hoy.getFullYear() - +m[2]) * 12 + hoy.getMonth() - mes <= 12;
}
/** Café con leche a 2 € o menos y precio reciente */
export const buenPrecio = (c: Cafe) => precioReciente(c) && Math.min(...c.precio!) <= 2;

export const deTema = (ciudad: Ciudad, c: Cafe, t: Tema) => t === 'tueste' ? TOSTADOR_LOCAL[ciudad.id]?.[c.id] === 'propio' : t === 'descubrir' ? porDescubrir(c) : c.tags.includes(t);

export function articulos(ciudad: Ciudad, en = ciudad.nombre): Articulo[] {
  return LISTAS.flatMap((l): Articulo[] => {
    const v = ciudad.cafes.filter(c => c.ll && deTema(ciudad, c, l.tema)).sort((a, b) => (l.tema === 'descubrir' ? +buenPrecio(b) - +buenPrecio(a) : 0) || peso(b) - peso(a)).slice(0, MAXIMO);
    if (v.length < MINIMO) return [];
    if (l.tema === 'descubrir') return [{ tema: l.tema, ruta: l.ruta, cafes: v, titulo: `${v.length} cafés en ${en} antes de que se llenen`, frase: 'Muy buena nota y todavía poca gente los conoce.' }];
    return [{ tema: l.tema, ruta: l.ruta, cafes: v, titulo: `${v.length} ${l.tema === 'tueste' ? 'cafeterías' : 'cafés'} ${l.que} en ${en} que no te puedes perder` }];
  });
}
