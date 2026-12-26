/* Ders içeriğinin denetimi. Kurulum istemez:  node test/kontrol.js
   Yeni soru ekledikten sonra kimlik listesini güncelle:  node test/kontrol.js --kaydet */
const fs = require('fs'), vm = require('vm'), path = require('path'), crypto = require('crypto');
const kok = path.join(__dirname, '..'), oku = f => fs.readFileSync(path.join(kok, f), 'utf8').replace(/\r/g, '');
const hata = [], not = [], e = (yer, m) => hata.push(yer + ': ' + m);

/* Dersleri oyunun kendi ayrıştırıcısıyla oku */
const w = {btoa, console, Math}; w.window = w; vm.createContext(w);
const DOSYA = ['a0', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
for (const f of [...DOSYA, 'sozluk', 'sahne', 'mulakat']) vm.runInContext(oku(`ders/${f}.js`), w);
for (const f of ['cizim', 'lab', 'oyun']) new vm.Script(oku(f + '.js'), {filename: f + '.js'});
vm.runInContext(oku('oyun.js').match(/function coz[\s\S]*?\n}\n/)[0], w);
vm.runInContext(oku('cizim.js') + '\n' + oku('lab.js') + '\nvar DENE = {CAGLAR, SAHNELER, SAHNE_DERS, karakter, BOTLAR, duz, geceUret, aralik, DUZELT, SALDIRI};', w);
const DERS = w.RAW.map(w.coz), T = w.DENE, soruMu = k => k.t !== '=';

/* 1. Kart biçimi */
const SATIR = {'?': /^[+\-!] /, D: /^! /, Y: /^! /, M: / :: |^! /, S: /^[>!] /, K: /^[$<!] /, H: /^([.*!]( |$))/};
let kart = 0, soru = 0, uzun = 0, secmeli = 0;
DERS.forEach((D, c) => D.forEach((d, i) => {
  const yer = `${T.CAGLAR[c].kod} ${d.ad}`; if (!d.gorev) e(yer, 'gerçek görev yok');
  if (d.kart[0].t !== '=') e(yer, 'ilk kart soru, önce anlatım gelmeli');
  d.kart.forEach(k => {
    kart++; if (soruMu(k)) soru++;
    const y = yer + ' / ' + k.b, kac = p => k.x.filter(s => s.startsWith(p)).length;
    if (k.t === '?') { secmeli++; if (kac('+ ') !== 1 || kac('- ') !== 2) e(y, 'bir doğru, iki yanlış şık olmalı'); else { const g = k.x.find(s => s[0] === '+').length; if (k.x.filter(s => s[0] === '-').every(s => s.length < g)) uzun++; } }
    if (k.t === 'M' && k.x.filter(s => s.includes(' :: ')).length < 3) e(y, 'en az üç eş olmalı');
    if (k.t === 'M') { const sag = k.x.filter(s => s.includes(' :: ')).map(s => s.split(' :: ')[1]); if (new Set(sag).size !== sag.length) e(y, 'sağda aynı metin iki kez'); }
    if (k.t === 'S' && kac('> ') < 3) e(y, 'en az üç adım olmalı');
    if (k.t === 'K' && kac('$ ') !== 1) e(y, 'bir cevap satırı olmalı');
    if (k.t === 'H' && kac('* ') !== 1) e(y, 'bir hatalı satır olmalı');
    if (k.t === '=' && !k.x.length) e(y, 'anlatım boş');
    if (SATIR[k.t]) k.x.forEach(s => { if (!SATIR[k.t].test(s)) e(y, 'tanınmayan satır: ' + s); });
    [k.b, ...k.x.filter(s => s[0] !== '|' && k.t !== 'H')].forEach(s => { if ((s.match(/\^/g) || []).length % 2 || (s.match(/\*\*/g) || []).length % 2) e(y, 'kapanmamış işaret: ' + s.slice(0, 70)); });
  });
}));
if (uzun / secmeli > .4) e('şıklar', `doğru şık ${uzun}/${secmeli} soruda en uzun, tahmin edilebilir`);

