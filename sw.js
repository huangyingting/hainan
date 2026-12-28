const VERSION = 'hainan-trip-v29-macau-shuttle-tour';
const SHELL = [
  './', './index.html', './manifest.webmanifest',
  './assets/css/styles.css', './assets/js/trip-data.js', './assets/js/app.js', './assets/js/app-updater.js',
  './assets/images/coast.svg', './assets/js/route-stops.js', './assets/js/route-map.js',
  './assets/icons/icon.svg', './assets/icons/icon-192.png', './assets/icons/icon-512.png',
  './assets/vendor/leaflet/leaflet.js', './assets/vendor/leaflet/leaflet.css',
  './assets/vendor/leaflet/images/layers.png', './assets/vendor/leaflet/images/layers-2x.png',
  './assets/vendor/leaflet/images/marker-icon.png', './assets/vendor/leaflet/images/marker-icon-2x.png',
  './assets/vendor/leaflet/images/marker-shadow.png',
  './assets/images/scenic-maps/daxiaodongtian.jpg', './assets/images/scenic-maps/nanshan.jpg',
  './assets/images/scenic-maps/volcano.jpg', './assets/images/scenic-maps/hainan-museum.jpg',
  ...Array.from({ length: 24 }, (_, i) => `./assets/images/daily-maps/day-${String(i + 1).padStart(2, '0')}.png`)
];
const TILE_CACHE = 'hainan-tiles-v1';
const TILE_LIMIT = 800;

function scopeUrl(path) {
  return new URL(path, self.registration.scope).href;
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== TILE_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function trimTiles() {
  const cache = await caches.open(TILE_CACHE);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - TILE_LIMIT; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 原图也可能作为导航请求打开，必须返回图片而不是离线网页。
  if (url.origin === self.location.origin && /\/assets\/images\/(?:scenic|daily)-maps\//.test(url.pathname)) {
    event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
    return;
  }

  // 页面本身：优先联网拿最新版，没网时用缓存（兼容 GitHub Pages 子路径及查询参数）
  const indexUrl = scopeUrl('./index.html');
  const rootUrl = scopeUrl('./');
  const cleanHref = url.origin + url.pathname;
  if (req.mode === 'navigate' || cleanHref === indexUrl || cleanHref === rootUrl) {
    event.respondWith(
      fetch(req).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(c => c.put(indexUrl, copy));
        }
        return res;
      }).catch(() => caches.match(indexUrl).then(hit => hit || caches.match(rootUrl)))
    );
    return;
  }

  // 高德地图瓦片：先用缓存，看过的区域没网也能显示
  if (url.hostname.endsWith('autonavi.com')) {
    event.respondWith(
      caches.open(TILE_CACHE).then(async cache => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok || res.type === 'opaque') { cache.put(req, res.clone()); trimTiles(); }
        return res;
      })
    );
    return;
  }

  // 地图库、字体和图标：先用缓存，后台更新
  if (url.origin === self.location.origin || /unpkg\.com|fonts\.(googleapis|gstatic)\.com/.test(url.hostname)) {
    event.respondWith(
      caches.open(VERSION).then(async cache => {
        const hit = await cache.match(req);
        const net = fetch(req).then(res => {
          if (res.ok || res.type === 'opaque') cache.put(req, res.clone());
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
  }
});
