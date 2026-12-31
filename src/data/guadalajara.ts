import type { Ciudad } from './tipos';

/*
 * Guadalajara: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const guadalajara: Ciudad = {
  id: "guadalajara",
  nombre: "Guadalajara",
  actualizado: "diciembre de 2026",
  centro: [30.7124,-53.1172],
  zoom: 8.5,
  bbox: { n: 40.774, s: 20.651, w: -103.381, e: -2.854 },
  cafes: [
    {
      id: "la-celestina-brihuega", nombre: "La Celestina", zona: "Brihuega", direccion: "Pl. San Felipe",
      precio: null, fuente: "web", ll: [40.7615755,-2.8685671], google: [4.5,850],
      horario: ["", "9:30-13:30", "9:30-13:30", "9:30-13:30", "9:30-13:30,17:00-20:00", "9:30-13:30,17:00-20:00", "9:30-13:30,17:00-20:00"],
      descripcion: "Café y boutique con terraza en el pueblo de la lavanda. Pide: la limonada de lavanda o la tarta de zanahoria. Para rematar la visita a los campos.",
      tags: ["insta", "terraza", "bolleria", "tranquilo"],
    },
    {
      id: "beecoffee", nombre: "beecoffee", zona: "Guadalajara", direccion: "C. Mayor, 14",
      precio: null, fuente: "web", ll: [40.6331555,-3.1665193], google: [4.8,478],
      horario: ["8:30-13:30,17:00-20:00", "8:30-13:30,17:00-20:00", null, null, null, "9:00-13:30,17:00-20:00", "9:00-13:30,17:00-20:00"],
      descripcion: "Café con sabor a Colombia y Venezuela en la calle Mayor. Pide: la tosta de salmón o la tarta de queso. Para el brunch del centro; no es barato.",
      tags: ["especialidad", "tartaqueso", "brunch", "singluten"],
    },
    {
      id: "kuxnali", nombre: "Kuxnali", zona: "Guadalajara", direccion: "C. Manuel López Cotilla 1260",
      precio: null, fuente: "web", ll: [20.6740085,-103.3652759], google: [4.6,55],
      instagram: "kuxnalicafe",
      horario: ["", "9:00-20:30", "9:00-20:30", "", "", "9:30-19:00", "9:30-19:00"],
      descripcion: "Barista excelente y hasta un pasaporte cafetero. Pide: un latte o lo que Santiago te recomiende. Para aprender de café.",
      tags: ["especialidad"],
    },
    {
      id: "morato-guada", nombre: "Morato", zona: "Guadalajara", direccion: "Av España 1690",
      precio: null, fuente: "web", ll: [20.663281,-103.3630809], google: [4.7,88],
      horario: ["7:30-17:30", "7:30-17:30", "7:30-17:30", "7:30-17:30", "7:30-17:30", "8:30-12:30", ""],
      descripcion: "Música tranquila y ambiente muy ameno. Pide: el moka o el latte de taro. Para una mañana sin prisa.",
      tags: ["brunch", "tranquilo"],
    },
    {
      id: "autentico-guada", nombre: "Auténtico", zona: "Guadalajara", direccion: "C. Jesús García 1550",
      precio: null, fuente: "web", ll: [20.6891127,-103.3657458], google: [4.7,111],
      instagram: "autentico.mex",
      horario: ["9:30-18:30", "9:30-18:30", "9:30-18:30", "9:30-18:30", "9:30-18:30", "9:30-18:30", "9:30-18:30"],
      descripcion: "Desayunos mexicanos en una cafetería pequeñita. Pide: los chilaquiles o un smoothie. Para cambiar la tostada por algo con chispa.",
      tags: ["brunch"],
    },
    {
      id: "zielo-azuqueca", nombre: "Zielo", zona: "Azuqueca de Henares", direccion: "C. Francia, 2A",
      precio: null, fuente: "web", ll: [40.5660447,-3.2690881], google: [4.9,219],
      horario: [null, null, null, "8:00-13:00,15:00-17:00", null, null, null],
      descripcion: "Muy bonito y lleno de luz. Pide: el roll de canela, una cookie o el brioche. Para merendar bien en el Corredor.",
      tags: ["especialidad", "canela", "cookies", "bolleria", "insta"],
    },
  ],
};
