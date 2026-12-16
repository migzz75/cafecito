import type { Ciudad } from './tipos';

/*
 * Cafeterías de Estella-Lizarra, elegidas por encaje con la app, no solo por nota.
 * Candidatas de búsquedas web (Gastroranking, HappyCow, Wanderlog) y de búsquedas por zona en Google Maps;
 * todo contrastado con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas)
 * en diciembre de 2026. Sin Gemini. Ciudad pequeña, sin cafeterías de especialidad: se queda en lo que
 * tiene sitio para sentarse y encaja (ver docs/descartados.md).
 * google: [nota, número de reseñas]
 */
export const estella: Ciudad = {
  id: "estella",
  nombre: "Estella-Lizarra",
  actualizado: "diciembre de 2026",
  centro: [42.6712,-2.0310],
  zoom: 15.6,
  pueblo: true,
  bbox: { n: 42.69, s: 42.655, w: -2.05, e: -2.01 },
  cafes: [
    {
      id: "sukiya", nombre: "Tetería Sukiya", zona: "Casco Antiguo", direccion: "C. Calderería, 19",
      precio: null, fuente: "web", ll: [42.6726794,-2.0325728], google: [4.7,246],
      descripcion: "Tetería y crepería con mucha carta. Pide: un batido, un crepe o tarta de zanahoria, o algún té. Cierra los lunes, los domingos y a mediodía.",
      tags: ["tranquilo","bolleria"],
    },
    {
      id: "panaderia-lopez", nombre: "Cafetería Panadería López", zona: "Junto al río", direccion: "C. Julio Ruiz de Alda, 22",
      precio: null, fuente: "web", ll: [42.6705056,-2.0281859], google: [4.6,471],
      descripcion: "Café con terraza junto al río Ega. Pide: bollería del obrador, una tostada o tarta de queso. Abre todos los días desde las 7:00; cierra a mediodía.",
      tags: ["terraza","bolleria","tartaqueso"],
    },
    {
      id: "lizar", nombre: "Lizar Pastelería", zona: "Casco Antiguo", direccion: "Pl. Coronación, 4",
      precio: null, fuente: "web", ll: [42.6702598,-2.0327037], google: [4.8,146],
      descripcion: "Pastelería artesana con cafetería. Pide: hojaldre, pastas, una palmera o un cromboloni con tu café. Abre todos los días; cierra a mediodía.",
      tags: ["bolleria"],
    },
    {
      id: "delicias-sara", nombre: "Las delicias de Sara", zona: "Casco Antiguo", direccion: "C. San Andrés, 8",
      precio: null, fuente: "web", ll: [42.670619,-2.0329533], google: [4.6,95],
      descripcion: "Pastelería con cafetería para desayunar o merendar. Pide: una tostada (la de aguacate), buñuelos o algo dulce. Cierra los miércoles y a mediodía.",
      tags: ["bolleria","brunch"],
    },
  ],
};
