// IPPS - service worker. Abre logo a versão guardada e atualiza em segundo plano.
const V = 'ipps-202612102157';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'alunos.json', 'dev.jpg', 'ips-logo.webp', 'og-image.jpg', 'favicon-32.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // Abre logo a versão guardada e atualiza em segundo plano.
    e.respondWith((async () => {
      const net = fetch(r).then(res => {
        if (res.ok) caches.open(V).then(c => c.put('index.html', res.clone()));
        return res;
      }).catch(() => null);
      const cached = await caches.match('index.html');
      if (cached) { e.waitUntil(net); return cached; }
      return (await net) || (await caches.match(r)) || new Response('Sem ligação', { status: 503 });
    })());
    return;
  }
  e.respondWith(
    fetch(r)
      .then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r))
  );
});
