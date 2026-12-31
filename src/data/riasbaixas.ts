import type { Ciudad } from './tipos';

/*
 * Rías Baixas: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const riasbaixas: Ciudad = {
  id: "riasbaixas",
  nombre: "Rías Baixas",
  actualizado: "diciembre de 2026",
  centro: [42.2702,-8.7544],
  zoom: 9.1,
  bbox: { n: 42.607, s: 42.035, w: -8.879, e: -8.625 },
  cafes: [
    {
      id: "hi-coffee-pontevedra", nombre: "Hi Coffee", zona: "Pontevedra", direccion: "Rúa Michelena, 9",
      precio: null, fuente: "web", ll: [42.4311135,-8.6453196], google: [4.4,479],
      horario: ["9:00-13:30,17:00-21:00", "9:00-13:30,17:00-21:00", "9:00-13:30,17:00-21:00", null, null, "10:00-13:30,17:00-21:00", "10:00-13:30,17:00-21:00"],
      descripcion: "Local fantástico y siempre con movimiento. Pide: un matcha, algo de pistacho o el chocolate con churros. Para quedar en el centro de Pontevedra.",
      tags: ["especialidad", "matcha", "bolleria"],
    },
    {
      id: "maruxa-tui", nombre: "Maruxa", zona: "Tui", direccion: "Camiño Maristas, 40",
      precio: null, fuente: "web", ll: [42.0526383,-8.646628], google: [4.9,46],
      instagram: "maruxamarket",
      horario: ["", "8:00-14:00", "8:00-14:00", "8:00-14:00", "8:00-14:00,17:00-20:00", "9:00-14:00", ""],
      descripcion: "La parada perfecta del Camino portugués. Pide: el brownie o un bizcocho casero. Para el mejor café de Tui.",
      tags: ["especialidad", "bolleria"],
    },
    {
      id: "pancho-tui", nombre: "Pancho 3.0", zona: "Tui", direccion: "Al lado de la",
      precio: null, fuente: "web", ll: [42.0468924,-8.6584975], google: [4.7,507],
      horario: ["9:00-16:00", null, null, "9:00-16:00", null, "9:30-15:00", "9:30-15:00"],
      descripcion: "Buena mano en la barra y tostas espectaculares. Pide: una tosta con lo que te recomiende el barista. Para el Camino portugués con energía.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "cafe-singular-ogrove", nombre: "Café Singular", zona: "O Grove", direccion: "Rúa da Platería, 4",
      precio: null, fuente: "web", ll: [42.49344,-8.86355], google: [4.7,342],
      horario: ["9:30-14:00", "9:30-14:00", null, "9:30-14:00", null, "10:00-15:00", "10:00-15:00"],
      descripcion: "Nivel de gran ciudad en pleno centro de O Grove. Pide: los benedictinos o una tostada con matcha; hay sin gluten. Para el desayuno de las Rías.",
      tags: ["especialidad", "brunch", "matcha", "singluten"],
    },
    {
      id: "bretema", nombre: "Brétema", zona: "Sanxenxo", direccion: "Rua San Isidro, 16",
      precio: null, fuente: "web", ll: [42.3993818,-8.8069766], google: [4.9,147],
      horario: ["", "", "9:30-13:30,16:30-20:00", "9:30-14:00", "16:30-20:00", "9:30-14:00,16:30-20:00", "9:30-14:00,16:30-20:00"],
      descripcion: "Matcha japonés de alta calidad en plena Sanxenxo. Pide: ese matcha, un frappé o una tosta. Para el desayuno antes de la playa.",
      tags: ["especialidad", "matcha", "iced", "brunch"],
    },
    {
      id: "torrada-ogrove", nombre: "Torrada", zona: "O Grove", direccion: "R. O Marino, 6",
      precio: null, fuente: "web", ll: [42.4935526,-8.8630288], google: [4.6,101],
      instagram: "torrada_bruch_cafe",
      horario: ["9:00-14:00", "", "9:00-14:30,17:00-20:30", "9:00-14:30,17:00-20:30", "9:00-14:30,17:00-20:30", "9:00-14:30,17:00-20:30", "9:00-14:30,17:00-20:30"],
      descripcion: "Personal muy amable y un detalle dulce con cada café. Pide: las tortitas o el bizcocho; hay sin gluten. Para ir con tu perro.",
      tags: ["brunch", "singluten", "bolleria"],
    },
    {
      id: "migajas", nombre: "Migajas", zona: "Meaño", direccion: "Aldea Coirón",
      precio: null, fuente: "web", ll: [42.4624847,-8.8038721], google: [4.9,87],
      horario: ["6:45-14:00", null, "6:45-14:00", "6:45-14:00", null, "8:00-14:30", "8:00-14:30"],
      descripcion: "Tostas deliciosas y café impresionante entre viñedos y playas. Pide: la de salmón marinado o las tortitas con fruta. Para el brunch del Salnés.",
      tags: ["brunch", "especialidad"],
    },
    {
      id: "marianne-pontevedra", nombre: "Marianne", zona: "Pontevedra", direccion: "Rúa San Pedro Alcántara, 3",
      precio: null, fuente: "web", ll: [42.4266374,-8.6415182], google: [4.7,123],
      horario: ["8:15-18:00", "8:15-18:00", "8:15-18:00", "8:15-18:00", "8:15-18:00", "9:00-14:30", ""],
      descripcion: "Acogedor, tranquilo y con trato de familia. Pide: la tosta de aguacate o un gofre. Para desayunar con tu mascota.",
      tags: ["brunch", "tranquilo"],
    },
    {
      id: "meu-pontevedra", nombre: "MEU", zona: "Pontevedra", direccion: "Rúa Rouco, 10",
      precio: null, fuente: "web", ll: [42.4310643,-8.641418], google: [4.9,46],
      horario: ["8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00", "9:00-21:00", "9:30-14:30"],
      descripcion: "Pequeñito y siempre lleno, por algo será. Pide: la tarta de queso o el bizcocho. Para la merienda casera.",
      tags: ["tartaqueso", "bolleria"],
    },
    {
      id: "formia", nombre: "For-mia", zona: "Pontevedra", direccion: "Rúa dos Soportais, 4",
      precio: null, fuente: "web", ll: [42.4314842,-8.6447664], google: [4.4,93],
      horario: ["", "6:00-13:30,17:00-21:00", "6:00-13:30,17:00-21:00", "6:00-13:30,17:00-21:00", "6:00-13:30,17:00-22:00", "6:00-13:30,17:00-22:00", "9:00-17:00"],
      descripcion: "Escaparate italiano que para a los peregrinos. Pide: el cannolo de pistacho o el cruasán de Lotus. Para el capricho del Camino.",
      tags: ["bolleria"],
    },
    {
      id: "brunch-limon", nombre: "Brunch Limón", zona: "Pontevedra", direccion: "Rúa da Virxe do Camiño, 26",
      precio: null, fuente: "web", ll: [42.4275202,-8.6402126], google: [4.3,1063],
      horario: ["", "8:30-21:30", "8:30-21:30", "8:30-21:30", "8:30-21:30", "8:30-21:30", "9:00-15:00"],
      descripcion: "Bonito y con carta golosa. Pide: los pancakes de Oreo, los benedictinos o el bao. Para el brunch de finde en Pontevedra.",
      tags: ["brunch", "insta"],
    },
    {
      id: "enjoy-vilagarcia", nombre: "Enjoy", zona: "Vilagarcía de Arousa", direccion: "Rúa Arcebispo Lago, 14",
      precio: null, fuente: "web", ll: [42.5949434,-8.7672508], google: [4.3,1170],
      horario: ["8:00-23:00", "8:00-23:00", "8:00-23:00", "8:00-23:00", "8:00-23:00", "8:00-23:00", ""],
      descripcion: "Terraza, cargadores en la mesa y tarde con amigos. Pide: un gofre, una crep o un batido. Para quedar sin quedarte sin batería.",
      tags: ["terraza", "portatil", "bolleria"],
    },
    {
      id: "mask-niky", nombre: "Mask by Niky", zona: "Marín", direccion: "Rúa Da Roda, 4",
      precio: null, fuente: "web", ll: [42.3923125,-8.7013926], google: [4.3,52],
      horario: ["8:30-15:30,17:00-24:00", "17:00-24:00", "17:00-24:00", "8:30-15:30,17:00-24:00", "8:30-15:30,17:00-2:00", "10:00-2:00", "10:00-24:00"],
      descripcion: "Local renovado, con futbolín y muy de Instagram. Pide: las tortitas, un bagel o un frappé. Para la merienda con amigos en Marín.",
      tags: ["brunch", "iced", "insta"],
    },
    {
      id: "sublime-ogrove", nombre: "Sublime Brunch", zona: "O Grove", direccion: "Av. de Beiramar, 80",
      precio: null, fuente: "web", ll: [42.4945454,-8.8604527], google: [4.8,164],
      instagram: "sublime.brunch",
      horario: ["8:30-20:30", "8:30-20:30", null, null, null, "8:30-20:30", "8:30-14:00"],
      descripcion: "Frente al puerto y con perros bienvenidos. Pide: el bizcocho de nueces, una tosta o las tortitas. Para el brunch marinero.",
      tags: ["brunch", "avena"],
    },
  ],
};
