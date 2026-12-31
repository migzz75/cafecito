import { usePuntos } from '../hooks/usePuntos';
import { categoria, CATEGORIAS, mote } from '../lib/cafetero';
import type { Cuenta } from '../lib/opiniones';

/** Tu nivel de cafetero en la portada; al tocarlo, tu perfil. Sin cuenta invita a entrar */
export function Nivel({ cuenta, onCuenta }: { cuenta: Cuenta | null; onCuenta: () => void }) {
  const id = cuenta?.google ? cuenta.id : null;
  const puntos = usePuntos(id);
  if (!id) return (
    <button className="nivel" onClick={onCuenta}>
      <b>{CATEGORIAS[0].nombre}</b>
      <small>Es tu primer nivel. Entra con Google y suma puntos al visitar y valorar</small>
    </button>
  );
  if (!puntos) return null;
  const c = categoria(puntos.puntos);
  return (
    <button className="nivel" onClick={onCuenta} aria-label={`Tu nivel: ${c.nombre}, ${puntos.puntos} puntos. Ver tu perfil`}>
      <b>{c.nombre}</b><span className="nivel-puntos">{puntos.puntos} puntos</span>
      <progress value={c.avance} max={1} aria-hidden="true" />
      <small>{mote(id)}{c.sig && ` · te faltan ${c.sig.desde - puntos.puntos} para ${c.sig.nombre}`}</small>
    </button>
  );
}
