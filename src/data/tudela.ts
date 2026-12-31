import type { Ciudad } from './tipos';

/*
 * Tudela y Tafalla: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const tudela: Ciudad = {
  id: "tudela",
  nombre: "Tudela y Tafalla",
  actualizado: "diciembre de 2026",
  centro: [42.0605,-1.6089],
  zoom: 14.3,
  pueblo: true,
  bbox: { n: 42.075, s: 42.046, w: -1.626, e: -1.591 },
  cafes: [
    {
      id: "bloom-tudela", nombre: "Bloom", zona: "Tudela", direccion: "C. Carnicerías",
      precio: null, fuente: "web", ll: [42.062701,-1.6064692], google: [4.7,20],
      instagram: "bloom_specialtycoffee_",
      horario: ["9:00-20:00", "9:00-20:00", "8:30-20:00", "8:30-20:00", "8:30-23:00", "9:00-23:00", "9:00-16:00"],
      descripcion: "Nuevo, precioso y con mucho sin gluten: la especialidad llega a Tudela. Pide: una cookie o una tostada con buen café. Para estrenarlo cuanto antes.",
      tags: ["especialidad", "cookies", "singluten", "insta"],
    },
    {
      id: "tres-delicias", nombre: "Tres Delicias", zona: "Tudela", direccion: "Av. de la Argentina, 3",
      precio: null, fuente: "web", ll: [42.0582396,-1.6112905], google: [4.4,362],
      horario: ["7:00-14:00,17:00-20:00", "7:00-14:00,17:00-20:00", "7:00-14:00,17:00-20:00", "7:00-14:00,17:00-20:00", "7:00-14:00,17:00-20:00", "7:00-14:00", "7:00-14:00"],
      descripcion: "Céntrica y con de todo, también para celíacos. Pide: un bagel, una tostada o un dulce. Para desayunar en Tudela sin pensarlo mucho.",
      tags: ["bolleria", "brunch", "singluten"],
    },
  ],
};
