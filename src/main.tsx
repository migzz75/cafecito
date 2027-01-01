import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/600.css';
import '@fontsource/figtree/700.css';
import './index.css';
import App from './App.tsx';
import { Red } from './components/Red';
import { avisosAlArrancar } from './lib/avisos';

// APK: si ya se dieron permisos de avisos, vuelve a registrar el móvil (el token puede cambiar)
avisosAlArrancar();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Red><App /></Red>
  </StrictMode>,
);
