// Well Done · service worker mínimo: torna a app instalável. Não guarda páginas autenticadas.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sem ligação</title><body style="font-family:system-ui;text-align:center;padding:15vh 24px"><h2>Sem ligação à internet</h2><p>Verifique a rede e tente de novo.</p>',
    { headers: { "content-type": "text/html; charset=utf-8" } })));
});
