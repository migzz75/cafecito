import { useEffect, useState } from 'react';
import { backend, type OfertaPublica } from '../lib/opiniones';

/** Ofertas en marcha de la ciudad. Se vuelven a pedir al entrar o salir: con cuenta llega también el texto. */
export function useOfertas(ciudad: string, conCuenta: boolean): OfertaPublica[] {
  const [r, setR] = useState<{ ciudad: string; o: OfertaPublica[] }>({ ciudad: '', o: [] });
  useEffect(() => {
    let vivo = true;
    backend.ofertas(ciudad).then(o => { if (vivo) setR({ ciudad, o }); }, () => { /* sin conexión: se queda «Próximamente» */ });
    return () => { vivo = false; };
  }, [ciudad, conCuenta]);
  return r.ciudad === ciudad ? r.o : NADA;
}
const NADA: OfertaPublica[] = [];
