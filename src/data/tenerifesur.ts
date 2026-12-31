import type { Ciudad } from './tipos';

/*
 * Tenerife norte y sur: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const tenerifesur: Ciudad = {
  id: "tenerifesur",
  nombre: "Tenerife norte y sur",
  actualizado: "diciembre de 2026",
  centro: [28.2226,-16.6845],
  zoom: 9.4,
  bbox: { n: 28.406, s: 28.04, w: -16.856, e: -16.513 },
  cafes: [
    {
      id: "kaldi-playa-sanjuan", nombre: "Kaldi", zona: "Playa San Juan", direccion: "Av. Juan Carlos I",
      precio: null, fuente: "web", ll: [28.1810134,-16.8153095], google: [4.9,126],
      horario: ["8:00-16:00", "8:00-16:00", "8:00-16:00", null, null, "8:00-16:00", "8:00-16:00"],
      descripcion: "Un pedacito de Venezuela junto a la playa. Pide: una cachapa, una arepa o un bowl. Para un desayuno con mucho cariño.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "huggin-a-mug", nombre: "Huggin a Mug", zona: "Los Gigantes", direccion: "Pasaje Jacaranda, s/n",
      precio: [3.2], precioVisto: "marzo de 2026", fuente: "web", ll: [28.2439179,-16.841029], google: [4.9,804],
      instagram: "hugginamug",
      horario: ["8:00-16:00", "8:00-16:00", null, "8:00-16:00", null, "", "8:00-14:00"],
      descripcion: "Comida hecha con gusto en la plaza de los acantilados. Pide: los pancakes o un smoothie, con opciones veganas. Para el brunch del oeste de Tenerife.",
      tags: ["especialidad", "brunch", "vegano"],
    },
    {
      id: "first-cup", nombre: "First Cup", zona: "Los Cristianos", direccion: "Av. Ámsterdam, 3",
      precio: null, fuente: "web", ll: [28.0534841,-16.7115804], google: [4.9,113],
      horario: ["7:30-16:00", "7:30-16:00", "7:30-16:00", "7:30-16:00", "7:30-16:00", "", ""],
      descripcion: "Dueños italianos súper amables. Pide: el cruasán de pistacho o el de Nutella con capuchino. Para el desayuno de cada mañana.",
      tags: ["bolleria", "especialidad"],
    },
    {
      id: "pistacho-cristianos", nombre: "Pistacho", zona: "Los Cristianos", direccion: "C.C. Apolo Center",
      precio: null, fuente: "web", ll: [28.0547145,-16.711069], google: [4.5,2385],
      horario: ["8:00-16:00", "8:00-16:00", "8:00-16:00", "8:00-16:00", "8:00-16:00", "8:00-16:00", "8:00-16:00"],
      descripcion: "Un acierto cada vez que vas. Pide: un açaí, un bagel o el burrito. Para el brunch sano de Los Cristianos.",
      tags: ["brunch", "matcha"],
    },
    {
      id: "neighbours", nombre: "Neighbours", zona: "Los Cristianos", direccion: "Av. Ámsterdam, 11",
      precio: null, fuente: "web", ll: [28.0522366,-16.7093788], google: [4.9,693],
      horario: ["8:30-15:30", "8:30-15:30", "8:30-15:30", "8:30-15:30", "8:30-15:30", "", ""],
      descripcion: "Comida saludable de verdad, con mucho vegano. Pide: los pancakes de arándanos o un bagel. Para cuidarte sin aburrirte.",
      tags: ["vegano", "brunch"],
    },
    {
      id: "ola-verde", nombre: "Ola Verde", zona: "Los Cristianos", direccion: "Av. la Habana, 14",
      precio: null, fuente: "web", ll: [28.0546279,-16.7247064], google: [4.8,922],
      horario: ["9:00-15:30", "9:00-15:30", null, "9:00-15:30", null, "9:30-15:30", "10:00-15:00"],
      descripcion: "Rollo surfero y te sientes en casa. Pide: un açaí, un wrap o la tosta de masa madre. Para después de las olas.",
      tags: ["especialidad", "vegano", "brunch", "insta"],
    },
    {
      id: "norio", nombre: "Norio", zona: "Arona", direccion: "C. Juan XXIII, 27",
      precio: null, fuente: "web", ll: [28.0515371,-16.7191742], google: [4.7,742],
      instagram: "norio_coffee_shop",
      horario: ["9:00-17:00", "9:00-17:00", "9:00-17:00", "9:00-17:00", "9:00-17:00", "9:00-17:00", "9:00-17:00"],
      descripcion: "De los de sentarse un rato a trabajar. Pide: el cruasán de pistacho, el brownie o un matcha. Para una mañana con portátil.",
      tags: ["especialidad", "matcha", "portatil", "bolleria"],
    },
    {
      id: "boulangerie-adeje", nombre: "Boulangerie", zona: "Costa Adeje", direccion: "C. el Sauce, 3",
      precio: null, fuente: "web", ll: [28.0958742,-16.724926], google: [4.8,1278],
      horario: ["7:30-14:00", "7:30-14:00", "7:30-14:00", "7:30-14:00", "7:30-14:00", "7:30-14:00", "7:30-14:00"],
      descripcion: "Bien situada y con combinaciones para todos los gustos. Pide: un bagel, las tortitas o el yogur griego. Para el desayuno sin complicaciones.",
      tags: ["brunch", "bolleria"],
    },
    {
      id: "time-adeje", nombre: "Time", zona: "Costa Adeje", direccion: "Av. V Centenario, 1",
      precio: null, fuente: "web", ll: [28.0675664,-16.7264021], google: [4.7,649],
      horario: ["8:00-16:00", "8:00-16:00", null, "8:00-16:00", null, "", ""],
      descripcion: "Tostadas muy cargadas y zumo grande a buen precio. Pide: la de salmón o un poke. Para salir lleno sin arruinarte.",
      tags: ["brunch"],
    },
    {
      id: "moloca", nombre: "Moloca", zona: "Adeje", direccion: "C. Charfa, 24 Centro Comercial",
      precio: null, fuente: "web", ll: [28.1193198,-16.7398311], google: [4.9,1485],
      horario: ["8:00-17:00", "8:00-17:00", "8:00-17:00", "8:00-17:00", "8:00-18:00", "8:00-18:00", "8:00-18:00"],
      descripcion: "Terraza muy tranquila para charlar y tostas de masa madre. Pide: la de salmón o un smoothie. Para el desayuno bonito de Adeje.",
      tags: ["brunch", "terraza", "insta", "tranquilo"],
    },
    {
      id: "routine-tenerife", nombre: "Routine", zona: "Costa Adeje", direccion: "Av. Austria",
      precio: null, fuente: "web", ll: [28.0788867,-16.7278035], google: [4.8,952],
      horario: ["8:30-16:15", "8:30-16:15", "8:30-16:15", "8:30-16:15", "8:30-16:15", "8:30-16:15", "8:30-16:15"],
      descripcion: "Local bonito que medio TikTok ya conoce. Pide: un açaí, el banana bread o un matcha. Para que tu rutina sea esta.",
      tags: ["especialidad", "matcha", "brunch", "insta", "iced"],
    },
    {
      id: "simple-adeje", nombre: "Simple", zona: "Adeje", direccion: "C. Telefónica, 10",
      precio: null, fuente: "web", ll: [28.1201331,-16.731826], google: [4.6,672],
      horario: ["", "8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-16:00", "9:00-15:00", "9:00-15:00"],
      descripcion: "Sirve para desayunar, merendar o un café a secas. Pide: los pancakes japoneses o los benedictinos. Para probar las tortitas más altas.",
      tags: ["brunch", "bolleria"],
    },
    {
      id: "rincon-vikingo", nombre: "El Rincón Vikingo", zona: "La Orotava", direccion: "Av. Mayorazgo de Franchi",
      precio: null, fuente: "web", ll: [28.3937431,-16.5280301], google: [4.8,132],
      horario: ["9:00-19:00", "9:00-14:00", "9:15-13:00,16:00-19:00", "9:00-14:00", "", "9:00-13:00", ""],
      descripcion: "Todo sin gluten, acogedor y con juegos. Pide: un dónut, la tarta de zanahoria o la de queso. Para que un celíaco pierda la cabeza.",
      tags: ["singluten", "tartaqueso", "bolleria"],
    },
    {
      id: "maka", nombre: "Maka", zona: "Costa Adeje", direccion: "Av. de España",
      precio: null, fuente: "web", ll: [28.0797743,-16.7344432], google: [4.9,295],
      instagram: "makacoffeebrunch",
      horario: ["8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-14:00", "8:30-16:00", "8:30-16:00", "8:30-16:00"],
      descripcion: "Muchísimas opciones veganas y platos bonitos. Pide: un wrap, un poke o una limonada. Para el brunch vegano del sur.",
      tags: ["vegano", "brunch", "iced"],
    },
  ],
};
