import type { Ciudad } from './tipos';

/*
 * Gandia y Xàtiva: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const gandia: Ciudad = {
  id: "gandia",
  nombre: "Gandia y Xàtiva",
  actualizado: "diciembre de 2026",
  centro: [38.9773,-0.3544],
  zoom: 9.8,
  bbox: { n: 39.0, s: 38.954, w: -0.544, e: -0.165 },
  cafes: [
    {
      id: "drop-xativa", nombre: "Drop", zona: "Xàtiva", direccion: "Carrer de la Reina, 60",
      precio: null, fuente: "web", ll: [38.9881106,-0.5286435], google: [4.8,185],
      horario: ["9:00-14:00", "9:00-14:00", null, null, null, "9:00-14:00", "9:00-14:00"],
      descripcion: "El brunch del que habla toda Xàtiva, y apto para celíacos. Pide: una tosta y un matcha. Para la parada antes de subir al castillo.",
      tags: ["especialidad", "brunch", "matcha", "singluten"],
    },
    {
      id: "sis-gandia", nombre: "SiS Coffee House", zona: "Gandia", direccion: "Plaça Major, 3",
      precio: null, fuente: "web", ll: [38.9664932,-0.1801301], google: [4.6,223],
      horario: ["8:00-15:00", "8:00-15:00", "8:00-15:00", "8:00-15:00", null, "9:00-13:00", "9:00-13:00"],
      descripcion: "Súper acogedor y en plena plaza Mayor. Pide: el cinnamon roll, una cookie o el brunch. Para quedar en Gandia.",
      tags: ["especialidad", "canela", "cookies", "brunch", "matcha"],
    },
    {
      id: "mafia-gandia", nombre: "Mafia Café", zona: "Gandia", direccion: "Av. d'Alacant, 6",
      precio: null, fuente: "web", ll: [38.9685212,-0.1801333], google: [5.0,136],
      instagram: "p",
      horario: ["8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "9:00-13:00", ""],
      descripcion: "Buen ambiente y el café más alabado de Gandia. Pide: un matcha o un flat white con donut. Para hacerte fan.",
      tags: ["especialidad", "matcha", "bolleria"],
    },
  ],
};
