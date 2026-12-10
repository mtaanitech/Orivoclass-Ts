// Orivoclass TS service worker: lets the app open quickly and be installed.
// Live data (live.json, videos.json, ads.json) is always fetched fresh, never cached.
const CACHE = "orivoclass-ts-v1";
const SHELL = ["./", "./orivoclass-ts-index.html", "./orivoclass-ts-admin.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Never cache live data or the YouTube/Firebase/API calls
  const fresh = /\/(live|videos|ads|owner|categories|assistant_control)\.json$/.test(url.pathname) || url.hostname !== location.hostname;
  if (fresh) return; // go straight to the network
  // App pages: network first, fall back to the cached copy when offline
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match("./orivoclass-ts-index.html")))
  );
});
