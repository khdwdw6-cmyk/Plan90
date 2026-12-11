/* ============================================================================
   sw.js — خطة ٩٠ يوم · الأوفلاين
   نفس اسم الملف القديم (sw.js) عشان يستبدله عند التسجيل، ونفس الـscope: './'
   ----------------------------------------------------------------------------
   بيخزّن: index.html (وفيه كل صور الفصول والخطوط والـCSS جوّاه كـdata URI)،
   وadhan.m4a. مفيش أي تدخّل في طلبات Supabase (rest / auth / storage / realtime)
   ولا في أي طلب خارج الدومين: الطلبات دي بتروح للشبكة زي ما هي، ومبتتخزنش أبدًا.
   ========================================================================== */
'use strict';

var VERSION = 'plan90-v6-2026-12-11x';
var CORE = [
  './',
  './index.html',
  './privacy.html',
  './adhan.m4a',
  './audio/signature.m4a',
  './audio/dhikr.m4a',
  './audio/challenge.m4a',
  './audio/reminder.m4a',
  './audio/achievement.m4a',
  './quran/tanzil-uthmani.txt',
  './quran/AmiriQuran.ttf',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png'
];
/* فصول السيرة: بتتحمّل عند الطلب، وبتتخزّن هنا في الخلفية عشان القراءة أوفلاين تفضل شغالة */
var SIRA = [];
for (var si = 1; si <= 90; si++) SIRA.push('./data/sira/' + si + '.json');
var PRE = CORE.concat(SIRA);

/* تسجيل التثبيت: كل ملف لوحده، ولو واحد فشل الباقي بيكمّل */
self.addEventListener('install', function (e) {
  e.waitUntil((function () {
    return caches.open(VERSION).then(function (c) {
      return Promise.all(PRE.map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () { /* مش موجود؟ عادي */ });
      }));
    }).then(function () { return self.skipWaiting(); });
  })());
});

self.addEventListener('activate', function (e) {
  e.waitUntil((function () {
    return caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === VERSION ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); });
  })());
});

/* ---------- مساعدات ---------- */
function isApi(url) {
  // Supabase وأي API: ممنوع نلمسه
  if (/supabase\.(co|in|net)$/i.test(url.hostname)) return true;
  if (/\/rest\/v1\/|\/auth\/v1\/|\/storage\/v1\/|\/realtime\/v1\/|\/functions\/v1\//.test(url.pathname)) return true;
  if (/^\/(api|rpc)\//.test(url.pathname)) return true;
  return false;
}

function cachePut(req, res) {
  if (!res || !res.ok || res.type === 'opaque') return res;
  var copy = res.clone();
  caches.open(VERSION).then(function (c) { c.put(req, copy); }).catch(function () {});
  return res;
}

/* الصفحة: الشبكة الأول، ولو مفيش نت نرجّع النسخة المخزنة — ومفيش صفحة أوفلاين
   بتمنع الدخول، الصفحة نفسها هي اللي بتفتح وبتقول إنها للقراءة بس. */
function networkFirst(req) {
  return fetch(req).then(function (res) {
    cachePut(req, res);
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return caches.match('./index.html').then(function (idx) {
        if (idx) return idx;
        return caches.match('./');
      });
    }).then(function (r) {
      return r || new Response('', { status: 504, statusText: 'offline' });
    });
  });
}

/* الأصول: من الكاش فورًا وبعدين تحديث في الخلفية */
function cacheFirst(req) {
  return caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) { return cachePut(req, res); })
      .catch(function () { return hit; });
    return hit || net;
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;                 // أي POST/PATCH بيروح للشبكة

  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;  // خارج الدومين: ممنوع التدخّل
  if (isApi(url)) return;                           // Supabase: ممنوع التدخّل
  if (url.pathname.slice(-6) === '/sw.js') return;  // ملف الـSW نفسه

  if (req.mode === 'navigate') { e.respondWith(networkFirst(req)); return; }
  e.respondWith(cacheFirst(req));
});

/* ---------- إشعارات الموبايل (push) ---------- */
/* كل مسار لازم ينتهي بإشعار ظاهر: iOS بيرفض الـpush لو مفيش إشعار،
   ومفيش أي سبب يخلّي رسالة توصل وتختفي. */
var PUSH_FALLBACK = 'افتح الخطة وشوف مهام النهاردة.';
self.addEventListener('push', function (e) {
  var data = {};
  try { data = e.data ? e.data.json() : {}; } catch (err) {
    try { data = { body: e.data ? e.data.text() : '' }; } catch (e2) { data = {}; }
  }
  if (!data || typeof data !== 'object') data = {};
  var title = data.title || 'خطة ٩٠ يوم';
  var body = String(data.body || '').trim() || PUSH_FALLBACK;
  var opts = {
    body: body,
    icon: data.icon || './icon-192.png',
    badge: data.badge || './icon-192.png',
    dir: 'rtl',
    lang: 'ar',
    tag: data.tag || 'plan90-push',
    data: { url: data.url || './' }
  };
  e.waitUntil(self.registration.showNotification(title, opts).catch(function () {
    return self.registration.showNotification('خطة ٩٠ يوم', {
      body: body, dir: 'rtl', lang: 'ar', data: { url: './' }
    });
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var target = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (c.url.indexOf(self.registration.scope) === 0 && 'focus' in c) {
        if (target && c.url !== target && c.navigate) {
          return c.navigate(target).then(function (w) { return (w && w.focus) ? w.focus() : null; }).catch(function () { return c.focus(); });
        }
        return c.focus();
      }
    }
    if (clients.openWindow) return clients.openWindow(target);
  }));
});
