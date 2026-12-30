/* Avisos de ofertas: lo carga el service worker de la app */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch { /* aviso vacío */ }
  e.waitUntil(self.registration.showNotification(d.titulo || 'Cafecito', { body: d.texto || '', icon: 'pwa-192x192.png', badge: 'pwa-64x64.png', lang: 'es' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(v => {
    const app = v.find(c => c.url.startsWith(self.registration.scope) && !c.url.includes('cafeterias.html'));
    return app ? app.focus() : self.clients.openWindow(self.registration.scope);
  }));
});
