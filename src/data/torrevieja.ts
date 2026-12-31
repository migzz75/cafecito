import type { Ciudad } from './tipos';

/*
 * Torrevieja y Vega Baja: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const torrevieja: Ciudad = {
  id: "torrevieja",
  nombre: "Torrevieja y Vega Baja",
  actualizado: "diciembre de 2026",
  centro: [38.0302,-0.8049],
  zoom: 10.1,
  bbox: { n: 38.096, s: 37.919, w: -0.959, e: -0.651 },
  cafes: [
    {
      id: "mania-torrevieja", nombre: "Manía", zona: "Torrevieja", direccion: "Calle Ramón Gallud, 163",
      precio: null, fuente: "web", ll: [37.9777995,-0.6736541], google: [4.7,314],
      horario: ["8:00-19:00", "8:00-19:00", "8:00-19:00", "8:00-19:00", null, "9:00-18:00", "9:00-18:00"],
      descripcion: "La dueña vive el café y se nota. Pide: unas medialunas o los syrniki, tortitas de queso ucranianas. Para el mejor café de Torrevieja.",
      tags: ["especialidad", "matcha", "bolleria"],
    },
    {
      id: "blur-torrevieja", nombre: "Blur", zona: "Torrevieja", direccion: "C. Timonel, 9",
      precio: [4.4], precioVisto: "junio de 2026", fuente: "web", ll: [37.9772182,-0.665663], google: [4.7,487],
      horario: ["9:00-17:00", "9:00-17:00", null, null, null, "9:00-17:00", "9:00-17:00"],
      descripcion: "Diseño, brunch y mar cerca. Pide: el sándwich de pastrami con un matcha. Para el domingo largo; no es barato.",
      tags: ["especialidad", "brunch", "matcha", "insta"],
    },
    {
      id: "vimacchiata", nombre: "La Vimacchiata", zona: "Orihuela", direccion: "C/ Obispo Rocamora, 15",
      precio: null, fuente: "web", ll: [38.0838797,-0.9440432], google: [4.6,88],
      horario: ["7:00-16:00", "7:00-16:00", "7:00-16:00", "7:00-16:00", "7:00-23:30", "8:00-23:30", "8:30-21:00"],
      descripcion: "Bonita, limpia y cerca del río. Pide: el cruasán de pistacho o las tortitas. Para desayunar en Orihuela.",
      tags: ["bolleria", "matcha"],
    },
    {
      id: "coffee-toffee", nombre: "Coffee and Toffee", zona: "Torrevieja", direccion: "C. Joaquín Chapaprieta, 10",
      precio: null, fuente: "web", ll: [37.9769303,-0.6809184], google: [4.8,522],
      horario: ["9:00-14:00,16:30-20:30", "9:00-14:00,16:30-20:30", "9:00-14:00,16:30-20:30", "9:00-14:00,16:30-20:30", "9:00-14:00,16:30-20:30", "9:00-14:00,16:30-20:30", "9:00-14:00,16:30-20:30"],
      descripcion: "Todo sin gluten y con opciones sin lactosa. Pide: el rollo de canela, un gofre o una empanada. Para que un celíaco elija de todo por fin.",
      tags: ["singluten", "canela", "bolleria"],
    },
    {
      id: "maito", nombre: "Maíto", zona: "Torrevieja", direccion: "C. Concepción, 3",
      precio: null, fuente: "web", ll: [37.9764759,-0.6827514], google: [4.8,299],
      horario: ["9:00-15:00", "9:00-15:00", "9:00-15:00", null, null, "9:30-14:30", "10:00-15:00"],
      descripcion: "Platos exquisitos y presentados con gusto. Pide: los benedictinos o una tosta con matcha. Para el brunch de Torrevieja.",
      tags: ["especialidad", "brunch", "matcha", "insta"],
    },
    {
      id: "maito-to-go", nombre: "Maíto To Go", zona: "Torrevieja", direccion: "C. Concepción, 7",
      precio: null, fuente: "web", ll: [37.9769147,-0.6828739], google: [4.9,69],
      marca: "Maíto",
      horario: [null, "10:00-13:00,16:00-20:00", "10:00-13:00,16:00-20:00", null, null, "10:00-13:00,16:00-21:00", null],
      descripcion: "La versión para llevar de Maíto, bonita y sin ruido. Pide: un matcha o el banana bread. Para el paseo junto al mar.",
      tags: ["especialidad", "matcha", "insta", "tranquilo"],
    },
    {
      id: "destino-matcha", nombre: "Destino Matcha", zona: "Torrevieja", direccion: "C. Joaquín Chapaprieta, 6",
      precio: null, fuente: "web", ll: [37.976593,-0.6808415], google: [5.0,38],
      horario: ["9:00-13:30,16:00-19:00", "9:00-13:30,16:00-19:00", "9:00-13:30,16:00-19:00", null, null, "", ""],
      descripcion: "El nombre lo dice todo: matchas de mil maneras. Pide: el que no hayas probado y una cookie de pistacho. Para matcha lovers.",
      tags: ["matcha", "cookies", "insta", "iced"],
    },
    {
      id: "bendita", nombre: "Bendita", zona: "Torrevieja", direccion: "C. Caballero de Rodas, 35",
      precio: null, fuente: "web", ll: [37.9779671,-0.6821235], google: [5.0,165],
      instagram: "benditacafeteria",
      horario: ["9:00-20:30", "9:00-20:30", "9:00-20:30", "9:00-20:30", "9:00-20:30", "9:00-20:30", "9:00-20:00"],
      descripcion: "Merienda argentina y atención sobresaliente. Pide: el alfajor de maicena o algo con dulce de leche. Para que Soledad te cuide.",
      tags: ["bolleria"],
    },
    {
      id: "coffee-del-mar", nombre: "Coffee del Mar", zona: "Playa Flamenca", direccion: "Calle de las Orquídeas",
      precio: null, fuente: "web", ll: [37.9311455,-0.7206151], google: [4.8,221],
      horario: ["", "9:30-15:00", "9:30-15:00", "9:30-15:00", "9:30-15:00", "10:00-15:00", "10:00-15:00"],
      descripcion: "Frente al mar, para conversar sin prisa. Pide: un bagel o la tostada de salmón. Para un café con horizonte.",
      tags: ["brunch", "terraza", "tranquilo"],
    },
    {
      id: "lolyta", nombre: "Lolyta", zona: "Torrevieja", direccion: "C. Joaquín Chapaprieta, 26A",
      precio: null, fuente: "web", ll: [37.9780157,-0.6810222], google: [4.3,1558],
      horario: ["8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00"],
      descripcion: "Muy bonita, céntrica y con raciones que llenan. Pide: la tarta de queso con pistacho o los benedictinos. Para merendar con foto.",
      tags: ["brunch", "tartaqueso", "insta"],
    },
  ],
};