/* 2. Çizimler: 320x190 tuval, taşma ve çakışma */
const bol = r => r.split(/ \|(?= |$)/).map(x => x.trim()); let adim = 0;
w.SAHNE.split(/^@..\n/m).slice(1).forEach((c, ci) => {
  const L = c.split(/^# /m).slice(1); if (L.length !== DERS[ci].length) e(T.CAGLAR[ci].kod, `${DERS[ci].length} ders var, ${L.length} çizim var`);
  L.forEach(l => {
    const s = l.trim().split('\n'), ad = s[1], el = [], ok = []; if (bol(s[0]).length !== 3 || ad[0] !== '%') e(s[0], 'çizim başlığı bozuk');
    s.slice(2).forEach(r => {
      adim++; const p = bol(r); if (p.length !== 4) return e(ad, 'dört alan olmalı: ' + r.slice(0, 60));
      p[3].split(/;\s+(?=[bcatulxv] \d)/).forEach(q => {
        const m = q.match(/^([bcatulxv]) (\d+(?: \d+)*)(?: ([npiw])(?: (.*))?)?$/); if (!m) return e(ad, 'çizim okunamadı: ' + q);
        const a = m[2].split(' ').map(Number), n = (m[4] || '').length; if (a.length !== {b: 4, c: 3, a: 4, t: 2, u: 4, l: 4, x: 2, v: 2}[m[1]]) return e(ad, 'sayı eksik: ' + q);
        let k; if (m[1] === 'b') { k = [a[0] - a[2] / 2, a[1] - a[3] / 2, a[0] + a[2] / 2, a[1] + a[3] / 2]; if (n * 6.7 > a[2] - 4) e(ad, 'yazı kutuya sığmıyor: ' + q); }
        if (m[1] === 'c') { k = [a[0] - a[2], a[1] - a[2], a[0] + a[2], a[1] + a[2]]; if (n * 6.2 > a[2] * 2) e(ad, 'yazı daireye sığmıyor: ' + q); }
        if (m[1] === 't') k = [a[0] - n * 3.3, a[1] - 11, a[0] + n * 3.3, a[1] + 2];
        if (m[1] === 'a') ok.push([a, q]);
        if (k) { if (k[0] < 2 || k[2] > 318 || k[1] < 2 || k[3] > 190) e(ad, 'tuvalden taşıyor: ' + q); for (const o of el) if (k[0] < o.k[2] - 1 && k[2] > o.k[0] + 1 && k[1] < o.k[3] - 1 && k[3] > o.k[1] + 1) e(ad, `üst üste: ${q} ile ${o.q}`); el.push({k, q}); }
      });
    });
    for (const [a, q] of ok) for (const o of el) for (let t = .1; t < .95; t += .08) { const x = a[0] + (a[2] - a[0]) * t, y = a[1] + (a[3] - a[1]) * t; if (x > o.k[0] + 3 && x < o.k[2] - 3 && y > o.k[1] + 3 && y < o.k[3] - 3) { e(ad, `ok yazının üstünden geçiyor: ${q} ile ${o.q}`); break; } }
  });
});
T.SAHNELER.forEach((f, i) => { if (/undefined|NaN/.test(f())) e('manzara ' + i, 'çizimde tanımsız değer'); });
DERS.forEach((D, c) => D.forEach((d, i) => { if (/undefined|NaN/.test(T.karakter(c, i))) e(d.ad, 'karakter çiziminde tanımsız değer'); }));

/* 3. Anlatılmadan sorulan teknik kelime. İstisnalar: soru içinde kendini açıklayan değerler */
const SERBEST = new Set(['256MB', 'TR12', 'ANAHTARI']), TEKNIK = /[\p{L}0-9.\/&-]*[A-Z][A-Z0-9]+[A-Za-z0-9-]*|(?<!\p{L})(?:token|hash|shell|çerez|port|proxy|vekil|jeton|sandbox|kanarya|webhook|commit|önbellek|imza|sertifika|konteyner|gradyan|embedding|vektör|indeks|adaptör|kiracı|süreç|root|sudo|regex|endpoint|payload|scope|kappa|pickle|safetensors|softmax|çekirdek|passkey|oturum|betik|depo|servis hesabı|insan onayı|en az yetki|veri seti|kabuk)(?!\p{L})/gu;
let anlatilan = '';
DERS.forEach((D, c) => D.forEach((d, i) => d.kart.forEach((k, n) => {
  if (k.t === '=') { anlatilan += ' ' + [k.b, ...k.x].join('\n').toLocaleLowerCase('tr'); if (!n) { const s = T.SAHNE_DERS[c][i]; anlatilan += ' ' + [s.anlat, s.soru, s.ad, ...s.adim.flatMap(a => [a.ad, a.k, a.t])].join(' ').toLocaleLowerCase('tr'); } return; }
  const metin = [k.b, ...k.x.filter(s => !s.startsWith('! '))].join('\n');
  for (const t of new Set(metin.match(TEKNIK) || [])) if (t.length > 1 && !SERBEST.has(t) && !anlatilan.includes(t.toLocaleLowerCase('tr'))) { e(`${T.CAGLAR[c].kod} ${d.ad} / ${k.b}`, `"${t}" anlatılmadan soruluyor`); SERBEST.add(t); }
  anlatilan += ' ' + k.x.filter(s => s.startsWith('! ')).join(' ').toLocaleLowerCase('tr');
})));

/* 4. Kimlikler: yayınlanmış sorunun yeri değişirse insanların kayıtlı ilerlemesi bozulur */
const ozet = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8), simdi = {};
DERS.forEach((D, c) => D.forEach((d, i) => { simdi[`${c}-${i}`] = ozet(d.ad); d.kart.filter(soruMu).forEach(k => { if (simdi[k.id]) e(k.id, 'aynı kimlik iki kez'); simdi[k.id] = ozet(k.t + k.b); }); }));
const kayit = path.join(__dirname, 'kimlik.json'), eski = fs.existsSync(kayit) ? JSON.parse(fs.readFileSync(kayit, 'utf8')) : {};
for (const id in eski) if (simdi[id] !== eski[id]) e(id, simdi[id] ? 'yayınlanmış ders ya da sorunun başlığı değişmiş' : 'yayınlanmış soru yok olmuş');
const yeni = Object.keys(simdi).filter(id => !eski[id]);
if (process.argv.includes('--kaydet') && !hata.length) { fs.writeFileSync(kayit, JSON.stringify(simdi, null, 0).replace(/,/g, ',\n') + '\n'); not.push(`${yeni.length} yeni kimlik kaydedildi`); } else if (yeni.length) not.push(`${yeni.length} yeni kimlik var, yayından önce --kaydet ile çalıştır`);

