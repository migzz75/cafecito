import { METODOS, ORIGENES, SABORES, type Molino } from '../data/catas';

function hace(dia: string) {
  const d = Math.round((Date.now() - new Date(`${dia}T12:00:00`).getTime()) / 864e5);
  return d <= 0 ? 'hoy' : d === 1 ? 'ayer' : `hace ${d} días`;
}

/** Lo que han probado otros cafeteros. Abierto para el perfil Barista; plegado para los demás */
export function EnElMolino({ m, abierto }: { m: Molino; abierto: boolean }) {
  const cuerpo = (
    <>
      {m.origenes.length > 0 && <p><b>En el molino:</b> {m.origenes.map(o => `${ORIGENES[o.id]} (${hace(o.dia)})`).join(', ')}</p>}
      {m.tostadores.length > 0 && <p><b>Tostador:</b> {m.tostadores.map(t => `${t.id === 'propio' ? 'lo tuestan ellos' : t.nombre} (${hace(t.dia)})`).join(', ')}</p>}
      {m.metodos.length > 0 && <p><b>Lo preparan:</b> {m.metodos.map(x => METODOS[x]).join(', ')}</p>}
      {m.sabores.length > 0 && <p><b>Sabe a:</b> {m.sabores.map(x => SABORES[x].toLowerCase()).join(', ')}</p>}
    </>
  );
  return abierto ? <div className="molino">{cuerpo}</div> : <details className="molino"><summary>Para cafeteros</summary>{cuerpo}</details>;
}
