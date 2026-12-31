import type { Ciudad } from './tipos';

/*
 * Lanzarote: cafeterías elegidas por encaje con la app, no solo por nota.
 * Descubiertas y contrastadas en Google Maps (nota, dirección, pin, horario y opiniones) con scripts/maps, diciembre de 2026.
 * google: [nota, número de reseñas]
 */
export const lanzarote: Ciudad = {
  id: "lanzarote",
  nombre: "Lanzarote",
  actualizado: "diciembre de 2026",
  centro: [28.9306,-13.6586],
  zoom: 9.8,
  bbox: { n: 29.011, s: 28.851, w: -13.844, e: -13.474 },
  cafes: [
    {
      id: "oppa-lanzarote", nombre: "Oppa", zona: "Costa Teguise", direccion: "Av. de las Islas Canarias, 3",
      precio: [2.5], precioVisto: "noviembre de 2026", fuente: "web", ll: [28.9978271,-13.4924031], google: [4.7,487],
      instagram: "oppa.cafelanzarote",
      horario: ["9:00-14:00", "", "", "", "9:00-14:00", "9:00-14:30", "9:00-14:30"],
      descripcion: "De esos lugares a los que siempre quieres volver. Pide: una cookie, el brioche o el grilled cheese. Para el desayuno bueno del viaje.",
      tags: ["especialidad", "cookies", "brunch"],
    },
    {
      id: "antipoda", nombre: "Antipøda", zona: "Arrecife", direccion: "C. Hermanos Zerolo, 8",
      precio: null, fuente: "web", ll: [28.9614141,-13.5501568], google: [4.9,459],
      horario: ["", "8:45-14:00", "8:45-14:00", "8:45-14:00", "", "9:00-14:00", ""],
      descripcion: "Café y ropa en un local muy bonito, con granos que van rotando. Pide: una tosta y un cold brew. Para muy cafeteros en Arrecife.",
      tags: ["especialidad", "iced", "insta"],
    },
    {
      id: "coracoco", nombre: "Coracoco", zona: "Arrecife", direccion: "Av. de la Mancomunidad, 3",
      precio: null, fuente: "web", ll: [28.9578812,-13.5542556], google: [4.9,151],
      instagram: "coracococafe",
      horario: ["", "8:00-14:30", "8:00-14:30", "8:00-14:30", null, "8:30-15:00", "8:30-15:00"],
      descripcion: "Café delicioso con vistas mientras comes. Pide: la tostada de hummus o un açaí con leche de coco. Para un brunch sano en Arrecife.",
      tags: ["brunch"],
    },
    {
      id: "deliciosamente", nombre: "Deliciosamente", zona: "Arrecife", direccion: "C. José Molina, 8",
      precio: null, fuente: "web", ll: [28.9594657,-13.5489405], google: [5.0,35],
      horario: ["8:00-15:00", "8:00-15:00", null, "8:00-15:00", null, "", ""],
      descripcion: "De esos hallazgos por casualidad. Pide: la tarta de queso o algo de pistacho con un capuchino. Para la merienda con encanto.",
      tags: ["tartaqueso", "bolleria"],
    },
    {
      id: "sante-arrecife", nombre: "Santé", zona: "Arrecife", direccion: "C. Ramón Manchón",
      precio: null, fuente: "web", ll: [28.9586524,-13.549488], google: [4.4,189],
      horario: ["7:30-14:00", "7:30-14:00", "7:30-14:00", "7:30-14:00", "7:30-14:00", "7:30-14:00", ""],
      descripcion: "Muy tranquilo en medio de la calle Real. Pide: la tostada de aguacate y salmón o un cruasán. Para descansar de las compras.",
      tags: ["brunch", "tranquilo"],
    },
    {
      id: "nakama", nombre: "Nakama", zona: "Costa Teguise", direccion: "Av. del Jablillo",
      precio: null, fuente: "web", ll: [28.9953199,-13.4908999], google: [4.7,137],
      horario: ["9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", "", "9:00-15:00", "9:00-15:00"],
      descripcion: "Hecho con mimo y buenos ingredientes. Pide: un matcha y un dulce de la casa. Para volver al día siguiente.",
      tags: ["brunch", "matcha"],
    },
    {
      id: "olgas-cafe", nombre: "Olga's Café", zona: "Costa Teguise", direccion: "Av. del Jablillo, S/N",
      precio: null, fuente: "web", ll: [28.9949225,-13.490554], google: [4.7,573],
      horario: ["", "9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", "9:00-15:00", ""],
      descripcion: "Gente encantadora y desayunos completos. Pide: la tarta de queso o el bocadillo especial. Para coger fuerzas antes de la excursión.",
      tags: ["tartaqueso", "brunch"],
    },
    {
      id: "cactus-surf", nombre: "Cactus Surf & Coffee", zona: "Costa Teguise", direccion: "Paseo marítimo, s/n",
      precio: [2.6], precioVisto: "2026", fuente: "web", ll: [28.9957508,-13.4885511], google: [4.8,164],
      horario: ["8:30-14:00", "8:30-14:00", null, "8:30-14:00", null, "8:30-14:00", ""],
      descripcion: "Café con alma surfera y muchos platos veganos. Pide: el bol de yogur con granola o un smoothie. Para después de la ola.",
      tags: ["vegano", "brunch"],
    },
    {
      id: "creme-teguise", nombre: "Crème", zona: "Costa Teguise", direccion: "C. las Olas, 2B",
      precio: null, fuente: "web", ll: [28.99632,-13.4909176], google: [4.7,658],
      horario: ["10:00-20:30", "10:00-20:30", "10:00-20:30", "10:00-20:30", "10:00-20:30", "", "10:00-20:30"],
      descripcion: "Decoración muy fancy y platos que salen bonitos. Pide: los gofres, las tortitas o el buddha bowl vegano. Para vestirte un poco.",
      tags: ["brunch", "vegano", "insta"],
    },
    {
      id: "eureka-playablanca", nombre: "Eureka", zona: "Playa Blanca", direccion: "Av. de Papagayo, 37",
      precio: null, fuente: "web", ll: [28.8634682,-13.8285932], google: [4.8,151],
      horario: ["8:45-17:30", "8:45-17:30", "8:45-17:30", "8:45-17:30", "8:45-17:30", "", "9:00-17:00"],
      descripcion: "Buen desayuno a precio normal, que en la zona es noticia. Pide: un gofre, un cruasán o un matcha. Para empezar el día en Playa Blanca.",
      tags: ["brunch", "matcha", "vegano"],
    },
    {
      id: "aroma-puerto", nombre: "Aroma Puerto del Carmen", zona: "Puerto del Carmen", direccion: "Avenida de la playa, 7",
      precio: [3], precioVisto: "julio de 2026", fuente: "web", ll: [28.9211573,-13.6651031], google: [4.7,351],
      instagram: "aroma_colombian_coffee",
      marca: "Aroma",
      horario: ["9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00"],
      descripcion: "Algo diferente: Colombia con balcón a la isla. Pide: una arepa, el cheesecake o un barraquito. Para darte un capricho.",
      tags: ["especialidad", "tartaqueso", "brunch"],
    },
    {
      id: "der-coffee", nombre: "Der Coffee", zona: "Tías", direccion: "C. Juan Carlos I, 30",
      precio: null, fuente: "web", ll: [28.9259489,-13.6648236], google: [4.5,335],
      horario: [null, null, null, "10:30-15:00", null, "10:30-15:00", "10:30-15:00"],
      descripcion: "Tuestan su café y cuidan la repostería. Pide: el brioche, un bizcocho o el menú degustación si vas con hambre. Para una experiencia distinta.",
      tags: ["especialidad", "brunch", "bolleria", "vegano"],
    },
    {
      id: "lila-acai", nombre: "Lila Açaí", zona: "Tías", direccion: "C. Timanfaya, 7",
      precio: null, fuente: "web", ll: [28.9212782,-13.6669174], google: [4.6,313],
      instagram: "lila_and__",
      horario: ["7:30-20:30", "7:30-20:30", "7:30-16:00", "7:30-20:30", "7:30-20:30", "7:30-20:30", "7:30-20:30"],
      descripcion: "El rincón morado de la isla: açaí y ube. Pide: el bowl con todos los toppings o un matcha helado. Para refrescarte con foto.",
      tags: ["matcha", "iced", "insta"],
    },
    {
      id: "kalma", nombre: "Kalma Avenida", zona: "Puerto del Carmen", direccion: "Av. de las Playas, 45",
      precio: null, fuente: "web", ll: [28.9207709,-13.6478067], google: [4.8,635],
      marca: "Kalma",
      horario: ["9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00"],
      descripcion: "Comida sana con una pinta deliciosa en plena avenida. Pide: los benedictinos, un açaí o las tortitas. Para el brunch de vacaciones.",
      tags: ["brunch"],
    },
    {
      id: "kalma-teguise", nombre: "Kalma Costa Teguise", zona: "Costa Teguise", direccion: "Av. Arenas Blancas, 33",
      precio: null, fuente: "web", ll: [28.9991439,-13.488593], google: [4.8,122],
      marca: "Kalma",
      horario: ["9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00", "9:00-16:00"],
      descripcion: "Precioso, amplio y con vistas al mar. Pide: los benedictinos con pastrami y un capuchino de coco. Para el desayuno más completo de Costa Teguise.",
      tags: ["brunch"],
    },
  ],
};
