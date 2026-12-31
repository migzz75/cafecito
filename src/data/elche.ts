import type { Ciudad } from './tipos';

/*
 * Elche: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const elche: Ciudad = {
  id: "elche",
  nombre: "Elche",
  actualizado: "diciembre de 2026",
  centro: [38.2294,-0.6286],
  zoom: 11.0,
  bbox: { n: 38.28, s: 38.179, w: -0.728, e: -0.539 },
  cafes: [
    {
      id: "peppos-elche", nombre: "Peppo's", zona: "Elche", direccion: "Carrer Empedrat, 2",
      precio: null, fuente: "web", ll: [38.2661488,-0.6959595], google: [4.8,231],
      horario: ["9:00-13:00,15:00-19:30", "10:00-13:00", "9:00-13:00,15:00-19:30", "9:00-13:00,15:00-19:30", "8:30-12:00,18:00-21:00", "9:00-21:00", ""],
      descripcion: "Baristas con pasión y tostadas sin gluten geniales. Pide: una tostada y un café de especialidad. Para desayunar bien en Elche.",
      tags: ["especialidad", "singluten"],
    },
    {
      id: "otherside-elche", nombre: "Otherside", zona: "Elche", direccion: "Carrer Vicente Blasco Ibáñez, 40",
      precio: null, fuente: "web", ll: [38.267948,-0.703321], google: [4.8,111],
      horario: ["8:30-13:00,15:30-19:30", "8:30-13:00,15:30-19:30", "8:30-13:00,15:30-19:30", "8:30-14:00", "", "8:30-13:00,15:30-19:30", "8:30-13:00,15:30-19:30"],
      descripcion: "Local moderno y muy bonito. Pide: la tostada con tomate cherry, también sin gluten. Para el café con foto de Elche.",
      tags: ["especialidad", "singluten", "insta"],
    },
    {
      id: "kaffekos", nombre: "Kaffekos", zona: "Elche", direccion: "Carrer Sant Joan, 11",
      precio: null, fuente: "web", ll: [38.2620423,-0.6987401], google: [4.9,182],
      horario: ["8:30-13:00", null, "8:30-13:00", null, null, "9:00-13:00,15:30-19:00", "9:00-13:00,15:30-19:00"],
      descripcion: "Buena música, cerámica bonita y vaso de agua con cada café. Pide: un flat white con galleta. Para quedarte más de lo previsto.",
      tags: ["especialidad", "cookies", "singluten", "tranquilo"],
    },
    {
      id: "shuka", nombre: "Shuka", zona: "Elche", direccion: "Plaça de la Fruita, 24",
      precio: null, fuente: "web", ll: [38.265704,-0.6983882], google: [4.8,188],
      horario: ["8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-14:00", ""],
      descripcion: "Desayunar o comer en paz, literal. Pide: la tosta de salmón, un bowl o un matcha. Para bajar pulsaciones en un sitio bonito.",
      tags: ["brunch", "matcha", "tranquilo"],
    },
    {
      id: "perro-viejo", nombre: "Perro Viejo", zona: "Elche", direccion: "Replaceta de la Fregassa, 2",
      precio: null, fuente: "web", ll: [38.2661319,-0.6975073], google: [4.9,115],
      instagram: "perroviejo.coffee",
      horario: ["", "9:00-13:30,15:30-19:30", "9:30-13:30,15:30-19:30", "9:30-13:30,15:30-19:30", "9:30-13:30,15:30-19:30", "9:30-13:30,15:30-19:30", "9:30-13:30,15:30-19:30"],
      descripcion: "Buen rollo, mucho mimo y cero postureo. Pide: un flat white con avena y una galleta. Para el café de antes de salir a la vida.",
      tags: ["especialidad", "matcha", "avena", "cookies"],
    },
    {
      id: "piti-pitaya", nombre: "Piti Pitaya", zona: "Elche", direccion: "C/ Alvado, 11",
      precio: null, fuente: "web", ll: [38.2666812,-0.6980414], google: [4.9,52],
      horario: ["8:00-14:00", "8:00-14:00", "", "8:00-14:00", "8:00-14:00", "8:00-14:00", "8:00-14:00"],
      descripcion: "Súper bonito y con atención de la buena. Pide: un açaí, las tortitas o el brioche. Para el brunch con foto.",
      tags: ["brunch", "insta"],
    },
    {
      id: "kalu-santapola", nombre: "Kalu", zona: "Santa Pola", direccion: "Carrer Castaños, 32",
      precio: null, fuente: "web", ll: [38.1907962,-0.5538967], google: [4.9,234],
      horario: [null, "8:30-12:30,16:00-19:30", "8:30-12:30,16:00-19:30", null, null, "8:30-12:30,16:00-19:30", "8:30-12:30,16:00-19:30"],
      descripcion: "Pastelería tranquila con toque argentino. Pide: el alfajor, el roll de canela o un batido de taro. Para merendar en Santa Pola.",
      tags: ["especialidad", "canela", "bolleria", "matcha", "tranquilo"],
    },
    {
      id: "nonna-santapola", nombre: "La Nonna", zona: "Santa Pola", direccion: "Calle Muelle, 6",
      precio: null, fuente: "web", ll: [38.1916933,-0.5556631], google: [4.8,92],
      horario: ["9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", null, "9:00-14:00,18:00-21:00", "9:00-14:00,18:00-21:00"],
      descripcion: "Café recién molido y acento italiano. Pide: la focaccia, un bagel o un açaí. Para el desayuno de playa.",
      tags: ["brunch", "matcha"],
    },
    {
      id: "cafe-bro", nombre: "Café Bro", zona: "Elche", direccion: "Carrer Troneta, 12",
      precio: null, fuente: "web", ll: [38.2651257,-0.698123], google: [4.8,373],
      horario: ["9:00-13:30,16:00-20:30", "9:00-13:30,16:00-20:30", "9:00-13:30,16:00-20:30", "9:00-13:30,16:00-20:30", null, "9:00-14:00,16:00-21:00", "9:00-14:00,16:00-21:00"],
      descripcion: "Equipo majísimo y café a la altura. Pide: el rollo de canela con un latte o un matcha. Para quedar en Elche.",
      tags: ["especialidad", "canela", "matcha"],
    },
    {
      id: "la-saca-vintage", nombre: "La Saca Vintage", zona: "Elche", direccion: "C. Pere Joan Perpinyà, 120",
      precio: null, fuente: "web", ll: [38.2599686,-0.7131873], google: [4.8,307],
      horario: [null, null, null, null, null, "9:00-13:00,16:30-20:30", "9:00-13:00,16:30-20:30"],
      descripcion: "Decoración vintage con muchísimo encanto. Pide: una cookie de Lotus o de Nutella con matcha. Para una tarde tranquila.",
      tags: ["cookies", "matcha", "insta", "tranquilo"],
    },
    {
      id: "homies-elche", nombre: "Homie's", zona: "Elche", direccion: "C. Vicente Antón Selva, 18",
      precio: null, fuente: "web", ll: [38.2544237,-0.6966767], google: [4.9,225],
      horario: ["8:30-13:00", "8:30-13:00", null, "8:30-13:00", null, "", ""],
      descripcion: "Terraza agradable y combinaciones de temporada. Pide: la tostada del momento con un matcha. Para el descanso con buen café.",
      tags: ["especialidad", "matcha", "brunch", "terraza"],
    },
  ],
};
