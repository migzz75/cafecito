import type { Ciudad } from './tipos';

/*
 * Cafeterías de Palma, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Mallorca.com «cafés y bares», Iberostar «brunch en Mallorca», Mallorcard, My Path in the
 * World, Wanderlog) y de búsquedas por zona en Google Maps; todo contrastado con la ficha de Google Maps (nota,
 * dirección, pin, horario y temas de las reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const palma: Ciudad = {
  id: "palma",
  nombre: "Palma",
  actualizado: "diciembre de 2026",
  centro: [39.5725,2.6480],
  zoom: 14.6,
  bbox: { n: 39.61, s: 39.54, w: 2.60, e: 2.70 },
  cafes: [
    {
      id: "mistral", nombre: "Mistral Coffee House", zona: "Centro", direccion: "Plaça de Weyler, A2",
      precio: null, fuente: "web", ll: [39.5717407,2.6498593], google: [4.5,1033],
      descripcion: "Los primeros tostadores de especialidad de Mallorca. Pide: tostadas en masa madre, la de halloumi, banana bread o un cold brew; hay leche de avena y sin gluten. Abre todos los días.",
      tags: ["especialidad","brunch","iced","avena","singluten"],
    },
    {
      id: "noti", nombre: "Noti Specialty Coffee", zona: "Centro", direccion: "C. de Josep Tous i Ferrer, 2",
      precio: null, fuente: "web", ll: [39.5730219,2.6528221], google: [4.8,1226],
      descripcion: "Tuestan en Mallorca y sirven solo orígenes únicos. Pide: huevos benedictinos, banana bread o la tarta de queso con pistacho, con un flat white. Cierra los domingos; hasta las 15:30.",
      tags: ["especialidad","brunch","tartaqueso"],
    },
    {
      id: "nano-coffee-lab", nombre: "Nano Coffee Lab", zona: "Centro", direccion: "C. de Can Asprer, 2",
      precio: null, fuente: "web", ll: [39.5714253,2.6461824], google: [4.7,778],
      descripcion: "Especialidad pura con opciones veganas. Pide: un flat white o un cold brew con algo de hojaldre; hay bebida de avena. Solo mañanas; cierra los domingos.",
      tags: ["especialidad","vegano","avena","iced"],
    },
    {
      id: "acco", nombre: "Acco Speciality Coffee", zona: "Centro", direccion: "C. de l'Argenteria, 6a",
      precio: null, fuente: "web", ll: [39.5701248,2.6513836], google: [4.9,339],
      descripcion: "Baristas de nivel y latte art. Pide: un espresso o un flat white con banana bread. Ojo: horario corto, abre pocos días a la semana; mira la ficha antes de ir.",
      tags: ["especialidad"],
    },
    {
      id: "surry-hills", nombre: "Surry Hills", zona: "Centro", direccion: "C. del Carme, 12",
      precio: null, fuente: "web", ll: [39.5742445,2.6503962], google: [4.8,1567],
      descripcion: "Brunch de inspiración australiana con café de especialidad. Pide: el sándwich reuben, avocado toast o el cinnamon roll, con un flat white. Abre todos los días; finde, hasta las 14:00.",
      tags: ["brunch","especialidad","canela"],
    },
    {
      id: "riutort", nombre: "Cafè Riutort", zona: "Centro", direccion: "C. del Carme, 25",
      precio: null, fuente: "web", ll: [39.5740368,2.6498703], google: [4.7,950],
      descripcion: "Desayunos de tostadas con producto mallorquín. Pide: una tostada (con sobrasada o crema de cacahuete), un llonguet o granola. Hay gente con portátil. Cierra los domingos.",
      tags: ["brunch","portatil"],
    },
    {
      id: "ca-na-sissy", nombre: "Ca Na Sissy", zona: "Centro", direccion: "C. del Sant Esperit, 6",
      precio: null, fuente: "web", ll: [39.5720728,2.6530287], google: [5.0,786],
      descripcion: "Café y brunch con producto local y buen ambiente. Pide: huevos benedictinos, tortitas o un croque con limonada. Cierra los lunes.",
      tags: ["brunch"],
    },
    {
      id: "yolk-co", nombre: "Yolk&co", zona: "Centro", direccion: "Plaça Alexandre Jaume, 2",
      precio: null, fuente: "web", ll: [39.5723409,2.6551688], google: [4.8,206],
      descripcion: "Brunch en el centro. Pide: una tostada, waffles, tacos de desayuno o granola con zumo de naranja. Abre todos los días hasta las 16:00.",
      tags: ["brunch"],
    },
    {
      id: "brunchit-palma", nombre: "Brunchit", zona: "Centro", direccion: "Plaza Capellers, 2",
      precio: null, fuente: "web", ll: [39.5711693,2.6524401], google: [4.6,2943],
      descripcion: "Brunch muy de Instagram, con mucho vegano. Pide: pancakes, un açaí bowl o un matcha. Suele haber cola.",
      tags: ["brunch","insta","vegano","matcha"],
    },
    {
      id: "la-molienda", nombre: "La Molienda", zona: "Centro", direccion: "C. del Bisbe Campins, 11",
      precio: null, fuente: "web", ll: [39.575,2.6458333], google: [4.3,1986],
      descripcion: "Café ecológico de aire hipster. Pide: tostada de aguacate con huevo pochado, gachas o pa amb oli; hay sin gluten. Abre todos los días.",
      tags: ["brunch","singluten"],
    },
    {
      id: "tiny-coffee", nombre: "Tiny Coffee", zona: "Centro", direccion: "C. de Santa Magdalena, 3",
      precio: null, fuente: "web", ll: [39.5734916,2.649105], google: [5.0,52],
      descripcion: "Pequeño y de especialidad. Pide: el roll de canela, una focaccia o un chai. Cierra los viernes.",
      tags: ["especialidad","canela"],
    },
    {
      id: "menut", nombre: "Menut Cafè", zona: "Centro", direccion: "Pg. de Mallorca, 14",
      precio: null, fuente: "web", ll: [39.5727266,2.6424533], google: [4.5,264],
      descripcion: "Especialidad y brunch de día; por la noche, hamburguesas y vino. Pide: un matcha, un latte o un smoothie. Cierra los domingos.",
      tags: ["especialidad","matcha"],
    },
    {
      id: "origenes", nombre: "Orígenes", zona: "Santa Catalina", direccion: "C. de Rossiñol, 12",
      precio: null, fuente: "web", ll: [39.5723615,2.6347576], google: [4.9,398],
      descripcion: "Especialidad con mucho ambiente y amigo de los perros. Pide: un latte con pancakes o una tostada en masa madre. Abre todos los días de 8:00 a 18:00.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "sama", nombre: "SAMA", zona: "Santa Catalina", direccion: "C. de la Fàbrica, 33",
      precio: null, fuente: "web", ll: [39.5724362,2.6381058], google: [4.7,142],
      descripcion: "Especialidad y matcha en Santa Catalina. Pide: un capuchino o un matcha con leche vegetal. Cierra lunes y martes.",
      tags: ["especialidad","matcha","vegano"],
    },
    {
      id: "arca", nombre: "ARCA", zona: "Ponent", direccion: "Plaça de Barcelona, 2",
      precio: null, fuente: "web", ll: [39.5793741,2.6394582], google: [4.9,138],
      instagram: "arcamallorca",
      descripcion: "Brunch con música e incienso. Pide: una tostada en masa madre, el sándwich de pastrami o un matcha. Horario corto: solo martes y fines de semana por la mañana.",
      tags: ["brunch","especialidad","matcha"],
    },
  ],
};
