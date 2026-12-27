const CACHE_NAME = "samarra-prayer-offline-v5";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./audio/adhan_afasy.mp3",
  "./audio/adhan_makkah.mp3",
  "./audio/adhan_minshawi.mp3",
  "./audio/adhan_qatami.mp3",
  "./audio/adhan_zahrani.mp3",
  "./audio/minshawi_002152.mp3",
  "./audio/minshawi_002153.mp3",
  "./audio/minshawi_002186.mp3",
  "./audio/minshawi_002201.mp3",
  "./audio/minshawi_003008.mp3",
  "./audio/minshawi_003133.mp3",
  "./audio/minshawi_003173.mp3",
  "./audio/minshawi_003191.mp3",
  "./audio/minshawi_007205.mp3",
  "./audio/minshawi_009051.mp3",
  "./audio/minshawi_010058.mp3",
  "./audio/minshawi_011003.mp3",
  "./audio/minshawi_013028.mp3",
  "./audio/minshawi_014007.mp3",
  "./audio/minshawi_016097.mp3",
  "./audio/minshawi_018046.mp3",
  "./audio/minshawi_020130.mp3",
  "./audio/minshawi_029045.mp3",
  "./audio/minshawi_033041.mp3",
  "./audio/minshawi_033042.mp3",
  "./audio/minshawi_033043.mp3",
  "./audio/minshawi_033056.mp3",
  "./audio/minshawi_039053.mp3",
  "./audio/minshawi_040060.mp3",
  "./audio/minshawi_050039.mp3",
  "./audio/minshawi_065003.mp3",
  "./audio/minshawi_071010.mp3",
  "./audio/minshawi_093005.mp3",
  "./audio/minshawi_094005.mp3",
  "./audio/minshawi_094006.mp3"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).then((resp) => {
        if (resp && resp.status === 200) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return resp;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
