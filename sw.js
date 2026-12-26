/* Tawkit-MA Service Worker — Offline-First, Zero Tracking, Network-First for Updates */
const CACHE_NAME = 'tawkit-ma-v1.1.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/storage.js',
  './js/i18n.js',
  './js/prayer-times.js',
  './js/wakelock.js',
  './js/dpad.js',
  './js/app.js',
  './data/morocco-cities.json',
  './data/morocco-sample-times.json',
  './data/islamic-content.json',
  './assets/icons/icon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

// Install event - cache core assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.all(
        CORE_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
        )
      ).then(() => self.skipWaiting());
    }).catch((err) => {
      // Install failure - still activate
      console.log('SW install error:', err);
      self.skipWaiting();
    })
  );
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch event - Network First for core assets, Cache Fallback for offline
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Only serve same-origin requests
  if (url.origin !== self.location.origin && url.origin !== 'null') return;

  // For HTML/CSS/JS files - Network First with Cache Fallback
  if (url.pathname.endsWith('.html') || url.pathname.endsWith('.css') || url.pathname.endsWith('.js')) {
    event.respondWith(
      fetch(req).then((response) => {
        // If network is OK, clone and cache it
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          // Remove old version if exists, add new
          cache.delete(req).then(() => cache.put(req, copy));
        });
        return response;
      }).catch(() => {
        // Network failed - try cache fallback
        return caches.match(req).then((cached) => {
          if (cached) return cached;
          // For navigation requests, serve offline fallback
          if (req.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('', { status: 503, statusText: 'Offline' });
        });
      })
    );
    // For other assets (images, data, fonts) - Cache First
    else {
      event.respondWith(
        caches.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((response) => {
            if (!response || response.status !== 200) return response;
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
            return response;
          }).catch(() => {
            return new Response('', { status: 503, statusText: 'Offline' });
          });
        })
      );
    }
  });
});

// Handle message from client (e.g., skip waiting)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Optional: Allow client to trigger update check
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CHECK_FOR_UPDATES') {
    // Could trigger a notification or logging
    // For now, just skip waiting to force new service worker
    self.skipWaiting();
  }
});