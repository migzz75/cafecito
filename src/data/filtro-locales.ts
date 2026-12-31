import type { Prepara } from './catas';

/* Locales que sirven café de filtro (dic 2026): v = V60, c = Chemex, a = AeroPress, j = de jarra (batch brew), f = filtro, sin saber cuál (no se enseña: «café de filtro» también es el de goteo de toda la vida).
   Solo si está en su carta o su web (cafecito-datos/filtro_web.py), en su ficha o en opiniones (Pamplona, reseñas de Google leídas local por local), revisado a mano. No cuentan los que solo venden el aparato. */
const FILTRO: Record<string, Record<string, string>> = {
  alcala: { "bartolo-store": "f" },
  alicante: { "flamante": "f", "hnas-martinez": "j", "socium": "j" },
  barcelona: { "la-mala-bcn": "vc", "lilo-diputacio": "j", "nomad-lab": "f", "saga-casp": "j", "siriri": "vca", "slowmov": "a", "sukun": "j", "the-coffee-girona": "v", "three-marks": "f", "wake": "v", "zentral": "f" },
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
  madrid: { "1000-cups": "f", "36-coffee": "f", "coco-social-mad": "j", "cofi": "f", "dabov": "f", "dopa": "v", "freemom": "f", "hola-roastery": "f", "junta-cafe": "vj", "kissaten": "vc", "kora-cafe": "vj", "licensed": "vj", "muto": "vj", "pan-pepinillos": "j", "sippers": "a", "space-atocha": "vj", "toma-cafe-2": "f" },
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
