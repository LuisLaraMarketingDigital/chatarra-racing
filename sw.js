// Guarda el juego en el móvil para que funcione sin internet. Al publicar una versión nueva, sube este número.
const VERSION = 'chatarra-3';
importScripts('formas.js');
const E = ['garaje', 'taller', 'desguace', 'calle', 'calle-b', 'cuadro', 'mesa', 'rueda', 'tubos', 'motor', 'borriqueta', 'buje', 'subasta', 'duelo', 'grua', ...['v16', 'turbo', 'seis', 'boxer', 'vr', 'moderno'].map(x => 'm_' + x), ...['rafa', 'puri', 'nico', 'marques', 'trini', 'kike', 'luna', 'fermin'].map(x => 'p_' + x)], F = Object.values(FORMAS);
const ARCHIVOS = ['./', 'estilo.css', 'datos.js', 'mezclas.js', 'formas.js', 'coche.js', 'sonido.js', 'minijuegos.js', 'carrera.js', 'juego.js', 'nuevas.js', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png', 'letra/saira-600.woff2', 'letra/saira-700.woff2', 'letra/saira-800.woff2',
  ...E.map(e => `img/e/${e}.webp`), ...Object.keys(FORMAS).flatMap(m => [`img/c/${m}-a.webp`, `img/c/${m}-d.webp`]), ...new Set(F.map(f => `img/ll/${f.ll}.webp`))];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('chatarra-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
