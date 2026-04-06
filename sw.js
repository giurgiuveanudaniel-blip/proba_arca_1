self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('arca-cache-v1').then(cache =>
      cache.addAll(['./', './index.html', './manifest.json'])
    )
  );
});
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(r => r || fetch(event.request))
  );
});