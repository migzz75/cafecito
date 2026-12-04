import { useCallback, useEffect, useRef, useState } from 'react';
import type { LatLng } from '../data/tipos';

export type EstadoUbicacion = 'nada' | 'buscando' | 'gps' | 'manual' | 'denegada' | 'error';

/**
 * Ubicación del usuario. Solo se guarda en memoria mientras la app está abierta:
 * nunca se envía ni se almacena.
 */
export function useUbicacion() {
  const [yo, setYo] = useState<LatLng | null>(null);
  const [estado, setEstado] = useState<EstadoUbicacion>('nada');
  const watch = useRef<number | null>(null);

  const parar = () => {
    if (watch.current !== null) navigator.geolocation?.clearWatch(watch.current);
    watch.current = null;
  };

  /** Pide la ubicación y sigue actualizándola. Resuelve con la primera posición. */
  const localizar = useCallback((): Promise<{ ll: LatLng | null; denegada: boolean }> => {
    if (!('geolocation' in navigator)) { setEstado('error'); return Promise.resolve({ ll: null, denegada: false }); }
    setEstado('buscando');
    parar();
    /*
     * Dos vías a la vez: una posición rápida aproximada (red/wifi, vale una reciente) y el GPS fino,
     * que dentro de un local puede tardar. Gana la primera que llegue; el GPS sigue afinando después.
     */
    return new Promise(resolve => {
      let resuelto = false;
      const terminar = (ll: LatLng | null, denegada = false) => {
        if (resuelto) return;
        resuelto = true; clearTimeout(limite);
        resolve({ ll, denegada });
      };
      const ok = (pos: GeolocationPosition) => {
        const ll: LatLng = [pos.coords.latitude, pos.coords.longitude];
        setYo(ll); setEstado('gps');
        terminar(ll);
      };
      const fallo = (err: GeolocationPositionError) => {
        if (err.code === err.PERMISSION_DENIED) {
          setEstado('denegada'); parar(); terminar(null, true);
        }
        // Si es un timeout de una vía, esperamos a la otra hasta el límite general
      };
      const limite = setTimeout(() => { if (!resuelto) { setEstado('error'); parar(); terminar(null); } }, 25000);

      navigator.geolocation.getCurrentPosition(ok, fallo, { enableHighAccuracy: false, timeout: 15000, maximumAge: 300000 });
      watch.current = navigator.geolocation.watchPosition(ok, fallo, { enableHighAccuracy: true, timeout: 25000, maximumAge: 30000 });
    });
  }, []);

  const ponerManual = useCallback((ll: LatLng) => { parar(); setYo(ll); setEstado('manual'); }, []);

  useEffect(() => parar, []);

  return { yo, estado, localizar, ponerManual };
}
