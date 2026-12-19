const CACHE = "shop-v2";
const FILES = [
  "index.html",
  "catalog.html",
  "form.html",
  "item.html",
  "item2.html",
  "item3.html",
  "style.css",
  "shop.js",
  "manifest.json"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
