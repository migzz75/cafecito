import type { Ciudad } from './tipos';

/*
 * Costa de la Luz: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const costadelaluz: Ciudad = {
  id: "costadelaluz",
  nombre: "Costa de la Luz",
  actualizado: "diciembre de 2026",
  centro: [36.0996,-5.8092],
  zoom: 9.6,
  bbox: { n: 36.435, s: 36.001, w: -6.194, e: -5.59 },
  cafes: [
    {
      id: "numero-c", nombre: "Número C", zona: "Tarifa", direccion: "Juan Trejo, 7",
      precio: null, fuente: "web", ll: [36.013294,-5.6073169], google: [4.7,409],
      horario: ["9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00"],
      descripcion: "El mejor café de Tarifa, para puristas y surferos. Pide: el rollo de canela o un bagel con capuchino. Para antes de coger viento.",
      tags: ["especialidad", "canela", "brunch"],
    },
    {
      id: "singular-canos", nombre: "The Singular Coffee", zona: "Los Caños de Meca", direccion: "Av. Trafalgar, 80",
      precio: [2.6], precioVisto: "diciembre de 2025", fuente: "web", ll: [36.1858731,-6.0112099], google: [4.4,877],
      horario: ["9:00-14:00", "", "9:00-14:00", "9:00-14:00", "10:00-14:00", "9:00-13:30,16:00-19:30", "9:00-13:30,16:00-19:30"],
      descripcion: "Desayunos brutales a un paso de Trafalgar. Pide: el cinnamon roll o una tosta campera. Para arrancar el día de playa.",
      tags: ["especialidad", "canela", "brunch"],
    },
    {
      id: "color-tarifa", nombre: "Color Café", zona: "Tarifa", direccion: "C. Batalla del Salado, 52",
      precio: null, fuente: "web", ll: [36.0170921,-5.6072196], google: [4.8,561],
      horario: [null, null, null, "9:00-17:00", null, null, null],
      descripcion: "Buena energía, decoración alegre y hasta tarot. Pide: un açaí, una crep o una tosta; hay sin gluten. Para el Tarifa más hippie.",
      tags: ["especialidad", "brunch", "singluten", "insta"],
    },
    {
      id: "helenas", nombre: "Helena's Kitchen", zona: "Tarifa", direccion: "Mar Adriatico, 28",
      precio: null, fuente: "web", ll: [36.0237285,-5.6118749], google: [4.6,399],
      horario: ["9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00"],
      descripcion: "Platos veganos y presentación bonita. Pide: un açaí, un smoothie o una tosta. Para el desayuno sano de Tarifa.",
      tags: ["brunch", "vegano"],
    },
    {
      id: "cafe-azul", nombre: "Café Azul", zona: "Tarifa", direccion: "C. Batalla del Salado, 8",
      precio: null, fuente: "web", ll: [36.0146866,-5.6047916], google: [4.7,1634],
      horario: ["8:30-13:45", "8:30-13:45", "8:30-13:45", "8:30-13:45", "8:30-13:45", "8:30-13:45", "8:30-13:45"],
      descripcion: "Encantador, con patio y años de fama. Pide: el muesli, una crep o el mollete; hay pan sin gluten. Para el desayuno clásico de Tarifa.",
      tags: ["brunch", "singluten", "insta"],
    },
    {
      id: "el-sorbito", nombre: "El Sorbito", zona: "Chiclana", direccion: "Ctra. de la Barrosa",
      precio: null, fuente: "web", ll: [36.369929,-6.1793836], google: [4.7,249],
      horario: ["9:00-13:00", null, null, null, null, "9:00-13:30,16:30-20:00", "9:00-13:30,16:30-20:00"],
      descripcion: "Merienda para golosos y para fitness. Pide: la tarta de queso, un açaí o el mollete. Para ir en pareja.",
      tags: ["tartaqueso", "brunch"],
    },
    {
      id: "bongout", nombre: "Bongout", zona: "Chiclana", direccion: "C. Mendizábal, 15",
      precio: null, fuente: "web", ll: [36.4230267,-6.1448178], google: [5.0,54],
      horario: ["8:00-13:30,16:30-20:30", "8:00-13:30,16:30-20:30", "8:00-13:30,16:30-20:30", "8:00-13:30,16:30-20:30", "8:00-13:30,16:30-20:30", "9:00-13:30,17:00-20:30", "9:00-13:30,17:00-20:30"],
      descripcion: "Café fantástico y tartas de caerse de espaldas. Pide: la de queso payoyo. Para la mejor merienda de Chiclana.",
      tags: ["especialidad", "tartaqueso", "bolleria"],
    },
    {
      id: "amai-conil", nombre: "Amai", zona: "Conil", direccion: "Carr. del Pradillo",
      precio: null, fuente: "web", ll: [36.2860631,-6.0918669], google: [4.4,46],
      horario: ["", "", "9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00"],
      descripcion: "Buen trato y música para una mañana larga. Pide: el sándwich de pastrami, la tosta de salmón o la tarta de queso. Para el brunch de Conil.",
      tags: ["brunch", "tartaqueso"],
    },
  ],
};
