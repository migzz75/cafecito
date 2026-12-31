import type { Ciudad } from './tipos';

/*
 * Alcalá de Henares: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const alcala: Ciudad = {
  id: "alcala",
  nombre: "Alcalá de Henares",
  actualizado: "diciembre de 2026",
  centro: [40.4915,-3.3516],
  zoom: 13.1,
  bbox: { n: 40.514, s: 40.467, w: -3.409, e: -3.319 },
  cafes: [
    {
      id: "refuge-alcala", nombre: "Refuge", zona: "Alcalá de Henares", direccion: "Pl. Santos Niños, 5",
      precio: null, fuente: "web", ll: [40.4809264,-3.3696361], google: [4.5,242],
      horario: ["8:30-13:00,16:00-19:30", "8:30-13:00,16:00-19:30", null, null, null, "9:00-13:00,16:00-19:30", null],
      descripcion: "Acogedor y de los de abrir el portátil. Pide: el rollo de canela o una cookie. Para estudiar o trabajar en el centro de Alcalá.",
      tags: ["especialidad", "canela", "cookies", "portatil"],
    },
    {
      id: "bartolo-store", nombre: "Bartolo Coffee Store", zona: "Centro", direccion: "C. Nebrija, 3",
      precio: null, fuente: "web", ll: [40.4845057,-3.3634648], google: [4.7,180],
      marca: "Bartolo",
      horario: ["8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "9:00-13:30,16:00-20:00", "9:00-13:30,16:00-20:00"],
      descripcion: "En pleno casco antiguo y con barista de los que enseñan. Pide: un café de filtro o el huevo poché. Para cafeteros en Alcalá.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "bartolo-cantina", nombre: "Bartolo Café Cantina", zona: "Alcalá de Henares", direccion: "Vía Complutense, 21",
      precio: [2.5], precioVisto: "septiembre de 2026", fuente: "web", ll: [40.4847,-3.3666434], google: [4.8,410],
      marca: "Bartolo",
      horario: ["8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", "8:30-14:00,16:00-20:00", "8:30-14:00,16:00-20:00"],
      descripcion: "El hermano con cocina de Bartolo. Pide: el sándwich de pastrami, un bagel o el bizcocho. Para un brunch con café de verdad.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "san-diego-alcala", nombre: "San Diego Irlandeses", zona: "Alcalá de Henares", direccion: "Pl. de los Irlandeses, 1",
      precio: null, fuente: "web", ll: [40.481321,-3.3668622], google: [4.7,316],
      horario: ["8:30-13:00,16:00-19:00", "8:30-13:00,16:00-19:00", null, "8:30-13:00,16:00-19:00", null, "10:00-13:00", ""],
      descripcion: "Pequeñita y acogedora. Pide: un bagel, una tostada o un bizcocho. Para el café entre clases.",
      tags: ["especialidad", "brunch", "bolleria"],
    },
    {
      id: "muyu", nombre: "Muyu", zona: "Alcalá de Henares", direccion: "Av. de Valladolid, 2",
      precio: null, fuente: "web", ll: [40.4853404,-3.3480587], google: [4.9,61],
      horario: ["8:30-18:30", "8:30-18:30", null, "8:30-18:30", null, "9:00-14:00", "9:00-14:00"],
      descripcion: "Minimalista y con muy buen ambiente. Pide: la tostada de masa madre con salmón o un matcha de coco. Para estar a gusto.",
      tags: ["especialidad", "matcha", "brunch"],
    },
    {
      id: "canel-rolls", nombre: "Canel Rolls", zona: "Alcalá de Henares", direccion: "A2",
      precio: null, fuente: "web", ll: [40.5019807,-3.3335882], google: [4.9,134],
      horario: ["9:00-22:00", "9:00-22:00", null, null, null, "9:00-22:00", "9:00-22:00"],
      descripcion: "Nuevo y volcado en los rollos de canela. Pide: el clásico, el de pistacho o el de caramelo salado. Para el antojo de la tarde.",
      tags: ["canela", "bolleria"],
    },
    {
      id: "araninfa", nombre: "Araninfa's", zona: "Alcalá de Henares", direccion: "C. Libreros, 38",
      precio: null, fuente: "web", ll: [40.4842367,-3.3619156], google: [4.6,152],
      instagram: "araninfas",
      horario: ["8:00-13:30,15:30-20:30", "8:00-13:30,15:30-20:30", null, "8:00-13:30,15:30-20:30", null, "8:30-14:00,15:30-20:30", "8:30-14:00,15:30-20:30"],
      descripcion: "Terraza para el paseo temprano por Alcalá. Pide: una porción de tarta con té blanco. Para la merienda de clásico; las tartas se pagan.",
      tags: ["bolleria", "terraza"],
    },
    {
      id: "bartolo-postigo", nombre: "Bartolo Postigo", zona: "Alcalá de Henares", direccion: "C. Postigo, 1-3",
      precio: null, fuente: "web", ll: [40.4793243,-3.3709382], google: [4.9,136],
      marca: "Bartolo",
      horario: ["8:30-13:30,16:00-20:00", "8:30-13:30,16:00-20:00", null, null, null, "9:00-14:00,16:00-20:00", "9:00-14:00,16:00-20:00"],
      descripcion: "El tercer Bartolo, sitio de confianza de medio Alcalá. Pide: los benedictinos, el pastrami o el bizcocho de zanahoria. Para el brunch del finde.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "pastry-shop", nombre: "Pastry Shop", zona: "Alcalá de Henares", direccion: "C. de Fausto Elhuyar, 6",
      precio: null, fuente: "web", ll: [40.4827035,-3.3938355], google: [4.7,384],
      horario: ["8:00-13:00,16:00-20:00", "8:00-13:00,16:00-20:00", "8:00-13:00,16:00-20:00", "8:00-13:00,16:00-20:00", "8:00-13:00,16:00-20:00", "8:00-13:00,16:00-20:00", "9:00-13:00"],
      descripcion: "Genial y tranquilo, con New York rolls de escándalo. Pide: el de pistacho, el de Lotus o el golfeado. Para la tarde de azúcar.",
      tags: ["bolleria", "tranquilo", "insta"],
    },
  ],
};
