import { useEffect, useState } from 'react';
import { puedeEntrarConGoogle, useCuenta } from '../hooks/useCuenta';
import { activarAvisos, avisosActivados, puedeAvisar } from '../lib/avisos';

/**
 * Entrar con Google y, en el APK, activar los avisos. Sin cuenta se puede ver y valorar igual (como anónimo);
 * la cuenta servirá para proponer sitios, votar para sacarlos y usar promociones.
 * En el APK se abre en el navegador del sistema (los APK antiguos, sin ese plugin, no enseñan el botón).
 */
export function CuentaGoogle() {
  const { cuenta, aviso, ocupado, entrar, salir } = useCuenta();
  const [avisos, setAvisos] = useState<'si' | 'no' | 'denegados' | null>(null);
  useEffect(() => { if (puedeAvisar()) void avisosActivados().then(ok => setAvisos(ok ? 'si' : 'no')); }, []);
  if (!puedeEntrarConGoogle()) return null;

  const pedirAvisos = async () => setAvisos((await activarAvisos().catch(() => false)) ? 'si' : 'denegados');

  return (
    <div className="cuenta">
      {cuenta?.google ? (
        <p className="nota-gris">
          {cuenta.foto && <img className="cuenta-foto" src={cuenta.foto} alt="" width={24} height={24} referrerPolicy="no-referrer" />}
          Has entrado{cuenta.nombre ? ` como ${cuenta.nombre}` : ' con Google'}.{' '}
          <button className="enlace" onClick={() => void salir()} disabled={ocupado}>Salir</button>
        </p>
      ) : (
        <>
          <button className="boton fantasma" onClick={() => void entrar()} disabled={ocupado}>
            {ocupado ? 'Abriendo Google…' : 'Entrar con Google'}
          </button>
          <p className="nota-gris">Si ya has valorado o subido fotos, se quedan en tu cuenta.</p>
        </>
      )}
      {avisos === 'no' && (
        <button className="boton fantasma" onClick={() => void pedirAvisos()}>Activar avisos</button>
      )}
      {avisos === 'denegados' && (
        <p className="nota-gris">Sin permiso no podemos avisarte. Puedes activarlo en los ajustes de Android, en Cafecito.</p>
      )}
      {aviso && <p className="nota-gris" role="status">{aviso}</p>}
    </div>
  );
}
