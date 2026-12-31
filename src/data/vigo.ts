import type { Ciudad } from './tipos';

/*
 * Cafeterías de Vigo, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (que.es sobre La Manière en el top europeo, El Debate «cafeterías de especialidad de
 * Galicia», Metropolitano.gal, Planomato, Páxinas Galegas, Wanderlog) y de búsquedas por zona en Google Maps;
 * todo contrastado con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas)
 * en diciembre de 2026. Sin Gemini. Zonas: las que da la ficha de Maps (Santiago de Vigo = Centro).
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const vigo: Ciudad = {
  id: "vigo",
  nombre: "Vigo",
  actualizado: "diciembre de 2026",
  centro: [42.2340,-8.7200],
  zoom: 14.0,
  bbox: { n: 42.294, s: 42.14, w: -8.841, e: -8.594 },
  cafes: [
    {
      id: "la-maniere", nombre: "La Manière", zona: "Freixeiro", direccion: "Rúa Tomás A. Alonso, 59",
      precio: null, fuente: "web", ll: [42.224375,-8.7351053], google: [4.6,820],
      instagram: "lamaniere_vigo",
      descripcion: "Especialidad, repostería y desayunos de autor; ha entrado en el top 100 de cafeterías de Europa. Pide: tostas, un bowl o algo con cardamomo. Cierra domingo y lunes, y a mediodía.",
      tags: ["especialidad","brunch","bolleria"],
    },
    {
      id: "hiday", nombre: "Hiday Coffee", zona: "Centro", direccion: "Rúa Doutor Cadaval, 5",
      precio: null, fuente: "web", ll: [42.2372094,-8.7246731], google: [4.8,326],
      descripcion: "Especialidad con estética cuidada y mucho matcha. Pide: carrot cake, banana bread o una tostada; hay leche de avena y sin gluten. Cierra lunes, martes y a mediodía.",
      tags: ["especialidad","matcha","avena","singluten","insta"],
    },
    {
      id: "3granos", nombre: "3Granos", zona: "Centro", direccion: "Rúa de Manuel Núñez, 13",
      precio: null, fuente: "web", ll: [42.2349057,-8.7205232], google: [4.8,400],
      descripcion: "Especialidad con barista y brunch de tostas; por la noche, tapas y cenas. Pide: una tosta o un bowl. Cierra los lunes y a media tarde (15:00-18:30).",
      tags: ["especialidad","brunch"],
    },
    {
      id: "sananton", nombre: "Café Sananton", zona: "Centro", direccion: "Rúa de Pi y Margall, 88",
      precio: null, fuente: "web", ll: [42.2299991,-8.7318543], google: [5.0,93],
      descripcion: "Pequeña y muy de café: especialidad colombiana. Pide: un ice latte o un filtro con bizcocho. Cierra los domingos y a mediodía.",
      tags: ["especialidad","iced"],
    },
    {
      id: "diversum", nombre: "Diversum Concept Café", zona: "Centro", direccion: "Rúa de Venezuela, 35",
      precio: null, fuente: "web", ll: [42.2329125,-8.7194297], google: [4.9,397],
      descripcion: "Cafetería con proyecto inclusivo y buena merienda. Pide: tortitas, un croissant, un bagel o bizcocho. Cierra los lunes y a mediodía.",
      tags: ["brunch","bolleria"],
    },
    {
      id: "yana", nombre: "Yana Brunch", zona: "Centro", direccion: "Rúa Cuba, 2",
      precio: null, fuente: "web", ll: [42.2339468,-8.7160411], google: [4.7,342],
      descripcion: "Brunch con opciones sin gluten. Pide: shakshuka, huevos benedictinos, roll de canela o tarta de zanahoria. Cierra los martes y a mediodía.",
      tags: ["brunch","canela","singluten"],
    },
    {
      id: "la-cultural", nombre: "La Cultural Brunch", zona: "Centro", direccion: "Arenal, 40",
      precio: null, fuente: "web", ll: [42.2390421,-8.7170543], google: [4.4,2245],
      descripcion: "Brunch con decoración muy cuidada y carta larga. Pide: una tosta, un açaí, un bagel o algo de pistacho. Abre todos los días de 9:00 a 16:00.",
      tags: ["brunch","insta"],
    },
    {
      id: "monada", nombre: "Monada", zona: "Centro", direccion: "Rúa de Rosalía de Castro, 30",
      precio: null, fuente: "web", ll: [42.2378773,-8.7175934], google: [4.8,44],
      instagram: "monadapasteleria",
      descripcion: "Café y pastelería nueva. Pide: una cookie, alfajores o algo de fresa; también hay bagels. Abre todos los días; cierra a mediodía.",
      tags: ["cookies","bolleria"],
    },
    {
      id: "coffee-land", nombre: "The Coffee Land", zona: "Centro", direccion: "Rúa de García Barbón, 103",
      precio: null, fuente: "web", ll: [42.2374254,-8.7119346], google: [4.5,1815],
      descripcion: "Batidos premiados y desayunos completos, con terraza. Pide: un batido o un zumo con tostas, bagel o tortitas. Cierra los domingos y a mediodía.",
      tags: ["brunch","terraza"],
    },
    {
      id: "kanon", nombre: "Kanon Café", zona: "Freixeiro", direccion: "Rúa de Barcelona, 30",
      precio: null, fuente: "web", ll: [42.2262877,-8.7232545], google: [4.9,66],
      instagram: "kanoncafe_",
      descripcion: "Cafetería con rincón de lectura. Pide: medialunas, chipa o alfajores de dulce de leche para merendar. Cierra a mediodía.",
      tags: ["bolleria","tranquilo"],
    },
    {
      id: "espresso-del-cafe", nombre: "El Espresso del Café", zona: "Freixeiro", direccion: "Rúa de Barcelona, 34",
      precio: null, fuente: "web", ll: [42.2259816,-8.723571], google: [4.7,550],
      descripcion: "Dulces y desayunos con buen producto. Pide: bizcocho, tostadas o churros con tu café. Abre todos los días; el fin de semana, solo por la mañana.",
      tags: ["bolleria"],
    },
    {
      id: "don-chichero", nombre: "Don Chichero", zona: "Centro", direccion: "Rúa do Paraguai, 11",
      precio: null, fuente: "web", ll: [42.2328559,-8.7159207], google: [4.9,60],
      instagram: "donchichero_es",
      descripcion: "Brunch venezolano. Pide: empanadas, tequeños, cachitos o arepas, con una chicha. Cierra los lunes.",
      tags: ["brunch"],
    },
    {
      id: "ddl", nombre: "DDL coffee brunch", zona: "Coia", direccion: "Av. da Florida, 69",
      precio: null, fuente: "web", ll: [42.2167811,-8.7381793], google: [4.6,365],
      descripcion: "Brunch en Coia. Pide: tortitas, tostas o un bowl para merendar. Abre todos los días hasta las 16:00.",
      tags: ["brunch"],
    },
    {
      id: "around-vigo", nombre: "Around", zona: "Centro", direccion: "Rúa do Marqués de Valladares, 19",
      precio: [3.15], precioVisto: "abril de 2026", fuente: "web", ll: [42.238413,-8.7234186], google: [4.5,439],
      horario: [null, "10:00-18:00", null, null, null, "10:00-19:00", null],
      descripcion: "Minimalista y con donuts que se comen con los ojos. Pide: el donut de crème brûlée o el de pistacho con un matcha. Para la merienda más de foto de Vigo.",
      tags: ["especialidad", "matcha", "insta", "bolleria", "avena"],
    },
    {
      id: "slow-vigo", nombre: "Slow Coffee & Tea", zona: "Centro", direccion: "R. Pablo Morillo, 6",
      precio: [2.4], precioVisto: "julio de 2026", fuente: "web", ll: [42.2398596,-8.7218974], google: [4.5,117],
      horario: ["9:30-13:00,16:00-20:00", null, "9:30-13:00,16:00-20:00", "9:30-13:00,16:00-20:00", null, "10:00-13:00,16:00-20:00", "10:00-13:00,16:00-20:00"],
      descripcion: "Café de especialidad, tés e infusiones con brunch. Pide: un matcha con galleta. Para parar un rato en el centro.",
      tags: ["especialidad", "matcha", "cookies", "brunch"],
    },
    {
      id: "agarimo", nombre: "Agarimo", zona: "Redondela", direccion: "Rúa Pai Crespo",
      precio: null, fuente: "web", ll: [42.2815226,-8.609039], google: [4.6,295],
      instagram: "agarimobrunchytapas",
      horario: ["", "", "9:00-17:00,20:00-22:00", "9:00-17:00,20:00-22:00", "9:00-17:00,20:00-22:00", "9:00-16:00,20:00-22:00", "9:00-16:00,20:00-22:00"],
      descripcion: "Brunch con platos vegetarianos y veganos; también tiene tapas. Pide: la shakshuka o las tortitas. Para desayunar acogido en Redondela.",
      tags: ["brunch", "vegano"],
    },
    {
      id: "patos-beach", nombre: "Patos Beach", zona: "Nigrán", direccion: "Rúa Tomás Mirambell, 136",
      precio: null, fuente: "web", ll: [42.1524102,-8.8263053], google: [4.7,62],
      instagram: "patosbeachbar",
      horario: ["", "7:30-12:00", "7:30-12:00", "7:30-12:00", "7:30-12:00", "7:30-18:00", "7:30-18:00"],
      descripcion: "Rollo surfero al lado de la playa de Patos. Pide: un bagel de aguacate, una cookie o un smoothie. Para después de las olas.",
      tags: ["brunch", "cookies"],
    },
    {
      id: "anaquel", nombre: "Anaquel", zona: "Redondela", direccion: "Rúa Pai Crespo, 46",
      precio: null, fuente: "web", ll: [42.2805445,-8.6104224], google: [4.8,255],
      horario: ["8:00-14:00,17:00-20:00", "7:00-14:00", "7:00-14:00", "7:00-14:00", "7:00-14:00", "8:00-14:00", "10:00-14:00"],
      descripcion: "Brunch espectacular y muy atento con el sin gluten. Pide: el brunch o un bizcocho con café. Para regalárselo a alguien.",
      tags: ["especialidad", "brunch", "singluten"],
    },
  ],
};
