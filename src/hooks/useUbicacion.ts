import { useCallback, useEffect, useRef, useState } from 'react';
import type { LatLng } from '../data/tipos';
import { metros } from '../lib/geo';

export type EstadoUbicacion = 'nada' | 'buscando' | 'gps' | 'manual' | 'denegada' | 'error';
type Resultado = { ll: LatLng | null; denegada: boolean; cancelada?: boolean };
const INTERVALO_GPS = 30_000;
const MOVIMIENTO_MINIMO = 25;

/**
 * Ubicación del usuario. Solo se guarda en memoria mientras la app está abierta:
 * nunca se envía ni se almacena.
 */
export function useUbicacion(antesDeActualizar: () => void) {
  const [yo, setYo] = useState<LatLng | null>(null);
  const [estado, setEstado] = useState<EstadoUbicacion>('nada');
  const cancelar = useRef<(() => void) | null>(null);
  const parar = useCallback(() => cancelar.current?.(), []);

  const guardar = useCallback((ll: LatLng) => {
    antesDeActualizar();
    setYo(ll);
  }, [antesDeActualizar]);

  /** La primera posición es inmediata. El seguimiento publica como máximo una vez cada 30 segundos. */
  const localizar = useCallback((): Promise<Resultado> => {
    parar();
    const gps = navigator.geolocation;
    if (!gps) {
      setEstado('error');
      return Promise.resolve({ ll: null, denegada: false });
    }

    setEstado('buscando');
    return new Promise<Resultado>(resolve => {
      let activa = true;
      let resuelto = false;
      let watch: number | undefined;
      let limite: number | undefined;
      let siguiente: number | undefined;
      let publicada: LatLng | null = null;
      let pendiente: LatLng | null = null;
      let publicadaA = 0;

      const responder = (resultado: Resultado) => {
        if (resuelto) return;
        resuelto = true;
        window.clearTimeout(limite);
        resolve(resultado);
      };
      const cerrar = (resultado: Resultado) => {
        activa = false;
        if (watch !== undefined) gps.clearWatch(watch);
        window.clearTimeout(siguiente);
        cancelar.current = null;
        responder(resultado);
      };

      const publicar = (ll: LatLng) => {
        publicada = ll;
        publicadaA = performance.now();
        guardar(ll);
      };
      const actualizar = () => {
        if (!activa || !publicada || !pendiente || metros(publicada, pendiente) < MOVIMIENTO_MINIMO) return;
        const espera = Math.ceil(INTERVALO_GPS - (performance.now() - publicadaA));
        if (espera > 0) {
          siguiente ??= window.setTimeout(() => {
            siguiente = undefined;
            actualizar();
          }, espera);
          return;
        }
        window.clearTimeout(siguiente);
        siguiente = undefined;
        publicar(pendiente);
        pendiente = null;
      };
      const recibir = (pos: GeolocationPosition, seguimiento: boolean) => {
        if (!activa) return;
        const ll: LatLng = [pos.coords.latitude, pos.coords.longitude];
        if (!publicada) {
          publicar(ll);
          setEstado('gps');
          responder({ ll, denegada: false });
        } else if (seguimiento) {
          pendiente = ll;
          actualizar();
        }
      };
      const fallo = (err: GeolocationPositionError) => {
        if (activa && err.code === err.PERMISSION_DENIED) {
          setEstado('denegada');
          cerrar({ ll: null, denegada: true });
        }
      };

      cancelar.current = () => cerrar({ ll: null, denegada: false, cancelada: true });
      limite = window.setTimeout(() => {
        setEstado('error');
        cerrar({ ll: null, denegada: false });
      }, 25_000);

      // La lectura aproximada agiliza el arranque. Solo el seguidor aporta lecturas posteriores.
      gps.getCurrentPosition(pos => recibir(pos, false), fallo, { enableHighAccuracy: false, timeout: 15_000, maximumAge: 15_000 });
      watch = gps.watchPosition(pos => recibir(pos, true), fallo, { enableHighAccuracy: true, timeout: 25_000, maximumAge: 0 });
    });
  }, [guardar, parar]);

  const ponerManual = useCallback((ll: LatLng) => {
    parar();
    guardar(ll);
    setEstado('manual');
  }, [guardar, parar]);

  useEffect(() => parar, [parar]);

  return { yo, estado, localizar, ponerManual };
}
