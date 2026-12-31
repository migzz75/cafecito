import type { Ciudad } from './tipos';

/*
 * Antequera y Vélez: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const antequera: Ciudad = {
  id: "antequera",
  nombre: "Antequera y Vélez",
  actualizado: "diciembre de 2026",
  centro: [36.7755,-4.1034],
  zoom: 14.3,
  pueblo: true,
  bbox: { n: 36.788, s: 36.763, w: -4.119, e: -4.088 },
  cafes: [
    {
      id: "gardenia-velez", nombre: "Gardenia", zona: "Vélez-Málaga", direccion: "C. Cam. Viejo de Malaga, 14",
      precio: null, fuente: "web", ll: [36.7764657,-4.103529], google: [4.4,56],
      horario: ["9:00-14:00,16:30-21:00", "9:00-14:00,16:30-21:00", "9:00-14:00,16:30-21:00", "9:00-14:00,16:30-21:00", "9:00-14:00,16:30-21:00", "8:00-18:00", "8:00-21:00"],
      descripcion: "Trato inmejorable para desayunar o merendar. Pide: una arepa, una tarta o el bocadillo de pulled pork. Para cualquier hora.",
      tags: ["brunch", "especialidad"],
    },
    {
      id: "buena-espiga", nombre: "La Buena Espiga", zona: "Vélez-Málaga", direccion: "C. Cam. Viejo de Malaga, 27",
      precio: null, fuente: "web", ll: [36.7746183,-4.1032983], google: [4.8,115],
      descripcion: "Sorpresa: café de especialidad con pitufo de lomo de orza. Pide: justo eso. Para el desayuno andaluz con buen café.",
      tags: ["especialidad"],
    },
  ],
};
