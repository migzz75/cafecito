import type { Ciudad } from './tipos';

/*
 * Cafeterías de Cádiz, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (In Your Pocket), de Gemini con Google Maps y de búsquedas en Google Maps; todo contrastado
 * con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps
 */
export const cadiz: Ciudad = {
  id: "cadiz",
  nombre: "Cádiz",
  actualizado: "diciembre de 2026",
  centro: [36.5265,-6.2900],
  zoom: 14,
  bbox: { n: 36.626, s: 36.449, w: -6.32, e: -6.19 },
  cafes: [
    {
      id: "duo-placer", nombre: "Dúo Placer", zona: "San Severiano", direccion: "Pl. San Severiano, 1",
      precio: null, fuente: "web", ll: [36.5227167,-6.2848044], google: [4.9,99],
      descripcion: "Repostería de escaparate y café de especialidad fuera del casco antiguo. Pide: la tarta de queso, el medovik (tarta de miel) o algo de pistacho; también quiches. Para a mediodía y vuelve por la tarde.",
      tags: ["especialidad","tartaqueso"],
    },
    {
      id: "singular-coffee", nombre: "The Singular Coffee", zona: "Casco antiguo", direccion: "C. Valverde, 20",
      precio: null, fuente: "web", ll: [36.5327005,-6.2966084], google: [4.7,191],
      instagram: "thesingularcoffee",
      descripcion: "Café de especialidad en pleno centro, con baristas que saben. Pide: un flat white o un matcha con tarta de queso. Local pequeño, no siempre hay sitio; abre todos los días sin parón.",
      tags: ["especialidad","matcha","tartaqueso"],
    },
    {
      id: "sensa", nombre: "Sensa Café", zona: "Casco antiguo", direccion: "C. San Francisco, 1",
      precio: null, fuente: "web", ll: [36.5342639,-6.2957028], google: [4.5,599],
      instagram: "sensacafecadiz",
      descripcion: "Pequeño y acogedor, de los que repites cada mañana del viaje. Pide: una tostada o un mollete con un flat white, o un matcha con leche de avena. Abre todos los días, con parón a mediodía.",
      tags: ["especialidad","matcha","avena"],
    },
    {
      id: "la-clandestina", nombre: "La Clandestina", zona: "Casco antiguo", direccion: "C. José del Toro, 23",
      precio: null, fuente: "web", ll: [36.5320731,-6.2950544], google: [4.6,943],
      instagram: "la.clandestina",
      descripcion: "Librería y café a la vez: mesas entre libros, buena música y conversación. Pide: un trozo de tarta con tu café y quédate a leer. Para a mediodía; sábados, solo mañana, y domingos cierra.",
      tags: ["tranquilo","insta"],
    },
    {
      id: "ana-calle-nueva", nombre: "El Café de Ana", zona: "Casco antiguo", direccion: "C. Nueva",
      precio: null, fuente: "web", ll: [36.5309071,-6.2928251], google: [4.2,3491], marca: "El Café de Ana",
      instagram: "elcafedeana",
      descripcion: "Una locura de decoración vintage que hay que ver al menos una vez. Pide: la tostada francesa de brioche o los huevos benedictinos. Va genial para merendar; abre todos los días hasta las 22:00.",
      tags: ["insta","brunch"],
    },
    {
      id: "ana-ana-de-viya", nombre: "El Café de Ana (Ana de Viya)", zona: "Extramuros", direccion: "Av. Ana de Viya, 28",
      precio: null, fuente: "web", ll: [36.5112428,-6.2800194], google: [4.4,2743], marca: "El Café de Ana",
      instagram: "elcafedeana",
      descripcion: "El Ana de la zona de playa, con sillones y lámparas rescatados de otra época. Pide: la tostada francesa, un crep o un barraquito. Abre todos los días hasta las 22:00.",
      tags: ["insta","brunch"],
    },
    {
      id: "ana-andalucia", nombre: "El Café de Ana (Avenida)", zona: "Extramuros", direccion: "Av. Andalucía, 32B",
      precio: null, fuente: "web", ll: [36.5208341,-6.2854546], google: [4.5,83], marca: "El Café de Ana",
      instagram: "elcafedeana",
      descripcion: "El Ana más nuevo, igual de recargado y más tranquilo que los otros. Pide: una tarta o un crep para merendar. Abre todos los días de 8:00 a 22:00, sin parón.",
      tags: ["insta"],
    },
    {
      id: "le-poeme", nombre: "Le Poème", zona: "Casco antiguo", direccion: "C. Alcalá Galiano, 3",
      precio: null, fuente: "web", ll: [36.5314081,-6.2983416], google: [4.5,1124],
      descripcion: "Pastelería francesa con cafetería, al lado del Mercado Central. Pide: el pastel de pistacho, un canuto de crema o churros con chocolate caliente. Abre todos los días sin parón.",
      tags: ["bolleria"],
    },
    {
      id: "la-tertulia-cadiz", nombre: "La Tertulia", zona: "Casco antiguo", direccion: "C. Ancha, 17",
      precio: null, fuente: "web", ll: [36.5337464,-6.2979315], google: [4.3,1213],
      descripcion: "Local con encanto en la peatonal calle Ancha, muy de merendar. Pide: la tostada francesa, algo de pistacho o un donut relleno; hay opciones sin gluten. Abre todos los días hasta las 21:00.",
      tags: ["singluten","bolleria"],
    },
    {
      id: "la-regadera", nombre: "La Regadera", zona: "Extramuros", direccion: "C. Francisco García de Sola, 46",
      precio: null, fuente: "web", ll: [36.5156565,-6.2790714], google: [4.5,1114],
      instagram: "laregadera_coffeebar",
      descripcion: "Acogedora y con mucho dulce artesano, para meriendas largas lejos del centro. Pide: la tarta de zanahoria, el brownie o un matcha de sabores; opciones veganas. Domingos cierra.",
      tags: ["matcha","vegano"],
    },
    {
      id: "el-patio", nombre: "El Patio", zona: "Catedral", direccion: "Pl. Catedral, 9",
      precio: null, fuente: "web", ll: [36.5296957,-6.2951715], google: [4.6,435],
      instagram: "elpatio.olom",
      descripcion: "Brunch en un patio precioso junto a la Catedral. Pide: los pancakes, los huevos benedictinos o los chilaquiles. Ojo: va a precio cerrado, unos 18 €, y solo sirven por la mañana.",
      tags: ["brunch","insta","singluten"],
    },
    {
      id: "king-lab", nombre: "King Lab", zona: "Casco antiguo", direccion: "C. Montañés, 14",
      precio: null, fuente: "web", ll: [36.5316377,-6.2961891], google: [4.8,291],
      instagram: "kinglab_cadiz",
      descripcion: "Café, brunch y cultura: arriba tienen un taller de ropa y montan exposiciones y eventos. Pide: el brunch, que cambia y sorprende, o un mollete. Producto local a buen precio; lunes cierra.",
      tags: ["brunch","insta"],
    },
    {
      id: "martonela", nombre: "Martonela", zona: "Casco antiguo", direccion: "C. Ancha, 35",
      precio: null, fuente: "web", ll: [36.5329834,-6.2971384], google: [4.8,1895],
      instagram: "martonelacrem",
      descripcion: "Heladería y cafetería con helados en forma de flor. Pide: un crep, un affogato o el helado de dulce de leche. Plan perfecto para el paseo de la tarde por la calle Ancha.",
      tags: ["insta","iced"],
    },
    {
      id: "cafe-royalty", nombre: "Café Royalty", zona: "Candelaria", direccion: "Pl. Candelaria",
      precio: null, fuente: "web", ll: [36.5309678,-6.2955972], google: [4.3,3227],
      instagram: "caferoyalty",
      descripcion: "Café histórico de 1912: techos pintados, espejos y a veces piano en directo. Pide: los picatostes o las tortitas. Es un viaje en el tiempo para merendar; también es restaurante.",
      tags: ["clasico","insta"],
    },
    {
      id: "cafe-de-levante", nombre: "Café de Levante", zona: "Casco antiguo", direccion: "C. Rosario, 35",
      precio: null, fuente: "web", ll: [36.5326742,-6.2949072], google: [4.6,1098],
      descripcion: "Un clásico bohemio de tertulias y Carnaval, con las paredes llenas de historia. Pide: un mollete para desayunar o la tarta de zanahoria. También es sitio de copas; mira el horario antes de ir.",
      tags: ["clasico"],
    },
    {
      id: "bar-brim", nombre: "Bar Brim", zona: "Casco antiguo", direccion: "C. Compañía, 2",
      precio: null, fuente: "web", ll: [36.5306931,-6.2965812], google: [4.7,368],
      descripcion: "Bar de café de toda la vida: solo café, refrescos y algún dulce, y para muchos el mejor café de Cádiz. Pide: un cortado. Para a mediodía; sábados, solo mañana, y domingos cierra.",
      tags: ["clasico","tranquilo"],
    },
    {
      id: "momentum-haus", nombre: "Momentum Haus", zona: "El Puerto de Santa María", direccion: "Ctra. de Fuentebravía, 47",
      precio: null, fuente: "web", ll: [36.6143659,-6.2866666], google: [4.7,245],
      horario: ["9:00-13:00,16:00-20:00", "9:00-13:00,16:00-20:00", null, "9:00-13:00,16:00-20:00", null, "9:00-13:00,16:00-20:00", "9:00-13:00,16:00-20:00"],
      descripcion: "Espacio increíble donde tuestan su propio café. Pide: una tarta o un matcha. Para ver bobas, tostadora y ambiente en El Puerto.",
      tags: ["especialidad", "matcha", "bolleria", "insta"],
    },
    {
      id: "factoria-77", nombre: "Factoría 77", zona: "El Puerto de Santa María", direccion: "Av. Pintor Antonio Fernández Sevilla, 13",
      precio: null, fuente: "web", ll: [36.5948339,-6.2381826], google: [4.8,268],
      horario: ["10:00-13:30,18:00-20:00", null, null, null, null, "10:00-13:30", null],
      descripcion: "Tostador con todo cuidado, hasta la música. Pide: un flat white o un espresso de la casa. Para tomar café muy bueno a buen precio.",
      tags: ["especialidad"],
    },
    {
      id: "ribera-puerto", nombre: "Ribera Café", zona: "El Puerto de Santa María", direccion: "Av. de la Bajamar, s/n",
      precio: null, fuente: "web", ll: [36.5946805,-6.2259235], google: [4.9,30],
      horario: ["", "12:00-24:00", "14:00-24:00", "12:00-24:00", "12:00-24:00", "12:00-24:00", "15:00-24:00"],
      descripcion: "Al lado del mercado y perfecto después de comer. Pide: un iced latte de pistacho y una cookie. Para el postre con café fresquito.",
      tags: ["iced", "cookies", "matcha"],
    },
    {
      id: "bec-puerto", nombre: "Bacon Egg & Cheese", zona: "El Puerto de Santa María", direccion: "Av. de Fuentebravía, 19",
      precio: null, fuente: "web", ll: [36.5990688,-6.244125], google: [4.5,127],
      horario: ["8:30-13:30,16:30-20:30", "8:30-13:30,16:30-20:30", "8:30-13:30,16:30-20:30", "8:30-13:30,16:30-20:30", "8:30-13:30,16:30-20:30", "8:30-13:30,16:30-20:30", "8:30-13:30,16:30-20:30"],
      descripcion: "Desayuno neoyorquino en El Puerto. Pide: el burrito de desayuno o un frappé. Para la mañana de después.",
      tags: ["brunch", "matcha", "iced"],
    },
    {
      id: "tintico-puerto", nombre: "Tintico", zona: "El Puerto de Santa María", direccion: "C. Pedro Muñoz Seca, 13",
      precio: null, fuente: "web", ll: [36.5991295,-6.2265115], google: [4.8,463],
      horario: ["10:00-14:00,16:00-20:00", "10:30-14:00,16:00-20:00", "16:00-19:45", "10:00-13:30,16:00-20:00", "", "10:00-14:00,15:00-20:30", "10:00-14:00,15:00-20:00"],
      descripcion: "Vitrina que deja con la boca abierta. Pide: un donut, un cruasán relleno o un gofre. Para después de la playa.",
      tags: ["bolleria"],
    },
    {
      id: "canas-01", nombre: "Cañas 01", zona: "El Puerto de Santa María", direccion: "C. Cañas, 1",
      precio: null, fuente: "web", ll: [36.596108,-6.2262633], google: [4.3,966],
      horario: ["8:00-15:00", "", "8:00-15:00,17:00-23:00", "8:00-15:00,17:00-23:00", "8:00-15:00,17:00-23:00", "8:30-15:00,17:00-23:00", "8:30-15:00,17:00-23:00"],
      descripcion: "Terraza junto al castillo y decoración de los sesenta. Pide: el mollete, la granola o un bizcocho. Para desayunar con vistas.",
      tags: ["terraza", "bolleria", "insta"],
    },
    {
      id: "balloon", nombre: "Balloon", zona: "San Fernando", direccion: "Calle Director del Observatorio Tomás de Azcarate esquina",
      precio: null, fuente: "web", ll: [36.4613109,-6.2045224], google: [4.4,145],
      horario: ["8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-1:00", "8:00-1:00", "8:00-21:00"],
      descripcion: "Distinto, curioso y con una decoración que sorprende. Pide: algo de pistacho o una tostada; hay sin gluten. Para merendar en La Isla.",
      tags: ["brunch", "singluten", "insta"],
    },
  ],
};
