const CACHE_NAME = 'om-hashem-v2';
const ASSETS = [
  './',
  './index.html',
  './app.js',
  './manifest.json',
  './ad-banner.png.png',
  './food.jpg.png',
  './photo om hashem.jpg.png',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap'
];

// تثبيت ملفات التطبيق في ذاكرة الهاتف
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

// مسح النسخ القديمة عند التحديث
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      }));
    })
  );
});

// جلب البيانات من الذاكرة لو مفيش نت
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
