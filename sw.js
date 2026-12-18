// Guarda o hinário no aparelho para funcionar sem internet.
// Ao alterar qualquer arquivo, mude a versão abaixo.
const CACHE = 'salmos-e-hinos-v10';
const ARQUIVOS = [
  './', 'index.html', 'hinos.json', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png',
  'fonts/atkinson-hyperlegible-latin-400-normal.woff2', 'fonts/atkinson-hyperlegible-latin-700-normal.woff2',
  ...['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'].map((n) => `imagens/amem-${n}.png`),
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS.map((a) => new Request(a, { cache: 'reload' })))));
});

// A página manda esta mensagem quando a pessoa toca em "Nova versão disponível"
self.addEventListener('message', (e) => {
  if (e.data === 'atualizar') self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('salmos-e-hinos-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }).then((salvo) => salvo || fetch(e.request)),
  );
});
