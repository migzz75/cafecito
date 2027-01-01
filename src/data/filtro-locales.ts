import type { Prepara } from './catas';

/* Locales que sirven café de filtro (dic 2026): v = V60, c = Chemex, a = AeroPress, j = de jarra (batch brew), f = filtro, sin saber cuál (no se enseña: «café de filtro» también es el de goteo de toda la vida).
   Solo si está en su carta o su web (cafecito-datos/filtro_web.py), en su ficha o en opiniones (Pamplona, reseñas de Google leídas local por local), revisado a mano. No cuentan los que solo venden el aparato. */
const FILTRO: Record<string, Record<string, string>> = {
  alcala: { "bartolo-store": "f", "refuge-alcala": "j", "san-diego-alcala": "j" },
  alicante: { "cafetales": "v", "charo-coffee": "vj", "dolci-garipier": "v", "eatmytrip-alicante": "j", "espacio-elemental": "vj", "flamante": "f", "gluttoni": "v", "hnas-martinez": "j", "iato-coffee": "va", "madness-designer": "vca", "mo-cafe": "v", "numa-campello": "v", "point-bianco": "j", "socium": "j", "tanamo": "vc" },
  aranjuez: { "tomeguin-chinchon": "vca" },
  asturias: { "deco-aviles": "v", "oniriko": "j" },
  barcelona: { "abyss": "vj", "amauta": "j", "ambar-bcn": "vj", "apurado": "j", "aromme-castillejos": "vj", "austral-bcn": "vj", "brew-coffee": "vj", "brew-urquinaona": "vj", "bude-badalona": "j", "cafe-local": "j", "charlie-coffee": "vj", "chasen": "v", "erizo": "v", "fargo-sagrada": "a", "fargo-sants": "vj", "fonik": "j", "graspa": "j", "grooffee": "j", "hidden-gervasi": "j", "jac-hifi": "vj", "kora": "j", "la-galena": "j", "la-llavor": "vj", "la-mala-bcn": "vc", "lilo-diputacio": "j", "lot-roasters": "j", "madness-gracia": "va", "maison-coffee": "vcj", "merle": "vj", "miners-poblenou": "vj", "miners-rocafort": "j", "miners-sagrada": "v", "miners-tarradellas": "j", "miners-via-augusta": "j", "morrow": "j", "my-friend": "j", "navy-coffee": "j", "noahs-coffee": "j", "nomad-frutas-selectas": "vj", "nomad-lab": "f", "nomu-masnou": "j", "old-coffees": "v", "ombu": "j", "onyva-gracia": "j", "onyva-sarria": "j", "oss-kaffe": "a", "otto-bcn": "j", "right-side": "vaj", "ripa-coffee": "j", "roast-club": "vj", "rosella": "j", "rumas": "j", "saga-casp": "j", "sagra-coffee": "vj", "saisei": "v", "salvatge": "a", "season-coffee": "j", "sensorial": "v", "sip-by-sip": "j", "sip-fortuny": "vj", "siriri": "vca", "slowmov": "a", "sotaque": "vj", "sukun": "j", "sula-espai": "j", "tatele": "j", "the-coffee-girona": "v", "the-coffee-gracia": "v", "three-marks": "f", "vanilla-coffee": "j", "vanta": "vj", "wake": "v", "warung": "j", "zentral": "f" },
  bilbao: { "arvo": "j", "bihotz": "v", "bolge": "v", "bramar-urkijo": "f", "cocoa-getxo": "j", "dupla": "j", "east-crema-astarloa": "v", "eastcrema": "vj", "espiral": "v", "milos": "v", "nokora": "j", "originale": "vj", "siembra": "f", "sooi-corner": "v" },
  cadiz: { "sensa": "vj", "singular-coffee": "v" },
  cartagena: { "cachito-lorca": "f", "cafelab-ct": "v" },
  castellon: { "kofu": "vj", "madre-superiora": "v" },
  cordoba: { "arabiga": "v", "banana-coffee": "j" },
  coruna: { "dona-barbara": "j", "mos-moris": "j", "noto": "v", "onda": "j" },
  costablanca: { "brunch-box": "f", "dorigen-albir": "v", "easy-benidorm": "v", "madness-benidorm": "vca", "nostro-puerto": "v" },
  costabrava: { "victoria-palafolls": "j", "zero-palamos": "v" },
  costadaurada: { "fadri": "v" },
  costadelsol: { "beno-marbella": "v", "berries-estepona": "v", "bootes-marbella": "v", "el-camaradu": "f", "gud-san-pedro": "v", "kafein-estepona": "v", "kafein-marbella": "v", "low-tide-mijas": "v", "mascabo": "vaj", "mi-casa-tu-casa": "v", "moca-marbella": "v", "musa-estepona": "v", "stories-marbella": "v" },
  cuenca: { "moka-cuenca": "v" },
  donostia: { "aromme-donostia": "j", "colors-sakona": "f", "driper": "v", "motx": "j", "patio-simona": "j", "rompehuevos": "vj", "satori": "f", "xauen": "j" },
  elche: { "kaffekos": "va", "peppos-elche": "vc", "perro-viejo": "j" },
  gijon: { "brvtal": "v", "dulce-nectar": "vj", "nubo": "j", "shanti": "vj" },
  girona: { "la-llavor-besalu": "v", "originem": "j" },
  granada: { "atypica": "v", "despiertoo": "vj", "epicureum": "va", "industrial-coffee": "vj", "kona": "va", "kubik-darro": "va", "rawa": "va", "seda-coffee": "v" },
  haro: { "aqui-calahorra": "f" },
  huelva: { "cafe-brujas": "f", "pava-negra": "vj" },
  huesca: { "cafecico": "j" },
  ibiza: { "one-cup-ibiza": "vaj", "the-monk": "v" },
  jaen: { "concept-jaen": "j" },
  lanzarote: { "antipoda": "v", "der-coffee": "v", "oppa-lanzarote": "v" },
  laspalmas: { "cafe-sol": "v", "calima-guanarteme": "vj", "caracolillo": "f", "chanito": "v", "destino": "vj", "kafema-canteras": "vaj" },
  leon: { "drop-leon": "v", "pangea-leon": "j", "uno-dieciseis": "vj" },
  lleida: { "delsams": "vca" },
  logrono: { "roots": "v" },
  lugo: { "guayoyo-sarria": "vaj" },
  madrid: { "1000-cups": "f", "36-coffee": "f", "alchemy": "vj", "alchemy-madrid": "vj", "amae": "v", "ambu": "vj", "arabay-madrid": "v", "b-bar": "v", "bahay": "vj", "beik-beik": "j", "blu-coffee": "vj", "bocono-xmadrid": "vj", "breaking-coffee": "v", "buna": "v", "cafe-angelica": "v", "cafeto-vicalvaro": "a", "casa-om": "v", "chamsae": "j", "circulo-coffee": "v", "clima-cafecito": "j", "coco-social-mad": "j", "cofi": "f", "cofi-acuerdo": "vj", "cofi-chamberi": "j", "cuadra": "j", "dabov": "f", "despacito": "vj", "doku-toku": "vj", "dopa": "v", "dopico": "v", "dosis": "vj", "dromme": "v", "dua-retiro": "j", "east-crema-hermosilla": "vj", "east-crema-principe": "vj", "emka": "j", "faraday": "v", "flint": "j", "freemom": "f", "geisha": "vj", "hanso": "v", "hey-my-sol": "vj", "hola-coffee-lagasca": "vj", "hola-roastery": "f", "infinito": "j", "juniors-madrid": "j", "junta-cafe": "vj", "kafeinnato": "vj", "kissaten": "vc", "klare": "vj", "koffie-madrid": "v", "kora-cafe": "vj", "lady-madrid": "j", "lady-madrid-leganes": "vj", "licensed": "vj", "loft-tetuan": "vj", "luna-latte": "vj", "maanna": "vj", "magistrale-valdemoro": "vaj", "masamune": "j", "miles-cafe": "v", "mina": "j", "miners-plaza-espana": "j", "miners-zerolo": "j", "mision-cafe": "j", "molido": "v", "mua-coffee": "v", "muto": "vj", "naji": "v", "natif": "vj", "nepo": "j", "nomade": "j", "nuna": "j", "obrar": "j", "osom-atelier": "vj", "osom-cantine": "vj", "osom-house": "j", "oss-kaffe-madrid": "j", "pai-cafe": "j", "pan-pepinillos": "j", "pastora": "j", "pink-bourbon": "v", "plateros-cafe": "v", "porte": "v", "punto-kafe": "vj", "real-coffee": "v", "religion-molina": "v", "religion-shop": "j", "ruda-cafe": "j", "rut-cafe": "j", "sambus": "v", "scarlett-atocha": "j", "sense": "v", "sinfonia": "vj", "sippers": "a", "slow-coffee": "vj", "sole-mio": "vj", "solo-cafe": "j", "sood": "vj", "space-atocha": "vj", "tambo-madrid": "j", "the-fix": "vj", "tobe-coffee": "v", "toma-cafe": "j", "toma-cafe-2": "f", "umami-coffee": "v", "utopico": "vj", "wilko": "vj" },
  malaga: { "bertani": "vc", "bloom-malaga": "j", "brisa-rincon": "vj", "concept30": "v", "daily-koffee": "v", "fresh-doughnuts": "j", "ganbaru": "f", "garcia-coffee": "j", "kima": "j", "lagalga": "j", "le-chat": "vj", "mia-coffee": "v", "mryou": "j", "next-level": "vj", "next-level-2": "vj", "onecup-malaga": "j", "qawa": "v", "sagrado": "vcj", "surge": "v", "the-lab": "vj", "yelune": "v" },
  mallorca: { "blend-andratx": "v", "coccum-soller": "v", "sa-bakery": "v", "soma-inca": "vj" },
  murcia: { "cafelab": "vcj", "vertigo-y-calambre": "vj" },
  oviedo: { "coffee-stories": "v", "la-gente": "v", "pionero": "ca", "radical": "j" },
  palma: { "acco": "v", "arabay-palma": "va", "bacan": "vj", "bacan-2": "vj", "grano-cafe": "v", "hotto": "f", "maui": "v", "menut": "j", "mimanera": "v", "mistral": "vaj", "nano-coffee-lab": "j", "noti": "vcj", "origenes": "v", "otra-palma": "j", "reverb": "j" },
  pamplona: { "afortunato": "vcaj", "allegro": "f", "claro": "j", "coffing": "f", "coffing-aralar": "f", "coffing-lezkairu": "v", "compania": "f", "frida-iturrama": "f", "gosaria": "v", "macchiato": "vcaj", "xalba": "f" },
  penedes: { "makondo": "v" },
  riasbaixas: { "bretema": "va", "cafe-singular-ogrove": "j" },
  salamanca: { "cafemica": "vc", "la-tulipa": "vcaj" },
  santander: { "aromme": "v", "kafeteros": "j" },
  santiago: { "acafecafe": "v", "adelia": "v", "bruma": "c", "eiqui": "vj", "mori-rhin": "vj", "reis-coffee": "j", "shot-me-coffee": "va" },
  segovia: { "kofe-lab": "vj" },
  sevilla: { "alquimista-svq": "v", "cafe-en-vena": "j", "cuento-svq": "v", "delatribu": "va", "florinda": "v", "hispalis-cafe": "v", "jester-colon": "j", "kioscoffee": "va", "late-coworking": "vj", "milan-san-remo": "v", "muy-coffee": "vj", "nebbi": "v", "nini": "j", "parceria": "vcj", "placido-grata": "v", "purita": "c", "ringo-banana": "j", "syko": "v", "utopia-cafe": "j", "virgen-svq": "v" },
  sierramadrid: { "arcadia-escorial": "j", "connexus": "f" },
  sitges: { "anouk-castelldefels": "v", "cup-castelldefels": "c", "gallo-sitges": "vj", "mono-sitges": "v", "palm-roastery": "va" },
  tarragona: { "cafeteo": "v", "nicoffee": "vj", "odila": "j", "olo": "vj" },
  tenerife: { "blam-tenerife": "v", "brezelita": "v", "devant": "j", "jr-roasters": "f", "la-escala": "v", "regina-nivaria": "c", "tifawin": "j", "truco": "v", "wtn-la-laguna": "vca", "wtn-santa-cruz": "vc" },
  tenerifesur: { "kaldi-playa-sanjuan": "v", "nabi": "c", "slow-tenerife": "vca", "yugen": "c" },
  teruel: { "luma-teruel": "v" },
  toledo: { "il-cappuccino": "vj" },
  torrevieja: { "blur-torrevieja": "aj", "mania-torrevieja": "vca" },
  valencia: { "bluebell": "j", "borja": "vcaj", "boscon": "vj", "brio-vlc": "vj", "cafeinomanos": "vj", "chill-vlc": "j", "coffee-bikes": "vcj", "cult": "v", "docta": "j", "dopa-vlc": "vj", "east-crema-roger": "vj", "east-crema-sorni": "j", "fav": "j", "fav-coffee": "vj", "fiveo": "j", "flora": "a", "flying-bean": "v", "four": "va", "in-coffee": "j", "kaide": "j", "kohi-vlc": "v", "latterreta": "vj", "let-it-bloom": "vj", "los-picos": "v", "masa": "j", "mestizo": "j", "nuwanda": "vj", "off-line": "j", "pals": "vj", "peoples-torrent": "vcj", "raices-vlc": "cj", "top-notch": "vj", "tostarte": "va", "unam": "vj", "wonder-vlc": "v" },
  valles: { "no-name-granollers": "j" },
  vigo: { "3granos": "va", "around-vigo": "j", "hiday": "j", "hippie-baker": "j", "la-maniere": "vj", "sananton": "f", "slow-vigo": "v" },
  vitoria: { "cafetaza": "vca", "entre-tazas": "j" },
  zaragoza: { "acho": "vj", "east-crema": "v", "elio-coco": "v", "justicia": "vj", "matisse-salamero": "a" },
};
const METODO: Record<string, Prepara> = { v: 'v60', c: 'chemex', a: 'aeropress', j: 'jarra' };
/** Los métodos que se saben de un local */
export const metodosDe = (ciudad: string, sitio: string): Prepara[] => [...(FILTRO[ciudad]?.[sitio] ?? '')].flatMap(x => METODO[x] ?? []);
const NOMBRE: Record<string, string> = { v: 'V60', c: 'Chemex', a: 'AeroPress', j: 'batch brew' };
/** Lo que se lee en la ficha: «V60», «V60 y batch brew». Solo técnicas con nombre; si no se sabe cuál, nada */
export function filtroTxt(ciudad: string, sitio: string): string | undefined {
  const k = FILTRO[ciudad]?.[sitio];
  if (!k) return undefined;
  const n = [...k].flatMap(x => NOMBRE[x] ?? []);
  if (!n.length) return undefined;
  const t = n.length > 1 ? `${n.slice(0, -1).join(', ')} y ${n[n.length - 1]}` : n[0];
  return t[0].toUpperCase() + t.slice(1);
}
