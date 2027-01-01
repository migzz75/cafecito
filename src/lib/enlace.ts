import { CIUDADES } from '../data/ciudades';
import { TAGS } from '../data/etiquetas';
import type { TagId } from '../data/tipos';

/**
 * Enlace directo desde las páginas de Cafecito: ?ciudad=vigo&sitio=rizoma, &tema=matcha, &zona=Centro o &lista=matcha (abre la lista para ir tachando).
 * Se lee una vez al abrir y se quita de la barra, para que recargar o compartir no vuelva a aplicarlo.
 */
function leer() {
  const q = new URLSearchParams(location.search), ciudad = CIUDADES[q.get('ciudad') ?? ''];
  if (!ciudad) return null;
  const sitio = ciudad.cafes.find(c => c.id === q.get('sitio')) ?? null, tema = q.get('tema'), zona = q.get('zona'), lista = q.get('lista');
  try { localStorage.setItem('cafecito:ciudad', ciudad.id); } catch { /* sin almacenamiento */ }
  history.replaceState(null, '', `${location.pathname}${lista ? '' : '#explorar'}`);
  return {
    ciudad: ciudad.id, sitio,
    tema: tema && tema in TAGS ? tema as TagId : null,
    lista: lista ? `${ciudad.id}/${lista}` : '',
    zona: zona && ciudad.cafes.some(c => c.zona === zona) ? zona : '',
  };
}
export const ENLACE = leer();
/** «ciudad/tema» de la lista compartida; se vacía al cerrarla para que no vuelva a salir */
export const LISTA_ENLAZADA = { cual: ENLACE?.lista ?? '' };
