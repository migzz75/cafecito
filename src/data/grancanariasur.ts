import type { Ciudad } from './tipos';

/*
 * Gran Canaria sur: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const grancanariasur: Ciudad = {
  id: "grancanariasur",
  nombre: "Gran Canaria sur",
  actualizado: "diciembre de 2026",
  centro: [27.8000,-15.5716],
  zoom: 10.3,
  bbox: { n: 27.857, s: 27.743, w: -15.713, e: -15.43 },
  cafes: [
    {
      id: "anfitrion-coffee", nombre: "Anfitrión Coffee Corner", zona: "Arguineguín", direccion: "Al lado de Recepción Club Monte",
      precio: null, fuente: "web", ll: [27.7728086,-15.6981151], google: [4.7,159],
      horario: ["8:00-17:00", "8:00-17:00", null, "8:00-17:00", null, "8:00-17:00", "8:00-17:00"],
      descripcion: "Esquinita con de los mejores cafés del sur de la isla. Pide: el carrot cake o la tarta de queso con flat white. Para después de la playa.",
      tags: ["especialidad", "tartaqueso"],
    },
    {
      id: "qahwa-vecindario", nombre: "Qahwa", zona: "Vecindario", direccion: "Av. de Canarias, 338",
      precio: null, fuente: "web", ll: [27.8449437,-15.4451144], google: [4.6,196],
      horario: ["7:00-21:00", "7:00-21:00", "7:00-21:00", "7:00-21:00", null, "8:00-21:00", "8:00-21:00"],
      descripcion: "Pequeñito, con terraza y servicio impecable. Pide: la tosta brunch o un matcha. Para la especialidad del sureste de la isla.",
      tags: ["especialidad", "brunch", "matcha", "terraza"],
    },
    {
      id: "casa-kati", nombre: "Casa Kati", zona: "Maspalomas", direccion: "Av. de Bonn, 23",
      precio: null, fuente: "web", ll: [27.7550698,-15.5777112], google: [4.9,633],
      instagram: "casakati_gc",
      descripcion: "Muy tranquila y con una calidad que enamora. Pide: el rollito de canela, el brioche o los benedictinos. Para el brunch del sur; mejor con reserva.",
      tags: ["brunch", "canela", "tranquilo"],
    },
  ],
};
