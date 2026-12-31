/*
 * Listón de calidad para meter una cafetería en Cafecito (vale para cualquier ciudad).
 * Se mira la nota y el número de reseñas de Google Maps, porque con muchas reseñas la media baja
 * aunque el sitio sea un imprescindible.
 */
export type Motivo = 'buena' | 'clasico' | 'nueva';

export const LISTON = {
  /** Lo normal: buena nota con reseñas suficientes */
  buena: { nota: 4.3, resenas: 50 },
  /** Clásicos muy populares: la media baja por volumen, pero son imprescindibles */
  clasico: { nota: 3.8, resenas: 1000 },
  /** Sitios nuevos con nota altísima aunque aún tengan pocas reseñas */
  nueva: { nota: 4.6, resenas: 30 },
} as const;

/** En ciudades pequeñas y pueblos hay menos gente que opine: misma nota, la mitad de reseñas (idea del usuario, 31 dic 2026) */
export const LISTON_PEQUENAS = { buena: 25, nueva: 15 } as const;

/** Devuelve por qué entra el sitio, o null si no pasa el listón. */
export function pasaListon([nota, resenas]: [number, number], pequena = false): Motivo | null {
  if (nota >= LISTON.buena.nota && resenas >= (pequena ? LISTON_PEQUENAS.buena : LISTON.buena.resenas)) return 'buena';
  if (nota >= LISTON.nueva.nota && resenas >= (pequena ? LISTON_PEQUENAS.nueva : LISTON.nueva.resenas)) return 'nueva';
  if (nota >= LISTON.clasico.nota && resenas >= LISTON.clasico.resenas) return 'clasico';
  return null;
}
