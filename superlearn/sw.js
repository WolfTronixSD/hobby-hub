// Superlearning Alpha service worker: works offline once opened (online decks and news still need a connection).
const CACHE = "superlearn-1.13.0";
const FILES = ["./", "index.html", "style.css?v=1.13.0", "decks.js?v=1.13.0", "audio.js?v=1.13.0", "speech.js?v=1.13.0", "loaders.js?v=1.13.0", "app.js?v=1.13.0", "lists.js?v=1.13.0", "cards.js?v=1.13.0", "library.js?v=1.13.0", "library-ui.js?v=1.13.0", "more.js?v=1.13.0", "car.js?v=1.13.0", "voices.js?v=1.13.0", "meditate.js?v=1.13.0", "review.js?v=1.13.0", "bells.js?v=1.13.0", "ham.js?v=1.13.0", "carvoice.js?v=1.13.0", "carread.js?v=1.13.0", "plus.js?v=1.13.0", "memo.js?v=1.13.0", "train.js?v=1.13.0", "history.js?v=1.13.0", "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith("superlearn-") && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || !url.pathname.includes("/superlearn/")) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((res) => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then((x) => x.put("./", c)); } return res; }).catch(() => caches.match("./")));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then((x) => x.put(req, c)); } return res; })));
});
