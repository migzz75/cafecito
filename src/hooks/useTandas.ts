import { useCallback, useEffect, useRef, useState } from 'react';

const TANDA = 24;

/**
 * Listas largas (Madrid pasa de 300): se pintan las primeras y el resto, por tandas, antes de llegar al final.
 * Nunca se quita lo ya pintado, así el desplazamiento no salta; solo se empieza de nuevo al cambiar `clave`.
 * `final` va en un elemento vacío detrás de la lista.
 */
export function useTandas<T>(lista: T[], clave: string) {
  const [pintadas, setPintadas] = useState({ clave, n: TANDA });
  const n = pintadas.clave === clave ? pintadas.n : TANDA;
  const faltan = lista.length > n;
  const ojo = useRef<IntersectionObserver | null>(null);
  const final = useCallback((el: HTMLElement | null) => {
    ojo.current?.disconnect();
    if (!el) return;
    /* Con margen de varias pantallas: al bajar normal no se nota */
    ojo.current = new IntersectionObserver(([e]) => { if (e.isIntersecting) setPintadas({ clave, n: n + TANDA }); }, { rootMargin: '0px 0px 2500px 0px' });
    ojo.current.observe(el);
  }, [clave, n]);
  useEffect(() => () => ojo.current?.disconnect(), []);
  return { visibles: faltan ? lista.slice(0, n) : lista, faltan, final };
}
