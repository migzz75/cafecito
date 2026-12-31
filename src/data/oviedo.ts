import type { Ciudad } from './tipos';

/*
 * Cafeterías de Oviedo, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Planomato: ruta del café de especialidad, Coffee Stories, Flor do Toxo; Wanderlog;
 * Meriendas de Pasión) y de búsquedas por zona en Google Maps; todo contrastado con la ficha de Google Maps
 * (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026. Sin Gemini.
 * Muchas cafeterías de Oviedo son de pinchos y tortilla: se quedan fuera (ver docs/descartados.md).
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const oviedo: Ciudad = {
  id: "oviedo",
  nombre: "Oviedo",
  actualizado: "diciembre de 2026",
  centro: [43.3628,-5.8480],
  zoom: 14.3,
  bbox: { n: 43.40, s: 43.33, w: -5.89, e: -5.80 },
  cafes: [
    {
      id: "pionero", nombre: "Pionero Coffee Roasters", zona: "Centro", direccion: "C. Marqués de Pidal, 21",
      precio: null, fuente: "web", ll: [43.364738,-5.8539258], google: [4.6,593],
      descripcion: "La referencia de la especialidad en Oviedo, tuestan a la vista. Pide: un filtro (Chemex o Aeropress), banana bread o el sándwich de pastrami. Café sin azúcar por defecto; cierra los domingos.",
      tags: ["especialidad","vegano"],
    },
    {
      id: "radical", nombre: "Radical", zona: "Centro", direccion: "C. Fray Ceferino, 5",
      precio: null, fuente: "web", ll: [43.3654999,-5.8527344], google: [4.9,257],
      descripcion: "Especialidad y té matcha. Pide: tarta de zanahoria, un chai latte o una cookie con tu café. Cierra los lunes; el resto, de 10:00 a 19:30.",
      tags: ["especialidad","matcha","cookies"],
    },
    {
      id: "la-gente", nombre: "La Gente Café", zona: "Centro", direccion: "C. Martínez Vigil, 6",
      precio: null, fuente: "web", ll: [43.3639986,-5.8419372], google: [4.8,880],
      descripcion: "El brunch más comentado de Oviedo, con café de especialidad. Pide: huevos benedict, tortitas, syrniki o una tosta de salmón. Abre todos los días hasta las 16:00 (17:00 el fin de semana).",
      tags: ["brunch","especialidad"],
    },
    {
      id: "flor-do-toxo", nombre: "Flor do Toxo", zona: "Casco Antiguo", direccion: "C. Jovellanos, 25",
      precio: null, fuente: "web", ll: [43.3639854,-5.8436439], google: [4.7,144],
      descripcion: "Cafetería-librería para leer con calma, cerca del Bulevar de la Sidra. Pide: carrot cake, tiramisú o un pincho de tortilla. Cierra los lunes; el fin de semana, a las 15:00.",
      tags: ["tranquilo"],
    },
    {
      id: "coffee-stories", nombre: "Coffee Stories", zona: "Casco Antiguo", direccion: "C. del Águila, 1",
      precio: null, fuente: "web", ll: [43.3627589,-5.8440721], google: [4.4,539],
      descripcion: "Especialidad junto a la catedral, con desayunos sanos. Pide: una tostada (la de salmón o la de tomate) con un flat white, o algo de pistacho. Abre todos los días de 10:00 a 19:00.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "cocoa-cookies", nombre: "Cocoa Cookies Café", zona: "Centro", direccion: "C. Nueve de Mayo, 17",
      precio: null, fuente: "web", ll: [43.3659337,-5.851493], google: [4.8,248],
      descripcion: "Galletas de obrador y tostas. Pide: una cookie (oreo, pistacho, avellana o la de miso) con un matcha. Para merendar; cierra a mediodía, los lunes y los domingos.",
      tags: ["cookies","matcha","bolleria"],
    },
    {
      id: "go-coffee", nombre: "Go! coffee", zona: "Centro", direccion: "C. Dr. Casal, 6",
      precio: null, fuente: "web", ll: [43.3647852,-5.8505687], google: [4.7,181],
      descripcion: "Café rápido y rico en el centro. Pide: sus croissants (también en mini) o algo dulce. Abre de 8:30 a 20:30; cierra los domingos.",
      tags: ["bolleria"],
    },
    {
      id: "kawaii-cafe", nombre: "Kawaii Café", zona: "Centro", direccion: "C. Campoamor, 7",
      precio: null, fuente: "web", ll: [43.365379,-5.8513134], google: [4.5,1296],
      descripcion: "Café temático kawaii con decoración de anime y peluches, muy de foto. Pide: tortitas para merendar. Entre semana abre a las 15:00; el fin de semana, desde las 10:00.",
      tags: ["insta"],
    },
    {
      id: "amelia", nombre: "Amelia Café", zona: "Este", direccion: "C/ López del Vallado, 5",
      precio: null, fuente: "web", ll: [43.3633474,-5.8344268], google: [4.9,74],
      instagram: "amelia.cafe",
      descripcion: "Cafetería pequeña con dulces y bollería artesanal. Pide: un croissant o algo dulce para merendar; hay terraza. Cierra a mediodía y los domingos.",
      tags: ["bolleria","terraza"],
    },
    {
      id: "la-celestina", nombre: "La Celestina", zona: "Montecerrao", direccion: "Calle Monte Cerrau, 23",
      precio: null, fuente: "web", ll: [43.3538989,-5.8603061], google: [4.9,531],
      descripcion: "Pastelería argentina con café. Pide: alfajores de maicena, medialunas, sándwiches de miga o chocotorta. Admiten perros. Cierra los domingos y el sábado a las 14:00.",
      tags: ["bolleria"],
    },
    {
      id: "comptoir", nombre: "Comptoir Café", zona: "Sur", direccion: "Av. Padre Vinjoy, 6",
      precio: null, fuente: "web", ll: [43.3568862,-5.8563056], google: [5.0,49],
      descripcion: "Especialidad nueva, con barista. Pide: un matcha o un café con algo de hojaldre. Abre de 7:30 a 16:30; el sábado hasta las 14:00 y cierra el domingo.",
      tags: ["especialidad","matcha","bolleria"],
    },
    {
      id: "la-avellanera", nombre: "La Avellanera", zona: "Centro", direccion: "C. Campoamor, 28",
      precio: null, fuente: "web", ll: [43.3661909,-5.8532935], google: [4.5,238],
      instagram: "la.avellanera.ovd",
      descripcion: "Para merendar en el centro, con dulces y opciones sin gluten. Pide: algo dulce con un café. Abre hasta tarde; cierra los domingos.",
      tags: ["singluten","bolleria"],
    },
    {
      id: "rialto", nombre: "Confitería Rialto", zona: "Centro", direccion: "C. San Francisco, 12",
      precio: null, fuente: "web", ll: [43.3620092,-5.847122], google: [4.5,1744],
      descripcion: "Confitería de 1926 con salón, la de las moscovitas. Pide: carbayones, milhojas o tortitas para merendar. Abre todos los días de 9:00 a 21:00.",
      tags: ["clasico","bolleria"],
    },
    {
      id: "alcoffee", nombre: "Alcoffee", zona: "Centro", direccion: "C. Covadonga, 13",
      precio: null, fuente: "web", ll: [43.3642909,-5.8488686], google: [4.4,268],
      horario: ["8:30-14:00,16:00-20:30", "8:30-14:00,16:00-20:30", "8:30-14:00,16:00-20:30", "8:30-14:00,16:00-20:30", "8:30-14:00,16:00-20:30", "8:30-14:00,16:00-20:30", ""],
      descripcion: "Parada rápida y dulce en el centro. Pide: la galleta de Kinder, el alfajor o un smoothie. Para el café de camino.",
      tags: ["cookies", "bolleria"],
    },
    {
      id: "dos-azucar", nombre: "Dos de Azúcar", zona: "Centro", direccion: "C. Fierro, 19",
      precio: null, fuente: "web", ll: [43.3597683,-5.8453374], google: [4.2,1136],
      horario: ["9:00-21:00", "9:00-21:00", "9:00-21:00", "9:00-21:00", "9:00-21:00", "9:00-21:00", "9:00-21:00"],
      descripcion: "Cupcakes y repostería junto al mercado, con opciones veganas. Pide: un cupcake, el bizcocho o el alfajor. Para la merienda dulce de Oviedo.",
      tags: ["bolleria", "vegano", "insta"],
    },
  ],
};
