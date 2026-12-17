/* ============================================================================
   sw.js — خطة ٩٠ يوم · الأوفلاين
   نفس اسم الملف القديم (sw.js) عشان يستبدله عند التسجيل، ونفس الـscope: './'
   ----------------------------------------------------------------------------
   بيخزّن: index.html (وفيه كل صور الفصول والخطوط والـCSS جوّاه كـdata URI،
   وكمان نص المصحف كامل وخط المصحف)، وadhan.m4a. مفيش أي تدخّل في طلبات Supabase (rest / auth / storage / realtime)
   ولا في أي طلب خارج الدومين: الطلبات دي بتروح للشبكة زي ما هي، ومبتتخزنش أبدًا.
   ========================================================================== */
'use strict';

var VERSION = 'plan90-v19-2026-12-16-purpose-strip';
var CORE = [
  './',
  './index.html',
  './plan90-workout.css',
  './plan90-workout.js',
  './privacy.html',
  './adhan.m4a',
  './audio/signature.m4a',
  './audio/dhikr.m4a',
  './audio/challenge.m4a',
  './audio/reminder.m4a',
  './audio/achievement.m4a',
  /* نص المصحف وخط أميري بقوا جوّه index.html نفسه (data URI + بلوك #mqText)،
     فمش محتاجين نحمّلهم هنا تاني — المصحف بيفتح أوفلاين من غير أي ملف إضافي. */
  /* شريط صور الغرض في أول شاشة الدخول */
  './img/purpose-1.webp',
  './img/purpose-2.webp',
  './img/purpose-3.webp',
  './img/purpose-4.webp',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png'
];
/* فصول السيرة: بتتحمّل عند الطلب، وبتتخزّن هنا في الخلفية عشان القراءة أوفلاين تفضل شغالة */
var SIRA = [];
for (var si = 1; si <= 90; si++) SIRA.push('./data/sira/' + si + '.json');
/* صور تمارين قسم التمرين — بتتحمّل مع التثبيت عشان القسم يشتغل أوفلاين */
var WOPIC = [
  './workout/chest-beg-1-wall_pushup.webp',
  './workout/chest-beg-2-knee_pushup.webp',
  './workout/chest-beg-3-incline.webp',
  './workout/chest-beg-4-wide_pushup.webp',
  './workout/chest-beg-5-palm_press.webp',
  './workout/chest-mid-1-pushup.webp',
  './workout/chest-mid-2-wide_pushup.webp',
  './workout/chest-mid-3-pushup.webp',
  './workout/chest-mid-4-pushup.webp',
  './workout/chest-mid-5-floor_fly.webp',
  './workout/chest-adv-1-pushup.webp',
  './workout/chest-adv-2-pushup.webp',
  './workout/chest-adv-3-wide_pushup.webp',
  './workout/chest-adv-4-pushup.webp',
  './workout/chest-adv-5-plank_updown.webp',
  './workout/abs-beg-1-crunch.webp',
  './workout/abs-beg-2-leg_raise.webp',
  './workout/abs-beg-3-dead_bug.webp',
  './workout/abs-beg-4-plank.webp',
  './workout/abs-beg-5-heel_tap.webp',
  './workout/abs-mid-1-situp.webp',
  './workout/abs-mid-2-bicycle.webp',
  './workout/abs-mid-3-leg_raise.webp',
  './workout/abs-mid-4-plank.webp',
  './workout/abs-mid-5-side_plank.webp',
  './workout/abs-adv-1-vup.webp',
  './workout/abs-adv-2-russian_twist.webp',
  './workout/abs-adv-3-hollow.webp',
  './workout/abs-adv-4-side_plank.webp',
  './workout/abs-adv-5-hollow.webp',
  './workout/back-beg-1-superman.webp',
  './workout/back-beg-2-bird_dog.webp',
  './workout/back-beg-3-wall_pushup.webp',
  './workout/back-beg-4-superman.webp',
  './workout/back-beg-5-superman.webp',
  './workout/back-mid-1-superman.webp',
  './workout/back-mid-2-bird_dog.webp',
  './workout/back-mid-3-superman.webp',
  './workout/back-mid-4-superman.webp',
  './workout/back-mid-5-reverse_plank.webp',
  './workout/back-adv-1-superman.webp',
  './workout/back-adv-2-bird_dog.webp',
  './workout/back-adv-3-superman.webp',
  './workout/back-adv-4-reverse_plank.webp',
  './workout/back-adv-5-superman.webp',
  './workout/legs-beg-1-squat.webp',
  './workout/legs-beg-2-calf.webp',
  './workout/legs-beg-3-bridge.webp',
  './workout/legs-beg-4-wall_sit.webp',
  './workout/legs-beg-5-lunge.webp',
  './workout/legs-mid-1-squat.webp',
  './workout/legs-mid-2-lunge.webp',
  './workout/legs-mid-3-bridge.webp',
  './workout/legs-mid-4-wall_sit.webp',
  './workout/legs-mid-5-step_up.webp',
  './workout/legs-adv-1-jump_squat.webp',
  './workout/legs-adv-2-jump_squat.webp',
  './workout/legs-adv-3-squat.webp',
  './workout/legs-adv-4-squat.webp',
  './workout/legs-adv-5-squat.webp',
  './workout/arms-beg-1-arm_circle.webp',
  './workout/arms-beg-2-wall_pushup.webp',
  './workout/arms-beg-3-dip.webp',
  './workout/arms-beg-4-palm_press.webp',
  './workout/arms-beg-5-plank.webp',
  './workout/arms-mid-1-dip.webp',
  './workout/arms-mid-2-knee_pushup.webp',
  './workout/arms-mid-3-pike.webp',
  './workout/arms-mid-4-plank_updown.webp',
  './workout/arms-mid-5-arm_circle.webp',
  './workout/arms-adv-1-dip.webp',
  './workout/arms-adv-2-pike.webp',
  './workout/arms-adv-3-plank_updown.webp',
  './workout/arms-adv-4-dip.webp',
  './workout/arms-adv-5-pike.webp',
  './workout/full-beg-1-jack.webp',
  './workout/full-beg-2-bear.webp',
  './workout/full-beg-3-squat.webp',
  './workout/full-beg-4-climber.webp',
  './workout/full-beg-5-burpee.webp',
  './workout/full-mid-1-jack.webp',
  './workout/full-mid-2-burpee.webp',
  './workout/full-mid-3-climber.webp',
  './workout/full-mid-4-bear.webp',
  './workout/full-mid-5-burpee.webp',
  './workout/full-adv-1-burpee.webp',
  './workout/full-adv-2-jack.webp',
  './workout/full-adv-3-climber.webp',
  './workout/full-adv-4-bear.webp',
  './workout/full-adv-5-jump_squat.webp'
];
var PRE = CORE.concat(SIRA, WOPIC);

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
