import type { TagId } from './tipos';
import type { IconoId } from '../components/Icono';

export const TAGS: Record<TagId, string> = {
  portatil: 'Portátil friendly',
  canela: 'Cinnamon rolls',
  insta: 'Aesthetic',
  terraza: 'Terraza',
  especialidad: 'Café de especialidad',
  brunch: 'Brunch',
  bolleria: 'Bollería de obrador',
  singluten: 'Sin gluten',
  vegano: 'Vegano',
  tranquilo: 'Chill',
  clasico: 'De toda la vida',
  matcha: 'Matcha',
  avena: 'Leche vegetal',
  iced: 'Iced / cold brew',
  tartaqueso: 'Tarta de queso',
  cookies: 'Cookies',
};

/** Etiquetas estrella: salen como pegatina con icono en fichas y pines. */
export const DESTACADAS: Partial<Record<TagId, IconoId>> = {
  canela: 'canela',
  matcha: 'matcha',
  especialidad: 'especialidad',
  insta: 'insta',
  portatil: 'portatil',
};

/** Precio del «Modo tieso». */
export const PRECIO_TIESO = 1.9;
