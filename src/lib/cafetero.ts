/* Mote y categoría de cafetero. Siempre en positivo, desde la primera (decisión del usuario), y sin género. */
export const CATEGORIAS = [
  { desde: 0, nombre: 'Alma cafetera' },
  { desde: 100, nombre: 'Buen paladar' },
  { desde: 300, nombre: 'Olfato de barista' },
  { desde: 700, nombre: 'Brújula del café' },
  { desde: 1500, nombre: 'Maestría cafetera' },
  { desde: 3000, nombre: 'Leyenda del café' },
];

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
