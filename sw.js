const CACHE_NAME = 'om-hashem-v8';
const LOCAL = ['./', './index.html', './app.js', './upgrade.js', './upgrade.css', './theme.js', './theme.css', './depth.css', './depth.js', './manifest.json',
  './food.jpg.png', './photo om hashem.jpg.png', './ad-banner.png.png'];
const TAILWIND = 'https://cdn.tailwindcss.com/';

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => Promise.all([
    ...LOCAL.map((url) => c.add(url).catch(() => {})),
    fetch(TAILWIND, { mode: 'no-cors' }).then((res) => c.put(TAILWIND, res)).catch(() => {})
  ])));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function fromNetwork(request) {
  return fetch(request).then((res) => {
    if (res.ok || res.type === 'opaque') {
      const copy = res.clone();
      caches.open(CACHE_NAME).then((c) => c.put(request, copy));
    }
    return res;
  });
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === self.location.origin) {
    // ملفات الموقع: النت الأول، ولو مفيش نت من المحفوظ
    e.respondWith(fromNetwork(e.request).catch(() => caches.match(e.request, { ignoreSearch: true })));
  } else if (/tailwindcss\.com|fonts\.(googleapis|gstatic)\.com/.test(url.host)) {
    // التنسيقات والخطوط: من المحفوظ الأول
    e.respondWith(caches.match(e.request).then((hit) => hit || fromNetwork(e.request)));
  }
});
