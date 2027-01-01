import type { Ciudad } from './tipos';

/*
 * Cafeterías de Girona, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Arrival Guides, Time Out, Wanderlog), de Gemini con Google Maps y de búsquedas en Google Maps; todo contrastado
 * con la ficha de Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su web oficial o en su ficha de Maps
 */
export const girona: Ciudad = {
  id: "girona",
  nombre: "Girona",
  actualizado: "diciembre de 2026",
  centro: [41.983, 2.8225],
  zoom: 14.4,
  bbox: { n: 42.212, s: 41.95, w: 2.47, e: 2.86 },
  cafes: [
    {
      id: "oniria", nombre: "Oniria Cafè", zona: "Centro", direccion: "C. del Nord, 11",
      precio: null, fuente: "web", ll: [41.9849544,2.8225204], google: [4.9,299],
      instagram: "oniriacafe",
      descripcion: "Para muchos, el café número uno de Girona: aquí se viene a aprender. Pide: un flat white o el grano que te recomienden, con algo de hojaldre. Solo mañanas; domingos y lunes cierra.",
      tags: ["especialidad"],
    },
    {
      id: "verd", nombre: "Verd", zona: "Barri Vell", direccion: "C. de la Força, 14",
      precio: null, fuente: "web", ll: [41.98635,2.82524], google: [4.8,758],
      instagram: "verd_girona",
      descripcion: "Brunch generoso camino de la catedral, con trato de diez. Pide: la tarta de queso, la torrija o el bowl de açaí con un chai. Abre todos los días hasta las 17:00.",
      tags: ["brunch","tartaqueso"],
    },
    {
      id: "originem", nombre: "Originem", zona: "Barri Vell", direccion: "C. de la Força, 1",
      precio: null, fuente: "web", ll: [41.9854413,2.8252165], google: [4.7,1596],
      instagram: "originem.cat",
      descripcion: "Especialidad con producto local y casi sin residuos, y un balconcito muy disputado. Pide: un xuixo, el dulce típico de Girona, con tu café. Abre todos los días hasta las 20:00.",
      tags: ["especialidad","insta","bolleria"],
    },
    {
      id: "tramuntana", nombre: "Tramuntana", zona: "Centro", direccion: "C. de les Hortes, 2",
      precio: null, fuente: "web", ll: [41.9846883,2.8237016], google: [4.9,137],
      instagram: "tramuntana_girona",
      descripcion: "Café de especialidad, vinos y cerámica en un local pequeño junto al puente. Pide: un flat white o un matcha servido en taza de alfarería. Para a mediodía entre semana; domingos cierra.",
      tags: ["especialidad","matcha","insta"],
    },
    {
      id: "mes-brots", nombre: "+Brots", zona: "Barri Vell", direccion: "C. de la Força, 1",
      precio: null, fuente: "web", ll: [41.9854764,2.8252006], google: [4.8,737],
      descripcion: "Crepes, bagels y bowls sanos en pleno casco antiguo. Pide: un crep, la tarta de queso o la carrot cake; muchas opciones sin gluten. Suele abrir hasta las 20:00; miércoles cierra.",
      tags: ["singluten","tartaqueso","brunch"],
    },
    {
      id: "la-fabrica", nombre: "La Fábrica", zona: "Barri Vell", direccion: "C. de la Llebre, 3",
      precio: null, fuente: "web", ll: [41.983936,2.825969], google: [4.5,4403],
      instagram: "lafabricagirona",
      descripcion: "El café de los ciclistas que puso a Girona en el mapa del café. Pide: la avocado toast, el gofre o un bagel. Abre todos los días hasta las 17:00; se llena.",
      tags: ["especialidad","brunch","insta"],
    },
    {
      id: "espresso-mafia", nombre: "Espresso Mafia", zona: "Barri Vell", direccion: "C. de la Cort Reial, 5",
      precio: null, fuente: "web", ll: [41.9846498,2.8250666], google: [4.4,2143],
      instagram: "espressomafia",
      descripcion: "Local bajo arcos de piedra y café muy serio. Pide: un cortado o un cold brew con el rollo de canela o el xuixo; en verano, un affogato. Abre todos los días.",
      tags: ["especialidad","canela","iced"],
    },
    {
      id: "federal", nombre: "Federal Café", zona: "Barri Vell", direccion: "C. de la Força, 9",
      precio: null, fuente: "web", ll: [41.9856762,2.8251119], google: [4.3,1544],
      instagram: "thefederalcafe",
      descripcion: "Brunch de estilo australiano en dos plantas y con terraza. Pide: los huevos benedictinos, la shakshuka o el halloumi. Abre todos los días; domingos, hasta las 16:00.",
      tags: ["brunch","terraza","insta"],
    },
    {
      id: "la-comuna", nombre: "La Comuna", zona: "Sant Pere", direccion: "C. del Bellaire, 7",
      precio: null, fuente: "web", ll: [41.9889947,2.8249733], google: [4.5,635],
      descripcion: "Buen rollo, bicis y mucha opción vegana al norte del casco. Pide: el burrito de desayuno, la avocado toast o una galleta. Abre todos los días hasta las 16:00.",
      tags: ["vegano","brunch","cookies"],
    },
    {
      id: "la-maglia", nombre: "La Maglia", zona: "Barri Vell", direccion: "Pujada de Sant Domènec, 6",
      precio: null, fuente: "web", ll: [41.9849078,2.8263024], google: [4.6,159], marca: "La Maglia",
      descripcion: "Café y boutique ciclista en una de las cuestas más bonitas de Girona. Pide: un capuchino con leche de avena o un matcha y un trozo de bizcocho. Abre todos los días.",
      tags: ["especialidad","avena","matcha","insta"],
    },
    {
      id: "selva", nombre: "Selva", zona: "Eixample", direccion: "C. Migdia, 15",
      precio: null, fuente: "web", ll: [41.976512,2.820895], google: [4.6,268],
      descripcion: "Cocina tropical y café de especialidad, con carta apta para celíacos. Pide: una arepa, una empanada o un bowl. Puede haber espera; cierra a las 16:00 y domingos no abre.",
      tags: ["singluten","especialidad","brunch"],
    },
    {
      id: "bali-rambla", nombre: "Bali Rambla", zona: "Centro", direccion: "Rambla de la Llibertat, 14",
      precio: null, fuente: "web", ll: [41.9831235,2.8240813], google: [4.6,146], marca: "Bali Coffee & Brunch",
      instagram: "balicoffeeandbrunch",
      descripcion: "Terraza en plena Rambla para ver pasar la vida. Pide: un smoothie, un crep, un bagel o un poke. Abre todos los días, casi siempre hasta las 20:00.",
      tags: ["terraza","brunch"],
    },
    {
      id: "bali-shantee", nombre: "Bali Shantee", zona: "Eixample", direccion: "C. de Joan Maragall, 22",
      precio: null, fuente: "web", ll: [41.9792564,2.8207813], google: [4.3,803], marca: "Bali Coffee & Brunch",
      instagram: "balicoffeeandbrunch",
      descripcion: "El Bali más tranquilo, con decoración preciosa lejos de los turistas. Pide: los pancakes, la tosta de aguacate o un matcha; opciones veganas. Domingos cierra.",
      tags: ["brunch","matcha","vegano","insta"],
    },
    {
      id: "celeiro", nombre: "Celeiro", zona: "Santa Eugènia", direccion: "C. de Tomàs Carreras Artau, 1",
      precio: null, fuente: "web", ll: [41.973393,2.8032756], google: [4.9,56],
      descripcion: "Cafetería brasileña acogedora, de barrio y con muy buen ambiente. Pide: el pão de queijo o un pastel frito con tu café. Abre todos los días; domingos, solo por la mañana.",
      tags: ["bolleria"],
    },
    {
      id: "lantiga", nombre: "L'Antiga", zona: "Centro", direccion: "Pl. del Vi, 8",
      precio: null, fuente: "web", ll: [41.9830254,2.824464], google: [4.3,1055],
      descripcion: "La chocolatería tradicional de Girona, con terraza en la plaza del Ayuntamiento. Pide: un chocolate a la taza con melindros o la ensaimada. Entre semana hasta las 20:00; domingos cierra.",
      tags: ["clasico","terraza"],
    },
    {
      id: "shots-girona", nombre: "Shots", zona: "Eixample", direccion: "Carrer Bisbe Lorenzana, 47",
      precio: [2], precioVisto: "diciembre de 2026", fuente: "web", ll: [41.9787176,2.8188447], google: [4.6,618],
      horario: [null, "8:00-17:00", null, "8:00-17:00", null, "8:00-14:00", null],
      descripcion: "Bonito, limpio y cerca de la estación. Pide: una crep, un açaí o una tostada con matcha. Para un brunch antes del tren.",
      tags: ["brunch", "matcha", "vegano", "insta"],
    },
    {
      id: "nonita-girona", nombre: "Nonita", zona: "Eixample", direccion: "Carrer de la Sèquia, 25",
      precio: null, fuente: "web", ll: [41.9829677,2.8189987], google: [4.5,136],
      instagram: "nonita_coffee_bar",
      horario: ["7:30-16:00", "7:30-16:00", "7:30-16:00", "7:30-16:00", "7:30-16:00", "", ""],
      descripcion: "Chiquito y de desayuno tranquilo. Pide: una tostada con un chai latte de avena. Para empezar el día sin turistas alrededor.",
      tags: ["brunch", "matcha", "avena", "tranquilo"],
    },
    {
      id: "coffee-point-besalu", nombre: "Coffee Point", zona: "Besalú", direccion: "Avinguda President Lluís Companys, 16",
      precio: null, fuente: "web", ll: [42.2003368,2.6974122], google: [4.8,205],
      horario: ["8:00-13:00,15:00-19:00", null, null, "8:00-13:00,15:00-19:00", null, "9:00-14:00", "9:00-13:00"],
      descripcion: "Pequeña, con mucho encanto y dibujo en cada café. Pide: el cheesecake, una crep o la tostada de hummus. Para después de cruzar el puente.",
      tags: ["especialidad", "tartaqueso", "brunch", "insta"],
    },
    {
      id: "passeig-olot", nombre: "El Passeig", zona: "Olot", direccion: "Passeig Barcelona, 1",
      precio: null, fuente: "web", ll: [42.1792774,2.485069], google: [4.9,67],
      horario: ["8:00-13:00", "8:00-13:00", null, "8:00-13:00", null, "8:00-13:00", ""],
      descripcion: "Ensaimadas enormes en el paseo de Olot. Pide: la grande, o el cruasán de pistacho. Para antes de la Fageda.",
      tags: ["bolleria"],
    },
    {
      id: "joncake-girona", nombre: "JonCake", zona: "Barri Vell", direccion: "Rambla de la Llibertat, 44",
      precio: null, fuente: "web", ll: [41.9841853,2.8244662], google: [4.6,327],
      horario: [null, "8:30-18:00", null, "8:30-18:00", null, "8:00-20:00", "8:00-20:00"],
      descripcion: "Todo cheesecake, dulces y de queso con carácter. Pide: la de pistacho, la de Idiazabal o la de queso azul. Para queseros que se atreven.",
      tags: ["tartaqueso", "especialidad"],
    },
    {
      id: "domestique", nombre: "Domestique", zona: "Barri Vell", direccion: "Rambla de la Llibertat, 25",
      precio: null, fuente: "web", ll: [41.9841496,2.8239817], google: [4.3,149],
      instagram: "domestique.cafe",
      horario: ["8:30-17:00", "8:30-17:00", "8:30-17:00", "8:30-17:00", "8:30-20:00", "8:30-20:00", "10:00-19:00"],
      descripcion: "Templo ciclista en la Rambla. Pide: el banana bread o un sándwich con café de especialidad. Para la foto con la bici aparcada.",
      tags: ["especialidad"],
    },
    {
      id: "la-llavor-besalu", nombre: "La Llavor", zona: "Besalú", direccion: "Carrer del Forn, 1",
      precio: null, fuente: "web", ll: [42.1985947,2.6981074], google: [4.8,150],
      marca: "La Llavor",
      horario: ["9:00-13:30", "9:00-13:30", null, "9:00-13:30", null, "9:00-17:00", "9:00-13:30"],
      descripcion: "Espectacular café en pueblo medieval. Pide: el roll de canela, el açaí o un flat white. Para la ruta en bici por la Garrotxa.",
      tags: ["especialidad", "canela", "brunch"],
    },
  ],
};
