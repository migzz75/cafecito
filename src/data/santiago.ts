import type { Ciudad } from './tipos';

/*
 * Cafeterías de Santiago de Compostela, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Planomato «La nueva ruta del café de especialidad», Guía Repsol, Directo al Paladar,
 * El Español, Culture Trip, Wanderlog) y de búsquedas por zona en Google Maps; todo contrastado con la ficha de
 * Google Maps (nota, dirección, pin, horario y temas de las reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const santiago: Ciudad = {
  id: "santiago",
  nombre: "Santiago de Compostela",
  actualizado: "diciembre de 2026",
  centro: [42.8790,-8.5440],
  zoom: 14.2,
  bbox: { n: 42.91, s: 42.85, w: -8.58, e: -8.50 },
  cafes: [
    {
      id: "casa-12", nombre: "Casa 12", zona: "Casco Histórico", direccion: "Rúa do Preguntoiro, 12",
      precio: null, fuente: "web", ll: [42.8806581,-8.5425948], google: [4.8,464],
      descripcion: "Especialidad, dulces y brunch en pleno casco viejo. Pide: tarta de queso, banana bread, una tosta de aguacate o un matcha. Abre todos los días de 7:30 a 22:00, perfecto para cualquier hora.",
      tags: ["especialidad","brunch","matcha","tartaqueso"],
    },
    {
      id: "shot-me-coffee", nombre: "Shot me coffee", zona: "Concheiros", direccion: "Rúa dos Concheiros, 36",
      precio: null, fuente: "web", ll: [42.88319,-8.53403], google: [4.9,695],
      descripcion: "Tostadores con tueste ligero, de lo mejor de la ciudad. Pide: un flat white con cinnamon roll, banana bread o una tostada; hay opciones veganas. Cierra a las 16:00 (a las 14:00 el fin de semana).",
      tags: ["especialidad","canela","vegano","brunch"],
    },
    {
      id: "mori-rhin", nombre: "Mori Cafés Especiais", zona: "Casco Histórico", direccion: "Rúa Nova, 32",
      precio: null, fuente: "web", ll: [42.8785464,-8.5437502], google: [4.7,749],
      descripcion: "Tostador gallego de toda la vida pasado a la especialidad, en un local con historia. Pide: tostadas, tarta de queso, un capuchino o un gofre. Abre todos los días; el domingo cierra a las 16:30.",
      tags: ["especialidad","tartaqueso","brunch"],
    },
    {
      id: "adelia", nombre: "Adèlia Café", zona: "Casco Histórico", direccion: "Praza de San Miguel dos Agros, 6",
      precio: null, fuente: "web", ll: [42.88224,-8.54329], google: [4.7,1045],
      descripcion: "Rincón hygge con madera y plantas, muy cerca de la catedral. Pide: su famosa tarta de queso, un rollo de canela o tostas de masa madre. Hay opciones sin gluten; abre todos los días de 9:00 a 20:00.",
      tags: ["especialidad","tartaqueso","canela","singluten","insta","tranquilo"],
    },
    {
      id: "3-cafe", nombre: "3 Café", zona: "Casco Histórico", direccion: "Rúa Travesa, 4",
      precio: null, fuente: "web", ll: [42.8815961,-8.5412312], google: [4.8,107],
      descripcion: "Cafetería pequeña y con encanto, con un ventanal que gusta mucho. Pide: una limonada o una horchata casera con tostadas. Cierra a las 15:00 (a las 19:00 viernes y sábado).",
      tags: ["insta","tranquilo"],
    },
    {
      id: "reis-coffee", nombre: "Reis Coffee Co.", zona: "Ensanche", direccion: "Av. de Rosalía de Castro, 57",
      precio: null, fuente: "web", ll: [42.8743896,-8.5516087], google: [4.8,127],
      instagram: "reiscoffee.co",
      descripcion: "Apertura reciente que tuesta su propio café. Pide: un flat white con bizcocho, brownie o un croissant; hay galletas de avena. Cierra a mediodía (14:00-15:00) y los domingos.",
      tags: ["especialidad","bolleria","cookies"],
    },
    {
      id: "cascara", nombre: "Cáscara Café & Brunch", zona: "Casco Histórico", direccion: "Rúa da Troia, 6",
      precio: null, fuente: "web", ll: [42.8814405,-8.543247], google: [4.8,676],
      descripcion: "Brunch sano con café de especialidad y tartas caseras. Pide: tosta de aguacate, un bowl con granola, waffles o la de calabaza y ricotta. Cierra los miércoles; entre semana, a las 17:00.",
      tags: ["brunch","especialidad"],
    },
    {
      id: "bruma", nombre: "Bruma Coffee Shop", zona: "Casco Histórico", direccion: "Praza de Entrepraciñas, 4",
      precio: null, fuente: "web", ll: [42.8792896,-8.5422984], google: [4.5,932],
      descripcion: "Pioneros de la especialidad en Santiago, con su propio tostador. Pide: un flat white o una Chemex, con rol de canela o bizcocho. Cierra los domingos y el sábado a las 16:00.",
      tags: ["especialidad","canela"],
    },
    {
      id: "nomada", nombre: "Nömada Café", zona: "Ensanche", direccion: "Rúa da Espiñeira, 2",
      precio: null, fuente: "web", ll: [42.8718966,-8.5568341], google: [4.8,165],
      descripcion: "Desayunos con toque marroquí y buen ambiente. Pide: tostadas, humus, crepes o baghrir con algo dulce. Solo mañanas (hasta las 14:00; el lunes, 17:00) y cierra el fin de semana.",
      tags: ["brunch"],
    },
    {
      id: "acafecafe", nombre: "aCafeCafe", zona: "Mercado de Abastos", direccion: "Praza de San Fiz de Solovio",
      precio: null, fuente: "web", ll: [42.8792672,-8.5418768], google: [4.6,259],
      descripcion: "Café de especialidad con Solete Repsol junto al Mercado de Abastos, con producto gallego. Pide: un V60 o un café con leche con tostadas. Cierra a las 14:00 (algunas noches reabre) y los domingos.",
      tags: ["especialidad"],
    },
    {
      id: "eiqui", nombre: "Eiquí Café", zona: "San Pedro", direccion: "Rúa de San Pedro, 17",
      precio: null, fuente: "web", ll: [42.8816481,-8.5390263], google: [4.8,99],
      instagram: "eiqui.cafe",
      descripcion: "Rincón de barrio que rota tostadores nacionales. Pide: el brownie de pistacho o cualquier dulce casero, con un café de especialidad. Cierra a mediodía y el fin de semana.",
      tags: ["especialidad","bolleria","tranquilo"],
    },
    {
      id: "black-cat", nombre: "Black Cat", zona: "San Pedro", direccion: "Rúa de San Pedro, 3",
      precio: null, fuente: "web", ll: [42.8818658,-8.5394303], google: [4.9,207],
      descripcion: "Cafetería 100 % vegana a la entrada del Camino. Pide: un croissant o un pastel de nata veganos; a mediodía, hamburguesa de seitán. Abre de jueves a domingo, de 9:00 a 16:00.",
      tags: ["vegano","bolleria"],
    },
    {
      id: "la-cuca", nombre: "La Cuca Brunch", zona: "Fontiñas", direccion: "Rúa de Lisboa, 8",
      precio: null, fuente: "web", ll: [42.8826838,-8.5283938], google: [4.6,432],
      descripcion: "Brunch con una decoración muy cuidada y temática, ideal para la foto. Pide: tostas o un gofre para compartir; hay opciones sin gluten. Cierra los lunes; el domingo, a las 15:00.",
      tags: ["brunch","insta","singluten"],
    },
    {
      id: "bonsai", nombre: "Bonsai Café", zona: "Casco Histórico", direccion: "Av. de Rodrigo del Padrón, 2",
      precio: null, fuente: "web", ll: [42.8787893,-8.5458562], google: [4.5,545],
      descripcion: "Especialidad y ambiente zen de día; por la tarde-noche, cócteles. Pide: tortitas, una tosta o bizcocho con tu café. Abre todos los días.",
      tags: ["especialidad","brunch","insta"],
    },
    {
      id: "clemcafe", nombre: "ClemCafé", zona: "San Pedro", direccion: "Rúa de San Pedro, 118",
      precio: null, fuente: "web", ll: [42.8816436,-8.5355867], google: [4.7,649],
      descripcion: "Vegetariano y saludable, con mucha opción vegana y sin gluten. Pide: una tostada, un bagel o el rollo de canela; hay leche vegetal. Abre todos los días de 9:30 a 17:30.",
      tags: ["brunch","vegano","singluten","canela","avena"],
    },
    {
      id: "chusca", nombre: "Chusca", zona: "Ensanche", direccion: "Av. de Rosalía de Castro, 90",
      precio: null, fuente: "web", ll: [42.8737696,-8.5527346], google: [4.9,248],
      instagram: "chuscasantiago",
      descripcion: "Dulcería y cafetería con mucho sin gluten y vegano. Pide: alfajores de dulce de leche, lemon pie o una tostada. Solo mañanas, de miércoles a sábado.",
      tags: ["singluten","vegano","bolleria"],
    },
    {
      id: "tertulia", nombre: "Café Tertulia", zona: "Alameda", direccion: "Rúa do Pombal, 2",
      precio: null, fuente: "web", ll: [42.8802943,-8.5496942], google: [4.7,3469],
      descripcion: "El de los desayunos americanos, a dos pasos de la catedral. Pide: tortitas, un bagel o tarta de zanahoria. Se llena: ve con tiempo. Cierra los lunes; el domingo, a las 15:00.",
      tags: ["brunch"],
    },
    {
      id: "secreto", nombre: "Secreto", zona: "Alameda", direccion: "Rúa de San Clemente, 11",
      precio: null, fuente: "web", ll: [42.8779893,-8.5472686], google: [4.8,362],
      descripcion: "Brunch de los pasteleros de Míguez. Pide: el cinnamon roll, huevos benedictinos, una tostada o algo de pistacho. Abre todos los días desde las 7:00; cierra al mediodía (14:00-16:00).",
      tags: ["brunch","canela","bolleria"],
    },
    {
      id: "tartitis", nombre: "Tartitis", zona: "Ensanche", direccion: "Av. de Rosalía de Castro, 3",
      precio: null, fuente: "web", ll: [42.8758222,-8.5492361], google: [4.6,1009],
      descripcion: "La merienda de siempre en Santiago, con decoración bonita. Pide: un batido, tarta red velvet, brownie o una tostada. Cierra a mediodía y los domingos.",
      tags: ["bolleria","insta"],
    },
    {
      id: "cafe-casino", nombre: "Café Casino", zona: "Casco Histórico", direccion: "Rúa do Vilar, 35",
      precio: null, fuente: "web", ll: [42.8786396,-8.5445405], google: [3.8,3375],
      descripcion: "Café emblemático del siglo XIX, con madera, sillones y piano. Pide: un café con tarta de Santiago. Abre a las 12:00 y cierra a las 18:00 (20:00 de viernes a domingo).",
      tags: ["clasico"],
    },
    {
      id: "viruxe", nombre: "Viruxe Café", zona: "Ensanche", direccion: "Av. de Romero Donallo, 7",
      precio: null, fuente: "web", ll: [42.8727834,-8.5527042], google: [5.0,97],
      descripcion: "Especialidad con opciones sin gluten. Pide: un matcha, un açaí bowl, un bagel o un muffin. Abre desde las 7:30 hasta las 16:30; el sábado solo hasta las 13:00 y cierra el domingo.",
      tags: ["especialidad","matcha","singluten","brunch"],
    },
    {
      id: "naif", nombre: "Naíf Brunch", zona: "Ensanche", direccion: "Av. de Ferrol, 13",
      precio: null, fuente: "web", ll: [42.8708403,-8.5530048], google: [4.9,30],
      descripcion: "Brunch nuevo con café de especialidad. Pide: un café con alguna de sus tortas. Abre de miércoles a domingo hasta las 16:00 (domingo, 14:00); cierra lunes y martes.",
      tags: ["brunch","especialidad"],
    },
    {
      id: "moito", nombre: "Moito Coffee", zona: "Salgueiriños", direccion: "Rúa de Melide, 17",
      precio: null, fuente: "web", ll: [42.8962177,-8.5329628], google: [4.8,197],
      descripcion: "Especialidad fuera del centro, en Salgueiriños. Pide: tostadas, tarta de zanahoria, el sándwich de pollo o un matcha; hay sin gluten. Abre todos los días por la mañana (hasta las 15:00).",
      tags: ["especialidad","matcha","singluten","brunch"],
    },
    {
      id: "liam-boutique", nombre: "Liam Café Boutique", zona: "Ensanche", direccion: "Rúa do Xeneral Pardiñas, 29",
      precio: null, fuente: "web", ll: [42.874028,-8.5462088], google: [4.5,342],
      descripcion: "Especialidad con mucha opción sin gluten. Pide: galletas, un açaí bowl, un matcha o un chai latte. Abre de 8:30 a 20:30; el sábado hasta las 17:00 y cierra el domingo.",
      tags: ["especialidad","singluten","matcha","cookies"],
    },
    {
      id: "bo-go", nombre: "Bo&Go Specialty Coffee", zona: "Ensanche", direccion: "Rúa de Santiago del Estero, 6",
      precio: null, fuente: "web", ll: [42.8744702,-8.5501669], google: [4.5,798],
      descripcion: "Especialidad y heladería que abre hasta tarde. Pide: un helado, un gofre, un batido o un bagel; también hay matcha. Abre todos los días de 8:30 a 23:00.",
      tags: ["especialidad","matcha"],
    },
    {
      id: "dpingas", nombre: "Dpingas", zona: "Ensanche", direccion: "C. Antonio Gómez Vilasó, 5",
      precio: null, fuente: "web", ll: [42.8634376,-8.544486], google: [4.3,383],
      horario: ["9:30-14:00,17:00-20:00", "9:30-14:00,17:00-20:00", "9:30-14:00,17:00-20:00", "9:30-14:00,17:00-20:00", "9:30-14:00,17:00-20:00", "10:00-14:00", ""],
      descripcion: "Fábrica de desayunos muy decorada y acogedora. Pide: el bagel o el dulce de pistacho. Para regalar una caja, o quedártela.",
      tags: ["brunch", "bolleria", "insta"],
    },
    {
      id: "outra-farina", nombre: "Outra Fariña", zona: "Zona Vella", direccion: "Rúa do Vilar, 47",
      precio: null, fuente: "web", ll: [42.8783072,-8.5447372], google: [4.6,105],
      horario: ["", "9:30-20:00", "9:30-20:00", "9:30-20:00", null, "9:30-1:00", "10:30-18:30"],
      descripcion: "Panadería sin gluten en plena rúa do Vilar. Pide: el rollito de canela, la empanada o la tarta de Santiago. Para que los celíacos también celebren el Camino.",
      tags: ["singluten", "canela", "bolleria"],
    },
    {
      id: "serendipia", nombre: "Serendipia", zona: "Ensanche", direccion: "Rúa dos Bautizados, 10",
      precio: null, fuente: "web", ll: [42.8774522,-8.5454597], google: [4.8,141],
      instagram: "serendipia_cafeparalevar",
      horario: ["8:30-20:00", "8:30-20:00", "8:30-20:00", "8:30-20:00", "8:30-20:00", "10:00-16:00", ""],
      descripcion: "Café bueno y barato para llevar. Pide: la cookie de pistacho o el brownie; hay vegano y sin gluten. Para el camino a clase.",
      tags: ["vegano", "singluten", "cookies"],
    },
    {
      id: "aura-santiago", nombre: "Aura", zona: "Ensanche", direccion: "Rúa Nova de Abaixo, 10",
      precio: null, fuente: "web", ll: [42.8750089,-8.5503354], google: [4.3,60],
      instagram: "aurabrunch_sdc",
      horario: ["", "9:00-21:00", "9:00-21:00", "9:00-21:00", "9:00-21:00", "9:00-21:00", "9:00-17:00"],
      descripcion: "Decorado bonito y música relajante. Pide: el tres leches o el cruasán. Para una tarde tranquila en Santiago.",
      tags: ["brunch", "bolleria", "insta"],
    },
    {
      id: "chez-boubou", nombre: "Chez Boubou", zona: "Santiago", direccion: "Rúa das Galeras, 17",
      precio: null, fuente: "web", ll: [42.8840567,-8.5483671], google: [4.4,235],
      horario: [null, null, null, "9:00-16:00,18:00-22:30", null, "10:00-16:00,18:00-22:30", "10:00-20:00"],
      descripcion: "Crepes junto al parque y atención rapidísima. Pide: la de plátano, el gofre o un bowl; hay vegano y sin gluten. Para después del paseo.",
      tags: ["vegano", "singluten", "brunch"],
    },
  ],
};
