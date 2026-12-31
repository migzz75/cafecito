import type { Ciudad } from './tipos';

/*
 * La Palma: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const lapalma: Ciudad = {
  id: "lapalma",
  nombre: "La Palma",
  actualizado: "diciembre de 2026",
  centro: [28.6582,-17.9171],
  zoom: 14.3,
  bbox: { n: 28.67, s: 28.646, w: -17.932, e: -17.902 },
  cafes: [
    {
      id: "guaryn", nombre: "Guaryn", zona: "Los Llanos", direccion: "C. de Angélica Luis Acosta, 2",
      precio: null, fuente: "web", ll: [28.658174,-17.9171397], google: [4.8,193],
      instagram: "cafeteriaguaryn",
      horario: ["8:00-15:30", "8:00-15:30", null, null, null, null, null],
      descripcion: "Desayunos de los que sales contento. Pide: la tarta de queso, un açaí o la tostada de jamón. Para el café bueno de Los Llanos.",
      tags: ["especialidad", "tartaqueso", "matcha", "brunch"],
    },
  ],
};
