import type { Ciudad } from './tipos';

/*
 * Jerez: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const jerez: Ciudad = {
  id: "jerez",
  nombre: "Jerez",
  actualizado: "diciembre de 2026",
  centro: [36.7006,-6.1319],
  zoom: 12.7,
  bbox: { n: 36.727, s: 36.671, w: -6.171, e: -6.093 },
  cafes: [
    {
      id: "vitamina-t", nombre: "Vitamina T", zona: "Jerez", direccion: "Av. Tío Pepe, 45",
      precio: [2.1], precioVisto: "octubre de 2026", fuente: "web", ll: [36.7148926,-6.1079705], google: [4.5,287],
      horario: ["8:00-20:00", "8:00-20:00", "8:00-20:00", "8:00-13:00", "8:00-20:00", "8:00-20:00", "8:00-20:00"],
      descripcion: "Decoración espectacular y música que relaja. Pide: los pancakes o algo dulce para merendar. Para la cita bonita de Jerez.",
      tags: ["especialidad", "brunch", "insta", "tranquilo"],
    },
    {
      id: "lavis", nombre: "Lavi's", zona: "Jerez", direccion: "C. Enrique Domínguez Rodiño, 3",
      precio: null, fuente: "web", ll: [36.692218,-6.1288186], google: [4.7,319],
      horario: ["8:30-13:00,16:30-20:30", "8:30-13:00,16:30-20:30", "8:30-13:00,16:30-20:30", "8:30-13:00,16:30-20:30", "8:30-13:00,16:30-20:30", "8:30-20:30", "8:30-20:30"],
      descripcion: "Desayuno inmejorable, dicen los que repiten. Pide: el sándwich Monte Cristo, una cookie o un batido. Para merendar a lo americano.",
      tags: ["brunch", "matcha", "cookies"],
    },
    {
      id: "macaix", nombre: "Maçaix", zona: "Jerez", direccion: "",
      precio: null, fuente: "web", ll: [36.6918433,-6.1558055], google: [4.7,154],
      horario: ["11:00-22:00", "11:00-22:00", "11:00-22:00", "11:00-22:00", "11:00-22:00", "11:00-23:00", "12:00-22:00"],
      descripcion: "Açaí a tu gusto y con quien te aconseje. Pide: el bowl con fruta y pistacho o un matcha. Para la merienda fresquita.",
      tags: ["matcha"],
    },
    {
      id: "la-roca-jerez", nombre: "La Roca", zona: "Jerez", direccion: "Av. del Ejército, 10",
      precio: [2.4], precioVisto: "enero de 2027", fuente: "web", ll: [36.6975156,-6.1244429], google: [4.6,230],
      horario: ["9:00-20:00", "9:00-20:00", "9:00-20:00", "9:00-20:00", "9:00-20:00", "9:00-20:00", "9:00-20:00"],
      descripcion: "Muy bonito y con café que va rotando. Pide: el rollo de canela, las tortitas o un matcha. Para el brunch de Jerez.",
      tags: ["especialidad", "brunch", "canela", "matcha", "insta"],
    },
    {
      id: "nura-jerez", nombre: "Nüra", zona: "Jerez", direccion: "C/ Ventura Núñez Venturita, 15",
      precio: [3.2], precioVisto: "enero de 2027", fuente: "web", ll: [36.6904848,-6.1303895], google: [4.7,271],
      horario: [null, "8:30-13:00,16:00-20:00", null, null, null, "9:00-13:00,16:00-20:30", "9:00-13:00,16:00-20:00"],
      descripcion: "Tranquilo y con gente encantadora. Pide: un matcha de lujo, un gofre o la tarta de queso. Para una tarde sin ruido.",
      tags: ["matcha", "tartaqueso", "brunch", "tranquilo"],
    },
    {
      id: "menta-jerez", nombre: "Menta", zona: "Jerez", direccion: "C. de Guatemala, 2",
      precio: [1.8], precioVisto: "julio de 2026", fuente: "web", ll: [36.7063626,-6.1237222], google: [4.7,2379],
      horario: ["8:00-20:00", "8:00-20:00", "8:00-20:00", null, null, "8:30-20:30", "8:30-20:00"],
      descripcion: "Saludable, rápido y con ambiente muy acogedor. Pide: una crep, un gofre o el poke. Para comer sano sin renunciar al dulce.",
      tags: ["brunch", "vegano"],
    },
    {
      id: "pirulina", nombre: "La Pirulina", zona: "Jerez", direccion: "C. Porvera, 11",
      precio: null, fuente: "web", ll: [36.6863583,-6.1381689], google: [4.5,289],
      horario: ["", "15:30-21:00", "15:30-21:00", "15:30-21:00", "15:30-21:00", "15:30-21:00", "15:30-21:00"],
      descripcion: "Dulce, limpia y con decoración divertida. Pide: el gofre de Nutella, una crep o un batido. Para la merienda con la pandilla; es autoservicio.",
      tags: ["bolleria", "insta"],
    },
    {
      id: "la-foto", nombre: "La Foto", zona: "Jerez", direccion: "Pl. del Progreso",
      precio: null, fuente: "web", ll: [36.6831795,-6.137396], google: [4.8,353],
      horario: ["9:30-15:30", "9:00-13:30", "9:30-13:00", "9:00-15:00", "9:00-15:00", "9:00-19:00", "9:00-15:30"],
      descripcion: "Con ese nombre, ya sabes a qué vienes. Pide: la shakshuka, el mollete de salmón o un bagel. Para un brunch largo con ambiente.",
      tags: ["brunch", "insta"],
    },
  ],
};
