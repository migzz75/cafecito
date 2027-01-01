import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { compartirEnlace, compartirImagen, puedeCompartir, puedeImagen, type Resultado } from '../lib/compartir';
import { aBlob } from '../tarjetas/lienzo';
import { Icono } from './Icono';

interface Props {
  titulo: string;
  /** Pinta la imagen. Al cambiar la función, se vuelve a pintar: pásala con useCallback */
  pintar: () => Promise<HTMLCanvasElement>;
  /** Lo que se ve en la imagen, para quien no la ve */
  alt: string;
  archivo: string;
  texto: string;
  enlace: string;
  /** Lo que más se usa va delante: mandar un sitio a alguien, o la imagen para historias */
  primero?: 'enlace' | 'imagen';
  /** Opciones para cambiar la imagen */
  children?: ReactNode;
  onCerrar: () => void;
}

const DICHO: Record<Resultado, string> = { compartido: '¡Hecho!', copiado: 'Enlace copiado. Pégalo donde quieras.', descargado: 'Imagen guardada en tus descargas.', cancelado: '' };

/** Vista previa de la imagen y cómo compartirla. Se prepara antes de pulsar: el iPhone solo abre el menú si es al momento */
export default function CompartirImagen({ titulo, pintar, alt, archivo, texto, enlace, primero = 'imagen', children, onCerrar }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [lista, setLista] = useState<{ f: File; url: string } | null>(null);
  const [aviso, setAviso] = useState('');
  const conImagen = puedeImagen();
  useEffect(() => { dialogo.current?.showModal(); }, []);
  useEffect(() => {
    if (!conImagen) return;
    let vivo = true, url = '';
    pintar().then(aBlob).then(b => {
      if (!vivo) return;
      url = URL.createObjectURL(b);
      setLista({ f: new File([b], archivo, { type: 'image/png' }), url });
    }).catch(() => { if (vivo) setAviso('No hemos podido preparar la imagen, pero puedes mandar el enlace.'); });
    return () => { vivo = false; if (url) URL.revokeObjectURL(url); };
  }, [pintar, archivo, conImagen]);

  const hacer = async (que: () => Promise<Resultado>) => {
    try { setAviso(DICHO[await que()]); } catch { setAviso('No se ha podido compartir. Prueba otra vez.'); }
  };
  const botonEnlace = <button key="enlace" className={`boton ${primero === 'enlace' || !conImagen ? 'boton-verde' : 'fantasma'}`} onClick={() => void hacer(() => compartirEnlace(texto, enlace))}>Mandar enlace</button>;
  const botonImagen = conImagen && <button key="imagen" className={`boton ${primero === 'imagen' ? 'boton-verde' : 'fantasma'}`} disabled={!lista} onClick={() => lista && void hacer(() => compartirImagen(lista.f, texto, enlace))}>
    {lista && !puedeCompartir(lista.f) ? 'Guardar imagen' : 'Compartir imagen'}</button>;
  /* React sube el «close» al diálogo de fuera, que se cerraría también */
  return createPortal(
    <dialog ref={dialogo} className="sos-dialogo compartir" aria-labelledby="compartir-titulo" onCancel={e => e.stopPropagation()} onClose={e => { e.stopPropagation(); onCerrar(); }}>
      <button className="selector-cerrar" onClick={() => dialogo.current?.close()} aria-label="Cerrar">×</button>
      <h2 id="compartir-titulo"><Icono id="compartir" size={24} /> {titulo}</h2>
      {conImagen && <div className="compartir-vista">{lista ? <img src={lista.url} alt={alt} width={1080} height={1920} /> : <p className="nota-gris">Preparando tu imagen…</p>}</div>}
      {children}
      <div className="sos-botones">{primero === 'enlace' ? [botonEnlace, botonImagen] : [botonImagen, botonEnlace]}</div>
      <p className="compartir-aviso" role="status">{aviso}</p>
    </dialog>, document.body);
}
