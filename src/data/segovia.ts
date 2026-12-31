import type { Ciudad } from './tipos';

/*
 * Segovia: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const segovia: Ciudad = {
  id: "segovia",
  nombre: "Segovia",
  actualizado: "diciembre de 2026",
  centro: [40.9476,-4.1187],
  zoom: 14.3,
  bbox: { n: 40.96, s: 40.935, w: -4.135, e: -4.102 },
  cafes: [
    {
      id: "kofe-lab", nombre: "Kofe Lab", zona: "Segovia", direccion: "Bajada de la Canaleja, 5",
      precio: null, fuente: "web", ll: [40.9474921,-4.1201223], google: [4.7,642],
      descripcion: "Pequeña y con la receta del café muy trabajada. Pide: la focaccia de mortadela, el banana bread o un matcha. Para reponer fuerzas tras el Acueducto; precio alto.",
      tags: ["especialidad", "matcha", "brunch"],
    },
    {
      id: "dulces-vuelos", nombre: "Dulces Vuelos", zona: "Segovia", direccion: "C. Sta. Columba, 5",
      precio: null, fuente: "web", ll: [40.9481405,-4.1185459], google: [5.0,214],
      descripcion: "Las tartas de queso más comentadas de Segovia. Pide: la de queso azul, la de Lotus o un alfajor. Para el postre después del Acueducto.",
      tags: ["tartaqueso", "cookies", "bolleria"],
    },
    {
      id: "entre-panes-sg", nombre: "Entre-Panes", zona: "Segovia", direccion: "C. Teodosio el Grande, 12",
      precio: null, fuente: "web", ll: [40.9469956,-4.1172788], google: [4.8,128],
      instagram: "entrepanessegovia",
      horario: [null, "9:00-14:00", null, "9:00-14:00", null, "9:00-14:00", "9:00-14:00"],
      descripcion: "Muy bonito y con vistas al Acueducto. Pide: la focaccia, un bagel o los tequeños; hay sin gluten. Para comer algo rico con postal.",
      tags: ["brunch", "singluten", "insta", "cookies"],
    },
    {
      id: "palomas-sg", nombre: "Paloma's", zona: "Segovia", direccion: "Travesía Dr. Sancho, 5",
      precio: null, fuente: "web", ll: [40.947054,-4.1184956], google: [4.9,239],
      instagram: "palomas.segovia",
      horario: [null, null, null, "10:00-15:30", null, "10:00-15:30", null],
      descripcion: "Con terraza y mucha cosa casera. Pide: la carrot cake, la shakshuka o la focaccia de feta. Para el brunch de Segovia.",
      tags: ["especialidad", "brunch", "terraza", "cookies"],
    },
  ],
};
