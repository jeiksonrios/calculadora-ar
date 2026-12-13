// Cache offline do app. Mudou algum arquivo: aumente o número da VERSAO e publique de novo.
const VERSAO = 'carga-termica-v5';
const ARQUIVOS = ['./', 'index.html', 'calculadora-ar-condicionado.html', 'manifest.webmanifest',
  'icone-192.png', 'icone-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO)
    .then(c => c.addAll(ARQUIVOS.map(a => new Request(a, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(nomes => Promise.all(nomes.filter(n => n.startsWith('carga-termica-') && n !== VERSAO).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// Responde do cache (abre na hora, com ou sem internet)
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSAO)
    .then(c => c.match(e.request, {ignoreSearch: true}))
    .then(r => r || fetch(e.request)));
});
