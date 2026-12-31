import type { Ciudad } from './tipos';

/*
 * Cafeterías de Granada, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Love Granada, Barceló, Granada Direct y otras búsquedas web) y de búsquedas por zona
 * en Google Maps; todo contrastado con la ficha de Google Maps (nota, dirección, pin, horario y temas de
 * las reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const granada: Ciudad = {
  id: "granada",
  nombre: "Granada",
  actualizado: "diciembre de 2026",
  centro: [37.1765,-3.5995],
  zoom: 14,
  bbox: { n: 37.21, s: 37.119, w: -3.65, e: -3.56 },
  cafes: [
    {
      id: "la-finca", nombre: "La Finca Coffee", zona: "Catedral", direccion: "C. Colegio Catalino, 3",
      precio: null, fuente: "web", ll: [37.1762041,-3.600124], google: [4.6,3060],
      descripcion: "Tostadores de especialidad junto a la Catedral, un clásico de la escena cafetera de Granada. Pide: el bollo de cardamomo, un cruffin o huevos benedictinos. Abre todos los días.",
      tags: ["especialidad","bolleria","brunch"],
    },
    {
      id: "seda-coffee", nombre: "SEDA Coffee", zona: "Catedral", direccion: "Pl. de las Pasiegas, 3",
      precio: null, fuente: "web", ll: [37.1761393,-3.5998959], google: [4.8,562],
      descripcion: "Especialidad frente a la Catedral, con rincones con cojines. Pide: un croissant con un capuchino o un flat white; hay leche de avena. Para un café con vistas; abre todos los días.",
      tags: ["especialidad","avena","insta"],
    },
    {
      id: "despiertoo", nombre: "Despiertoo Specialty Coffee", zona: "Centro", direccion: "C. Jáudenes, 4",
      precio: null, fuente: "web", ll: [37.1755538,-3.6013397], google: [4.8,1295],
      descripcion: "Especialidad minimalista y con diseño en el centro. Pide: tarta de zanahoria, tarta de queso o banana bread con un flat white. Para currar con portátil; abre todos los días.",
      tags: ["especialidad","tartaqueso","portatil","insta"],
    },
    {
      id: "pacopepe", nombre: "PACOPEPE Specialty Coffee", zona: "Centro", direccion: "C. Acera del Darro, 30",
      precio: null, fuente: "web", ll: [37.1718347,-3.5990759], google: [4.9,626],
      descripcion: "Especialidad con baristas muy queridos en Acera del Darro. Pide: un flat white, un cortado o un cold brew. Para el café de la mañana: abre a las 7:30 entre semana.",
      tags: ["especialidad","iced"],
    },
    {
      id: "kona", nombre: "Kona Specialty Coffee", zona: "Centro", direccion: "Pl. Bibataubín, 1",
      precio: null, fuente: "web", ll: [37.171565,-3.5974592], google: [4.5,1064],
      descripcion: "Especialidad con terraza en la plaza de Bibataubín. Pide: el roll de canela, banana bread o yogur con granola, con un flat white. Para desayunar en la terraza; abre todos los días.",
      tags: ["especialidad","terraza","canela","brunch"],
    },
    {
      id: "floresta", nombre: "Floresta Coffee Shop", zona: "Centro", direccion: "Carrera de la Virgen, 1",
      precio: null, fuente: "web", ll: [37.1714377,-3.5976882], google: [4.7,1040],
      instagram: "florestacoffeeshop",
      descripcion: "Café y brunch con carta larga y mucha opción vegana. Pide: un bagel, açaí, un smoothie, pan de queso o la torrija. Para merendar; cierra lunes y martes.",
      tags: ["brunch","vegano"],
    },
    {
      id: "i-need-coffee", nombre: "I Need Coffee", zona: "Realejo", direccion: "Pza. del Realejo, 5",
      precio: null, fuente: "web", ll: [37.173619,-3.593749], google: [4.7,1555],
      descripcion: "Café del Realejo con muchas opciones veganas y sin gluten. Pide: tostadas, un bagel, tarta de zanahoria o una sfogliatella. Para desayunar; los martes cierra a las 13:30.",
      tags: ["brunch","vegano","singluten"],
    },
    {
      id: "minuit", nombre: "Minuit Pan y Café", zona: "Realejo", direccion: "C. Colcha, 6",
      precio: null, fuente: "web", ll: [37.1759224,-3.5966236], google: [4.3,1164],
      descripcion: "Panadería-cafetería de masa madre famosa por sus croissants. Pide: un croissant (el de almendra) con un flat white, o huevos revueltos con aguacate. Abre todos los días hasta las 21:00.",
      tags: ["bolleria","brunch"],
    },
    {
      id: "fika-granada", nombre: "FIKA Specialty Coffee", zona: "Realejo", direccion: "C. Santa Escolástica, 12",
      precio: null, fuente: "web", ll: [37.1741964,-3.5948339], google: [4.5,398],
      descripcion: "Brunch de especialidad con buen ambiente a los pies de la Alhambra. Pide: el rollo de canela, tostadas francesas o un smoothie. Ojo: de lunes a jueves cierra a las 14:30.",
      tags: ["especialidad","brunch","canela"],
    },
    {
      id: "bonnevie", nombre: "BonneVie Specialty Coffee", zona: "Albaicín", direccion: "C. Calderería Vieja, 24",
      precio: null, fuente: "web", ll: [37.1778957,-3.5965426], google: [4.8,768],
      descripcion: "Especialidad en la calle de las teterías, subiendo al Albaicín. Pide: baklava, pionono o tarta de zanahoria, con un zumo de pomelo o un café. Para parar antes de subir al mirador.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "cafe-4-gatos", nombre: "Café 4 Gatos", zona: "Albaicín", direccion: "Placeta Cruz Verde, 6",
      precio: null, fuente: "web", ll: [37.179132,-3.5949983], google: [4.6,2755],
      descripcion: "Desayuno en el Albaicín con vistas a la Alhambra. Pide: tostadas, tarta de zanahoria y zumo de naranja. Para la foto con la Alhambra; solo efectivo según muchas reseñas y cierra los martes.",
      tags: ["insta","brunch"],
    },
    {
      id: "perspectives", nombre: "Perspectives", zona: "Albaicín", direccion: "C. Elvira, 115",
      precio: null, fuente: "web", ll: [37.1817428,-3.5992309], google: [4.6,891],
      descripcion: "Café y comida sana en la calle Elvira, con muchas opciones sin gluten. Pide: el brownie, granola o huevo revuelto. Para desayunar; ojo, solo abre por la mañana (hasta las 14:00).",
      tags: ["especialidad","brunch","singluten"],
    },
    {
      id: "mimimi", nombre: "MIMIMI", zona: "Centro", direccion: "Pje. Prof. Sainz Cantero, 7",
      precio: null, fuente: "web", ll: [37.1786342,-3.6069154], google: [4.6,2316],
      descripcion: "Cafetería vegetariana y vegana con juegos de mesa. Pide: tostadas, un zumo o algo para merendar; opciones sin gluten y productos ecológicos. Para quedar con amigos; abre todos los días.",
      tags: ["vegano","singluten","brunch"],
    },
    {
      id: "dcs-gastro", nombre: "DCS Gastro Café", zona: "Centro", direccion: "C. Gran Capitán, 13",
      precio: null, fuente: "web", ll: [37.1780983,-3.6040724], google: [4.9,1397],
      descripcion: "Cafetería de desayunos con crepes y molletes. Pide: un crepe, tostadas o tostas; hay pan sin gluten y opciones veganas. Para desayunar temprano: abre a las 7:30; cierra los domingos.",
      tags: ["brunch","vegano","singluten"],
    },
    {
      id: "pausae", nombre: "Pausae", zona: "Centro", direccion: "C. Fábrica Vieja, 10",
      precio: null, fuente: "web", ll: [37.176639,-3.6024375], google: [4.9,354],
      instagram: "pausae.es",
      descripcion: "Mini pancakes con toppings y café de especialidad. Pide: mini pancakes con nutella, chocolate blanco o fresas, y un matcha. Para merendar: abre por la tarde (y los findes también por la mañana).",
      tags: ["especialidad","matcha","insta"],
    },
    {
      id: "amarela", nombre: "Amarela", zona: "Centro", direccion: "C. Buensuceso, 13",
      precio: null, fuente: "web", ll: [37.1751147,-3.602756], google: [5.0,195],
      descripcion: "Especialidad y obrador pequeño en el centro. Pide: focaccia o algo dulce con un matcha, un chai o un flat white. Ojo: casi siempre abre solo por la mañana y cierra los domingos.",
      tags: ["especialidad","matcha","bolleria"],
    },
    {
      id: "atypica", nombre: "ATYPICA Specialty Coffee", zona: "Centro", direccion: "C. San Juan de Dios, 48",
      precio: null, fuente: "web", ll: [37.181655,-3.6024235], google: [4.6,1729],
      descripcion: "Especialidad y brunch con toque árabe y buena decoración. Pide: huevo revuelto, tostadas francesas, algo de pistacho o baklava; todo halal. Abre todos los días.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "rawa", nombre: "RAWA Specialty Coffee", zona: "Fuentenueva", direccion: "Av. de Madrid, 20",
      precio: null, fuente: "web", ll: [37.1860969,-3.6037947], google: [4.9,495],
      descripcion: "Especialidad cerca del campus de Fuentenueva. Pide: tostadas, alfajores, baklava o tarta de queso, con un flat white; opciones veganas y halal. Para antes o después de clase.",
      tags: ["especialidad","tartaqueso","vegano"],
    },
    {
      id: "peaberry", nombre: "Peaberry", zona: "Constitución", direccion: "Av. de la Constitución, 29",
      precio: null, fuente: "web", ll: [37.1861657,-3.609007], google: [4.8,323],
      descripcion: "Especialidad de barrio con un rollo de canela muy comentado. Pide: el rollo de canela, una tostada o un matcha. Para desayunar; cierra domingos y por la tarde (16:30).",
      tags: ["especialidad","canela","matcha"],
    },
    {
      id: "cafe-futbol", nombre: "Café Fútbol", zona: "Centro", direccion: "Pl. de Mariana Pineda, 6",
      precio: null, fuente: "web", ll: [37.1721801,-3.5969862], google: [4.0,7725],
      descripcion: "El café de toda la vida de Granada. Pide: chocolate con churros o leche merengada. Para merendar a lo clásico; abre hasta tarde todos los días.",
      tags: ["clasico"],
    },
    {
      id: "bib-rambla", nombre: "Gran Café Bib-Rambla", zona: "Centro", direccion: "Pl. de Bib-Rambla, 3",
      precio: null, fuente: "web", ll: [37.1748124,-3.5998813], google: [4.2,4232],
      descripcion: "Churrería histórica de 1907 en la plaza de Bib-Rambla. Pide: chocolate con churros o un pionono. Para desayunar en la plaza; abre todos los días.",
      tags: ["clasico"],
    },
    {
      id: "vanila-cake", nombre: "Vanila Cake", zona: "Armilla", direccion: "C. Andalucía, 14",
      precio: null, fuente: "web", ll: [37.1427232,-3.6281435], google: [4.9,409],
      horario: ["9:00-13:00,17:00-21:00", "9:00-13:00,17:00-21:00", "", "9:00-13:00,17:00-21:00", "9:00-13:00,17:00-21:00", "9:00-13:00,17:00-21:00", "9:00-13:00,17:00-21:00"],
      descripcion: "Decoración muy bonita y repostería con acento venezolano. Pide: el cinnamon roll, un golfeado o el tres leches. Para la merienda golosa de Armilla.",
      tags: ["canela", "matcha", "bolleria", "insta", "tranquilo"],
    },
    {
      id: "huerto-san-anton", nombre: "El Huerto San Antón", zona: "Centro", direccion: "C. San Antón, 48-50",
      precio: null, fuente: "web", ll: [37.1693563,-3.5995406], google: [4.8,1022],
      horario: ["9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", "", ""],
      descripcion: "Comida fresca y ambiente tranquilo en pleno centro. Pide: un mollete, un gofre o la tarta de queso. Para desayunar sano o todo lo contrario.",
      tags: ["brunch", "vegano", "tartaqueso", "tranquilo"],
    },
    {
      id: "aora-coffee", nombre: "Aøra", zona: "Albaicín", direccion: "C. Elvira, 110",
      precio: null, fuente: "web", ll: [37.1807925,-3.5989697], google: [5.0,177],
      instagram: "aora.coffee",
      horario: ["9:00-18:30", "9:00-18:30", "9:00-18:30", null, null, "9:00-18:30", "9:00-18:30"],
      descripcion: "Proyecto de dos chicas jóvenes en la calle Elvira. Pide: un matcha con avena o un cold brew con cookie. Para llevártelo y subir al Albaicín.",
      tags: ["especialidad", "matcha", "avena", "iced", "cookies"],
    },
    {
      id: "kubik-darro", nombre: "Kubik Darro", zona: "Albaicín", direccion: "Carrera del Darro, 25",
      precio: [3.5], precioVisto: "agosto de 2026", fuente: "web", ll: [37.178181,-3.5932661], google: [4.5,438],
      marca: "Kubik",
      horario: ["8:00-20:00", "8:00-20:00", null, null, null, "8:00-20:00", "8:00-20:00"],
      descripcion: "Patio interior precioso en la Carrera del Darro. Pide: un rollo de canela o la tarta de queso. Para un café a los pies de la Alhambra; la calle más bonita se paga.",
      tags: ["especialidad", "canela", "tartaqueso", "matcha", "insta"],
    },
    {
      id: "kubik-ogijares", nombre: "Kubik Ogíjares", zona: "Ogíjares", direccion: "C. Leon, 9",
      precio: null, fuente: "web", ll: [37.1309757,-3.619269], google: [4.8,229],
      marca: "Kubik",
      horario: ["8:00-14:00", "8:00-14:00", "8:00-14:00", "8:00-14:00", "8:00-14:00", "8:00-14:00", ""],
      descripcion: "Aquí tuestan su propio café. Pide: una tostada y lo que te recomienden de la casa. Para el café serio fuera de Granada capital.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "magia-arabica", nombre: "Magia Arábica", zona: "Centro", direccion: "C. Salamanca, 9",
      precio: null, fuente: "web", ll: [37.1743116,-3.5994539], google: [4.7,188],
      horario: ["9:30-19:00", "9:30-19:00", "9:30-19:00", "9:30-19:00", "9:30-20:00", "9:30-20:00", ""],
      descripcion: "Uno de los cafeteros más queridos de Granada. Pide: un café con leche, un chai o una tarta vegana. Para entender de una vez qué es la especialidad.",
      tags: ["especialidad", "vegano", "matcha"],
    },
    {
      id: "bakis", nombre: "Baki's", zona: "Ronda", direccion: "C. Melchor Almagro, 15",
      precio: null, fuente: "web", ll: [37.1785008,-3.6081183], google: [4.8,266],
      horario: ["8:30-13:00,15:30-19:30", "8:30-13:00,15:30-19:30", "8:30-13:00,15:30-19:30", "8:30-13:00", "", "9:00-13:00", "9:00-13:00"],
      descripcion: "Bonito, tranquilo y hecho con mucho amor. Pide: una tostada y un chai con algo dulce. Para convertirte en habitual.",
      tags: ["especialidad", "tranquilo", "bolleria"],
    },
    {
      id: "dulcimena", nombre: "Dulcimena", zona: "Realejo", direccion: "C. Molinos, 19",
      precio: null, fuente: "web", ll: [37.1727865,-3.5924701], google: [4.9,683],
      horario: ["8:00-14:00", "8:00-14:00", "8:00-14:00", "8:00-14:00", null, "", ""],
      descripcion: "Barista de los buenos y comida a la altura en el Realejo. Pide: un flat white con la tarta de queso. Para cafeteros con hambre.",
      tags: ["especialidad", "tartaqueso"],
    },
    {
      id: "sur-coffee-corner", nombre: "Sur Coffee Corner", zona: "Centro", direccion: "Plaza de la Romanilla &",
      precio: null, fuente: "web", ll: [37.177043,-3.5999138], google: [4.7,1115],
      instagram: "surcoffeecorner",
      horario: ["", "", "8:00-18:00", "8:00-18:00", "9:00-18:00", "8:00-18:00", "8:00-18:00"],
      descripcion: "Tostadas de las mejores de Granada a buen precio y banquitos fuera. Pide: una tostada y el banana bread con flat white. Para desayunar en la Romanilla.",
      tags: ["especialidad", "brunch", "terraza"],
    },
  ],
};
