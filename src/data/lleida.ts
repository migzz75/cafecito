import type { Ciudad } from './tipos';

/*
 * Lleida: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const lleida: Ciudad = {
  id: "lleida",
  nombre: "Lleida",
  actualizado: "diciembre de 2026",
  centro: [42.1607,0.7061],
  zoom: 8.5,
  bbox: { n: 42.715, s: 41.606, w: 0.603, e: 0.809 },
  cafes: [
    {
      id: "delsams", nombre: "Delsams", zona: "Lleida", direccion: "Carrer del Bisbe Ruano, 4",
      precio: [2.2], precioVisto: "2025", fuente: "web", ll: [41.6183278,0.6185459], google: [4.5,891],
      instagram: "delsams_de.cafe",
      horario: ["8:30-20:30", "8:30-20:30", "8:30-20:30", "8:30-20:30", "8:30-20:30", "8:30-20:30", ""],
      descripcion: "Tranquilo y de los que dejan estudiar. Pide: la red velvet o una galleta con café de especialidad. Para preparar exámenes en Lleida.",
      tags: ["especialidad", "portatil", "tranquilo", "cookies"],
    },
    {
      id: "valle-vielha", nombre: "Café del Valle", zona: "Vielha", direccion: "Avenguda Baile Calbetó Barra, 2",
      precio: null, fuente: "web", ll: [42.7031159,0.7935797], google: [4.6,565],
      horario: ["8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00", "8:30-21:00"],
      descripcion: "Pequeño, bien decorado y con gusto argentino. Pide: el alfajor, el banana bread o una empanada. Para después de esquiar.",
      tags: ["bolleria", "singluten"],
    },
    {
      id: "sunrise-lleida", nombre: "Sunrise", zona: "Lleida", direccion: "Carrer Torres de Sanui, 36",
      precio: null, fuente: "web", ll: [41.6184775,0.6177876], google: [4.8,42],
      horario: ["", "8:30-13:00,16:00-19:30", "8:30-13:00,16:00-19:30", "8:30-13:00,16:00-19:30", "8:30-13:00,16:00-19:30", "9:00-13:00", "9:00-13:00"],
      descripcion: "Matcha con fresa y sonrisas. Pide: ese, con una galleta. Para la pausa bonita de Lleida.",
      tags: ["especialidad", "matcha", "cookies", "iced"],
    },
  ],
};
