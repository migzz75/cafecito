import type { Ciudad } from './tipos';

/*
 * Cafeterías de Gijón, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Planomato «Ruta de brunch por Gijón», HappyCow, Meriendas de Pasión, Wanderlog) y de
 * búsquedas por zona en Google Maps; todo contrastado con la ficha de Google Maps (nota, dirección, pin,
 * horario y temas de las reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const gijon: Ciudad = {
  id: "gijon",
  nombre: "Gijón",
  actualizado: "diciembre de 2026",
  centro: [43.5400,-5.6600],
  zoom: 14.3,
  bbox: { n: 43.56, s: 43.51, w: -5.71, e: -5.62 },
  cafes: [
    {
      id: "under-wonder", nombre: "Under Wonder Cafe", zona: "Centro", direccion: "C. Pintor Mariano Moré, 22",
      precio: null, fuente: "web", ll: [43.5405337,-5.6715347], google: [4.9,183],
      descripcion: "Especialidad con buen rollo. Pide: tostadas, bizcocho, un matcha o un cold brew; hay leche de avena. Abre todos los días de 9:00 a 17:00.",
      tags: ["especialidad","matcha","iced","avena","brunch"],
    },
    {
      id: "shanti", nombre: "Shanti Coffee", zona: "Este", direccion: "C. Felipe V, 5",
      precio: null, fuente: "web", ll: [43.5364271,-5.6494105], google: [4.7,678],
      descripcion: "Especialidad y brunch, con sitio para ir con portátil. Pide: su focaccia (la de mortadela), una tostada, cinnamon roll o un matcha.",
      tags: ["especialidad","brunch","portatil","canela","matcha"],
    },
    {
      id: "sal-coffee", nombre: "Sal Coffee", zona: "Este", direccion: "C. Canga Argüelles, 17",
      precio: null, fuente: "web", ll: [43.539777,-5.64997], google: [4.8,208],
      instagram: "salcoffee_",
      descripcion: "Especialidad a un paso de la playa de San Lorenzo. Pide: tostadas, arepas, chipa o un matcha con un flat white. Cierra los miércoles y a mediodía (14:00-17:00).",
      tags: ["especialidad","matcha","brunch"],
    },
    {
      id: "casa-bien", nombre: "Casa Bien", zona: "Este", direccion: "C. Ezcurdia, 29",
      precio: null, fuente: "web", ll: [43.5397909,-5.6531776], google: [4.9,62],
      instagram: "casabien.gijon",
      descripcion: "Especialidad cerca de la playa. Pide: una galleta, un sándwich, roll de canela o un matcha. Cierra los lunes y a mediodía; el domingo, solo por la mañana.",
      tags: ["especialidad","cookies","matcha","canela"],
    },
    {
      id: "once-cafe", nombre: "Once café", zona: "Centro", direccion: "C. Marqués de Casa Valdés, 27",
      precio: null, fuente: "web", ll: [43.5402046,-5.6566971], google: [4.8,76],
      descripcion: "Especialidad con opciones veganas y bebida vegetal. Pide: un matcha o un latte de especias con cookie o bizcocho. Admiten perros.",
      tags: ["especialidad","matcha","cookies","vegano","avena"],
    },
    {
      id: "brvtal", nombre: "Brvtal", zona: "Centro", direccion: "C. Linares Rivas, 14",
      precio: null, fuente: "web", ll: [43.5428667,-5.6654686], google: [4.8,119],
      descripcion: "Especialidad con mucho pistacho. Pide: galletas, un açaí, un latte o un matcha; para salado, tostas o tortilla.",
      tags: ["especialidad","cookies","matcha"],
    },
    {
      id: "duall", nombre: "Duall", zona: "Centro", direccion: "Av. Rufo García Rendueles, 4",
      precio: null, fuente: "web", ll: [43.5405502,-5.654055], google: [4.7,746],
      descripcion: "Cerca de la playa, con camitas y buen café. Pide: tortitas, bizcocho de pistacho o un chai latte. Por la tarde también hay cócteles.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "dcoffee", nombre: "D'Coffee", zona: "Centro", direccion: "C. Caridad, 3",
      precio: null, fuente: "web", ll: [43.5399097,-5.6555431], google: [4.8,357],
      instagram: "dcoffee_gijon",
      descripcion: "Café de especialidad cerca de la playa, con desayunos completos. Pide: una tosta de aguacate, huevos o bizcocho; también tienen tortilla.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "dulce-nectar", nombre: "Dulce Néctar Café", zona: "Este", direccion: "Av. Castilla, 29",
      precio: null, fuente: "web", ll: [43.53828,-5.64629], google: [4.8,173],
      descripcion: "Cafetería de especialidad con buen ambiente. Pide: tostadas, algo de pistacho o un zumo natural.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "civeta", nombre: "Civeta Coffee", zona: "Centro", direccion: "C. Concepción Arenal, 7",
      precio: null, fuente: "web", ll: [43.5389916,-5.6586743], google: [4.6,292],
      descripcion: "Para desayunar o merendar en el centro, y admiten perros. Pide: tostas, tortitas o algo dulce con un zumo. Abre todos los días hasta las 21:00.",
      tags: ["brunch"],
    },
    {
      id: "domingo-brunch", nombre: "Domingo Brunch", zona: "Centro", direccion: "C. Jovellanos, 1",
      precio: null, fuente: "web", ll: [43.5419367,-5.660034], google: [4.6,108],
      descripcion: "Brunch con buen ambiente cerca de la playa. Pide: un croissant con zumo o algo para merendar. Cierra los lunes; el resto, de 9:00 a 20:30.",
      tags: ["brunch","bolleria"],
    },
    {
      id: "dindurra", nombre: "Café Dindurra", zona: "Centro", direccion: "P.º Begoña, 11",
      precio: null, fuente: "web", ll: [43.5390704,-5.6611273], google: [4.0,4615],
      descripcion: "Café histórico de principios del siglo XX, con aire art déco y tertulia. Pide: chocolate con churros para merendar. Abre todos los días desde las 9:00 hasta la noche.",
      tags: ["clasico"],
    },
    {
      id: "whatever-coffee", nombre: "Whatever", zona: "Centro", direccion: "C. Trinidad, 8",
      precio: null, fuente: "web", ll: [43.5443949,-5.6638431], google: [4.6,505],
      horario: ["9:00-17:00", null, "9:00-17:00", "9:00-17:00", null, "9:00-17:00", "9:00-17:00"],
      descripcion: "Pequeñito, con terraza, buena música y perros bienvenidos. Pide: el sándwich de pastrami o la tostada de aguacate. Para la mañana larga junto al puerto.",
      tags: ["especialidad", "brunch", "terraza", "insta"],
    },
  ],
};
