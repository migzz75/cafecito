import { CIUDADES } from '../data/ciudades';
import { TAGS } from '../data/etiquetas';
import type { TagId } from '../data/tipos';

/**
 * Enlace directo desde las páginas de Cafecito: ?ciudad=vigo&sitio=rizoma, &tema=matcha o &zona=Centro.
 * Se lee una vez al abrir y se quita de la barra, para que recargar o compartir no vuelva a aplicarlo.
 */
function leer() {
  const q = new URLSearchParams(location.search), ciudad = CIUDADES[q.get('ciudad') ?? ''];
  if (!ciudad) return null;
  const sitio = ciudad.cafes.find(c => c.id === q.get('sitio')) ?? null, tema = q.get('tema'), zona = q.get('zona');
  try { localStorage.setItem('cafecito:ciudad', ciudad.id); } catch { /* sin almacenamiento */ }
  history.replaceState(null, '', `${location.pathname}#explorar`);
  return {
    ciudad: ciudad.id, sitio,
    tema: tema && tema in TAGS ? tema as TagId : null,
    zona: zona && ciudad.cafes.some(c => c.zona === zona) ? zona : '',
  };
}
export const ENLACE = leer();
