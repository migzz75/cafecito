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
    {
      id: "lapaca", nombre: "Lapaca", zona: "Huesca", direccion: "C. Alcalde Emilio Miravé, 14",
      precio: null, fuente: "web", ll: [42.1437675,-0.4192992], google: [4.5,1030],
      horario: ["8:30-14:00", "8:30-14:00", "8:30-14:00", "8:30-14:00", "", "8:30-14:00", "8:30-14:00"],
      descripcion: "Decoración chulísima y chocolatero propio. Pide: el cruasán de mascarpone, la palmera o unos bombones. Para la merienda con más fama de Huesca.",
      tags: ["bolleria", "insta"],
    },
    {
      id: "go-coffee-jaca", nombre: "Go! Coffee", zona: "Jaca", direccion: "C. 7 de Febrero de 1883, 8",
      precio: null, fuente: "web", ll: [42.5686218,-0.5488075], google: [4.3,153],
      instagram: "gocoffeejaca",
      horario: ["9:00-13:30,17:00-20:30", null, null, "9:00-13:30,17:00-20:30", null, "9:00-13:30,17:00-20:30", "9:00-13:30,17:00-20:30"],
      descripcion: "La chica que lo lleva es un encanto y el precio, ajustado. Pide: una crep, un batido o una tostada. Para la parada tranquila de Jaca.",
      tags: ["especialidad", "bolleria"],
    },
    {
      id: "vincelle-jaca", nombre: "Vincelle", zona: "Jaca", direccion: "Pl. Biscós, 2",
      precio: null, fuente: "web", ll: [42.5709865,-0.5482277], google: [4.7,356],
      horario: [null, null, "8:30-20:30", "8:30-20:30", null, "8:30-20:30", "8:30-20:30"],
      descripcion: "Pastelería con cruasanes rellenos que quitan el sentido. Pide: el de queso y mango o el rollo de canela. Para reponer fuerzas tras el monte.",
      tags: ["canela", "bolleria"],
    },
    {
      id: "joakyn-ainsa", nombre: "Joakyn", zona: "Aínsa", direccion: "Av. Sudiera, 2A",
      precio: null, fuente: "web", ll: [42.4151081,0.1455115], google: [4.5,289],
      horario: ["8:30-14:00,16:00-20:00", null, null, null, null, "8:00-14:00,16:30-20:00", "8:30-14:00"],
      descripcion: "Dulces riquísimos y terraza genial. Pide: un gofre o lo que veas en la vitrina. Para la parada antes de Ordesa.",
      tags: ["bolleria", "terraza"],
    },
    {
      id: "la-mattina", nombre: "La Mattina", zona: "Sabiñánigo", direccion: "Av. del Ejército, 18",
      precio: null, fuente: "web", ll: [42.5085838,-0.3571438], google: [4.8,90],
      horario: ["7:30-13:30,17:20-24:00", "7:30-13:30", "", "7:30-13:30,17:00-20:00", "7:30-13:30,17:00-20:00", "7:30-13:30,17:00-20:00", "7:30-13:30,17:00-20:00"],
      descripcion: "Muy agradable, con repostería y opciones sin gluten. Pide: el cruasán de pistacho o la palmera. Para el desayuno camino de las pistas.",
      tags: ["bolleria", "singluten"],
    },
  ],
};
