// Guarda el juego en el móvil para que funcione sin internet. Al publicar una versión nueva, sube este número.
const VERSION = 'chatarra-1';
const ARCHIVOS = ['./', 'estilo.css', 'datos.js', 'coche.js', 'sonido.js', 'minijuegos.js', 'carrera.js', 'juego.js', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'img/oxido.webp', 'img/mugre.webp', 'img/grasa.webp', 'letra/saira-600.woff2', 'letra/saira-700.woff2', 'letra/saira-800.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('chatarra-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
