const CACHE = 'tokopi-v2';   
const ASSETS = [
    '/',
    '/index.html',
    '/menu.html',
    '/contact.html',
    '/offline.html',
    '/css/style.css',
    '/js/script.js',
    '/js/data.json',
    '/manifest.json',
    '/icons/icon-192x192.png',
    '/icons/icon-512x512.png',
    '/img/americano.avif',
    '/img/caffelate.avif',
    '/img/cappuccino.avif',
    '/img/esspreso.avif',
    '/img/macchiato.avif',
    '/img/Bg.jpg'
];

self.addEventListener("install", e => {
    e.waitUntil(
        caches.open(CACHE).then(cache => cache.addAll(ASSETS))
    );
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(k => k !== CACHE).map(k => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", e => {
    if (e.request.method !== "GET") return;
    e.respondWith(
        caches.match(e.request).then(hit => {
            if (hit) return hit;
            return fetch(e.request).then(res => {
                const responseToCache = res.clone();
                caches.open(CACHE).then(cache => cache.put(e.request, responseToCache));
                return res;
            }).catch(() => {
                if (e.request.destination === 'document' || 
                    e.request.headers.get('accept').includes('text/html')) {
                    return caches.match('offline.html');
                }
                return null; 
            });
        })
    );
});