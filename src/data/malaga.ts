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
  ],
};
