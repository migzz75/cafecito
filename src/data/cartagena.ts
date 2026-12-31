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
  bbox: { n: 37.814, s: 37.588, w: -1.018, e: -0.813 },
  cafes: [
    {
      id: "madness-cartagena", nombre: "Madness", zona: "Cartagena", direccion: "C. Floridablanca, 57",
      precio: null, fuente: "web", ll: [37.6378294,-1.002945], google: [4.8,93],
      horario: ["8:30-13:00,16:30-20:00", "8:30-13:00,16:30-20:00", "8:30-13:00,16:30-20:00", "8:30-13:00,16:30-20:00", "8:30-13:00,16:30-20:00", "9:00-13:00,16:30-20:00", ""],
      descripcion: "Ambiente maravilloso y vitrina para perder la cabeza. Pide: el cinnamon roll o la tarta de pistacho. Para la merienda del barrio.",
      tags: ["especialidad", "canela", "bolleria"],
    },
    {
      id: "madness-alcazares", nombre: "Madness Los Alcázares", zona: "Los Alcázares", direccion: "C. Rio Borines, 62",
      precio: null, fuente: "web", ll: [37.7546885,-0.8457531], google: [4.4,573],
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
  ],
};
