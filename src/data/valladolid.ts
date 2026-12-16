import type { Ciudad } from './tipos';

/*
 * Cafeterías de Valladolid, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Guía Repsol «dónde tomar café de especialidad según los chefs», Planomato «cafeterías
 * clásicas para leer», European Coffee Trip, Wanderlog) y de búsquedas por zona en Google Maps; todo
 * contrastado con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas)
 * en diciembre de 2026. Sin Gemini. Ciudad corta: muchas cafeterías son de tapas o no llegan al listón.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const valladolid: Ciudad = {
  id: "valladolid",
  nombre: "Valladolid",
  actualizado: "diciembre de 2026",
  centro: [41.6525,-4.7240],
  zoom: 14.4,
  bbox: { n: 41.68, s: 41.61, w: -4.77, e: -4.69 },
  cafes: [
    {
      id: "franela", nombre: "Franela Café de Especialidad", zona: "Centro", direccion: "C. de Juan Mambrilla, 3",
      precio: null, fuente: "web", ll: [41.6540766,-4.7216897], google: [4.5,413],
      instagram: "franela.coffee",
      descripcion: "La especialidad de referencia, cerca de la catedral y recomendada por chefs. Pide: un flat white con galletas, o un bikini en pan de masa madre. Cierra a mediodía; lunes y martes, solo mañanas.",
      tags: ["especialidad","cookies"],
    },
    {
      id: "otro-cafe", nombre: "Otro Café", zona: "Centro", direccion: "C. del Santuario, 3",
      precio: null, fuente: "web", ll: [41.6501973,-4.7240165], google: [4.4,455],
      instagram: "otrocafevall",
      descripcion: "Especialidad y brunch de tostadas. Pide: una tostada (salmón, pistacho o mascarpone), huevos benedictinos o un bikini. Solo mañanas, hasta las 14:00; cierra lunes y martes.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "bucle", nombre: "BUCLE", zona: "Centro", direccion: "C. Imperial, 24",
      precio: null, fuente: "web", ll: [41.6587956,-4.7295688], google: [4.9,284],
      descripcion: "Obrador de repostería con café de especialidad. Pide: un croissant, brioche o brownie con un matcha o un chai latte. Cierra domingo y lunes; hasta las 15:00.",
      tags: ["especialidad","bolleria","matcha"],
    },
    {
      id: "tierra", nombre: "Tierra", zona: "Centro", direccion: "C. del Arzobispo Gandasegui, 5",
      precio: null, fuente: "web", ll: [41.6534645,-4.7223905], google: [4.8,253],
      descripcion: "Açaí, gofres y zumos, con opciones sin gluten. Pide: un açaí bowl o un gofre para merendar. Cierra los lunes y a mediodía.",
      tags: ["singluten"],
    },
    {
      id: "matizes", nombre: "Matizes Pastelería", zona: "Centro", direccion: "C. Colón, 6",
      precio: null, fuente: "web", ll: [41.6527045,-4.7179369], google: [4.9,84],
      descripcion: "Pastelería con cafetería. Pide: algo de matcha, galletas o dulces con mascarpone. Cierra los domingos y a mediodía.",
      tags: ["matcha","cookies","bolleria"],
    },
    {
      id: "tiramisu-lab", nombre: "Tiramisú Lab", zona: "Centro", direccion: "C. Platería, 21",
      precio: null, fuente: "web", ll: [41.6534799,-4.7266692], google: [4.4,157],
      descripcion: "Tiramisús de sabores para la merienda. Pide: el de pistacho, el de avellana o el clásico. Abre por la tarde; cierra lunes y martes.",
      tags: ["bolleria"],
    },
    {
      id: "kleins", nombre: "Klein's", zona: "Centro", direccion: "Pl. de la Universidad, 7",
      precio: null, fuente: "web", ll: [41.6531358,-4.7213313], google: [4.5,247],
      descripcion: "En la plaza de la Universidad, de desayuno a tarde. Pide: una tostada, huevos benedictinos o bizcocho; también hay pinchos. Cierra los lunes.",
      tags: ["brunch"],
    },
    {
      id: "los-angeles", nombre: "Cafetería Los Ángeles", zona: "Centro", direccion: "C. Pólvora, 7",
      precio: null, fuente: "web", ll: [41.6534673,-4.7152333], google: [4.7,549],
      descripcion: "Cafetería con buen ambiente y juegos de mesa. Pide: un capuchino con bizcocho; también hay tortilla. Abre todos los días; el fin de semana, solo hasta las 15:00.",
      tags: ["tranquilo"],
    },
    {
      id: "el-minuto", nombre: "El Minuto", zona: "Centro", direccion: "C. Macías Picavea, 15",
      precio: null, fuente: "web", ll: [41.6533462,-4.7249169], google: [4.4,2733],
      descripcion: "Café mítico y bohemio, de tertulia y buena música. Pide: un carajillo o un café con bollería; también tortilla. Abre todos los días hasta medianoche.",
      tags: ["clasico"],
    },
    {
      id: "te-con-te", nombre: "Té con Te", zona: "Paseo de Zorrilla", direccion: "P.º de Zorrilla, 99",
      precio: null, fuente: "web", ll: [41.6319529,-4.7401416], google: [4.8,148],
      descripcion: "Pastelería con cafetería para merendar. Pide: algo dulce, focaccia o empanada; tienen ponche segoviano. Cierra los lunes y a mediodía.",
      tags: ["bolleria"],
    },
  ],
};
