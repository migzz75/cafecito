import type { Ciudad } from './tipos';

/*
 * Cafeterías de Logroño, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (The Culture Trip, NueveCuatroUno, Wanderlog, European Coffee Trip), de dos consultas a Gemini
 * con Google Maps y de búsquedas en Maps; todo contrastado con la ficha de Google Maps (nota, dirección, pin, horario
 * y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps (diciembre de 2026)
 */
export const logrono: Ciudad = {
  id: "logrono",
  nombre: "Logroño",
  actualizado: "diciembre de 2026",
  centro: [42.4645,-2.4475],
  zoom: 13.8,
  bbox: { n: 42.485, s: 42.44, w: -2.5, e: -2.41 },
  cafes: [
    {
      id: "kuppa", nombre: "Kuppa Specialty Coffee", zona: "Centro", direccion: "Gran Vía Juan Carlos I, 52",
      precio: null, fuente: "web", ll: [42.4650522,-2.4528702], google: [5.0,59],
      descripcion: "Especialidad nueva en Gran Vía, hecha con mimo. Pide: un flat white o un matcha con una galleta. Para el café antes de clase o del curro; cierra a las 17:00 y los domingos.",
      tags: ["especialidad","matcha","cookies"],
    },
    {
      id: "roots", nombre: "Roots Rioja", zona: "Casco Antiguo", direccion: "C. Marqués de Vallejo, 14",
      precio: null, fuente: "web", ll: [42.466149,-2.4455625], google: [4.4,472],
      descripcion: "Café de especialidad y bar de vinos en pleno Casco Antiguo. Pide: tostadas de masa madre con aguacate o la granola. Para el brunch del finde; entre semana solo abre por la tarde y el lunes cierra.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "papin", nombre: "Papín - Gastronomía Dulce", zona: "Casco Antiguo", direccion: "Tr.ª San Juan, 2",
      precio: null, fuente: "web", ll: [42.4660033,-2.4452962], google: [4.6,529],
      instagram: "papin.dulce",
      descripcion: "Pastelería con obrador propio y café de especialidad junto a la calle Laurel. Pide: el tiramisú, la tarta de queso o el rollo de canela; hay cosas sin gluten. Para merendar; cierra lunes y martes.",
      tags: ["especialidad","canela","tartaqueso","singluten","bolleria"],
    },
    {
      id: "konkokoro", nombre: "Konkokoro", zona: "Centro", direccion: "C. Canalejas, 9",
      precio: null, fuente: "web", ll: [42.4661937,-2.4537402], google: [4.8,344],
      instagram: "konkokoro_",
      descripcion: "Cafetería japonesa con juegos de mesa. Pide: mochis, un bubble tea de taro o un dorayaki; también tienen tarta de queso. Para una tarde con amigos; solo abre de jueves a domingo por la tarde.",
      tags: ["tartaqueso"],
    },
    {
      id: "mia-vida", nombre: "Mía Vida Cafe", zona: "Centro", direccion: "C. Pdte. Leopoldo Calvo Sotelo, 38",
      precio: null, fuente: "web", ll: [42.4638688,-2.4405674], google: [4.6,1187],
      descripcion: "Brunch de la mañana a la noche en el centro. Pide: un croissant de pistacho, un matcha o una tosta con zumo. Para desayunar tarde o merendar con gente; también hay pinchos y cenas.",
      tags: ["brunch","matcha","bolleria"],
    },
    {
      id: "victoriano-ninette", nombre: "Café Victoriano Ninette", zona: "Casco Antiguo", direccion: "C. de la Merced, 4",
      precio: null, fuente: "web", ll: [42.4665545,-2.4486301], google: [4.6,1059],
      descripcion: "Café pequeño con una decoración que no se parece a nada. Pide: tarta de manzana o de chocolate caseras, o un yogur. Para merendar con calma; el horario cambia mucho según el día.",
      tags: ["insta","tranquilo"],
    },
    {
      id: "deli", nombre: "Deli Pastelería", zona: "Casco Antiguo", direccion: "C. Portales, 69",
      precio: null, fuente: "web", ll: [42.4662819,-2.4480009], google: [5.0,254],
      descripcion: "Pastelería con mucho mimo en Portales, con sitio para quedarte. Pide: alfajores, una cookie, un cupcake o red velvet, con una infusión. Para merendar; cierra los domingos y los lunes por la tarde.",
      tags: ["cookies","bolleria"],
    },
    {
      id: "flor-y-tartas", nombre: "Flor y Tartas", zona: "Oeste", direccion: "C. Clavijo, 32",
      precio: null, fuente: "web", ll: [42.453795,-2.4645719], google: [4.8,72],
      descripcion: "Cafetería de tartas, más barata que la media. Pide: tarta de queso de pistacho o de Lotus, tres leches o un rollo de canela. Para merendar; de lunes a miércoles cierra a mediodía.",
      tags: ["tartaqueso","canela"],
    },
    {
      id: "ohana", nombre: "Ohana Coffee & Pastry", zona: "Oeste", direccion: "C. Siete Infantes de Lara, 11",
      precio: null, fuente: "web", ll: [42.45728,-2.46108], google: [4.6,320],
      instagram: "ohana_pastry_logrono",
      descripcion: "Coffee & pastry de barrio con buena música. Pide: un muffin, el cronut, unas tostadas o un batido. Para desayunar o merendar; cierra los miércoles y a mediodía.",
      tags: ["bolleria","brunch"],
    },
    {
      id: "el-pato", nombre: "Cafés El Pato", zona: "Centro", direccion: "C. Hermanos Moroy, 26",
      precio: null, fuente: "web", ll: [42.4659702,-2.4472841], google: [4.8,496],
      descripcion: "Cafetería que muchos en Logroño señalan como el mejor café de la ciudad. Pide: café con una tostada o bollería. Para desayunar pronto; abre a las 7:00 y cierra a las 18:00 y los domingos.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "la-tertulia", nombre: "Café La Tertulia", zona: "Centro", direccion: "Pl. Fuente Murrieta, 1",
      precio: null, fuente: "web", ll: [42.4659719,-2.4507345], google: [4.3,853],
      descripcion: "Cafetería de desayunos junto a la Fuente Murrieta, con terraza. Pide: tostadas, zumo y bollería artesanal. Para un desayuno completo con música tranquila; cierra domingo, lunes y martes.",
      tags: ["brunch","bolleria","terraza"],
    },
    {
      id: "otro-costal", nombre: "Panadería El Otro Costal", zona: "Centro", direccion: "C. Marqués de Murrieta, 60",
      precio: null, fuente: "web", ll: [42.4644393,-2.4586624], google: [4.4,756],
      descripcion: "Panadería artesana con cafetería-degustación. Pide: café con bollería del obrador, pastas o un bizcocho. Para desayunar muy pronto (abre a las 6:30); el finde solo abre por la mañana.",
      tags: ["bolleria"],
    },
    {
      id: "gelee", nombre: "Gelée Boutique", zona: "Casco Antiguo", direccion: "C. Portales, 5",
      precio: null, fuente: "web", ll: [42.4663761,-2.4440904], google: [4.8,110],
      descripcion: "Pastelería con mucho sin gluten, muy querida por celíacos. Pide: sus gelatinas, unas pastas o chocolate con churros. Para merendar si no tomas gluten; horario partido que cambia cada día.",
      tags: ["singluten","bolleria"],
    },
  ],
};
