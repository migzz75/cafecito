import type { Ciudad } from './tipos';

/*
 * Cafeterías de Málaga, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Neo2, Culture Trip, Matador, Perfect Daily Grind, In Your Pocket) y de búsquedas por zona
 * en Google Maps; todo contrastado con la ficha de Google Maps (nota, dirección, pin, horario y temas de las
 * reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const malaga: Ciudad = {
  id: "malaga",
  nombre: "Málaga",
  actualizado: "diciembre de 2026",
  centro: [36.7205,-4.421],
  zoom: 14.2,
  bbox: { n: 36.76, s: 36.67, w: -4.52, e: -4.33 },
  cafes: [
    {
      id: "bertani", nombre: "Bertani Café", zona: "Centro", direccion: "C. San Juan, 40",
      precio: null, fuente: "web", ll: [36.7195366,-4.4234472], google: [4.8,581],
      descripcion: "La primera cafetería de especialidad de Málaga, cerca del mercado de Atarazanas. Pide: un capuchino o un flat white con una galleta; opciones veganas. Cierra los domingos.",
      tags: ["especialidad","cookies","vegano"],
    },
    {
      id: "delicotte", nombre: "Delicotte", zona: "Centro", direccion: "C. Méndez Núñez, 3",
      precio: null, fuente: "web", ll: [36.7221159,-4.4197964], google: [4.9,2038],
      descripcion: "Especialidad y té, muy de matcha. Pide: un matcha o un flat white con leche de avena, y una galleta (la de pistacho). También té oolong. Abre todos los días.",
      tags: ["especialidad","matcha","avena","cookies"],
    },
    {
      id: "mia-coffee", nombre: "Mia Coffee", zona: "Centro", direccion: "C. Vendeja, 9",
      precio: null, fuente: "web", ll: [36.7164714,-4.4228525], google: [4.9,1356],
      descripcion: "Especialidad muy querida en el casco histórico. Pide: un flat white o un cold brew con banana bread o cinnamon roll; opciones veganas. Ojo: abre por la mañana y cierra los domingos.",
      tags: ["especialidad","canela","vegano","iced"],
    },
    {
      id: "ganbaru", nombre: "Ganbaru Coffee", zona: "Centro", direccion: "Pl. Enrique García-Herrera, 10",
      precio: null, fuente: "web", ll: [36.7196019,-4.4240022], google: [4.9,837],
      descripcion: "Especialidad con baristas que lo bordan y cafés de origen único. Pide: un flat white o un filtro. Para cafeteros; abre todos los días.",
      tags: ["especialidad"],
    },
    {
      id: "kima", nombre: "Kima Specialty Coffee", zona: "Centro", direccion: "C. Carretería, 67",
      precio: null, fuente: "web", ll: [36.7237868,-4.4229113], google: [4.8,1024],
      descripcion: "Especialidad en la calle Carretería. Pide: un matcha o un cold brew con la tarta de queso con pistacho o una tostada de burrata; a veces tienen geisha. Cierra los domingos.",
      tags: ["especialidad","matcha","iced","tartaqueso"],
    },
    {
      id: "santa-catedral", nombre: "Santa Catedral", zona: "Centro", direccion: "C. San Agustín, 5",
      precio: null, fuente: "web", ll: [36.7211549,-4.4191166], google: [4.8,1567],
      descripcion: "Especialidad junto al Museo Picasso. Pide: focaccia, una omelette, un mollete o algo con nutella, con un cortado o un cold brew. Para desayunar; cierra a las 15:00.",
      tags: ["especialidad","brunch","iced"],
    },
    {
      id: "next-level", nombre: "Next Level Specialty Coffee", zona: "Centro", direccion: "C. Panaderos, 14",
      precio: null, fuente: "web", ll: [36.7177751,-4.4241464], google: [4.8,3669], marca: "Next Level",
      descripcion: "Brunch de especialidad de los más populares de Málaga. Pide: huevos benedictinos o turcos, french toast o la tarta de queso vasca. Para el brunch; cierra a las 15:00.",
      tags: ["especialidad","brunch","tartaqueso"],
    },
    {
      id: "the-lab", nombre: "the lab by Next Level", zona: "Centro", direccion: "C. Duende, 6",
      precio: null, fuente: "web", ll: [36.7200226,-4.4231482], google: [4.9,1495], marca: "Next Level",
      descripcion: "El hermano de Next Level, con más cocina. Pide: pancakes, shakshuka, hummus, el bikini o baklava; también espresso martini. Para el brunch con amigos.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "sagrado", nombre: "Sagrado Specialty Coffee", zona: "Centro", direccion: "C. Muro de Puerta Nueva, 8",
      precio: null, fuente: "web", ll: [36.7209177,-4.4248], google: [5.0,1327],
      instagram: "cafe__sagrado",
      descripcion: "Especialidad y brunch con buen latte art. Pide: pancakes, huevos benedict, sándwich de pastrami o un açaí bowl. Para el brunch; cierra a las 18:00.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "mala-leche", nombre: "Mala Leche", zona: "Centro", direccion: "C. Zapateros, 3",
      precio: null, fuente: "web", ll: [36.7193464,-4.4231575], google: [4.8,864],
      descripcion: "Brunch y especialidad con estética cuidada y mucha luz. Pide: medialunas, alfajores o algo con nutella, con un matcha. Para merendar; abre todos los días de 9:00 a 20:00.",
      tags: ["especialidad","brunch","matcha","insta"],
    },
    {
      id: "garcia-coffee", nombre: "GARCÍA coffee house", zona: "Soho", direccion: "C. Barroso, 3",
      precio: null, fuente: "web", ll: [36.7159414,-4.422213], google: [5.0,418],
      descripcion: "Brunch de especialidad en el Soho, con opciones sin gluten. Pide: huevos revueltos, una tosta de aguacate o un matcha. Para desayunar; cierra los lunes.",
      tags: ["especialidad","brunch","singluten","matcha"],
    },
    {
      id: "sentir-cafe", nombre: "Sentir Café", zona: "Soho", direccion: "C. Trinidad Grund, 10",
      precio: null, fuente: "web", ll: [36.7172665,-4.4218817], google: [4.8,1216],
      descripcion: "Café con buen ambiente y wifi, muy de portátil. Pide: un cappuccino, un matcha o un smoothie; opciones veganas. Para currar; por la noche se pasa a los cócteles.",
      tags: ["especialidad","portatil","vegano","matcha"],
    },
    {
      id: "daily-koffee", nombre: "Daily Koffee", zona: "La Merced", direccion: "Pl. de la Merced, 12",
      precio: null, fuente: "web", ll: [36.7235502,-4.4180112], google: [4.8,600],
      descripcion: "Especialidad en la plaza de la Merced. Pide: un capuchino o un flat white con un pastel o pan de plátano. Para el café de la mañana: abre a las 7:30.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "qawa", nombre: "Qawa", zona: "La Merced", direccion: "C. Victoria, 20",
      precio: null, fuente: "web", ll: [36.723735,-4.4161592], google: [4.9,131],
      descripcion: "Especialidad, matcha y cocina marroquí. Pide: rghaif con amlou, galletas o un té con hierbabuena. Para algo distinto; abre todos los días de 8:00 a 20:00.",
      tags: ["especialidad","matcha","cookies"],
    },
    {
      id: "cousin", nombre: "Cousin", zona: "Centro", direccion: "C. Mariblanca, 10",
      precio: null, fuente: "web", ll: [36.724601,-4.4200213], google: [4.8,357],
      descripcion: "Brunch de especialidad tranquilo. Pide: un croissant, un bowl de yogur con granola o algo de salmón, con un matcha. Ojo: solo abre por la mañana (hasta las 14:00).",
      tags: ["especialidad","brunch","matcha"],
    },
    {
      id: "filtreo", nombre: "Filtreo", zona: "Centro", direccion: "C. Juan de Padilla, 6",
      precio: null, fuente: "web", ll: [36.7227648,-4.4210078], google: [4.9,443],
      descripcion: "Brunch con café de especialidad y buen ambiente. Pide: huevos benedictinos, algo de salmón o aguacate, y un matcha o una galleta. De lunes a miércoles cierra a las 14:00.",
      tags: ["especialidad","brunch","matcha"],
    },
    {
      id: "waw-cafe", nombre: "WAW Café", zona: "Trinidad", direccion: "C. Esperanto, 17",
      precio: null, fuente: "web", ll: [36.7188042,-4.4339121], google: [4.9,635],
      descripcion: "Café de dulces llevado por gente joven. Pide: algo de pistacho, kinder o caramelo, una galleta o un batido. Para merendar; horario partido y cierra los domingos.",
      tags: ["cookies","bolleria"],
    },
    {
      id: "le-chat", nombre: "LE CHAT Specialty Coffee", zona: "Málaga Este", direccion: "C. Puerto, 14",
      precio: null, fuente: "web", ll: [36.7200704,-4.4082361], google: [4.9,167],
      descripcion: "Especialidad a un paso de la playa. Pide: un sándwich o un croissant con un capuchino o un matcha de blueberry. Para el café de playa; cierra los martes.",
      tags: ["especialidad","matcha"],
    },
    {
      id: "la-recova", nombre: "La Recova", zona: "Centro", direccion: "Pje. Ntra. Sra. de los Dolores de San Juan, 3",
      precio: null, fuente: "web", ll: [36.7200941,-4.4236007], google: [4.8,2096],
      descripcion: "Desayuno malagueño entre antigüedades y artesanía. Pide: pan cateto con zurrapa de lomo, sobrasada o mermeladas. Ojo: solo entre semana y hasta las 15:00.",
      tags: ["insta","tranquilo"],
    },
    {
      id: "casa-aranda", nombre: "Casa Aranda", zona: "Centro", direccion: "C. Herrería del Rey, 2",
      precio: null, fuente: "web", ll: [36.7187853,-4.4234052], google: [4.4,11641],
      descripcion: "La churrería de toda la vida de Málaga, desde 1932. Pide: chocolate con churros y un café con leche. Para desayunar o merendar a lo clásico; cierra a mediodía.",
      tags: ["clasico"],
    },
    {
      id: "nina-malaga", nombre: "Nina Café", zona: "Carretera de Cádiz", direccion: "Pl. Murillo Carrera, 3",
      precio: null, fuente: "web", ll: [36.7057582,-4.4353876], google: [4.9,656],
      horario: ["9:00-15:30", "9:00-15:30", "9:00-15:30", "9:00-14:00,17:00-22:30", "9:00-14:00,17:00-22:30", "9:30-18:30", "9:30-18:30"],
      descripcion: "Un trocito de Argentina en una plaza de barrio, con vinilos y mucho mimo. Pide: el pitufo hecho con chipá (pan de queso) o un alfajor. Para currar con el portátil o ir con tu perro; el local es pequeñito.",
      tags: ["especialidad","bolleria","matcha","portatil","tranquilo","insta"],
    },
    {
      id: "bloom-malaga", nombre: "Bloom", zona: "Centro", direccion: "Pl. de la Aduana (Museo de Málaga)",
      precio: null, fuente: "web", ll: [36.719735,-4.4173763], google: [4.7,111],
      horario: [null, "10:00-20:00", null, null, null, "10:00-20:00", "10:00-15:00"],
      descripcion: "Un oasis con estilo dentro del Museo de Málaga, con restos arqueológicos bajo el cristal. Pide: el crumble de manzana o una cookie. Para una pausa tranquila después del museo.",
      tags: ["cookies", "bolleria", "tranquilo", "insta"],
    },
    {
      id: "surge", nombre: "Surge", zona: "Centro", direccion: "C. Panaderos, 26",
      precio: null, fuente: "web", ll: [36.7174398,-4.425386], google: [4.9,300],
      instagram: "surgecafe.malaga",
      horario: ["9:00-16:30", "9:00-16:30", null, "9:00-16:30", null, "9:00-16:30", "9:30-14:00"],
      descripcion: "Pequeña, con aire argentino y tostadas que da pena romper. Pide: la tarta de zanahoria, un chipá o un avocado toast. Para el brunch bonito del centro.",
      tags: ["especialidad", "brunch", "matcha", "canela", "insta"],
    },
    {
      id: "antirush", nombre: "Antirush", zona: "La Merced", direccion: "C. Duque de Rivas, 18",
      precio: null, fuente: "web", ll: [36.7280331,-4.4239976], google: [4.8,242],
      horario: ["9:30-14:00", null, null, "9:30-14:00", null, "9:30-15:00", "9:30-15:00"],
      descripcion: "Un oasis cafetero donde todo invita a frenar, con sándwiches veganos famosos. Pide: el pastrami o el chapli kebab, veganos. Para comer sin nada animal; cuidan mucho el sin gluten.",
      tags: ["especialidad", "vegano", "singluten", "tranquilo"],
    },
    {
      id: "bartola", nombre: "Bartola", zona: "Centro", direccion: "C. Hernán Ruiz, 4",
      precio: null, fuente: "web", ll: [36.7230445,-4.4217289], google: [4.8,556],
      horario: ["7:30-21:00", "7:30-21:00", "7:30-21:00", "7:30-21:00", "7:30-21:00", "7:30-21:00", "7:30-21:00"],
      descripcion: "Brunch a buen precio en pleno centro, con juegos de mesa para la sobremesa. Pide: medialunas o un avocado toast. Para ir con amigos y quedarse un rato.",
      tags: ["brunch", "bolleria"],
    },
    {
      id: "mryou", nombre: "Mr. You Coffee", zona: "Hospital Civil", direccion: "Pl. del Hospital Civil",
      precio: null, fuente: "web", ll: [36.7266118,-4.4301662], google: [5.0,202],
      horario: ["8:30-14:00,16:00-18:00", "8:30-14:00,16:00-18:00", "8:30-14:00,16:00-18:00", "8:30-14:00,16:00-18:00", "8:30-14:00", null, ""],
      descripcion: "Aquí tuestan, sirven y te resuelven cualquier duda sobre el café. Pide: lo que te recomienden, o un matcha con galleta. Para aprender y beber bien a buen precio; es pequeñito.",
      tags: ["especialidad", "matcha", "cookies", "vegano"],
    },
    {
      id: "concept30", nombre: "Concept30", zona: "Centro", direccion: "C. Hoyo de Esparteros, 7",
      precio: null, fuente: "web", ll: [36.7182949,-4.4249974], google: [4.6,1247],
      horario: ["9:00-16:30", "9:00-16:30", "9:00-16:30", null, null, "9:00-16:30", "9:00-16:30"],
      descripcion: "Minimalista y muy fotogénico, el templo del matcha en Málaga. Pide: un matcha, la shakshuka o los huevos turcos. Para la foto o para abrir el portátil un rato.",
      tags: ["matcha", "insta", "brunch", "portatil", "especialidad"],
    },
    {
      id: "lagalga", nombre: "La Galga", zona: "Málaga Este", direccion: "C. Pintor Casilari Roldán, 12",
      precio: [3.6], precioVisto: "2025", fuente: "web", ll: [36.717223,-4.411428], google: [4.5,745],
      horario: ["8:30-16:30", "8:30-16:30", "8:30-16:30", "8:30-16:30", "8:30-16:30", "9:00-16:00", "9:00-16:00"],
      descripcion: "Café de especialidad casi en primera línea de playa, y bienvenidos los perros. Pide: la tortilla con cebolla o una tosta. Para el desayuno del domingo con olor a mar.",
      tags: ["especialidad", "brunch", "vegano", "singluten"],
    },
    {
      id: "desal", nombre: "Desal Café", zona: "Centro", direccion: "C. Ollerías, 24",
      precio: null, fuente: "web", ll: [36.7251769,-4.4222008], google: [4.6,2767],
      horario: ["9:00-15:00", "9:00-24:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:30", "9:00-15:30"],
      descripcion: "Mucho rollo, producto fresco y una terraza que atrapa. Pide: los huevos benedict, el yogur con muesli o un zumo de naranja. Para currar o desayunar largo sin arruinarte.",
      tags: ["brunch", "portatil", "terraza", "insta"],
    },
    {
      id: "onecup-malaga", nombre: "One Cup", zona: "Teatinos", direccion: "Av. Plutarco, 18",
      precio: null, fuente: "web", ll: [36.7213505,-4.4792434], google: [4.7,826],
      horario: [null, null, "8:00-13:00,16:00-20:00", null, null, "9:00-13:00,16:00-20:00", "9:00-13:00,16:00-20:00"],
      descripcion: "La parada obligatoria de Teatinos, con especialidad y dulces de los que se comentan. Pide: el cinnamon roll, la tarta de queso o el New York roll. Para antes o después de clase.",
      tags: ["especialidad", "canela", "tartaqueso", "brunch", "singluten"],
    },
    {
      id: "cien-coffee", nombre: "100% Coffee", zona: "Carretera de Cádiz", direccion: "C. Realenga de San Luis, 10",
      precio: [1.7], precioVisto: "julio de 2026", fuente: "web", ll: [36.6936646,-4.4491762], google: [4.8,259],
      horario: ["8:00-13:00,17:00-20:30", "8:00-13:00,17:00-20:30", "8:00-13:00,17:00-20:30", "8:00-13:00,17:00-20:30", "8:00-13:00,17:00-20:30", "8:30-13:00", ""],
      descripcion: "Especialidad de barrio, rápida, simpática y a precio de barrio. Pide: un pitufo mixto con manchego o el pay de limón. Para desayunar bien sin pagar de más.",
      tags: ["especialidad", "bolleria"],
    },
  ],
};
