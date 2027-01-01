import { Component, type ReactNode } from 'react';

const RECARGADA = 'cafecito:recargada';
/** Al recargar sola por el mapa se vuelve al mapa, no a la lista */
export const volverAlMapa = () => hace() < 10_000;
/** Milisegundos desde la última vez que se recargó sola */
function hace() { try { return Date.now() - Number(sessionStorage.getItem(RECARGADA) ?? 0); } catch { return Infinity; } }

interface Props {
  children: ReactNode;
  /** El mapa se descarga aparte: si falla suele ser que hay versión nueva y la antigua ya no está. Recargar lo arregla */
  mapa?: boolean;
}

/** Red de seguridad: si una parte de la app falla, se dice y se puede seguir, en vez de quedarse la pantalla en blanco. */
export class Red extends Component<Props, { mal: boolean }> {
  state = { mal: false };
  static getDerivedStateFromError() { return { mal: true }; }
  componentDidCatch() {
    if (!this.props.mapa || !navigator.onLine) return;
    try {
      /* Una sola vez: si tras recargar sigue sin ir, se queda el aviso */
      if (hace() < 60_000) return;
      sessionStorage.setItem(RECARGADA, String(Date.now()));
      location.reload();
    } catch { /* sin almacenamiento no se recarga sola, para no entrar en bucle */ }
  }
  render() {
    if (!this.state.mal) return this.props.children;
    const boton = <button className="boton" onClick={() => location.reload()}>Volver a cargar</button>;
    return this.props.mapa
      ? <div className="mapa cargando" role="status"><p>No se ha podido cargar el mapa. La lista sigue funcionando.</p>{boton}</div>
      : <main className="vacio" role="alert"><b>Se nos ha caído la taza.</b><p>Algo ha fallado. Tus favs y visitas siguen guardados.</p>{boton}</main>;
  }
}
