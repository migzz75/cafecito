import type { Ciudad } from './tipos';

/*
 * Cantabria (pueblos): cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const cantabria: Ciudad = {
  id: "cantabria",
  nombre: "Cantabria (pueblos)",
  actualizado: "diciembre de 2026",
  centro: [43.3511,-3.6316],
  zoom: 8.5,
  bbox: { n: 43.392, s: 43.31, w: -4.061, e: -3.203 },
  cafes: [
    {
      id: "kira-saron", nombre: "Kira", zona: "Sarón", direccion: "Travesía San Lázaro, 36",
      precio: [1.9], precioVisto: "noviembre de 2026", fuente: "web", ll: [43.3221104,-3.8563443], google: [4.5,525],
      horario: [null, "9:00-21:00", null, null, null, "9:00-23:00", "9:00-21:00"],
      descripcion: "Rápidos, con terraza y muchas cosas sin gluten. Pide: una tosta; el café trae mini cruasán. Para la parada en los valles pasiegos.",
      tags: ["especialidad", "brunch", "singluten", "terraza"],
    },
    {
      id: "dulce-libell", nombre: "Dulce Libell", zona: "Castro Urdiales", direccion: "",
      precio: null, fuente: "web", ll: [43.3800766,-3.2177681], google: [4.9,89],
      horario: ["9:00-13:30", "", "9:00-13:00,17:00-20:00", "9:00-13:00,17:00-20:00", "9:00-13:00,17:00-20:00", "9:30-13:30,17:00-20:00", "9:30-13:30,17:00-20:00"],
      descripcion: "Pan y dulces riquísimos, hechos con mimo. Pide: el alfajor, la palmera o el bollo de mantequilla. Para ir probando uno cada vez.",
      tags: ["bolleria"],
    },
    {
      id: "copa-color", nombre: "Copa y Color", zona: "Torrelavega", direccion: "C. Julián Ceballos, 37",
      precio: null, fuente: "web", ll: [43.3479479,-4.0455212], google: [4.9,174],
      horario: [null, null, null, "9:00-14:00,17:00-20:00", null, "9:00-14:00,17:00-20:00", null],
      descripcion: "Cafetería y taller de cerámica y pintura a la vez. Pide: una tosta y un matcha mientras pintas. Para un plan creativo en Torrelavega.",
      tags: ["matcha", "brunch", "insta"],
    },
  ],
};
