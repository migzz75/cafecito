import type { Ciudad } from './tipos';

/*
 * Menorca: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const menorca: Ciudad = {
  id: "menorca",
  nombre: "Menorca",
  actualizado: "diciembre de 2026",
  centro: [39.9442,4.0519],
  zoom: 9.5,
  bbox: { n: 40.015, s: 39.822, w: 3.787, e: 4.282 },
  cafes: [
    {
      id: "bubus-corner", nombre: "Bubu's Corner", zona: "Ciutadella", direccion: "Carrer del Nou de Juliol, 17",
      precio: null, fuente: "web", ll: [39.9996956,3.8370089], google: [4.8,177],
      horario: ["10:00-13:30", "9:00-13:30", "9:00-13:30", "9:00-13:30", "", "9:00-13:00", "9:00-13:30"],
      descripcion: "Precioso y con dos anfitrionas encantadoras. Pide: un sándwich y un matcha o un cold brew. Para el desayuno de las calas.",
      tags: ["especialidad", "matcha", "iced", "insta"],
    },
    {
      id: "la-mirienda", nombre: "La Mirienda", zona: "Maó", direccion: "Carrer del Claustre del Carme, 19",
      precio: null, fuente: "web", ll: [39.8886919,4.2667493], google: [5.0,48],
      horario: ["", "", "12:00-13:00,16:00-20:00", "12:00-13:00,16:00-20:00", "12:00-13:00,16:00-20:00", "10:30-13:30,16:00-20:00", "10:30-13:30"],
      descripcion: "En el mercado, con pastelitos caseros hechos con cariño. Pide: la tarta de zanahoria o los de masa fina. Para la merienda menorquina.",
      tags: ["especialidad", "bolleria"],
    },
    {
      id: "xeixa", nombre: "Xeixa", zona: "Cala Santandria", direccion: "Carrer del Signe Àries",
      precio: null, fuente: "web", ll: [39.9825915,3.8387013], google: [4.9,68],
      instagram: "xeixa_healthy_bar_menorca",
      horario: ["", "10:00-16:00", "10:00-16:00", "10:00-16:00", "10:00-16:00", "10:00-16:00", "10:00-16:00"],
      descripcion: "Sano, fresco y con opciones veganas. Pide: el brownie, la tarta de queso o un poke. Para después de la cala.",
      tags: ["vegano", "tartaqueso"],
    },
    {
      id: "shelby-menorca", nombre: "Shelby", zona: "Cala en Blanes", direccion: "Plaza España, 20",
      precio: null, fuente: "web", ll: [40.0027374,3.8017869], google: [4.8,373],
      horario: ["8:30-13:00", "8:30-13:00", "8:30-13:00", "", "8:30-13:00", "8:30-13:00", "8:30-13:00"],
      descripcion: "Brunch de vacaciones con pan sin gluten y platos veganos. Pide: los pancakes o el english breakfast. Para desayunar tarde; también dan cenas.",
      tags: ["brunch", "vegano", "singluten"],
    },
    {
      id: "cardenal-menorca", nombre: "Cardenal", zona: "Sant Lluís", direccion: "Carretera de Binibèquer",
      precio: null, fuente: "web", ll: [39.8340024,4.2393615], google: [5.0,46],
      horario: ["8:30-13:00", "8:30-13:00", "8:30-13:00", "8:30-13:00", "8:30-13:00", "8:30-13:00", ""],
      descripcion: "Auténtico, agradable y tranquilo, con tostador propio. Pide: un café con hielo de los suyos. Para el mejor café de la isla.",
      tags: ["especialidad", "iced", "tranquilo"],
    },
  ],
};
