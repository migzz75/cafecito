import type { Ciudad } from './tipos';

/*
 * Cafeterías de Sevilla, elegidas por encaje con la app (gente joven), no solo por nota.
 * Candidatas de guías (Sevilla Secreta: especialidad, brunch y meriendas; Wanderlog; Sensational Spain) y de
 * búsquedas por zona en Google Maps; todo contrastado con la ficha de Google Maps (nota, dirección, pin,
 * horario y temas de las reseñas) en diciembre de 2026. Sin Gemini.
 * google: [nota, número de reseñas] · instagram: cuenta enlazada en su ficha de Maps (diciembre de 2026)
 */
export const sevilla: Ciudad = {
  id: "sevilla",
  nombre: "Sevilla",
  actualizado: "diciembre de 2026",
  centro: [37.3915,-5.993],
  zoom: 14,
  bbox: { n: 37.44, s: 37.33, w: -6.05, e: -5.92 },
  cafes: [
    {
      id: "muy-coffee", nombre: "MUY Coffee", zona: "Alameda", direccion: "C. Correduría, 14",
      precio: null, fuente: "web", ll: [37.3974185,-5.992695], google: [4.9,1607], marca: "MUY Coffee",
      descripcion: "Especialidad con baristas muy queridos junto a la Alameda. Pide: un flat white o un cortado con banana bread o rollo de canela; hay leche de avena y opción vegana. Abre todos los días.",
      tags: ["especialidad","avena","vegano","canela"],
    },
    {
      id: "muy-rio", nombre: "MUY Río Coffee", zona: "Arenal", direccion: "C. Arjona, 24",
      precio: null, fuente: "web", ll: [37.3881423,-6.0023707], google: [4.9,124], marca: "MUY Coffee",
      descripcion: "El MUY junto al río, a un paso de Triana. Pide: un latte con banana bread, tostadas o granola. Para el café de antes de cruzar el puente; abre todos los días.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "parceria", nombre: "Parcería", zona: "Feria", direccion: "Pl. Calderón de la Barca, 9",
      precio: null, fuente: "web", ll: [37.3997067,-5.9911759], google: [4.7,1203],
      descripcion: "Especialidad y brunch muy recomendado en la Feria. Pide: un gofre, un bowl de yogur con granola o tostada de burrata; de postre, helado de pistacho. Ojo: solo abre por la mañana y cierra los domingos.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "moin-cafe", nombre: "Moin Café", zona: "Santa Cruz", direccion: "C. Archeros, 25",
      precio: null, fuente: "web", ll: [37.386366,-5.9871815], google: [4.9,444],
      descripcion: "Especialidad en un callejón de Santa Cruz. Pide: un matcha o un flat white con carrot cake o banana bread; hay leche de avena. Para parar entre visitas; los domingos cierra a las 14:00.",
      tags: ["especialidad","matcha","avena"],
    },
    {
      id: "delatribu", nombre: "Delatribu Specialty Coffee", zona: "Centro", direccion: "Pje. Andreu, 3",
      precio: null, fuente: "web", ll: [37.3857594,-5.9904234], google: [4.7,885],
      instagram: "delatribucoffee",
      descripcion: "Especialidad en un pasaje cerca de la Catedral. Pide: un capuchino, un flat white o un iced latte; también aeropress. Para cafeteros; horario partido.",
      tags: ["especialidad","iced"],
    },
    {
      id: "nebbi", nombre: "Nebbi", zona: "Triana", direccion: "C. Antillano Campos, 5",
      precio: null, fuente: "web", ll: [37.3853067,-6.0046518], google: [4.8,517],
      instagram: "nebbi.sevilla",
      descripcion: "Café y provisiones en Triana. Pide: banana bread o granola con un flat white, un matcha o un cold brew; opciones veganas. Ojo: cierra martes y miércoles.",
      tags: ["especialidad","matcha","vegano","iced"],
    },
    {
      id: "purita", nombre: "Purita", zona: "Centro", direccion: "C. Jerónimo Hernández, 14",
      precio: null, fuente: "web", ll: [37.3945008,-5.9913559], google: [4.6,884],
      descripcion: "Brunch y café de especialidad con exposiciones. Pide: un gofre, huevos benedictinos, shakshuka o tarta de queso. Para merendar; entre semana horario partido.",
      tags: ["especialidad","brunch","tartaqueso"],
    },
    {
      id: "hispalis-cafe", nombre: "Hispalis Café", zona: "Centro", direccion: "C. Amor de Dios, 1",
      precio: null, fuente: "web", ll: [37.3935815,-5.9947764], google: [4.8,1102],
      descripcion: "Especialidad con croissants muy comentados. Pide: un croissant o un brownie con un flat white o un iced latte. Ojo: cierra a las 17:00 (13:00 los domingos).",
      tags: ["especialidad","bolleria","iced"],
    },
    {
      id: "kioscoffee", nombre: "Kioscoffee", zona: "Centro", direccion: "C. Santa María de Gracia, 3",
      precio: null, fuente: "web", ll: [37.3930766,-5.9947636], google: [4.9,394],
      descripcion: "Café de especialidad muy de matcha. Pide: un matcha (de pistacho o coco) o un cold brew; hay leches vegetales. Para un café rápido en el centro; abre todos los días.",
      tags: ["especialidad","matcha","iced","avena"],
    },
    {
      id: "coyba", nombre: "Coyba Coffee & Bakes", zona: "Centro", direccion: "C. José Gestoso, 16",
      precio: null, fuente: "web", ll: [37.3936992,-5.9935097], google: [4.9,143],
      descripcion: "Café de especialidad con bollería propia. Pide: un croissant o el rollo de canela; hay bebida vegetal. Para desayunar o merendar; abre todos los días de 8:30 a 20:30.",
      tags: ["especialidad","bolleria","canela"],
    },
    {
      id: "florinda", nombre: "Florinda Collective", zona: "Centro", direccion: "C. Trajano, 11",
      precio: null, fuente: "web", ll: [37.3944198,-5.9953052], google: [4.8,667],
      descripcion: "Brunch 100 % sin gluten con café de especialidad. Pide: pancakes, banana bread o bizcocho de zanahoria, con un matcha; muchas opciones veganas. Cierra los miércoles y a las 16:00.",
      tags: ["especialidad","brunch","singluten","vegano","matcha"],
    },
    {
      id: "la-cacharreria", nombre: "La Cacharrería", zona: "Centro", direccion: "C. Regina, 14",
      precio: null, fuente: "web", ll: [37.3946828,-5.991436], google: [4.4,4131],
      descripcion: "Desayunos y meriendas en la calle Regina. Pide: un smoothie, la tarta de zanahoria, focaccia o un açaí. Para merendar con amigos; por la noche se pasa a los mojitos.",
      tags: ["brunch"],
    },
    {
      id: "la-creme", nombre: "La Crème de la Crème", zona: "Setas", direccion: "C. Regina, 1",
      precio: null, fuente: "web", ll: [37.3942895,-5.9918011], google: [4.7,6992],
      descripcion: "Crepes y croissants junto a las Setas. Pide: un crepe o una galette, un croissant de pistacho o un batido. Para merendar; abre todos los días hasta las 21:00.",
      tags: ["brunch","bolleria"],
    },
    {
      id: "late-sevilla", nombre: "LATE.", zona: "Centro", direccion: "C. Pérez Galdós, 34",
      precio: null, fuente: "web", ll: [37.3904255,-5.9912952], google: [4.8,129],
      instagram: "late.sevilla",
      descripcion: "Especialidad y obrador pequeño en el centro. Pide: un matcha o un flat white con algo de hojaldre o pain au chocolat. Para un café rico; horario partido.",
      tags: ["especialidad","matcha","bolleria"],
    },
    {
      id: "mokambo", nombre: "MOKAMBO", zona: "Alfalfa", direccion: "C. Pérez Galdós, 24",
      precio: null, fuente: "web", ll: [37.3907659,-5.991139], google: [4.8,4044],
      descripcion: "Brunch muy popular en la Alfalfa, con opciones keto. Pide: huevos benedictinos (de salmón), shakshuka, tostadas francesas o un bagel. Para el brunch; cierra a las 15:00.",
      tags: ["brunch"],
    },
    {
      id: "pura-vida", nombre: "Pura Vida Café", zona: "Centro", direccion: "C. Villegas, 2",
      precio: null, fuente: "web", ll: [37.3897834,-5.9925851], google: [4.8,316],
      descripcion: "Especialidad con baristas majos en el centro. Pide: un iced latte o un flat white con una galleta. Para un café rápido; entre semana horario partido.",
      tags: ["especialidad","iced","cookies"],
    },
    {
      id: "nini", nombre: "Niní", zona: "Centro", direccion: "C. Cabeza del Rey Don Pedro, 21",
      precio: null, fuente: "web", ll: [37.3895158,-5.9899294], google: [4.8,354],
      descripcion: "Especialidad y bollería con toque argentino. Pide: algo de hojaldre, una empanada o alfajores de dulce de leche, con un iced latte. Horario partido todos los días.",
      tags: ["especialidad","bolleria","iced"],
    },
    {
      id: "vecina", nombre: "Vecina", zona: "Arenal", direccion: "C. Marqués de Paradas, 27",
      precio: null, fuente: "web", ll: [37.3915315,-6.0014574], google: [4.9,149],
      descripcion: "Café de barrio con sándwiches y matcha. Pide: un sándwich, un matcha o un latte de ube, o un cold brew; también cinnamon roll. Abre todos los días.",
      tags: ["especialidad","matcha","iced","canela"],
    },
    {
      id: "chia-brunch", nombre: "CHÍA Brunch & Dreams", zona: "Centro", direccion: "C. Sol, 3",
      precio: null, fuente: "web", ll: [37.3939482,-5.9879049], google: [4.9,580],
      instagram: "chia_brunchanddreams",
      descripcion: "Brunch con buenos ingredientes. Pide: un bagel (el de gravlax), un bowl o pancakes. Para el brunch del finde; de lunes a jueves solo abre por la mañana.",
      tags: ["especialidad","brunch"],
    },
    {
      id: "dodici", nombre: "DODICI", zona: "Centro", direccion: "C. Alfonso XII, 36",
      precio: null, fuente: "web", ll: [37.3930876,-5.9986454], google: [4.8,2676],
      descripcion: "Brunch muy popular junto al Museo de Bellas Artes. Pide: un bagel (el de salmón), açaí, pan brioche, un smoothie o el roll de canela. Para el brunch; cierra a las 15:30.",
      tags: ["brunch","canela"],
    },
    {
      id: "mariquita", nombre: "Mariquita Brunch", zona: "Centro", direccion: "C. Javier Lasso de la Vega, 3",
      precio: null, fuente: "web", ll: [37.3936115,-5.9940635], google: [4.8,732],
      descripcion: "Brunch y tartas con opciones veganas y sin gluten. Pide: un bagel, açaí, un smoothie, una tarta o algo de pistacho. Para merendar el finde; entre semana cierra a las 15:30.",
      tags: ["brunch","vegano","singluten"],
    },
    {
      id: "la-mala-brunch", nombre: "La Mala Brunch", zona: "Santa Cruz", direccion: "C. Puerta de la Carne, 6",
      precio: null, fuente: "web", ll: [37.3856364,-5.9865006], google: [4.8,2765],
      descripcion: "Brunch en Santa Cruz. Pide: huevos benedictinos, un club sándwich o el cubano, brioche o tortitas de mascarpone, con un smoothie. Abre todos los días de 8:30 a 19:00.",
      tags: ["brunch"],
    },
    {
      id: "otto-cafe", nombre: "Otto Café", zona: "Feria", direccion: "Pl. Monte Sión, 8",
      precio: null, fuente: "web", ll: [37.396935,-5.9908011], google: [4.7,950],
      descripcion: "Brunch en una plaza de la Feria. Pide: desayuno inglés, crepes, un bagel o un smoothie. Para desayunar sin prisa; cierra miércoles y jueves.",
      tags: ["brunch"],
    },
    {
      id: "urban-greens", nombre: "Urban Greens & Coffee", zona: "Centro", direccion: "C. Redes, 53",
      precio: null, fuente: "web", ll: [37.395441,-6.000295], google: [5.0,144],
      instagram: "urbangreenscoffee",
      descripcion: "Brunch sano con café de especialidad y mucha opción vegetariana. Pide: una tostada, un matcha o la mousse de chocolate. Cierra los domingos y los sábados a las 14:30.",
      tags: ["especialidad","brunch","vegano","matcha"],
    },
    {
      id: "jester", nombre: "JESTER Coffee & Juice", zona: "Los Remedios", direccion: "C. Asunción, 8",
      precio: null, fuente: "web", ll: [37.3789137,-5.997789], google: [4.5,603],
      descripcion: "Café, zumos y brunch en Los Remedios. Pide: un bagel, un smoothie, un açaí o banana bread; opciones veganas. Para merendar; abre todos los días.",
      tags: ["brunch","vegano"],
    },
    {
      id: "milan-san-remo", nombre: "Milan San Remo Café", zona: "Plaza de España", direccion: "Av. Carlos V, 3",
      precio: null, fuente: "web", ll: [37.3801534,-5.9838988], google: [4.8,263],
      descripcion: "Especialidad y brunch a un paso de la Plaza de España. Pide: pancakes, huevos benedictinos o brioche, con un matcha o un flat white. Para antes o después del paseo.",
      tags: ["especialidad","brunch","matcha"],
    },
    {
      id: "utopia-cafe", nombre: "Utopía Café", zona: "Centro", direccion: "C. Fernán Caballero, 1",
      precio: null, fuente: "web", ll: [37.3913882,-5.9980406], google: [4.8,288],
      descripcion: "Café de especialidad para cafeteros. Pide: un flat white, un capuchino o un latte. Ojo: cierra los fines de semana y tiene horario partido.",
      tags: ["especialidad"],
    },
    {
      id: "la-campana", nombre: "Confitería La Campana", zona: "Centro", direccion: "C. Sierpes, 1",
      precio: null, fuente: "web", ll: [37.3925881,-5.9948303], google: [4.0,2697],
      descripcion: "La confitería de siempre al principio de Sierpes, con veladores. Pide: una torrija, milhojas, tocino de cielo o una yema. Para merendar a lo clásico; abre todos los días.",
      tags: ["clasico","bolleria"],
    },
  ],
};
