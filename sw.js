// ARGO POS - Service Worker (offline-first untuk petani dengan sinyal lemah)
// Naikkan angka versi ini setiap kali daftar file / strategi di bawah berubah.
const CACHE_NAME = 'argo-pos-v12';

// File milik aplikasi sendiri
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

// Pustaka dari CDN yang dipakai index.html. Dimuat sekali saat online, lalu dipakai terus saat offline.
const CDN_PRECACHE = [
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/@phosphor-icons/web',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap'
];
const CDN_HOSTS = [
  'cdn.tailwindcss.com',
  'unpkg.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com'
];

// Server lisensi / katalog (Google Apps Script): jangan pernah di-cache
function isServerCall(url) {
  return url.hostname.endsWith('script.google.com') || url.hostname.endsWith('googleusercontent.com');
}

function isCdn(url) {
  return CDN_HOSTS.some((h) => url.hostname === h || url.hostname.endsWith('.' + h));
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(CORE_ASSETS.map((u) => cache.add(u)));
      // 'no-cors' = sama seperti cara tag <script>/<link> memuatnya, jadi tampilan online tidak berubah
      await Promise.allSettled(
        CDN_PRECACHE.map((u) => fetch(u, { mode: 'no-cors' }).then((res) => cache.put(u, res)))
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

// Ambil dari jaringan, tapi menyerah setelah beberapa detik (sinyal lemah) agar tidak menggantung
function fetchWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(req).then(
      (res) => { clearTimeout(timer); resolve(res); },
      (err) => { clearTimeout(timer); reject(err); }
    );
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (isServerCall(url)) return;

  // 1) Halaman utama (termasuk link katalog ?view=katalog&...): jaringan dulu, cadangan dari cache
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const res = await fetchWithTimeout(req, 4000);
        if (res && res.ok && res.type === 'basic') {
          cache.put('./index.html', res.clone());
        }
        return res;
      } catch (e) {
        return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }

  // 2) CDN dan file aplikasi: cache dulu (cepat dan tetap jalan offline), isi dari jaringan bila belum ada
  if (isCdn(url) || url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);
      if (cached) {
        // Perbarui diam-diam di belakang layar untuk file milik sendiri (bukan CDN)
        if (url.origin === self.location.origin) {
          fetch(req).then((res) => { if (res && res.ok && res.type === 'basic') cache.put(req, res); }).catch(() => {});
        }
        return cached;
      }
      try {
        const res = await fetch(req);
        // 'opaque' (status tidak terbaca) hanya disimpan untuk CDN yang dikenal dan hanya jika belum ada isinya
        if (res && (res.ok || (res.type === 'opaque' && isCdn(url)))) {
          cache.put(req, res.clone());
        }
        return res;
      } catch (e) {
        return Response.error();
      }
    })());
  }
});
