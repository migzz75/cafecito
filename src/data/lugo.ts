import type { Ciudad } from './tipos';

/*
 * Lugo: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const lugo: Ciudad = {
  id: "lugo",
  nombre: "Lugo",
  actualizado: "diciembre de 2026",
  centro: [43.2233,-7.3242],
  zoom: 8.5,
  bbox: { n: 43.681, s: 42.766, w: -7.62, e: -7.028 },
  cafes: [
    {
      id: "urbe-lugo", nombre: "Urbe", zona: "Lugo", direccion: "Rúa Nova, 37",
      precio: null, fuente: "web", ll: [43.0115291,-7.5594055], google: [4.7,395],
      instagram: "urbe.cafe",
      horario: ["9:00-14:00,16:00-21:00", "9:00-14:00,16:00-21:00", "9:00-14:00,16:00-21:00", null, null, "9:00-14:00,16:00-21:00", "9:00-14:00,16:00-21:00"],
      descripcion: "Juegos de mesa, libros y perros bienvenidos en la Rúa Nova. Pide: una crep, el brownie o un matcha. Para pasar la tarde de lluvia.",
      tags: ["especialidad", "matcha", "tranquilo", "bolleria"],
    },
    {
      id: "guayoyo-sarria", nombre: "Guayoyo", zona: "Sarria", direccion: "R. Da Liberdade",
      precio: null, fuente: "web", ll: [42.7776118,-7.4092858], google: [4.9,671],
      horario: ["7:00-13:30,16:00-20:00", null, "7:00-13:30,16:00-20:00", "7:00-13:30,16:00-20:00", null, "7:30-13:30", "7:30-13:30"],
      descripcion: "Tostador propio y parada querida del Camino, con sello y todo. Pide: la focaccia o la tostada de aguacate. Para arrancar la etapa con buen café.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "delicias-ribadeo", nombre: "Delicias Roasters", zona: "Ribadeo", direccion: "Rúa Doutor Moreda",
      precio: null, fuente: "web", ll: [43.5362454,-7.0431056], google: [4.6,695],
      horario: ["9:00-13:30,17:30-20:00", "9:00-13:30,17:30-20:00", "9:00-13:30", "", "9:00-13:30,17:30-20:00", "9:00-14:00,17:30-20:00", "9:00-14:00,17:30-20:00"],
      descripcion: "Amplio, muy bien decorado y con café tostado por ellos. Pide: una tosta y un flat white. Para la parada camino de As Catedrais.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "ene-eme", nombre: "Ene & Eme", zona: "Lugo", direccion: "Pr. Maior, 15",
      precio: null, fuente: "web", ll: [43.0097292,-7.5573945], google: [4.5,97],
      horario: ["8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-22:00", "10:00-22:00", ""],
      descripcion: "Muy tranquilo y con un ambiente que relaja. Pide: un bagel, la tostada de hummus o un matcha. Para un brunch en pareja.",
      tags: ["brunch", "matcha", "tranquilo", "insta"],
    },
    {
      id: "mimos-viveiro", nombre: "Mimos", zona: "Viveiro", direccion: "Rúa Otero Pedrayo, 2",
      precio: null, fuente: "web", ll: [43.6688882,-7.6053236], google: [4.7,177],
      horario: ["8:00-14:00", "8:00-14:00", "8:00-14:00", "8:00-14:00", "", "9:00-14:00", "9:00-14:00"],
      descripcion: "Desayuno estupendo a precio muy competente. Pide: las tortitas o la tostada de queso crema y pavo. Para arrancar en la Mariña.",
      tags: ["brunch", "bolleria"],
    },
    {
      id: "lento-ribadeo", nombre: "Lento", zona: "Ribadeo", direccion: "Rúa Ramón González, 2",
      precio: null, fuente: "web", ll: [43.5372138,-7.0432415], google: [4.6,16],
      horario: ["", "9:00-15:00,17:30-19:30", "9:00-15:00,17:30-19:30", "9:00-15:00,17:30-19:30", "9:00-15:00,17:30-19:30", "9:00-15:00,17:30-19:30", "9:00-15:00"],
      descripcion: "Dulces de familia para tomarse con calma. Pide: el rollo de canela, espectacular, o el brownie. Para antes de As Catedrais.",
      tags: ["especialidad", "canela", "bolleria"],
    },
  ],
};
