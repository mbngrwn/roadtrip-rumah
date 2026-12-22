const CACHE_NAME = "roadtrip-rumah-v6";
const APP_SHELL_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png"
];

const EXTERNAL_CDN_URLS = [
  "https://cdn.tailwindcss.com/3.4.17",
  "https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js",
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
];

const CACHEABLE_EXTERNAL_HOSTS = new Set([
  "cdn.tailwindcss.com",
  "unpkg.com",
  "fonts.googleapis.com",
  "fonts.gstatic.com"
]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(APP_SHELL_URLS);
      await Promise.allSettled(
        EXTERNAL_CDN_URLS.map(async (url) => {
          try {
            const req = new Request(url, { mode: "no-cors" });
            const res = await fetch(req);
            if (res && (res.ok || res.type === "opaque")) {
              await cache.put(url, res);
            }
          } catch (e) {}
        })
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;

  // Navigation & same-origin app shell: Network-first with cache fallback
  // so GitHub Pages updates apply immediately when online, while staying 100% offline-ready on toll roads.
  if (isSameOrigin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(req);
          if (cached) return cached;
          if (req.mode === "navigate") {
            const fallback = await caches.match("./index.html") || await caches.match("./");
            if (fallback) return fallback;
          }
          throw new Error("Offline and not cached");
        })
    );
    return;
  }

  // Known static CDN dependencies (Tailwind, Lucide, Google Fonts): Stale-While-Revalidate
  if (CACHEABLE_EXTERNAL_HOSTS.has(url.hostname)) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        const networkPromise = fetch(req)
          .then((res) => {
            if (res && (res.ok || res.type === "opaque")) {
              cache.put(req, res.clone()).catch(() => {});
            }
            return res;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }
        const netRes = await networkPromise;
        if (netRes) return netRes;
        throw new Error("CDN offline and uncached");
      })
    );
  }
});
