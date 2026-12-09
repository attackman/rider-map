// Service worker: makes RiderKaki installable and open fast.
// - The page itself: always try the network first, so new versions show up
//   straight away; fall back to the saved copy when offline.
// - App files (icons, map library): use the saved copy, refresh it in the background.
// - Search and routes (/api/...): never saved, always live.
// - Map tiles: live, unless the rider saved the Singapore map on this phone (Layers > Offline map).
//   Saved tiles live in their own store, which is kept when the app is updated.

const CACHE = 'riderkaki-v31';
const TILE_CACHE = 'riderkaki-tiles';
const APP_FILES = [
  '/',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-maskable-512.png',
  '/apple-touch-icon.png',
  '/favicon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // Delete caches from older versions of this file
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== TILE_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Live data: let the browser handle it normally
  if (url.origin === self.location.origin && url.pathname.startsWith('/api/')) return;

  // Map pictures, fonts and icons from OpenFreeMap: a saved copy first (no internet needed), else live.
  // The map's style and tile list always go live first (so updates show), falling back to the saved copy offline.
  if (url.hostname === 'tiles.openfreemap.org') {
    const live = url.pathname.startsWith('/styles/') || url.pathname === '/planet';
    event.respondWith((async () => {
      const cache = await caches.open(TILE_CACHE);
      if (live) {
        try { return await fetch(req); } catch (e) { const saved = await cache.match(req); if (saved) return saved; throw e; }
      }
      const saved = await cache.match(req);
      return saved || fetch(req);
    })());
    return;
  }

  // The page: network first, saved copy when offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          // Only the real home page is kept for offline use (never an error page or another page)
          if (resp.ok && url.origin === self.location.origin && url.pathname === '/') {
            const copy = resp.clone();
            caches.open(CACHE).then((cache) => cache.put('/', copy));
          }
          return resp;
        })
        .catch(() => caches.match('/'))
    );
    return;
  }

  // Our own files and the map library: saved copy first, refreshed in the background
  const isOwnFile = url.origin === self.location.origin;
  const isMapLibrary = url.hostname === 'unpkg.com' || url.hostname === 'cdn.jsdelivr.net';
  if (isOwnFile || isMapLibrary) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const saved = await cache.match(req);
        const fresh = fetch(req)
          .then((resp) => {
            if (resp.ok) cache.put(req, resp.clone());
            return resp;
          })
          .catch(() => saved);
        return saved || fresh;
      })
    );
  }
  // Everything else: normal browser behaviour
});
