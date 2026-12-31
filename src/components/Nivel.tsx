import { categoria, CATEGORIAS, mote, pts } from '../lib/cafetero';
import type { MisPuntos } from '../lib/opiniones';

/** Tu nivel de cafetero en la portada; al tocarlo, tu perfil. Sin cuenta invita a entrar */
export function Nivel({ cuentaId: id, puntos, onCuenta }: { cuentaId: string | null; puntos: MisPuntos | null; onCuenta: () => void }) {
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
      <b>{c.nombre}</b><span className="nivel-puntos">{pts(puntos.puntos)} puntos</span>
      <progress value={c.avance} max={1} aria-hidden="true" />
      <small>{mote(id)}{c.sig && ` · te faltan ${pts(c.sig.desde - puntos.puntos)} para ${c.sig.nombre}`}</small>
    </button>
  );
}
