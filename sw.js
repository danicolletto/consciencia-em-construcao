// Guarda o app no aparelho para abrir rápido e funcionar sem internet
const CACHE = "consciencia-v5";
const FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png",
  "./q0.js","./q1.js","./q2.js","./q3.js","./q4.js","./q5.js","./q6.js",
  "./e1.js","./e2.js","./e3.js","./e4.js","./e5.js","./e6.js","./e7.js","./e8.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
