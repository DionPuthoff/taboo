const CACHE_NAME = "outlawed-v5";
const APP_SHELL = [
  "/",
  "/game",
  "/manifest.webmanifest",
  "/art/paper-home.webp",
  "/art/paper-blank.webp",
  "/art/ink-rider.webp",
  "/art/ink-mesa.webp",
  "/art/tintype-sunset.webp",
  "/art/tintype-deputies.webp",
  "/sounds/start-gallop.mp3",
  "/sounds/draw-cock.mp3",
  "/sounds/correct-gunshot.mp3",
  "/sounds/skip-whip.mp3",
  "/sounds/outlawed-ricochet.mp3",
  "/sounds/timeup-whistle.mp3",
  "/sounds/winner-theme.mp3",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .catch(() => {
        // Ignore individual failures (e.g. dev server route not pre-buildable) —
        // the runtime fetch handler below will still cache-as-you-go.
      })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
          }
          return response;
        })
        .catch(() => cached);

      return cached || network;
    })
  );
});
