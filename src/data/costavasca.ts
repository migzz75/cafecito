import type { Ciudad } from './tipos';

/*
 * Costa vasca: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const costavasca: Ciudad = {
  id: "costavasca",
  nombre: "Costa vasca",
  actualizado: "diciembre de 2026",
  centro: [43.3249,-1.9857],
  zoom: 9.7,
  bbox: { n: 43.377, s: 43.124, w: -2.191, e: -1.777 },
  cafes: [
    {
      id: "kafe-native", nombre: "Kafe Native", zona: "Zarautz", direccion: "Kale Nagusia, 27",
      precio: null, fuente: "web", ll: [43.2856709,-2.1749791], google: [4.8,373],
      horario: ["8:00-13:30", "8:00-13:30", "8:00-13:30", "8:00-13:30", "8:00-13:30", "8:00-13:30", ""],
      descripcion: "Puesto con mucho encanto dentro del mercado de Zarautz. Pide: un bagel, un bowl de granola o la tostada de aguacate. Para el desayuno surfero.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "lauok", nombre: "Kafe Lauok", zona: "Zarautz", direccion: "Zigordia Kalea, 51",
      precio: null, fuente: "web", ll: [43.284713,-2.1716235], google: [4.6,189],
      horario: ["7:00-13:00,14:00-19:00", "7:00-13:00,14:00-19:00", null, "7:00-13:00,14:00-19:00", null, "7:00-13:30", "7:00-13:30"],
      descripcion: "Gente súper amable y buenos precios. Pide: un capuchino de avena con bizcocho; hay opciones veganas. Para el café surfero de Zarautz.",
      tags: ["especialidad", "vegano", "avena"],
    },
    {
      id: "aizpurua", nombre: "Aizpurua", zona: "Zarautz", direccion: "Ipar Kalea, 4",
      precio: null, fuente: "web", ll: [43.2854941,-2.1764169], google: [4.9,510],
      horario: ["", "", "8:30-13:00,16:30-19:30", "8:30-13:00,16:30-19:30", "8:30-13:00,16:30-19:30", "8:30-13:30,16:30-19:30", "8:30-13:30,16:30-19:00"],
      descripcion: "Donde va la gente del pueblo, con obrador artesano. Pide: el roll de canela, el bollo de mantequilla o el hojaldre. Para llevar algo a la playa.",
      tags: ["canela", "bolleria"],
    },
    {
      id: "xerinola", nombre: "Xerinola", zona: "Hondarribia", direccion: "Guadalupeko Ama Kalea, 16",
      precio: null, fuente: "web", ll: [43.3651755,-1.7950733], google: [4.9,69],
      horario: ["", "8:00-14:00", "8:00-14:00", "8:00-14:00", "8:00-14:00", "8:00-14:00", "8:00-14:00"],
      descripcion: "Bollería increíble servida por chicas majísimas. Pide: el monkey bread, el cruasán o el brioche de pistacho. Para el paseo por la parte vieja.",
      tags: ["bolleria", "especialidad"],
    },
    {
      id: "niko-hondarribia", nombre: "Niko", zona: "Hondarribia", direccion: "Arma Plaza, 6 Bajo",
      precio: null, fuente: "web", ll: [43.3633335,-1.7917042], google: [4.9,54],
      instagram: "niko.kafe",
      horario: ["8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00"],
      descripcion: "Diseño, terraza y materia prima de la buena. Pide: el brioche con huevos y queso o un matcha. Para el desayuno top de Hondarribia.",
      tags: ["especialidad", "matcha", "brunch", "terraza", "insta"],
    },
    {
      id: "neder-tolosa", nombre: "Neder", zona: "Tolosa", direccion: "Laskoain Kalea, 3",
      precio: null, fuente: "web", ll: [43.1357582,-2.074374], google: [4.8,88],
      instagram: "neder.tolosa",
      horario: ["7:30-13:30,16:30-20:00", "7:30-13:30,16:30-20:00", null, null, null, "8:30-13:30", "8:30-13:30"],
      descripcion: "La cafetería que le faltaba al centro de Tolosa, con terraza. Pide: un açaí, un bizcocho o un helado. Para el sábado de mercado.",
      tags: ["brunch", "bolleria", "terraza"],
    },
    {
      id: "bizilagun", nombre: "Bizilagun", zona: "Tolosa", direccion: "Korreo Kalea, 23",
      precio: null, fuente: "web", ll: [43.1383402,-2.0727464], google: [5.0,35],
      horario: ["", "8:00-13:20,16:00-19:30", "8:00-13:20,16:00-19:30", "8:00-13:20,16:00-19:30", "8:00-13:20,16:00-19:30", "8:30-13:20", "8:30-12:30"],
      descripcion: "Saben de lo que hablan y lo sirven con gusto. Pide: el rollo de canela, la tarta de queso o la galleta sin gluten. Para merendar en Tolosa.",
      tags: ["canela", "tartaqueso", "singluten", "cookies"],
    },
  ],
};
