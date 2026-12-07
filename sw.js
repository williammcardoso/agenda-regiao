// Rede primeiro; sem conexão, usa a última cópia guardada.
const CACHE = 'agenda-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const k = url.origin + url.pathname;
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(k, copy)); }
        return res;
      })
      .catch(() => caches.match(k).then(r => r || caches.match(url.origin + url.pathname.replace(/[^/]*$/, ''))))
  );
});
