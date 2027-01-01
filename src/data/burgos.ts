import type { Ciudad } from './tipos';

/*
 * Cafeterías de Burgos, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (European Coffee Trip, Planomato, Wanderlog), de Gemini con Google Maps y de búsquedas en Google Maps; todo contrastado
 * con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps
 */
export const burgos: Ciudad = {
  id: "burgos",
  nombre: "Burgos",
  actualizado: "diciembre de 2026",
  centro: [42.343, -3.695],
  zoom: 14.2,
  bbox: { n: 42.39, s: 42.31, w: -3.76, e: -3.62 },
  cafes: [
    {
      id: "mellow", nombre: "Mellow", zona: "San Francisco", direccion: "C. Azorín, 8",
      precio: null, fuente: "web", ll: [42.3458695,-3.7005266], google: [4.7,370],
      instagram: "tuestamellow",
      descripcion: "Para muchos, el mejor café de especialidad de Burgos. Pide: un flat white con el bizcocho o la repostería del día, o una tosta. Buen ambiente; abre por las mañanas, mira qué días antes de ir.",
      tags: ["especialidad"],
    },
    {
      id: "paradise", nombre: "Paradise Café", zona: "Centro", direccion: "C. de la Puebla, 3",
      precio: null, fuente: "web", ll: [42.3419685,-3.6986375], google: [4.3,656],
      instagram: "paradise___coffee",
      descripcion: "Sitio bonito y joven, de cookie y café de especialidad. Pide: una cookie, el cinnamon roll o una tosta. Entre semana abre sin parón hasta las 20:30; domingos cierra.",
      tags: ["especialidad","cookies","canela","insta"],
    },
    {
      id: "petricor", nombre: "Petricor, libros y café", zona: "San Lesmes", direccion: "P.º Regino Sainz de la Maza, bajo 4",
      precio: null, fuente: "web", ll: [42.3430244,-3.6928968], google: [4.9,123],
      instagram: "petricor_librosycafe",
      descripcion: "Librería de nuevo y segunda mano con cafetería, música y calma. Pide: una tarta y un matcha, y quédate a leer. Mejor por la mañana; domingos y lunes cierra.",
      tags: ["tranquilo","matcha","insta"],
    },
    {
      id: "gusto", nombre: "Gusto Coffee & Bakery", zona: "Centro", direccion: "Av. del Arlanzón, 6",
      precio: null, fuente: "web", ll: [42.3409708,-3.697455], google: [4.6,196],
      instagram: "gustoburgos",
      descripcion: "Café con alma italiana junto al río. Pide: la focaccia de mortadela y pistacho, la tarta de queso o un matcha. Algunos días abre también por la tarde; domingos cierra.",
      tags: ["tartaqueso","matcha"],
    },
    {
      id: "dulce-capricho", nombre: "Dulce Capricho", zona: "San Lesmes", direccion: "C. Calzadas, 4",
      precio: null, fuente: "web", ll: [42.3436115,-3.6927557], google: [4.8,61],
      descripcion: "Acogedor y con buena relación calidad-precio para desayunar fuerte. Pide: una tostada de salmón o lo que veas en la carta de desayunos. Abre también algunas noches; martes cierra.",
      tags: ["brunch"],
    },
    {
      id: "las-portuguesas", nombre: "Las Portuguesas", zona: "Gamonal", direccion: "C. Salamanca, 3",
      precio: null, fuente: "web", ll: [42.344614,-3.6876821], google: [4.7,133],
      instagram: "lasportuguesas_cafeteria",
      descripcion: "Un trocito de Lisboa en Burgos. Pide: un pastel de nata, claro, y si queda hueco un bolo de arroz o una berlinesa. Entre semana abre de 8:30 a 20:00 sin parón; domingos cierra.",
      tags: ["bolleria"],
    },
    {
      id: "la-pesada", nombre: "La Pesada", zona: "Gamonal", direccion: "C. de la Igualdad, 3",
      precio: [2.2], precioVisto: "junio de 2026", fuente: "web", ll: [42.3506375,-3.6693012], google: [5.0,104],
      descripcion: "Nota perfecta en Gamonal, con café de especialidad y mucha alegría. Pide: el sándwich del día, una galleta, un matcha o una kombucha. No publica el horario en Maps: míralo antes de ir.",
      tags: ["especialidad","cookies","matcha"],
    },
    {
      id: "la-boveda", nombre: "La Bóveda", zona: "Catedral", direccion: "C. Cardenal Segura, 19",
      precio: null, fuente: "web", ll: [42.3417053,-3.7030189], google: [4.4,1661],
      descripcion: "Desayunos y brunch pegados a la Catedral. Pide: el pincho de tortilla, una tosta de salmón o el bowl de açaí. A mediodía se vuelve sitio de vermú. Abre todos los días hasta media tarde.",
      tags: ["brunch"],
    },
    {
      id: "colofon", nombre: "Colofón", zona: "Catedral", direccion: "P.º de la Audiencia, 3",
      precio: null, fuente: "web", ll: [42.3394898,-3.7042292], google: [4.3,309],
      instagram: "colofon_pasteleria",
      descripcion: "Pastelería pequeñita con mesas dentro y fuera, al lado de la Catedral y del río. Pide: la torrija o una tartaleta de frambuesa. Fines de semana abre sin parón; lunes cierra.",
      tags: ["terraza","bolleria"],
    },
    {
      id: "boveda-to-go", nombre: "Bóveda To Go", zona: "Centro", direccion: "C. de Santander, 25",
      precio: [1.9], precioVisto: "mayo de 2025", fuente: "web", ll: [42.3426465,-3.6995692], google: [4.4,141],
      horario: ["9:00-13:30,16:30-19:30", "9:00-13:30,16:30-19:30", "9:00-13:30,16:30-19:30", "9:00-13:30,16:30-19:30", "9:00-13:30,16:30-19:30", "", ""],
      descripcion: "Para llevar, pero con vitrina de escándalo. Pide: el rollo de canela, el brioche de pistacho o un matcha. Para el paseo hasta la Catedral.",
      tags: ["canela", "matcha", "cookies", "bolleria"],
    },
  ],
};
