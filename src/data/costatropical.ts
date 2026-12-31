import type { Ciudad } from './tipos';

/*
 * Costa Tropical: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const costatropical: Ciudad = {
  id: "costatropical",
  nombre: "Costa Tropical",
  actualizado: "diciembre de 2026",
  centro: [36.7347,-3.7232],
  zoom: 12.5,
  bbox: { n: 36.75, s: 36.719, w: -3.764, e: -3.682 },
  cafes: [
    {
      id: "coche-coche", nombre: "Coche Coche", zona: "La Herradura", direccion: "P.º Andrés Segovia, 58",
      precio: null, fuente: "web", ll: [36.738074,-3.7489929], google: [4.8,453],
      horario: ["8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-16:00"],
      descripcion: "Pequeña, coqueta y con muy buen rollo frente al mar. Pide: la tarta de zanahoria, una tostada o un poke. Para el desayuno de playa; hay opciones veganas.",
      tags: ["especialidad", "vegano", "brunch"],
    },
    {
      id: "lolita-almunecar", nombre: "Lolita", zona: "Almuñécar", direccion: "P.º San Cristóbal, 8",
      precio: null, fuente: "web", ll: [36.7312282,-3.6974952], google: [4.8,244],
      horario: ["9:00-15:30", "9:00-15:30", "9:00-15:30", "9:00-15:30", "9:00-15:30", "9:00-19:00", "9:00-19:00"],
      descripcion: "Ambiente tranquilo, gente muy amable y comida riquísima. Pide: la tarta de queso, las tortitas o un matcha. Para el brunch cerca de la playa.",
      tags: ["brunch", "matcha", "tartaqueso", "tranquilo"],
    },
  ],
};
