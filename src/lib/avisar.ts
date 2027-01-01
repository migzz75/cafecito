/** Apagado hasta ejecutar supabase/propuestas/avisos-sitio.sql. Falta además una línea en la ficha abierta, tras el horario: {AVISAR && !c.gente && <AvisarCambio sitio={c.id} />} */
export const AVISAR = false;
export type QueAviso = 'cerrado' | 'horario' | 'otro';
