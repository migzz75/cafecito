import type { Ciudad } from './tipos';

/*
 * Ciudad Real: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const ciudadreal: Ciudad = {
  id: "ciudadreal",
  nombre: "Ciudad Real",
  actualizado: "diciembre de 2026",
  centro: [39.1810,-3.5747],
  zoom: 8.8,
  bbox: { n: 39.407, s: 38.95, w: -3.95, e: -3.004 },
  cafes: [
    {
      id: "quiero-coffee", nombre: "Quiero", zona: "Alcázar de San Juan", direccion: "Av. Constitución, 35",
      precio: null, fuente: "web", ll: [39.3947057,-3.2186876], google: [4.7,425],
      horario: ["", "9:00-13:00,16:00-20:00", "9:00-13:00,16:00-20:00", "9:00-13:00,16:00-20:00", "9:00-13:00,16:00-20:00", "9:00-13:00,16:00-20:00", "9:00-13:00,16:00-20:00"],
      descripcion: "Pequeño, muy bonito y acogedor. Pide: un alfajor o una tostada con matcha. Para la parada con premio en plena Mancha.",
      tags: ["especialidad", "matcha", "bolleria", "insta"],
    },
    {
      id: "onza-cr", nombre: "Onza", zona: "Ciudad Real", direccion: "C. Borja, 4",
      precio: [2.2], precioVisto: "enero de 2027", fuente: "web", ll: [38.9855165,-3.9306518], google: [4.7,371],
      horario: ["9:00-13:30,16:39-19:00", null, null, null, null, "9:00-13:30,16:30-19:00", "9:00-13:30,16:30-19:00"],
      descripcion: "Preciosa, con iluminación cuidada y repostería casera. Pide: el cinnamon roll o la tarta de queso. Para la merienda top de Ciudad Real.",
      tags: ["especialidad", "canela", "tartaqueso", "insta"],
    },
    {
      id: "marnesa", nombre: "Marnesa", zona: "Miguelturra", direccion: "P.º Santo Tomás de Villanueva, 1",
      precio: null, fuente: "web", ll: [38.9672769,-3.8962795], google: [4.8,52],
      horario: ["9:00-13:00,16:00-19:00", "9:00-13:00,16:00-19:00", "9:00-13:00,16:00-19:00", "9:00-13:00,16:00-19:00", null, "9:00-13:00,16:00-19:00", "9:00-13:00,16:00-19:00"],
      descripcion: "Súper acogedor y con ingredientes de primera. Pide: el cinnamon roll o una tostada con matcha. Para escaparse de Ciudad Real un rato.",
      tags: ["especialidad", "canela", "matcha"],
    },
    {
      id: "mas-cuqui", nombre: "+Cuqui", zona: "Ciudad Real", direccion: "C. Tinte, 17",
      precio: null, fuente: "web", ll: [38.9824787,-3.9312829], google: [4.8,239],
      instagram: "pasteleriamascuqui",
      horario: ["8:30-13:30,17:30-20:30", "8:30-13:30,17:30-20:30", null, null, null, null, null],
      descripcion: "Tazas rosas, donuts y todo muy cuqui, como promete. Pide: el tres leches, el rollo de canela o una arepa. Para la merienda con foto.",
      tags: ["canela", "bolleria", "insta"],
    },
    {
      id: "kopi-green", nombre: "Kopi Green", zona: "Tomelloso", direccion: "Av. Don Antonio Huertas, 61",
      precio: null, fuente: "web", ll: [39.1498155,-3.0193022], google: [5.0,52],
      horario: [null, "9:30-13:00", null, "9:30-13:00", null, "9:30-13:00", null],
      descripcion: "Preciosa, alegre y saludable. Pide: la tosta de hummus, la de aguacate o un dulce vegano. Para la sorpresa de Tomelloso.",
      tags: ["especialidad", "vegano", "brunch", "insta"],
    },
  ],
};
