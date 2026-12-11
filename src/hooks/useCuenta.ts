import { useCallback, useEffect, useState } from 'react';
import { backend, type Cuenta } from '../lib/opiniones';

/** Se mira una sola vez al cargar la página (React en desarrollo monta dos veces y la URL ya se habría limpiado). */
const vuelta = backend.vueltaDeGoogle();

/** Cuenta de Google (o anónima) y acciones para entrar y salir. */
export function useCuenta() {
  const [cuenta, setCuenta] = useState<Cuenta | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    let vivo = true;
    const leer = () => { void backend.cuenta().then(c => { if (vivo) setCuenta(c); }); };
    void vuelta.then(a => { if (vivo && a) setAviso(a); });
    leer();
    const dejar = backend.alCambiarCuenta(leer);
    return () => { vivo = false; dejar(); };
  }, []);

  const entrar = useCallback(async () => {
    setAviso(null); setOcupado(true);
    try { await backend.entrarGoogle(); } // si va bien, el navegador se va a Google
    catch (e) { setAviso(e instanceof Error ? e.message : 'No se pudo entrar con Google.'); setOcupado(false); }
  }, []);

  const salir = useCallback(async () => {
    setOcupado(true);
    try { await backend.salir(); setCuenta(null); } finally { setOcupado(false); }
  }, []);

  return { cuenta, aviso, ocupado, entrar, salir };
}
