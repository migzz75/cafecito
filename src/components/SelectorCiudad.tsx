import { useEffect, useMemo, useRef, useState } from 'react';
import type { Ciudad } from '../data/tipos';
import { CIUDADES, PROXIMAMENTE } from '../data/ciudades';
import { Icono } from './Icono';

/** Una ciudad que no sale en la lista (p. ej. Estella), de ejemplo para la pista del buscador */
const unPueblo = Object.values(CIUDADES).find(c => c.pueblo);

/** Quita tildes y mayúsculas para buscar «malaga» o «GRACIA» igual que «Málaga». */
const normal = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

/** Pueblos y barrios de cada ciudad, para encontrar «Getxo» o «Altea» aunque no sean ciudad propia */
const ZONAS = Object.fromEntries(Object.values(CIUDADES).map(c => [c.id, [...new Set(c.cafes.map(x => x.zona))]]));

interface Props {
  ciudad: Ciudad;
  onCiudad: (id: string) => void;
  /** Pide la ubicación y cambia a la ciudad donde estás */
  onDetectar: () => void;
  /** Ciudad donde estás, si ya sabemos tu ubicación */
  cercana: Ciudad | null;
  buscando?: boolean;
  /** 'pegatina' en la portada, 'barra' arriba en explorar */
  estilo: 'pegatina' | 'barra';
}

/**
 * Selector de ciudad: un botón con la ciudad actual que abre un buscador.
 * Arriba, «Detectar mi ciudad» (o la ciudad en la que estás, si ya lo sabemos); debajo, el buscador.
 * Sustituye al desplegable, que con muchas ciudades se hace eterno.
 */
export function SelectorCiudad(p: Props) {
  const [abierto, setAbierto] = useState(false);
  const [q, setQ] = useState('');
  const campo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!abierto) return;
    setQ('');
    /* En móvil el teclado tapa media pantalla: solo se enfoca solo en escritorio */
    if (window.matchMedia('(pointer: fine)').matches) campo.current?.focus();
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') setAbierto(false); };
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [abierto]);

  const { activas, pronto } = useMemo(() => {
    const t = normal(q);
    const todas = Object.values(CIUDADES).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    return {
      /* Sin escribir nada: solo las ciudades grandes (las pequeñas salen al buscarlas o si es la elegida) */
      activas: todas
        .map(c => ({ c, zona: t && !normal(c.nombre).includes(t) ? ZONAS[c.id].find(z => normal(z).startsWith(t)) : undefined }))
        .filter(({ c, zona }) => t ? zona || normal(c.nombre).includes(t) : !c.pueblo || c.id === p.ciudad.id)
        .sort((a, b) => Number(!!a.zona) - Number(!!b.zona)),
      pronto: t ? PROXIMAMENTE.filter(n => normal(n).includes(t)) : [],
    };
  }, [q, p.ciudad.id]);

  const elegir = (id: string) => { setAbierto(false); p.onCiudad(id); };

  return (
    <>
      <button type="button" className={p.estilo === 'pegatina' ? 'ciudad-pegatina' : 'ciudad'}
        onClick={() => setAbierto(true)} aria-haspopup="dialog" aria-label={`Ciudad: ${p.ciudad.nombre}. Cambiar`}>
        {p.ciudad.nombre} <span aria-hidden="true" className="ciudad-flecha">▾</span>
      </button>

      {abierto && (
        <div className="selector-fondo" onClick={() => setAbierto(false)}>
          <div className="selector-ciudad" role="dialog" aria-modal="true" aria-label="Elige ciudad" onClick={e => e.stopPropagation()}>
            <div className="selector-cabeza">
              <h2>¿Dónde tomas café?</h2>
              <button type="button" className="selector-cerrar" onClick={() => setAbierto(false)} aria-label="Cerrar">×</button>
            </div>

            {p.cercana && p.cercana.id !== p.ciudad.id
              ? <button type="button" className="selector-detectar" onClick={() => elegir(p.cercana!.id)}>
                  <Icono id="cerca" size={20} /> Estás en <strong>{p.cercana.nombre}</strong>
                </button>
              : <button type="button" className="selector-detectar" disabled={p.buscando}
                  onClick={() => { setAbierto(false); p.onDetectar(); }}>
                  <Icono id="cerca" size={20} /> {p.buscando ? 'Buscándote…' : 'Detectar mi ciudad'}
                </button>}

            <div className="buscar-campo">
              <Icono id="buscar" size={20} />
              <input ref={campo} className="buscar" type="search" placeholder="Busca tu ciudad o pueblo" aria-label="Buscar ciudad"
                value={q} onChange={e => setQ(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && activas.length === 1) elegir(activas[0].c.id); }} />
            </div>

            <ul className="selector-lista">
              {activas.map(({ c, zona }) => (
                <li key={c.id}>
                  <button type="button" onClick={() => elegir(c.id)} aria-current={c.id === p.ciudad.id ? 'true' : undefined}>
                    <span>{zona ? `${zona} · ${c.nombre}` : c.nombre}</span>
                    <small>{c.cafes.length} sitios</small>
                  </button>
                </li>
              ))}
              {pronto.map(n => (
                <li key={n}><span className="selector-pronto"><span>{n}</span><small>pronto</small></span></li>
              ))}
            </ul>
            {!q && unPueblo && (
              <p className="selector-vacio">¿No está en la lista? Búscala: también estamos en otras, como {unPueblo.nombre}.</p>
            )}
            {!activas.length && !pronto.length && (
              <p className="selector-vacio">Aún no estamos en «{q}». Vamos ciudad a ciudad: pronto.</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
