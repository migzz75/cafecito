import type { Ciudad } from './tipos';

/*
 * Huelva: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const huelva: Ciudad = {
  id: "huelva",
  nombre: "Huelva",
  actualizado: "diciembre de 2026",
  centro: [37.2564,-6.9518],
  zoom: 14.3,
  bbox: { n: 37.271, s: 37.243, w: -6.971, e: -6.937 },
  cafes: [
    {
      id: "cafe-brujas", nombre: "El café de las brujas", zona: "Huelva", direccion: "Calle Vázquez López, 12",
      precio: null, fuente: "web", ll: [37.2560853,-6.9518774], google: [5.0,148],
      horario: ["8:00-13:00,16:00-19:00", "8:00-13:00,16:00-19:00", null, null, null, null, null],
      descripcion: "Un templo del café con mucha magia. Pide: el latte de especias de calabaza con una cookie. Para el mejor café de Huelva.",
      tags: ["especialidad", "cookies"],
    },
    {
      id: "veneno-rosalia", nombre: "Veneno de Rosalía", zona: "Huelva", direccion: "C. Méndez Núñez, 3",
      precio: null, fuente: "web", ll: [37.2576764,-6.9519891], google: [4.7,670],
      horario: ["8:45-21:00", "8:45-21:00", "8:45-21:00", null, null, "8:45-0:30", "8:45-21:00"],
      descripcion: "Desayunos con pan de masa madre y nombre de copla. Pide: un bagel, la tostada de jamón o el coulant. Para el brunch más famoso de Huelva.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "metodo-huelva", nombre: "Método", zona: "Huelva", direccion: "C. Rabida, 20",
      precio: null, fuente: "web", ll: [37.2551557,-6.9515365], google: [4.6,171],
      instagram: "metodocafeclub",
      horario: ["9:00-13:00,16:00-20:00", "9:00-13:00,16:00-20:00", null, null, null, "9:30-13:00,16:00-20:00", "9:30-13:00,16:00-20:00"],
      descripcion: "Local precioso y nuevo en pleno centro, con terraza. Pide: el bizcocho de zanahoria o algo de pistacho con un matcha. Para la merienda bonita.",
      tags: ["especialidad", "matcha", "terraza", "insta"],
    },
    {
      id: "hortelano", nombre: "Hortelano", zona: "Huelva", direccion: "Av. Dr. Rubio, 5",
      precio: null, fuente: "web", ll: [37.2590359,-6.9563045], google: [5.0,23],
      horario: ["8:30-16:30", null, null, null, null, null, null],
      descripcion: "Tostador joven que está gustando mucho. Pide: el café de la casa. Para muy cafeteros de Huelva.",
      tags: ["especialidad"],
    },
    {
      id: "pava-negra", nombre: "La Pava Negra", zona: "Huelva", direccion: "C. Cardenal Albornoz, 8",
      precio: null, fuente: "web", ll: [37.2584985,-6.9546969], google: [4.7,180],
      horario: ["8:30-14:30", "8:30-14:30", null, null, null, null, "10:00-14:00"],
      descripcion: "Decoración bonita y concepto propio. Pide: una tostada o un dulce con flat white. Para otro café serio en Huelva.",
      tags: ["especialidad", "insta"],
    },
  ],
};
