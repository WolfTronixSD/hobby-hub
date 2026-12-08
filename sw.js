// Wolfie's Hobby Hub service worker: keeps the site usable with a weak signal.
// Pages and news.json: network first, fall back to the saved copy.
// Versioned files (?v=) and icons: saved copy first.
const CACHE = "hobby-hub-2.65.0";
// Everything the hub needs to open with no signal, saved at install time (not only after a second visit)
const V = CACHE.slice("hobby-hub-".length);
const PRECACHE = ["./", "manifest.webmanifest", "logo.svg", "icons/icon-192.png", "news.json",
  ...["styles.css", "version.js", "data.js", "apps.js", "app.js"].map((f) => `${f}?v=${V}`)];
const HUB_PATH = new URL("./", self.registration.scope).pathname;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      // Only the hub's own old caches: WRadio, Superlearning, Dit Dah Dojo and the other apps on this
      // github.io site share the same cache storage, and deleting theirs broke their offline mode.
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("hobby-hub-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const networkFirst = async (req, key = req) => {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req, { cache: "no-cache" });
    if (res.ok) cache.put(key, res.clone());
    return res;
  } catch {
    return (await cache.match(key, { ignoreSearch: req.mode === "navigate" })) || Response.error();
  }
};

const cacheFirst = async (req) => {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
};

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Super Checkup, Skat, Doppelkopf, Superlearning, Stepper Lab and Plane Pointer are their own pages; leave them to the network so it never replaces the hub's saved copy
  if (["/checkup/", "/skat/", "/doko/", "/stepper-lab/", "/plane-pointer/", "/esp32-audio-lab/", "/superlearn/", "/cookmaster/", "/morse/"].some((p) => url.pathname.includes(p))) return;
  if (req.mode === "navigate") {
    // Only the hub's own page is saved as "./". Any other page in this folder (a new app, a redirect)
    // goes straight to the network, so it can never overwrite the hub's offline copy.
    if (url.pathname !== HUB_PATH && url.pathname !== HUB_PATH + "index.html") return;
    e.respondWith(networkFirst(req, "./"));
  }
  else if (url.pathname.endsWith("/news.json")) e.respondWith(networkFirst(req));
  else e.respondWith(cacheFirst(req));
});
