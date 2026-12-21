// Service worker: aplikácia sa dá nainštalovať a otvorí sa aj bez siete.
// Vlastné súbory: najprv sieť (vždy najnovšia verzia), pri výpadku uložená kópia.
// Dáta z ThingSpeaku sa neukladajú – idú vždy priamo zo siete.
const CACHE = 'kotolna-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './data/historia.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then((r) => r || caches.match('./index.html')))
  );
});
