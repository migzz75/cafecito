import { useEffect, useRef } from 'react';
import { abrirModal } from '../lib/modal';
import type { Cafe, LatLng } from '../data/tipos';
import { estadoAhora } from '../lib/horario';
import { andando, comoLlegarUrl, distanciaTxt, precioTxt } from '../lib/geo';

export type EstadoSos =
  | { tipo: 'buscando' }
  | { tipo: 'ok'; lista: Cafe[]; i: number; yo: LatLng }
  | { tipo: 'fuera'; cerca: string[] }
  | { tipo: 'sin-ubicacion'; denegada: boolean };

interface Props {
  estado: EstadoSos;
  ciudad: string;
  onCerrar: () => void;
  onOtro: () => void;
  onVerMapa: (c: Cafe) => void;
  onMarcarMapa: () => void;
}

export function Sos({ estado, ciudad, onCerrar, onOtro, onVerMapa, onMarcarMapa }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  useEffect(() => abrirModal(dialogo.current), []);

  let cuerpo;
  if (estado.tipo === 'buscando') {
    cuerpo = <><p className="sos-titulo">Buscándote…</p><p>Acepta el permiso de ubicación para encontrar tu café.</p></>;
  } else if (estado.tipo === 'fuera') {
    cuerpo = (
      <>
        <p className="sos-titulo">Aún no estamos en tu ciudad</p>
        <p>Lo que te pilla más cerca: {estado.cerca.join(', ').replace(/, ([^,]*)$/, ' y $1')}. Búscalas arriba, en el selector de ciudad.</p>
        <div className="sos-botones"><button className="boton" onClick={onCerrar}>Ver {ciudad} igualmente</button></div>
      </>
    );
  } else if (estado.tipo === 'sin-ubicacion') {
    cuerpo = (
      <>
        <p className="sos-titulo">{estado.denegada ? 'Sin permiso de ubicación' : 'No te encontramos'}</p>
        <p>{estado.denegada
          ? 'Puedes activarlo en los ajustes del navegador o marcar en el mapa dónde estás.'
          : 'El GPS no responde. Marca en el mapa dónde estás y te decimos cuál pilla más cerca.'}</p>
        <div className="sos-botones"><button className="boton" onClick={onMarcarMapa}>Marcar en el mapa</button></div>
      </>
    );
  } else {
    const c = estado.lista[estado.i];
    const m = andando(estado.yo, c)!;
    cuerpo = (
      <>
        <p className="sos-eyebrow">{estado.i === 0 ? 'El más cercano' : `Opción ${estado.i + 1}`}</p>
        <p className="sos-titulo">{c.nombre}</p>
        <p className="sos-dist">A ~{distanciaTxt(m)}</p>
        <p>{estadoAhora(c)?.txt ?? 'Horario sin confirmar: míralo antes de ir'}</p>
        <p>{c.zona}{c.direccion ? ` · ${c.direccion}` : ''}{c.precio && ` · café ${precioTxt(c.precio)}`}</p>
        <div className="sos-botones">
          <a className="boton grande" href={comoLlegarUrl(c, ciudad)} target="_blank" rel="noopener">Llévame ↗</a>
          {estado.lista.length > 1 && <button className="boton fantasma" onClick={onOtro}>Otro</button>}
          <button className="boton fantasma" onClick={() => onVerMapa(c)}>Ver en el mapa</button>
        </div>
      </>
    );
  }

  return (
    <dialog ref={dialogo} className="sos-dialogo" onClose={onCerrar} onCancel={onCerrar} aria-live="polite">
      <button className="cerrar" aria-label="Cerrar" onClick={onCerrar}>×</button>
      {cuerpo}
    </dialog>
  );
}
