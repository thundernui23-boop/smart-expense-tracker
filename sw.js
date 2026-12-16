self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.open('set-v1').then(cache =>
      fetch(e.request).then(res => { try { cache.put(e.request, res.clone()); } catch(_){} return res; })
        .catch(() => cache.match(e.request))
    )
  );
});
