const CACHE_NAME = "laminos-v24";
const ASSETS = [
  "./",
  "./index.html",
  "./windows.html",
  "./doors.html",
  "./kitchens.html",
  "./product.html",
  "./quote.html",
  "./faq.html",
  "./privacy.html",
  "./terms.html",
  "./warranty.html",
  "./assets/css/style.css",
  "./assets/js/main.js",
  "./assets/js/products.js",
  "./assets/js/category.js",
  "./assets/js/product.js",
  "./manifest.webmanifest"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => { })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : Promise.resolve())))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          const cloned = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, cloned)).catch(() => { });
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
