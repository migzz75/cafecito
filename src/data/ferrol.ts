import type { Ciudad } from './tipos';

/*
 * Ferrol: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const ferrol: Ciudad = {
  id: "ferrol",
  nombre: "Ferrol",
  actualizado: "diciembre de 2026",
  centro: [43.4849,-8.2315],
  zoom: 14.3,
  bbox: { n: 43.498, s: 43.472, w: -8.247, e: -8.216 },
  cafes: [
    {
      id: "dixi-ferrol", nombre: "Dixi", zona: "Ferrol", direccion: "C. de María, 25",
      precio: null, fuente: "web", ll: [43.4856804,-8.2308947], google: [4.8,101],
      instagram: "dixicafeteria",
      horario: ["8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00", "9:00-21:00", "9:00-14:00"],
      descripcion: "Muchísima variedad de matcha en pleno centro. Pide: un matcha con coco o un bagel, y tarta de tres chocolates. Para la merienda moderna de Ferrol.",
      tags: ["matcha", "brunch", "iced", "bolleria"],
    },
    {
      id: "cafetea-ferrol", nombre: "Cafetea", zona: "Ferrol", direccion: "Rúa Magdalena, 78",
      precio: null, fuente: "web", ll: [43.4840942,-8.2320325], google: [4.9,117],
      horario: ["10:00-13:30,17:00-20:00", "10:00-13:30,17:00-20:00", null, "10:00-13:30,17:00-20:00", null, "10:00-14:00", ""],
      descripcion: "Rincón con buena música y café de especialidad en la Magdalena. Pide: un matcha con galleta o un batido. Para la pausa de las compras.",
      tags: ["especialidad", "matcha", "cookies"],
    },
  ],
};
