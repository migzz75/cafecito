import type { Ciudad } from './tipos';

/*
 * Asturias: Avilés y la costa: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const asturias: Ciudad = {
  id: "asturias",
  nombre: "Asturias: Avilés y la costa",
  actualizado: "diciembre de 2026",
  centro: [43.5180,-5.6792],
  zoom: 9.3,
  bbox: { n: 43.57, s: 43.296, w: -5.94, e: -5.42 },
  cafes: [
    {
      id: "oniriko", nombre: "Oníriko", zona: "Avilés", direccion: "Calle Alfonso VII, 3",
      precio: null, fuente: "web", ll: [43.5557013,-5.9232551], google: [4.8,621],
      horario: ["9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00", "9:00-14:00"],
      descripcion: "Tostas de temporada que justifican el viaje a Avilés. Pide: el açaí o una tosta vegana; también hay para celíacos. Para el brunch de Asturias.",
      tags: ["especialidad", "brunch", "vegano", "singluten"],
    },
    {
      id: "calma-villaviciosa", nombre: "Calma", zona: "Villaviciosa", direccion: "C. del Agua, 1",
      precio: null, fuente: "web", ll: [43.4802043,-5.4350547], google: [4.9,176],
      horario: ["9:00-15:00", null, null, "9:00-15:00", null, "9:00-15:00", "9:00-15:00"],
      descripcion: "Repostería espectacular en un sitio acogedor. Pide: el roll de canela o una cookie de Lotus. Para la parada dulce en la costa asturiana.",
      tags: ["especialidad", "canela", "cookies", "matcha"],
    },
    {
      id: "deco-aviles", nombre: "DeCo", zona: "Avilés", direccion: "Plaza de Abastos Hermanos",
      precio: null, fuente: "web", ll: [43.5577697,-5.9231389], google: [4.8,147],
      horario: ["8:30-14:00", "8:30-14:00", "8:30-14:00", "8:30-14:00", "8:30-14:00", "8:30-14:00", ""],
      descripcion: "Dentro de la plaza de Abastos, con mimo y cero postureo. Pide: un flat white o un matcha con avena. Para el café más auténtico de Avilés.",
      tags: ["especialidad", "matcha", "avena"],
    },
    {
      id: "mis-dulces-26", nombre: "Mis Dulces 26", zona: "Avilés", direccion: "Calle Julia de la Riva, 5",
      precio: null, fuente: "web", ll: [43.5552358,-5.9248316], google: [4.7,620],
      horario: ["9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:30-13:30,17:00-20:00", ""],
      descripcion: "De las de volver a merendar una y otra vez. Pide: una galleta, el bizcocho de limón o algo con Nutella. Para la tarde de lluvia.",
      tags: ["bolleria", "cookies", "insta"],
    },
    {
      id: "bengala-aviles", nombre: "Bengala", zona: "Avilés", direccion: "Pl. Pedro Menéndez, 8",
      precio: null, fuente: "web", ll: [43.5584804,-5.9228436], google: [4.8,196],
      horario: ["8:00-15:00", "8:00-15:00", "8:00-15:00", "8:00-15:00", null, "8:00-15:00", "8:00-15:00"],
      descripcion: "Obrador propio y de los mejores cafés de la ciudad. Pide: la cookie de pistacho y chocolate blanco con un matcha. Para allí o para llevar.",
      tags: ["especialidad", "cookies", "matcha", "bolleria"],
    },
    {
      id: "sant-paul", nombre: "Sant Paul", zona: "Langreo", direccion: "C. Ramón Bautista Clavería, 12",
      precio: null, fuente: "web", ll: [43.3082937,-5.6923832], google: [4.8,45],
      horario: ["10:00-14:00,16:00-21:00", "9:00-14:00,16:00-21:00", "9:00-14:00,16:00-21:00", "9:00-14:00,16:00-21:00", "9:00-14:00,16:00-21:00", "9:00-14:30,17:30-22:00", ""],
      descripcion: "Amplia variedad y ambiente tranquilo. Pide: el rollo de canela o un pastel. Para la merienda de la cuenca.",
      tags: ["especialidad", "canela", "bolleria", "tranquilo"],
    },
  ],
};
