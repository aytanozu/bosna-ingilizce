/* Sayfayi internetsiz acar: once ag, olmazsa son kaydedilen kopya. */
const CACHE = 'bosna-ingilizce-v1';
const PAGE = './';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add(new Request(PAGE, {cache:'reload'}))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if(e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then(r => {
    if(r.ok){ const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(PAGE, copy))); }
    return r;
  }).catch(() => caches.match(PAGE)));
});
