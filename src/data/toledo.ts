import type { Ciudad } from './tipos';

/*
 * Cafeterías de Toledo, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Planomato, Directo al Paladar), de Gemini con Google Maps y de búsquedas en Google Maps; todo contrastado
 * con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps
 */
export const toledo: Ciudad = {
  id: "toledo",
  nombre: "Toledo",
  actualizado: "diciembre de 2026",
  centro: [39.865, -4.028],
  zoom: 13.6,
  bbox: { n: 40.135, s: 39.83, w: -4.08, e: -3.832 },
  cafes: [
    {
      id: "il-cappuccino", nombre: "Il Cappuccino", zona: "Casco histórico", direccion: "Pl. de la Magdalena, 4",
      precio: null, fuente: "web", ll: [39.8587591,-4.0221311], google: [4.8,1675],
      descripcion: "Pionero de la especialidad en Toledo: aquí el barista es la estrella. Pide: un flat white o un café con pistacho; tienen bebidas vegetales. Mira el horario antes de ir, que varía según el día.",
      tags: ["especialidad","avena"],
    },
    {
      id: "naturalmente", nombre: "Naturalmente", zona: "Casco histórico", direccion: "Pl. de San Juan de los Reyes, 2",
      precio: null, fuente: "web", ll: [39.8582886,-4.0321266], google: [4.6,734],
      descripcion: "Cafetería italiana y vegana frente a San Juan de los Reyes. Pide: el tiramisú, la focaccia o algo de pistacho; sirven leche de coco y de soja. No publica el horario en Maps: míralo antes.",
      tags: ["vegano","especialidad"],
    },
    {
      id: "dar-al-chai", nombre: "Dar Al Chai", zona: "Judería", direccion: "Pl. de Barrio Nuevo, 5",
      precio: null, fuente: "web", ll: [39.8567292,-4.0300194], google: [4.6,1023],
      descripcion: "Tetería de cojines, columnas y luz bajita en plena Judería. Pide: un batido, un crep o una infusión de las mil que tienen. Abre todos los días de 9:00 a 22:00.",
      tags: ["insta","tranquilo"],
    },
    {
      id: "el-ingenio", nombre: "El Ingenio", zona: "Santa Teresa", direccion: "C. Panamá, 1",
      precio: null, fuente: "web", ll: [39.8685578,-4.0323358], google: [4.8,161],
      instagram: "elingenio__",
      descripcion: "Café de especialidad y producto de primera fuera del casco. Pide: una tostada de jamón ibérico o el bizcocho; hay opciones sin gluten. Sobre todo mañanas, y algunas tardes entre semana.",
      tags: ["especialidad","singluten"],
    },
    {
      id: "santo-tome-brunch", nombre: "Brunch Santo Tomé", zona: "Buenavista", direccion: "Av. de Irlanda, 3",
      precio: null, fuente: "web", ll: [39.8817558,-4.0323266], google: [4.6,881],
      descripcion: "El paraíso celíaco: todo sin gluten, del obrador a la mesa. Pide: una palmera, la napolitana, la empanada o el mazapán, que para eso es Toledo. Abre todos los días de 8:30 a 21:00.",
      tags: ["singluten","bolleria","brunch"],
    },
    {
      id: "chocolate-con-cecilia", nombre: "Chocolate con Cecilia", zona: "Santa Teresa", direccion: "Travesía de Colombia, 2",
      precio: null, fuente: "web", ll: [39.868066,-4.0310306], google: [4.5,613],
      descripcion: "Cafetería con libros, buena música y decoración bonita. Pide: un trozo de tarta o un batido para merendar; hay opciones sin gluten. Para a mediodía; sábados, solo mañana, y domingos cierra.",
      tags: ["tranquilo","singluten","insta"],
    },
    {
      id: "martonela-toledo", nombre: "Martonela", zona: "Casco histórico", direccion: "C. del Hombre de Palo, 8",
      precio: null, fuente: "web", ll: [39.858035,-4.0238031], google: [4.3,555],
      descripcion: "Helado artesano, gofres y creps junto a la Catedral. Pide: un gofre con toppings, un crep o un helado de Kinder. Abre todos los días hasta las 23:00, ideal para después de cenar.",
      tags: ["iced"],
    },
    {
      id: "lo-nuestro-illescas", nombre: "Lo Nuestro", zona: "Illescas", direccion: "C. Puerta del Sol, 35",
      precio: null, fuente: "web", ll: [40.1233151,-3.8468811], google: [4.9,102],
      horario: ["9:00-13:30,16:30-19:30", "9:00-13:30,16:30-19:30", "9:00-13:30,16:30-19:30", "9:00-13:30,16:30-19:30", "9:00-13:30,16:30-19:30", "9:30-14:00,16:30-19:30", ""],
      descripcion: "Siempre atentos y con repostería hecha con mimo. Pide: una porción de tarta con un matcha. Para la merienda de Illescas.",
      tags: ["especialidad", "matcha", "bolleria"],
    },
  ],
};
