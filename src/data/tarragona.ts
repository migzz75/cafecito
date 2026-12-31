import type { Ciudad } from './tipos';

/*
 * Cafeterías de Tarragona, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (ninguna local útil), de Gemini con Google Maps y de búsquedas en Google Maps; todo contrastado
 * con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps
 */
export const tarragona: Ciudad = {
  id: "tarragona",
  nombre: "Tarragona",
  actualizado: "diciembre de 2026",
  centro: [41.117, 1.25],
  zoom: 14.2,
  bbox: { n: 41.171, s: 41.09, w: 1.089, e: 1.31 },
  cafes: [
    {
      id: "odila", nombre: "Odila", zona: "Eixample", direccion: "C. de Soler, 5",
      precio: null, fuente: "web", ll: [41.1148746,1.249259], google: [4.9,246],
      descripcion: "Local tranquilo con café de especialidad y postres caseros. Pide: un alfajor, el roll de canela, la carrot cake o un matcha. Fines de semana abre por la mañana; lunes cierra.",
      tags: ["especialidad","matcha","canela","tranquilo","avena"],
    },
    {
      id: "nicoffee", nombre: "Nicoffee", zona: "Eixample", direccion: "C. de Ramón y Cajal, 44",
      precio: null, fuente: "web", ll: [41.116032,1.245642], google: [4.9,163],
      descripcion: "Sencillo, acogedor y con baristas de los que explican lo que sirven. Pide: un latte con una galleta o el roll de canela. Abre todos los días; el finde, hasta las 18:00.",
      tags: ["especialidad","cookies","canela"],
    },
    {
      id: "olo", nombre: "Olo Café", zona: "Part Alta", direccion: "Baixada del Roser, 10",
      precio: null, fuente: "web", ll: [41.1184656,1.2550189], google: [4.8,133],
      instagram: "olo.cafe.tgn",
      descripcion: "Café de especialidad con terraza en el casco histórico. Pide: un cold brew o un café con hielo con algo de hojaldre, o un matcha. Entre semana, solo por la mañana.",
      tags: ["especialidad","terraza","iced","matcha"],
    },
    {
      id: "petit-cafe", nombre: "Petit Café", zona: "Part Alta", direccion: "C. d'en Salinas, 8",
      precio: null, fuente: "web", ll: [41.1180479,1.2543914], google: [4.9,403],
      descripcion: "Pequeño y con encanto, junto a la muralla. Pide: una focaccia, un croissant de pistacho o el tiramisú; hay opciones veganas. Mira el horario antes de ir; domingos y lunes cierra.",
      tags: ["bolleria","vegano"],
    },
    {
      id: "cafeteo", nombre: "Cafetéo", zona: "Eixample", direccion: "C. Rovira i Virgili, 24",
      precio: null, fuente: "web", ll: [41.1197922,1.2509603], google: [4.8,43],
      descripcion: "Tostadero con barra para cafeteros. Pide: un filtrado en V60 o un café con hielo. Entre semana abre también por la tarde; domingos cierra.",
      tags: ["especialidad","iced"],
    },
    {
      id: "jardi-cafe", nombre: "Jardí Cafè", zona: "Eixample", direccion: "C. dels Caputxins, 35",
      precio: null, fuente: "web", ll: [41.11361,1.2467291], google: [4.8,339],
      descripcion: "Decoración bonita y buen ambiente, de los que hacen barrio. Pide: un croissant, la carrot cake o un batido; opciones veganas. Abre también por la tarde y en domingo; lunes cierra.",
      tags: ["vegano","insta"],
    },
    {
      id: "bendito-brunch", nombre: "Bendito Brunch", zona: "Eixample", direccion: "C. de López Peláez, 16",
      precio: null, fuente: "web", ll: [41.1185894,1.2510829], google: [4.9,367],
      descripcion: "Brunch casero con toque latino y servicio de diez. Pide: una arepa, un bagel, la cookie de pistacho o un matcha. Abre hasta las 17:00; domingos cierra.",
      tags: ["brunch","cookies","matcha"],
    },
    {
      id: "jardin-del-brunch", nombre: "El Jardín del Brunch", zona: "Ponent", direccion: "C. de Joan Baptista Plana, 17",
      precio: null, fuente: "web", ll: [41.1194681,1.2383122], google: [4.6,649],
      instagram: "eljardinbrunch",
      descripcion: "Un local lleno de detalles y con raciones enormes para compartir. Pide: un bagel, una tosta o un smoothie. Entre semana abre también por la tarde; el finde, solo mañana, y lunes cierra.",
      tags: ["brunch","insta"],
    },
    {
      id: "canalla", nombre: "Canalla Broken Coffee", zona: "Centro", direccion: "C. d'August, 30",
      precio: null, fuente: "web", ll: [41.1160856,1.2531826], google: [4.7,119],
      instagram: "canalla.brokencoffee",
      descripcion: "Matcha, bikinis y rollos de canela a un paso de la Part Alta. Pide: el bikini trufado, el de pulled pork o un matcha. Abre todos los días menos martes, hasta las 15:00.",
      tags: ["matcha","canela","cookies"],
    },
    {
      id: "once-once", nombre: "11:11 Brunch & Cocktails", zona: "Centro", direccion: "C. del Governador González, 23",
      precio: null, fuente: "web", ll: [41.1156217,1.2504311], google: [4.8,210],
      descripcion: "Brunch por la mañana y cócteles por la noche, siempre con música y buen ambiente. Pide: unas tortitas, una arepa o la limonada de coco. Entre turno y turno cierra: mira el horario.",
      tags: ["brunch"],
    },
    {
      id: "mucho-latte", nombre: "Mucho Latte", zona: "Sant Pere i Sant Pau", direccion: "Bloc Ecuador, local 2",
      precio: null, fuente: "web", ll: [41.1387925,1.2502015], google: [4.6,359],
      descripcion: "Merienda sin prisas en Sant Pere i Sant Pau, lejos del centro. Pide: un matcha, un frappé, un gofre con Nutella o un bocadillo. Abre todos los días y entre semana hasta las 21:00.",
      tags: ["matcha","iced"],
    },
    {
      id: "la-favorita-reus", nombre: "La Favorita", zona: "Reus", direccion: "Carrer de la Presó, 15",
      precio: null, fuente: "web", ll: [41.154999,1.1102477], google: [4.7,331],
      horario: ["9:00-13:30,16:30-21:00", "9:00-13:30,16:30-21:00", null, "9:00-13:30,16:30-21:00", null, "9:00-13:30,16:30-21:00", "9:30-14:00"],
      descripcion: "Aire vintage y carta larguísima de cafés fríos y calientes. Pide: un gofre o una tostada con matcha. Para merendar en Reus.",
      tags: ["matcha", "iced", "bolleria", "insta"],
    },
    {
      id: "ross-origen", nombre: "Ross Origen", zona: "Reus", direccion: "Av. del Carrilet, 17",
      precio: null, fuente: "web", ll: [41.1516,1.1092], google: [4.4,1020],
      horario: ["", "17:00-20:00", "17:00-20:00", "17:00-20:00", "17:00-20:00", "10:30-13:30,17:00-20:00", "10:30-13:30"],
      descripcion: "Brunch y talleres, como el de velas. Pide: un batido y algo dulce; hay opciones veganas. Para un plan distinto con amigas.",
      tags: ["brunch", "vegano", "insta"],
    },
    {
      id: "koa-reus", nombre: "Koa", zona: "Reus", direccion: "Carrer Ample, 47",
      precio: null, fuente: "web", ll: [41.159482,1.1036527], google: [4.7,168],
      horario: ["8:30-16:00", "8:30-16:00", null, "8:30-16:00", null, "9:00-14:00", ""],
      descripcion: "Muy acogedor y bien decorado. Pide: una tostada con zumo natural o una crep. Para el brunch de Reus.",
      tags: ["brunch", "insta"],
    },
    {
      id: "coffee-time-tgn", nombre: "Coffee Time", zona: "Tarragona", direccion: "Carrer Pau Claris, 3",
      precio: null, fuente: "web", ll: [41.1202429,1.2391194], google: [4.8,120],
      horario: ["8:00-19:00", "8:00-19:00", null, "8:00-19:00", null, "8:30-14:00", ""],
      descripcion: "Facturas argentinas de verdad. Pide: las medialunas, el alfajor de maicena o la cremona. Para el desayuno porteño.",
      tags: ["bolleria"],
    },
    {
      id: "veggiesseria", nombre: "La Veggiesseria", zona: "Tarragona", direccion: "Carrer Rovira i Virgili, 44",
      precio: null, fuente: "web", ll: [41.1224636,1.2517744], google: [4.9,202],
      horario: [null, null, null, "9:00-13:30", null, "9:00-13:30", "9:00-13:30"],
      descripcion: "Pastelería vegana, sin mantequilla, huevo ni leche. Pide: la tarta Sacher o el cruasán. Para ir con tu perrito y sin remordimientos.",
      tags: ["vegano", "bolleria", "singluten"],
    },
  ],
};
