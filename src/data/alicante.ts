import type { Ciudad } from './tipos';

/*
 * Cafeterías de Alicante, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (El Español «mejores sitios de brunch», Alicante Plaza «plaza Séneca», Arrival Guides,
 * Guía Repsol, Wanderlog) y de búsquedas por zona en Google Maps; todo contrastado con la ficha de Google Maps
 * (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const alicante: Ciudad = {
  id: "alicante",
  nombre: "Alicante",
  actualizado: "diciembre de 2026",
  centro: [38.3455,-0.4870],
  zoom: 14.6,
  bbox: { n: 38.38, s: 38.32, w: -0.52, e: -0.41 },
  cafes: [
    {
      id: "mo-cafe", nombre: "MO Café de Especialidad", zona: "Centro", direccion: "C. Gral. Primo de Rivera, 3",
      precio: null, fuente: "web", ll: [38.3474964,-0.4844418], google: [4.9,469],
      descripcion: "De los mejores cafés de especialidad de Alicante, con baristas de nivel. Pide: un espresso, un flat white o un matcha con galletas o alfajores. Abre todos los días; cierra sobre las 16:30.",
      tags: ["especialidad","matcha","cookies"],
    },
    {
      id: "point-bianco", nombre: "Point Bianco", zona: "Centro", direccion: "Carrer del Teatre, 25",
      precio: null, fuente: "web", ll: [38.3454344,-0.4872009], google: [4.9,709],
      descripcion: "Especialidad con mucho matcha y dulces. Pide: un matcha o un iced latte con banana bread, macarons o algo de pistacho. Admiten mascotas; cierra los domingos.",
      tags: ["especialidad","matcha","iced","bolleria"],
    },
    {
      id: "donde-emma", nombre: "Donde Emma Café", zona: "Centro", direccion: "C. Susana Llaneras, 42",
      precio: null, fuente: "web", ll: [38.3460876,-0.4866452], google: [4.9,177],
      descripcion: "Especialidad con barista de nivel y opciones veganas. Pide: un matcha con galletas o tarta de zanahoria; hay leche de avena. Cierra los domingos.",
      tags: ["especialidad","matcha","cookies","vegano","avena"],
    },
    {
      id: "espacio-elemental", nombre: "Espacio Elemental", zona: "Centro", direccion: "Carrer del Cid, 3",
      precio: null, fuente: "web", ll: [38.3434982,-0.4858706], google: [4.8,416],
      descripcion: "Tostadores de especialidad con comida sana. Pide: un espresso o un cold brew con açaí bowl o tapioca; hay leche de avena. Cierra los martes.",
      tags: ["especialidad","iced","avena","vegano"],
    },
    {
      id: "tanamo", nombre: "Tánamo", zona: "Centro", direccion: "C. San Francisco, 66",
      precio: null, fuente: "web", ll: [38.343615,-0.4872407], google: [4.9,418],
      descripcion: "Especialidad y brunch todo el día, con opciones veganas y sin gluten. Pide: cheesecake, brownie, banana bread o un matcha. Abre todos los días de 9:00 a 21:00.",
      tags: ["especialidad","brunch","matcha","vegano","singluten","tartaqueso"],
    },
    {
      id: "tres-texturas", nombre: "Tres Texturas", zona: "Centro", direccion: "C/ Navas, 36",
      precio: null, fuente: "web", ll: [38.3459847,-0.4872191], google: [5.0,3181],
      descripcion: "Brunch abundante con café de especialidad. Pide: un brioche (el de salmón), un omelet o un café de pistacho. Desde las 7:30; cierra a las 15:00 y los domingos.",
      tags: ["brunch","especialidad"],
    },
    {
      id: "alma-cafe", nombre: "Alma Café", zona: "Centro", direccion: "C. de Álvarez Sereix, 1",
      precio: null, fuente: "web", ll: [38.3448756,-0.4886843], google: [4.7,467],
      descripcion: "Especialidad, brunch y obrador con mucho vegano. Pide: tarta de queso, carrot cake o una tostada, con un matcha; hay leche vegetal y sin gluten.",
      tags: ["especialidad","brunch","tartaqueso","matcha","vegano","singluten","avena"],
    },
    {
      id: "carmencita", nombre: "Carmencita Brunch", zona: "Centro", direccion: "C. José Gutiérrez Petén, 10",
      precio: null, fuente: "web", ll: [38.3482584,-0.4870922], google: [4.9,1957],
      descripcion: "Brunch muy popular. Pide: huevos benedictinos, huevos rancheros o tarta de zanahoria, con una mimosa o un zumo. Abre todos los días hasta media tarde.",
      tags: ["brunch"],
    },
    {
      id: "eatmytrip-alicante", nombre: "EatMyTrip", zona: "Centro", direccion: "Carrer Arquitecto Morell, 9",
      precio: null, fuente: "web", ll: [38.3424167,-0.4916006], google: [4.8,4014],
      descripcion: "Brunch creativo con café de especialidad. Pide: tarta de queso, tortitas, açaí bowl o pavlova. Abre todos los días; viernes y sábado, hasta la noche.",
      tags: ["brunch","especialidad","tartaqueso","insta"],
    },
    {
      id: "martisano", nombre: "Martisano", zona: "Centro", direccion: "C/ Girona, 3",
      precio: null, fuente: "web", ll: [38.3447883,-0.4841399], google: [4.9,3924],
      descripcion: "Brunch con smoothies. Pide: huevos benedict, un desayuno inglés, un açaí bowl o tazón de yogur. Abre todos los días hasta las 16:00; se suele hacer cola.",
      tags: ["brunch"],
    },
    {
      id: "coffee-berry", nombre: "Coffee Berry", zona: "Centro", direccion: "C. Pintor Murillo, 21",
      precio: null, fuente: "web", ll: [38.3517273,-0.4860919], google: [4.8,204],
      descripcion: "Especialidad y brunch cerca de la plaza de toros. Pide: syrniki, huevos benedictinos o shakshuka con un flat white. Abre todos los días.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "harrys", nombre: "Harry's coffee & brunch", zona: "Centro", direccion: "Av. de l'Estació, 5",
      precio: null, fuente: "web", ll: [38.3452221,-0.4920132], google: [5.0,150],
      descripcion: "Especialidad y merienda. Pide: un capuchino con gofres o tostadas. Abre todos los días; el domingo, hasta las 16:00.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "gluttoni", nombre: "Gluttoni Café", zona: "Centro", direccion: "C. del Tucumán, 12",
      precio: null, fuente: "web", ll: [38.3464785,-0.4921558], google: [4.9,297],
      instagram: "gluttonicafe",
      descripcion: "Especialidad con buen ambiente. Pide: una tostada, huevos revueltos o tarta de zanahoria, con un flat white o un matcha. Abre todos los días.",
      tags: ["especialidad","brunch","matcha"],
    },
    {
      id: "sin-miedo", nombre: "Sin Miedo", zona: "Centro", direccion: "C. Poeta Campos Vasallo, 9",
      precio: null, fuente: "web", ll: [38.3477082,-0.4878071], google: [4.9,207],
      instagram: "sinmiedocafealc",
      descripcion: "Brunch con toque latino. Pide: un waffle, tostadas o tiramisú, con una limonada de coco o un matcha. Cierra los lunes; hasta las 16:00.",
      tags: ["brunch","matcha"],
    },
    {
      id: "kumo-gang", nombre: "KUMO.GANG", zona: "Centro", direccion: "C. Bazán, 52",
      precio: null, fuente: "web", ll: [38.3470985,-0.4865628], google: [4.8,105],
      descripcion: "Café pequeño de tostadas en masa madre. Pide: la de salmón con un matcha, o banana bread. Cierra los viernes; el fin de semana, hasta las 14:00.",
      tags: ["matcha","brunch"],
    },
    {
      id: "donatella", nombre: "Donatella Coffee & Matcha", zona: "Centro", direccion: "C. Cándida Jimeno Gargallo, 4",
      precio: null, fuente: "web", ll: [38.3457323,-0.4849818], google: [4.9,168],
      descripcion: "Especialidad y matcha premium. Pide: un matcha (también de mango) con leche de coco, para merendar. Abre todos los días.",
      tags: ["matcha","especialidad"],
    },
    {
      id: "lyere", nombre: "Lyere", zona: "Centro", direccion: "C. Calderón de la Barca, 24",
      precio: null, fuente: "web", ll: [38.3498358,-0.4855758], google: [4.8,385],
      descripcion: "Pastelería, cafetería y brunch con decoración bonita. Pide: cookies, brownie, algo de pistacho o una tostada, con un matcha. Abre todos los días de 9:00 a 20:00.",
      tags: ["bolleria","cookies","matcha","brunch","insta"],
    },
    {
      id: "cafetales", nombre: "Cafetales", zona: "Centro", direccion: "C. del Médico Pascual Pérez, 6",
      precio: null, fuente: "web", ll: [38.3465838,-0.4861077], google: [4.6,382],
      descripcion: "Especialidad con buen ambiente. Pide: tostadas, algo de pistacho, un capuchino o un matcha.",
      tags: ["especialidad","matcha","brunch"],
    },
    {
      id: "ark", nombre: "Ark Speciality Coffee", zona: "Casco Antiguo", direccion: "Carrer Major, 41",
      precio: null, fuente: "web", ll: [38.3457983,-0.480681], google: [4.8,164],
      descripcion: "Especialidad y brunch en el casco antiguo, con opciones halal y sin gluten. Pide: huevos o una tostada de salmón con un matcha. Cierra los miércoles; hasta las 15:00.",
      tags: ["especialidad","brunch","matcha"],
    },
    {
      id: "brunchit", nombre: "Brunchit", zona: "Playa de San Juan", direccion: "Av. de la Condomina, 40",
      precio: null, fuente: "web", ll: [38.363466,-0.4292752], google: [4.8,2636],
      descripcion: "Un referente del brunch en Alicante, con decoración cuidada y mucho vegano y sin gluten. Pide: tortitas, huevos benedict, un açaí o un matcha.",
      tags: ["brunch","vegano","singluten","matcha","insta"],
    },
  ],
};
