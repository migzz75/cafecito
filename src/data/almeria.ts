import type { Ciudad } from './tipos';

/*
 * Cafeterías de Almería, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (HappyCow, Directo al Paladar, Wanderlog), de Gemini con Google Maps y de búsquedas en Google Maps; todo contrastado
 * con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps
 */
export const almeria: Ciudad = {
  id: "almeria",
  nombre: "Almería",
  actualizado: "diciembre de 2026",
  centro: [36.8405, -2.459],
  zoom: 14,
  bbox: { n: 37.407, s: 36.763, w: -2.828, e: -1.832 },
  cafes: [
    {
      id: "industrial", nombre: "Industrial Coffee", zona: "Centro", direccion: "Paseo de Almería, 34",
      precio: null, fuente: "web", ll: [36.8386577,-2.4636338], google: [4.3,1485],
      descripcion: "El sitio de quedar en pleno Paseo, con café de especialidad y vitrina golosa. Pide: la tarta de queso, el cinnamon roll o una tostada. Abre todos los días sin parón hasta las 20:30.",
      tags: ["especialidad","tartaqueso","canela"],
    },
    {
      id: "craft-coffee", nombre: "Craft Coffee", zona: "Centro", direccion: "C. San Francisco de Asís, 2",
      precio: null, fuente: "web", ll: [36.8405738,-2.4643354], google: [4.2,1241],
      descripcion: "Acogedor y tranquilo, bueno para desconectar o trabajar un rato. Pide: las tortitas, la tarta de queso o algo de pistacho con un café de especialidad. Abre todos los días hasta la noche.",
      tags: ["especialidad","tartaqueso","brunch"],
    },
    {
      id: "flor-de-queso", nombre: "Flor de Queso", zona: "Centro", direccion: "Rambla del Obispo Orberá, 7",
      precio: null, fuente: "web", ll: [36.8411875,-2.463104], google: [4.8,253],
      descripcion: "Tartas de queso cremosas con mesas para merendar allí mismo. Pide: la de pistacho o la de Kinder con un café. Para a mediodía y vuelve por la tarde; lunes cierra.",
      tags: ["tartaqueso"],
    },
    {
      id: "cyrano", nombre: "Cyrano", zona: "Centro", direccion: "C. Minero, 9",
      precio: null, fuente: "web", ll: [36.8390623,-2.4616684], google: [4.6,44],
      descripcion: "Libros, cine y buena música en un local con mucho encanto. Pide: las tortitas o un trozo de tarta y quédate a leer. De noche también se cena y se toma algo; abre todos los días.",
      tags: ["tranquilo","insta"],
    },
    {
      id: "ti-penso-io", nombre: "Ti Penso Io", zona: "Nueva Almería", direccion: "Av. del Mediterráneo, 324",
      precio: null, fuente: "web", ll: [36.847664,-2.4466122], google: [4.7,164],
      descripcion: "Rincón italiano amplio y acogedor, con postres caseros. Pide: un pastel de la vitrina, algo de pistacho o una tostada de jamón. Abre muy temprano y hasta las 20:00; lunes cierra.",
      tags: ["bolleria"],
    },
    {
      id: "mivi", nombre: "Mivi Café", zona: "Oliveros", direccion: "C. Calar Alto",
      precio: null, fuente: "web", ll: [36.8435444,-2.458593], google: [4.7,284],
      instagram: "mivicafe",
      descripcion: "Buen ambiente, terraza y tostadas con una relación calidad-precio de diez. Pide: una tostada a tu gusto o un batido para merendar. Abre sin parón hasta las 21:00; domingos cierra.",
      tags: ["terraza"],
    },
    {
      id: "conquista", nombre: "Conquista", zona: "Centro", direccion: "C. del General Tamayo, 12",
      precio: null, fuente: "web", ll: [36.8370787,-2.4626827], google: [4.7,96],
      instagram: "conquista.es",
      descripcion: "Café cien por cien colombiano en el centro. Pide: un café con una arepa o una tostada. Abre todos los días: entre semana hasta las 21:00 y el finde hasta las 16:00.",
      tags: ["especialidad"],
    },
    {
      id: "colon", nombre: "Café Colón", zona: "Centro", direccion: "Pl. del Marqués de Heredia, 6",
      precio: null, fuente: "web", ll: [36.8378895,-2.4640397], google: [4.2,1881],
      descripcion: "El clásico almeriense de chocolate con churros, con terraza en la plaza. Pide: churros con chocolate o un cherigan, la tostada de aquí. Suele llenarse; domingos cierra a las 16:00.",
      tags: ["clasico","terraza"],
    },
    {
      id: "coffee-house-mojacar", nombre: "Coffee House", zona: "Mojácar", direccion: "P.º del Mediterráneo, 61",
      precio: null, fuente: "web", ll: [37.1033153,-1.8473586], google: [4.6,109],
      horario: ["8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-16:00", ""],
      descripcion: "Se sale de la tostada de siempre, y con aire acondicionado. Pide: la focaccia o algo de bollería. Para el desayuno de playa.",
      tags: ["bolleria", "brunch"],
    },
    {
      id: "doriam", nombre: "Doriam", zona: "El Ejido", direccion: "C. Lobero, 34",
      precio: null, fuente: "web", ll: [36.77463,-2.8133], google: [4.8,368],
      horario: ["8:30-12:30,16:30-19:30", "8:30-12:30,16:30-19:30", "8:30-12:30,16:30-19:30", "8:30-12:30,16:30-19:30", "8:30-12:30,16:30-19:30", "16:30-19:30", ""],
      descripcion: "Decoración preciosa que encanta desde que entras. Pide: una crep, un gofre o un batido. Para la merienda de El Ejido.",
      tags: ["bolleria", "brunch", "insta"],
    },
    {
      id: "gorbeia", nombre: "Gorbeia", zona: "Huércal-Overa", direccion: "Calle Dr. Jiménez Díaz, 13",
      precio: null, fuente: "web", ll: [37.3951095,-1.9417582], google: [4.4,287],
      horario: ["9:00-13:00,16:00-21:00", "9:00-13:00,16:00-21:00", "9:00-13:00,16:00-21:00", "", "9:00-13:00,16:00-21:00", "9:00-13:00,16:00-21:00", "9:00-13:00,16:00-21:00"],
      descripcion: "Cuidan los detalles, hasta el volumen de la música. Pide: los pancakes o un batido. Para merendar a gusto en Huércal-Overa.",
      tags: ["brunch", "bolleria", "tranquilo"],
    },
    {
      id: "misu", nombre: "Misu", zona: "Centro", direccion: "C. Castelar, 12",
      precio: null, fuente: "web", ll: [36.8402546,-2.4647223], google: [4.7,138],
      horario: ["15:00-21:00", "10:00-13:00,15:00-21:00", "10:00-21:00", "10:00-13:00,15:00-21:00", "10:00-13:00,15:00-21:00", "10:00-13:00,15:00-21:00", "15:00-21:00"],
      descripcion: "Especialistas en tiramisú. Pide: el clásico para empezar y el que te tiente para seguir. Para el antojo italiano de Almería.",
      tags: ["bolleria"],
    },
  ],
};
