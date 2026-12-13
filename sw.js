// Hors ligne : réseau d'abord pour la page et les données (les ajouts arrivent tout de suite),
// cache d'abord pour les polices et icônes.
const CACHE = 'lexique-v1';
const CORE = ['./', 'index.html', 'data.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png',
  'fonts/amiri-arabic-400-normal.woff2', 'fonts/amiri-arabic-700-normal.woff2',
  'fonts/figtree-latin-400-normal.woff2', 'fonts/figtree-latin-ext-400-normal.woff2',
  'fonts/figtree-latin-400-italic.woff2', 'fonts/figtree-latin-ext-400-italic.woff2',
  'fonts/figtree-latin-600-normal.woff2', 'fonts/figtree-latin-ext-600-normal.woff2',
  'fonts/figtree-latin-800-normal.woff2', 'fonts/figtree-latin-ext-800-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const static_ = /\/(fonts|icons)\//.test(url.pathname);
  if (static_) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
  } else {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
  }
});
