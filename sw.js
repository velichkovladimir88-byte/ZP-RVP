// Service worker: офлайн-режим для обох додатків
const V = 'zp-v1';
const SHELL = ['./', 'index.html', 'commander.html', 'firebase-config.js', 'manifest.json', 'manifest-commander.json',
  'icons/icon-soldier-192.png', 'icons/icon-soldier-512.png', 'icons/icon-commander-192.png', 'icons/icon-commander-512.png'];
const CDN = ['cdn.tailwindcss.com', 'cdnjs.cloudflare.com', 'www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const same = u.origin === location.origin;
  if (!same && !CDN.includes(u.hostname)) return; // Firebase API не кешуємо
  if (same) { // свої файли: спочатку мережа, потім кеш
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
  } else { // бібліотеки CDN: кеш + оновлення у фоні
    e.respondWith(caches.match(r).then(m => {
      const net = fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; }).catch(() => m);
      return m || net;
    }));
  }
});
