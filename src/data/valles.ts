import type { Ciudad } from './tipos';

/*
 * Vallès y Maresme: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const valles: Ciudad = {
  id: "valles",
  nombre: "Vallès y Maresme",
  actualizado: "diciembre de 2026",
  centro: [41.5730,2.2286],
  zoom: 9.5,
  bbox: { n: 41.621, s: 41.525, w: 1.997, e: 2.46 },
  cafes: [
    {
      id: "wattios", nombre: "Wattios", zona: "Terrassa", direccion: "Av. de Béjar, 168",
      precio: [2.2], precioVisto: "febrero de 2026", fuente: "web", ll: [41.5797918,2.0123538], google: [4.7,178],
      horario: [null, "8:00-13:00", null, "8:00-13:00", null, "9:00-13:00", "9:00-13:00"],
      descripcion: "Pequeño, acogedor y con alma ciclista. Pide: una tostada de jamón o un planchado con flat white. Para la parada de la ruta en bici.",
      tags: ["especialidad"],
    },
    {
      id: "frend-rambla", nombre: "Frend Rambla", zona: "Sabadell", direccion: "Rambla, 130",
      precio: null, fuente: "web", ll: [41.5427348,2.1107801], google: [4.6,389],
      marca: "Frend",
      horario: ["8:00-20:30", "8:00-20:30", null, null, null, "9:00-20:30", "9:00-20:30"],
      descripcion: "Pequeña y con cruasanes recién hechos en plena Rambla. Pide: un bikini, la tostada de aguacate o un matcha. Para desayunar con tu perro.",
      tags: ["especialidad", "matcha", "bolleria"],
    },
    {
      id: "frend-terrassa", nombre: "Frend Carretera", zona: "Sabadell", direccion: "Ctra. de Terrassa, 71",
      precio: null, fuente: "web", ll: [41.5440333,2.1007337], google: [4.7,330],
      instagram: "frendcoffee",
      marca: "Frend",
      horario: ["8:00-13:00,15:00-19:00", "8:00-13:00,15:00-19:00", null, null, null, "9:00-13:00", "9:00-13:00"],
      descripcion: "Jazz a volumen suave y ambiente muy agradable. Pide: una napolitana con café con leche. Para bajar el ritmo.",
      tags: ["especialidad", "tranquilo"],
    },
    {
      id: "no-name-granollers", nombre: "No Name Coffee Lab", zona: "Granollers", direccion: "Carrer Mare de Déu de Núria, 18",
      precio: null, fuente: "web", ll: [41.6087229,2.2839988], google: [4.8,248],
      horario: ["8:30-13:00,16:00-19:00", "8:30-13:00,16:00-19:00", null, null, null, "9:00-13:00,16:00-19:00", "9:00-13:00"],
      descripcion: "Aquí el café se toma en serio, y dicen que es de lo mejor de toda la zona. Pide: un filtro o un matcha con tostada. Para los muy cafeteros.",
      tags: ["especialidad", "matcha"],
    },
    {
      id: "cafe-con-b", nombre: "Café con B", zona: "Sabadell", direccion: "Carrer de Gràcia, 67",
      precio: null, fuente: "web", ll: [41.5481794,2.1066758], google: [4.8,75],
      horario: [null, "9:00-13:00,17:00-20:00", null, "9:00-13:00,17:00-20:00", null, "10:00-13:30,17:00-20:00", null],
      descripcion: "Minimalista y con barista de los que saben. Pide: el pastel de limón y un matcha. Para el café más fino de Sabadell.",
      tags: ["especialidad", "matcha"],
    },
    {
      id: "ambrosia-sabadell", nombre: "Ambrosía", zona: "Sabadell", direccion: "Av. de Can Deu, 34",
      precio: null, fuente: "web", ll: [41.5739598,2.0841895], google: [4.9,53],
      horario: ["7:30-13:00,16:00-20:00", "7:30-13:00,16:00-20:00", "7:30-13:00,16:00-20:00", "7:30-13:00,16:00-20:00", null, "8:30-13:00", "8:30-13:00"],
      descripcion: "Precioso y con cariño en cada detalle. Pide: un cruasán, una empanada o un chai. Para la merienda bonita.",
      tags: ["bolleria", "insta"],
    },
    {
      id: "fleur-sabadell", nombre: "Fleur", zona: "Sabadell", direccion: "Plaça de Sant Roc, 16",
      precio: null, fuente: "web", ll: [41.546155,2.1080286], google: [4.6,293],
      horario: ["10:00-14:00,17:30-21:00", "", "10:00-14:00,17:30-21:00", "10:00-14:00,17:30-21:00", "10:00-14:00,17:30-21:00", "10:00-14:00,17:30-21:00", "10:00-14:00,17:30-21:00"],
      descripcion: "Bonito, relajado y de desayuno potente. Pide: los benedictinos, un açaí o la limonada de fresa. Para el brunch con foto.",
      tags: ["brunch", "insta", "cookies"],
    },
    {
      id: "shaanti-granollers", nombre: "Shaanti", zona: "Granollers", direccion: "Carrer Mare de Déu de Núria, 6",
      precio: null, fuente: "web", ll: [41.609108,2.2849387], google: [4.9,42],
      horario: ["8:00-20:00", "8:00-20:00", null, "8:00-20:00", null, "9:00-20:00", ""],
      descripcion: "Pequeño, rico y con dulces venezolanos. Pide: los cachitos, el tres leches o el pie de limón. Para probarlo todo entre dos.",
      tags: ["bolleria"],
    },
    {
      id: "pure-granollers", nombre: "Pure", zona: "Granollers", direccion: "Carrer de Santa Anna, 25",
      precio: null, fuente: "web", ll: [41.6086408,2.2862126], google: [4.6,154],
      horario: ["7:00-20:00", "7:00-20:00", "7:00-20:00", "7:00-20:00", "7:00-20:00", "7:00-20:00", ""],
      descripcion: "Como en casa desde el primer minuto, y con perro. Pide: la tarta de queso o un matcha con coco. Para quedarte toda la tarde.",
      tags: ["especialidad", "matcha", "tartaqueso"],
    },
    {
      id: "brunchniky", nombre: "Brunchniky", zona: "Granollers", direccion: "Carrer de Roger de Flor, 109",
      precio: null, fuente: "web", ll: [41.6038877,2.2830387], google: [5.0,139],
      horario: ["7:00-20:00", null, null, null, null, "8:00-14:00", "8:00-14:00"],
      descripcion: "Tranquilo y con café colombiano. Pide: los syrniki o una arepa. Para ir sin prisa, que lo dice hasta la carta.",
      tags: ["especialidad", "brunch", "tranquilo"],
    },
    {
      id: "flowers-granollers", nombre: "Flowers Bakery", zona: "Granollers", direccion: "Plaça Lluís Perpinyà, 6",
      precio: null, fuente: "web", ll: [41.60944,2.28909], google: [4.7,221],
      horario: ["", "10:00-13:30,17:00-20:00", "10:00-13:30,17:00-20:00", "10:00-13:30,17:00-20:00", "10:00-13:30,17:00-20:00", "10:00-13:30,17:00-20:00", ""],
      descripcion: "Pequeñita y con unas chicas simpatiquísimas. Pide: una cookie rellena, el cinnamon roll o el brownie. Para salir con caja.",
      tags: ["cookies", "canela", "tartaqueso"],
    },
    {
      id: "aprils-terrassa", nombre: "April's Coffee", zona: "Terrassa", direccion: "Carrer de Colom, 78",
      precio: null, fuente: "web", ll: [41.5614419,2.0228038], google: [5.0,124],
      horario: ["8:00-19:30", "8:00-19:30", null, null, null, "8:30-13:30", null],
      descripcion: "Encantador, bonito y muy acogedor. Pide: una cookie, el cinnamon roll o un bizcocho. Para la tarde de charla en Terrassa.",
      tags: ["especialidad", "cookies", "canela", "insta"],
    },
    {
      id: "soncuquis", nombre: "SonCuQuiS", zona: "Terrassa", direccion: "Passeig del Vapor Gran, 4E",
      precio: null, fuente: "web", ll: [41.5604801,2.0131146], google: [4.4,429],
      horario: ["8:00-13:00,16:15-20:00", "8:00-13:00,16:15-20:00", "8:00-13:00,16:15-20:00", "8:00-13:00,16:15-20:00", "8:00-13:00,16:15-20:00", "9:30-13:30", ""],
      descripcion: "Acogedor, artesano y con talleres. Pide: un cupcake, la red velvet o la carrot cake. Para los de tarta antes que tostada.",
      tags: ["bolleria"],
    },
    {
      id: "valookie", nombre: "Valookie", zona: "Mataró", direccion: "El Torrent, 1",
      precio: null, fuente: "web", ll: [41.5405146,2.4403466], google: [5.0,79],
      horario: ["8:30-13:00,16:00-19:00", "8:30-13:00,16:00-19:00", "8:30-13:00,16:00-19:00", null, null, "9:00-13:00,16:30-20:00", ""],
      descripcion: "Cookies estilo Nueva York con merienda argentina. Pide: una cookie, el alfajor o la chipa. Para ir en familia o con tu perro.",
      tags: ["cookies", "matcha", "vegano", "especialidad"],
    },
    {
      id: "condesa-mataro", nombre: "Condesa", zona: "Mataró", direccion: "Carrer de Sant Agustí, 16",
      precio: null, fuente: "web", ll: [41.536655,2.4449165], google: [4.6,533],
      horario: ["9:00-14:00,17:00-19:30", "9:00-14:00,17:00-19:30", null, "9:00-14:00,17:00-19:30", null, "9:00-19:30", "9:00-19:30"],
      descripcion: "Sitio genial, con pan sin gluten y perros bienvenidos. Pide: el cinnamon roll, el New York roll o un matcha. Para el brunch de Mataró.",
      tags: ["especialidad", "canela", "matcha", "cookies", "singluten", "brunch"],
    },
    {
      id: "sao-mataro", nombre: "Saó", zona: "Mataró", direccion: "Carrer de la Riera, 85",
      precio: null, fuente: "web", ll: [41.5406164,2.4440467], google: [4.7,71],
      horario: ["8:00-13:00,17:00-20:00", "8:00-13:00,17:00-20:00", null, "8:00-13:00,17:00-20:00", null, "9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00"],
      descripcion: "Bowls espectaculares con fruta fresca. Pide: el de yogur o el de açaí, y un matcha. Para el desayuno sano de camino a la playa.",
      tags: ["brunch", "matcha", "especialidad"],
    },
    {
      id: "strati", nombre: "Strati", zona: "Sabadell", direccion: "Via de Massagué, 26",
      precio: null, fuente: "web", ll: [41.5501053,2.1077164], google: [4.9,70],
      horario: ["16:00-20:00", "16:00-20:00", "16:00-20:00", null, null, "10:00-20:00", "10:00-20:00"],
      descripcion: "Pequeñito, acogedor y dedicado al tiramisú. Pide: el clásico, el de pistacho o el de horchata. Para el postre como plan.",
      tags: ["especialidad", "matcha", "bolleria"],
    },
  ],
};
