import type { Ciudad } from './tipos';

/*
 * Cafeterías de Pamplona — revisadas también por encaje con la app (gente joven), no solo por nota.
 * Listón de calidad en liston.ts: Google 4,3+ (50+ reseñas), o clásico muy popular
 * (3,8+ con 1.000+ reseñas), o nuevo top (4,6+ con 30+). Notas comprobadas a mano en diciembre de 2026.
 * Coordenadas de los pines de Google Maps. Etiquetas según guías de café de especialidad (donde.cafe, KOFFI Hub,
 * My Coffee Guide), reseñas (Restaurant Guru) y una consulta a Gemini con Google Maps contrastada con la ficha real.
 * google: [nota, número de reseñas]
 */
export const pamplona: Ciudad = {
  id: "pamplona",
  nombre: "Pamplona",
  actualizado: "diciembre de 2026",
  centro: [42.8125,-1.6455],
  zoom: 13.6,
  bbox: { n: 42.86, s: 42.76, w: -1.72, e: -1.57 },
  cafes: [
    {
      id: "durse", nombre: "DURSE", zona: "II Ensanche", direccion: "Av. de la Baja Navarra, 16",
      precio: null, fuente: "web", ll: [42.8131295,-1.6381822], google: [4.9,198],
      descripcion: "De lo mejor valorado de Pamplona ahora mismo: brunch dulce o salado y bollería recién horneada.",
      tags: ["especialidad","brunch","bolleria","portatil","tranquilo"],
    },
    {
      id: "kanela", nombre: "Café Kanela", zona: "Iturrama", direccion: "Fuente del Hierro",
      precio: [1.7], fuente: "lista", ll: [42.8074229,-1.6551529], google: [4.9,141],
      descripcion: "Especialidad en una plazoleta tranquila: repostería sana sin gluten ni azúcar refinado, bowls de açaí e iced matcha. Buena para el portátil; ojo, cierra a las 14:00.",
      tags: ["portatil","terraza","tranquilo","especialidad","singluten","matcha","iced","bolleria"],
      nota: "Se llama Kanela, pero lo del cinnamon roll está sin confirmar.",
    },
    {
      id: "claro", nombre: "CLARO", zona: "Iturrama", direccion: "C. Fuente del Hierro, 21",
      precio: null, fuente: "web", ll: [42.8075055,-1.6554303], google: [4.9,98],
      descripcion: "Café de especialidad y repostería artesana, en la misma plazoleta que Kanela.",
      tags: ["especialidad","bolleria","terraza","insta","tranquilo"],
    },
    {
      id: "cortau", nombre: "Cortau Café", zona: "Casco Antiguo", direccion: "C. Mercaderes, 14",
      precio: null, fuente: "web", ll: [42.8186128,-1.6427817], google: [4.8,1007],
      descripcion: "En pleno centro y súper acogedor: wifi, abierto a la hora de la siesta para currar y cookies para acompañar.",
      tags: ["especialidad","cookies","portatil","brunch","vegano","singluten","bolleria","tranquilo"],
    },
    {
      id: "compania", nombre: "Compañía Café", zona: "Casco Antiguo", direccion: "C. de la Compañía, 1",
      precio: null, fuente: "web", ll: [42.8191777,-1.6418557], google: [4.8,450],
      descripcion: "Cafetería de especialidad escondida en el Casco Antiguo.",
      tags: ["especialidad","avena","cookies","brunch","vegano","singluten","tranquilo","bolleria","insta"],
    },
    {
      id: "blum", nombre: "Blüm", zona: "Casco Antiguo", direccion: "Plaza del Castillo, 6",
      precio: null, fuente: "web", ll: [42.817374,-1.6423556], google: [4.8,168],
      descripcion: "Café de especialidad en plena plaza del Castillo. Sirven café de Nomad Coffee.",
      tags: ["especialidad","avena","vegano","bolleria","insta","tranquilo","brunch"],
    },
    {
      id: "jennys", nombre: "Jenny's Bakery & Café", zona: "II Ensanche", direccion: "C. del Monte Monjardín, 8",
      precio: null, fuente: "web", ll: [42.8089476,-1.632426], google: [4.8,149],
      descripcion: "Repostería americana con obrador a la vista: cookies, matcha latte y, según las reseñas, cinnamon rolls.",
      tags: ["canela","matcha","cookies","brunch","bolleria","insta","tranquilo"],
    },
    {
      id: "soren-ensanche", nombre: "Søren Café Segundo Ensanche", zona: "II Ensanche", direccion: "C. Castillo de Maya, 48",
      precio: null, fuente: "web", ll: [42.8100102,-1.6378408], google: [4.8,148],
      descripcion: "Minimalista y de estética nórdica, con café de Toma Café e iced matcha. Buen sitio para sacar el portátil.",
      tags: ["especialidad","matcha","iced","portatil","terraza","brunch","insta","tranquilo"],
    },
    {
      id: "soren-iturrama", nombre: "Søren Café Iturrama", zona: "Iturrama", direccion: "C. Esquíroz, 28",
      precio: null, fuente: "web", ll: [42.8036779,-1.6517271], google: [4.8,38],
      descripcion: "La versión Iturrama de Søren: especialidad de barrio.",
      tags: ["especialidad","matcha","brunch","bolleria","insta","tranquilo"],
    },
    {
      id: "macchiato", nombre: "Macchiato Coffee-Shop", zona: "Iturrama", direccion: "C. de Iturrama, 16-18",
      precio: [1.8], fuente: "lista", ll: [42.8052264,-1.6536286], google: [4.7,774],
      descripcion: "Especialidad con estética moderna y mucho dulce y salado. En las reseñas hay quien dice que su cinnamon roll calentito le destruyó (para bien).",
      tags: ["especialidad","insta","canela","matcha","portatil","brunch","bolleria","tranquilo","iced","avena"],
    },
    {
      id: "amona-tafalla", nombre: "AMONA Basque Vegan Food", zona: "II Ensanche", direccion: "C. de Tafalla, 14",
      precio: null, fuente: "web", ll: [42.8122426,-1.6373568], google: [4.7,261],
      descripcion: "Todo vegano con alma vasca. En las reseñas salen sus cronuts y cinnamon rolls.",
      tags: ["vegano","canela","bolleria"],
    },
    {
      id: "anik", nombre: "ANIK Panadería", zona: "Ermitagaña", direccion: "C. Benjamín de Tudela, 36",
      precio: null, fuente: "web", ll: [42.8099344,-1.6741747], google: [4.7,147],
      descripcion: "Panadería de las que huelen a horno. Las reseñas dicen que sus cinnamon rolls son increíbles.",
      tags: ["canela","bolleria"],
    },
    {
      id: "coffing-aralar", nombre: "Coffing Aralar", zona: "II Ensanche", direccion: "C. de Aralar, 30",
      precio: null, fuente: "web", ll: [42.8117887,-1.63362], google: [4.6,343],
      descripcion: "Otro Coffing de especialidad, abierto desde las 7 para el café antes de clase o del curro.",
      tags: ["especialidad"],
    },
    {
      id: "afortunato", nombre: "Afortunato", zona: "Lezkairu", direccion: "C. Manuel López González",
      precio: null, fuente: "web", ll: [42.8076858,-1.6270837], google: [4.6,308],
      descripcion: "Tuestan su propio café. Brunch distinto, con matcha latte y tostada de aguacate.",
      tags: ["especialidad","brunch","matcha","cookies","portatil","terraza","vegano","singluten","tranquilo"],
    },
    {
      id: "samadhi", nombre: "Samadhi Coffee & Tea", zona: "Casco Antiguo", direccion: "C. de la Zapatería, 50",
      precio: null, fuente: "web", ll: [42.81705,-1.644745], google: [4.6,285],
      descripcion: "Café de especialidad y tés en la calle Zapatería, con postres para acompañar.",
      tags: ["especialidad"],
    },
    {
      id: "coffing", nombre: "Coffing Carlos III", zona: "II Ensanche", direccion: "Av. Carlos III, 32",
      precio: [1.9], fuente: "lista", ll: [42.8114602,-1.6376891], google: [4.5,1392],
      descripcion: "Especialidad desde las 7 de la mañana, estética muy cuidada y terraza enorme en Carlos III. Sus cinnamon rolls están en los rankings de Pamplona.",
      tags: ["especialidad","insta","terraza","canela"],
      nota: "Con el cinnamon roll las reseñas están divididas.",
    },
    {
      id: "coffing-amaya", nombre: "Coffing Amaya", zona: "II Ensanche", direccion: "C. Amaya, 2b",
      precio: null, fuente: "web", ll: [42.8143743,-1.6393476], google: [4.5,617],
      descripcion: "El Coffing de la calle Amaya: especialidad desde primera hora y cinnamon rolls que salen en las reseñas.",
      tags: ["especialidad","canela"],
    },
    {
      id: "culto", nombre: "Culto Café", zona: "Ermitagaña", direccion: "C. de Irunlarrea, 8 bis",
      precio: null, fuente: "web", ll: [42.8082344,-1.6682969], google: [4.5,520],
      descripcion: "Especialidad al lado de la universidad, comida healthy y rollos de canela que la gente pide hasta para llevar.",
      tags: ["especialidad","canela","brunch","portatil","tranquilo","insta"],
    },
    {
      id: "oldcoffee", nombre: "The Old Coffee", zona: "II Ensanche", direccion: "C. de González Tablas, 5",
      precio: [1.9], fuente: "lista", ll: [42.8091088,-1.6372511], google: [4.5,514],
      descripcion: "Especialidad con repostería artesana, wifi gratis y ambiente chill. ¿Vas con sueño? Tazón XL y a currar.",
      tags: ["portatil","tranquilo","especialidad","bolleria","avena","cookies","brunch","insta","iced"],
    },
    {
      id: "xalba", nombre: "Xalba Café", zona: "II Ensanche", direccion: "C. Francisco Bergamín, 26",
      precio: null, fuente: "web", ll: [42.8088755,-1.637434], google: [4.5,195],
      descripcion: "Especialidad preparada por baristas, tartas artesanas y tostadas. Hay reseñas que lo llaman el mejor cinnamon roll de Pamplona.",
      tags: ["especialidad","canela","bolleria","portatil","terraza","brunch","vegano","singluten","tranquilo","iced","avena"],
    },
    {
      id: "keiko", nombre: "Cafetería Keiko", zona: "Lezkairu", direccion: "C. Mutilva Alta, 22",
      precio: null, fuente: "web", ll: [42.8040568,-1.6250584], google: [4.5,118],
      descripcion: "Pastelería con obrador propio: cinnamon rolls de pistacho, cheesecakes y matcha de sabores. También tartas por encargo.",
      tags: ["canela","matcha","tartaqueso","cookies","bolleria","insta","tranquilo","especialidad","brunch"],
    },
    {
      id: "amona-iturrama", nombre: "AMONA Iturrama", zona: "Iturrama", direccion: "C. Pedro I",
      precio: null, fuente: "web", ll: [42.8044847,-1.6543326], google: [4.4,196],
      descripcion: "El otro AMONA: dulces 100 % veganos, cinnamon rolls incluidos según las reseñas.",
      tags: ["vegano","canela","bolleria"],
    },
    {
      id: "fika", nombre: "Café Fika", zona: "Casco Antiguo", direccion: "C. del Pozo Blanco, 12",
      precio: null, fuente: "web", ll: [42.8169672,-1.6440922], google: [4.3,1658],
      descripcion: "Refugio de especialidad con bollería casera y una vitrina de tartas que pide foto a gritos. Su cinnamon roll es de tamaño exagerado. Ojo: el brunch sale por unos 20 €.",
      tags: ["especialidad","insta","canela","bolleria","brunch","tartaqueso","matcha","avena","cookies","portatil","singluten"],
    },
    {
      id: "allegro", nombre: "Allegro", zona: "Iturrama", direccion: "Av. de Sancho el Fuerte, 24",
      precio: null, fuente: "web", ll: [42.8101093,-1.6559384], google: [4.3,514],
      descripcion: "Especialidad de verdad (slow coffee y cafés de filtro), ambiente acogedor lleno de universitarios, brunch y opciones veganas.",
      tags: ["especialidad","portatil","brunch","vegano","terraza","tranquilo"],
    },
    {
      id: "kfecico", nombre: "Cafetería K'fecico", zona: "Burlada", direccion: "Calle Madrid",
      precio: null, fuente: "web", ll: [42.8164214,-1.6169102], google: [4.3,446],
      descripcion: "Brunch con mil opciones: tostas dulces y saladas y tartas variadas. Hay quien dice que es caro.",
      tags: ["brunch"],
    },
    {
      id: "gosaria", nombre: "Gosaria", zona: "II Ensanche", direccion: "Plaza Salesianos, 8",
      precio: null, fuente: "web", ll: [42.8145276,-1.6363488], google: [4.3,307],
      descripcion: "Tostadores de café: aquí se tuesta lo que te bebes.",
      tags: ["especialidad"],
    },
    {
      id: "eugui", nombre: "El Panadero de Eugui", zona: "II Ensanche", direccion: "Avenida Carlos III",
      precio: [1.8], fuente: "lista", ll: [42.8123112,-1.6385499], google: [3.8,2768],
      descripcion: "Un clásico: salón rollo años 20 con terraza en la zona peatonal de Carlos III. El fondo de foto ya lo tienes.",
      tags: ["insta","terraza","bolleria","clasico"],
    },
    {
      id: "iruna", nombre: "Café Iruña", zona: "Casco Antiguo", direccion: "Plaza del Castillo, 44",
      precio: null, fuente: "web", ll: [42.8174311,-1.643297], google: [3.9,8881],
      descripcion: "El café histórico de la plaza del Castillo, el de Hemingway. Salón de época y terraza a la plaza: old money vibes.",
      tags: ["clasico","insta","terraza"],
    },
    {
      id: "mueca", nombre: "Mueca, all day brunch", zona: "Casco Antiguo", direccion: "C. Mayor, 40",
      precio: null, fuente: "web", ll: [42.8176623,-1.6474444], /* nota de Google pendiente de comprobar */
      descripcion: "Brunch todo el día en plena calle Mayor: bagels, focaccias, brioches, café de especialidad, matcha y smoothies, con mucho vegano.",
      tags: ["brunch","especialidad","matcha","vegano","insta","bolleria"],
    },
  ],
};
