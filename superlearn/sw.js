// Superlearning Alpha service worker: works offline once opened (online decks and news still need a connection).
const CACHE = "superlearn-1.13.1";
const FILES = ["./", "index.html", "style.css?v=1.13.1", "decks.js?v=1.13.1", "audio.js?v=1.13.1", "speech.js?v=1.13.1", "loaders.js?v=1.13.1", "app.js?v=1.13.1", "lists.js?v=1.13.1", "cards.js?v=1.13.1", "library.js?v=1.13.1", "library-ui.js?v=1.13.1", "more.js?v=1.13.1", "car.js?v=1.13.1", "voices.js?v=1.13.1", "meditate.js?v=1.13.1", "review.js?v=1.13.1", "bells.js?v=1.13.1", "ham.js?v=1.13.1", "carvoice.js?v=1.13.1", "carread.js?v=1.13.1", "plus.js?v=1.13.1", "memo.js?v=1.13.1", "train.js?v=1.13.1", "history.js?v=1.13.1", "manifest.webmanifest", "icons/icon-192.png", "icons/apple-touch-icon.png"];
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
