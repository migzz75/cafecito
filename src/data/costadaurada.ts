import type { Ciudad } from './tipos';

/*
 * Costa Daurada: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const costadaurada: Ciudad = {
  id: "costadaurada",
  nombre: "Costa Daurada",
  actualizado: "diciembre de 2026",
  centro: [41.1267,1.3159],
  zoom: 9.2,
  bbox: { n: 41.199, s: 41.053, w: 1.042, e: 1.585 },
  cafes: [
    {
      id: "jacaranda-cambrils", nombre: "Jacaranda", zona: "Cambrils", direccion: "Carrer de Galceran Marquet, 2",
      precio: null, fuente: "web", ll: [41.0667791,1.064897], google: [4.5,162],
      instagram: "jacaranda.coffee",
      horario: ["9:00-13:00", "9:00-13:00", "9:00-13:00", "9:00-13:00", "9:00-13:00", "9:00-13:00", "9:00-13:00"],
      descripcion: "Como en casa: paz, tranquilidad y café de especialidad. Pide: un cruasán, un donut o un smoothie. Para desconectar en Cambrils.",
      tags: ["especialidad", "bolleria", "tranquilo"],
    },
    {
      id: "oroma-calafell", nombre: "Oroma", zona: "Calafell", direccion: "Av. Sant Joan de Déu, 35",
      precio: [2.2], precioVisto: "abril de 2026", fuente: "web", ll: [41.1869621,1.5697967], google: [4.5,1364],
      horario: ["8:15-14:00,16:30-21:00", "8:15-14:00,16:30-21:00", null, null, null, "8:15-21:00", "8:15-21:00"],
      descripcion: "Terraza cerca del mar y merendolas de las grandes. Pide: un gofre o un batido. Para ir con tu gente, que tranquilo no es.",
      tags: ["brunch", "terraza", "bolleria"],
    },
    {
      id: "ble-cambrils", nombre: "Blé", zona: "Cambrils", direccion: "Carrer de Sant Pere, 18",
      precio: null, fuente: "web", ll: [41.0664764,1.0622711], google: [4.9,132],
      horario: [null, "8:30-19:00", null, null, null, "8:30-19:00", "8:30-19:00"],
      descripcion: "Desayunos completos a buen precio. Pide: la tarta de queso o la quiche con un café con leche. Para empezar bien el día en Cambrils.",
      tags: ["brunch", "tartaqueso"],
    },
    {
      id: "noa-cambrils", nombre: "Noa", zona: "Cambrils", direccion: "Carrer de Sant Pere, 28",
      precio: null, fuente: "web", ll: [41.0669266,1.0620907], google: [4.9,103],
      horario: ["9:30-16:00", "9:30-16:00", "9:30-16:00", "9:30-16:00", "", "9:30-14:00", "9:30-16:00"],
      descripcion: "Tranquilo y con el croffle como estrella. Pide: el croffle, el sándwich de cruasán o la tosta de burrata. Para probar algo distinto.",
      tags: ["brunch", "bolleria", "tranquilo"],
    },
    {
      id: "sofia-salou", nombre: "Sofia", zona: "Salou", direccion: "Passeig de Miramar, 10",
      precio: null, fuente: "web", ll: [41.075555,1.1297592], google: [4.7,1262],
      instagram: "sofiabrunch_",
      horario: ["8:30-14:30", "8:30-16:30", "8:30-16:30", "8:30-16:30", "8:30-13:30", "8:30-16:30", "8:30-16:30"],
      descripcion: "Pequeño, acogedor y enfrente de la playa de Llevant. Pide: los benedictinos, un açaí o un frappé. Para el brunch con mar delante.",
      tags: ["especialidad", "brunch", "iced"],
    },
    {
      id: "charo-salou", nombre: "Charo", zona: "Salou", direccion: "Via Augusta, 16",
      precio: null, fuente: "web", ll: [41.0795622,1.1325892], google: [5.0,255],
      horario: ["8:30-13:00,17:00-19:30", "8:30-13:00,17:00-19:30", "8:30-13:00,17:00-19:30", "8:30-13:00,17:00-19:30", null, "9:00-13:00,17:00-19:30", "9:00-13:00,17:00-19:30"],
      descripcion: "Precioso y argentino hasta la última factura. Pide: el alfajor, las facturas de dulce de leche o un matcha. Para merendar en Salou.",
      tags: ["bolleria", "matcha", "brunch", "insta"],
    },
    {
      id: "naioh", nombre: "Naioh", zona: "Salou", direccion: "Plaça del Carrilet",
      precio: null, fuente: "web", ll: [41.0784298,1.1302531], google: [4.8,663],
      horario: ["9:00-17:00", "9:00-17:00", null, "9:00-17:00", null, "9:00-17:00", "9:00-17:00"],
      descripcion: "Delicioso y bien presentado, frente a una plaza tranquila. Pide: los benedictinos, un bagel o una cookie. Para el brunch rico; caro, pero rico.",
      tags: ["especialidad", "brunch", "cookies"],
    },
    {
      id: "raco-moll", nombre: "El Racó del Moll", zona: "Cambrils", direccion: "Carrer de Frederic Mompou, 4",
      precio: null, fuente: "web", ll: [41.0648827,1.058059], google: [4.8,324],
      horario: ["8:30-13:30", null, null, "8:30-13:30", null, "8:30-13:30", "8:30-24:00"],
      descripcion: "Presentación de pasada y camareras súper amables. Pide: los benedictinos, un gofre o un bagel; hay sin gluten. Para el brunch del puerto.",
      tags: ["brunch", "singluten", "insta"],
    },
    {
      id: "coffee-break-salou", nombre: "Coffee Break", zona: "Salou", direccion: "Carrer de Berenguer de Palou, 5",
      precio: null, fuente: "web", ll: [41.0798022,1.1319593], google: [4.7,1217],
      horario: ["8:00-20:15", "8:00-20:15", null, null, null, "8:30-14:00", "8:30-14:00"],
      descripcion: "Desayuno espectacular y atento con el gluten. Pide: los pancakes, el bagel o la focaccia. Para coger fuerzas antes del parque.",
      tags: ["brunch", "singluten"],
    },
    {
      id: "fadri", nombre: "Café Fadrí", zona: "Cambrils", direccion: "Carrer de les Tres Eres, 5",
      precio: null, fuente: "web", ll: [41.0733171,1.0572398], google: [4.9,154],
      descripcion: "Cafetería vegana, acogedora y muy cuidada. Pide: el roll de canela, de los mejores según sus fans. Para el paseo por Cambrils.",
      tags: ["vegano", "canela", "especialidad"],
    },
    {
      id: "dulce-tentacion", nombre: "Dulce Tentación", zona: "Salou", direccion: "Carrer del Francolí, 12",
      precio: null, fuente: "web", ll: [41.0800263,1.1333062], google: [4.7,441],
      horario: ["9:00-13:00,16:30-19:30", "9:00-13:00,16:30-19:30", null, null, null, "9:00-13:00", "9:00-13:00"],
      descripcion: "Dulces argentinos y buen café en Salou. Pide: el alfajor, el cruasán o algo de dulce de leche. Para la tentación del día.",
      tags: ["bolleria"],
    },
  ],
};
