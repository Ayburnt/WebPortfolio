const CACHE_NAME = 'pokedex-portfolio-cache-v1';
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/favicon.svg',
  '/icons.svg',
  '/src/main.jsx',
];

// Install Event - Precache static shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate Event - Clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch Event - Stale-While-Revalidate for JS/CSS, Cache-First for Audio/Images
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Only handle local HTTP/HTTPS requests
  if (!event.request.url.startsWith(self.location.origin) && !event.request.url.startsWith('http')) {
    return;
  }

  // Skip non-GET requests (e.g. analytics tracking, post calls)
  if (event.request.method !== 'GET') {
    return;
  }

  // Media assets (webm audio, png/webp screenshots, sprites) -> Cache First
  const isMedia = 
    url.pathname.endsWith('.webm') || 
    url.pathname.endsWith('.png') || 
    url.pathname.endsWith('.webp') || 
    url.pathname.endsWith('.jpg') || 
    url.pathname.endsWith('.svg') ||
    url.pathname.includes('/sprites/') ||
    url.pathname.includes('/assets/');

  if (isMedia) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request).then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200) {
            return networkResponse;
          }
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          return networkResponse;
        }).catch(() => {
          // If offline and not in cache, fallback gracefully
        });
      })
    );
  } else {
    // Stale-While-Revalidate for HTML, JS chunks, and CSS files
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        }).catch(() => {
          // Silent catch for offline fetch failure
        });
        return cachedResponse || fetchPromise;
      })
    );
  }
});
