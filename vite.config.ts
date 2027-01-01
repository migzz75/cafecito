import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  // En GitHub Pages la web vive en /cafecito/; en local y en la APK, en la raíz
  base: process.env.BASE_PATH || '/',
  worker: { format: 'es' },
  // El portal de cafeterías es una página aparte y no va dentro de la APK
  build: { rollupOptions: { input: mode === 'nativo' ? ['index.html'] : ['index.html', 'cafeterias.html'] } },
  plugins: [
    react(),
    /* Dirección pública de la web (la misma que usa scripts/paginas.mjs): al cambiar de dominio, basta con URL_SITIO y BASE_PATH */
    { name: 'direccion', transformIndexHtml: (html: string) => html.replaceAll('%DIRECCION%', (process.env.URL_SITIO || 'https://migzz75.github.io').replace(/\/$/, '') + (process.env.BASE_PATH || '/cafecito/')) },
    VitePWA({
      // En la APK (vite build --mode nativo) la app ya va dentro: sin service worker
      disable: mode === 'nativo',
      registerType: 'autoUpdate',
      includeAssets: ['logo.svg', 'apple-touch-icon-180x180.png', 'favicon.ico'],
      manifest: {
        name: 'Cafecito',
        short_name: 'Cafecito',
        description: 'Cafeterías cerca de ti y sin dejarte el sueldo.',
        lang: 'es',
        theme_color: '#6E3B1C',
        background_color: '#F4EEDC',
        display: 'standalone',
        start_url: './',
        scope: './',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Recibir avisos con la app cerrada
        importScripts: ['avisos-sw.js'],
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        globIgnores: ['cafeterias.html', 'assets/cafeterias*', 'compartir.png', 'cafes/**'],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        // La política de privacidad es una página aparte: que no la sustituya la app
        navigateFallbackDenylist: [/privacidad\.html/, /cafeterias\.html/, /\/cafes\//, /\/c\//, /sitemap\.xml/],
        runtimeCaching: [
          {
            // Teselas y estilos del mapa: se guardan para que vaya rápido y aguante sin cobertura
            urlPattern: ({ url }) => url.hostname === 'tiles.openfreemap.org',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'mapa', expiration: { maxEntries: 600, maxAgeSeconds: 60 * 60 * 24 * 14 } },
          },
        ],
      },
    }),
  ],
}));
