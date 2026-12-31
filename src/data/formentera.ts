import type { Ciudad } from './tipos';

/*
 * Formentera: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const formentera: Ciudad = {
  id: "formentera",
  nombre: "Formentera",
  actualizado: "diciembre de 2026",
  centro: [38.7060,1.4431],
  zoom: 13.5,
  pueblo: true,
  bbox: { n: 38.719, s: 38.693, w: 1.415, e: 1.471 },
  cafes: [
    {
      id: "melambsucre", nombre: "Melambsucre", zona: "Sant Francesc", direccion: "pla de Rei, 77",
      precio: null, fuente: "web", ll: [38.7051576,1.4297472], google: [4.9,75],
      horario: [null, "8:30-15:00", null, null, null, "8:30-15:00", "9:00-14:00"],
      descripcion: "Descubrimiento seguro en la isla. Pide: los pancakes, la quiche o un zumo. Para desayunar antes de Ses Illetes.",
      tags: ["especialidad", "brunch", "bolleria"],
    },
    {
      id: "laforastera", nombre: "La Forastera", zona: "Sant Ferran", direccion: "Carrer de Joan Castelló Guasch, 21",
      precio: null, fuente: "web", ll: [38.7068172,1.456408], google: [4.7,161],
      instagram: "laforasteratakeaway",
      horario: ["7:00-15:00", "", "7:00-15:00", "7:00-15:00", "7:00-15:00", "7:00-15:00", "8:00-15:00"],
      descripcion: "Terraza y ambiente tranquilo. Pide: el açaí, una tostada o la tarta de queso con pistacho; hay sin gluten. Para el desayuno lento de Formentera.",
      tags: ["brunch", "terraza", "tartaqueso", "singluten", "tranquilo"],
    },
  ],
};
