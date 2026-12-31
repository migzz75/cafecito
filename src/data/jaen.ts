import type { Ciudad } from './tipos';

/*
 * Jaén: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const jaen: Ciudad = {
  id: "jaen",
  nombre: "Jaén",
  actualizado: "diciembre de 2026",
  centro: [37.9337,-3.7117],
  zoom: 9.5,
  bbox: { n: 38.111, s: 37.757, w: -3.804, e: -3.354 },
  cafes: [
    {
      id: "concept-jaen", nombre: "Cøncept Lab", zona: "Jaén", direccion: "P.º de España, 12",
      precio: null, fuente: "web", ll: [37.7830806,-3.7893347], google: [4.7,122],
      horario: ["8:30-13:30,16:00-19:00", "8:30-13:30,16:00-19:00", null, null, null, "8:30-13:30,16:00-19:00", "8:30-13:30,16:00-19:00"],
      descripcion: "Minimalista y con barista de verdad. Pide: un matcha, un açaí o un cruasán. Para probar la especialidad en Jaén.",
      tags: ["especialidad", "matcha", "bolleria", "insta"],
    },
    {
      id: "vander-jaen", nombre: "Vander", zona: "Jaén", direccion: "C. del Rastro, 5",
      precio: null, fuente: "web", ll: [37.7688093,-3.7874429], google: [4.7,199],
      instagram: "vander_coffee",
      horario: ["9:30-12:30,16:30-19:30", "9:30-12:30,16:30-19:30", "9:30-12:30,16:30-19:30", "9:30-12:30,16:30-19:30", "9:30-12:30,16:30-19:30", "9:30-12:30,16:30-19:30", ""],
      descripcion: "Pequeño, con encanto y café espectacular en un pasaje. Pide: un flat white con algo de bollería. Para el momento de lujo del día.",
      tags: ["especialidad", "bolleria"],
    },
    {
      id: "masqdulce", nombre: "Masqdulce", zona: "Linares", direccion: "C. Julio Burell, 11",
      precio: null, fuente: "web", ll: [38.0985134,-3.6340911], google: [4.7,260],
      horario: ["8:00-13:00,15:30-21:00", "8:00-13:00,15:30-21:00", "8:00-13:00,15:30-21:00", "8:00-13:00,15:30-21:00", "8:00-13:00,15:30-21:00", "9:00-13:00,15:30-21:00", "9:00-13:00,15:30-21:00"],
      descripcion: "Un sueño para celíacos: pan, galletas y tartas sin gluten. Pide: la red velvet, un cupcake o un gofre. Para merendar todos lo mismo.",
      tags: ["singluten", "bolleria", "cookies"],
    },
    {
      id: "coffee-garden-ubeda", nombre: "Coffee Garden", zona: "Úbeda", direccion: "C. Real, 46",
      precio: null, fuente: "web", ll: [38.0092948,-3.3689722], google: [4.5,567],
      horario: ["7:30-13:00,15:30-20:30", "7:30-13:00,15:30-20:30", "7:30-13:00,15:30-20:30", "7:30-13:00,15:30-20:30", "7:30-13:00,15:30-20:30", "8:00-14:00,15:30-20:30", "8:00-14:00,15:30-20:30"],
      descripcion: "Patio bonito en ciudad renacentista; también es vermutería. Pide: el ochío o un dulce. Para desayunar entre palacios.",
      tags: ["brunch", "singluten", "bolleria"],
    },
    {
      id: "quesos-sentidos", nombre: "Quesos y Sentidos", zona: "Jaén", direccion: "C. Manuel Caballero Venzalá",
      precio: null, fuente: "web", ll: [37.7818572,-3.7888468], google: [4.8,371],
      horario: ["8:30-12:00,16:00-20:00", "8:30-12:00,16:00-20:00", "8:30-12:00,16:00-20:00", "8:30-12:00,16:00-20:00", "8:30-12:00,16:00-20:00", "8:30-12:00,16:00-20:00", "16:00-20:00"],
      descripcion: "Desayunos especiales con café de especialidad. Pide: la tarta de queso con pistacho o la tostada gratinada. Para queseros sin remedio.",
      tags: ["especialidad", "tartaqueso", "brunch"],
    },
  ],
};