/* 5. Sözlük ve mülakat */
const TERIM = w.SOZLUK.trim().split('\n'), ad = new Set();
for (const s of TERIM) { const p = s.split('|'); if (p.length !== 3 || p.some(x => !x.trim())) e('sözlük', 'üç alan olmalı: ' + s); if (ad.has(p[0])) e('sözlük', 'iki kez: ' + p[0]); ad.add(p[0]); }
const M = w.MULAKAT.trim().split(/\n(?=\? )/), mid = new Set();
for (const s of M) {
  const [b, ...x] = s.split('\n'), p = b.slice(2).split(' | '), n = o => x.filter(l => l.startsWith(o + ' ')).length; if (p.length !== 4) { e('mülakat', 'dört alan olmalı: ' + b.slice(0, 60)); continue; }
  if (mid.has(p[0])) e('mülakat', 'aynı kimlik: ' + p[0]); mid.add(p[0]);
  p[1].split(' ').forEach(k => { const [c, i] = k.split('-'); if (!DERS[c]?.[i]) e('mülakat ' + p[0], 'olmayan ders ' + k); });
  if (n('-') < 3 || n('>') !== 1 || n('<') !== 1 || n('-') + 2 !== x.length) e('mülakat ' + p[0], 'nokta, cevap ya da İngilizcesi eksik');
}

/* 6. Laboratuvar: gece üreticisi her seferinde çözülebilir olmalı, doğru düzeltmeler süreye sığmalı */
for (let i = 0; i < 500; i++) { const g = T.geceUret(), t = g.s.filter(s => s.tutan); if (t.length !== 1 || t[0].ip !== g.kotu || t[0].kod !== 200 || new Set(g.ipler).size !== 3) { e('kayıt dedektifi', JSON.stringify(g).slice(0, 200)); break; } }
const cozum = []; for (let m = 1; m < 1 << T.DUZELT.length; m++) { const d = T.DUZELT.filter((_, i) => m >> i & 1); if (d.reduce((a, x) => a + x[1], 0) <= 3 && T.SALDIRI.every(([, p], i) => d.reduce((a, x) => a * x[2][i], p) === 0) && d.reduce((a, x) => a * x[3], .96) > .85) cozum.push(d.map(x => x[0])); }
if (cozum.length !== 1) e('KargoBot', `${cozum.length} çözüm var, bir tane olmalı`);
if (T.aralik(18, 50).join() !== '24,50') e('Wilson aralığı', '18/50 için ' + T.aralik(18, 50));

/* 7. Tanıtım metinlerindeki sayılar */
const SAYI = [[/(\d+) ders\b/g, DERS.flat().length], [/(\d+) soru\b/g, soru], [/(\d+) (?:sözlük )?terim/g, TERIM.length], [/(\d+) (?:çizim )?adımı?\b/g, adim], [/(\d+) mülakat sorusu/g, M.length, 0]];
for (const f of ['README.md', 'index.html']) for (const [r, n, en = 40] of SAYI) for (const m of oku(f).matchAll(r)) if (+m[1] !== n && +m[1] > en) e(f, `"${m[0]}" yazıyor, gerçekte ${n}`);

console.log(`${DERS.length} çağ, ${DERS.flat().length} ders, ${kart} kart (${soru} soru), ${adim} çizim adımı, ${TERIM.length} terim, ${M.length} mülakat sorusu. Doğru şıkkı en uzun olan soru: ${uzun}/${secmeli}.`);
not.forEach(n => console.log('Not: ' + n));
console.log(hata.length ? `\n${hata.length} SORUN\n` + hata.join('\n') : 'Sorun yok.'); process.exit(hata.length ? 1 : 0);
