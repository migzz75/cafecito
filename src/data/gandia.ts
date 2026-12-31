import type { Ciudad } from './tipos';

/*
 * Gandia y Xàtiva: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const gandia: Ciudad = {
  id: "gandia",
  nombre: "Gandia y Xàtiva",
  actualizado: "diciembre de 2026",
  centro: [38.9773,-0.3544],
  zoom: 9.8,
  bbox: { n: 39.177, s: 38.951, w: -0.544, e: -0.145 },
  cafes: [
    {
      id: "drop-xativa", nombre: "Drop", zona: "Xàtiva", direccion: "Carrer de la Reina, 60",
      precio: null, fuente: "web", ll: [38.9881106,-0.5286435], google: [4.8,185],
      horario: ["9:00-14:00", "9:00-14:00", null, null, null, "9:00-14:00", "9:00-14:00"],
      descripcion: "El brunch del que habla toda Xàtiva, y apto para celíacos. Pide: una tosta y un matcha. Para la parada antes de subir al castillo.",
      tags: ["especialidad", "brunch", "matcha", "singluten"],
    },
    {
      id: "sis-gandia", nombre: "SiS Coffee House", zona: "Gandia", direccion: "Plaça Major, 3",
      precio: null, fuente: "web", ll: [38.9664932,-0.1801301], google: [4.6,223],
      horario: ["8:00-15:00", "8:00-15:00", "8:00-15:00", "8:00-15:00", null, "9:00-13:00", "9:00-13:00"],
      descripcion: "Súper acogedor y en plena plaza Mayor. Pide: el cinnamon roll, una cookie o el brunch. Para quedar en Gandia.",
      tags: ["especialidad", "canela", "cookies", "brunch", "matcha"],
    },
    {
      id: "mafia-gandia", nombre: "Mafia Café", zona: "Gandia", direccion: "Av. d'Alacant, 6",
      precio: null, fuente: "web", ll: [38.9685212,-0.1801333], google: [5.0,136],
      instagram: "p",
      horario: ["8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "9:00-13:00", ""],
      descripcion: "Buen ambiente y el café más alabado de Gandia. Pide: un matcha o un flat white con donut. Para hacerte fan.",
      tags: ["especialidad", "matcha", "bolleria"],
    },
    {
      id: "flower-gandia", nombre: "Flower", zona: "Gandia", direccion: "Pl. del Prado, 34",
      precio: null, fuente: "web", ll: [38.9643739,-0.1835463], google: [4.8,1059],
      horario: ["9:00-13:30,17:30-20:30", "9:00-13:30,17:30-20:30", "9:00-13:30,17:00-20:30", "9:00-13:30,17:30-21:30", "9:00-13:30,17:30-23:00", "9:00-13:30,17:30-22:30", "10:00-14:00,17:30-20:30"],
      descripcion: "Decoración mágica y personal muy amable. Pide: las tortitas, los benedictinos o el english breakfast. Para ir con tu amiga y salir encantadas.",
      tags: ["brunch", "insta"],
    },
    {
      id: "cygnus", nombre: "Cygnus", zona: "Gandia", direccion: "Carrer del Duc Alfons el Vell, 2",
      precio: null, fuente: "web", ll: [38.9660359,-0.1803866], google: [4.9,201],
      descripcion: "Pequeña, con café espectacular y dulces sin harinas refinadas. Pide: un donut o una galleta con un flat white de avena. Para golosos que se cuidan.",
      tags: ["especialidad", "avena", "cookies"],
    },
    {
      id: "pa-sion", nombre: "Pa-Sión", zona: "Gandia", direccion: "Carrer de Dr. Fleming, 44",
      precio: null, fuente: "web", ll: [38.963364,-0.1889016], google: [5.0,63],
      horario: ["8:00-14:00,16:30-19:30", "8:00-14:00,16:30-19:30", "8:00-14:00,16:30-19:30", "8:00-14:00,16:30-19:30", "8:00-14:00", "8:00-14:00", "8:30-14:00"],
      descripcion: "Todo buenísimo y tu mascota bienvenida. Pide: la tostada de masa madre, un bagel o el rollo de canela. Para repetir varias veces.",
      tags: ["canela", "brunch"],
    },
    {
      id: "ica-acai", nombre: "Iça Açaí", zona: "Platja de Gandia", direccion: "Carrer del Clot de la Mota, 6",
      precio: null, fuente: "web", ll: [38.9958184,-0.1603685], google: [4.8,248],
      instagram: "ica.acai",
      horario: ["9:00-12:30,16:00-20:00", null, "9:00-12:30,16:00-20:00", "9:00-12:30,16:00-20:00", null, "9:00-13:00,16:00-20:30", "9:00-13:00,16:00-20:30"],
      descripcion: "Pequeñito, muy mono y con mesas fuera. Pide: el açaí con fresa o un matcha. Para después de la playa.",
      tags: ["matcha", "insta", "terraza"],
    },
    {
      id: "vanila-gandia", nombre: "Vanila", zona: "Gandia", direccion: "Carrer Major, 38",
      precio: null, fuente: "web", ll: [38.9664787,-0.181091], google: [4.6,203],
      horario: ["8:00-14:00,16:00-20:30", "8:00-14:00,16:00-20:30", null, "8:00-14:00,16:00-20:30", null, "8:00-14:00,16:00-21:00", ""],
      descripcion: "Precioso, muy acogedor y con gente encantadora. Pide: una tostada o algo de pistacho con un matcha; hay sin gluten. Para una mañana bonita.",
      tags: ["especialidad", "matcha", "singluten", "insta"],
    },
    {
      id: "meli-gandia", nombre: "Meli", zona: "Gandia", direccion: "C/ de Carmesina, 2",
      precio: null, fuente: "web", ll: [38.9672555,-0.1796945], google: [4.8,53],
      instagram: "melicoffee__",
      horario: ["8:30-13:00,16:00-19:00", "8:30-13:00,16:00-19:00", null, null, null, null, null],
      descripcion: "Limpio, acogedor y con flores. Pide: una galleta, un açaí o un batido de proteína. Para que la dueña te saque una sonrisa.",
      tags: ["especialidad", "matcha", "cookies", "insta"],
    },
    {
      id: "velvet-cullera", nombre: "Velvet Cake", zona: "Cullera", direccion: "Av. Dr. Alemany, 49",
      precio: null, fuente: "web", ll: [39.1631038,-0.2557826], google: [4.8,978],
      horario: ["8:00-20:30", "8:00-20:30", "8:00-20:30", "8:00-20:30", null, "8:00-21:30", "8:00-21:00"],
      descripcion: "Decoración muy cuidada en calle peatonal. Pide: el cruasán de pistacho o los benedictinos. Para la merienda de Cullera.",
      tags: ["bolleria", "brunch", "insta"],
    },
    {
      id: "black-xativa", nombre: "Black Coffee", zona: "Xàtiva", direccion: "Carrer Pere IV, 2",
      precio: null, fuente: "web", ll: [38.9911096,-0.5223488], google: [4.6,197],
      descripcion: "Begoña cuida cada detalle. Pide: un açaí o un donut; hay pan sin gluten. Para desayunar sano en Xàtiva.",
      tags: ["singluten", "avena", "brunch"],
    },
    {
      id: "momoko", nombre: "Momoko", zona: "Gandia", direccion: "Paseo Brunel, 18",
      precio: null, fuente: "web", ll: [38.9674521,-0.1816432], google: [4.9,90],
      instagram: "momoko.tea",
      horario: ["10:00-13:00,17:00-21:00", "10:00-13:00,17:00-21:00", "10:00-13:00,17:00-21:00", null, null, "10:00-13:00,17:00-21:00", "10:00-13:00,17:00-21:00"],
      descripcion: "Tetería con una breve y bonita ceremonia del té. Pide: el matcha o la infusión que te expliquen. Para leer en paz absoluta.",
      tags: ["matcha", "tranquilo", "insta"],
    },
    {
      id: "poppy-cullera", nombre: "Poppy", zona: "Cullera", direccion: "C. del Pintor Ferrer Cabrera, 4",
      precio: null, fuente: "web", ll: [39.164527,-0.2451144], google: [4.8,172],
      horario: ["9:30-13:30,17:30-20:30", null, null, null, null, "9:30-13:30,17:30-20:30", "9:30-13:30,17:30-20:30"],
      descripcion: "Muy bonito, acogedor y con perros y celíacos bienvenidos. Pide: una cookie sin gluten o algo con dulce de leche. Para la merienda de Cullera.",
      tags: ["singluten", "cookies", "insta"],
    },
  ],
};
