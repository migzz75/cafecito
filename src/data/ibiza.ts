import type { Ciudad } from './tipos';

/*
 * Ibiza: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const ibiza: Ciudad = {
  id: "ibiza",
  nombre: "Ibiza",
  actualizado: "diciembre de 2026",
  centro: [38.9479,1.4802],
  zoom: 11.4,
  bbox: { n: 38.998, s: 38.897, w: 1.286, e: 1.551 },
  cafes: [
    {
      id: "wasi-ibiza", nombre: "Wasi", zona: "Ibiza", direccion: "Carrer de Sant Cristòfol, 17",
      precio: null, fuente: "web", ll: [38.9118236,1.4269122], google: [4.9,53],
      instagram: "wasi_ibiza",
      horario: ["7:00-19:00", "7:00-19:00", "", "7:00-19:00", "7:00-19:00", "8:00-14:00", "8:00-14:00"],
      descripcion: "Pequeñita, íntima y con obrador artesano. Pide: el cinnamon roll, una salteña o la tostada de salmón. Para la Ibiza tranquila de verdad.",
      tags: ["especialidad", "canela", "bolleria", "tranquilo", "insta"],
    },
    {
      id: "the-monk", nombre: "The Monk", zona: "Santa Eulària", direccion: "Carrer de Sant Llorenç, 12",
      precio: [5.15], precioVisto: "2025", fuente: "web", ll: [38.9860605,1.5359001], google: [4.9,522],
      horario: ["9:00-17:00", "9:00-17:00", null, "9:00-17:00", "", "9:00-17:00", "9:00-17:00"],
      descripcion: "Tostador con música, aire acondicionado y muy buen ambiente. Pide: el roll de canela o una cookie. Para el mejor café de la zona; se paga.",
      tags: ["especialidad", "canela", "cookies"],
    },
    {
      id: "pantastic", nombre: "Pantastic", zona: "Ibiza", direccion: "Carrer de Sant Cristòfol, 20",
      precio: null, fuente: "web", ll: [38.9119903,1.4265446], google: [4.8,572],
      horario: ["", "8:00-15:00", "8:00-15:00", "8:00-15:00", "8:00-15:00", "9:00-14:00", ""],
      descripcion: "Panadería de masa madre pequeñita y adorada. Pide: el cinnamon roll, la focaccia o algo de cardamomo. Para la mejor bollería de Ibiza.",
      tags: ["canela", "bolleria", "vegano"],
    },
    {
      id: "ronda-ibiza", nombre: "Ronda", zona: "Ibiza", direccion: "Passatge de Castaví, 1",
      precio: null, fuente: "web", ll: [38.9098759,1.4285094], google: [4.9,235],
      horario: ["8:30-18:30", "8:30-18:30", "8:30-18:30", null, null, "9:00-14:00", "9:00-14:00"],
      descripcion: "Café hecho con amor, de los de repetir. Pide: el roll de canela, una tortilla trufada o un cold brew. Para desayunar en Ibiza ciudad.",
      tags: ["especialidad", "canela", "matcha", "iced", "brunch"],
    },
    {
      id: "one-cup-ibiza", nombre: "One Cup", zona: "Ibiza", direccion: "Carrer de Vicent Serra i Orvay, 10",
      precio: null, fuente: "web", ll: [38.9116715,1.4292694], google: [4.8,441],
      marca: "One Cup",
      horario: ["8:00-20:00", "", "8:00-20:00", "8:00-20:00", "8:00-20:00", "8:00-18:00", "8:00-18:00"],
      descripcion: "Pequeñito y favorito de media isla. Pide: el roll de canela, la focaccia o el banana bread. Para el desayuno cafetero.",
      tags: ["especialidad", "canela", "matcha", "brunch"],
    },
    {
      id: "arabay-ibiza", nombre: "Arabay", zona: "Ibiza", direccion: "C/Balears",
      precio: null, fuente: "web", ll: [38.9098183,1.4245067], google: [4.5,170],
      horario: ["8:00-12:00,16:00-20:00", "8:00-12:00,16:00-20:00", null, "8:00-12:00,16:00-20:00", null, "9:00-14:00", "10:30-14:30"],
      descripcion: "Diseño bonito en un local mínimo. Pide: un flat white y pregunta por los granos. Para el café con más aroma de la isla.",
      tags: ["especialidad"],
    },
    {
      id: "one-cup-ibz", nombre: "One Cup IBZ Lab", zona: "Ibiza", direccion: "Av. d'Espanya, 5",
      precio: null, fuente: "web", ll: [38.9085895,1.4318104], google: [5.0,94],
      marca: "One Cup",
      horario: ["8:00-18:00", "8:00-18:00", "", "8:00-18:00", "8:00-18:00", "8:00-18:00", "8:00-18:00"],
      descripcion: "Local muy chulo con terracita para relajarse. Pide: un sándwich de huevos revueltos o una cookie. Para el brunch cafetero de la isla.",
      tags: ["especialidad", "brunch", "terraza", "cookies"],
    },
    {
      id: "pascucci-ibiza", nombre: "Caffè Pascucci", zona: "Ibiza", direccion: "Avinguda d'Ignasi Wallis, 19",
      precio: null, fuente: "web", ll: [38.9099816,1.4315879], google: [4.6,117],
      horario: ["", "8:00-15:00", "8:00-15:00", "8:00-15:00", "8:00-15:00", "8:00-15:00", ""],
      descripcion: "Para brunchear fuera o abrir el portátil dentro. Pide: los benedictinos o un capuchino de pistacho. Para trabajar en la isla con buen café.",
      tags: ["especialidad", "matcha", "portatil", "brunch", "terraza"],
    },
    {
      id: "meraki-ibiza", nombre: "Meraki", zona: "Sant Antoni", direccion: "Carrer de la Soledat, 48",
      precio: null, fuente: "web", ll: [38.9836599,1.3007366], google: [4.9,160],
      horario: ["8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", "8:00-13:00", "8:00-13:00", ""],
      descripcion: "Panadería argentina con mucha variedad. Pide: las medialunas, la chipa o los sándwiches de miga. Para el desayuno o el picnic.",
      tags: ["bolleria"],
    },
  ],
};
