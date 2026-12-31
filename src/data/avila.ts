import type { Ciudad } from './tipos';

/*
 * Ávila: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const avila: Ciudad = {
  id: "avila",
  nombre: "Ávila",
  actualizado: "diciembre de 2026",
  centro: [40.6579,-4.6900],
  zoom: 14.3,
  bbox: { n: 40.672, s: 40.644, w: -4.708, e: -4.672 },
  cafes: [
    {
      id: "catacafe", nombre: "Catacafé", zona: "Ávila", direccion: "C. Hornos Caleros, 3",
      precio: null, fuente: "web", ll: [40.6562189,-4.687399], google: [4.9,277],
      horario: ["8:30-14:00,17:00-19:30", null, null, null, null, "10:00-14:00", null],
      descripcion: "Ambiente genial y tranquilo, con café que cambia cada semana. Pide: una tostada y el café de la semana. Para catar en Ávila.",
      tags: ["especialidad", "matcha", "tranquilo"],
    },
    {
      id: "dulce-parada", nombre: "La Dulce Parada", zona: "Ávila", direccion: "C. María Antonia de Nebreda, 14",
      precio: null, fuente: "web", ll: [40.6595685,-4.6926286], google: [4.9,174],
      horario: ["9:00-13:00,16:00-19:00", "9:00-13:00,16:00-19:00", "9:00-13:00,16:00-19:00", null, null, "9:30-13:30", ""],
      descripcion: "Muy acogedor, con música de fondo. Pide: un bizcocho o un latte de pistacho. Para la tarde de frío.",
      tags: ["especialidad", "matcha", "bolleria", "tranquilo"],
    },
  ],
};
