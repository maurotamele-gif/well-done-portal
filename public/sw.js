// Well Done · Portal — service worker: torna a app instalável e abre a página inicial sem internet.
const C = "wd-portal-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== C) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(C);
    try {
      const res = await fetch(r);
      if (res.ok && !res.redirected) cache.put(r, res.clone());
      return res;
    } catch (_) {
      return (await cache.match(r)) || (r.mode === "navigate" ? await cache.match("/") : undefined) || Response.error();
    }
  })());
});
