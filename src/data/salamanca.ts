import type { Ciudad } from './tipos';

/*
 * Cafeterías de Salamanca, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Culture Trip, Wanderlog, Guía Repsol, HappyCow y otras búsquedas web) y de búsquedas
 * por zona en Google Maps; todo contrastado con la ficha de Google Maps (nota, dirección, pin, horario y temas
 * de las reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const salamanca: Ciudad = {
  id: "salamanca",
  nombre: "Salamanca",
  actualizado: "diciembre de 2026",
  centro: [40.9655,-5.664],
  zoom: 14.2,
  bbox: { n: 40.99, s: 40.94, w: -5.70, e: -5.62 },
  cafes: [
    {
      id: "quilombo", nombre: "Quilombo Café", zona: "Centro", direccion: "C. del Prior, 16",
      precio: null, fuente: "web", ll: [40.9652337,-5.6662616], google: [4.9,191],
      instagram: "quilombocafesalamanca",
      descripcion: "Especialidad a dos pasos de la Plaza Mayor, con opciones veganas. Pide: un matcha con un muffin, una galleta o algo dulce. Para un café rico entre clases; abre todos los días.",
      tags: ["especialidad","matcha","vegano","cookies"],
    },
    {
      id: "dale-cafe", nombre: "Dale Café", zona: "Centro", direccion: "C. San Pablo, 6",
      precio: null, fuente: "web", ll: [40.9634661,-5.6641287], google: [4.6,578],
      descripcion: "Especialidad y brunch con mucha opción vegana. Pide: tostadas, un bizcocho o un brownie, con un matcha; hay leche de avena. Para desayunar o merendar; abre todos los días de 8:00 a 21:00.",
      tags: ["especialidad","brunch","vegano","matcha","avena"],
    },
    {
      id: "caledonia", nombre: "Caledonia Coffee", zona: "Centro", direccion: "C. Peña Primera, 19",
      precio: null, fuente: "web", ll: [40.9670161,-5.6661854], google: [4.5,1142],
      descripcion: "Uno de los brunch más recomendados de Salamanca. Pide: un bagel (el de pastrami), un smoothie, açaí bowl o huevos rancheros. Para el brunch; cierra a las 16:00.",
      tags: ["brunch"],
    },
    {
      id: "brooklyn-co", nombre: "Brooklyn & Co", zona: "Plaza Mayor", direccion: "C. Concejo, 1",
      precio: null, fuente: "web", ll: [40.9655915,-5.6644745], google: [4.3,908],
      descripcion: "Brunch y café de especialidad junto a la Plaza Mayor, con opciones veganas. Pide: un poke, un smoothie, el cinnamon roll o un chai latte. Abre a las 11:00; algunos días también da cenas.",
      tags: ["especialidad","brunch","vegano","canela"],
    },
    {
      id: "zeris", nombre: "Zeri's Specialty Coffee", zona: "Centro", direccion: "Pl. San Juan Bautista, 18",
      precio: null, fuente: "web", ll: [40.9677985,-5.6665445], google: [4.5,113],
      descripcion: "Especialidad y brunch moderno en una plaza tranquila. Pide: una tostada de salmón, tarta de queso o un brownie; hay pan sin gluten. Abre todos los días de 9:00 a 20:00.",
      tags: ["especialidad","brunch","tartaqueso"],
    },
    {
      id: "la-colectiva", nombre: "La Colectiva", zona: "Centro", direccion: "C. Vázquez Coronado, 16",
      precio: null, fuente: "web", ll: [40.9678401,-5.6626919], google: [4.3,246],
      descripcion: "Café de especialidad y espacio para quedar, con juegos. Pide: una tosta de brie, huevos revueltos, un bowl o un bagel. Para estudiar o quedar; los domingos cierra a las 15:00.",
      tags: ["especialidad","brunch","portatil"],
    },
    {
      id: "piccolinos", nombre: "Piccolinos", zona: "Centro", direccion: "C. Zamora, 81",
      precio: null, fuente: "web", ll: [40.9693938,-5.6637444], google: [4.3,719],
      descripcion: "Cafetería y brunch entre plantas en la calle Zamora. Pide: un croissant, algo de pistacho o un açaí. Para merendar o currar con ordenador; abre todos los días de 8:00 a 21:00.",
      tags: ["brunch","bolleria","portatil","insta"],
    },
    {
      id: "croissanteria-paris", nombre: "Croissantería París", zona: "Rúa Mayor", direccion: "Rúa Mayor, 36",
      precio: null, fuente: "web", ll: [40.9622724,-5.6659443], google: [4.7,439],
      descripcion: "Croissants dulces y salados en la Rúa Mayor, camino de la Catedral. Pide: uno de queso de cabra o philadelphia, o de frambuesa o chocolate negro. Para desayunar: solo abre por la mañana.",
      tags: ["bolleria"],
    },
    {
      id: "cheese-and-mouse", nombre: "Cheese and Mouse", zona: "Centro", direccion: "C. Arriba, 13",
      precio: null, fuente: "web", ll: [40.9672295,-5.6677852], google: [4.7,44],
      instagram: "cheeseandmouse.cafebakery",
      descripcion: "Café-bakery con tartas caseras y decoración cuidada. Pide: la tarta de queso u otra de sus tartas, una limonada o un batido. Para merendar; cierra los martes.",
      tags: ["tartaqueso","insta"],
    },
    {
      id: "coffee-sweet", nombre: "Coffee Sweet", zona: "Oeste", direccion: "C. de la Vellés, 21",
      precio: null, fuente: "web", ll: [40.9670804,-5.6718283], google: [4.8,254],
      descripcion: "Cafetería de tartas con buena música. Pide: una porción de tarta con un capuchino o un batido; también ensaladas. Para merendar; cierra los domingos y los sábados a las 16:00.",
      tags: ["bolleria"],
    },
    {
      id: "la-tulipa", nombre: "La Tulipa", zona: "Garrido", direccion: "C. de Van Dyck, 1",
      precio: null, fuente: "web", ll: [40.972226,-5.657806], google: [4.8,295],
      instagram: "latulipacafe",
      descripcion: "Especialidad con bollería francesa en la zona de Van Dyck. Pide: un pain au chocolat con un buen café. Para un café con mimo; ojo, horario partido que cambia cada día.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "cafemica", nombre: "Cafémica", zona: "Garrido", direccion: "P.º del Dr. Torres Villarroel, 46",
      precio: null, fuente: "web", ll: [40.9735778,-5.6625943], google: [4.9,205],
      descripcion: "Tostadores de especialidad con barra para degustar. Pide: una tostada o un bizcocho con un café de origen. Para cafeteros; horario partido y cierra los lunes.",
      tags: ["especialidad"],
    },
    {
      id: "moka-coffee", nombre: "MOKA Coffee", zona: "Garrido", direccion: "P.º del Dr. Torres Villarroel, 33",
      precio: null, fuente: "web", ll: [40.9729068,-5.6632773], google: [4.9,32],
      descripcion: "Cafetería pequeña con dulces latinos. Pide: la tres leches, quesillo o algo de pistacho. Para merendar; horario partido.",
      tags: ["bolleria"],
    },
    {
      id: "cafe-novelty", nombre: "Café Novelty", zona: "Plaza Mayor", direccion: "Pl. Mayor, 2",
      precio: null, fuente: "web", ll: [40.9653417,-5.6636543], google: [3.8,3485],
      descripcion: "Café histórico de la Plaza Mayor, abierto desde 1905. Pide: un café con vistas a la plaza. Para un café con historia; zona muy turística.",
      tags: ["clasico"],
    },
    {
      id: "panka", nombre: "Panka", zona: "Centro", direccion: "Pl. del Corrillo, 22",
      precio: null, fuente: "web", ll: [40.9646503,-5.6647012], google: [4.7,580],
      horario: [null, "11:00-23:00", "11:00-23:00", "11:00-23:00", null, "11:00-23:00", "11:00-23:00"],
      descripcion: "Venezuela en un local pequeñito del centro. Pide: una arepa, los tequeños o el cinnamon roll. Para el brunch con sabor de Salamanca.",
      tags: ["brunch", "canela"],
    },
    {
      id: "flor-cafe", nombre: "La Flor del Café", zona: "Centro", direccion: "Pl. Carmelitas, 4",
      precio: null, fuente: "web", ll: [40.9686382,-5.6680202], google: [4.6,350],
      instagram: "laflordelcafe_salamanca",
      horario: ["9:00-13:30,17:00-21:00", "9:00-13:30,17:00-21:00", null, "9:00-13:30,17:00-21:00", null, "10:00-13:30,17:00-21:30", "10:00-13:30,17:00-21:30"],
      descripcion: "Tranquila, con flores y una decoración curiosa y bonita. Pide: el croffle, una cookie o el roll de canela. Para estudiar o charlar.",
      tags: ["canela", "cookies", "tranquilo", "insta"],
    },
  ],
};
