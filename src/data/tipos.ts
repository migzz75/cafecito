import type { Resumen } from '../lib/opiniones';
import type { Molino, Prepara } from './catas';

export type LatLng = [lat: number, lng: number];

export type TagId =
  | 'portatil' | 'canela' | 'insta' | 'terraza' | 'especialidad' | 'brunch'
  | 'bolleria' | 'singluten' | 'vegano' | 'tranquilo' | 'clasico'
  | 'matcha' | 'avena' | 'iced' | 'tartaqueso' | 'cookies';

export interface Cafe {
  id: string;
  nombre: string;
  zona: string;
  direccion: string;
  /** Precio del café con leche: [precio] o [mínimo, máximo]. null si no lo sabemos. */
  precio: number[] | null;
  /** Cuándo se vio ese precio en una opinión o carta: «oct 2026». Solo con fuente 'web' */
  precioVisto?: string;
  /** De lunes a domingo: "8:00-14:00,17:00-20:00", "" cierra, null sin confirmar. Ver lib/horario.ts */
  horario?: (string | null)[];
  /** 'lista': precio comprobado en el listado inicial. 'web': sacado de reseñas. */
  fuente: 'lista' | 'web' | 'gente';
  /** Coordenadas del pin de Google Maps. null si aún no lo tenemos. */
  ll: LatLng | null;
  /** Nota y número de reseñas en Google Maps (comprobadas a mano) */
  google?: [nota: number, resenas: number];
  /** Usuario de Instagram, sin @ */
  instagram?: string;
  /** Marca local con varios locales (p. ej. "Coffing"): es buena señal, no cadena */
  marca?: string;
  /** Calculado en la app: cuántos locales de la misma marca hay en la ciudad */
  locales?: number;
  descripcion: string;
  tags: TagId[];
  nota?: string;
  /** Rellenado en la app con lo que valora la gente (no va en los datos fijos) */
  opinion?: Resumen;
  /** Si el precio viene de la gente: cuántas personas lo han puesto */
  precioGente?: number;
  /** Etiquetas que ha añadido la gente (ya incluidas en tags) */
  tagsGente?: TagId[];
  /** Sitio añadido por la gente */
  gente?: { sitioId: string; mio: boolean };
  /** Lo que han apuntado los cafeteros en los últimos 60 días */
  molino?: Molino;
  /** De tostadores-locales.ts: el nombre, o «propio» si lo tuestan ellos */
  tostador?: string;
  /** De venden-cafe.ts: venden café en grano o molido para casa */
  vende?: boolean;
  /** De filtro-locales.ts: «V60», «V60 y Chemex» o «Café de filtro» */
  filtro?: string;
  /** Los métodos de filtro que se saben del local, además de lo que apunte la gente */
  metodos?: Prepara[];
  /** Promoción del local, con caducidad: deja de verse sola al pasar «hasta» */
  promo?: Promo;
}

/** Promoción de un local. Fechas en ISO con zona horaria, p. ej. "2026-12-17T17:00:00+01:00". */
export interface Promo {
  /** Lo que se lleva la gente, corto: «2x1 en matcha» */
  texto: string;
  /** Letra pequeña: «Enseñando la app en barra. Solo por la tarde.» */
  condiciones?: string;
  desde?: string;
  hasta: string;
  /** Id de la oferta del portal: se puede pedir un recordatorio */
  oferta?: string;
}

export interface Ciudad {
  id: string;
  nombre: string;
  actualizado: string;
  centro: LatLng;
  zoom: number;
  /** Ciudad pequeña o pueblo (p. ej. Estella): no sale en la lista del selector, solo al buscarla o al detectar que estás allí. En los textos no se le llama «pueblo». */
  pueblo?: boolean;
  /** Zona de cobertura: si te localizamos fuera, te avisamos. */
  bbox: { n: number; s: number; w: number; e: number };
  cafes: Cafe[];
}
