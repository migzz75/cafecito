import type { Ciudad } from './tipos';

/*
 * Cafeterías de A Coruña, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (El Debate «cafeterías de especialidad de Galicia», Planomato, El Español Quincemil,
 * Páxinas Galegas, Wanderlog) y de búsquedas por zona en Google Maps; todo contrastado con la ficha de
 * Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const coruna: Ciudad = {
  id: "coruna",
  nombre: "A Coruña",
  actualizado: "diciembre de 2026",
  centro: [43.3680,-8.4040],
  zoom: 14.3,
  bbox: { n: 43.393, s: 43.314, w: -8.45, e: -8.363 },
  cafes: [
    {
      id: "onda", nombre: "Onda Cafe Foundation", zona: "Centro", direccion: "Plaza Vista, 6",
      precio: null, fuente: "web", ll: [43.3697467,-8.4039849], google: [4.6,579],
      descripcion: "Especialidad y brunch con mucho matcha. Pide: french toast, huevos benedictinos, un açaí o una tosta de aguacate. Admiten mascotas; abre todos los días.",
      tags: ["especialidad","matcha","brunch"],
    },
    {
      id: "waco", nombre: "WACO Coffee", zona: "Centro", direccion: "Rúa Alameda, 22",
      precio: null, fuente: "web", ll: [43.3671215,-8.4051646], google: [4.4,995],
      descripcion: "Brunch y especialidad, de las destacadas de Galicia. Pide: tostadas, huevos benedict, banana bread, burrito o el de pulled pork; hay café frío.",
      tags: ["brunch","especialidad","iced"],
    },
    {
      id: "conuco", nombre: "Conuco Coffee Roasters", zona: "Centro", direccion: "Rúa Orzán, 178",
      precio: null, fuente: "web", ll: [43.3691186,-8.405605], google: [4.5,392],
      descripcion: "Tostadores con café de especialidad. Pide: tostadas, tarta de zanahoria o un sándwich de pastrami con un cortado. Abre todos los días de 10:00 a 19:00.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "noto", nombre: "Nöto Café", zona: "Centro", direccion: "Rúa Franja, 59",
      precio: null, fuente: "web", ll: [43.3707944,-8.3987582], google: [5.0,168],
      descripcion: "Especialidad con repostería casera. Pide: bizcocho de limón, brownie o un golfeado con un flat white. Abre todos los días.",
      tags: ["especialidad","bolleria"],
    },
    {
      id: "rina", nombre: "Rina Café", zona: "Centro", direccion: "Rúa Orzán, 60",
      precio: null, fuente: "web", ll: [43.3713598,-8.4017388], google: [4.8,87],
      descripcion: "Especialidad cerca de la playa del Orzán. Pide: un matcha, un affogato o un flat white con tostadas. Abre todos los días.",
      tags: ["especialidad","matcha"],
    },
    {
      id: "dona-barbara", nombre: "Doña Bárbara el Obrador", zona: "Cuatro Caminos", direccion: "Av. Fernández Latorre, 16",
      precio: null, fuente: "web", ll: [43.3597495,-8.4044654], google: [4.8,330],
      instagram: "donabarbara.obrador",
      descripcion: "Obrador con café de especialidad. Pide: la trenza (de canela o de cacao) o un brownie. Cierra lunes y martes; hasta las 16:30.",
      tags: ["especialidad","canela","bolleria"],
    },
    {
      id: "regio-vlend", nombre: "Regio Vlend", zona: "Ciudad Vieja", direccion: "Rúa Panaderas, 24",
      precio: null, fuente: "web", ll: [43.3729652,-8.3984166], google: [4.8,205],
      descripcion: "Cafetería con mucha opción vegana y sin gluten. Pide: un croissant o algo de bollería con un matcha.",
      tags: ["vegano","singluten","matcha","bolleria"],
    },
    {
      id: "goloso", nombre: "Goloso Coffee Counters", zona: "Ciudad Vieja", direccion: "Rúa Praza, 13",
      precio: null, fuente: "web", ll: [43.3720101,-8.3974723], google: [4.8,123],
      instagram: "golosocoffeecounters",
      descripcion: "Barra de especialidad junto al mercado. Pide: un flat white o un matcha con una cookie o algo de pistacho. Abre todos los días; hasta las 16:00.",
      tags: ["especialidad","matcha","cookies"],
    },
    {
      id: "pangea", nombre: "Pangea Brunch", zona: "Centro", direccion: "Rúa Riego de Agua, 31",
      precio: null, fuente: "web", ll: [43.3704031,-8.3980486], google: [4.8,323],
      descripcion: "Brunch en pleno centro. Pide: una tosta de aguacate, huevos benedictinos o medialunas. Abre todos los días de 9:30 a 16:00.",
      tags: ["brunch","bolleria"],
    },
    {
      id: "fabula", nombre: "Fábula Café", zona: "Centro", direccion: "Rúa Alameda, 17",
      precio: null, fuente: "web", ll: [43.3678236,-8.4059393], google: [4.7,360],
      descripcion: "Brunch con sabor venezolano y colombiano. Pide: rollitos de canela, tarta de queso, arepas o una cachapa. Cierra lunes y martes; hasta las 16:00.",
      tags: ["brunch","canela","tartaqueso"],
    },
    {
      id: "santo-agujero", nombre: "Santo Agujero", zona: "Centro", direccion: "Rúa Perillana, 2",
      precio: null, fuente: "web", ll: [43.36854,-8.40539], google: [4.8,115],
      descripcion: "Cafetería original donde puedes escribir en las paredes. Pide: el roll de canela, galletas o red velvet. Cierra a mediodía entre semana.",
      tags: ["canela","cookies","insta"],
    },
    {
      id: "san-gauchito", nombre: "San Gauchito", zona: "Centro", direccion: "Rúa Huertas, 4",
      precio: null, fuente: "web", ll: [43.3678804,-8.4053144], google: [5.0,84],
      instagram: "san.gauchito",
      descripcion: "Cafetería argentina. Pide: chipa, alfajores de dulce de leche o medialunas. Cierra los lunes; hasta las 16:00.",
      tags: ["bolleria"],
    },
    {
      id: "macondo", nombre: "El Café de Macondo", zona: "Centro", direccion: "Rúa San Andrés, 106",
      precio: null, fuente: "web", ll: [43.3691341,-8.4042195], google: [4.6,1305],
      descripcion: "Café bohemio y mítico, con plantas, cuadros, ajedrez y juegos de mesa. Para quedar y echar la tarde. Cierra a mediodía y los domingos; los fines de semana, hasta tarde.",
      tags: ["tranquilo","insta"],
    },
    {
      id: "sucre", nombre: "Sucre coffee & bakery", zona: "Centro", direccion: "Rúa Olmos, 10",
      precio: null, fuente: "web", ll: [43.3697586,-8.4018387], google: [4.4,635],
      descripcion: "Para merendar dulce en el centro. Pide: un batido o smoothie con brownie, tarta de queso o bizcocho. Abre todos los días hasta tarde.",
      tags: ["bolleria","tartaqueso"],
    },
    {
      id: "miss-maruja", nombre: "Miss Maruja", zona: "Centro", direccion: "Rúa Zalaeta, 4",
      precio: null, fuente: "web", ll: [43.3731103,-8.4001716], google: [4.4,3419],
      descripcion: "Decoración vintage con vajilla bonita, muy de foto. Pide: tostas, carrot cake o huevo poché. Admiten perros; abre todos los días.",
      tags: ["brunch","insta"],
    },
    {
      id: "qkinhas", nombre: "Qkinhas", zona: "Cuatro Caminos", direccion: "Rúa Costa da Unión, 3",
      precio: null, fuente: "web", ll: [43.3618897,-8.4083253], google: [4.8,338],
      descripcion: "Las galletas virales de TikTok. Pide: una galleta (la de maracuyá) con un matcha. Cierra a mediodía y los domingos.",
      tags: ["cookies","matcha","insta"],
    },
    {
      id: "lala-green", nombre: "Lala Green", zona: "Riazor", direccion: "Rúa Manuel Murguía (Casa del Agua)",
      precio: null, fuente: "web", ll: [43.3688552,-8.4198068], google: [4.7,320],
      descripcion: "Desayunos y comida saludable. Pide: un matcha, un batido o una tosta de salmón; a mediodía, poke o ensalada. Cierra los domingos.",
      tags: ["brunch","matcha"],
    },
    {
      id: "melys", nombre: "Mely's Brunch and Cake", zona: "Riazor", direccion: "Av. Calvo Sotelo, 3",
      precio: null, fuente: "web", ll: [43.366906,-8.4133387], google: [4.9,48],
      descripcion: "Brunch pequeño y con buen ambiente. Pide: tostas y una tarta. Cierra los miércoles; hasta las 16:00.",
      tags: ["brunch"],
    },
    {
      id: "afrutado", nombre: "Afrutado", zona: "Riazor", direccion: "Av. Gramela, 7",
      precio: null, fuente: "web", ll: [43.3609624,-8.4170313], google: [4.9,183],
      descripcion: "Cafetería de barrio con buen producto. Pide: pancakes (los de lotus) o una tosta.",
      tags: ["brunch"],
    },
    {
      id: "olivella", nombre: "Olivella Cakes", zona: "Os Mallos", direccion: "Ronda de Outeiro, 220",
      precio: null, fuente: "web", ll: [43.3579864,-8.4187267], google: [4.9,309],
      descripcion: "Cafetería y pastelería. Pide: tarta tres leches, bizcocho o un batido; también hay empanadas. Cierra a mediodía y los domingos.",
      tags: ["bolleria"],
    },
    {
      id: "the-coffee-juan-florez", nombre: "The Coffee", zona: "Juan Flórez", direccion: "Rúa Juan Flórez, 9",
      precio: null, fuente: "web", ll: [43.3658891,-8.4083128], google: [4.6,150],
      horario: ["8:30-13:00,16:00-19:00", "8:30-13:00,16:00-19:00", "8:30-13:00,16:00-19:00", "8:30-13:00,16:00-19:00", null, "9:30-13:00,16:00-19:00", ""],
      descripcion: "Local mínimo donde pides en una tablet. Pide: el ichigo matcha, con fresa y vainilla. Para un matcha distinto entre tienda y tienda.",
      tags: ["matcha", "iced", "especialidad"],
    },
    {
      id: "mos-moris", nombre: "Mos Moris", zona: "A Gaiteira", direccion: "Rúa Gaiteira, 47",
      precio: null, fuente: "web", ll: [43.3544921,-8.3987944], google: [4.9,124],
      horario: ["9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00", "9:00-14:00", ""],
      descripcion: "Acogedor, bonito y de lo mejor de su zona. Pide: un café de especialidad con galleta o una tosta. Para desayunar cerca de la estación.",
      tags: ["especialidad", "matcha", "cookies", "brunch"],
    },
    {
      id: "dadi-coffee", nombre: "Dadi", zona: "Oleiros", direccion: "Av. Santa Cristina, 2",
      precio: null, fuente: "web", ll: [43.3349918,-8.377848], google: [4.3,476],
      horario: ["9:00-20:30", "9:00-20:30", null, "9:00-20:30", null, "9:00-20:30", "9:00-20:30"],
      descripcion: "Junto al paseo de Santa Cristina, para después de correr. Pide: un bowl de açaí, un batido o una tosta. Para el brunch sano con playa al lado.",
      tags: ["brunch", "vegano"],
    },
    {
      id: "veracruz-boutique", nombre: "Veracruz Boutique", zona: "Centro", direccion: "Avenida Finisterre, 3",
      precio: null, fuente: "web", ll: [43.3668348,-8.4092909], google: [4.4,746],
      horario: ["7:30-14:30,16:00-20:30", "7:30-14:30,16:00-20:30", null, "7:30-14:30,16:00-20:30", null, "9:00-14:30,16:00-20:30", "9:00-14:30,16:00-20:30"],
      descripcion: "Para muchos, la mejor bollería de Coruña. Pide: el roll de canela o el cruasán relleno de pistacho. Para el capricho dulce del día.",
      tags: ["canela", "bolleria"],
    },
    {
      id: "nole-brunch", nombre: "NoLe", zona: "Culleredo", direccion: "Rúa Rafael Alberti",
      precio: null, fuente: "web", ll: [43.3259476,-8.3816661], google: [4.9,110],
      horario: ["", "8:00-22:00", "8:00-22:00", "8:00-22:00", null, "9:00-22:00", "9:00-21:00"],
      descripcion: "Trato de diez y detalles para tu perro. Pide: la tosta de burrata o la de jamón. Para el brunch de domingo cerca del aeropuerto.",
      tags: ["brunch", "bolleria"],
    },
    {
      id: "habaziro", nombre: "Habaziro", zona: "A Coruña", direccion: "Rúa Luís Quintas Goyanes, 2",
      precio: null, fuente: "web", ll: [43.3426738,-8.4034681], google: [4.4,2185],
      horario: ["7:30-14:30,16:00-20:30", "7:30-14:30,16:00-20:30", null, "7:30-14:30,16:00-20:30", null, "9:00-14:30,16:00-20:30", "9:00-14:30,16:00-20:30"],
      descripcion: "Tartas y bollería que se repiten seguro. Pide: el roll de canela, la caracola o un cruasán. Para el café con premio de media tarde.",
      tags: ["canela", "bolleria", "especialidad"],
    },
    {
      id: "migas-coruna", nombre: "Migas", zona: "Monte Alto", direccion: "R. la Torre, 102",
      precio: null, fuente: "web", ll: [43.3779607,-8.3981813], google: [4.5,249],
      instagram: "migasdulcesbocados",
      horario: ["9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00", "9:00-14:00,17:00-20:00", null, "10:00-14:00,17:00-20:00", "10:00-14:00"],
      descripcion: "Cupcakes, tartas bonitas y opciones veganas y sin gluten. Pide: el cinnamon roll, la carrot cake o las tortitas. Para celebrar en Monte Alto.",
      tags: ["vegano", "singluten", "canela", "bolleria"],
    },
    {
      id: "chef-urbano", nombre: "El Chef Urbano", zona: "A Coruña", direccion: "Av. Navarra, 37",
      precio: null, fuente: "web", ll: [43.3808094,-8.399658], google: [4.7,161],
      horario: [null, "8:30-20:30", null, "8:30-20:30", null, "8:30-20:30", "8:30-20:30"],
      descripcion: "Producto de calidad y desayunos de los que alimentan. Pide: la torrija de brioche, un bowl o un matcha. Para un buen brunch si andas cerca.",
      tags: ["brunch", "matcha"],
    },
  ],
};
