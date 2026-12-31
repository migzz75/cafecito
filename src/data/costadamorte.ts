import type { Ciudad } from './tipos';

/*
 * Costa da Morte y Noia: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const costadamorte: Ciudad = {
  id: "costadamorte",
  nombre: "Costa da Morte y Noia",
  actualizado: "diciembre de 2026",
  centro: [42.9980,-8.7898],
  zoom: 9.1,
  pueblo: true,
  bbox: { n: 43.225, s: 42.771, w: -9.045, e: -8.676 },
  cafes: [
    {
      id: "ceibo", nombre: "Ceibo", zona: "Carballo", direccion: "Rúa Camiño Novo, 18",
      precio: null, fuente: "web", ll: [43.2128861,-8.6911595], google: [4.9,39],
      instagram: "ceibocafe_",
      horario: ["8:00-13:30,17:00-19:30", "8:00-13:30,17:00-19:30", null, "8:00-13:30,17:00-19:30", "8:00-13:30,17:00-20:00", "9:00-13:30", "9:00-13:30"],
      descripcion: "Acogedor, rápido y cercano. Pide: una tostada con un matcha; hay sin gluten. Para el café de especialidad de Carballo.",
      tags: ["especialidad", "matcha", "singluten"],
    },
    {
      id: "magnolias-noia", nombre: "Magnolias", zona: "Noia", direccion: "Rúa Ferreiro, 14",
      precio: null, fuente: "web", ll: [42.7834485,-8.8867923], google: [4.6,38],
      horario: [null, "8:30-14:00,17:30-20:30", "8:30-14:00,17:30-20:30", null, null, "9:00-14:00,17:30-20:30", "9:00-14:00,17:30-20:30"],
      descripcion: "El que te recomienda la gente del pueblo. Pide: una tosta o un dulce con matcha. Para desayunar en Noia.",
      tags: ["matcha", "brunch", "bolleria"],
    },
    {
      id: "babilonia-noia", nombre: "Babilonia", zona: "Noia", direccion: "Rúa Cantón",
      precio: null, fuente: "web", ll: [42.7831048,-8.8883924], google: [4.4,281],
      horario: ["8:30-14:00,17:00-21:00", "", "", "8:30-14:00,17:00-21:00", "8:30-14:00,17:00-21:00", "8:30-14:00,17:00-21:00", "8:30-14:00,17:00-21:00"],
      descripcion: "Pequeño, acogedor y te sientes siempre bienvenido. Pide: la tostada de jamón o un dulce; hay sin gluten. Para el brunch de la ría.",
      tags: ["brunch", "matcha", "singluten"],
    },
    {
      id: "a-fonte", nombre: "A Fonte", zona: "Vimianzo", direccion: "R. da Torre, 9",
      precio: null, fuente: "web", ll: [43.111226,-9.0299619], google: [4.8,224],
      horario: ["7:00-14:00", "7:00-14:00", null, "7:00-14:00", null, "7:30-14:00", ""],
      descripcion: "Muy agradable, al lado del castillo. Pide: las tortitas o una tosta de jamón; hay sin gluten. Para la ruta por la Costa da Morte.",
      tags: ["brunch", "singluten", "bolleria"],
    },
  ],
};
