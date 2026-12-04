import type { PerfilId } from '../data/perfiles';

/*
 * Mascotas de los perfiles (ilustraciones propias, viewBox 116×116).
 * Son SVG estáticos escritos aquí, sin datos de usuario dentro.
 */
const DIBUJOS: Record<PerfilId, string> = {
  portatil: `
<rect width="116" height="116" rx="26" fill="#FFF3C4"/>
<circle cx="94" cy="30" r="2.8" fill="#2C7A4C"/>
<path d="M88.3 24.3A8 8 0 0 1 99.7 24.3M84.1 20.1A14 14 0 0 1 103.9 20.1" fill="none" stroke="#2C7A4C" stroke-width="3.5" stroke-linecap="round"/>
<path d="M29 54C29 20 87 20 87 54" fill="none" stroke="#17201A" stroke-width="4" stroke-linecap="round"/>
<path d="M33 36h50v28a25 22 0 0 1-50 0z" fill="#FFD449" stroke="#17201A" stroke-width="3.5" stroke-linejoin="round"/>
<ellipse cx="58" cy="37" rx="25" ry="4" fill="#2C7A4C" stroke="#17201A" stroke-width="3"/>
<rect x="23" y="43" width="11" height="19" rx="4.5" fill="#C9365F" stroke="#17201A" stroke-width="3"/>
<rect x="82" y="43" width="11" height="19" rx="4.5" fill="#C9365F" stroke="#17201A" stroke-width="3"/>
<path d="M43 44l8 3M73 44l-8 3" stroke="#17201A" stroke-width="3" stroke-linecap="round"/>
<circle cx="49" cy="51" r="3.6" fill="#17201A"/><circle cx="67" cy="51" r="3.6" fill="#17201A"/>
<path d="M52 58q6 3 12 0" fill="none" stroke="#17201A" stroke-width="2.6" stroke-linecap="round"/>
<ellipse cx="62" cy="61" rx="3" ry="2.4" fill="#F29BB5" stroke="#17201A" stroke-width="1.4"/>
<rect x="22" y="64" width="60" height="34" rx="5" fill="#DDE3D8" stroke="#17201A" stroke-width="3.5"/>
<path d="M36 76c-2-3-6-1-4 2l4 3 4-3c2-3-2-5-4-2z" fill="#C9365F"/>
<circle cx="66" cy="86" r="5" fill="#FFD449" stroke="#17201A" stroke-width="1.6"/>
<path d="M45 89h10" stroke="#8E9C91" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="40" cy="64" rx="5.5" ry="4" fill="#FFD449" stroke="#17201A" stroke-width="2.6"/>
<ellipse cx="64" cy="64" rx="5.5" ry="4" fill="#FFD449" stroke="#17201A" stroke-width="2.6"/>
<path d="M82 90q6 0 10 4" fill="none" stroke="#17201A" stroke-width="3" stroke-linecap="round"/>
<rect x="92" y="84" width="18" height="21" rx="5" fill="#FFFFFF" stroke="#17201A" stroke-width="2.6"/>
<rect x="96" y="89" width="2.6" height="5.5" rx="1" fill="#17201A"/><rect x="103.4" y="89" width="2.6" height="5.5" rx="1" fill="#17201A"/>
<path d="M97 99q4 3 8 0" fill="none" stroke="#17201A" stroke-width="2" stroke-linecap="round"/>`,

  instagramer: `
<rect width="116" height="116" rx="26" fill="#FBE1E9"/>
<path d="M18 22l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#C9365F"/>
<path d="M30 92l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" fill="#FFD449" stroke="#17201A" stroke-width="1.2"/>
<path d="M28 40h50v28a25 22 0 0 1-50 0z" fill="#FFD449" stroke="#17201A" stroke-width="3.5" stroke-linejoin="round"/>
<ellipse cx="53" cy="41" rx="25" ry="4" fill="#F5E6CC" stroke="#17201A" stroke-width="3"/>
<path d="M53 43c-3-3-7 0-3 3l3 2 3-2c4-3 0-6-3-3z" fill="#C9365F"/>
<path d="M40 56q4-5 8 0" fill="none" stroke="#17201A" stroke-width="3" stroke-linecap="round"/>
<circle cx="63" cy="56" r="4.5" fill="#17201A"/><circle cx="64.5" cy="54.5" r="1.5" fill="#FFFFFF"/>
<ellipse cx="38" cy="64" rx="4" ry="2.5" fill="#F29BB5"/><ellipse cx="70" cy="64" rx="4" ry="2.5" fill="#F29BB5"/>
<path d="M46 66q8 8 16 0" fill="#17201A" stroke="#17201A" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M51 70q3 5 6 0" fill="#F29BB5"/>
<path d="M78 58q10-2 12-14" fill="none" stroke="#17201A" stroke-width="3.5" stroke-linecap="round"/>
<g transform="rotate(14 92 30)"><rect x="82" y="12" width="20" height="34" rx="4" fill="#17201A"/><rect x="85" y="16" width="14" height="24" rx="2" fill="#7FC4E8"/><circle cx="92" cy="43" r="1.5" fill="#FFFFFF"/></g>
<path d="M28 62q-10-2-12-14" fill="none" stroke="#17201A" stroke-width="3.5" stroke-linecap="round"/>
<path d="M16 48l-3-9M16 48l3-9" stroke="#17201A" stroke-width="3" stroke-linecap="round"/>`,

  barista: `
<rect width="116" height="116" rx="26" fill="#DDEFE2"/>
<ellipse cx="54" cy="66" rx="27" ry="34" fill="#7A4628" stroke="#17201A" stroke-width="3.5"/>
<path d="M60 90c-4 3-3 6 0 7" fill="none" stroke="#B07A52" stroke-width="3" stroke-linecap="round"/>
<path d="M28 44c4-22 48-22 52 0z" fill="#C9365F" stroke="#17201A" stroke-width="3.5" stroke-linejoin="round"/>
<rect x="25" y="40" width="58" height="9" rx="4.5" fill="#E35D84" stroke="#17201A" stroke-width="3"/>
<circle cx="54" cy="20" r="6" fill="#FFD449" stroke="#17201A" stroke-width="3"/>
<path d="M39 55q5-3 10 0M59 55q5-3 10 0" fill="none" stroke="#F5E6CC" stroke-width="2.4" stroke-linecap="round"/>
<path d="M40 63q4-5 8 0M60 63q4-5 8 0" fill="none" stroke="#F5E6CC" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="36" cy="70" rx="4" ry="2.5" fill="#E07A97"/><ellipse cx="72" cy="70" rx="4" ry="2.5" fill="#E07A97"/>
<path d="M54 68c-5 0-9 1-13 5 4 0 7 1 13-2 6 3 9 2 13 2-4-4-8-5-13-5z" fill="#17201A" stroke="#17201A" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M46 77q8 9 16 0z" fill="#17201A" stroke="#17201A" stroke-width="2" stroke-linejoin="round"/>
<path d="M51 81q3 3 6 0" fill="#F29BB5"/>
<path d="M80 74q8 2 10 10" fill="none" stroke="#17201A" stroke-width="3.5" stroke-linecap="round"/>
<path d="M84 86h20v7a10 8 0 0 1-20 0z" fill="#FFFFFF" stroke="#17201A" stroke-width="3" stroke-linejoin="round"/>
<path d="M94 88c-2-2-5 0-2 2l2 1.5 2-1.5c3-2 0-4-2-2z" fill="#7A4628"/>`,

  canela: `
<rect width="116" height="116" rx="26" fill="#F6E3D0"/>
<circle cx="58" cy="64" r="36" fill="#D9925A" stroke="#17201A" stroke-width="3.5"/>
<path d="M58 66a3 3 0 1 1 6 0 9 9 0 0 1-18 0 15 15 0 0 1 30 0 21 21 0 0 1-42 0 27 27 0 0 1 54 0" fill="none" stroke="#9C5A2C" stroke-width="4.5" stroke-linecap="round"/>
<path d="M24 54c4-22 64-22 68 0-4 6-8 2-10 8-2 7-7 6-8 0-2-6-8-2-12 2-4 5-9 3-10-2-2-5-8-4-10 2-2 7-8 6-9 0-1-5-5-6-9-10z" fill="#FFF7EC" stroke="#17201A" stroke-width="3" stroke-linejoin="round"/>
<path d="M45 40c-3-4-9-1-5 4l5 4 5-4c4-5-2-8-5-4z" fill="#C9365F"/>
<path d="M71 40c-3-4-9-1-5 4l5 4 5-4c4-5-2-8-5-4z" fill="#C9365F"/>
<path d="M50 52q8 9 16 0z" fill="#17201A" stroke="#17201A" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M62 58c1 4 2 6 0 8-2-2-1-4 0-8z" fill="#7FC4E8" stroke="#17201A" stroke-width="1.4"/>
<path d="M96 22c-2-3-6-1-4 2l4 3 4-3c2-3-2-5-4-2z" fill="#C9365F"/>
<path d="M17 28c-1.5-2-4.5-.5-3 1.5l3 2 3-2c1.5-2-1.5-3.5-3-1.5z" fill="#C9365F"/>`,

  matcha: `
<rect width="116" height="116" rx="26" fill="#E2F0D9"/>
<path d="M18 30c0-6 5-9 10-9 0 6-4 9-10 9z" fill="#7DBE5A" stroke="#17201A" stroke-width="2"/>
<path d="M22 44l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" fill="#FFD449" stroke="#17201A" stroke-width="1.2"/>
<g transform="rotate(-28 90 30)">
  <rect x="86" y="6" width="9" height="24" rx="3.5" fill="#D9B26A" stroke="#17201A" stroke-width="2.6"/>
  <path d="M84 30c-2 8-1 14 6.5 16 7.5-2 8.5-8 6.5-16z" fill="#F0DDB0" stroke="#17201A" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M87 33l1 10M90.5 33v11M94 33l-1 10" stroke="#B8945A" stroke-width="1.6" stroke-linecap="round"/>
</g>
<path d="M22 54h72a36 34 0 0 1-72 0z" fill="#F5E6CC" stroke="#17201A" stroke-width="3.5" stroke-linejoin="round"/>
<ellipse cx="58" cy="54.5" rx="36" ry="6.5" fill="#7DBE5A" stroke="#17201A" stroke-width="3"/>
<path d="M58 54c-3-4-8-1-4.5 2.5L58 59l4.5-2.5C66 53 61 50 58 54z" fill="#CDE8A8"/>
<rect x="46" y="86" width="24" height="7" rx="2.5" fill="#F5E6CC" stroke="#17201A" stroke-width="3"/>
<path d="M44 70q4-5 8 0M64 70q4-5 8 0" fill="none" stroke="#17201A" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="40" cy="76" rx="4" ry="2.5" fill="#F29BB5"/><ellipse cx="76" cy="76" rx="4" ry="2.5" fill="#F29BB5"/>
<path d="M52 76q6 6 12 0z" fill="#17201A" stroke="#17201A" stroke-width="2" stroke-linejoin="round"/>`,

  personalizado: `
<rect width="116" height="116" rx="26" fill="#E3ECF6"/>
<path d="M34 24h48v30a24 20 0 0 1-48 0z" fill="#FFD449" stroke="#17201A" stroke-width="3.5" stroke-linejoin="round"/>
<path d="M82 32h6a8 8 0 0 1 0 16h-6" fill="none" stroke="#17201A" stroke-width="3.5" stroke-linecap="round"/>
<ellipse cx="58" cy="25" rx="24" ry="4" fill="#2C7A4C" stroke="#17201A" stroke-width="3"/>
<rect x="38" y="34" width="17" height="10" rx="4" fill="#17201A"/><rect x="61" y="34" width="17" height="10" rx="4" fill="#17201A"/>
<path d="M55 37h6" stroke="#17201A" stroke-width="3"/>
<path d="M42 37l5 0" stroke="#7FC4E8" stroke-width="2" stroke-linecap="round"/>
<path d="M50 54q8 5 14-1" fill="none" stroke="#17201A" stroke-width="3" stroke-linecap="round"/>
<rect x="18" y="72" width="80" height="30" rx="7" fill="#17201A"/>
<path d="M32 78v18M48 78v18M64 78v18" stroke="#58675B" stroke-width="3" stroke-linecap="round"/>
<rect x="27" y="82" width="10" height="6" rx="2" fill="#FFD449"/>
<rect x="43" y="88" width="10" height="6" rx="2" fill="#C9365F"/>
<rect x="59" y="79" width="10" height="6" rx="2" fill="#72CF96"/>
<circle cx="84" cy="87" r="8" fill="#2C2C2A" stroke="#58675B" stroke-width="2"/><path d="M84 87l4-5" stroke="#FFD449" stroke-width="2.5" stroke-linecap="round"/>
<path d="M34 60q-10 6-8 14M82 60q10 6 8 14" fill="none" stroke="#17201A" stroke-width="3.5" stroke-linecap="round"/>`,
};

export function Mascota({ perfil, size = 64 }: { perfil: PerfilId; size?: number }) {
  return (
    <svg className="mascota" width={size} height={size} viewBox="0 0 116 116" aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: DIBUJOS[perfil] }} />
  );
}
