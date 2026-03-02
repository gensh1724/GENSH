const CACHE_NAME = 'gensh-v3.0-admin';

// Files to try to cache for offline usage
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './style.css',
  './logo.png',
  './app.js',
  './admin.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const results = await Promise.allSettled(
      urlsToCache.map(u => fetch(u, { cache: 'no-store' }).then(res => {
        if (!res.ok) throw new Error('Failed to fetch ' + u);
        return cache.put(u, res.clone());
      }))
    );

    const failed = results
      .map((r, i) => ({ r, url: urlsToCache[i] }))
      .filter(x => x.r.status === 'rejected')
      .map(x => x.url);
    if (failed.length) console.warn('SW: some resources failed to cache:', failed);
  })());
});

self.addEventListener('activate', (event) => {
  // cleanup old caches
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
});

self.addEventListener('fetch', (event) => {
  // Cache-first for same-origin GET requests, otherwise network fallback
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      try {
        const reqUrl = new URL(event.request.url);
        if (reqUrl.origin === location.origin) {
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, response.clone()));
        }
      } catch (err) {}
      return response;
    }).catch(() => caches.match('./index.html')))
  );
});