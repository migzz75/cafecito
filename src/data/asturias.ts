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
  bbox: { n: 43.57, s: 43.468, w: -5.938, e: -5.42 },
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
  ],
};
