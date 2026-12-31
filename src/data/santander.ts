import type { Ciudad } from './tipos';

/*
 * Cafeterías de Santander, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Planomato «Ruta de café de especialidad», Culture Trip, revistas de turismo de Santander,
 * Wanderlog) y de búsquedas por zona en Google Maps; todo contrastado con la ficha de Google Maps (nota,
 * dirección, pin, horario y temas de las reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const santander: Ciudad = {
  id: "santander",
  nombre: "Santander",
  actualizado: "diciembre de 2026",
  centro: [43.4635,-3.8030],
  zoom: 14.3,
  bbox: { n: 43.49, s: 43.406, w: -3.857, e: -3.76 },
  cafes: [
    {
      id: "mood", nombre: "MOOD Specialty Coffee", zona: "Centro", direccion: "Calle Juan de Herrera, 24",
      precio: null, fuente: "web", ll: [43.4620764,-3.8069063], google: [4.8,130],
      instagram: "moodcoffeesantander",
      descripcion: "Especialidad con estética cuidada y buen barista. Pide: un matcha o un flat white. Abre de 8:30 a 18:30; cierra los domingos.",
      tags: ["especialidad","matcha","insta"],
    },
    {
      id: "aromme", nombre: "Aromme Boutique du Café", zona: "Centro", direccion: "C. San Francisco, 13",
      precio: null, fuente: "web", ll: [43.4618884,-3.8081809], google: [4.8,293],
      descripcion: "Especialidad con un toque sofisticado y baristas que saben. Pide: un flat white con bizcocho, o algún origen especial. Cierra los domingos y el sábado a las 13:30.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "kafeteros", nombre: "Kafeteros", zona: "Mercado de la Esperanza", direccion: "Pl. de la Esperanza, planta alta, puesto 12",
      precio: null, fuente: "web", ll: [43.4627708,-3.8099559], google: [4.8,333],
      descripcion: "Puesto de especialidad en la planta alta del Mercado de la Esperanza, con muchos orígenes. Pide: bizcocho, un croissant o algo de pistacho con tu café.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "lastra", nombre: "Lastra café", zona: "Centro", direccion: "C. Sta. Clara, 10",
      precio: null, fuente: "web", ll: [43.4634352,-3.8074398], google: [4.9,227],
      descripcion: "Cafetería con mucho matcha y trato cercano. Pide: un matcha con una galleta, o el sándwich de pastrami. Abre de 8:00 a 19:00; cierra los domingos.",
      tags: ["matcha","cookies"],
    },
    {
      id: "sincio", nombre: "Sincio", zona: "Puertochico", direccion: "C. Tetuán, 33",
      precio: null, fuente: "web", ll: [43.4660128,-3.7943135], google: [4.8,238],
      instagram: "sincio.santander",
      descripcion: "Especialidad y brunch con opciones veganas y sin gluten. Pide: tostadas, tarta de queso, roll de canela o un açaí. Cierra los lunes y a mediodía.",
      tags: ["especialidad","brunch","tartaqueso","canela","vegano","singluten"],
    },
    {
      id: "pravda", nombre: "Pravda", zona: "Centro", direccion: "C. Guevara, 28",
      precio: null, fuente: "web", ll: [43.4638093,-3.8042833], google: [4.7,318],
      descripcion: "Para merendar con calma. Pide: tarta de zanahoria, cookies, tiramisú o un matcha. Cierra los lunes; entre semana, también a mediodía.",
      tags: ["matcha","cookies","tranquilo"],
    },
    {
      id: "wabi-sabi", nombre: "Wabi Sabi Café & Craft", zona: "Centro", direccion: "C. San Celedonio, 43",
      precio: null, fuente: "web", ll: [43.4649483,-3.8056888], google: [4.7,759],
      instagram: "wabisabisantander",
      descripcion: "Especialidad con una decoración muy cuidada. Pide: un batido o zumo natural con tarta de zanahoria. Ojo: entre semana solo abre por la tarde (17:00-21:00) y el sábado por la mañana.",
      tags: ["especialidad","insta"],
    },
    {
      id: "flora-santander", nombre: "Flora café", zona: "Centro", direccion: "C. Cádiz, 18",
      precio: null, fuente: "web", ll: [43.4601769,-3.8070849], google: [5.0,46],
      descripcion: "Cafetería nueva con bowls de açaí. Pide: un açaí, tortitas o una tosta de aguacate. Cierra los lunes; el domingo, a las 17:00.",
      tags: ["brunch"],
    },
    {
      id: "suncafe", nombre: "Suncafé", zona: "Centro", direccion: "Pl. de la Esperanza, 6",
      precio: null, fuente: "web", ll: [43.4633187,-3.8102626], google: [4.7,153],
      descripcion: "Desayunos junto al Mercado de la Esperanza. Pide: tostas, un bowl con yogur o un barraquito. Cierra los domingos y el sábado a las 15:00.",
      tags: ["brunch"],
    },
    {
      id: "nano-cafe", nombre: "Nano café", zona: "Puertochico", direccion: "C. Castelar, 13",
      precio: null, fuente: "web", ll: [43.4632282,-3.7947391], google: [4.8,613],
      descripcion: "Crepes y mucho sin gluten. Pide: un crepe, poffertjes o un batido; también hay empanadas. Abre todos los días hasta tarde.",
      tags: ["singluten"],
    },
    {
      id: "california-bagel", nombre: "California Bagel Club", zona: "Puertochico", direccion: "P.º Menéndez Pelayo, 57",
      precio: null, fuente: "web", ll: [43.4666862,-3.7959975], google: [4.9,123],
      descripcion: "Bagels y café. Pide: el bagel de pastrami o el de lox con un latte; de postre, tiramisú. Cierra los miércoles; lunes y martes, solo mañanas.",
      tags: ["brunch"],
    },
    {
      id: "with-love", nombre: "With Love", zona: "Sardinero", direccion: "C. Joaquín Costa, 18A",
      precio: null, fuente: "web", ll: [43.4686834,-3.7848316], google: [4.7,785],
      descripcion: "Brunch con guiños a Harry Potter. Pide: pancakes, un açaí bowl, alfajores o algo de pistacho. Cierra los lunes; el domingo, a las 14:00.",
      tags: ["brunch","insta"],
    },
    {
      id: "lyma", nombre: "LYMA", zona: "Centro", direccion: "P.º de Pereda, 33",
      precio: null, fuente: "web", ll: [43.462473,-3.79858], google: [4.7,465],
      descripcion: "Gofres, crepes y batidos, con mucho cuidado para celíacos. Pide: un gofre o un açaí para merendar. Solo por la tarde (16:30-21:00), de jueves a domingo.",
      tags: ["singluten"],
    },
    {
      id: "caffe-latte-maliano", nombre: "Caffè Latte", zona: "Maliaño", direccion: "Av. de Cantabria, 2",
      precio: null, fuente: "web", ll: [43.4180625,-3.8419533], google: [4.8,867],
      horario: ["9:15-13:45", "9:15-13:45", "", "9:15-13:00", "", "9:00-13:45", "9:00-13:45"],
      descripcion: "Acogedor, muy bien decorado y con terraza para ir con perro. Pide: los benedictinos, un bagel o un açaí. Para el brunch de la bahía.",
      tags: ["especialidad", "brunch", "terraza", "insta"],
    },
    {
      id: "cocoa-santander", nombre: "Cocoa", zona: "Santander", direccion: "C. Francisco Tomás y Valiente, 11A",
      precio: null, fuente: "web", ll: [43.4391866,-3.8415851], google: [4.6,115],
      horario: [null, "9:30-13:00,17:00-20:00", null, null, null, "9:30-13:00,17:00-20:00", null],
      descripcion: "Pastelería argentina preciosa y llena de luz. Pide: los rollitos de canela, una cookie o un açaí. Para la merienda más bonita de Santander.",
      tags: ["canela", "cookies", "bolleria", "avena", "insta"],
    },
  ],
};
