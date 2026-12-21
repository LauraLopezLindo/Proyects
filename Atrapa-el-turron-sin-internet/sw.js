/* Guarda el juego en el móvil para poder jugar sin internet.
   IMPORTANTE: cada vez que cambies cualquier archivo del juego, sube el número de versión
   (v1 -> v2 -> v3...). Si no, los móviles seguirán con la copia antigua. */
const CACHE = 'atrapa-el-turron-v1';

const ARCHIVOS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png',
  './fonts/fredoka-latin-400-normal.woff2',
  './fonts/fredoka-latin-600-normal.woff2',
  './fonts/lilita-one-latin-400-normal.woff2'
];

/**
 * Instalación
 */
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())
  );
});

/**
 * Limpieza:
 * Cuando arranca una versión nueva, borra el caché con otro nombre, es decir, las versiones antiguas,
 * para no acumular copias. `clients.claim()` hace que tome el control de las pestañas ya abiertas.
 */
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/**
 * Atender las peticiones
 */
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((guardado) => {
      if (guardado) return guardado;
      return fetch(e.request)
        .then((res) => {
          const copia = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copia));
          return res;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
