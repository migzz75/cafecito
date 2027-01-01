/** Quita tildes y mayúsculas para buscar «malaga» o «CAFE» igual que «Málaga» o «café». */
export const normal = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();
