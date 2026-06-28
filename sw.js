/* =============================================
   PROVISIONES SAMY — Service Worker
   Versión: 1.0
   ============================================= */

const CACHE_NAME = "samy-v1";

// Archivos que se guardan en caché para funcionar sin internet
const ARCHIVOS_CACHE = [
  "/",
  "/index.html",
  "/css/style.css",
  "/js/app.js",
  "/img/logo/logosamy.png",
  "/manifest.json"
];

// ─── INSTALACIÓN ─────────────────────────────
// Al instalar la app, guarda todos los archivos en caché
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("📦 Guardando archivos en caché...");
      return cache.addAll(ARCHIVOS_CACHE);
    })
  );
  self.skipWaiting();
});

// ─── ACTIVACIÓN ──────────────────────────────
// Al activar, elimina versiones viejas del caché
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => {
            console.log("🗑️ Eliminando caché viejo:", key);
            return caches.delete(key);
          })
      )
    )
  );
  self.clients.claim();
});

// ─── INTERCEPCIÓN DE PETICIONES ──────────────
// Estrategia: Network First (intenta internet, si falla usa caché)
self.addEventListener("fetch", (event) => {
  // Solo intercepta peticiones GET
  if (event.request.method !== "GET") return;

  // No intercepta peticiones a WhatsApp ni APIs externas
  const url = new URL(event.request.url);
  if (
    url.hostname.includes("whatsapp") ||
    url.hostname.includes("googleapis") ||
    url.hostname.includes("gstatic") ||
    url.hostname.includes("anthropic")
  ) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Si la respuesta es válida, la guarda en caché y la devuelve
        if (response && response.status === 200) {
          const copia = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, copia);
          });
        }
        return response;
      })
      .catch(() => {
        // Sin internet: sirve desde caché
        return caches.match(event.request).then((cached) => {
          if (cached) return cached;
          // Si es navegación y no hay caché, sirve el index
          if (event.request.mode === "navigate") {
            return caches.match("/index.html");
          }
        });
      })
  );
});
