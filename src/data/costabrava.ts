import type { Ciudad } from './tipos';

/*
 * Costa Brava: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const costabrava: Ciudad = {
  id: "costabrava",
  nombre: "Costa Brava",
  actualizado: "diciembre de 2026",
  centro: [41.9678,2.9602],
  zoom: 8.6,
  bbox: { n: 42.285, s: 41.656, w: 2.737, e: 3.19 },
  cafes: [
    {
      id: "la-menuda-banyoles", nombre: "La Menuda", zona: "Banyoles", direccion: "Passeig de la Generalitat, 22",
      precio: null, fuente: "web", ll: [42.124047,2.7609965], google: [4.9,160],
      horario: [null, null, null, "9:00-14:00,16:00-18:00", null, "9:00-14:00", "9:00-14:00"],
      descripcion: "Cruasanes artesanos del día cerca del lago, muchos sin gluten. Pide: el cruasán de pistacho. Para premiarte después de la bici.",
      tags: ["bolleria", "singluten", "especialidad"],
    },
    {
      id: "victoria-palafolls", nombre: "Victoria Coffee Lab", zona: "Palafolls", direccion: "Av. Costa Brava, 13",
      precio: null, fuente: "web", ll: [41.6684619,2.7524075], google: [5.0,82],
      horario: ["7:30-13:00", "7:30-13:00", "7:30-13:00", "", "7:30-13:00", "8:30-13:00", "8:30-13:00"],
      descripcion: "Pequeñita, acogedora y tuestan ellos mismos. Pide: un flat white con galleta o un bikini. Para el café bueno antes de la playa.",
      tags: ["especialidad", "cookies"],
    },
    {
      id: "dirty-rabbit", nombre: "Dirty Rabbit", zona: "S'Agaró", direccion: "Avinguda de Platja d'Aro, 275",
      precio: [2.6], precioVisto: "enero de 2027", fuente: "web", ll: [41.7955142,3.048278], google: [4.5,245],
      descripcion: "Un sitio realmente bonito y con platos veganos. Pide: la tostada de aguacate o una cookie. Para el brunch de la Costa Brava.",
      tags: ["especialidad", "brunch", "vegano", "cookies", "insta"],
    },
    {
      id: "la-maglia-aro", nombre: "La Maglia Platja d'Aro", zona: "Platja d'Aro", direccion: "Carrer Juli Garreta, 10",
      precio: null, fuente: "web", ll: [41.8154356,3.0627052], google: [4.4,772],
      marca: "La Maglia",
      horario: ["8:00-17:00", "8:00-17:00", "8:00-17:00", "8:00-17:00", "8:00-17:00", "8:00-17:00", "8:00-17:00"],
      descripcion: "El templo ciclista, versión playa y muy de foto. Pide: los pancakes o un matcha con cruasán. Para dejarte ver; suele haber cola.",
      tags: ["especialidad", "matcha", "brunch", "insta"],
    },
    {
      id: "nonna-figueres", nombre: "La Nonna", zona: "Figueres", direccion: "Carrer Vilafant, 35",
      precio: [2.1], precioVisto: "enero de 2027", fuente: "web", ll: [42.2648083,2.9595027], google: [4.6,344],
      horario: ["9:00-19:00", "9:00-19:00", null, "9:00-19:00", null, "9:00-19:00", "9:00-15:00"],
      descripcion: "Brunch completo antes o después de Dalí. Pide: los pancakes, los benedictinos o los rancheros. Para ir con hambre; hay sin gluten.",
      tags: ["brunch", "singluten"],
    },
    {
      id: "savage-figueres", nombre: "Savage", zona: "Figueres", direccion: "Carrer de la Moreria, 5",
      precio: [2.2], precioVisto: "agosto de 2026", fuente: "web", ll: [42.2672011,2.9625662], google: [4.4,370],
      horario: ["9:00-19:00", "9:00-19:00", "9:00-19:00", "9:00-19:00", "9:00-19:00", "9:00-14:00", ""],
      descripcion: "Bonito y en pleno centro comercial de Figueres. Pide: un açaí, un bagel o un matcha; hay platos veganos. Para el brunch colorido.",
      tags: ["brunch", "matcha", "vegano"],
    },
    {
      id: "ftori", nombre: "Ftori", zona: "Palafrugell", direccion: "Carrer de Pi i Margall, 24",
      precio: null, fuente: "web", ll: [41.9177199,3.1651838], google: [4.8,93],
      horario: ["", "9:00-13:00,17:00-20:00", "9:00-13:00,17:00-20:00", "9:00-13:00", "", "9:00-13:00,17:00-20:00", "9:00-14:00"],
      descripcion: "Brunch excelente y zumos con mucho sabor. Pide: la shakshuka y el zumo de mango y maracuyá. Para arrancar el día de calas.",
      tags: ["brunch", "matcha"],
    },
    {
      id: "sweet-heart-blanes", nombre: "Sweet Heart", zona: "Blanes", direccion: "Carrer de l'Hospital, 20",
      precio: null, fuente: "web", ll: [41.673958,2.7909165], google: [4.9,257],
      horario: ["10:00-22:00", "10:00-22:00", null, null, null, "10:00-23:00", "10:00-22:00"],
      descripcion: "Te hacen sentir en casa, con todo muy fresco. Pide: la tarta de queso, la red velvet o la carrot cake. Para la merienda dulce de Blanes.",
      tags: ["tartaqueso", "brunch", "bolleria"],
    },
    {
      id: "enrollate-bakery", nombre: "Enróllate Bakery", zona: "Palafrugell", direccion: "Carrer de Barris i Buixó, 16",
      precio: null, fuente: "web", ll: [41.9149387,3.1680286], google: [4.9,82],
      horario: [null, null, null, "9:30-13:00,17:00-19:45", null, "9:30-13:00,17:00-19:45", null],
      descripcion: "Acogedor, chill y especialista en rolls. Pide: el de canela o una galleta. Para enrollarte una tarde entera.",
      tags: ["canela", "cookies", "bolleria", "tranquilo"],
    },
    {
      id: "cafune-roses", nombre: "Cafuné", zona: "Roses", direccion: "Ctra. de les Arenes, 12",
      precio: null, fuente: "web", ll: [42.2675379,3.1751998], google: [4.8,184],
      instagram: "cafunepasteleria",
      horario: ["8:30-12:30,16:00-20:00", "8:30-12:30,16:00-20:00", "8:30-12:30,16:00-20:00", "8:30-12:30,16:00-20:00", "8:30-12:30,16:00-20:00", "8:30-13:00,16:00-20:00", "8:30-13:30,16:00-20:00"],
      descripcion: "Pastelería preciosa y cien por cien sin gluten. Pide: el alfajor o la tarta de queso con un ice matcha. Para que ningún celíaco se quede mirando.",
      tags: ["singluten", "especialidad", "tartaqueso", "matcha", "insta"],
    },
    {
      id: "cacau-blanes", nombre: "Cacau", zona: "Blanes", direccion: "Carrer de Tapioles, 21",
      precio: null, fuente: "web", ll: [41.6748669,2.7910871], google: [4.8,488],
      instagram: "cacau_cafe_blanes",
      horario: ["8:00-13:30,16:00-20:30", "8:00-13:30,16:00-20:30", null, "8:00-13:30,16:00-20:30", null, "8:00-13:30,16:30-20:30", "8:30-13:30,17:00-20:30"],
      descripcion: "Súper cuca, acogedora y con una terraza genial. Pide: un bagel, la tarta de zanahoria o un gofre. Para la merienda larga de Blanes.",
      tags: ["brunch", "terraza", "bolleria", "insta"],
    },
    {
      id: "maison-marcel", nombre: "Maison Marcel", zona: "Sant Feliu de Guíxols", direccion: "Carrer Major, 5",
      precio: null, fuente: "web", ll: [41.7815205,3.0298971], google: [4.8,395],
      horario: ["", "8:30-13:30,16:30-19:00", "8:30-13:30,16:30-19:00", "8:30-13:30,16:30-19:00", "8:30-13:30,16:30-19:00", "8:30-13:30,16:30-19:00", "8:30-14:00"],
      descripcion: "Cruasanes de aire francés al lado del mercado. Pide: un cruasán con chai latte o matcha. Para un café tranquilo.",
      tags: ["bolleria", "matcha", "tranquilo"],
    },
    {
      id: "mes-nua", nombre: "+nuà", zona: "Palamós", direccion: "Carrer Major, 12",
      precio: null, fuente: "web", ll: [41.8478745,3.1294282], google: [4.7,250],
      horario: ["8:00-16:00", "8:00-16:00", null, "8:00-16:00", null, "8:00-16:00", "9:00-15:00"],
      descripcion: "Excelente para brunchear en plena calle comercial. Pide: los benedictinos o el pulled pork con pan de masa madre. Para ir con hambre.",
      tags: ["especialidad", "brunch", "avena"],
    },
    {
      id: "zero-palamos", nombre: "Zero", zona: "Palamós", direccion: "Carrer Pagès Ortiz, 55",
      precio: null, fuente: "web", ll: [41.8459634,3.1295585], google: [4.6,249],
      horario: ["9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00", "9:00-14:00", "8:00-17:00", "8:00-17:00"],
      descripcion: "Estético, con coworking y clases de yoga. Pide: un matcha con avena o un bikini. Para trabajar un rato cerca del mar.",
      tags: ["especialidad", "matcha", "avena", "portatil", "insta"],
    },
    {
      id: "paronella", nombre: "Paronella House", zona: "Figueres", direccion: "carrer Calçada de Tapís, 40",
      precio: null, fuente: "web", ll: [42.2731774,2.9639806], google: [4.9,56],
      horario: ["8:30-19:00", "8:30-19:00", null, "8:30-19:00", null, "8:30-14:00,16:00-19:00", ""],
      descripcion: "Precioso, pequeño y con muchísimo encanto. Pide: una tostada con un matcha. Para el café bonito cerca de Dalí.",
      tags: ["especialidad", "matcha", "insta"],
    },
    {
      id: "cafe-dlu", nombre: "Café d'Lu", zona: "Figueres", direccion: "Carrer Muntaner, 9",
      precio: null, fuente: "web", ll: [42.2636563,2.9629982], google: [5.0,82],
      horario: ["7:00-19:30", "7:00-19:30", null, "7:00-19:30", null, "8:00-13:30", "9:00-13:30"],
      descripcion: "Tranquilo y con sabor a Colombia. Pide: los pandebonos, una arepa o un matcha latte. Para un desayuno con mimo.",
      tags: ["matcha", "bolleria", "tranquilo"],
    },
  ],
};
