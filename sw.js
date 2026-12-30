/* Awqaf Market service worker
   Caches the app shell + the Firebase SDK files so the app opens offline.
   It never caches Firebase API calls (Firestore/Auth) — those must always
   reach the network, otherwise live data would go stale. */
const C = 'awqaf-v2';
const SHELL = ['./','./index.html','./styles.css','./app.js','./data.js','./firebase-config.js',
  './manifest.webmanifest','./assets/fonts/fonts.css','./assets/icons/icon-192.png','./assets/icons/icon-512.png'];
const SDK = [
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js',
  'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(C)
    .then((c) => c.addAll(SHELL).catch(() => {}))
    .then(() => caches.open(C + '-sdk').then((c) => Promise.all(SDK.map((u) => c.add(u).catch(() => {})))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== C && k !== C + '-sdk').map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/')) {
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
    return;
  }
  if (url.origin !== location.origin) return;   // Firebase API + fonts: straight to network
  /* Network-first for our own files: a new deploy is picked up on the next
     load, and the cache is only the offline fallback. */
  e.respondWith(
    fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(C).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
