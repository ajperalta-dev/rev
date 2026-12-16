const CACHE = 'account-demo-v10';
const FILES = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest', './assets/revolut-icon.svg', './assets/apple-icon-from-svg-v1.png', './assets/account.jpeg', './assets/login.jpeg', './assets/splash.jpeg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('account-demo-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request)).then(cached => cached || fetch(event.request)));
});
