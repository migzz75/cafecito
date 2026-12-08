import type { Ciudad } from './tipos';

/*
 * Cafeterías de Donostia-San Sebastián, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (My Coffee Guide, Gozatu!, Basque Country Like a Local, Sisters and the City, Meriendas de Pasión,
 * Mes Prestiges, Lonely Planet) y de dos consultas a Gemini; todo contrastado con la ficha de Google Maps
 * (nota, dirección, pin y reseñas) en diciembre de 2026. Lo que Gemini decía y las fichas desmentían, fuera.
 * google: [nota, número de reseñas] · instagram: cuenta oficial comprobada (diciembre de 2026)
 */
export const donostia: Ciudad = {
  id: "donostia",
  nombre: "Donostia",
  actualizado: "diciembre de 2026",
  centro: [43.3195,-1.9820],
  zoom: 13.8,
  bbox: { n: 43.345, s: 43.285, w: -2.04, e: -1.93 },
  cafes: [
    {
      id: "simona", nombre: "Simona Specialty Coffee Club", zona: "Gros", direccion: "Ramón María Lili Pasealekua, 2",
      precio: null, fuente: "web", ll: [43.3234269,-1.9789495], google: [4.5,1442],
      instagram: "simonacoffeeclub", marca: "Simona",
      descripcion: "El referente de especialidad en Gros, junto al Urumea, con zona para portátil y avena sin pagar más. Pide: huevos turcos o su cinnamon roll. Para currar o el brunch; no reservan y la cocina cierra a las 15:00.",
      tags: ["especialidad","avena","brunch","canela","portatil","insta","bolleria"],
    },
    {
      id: "patio-simona", nombre: "El Patio de Simona", zona: "Parte Vieja", direccion: "Ijentea Kalea, 4",
      precio: null, fuente: "web", ll: [43.3219585,-1.9861132], google: [4.5,230],
      marca: "Simona",
      descripcion: "El Simona de la Parte Vieja, frente al puerto. Pide: el sándwich Simona o unos benedictinos, y échale un ojo a su vitrina de dulces. Para un brunch en lo Viejo; algo caro, como casi todo el brunch de Donosti.",
      tags: ["especialidad","brunch","bolleria","canela","matcha"],
    },
    {
      id: "colors-sakona", nombre: "Colors Coffee by Sakona", zona: "Parte Vieja", direccion: "Narrika Kalea, 1",
      precio: null, fuente: "web", ll: [43.3226768,-1.9840337], google: [4.7,180],
      instagram: "sakona_coffee",
      descripcion: "La barra de Sakona, los tostadores de referencia en Donosti, en plena Parte Vieja. Pide: un espresso o un filtro de origen único. Para el café de verdad entre paseo y paseo por lo Viejo.",
      tags: ["especialidad"],
    },
    {
      id: "oldtown", nombre: "Old Town Coffee", zona: "Centro", direccion: "Reyes Católicos Kalea, 9",
      precio: null, fuente: "web", ll: [43.3153205,-1.980453], google: [4.5,2526],
      instagram: "oldtowncoffeeroasters",
      descripcion: "Los tostadores de la ciudad: su café sale en muchas otras cafeterías. Terraza junto al Buen Pastor. Pide: la tostada de aguacate, para algunos la mejor de Donosti. Para desayunar bien; no reservan.",
      tags: ["especialidad","terraza","brunch"],
    },
    {
      id: "roke", nombre: "Roke Coffee", zona: "Gros", direccion: "San Francisco Kalea, 49",
      precio: null, fuente: "web", ll: [43.3257443,-1.9715033], google: [4.5,207],
      descripcion: "Desayunos creativos de chef y café de especialidad en Gros. Pide: el corderito en brioche o la focaccia con tomate. Para un desayuno que no sea el de siempre.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "rompehuevos", nombre: "Rompe Huevos", zona: "Centro", direccion: "San Martzial Kalea, 39",
      precio: null, fuente: "web", ll: [43.3179289,-1.9842332], google: [4.8,533],
      instagram: "rompehuev0s",
      descripcion: "Huevos de caserío en mil versiones, rollo japonés tranquilo y cafés de especialidad de Perú. Pide: la trucha con huevo frito en brioche. Para el hamaiketako; suele haber cola.",
      tags: ["especialidad","brunch","tranquilo"],
    },
    {
      id: "driper", nombre: "Driper", zona: "Gros", direccion: "Kolon Pasealekua, 12",
      precio: null, fuente: "web", ll: [43.3230002,-1.9768042], google: [4.8,510],
      instagram: "driper__",
      descripcion: "Especialidad de la buena en Gros: espresso, filtros, cold brew y cafés de procesos raros, con brunch de nivel. Pide: un V60 o un cold brew. Para el brunch; ojo, cierra a las 15:00 y no reservan.",
      tags: ["especialidad","iced","brunch"],
    },
    {
      id: "somos", nombre: "Somos Coffee & Bakery", zona: "Antiguo", direccion: "Antonio Gaztañeta Kalea, 4",
      precio: null, fuente: "web", ll: [43.310933,-2.0079871], google: [4.7,764],
      descripcion: "Especialidad, brunch y obrador propio en el Antiguo, con terracita y pet friendly. Pide: sus cookies de chocolate blanco o negro. Para desayunar o merendar por la zona de Ondarreta.",
      tags: ["especialidad","brunch","cookies","bolleria","terraza"],
    },
    {
      id: "vincents", nombre: "Vincent’s Café", zona: "Parte Vieja", direccion: "San Bizente Kalea, 7",
      precio: null, fuente: "web", ll: [43.3243259,-1.9839746], google: [4.5,1734],
      descripcion: "Especialidad en plena Parte Vieja con bollería que parece de boulangerie francesa y tostadas sin gluten. Pide: la napolitana de chocolate o un alfajor. Para escaparte un rato del lío de los pintxos.",
      tags: ["especialidad","bolleria","singluten"],
    },
    {
      id: "delices-maiatza", nombre: "Délices Maiatza", zona: "Amara", direccion: "Estella Lizarra, 5",
      precio: null, fuente: "web", ll: [43.3143037,-1.9840937], google: [4.7,825],
      instagram: "delicesmaiatza",
      descripcion: "Especialidad, obrador casero y comida healthy en Amara. Pide: un croissant o un trozo de tarta. Para un brunch tranqui fuera del centro.",
      tags: ["especialidad","bolleria","brunch","tranquilo"],
    },
    {
      id: "alabama", nombre: "Alabama Café", zona: "Gros", direccion: "San Frantzisko Kalea, 45",
      precio: null, fuente: "web", ll: [43.325495,-1.971718], google: [4.5,926],
      descripcion: "Desayunos slow food en Gros con pan casero, bowls originales y muchos zumos, cerca de la Zurriola. Pide: el bowl de açaí o el dragon bowl. Para desayunar cerca de la playa; ojo, el local es pequeño.",
      tags: ["brunch","terraza"],
    },
    {
      id: "kohtao", nombre: "Koh Tao", zona: "Centro", direccion: "Bengoetxea Kalea, 2",
      precio: null, fuente: "web", ll: [43.3219793,-1.9815764], google: [4.3,1483],
      descripcion: "Lejos del lío turístico, con una planta de arriba de rollo urbano para leer o trabajar. Pide: un matcha con algo dulce. Para currar con portátil o una pausa tranqui.",
      tags: ["matcha","portatil","tranquilo","terraza"],
    },
    {
      id: "motx", nombre: "Motx Coffee", zona: "Parte Vieja", direccion: "San Jerónimo Kalea, 14",
      precio: null, fuente: "web", ll: [43.3229969,-1.9852295], google: [4.7,559],
      marca: "Motx",
      descripcion: "Especialidad en la calle San Jerónimo, en plena Parte Vieja. Pide: un flat white con avena, que convence hasta a quien no es de avena. Para un café rápido en lo Viejo.",
      tags: ["especialidad","avena"],
    },
    {
      id: "motx-gros", nombre: "Motx Coffee × Gros", zona: "Gros", direccion: "Usandizaga Kalea, 21",
      precio: null, fuente: "web", ll: [43.3240886,-1.9763662], google: [4.7,104],
      marca: "Motx",
      descripcion: "El Motx de Gros, con la misma especialidad que el de lo Viejo. Pide: un flat white con avena. Para el café de barrio en Gros.",
      tags: ["especialidad","avena"],
    },
    {
      id: "groutxo", nombre: "Groutxo Café", zona: "Antiguo", direccion: "Maule Kalea, 4",
      precio: null, fuente: "web", ll: [43.3122885,-2.0089256], google: [4.8,118],
      descripcion: "Cafetería acogedora del Antiguo, con café muy bueno y dog friendly. Pide: la tostada Groutxo o la de aguacate. Para desayunar o merendar con calma.",
      tags: ["especialidad","tranquilo"],
    },
    {
      id: "pistacho", nombre: "Pistacho Coffee Brunch", zona: "Gros", direccion: "Zabaleta Kalea, 57",
      precio: null, fuente: "web", ll: [43.3256608,-1.9728371], google: [4.6,343],
      instagram: "pistacho_coffee_brunch_gros",
      descripcion: "Brunch en Gros para gente que se toma el café en serio. Pide: un plato de brunch con su café. Para el plan de finde con amigos.",
      tags: ["brunch"],
    },
    {
      id: "issla", nombre: "La Issla", zona: "Centro", direccion: "Manterola Kalea, 11",
      precio: null, fuente: "web", ll: [43.3163643,-1.9843653], google: [4.4,795],
      instagram: "la_issla",
      descripcion: "Smoothies, bowls y tostadas en el Centro, abierto todos los días de 7:30 a 19:00 y pet friendly. Pide: una tostada de salmón o de ibérico. Para desayunar a la hora que sea.",
      tags: ["brunch"],
    },
    {
      id: "bb", nombre: "BB Specialty Coffee", zona: "Antiguo", direccion: "Tolosa Hiribidea, 25",
      precio: null, fuente: "web", ll: [43.3114558,-2.0081524], google: [4.4,883],
      descripcion: "Especialidad y desayunos healthy con producto local, con opciones veganas. Pide: el porridge o su cinnamon roll, que en las reseñas llaman increíble. Para desayunar sano; el local es pequeño.",
      tags: ["especialidad","brunch","vegano","canela"],
    },
    {
      id: "urgull", nombre: "Urgull Kafe", zona: "Parte Vieja", direccion: "Aldamar Kalea, 22",
      precio: null, fuente: "web", ll: [43.3242054,-1.9827346], google: [4.8,315],
      descripcion: "Una Gaggia mítica, decoración bonita y ambiente tranquilo en el borde de la Parte Vieja. Pide: una tostada o el bowl de yogur con granola. Para desayunar con calma.",
      tags: ["brunch","tranquilo"],
    },
    {
      id: "petit", nombre: "Petit Café", zona: "Gros", direccion: "Segundo Izpizua Kalea, 9",
      precio: null, fuente: "web", ll: [43.3254467,-1.9718152], google: [4.9,185],
      descripcion: "Pequeñito, acogedor y llevado por sus dueños, con especialidad bien hecha cerca de la playa. Pide: un flat white y el sándwich de jamón y queso. Para un café rico, aquí o para llevar.",
      tags: ["especialidad","tranquilo"],
    },
    {
      id: "carai", nombre: "Carai", zona: "Centro", direccion: "Garibai Kalea, 6",
      precio: null, fuente: "web", ll: [43.3214578,-1.9840816], google: [4.5,726],
      instagram: "caraislowbakery",
      descripcion: "Slow bakery en el Centro: café, brunch y repostería. Pide: el bikini de la casa o un chai latte. Para un brunch céntrico; no reservan mesa.",
      tags: ["especialidad","brunch","bolleria"],
    },
    {
      id: "xauen", nombre: "Xauen Café", zona: "Centro", direccion: "Plaza del Buen Pastor, 4",
      precio: null, fuente: "web", ll: [43.3170358,-1.982375], google: [4.8,751],
      instagram: "xauencafe",
      descripcion: "Mini local de rollo urbano frente al Buen Pastor, con especialidad y una carta muy variada. Pide: los huevos turcos o un bowl de granola. Para un brunch bonito; algo caro.",
      tags: ["especialidad","brunch","insta"],
    },
    {
      id: "satori", nombre: "Satori Koffee", zona: "Parte Vieja", direccion: "Fermin Calbeton Kalea, 36",
      precio: null, fuente: "web", ll: [43.3231303,-1.9853889], google: [4.8,68],
      descripcion: "Un templo del café en la Parte Vieja, con referencias que casi no hay en otros sitios. Pide: lo que te recomiende el barista. Para los muy cafeteros; mejor para llevar, hay poco sitio.",
      tags: ["especialidad"],
    },
    {
      id: "meyvi", nombre: "MEYVI Café & Pasteles", zona: "Ategorrieta", direccion: "Ategorrieta Hiribidea, 35",
      precio: null, fuente: "web", ll: [43.3223037,-1.967458], google: [4.6,454],
      descripcion: "Obrador y cafetería con terraza: tostadas, galletas, tartas, quiche y pan recién hecho. Pide: un croissant o su cinnamon roll. Para desayunar con calma; hay tarta sin gluten.",
      tags: ["bolleria","canela","cookies","terraza","singluten"],
    },
    {
      id: "enxalao", nombre: "Enxalao", zona: "Gros", direccion: "Ramón y Cajal Kalea, 3",
      precio: null, fuente: "web", ll: [43.3246288,-1.9757557], google: [4.4,922],
      instagram: "enxalao",
      descripcion: "Brunch, bowls y especialidad en Gros, con mucho vegano y healthy y wifi rápido. Pide: un bowl con un café. Para currar con portátil o comer ligero; abre de 9:00 a 20:00.",
      tags: ["especialidad","brunch","vegano","portatil"],
    },
    {
      id: "concha", nombre: "Café de La Concha", zona: "La Concha", direccion: "Kontxa Pasealekua, s/n",
      precio: null, fuente: "web", ll: [43.3156828,-1.9885929], google: [3.8,4167],
      descripcion: "El clásico con las mejores vistas de la bahía, en pleno paseo de La Concha. Pide: un café con leche en la terraza. Para enseñar Donosti a quien venga de fuera; ojo, la carta es algo cara.",
      tags: ["clasico","terraza","insta"],
    },
  ],
};
