import { Capacitor } from '@capacitor/core';
import { backend } from '../lib/opiniones';
import { useCuenta } from '../hooks/useCuenta';

/**
 * Entrar con Google. Sin cuenta se puede ver y valorar igual (como anónimo);
 * la cuenta servirá para proponer sitios, votar para sacarlos y usar promociones.
 * En el APK todavía no: Google no deja entrar desde una WebView (falta abrirlo en el navegador del sistema).
 */
export function CuentaGoogle() {
  const { cuenta, aviso, ocupado, entrar, salir } = useCuenta();
  if (!backend.remoto || Capacitor.isNativePlatform()) return null;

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
      {aviso && <p className="nota-gris" role="status">{aviso}</p>}
    </div>
  );
}
