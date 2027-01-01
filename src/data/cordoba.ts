import type { Ciudad } from './tipos';

/*
 * Cafeterías de Córdoba, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (El Debate/La Voz de Córdoba, Girl on a Zebra), de Gemini con Google Maps y de búsquedas
 * en Google Maps; todo contrastado con la ficha de Google Maps (nota, dirección, pin, horario y temas de las
 * reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps
 */
export const cordoba: Ciudad = {
  id: "cordoba",
  nombre: "Córdoba",
  actualizado: "diciembre de 2026",
  centro: [37.8850,-4.7810],
  zoom: 14.2,
  bbox: { n: 37.94, s: 37.84, w: -4.86, e: -4.72 },
  cafes: [
    {
      id: "tueste", nombre: "Tueste Specialty Coffee", zona: "Judería", direccion: "C. Deanes, 12",
      precio: null, fuente: "web", ll: [37.8798605,-4.7812135], google: [4.8,294],
      instagram: "tuestecoffee",
      descripcion: "Microtostador en pleno casco histórico, con baristas encantadores. Pide: una cookie, que es la estrella, con un latte o un matcha. Va sobre todo de café para llevar, en vaso de cartón.",
      tags: ["especialidad","cookies","matcha"],
    },
    {
      id: "arabiga", nombre: "Arábiga", zona: "Axerquía", direccion: "C. Lucano, 15",
      precio: null, fuente: "web", ll: [37.8806131,-4.7749355], google: [4.9,667], marca: "Arábiga",
      instagram: "arabigacoffee",
      descripcion: "Pequeñita y de culto: el dueño te explica los granos y cómo prepara cada café. Pide: un flat white con una galleta. Hay poco sitio, así que también sirve para llevar; ojo al cierre de mediodía.",
      tags: ["especialidad","cookies"],
    },
    {
      id: "arabiga-express", nombre: "Arábiga Express", zona: "Judería", direccion: "C. Fernández Ruano, 21",
      precio: null, fuente: "web", ll: [37.8809068,-4.7834881], google: [4.8,231], marca: "Arábiga",
      instagram: "arabigacoffee",
      descripcion: "La hermana rápida de Arábiga, en la Judería. Pide: la cookie de chocolate con pistacho y un matcha o un capuchino; la repostería es casera. Algunos días cierra a las 14:00.",
      tags: ["especialidad","cookies","matcha"],
    },
    {
      id: "957-coffee", nombre: "957 Coffee", zona: "Centro", direccion: "Pl. Antonio Fernández Grilo",
      precio: [3], precioVisto: "enero de 2027", fuente: "web", ll: [37.885102,-4.7841358], google: [5.0,109],
      instagram: "957.coffee",
      descripcion: "Especialidad de la buena en una plaza del centro, para llevar o para quedarte un rato. Pide: lo que te recomiende el barista, un chai latte o un matcha. Sin parón a mediodía.",
      tags: ["especialidad","matcha"],
    },
    {
      id: "c-coffee", nombre: "C Coffee", zona: "Centro", direccion: "Calleja Afligidos, 2",
      precio: null, fuente: "web", ll: [37.8854226,-4.7766799], google: [4.6,396],
      instagram: "ccoffee.cordoba",
      descripcion: "La cafetería de moda: minimalista, tazas bonitas y presentación de foto. Pide: una tostada con un flat white o un matcha. Es pequeña, hay ruido y se hace cola; martes cierra.",
      tags: ["especialidad","matcha","insta","brunch"],
    },
    {
      id: "qahwa-nest", nombre: "Qahwa Nest", zona: "Centro", direccion: "C. Juan Valera, 3",
      precio: null, fuente: "web", ll: [37.8826654,-4.7794542], google: [4.9,402],
      descripcion: "Meriendas halal con presentación muy cuidada. Pide: un café turco con baklava, un waffle o un smoothie. Abre por la tarde hasta las 22:00, perfecto para quedar; miércoles cierra.",
      tags: ["insta"],
    },
    {
      id: "singular", nombre: "Singular", zona: "Ribera", direccion: "Rda. de Isasa, 4",
      precio: null, fuente: "web", ll: [37.8794775,-4.7758657], google: [4.8,1021],
      descripcion: "Desayunos junto al río, a pocos pasos de la Mezquita. Pide: la tosta de aguacate y salmón, el bowl de açaí o la tarta de manzana. Entre semana cierra a las 14:00; el finde, más tarde.",
      tags: ["brunch","especialidad"],
    },
    {
      id: "golden-stack", nombre: "The Golden Stack", zona: "Centro", direccion: "C. de Fr. Luis de Granada, 3",
      precio: null, fuente: "web", ll: [37.8885815,-4.7834192], google: [4.6,2180],
      instagram: "thegoldenstack",
      descripcion: "El templo de las tortitas de Córdoba, con toppings para aburrir. Pide: unas tortitas con sirope de arce o un bagel; hay opciones veganas y sin gluten. El finde abre sin parón.",
      tags: ["brunch","vegano","singluten","insta"],
    },
    {
      id: "la-cosecha", nombre: "La Cosecha", zona: "Centro", direccion: "C. Málaga, 1",
      precio: null, fuente: "web", ll: [37.8840589,-4.780237], google: [4.5,474],
      descripcion: "Café de origen y muchos dulces al lado de las Tendillas. Pide: un café de Colombia con un dulce o la tarta de queso con Lotus. Abre todos los días de 8:00 a 20:00, sin parón.",
      tags: ["especialidad","bolleria","tartaqueso"],
    },
    {
      id: "coffee-away", nombre: "Coffee Away", zona: "Vial Norte", direccion: "C. de los Tipógrafos, 2",
      precio: null, fuente: "web", ll: [37.8935024,-4.7802459], google: [4.3,1392],
      descripcion: "Batidos enormes y meriendas dulces cerca de las estaciones. Pide: un batido, el de Kit Kat o el de avellana, con algo dulce. Buen precio; el finde suele abrir solo por la tarde.",
      tags: ["iced"],
    },
    {
      id: "martina-cakes", nombre: "Martina Cakes", zona: "Centro", direccion: "Av. de Cervantes, 2",
      precio: null, fuente: "web", ll: [37.8871535,-4.7843956], google: [4.6,546],
      instagram: "martinacakes",
      descripcion: "Pastelería casera con decoración cuidada, para merendar con amigas. Pide: la tarta de zanahoria, un crep o un gofre. Se llena; abre sobre todo por las tardes, y lunes y martes cierra.",
      tags: ["insta"],
    },
    {
      id: "banana-coffee", nombre: "Banana Coffee", zona: "Ciudad Jardín", direccion: "C. Blvr. Hernán Ruiz, 9",
      precio: null, fuente: "web", ll: [37.8859162,-4.7900148], google: [4.7,349],
      descripcion: "Café de especialidad a un paso de la estación, con local bonito y terraza. Pide: un matcha, unas tortitas o el banana bread; también tostas y bowls. Para a mediodía y vuelve a las 16:00.",
      tags: ["especialidad","matcha","terraza","brunch"],
    },
    {
      id: "crema", nombre: "Crema, culto a la merienda", zona: "Centro", direccion: "C. Osario, 2",
      precio: null, fuente: "web", ll: [37.8888068,-4.7793157], google: [4.7,50],
      instagram: "ganasdecrema",
      descripcion: "Local nuevo y pequeño, cuidado al detalle y con un dueño majísimo. Pide: un brownie, la tarta de queso o los piononos; hay matcha. Lunes cierra y a mediodía hace un parón.",
      tags: ["tartaqueso","matcha","bolleria"],
    },
    {
      id: "la-hojuela", nombre: "La Hojuela", zona: "Centro", direccion: "Plaza del Dr. Emilio Luque, 3",
      precio: null, fuente: "web", ll: [37.8834919,-4.7815163], google: [4.5,434],
      descripcion: "Tostadas y dulces en una plaza tranquila, a precio de los de antes. Pide: un mollete o una tostada de buena mantequilla con zumo de naranja. Abre todos los días; domingos, solo mañana.",
      tags: ["bolleria","tranquilo"],
    },
    {
      id: "al-yazici", nombre: "Café Al Yazici", zona: "Axerquía", direccion: "C. Lucano, 12",
      precio: null, fuente: "web", ll: [37.8802792,-4.7750849], google: [4.9,548],
      descripcion: "Pequeño, con mucho encanto y desayuno turco de verdad. Pide: el desayuno turco para dos, un café turco con baklava o un smoothie. También dan comidas. Abre todos los días sin parón.",
      tags: ["brunch"],
    },
    {
      id: "krem", nombre: "Krem", zona: "Turruñuelos", direccion: "Av. de Turruñuelos, 1",
      precio: null, fuente: "web", ll: [37.8997268,-4.8021379], google: [4.7,163],
      descripcion: "Local nuevo, amplio y moderno, lejos de los turistas. Pide: una cookie caliente, la tarta tres leches o un crep. Abre todos los días, con parón a mediodía; no es de los más baratos.",
      tags: ["cookies","tranquilo"],
    },
    {
      id: "ana-ruz", nombre: "Ana Ruz", zona: "Centro", direccion: "C. Alfonso XIII, 22",
      precio: null, fuente: "web", ll: [37.8854167,-4.7788581], google: [4.8,261],
      instagram: "anaruz_pasteleria",
      descripcion: "Pastelería fina con café de especialidad y dulces que son obras de arte. Pide: el cinnamon roll, la tarta de queso o el pain au chocolat; hay matcha. El finde abre sin parón.",
      tags: ["canela","tartaqueso","matcha","especialidad","bolleria"],
    },
    {
      id: "amazonia", nombre: "Amazonia Açaí", zona: "Paseo de la Victoria", direccion: "P.º de la Victoria, 29",
      precio: null, fuente: "web", ll: [37.883962,-4.7844712], google: [4.8,417],
      descripcion: "Açaí con todos los toppings que quieras frente a los jardines. Pide: un bowl, una tapioca o el pan de queso; tienen opciones sin gluten. Abre todos los días hasta las 21:30.",
      tags: ["singluten"],
    },
    {
      id: "alma-acai", nombre: "Alma Açaí", zona: "Centro", direccion: "Av. del Gran Capitán, 25",
      precio: null, fuente: "web", ll: [37.8891049,-4.7829896], google: [4.4,106],
      descripcion: "Açaí, café y tostadas de masa madre en pleno Gran Capitán. Pide: un bowl con toppings o una tostada. Abre todos los días, también tarde; con mucha gente puede tardar.",
      tags: ["especialidad"],
    },
    {
      id: "decarmen", nombre: "DeCarmen", zona: "Noroeste", direccion: "C. Teresa de Calcuta, 18",
      precio: null, fuente: "web", ll: [37.8950092,-4.7973981], google: [4.6,299],
      descripcion: "Panadería con cafetería para merendar en condiciones. Pide: cualquier dulce de la vitrina, una empanada o una tostada con un café con leche. Abre todos los días hasta las 20:00, sin parón.",
      tags: ["bolleria"],
    },
    {
      id: "lyssa", nombre: "Lyssa Gastro", zona: "Santa Rosa", direccion: "C. Acera Fuente de la Salud, 25",
      precio: null, fuente: "web", ll: [37.9002505,-4.7725043], google: [4.7,79],
      descripcion: "Sitio nuevo y acogedor, con música bajita y buen ambiente. Pide: la tarta de queso con un café o una tostada; más tarde también es bar y hay croquetas y tortilla. Abre todos los días.",
      tags: ["tartaqueso","tranquilo"],
    },
    {
      id: "kaputt", nombre: "Kaputt", zona: "Centro", direccion: "C. del Doce de Octubre, 6",
      precio: null, fuente: "web", ll: [37.8893745,-4.7811406], google: [4.6,198],
      descripcion: "Desayuno sano, contundente y barato en pleno centro. Pide: una tosta a tu gusto, el yogur con muesli o un zumo natural. Solo por la mañana, hasta las 12:00; domingos cierra.",
      tags: ["brunch"],
    },
    {
      id: "la-boheme-cor", nombre: "La Bohême", zona: "Centro", direccion: "C. Diario de Córdoba, 11",
      precio: null, fuente: "web", ll: [37.8840969,-4.7763879], google: [4.6,360],
      horario: ["", "20:30-24:00", "10:00-16:00,20:30-24:00", "10:00-16:00,20:30-24:00", "10:00-16:00,20:30-24:00", "10:00-16:00,20:30-24:00", "10:00-16:00"],
      descripcion: "Precioso, con música y mucha opción vegana. Pide: la tarta de zanahoria, el hummus o la quesadilla. Para comer verde en Córdoba.",
      tags: ["vegano", "insta"],
    },
  ],
};
