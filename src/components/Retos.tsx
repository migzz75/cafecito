import { useEffect, useState } from 'react';
import type { PerfilId } from '../data/perfiles';
import { backend, type MisPuntos, type Reto } from '../lib/opiniones';

/** Cuántos del camino se enseñan a la vez, además de los especiales */
const PROXIMOS = 3;
const CLAVE = 'cafecito:retos-vistos';
const leerVistos = (): string[] | null => { try { return JSON.parse(localStorage.getItem(CLAVE) ?? 'null') as string[] | null; } catch { return null; } };

/** Lo que más engancha a cada perfil sale antes */
const PREFIERE: Partial<Record<PerfilId, Reto['medida'][]>> = {
  barista: ['origenes', 'metodos', 'catas', 'espresso'], matcha: ['matchas'], canela: ['rolls'], instagramer: ['fotos'],
};
const hastaTxt = (d: string) => {
  const dia = new Date(`${d}T12:00:00`), hoy = new Date().toLocaleDateString('sv-SE');
  return d === hoy ? 'Solo hoy' : `Hasta el ${dia.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}`;
};

interface Props { cuentaId: string | null; puntos: MisPuntos | null; perfil: PerfilId | null; onEntrar: () => void; onIr: () => void }

/**
 * El camino de retos: los especiales que estén en marcha, los siguientes que te tocan y, al completar uno, la enhorabuena.
 * Se definen en el servidor (supabase/retos.sql): se pueden añadir sin publicar la app.
 */
export function Retos({ cuentaId, puntos, perfil, onEntrar, onIr }: Props) {
  const [retos, setRetos] = useState<Reto[]>([]);
  const [vistos, setVistos] = useState(leerVistos);
  useEffect(() => { let vivo = true; void backend.retos().then(r => { if (vivo) setRetos(r); }); return () => { vivo = false; }; }, []);
  if (!retos.length || (cuentaId && !puntos?.avances)) return null;

  const lleva = (r: Reto) => puntos?.avances?.[r.id] ?? 0, hecho = (r: Reto) => lleva(r) >= r.meta;
  const gusta = (r: Reto) => perfil !== null && !!PREFIERE[perfil]?.includes(r.medida);
  const hechos = retos.filter(hecho), camino = retos.filter(r => !r.hasta);
  /* La primera vez puede haber varios completados de golpe: se celebra solo el último */
  const nuevos = hechos.filter(r => !vistos?.includes(r.id)), celebrar = nuevos[nuevos.length - 1];
  const especiales = retos.filter(r => r.hasta && !hecho(r));
  /* Del mismo tipo, solo el siguiente (nada de «valora 10» y «valora 25» a la vez). Primero, uno de lo que le gusta a tu perfil; luego, el orden del camino */
  const pendientes = camino.filter(r => !hecho(r)).sort((a, b) => a.orden - b.orden).filter((r, i, v) => v.findIndex(x => x.medida === r.medida) === i);
  const favorito = pendientes.find(gusta);
  const siguientes = (favorito ? [favorito, ...pendientes.filter(r => r !== favorito)] : pendientes).slice(0, PROXIMOS);
  const cerrar = () => {
    const v = [...new Set([...(vistos ?? []), ...hechos.map(r => r.id)])];
    try { localStorage.setItem(CLAVE, JSON.stringify(v)); } catch { /* sin almacenamiento */ }
    setVistos(v);
  };

  return (
    <section aria-labelledby="retos-titulo" className="retos-bloque">
      <p className="retos-cab"><b id="retos-titulo">Tus retos</b>{cuentaId && <small>{camino.filter(hecho).length} de {camino.length} completados</small>}</p>
      <div className="retos">
        {celebrar && (
          <div className="reto" data-completo role="status">
            <small className="reto-hecho">✓ ¡Reto completado!</small><b>{celebrar.titulo}</b><small>+{celebrar.premio} puntos{nuevos.length > 1 && `. Y ${nuevos.length - 1} más que ya tenías`}</small>
            <button className="reto-cerrar" onClick={cerrar} aria-label="Quitar este aviso">×</button>
          </div>
        )}
        {[...especiales, ...siguientes].map(r => {
          const n = Math.min(lleva(r), r.meta);
          return (
            <button key={r.id} className="reto" data-especial={r.hasta ? true : undefined} onClick={cuentaId ? onIr : onEntrar}>
              {r.hasta && <span className="reto-fecha">{hastaTxt(r.hasta)}</span>}
              <b>{r.titulo}</b>
              <small>{r.pista}</small>
              <span className="reto-pie">
                {r.meta <= 5
                  ? <span className="sellos-reto" aria-hidden="true">{Array.from({ length: r.meta }, (_, k) => <i key={k} data-hecho={k < n || undefined}>{k < n ? '✓' : k + 1}</i>)}</span>
                  : <progress value={n} max={r.meta} aria-hidden="true" />}
                <span className="reto-premio">{r.meta > 1 && `${n} de ${r.meta} · `}+{r.premio}</span>
              </span>
            </button>
          );
        })}
        {!siguientes.length && !especiales.length && !celebrar && <p className="reto"><b>Todos los retos completados</b><small>De vez en cuando saldrá alguno especial.</small></p>}
      </div>
    </section>
  );
}
