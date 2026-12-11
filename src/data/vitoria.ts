import type { Ciudad } from './tipos';

/*
 * Cafeterías de Vitoria-Gasteiz, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (GasteizHoy, European Coffee Trip, HappyCow) y de dos consultas a Gemini con Google Maps;
 * todo contrastado con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps (diciembre de 2026)
 */
export const vitoria: Ciudad = {
  id: "vitoria",
  nombre: "Vitoria-Gasteiz",
  actualizado: "diciembre de 2026",
  centro: [42.8467,-2.6727],
  zoom: 13.8,
  bbox: { n: 42.875, s: 42.825, w: -2.73, e: -2.63 },
  cafes: [
    {
      id: "cafetaza", nombre: "Cafetaza Specialty Coffee", zona: "Salburua", direccion: "La Unión Plaza, 2",
      precio: null, fuente: "web", ll: [42.8505492,-2.6501899], google: [4.7,1286],
      instagram: "cafetaza_specialty_coffee",
      descripcion: "La referencia de la especialidad en Vitoria, al lado del tostador Trike. Pide: tostadas, un bizcocho casero o un batido, con flat white. Para desayunar bien o tirarte en la terraza; cierra los domingos.",
      tags: ["especialidad","brunch","terraza"],
    },
    {
      id: "oso-ona", nombre: "Oso Ona Specialty Coffee", zona: "Centro", direccion: "Diputación, 6",
      precio: null, fuente: "web", ll: [42.846743,-2.6742326], google: [4.8,705],
      descripcion: "Especialidad en pleno centro, con matcha y helado artesano. Pide: un matcha latte, una cookie o la focaccia. Para pillar un café bueno de camino; es más de llevar que de quedarse.",
      tags: ["especialidad","matcha","cookies"],
    },
    {
      id: "maldito", nombre: "Maldito Coffee", zona: "Centro", direccion: "Francia Kalea, 21",
      precio: null, fuente: "web", ll: [42.8483405,-2.6684283], google: [4.9,225],
      descripcion: "Especialidad con rollo europeo, buena música y libros para leer. Pide: un flat white con una cookie o el cinnamon roll. Para un café tranquilo entre semana; es pequeño, cierra a mediodía y los findes.",
      tags: ["especialidad","cookies","canela","matcha","tranquilo"],
    },
    {
      id: "entre-tazas", nombre: "entre tazas", zona: "Txagorritxu", direccion: "Av. Gasteiz, 89",
      precio: null, fuente: "web", ll: [42.8536211,-2.6806502], google: [4.9,215],
      descripcion: "Rincón tranquilo de especialidad en Txagorritxu. Pide: unas tostadas, la tarta de queso o un matcha; también hay chai de vainilla. Para un desayuno con calma; cierra los martes.",
      tags: ["especialidad","brunch","tartaqueso","matcha","tranquilo"],
    },
    {
      id: "onest", nombre: "Cafetería ONest", zona: "Salburua", direccion: "Gabriela Mistral Kalea, 3",
      precio: null, fuente: "web", ll: [42.8488801,-2.6488742], google: [4.6,714],
      instagram: "onestcafe",
      descripcion: "Especialidad de barrio en Salburua, de la gente del mítico Batzarre. Pide: tostadas de autor (aguacate, pesto, huevos revueltos) y un bizcocho. Para el desayuno del finde; cierra los lunes.",
      tags: ["especialidad","brunch","bolleria","terraza"],
    },
    {
      id: "ginger", nombre: "GINGER Bakes and Coffee", zona: "Centro", direccion: "P.º de la Florida, 1",
      precio: null, fuente: "web", ll: [42.8450856,-2.6745436], google: [4.6,93],
      descripcion: "Rinconcito dulce junto al parque de La Florida. Pide: la cookie de Nutella o de Lotus, el roll de canela o unos alfajores. Para merendar; los lunes solo abre por la tarde y el domingo cierra.",
      tags: ["canela","cookies","bolleria"],
    },
    {
      id: "the-tap", nombre: "The Tap", zona: "Centro", direccion: "Manuel Iradier Kalea, 7",
      precio: null, fuente: "web", ll: [42.8426262,-2.6751907], google: [4.5,797],
      instagram: "thetapvitoria",
      descripcion: "Cafetería con juegos de mesa, vajilla de colores y cerveza artesana. Pide: galletas caseras o un matcha. Para currar con portátil por la mañana o echar una partida por la tarde; cierra los domingos.",
      tags: ["portatil","matcha","cookies"],
    },
    {
      id: "velvet", nombre: "Velvet Bakery", zona: "Centro", direccion: "Florida Kalea, 51",
      precio: null, fuente: "web", ll: [42.8425842,-2.6680751], google: [4.4,1928],
      instagram: "velvetbakeryvitoria",
      descripcion: "Pastelería-cafetería muy fotogénica, famosa por sus cupcakes. Pide: un cupcake red velvet, tortitas o una tosta; hay opciones veganas. Para merendar o un brunch con amigas; abre todos los días.",
      tags: ["insta","vegano","brunch","terraza"],
    },
    {
      id: "lepic", nombre: "Lepic Cakes & Coffee", zona: "Centro", direccion: "Probintzia Plaza, 15",
      precio: null, fuente: "web", ll: [42.8476077,-2.6757099], google: [4.4,499],
      instagram: "lepicvitoria",
      descripcion: "Cupcakes y tartas caseras en un local tranquilo de la plaza de la Provincia. Pide: tarta de zanahoria o de queso, con un batido. Para merendar sin agobios; ojo, muchas tardes cierra.",
      tags: ["tartaqueso","tranquilo"],
    },
    {
      id: "cocomon", nombre: "Cocomon Specialty Coffee", zona: "Centro", direccion: "San Antonio Kalea, 29",
      precio: null, fuente: "web", ll: [42.8430791,-2.6742786], google: [4.3,65],
      descripcion: "Cafetería de especialidad pequeñita cerca de La Florida. Pide: un matcha o un café con una de sus tartas, o una tostada. Para merendar tranquilo; cierra los lunes y a veces se queda sin repostería.",
      tags: ["especialidad","matcha"],
    },
    {
      id: "la-insostenible", nombre: "La Insostenible", zona: "Centro", direccion: "Olagibel Kalea, 58",
      precio: null, fuente: "web", ll: [42.8453391,-2.6627658], google: [5.0,46],
      descripcion: "Café de especialidad con tazas de cerámica que por la tarde se pasa a los vinos naturales y la cocina italiana. Para un café distinto o un vermú; cierra lunes y martes.",
      tags: ["especialidad"],
    },
    {
      id: "faithfully", nombre: "Tetería Faithfully", zona: "Lakua", direccion: "Landaberde Kalea, 49",
      precio: null, fuente: "web", ll: [42.8689732,-2.6919433], google: [4.6,270],
      descripcion: "Tetería familiar en Lakua con un local precioso. Pide: un batido o un smoothie, crepes o tostas, con producto ecológico. Para merendar o un brunch lejos del centro; cierra los lunes.",
      tags: ["brunch","insta"],
    },
    {
      id: "aldapa", nombre: "Aldapa Taberna", zona: "Casco Viejo", direccion: "Cuesta de San Vicente, 2",
      precio: null, fuente: "web", ll: [42.8474989,-2.6709806], google: [4.5,1802],
      descripcion: "El templo del café de Vitoria desde 1982, en pleno Casco Viejo. Pide: un capuchino con nata casera, un carajillo o el café cubano. Ambiente de bar de toda la vida; abre a las 13:00.",
      tags: ["clasico"],
    },
    {
      id: "amaya", nombre: "Panadería Amaya y Degustación", zona: "Centro", direccion: "Calle Postas, 33",
      precio: null, fuente: "web", ll: [42.8457742,-2.6684576], google: [4.4,203],
      instagram: "panesamayaogiak",
      descripcion: "Panadería con degustación en el centro, de un obrador de Altsasu. Pide: café con bollería, una tostada de su pan o una empanada. Para desayunar antes de clase; abre a las 7:30 y cierra los domingos.",
      tags: ["bolleria"],
    },
  ],
};
