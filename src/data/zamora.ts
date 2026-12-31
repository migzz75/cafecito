import type { Ciudad } from './tipos';

/*
 * Zamora: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const zamora: Ciudad = {
  id: "zamora",
  nombre: "Zamora",
  actualizado: "diciembre de 2026",
  centro: [41.5069,-5.7441],
  zoom: 14.3,
  bbox: { n: 41.52, s: 41.492, w: -5.76, e: -5.727 },
  cafes: [
    {
      id: "baburu-zamora", nombre: "Baburu", zona: "Zamora", direccion: "Pl. del Maestro, 2",
      precio: null, fuente: "web", ll: [41.5075122,-5.7431463], google: [4.6,261],
      horario: ["9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:30-13:30,16:00-20:00", "9:30-13:30,16:00-20:00"],
      descripcion: "Bonita, moderna y pequeña, con el mejor café de Zamora. Pide: una tosta o un cruasán con latte. Para la tarde tranquila de la ciudad.",
      tags: ["especialidad"],
    },
    {
      id: "express-zamora", nombre: "Café Express", zona: "Zamora", direccion: "Ronda de San Torcuato, 13",
      precio: null, fuente: "web", ll: [41.5080785,-5.7453325], google: [4.8,55],
      instagram: "cafeexpresszamora",
      horario: ["7:00-15:00", "7:00-15:00", "7:00-15:00", "7:00-15:00", "7:00-15:00", "", ""],
      descripcion: "Bagels, matcha y dulces para llevar o quedarse. Pide: el bagel de salmón o la red velvet; hay sin gluten. Para el toque moderno de Zamora.",
      tags: ["matcha", "brunch", "singluten", "bolleria"],
    },
    {
      id: "odreams-zamora", nombre: "O'Dreams Zamora", zona: "Zamora", direccion: "C. de San Miguel, 1",
      precio: null, fuente: "web", ll: [41.5056426,-5.7429051], google: [4.7,49],
      marca: "O'Dreams",
      horario: ["9:30-14:00,16:00-20:00", "9:30-14:00,16:00-20:00", "9:30-14:00,16:00-20:00", "9:30-14:00,16:00-20:00", "9:30-14:00,16:00-20:00", "10:00-14:00,17:00-21:00", ""],
      descripcion: "Donuts, batidos y decoración de cuento. Pide: el donut que más te mire. Para la merienda con amigos.",
      tags: ["bolleria", "insta"],
    },
    {
      id: "la-golosa-zamora", nombre: "La Golosa", zona: "Zamora", direccion: "C. Flores de San Pablo",
      precio: null, fuente: "web", ll: [41.5042151,-5.7420619], google: [4.5,701],
      horario: [null, "8:30-14:00,16:00-21:00", null, null, null, "8:30-14:00,16:00-21:00", "9:15-14:00,16:00-21:00"],
      descripcion: "Cafetería de libro, acogedora y con vitrina peligrosa. Pide: la tarta de queso de pistacho. Para la merienda clásica de Zamora.",
      tags: ["tartaqueso", "bolleria", "insta"],
    },
  ],
};
