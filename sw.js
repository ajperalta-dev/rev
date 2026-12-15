const CACHE = 'account-demo-v1';
const FILES = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest', './assets/splash.jpeg', './assets/login.jpeg', './assets/account.jpeg', './assets/icon.jpeg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
