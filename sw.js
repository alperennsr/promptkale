/* İnternet varsa her zaman güncel sürüm, yoksa en son inen sürüm açılır */
const AD = 'promptkale-1', DOSYA = ['./', 'stil.css', 'cizim.js', 'oyun.js', 'lab.js', 'manifest.webmanifest', 'gorsel/ikon-192.png', ...['a0', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2', 'sozluk', 'sahne', 'mulakat'].map(f => 'ders/' + f + '.js')];
addEventListener('install', e => e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYA)).then(() => skipWaiting())));
/* Aynı alan adındaki başka sitelerin önbelleğine dokunma */
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('promptkale-') && x !== AD).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url), yazi = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !yazi)) return;
  e.respondWith((async () => {
    const c = await caches.open(AD);
    if (yazi) { const v = await c.match(e.request); if (v) return v; }
    try { const r = await fetch(e.request); if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }
    catch (hata) { const v = await c.match(e.request, {ignoreSearch: true}) || (e.request.mode === 'navigate' && await c.match('./')); if (v) return v; throw hata; }
  })());
});
