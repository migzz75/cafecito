import type { Ciudad } from './tipos';

/*
 * Cuenca: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const cuenca: Ciudad = {
  id: "cuenca",
  nombre: "Cuenca",
  actualizado: "diciembre de 2026",
  centro: [40.0717,-2.1370],
  zoom: 14.3,
  bbox: { n: 40.085, s: 40.058, w: -2.152, e: -2.122 },
  cafes: [
    {
      id: "melatte-cuenca", nombre: "Melatte", zona: "Cuenca", direccion: "C. Emilio Sánchez Vera, 1",
      precio: null, fuente: "web", ll: [40.0730821,-2.1369108], google: [4.6,214],
      horario: ["8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00", null, "8:30-21:00", "8:30-21:00"],
      descripcion: "Súper bonito y con un mural lleno de fotos de perros. Pide: las tortitas o un matcha. Para merendar con tu perro en Cuenca.",
      tags: ["especialidad", "brunch", "matcha", "insta"],
    },
    {
      id: "hope-cuenca", nombre: "Hope", zona: "Cuenca", direccion: "C. Hurtado de Mendoza, 1",
      precio: null, fuente: "web", ll: [40.0703763,-2.1370341], google: [4.8,246],
      horario: ["8:00-13:30,16:30-20:00", "8:00-13:30,16:30-20:00", "8:00-13:30,16:30-20:00", "8:00-13:30,16:30-20:00", "8:00-13:30,16:30-20:00", "9:00-13:00", ""],
      descripcion: "Bonito, agradable y con muy buen ambiente. Pide: las tortitas, un bagel o el huevo poché con bacon. Para el brunch de Cuenca.",
      tags: ["brunch", "insta"],
    },
  ],
};
