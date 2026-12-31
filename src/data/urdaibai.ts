import type { Ciudad } from './tipos';

/*
 * Bizkaia: costa y Durango: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const urdaibai: Ciudad = {
  id: "urdaibai",
  nombre: "Bizkaia: costa y Durango",
  actualizado: "diciembre de 2026",
  centro: [43.2829,-2.6651],
  zoom: 9.8,
  bbox: { n: 43.432, s: 43.134, w: -2.739, e: -2.591 },
  cafes: [
    {
      id: "bbs-cafe", nombre: "BBS Café", zona: "Amorebieta", direccion: "Andra Mari Kalea, 3",
      precio: null, fuente: "web", ll: [43.1459952,-2.6058824], google: [4.8,214],
      horario: [null, "8:30-14:00", null, "8:30-14:00", null, "9:30-16:00", "9:30-16:00"],
      descripcion: "Moderno, amplio y con café distinto cada semana. Pide: el de la semana con una tostada. Para quedar en Amorebieta.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "t-kimua", nombre: "T-Kimua", zona: "Bermeo", direccion: "Erremedio Kalea, 17",
      precio: null, fuente: "web", ll: [43.4197289,-2.7242951], google: [4.8,247],
      horario: ["8:00-13:30,17:00-20:00", "8:00-13:30,17:00-20:00", null, null, null, "9:00-13:00", "9:00-13:00"],
      descripcion: "Familiar, acogedora y atenta con los celíacos. Pide: la tostada de aguacate o un cruasán. Para el café junto al puerto.",
      tags: ["bolleria", "singluten"],
    },
    {
      id: "bikote", nombre: "Bikote", zona: "Durango", direccion: "Oiñiturri Kalea, 2",
      precio: null, fuente: "web", ll: [43.1685653,-2.6344438], google: [5.0,45],
      horario: ["7:30-16:00", "7:30-16:00", "7:30-16:00", "7:30-16:00", null, "7:30-16:00", "7:30-16:00"],
      descripcion: "Un concepto muy guay hecho con cariño. Pide: una arepa, el banana bread o un matcha. Para el descubrimiento de Durango.",
      tags: ["especialidad", "matcha", "brunch"],
    },
  ],
};
