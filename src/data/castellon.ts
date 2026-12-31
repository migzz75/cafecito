import type { Ciudad } from './tipos';

/*
 * Cafeterías de Castellón de la Plana, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Guía Repsol, Wanderlog), de Gemini con Google Maps y de búsquedas en Google Maps; todo contrastado
 * con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps
 */
export const castellon: Ciudad = {
  id: "castellon",
  nombre: "Castellón",
  actualizado: "diciembre de 2026",
  centro: [39.9845, -0.043],
  zoom: 14,
  bbox: { n: 40.068, s: 39.922, w: -0.112, e: 0.081 },
  cafes: [
    {
      id: "sin-filtro", nombre: "Sin Filtro", zona: "Centro", direccion: "Av. de Pérez Galdós, 3",
      precio: null, fuente: "web", ll: [39.9857915,-0.0435645], google: [4.9,292],
      descripcion: "Especialidad con mucha pasión y opciones veganas; admiten mascotas. Pide: una cookie, un alfajor o el rollo de canela con tu café. Abre sábados y domingos; entre semana, mira el horario antes.",
      tags: ["especialidad","cookies","canela","vegano"],
    },
    {
      id: "touch", nombre: "Touch Coffee & Bakery", zona: "Centro", direccion: "C. de Germà Colón, 4",
      precio: null, fuente: "web", ll: [39.98675,-0.04262], google: [4.9,59],
      instagram: "touchmoretime",
      descripcion: "Proyecto nuevo con obrador propio y muy buena pinta. Pide: el postre del día, un brownie o el roll de canela con un matcha. Abre todos los días hasta las 16:00; domingos, hasta las 15:00.",
      tags: ["especialidad","canela","matcha"],
    },
    {
      id: "kofu", nombre: "Kofu", zona: "Centro", direccion: "Pl. del Jutge Borrull, 27",
      precio: null, fuente: "web", ll: [39.9838959,-0.0358799], google: [4.6,586],
      instagram: "kofubrunch",
      descripcion: "Café de especialidad y bollería a cualquier hora, con un Solete Repsol en la puerta. Pide: los huevos benedictinos, el waffle o la focaccia. Abre todos los días; domingos, solo mañana.",
      tags: ["especialidad","brunch","bolleria"],
    },
    {
      id: "coela", nombre: "Coela", zona: "Sur", direccion: "C. del Riu Tiétar, 4",
      precio: null, fuente: "web", ll: [39.9765736,-0.0369033], google: [4.6,148],
      instagram: "coela.coffee",
      descripcion: "Bonito, cómodo y tranquilo, con raciones generosas y precio razonable. Pide: el cinnamon roll, la focaccia, los huevos benedictinos o un matcha. Abre todos los días hasta las 20:00.",
      tags: ["especialidad","brunch","canela","matcha"],
    },
    {
      id: "kikas", nombre: "Kika's Coffee & Brunch", zona: "Oeste", direccion: "C. del Riu Adra, 24",
      precio: null, fuente: "web", ll: [39.9780652,-0.0530202], google: [4.7,403],
      descripcion: "Brunch con muchas opciones sin gluten y meriendas ricas. Pide: los pancakes, una tosta o la tarta de queso. Sobre todo de mañanas; algunas tardes entre semana también abre.",
      tags: ["brunch","singluten","tartaqueso"],
    },
    {
      id: "kahua", nombre: "Kahua El Olivo", zona: "Sur", direccion: "Pl. de Vilanova d'Alcolea, 5",
      precio: null, fuente: "web", ll: [39.9758216,-0.0477944], google: [4.9,220],
      descripcion: "Brunch de los mejor valorados, con café de orígenes como Costa Rica. Pide: la tosta de aguacate y salmón con huevo poché, un matcha o algo de pistacho. Lunes cierra; algunas tardes abre.",
      tags: ["especialidad","brunch","matcha"],
    },
    {
      id: "lart", nombre: "L'Art Cafetería", zona: "Centro", direccion: "Av. del Rei En Jaume, 54",
      precio: null, fuente: "web", ll: [39.986137,-0.0401427], google: [4.8,45],
      instagram: "lart_cafeteria",
      descripcion: "Preciosa, con música suave y una segunda planta para quedarse un rato. Pide: un dulce para merendar o el rgaif, una torta marroquí. Abre mañana y tarde, también en domingo; lunes cierra.",
      tags: ["insta","tranquilo"],
    },
    {
      id: "oh-my-bowl", nombre: "Oh My Bowl", zona: "Centro", direccion: "Av. del Rei En Jaume, 36",
      precio: null, fuente: "web", ll: [39.9858932,-0.0401386], google: [4.4,500],
      instagram: "ohmybowl_coffee_brunch",
      descripcion: "Bowls de açaí, batidos y tostadas en plena avenida. Pide: un açaí o la tostada de salmón y aguacate; hay opciones sin gluten. Abre todos los días de 9:00 a 20:45, sin parón.",
      tags: ["brunch","singluten"],
    },
    {
      id: "sirope", nombre: "Sirope Brunch", zona: "Centro", direccion: "C. d'Alloza, 14",
      precio: null, fuente: "web", ll: [39.9852778,-0.0397222], google: [4.6,1302],
      descripcion: "Un clásico del brunch castellonense, lleno de plantas. Pide: la red velvet, la quiche o la tostada de queso crema, aguacate y pistacho. Abre por la mañana hasta las 15:30; domingos cierra.",
      tags: ["brunch","insta"],
    },
    {
      id: "estacion-cafe", nombre: "Estación Café", zona: "Estación", direccion: "C. del Cronista Muntaner, 11",
      precio: null, fuente: "web", ll: [39.9876851,-0.0515119], google: [4.9,97],
      descripcion: "Café argentino al lado de la estación, perfecto antes del tren. Pide: un alfajor de maicena, que los bordan, o una tostada. Tiene terraza y buen precio; solo mañanas entre semana.",
      tags: ["terraza"],
    },
    {
      id: "madre-superiora", nombre: "Madre Superiora", zona: "Benicàssim", direccion: "Carrer Sant Tomàs, 131",
      precio: null, fuente: "web", ll: [40.0564526,0.066219], google: [4.7,265],
      horario: ["", "9:00-24:00", "9:00-13:30", "9:00-13:30", "", "9:00-13:30", "9:00-13:30"],
      descripcion: "Tueste impecable y buena música. Pide: un cortado o lo que te recomiende el barista. Para el café más serio de Benicàssim.",
      tags: ["especialidad"],
    },
    {
      id: "minis-bakery", nombre: "Mini's Coffee Bakery", zona: "Benicàssim", direccion: "Carrer Sant Tomàs, 32",
      precio: null, fuente: "web", ll: [40.0546713,0.0631784], google: [4.6,112],
      horario: ["9:00-13:30,16:30-20:00", "9:00-13:30,16:30-20:00", null, null, null, "9:00-13:30,16:30-20:00", "9:00-13:30,16:30-20:00"],
      descripcion: "Nació en memoria de una perrita, así que tu perro es bienvenido. Pide: una galleta o la red velvet con matcha. Para merendar con ternura.",
      tags: ["cookies", "matcha", "bolleria"],
    },
    {
      id: "herbote", nombre: "Herboté", zona: "Vila-real", direccion: "Av. França, 37",
      precio: null, fuente: "web", ll: [39.9340494,-0.096564], google: [4.9,42],
      horario: ["9:00-14:00,17:00-21:00", "9:00-14:00,17:00-21:00", "9:00-14:00,17:00-21:00", "9:00-14:00,17:00-21:00", "9:00-14:00,17:00-21:00", "10:00-14:00,17:00-21:00", ""],
      descripcion: "Muy acogedor y tranquilo, con bisutería para curiosear. Pide: una tarta, un batido o los tequeños; hay opciones veganas. Para una tarde mágica.",
      tags: ["vegano", "matcha", "tranquilo", "avena"],
    },
    {
      id: "caprice-niko", nombre: "Caprice by Niko", zona: "Castellón", direccion: "Av. Rei En Jaume, 56",
      precio: null, fuente: "web", ll: [39.9861423,-0.0400229], google: [4.7,361],
      horario: ["8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:00", "8:00-21:30", "9:00-21:30", "9:00-21:00"],
      descripcion: "Chicas encantadoras y vitrina golosa. Pide: algo de pistacho, un batido o una tostada. Para la merienda en el centro.",
      tags: ["bolleria", "insta"],
    },
    {
      id: "simplee", nombre: "Simplee", zona: "Castellón", direccion: "C. de la Trinitat, 94",
      precio: null, fuente: "web", ll: [39.9822858,-0.0402305], google: [4.9,167],
      horario: ["10:00-13:00,16:00-21:00", "10:00-13:00,16:00-21:00", "10:00-13:00,16:00-21:00", null, null, "10:00-13:00,16:00-21:00", "10:00-13:00,16:00-21:00"],
      descripcion: "Açaí con todos los toppings que quieras. Pide: el bowl con fruta y granola. Para después de entrenar.",
      tags: ["vegano"],
    },
    {
      id: "amada-castellon", nombre: "Amada", zona: "Castellón", direccion: "C. Joaquín García Girona, 52",
      precio: null, fuente: "web", ll: [39.9897677,-0.0629788], google: [4.8,130],
      horario: ["8:30-14:00,16:30-20:30", "8:30-14:00,16:30-20:30", "", "8:30-14:00,16:30-20:30", "8:30-14:00,16:30-20:30", "8:30-14:00", "8:30-14:00"],
      descripcion: "Un rincón súper acogedor que supera lo que te cuentan. Pide: la tosta de salmón y un café con avena. Para desayunar cerca de la uni.",
      tags: ["brunch", "avena"],
    },
  ],
};
