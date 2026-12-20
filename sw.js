const CACHE = 'fik-pwa-v1';
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png",
  "./img/image2.png",
  "./img/image3.png",
  "./img/image4.png",
  "./img/image9.png",
  "./img/image10.png",
  "./img/image11.png",
  "./img/image12.png",
  "./img/image13.png",
  "./img/image14.png",
  "./img/image15.png",
  "./img/image16.png",
  "./img/image17.png",
  "./img/image18.png",
  "./img/image19.png",
  "./img/image20.png",
  "./img/image21.png",
  "./img/image22.png",
  "./img/image23.png",
  "./img/image24.png",
  "./img/image25.png",
  "./img/image26.png",
  "./img/image27.png",
  "./img/image28.png",
  "./img/image29.png",
  "./img/image30.png"
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const isDoc = e.request.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  if (isDoc) {
    e.respondWith(
      fetch(e.request)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then(r => r || caches.match(e.request)))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      });
    })
  );
});
