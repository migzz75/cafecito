import type { Cafe } from './tipos';

/* De qué tostador es el café de cada local (dic 2026). «propio»: lo tuestan ellos.
   Sale de la web del propio local (cafecito-datos/tostadores_web.py, revisando a mano cada frase) o de lo que ya contaba su ficha, sacado de opiniones.
   Si rota marcas o solo lo dice otra guía, no se pone. Lo que apunte la gente en las catas, más reciente, manda sobre esto. */
export const TOSTADOR_LOCAL: Record<string, Record<string, string>> = {
  alcala: { "san-diego-alcala": "propio" },
  alicante: { "espacio-elemental": "propio", "flamante": "propio", "hnas-martinez": "Nomad Coffee", "madness-designer": "propio" },
  barcelona: { "abyss": "propio", "amauta": "propio", "buna-clot": "propio", "dorigen": "propio", "granja-hidden": "Hidden Coffee Roasters", "hidden-born": "propio", "hidden-gervasi": "propio", "hidden-les-corts": "propio", "kaapeh": "propio", "lot-roasters": "propio", "my-friend": "propio", "nomad-frutas-selectas": "propio", "onyva": "propio", "onyva-corts": "propio", "onyva-gracia": "propio", "onyva-sarria": "propio", "right-side": "propio", "sip-by-sip": "propio", "sip-fortuny": "propio", "slowmov": "propio", "three-marks": "propio" },
  bilbao: { "arvo": "Old Town Coffee", "siembra": "propio" },
  cadiz: { "factoria-77": "propio", "momentum-haus": "propio" },
  cartagena: { "cachito-lorca": "propio", "cafelab-ct": "propio", "mundo-novo": "propio" },
  castellon: { "madre-superiora": "propio" },
  ciudadreal: { "quiero-coffee": "propio" },
  cordoba: { "tueste": "propio" },
  coruna: { "conuco": "propio", "veracruz-boutique": "propio" },
  costablanca: { "brunch-box": "D·Origen", "dorigen-albir": "propio", "nostro-xabia": "propio" },
  costabrava: { "dirty-rabbit": "La Cabra", "victoria-palafolls": "propio" },
  costadelaluz: { "singular-canos": "propio" },
  costadelsol: { "al-andalus-roasters": "propio", "beno-marbella": "propio", "berries-estepona": "Dimello", "ecobean": "propio", "el-camaradu": "propio", "nerja-roasters": "propio" },
  costavasca: { "lauok": "Right Side Coffee" },
  donostia: { "colors-sakona": "Sakona Coffee Roasters", "oldtown": "propio" },
  granada: { "kubik-darro": "propio", "kubik-ogijares": "propio", "la-finca": "propio" },
  guadalajara: { "beecoffee": "1000 Cups" },
  haro: { "aqui-calahorra": "propio" },
  huelva: { "hortelano": "propio" },
  ibiza: { "arabay-ibiza": "propio", "one-cup-ibiza": "propio", "the-monk": "propio" },
  jerez: { "la-roca-jerez": "Ineffable Coffee Roasters" },
  lanzarote: { "der-coffee": "propio" },
  laspalmas: { "cuptural": "propio", "kafema-canteras": "propio", "kafema-triana": "propio", "mood-laspalmas": "propio" },
  leon: { "luma": "propio" },
  lleida: { "delsams": "propio" },
  lugo: { "delicias-ribadeo": "propio", "guayoyo-sarria": "propio" },
  madrid: { "1000-cups": "propio", "arabay-madrid": "propio", "bellas-bakery": "Culto Coffee Roasters", "black-ristretto": "propio", "cafe-angelica": "propio", "camden-velilla": "propio", "capy": "propio", "casa-foca": "Nomad Coffee", "dopico": "propio", "dosis": "propio", "eito": "Nomad Coffee", "geisha": "propio", "green-coffees": "propio", "hey-my-alonso": "propio", "hey-my-goya": "propio", "hey-my-sol": "propio", "hola-coffee-fourquet": "propio", "hola-coffee-lagasca": "propio", "hola-roastery": "propio", "lady-madrid": "propio", "martin-tostador": "propio", "roses-roast": "propio", "toma-cafe": "propio", "toma-cafe-2": "propio", "utopico": "propio", "utopico-matbakh": "propio", "wolfox": "propio" },
  malaga: { "bertani": "propio", "delicotte": "propio", "delicotte-refino": "propio", "fresh-doughnuts": "Kima Coffee", "ganbaru": "propio", "hacienda-este": "propio", "kima": "propio", "la-hacienda-malaga": "propio", "lagalga": "Nomad Coffee", "m-materia": "Ineffable Coffee Roasters", "mryou": "propio" },
  menorca: { "bubus-corner": "SlowMov", "cardenal-menorca": "propio" },
  oviedo: { "pionero": "propio" },
  palma: { "arabay-palma": "propio", "hotto": "propio", "mistral": "propio", "mistral-ponent": "propio", "molienda-arxiduc": "propio", "noti": "propio", "sevenam": "propio", "surry-hills": "propio" },
  pamplona: { "afortunato": "propio", "soren-ensanche": "Toma Café", "soren-iturrama": "Toma Café" },
  penedes: { "rusc": "propio" },
  salamanca: { "cafemica": "propio" },
  santiago: { "bruma": "propio", "mori-rhin": "propio", "shot-me-coffee": "propio" },
  sevilla: { "alquimista-svq": "propio", "black-jebena": "propio", "cafe-en-vena": "propio", "placido-grata": "Nomad Coffee", "virgen-svq": "propio" },
  sierramadrid: { "connexus": "propio" },
  sitges: { "anouk-castelldefels": "Nomad Coffee", "palm-roastery": "propio" },
  tarragona: { "cafeteo": "propio" },
  tenerife: { "coffee-urban": "propio", "jr-roasters": "propio", "regina-nivaria": "propio", "wtn-santa-cruz": "propio" },
  tenerifesur: { "nabi": "propio" },
  urdaibai: { "bbs-cafe": "propio" },
  valencia: { "bluebell": "propio", "boscon": "propio", "colomer": "propio", "flying-bean": "propio", "pura-vida-vlc": "Kaffetto", "puto-cafe": "propio", "tallat": "propio" },
  valles: { "cafe-con-b": "Tornado Coffee Roasters", "condesa-mataro": "Tornado Coffee Roasters", "tulip-granollers": "Nomad Coffee" },
  zaragoza: { "devil": "El Tostadero", "veintiuno-lagasca": "propio" },
};

/** Para la etiqueta de la ficha: «Tuestan su café» o «Café de Nomad». Null si no se sabe o si la gente ha apuntado otro después */
export function tostadorTxt(c: Cafe): string | null {
  if (!c.tostador) return null;
  const deGente = c.molino?.tostadores ?? [];
  if (deGente.length && !deGente.some(t => t.id === c.tostador || t.nombre === c.tostador)) return null;
  return c.tostador === 'propio' ? 'Tuestan su café' : `Café de ${c.tostador.replace(/ (Specialty )?Coffee( Roasters?)?$| Roasters?$/, '')}`;
}
