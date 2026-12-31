import type { Ciudad } from './tipos';

/*
 * Fuerteventura: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const fuerteventura: Ciudad = {
  id: "fuerteventura",
  nombre: "Fuerteventura",
  actualizado: "diciembre de 2026",
  centro: [28.3951,-14.1046],
  zoom: 8.5,
  bbox: { n: 28.753, s: 28.037, w: -14.356, e: -13.85 },
  cafes: [
    {
      id: "sommes", nombre: "Sommes", zona: "Corralejo", direccion: "C. Pizarro, 8",
      precio: null, fuente: "web", ll: [28.7389527,-13.8696128], google: [4.9,301],
      horario: ["9:00-15:00", null, null, "9:00-15:00", null, "9:00-15:00", "9:00-14:00"],
      descripcion: "De los sitios de los que sales contento y con ganas de volver. Pide: un matcha, la burrata o un bowl con granola. Para desayunar antes de las dunas.",
      tags: ["especialidad", "matcha", "brunch", "iced"],
    },
    {
      id: "la-fresca", nombre: "La Fresca", zona: "Corralejo", direccion: "C. Abubilla",
      precio: null, fuente: "web", ll: [28.7138725,-13.8689567], google: [4.8,93],
      horario: ["8:30-15:30", "", "8:30-15:30", "8:30-15:30", "8:30-15:30", "8:30-15:30", "8:30-15:30"],
      descripcion: "Mucho estilo, música y cabinas insonorizadas para teletrabajar. Pide: el cinnamon roll, el banana bread o los huevos con harissa. Para trabajar en Corralejo.",
      tags: ["especialidad", "portatil", "canela", "brunch", "insta"],
    },
    {
      id: "coffee-lounge", nombre: "The Coffee Lounge", zona: "Corralejo", direccion: "C. Juan de Austria, 32",
      precio: null, fuente: "web", ll: [28.7359085,-13.8694439], google: [4.9,600],
      horario: [null, null, null, "7:30-14:00", null, null, null],
      descripcion: "Tartas con opciones sin gluten y sin azúcar, y hasta ajedrez. Pide: la tarta de queso o la de manzana. Para una tarde de partida.",
      tags: ["especialidad", "tartaqueso", "singluten", "vegano"],
    },
    {
      id: "asap-corralejo", nombre: "Asap", zona: "Corralejo", direccion: "C. Mirlo, 4",
      precio: [3], precioVisto: "2025", fuente: "web", ll: [28.7411768,-13.8694846], google: [4.6,445],
      instagram: "asap.brunch",
      horario: ["9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00"],
      descripcion: "Tostadas cargadas y brunch completo. Pide: la de salmón, los pancakes o el bowl de granola. Para desayunar fuerte; no es barato.",
      tags: ["brunch"],
    },
    {
      id: "mulata", nombre: "Mulata", zona: "Corralejo", direccion: "C. el Sol",
      precio: null, fuente: "web", ll: [28.7392346,-13.8682737], google: [4.7,337],
      horario: ["7:30-23:30", "7:30-23:30", "7:30-23:30", "7:30-23:30", "7:30-23:30", "7:30-23:30", "7:30-23:30"],
      descripcion: "Montado para la foto, con música y cócteles. Pide: un matcha o el cruasán de pistacho. Para arreglarse un poco e ir.",
      tags: ["matcha", "insta", "iced"],
    },
    {
      id: "sun-and-sand", nombre: "Sun and Sand", zona: "Morro Jable", direccion: "Av. del Saladar, 3",
      precio: null, fuente: "web", ll: [28.0489525,-14.3409093], google: [4.9,68],
      horario: ["8:00-16:00", "8:00-16:00", "8:00-16:00", "8:00-16:00", "8:00-16:00", "", ""],
      descripcion: "Escondido y de los que se encuentran por casualidad. Pide: el alfajor, una galleta o el bocadillo de queso de cabra. Para la parada en el sur.",
      tags: ["cookies"],
    },
    {
      id: "cafe-barista", nombre: "Café Barista", zona: "Corralejo", direccion: "Av. Juan Carlos I, 6",
      precio: null, fuente: "web", ll: [28.7368366,-13.872092], google: [5.0,89],
      horario: ["8:00-13:00", "8:00-13:00", "8:00-13:00", "8:00-13:00", "8:00-13:00", "9:00-14:00", ""],
      descripcion: "Bonito, cómodo y agradable. Pide: el banana bread o un muffin con buen café. Para parar un rato en Corralejo.",
      tags: ["bolleria"],
    },
    {
      id: "cafe-nubes", nombre: "Café en las Nubes", zona: "Puerto del Rosario", direccion: "C. León y Castillo, 88",
      precio: null, fuente: "web", ll: [28.5005189,-13.8646118], google: [4.5,76],
      horario: ["9:30-13:30,17:30-20:30", "9:30-13:30,17:30-20:30", "9:30-13:30,17:30-20:30", "9:30-13:30,17:30-20:30", "9:30-13:30,17:30-20:30", "9:30-13:30", ""],
      descripcion: "Cupcakes y galletas decoradas con mucho arte. Pide: un cupcake o una crep; hay opciones veganas. Para celebrar algo o nada.",
      tags: ["bolleria", "cookies", "vegano", "insta"],
    },
    {
      id: "cotillo-smoothie", nombre: "El Cotillo Smoothie Spot", zona: "El Cotillo", direccion: "C. 3 de Abril de 1979",
      precio: null, fuente: "web", ll: [28.6822925,-14.009103], google: [4.8,303],
      horario: ["7:00-15:00", "7:00-15:00", "7:00-15:00", "7:00-15:00", "7:00-15:00", "7:00-15:00", ""],
      descripcion: "Comida sana para antes o después de surfear. Pide: el smoothie bowl o las medialunas. Para la mañana de playa.",
      tags: ["brunch", "vegano"],
    },
    {
      id: "cocote", nombre: "Cocoté", zona: "El Cotillo", direccion: "Plazuela de Sta. Catalina",
      precio: null, fuente: "web", ll: [28.6848965,-14.0114023], google: [4.3,256],
      horario: ["8:00-15:00", "8:00-15:00", "8:00-15:00", "", "8:00-15:00", "8:00-15:00", "8:00-15:00"],
      descripcion: "Café y tienda en tonos pastel. Pide: los pancakes o la tosta de huevo poché y salmón. Para un desayuno tranquilo y fotogénico.",
      tags: ["brunch", "insta", "tranquilo"],
    },
    {
      id: "giorgina", nombre: "Giorgina", zona: "El Cotillo", direccion: "C. Benito Pérez Galdós, 1C",
      precio: null, fuente: "web", ll: [28.6858695,-14.0096948], google: [4.9,333],
      horario: ["8:30-16:00", "", "", "8:30-16:00", "8:30-16:00", "8:30-16:00", "8:30-13:00"],
      descripcion: "Pastelería italiana que te explican con cariño. Pide: el cornetto de pistacho, la pastiera o la focaccia. Para el desayuno más rico de El Cotillo.",
      tags: ["bolleria"],
    },
  ],
};
