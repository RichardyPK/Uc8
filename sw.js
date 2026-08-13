const CACHE_NAME = "gravador-audio-v1";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./offline.html",
    "./manifest.json",
    "./css/style.css",
    "./js/script.js"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(ARQUIVOS);
        })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        fetch(event.request).catch(() => {
            return caches.match(event.request)
                .then(response => response || caches.match("./offline.html"));
        })
    );
});