const CACHE_NAME = 'ng-trader-v1';
const ASSETS = [
  './index.html',
  './manifest.json',
  'https://unpkg.com/lightweight-charts@5.0.0/dist/lightweight-charts.standalone.production.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});