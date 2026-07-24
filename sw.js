const CACHE_NAME = "cura-da-floresta-v1";
const FILES = [
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "assets/cura-da-floresta-logo.jpeg",
  "assets/copaiba02.jpg",
  "assets/unha-de-gato.jpg",
  "assets/jambu.webp",
  "assets/andiroba.jpg",
  "assets/pirarucu-caa.jpeg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(FILES)));
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
