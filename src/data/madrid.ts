import type { Ciudad } from './tipos';

/*
 * Cafeterías de Madrid, elegidas por encaje con la app (gente joven), no solo por nota.
 * PRIMERA TANDA: distrito Centro (Malasaña, Conde Duque, Chueca, Salesas, Lavapiés, La Latina, Las Letras, Sol).
 * Faltan Chamberí, Salamanca, Arganzuela y demás barrios (siguientes tandas).
 * Candidatas de guías (Madrid Secreto, Trendencias, Devour Tours, IFEMA, Time Out y otras búsquedas web)
 * y de búsquedas por zona en Google Maps; todo contrastado con la ficha de Google Maps
 * (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026. Sin Gemini en esta tanda.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const madrid: Ciudad = {
  id: "madrid",
  nombre: "Madrid",
  actualizado: "diciembre de 2026",
  centro: [40.418,-3.703],
  zoom: 13.8,
  bbox: { n: 40.56, s: 40.31, w: -3.84, e: -3.52 },
  cafes: [
    {
      id: "toma-cafe", nombre: "Toma Café", zona: "Malasaña", direccion: "C. de la Palma, 49",
      precio: null, fuente: "web", ll: [40.4264615,-3.7059434], google: [4.4,3574],
      descripcion: "Pionera de la especialidad en Malasaña: tuestan su propio café. Pide: tostada de aguacate, grilled cheese o banana bread. Para currar con portátil; abre todos los días desde las 8:00.",
      tags: ["especialidad","portatil","brunch"],
    },
    {
      id: "hola-coffee-fourquet", nombre: "Hola Coffee Fourquet", zona: "Lavapiés", direccion: "C. del Dr. Fourquet, 33",
      precio: null, fuente: "web", ll: [40.4070207,-3.6990835], google: [4.4,1182],
      descripcion: "Tostadores pioneros de Lavapiés, a un paso del Reina Sofía. Pide: un flat white con banana bread. Para currar un rato con portátil; sitio de taburetes, abre todos los días hasta las 20:00.",
      tags: ["especialidad","portatil"],
    },
    {
      id: "mision-cafe", nombre: "Misión Café", zona: "Conde Duque", direccion: "C. de los Reyes, 5",
      precio: null, fuente: "web", ll: [40.4242084,-3.7087872], google: [4.4,3063],
      descripcion: "Obrador y café de especialidad con bollería propia. Pide: el cinnamon roll, los huevos benedictinos o el sándwich de pastrami, con un flat white. Para desayunar con calma; los miércoles cierra a las 14:00.",
      tags: ["especialidad","bolleria","canela","brunch"],
    },
    {
      id: "bianchi", nombre: "Bianchi Kiosko Caffé", zona: "Malasaña", direccion: "C. de San Joaquín, 9",
      precio: null, fuente: "web", ll: [40.4243932,-3.70164], google: [4.6,615],
      descripcion: "Kiosko de especialidad con un barista de los que se recuerdan y buena música. Pide: un chai o un matcha con un roll de canela o una galleta. Para un café rápido y charlar; hay leches vegetales.",
      tags: ["especialidad","matcha","canela","cookies"],
    },
    {
      id: "ruda-cafe", nombre: "Ruda Café", zona: "La Latina", direccion: "C. de la Ruda, 11",
      precio: null, fuente: "web", ll: [40.4104434,-3.7079795], google: [4.6,1604],
      descripcion: "Especialidad en La Latina con repostería casera. Pide: la tarta de zanahoria y un flat white; también tostas y granola. Para desayunar antes del Rastro o merendar; abre todos los días.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "hanso", nombre: "HanSo Café", zona: "Malasaña", direccion: "Corredera Baja de San Pablo, 51",
      precio: null, fuente: "web", ll: [40.4235109,-3.7026311], google: [4.3,4962],
      descripcion: "Café con toque asiático en Malasaña. Pide: el waffle, un bagel o la french toast; también okonomiyaki y latte red velvet. Para un brunch distinto o currar con ordenador; abre todos los días.",
      tags: ["especialidad","brunch","portatil"],
    },
    {
      id: "plantate", nombre: "Plántate", zona: "Lavapiés", direccion: "C. de los Cabestreros, 2",
      precio: null, fuente: "web", ll: [40.409541,-3.7041372], google: [4.6,1213],
      instagram: "plantatecafe",
      descripcion: "Café y brunch entre plantas en Lavapiés, con mucha opción vegana. Pide: yogur con granola, pan de plátano o huevo poché. Ojo: cierra de martes a jueves y entre semana solo abre por la mañana.",
      tags: ["especialidad","brunch","vegano"],
    },
    {
      id: "cafe-angelica", nombre: "Café Angélica", zona: "Malasaña", direccion: "C. de San Bernardo, 24",
      precio: null, fuente: "web", ll: [40.4232355,-3.7073303], google: [4.7,750],
      descripcion: "Tostadores de comercio justo en un antiguo herbolario de 1948. Pide: una tostada con café de origen o el bizcocho de zanahoria; tienen muchas infusiones. Para un café tranquilo.",
      tags: ["especialidad","tranquilo"],
    },
    {
      id: "cafelito", nombre: "Cafelito", zona: "Lavapiés", direccion: "C. del Sombrerete, 20",
      precio: null, fuente: "web", ll: [40.4083729,-3.7027369], google: [4.7,1648],
      descripcion: "Especialidad colombiana y aire vintage en Lavapiés. Pide: tostadas, huevos pericos o un barraquito. Para desayunar sin prisa; abre todos los días de 8:00 a 21:00.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "pum-pum", nombre: "Pum Pum Café", zona: "Lavapiés", direccion: "C. de Tribulete, 6",
      precio: null, fuente: "web", ll: [40.4080634,-3.7019703], google: [4.3,4718],
      descripcion: "Brunch casero en una antigua carnicería de Lavapiés, con opciones veganas. Pide: huevos benedict, granola o banana bread, con zumo de naranja. Para el brunch con amigos; cierra a las 16:00.",
      tags: ["brunch","vegano"],
    },
    {
      id: "casa-neutrale", nombre: "Casa Neutrale Coffee", zona: "Salesas", direccion: "C. de Regueros, 13",
      precio: null, fuente: "web", ll: [40.4247488,-3.6963686], google: [4.5,1195],
      descripcion: "Café nórdico y minimalista en Salesas. Pide: una tosta de aguacate, el bikini o huevos benedictinos, con un flat white. Para currar con ordenador; abre todos los días.",
      tags: ["especialidad","brunch","portatil"],
    },
    {
      id: "cinco-hileras", nombre: "Cinco Hileras", zona: "Lavapiés", direccion: "C. de Lavapiés, 8",
      precio: null, fuente: "web", ll: [40.4116582,-3.7030978], google: [4.8,2261],
      descripcion: "Brunch sencillo y casero en Lavapiés. Pide: el yogur con fruta, el brownie o el tiramisú; tostas de masa madre. Para un brunch apañado; cierra a las 16:00 (17:00 los findes).",
      tags: ["brunch"],
    },
    {
      id: "adorado", nombre: "Adorado Bar", zona: "Lavapiés", direccion: "C. del Mesón de Paredes, 22",
      precio: null, fuente: "web", ll: [40.4106219,-3.7046934], google: [4.4,2083],
      descripcion: "Brunch argentino en Lavapiés. Pide: huevos benedictinos, french toast o algo con dulce de leche, como la chocotorta. Para el brunch del finde; abre todos los días de 9:00 a 20:00.",
      tags: ["brunch"],
    },
    {
      id: "jade-matcha", nombre: "Jade Matcha", zona: "Salesas", direccion: "C. del Conde de Xiquena, 14",
      precio: null, fuente: "web", ll: [40.4235477,-3.6940301], google: [4.7,473],
      descripcion: "Matcha bar que es también galería de arte. Pide: un matcha con frambuesa, vainilla o dulce de leche. Para la foto y algo distinto al café; abre todos los días.",
      tags: ["matcha","insta"],
    },
    {
      id: "faraday", nombre: "Faraday", zona: "Chueca", direccion: "C. de San Lucas, 9",
      precio: null, fuente: "web", ll: [40.4237986,-3.6963387], google: [4.5,1274],
      descripcion: "Tienda de vinilos con café de especialidad en dos plantas. Pide: la tarta de zanahoria, con buena música de fondo. Para leer o currar un rato con ordenador; cierra los lunes.",
      tags: ["especialidad","portatil"],
    },
    {
      id: "slow-coffee", nombre: "Slow Coffee Shop", zona: "La Latina", direccion: "C. del Mediodía Grande, 20",
      precio: null, fuente: "web", ll: [40.4101444,-3.7115889], google: [4.4,1096],
      instagram: "slowcafemadrid",
      descripcion: "Especialidad en un antiguo taller de serigrafía de La Latina. Pide: banana bread, tostadas con crema de cacahuete o feta, o yogur con granola. Para currar con portátil; mar, sáb y dom cierra a las 16:00.",
      tags: ["especialidad","portatil","brunch"],
    },
    {
      id: "gosto", nombre: "Gosto Café", zona: "Las Letras", direccion: "C. del León, 30",
      precio: null, fuente: "web", ll: [40.4129468,-3.6993957], google: [4.3,981],
      instagram: "gosto.cafe",
      descripcion: "Brunch minimalista en el Barrio de las Letras. Pide: el roll de canela, una cookie o avocado toast, con café de especialidad. Para currar con portátil; abre a las 9:00.",
      tags: ["especialidad","canela","cookies","brunch","portatil"],
    },
    {
      id: "cafe-comercial", nombre: "Café Comercial", zona: "Malasaña", direccion: "Glorieta de Bilbao, 7",
      precio: null, fuente: "web", ll: [40.4287137,-3.7019997], google: [4.1,9415],
      descripcion: "El café literario de la Glorieta de Bilbao: mármol, tertulias y fotomatón. Pide: los huevos benedictinos. Para un desayuno con historia; hoy también es restaurante y abre hasta tarde.",
      tags: ["clasico","brunch"],
    },
    {
      id: "san-gines", nombre: "Chocolatería San Ginés", zona: "Sol", direccion: "Pasadizo de San Ginés, 5",
      precio: null, fuente: "web", ll: [40.4167385,-3.7069356], google: [4.3,74827],
      descripcion: "La chocolatería más famosa de Madrid, junto a Sol. Pide: chocolate con churros. Para el plan de madrugada: abre 24 horas; ojo, muchos turistas y colas.",
      tags: ["clasico"],
    },
    {
      id: "osom-cantine", nombre: "Osom Cantine", zona: "Las Letras", direccion: "C. de Moratín, 38",
      precio: null, fuente: "web", ll: [40.4125596,-3.695297], google: [4.5,2351],
      descripcion: "Especialidad minimalista cerca de Antón Martín. Pide: banana bread, alfajores, carrot cake o la tostada de mascarpone. Para desayunar bien; abre todos los días de 8:00 a 20:00.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "amae", nombre: "Amae Café", zona: "Conde Duque", direccion: "C. del Conde Duque, 42",
      precio: null, fuente: "web", ll: [40.4290061,-3.709223], google: [5.0,1067],
      descripcion: "Especialidad y matcha en Conde Duque, con latte art de dibujo. Pide: brownie, banana bread o un açaí, con un matcha. Para la foto del latte; lunes y martes cierra a las 14:00.",
      tags: ["especialidad","matcha","insta"],
    },
    {
      id: "alfar-chueca", nombre: "ALFAR Bakery", zona: "Chueca", direccion: "C. de Augusto Figueroa, 37",
      precio: null, fuente: "web", ll: [40.4221663,-3.6973738], google: [4.9,353],
      descripcion: "Panadería de medialunas con café de especialidad en Chueca. Pide: medialunas con dulce de leche o pistacho, y un matcha. Para un café rápido con algo dulce; abre todos los días.",
      tags: ["especialidad","matcha","bolleria"],
    },
    {
      id: "geisha", nombre: "GEISHA Specialty Coffee", zona: "Callao", direccion: "C. de las Navas de Tolosa, 3",
      precio: null, fuente: "web", ll: [40.4191337,-3.7066285], google: [4.7,1942],
      descripcion: "Tostadores propios a un paso de Callao. Pide: tarta de queso con un flat white, un açaí o una avocado toast. Para currar con ordenador; de lunes a miércoles cierra a las 18:00.",
      tags: ["especialidad","tartaqueso","brunch","portatil"],
    },
    {
      id: "siniestro", nombre: "Siniestro", zona: "Conde Duque", direccion: "C. del Conde Duque, 5",
      precio: null, fuente: "web", ll: [40.4261768,-3.7114126], google: [4.9,550],
      instagram: "siniestromadrid",
      descripcion: "Café con música, jazz y fotografía en Conde Duque. Pide: unas tostadas o el cinnamon roll. Para un café con ambiente; entre semana cierra de 14:00 a 16:00.",
      tags: ["canela","insta"],
    },
    {
      id: "sour", nombre: "Sour Obrador y Café", zona: "Las Letras", direccion: "C. de Echegaray, 29",
      precio: null, fuente: "web", ll: [40.413968,-3.6994271], google: [5.0,651],
      instagram: "sourobradorcafe",
      descripcion: "Obrador y café de especialidad en Las Letras. Pide: una cookie, la tarta de zanahoria o el flan, con un cold brew. Para merendar; abre todos los días.",
      tags: ["especialidad","cookies","iced","bolleria"],
    },
    {
      id: "pascal", nombre: "Pascal Cafe", zona: "Lavapiés", direccion: "C. del Mesón de Paredes, 30",
      precio: null, fuente: "web", ll: [40.4102506,-3.7044469], google: [4.8,3255],
      descripcion: "Brunch muy querido en Lavapiés. Pide: huevos benedictinos o turcos, avocado toast o tortitas de pistacho. Para el brunch con amigos; de martes a viernes cierra a las 15:00.",
      tags: ["brunch"],
    },
    {
      id: "bucolico", nombre: "Bucólico Café", zona: "Chueca", direccion: "C. de Barbieri, 4",
      precio: null, fuente: "web", ll: [40.4207502,-3.6982084], google: [4.8,6812],
      descripcion: "Brunch de Chueca que no para. Pide: huevos benedictinos, avocado toast, sándwich de bacon o un açaí bowl. Para el brunch del finde; abre todos los días de 8:00 a 19:00.",
      tags: ["brunch"],
    },
  ],
};
