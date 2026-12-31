import type { Ciudad } from './tipos';

/*
 * Cafeterías de Murcia, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Wanderlog «cafés» y «desayunos y brunch», Perfect Daily Grind), de Gemini con Google Maps
 * y de búsquedas por zona en Google Maps; todo contrastado con la ficha de Google Maps (nota, dirección, pin,
 * horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const murcia: Ciudad = {
  id: "murcia",
  nombre: "Murcia",
  actualizado: "diciembre de 2026",
  centro: [37.9870,-1.1300],
  zoom: 14.2,
  bbox: { n: 38.067, s: 37.95, w: -1.229, e: -1.08 },
  cafes: [
    {
      id: "black-palate", nombre: "Black Palate Coffee", zona: "Ronda Norte", direccion: "Ronda Norte, 18",
      precio: null, fuente: "web", ll: [37.9928734,-1.1396512], google: [4.8,241],
      descripcion: "Café de especialidad con tostadas que la gente no para de recomendar. Pide: una tostada con un flat white, algo dulce o un matcha. Abre todos los días desde temprano.",
      tags: ["especialidad","brunch","matcha"],
    },
    {
      id: "vertigo-y-calambre", nombre: "Vértigo y Calambre", zona: "Centro", direccion: "C. Enrique Villar, 6",
      precio: null, fuente: "web", ll: [37.9876615,-1.1280881], google: [4.6,389],
      instagram: "vertigoycalambre",
      descripcion: "Especialidad y brunch en un local de diseño. Pide: huevos benedictinos, una tostada de aguacate, un bowl de açaí o el brownie. Para a mediodía; domingos, solo mañana.",
      tags: ["especialidad","brunch","insta"],
    },
    {
      id: "cafelab", nombre: "CaféLab", zona: "Catedral", direccion: "C. Apóstoles, 14",
      precio: null, fuente: "web", ll: [37.9838485,-1.1279705], google: [4.5,5388],
      descripcion: "Al lado de la Catedral, con aire de laboratorio: el café llega en probetas y vasos de precipitados. Pide: el asiático o la tarta de zanahoria. Hacen catas. Cierra los lunes.",
      tags: ["especialidad","insta"],
    },
    {
      id: "socola", nombre: "Socolá", zona: "Centro", direccion: "C. Mariano Vergara, 5",
      precio: null, fuente: "web", ll: [37.9858853,-1.1249213], google: [4.5,2268],
      descripcion: "El sitio de merendar de Murcia. Pide: tortitas, un batido o la tarta red velvet; hay muchas opciones veganas y bagels para desayunar. Abre todos los días hasta las 21:00.",
      tags: ["brunch","vegano"],
    },
    {
      id: "maneo", nombre: "Mañeo Brunch", zona: "Ronda Norte", direccion: "C. las Norias, 2",
      precio: null, fuente: "web", ll: [37.990268,-1.1407621], google: [5.0,518],
      descripcion: "Brunch con café de especialidad y platos cuidados. Pide: huevos benedictinos, tortitas o la tarta de tres leches. En Maps figura como restaurante: mira el horario antes de ir.",
      tags: ["brunch","especialidad"],
    },
    {
      id: "quince-y-quince", nombre: "Quince & Quince Specialty Coffee", zona: "Vistalegre", direccion: "Av. del Rector José Loustau, 3",
      precio: null, fuente: "web", ll: [37.990181,-1.1255958], google: [5.0,68],
      descripcion: "Cafetería de especialidad pequeña y nueva, con baristas que saben y buen latte art. Pide: una tostada o un bizcocho casero con tu café. Abre todos los días; para a mediodía.",
      tags: ["especialidad"],
    },
    {
      id: "mattina", nombre: "Mattina", zona: "La Merced", direccion: "C. Puerta Nueva, 1",
      precio: null, fuente: "web", ll: [37.9882617,-1.1273195], google: [4.6,186],
      descripcion: "Al lado del campus de La Merced, con buena música y dulces para merendar. Pide: una cookie (la de pistacho), un cinnamon roll y un café de especialidad. Domingos, solo por la tarde.",
      tags: ["cookies","canela","especialidad"],
    },
    {
      id: "casa-12", nombre: "Casa 12", zona: "Centro", direccion: "C. Obispo Frutos, 12",
      precio: null, fuente: "web", ll: [37.9873273,-1.1243541], google: [4.9,82],
      descripcion: "Desayunos y brunch caseros con producto gourmet y trato cercano. Pide: una tostada (la de salmón). Cierra los martes y, casi todos los días, a media tarde.",
      tags: ["brunch"],
    },
    {
      id: "kawaii-cafe", nombre: "Kawaii Café Murcia", zona: "Centro", direccion: "C. Alejandro Seiquer, 2",
      precio: null, fuente: "web", ll: [37.9855154,-1.1275359], google: [4.7,409],
      descripcion: "Cafetería temática: decoración kawaii, peluches y camareras que «hechizan» la comida. Pide: tortitas o un batido para merendar. Casi todos los días abre por la tarde.",
      tags: ["insta"],
    },
    {
      id: "drexco-traperia", nombre: "Drexco Trapería", zona: "Centro", direccion: "C. Trapería, 26",
      precio: null, fuente: "web", ll: [37.9858583,-1.1291938], google: [4.3,2184],
      marca: "Drexco",
      descripcion: "Cafetería de toda la vida en plena Trapería. Pide: un café asiático, el típico de Murcia, con un bizcocho o un bocadillo. Cierra a las 16:00 y los domingos.",
      tags: ["clasico","bolleria"],
    },
    {
      id: "glea", nombre: "Glea", zona: "Centro", direccion: "C. Barrionuevo, 4",
      precio: null, fuente: "web", ll: [37.9849781,-1.1281271], google: [4.4,1279],
      instagram: "pasteleria_glea",
      descripcion: "Obrador famoso por sus croissants. Pide: el de pistacho o el de mascarpone, o un bikini. Cierra los martes y para a mediodía.",
      tags: ["bolleria"],
    },
    {
      id: "mama-pottery", nombre: "Mama Pottery Café", zona: "Centro", direccion: "C. Isidoro de la Cierva",
      precio: null, fuente: "web", ll: [37.9846912,-1.1273609], google: [4.4,262],
      descripcion: "Cafetería donde pintas tu propia taza de cerámica: plan relajado para quedar. Ojo: pintar se paga aparte. Cierra los lunes; abre a las 11:00.",
      tags: ["insta","tranquilo"],
    },
    {
      id: "ricca-rio-segura", nombre: "RICCA 1", zona: "Río Segura", direccion: "Av. Río Segura, 2",
      precio: null, fuente: "web", ll: [37.9811376,-1.1276332], google: [4.8,799],
      instagram: "riccapasteleria.dv", marca: "RICCA",
      descripcion: "Pastelería venezolana con mesas para merendar. Pide: la tres leches o un rollo de canela, con un batido o un golfeado. Cierra los domingos.",
      tags: ["canela","bolleria"],
    },
    {
      id: "ricca-ronda-levante", nombre: "RICCA 2", zona: "Ronda de Levante", direccion: "Rda. de Levante, 8",
      precio: null, fuente: "web", ll: [37.9917993,-1.1276243], google: [4.9,670],
      instagram: "riccapasteleria.dv", marca: "RICCA",
      descripcion: "El segundo local de esta pastelería venezolana. Pide: la tres leches, un rollo de canela o algo de coco o guayaba. Cierra los domingos.",
      tags: ["canela","bolleria"],
    },
    {
      id: "la-creacion-cookies", nombre: "La Creación cookies", zona: "Santa María de Gracia", direccion: "C. Acisclo Díaz, 1",
      precio: null, fuente: "web", ll: [37.9877326,-1.1329734], google: [4.8,131],
      descripcion: "Cookies gorditas de muchos sabores. Pide: la de pistacho, la de caramelo salado o la de Kinder, o un rollo de canela. Para a mediodía y cierra los domingos.",
      tags: ["cookies","canela"],
    },
    {
      id: "detroit-hacienda", nombre: "Detroit Hacienda «Más que desayunos»", zona: "Juan Pablo II", direccion: "Av. Juan Pablo II, 17",
      precio: null, fuente: "web", ll: [38.0020171,-1.1380379], google: [4.7,1535],
      marca: "Detroit",
      descripcion: "Desayunos y meriendas baratos, y a veces un mago pasa por las mesas. Pide: una tostada, gofres o crepes; hay pan sin gluten. Abre todos los días; domingos, solo mañana.",
      tags: ["brunch","singluten"],
    },
    {
      id: "detroit-santa-teresa", nombre: "Detroit Santa Teresa «Más que desayunos»", zona: "Santa Teresa", direccion: "C. Santa Teresa",
      precio: null, fuente: "web", ll: [37.9872141,-1.1352489], google: [4.8,754],
      marca: "Detroit",
      descripcion: "Desayunos con piano y espectáculo de magia en las mesas. Pide: un croissant de pistacho o unas tostas; hay opciones sin gluten. Martes y domingos, solo mañana.",
      tags: ["brunch","singluten"],
    },
    {
      id: "detroit-la-flota", nombre: "Detroit La Flota «Más que desayunos»", zona: "La Flota", direccion: "C. Navegante Juan Fernández, 6",
      precio: null, fuente: "web", ll: [37.9949922,-1.1232316], google: [4.7,482],
      marca: "Detroit",
      descripcion: "Tostadas para desayunar o merendar y un mago que hace trucos en las mesas. Pide: una tostada de la carta. Martes y domingos, solo mañana.",
      tags: ["brunch"],
    },
    {
      id: "aztekum", nombre: "Aztekum", zona: "Centro", direccion: "C. Mariano Padilla, 10",
      precio: null, fuente: "web", ll: [37.9836854,-1.1251548], google: [4.7,605],
      instagram: "aztekum",
      descripcion: "Merendero con decoración llamativa y hasta bingo. Pide: un batido, la tarta de queso o crepes. Abre por la tarde; viernes y sábado sigue de cócteles hasta tarde. Cierra lunes y martes.",
      tags: ["tartaqueso","insta"],
    },
    {
      id: "la-boheme", nombre: "La bohéme", zona: "La Fama", direccion: "P.º la Fuente, 3",
      precio: null, fuente: "web", ll: [37.9999753,-1.1289826], google: [4.7,144],
      instagram: "laboheme.cafe",
      descripcion: "Cafetería con estética cuidada para desayunar. Pide: una tostada (la de salmón) o un matcha, con algo dulce. Para a mediodía; finde, solo mañanas.",
      tags: ["brunch","matcha","insta"],
    },
    {
      id: "buencafe", nombre: "Cafetería Buencafé", zona: "Paseo de Garay", direccion: "P.º de Garay, 11",
      precio: null, fuente: "web", ll: [37.9818316,-1.1223327], google: [4.8,374],
      instagram: "cafeteria__buencafe",
      descripcion: "Desayunos junto al río con tostadas que son su fuerte. Pide: la de aguacate, la de jamón o la de salmón. Abre a las 7:00; solo mañanas y cierra los domingos.",
      tags: ["brunch"],
    },
    {
      id: "cafe-milano", nombre: "Café Milano desde 1996", zona: "Santa María de Gracia", direccion: "C. Abenarabi, 4",
      precio: null, fuente: "web", ll: [37.9962747,-1.1329409], google: [4.5,608],
      descripcion: "Desayunos desde 1996 con tostadas de producto italiano. Pide: una tostada con embutido italiano o crema de pistacho. Mira el horario: cierra pronto.",
      tags: ["brunch"],
    },
    {
      id: "gourmet-coffee-molina", nombre: "Gourmet Coffee", zona: "Molina de Segura", direccion: "C. Infanta Elena",
      precio: null, fuente: "web", ll: [38.0550257,-1.213777], google: [4.3,216],
      horario: ["9:00-14:00,16:00-21:00", null, "9:00-14:00,16:00-21:00", "9:00-14:00,16:00-21:00", null, "7:00-14:00,16:00-22:00", "9:00-14:00,16:00-22:00"],
      descripcion: "Detrás del ayuntamiento y con carta para golosos. Pide: una crep o una tostada con un matcha. Para el desayuno de premio en Molina.",
      tags: ["brunch", "matcha", "bolleria"],
    },
    {
      id: "piccadilly", nombre: "Piccadilly", zona: "Murcia", direccion: "Ronda Norte, 9",
      precio: null, fuente: "web", ll: [37.9918326,-1.1377761], google: [4.3,780],
      horario: ["8:00-20:30", "8:00-20:30", "8:00-20:30", "8:00-20:30", "8:00-20:30", "9:00-13:00", ""],
      descripcion: "Un mítico de Murcia, tranquilo y con wifi. Pide: el moca, un batido o el gofre de Nutella. Para estudiar toda la tarde.",
      tags: ["portatil", "bolleria", "tranquilo"],
    },
    {
      id: "abolengo-ronda", nombre: "Abolengo Ronda Sur", zona: "Murcia", direccion: "C. Rda. Sur, 14",
      precio: null, fuente: "web", ll: [37.9698758,-1.1250966], google: [4.5,139],
      marca: "Abolengo",
      horario: ["8:00-13:30,16:00-20:00", "8:00-13:30,16:00-20:00", "8:00-13:30,16:00-20:00", "8:00-13:30,16:00-20:00", "8:00-13:30,16:00-20:00", "8:00-13:30,16:00-20:00", "8:00-13:30,16:00-20:00"],
      descripcion: "Merienda larga con carta golosa. Pide: el gofre de Kinder, la crep o una tosta. Para el plan de Ronda Sur.",
      tags: ["brunch", "bolleria"],
    },
  ],
};
