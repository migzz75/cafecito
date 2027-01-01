import type { Ciudad } from './tipos';

/*
 * Cartagena y Mar Menor: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const cartagena: Ciudad = {
  id: "cartagena",
  nombre: "Cartagena y Mar Menor",
  actualizado: "diciembre de 2026",
  centro: [37.7012,-0.9155],
  zoom: 10.2,
  bbox: { n: 37.814, s: 37.588, w: -1.745, e: -0.813 },
  cafes: [
    {
      id: "madness-cartagena", nombre: "Madness", zona: "Cartagena", direccion: "C. Floridablanca, 57",
      precio: [3.5], precioVisto: "septiembre de 2026", fuente: "web", ll: [37.6378294,-1.002945], google: [4.8,93], marca: "Madness",
      horario: ["8:30-13:00,16:30-20:00", "8:30-13:00,16:30-20:00", "8:30-13:00,16:30-20:00", "8:30-13:00,16:30-20:00", "8:30-13:00,16:30-20:00", "9:00-13:00,16:30-20:00", ""],
      descripcion: "Ambiente maravilloso y vitrina para perder la cabeza. Pide: el cinnamon roll o la tarta de pistacho. Para la merienda del barrio.",
      tags: ["especialidad", "canela", "bolleria"],
    },
    {
      id: "madness-alcazares", nombre: "Madness Los Alcázares", zona: "Los Alcázares", direccion: "C. Rio Borines, 62",
      precio: [3.5], precioVisto: "septiembre de 2026", fuente: "web", ll: [37.7546885,-0.8457531], google: [4.4,573],
      marca: "Madness",
      horario: ["8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00"],
      descripcion: "Terraza en la plaza y muchos platos entre los que elegir. Pide: los benedictinos o la tostada de salmón. Para el brunch del Mar Menor.",
      tags: ["especialidad", "brunch", "terraza"],
    },
    {
      id: "mundo-novo", nombre: "Mundo Novo", zona: "Cartagena", direccion: "C. del Aire, 21",
      precio: null, fuente: "web", ll: [37.6004379,-0.9856704], google: [4.9,169],
      horario: ["9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00", null, "9:00-14:00,17:00-20:00", null, "", ""],
      descripcion: "Pasión por el café en la calle del Aire. Pide: un espresso o un flat white con arte. Para los puristas de Cartagena.",
      tags: ["especialidad"],
    },
    {
      id: "roots-sanjavier", nombre: "Roots", zona: "San Javier", direccion: "Av. el Recuerdo, 11",
      precio: null, fuente: "web", ll: [37.8019191,-0.8280143], google: [4.7,104],
      horario: ["8:30-13:00,17:00-20:00", "8:30-13:00,17:00-20:00", null, null, null, "9:00-13:00,17:00-20:00", "9:00-13:30"],
      descripcion: "Tartas, bagels y sitio para trabajar un rato. Pide: la de pistacho o un bowl. Para la pausa cerca del Mar Menor.",
      tags: ["bolleria", "brunch", "portatil"],
    },
    {
      id: "shab", nombre: "Shab", zona: "Cartagena", direccion: "C. Tierno Galván, 16",
      precio: null, fuente: "web", ll: [37.6073026,-0.9829558], google: [5.0,55],
      horario: ["8:30-14:30,17:00-20:30", "8:30-14:30,17:00-20:30", "8:30-14:30,17:00-20:30", "8:30-14:30,17:00-20:30", "8:30-14:30,17:00-24:00", "10:00-14:30,17:00-20:30", "10:00-15:00"],
      descripcion: "Muy bonito, relajante y con música suave. Pide: una tostada con ingredientes de los buenos. Para un desayuno con paz.",
      tags: ["brunch", "insta", "tranquilo"],
    },
    {
      id: "cafe-verde-ct", nombre: "Café Verde", zona: "Cartagena", direccion: "C. Tierno Galván, 4",
      precio: null, fuente: "web", ll: [37.6057292,-0.982899], google: [4.8,185],
      horario: ["9:00-16:00", "9:00-16:00", null, null, null, "9:00-16:00", "9:00-16:00"],
      descripcion: "Desayunos buenísimos en un ambiente tranquilo. Pide: una tostada con un matcha; hay sin gluten. Para cuidarte en Cartagena.",
      tags: ["especialidad", "matcha", "singluten", "tranquilo"],
    },
    {
      id: "blossom-ct", nombre: "Blossom", zona: "Cartagena", direccion: "C. Jiménez de la Espada, 9C",
      precio: null, fuente: "web", ll: [37.6078271,-0.9902731], google: [4.8,341],
      horario: [null, "9:00-13:30,16:30-20:00", null, null, null, "9:00-13:30,16:30-20:00", "9:30-13:30"],
      descripcion: "Cheesecakes y talleres de pintura o de velas. Pide: la de pistacho con un ube o un matcha. Para un plan creativo con amigas.",
      tags: ["tartaqueso", "matcha", "insta"],
    },
    {
      id: "cafelab-ct", nombre: "CaféLab", zona: "Cartagena", direccion: "C. Intendencia, 8",
      precio: null, fuente: "web", ll: [37.6016545,-0.9878144], google: [4.6,2430],
      horario: [null, null, null, null, null, "8:30-21:00", "8:30-21:00"],
      descripcion: "Decoración llena de cafeteras y buen sitio para charlar. Pide: el asiático, el café de Cartagena, o la tarta de zanahoria. Para probar lo típico bien hecho.",
      tags: ["especialidad", "insta"],
    },
    {
      id: "cachito-lorca", nombre: "Cachito Roasters", zona: "Lorca", direccion: "Carr. Hospital Rafael Méndez",
      precio: null, fuente: "web", ll: [37.6422097,-1.7300179], google: [5.0,74],
      horario: ["9:00-14:00", "9:00-14:00", null, null, null, null, null],
      descripcion: "Proyecto joven con tostador y talleres. Pide: un filtro y pregunta. Para engancharte a la especialidad en Lorca.",
      tags: ["especialidad"],
    },
    {
      id: "sabores-lorca", nombre: "Sabores", zona: "Lorca", direccion: "C. Pérez Casas, 20",
      precio: null, fuente: "web", ll: [37.6697132,-1.701845], google: [4.7,67],
      horario: ["8:00-13:00,17:00-22:00", "8:00-13:00,17:00-22:00", "8:00-13:00,17:00-22:00", "8:00-13:00,17:00-22:00", "8:00-13:00,17:00-22:00", "9:00-13:00,17:00-22:00", ""],
      descripcion: "Personal amable y toque venezolano. Pide: una arepa, una crep o la tostada de hummus. Para el brunch de Lorca.",
      tags: ["brunch", "vegano", "singluten"],
    },
    {
      id: "roshita", nombre: "Roshita", zona: "San Javier", direccion: "Av. el Recuerdo, 7",
      precio: null, fuente: "web", ll: [37.8021255,-0.8277817], google: [4.6,368],
      horario: ["8:00-13:00,17:00-20:00", "8:00-13:00,17:00-20:00", null, null, null, "9:00-13:00", null],
      descripcion: "Acogedor, tranquilo y con carta golosa. Pide: el rollito de canela, una crep o la tostada francesa. Para merendar cerca del Mar Menor.",
      tags: ["canela", "bolleria", "tranquilo"],
    },
  ],
};
