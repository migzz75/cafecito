import type { Ciudad } from './tipos';

/*
 * Penedès e Igualada: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const penedes: Ciudad = {
  id: "penedes",
  nombre: "Penedès e Igualada",
  actualizado: "diciembre de 2026",
  centro: [41.4006,1.6165],
  zoom: 9.4,
  bbox: { n: 41.594, s: 41.207, w: 1.521, e: 1.712 },
  cafes: [
    {
      id: "makondo", nombre: "Makondo", zona: "Vilafranca del Penedès", direccion: "Avinguda de Tarragona, 34",
      precio: null, fuente: "web", ll: [41.3434487,1.6969618], google: [4.6,422],
      horario: ["7:30-20:30", "7:30-20:30", "7:30-20:30", "7:30-20:30", "7:30-20:30", "8:30-13:00,17:00-20:30", ""],
      descripcion: "Distinto y todo elaborado allí, con aire colombiano. Pide: el pan de bono, el tres leches o un frappé. Para salir de lo típico.",
      tags: ["especialidad", "bolleria", "iced"],
    },
    {
      id: "atom-igualada", nombre: "Atom", zona: "Igualada", direccion: "Carrer de Santa Caterina, 41",
      precio: null, fuente: "web", ll: [41.5817347,1.6152531], google: [4.9,61],
      horario: ["9:00-12:30,16:00-19:00", "9:00-12:30,16:00-19:00", null, null, null, "9:00-13:00", null],
      descripcion: "Café y manicura en el mismo sitio, así de moderno. Pide: un café y un dulce mientras se secan las uñas. Para un plan de amigas.",
      tags: ["especialidad", "insta"],
    },
    {
      id: "balance-igualada", nombre: "Balance", zona: "Igualada", direccion: "Carrer de Florenci Valls, 97",
      precio: null, fuente: "web", ll: [41.5814256,1.6263985], google: [4.8,53],
      horario: ["8:30-13:00,17:00-20:00", "8:30-13:00,17:00-20:00", "8:30-13:00,17:00-20:00", "8:30-13:00,17:00-20:00", "8:30-13:00,17:00-20:00", "9:00-14:00", "9:00-14:00"],
      descripcion: "Muy acogedor, bonito y con carta completa. Pide: una tostada o la cookie de almendra con leche de avena. Para el brunch de Igualada.",
      tags: ["brunch", "avena", "cookies", "insta"],
    },
    {
      id: "allca", nombre: "Allca", zona: "Igualada", direccion: "Passeig Mossén Jacint Verdaguer, 42",
      precio: null, fuente: "web", ll: [41.5817019,1.6180397], google: [4.6,103],
      horario: ["8:00-13:00,16:30-20:30", "8:00-13:00,16:30-20:30", null, "8:00-13:00,16:30-20:30", null, "8:00-13:00,16:30-20:30", "8:00-13:30,16:30-20:30"],
      descripcion: "Cómodo y con buena atención. Pide: la tarta de queso, el roll de canela o algo de pistacho. Para una merienda larga.",
      tags: ["canela", "tartaqueso", "bolleria"],
    },
    {
      id: "rusc", nombre: "Rusc", zona: "El Vendrell", direccion: "Carrer del Born, 2",
      precio: null, fuente: "web", ll: [41.2193876,1.5359757], google: [4.7,33],
      horario: ["9:00-14:00", "9:00-14:00", null, "9:00-14:00", null, "9:00-14:00", ""],
      descripcion: "Tostador que da talleres de espresso y latte art. Pide: una degustación. Para aprender a hacer dibujos en la espuma.",
      tags: ["especialidad"],
    },
    {
      id: "es-massa", nombre: "És Massa", zona: "Vilafranca del Penedès", direccion: "Carrer del Mestre Josep Recasens, 34",
      precio: null, fuente: "web", ll: [41.3411361,1.6949679], google: [4.8,96],
      instagram: "es.massa",
      horario: ["7:30-14:00,16:00-20:30", "7:30-14:00,16:00-21:00", "7:30-14:00,16:00-21:00", "7:30-14:00,16:00-21:00", "7:30-14:00,16:00-23:00", "8:00-14:30,19:00-23:00", ""],
      descripcion: "Bollería que hace honor al nombre. Pide: la ensaimada o el rollo de canela. Para el desayuno dulce de Vilafranca.",
      tags: ["canela", "bolleria"],
    },
  ],
};
