import type { ReactNode } from 'react';

export type IconoId = 'portatil' | 'insta' | 'especialidad' | 'canela' | 'terraza' | 'tieso' | 'ajustes' | 'brunch' | 'vegano' | 'matcha'
  | 'tueste' | 'bolsa' | 'filtro' | 'buscar' | 'cerca' | 'mapa' | 'pin' | 'rayo' | 'flecha' | 'persona' | 'compartir' | 'brillo';

/* Iconos de trazo propios, en currentColor para que tomen el color del contexto */
const TRAZOS: Record<IconoId, ReactNode> = {
  portatil: <><rect x="5" y="5" width="14" height="10" rx="1.5" /><path d="M3 19h18l-2-4H5z" /></>,
  insta: <><rect x="3.5" y="6" width="17" height="13" rx="3" /><circle cx="12" cy="12.5" r="3.5" /><path d="M8.5 6l1.5-2h4l1.5 2" /></>,
  especialidad: <><ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(35 12 12)" /><path d="M8.2 6.6c3.6 2.6 4 8.2 7.6 10.8" /></>,
  canela: <path d="M12.5 12a.5.5 0 1 1-1 0 1.8 1.8 0 0 1 3.6 0 3.4 3.4 0 0 1-6.8 0 5 5 0 0 1 10 0 6.6 6.6 0 0 1-13.2 0" />,
  terraza: <><path d="M3 10a9 5.5 0 0 1 18 0z" /><path d="M12 10v10M8 20h8" /></>,
  tieso: <><path d="M17 6.5A6.5 6.5 0 1 0 17 17.5" /><path d="M4.5 10.5h8M4.5 13.5h8" /></>,
  ajustes: <><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></>,
  brunch: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3" /></>,
  matcha: <><path d="M3 11h18a9 8 0 0 1-18 0z" /><path d="M9 20h6" /><path d="M12 3c3.5 0 5 2.4 5 5-3.5 0-5-2.4-5-5z" /></>,
  vegano: <><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19l7-7" /></>,
  tueste: <path d="M12 21c-4 0-6.5-2.7-6.5-6.2 0-4.6 4.7-6 4.2-11.8 4.6 2 8.8 6.700 8.800 11.500 0 3.900-2.500 6.500-6.500 6.500zM12 21c-1.800-1.300-2-3.800 0-6 2 2.200 1.800 4.700 0 6z" />,
  bolsa: <><path d="M6 7h12v13H6zM6 7l1.500-3h9L18 7" /><path d="M9.500 13.500h5" /></>,
  filtro: <><path d="M5 5h14l-5 7h-4z" /><path d="M12 14v1.500M8 18h8v2.500H8z" /></>,
  buscar: <><circle cx="10.5" cy="10.5" r="5.5" /><path d="m15 15 4.5 4.5" /></>,
  cerca: <><circle cx="12" cy="12" r="6.5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /><path d="M12 2.5v3m0 13v3M2.5 12h3m13 0h3" /></>,
  mapa: <path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zm6-2v14m6-12v14" />,
  pin: <><path d="M18.5 9.5c0 4.4-6.5 10.5-6.5 10.5S5.5 13.9 5.5 9.5a6.5 6.5 0 1 1 13 0Z" /><circle cx="12" cy="9.5" r="2" /></>,
  rayo: <path d="m13.5 2.5-8 10h6l-.8 9 8.3-11h-6z" />,
  flecha: <path d="M4.5 12h15m-5.5-5.5 5.5 5.5-5.5 5.5" />,
  compartir: <><path d="M12 14.5v-11M8 7l4-3.5L16 7" /><path d="M7.5 11h-2v9h13v-9h-2" /></>,
  brillo: <><path d="M11 4c.8 5 2.500 6.700 7.500 7.500-5 .8-6.700 2.500-7.500 7.500-.8-5-2.500-6.700-7.500-7.500 5-.8 6.700-2.500 7.500-7.500z" /><path d="M19 3v4M17 5h4" /></>,
  persona: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6" /></>,
};

export function Icono({ id, size = 20, className }: { id: IconoId; size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {TRAZOS[id]}
    </svg>
  );
}
