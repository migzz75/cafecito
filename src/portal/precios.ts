/* Precios sin IVA. Tienen que dar lo mismo que precio_oferta() en supabase/portal.sql: quien cobra es la base de datos. */
export type Ambito = 'barrio' | 'ciudad';
export const AMBITOS: { id: Ambito; n: string; d: string; dia: number }[] = [
  { id: 'barrio', n: 'Tu barrio', d: 'A menos de 1 km de tu local', dia: 1 },
  { id: 'ciudad', n: 'Toda la ciudad', d: 'En la portada de tu ciudad', dia: 2 },
];
export const PACKS: { n: string; d: string; dias: number; a: Ambito; p: boolean }[] = [
  { n: 'Finde', d: '3 días, toda la ciudad', dias: 3, a: 'ciudad', p: false },
  { n: 'Semana', d: '7 días, toda la ciudad', dias: 7, a: 'ciudad', p: false },
  { n: 'Mes', d: '30 días, toda la ciudad, en primera posición', dias: 30, a: 'ciudad', p: true },
];
const FACTOR: Record<string, number> = {
  madrid: 1.5, barcelona: 1.5,
  valencia: 1.25, sevilla: 1.25, zaragoza: 1.25, malaga: 1.25, bilbao: 1.25,
  estella: .75, toledo: .75, caceres: .75, burgos: .75, leon: .75, girona: .75, tarragona: .75, cadiz: .75, logrono: .75, santiago: .75,
};
export const descuento = (d: number) => (d >= 30 ? 45 : d >= 14 ? 35 : d >= 7 ? 25 : 0);
const cent = (n: number) => Math.round(n * 100 + 1e-6) / 100;

export function precio(ciudad: string, dias: number, a: Ambito, primera: boolean) {
  const base = AMBITOS.find(x => x.id === a)!.dia * (FACTOR[ciudad] ?? 1) * dias;
  const conDto = base * (100 - descuento(dias)) / 100;
  const total = cent(conDto * (primera ? 1.5 : 1));
  const dto = cent(base - conDto);
  return { base: cent(base), dto, extra: primera ? cent(total - cent(base) + dto) : 0, total };
}
