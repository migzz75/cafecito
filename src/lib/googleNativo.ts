import { Capacitor, registerPlugin } from '@capacitor/core';
import { GOOGLE_WEB_CLIENT_ID } from './supabase-config';

/* Solo lo que usamos del plugin @capgo/capacitor-social-login (va dentro del APK) */
interface SocialLoginPlugin {
  initialize(o: { google: { webClientId: string } }): Promise<void>;
  login(o: { provider: 'google'; options: Record<string, never> }): Promise<{ result: { idToken?: string | null } }>;
}
const SocialLogin = registerPlugin<SocialLoginPlugin>('SocialLogin');

/** ¿Este APK trae el acceso nativo de Google? (los APK antiguos no: siguen con el navegador) */
export const hayGoogleNativo = () =>
  Capacitor.isNativePlatform() && !!GOOGLE_WEB_CLIENT_ID && Capacitor.isPluginAvailable('SocialLogin');

let iniciado = false;

/**
 * Abre la ventana de cuentas de Google de Android y devuelve el «ID token» para dárselo a Supabase.
 * null si la persona cancela.
 */
export async function tokenGoogleNativo(): Promise<string | null> {
  if (!iniciado) { await SocialLogin.initialize({ google: { webClientId: GOOGLE_WEB_CLIENT_ID } }); iniciado = true; }
  try {
    // Sin «scopes»: el plugin ya pide correo y perfil, y con scopes propios exige cambiar la MainActivity
    const r = await SocialLogin.login({ provider: 'google', options: {} });
    return r.result.idToken ?? null;
  } catch (e) {
    const texto = String((e as Error)?.message ?? e).toLowerCase();
    if (texto.includes('cancel')) return null;
    throw e;
  }
}
