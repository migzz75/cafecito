import type { Ciudad } from './tipos';

/*
 * Mallorca (pueblos): cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const mallorca: Ciudad = {
  id: "mallorca",
  nombre: "Mallorca (pueblos)",
  actualizado: "diciembre de 2026",
  centro: [39.7103,2.7990],
  zoom: 8.6,
  bbox: { n: 39.89, s: 39.533, w: 2.376, e: 3.398 },
  cafes: [
    {
      id: "alameda-soller", nombre: "Alameda", zona: "Sóller", direccion: "Carrer des Metge A. Maiol, 2",
      precio: null, fuente: "web", ll: [39.76628,2.716275], google: [4.9,193],
      horario: ["9:00-14:30", "9:00-14:30", "9:00-14:30", "9:00-14:30", "9:00-14:30", "9:00-14:30", ""],
      descripcion: "Café con libros, cerámica y postales. Pide: el bowl de chía, un scone salado o un bagel. Para una mañana de calma en Sóller.",
      tags: ["especialidad", "matcha", "brunch", "insta", "tranquilo"],
    },
    {
      id: "soma-inca", nombre: "Soma", zona: "Inca", direccion: "Plaça d'Orient, 24",
      precio: null, fuente: "web", ll: [39.7216919,2.9126687], google: [4.8,276],
      horario: [null, "9:00-15:00", null, "9:00-15:00", null, "9:00-13:00", "9:00-13:00"],
      descripcion: "Cálido, acogedor y de lo mejor de la isla para desayunar. Pide: un llonguet o un matcha con galleta. Para el jueves de mercado en Inca.",
      tags: ["especialidad", "matcha", "cookies"],
    },
    {
      id: "corella-fornalutx", nombre: "Corel·la", zona: "Fornalutx", direccion: "Carrer de Jaume Mayol Nadal, 10",
      precio: null, fuente: "web", ll: [39.7818395,2.740818], google: [4.9,282],
      horario: ["9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00"],
      descripcion: "Preciosa y con café hecho con tiempo y cariño. Pide: una cookie y una limonada o un matcha. Para la parada en el pueblo de piedra.",
      tags: ["especialidad", "matcha", "cookies", "insta"],
    },
    {
      id: "blend-andratx", nombre: "Blend", zona: "Port d'Andratx", direccion: "Avinguda de Gabriel Roca i Garcías, 1",
      precio: null, fuente: "web", ll: [39.5452886,2.3905761], google: [4.9,499],
      horario: ["9:00-16:00", "9:00-16:00", null, null, null, "9:00-16:00", "9:00-16:00"],
      descripcion: "Comida fresca frente al puerto, con muchas opciones veganas. Pide: un açaí, los pancakes o un llonguet. Para un brunch de barcos y sol.",
      tags: ["brunch", "vegano", "especialidad"],
    },
    {
      id: "doble-esporles", nombre: "Doble", zona: "Esporles", direccion: "Passeig del Rei, 5",
      precio: null, fuente: "web", ll: [39.6678732,2.577872], google: [4.7,433],
      descripcion: "Tranquilo, ciclista y con unos huevos Benedict de escándalo. Pide: los benedictinos y un flat white. Para la excursión a la Tramuntana.",
      tags: ["especialidad", "brunch", "vegano", "tranquilo"],
    },
    {
      id: "la-mar-dolca", nombre: "La Mar Dolça", zona: "Pollença", direccion: "Carrer de Sant Domingo, 27",
      precio: null, fuente: "web", ll: [39.8752778,3.0169444], google: [4.7,785],
      descripcion: "Tranquilo y con hojaldres y empanadas de la isla. Pide: la tosta de sobrasada y queso o un smoothie. Para el brunch de Pollença.",
      tags: ["brunch", "bolleria", "tranquilo"],
    },
    {
      id: "sa-bakery", nombre: "Sa Bakery", zona: "Manacor", direccion: "Plaça del Convent, 8",
      precio: null, fuente: "web", ll: [39.5691143,3.2073811], google: [4.7,322],
      horario: ["8:30-15:00", "8:30-15:00", null, null, null, null, null],
      descripcion: "Rápidos, amables y con café excelente. Pide: el rollo de canela, el cheesecake o un bagel. Para desayunar en la plaza del Convent.",
      tags: ["especialidad", "canela", "tartaqueso", "brunch"],
    },
    {
      id: "coccum-soller", nombre: "Coccum", zona: "Sóller", direccion: "Carrer d'Isabel II, 2",
      precio: null, fuente: "web", ll: [39.765547,2.7146526], google: [4.8,203],
      descripcion: "Pequeño, acogedor y muy cafetero. Pide: el sándwich de mortadela y una cookie con flat white. Para la parada antes del tranvía.",
      tags: ["especialidad", "matcha", "cookies", "brunch"],
    },
    {
      id: "tentol-alcudia", nombre: "Tentol", zona: "Alcúdia", direccion: "Av. Pere Mas i Reus, 26",
      precio: null, fuente: "web", ll: [39.8314189,3.1094768], google: [4.4,108],
      horario: ["10:00-16:30", "10:00-16:30", "10:00-16:30", "10:00-16:30", "10:00-16:30", "10:00-14:30", "10:00-14:30"],
      descripcion: "Decoración estupenda y terracita al sol. Pide: las tortitas o la tosta de jamón ibérico. Para el brunch de Alcúdia.",
      tags: ["brunch", "terraza", "insta"],
    },
    {
      id: "espai-alcudia", nombre: "Espai Food Lovers", zona: "Alcúdia", direccion: "Carrer de Pollèntia, 12",
      precio: null, fuente: "web", ll: [39.852227,3.1246312], google: [4.8,473],
      horario: ["9:15-14:00", "9:15-14:00", "9:15-14:00", "9:15-14:00", null, "9:15-14:00", "9:15-14:00"],
      descripcion: "Todo bonito, casero y con pan de masa madre. Pide: la quiche, la focaccia o una empanada; hay vegano y sin gluten. Para el brunch de Alcúdia.",
      tags: ["brunch", "vegano", "singluten", "bolleria"],
    },
    {
      id: "bos-pollenca", nombre: "Bo's", zona: "Pollença", direccion: "Carrer del Martell, 6",
      precio: null, fuente: "web", ll: [39.8778369,3.0144192], google: [4.5,361],
      instagram: "bospollenca",
      horario: ["9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", null, "9:00-16:00", "9:00-16:00"],
      descripcion: "Terraza en las escaleras de Pollença y trato de casa. Pide: la focaccia de burrata o un matcha. Para ver pasar la tarde; se paga.",
      tags: ["especialidad", "matcha", "terraza", "brunch"],
    },
    {
      id: "buff-inca", nombre: "Buff", zona: "Inca", direccion: "Avinguda del Bisbe Llompart, 98",
      precio: null, fuente: "web", ll: [39.71914,2.9070013], google: [5.0,127],
      horario: ["", "", "9:00-17:00", "9:00-17:00", "9:00-13:30,19:00-23:00", "9:00-13:30,20:00-23:00", "9:00-13:30"],
      descripcion: "Local muy bonito con helados artesanos. Pide: el cheesecake de pistacho o la tostada de salmón. Para merendar en Inca.",
      tags: ["tartaqueso", "brunch", "insta"],
    },
    {
      id: "dulce-mania", nombre: "Dulce Manía", zona: "Manacor", direccion: "Avinguda de Baix d'es Cos, 6",
      precio: null, fuente: "web", ll: [39.5677456,3.2118425], google: [4.8,162],
      horario: ["9:00-14:00,17:00-21:00", "9:00-14:00,17:00-21:00", "", "9:00-14:00,17:00-21:00", "9:00-14:00,17:00-21:00", "9:00-14:00,17:00-21:00", "9:00-14:00,17:00-21:00"],
      descripcion: "Muy acogedor y con mucha variedad de tostadas. Pide: una tostada de aguacate o algo de pistacho. Para el desayuno de Manacor.",
      tags: ["brunch", "bolleria"],
    },
    {
      id: "can-nas", nombre: "Can Nas", zona: "Pollença", direccion: "Plaça Vella, 2",
      precio: null, fuente: "web", ll: [39.8770936,3.0156643], google: [4.9,298],
      instagram: "cafecannas",
      horario: ["7:30-15:00", "7:30-15:00", "7:30-15:00", "7:30-15:00", "7:30-15:00", "7:30-15:00", "7:30-15:00"],
      descripcion: "Familiar y tranquila en una placita. Pide: la ensaimada del horno o la tarta de zanahoria. Para el desayuno mallorquín de verdad.",
      tags: ["bolleria", "tranquilo", "avena"],
    },
    {
      id: "carsis", nombre: "Carsi's Bakery", zona: "Pollença", direccion: "Carrer de Pius XI, 15",
      precio: null, fuente: "web", ll: [39.8768063,3.0177471], google: [4.9,143],
      horario: ["9:00-19:00", "9:00-19:00", null, null, null, null, null],
      descripcion: "Todo sin gluten y a muy buen precio. Pide: la ensaimada, las medialunas o la tarta de zanahoria. Para celíacos con antojo de isla.",
      tags: ["singluten", "bolleria"],
    },
    {
      id: "rosario-inca", nombre: "Café del Rosario", zona: "Inca", direccion: "Carrer de la Pau, 51",
      precio: null, fuente: "web", ll: [39.7208462,2.9111949], google: [4.7,246],
      horario: ["7:00-15:00", "7:00-15:00", "7:00-15:00", "7:00-15:00", "7:00-15:00", "7:00-13:00", ""],
      descripcion: "Acogedor y en el centro de Inca. Pide: la tarta de queso, un açaí o la tostada de aguacate. Para una parada en la plaza.",
      tags: ["brunch", "tartaqueso"],
    },
    {
      id: "pistacchio-alcudia", nombre: "Pistacchio", zona: "Platja d'Alcúdia", direccion: "Carrer de Teodor Canet, 2",
      precio: null, fuente: "web", ll: [39.8398093,3.1377053], google: [4.5,156],
      horario: ["9:00-20:00", "", "9:00-20:00", "9:00-20:00", "9:00-20:00", "9:00-20:00", "9:00-20:00"],
      descripcion: "Muy cerca de la playa y con buena música. Pide: la tarta de queso, un açaí o algo de pistacho. Para el dulce después del baño.",
      tags: ["tartaqueso", "brunch"],
    },
    {
      id: "mas-q-coffee", nombre: "Más Q Coffee", zona: "Cala Millor", direccion: "Camí de son Moro",
      precio: null, fuente: "web", ll: [39.5883519,3.3827266], google: [4.6,153],
      instagram: "masqcoffee",
      horario: ["9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00"],
      descripcion: "Muy acogedora y bonita, con gente amable. Pide: los rolls, una tarta o la tosta de salmón. Para el desayuno del este de la isla.",
      tags: ["brunch", "bolleria", "insta"],
    },
  ],
};
