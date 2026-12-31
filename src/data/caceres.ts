import type { Ciudad } from './tipos';

/*
 * Cafeterías de Cáceres, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Directo al Paladar, Tripaligner, Wanderlog), de Gemini con Google Maps y de búsquedas en Google Maps; todo contrastado
 * con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps
 */
export const caceres: Ciudad = {
  id: "caceres",
  nombre: "Cáceres",
  actualizado: "diciembre de 2026",
  centro: [39.472, -6.377],
  zoom: 14.4,
  bbox: { n: 39.572, s: 39.43, w: -6.43, e: -6.33 },
  cafes: [
    {
      id: "zeris-caceres", nombre: "Zeri's Specialty Coffee", zona: "Centro", direccion: "C. Gil Cordero, 7",
      precio: null, fuente: "web", ll: [39.4686206,-6.3813085], google: [4.5,1525],
      instagram: "zeriscoffeeroaster",
      descripcion: "La referencia del café de especialidad en Cáceres, con sitio también para tu perro. Pide: una tostada de masa madre, un bowl o el bizcocho. Abre todos los días sin parón hasta las 20:30.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "botanicc", nombre: "Botanicc Grand Café", zona: "Centro", direccion: "C. Pintores, 18",
      precio: null, fuente: "web", ll: [39.4742,-6.3730633], google: [4.5,125],
      instagram: "lebotanicc",
      descripcion: "Pastelería francesa en un local muy bonito, a un paso de la Plaza Mayor. Pide: la tarta de queso, un bagel o la bollería. Abre todos los días y el finde sin parón; no es barato.",
      tags: ["tartaqueso","bolleria","insta"],
    },
    {
      id: "la-teteria", nombre: "La Tetería", zona: "Casco antiguo", direccion: "Pl. del Duque",
      precio: null, fuente: "web", ll: [39.4758383,-6.3709859], google: [4.5,462],
      descripcion: "Patio interior escondido en el casco antiguo, puro relax. Pide: cualquiera de sus tartas con una infusión o un batido. Solo abre por las tardes, de 15:00 a 21:00; lunes cierra.",
      tags: ["tranquilo","insta","terraza"],
    },
    {
      id: "chocolats", nombre: "Chocolat's", zona: "Centro", direccion: "C. Gran Vía",
      precio: null, fuente: "web", ll: [39.4740557,-6.3725599], google: [4.4,842],
      descripcion: "Para golosos sin remedio, al lado de la Plaza Mayor. Pide: las tortitas, un crep o el dulce que más te llame; hay opciones sin gluten. Abre también por la tarde; martes cierra.",
      tags: ["singluten","bolleria"],
    },
    {
      id: "monte-bianco", nombre: "Monte Bianco", zona: "Centro", direccion: "C. San Pedro, 3",
      precio: null, fuente: "web", ll: [39.4733509,-6.3740983], google: [4.5,356],
      descripcion: "Pastelería y heladería con mesas para una merienda de las de antes. Pide: un pastel, la napolitana o una palmera. Entre semana abre sin parón hasta las 20:30; el finde cierra.",
      tags: ["bolleria"],
    },
    {
      id: "cupcakes-casar", nombre: "Cupcake's Café", zona: "Casar de Cáceres", direccion: "Av. Ejido de Abajo, 19",
      precio: null, fuente: "web", ll: [39.5595711,-6.4153253], google: [4.9,117],
      horario: ["9:00-12:30", "", "9:00-12:30", "9:00-12:30,17:30-20:00", "9:00-12:30,17:30-20:00", "9:00-12:30,17:30-20:00", "9:00-12:30,17:30-20:00"],
      descripcion: "Obrador propio y una vitrina que no se acaba. Pide: el brownie, una galleta o una tostada. Para la merienda dulce a un paso de Cáceres.",
      tags: ["bolleria", "cookies"],
    },
  ],
};
