/* Bütün dersleri, sınavları ve sayfaları gerçek tarayıcıda baştan sona gezen robot.
   node test/robot.js          hepsi (Chrome'u kendisi arar, başka yerdeyse CHROME=yol ver)
   node test/robot.js sayfa    yalnız adı böyle başlayan işler: sayfa, ders-0, ders-2, ders-4
   Her dersi çözerken rastgele geri gider, yarıda çıkıp döner ve bazı soruları bilerek yanlış yapar. */
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), {execFile} = require('child_process');
const kok = path.join(__dirname, '..'), oku = f => fs.readFileSync(path.join(kok, f));
const TUR = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json'};

/* Sayfanın içinde çalışan kısım */
const ROBOT = function () {
  const hata = [], q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)], sans = p => Math.random() < p, h = m => { if (hata.length < 40) hata.push(m); };
  addEventListener('error', e => h('JS ' + e.message)); addEventListener('unhandledrejection', e => h('P ' + e.reason));
  const [mod, a, b] = location.search.slice(1).split('-'), say = {kart: 0, geri: 0, donus: 0, yanlis: 0, sayfa: 0, terim: 0};
  const gercekGeri = History.prototype.back; history.back = () => {};
  const temiz = s => s.replace(/\^([^^]+)\^/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1'), tasma = (el, ad) => { if (el.scrollWidth <= el.clientWidth + 1) return; const s = el.getBoundingClientRect().left + el.clientWidth + 1, k = [...el.querySelectorAll('*')].filter(x => !x.closest('svg,pre,nav,.kaydir') && x.getBoundingClientRect().right > s).map(x => x.tagName + '.' + x.className + ' ' + x.textContent.slice(0, 30)); h(ad + ' yana taşıyor ' + el.scrollWidth + '>' + el.clientWidth + ' ' + k.slice(-2).join(' | ')); };
  function cevapla(k, iyi) {
    const al = x => k.x.filter(s => s.startsWith(x)).map(s => s.slice(x.length));
    if (k.t === '?') { const m = temiz(al(iyi ? '+ ' : '- ')[0]); qa('.sec button').find(b => b.textContent === m).click(); q('#kon').click(); }
    if (k.t === 'D' || k.t === 'Y') { qa('.sec button')[(k.t === 'D') === iyi ? 0 : 1].click(); q('#kon').click(); }
    if (k.t === 'H') { const s = k.x.filter(s => /^[.*]( |$)/.test(s)); qa('.kod button')[s.findIndex(x => (x[0] === '*') === iyi)].click(); q('#kon').click(); }
    if (k.t === 'K') { q('#yazi').value = iyi ? al('$ ')[0].split(' || ').at(-1) : 'zzz'; q('#yazi').oninput(); q('#kon').click(); }
    if (k.t === 'S') { const n = al('> ').map((_, i) => i); (iyi ? n : n.reverse()).forEach(i => q('.havuz [data-a="' + i + '"]').click()); q('#kon').click(); }
    if (k.t === 'M') { const c = k.x.filter(s => s.includes(' :: ')).map(s => s.split(' :: ')); if (!iyi) for (let n = 0; n < 2; n++) { q('[data-l="0"]').click(); qa('[data-r]').find(b => b.dataset.r !== c[0][1]).click(); } c.forEach((x, i) => { q('[data-l="' + i + '"]').click(); qa('[data-r]').find(b => !b.disabled && b.dataset.r === x[1]).click(); }); }
  }
  function tur(ad, ders, hepYanlis) {
    let g = 0; const yanlisOlan = new Set();
    while (T.R && T.R.p < T.R.ids.length) {
      if (++g > 1500) return h(ad + ' takıldı ' + T.R.p);
      const R = T.R, id = R.ids[R.p], k = T.KART[id], p = R.p, d = q('.dic'); tasma(d, id); tasma(q('.dalt'), id + ' alt');
      if (/undefined|NaN|\[object/.test(d.textContent)) h(id + ' tanımsız metin');
      if (ders && p === R.en && p > 0 && sans(.12)) {
        say.geri++; q('#ge').click(); const q1 = T.R.p; if (q1 < p && 'DYMSKH?'.includes(T.KART[T.R.ids[q1]].t)) h(id + ' geri gidince soruya düştü');
        if (sans(.4) && q('#ge')) q('#ge').click(); let n = 0; while (T.R.p < T.R.en && n++ < 60) q('#ile').click(); if (T.R.p !== p) h(id + ' geri gidip dönemedi: ' + T.R.p + ' yerine ' + p); continue;
      }
      if (ders && p > 0 && sans(.08)) {
        say.donus++; const once = JSON.stringify([R.en, R.ids, R.dogru, Object.keys(R.yanlis).sort()]); T.kapat(); if (T.R || !q('#ders').hidden) h(id + ' kapanmadı'); T.dersBasla(R.c, R.i);
        const sonra = JSON.stringify([T.R.p, T.R.ids.length >= R.ids.length ? R.ids : T.R.ids, T.R.dogru, Object.keys(T.R.yanlis).sort()]);
        if (T.R.p !== R.en && !(R.en >= R.n)) h(id + ' yanlış yerden devam etti ' + T.R.p + ' / ' + R.en); if (T.R.dogru !== R.dogru) h(id + ' doğru sayısı kayboldu'); if (!q('.kaldi')) h(id + ' devam bildirimi yok'); continue;
      }
      say.kart++;
      if (k.t === 'C' || k.t === 'Z') { let n = 0; while (T.R.p === p && n++ < 14) q('#ile').click(); if (T.R.p === p) h(id + ' ilerlemedi'); continue; }
      if (k.t === '=') { const t = q('.dic .trm'); if (t) { t.click(); if (!q('.tanim')) h(id + ' tanım açılmadı'); else say.terim++; tasma(d, id + ' tanım'); } q('#ile').click(); continue; }
      const iyi = hepYanlis ? false : R.yanlis[id] || !sans(ders ? .12 : 0) ? true : false, uz = R.ids.length; if (!iyi) { say.yanlis++; yanlisOlan.add(id); }
      cevapla(k, iyi); if (!q(iyi ? '.dalt.ok' : '.dalt.bad')) h(id + (iyi ? ' doğru cevap kabul edilmedi' : ' yanlış cevap doğru sayıldı'));
      if (!iyi && ders && T.R.ids.length !== uz + 1) h(id + ' yanlış soru sona eklenmedi'); if (!iyi && T.S.kutu[id].b !== 0) h(id + ' tekrar kutusunda değil'); tasma(q('.dalt'), id + ' sonuç');
      q('#ile').click(); if (T.R && T.R.p === p) h(id + ' ilerlemedi');
    }
    if (!q('.son')) return h(ad + ' son ekranı yok'); tasma(q('.dic'), ad + ' son');
    if (ders) { const k = T.R.c + '-' + T.R.i, n = new Set(T.R.ids.filter(x => 'DYMSKH?'.includes(T.KART[x].t))).size; if (!T.S.done[k]) h(ad + ' bitti sayılmadı'); if (T.S.yarim[k]?.o) h(ad + ' yarım kaldı görünüyor'); if (T.R.dogru + yanlisOlan.size !== n) h(ad + ' sayım tutmuyor ' + T.R.dogru + '+' + yanlisOlan.size + '/' + n); }
  }
  const sayfa = s => { location.hash = s; T.git(); say.sayfa++; const m = q('#ana').textContent; if (/undefined|NaN|\[object/.test(m)) h(s + ' tanımsız metin'); if (m.length < 60) h(s + ' boş'); tasma(document.documentElement, s); };
  const bekle = ms => new Promise(r => setTimeout(r, ms));
  async function sayfalar() {
    T.DERS.forEach((D, c) => { D.forEach((_, i) => { T.S.done[c + '-' + i] = 1; }); T.S.sinav[c] = 1; });
    for (const s of ['#yol', '#oku', '#tekrar', '#laboratuvar', '#sozluk', '#ben', '#mulakat', '#yokboyle', '#oku/9-9', '#constructor']) sayfa(s);
    T.DERS.forEach((D, c) => { sayfa('#oku/' + c); if (qa('.oku .fig').length !== D.length) h('#oku/' + c + ' çizim eksik'); D.forEach((d, i) => { sayfa('#oku/' + c + '-' + i); if (!q('.oku h1').textContent.includes(d.ad)) h('kitap başlığı ' + d.ad); }); });
    sayfa('#oku'); q('#ara').value = 'ssrf'; q('#ara').oninput(); const b = qa('.bulgu'); if (b.length < 3) h('kitapta arama sonuç vermedi'); sayfa(b[0].getAttribute('href')); if (!q('.hedef')) h('arama sonucu karta götürmüyor'); q('.oku .trm').click(); if (!q('.oku .tanim')) h('kitapta tanım açılmıyor');
    sayfa('#sozluk'); const baglisiz = qa('.terim').filter(t => !t.querySelector('a')).map(t => t.querySelector('b').textContent); if (baglisiz.length) h('dersi bulunamayan terim: ' + baglisiz.join(', ')); q('#ara').value = 'kanarya'; q('#ara').oninput(); if (qa('.terim').length < 1) h('sözlükte arama');
    /* Kayıt dedektifi: yalnız kayda bakarak çözülebilmeli */
    sayfa('#laboratuvar'); T.S.lab = {};
    for (let n = 0; n < 40; n++) {
      const L = qa('.gunluk button').map(b => { const [s, ip] = [...b.querySelectorAll('span')].map(x => x.textContent); return {b, ip, kod: b.querySelector('b').textContent, m: b.querySelector('i').textContent}; }), say2 = {}; L.forEach(x => { if (x.kod !== '200') say2[x.ip] = (say2[x.ip] || 0) + 1; });
      const kotu = Object.entries(say2).sort((a, b) => b[1] - a[1])[0][0], K = L.filter(x => x.ip === kotu), tur = K.some(x => x.kod === '404') ? 'Tarama' : new Set(K.filter(x => x.kod === '401').map(x => x.m)).size > 1 ? 'Parola püskürtme' : 'Kaba kuvvet';
      const sec = m => { const x = qa('#dsoru button').find(b => b.textContent.startsWith(m) || b.textContent.includes(m)); x ? x.click() : h('dedektif şık yok: ' + m); }; sec(kotu); sec(tur); K.find(x => x.kod === '200').b.click(); sec(tur === 'Tarama' ? 'yayından kaldır' : 'oturumlarını kapat'); if (!q('#yenigece')) { h('dedektif çözülemedi ' + tur); break; } q('#yenigece').click();
    }
    if (!T.S.lab[6]) h('dedektif ödülü yok');
    q('#kayit').closest('details').open = true; qa('details').forEach(d => d.open = true); tasma(document.documentElement, 'laboratuvar açık');
    qa('[data-dz]').forEach(b => { if (/oturumdaki müşteri|mail_at|kendi ekranında|parametreli/.test(b.parentNode.textContent)) b.click(); }); q('#yeniden').click(); if (!T.S.lab[7]) h('KargoBot çözümü kabul edilmedi: ' + q('#tablo').textContent.slice(0, 200)); tasma(document.documentElement, 'KargoBot tablosu');
    /* Mülakat */
    sayfa('#mulakat'); const M = qa('[data-mac]'); if (M.length < 30) h('mülakat sorusu az: ' + M.length); M.forEach(b => { b.closest('details').open = true; b.click(); }); tasma(document.documentElement, 'mülakat açık'); qa('[data-mn]').forEach(b => b.click()); if (Object.keys(T.S.mulakat).length !== M.length) h('mülakat kaydı eksik'); q('#mras').click();
    /* Zorlandığın dersler */
    T.S.kutu = {}; T.sinavBasla(0); tur('yanlış sınav', false, true); if (!q('.bak')) h('sınav sonunda ders önerisi yok'); if (T.S.kutu && Object.values(T.S.kutu).some(x => x.b)) h('yanlış sınav'); q('[data-oku]').click(); if (!/^#oku\/0-/.test(location.hash) || !q('.oku h1')) h('sınavdan kitaba gitmedi ' + location.hash);
    sayfa('#ben'); let z = qa('.zor').length; if (!z) h('zorlandığın dersler boş'); q('[data-zor]').click(); tur('zor dersler', false); T.kapat(); sayfa('#ben'); if (qa('.zor').length >= z && z < 5) h('çözülen ders listeden çıkmadı');
    const her = new Set(); T.sinavBasla(3); T.R.ids.forEach(x => her.add(x.split('-')[1])); if (her.size !== T.DERS[3].length || T.R.ids.length !== 12) h('sınav her dersi kapsamıyor'); T.kapat();
    /* Telefonun geri tuşu */
    delete history.back; sayfa('#yol'); await bekle(50); T.dersBasla(0, 0); q('#ile').click(); await bekle(50); gercekGeri.call(history); await bekle(300); if (T.R || !q('#ders').hidden || location.hash !== '#yol') h('geri tuşu dersi kapatmadı ' + location.hash);
    T.sinavBasla(0); cevapla(T.KART[T.R.ids[0]], true); q('#ile').click(); await bekle(50); gercekGeri.call(history); await bekle(300); if (!T.R || !/Çıkarsan/.test(q('.dalt').textContent)) h('geri tuşu sınavda sormadı'); gercekGeri.call(history); await bekle(300); if (T.R) h('ikinci geri tuşu sınavı kapatmadı');
    /* Kapatınca geçmişte fazladan adım kalmasın */
    T.dersBasla(0, 1); await bekle(50); T.kapat(); await bekle(300); if (history.state?.ders) h('kapanınca geçmiş temizlenmedi');
    /* Yedek kod gidiş dönüş */
    sayfa('#ben'); const kod = btoa(JSON.stringify(T.S)); q('#yedek').value = kod; q('#yuk').click(); if (q('#ydurum').textContent !== 'Yüklendi.') h('yedek yüklenmedi');
    const duzen = x => x && typeof x === 'object' ? Array.isArray(x) ? x.map(duzen) : Object.fromEntries(Object.keys(x).sort().map(k => [k, duzen(x[k])])) : x;
    if (JSON.stringify(duzen(JSON.parse(atob(kod)))) !== JSON.stringify(duzen(T.S))) h('yedek gidip gelince ilerleme değişti');
    /* Hazırlanmış yedek kodu: hiçbir alanı sayfaya HTML olarak girmemeli, ders açılınca çökmemeli */
    const X = '<img src=x onerror=window.DELIK=1>', K = {xp: 1, hedef: X, done: {[X]: 1}, sinav: {0: X, [X]: X}, gunler: {[X]: X}, kutu: {[X]: X, constructor: {b: X, d: X}, '0-0-0': X}, gorev: {'0-0': X}, lab: {0: X}, yarim: {}, mulakat: {}};
    for (let n = 0; n < 9; n++) K.gunler[new Date(Date.now() - n * 864e5).toLocaleDateString('sv')] = X;
    T.DERS.forEach((D, c) => D.forEach((d, i) => { K.done[c + '-' + i] = X; K.yarim[c + '-' + i] = {z: 9e14, o: 'ek', ek: [X, 'constructor', '__proto__'], d: X, y: [X]}; d.kart.forEach(k => K.kutu[k.id] = {b: X, d: '2000-01-01' + X}); }));
    for (const id in T.S.mulakat) K.mulakat[id] = {z: 9e14, n: X};
    q('#yedek').value = btoa(JSON.stringify(K)); q('#yuk').click(); if (JSON.stringify(T.S).includes('<')) h('yedek kodundan gelen HTML kayda girdi');
    const delik = ad => { if (q('img[src=x]') || window.DELIK) h('yedek kodu sayfaya HTML soktu: ' + ad); };
    for (const s of ['yol', 'oku', 'tekrar', 'mulakat', 'laboratuvar', 'sozluk', 'ben']) { sayfa('#' + s); await bekle(20); delik(s); }
    T.dersBasla(0, 0); await bekle(20); delik('ders'); if (!q('.son')) { T.R.p = T.R.ids.length; q('#ile')?.click(); } await bekle(20); delik('ders sonu'); T.kapat();
  }
  addEventListener('load', async () => {
    try {
      if (mod === 'ders') for (let c = +a; c < +b; c++) { T.DERS[c].forEach((d, i) => { T.dersBasla(c, i); tur(c + '-' + i, true); T.kapat(); }); T.sinavBasla(c); tur('sınav ' + c, false); if (!T.S.sinav[c]) h('sınav geçilmedi ' + c); T.kapat(); }
      else await sayfalar();
    } catch (e) { h('ÇÖKTÜ ' + e.stack.split('\n').slice(0, 3).join(' ')); }
    parent.postMessage(JSON.stringify({say, hata}), '*');
  });
};

const sunucu = http.createServer((i, c) => {
  const u = new URL(i.url, 'http://x'), y = decodeURIComponent(u.pathname); let g, tur = '.html';
  try {
    if (y === '/ev.html') g = `<!DOCTYPE html><meta charset=utf-8><iframe style="width:${u.searchParams.get('w')}px;height:740px;border:0" src="robot.html?${u.searchParams.get('q')}"></iframe><script>addEventListener('message',e=>{document.body.innerHTML='<pre id=sonuc></pre>';sonuc.textContent=e.data})</script>`;
    else if (y === '/robot.html') g = oku('index.html').toString().replace(/<link rel="stylesheet" href="https[^>]*>/, '').replace('</body>', () => `<script>(${ROBOT})()</script></body>`);
    else if (y === '/oyun.js') { g = oku('oyun.js').toString().replace('/* Yeni sürüm gelirse', 'window.T = {KART, DERS, dersBasla, sinavBasla, kapat, git, get R() { return R; }, get S() { return S; }};\n/* Yeni sürüm gelirse'); tur = '.js'; }
    else { const f = path.join(kok, y); if (!f.startsWith(kok)) throw 0; g = fs.readFileSync(f); tur = path.extname(f); }
    c.writeHead(200, {'content-type': TUR[tur] || 'application/octet-stream'}); c.end(g);
  } catch { c.writeHead(404); c.end(); }
});
const chrome = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(f => fs.existsSync(f));
if (!chrome) { console.log('Chrome bulunamadı, CHROME=yol ver.'); process.exit(2); }
sunucu.listen(0, '127.0.0.1', async () => {
  const p = sunucu.address().port, isler = [500, 360].flatMap(w => ['ders-0-2', 'ders-2-4', 'ders-4-5', 'ders-5-7', 'sayfa'].filter(s => s.startsWith(process.argv[2] || '')).map(s => [w, s]));
  const sonuc = await Promise.all(isler.map(([w, s]) => new Promise(r => { const ev = fs.mkdtempSync(path.join(os.tmpdir(), 'pk-')); execFile(chrome, ['--headless=new', '--disable-gpu', '--no-first-run', '--user-data-dir=' + ev, '--window-size=600,900', '--virtual-time-budget=90000', '--dump-dom', `http://127.0.0.1:${p}/ev.html?w=${w}&q=${s}`], {maxBuffer: 1e8, timeout: 110000}, (e, o) => { try { fs.rmSync(ev, {recursive: true, force: true, maxRetries: 5, retryDelay: 200}); } catch {} const m = /<pre id="sonuc">([\s\S]*?)<\/pre>/.exec(o || ''); r([w, s, m ? JSON.parse(m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')) : {hata: ['sonuç gelmedi ' + (e ? e.message.slice(0, 200) : '')]}]); }); })));
  let kotu = 0; for (const [w, s, x] of sonuc) { kotu += x.hata.length; console.log(`${w}px ${s.padEnd(9)} ${JSON.stringify(x.say || {})} ${x.hata.length ? x.hata.length + ' HATA\n   ' + x.hata.join('\n   ') : 'temiz'}`); }
  sunucu.close(); process.exit(kotu ? 1 : 0);
});
