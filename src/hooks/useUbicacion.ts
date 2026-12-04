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
    return new Promise(resolve => {
      let primera = true;
      watch.current = navigator.geolocation.watchPosition(
        pos => {
          const ll: LatLng = [pos.coords.latitude, pos.coords.longitude];
          setYo(ll); setEstado('gps');
          if (primera) { primera = false; resolve({ ll, denegada: false }); }
        },
        err => {
          const denegada = err.code === err.PERMISSION_DENIED;
          setEstado(denegada ? 'denegada' : 'error');
          parar();
          if (primera) { primera = false; resolve({ ll: null, denegada }); }
        },
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 },
      );
    });
  }, []);

  const ponerManual = useCallback((ll: LatLng) => { parar(); setYo(ll); setEstado('manual'); }, []);

  useEffect(() => parar, []);

  return { yo, estado, localizar, ponerManual };
}
