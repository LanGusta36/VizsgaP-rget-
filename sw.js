const CACHE_NAME = 'tetelpulse-v1';
const ASSETS = [
  '/TetelPulse/',
  '/TetelPulse/index.html',
  '/TetelPulse/manifest.json',
  '/TetelPulse/icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
