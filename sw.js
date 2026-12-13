/* Lightweight service worker: installable PWA, no caching.
   All requests (including Supabase API/Storage/Auth) go straight to the network,
   so data is always live. Only page navigations get a tiny offline fallback. */
const VERSION = 'khutwa-sw-v1';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  // Only handle same-origin page navigations; everything else (Supabase, fonts,
  // CDN scripts, images, POST/PUT...) is left to the browser untouched.
  if (req.mode !== 'navigate') return;
  event.respondWith(
    fetch(req).catch(() => new Response(
      '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>لا يوجد اتصال</title></head>' +
      '<body style="font-family:system-ui,sans-serif;text-align:center;padding:4rem 1rem;background:#FAF9F6;color:#1f2a2e">' +
      '<h2>لا يوجد اتصال بالإنترنت</h2><p>تحقق من الاتصال ثم أعد المحاولة.</p>' +
      '<button onclick="location.reload()" style="padding:.7rem 1.4rem;border:0;border-radius:10px;background:#0F4C5C;color:#fff;font-size:1rem">إعادة المحاولة</button>' +
      '</body></html>',
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    ))
  );
});
