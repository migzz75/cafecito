import type { Ciudad } from './tipos';

/*
 * Huesca y el Pirineo: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const huesca: Ciudad = {
  id: "huesca",
  nombre: "Huesca y el Pirineo",
  actualizado: "diciembre de 2026",
  centro: [42.3714,-0.0122],
  zoom: 8.5,
  bbox: { n: 42.617, s: 42.125, w: -0.564, e: 0.539 },
  cafes: [
    {
      id: "cafecico", nombre: "Cafecico", zona: "Huesca", direccion: "C. Coso Alto, 6",
      precio: null, fuente: "web", ll: [42.1373532,-0.4085302], google: [4.6,289],
      instagram: "cafecico_",
      horario: ["8:30-18:30", "8:30-18:30", null, "8:30-18:30", null, "9:00-19:00", "9:00-14:00"],
      descripcion: "Negocio joven que ha puesto la especialidad en el Coso. Pide: la tarta de zanahoria, un bowl o un matcha. Para el café diferente de Huesca.",
      tags: ["especialidad", "matcha", "brunch"],
    },
    {
      id: "riglos-jaca", nombre: "Riglos", zona: "Jaca", direccion: "C. Mallos de Riglos, 1",
      precio: null, fuente: "web", ll: [42.573318,-0.5487366], google: [4.9,227],
      horario: ["8:00-13:30,17:00-21:00", "8:00-13:30,17:00-21:00", null, null, null, "8:00-13:30,17:00-21:00", "8:00-13:30,17:00-21:00"],
      descripcion: "Moderna, con bollería del día y todo cuidado. Pide: una tarta; hay veganas y sin gluten. Para desayunar antes de subir al monte.",
      tags: ["singluten", "vegano", "bolleria"],
    },
    {
      id: "brooklyn-benasque", nombre: "Brooklyn", zona: "Benasque", direccion: "Av. Luchon Edificio Luchon, 2",
      precio: null, fuente: "web", ll: [42.6053829,0.5243092], google: [4.8,69],
      instagram: "brooklyncoffeebenas",
      horario: ["6:30-20:00", "6:30-20:00", "6:30-20:00", "6:30-20:00", "6:30-20:00", "6:30-20:00", "6:30-20:00"],
      descripcion: "Muy bonito, con terraza y gatito. Pide: el cruasán de pistacho o un matcha. Para la bajada de la montaña.",
      tags: ["matcha", "bolleria", "terraza", "insta"],
    },
  ],
};
