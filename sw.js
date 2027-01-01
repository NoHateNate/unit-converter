// Bump VERSION when a cached file changes so installed copies refresh.
const VERSION = "1.3.0";
const CACHE = `unit-converter-${VERSION}`;

const SHELL = [
  "./",
  "./index.html",
  "./theme.css",
  "./theme.js",
  "./styles.css",
  "./app.js",
  "./convert.js",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./favicon.ico",
  "./logo.svg",
  "./og.png",
  "./fonts/inter-latin.woff2",
  "./fonts/OFL.txt",
  "./assets/glow-band.png",
  "./assets/glow-phone.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
].map((path) => new URL(path, self.location).href);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await Promise.all(SHELL.map((url) => putFresh(cache, url)));
      await self.skipWaiting();
    })(),
  );
});

async function putFresh(cache, url) {
  const response = await fetch(url, { cache: "reload" });
  if (!response.ok) {
    throw new Error(`Precache failed for ${url} (${response.status})`);
  }
  await cache.put(
    url,
    new Response(await response.blob(), {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    }),
  );
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(serve(event.request));
});

async function serve(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    return await fetch(request);
  } catch (error) {
    if (request.mode === "navigate") {
      const fallback = await cache.match(new URL("./index.html", self.location).href);
      if (fallback) return fallback;
    }
    throw error;
  }
}
