import { useEffect, useMemo, useState } from 'react';
import { CIUDADES } from '../data/ciudades';
import { Pasaporte } from './Pasaporte';
import { TazaRango } from './TazaRango';
import { TAGS } from '../data/etiquetas';
import type { TagId } from '../data/tipos';
import { categoria, CATEGORIAS, mote, pts } from '../lib/cafetero';
import { puntosCambiados, usePuntos } from '../hooks/usePuntos';
import { backend, type MiValoracion } from '../lib/opiniones';
import { olvidarVisitas, useVisitas } from '../lib/visitas';

const TIPOS: TagId[] = ['especialidad', 'matcha', 'brunch', 'canela', 'portatil', 'insta', 'terraza', 'tartaqueso', 'cookies', 'vegano', 'singluten'];
/** Cafeterías que ya no están en la app: se quedan en tu histórico, porque tus puntos y tus retos las cuentan */
const RETIRADAS: Record<string, string> = { 'pamplona/olle': 'Pastelería Ollé' };
const nombreRetirada = (ciudad: string, id: string) => RETIRADAS[`${ciudad}/${id}`]
  ?? (id.startsWith('u-') ? 'Sitio añadido por la gente' : id.replace(/-/g, ' ').replace(/^./, l => l.toUpperCase()));

const fecha = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });

/** Dentro de «Tu cuenta»: mote, categoría, puntos y el histórico de tus cafés con filtros */
export function PerfilCafetero({ id }: { id: string }) {
  const visitas = useVisitas();
  const puntos = usePuntos(id);
  const [valoradas, setValoradas] = useState<MiValoracion[]>([]);
  const [ciudad, setCiudad] = useState(''), [tipo, setTipo] = useState(''), [que, setQue] = useState('');
  const [aviso, setAviso] = useState('');
  useEffect(() => {
    let vivo = true;
    void backend.misValoraciones().then(v => { if (vivo) setValoradas(v); });
    return () => { vivo = false; };
  }, []);

  const todo = useMemo(() => {
    const m = new Map<string, { ciudad: string; id: string; dia: string; visita: boolean; nota: number | null }>();
    for (const [k, dia] of Object.entries(visitas)) { const i = k.indexOf('/'); m.set(k, { ciudad: k.slice(0, i), id: k.slice(i + 1), dia, visita: true, nota: null }); }
    for (const v of valoradas) {
      const k = `${v.ciudad}/${v.cafe}`, ya = m.get(k);
      m.set(k, { ciudad: v.ciudad, id: v.cafe, dia: ya?.dia ?? v.dia, visita: !!ya, nota: v.general });
    }
    return [...m.values()].map(x => ({ ...x, c: CIUDADES[x.ciudad]?.cafes.find(o => o.id === x.id) ?? null }))
      .sort((a, b) => b.dia.localeCompare(a.dia));
  }, [visitas, valoradas]);
  const lista = todo.filter(x => (!ciudad || x.ciudad === ciudad) && (!tipo || x.c?.tags.includes(tipo as TagId)) && (!que || (que === 'visita' ? x.visita : x.nota !== null)));
  const ciudades = [...new Set(todo.map(x => x.ciudad))];
  const tipos = TIPOS.filter(t => todo.some(x => x.c?.tags.includes(t)));
  const cat = puntos && categoria(puntos.puntos);

  const borrar = async () => {
    if (!window.confirm('¿Borrar tus visitas y tus listas completadas? Perderás esos puntos y no se puede deshacer. Tus valoraciones se quedan.')) return;
    try { await backend.borrarVisitas(); olvidarVisitas(); puntosCambiados(); setAviso('Visitas borradas.'); }
    catch (e) { setAviso((e as Error).message); }
  };

  return (
    <div className="cafetero">
      {cat && puntos && (
        <div className="cafetero-tarjeta">
          <p className="cafetero-mote">{mote(id)}</p>
          <p><b>{cat.nombre}</b> · {pts(puntos.puntos)} puntos</p>
          <progress value={cat.avance} max={1} aria-label="Avance hacia la siguiente categoría" />
          <small>{cat.sig ? `${pts(cat.sig.desde - puntos.puntos)} puntos para ${cat.sig.nombre}` : 'La categoría más alta. Enhorabuena.'}</small>
          <small>Valorar suma 10; decir el precio, 5; apuntar una cata, 15; visitar, 20; completar una lista, 150; tus 3 primeras valoraciones, 50 más; llegar a 10, otros 150; probar 3 orígenes, 100; y el reto del mes, 300. Si eres quien estrena la valoración, el precio, la visita o un café nuevo en el molino, 10 más cada vez.</small>
        </div>
      )}
      {cat && <>
        <h3>Tu taza</h3>
        <p className="nota-gris">{cat.sig ? 'Gana un adorno con cada categoría.' : 'La tienes completa.'}</p>
        <ul className="rangos">{CATEGORIAS.map((c, i) => (
          <li key={c.nombre} data-mia={i === cat.rango || undefined} data-falta={i > cat.rango || undefined}>
            <TazaRango rango={i} /><b>{c.nombre}</b><small>{i === cat.rango ? 'La tuya' : i < cat.rango ? 'Conseguida' : `${pts(c.desde)} puntos`}</small>
          </li>))}</ul>
      </>}
      <Pasaporte />
      <h3>Tus cafés</h3>
      {todo.length === 0 ? <p className="nota-gris">Aún no hay ninguno. Toca «Estoy aquí» en la ficha de una cafetería cuando estés en ella, o valórala.</p> : (
        <>
          <div className="cafetero-filtros">
            <select aria-label="Qué enseñar" value={que} onChange={e => setQue(e.target.value)}>
              <option value="">Todos</option><option value="visita">Visitados</option><option value="nota">Valorados</option>
            </select>
            {ciudades.length > 1 && <select aria-label="Ciudad" value={ciudad} onChange={e => setCiudad(e.target.value)}>
              <option value="">Todas las ciudades</option>{ciudades.map(x => <option key={x} value={x}>{CIUDADES[x]?.nombre ?? x}</option>)}
            </select>}
            <select aria-label="Tipo de cafetería" value={tipo} onChange={e => setTipo(e.target.value)}>
              <option value="">Cualquier tipo</option>{tipos.map(t => <option key={t} value={t}>{TAGS[t]}</option>)}
            </select>
          </div>
          <p className="nota-gris" role="status">{lista.length} {lista.length === 1 ? 'café' : 'cafés'}</p>
          <ul>{lista.map(x => (
            <li key={`${x.ciudad}/${x.id}`}><b>{x.c?.nombre ?? nombreRetirada(x.ciudad, x.id)}</b><small>{CIUDADES[x.ciudad]?.nombre ?? x.ciudad} · {fecha(x.dia)}{x.nota !== null && ` · le diste un ${x.nota}`}{!x.visita && ' · sin visita comprobada'}{!x.c && !x.id.startsWith('u-') && ' · ya no está en Cafecito, pero te cuenta'}</small></li>
          ))}</ul>
          {Object.keys(visitas).length > 0 && <button className="enlace" onClick={() => void borrar()}>Borrar mis visitas</button>}
        </>
      )}
      {aviso && <p className="nota-gris" role="status">{aviso}</p>}
    </div>
  );
}
