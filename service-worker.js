const CACHE_NAME = "mi-app-offline-v1";
const RUTAS_A_CACHEAR = [
  "/",
  "/index.html",
  "/login.html",
   "/home.html",  
  "/style.css",
  "/script.js",
];

// Instalar y cachear los archivos
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(RUTAS_A_CACHEAR);
    })
  );
});

// Servir desde caché sin conexión
self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((respuesta) => {
      return respuesta || fetch(e.request);
    })
  );
});
