import type { Ciudad } from './tipos';

/*
 * Albacete: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const albacete: Ciudad = {
  id: "albacete",
  nombre: "Albacete",
  actualizado: "diciembre de 2026",
  centro: [38.9943,-1.8558],
  zoom: 14.3,
  bbox: { n: 39.007, s: 38.981, w: -1.873, e: -1.839 },
  cafes: [
    {
      id: "bella-albacete", nombre: "Bella", zona: "Albacete", direccion: "C. Gaona, 1",
      precio: null, fuente: "web", ll: [38.9933789,-1.8540733], google: [5.0,78],
      horario: ["8:30-13:30,16:00-20:30", "8:30-13:30,16:00-20:30", "8:30-13:30,16:00-20:30", "8:30-13:30,16:00-20:30", null, "9:00-13:30,16:00-20:30", "9:00-13:30,16:00-20:30"],
      descripcion: "Increíble para pasar el rato tranquilo, con tazas preciosas. Pide: una tostada o algo de pistacho con un matcha. Para el café especial de Albacete.",
      tags: ["especialidad", "matcha", "tranquilo", "insta"],
    },
    {
      id: "la-golosa", nombre: "La Golosa", zona: "Albacete", direccion: "C. Rosario, 35",
      precio: null, fuente: "web", ll: [38.9934531,-1.8566411], google: [4.8,45],
      instagram: "lagolosa_coffee",
      horario: ["8:30-14:00,16:00-22:00", "8:30-14:00,16:00-22:00", "8:30-14:00,16:00-22:00", "8:30-14:00,16:00-22:00", "8:30-14:00,16:00-22:00", "9:30-23:00", ""],
      descripcion: "Cada sala decorada de una manera, y hasta los baños. Pide: un batido y un dulce. Para la merienda con más fotos.",
      tags: ["brunch", "bolleria", "insta"],
    },
    {
      id: "la-noguera", nombre: "La Noguera", zona: "Albacete", direccion: "C. Zapateros, 8",
      precio: [2.2], precioVisto: "enero de 2027", fuente: "web", ll: [38.9952837,-1.8575263], google: [4.9,225],
      horario: ["10:00-14:00,16:00-21:00", "10:00-14:00,16:00-21:00", "10:00-14:00,16:00-21:00", "10:00-14:00", "", "10:00-14:00,16:00-21:00", "10:00-14:00,16:00-21:00"],
      descripcion: "Obrador de tartas de queso con ideas propias. Pide: la de parmesano o la de pistacho. Para volver a por la que te faltó; se agotan.",
      tags: ["tartaqueso", "especialidad", "matcha"],
    },
    {
      id: "golosa-street", nombre: "La Golosa Street", zona: "Albacete", direccion: "Pje. de la Posada, 4",
      precio: null, fuente: "web", ll: [38.9928517,-1.8570746], google: [4.7,64],
      marca: "La Golosa",
      horario: ["8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "9:00-13:30", ""],
      descripcion: "La hermana pequeña de La Golosa, igual de bonita. Pide: el cinnamon roll o algo de pistacho con un matcha. Para el dulce sobre la marcha.",
      tags: ["canela", "matcha", "bolleria", "insta"],
    },
  ],
};
