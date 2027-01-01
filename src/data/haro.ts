import type { Ciudad } from './tipos';

/*
 * Rioja: Haro y Calahorra: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const haro: Ciudad = {
  id: "haro",
  nombre: "Rioja: Haro y Calahorra",
  actualizado: "diciembre de 2026",
  centro: [42.4398,-2.4067],
  zoom: 8.5,
  pueblo: true,
  bbox: { n: 42.588, s: 42.291, w: -2.862, e: -1.952 },
  cafes: [
    {
      id: "aqui-calahorra", nombre: "Aquí Café", zona: "Calahorra", direccion: "C. Gral. Gallarza, 25",
      precio: [1.8], precioVisto: "enero de 2027", fuente: "web", ll: [42.3052021,-1.9667427], google: [5.0,72],
      horario: ["8:30-13:00,16:30-20:00", "8:30-13:00,16:30-20:00", null, null, null, "8:30-13:00", ""],
      descripcion: "El mejor café de Calahorra y además barato. Pide: un latte de coco con cookie. Para hacer parada en la Rioja Baja.",
      tags: ["especialidad", "matcha", "cookies"],
    },
    {
      id: "aura-calahorra", nombre: "Aura", zona: "Calahorra", direccion: "Av. Numancia, 30",
      precio: null, fuente: "web", ll: [42.3031612,-1.9678579], google: [4.8,27],
      instagram: "aurabalanceandcoffee",
      horario: ["9:00-13:00,17:00-20:30", "9:00-13:00,17:00-20:30", "9:00-13:00,17:00-20:30", "9:00-13:00,17:00-20:30", null, "9:00-14:00", ""],
      descripcion: "Muy acogedor, súper bonito y con comida saludable. Pide: un açaí, un gofre o un matcha. Para cuidarte en Calahorra.",
      tags: ["matcha", "brunch", "insta"],
    },
    {
      id: "dulce-en-boca", nombre: "Dulce en Boca", zona: "Calahorra", direccion: "C. Ramón Subirán, 49",
      precio: null, fuente: "web", ll: [42.3079132,-1.9700232], google: [4.8,83],
      horario: ["7:30-13:30,17:30-20:00", "7:30-13:30,17:30-20:00", null, "7:30-13:30,17:30-20:00", null, "8:00-13:30", "8:00-13:30"],
      descripcion: "Uno de los descubrimientos de Calahorra, con buena energía. Pide: una tarta o un gofre. Para desayunar o para el postre.",
      tags: ["bolleria"],
    },
    {
      id: "cinnamon-haro", nombre: "Cinnamon", zona: "Haro", direccion: "C. Lucrecia Arana, 2",
      precio: null, fuente: "web", ll: [42.5763456,-2.846604], google: [4.5,118],
      horario: ["", "8:30-13:30,17:00-20:00", "8:30-13:30,17:00-20:00", "8:30-13:30,17:00-20:00", null, "8:30-20:00", "8:30-14:00"],
      descripcion: "Muy cuqui y todo elaborado al detalle, así que ve sin prisa. Pide: el cinnamon roll o la tostada de burrata. Para el brunch entre bodegas.",
      tags: ["canela", "brunch", "insta", "bolleria"],
    },
  ],
};
