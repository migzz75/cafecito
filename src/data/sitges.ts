import type { Ciudad } from './tipos';

/*
 * Sitges, Castelldefels y Garraf: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const sitges: Ciudad = {
  id: "sitges",
  nombre: "Sitges, Castelldefels y Garraf",
  actualizado: "diciembre de 2026",
  centro: [41.2842,1.8396],
  zoom: 10.1,
  bbox: { n: 41.358, s: 41.21, w: 1.68, e: 2.0 },
  cafes: [
    {
      id: "anouk-castelldefels", nombre: "Anouk", zona: "Castelldefels", direccion: "Av. dels Banys, 33",
      precio: null, fuente: "web", ll: [41.2672137,1.9709836], google: [4.9,1059],
      horario: ["8:00-19:30", "8:00-19:30", "8:00-19:30", "8:00-19:30", "8:00-19:30", "8:00-20:00", "8:00-20:00"],
      descripcion: "Encantador y a un paso de la playa, con café de Nomad. Pide: la tarta de queso, un bagel o un matcha. Para el domingo de mar.",
      tags: ["especialidad", "matcha", "tartaqueso", "canela", "brunch"],
    },
    {
      id: "cup-castelldefels", nombre: "Cup", zona: "Castelldefels", direccion: "Av. de la Constitució, 134",
      precio: null, fuente: "web", ll: [41.2792614,1.9782979], google: [4.8,133],
      instagram: "coffeeunionplace",
      horario: ["8:00-19:00", "8:00-19:00", "8:00-19:00", "8:00-19:00", "8:00-19:00", "9:00-17:00", "9:00-13:00"],
      descripcion: "Tiendecita con toque vintage y barista ciclista. Pide: un café con avena y una cookie. Para el mejor café de Castelldefels, más de paso que de quedarse.",
      tags: ["especialidad", "cookies", "avena", "tartaqueso"],
    },
    {
      id: "sisters-vilafranca", nombre: "Sisters", zona: "Vilafranca del Penedès", direccion: "Plaça l'Era Enrajolada, 1",
      precio: null, fuente: "web", ll: [41.3463719,1.6945598], google: [4.9,205],
      horario: [null, "8:30-13:30,17:00-19:30", null, null, null, "9:00-13:30,17:00-20:00", "9:00-13:00"],
      descripcion: "Todo sin gluten, y con opciones veganas y sin lactosa. Pide: el pie de limón o un smoothie. Para que nadie se quede sin merienda.",
      tags: ["singluten", "vegano", "especialidad", "bolleria"],
    },
    {
      id: "mono-sitges", nombre: "Mono", zona: "Sitges", direccion: "Carrer Major, 50",
      precio: null, fuente: "web", ll: [41.2363927,1.8100603], google: [4.4,769],
      horario: ["9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-19:30", "9:00-19:30"],
      descripcion: "Muy cuqui, moderno y con gente trabajando. Pide: un bagel, la tostada de aguacate o un chai latte. Para el centro de Sitges.",
      tags: ["especialidad", "matcha", "portatil", "insta"],
    },
    {
      id: "meet-empwr", nombre: "Meet Café", zona: "Sitges", direccion: "Carrer de l'Illa de Cuba, 39",
      precio: null, fuente: "web", ll: [41.238355,1.8089066], google: [4.9,82],
      horario: [null, null, null, "10:30-14:00", null, "10:30-14:00,15:30-18:00", "10:30-14:00"],
      descripcion: "Matchas, cacao ceremonial y rollo bienestar. Pide: un matcha helado o el agua de jamaica con cookie. Para después de yoga.",
      tags: ["especialidad", "matcha", "iced", "cookies"],
    },
    {
      id: "gallo-sitges", nombre: "Gallo Coffee", zona: "Sitges", direccion: "Carrer de Sant Pere, 28",
      precio: null, fuente: "web", ll: [41.2353915,1.8086634], google: [5.0,245],
      horario: [null, null, null, "9:30-18:30", null, "9:30-18:30", "10:00-17:00"],
      descripcion: "De lo mejor de Sitges, con alma hondureña. Pide: la cheesecake y el latte de horchata. Para un café que no olvidas.",
      tags: ["especialidad", "matcha", "tartaqueso"],
    },
    {
      id: "mionas", nombre: "Mionas", zona: "Sitges", direccion: "Carrer de Sant Bonaventura, 16",
      precio: null, fuente: "web", ll: [41.2372704,1.8073386], google: [4.9,136],
      horario: [null, "10:00-14:00", null, null, null, "10:00-14:00,16:00-20:00", "10:00-14:00"],
      descripcion: "Cookies grandes y rellenas hasta arriba. Pide: la de pistacho, la de chocolate Dubái o la red velvet. Para compartir, o no.",
      tags: ["cookies", "vegano"],
    },
    {
      id: "davant", nombre: "Davant", zona: "Sitges", direccion: "Carrer de Francesc Gumà, 26",
      precio: null, fuente: "web", ll: [41.2386666,1.8099868], google: [4.7,286],
      horario: [null, "10:00-19:00", null, null, null, "9:00-13:00", "9:00-13:00"],
      descripcion: "Familiar y tranquila, al lado de la estación. Pide: los benedictinos, un poke o la tortilla. Para esperar el tren desayunando bien.",
      tags: ["brunch", "vegano", "tranquilo"],
    },
    {
      id: "pausa-vilanova", nombre: "Pausa", zona: "Vilanova i la Geltrú", direccion: "Rambla de l'Exposició, 35",
      precio: null, fuente: "web", ll: [41.2220962,1.7300009], google: [4.6,374],
      horario: ["7:30-17:00", "7:30-17:00", "7:30-17:00", "7:30-17:00", "7:30-17:00", "7:30-13:00", ""],
      descripcion: "Muy bonita y siempre con una sonrisa. Pide: un biquini o un cruasán con matcha. Para hacer lo que dice el nombre.",
      tags: ["bolleria", "matcha"],
    },
    {
      id: "palm-roastery", nombre: "The Palm Roastery", zona: "Castelldefels", direccion: "Av. dels Banys, 27",
      precio: null, fuente: "web", ll: [41.266968,1.9711412], google: [4.9,1886],
      horario: ["8:00-20:00", "8:00-20:00", "8:00-20:00", null, null, "8:00-20:00", "8:00-20:00"],
      descripcion: "El café de playa que faltaba. Pide: el cinnamon roll, la focaccia o un cold brew. Para el domingo largo en Castelldefels.",
      tags: ["especialidad", "canela", "matcha", "iced", "brunch"],
    },
    {
      id: "akai-castelldefels", nombre: "Akai", zona: "Castelldefels", direccion: "Carrer de l'Església, 59",
      precio: null, fuente: "web", ll: [41.2841591,1.9811767], google: [5.0,84],
      horario: ["7:00-14:00,16:00-20:00", "7:00-14:00,16:00-20:00", "7:00-14:00,16:00-20:00", "7:00-14:00,16:00-20:00", "7:00-14:00,16:00-20:00", "7:00-14:00", ""],
      descripcion: "Café de calidad excelente y bollería con mucho sabor. Pide: el cruasán de pistacho o una cookie. Para la merienda de la tarde.",
      tags: ["bolleria", "cookies", "especialidad"],
    },
    {
      id: "mom-bread", nombre: "Mom Bread & Coffee", zona: "Castelldefels", direccion: "Ronda de Ramón Otero Pedrayo, 22",
      precio: null, fuente: "web", ll: [41.2886313,1.9846676], google: [4.7,164],
      instagram: "mombreadandcoffee",
      horario: ["6:00-21:00", "6:00-21:00", "6:00-21:00", "6:00-21:00", "6:00-21:00", "6:00-21:00", "6:00-21:00"],
      descripcion: "Panadería con café de especialidad. Pide: un cruasán o una empanada. Para el desayuno rápido pero bueno.",
      tags: ["especialidad", "bolleria"],
    },
    {
      id: "playa-paris", nombre: "Playa París", zona: "Castelldefels", direccion: "Pg. Marítim, 178",
      precio: null, fuente: "web", ll: [41.2658178,1.9753722], google: [4.7,363],
      horario: ["8:00-17:30", "8:00-17:30", "8:00-17:30", "8:00-17:30", null, "8:00-17:30", "8:00-17:30"],
      descripcion: "Terraza amplia y luminosa a treinta segundos de la arena. Pide: un cruasán, un bagel o un smoothie. Para el brunch con vistas a vacaciones.",
      tags: ["brunch", "terraza"],
    },
    {
      id: "la-fuerza", nombre: "La Fuerza", zona: "Castelldefels", direccion: "Passeig Garbí, 87",
      precio: null, fuente: "web", ll: [41.2668549,1.9810461], google: [4.9,244],
      instagram: "lafuerzabcn",
      horario: ["", "8:30-13:00,16:00-19:00", "8:30-13:00,16:00-19:00", "8:30-13:00,16:00-19:00", null, "9:00-13:30,16:00-19:00", "9:00-15:00"],
      descripcion: "Buena onda y comida sana junto a la playa. Pide: el bowl de açaí, fresquísimo y generoso. Para después de nadar.",
      tags: ["especialidad", "brunch"],
    },
    {
      id: "bloom-sitges", nombre: "Bloom", zona: "Sitges", direccion: "Av. Camí de la Fita, 10",
      precio: [2.5], precioVisto: "agosto de 2026", fuente: "web", ll: [41.2406347,1.810712], google: [4.5,833],
      marca: "Bloom",
      horario: ["8:00-13:30,16:30-20:30", "8:00-13:30,16:30-20:30", "8:00-13:30,16:30-20:30", "8:00-13:30,16:30-20:30", "8:00-13:30,16:30-20:30", "8:00-14:00", "8:00-14:00"],
      descripcion: "Pequeño, coqueto y con comida sana. Pide: un açaí, un bagel o un smoothie. Para desayunar en la terraza; paciencia si hay lío.",
      tags: ["brunch", "vegano", "terraza"],
    },
  ],
};
