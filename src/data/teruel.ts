import type { Ciudad } from './tipos';

/*
 * Teruel: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const teruel: Ciudad = {
  id: "teruel",
  nombre: "Teruel",
  actualizado: "diciembre de 2026",
  centro: [40.3459,-1.1086],
  zoom: 14.3,
  bbox: { n: 40.362, s: 40.33, w: -1.124, e: -1.093 },
  cafes: [
    {
      id: "luma-teruel", nombre: "Luma", zona: "Teruel", direccion: "Ctra. Alcañiz, 39",
      precio: null, fuente: "web", ll: [40.3497104,-1.1092885], google: [4.9,408],
      horario: ["", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00"],
      descripcion: "Café del bueno y repostería sabrosísima. Pide: el cinnamon roll, la tarta de queso o un bagel. Para demostrar que Teruel existe.",
      tags: ["especialidad", "canela", "tartaqueso", "matcha", "brunch"],
    },
    {
      id: "milano-teruel", nombre: "Caffè Milano", zona: "Teruel", direccion: "C. el Salvador, 20",
      precio: null, fuente: "web", ll: [40.3421264,-1.1079927], google: [4.9,140],
      horario: ["8:30-13:30", "8:30-13:30", "8:30-13:30", "8:30-13:30", null, "", ""],
      descripcion: "Café recién tostado con acento italiano. Pide: el cruasán de pistacho con chai latte. Para el desayuno en pareja.",
      tags: ["especialidad", "bolleria"],
    },
  ],
};
