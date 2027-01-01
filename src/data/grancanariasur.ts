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
  bbox: { n: 27.918, s: 27.74, w: -15.713, e: -15.375 },
  cafes: [
    {
      id: "anfitrion-coffee", nombre: "Anfitrión Coffee Corner", zona: "Arguineguín", direccion: "Al lado de Recepción Club Monte",
      precio: [3.5], precioVisto: "enero de 2027", fuente: "web", ll: [27.7728086,-15.6981151], google: [4.7,159],
      horario: ["8:00-17:00", "8:00-17:00", null, "8:00-17:00", null, "8:00-17:00", "8:00-17:00"],
      descripcion: "Esquinita con de los mejores cafés del sur de la isla. Pide: el carrot cake o la tarta de queso con flat white. Para después de la playa.",
      tags: ["especialidad", "tartaqueso"],
    },
    {
      id: "qahwa-vecindario", nombre: "Qahwa", zona: "Vecindario", direccion: "Av. de Canarias, 338",
      precio: [1.7], precioVisto: "enero de 2027", fuente: "web", ll: [27.8449437,-15.4451144], google: [4.6,196],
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
    {
      id: "calma-maspalomas", nombre: "Calma", zona: "Maspalomas", direccion: "Av. de Tirajana, 3",
      precio: null, fuente: "web", ll: [27.75221,-15.5774626], google: [4.8,954],
      instagram: "calmacafegc",
      horario: ["9:00-15:00", null, "9:00-15:00", "9:00-15:00", null, "9:00-15:00", "9:00-15:00"],
      descripcion: "El sitio para empezar el día con buen pie. Pide: el rollo de canela o un wrap; hay vegano y sin gluten. Para antes de las dunas.",
      tags: ["canela", "brunch", "vegano", "singluten"],
    },
    {
      id: "cappuccino-house", nombre: "Cappuccino House", zona: "Maspalomas", direccion: "Av. 8 de Marzo",
      precio: null, fuente: "web", ll: [27.7595333,-15.5774792], google: [4.7,1154],
      horario: ["9:00-14:00", "9:00-14:00", "9:00-14:00", null, null, "", ""],
      descripcion: "Jardín y desayunos completos en Playa del Inglés. Pide: un bagel o la tarta de zanahoria. Para el desayuno sin prisas.",
      tags: ["brunch", "terraza"],
    },
    {
      id: "kiosko-arinaga", nombre: "Kiosko Café", zona: "Arinaga", direccion: "C. López de Orduña, 8",
      precio: null, fuente: "web", ll: [27.8559432,-15.3896215], google: [4.9,248],
      horario: [null, "12:00-20:00", null, "12:00-20:00", null, "12:00-20:00", "12:00-20:00"],
      descripcion: "Jardín junto al mar y una dueña con mucha energía. Pide: el té negro pakistaní con leche, la arepa o un gofre. Para un plan distinto en Arinaga.",
      tags: ["brunch", "terraza"],
    },
    {
      id: "nevalia", nombre: "The Nevalia", zona: "Agüimes", direccion: "C. el Progreso",
      precio: null, fuente: "web", ll: [27.9060833,-15.4467078], google: [4.9,34],
      horario: ["8:00-14:00,16:30-20:00", "8:00-14:00,16:30-20:00", "8:00-14:00,16:30-20:00", "", "8:00-14:00,16:30-20:00", "8:00-14:00,16:30-20:00", "8:00-20:00"],
      descripcion: "Patio acogedor de los de repetir cada día. Pide: una crep o la tarta de queso. Para desayunar en el casco de Agüimes.",
      tags: ["tartaqueso", "terraza", "tranquilo"],
    },
  ],
};
