import type { Prepara } from './catas';

/* Locales que sirven café de filtro (dic 2026): v = V60, c = Chemex, a = AeroPress, j = de jarra (batch brew), f = filtro, sin saber cuál (no se enseña: «café de filtro» también es el de goteo de toda la vida).
   Solo si está en su carta o su web (cafecito-datos/filtro_web.py), en su ficha o en opiniones (Pamplona, reseñas de Google leídas local por local), revisado a mano. No cuentan los que solo venden el aparato. */
const FILTRO: Record<string, Record<string, string>> = {
  alcala: { "bartolo-store": "f" },
  alicante: { "flamante": "f", "hnas-martinez": "j", "socium": "j" },
  barcelona: { "abyss": "vj", "amauta": "j", "ambar-bcn": "vj", "apurado": "j", "aromme-castillejos": "vj", "austral-bcn": "vj", "brew-coffee": "vj", "brew-urquinaona": "vj", "bude-badalona": "j", "cafe-local": "j", "charlie-coffee": "vj", "chasen": "v", "erizo": "v", "fargo-sagrada": "a", "fargo-sants": "vj", "fonik": "j", "graspa": "j", "grooffee": "j", "hidden-gervasi": "j", "jac-hifi": "vj", "kora": "j", "la-galena": "j", "la-llavor": "vj", "la-mala-bcn": "vc", "lilo-diputacio": "j", "lot-roasters": "j", "madness-gracia": "va", "maison-coffee": "vcj", "merle": "vj", "miners-poblenou": "vj", "miners-rocafort": "j", "miners-sagrada": "v", "miners-tarradellas": "j", "miners-via-augusta": "j", "morrow": "j", "my-friend": "j", "navy-coffee": "j", "noahs-coffee": "j", "nomad-frutas-selectas": "vj", "nomad-lab": "f", "nomu-masnou": "j", "old-coffees": "v", "ombu": "j", "onyva-gracia": "j", "onyva-sarria": "j", "oss-kaffe": "a", "otto-bcn": "j", "right-side": "vaj", "ripa-coffee": "j", "roast-club": "vj", "rosella": "j", "rumas": "j", "saga-casp": "j", "sagra-coffee": "vj", "saisei": "v", "salvatge": "a", "season-coffee": "j", "sensorial": "v", "sip-by-sip": "j", "sip-fortuny": "vj", "siriri": "vca", "slowmov": "a", "sotaque": "vj", "sukun": "j", "sula-espai": "j", "tatele": "j", "the-coffee-girona": "v", "the-coffee-gracia": "v", "three-marks": "f", "vanilla-coffee": "j", "vanta": "vj", "wake": "v", "warung": "j", "zentral": "f" },
  bilbao: { "arvo": "j", "bihotz": "v", "bramar-urkijo": "f", "cocoa-getxo": "j", "dupla": "j", "milos": "v", "nokora": "j", "siembra": "f" },
  cartagena: { "cachito-lorca": "f" },
  coruna: { "mos-moris": "j" },
  costablanca: { "brunch-box": "f" },
  costabrava: { "victoria-palafolls": "j" },
  costadelsol: { "beno-marbella": "v", "berries-estepona": "v", "el-camaradu": "f", "mi-casa-tu-casa": "v" },
  donostia: { "colors-sakona": "f", "driper": "v", "satori": "f" },
  gijon: { "nubo": "j" },
  granada: { "epicureum": "va" },
  haro: { "aqui-calahorra": "f" },
  huelva: { "cafe-brujas": "f" },
  laspalmas: { "caracolillo": "f" },
  leon: { "pangea-leon": "j" },
  madrid: { "1000-cups": "f", "36-coffee": "f", "alchemy-madrid": "vj", "amae": "v", "ambu": "vj", "b-bar": "v", "beik-beik": "j", "blu-coffee": "vj", "bocono-xmadrid": "vj", "breaking-coffee": "v", "cafe-angelica": "v", "cafeto-vicalvaro": "a", "casa-om": "v", "chamsae": "j", "circulo-coffee": "v", "coco-social-mad": "j", "cofi": "f", "cofi-acuerdo": "vj", "cofi-chamberi": "j", "cuadra": "j", "dabov": "f", "despacito": "vj", "doku-toku": "vj", "dopa": "v", "dopico": "v", "dosis": "vj", "dromme": "v", "dua-retiro": "j", "east-crema-hermosilla": "vj", "east-crema-principe": "vj", "emka": "j", "faraday": "v", "flint": "j", "freemom": "f", "geisha": "vj", "hanso": "v", "hola-roastery": "f", "infinito": "j", "juniors-madrid": "j", "junta-cafe": "vj", "kafeinnato": "vj", "kissaten": "vc", "klare": "vj", "kora-cafe": "vj", "lady-madrid": "j", "lady-madrid-leganes": "vj", "licensed": "vj", "loft-tetuan": "vj", "luna-latte": "vj", "magistrale-valdemoro": "vaj", "masamune": "j", "mina": "j", "miners-plaza-espana": "j", "miners-zerolo": "j", "mision-cafe": "j", "molido": "v", "muto": "vj", "naji": "v", "natif": "vj", "nepo": "j", "nomade": "j", "obrar": "j", "osom-atelier": "vj", "osom-cantine": "vj", "osom-house": "j", "oss-kaffe-madrid": "j", "pai-cafe": "j", "pan-pepinillos": "j", "pastora": "j", "pink-bourbon": "v", "plateros-cafe": "v", "punto-kafe": "vj", "religion-molina": "v", "religion-shop": "j", "ruda-cafe": "j", "rut-cafe": "j", "sambus": "v", "scarlett-atocha": "j", "sinfonia": "vj", "sippers": "a", "slow-coffee": "vj", "sole-mio": "vj", "solo-cafe": "j", "sood": "vj", "space-atocha": "vj", "tobe-coffee": "v", "toma-cafe-2": "f", "umami-coffee": "v", "utopico": "vj", "wilko": "vj" },
  malaga: { "bloom-malaga": "j", "fresh-doughnuts": "j", "ganbaru": "f", "le-chat": "vj", "onecup-malaga": "j", "sagrado": "vcj" },
  oviedo: { "pionero": "ca" },
  palma: { "bacan": "vj", "bacan-2": "vj", "grano-cafe": "v", "hotto": "f", "mistral": "vaj" },
  pamplona: { "afortunato": "vcaj", "allegro": "f", "claro": "j", "coffing": "f", "coffing-aralar": "f", "coffing-lezkairu": "v", "compania": "f", "frida-iturrama": "f", "gosaria": "v", "macchiato": "vcaj", "xalba": "f" },
  santiago: { "acafecafe": "v", "bruma": "c" },
  sevilla: { "delatribu": "va" },
  sierramadrid: { "connexus": "f" },
  tarragona: { "cafeteo": "v" },
  tenerife: { "jr-roasters": "f", "regina-nivaria": "c" },
  tenerifesur: { "yugen": "c" },
  valles: { "no-name-granollers": "j" },
  vigo: { "sananton": "f" },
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
