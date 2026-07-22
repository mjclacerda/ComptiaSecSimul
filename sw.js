// Service worker mínimo — existe apenas para satisfazer o requisito do Chrome/Android
// de ter um fetch handler registrado antes de oferecer "Instalar app".
// Não faz cache agressivo: sempre busca da rede, só cai para cache se estiver offline.
const CACHE_NAME = 'secplus-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
