const CACHE_NAME = 'khata-book-v1';
const ASSETS = [
  '/Khata-book/',
  '/Khata-book/index.html',
  '/Khata-book/manifest.json',
  '/Khata-book/Khata_Book_Icon.jpg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
