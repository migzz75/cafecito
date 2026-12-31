import type { Ciudad } from './tipos';

/*
 * Sierra de Madrid: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const sierramadrid: Ciudad = {
  id: "sierramadrid",
  nombre: "Sierra de Madrid",
  actualizado: "diciembre de 2026",
  centro: [40.6094,-4.0763],
  zoom: 11.1,
  pueblo: true,
  bbox: { n: 40.639, s: 40.58, w: -4.161, e: -3.992 },
  cafes: [
    {
      id: "arcadia-escorial", nombre: "Arcadia", zona: "San Lorenzo de El Escorial", direccion: "C. Juan de Leyva, 13",
      precio: null, fuente: "web", ll: [40.5916451,-4.1459069], google: [4.8,453],
      horario: ["8:00-19:00", "8:00-19:00", "8:00-19:00", null, null, "9:00-19:00", ""],
      descripcion: "Ambiente que engancha y gente encantadora. Pide: el roll de canela o la tarta de queso. Para después del monasterio o del monte.",
      tags: ["especialidad", "canela", "tartaqueso", "bolleria"],
    },
    {
      id: "connexus", nombre: "Connexus", zona: "San Lorenzo de El Escorial", direccion: "C. Cañada Nueva, 29",
      precio: null, fuente: "web", ll: [40.5926474,-4.1443849], google: [5.0,68],
      horario: [null, "10:00-14:00,17:00-20:00", "10:00-14:00,17:00-20:00", null, null, "10:00-14:00", null],
      descripcion: "Tostador con conversación y mucha sabiduría. Pide: un filtro y deja que te expliquen. Para el gran descubrimiento cafetero.",
      tags: ["especialidad"],
    },
    {
      id: "vamm", nombre: "Vamm", zona: "Collado Villalba", direccion: "C. San Fernando, 4",
      precio: null, fuente: "web", ll: [40.6272404,-4.0066646], google: [4.8,364],
      horario: ["8:00-14:00,16:30-20:30", "8:00-14:00,16:30-20:30", "8:00-14:00,16:30-20:30", "8:00-14:00,16:30-20:30", null, "9:30-14:30,16:30-21:30", "9:30-14:30,16:30-20:30"],
      descripcion: "Café con exposiciones de artistas y repostería sin gluten. Pide: una tosta o un dulce del día. Para el desayuno con cultura.",
      tags: ["singluten", "bolleria", "insta", "brunch"],
    },
  ],
};
