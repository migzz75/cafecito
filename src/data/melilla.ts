import type { Ciudad } from './tipos';

/*
 * Melilla: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const melilla: Ciudad = {
  id: "melilla",
  nombre: "Melilla",
  actualizado: "diciembre de 2026",
  centro: [35.2886,-2.9399],
  zoom: 14.3,
  bbox: { n: 35.305, s: 35.272, w: -2.956, e: -2.924 },
  cafes: [
    {
      id: "makan-melilla", nombre: "Makan", zona: "Melilla", direccion: "P.º Marítimo Francisco Mir Berlanga, 9-10",
      precio: null, fuente: "web", ll: [35.2837428,-2.9389446], google: [4.8,244],
      horario: ["9:00-12:30,16:30-20:30", "9:00-12:30,16:30-20:30", null, "9:00-12:30,16:30-20:30", null, "9:30-13:00,16:30-21:00", "9:30-13:00,16:30-21:00"],
      descripcion: "Con mucho encanto y en el paseo marítimo. Pide: el cinnamon roll, el brioche o una tostada. Para merendar frente a la playa.",
      tags: ["especialidad", "canela", "bolleria"],
    },
    {
      id: "matilda-melilla", nombre: "It's Matilda", zona: "Melilla", direccion: "C. Gral. Prim, 7",
      precio: [1.6], precioVisto: "enero de 2027", fuente: "web", ll: [35.2934362,-2.9409443], google: [4.3,210],
      horario: ["8:00-13:00,16:30-21:00", "8:00-13:00,16:30-21:00", "8:00-13:00,16:30-21:00", null, null, "8:30-13:30,16:30-21:30", ""],
      descripcion: "Grande, acogedora y casi siempre llena. Pide: una tarta o algo de pistacho. Para la merienda de Melilla.",
      tags: ["bolleria"],
    },
  ],
};
