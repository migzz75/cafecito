import type { Ciudad } from './tipos';

/*
 * Cafeterías de León, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Salir.com, Wanderlog), de Gemini con Google Maps y de búsquedas en Google Maps; todo contrastado
 * con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps
 */
export const leon: Ciudad = {
  id: "leon",
  nombre: "León",
  actualizado: "diciembre de 2026",
  centro: [42.5985, -5.571],
  zoom: 14.2,
  bbox: { n: 42.64, s: 42.55, w: -5.63, e: -5.52 },
  cafes: [
    {
      id: "luma", nombre: "LU·MA Coffee Lab", zona: "Centro", direccion: "C. Ramón y Cajal, 3",
      precio: null, fuente: "web", ll: [42.5988709,-5.5718796], google: [4.7,37],
      descripcion: "Tostador nuevo y coqueto con solo cuatro mesas en pleno centro. Pide: un espresso recién tostado o un chai latte con rollo de canela o banana bread. Abre todos los días, con parón a mediodía.",
      tags: ["especialidad","canela"],
    },
    {
      id: "bohne", nombre: "Bohne Kaffee", zona: "Centro", direccion: "C. Lope de Vega, 4",
      precio: null, fuente: "web", ll: [42.5993085,-5.5732827], google: [4.8,47],
      instagram: "bohnekaffee_",
      descripcion: "Pequeño éxito reciente, con café cuidado y tapa a la leonesa. Pide: una tosta de aguacate, el brownie o un matcha. Entre semana abre también por la tarde; sábados y domingos cierra.",
      tags: ["especialidad","matcha"],
    },
    {
      id: "nativos", nombre: "Nativos", zona: "Mariano Andrés", direccion: "Av. de Mariano Andrés, 17",
      precio: null, fuente: "web", ll: [42.6059809,-5.5734448], google: [4.9,100],
      descripcion: "De los mejor valorados de León, fuera del centro y con mucho cariño en la presentación. Pide: una tostada de salmón o algo de pistacho para merendar. No publica el horario en Maps: míralo antes.",
      tags: ["brunch"],
    },
    {
      id: "funky", nombre: "Funky Coffee", zona: "Catedral", direccion: "Pl. de Puerta Obispo, 14",
      precio: null, fuente: "web", ll: [42.5987578,-5.5657822], google: [4.7,238],
      instagram: "funkycoffeeleon",
      descripcion: "Especialidad al lado de la Catedral, con ambiente tranquilo. Pide: la tarta de zanahoria, un cachito o un matcha. Para a mediodía; miércoles cierra.",
      tags: ["especialidad","matcha","tranquilo"],
    },
    {
      id: "nirmata", nombre: "Nirmata", zona: "Centro", direccion: "C. Julio del Campo, 18",
      precio: null, fuente: "web", ll: [42.599731,-5.5752765], google: [4.7,146],
      instagram: "nirmatacoffee",
      descripcion: "Café de especialidad con buen ambiente y tapa incluida, que para eso es León. Pide: un latte con el bizcocho de la casa. Para a mediodía; sábados, solo mañana, y domingos cierra.",
      tags: ["especialidad"],
    },
    {
      id: "gusa", nombre: "Gusa Coffee & Brunch", zona: "Centro", direccion: "C. Joaquina de Vedruna, 8",
      precio: null, fuente: "web", ll: [42.5993852,-5.5741037], google: [4.7,310],
      descripcion: "El brunch de León, con guiños de la tierra. Pide: los pancakes, los huevos benedictinos o una tosta de cecina. Entre semana cierra a las 16:00; domingos, a las 14:00, y lunes no abre.",
      tags: ["brunch"],
    },
    {
      id: "uno-dieciseis", nombre: "1:16 Coffee", zona: "San Marcos", direccion: "Gran Vía de San Marcos, 24",
      precio: null, fuente: "web", ll: [42.6004027,-5.577796], google: [5.0,38],
      instagram: "116coffee",
      descripcion: "Proyecto pequeño para cafeteros de verdad, con cafés de medio mundo. Pide: déjate aconsejar por Mario, el barista, y prueba un espresso. Para a mediodía; sábados, solo mañana, y domingos cierra.",
      tags: ["especialidad"],
    },
    {
      id: "kokoro", nombre: "Kokoro", zona: "Padre Isla", direccion: "Av. del Padre Isla, 43",
      precio: null, fuente: "web", ll: [42.602327,-5.5756747], google: [4.4,256],
      descripcion: "Bonita, luminosa y con mucho ambiente, frente a la estación de FEVE. Pide: la tostada francesa de brioche, una cookie o un matcha; tienen latte de tiramisú. Abre todos los días hasta las 15:00.",
      tags: ["especialidad","brunch","cookies","matcha"],
    },
    {
      id: "le-matin", nombre: "Le Matin", zona: "El Ejido", direccion: "C. Marqueses de San Isidro, 17",
      precio: null, fuente: "web", ll: [42.589311,-5.5724767], google: [4.6,145],
      descripcion: "Brunch de barrio al sur de la ciudad, con mesas para quedarse. Pide: una tosta de salmón y aguacate o el muffin inglés con bacon. Sobre todo de mañanas.",
      tags: ["brunch"],
    },
    {
      id: "la-bonita", nombre: "La Bonita", zona: "San Claudio", direccion: "Av. Real, 90",
      precio: null, fuente: "web", ll: [42.5942188,-5.559999], google: [4.5,2419],
      instagram: "labonita_leon",
      descripcion: "Decoración muy cuidada, brunch y terraza; de tarde y noche tira más a tapas. Pide: una tosta de cecina o unas tortitas para merendar. El finde cierra a las 15:00.",
      tags: ["brunch","insta","terraza"],
    },
    {
      id: "ney", nombre: "Ney", zona: "Ordoño II", direccion: "Av. Ordoño II, 32",
      precio: null, fuente: "web", ll: [42.5966382,-5.5772848], google: [4.8,171],
      instagram: "ney_cafeteria_reposteria",
      descripcion: "El paraíso de la galleta en plena Ordoño. Pide: una cookie (la de pistacho o la de Oreo), el roll de canela, un crep o un matcha. Abre todos los días, con parón a mediodía.",
      tags: ["cookies","canela","matcha"],
    },
    {
      id: "cannella-y-miga", nombre: "Cannella y Miga", zona: "Barrio Húmedo", direccion: "C. de la Misericordia, 10",
      precio: null, fuente: "web", ll: [42.5962052,-5.5673202], google: [5.0,272],
      descripcion: "Obrador venezolano pequeño, bonito y con nota perfecta. Pide: un cachito, un golfeado o el cinnamon roll. Entre semana, solo mañana; algún día abre también por la noche. Martes cierra.",
      tags: ["canela","bolleria"],
    },
    {
      id: "panxulinas", nombre: "Panxulinas", zona: "Centro", direccion: "C. Joaquina de Vedruna, 6",
      precio: null, fuente: "web", ll: [42.5992372,-5.5738083], google: [4.8,194],
      descripcion: "Tartas de queso en todas las versiones, también en mini, con cafetería y tapa. Pide: una mini de Oreo o el sabor raro del día. Suele cerrar pronto y el finde no abre: míralo antes.",
      tags: ["tartaqueso"],
    },
    {
      id: "cafeteate", nombre: "CAFEteaTE", zona: "Centro", direccion: "C. Julio del Campo, 12",
      precio: null, fuente: "web", ll: [42.5998658,-5.5748851], google: [4.7,536],
      descripcion: "El café con tapa generosa que todo el mundo te va a recomendar. Pide: un café y acepta la tapa de cecina, tortilla o yogur; también hay tostas y dulces. Domingos cierra.",
      tags: ["bolleria"],
    },
    {
      id: "culture-coffee", nombre: "Culture Coffee", zona: "Centro", direccion: "C. de la Guardia Civil, 4",
      precio: null, fuente: "web", ll: [42.5965387,-5.5755139], google: [4.7,636],
      horario: ["9:30-13:30,17:00-20:00", "9:30-13:30,17:00-20:00", "9:30-13:30,17:00-20:00", "9:30-13:30,17:00-20:00", "9:30-13:30,17:00-20:00", "10:00-14:00,17:00-20:00", ""],
      descripcion: "Rincón pequeño y acogedor con el café más alabado de León. Pide: un flat white con bizcocho o una infusión. Para la pausa cafetera del centro.",
      tags: ["especialidad", "tranquilo"],
    },
    {
      id: "pangea-leon", nombre: "Pangea", zona: "Centro", direccion: "Pl. de S. Marcelo, 15",
      precio: [3.2], precioVisto: "enero de 2027", fuente: "web", ll: [42.5972506,-5.570459], google: [4.7,771],
      horario: ["9:30-16:00", "9:30-16:00", "9:30-16:00", "9:30-16:00", "9:30-16:00", "9:30-16:00", "9:30-16:00"],
      descripcion: "Brunch espectacular en plena plaza de San Marcelo. Pide: los benedictinos con cecina o algo de pistacho. Para el desayuno leonés del siglo XXI.",
      tags: ["brunch", "bolleria", "insta"],
    },
    {
      id: "drop-leon", nombre: "Drop Coffee Club", zona: "Centro", direccion: "C. la Rúa, 49",
      precio: null, fuente: "web", ll: [42.5956835,-5.5695563], google: [4.6,108],
      horario: [null, "9:30-14:00", null, null, null, null, null],
      descripcion: "Bollería salada y dulce de la que se recuerda. Pide: el cruasán de pistacho y mascarpone con café de calidad. Para el nuevo desayuno de León.",
      tags: ["especialidad", "bolleria"],
    },
    {
      id: "londra-21", nombre: "Londra 21", zona: "Centro", direccion: "C. Ramiro Valbuena, 6",
      precio: null, fuente: "web", ll: [42.6007801,-5.5751136], google: [4.4,192],
      horario: ["", "9:30-16:00", "9:30-16:00", "9:30-16:00", "9:30-16:00", "9:30-16:00", ""],
      descripcion: "Tremendamente acogedora y cuidada al detalle. Pide: el roll de canela o los benedictinos. Para el brunch británico de León.",
      tags: ["canela", "brunch", "insta"],
    },
  ],
};
