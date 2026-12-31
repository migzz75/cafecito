import type { Ciudad } from './tipos';

/*
 * Carmona y la Campiña: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const campinasevilla: Ciudad = {
  id: "campinasevilla",
  nombre: "Carmona y la Campiña",
  actualizado: "diciembre de 2026",
  centro: [37.4713,-5.6426],
  zoom: 14.3,
  pueblo: true,
  bbox: { n: 37.486, s: 37.457, w: -5.664, e: -5.621 },
  cafes: [
    {
      id: "artezan-carmona", nombre: "Artezan", zona: "Carmona", direccion: "C. San Ildefonso, 7",
      precio: null, fuente: "web", ll: [37.4735303,-5.6360842], google: [5.0,66],
      horario: [null, null, null, null, null, "9:00-13:00,16:00-20:00", "9:00-13:00,16:00-20:00"],
      descripcion: "Pastelería artesana con muy buenas recomendaciones detrás de la barra. Pide: la focaccia o un dulce del día. Para merendar en Carmona.",
      tags: ["especialidad", "bolleria"],
    },
    {
      id: "vida-moments", nombre: "Vida Moments", zona: "Carmona", direccion: "Av. Jorge Bonsor, 6",
      precio: null, fuente: "web", ll: [37.4690416,-5.6491033], google: [4.7,59],
      horario: ["9:00-13:30,16:00-21:00", null, null, "9:00-13:30,16:00-21:00", null, "9:00-13:30,16:00-3:00", "9:00-13:30,16:00-21:00"],
      descripcion: "Relajado, con música y hasta chimenea. Pide: un gofre o el brunch; hay sin gluten. Para un desayuno de invierno con encanto.",
      tags: ["brunch", "singluten", "insta"],
    },
  ],
};
