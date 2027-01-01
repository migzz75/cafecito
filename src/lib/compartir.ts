import { Capacitor } from '@capacitor/core';
import { CIUDADES } from '../data/ciudades';
import { rutaCorta } from './rutas';

/** La dirección pública de la web: también vale dentro del APK y cambia sola al poner dominio propio (vite.config.ts) */
export const DIRECCION = (() => {
  const c = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  return c?.startsWith('http') ? c : 'https://migzz75.github.io/cafecito/';
})();

/** Página pública que pasa sola a la app: así el mensaje enseña el nombre del sitio en vez de un título general */
export const enlacePagina = (ruta: string) => `${DIRECCION}${ruta}#app`;
export const enlaceSitio = (id: string) => `${DIRECCION}${rutaCorta(id)}`;
export const ciudadDeSitio = (id: string) => Object.values(CIUDADES).find(c => c.cafes.some(x => x.id === id)) ?? null;

export const puedeCompartir = (f: File) => { try { return !!navigator.canShare?.({ files: [f] }); } catch { return false; } };
/** El navegador del APK no sabe compartir ni guardar imágenes: allí solo se ofrece el enlace */
export const puedeImagen = () => !Capacitor.isNativePlatform() || puedeCompartir(new File(['a'], 'a.png', { type: 'image/png' }));

export type Resultado = 'compartido' | 'copiado' | 'descargado' | 'cancelado';

async function abrirMenu(d: ShareData): Promise<Resultado> {
  try { await navigator.share(d); return 'compartido'; }
  catch (e) { if ((e as Error).name === 'AbortError') return 'cancelado'; throw e; }
}

/** Con el menú del móvil; si no hay, la descarga. Algunas apps solo se quedan con el texto: por eso el enlace va dentro */
export async function compartirImagen(f: File, texto: string, enlace: string): Promise<Resultado> {
  if (puedeCompartir(f)) return abrirMenu({ files: [f], text: `${texto} ${enlace}` });
  const a = document.createElement('a'), url = URL.createObjectURL(f);
  a.href = url; a.download = f.name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return 'descargado';
}

export async function compartirEnlace(texto: string, url: string): Promise<Resultado> {
  if (typeof navigator.share === 'function') return abrirMenu({ text: texto, url });
  await navigator.clipboard.writeText(url);
  return 'copiado';
}
