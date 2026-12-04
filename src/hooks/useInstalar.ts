import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

/** Botón «Instalar app»: Android/Chrome usa el aviso nativo; en iPhone damos instrucciones. */
export function useInstalar() {
  const [evento, setEvento] = useState<BeforeInstallPromptEvent | null>(null);
  const instalada = typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true);
  const esIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

  useEffect(() => {
    const h = (e: Event) => { e.preventDefault(); setEvento(e as BeforeInstallPromptEvent); };
    window.addEventListener('beforeinstallprompt', h);
    return () => window.removeEventListener('beforeinstallprompt', h);
  }, []);

  const instalar = async () => {
    if (!evento) return false;
    await evento.prompt();
    await evento.userChoice;
    setEvento(null);
    return true;
  };

  return { puede: !!evento, esIOS, instalada, instalar };
}
