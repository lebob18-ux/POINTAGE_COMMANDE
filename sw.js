// Garde la page et les vignettes déjà vues pour le mode hors ligne
const CACHE = "recherche-v1";
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.add("mobile.html")).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const url = e.request.url;
  if (e.request.method !== "GET" || url.includes("/rest/") || url.includes("/auth/")) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const garde = await c.match(e.request);
    if (garde && url.endsWith(".jpg")) return garde;
    try {
      const r = await fetch(e.request);
      if (r.ok || r.type === "opaque") c.put(e.request, r.clone());
      return r;
    } catch (err) { return garde || Response.error(); }
  }));
});
