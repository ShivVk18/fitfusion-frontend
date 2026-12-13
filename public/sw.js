/* FitFusion service worker: offline page, app files, and the voice engine's runtime. */
const VERSION = "v1";
const PAGES = `fitfusion-pages-${VERSION}`;
const ASSETS = `fitfusion-assets-${VERSION}`;
const OFFLINE = "/offline";

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const response = await fetch(OFFLINE, { cache: "reload" });
      const html = await response.clone().text();
      await (await caches.open(PAGES)).put(OFFLINE, response);
      // The offline page needs its own scripts and styles to work without a network.
      const files = [...new Set(html.match(/\/_next\/static\/[^"'\\\s)]+/g) ?? [])];
      const assets = await caches.open(ASSETS);
      await Promise.allSettled(files.map((file) => assets.add(file)));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keep = [PAGES, ASSETS];
      const names = await caches.keys();
      // Other caches belong to the voice model. Leave those alone.
      await Promise.all(
        names
          .filter((name) => name.startsWith("fitfusion-") && !keep.includes(name))
          .map((name) => caches.delete(name))
      );
      await self.clients.claim();
    })()
  );
});

async function cacheFirst(request) {
  const cache = await caches.open(ASSETS);
  const saved = await cache.match(request);
  if (saved) return saved;
  const response = await fetch(request);
  if (response.ok) await cache.put(request, response.clone());
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);

  if (url.origin === self.location.origin) {
    // Signed-in pages are never stored, so a shared phone cannot leak them.
    if (request.mode === "navigate") {
      event.respondWith(
        fetch(request).catch(async () => (await caches.match(OFFLINE)) ?? Response.error())
      );
    } else if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
      event.respondWith(cacheFirst(request));
    }
    return;
  }

  // The version is in the URL, so this file never changes. The model itself is
  // cached by transformers.js.
  if (url.hostname === "cdn.jsdelivr.net" && url.pathname.includes("/@huggingface/transformers@")) {
    event.respondWith(cacheFirst(request));
  }
});
