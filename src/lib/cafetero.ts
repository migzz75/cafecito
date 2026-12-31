/* Mote y categoría de cafetero. Siempre en positivo, desde la primera (decisión del usuario), y sin género. */
/* Pensados para una cafetería nueva a la semana, que con visita, valoración, precio y cata da unos 65-100 puntos:
   el segundo, en unas semanas; el último, en años (el usuario, 31 dic 2026: «se consiguen demasiado rápido») */
export const CATEGORIAS = [
  { desde: 0, nombre: 'Alma cafetera' },
  { desde: 250, nombre: 'Buen paladar' },
  { desde: 1000, nombre: 'Olfato de barista' },
  { desde: 3000, nombre: 'Brújula del café' },
  { desde: 7500, nombre: 'Maestría cafetera' },
  { desde: 15000, nombre: 'Leyenda del café' },
];

/** 15000 → «15.000» */
export const pts = (n: number) => n.toLocaleString('es-ES');

export function categoria(puntos: number) {
  const i = CATEGORIAS.findLastIndex(c => puntos >= c.desde), sig = CATEGORIAS[i + 1] ?? null, c = CATEGORIAS[i];
  return { rango: i, nombre: c.nombre, sig, avance: sig ? (puntos - c.desde) / (sig.desde - c.desde) : 1 };
}

const COSAS = ['Matcha', 'Espresso', 'Flat White', 'Moka', 'Cappuccino', 'Cortado', 'Canela', 'Espuma', 'Croissant', 'Cookie', 'Cardamomo', 'Crema', 'Cold Brew', 'Macchiato', 'Brunch', 'Pistacho'];
const TOQUES = ['con Flow', 'de Lujo', 'Turbo', 'en Racha', 'con Arte', 'Deluxe', 'de Barrio', 'Total', 'al Sol', 'Express', 'con Duende', 'Vintage'];

/** Siempre el mismo para la misma cuenta */
export function mote(id: string) {
  let h = 2166136261;
  for (const l of id) h = Math.imul(h ^ l.charCodeAt(0), 16777619) >>> 0;
  return `${COSAS[h % COSAS.length]} ${TOQUES[(h >>> 8) % TOQUES.length]}`;
}
