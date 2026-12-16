import type { Ciudad } from './tipos';

/*
 * Cafeterías de Barcelona, elegidas por encaje con la app (gente joven), no solo por nota.
 * Tandas: 1) Gràcia, Eixample y Sant Antoni; 2) Born, Gòtic, Raval, Barceloneta y Poblenou; 3) repaso por zonas;
 * 4) repaso; 5) Les Corts, Sants y Sant Gervasi.
 * Faltan barrios más alejados (Sarrià, Horta, Sant Andreu, Nou Barris…).
 * Candidatas de guías (Time Out Barcelona, Barcelona Urbana y otras búsquedas web) y de búsquedas por zona
 * en Google Maps; todo contrastado con la ficha de Google Maps (nota, dirección, pin, horario y temas de
 * las reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const barcelona: Ciudad = {
  id: "barcelona",
  nombre: "Barcelona",
  actualizado: "diciembre de 2026",
  centro: [41.39,2.168],
  zoom: 13.6,
  bbox: { n: 41.47, s: 41.32, w: 2.05, e: 2.23 },
  cafes: [
    /* ---- Tanda 1: Gràcia, Eixample y Sant Antoni ---- */
    {
      id: "slowmov", nombre: "SlowMov", zona: "Gràcia", direccion: "C/ de Neptú, 36",
      precio: null, fuente: "web", ll: [41.3985535,2.1540358], google: [4.5,1325],
      descripcion: "Tostador a la vista y patio interior en Gràcia: café de especialidad muy serio. Pide: un flat white o un aeropress con el bollo de cardamomo. Para currar con ordenador; cierra los fines de semana.",
      tags: ["especialidad","portatil","bolleria"],
    },
    {
      id: "dorigen", nombre: "D·Origen Coffee Roasters", zona: "Eixample", direccion: "C/ de Casp, 48",
      precio: null, fuente: "web", ll: [41.3909501,2.1730171], google: [4.4,930],
      descripcion: "Tostadores entre las mejores cafeterías del mundo, con local muy cuidado. Pide: un flat white o un cold brew con el croissant de pistacho. Para currar con portátil; cierra los domingos.",
      tags: ["especialidad","portatil","iced","insta"],
    },
    {
      id: "citizen-cafe", nombre: "Citizen Café", zona: "Eixample", direccion: "Pl. d'Urquinaona, 4",
      precio: null, fuente: "web", ll: [41.3894258,2.1727998], google: [4.4,5964],
      descripcion: "Brunch potente junto a Urquinaona, muy de trabajar. Pide: huevos benedictinos, un bagel, huevos rancheros o patacones, con un zumo. Para el brunch o currar; cierra a las 16:30.",
      tags: ["especialidad","brunch","portatil"],
    },
    {
      id: "granja-hidden", nombre: "Granja Hidden", zona: "Eixample", direccion: "C/ de Girona, 59",
      precio: null, fuente: "web", ll: [41.3942524,2.1716858], google: [4.5,196], marca: "Hidden Coffee",
      instagram: "granjahidden",
      descripcion: "La antigua Granja Vendrell, recuperada por Hidden Coffee Roasters. Pide: un latte o un matcha con un bikini. Para un café de especialidad con historia; abre todos los días.",
      tags: ["especialidad","matcha"],
    },
    {
      id: "the-egg-lab", nombre: "The Egg Lab", zona: "Sant Antoni", direccion: "C/ de Sepúlveda, 80",
      precio: null, fuente: "web", ll: [41.3784285,2.1564655], google: [4.6,3439],
      descripcion: "Brunch de huevos en Sant Antoni. Pide: huevos benedict (también con pollo frito coreano), shakshuka o los panqueques de manzana, con un latte de plátano. Ojo: no reservan y los findes hay cola.",
      tags: ["brunch"],
    },
    {
      id: "la-desayuneria", nombre: "La Desayunería", zona: "Sant Antoni", direccion: "C/ del Comte Borrell, 75",
      precio: null, fuente: "web", ll: [41.3782889,2.1611984], google: [4.4,6662],
      descripcion: "Desayunos a cualquier hora con una carta enorme. Pide: un batido, un zumo o un bikini; mucha opción vegana. Para merendar con amigos; suele haber cola.",
      tags: ["brunch","vegano"],
    },
    {
      id: "sotaque", nombre: "Sotaque Cafè", zona: "Gràcia", direccion: "C/ de Martínez de la Rosa, 66",
      precio: null, fuente: "web", ll: [41.4011626,2.1576701], google: [4.9,598],
      descripcion: "Especialidad con acento brasileño en Gràcia. Pide: el pan de queso, una cookie o la tarta de zanahoria, con un flat white o un chai latte. Para un café con calma; abre todos los días.",
      tags: ["especialidad","cookies"],
    },
    {
      id: "salvatge", nombre: "Salvatge Coffee", zona: "Gràcia", direccion: "C/ del Penedès, 3",
      precio: null, fuente: "web", ll: [41.400681,2.157822], google: [4.8,630],
      descripcion: "Café de especialidad de barrio con baristas muy queridos y música clásica de fondo. Pide: un espresso o un flat white. Para cafeteros; abre todos los días.",
      tags: ["especialidad","tranquilo"],
    },
    {
      id: "masabo", nombre: "Masabo", zona: "Sagrada Família", direccion: "Passatge de Nogués, 3",
      precio: null, fuente: "web", ll: [41.407323,2.1669458], google: [4.9,432],
      descripcion: "Brunch tranquilo cerca de la Sagrada Família. Pide: pancakes, huevos benedictinos, cheesecake o un açaí. Para el brunch; cierra los martes y a las 16:00.",
      tags: ["brunch","tartaqueso"],
    },
    {
      id: "ripa-coffee", nombre: "Ripa Coffee", zona: "Eixample", direccion: "C/ del Consell de Cent, 291",
      precio: null, fuente: "web", ll: [41.3884941,2.1620439], google: [4.9,2714],
      descripcion: "Especialidad en el Eixample con mucha opción vegana. Pide: un flat white, un té de jazmín o el pastel de naranja; también pan de queso. Para el café de cada día; abre todos los días de 8:00 a 20:00.",
      tags: ["especialidad","vegano"],
    },
    {
      id: "siroko", nombre: "Siroko", zona: "Eixample", direccion: "C/ de Girona, 94",
      precio: null, fuente: "web", ll: [41.3963003,2.1694415], google: [4.8,559],
      descripcion: "Especialidad con buen ambiente en una calle peatonal. Pide: el roll de canela, un alfajor o banana bread; también mate. Para quedar; mucha opción vegana y los domingos cierra a las 15:00.",
      tags: ["especialidad","canela","vegano"],
    },
    {
      id: "brava-bakery", nombre: "Brava Bakery", zona: "Eixample", direccion: "C/ de Mallorca, 121",
      precio: null, fuente: "web", ll: [41.386824,2.1530849], google: [4.8,374],
      descripcion: "Panadería artesana de masa madre con café. Pide: focaccia, una empanada o un sándwich; opciones veganas. Para un desayuno rápido; cierra los domingos y los sábados a las 13:00.",
      tags: ["bolleria","vegano"],
    },
    {
      id: "onis-coffee", nombre: "ONIS Coffee", zona: "Eixample", direccion: "C/ de Roger de Llúria, 87",
      precio: null, fuente: "web", ll: [41.3951256,2.1660258], google: [4.8,984],
      instagram: "oniscoffee",
      descripcion: "Especialidad con café de Three Marks y bollería de la buena. Pide: algo de cardamomo o una focaccia con un flat white. Para el café de la mañana: abre a las 7:30.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "noor-gracia", nombre: "Noor", zona: "Gràcia", direccion: "C/ Gran de Gràcia, 125",
      precio: null, fuente: "web", ll: [41.4016045,2.1530245], google: [4.7,468],
      descripcion: "Especialidad y matcha con cookies que arrasan. Pide: una cookie (de pistacho o blueberry), un matcha o el flan; también cinnamon roll. Para merendar; abre todos los días.",
      tags: ["especialidad","matcha","cookies","canela"],
    },
    {
      id: "popis", nombre: "POPIS", zona: "Gràcia", direccion: "C/ de Puigmartí, 2",
      precio: null, fuente: "web", ll: [41.4011908,2.1586969], google: [4.8,347],
      descripcion: "Especialidad, obrador y brunch en Gràcia. Pide: focaccia, el cinnamon roll, medialunas o chipá. Para desayunar bollería rica; cierra los miércoles.",
      tags: ["especialidad","canela","bolleria","brunch"],
    },
    {
      id: "cafe-pendiente", nombre: "Café Pendiente", zona: "Eixample", direccion: "C/ del Rosselló, 152",
      precio: null, fuente: "web", ll: [41.3911375,2.1546303], google: [4.8,4925],
      descripcion: "Brunch todo el día en el Eixample. Pide: huevos benedict, poke, la french toast de arándanos o panqueques de dulce de leche. Para el brunch con amigos; por la tarde hay copas y DJ.",
      tags: ["brunch"],
    },
    /* ---- Tanda 2: Born, Gòtic, Raval, Barceloneta y Poblenou ---- */
    {
      id: "nomad-lab", nombre: "Nømad Coffee Lab", zona: "Born", direccion: "Passatge Sert, 12",
      precio: null, fuente: "web", ll: [41.3889218,2.1770391], google: [4.6,3021], marca: "Nomad",
      descripcion: "El local original de Nomad, referente de la especialidad en Barcelona. Pide: un flat white, un filtro de origen único o un shakerato. Para cafeteros; cierra los fines de semana.",
      tags: ["especialidad"],
    },
    {
      id: "nomad-frutas-selectas", nombre: "Nomad Frutas Selectas", zona: "Poblenou", direccion: "C/ de Pujades, 95",
      precio: null, fuente: "web", ll: [41.397972,2.195644], google: [4.3,1149], marca: "Nomad",
      descripcion: "El Nomad grande de Poblenou: más sitio, repostería y ambiente minimalista. Pide: un flat white o un cortado. Para currar con portátil; abre todos los días.",
      tags: ["especialidad","portatil"],
    },
    {
      id: "hidden-born", nombre: "Hidden Coffee Roasters", zona: "Born", direccion: "C/ dels Canvis Vells, 10",
      precio: null, fuente: "web", ll: [41.3827882,2.1824279], google: [4.3,2152], marca: "Hidden Coffee",
      descripcion: "Tostadores con local en el Born. Pide: un flat white o un cortado con leche de avena y el carrot cake. Para currar un rato; abre todos los días.",
      tags: ["especialidad","avena","portatil"],
    },
    {
      id: "departure", nombre: "Departure Coffee Co.", zona: "Raval", direccion: "C/ de la Verge, 1",
      precio: null, fuente: "web", ll: [41.3836145,2.1649125], google: [4.7,1444],
      descripcion: "Especialidad en un callejón del Raval, muy de portátil. Pide: una cookie o carrot cake con un flat white o un chai latte; hay leche de avena. Abre a las 7:30; los domingos cierra a las 11:30.",
      tags: ["especialidad","portatil","cookies","avena"],
    },
    {
      id: "lodetto", nombre: "Lodetto Café", zona: "Raval", direccion: "C/ de Valldonzella, 36",
      precio: null, fuente: "web", ll: [41.3836169,2.1651743], google: [4.7,701],
      instagram: "lodettocafe",
      descripcion: "Especialidad con buena música y café de Three Marks. Pide: pan de queso o masitas con un flat white; opciones veganas y sin gluten. Para currar con portátil; los domingos abre por la tarde.",
      tags: ["especialidad","portatil","vegano","singluten","avena"],
    },
    {
      id: "oss-kaffe", nombre: "ÖSS Kaffe", zona: "Raval", direccion: "C/ de Joaquín Costa, 26",
      precio: null, fuente: "web", ll: [41.3821073,2.1664186], google: [4.6,532],
      instagram: "osskaffe.es",
      descripcion: "Proyecto de café nacido en Buenos Aires, con ambiente y arte en las paredes. Pide: banana bread o tarta de zanahoria con un flat white; hay leche de avena. Abre todos los días.",
      tags: ["especialidad","avena"],
    },
    {
      id: "la-roseta", nombre: "La Roseta", zona: "Barceloneta", direccion: "C/ de Meer, 37",
      precio: null, fuente: "web", ll: [41.3778261,2.1902934], google: [4.7,812],
      descripcion: "Cafetería pequeña y bonita a un paso de la playa. Pide: un sándwich o bocadillo, banana bread o cheesecake; opciones veganas. Para antes de la playa; cierra a las 14:30.",
      tags: ["brunch","vegano","tartaqueso"],
    },
    {
      id: "little-fern", nombre: "Little Fern", zona: "Poblenou", direccion: "C/ de Pere IV, 168",
      precio: null, fuente: "web", ll: [41.4023437,2.1975263], google: [4.6,2966],
      descripcion: "Brunch de inspiración neozelandesa en Poblenou. Pide: pan de plátano, huevos turcos, kimchijeon o un açaí bowl. Para el brunch; cierra a las 17:00 (16:00 los findes).",
      tags: ["especialidad","brunch"],
    },
    {
      id: "cremat-11", nombre: "Cremat 11", zona: "Born", direccion: "C/ de Cremat Gran i Xic, 11",
      precio: null, fuente: "web", ll: [41.3856044,2.1810658], google: [4.8,5752],
      descripcion: "Uno de los brunch más populares del Born. Pide: huevos benedict, avocado toast o tortitas (de plátano, maracuyá o arándanos y limón); también cócteles. Para el brunch del finde; cierra a las 16:00.",
      tags: ["brunch"],
    },
    {
      id: "granja-viader", nombre: "Granja M. Viader", zona: "Raval", direccion: "C/ d'en Xuclà, 4",
      precio: null, fuente: "web", ll: [41.3830917,2.1708449], google: [4.4,4529],
      descripcion: "La granja histórica del Raval, cuna del Cacaolat. Pide: chocolate caliente con churros o nata, crema catalana o una ensaimada. Ojo: cierra a mediodía y los lunes.",
      tags: ["clasico","bolleria"],
    },
    {
      id: "granja-dulcinea", nombre: "Granja Dulcinea", zona: "Gòtic", direccion: "C/ de Petritxol, 2",
      precio: null, fuente: "web", ll: [41.3824883,2.1734325], google: [4.2,3936],
      descripcion: "Granja de toda la vida en la calle Petritxol. Pide: chocolate con churros, un suizo o melindros. Para merendar a lo clásico; cierra a mediodía y hay muchos turistas.",
      tags: ["clasico"],
    },
    {
      id: "cafe-opera", nombre: "Café de l'Òpera", zona: "Rambla", direccion: "La Rambla, 74",
      precio: null, fuente: "web", ll: [41.3809489,2.173778], google: [4.0,2676],
      descripcion: "Café histórico frente al Liceu, en plena Rambla. Pide: chocolate con churros o crema catalana. Para un café con historia; ojo, zona muy turística.",
      tags: ["clasico"],
    },
    /* ---- Tanda 3: más Born, Raval, Sant Antoni, Poble-sec y Poblenou ---- */
    {
      id: "xiloteca", nombre: "Xiloteca", zona: "Born", direccion: "C/ de la Neu de Sant Cugat, 6",
      precio: null, fuente: "web", ll: [41.3861787,2.1804826], google: [4.9,729],
      descripcion: "Café de especialidad y cerámica artesana en el Born, con baristas muy queridos. Pide: un flat white o un iced latte. Para un café bonito; abre todos los días.",
      tags: ["especialidad","iced","insta"],
    },
    {
      id: "sweet-lima", nombre: "Sweet Lima", zona: "Born", direccion: "C/ de la Fusina, 5",
      precio: null, fuente: "web", ll: [41.3863924,2.1829845], google: [4.8,1358],
      descripcion: "Café peruano en el Born con dulces que enganchan. Pide: cheesecake, algo de lúcuma o maracuyá, pie de limón, alfajores o un smoothie. Para merendar; abre todos los días.",
      tags: ["tartaqueso","bolleria"],
    },
    {
      id: "indo", nombre: "INDO Specialty Coffee", zona: "Born", direccion: "C/ del General Álvarez de Castro, 5",
      precio: null, fuente: "web", ll: [41.3869195,2.1779715], google: [4.9,708],
      descripcion: "Especialidad y brunch sano en el Born. Pide: un açaí bowl, gofres o avocado toast, con un matcha; opciones veganas y sin gluten. Para un brunch ligero; cierra a las 17:00.",
      tags: ["especialidad","brunch","matcha","vegano","singluten"],
    },
    {
      id: "coffee-casa", nombre: "Coffee Casa", zona: "Born", direccion: "C/ dels Carders, 25",
      precio: null, fuente: "web", ll: [41.3868096,2.1801767], google: [4.8,2311],
      descripcion: "Café de barrio en el Born con mucha opción vegana. Pide: el chai latte, banana bread o un latte de tiramisú; hay leche de avena. Abre todos los días hasta las 21:00.",
      tags: ["especialidad","vegano","avena"],
    },
    {
      id: "vera-cafe", nombre: "Vera Café", zona: "Born", direccion: "C/ d'En Mònec, 6",
      precio: null, fuente: "web", ll: [41.3884151,2.1779033], google: [4.7,1229],
      descripcion: "Especialidad y brunch en el Born, muy de portátil. Pide: un bagel, banana bread o avocado toast; también hummus. Para currar un rato; abre todos los días desde las 9:00.",
      tags: ["especialidad","brunch","portatil"],
    },
    {
      id: "nori-matcha", nombre: "NORI Matcha Stone", zona: "Raval", direccion: "C/ del Pintor Fortuny, 24",
      precio: null, fuente: "web", ll: [41.3826745,2.1692252], google: [4.8,195],
      descripcion: "Matcha bar con mucho diseño en el Raval. Pide: un matcha latte de blueberry o con leche de coco, un houjicha o un brownie. Para la foto; cierra los lunes.",
      tags: ["matcha","insta"],
    },
    {
      id: "casa-primate", nombre: "Casa Primate", zona: "Eixample", direccion: "C/ del Bruc, 6",
      precio: null, fuente: "web", ll: [41.3896105,2.1760911], google: [4.8,254],
      descripcion: "Panadería de masa madre con cafetería. Pide: una omelette, medialunas o algo de pan de masa madre. Para desayunar cerca de Urquinaona; los findes cierra a las 16:00.",
      tags: ["bolleria","brunch"],
    },
    {
      id: "paradero", nombre: ".paradero", zona: "Sant Antoni", direccion: "C/ del Comte Borrell, 107",
      precio: null, fuente: "web", ll: [41.3797222,2.1591667], google: [4.7,1663],
      descripcion: "Especialidad y brunch en Sant Antoni. Pide: avocado toast, un bagel, el bikini o huevos turcos, con una kombucha. Ojo: cierra lunes y martes.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "flipa", nombre: "FLIPÁ", zona: "Sant Antoni", direccion: "C/ del Marquès de Campo Sagrado, 28",
      precio: null, fuente: "web", ll: [41.37641,2.1652677], google: [4.9,1899],
      instagram: "flipa_co",
      descripcion: "Brunch de focaccia en Sant Antoni. Pide: focaccia, huevos benedictinos, un gofre salado o un açaí; el finde, vermut. Para el brunch con amigos; entre semana cierra a las 17:00.",
      tags: ["brunch"],
    },
    {
      id: "molinet", nombre: "Molinet Cafè Antic", zona: "Poble-sec", direccion: "C/ d'Elkano, 69",
      precio: null, fuente: "web", ll: [41.3740653,2.1599452], google: [4.8,1466],
      descripcion: "Brunch en un local con mucho interiorismo en Poble-sec. Pide: un bagel, waffles, la torrija o un smoothie. Para desayunar; horario partido y algunos días cierra a las 13:00.",
      tags: ["brunch","insta"],
    },
    {
      id: "season-coffee", nombre: "Season Coffee", zona: "Eixample", direccion: "C/ del Consell de Cent, 106",
      precio: null, fuente: "web", ll: [41.3806992,2.1520824], google: [4.9,450],
      descripcion: "Especialidad con fama de buen matcha. Pide: un matcha (también de melón), un café raf o un iced latte, con una galleta. Para un café rico; abre todos los días.",
      tags: ["especialidad","matcha","iced","cookies"],
    },
    {
      id: "ombu", nombre: "Ombú Café", zona: "Poblenou", direccion: "C/ d'Àvila, 51",
      precio: null, fuente: "web", ll: [41.3960589,2.1963907], google: [4.9,1211],
      descripcion: "Especialidad con alma argentina en Poblenou. Pide: medialunas, empanadas, alfajores o un bagel. Para desayunar; cierra los domingos y los sábados a las 14:00.",
      tags: ["especialidad","bolleria"],
    },
    /* ---- Tanda 4: repaso por zonas ---- */
    {
      id: "charcha", nombre: "Charcha", zona: "Gòtic", direccion: "C/ d'Avinyó, 24",
      precio: null, fuente: "web", ll: [41.3809997,2.1770144], google: [4.8,489],
      descripcion: "Café con mucho ambiente artístico en el Gòtic. Pide: un matcha o algo de cardamomo o pistacho. Para un café con buena música; ojo, cierra martes y miércoles y tiene horario partido.",
      tags: ["matcha","insta"],
    },
    {
      id: "dema-cafe", nombre: "Demà Café", zona: "Born", direccion: "C/ de la Barra de Ferro, 7",
      precio: null, fuente: "web", ll: [41.3850703,2.1805789], google: [4.8,328],
      descripcion: "Cafetería con encanto junto al Museu Picasso. Pide: un brownie o banana bread con un espresso. Para leer o escribir con buena música; abre a las 10:30 y cierra los lunes.",
      tags: ["tranquilo","bolleria"],
    },
    {
      id: "bari-coffee", nombre: "Bari Coffee", zona: "Poblenou", direccion: "C/ de Ramon Turró, 105",
      precio: null, fuente: "web", ll: [41.3954496,2.1967861], google: [4.9,705],
      instagram: "bari.coffeebcn",
      descripcion: "Especialidad en Poblenou con una tarta de queso muy comentada. Pide: la tarta de queso con un matcha o un flat white; también avocado toast. Entre semana cierra a las 15:30.",
      tags: ["especialidad","tartaqueso","matcha"],
    },
    {
      id: "parcelona", nombre: "Parcelona Coffee Bar", zona: "Poblenou", direccion: "C/ de Bilbao, 68",
      precio: null, fuente: "web", ll: [41.4040809,2.2021302], google: [4.8,542],
      descripcion: "Café colombiano en Poblenou. Pide: pandebonos, arepas o empanadas, con un tinto; también tartas. Para un desayuno distinto; cierra los domingos.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "uli-cafe", nombre: "uli café y brunch", zona: "Poblenou", direccion: "Pg. del Taulat, 138",
      precio: null, fuente: "web", ll: [41.4020821,2.2096236], google: [4.8,613],
      descripcion: "Brunch cerca de la playa de Poblenou, con mucha opción vegana. Pide: un bagel, avocado toast o el cinnamon roll. Para después de la playa; cierra martes y miércoles y abre a las 11:00.",
      tags: ["brunch","vegano","canela"],
    },
    {
      id: "back-to-back", nombre: "Back to back", zona: "Poblenou", direccion: "C/ de Ramon Turró, 212",
      precio: null, fuente: "web", ll: [41.4001589,2.2035072], google: [4.9,490],
      descripcion: "Especialidad de barrio en Poblenou. Pide: avocado toast, un bocadillo o alfajores con un flat white; opciones veganas. Para desayunar; entre semana cierra a las 16:00.",
      tags: ["especialidad","brunch","vegano"],
    },
    {
      id: "ivettes", nombre: "Ivette's Coffee", zona: "Sant Antoni", direccion: "Av. del Paral·lel, 152",
      precio: null, fuente: "web", ll: [41.3752688,2.1578108], google: [4.8,880],
      descripcion: "Café de mañana con hojaldre muy comentado. Pide: algo de hojaldre, una empanada o el roll de canela. Para desayunar temprano: abre a las 7:00 y entre semana cierra a las 21:00.",
      tags: ["bolleria","canela"],
    },
    {
      id: "drops-of-jupiter", nombre: "Drops of Jupiter", zona: "Eixample", direccion: "C/ de València, 350",
      precio: null, fuente: "web", ll: [41.3971815,2.1696206], google: [4.9,2588],
      descripcion: "Brunch muy popular en el Eixample. Pide: huevos benedict, shakshuka, katsu-sando o los gofres de boniato. Para el brunch con amigos; abre a las 9:00.",
      tags: ["brunch"],
    },
    {
      id: "casa-taos", nombre: "CASA TAOS", zona: "Poblenou", direccion: "C/ de Pere IV, 100",
      precio: null, fuente: "web", ll: [41.3983452,2.194277], google: [4.7,480],
      descripcion: "Café con mucho diseño en Poblenou que de noche funciona como restaurante. Pide: huevos revueltos, quiche o french toast, con un café de especialidad. Ojo: cierra lunes y martes.",
      tags: ["especialidad","brunch","insta","portatil"],
    },
    {
      id: "bandido-cafe", nombre: "Bandido Café", zona: "Raval", direccion: "C/ de la Unió, 22",
      precio: null, fuente: "web", ll: [41.379516,2.1731364], google: [4.9,362],
      descripcion: "Especialidad junto a la Rambla con baristas muy queridos. Pide: un matcha, un espresso tonic o un iced latte, con medialunas o banana bread. Para un café rico; abre todos los días.",
      tags: ["especialidad","matcha","iced"],
    },
    {
      id: "laboyana", nombre: "Laboyana", zona: "Sant Antoni", direccion: "C/ de Tamarit, 115",
      precio: null, fuente: "web", ll: [41.3765021,2.1577705], google: [4.9,190],
      descripcion: "Café colombiano de especialidad con taller de cerámica. Pide: el cinnamon roll, pandebono o un matcha. Para un café creativo; cierra los lunes.",
      tags: ["especialidad","canela","matcha","insta"],
    },
    /* ---- Tanda 5: Les Corts, Sants y Sant Gervasi ---- */
    {
      id: "anapana", nombre: "anapana", zona: "Les Corts", direccion: "Gran Via de Carles III, 21-25",
      precio: null, fuente: "web", ll: [41.3807746,2.1283879], google: [4.9,402],
      descripcion: "Especialidad con baristas muy cuidadosos y buena música. Pide: un matcha o un espresso con banana bread; hay opciones veganas. Cierra los lunes.",
      tags: ["especialidad","matcha","vegano"],
    },
    {
      id: "garage-coffee", nombre: "Garage Coffee", zona: "Les Corts", direccion: "C/ de Joan Gamper, 13",
      precio: null, fuente: "web", ll: [41.3871307,2.133928], google: [4.9,1898],
      instagram: "garagecoffeebcn",
      descripcion: "Brunch muy completo con café de especialidad. Pide: huevos benedict, el de pulled pork, huevos rancheros o un açaí bowl, con un chai. Cierra los lunes; hasta las 16:00.",
      tags: ["brunch","especialidad"],
    },
    {
      id: "oh-mommy", nombre: "¡Oh Mommy!", zona: "Les Corts", direccion: "C/ de Batista i Roca, 8",
      precio: null, fuente: "web", ll: [41.386896,2.1364059], google: [4.8,549],
      descripcion: "Brunch casero en Les Corts. Pide: pancakes, scones o el cinnamon roll, con un matcha o un chai latte.",
      tags: ["brunch","canela","matcha"],
    },
    {
      id: "hidden-les-corts", nombre: "Hidden Coffee Roasters", zona: "Les Corts", direccion: "C/ Constança con Déu i Mata",
      precio: null, fuente: "web", ll: [41.3883431,2.1358581], google: [4.5,2750], marca: "Hidden Coffee",
      descripcion: "El local grande de los tostadores Hidden, cerca de L'Illa Diagonal. Pide: un flat white con carrot cake. Mucha gente con ordenador; abre todos los días.",
      tags: ["especialidad","portatil"],
    },
    {
      id: "the-coffee-time", nombre: "The coffee time", zona: "Les Corts", direccion: "C/ de Joan Güell, 180",
      precio: null, fuente: "web", ll: [41.3846088,2.1308122], google: [4.8,187],
      descripcion: "Cafetería de barrio con buen ambiente. Pide: tostadas, una empanada o alfajores, con un zumo. Cierra los domingos y el sábado a las 14:00.",
      tags: ["brunch"],
    },
    {
      id: "behaus", nombre: "BEHAUS café & bistró", zona: "Les Corts", direccion: "C/ de l'Equador, 89",
      precio: null, fuente: "web", ll: [41.3877853,2.1380696], google: [5.0,158],
      descripcion: "Café y bistró de mediodía. Pide: un bagel o un bikini con café de especialidad; también hay vermut. Solo entre semana, hasta las 15:30.",
      tags: ["especialidad"],
    },
    {
      id: "el-slo", nombre: "El Slo Café", zona: "Sants", direccion: "C/ del Forn, 1",
      precio: null, fuente: "web", ll: [41.3766157,2.1437099], google: [4.9,258],
      descripcion: "Especialidad tranquila en Sants. Pide: medialunas, un sándwich (el de kimchi) o un matcha. Cierra los domingos.",
      tags: ["especialidad","matcha","tranquilo"],
    },
    {
      id: "mitzi", nombre: "Mitzi Coffee & Brunch", zona: "Sants", direccion: "C/ d'en Blanco, 5",
      precio: null, fuente: "web", ll: [41.3757959,2.1346036], google: [4.7,303],
      descripcion: "Brunch con mucha opción vegana y café de especialidad. Pide: avocado toast, un smoothie o un matcha. Admiten perros.",
      tags: ["brunch","especialidad","vegano","matcha"],
    },
    {
      id: "mys-atelier", nombre: "Mys Atelier", zona: "Sants", direccion: "Rambla de Badal, 70",
      precio: null, fuente: "web", ll: [41.3687891,2.1333546], google: [4.9,82],
      descripcion: "Especialidad con pastelería latina. Pide: empanadas, pan de yuca o chipa con tu café. Abre todos los días desde temprano.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "k-specialty", nombre: "K Specialty Coffee", zona: "Sants", direccion: "C/ d'Aragó, 12",
      precio: null, fuente: "web", ll: [41.3800147,2.1490155], google: [5.0,158],
      descripcion: "Especialidad pequeña cerca de plaza de Espanya. Pide: un croissant, un matcha o un cold brew; para comer, sándwich de pastrami. Cierra a las 16:00.",
      tags: ["especialidad","matcha","iced","bolleria"],
    },
    {
      id: "gekko-matcha", nombre: "Gekko Matcha", zona: "Sant Gervasi", direccion: "C/ d'Artesa de Segre, 5",
      precio: null, fuente: "web", ll: [41.4033522,2.1345852], google: [5.0,114],
      instagram: "gekkomatchaes",
      descripcion: "Para fans del matcha: ceremonial, de fresa, de mango o latte de ube, con leche de coco. Cierra a mediodía, los lunes y los domingos.",
      tags: ["matcha","especialidad"],
    },
    {
      id: "the-llama", nombre: "The Llama", zona: "Sant Gervasi", direccion: "C/ dels Vergós, 55",
      precio: null, fuente: "web", ll: [41.3967112,2.1269553], google: [4.7,1069],
      instagram: "the.llama.cafe",
      descripcion: "Brunch con baristas de nivel en Sarrià-Sant Gervasi. Pide: croissants, huevos benedict, syrniki o pavlova. Cierra los sábados; abre desde las 7:00.",
      tags: ["brunch","especialidad","bolleria"],
    },
    {
      id: "green-love", nombre: "Green Love", zona: "Sant Gervasi", direccion: "C/ de Muntaner, 514",
      precio: null, fuente: "web", ll: [41.4042774,2.1363529], google: [4.7,168],
      descripcion: "Brunch con buen producto en la parte alta. Pide: tostadas, un gofre o huevos benedictinos con café de especialidad.",
      tags: ["brunch","especialidad"],
    },
    {
      id: "miners-via-augusta", nombre: "The Miners Coffee", zona: "Sant Gervasi", direccion: "Via Augusta, 105",
      precio: null, fuente: "web", ll: [41.4010719,2.14843], google: [4.4,856],
      descripcion: "Especialidad con sitio para sentarse y currar con portátil. Pide: un matcha, syrniki o avocado toast con un flat white.",
      tags: ["especialidad","portatil","matcha","brunch"],
    },
    {
      id: "coco-social-house", nombre: "Coco Social House", zona: "Gràcia", direccion: "Av. de la Riera de Cassoles, 56",
      precio: null, fuente: "web", ll: [41.4052564,2.1502334], google: [4.9,13223],
      descripcion: "Uno de los brunch más famosos de Barcelona. Pide: huevos turcos, un açaí bowl, la shakshuka de halloumi o el sándwich de pastrami.",
      tags: ["brunch","especialidad"],
    },
    {
      id: "eatmytrip", nombre: "EatMyTrip", zona: "Eixample", direccion: "C/ del Consell de Cent, 378",
      precio: null, fuente: "web", ll: [41.395175,2.171434], google: [4.7,11391],
      descripcion: "Brunch creativo y muy de foto. Pide: huevos benedict, pavlova, panqueques canadienses o un açaí bowl. Abre todos los días hasta las 16:00.",
      tags: ["brunch","insta"],
    },
  ],
};
