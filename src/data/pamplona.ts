import type { Ciudad } from './tipos';

/*
 * Coordenadas tomadas de los pines de Google Maps (diciembre de 2026).
 * Etiquetas de especialidad y cinnamon rolls según guías de café de especialidad
 * (donde.cafe, KOFFI Hub, My Coffee Guide) y reseñas recogidas por Restaurant Guru.
 */
export const pamplona: Ciudad = {
  id: 'pamplona',
  nombre: 'Pamplona',
  actualizado: 'diciembre de 2026',
  centro: [42.8125, -1.6455],
  zoom: 13.6,
  bbox: { n: 42.86, s: 42.76, w: -1.72, e: -1.57 },
  cafes: [
    /* ---------- Con precio comprobado ---------- */
    {
      id: 'carpe', nombre: 'Café Carpe Diem', zona: 'San Juan', direccion: 'Plaza San Juan de la Cadena',
      precio: [1.0, 1.5], fuente: 'lista', ll: [42.8109168, -1.657958],
      descripcion: 'De barrio de los de siempre: wifi, trato top y opciones sin gluten y sin azúcar. El café más barato de la lista.',
      tags: ['portatil', 'singluten', 'clasico'],
    },
    {
      id: 'taberna', nombre: 'Panadería Taberna', zona: 'Casco Antiguo', direccion: 'Calle Nueva',
      precio: [1.65], fuente: 'lista', ll: [42.8180333, -1.6442769],
      descripcion: 'Panadería renovada en pleno Casco, barra luminosa y café 100 % arábica. Perfecta para el café rápido antes de clase.',
      tags: ['bolleria'],
    },
    {
      id: 'kanela', nombre: 'Café Kanela', zona: 'Iturrama', direccion: 'Fuente del Hierro',
      precio: [1.7], fuente: 'lista', ll: [42.8074229, -1.6551529],
      descripcion: 'Escondida en una plazoleta peatonal. Interior calentito, mesas fuera y buen sitio para sacar el portátil.',
      tags: ['portatil', 'terraza', 'tranquilo'],
      nota: 'Se llama Kanela, pero lo del cinnamon roll está sin confirmar.',
    },
    {
      id: 'macchiato', nombre: 'Macchiato Coffee-Shop', zona: 'Iturrama', direccion: 'C. de Iturrama, 16-18',
      precio: [1.8], fuente: 'lista', ll: [42.8052264, -1.6536286],
      descripcion: 'Especialidad con estética moderna y mucho dulce y salado. En las reseñas hay quien dice que su cinnamon roll calentito le destruyó (para bien).',
      tags: ['especialidad', 'insta', 'canela'],
    },
    {
      id: 'eugui', nombre: 'El Panadero de Eugui', zona: 'II Ensanche', direccion: 'Avenida Carlos III',
      precio: [1.8], fuente: 'lista', ll: [42.8123112, -1.6385499],
      descripcion: 'Salón rollo años 20 con terraza en la zona peatonal de Carlos III. El fondo de foto ya lo tienes.',
      tags: ['insta', 'terraza', 'bolleria'],
    },
    {
      id: 'oldcoffee', nombre: 'The Old Coffee', zona: 'II Ensanche', direccion: 'C. de González Tablas, 5',
      precio: [1.9], fuente: 'lista', ll: [42.8091088, -1.6372511],
      descripcion: 'Especialidad con repostería artesana, wifi gratis y ambiente chill. ¿Vas con sueño? Tazón XL y a currar.',
      tags: ['portatil', 'tranquilo', 'especialidad', 'bolleria'],
    },
    {
      id: 'coffing', nombre: 'Coffing Carlos III', zona: 'II Ensanche', direccion: 'Av. Carlos III, 32',
      precio: [1.9], fuente: 'lista', ll: [42.8114602, -1.6376891],
      descripcion: 'Especialidad desde las 7 de la mañana, estética muy cuidada y terraza enorme en Carlos III. Sus cinnamon rolls están en los rankings de Pamplona.',
      tags: ['especialidad', 'insta', 'terraza', 'canela'],
      nota: 'Con el cinnamon roll las reseñas están divididas.',
    },

    /* ---------- Precio por confirmar ---------- */
    {
      id: 'fika', nombre: 'Café Fika', zona: 'Casco Antiguo', direccion: 'C. del Pozo Blanco, 12',
      precio: null, fuente: 'web', ll: [42.8169672, -1.6440922],
      descripcion: 'Refugio de especialidad con bollería casera y una vitrina de tartas que pide foto a gritos. Su cinnamon roll es de tamaño exagerado. Ojo: el brunch sale por unos 20 €.',
      tags: ['especialidad', 'insta', 'canela', 'bolleria', 'brunch', 'tartaqueso'],
    },
    {
      id: 'blum', nombre: 'Blüm', zona: 'Casco Antiguo', direccion: 'Plaza del Castillo, 6',
      precio: null, fuente: 'web', ll: [42.817374, -1.6423556],
      descripcion: 'Café de especialidad en plena plaza del Castillo. Sirven café de Nomad Coffee.',
      tags: ['especialidad'],
    },
    {
      id: 'compania', nombre: 'Compañía Café', zona: 'Casco Antiguo', direccion: 'C. de la Compañía, 1',
      precio: null, fuente: 'web', ll: [42.8191777, -1.6418557],
      descripcion: 'Cafetería de especialidad escondida en el Casco Antiguo.',
      tags: ['especialidad'],
    },
    {
      id: 'samadhi', nombre: 'Samadhi Coffee & Tea', zona: 'Casco Antiguo', direccion: 'C. de la Zapatería, 50',
      precio: null, fuente: 'web', ll: [42.81705, -1.644745],
      descripcion: 'Café de especialidad y tés en la calle Zapatería, con postres para acompañar.',
      tags: ['especialidad'],
    },
    {
      id: 'iruna', nombre: 'Café Iruña', zona: 'Casco Antiguo', direccion: 'Plaza del Castillo',
      precio: null, fuente: 'web', ll: [42.8174311, -1.643297],
      descripcion: 'El café histórico de la plaza del Castillo, el de Hemingway. Salón de época y terraza a la plaza: old money vibes.',
      tags: ['clasico', 'insta', 'terraza'],
    },
    {
      id: 'coffing-amaya', nombre: 'Coffing Amaya', zona: 'II Ensanche', direccion: 'C. Amaya, 2b',
      precio: null, fuente: 'web', ll: [42.8143743, -1.6393476],
      descripcion: 'El Coffing de la calle Amaya: especialidad desde primera hora y cinnamon rolls que salen en las reseñas.',
      tags: ['especialidad', 'canela'],
    },
    {
      id: 'coffing-aralar', nombre: 'Coffing Aralar', zona: 'II Ensanche', direccion: 'C. de Aralar, 30',
      precio: null, fuente: 'web', ll: [42.8117887, -1.63362],
      descripcion: 'Otro Coffing de especialidad, abierto desde las 7 para el café antes de clase o del curro.',
      tags: ['especialidad'],
    },
    {
      id: 'frida-roncesvalles', nombre: 'Frida Café Roncesvalles', zona: 'II Ensanche', direccion: 'Av. Roncesvalles, 8',
      precio: null, fuente: 'web', ll: [42.8143453, -1.6423303],
      descripcion: 'Specialty coffee & cookies: café de especialidad y cookies en pleno centro.',
      tags: ['especialidad', 'cookies'],
    },
    {
      id: 'xalba', nombre: 'Xalba Café', zona: 'II Ensanche', direccion: 'C. Francisco Bergamín, 26',
      precio: null, fuente: 'web', ll: [42.8088755, -1.637434],
      descripcion: 'Especialidad preparada por baristas, tartas artesanas y tostadas. Hay reseñas que lo llaman el mejor cinnamon roll de Pamplona.',
      tags: ['especialidad', 'canela', 'bolleria'],
    },
    {
      id: 'soren-ensanche', nombre: 'Søren Café Segundo Ensanche', zona: 'II Ensanche', direccion: 'C. Castillo de Maya, 48',
      precio: null, fuente: 'web', ll: [42.8100102, -1.6378408],
      descripcion: 'Café de especialidad en el Segundo Ensanche.',
      tags: ['especialidad'],
    },
    {
      id: 'gosaria', nombre: 'Gosaria', zona: 'II Ensanche', direccion: 'Plaza Salesianos, 8',
      precio: null, fuente: 'web', ll: [42.8145276, -1.6363488],
      descripcion: 'Tostadores de café: aquí se tuesta lo que te bebes.',
      tags: ['especialidad'],
    },
    {
      id: 'amona-tafalla', nombre: 'AMONA Basque Vegan Food', zona: 'II Ensanche', direccion: 'C. de Tafalla, 14',
      precio: null, fuente: 'web', ll: [42.8122426, -1.6373568],
      descripcion: 'Todo vegano con alma vasca. En las reseñas salen sus cronuts y cinnamon rolls.',
      tags: ['vegano', 'canela', 'bolleria'],
    },
    {
      id: 'frida-iturrama', nombre: 'Frida Brunch Iturrama', zona: 'Iturrama', direccion: 'C. de Iturrama, 45',
      precio: null, fuente: 'web', ll: [42.8076665, -1.6588676],
      descripcion: 'Especialidad y brunch de temporada hasta las 14:30, con street food y korean sandwich. Opciones veganas y sin gluten.',
      tags: ['especialidad', 'brunch', 'vegano', 'singluten'],
    },
    {
      id: 'claro', nombre: 'CLARO', zona: 'Iturrama', direccion: 'C. Fuente del Hierro, 21',
      precio: null, fuente: 'web', ll: [42.8075055, -1.6554303],
      descripcion: 'Café de especialidad y repostería artesana, en la misma plazoleta que Kanela.',
      tags: ['especialidad', 'bolleria'],
    },
    {
      id: 'soren-iturrama', nombre: 'Søren Café Iturrama', zona: 'Iturrama', direccion: 'C. Esquíroz, 28',
      precio: null, fuente: 'web', ll: [42.8036779, -1.6517271],
      descripcion: 'La versión Iturrama de Søren: especialidad de barrio.',
      tags: ['especialidad'],
    },
    {
      id: 'allegro', nombre: 'Allegro', zona: 'Iturrama', direccion: 'Av. de Sancho el Fuerte, 24',
      precio: null, fuente: 'web', ll: [42.8101093, -1.6559384],
      descripcion: 'Café de especialidad en Sancho el Fuerte.',
      tags: ['especialidad'],
    },
    {
      id: 'amona-iturrama', nombre: 'AMONA Iturrama', zona: 'Iturrama', direccion: 'C. Pedro I',
      precio: null, fuente: 'web', ll: [42.8044847, -1.6543326],
      descripcion: 'El otro AMONA: dulces 100 % veganos, cinnamon rolls incluidos según las reseñas.',
      tags: ['vegano', 'canela', 'bolleria'],
    },
    {
      id: 'loops', nombre: 'Loops & Coffee', zona: 'San Juan', direccion: 'Av. de Pío XII',
      precio: null, fuente: 'web', ll: [42.8078011, -1.659488],
      descripcion: 'Desayunos y brunch en Pío XII, entre San Juan e Iturrama. Tienen cinnamon roll.',
      tags: ['brunch', 'canela'],
      nota: 'Con el cinnamon roll las reseñas están divididas.',
    },
    {
      id: 'culto', nombre: 'Culto Café', zona: 'Ermitagaña', direccion: 'C. de Irunlarrea, 8 bis',
      precio: null, fuente: 'web', ll: [42.8082344, -1.6682969],
      descripcion: 'Especialidad al lado de la universidad, comida healthy y rollos de canela que la gente pide hasta para llevar.',
      tags: ['especialidad', 'canela', 'brunch'],
    },
    {
      id: 'anik', nombre: 'ANIK Panadería', zona: 'Ermitagaña', direccion: '',
      precio: null, fuente: 'web', ll: [42.8099344, -1.6741747],
      descripcion: 'Panadería de las que huelen a horno. Las reseñas dicen que sus cinnamon rolls son increíbles.',
      tags: ['canela', 'bolleria'],
    },
    {
      id: 'afortunato', nombre: 'Afortunato', zona: 'Lezkairu', direccion: 'C. Manuel López González',
      precio: null, fuente: 'web', ll: [42.8076858, -1.6270837],
      descripcion: 'Tuestan su propio café. Brunch distinto, con matcha latte y tostada de aguacate.',
      tags: ['especialidad', 'brunch', 'matcha'],
    },
    {
      id: 'kfecico', nombre: "Cafetería K'fecico", zona: 'Burlada', direccion: 'Calle Madrid',
      precio: null, fuente: 'web', ll: [42.8164214, -1.6169102],
      descripcion: 'Brunch con mil opciones: tostas dulces y saladas y tartas variadas. Hay quien dice que es caro.',
      tags: ['brunch'],
    },
    {
      id: 'bonappetit', nombre: 'Bon Appétit', zona: 'Pamplona', direccion: '',
      precio: null, fuente: 'web', ll: null,
      descripcion: 'Obrador 100 % vegano. Las reseñas hablan de sus cinnamon rolls de canela y de pistacho. Ha cambiado de nombre y aún no lo encontramos en Maps.',
      tags: ['canela', 'vegano', 'bolleria'],
    },
  ],
};
