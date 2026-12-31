import type { Ciudad } from './tipos';

/*
 * Badajoz y Mérida: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const badajoz: Ciudad = {
  id: "badajoz",
  nombre: "Badajoz y Mérida",
  actualizado: "diciembre de 2026",
  centro: [38.8782,-6.9859],
  zoom: 14.1,
  bbox: { n: 38.895, s: 38.861, w: -7.01, e: -6.962 },
  cafes: [
    {
      id: "im-coffee", nombre: "I'm Coffee", zona: "Badajoz", direccion: "Av. de Elvas, S/N",
      precio: null, fuente: "web", ll: [38.8834398,-6.9948685], google: [4.4,211],
      horario: ["8:30-13:00,16:00-20:00", "8:30-13:00,16:00-20:00", "8:30-13:00,16:00-20:00", "8:30-13:00,16:00-20:00", "8:30-13:00,16:00-20:00", "8:30-13:00,16:00-20:00", "8:30-13:00,16:00-20:00"],
      descripcion: "Rápido y con leches vegetales, sin gluten y sin lactosa. Pide: el cromboloni o algo de pistacho. Para la merienda de Badajoz.",
      tags: ["bolleria", "singluten", "avena"],
    },
    {
      id: "con-nata", nombre: "Con Nata", zona: "Badajoz", direccion: "Pl. de los Alféreces, 3",
      precio: null, fuente: "web", ll: [38.8729179,-6.976849], google: [4.9,52],
      horario: ["9:00-14:00,16:00-20:30", "9:00-14:00,16:00-20:00", "9:00-14:00,16:00-20:00", "9:00-14:00,16:00-20:00", "9:00-14:00,16:00-20:00", "9:00-14:00,16:00-21:00", "9:00-14:00,16:00-20:00"],
      descripcion: "Tostadas especiales y diferentes en pan de masa madre. Pide: los benedictinos, un açaí o un matcha. Para el brunch de Badajoz.",
      tags: ["brunch", "matcha"],
    },
    {
      id: "floco-alfereces", nombre: "Floco", zona: "Badajoz", direccion: "Pl. de los Alféreces, 4",
      precio: [1.7], precioVisto: "2025", fuente: "web", ll: [38.8726914,-6.9770328], google: [4.2,1341],
      marca: "Floco",
      horario: ["8:00-21:00", "8:00-21:00", "8:00-21:00", null, null, "8:00-21:00", "8:00-21:00"],
      descripcion: "Moderno, minimalista y siempre con gente merendando. Pide: el gofre, la crep o una tostada. Para la tarde de viernes en Badajoz.",
      tags: ["especialidad", "bolleria"],
    },
  ],
};
