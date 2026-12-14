/* Sehat Sahara AI service worker: offline fallback and cached static assets.
   Never caches API calls, chats or form posts. */
const V = "ss-v1";
const OFFLINE = "/offline.html";
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll([OFFLINE, "/icon.svg"])).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then(res => { const copy = res.clone(); caches.open(V).then(c => c.put(r, copy)); return res; })
      .catch(() => caches.match(r).then(m => m || caches.match(OFFLINE))));
    return;
  }
  if (u.pathname.startsWith("/_next/static/") || /\.(woff2|png|jpg|svg)$/.test(u.pathname)) {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(r, copy)); } return res; })));
  }
});
