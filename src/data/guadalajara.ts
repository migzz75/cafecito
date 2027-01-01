import type { Ciudad } from './tipos';

/*
 * Guadalajara: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const guadalajara: Ciudad = {
  id: "guadalajara",
  nombre: "Guadalajara",
  actualizado: "diciembre de 2026",
  centro: [40.6333,-3.1669],
  zoom: 9.6,
  bbox: { n: 40.774, s: 40.554, w: -3.284, e: -2.854 },
  cafes: [
    {
      id: "la-celestina-brihuega", nombre: "La Celestina", zona: "Brihuega", direccion: "Pl. San Felipe",
      precio: null, fuente: "web", ll: [40.7615755,-2.8685671], google: [4.5,850],
      horario: ["", "9:30-13:30", "9:30-13:30", "9:30-13:30", "9:30-13:30,17:00-20:00", "9:30-13:30,17:00-20:00", "9:30-13:30,17:00-20:00"],
      descripcion: "Café y boutique con terraza en el pueblo de la lavanda. Pide: la limonada de lavanda o la tarta de zanahoria. Para rematar la visita a los campos.",
      tags: ["insta", "terraza", "bolleria", "tranquilo"],
    },
    {
      id: "beecoffee", nombre: "beecoffee", zona: "Guadalajara", direccion: "C. Mayor, 14",
      precio: [2.2], precioVisto: "enero de 2027", fuente: "web", ll: [40.6331555,-3.1665193], google: [4.8,478],
      horario: ["8:30-13:30,17:00-20:00", "8:30-13:30,17:00-20:00", null, null, null, "9:00-13:30,17:00-20:00", "9:00-13:30,17:00-20:00"],
      descripcion: "Café con sabor a Colombia y Venezuela en la calle Mayor. Pide: la tosta de salmón o la tarta de queso. Para el brunch del centro; no es barato.",
      tags: ["especialidad", "tartaqueso", "brunch", "singluten"],
    },
    {
      id: "zielo-azuqueca", nombre: "Zielo", zona: "Azuqueca de Henares", direccion: "C. Francia, 2A",
      precio: null, fuente: "web", ll: [40.5660447,-3.2690881], google: [4.9,219],
      horario: [null, null, null, "8:00-13:00,15:00-17:00", null, null, null],
      descripcion: "Muy bonito y lleno de luz. Pide: el roll de canela, una cookie o el brioche. Para merendar bien en el Corredor.",
      tags: ["especialidad", "canela", "cookies", "bolleria", "insta"],
    },
  ],
};
