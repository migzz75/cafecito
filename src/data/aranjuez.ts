import type { Ciudad } from './tipos';

/*
 * Aranjuez y Chinchón: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const aranjuez: Ciudad = {
  id: "aranjuez",
  nombre: "Aranjuez y Chinchón",
  actualizado: "diciembre de 2026",
  centro: [40.0862,-3.5142],
  zoom: 10.7,
  pueblo: true,
  bbox: { n: 40.152, s: 40.021, w: -3.62, e: -3.408 },
  cafes: [
    {
      id: "tomeguin-chinchon", nombre: "Tomeguín & Colibrí", zona: "Chinchón", direccion: "C. de los Huertos, 12",
      precio: null, fuente: "web", ll: [40.1398145,-3.4232187], google: [4.7,585],
      horario: ["9:00-13:00,16:00-21:00", "9:00-13:00,16:00-21:00", "9:00-13:00,16:00-21:00", "9:00-13:00,16:00-21:00", "9:00-13:00,16:00-21:00", "9:00-21:00", "9:00-21:00"],
      descripcion: "Pequeño tesoro escondido a la vuelta de la Plaza Mayor. Pide: la tarta de queso o algo de repostería. Para el café de después de comer en Chinchón.",
      tags: ["especialidad", "tartaqueso", "bolleria"],
    },
    {
      id: "dulce-bailarina", nombre: "La Dulce Bailarina", zona: "Aranjuez", direccion: "Carr. de Andalucía, 20",
      precio: null, fuente: "web", ll: [40.0326,-3.6052], google: [4.5,821],
      horario: ["", "9:30-13:30,17:00-21:00", "9:30-13:30,17:00-21:00", "9:30-13:30,17:00-21:00", "9:30-13:30,17:00-21:00", "9:30-13:30,17:00-21:00", "9:30-13:30,17:00-21:00"],
      descripcion: "Decoración muy bonita y personal amable. Pide: las tortitas, el tres leches o el rollo de canela. Para merendar tras los jardines.",
      tags: ["canela", "bolleria", "brunch", "insta"],
    },
  ],
};
