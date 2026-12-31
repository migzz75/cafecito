import type { Ciudad } from './tipos';

/*
 * Ourense: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const ourense: Ciudad = {
  id: "ourense",
  nombre: "Ourense",
  actualizado: "diciembre de 2026",
  centro: [42.3427,-7.8653],
  zoom: 14.2,
  bbox: { n: 42.361, s: 42.276, w: -8.16, e: -7.846 },
  cafes: [
    {
      id: "canalla-ourense", nombre: "Canalla", zona: "Ourense", direccion: "Praza Correxidor, 1",
      precio: null, fuente: "web", ll: [42.3363662,-7.8622295], google: [4.9,174],
      horario: ["9:30-13:30,16:30-19:45", "9:30-13:30,16:30-19:45", null, null, null, null, null],
      descripcion: "Pequeña, acogedora y con repostería casera riquísima. Pide: el rollo de canela o la tarta de queso. Para el mejor café de Ourense.",
      tags: ["especialidad", "canela", "tartaqueso", "bolleria"],
    },
    {
      id: "malala", nombre: "Malala", zona: "Ourense", direccion: "Rúa Santo Domingo, 15",
      precio: null, fuente: "web", ll: [42.3381156,-7.8633927], google: [4.7,291],
      instagram: "malalacoffeebrunch",
      horario: ["9:00-15:00,18:00-21:30", "9:00-21:30", "9:00-21:30", "9:00-15:00", "", "9:00-22:30", "9:30-20:00"],
      descripcion: "Brunch con osito de peluche incluido en la foto. Pide: las tortitas, un açaí o la tosta con huevo poché. Para el finde en Ourense.",
      tags: ["brunch", "insta"],
    },
    {
      id: "lola-limon", nombre: "Lola Limón", zona: "Ourense", direccion: "Av. de Santiago, 23",
      precio: null, fuente: "web", ll: [42.34907,-7.86846], google: [4.5,533],
      horario: [null, "9:30-14:00", null, "9:30-14:00", null, "9:30-14:00", "9:30-14:00"],
      descripcion: "Tranquilo, acogedor y con raciones generosas. Pide: un bagel, una tosta o las tortitas; hay sin gluten. Para desayunar con tu mascota.",
      tags: ["brunch", "singluten", "tranquilo"],
    },
    {
      id: "la-cuca-ourense", nombre: "La Cuca", zona: "Ourense", direccion: "Rúa Parque de San Lázaro, 11",
      precio: null, fuente: "web", ll: [42.3409619,-7.8630587], google: [4.7,1407],
      horario: ["", "9:00-21:30", "9:00-21:30", "9:00-21:30", null, "9:00-21:30", "9:00-15:00"],
      descripcion: "Decoración de granja con animales por todas partes. Pide: un gofre de Nutella o una tosta. Para la merienda más divertida de Ourense.",
      tags: ["brunch", "bolleria", "insta"],
    },
    {
      id: "take-a-lua", nombre: "Take a Lúa", zona: "Ourense", direccion: "Rúa Ervedelo, 9",
      precio: null, fuente: "web", ll: [42.3395936,-7.8680574], google: [4.9,58],
      horario: ["9:00-14:00,18:00-21:00", null, "9:00-14:00,18:00-21:00", "9:00-14:00,18:00-21:00", null, "9:00-14:00,18:00-21:00", "9:00-14:00"],
      descripcion: "Buena música a volumen de conversación y trato de lujo. Pide: los cachitos, el ube o un matcha. Para una charla larga.",
      tags: ["matcha", "bolleria", "tranquilo"],
    },
    {
      id: "meu-pan", nombre: "Meu Pan", zona: "Ribadavia", direccion: "Rúa do Progreso, 13",
      precio: null, fuente: "web", ll: [42.2880788,-8.1448592], google: [4.9,22],
      instagram: "meu_pan",
      horario: [null, "9:30-14:30", "9:30-14:30", "9:30-14:30", null, "9:30-14:30", "9:30-14:30"],
      descripcion: "Café buenísimo y bizcochos caseros. Pide: una tosta o un bizcocho con matcha. Para la parada en la capital del Ribeiro.",
      tags: ["especialidad", "matcha", "bolleria"],
    },
    {
      id: "zapateria-abuelo", nombre: "La Zapatería del Abuelo", zona: "Ourense", direccion: "Rúa da Paz, 2",
      precio: null, fuente: "web", ll: [42.3368043,-7.8636484], google: [4.3,1402],
      horario: ["9:00-22:00", "9:00-22:00", "9:00-22:00", "9:00-22:00", "9:00-2:00", "9:30-2:00", "9:30-22:00"],
      descripcion: "Súper cool, en pleno casco antiguo. Pide: un bagel, un gofre o la tosta de salmón; hay sin gluten. Para el desayuno con más estilo de Ourense.",
      tags: ["brunch", "singluten", "insta"],
    },
    {
      id: "pacifico-ou", nombre: "Pacífico", zona: "Ourense", direccion: "Rúa Pena Trevinca, 37",
      precio: null, fuente: "web", ll: [42.3335224,-7.860969], google: [4.6,1475],
      horario: ["9:00-16:00", null, null, "9:00-16:00", null, "9:00-16:00", "10:00-16:00"],
      descripcion: "Desayunos de día y cocina creativa después. Pide: el cinnamon roll o las tortitas. Para un brunch con nivel.",
      tags: ["canela", "brunch", "bolleria"],
    },
    {
      id: "inesita", nombre: "Inesita", zona: "Ourense", direccion: "Av. da Habana, 54",
      precio: null, fuente: "web", ll: [42.3412961,-7.860744], google: [4.8,73],
      horario: ["8:30-19:00", "8:30-19:00", "8:30-19:00", "8:30-19:00", "8:30-19:00", "9:00-14:00", ""],
      descripcion: "Súper agradable y con mucha estética. Pide: una cookie, una tosta o un matcha. Para tu nuevo descubrimiento en Ourense.",
      tags: ["especialidad", "matcha", "cookies", "insta"],
    },
  ],
};
