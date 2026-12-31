// TimeLiner offline cache.
// Online, requests go straight to the network as if this worker weren't here (routing the app's ~1,300 data files
// through a worker on every page made some loads fail). The page tells the worker which files it used, and the
// worker copies them into its cache a few at a time in the background. Offline, everything is served from there.
const VERSION = 'timeliner-v3';
const SHELL = ['./', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // Network first, so a new deploy shows at once; the saved page when offline.
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put('./', copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match('./').then((r) => r || Response.error())));
    return;
  }
  if (self.navigator.onLine) return; // online: the browser fetches it normally
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});

// The page sends the URLs it loaded; copy the ones not cached yet, six at a time.
let queue = Promise.resolve();
self.addEventListener('message', (e) => {
  if (!e.data || e.data.type !== 'cache-urls' || !Array.isArray(e.data.urls)) return;
  const urls = e.data.urls.filter((u) => typeof u === 'string' && new URL(u).origin === self.location.origin);
  queue = queue.then(async () => {
    const cache = await caches.open(VERSION);
    const todo = [];
    for (const u of urls) if (!(await cache.match(u))) todo.push(u);
    // Gently: two at a time with a pause, so the page's own loading always comes first.
    for (let i = 0; i < todo.length; i += 2) {
      await Promise.all(todo.slice(i, i + 2).map((u) => fetch(u, { priority: 'low' }).then((res) => (res.ok ? cache.put(u, res) : null)).catch(() => null)));
      await new Promise((r) => setTimeout(r, 250));
    }
  }).catch(() => {});
});
