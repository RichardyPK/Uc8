const CACHE_NAME = "gravador-audio-v1";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./manifest.json",
    "./offline.html",
    "./css/style.css",
    "./js/script.js",
    "./img/icon-192.png",
    "./img/icon-512.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ARQUIVOS))
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        fetch(event.request).catch(() => {
            return caches.match(event.request).then(response => {
                return response || caches.match("./offline.html");
            });
        })
    );
});
