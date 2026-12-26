{
const $ = s => document.querySelector(s), ana = $('#ana'), dk = $('#ders');
const kac = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const bicim = s => kac(s).replace(/\^([^^]+)\^/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const karis = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gun = (f = 0) => { const d = new Date(); d.setDate(d.getDate() + f); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, 0) + '-' + String(d.getDate()).padStart(2, 0); };

/* Ders metnini kartlara çevir */
function coz(ham, c) {
  const dersler = []; let d, k;
  for (const s of ham.split('\n')) {
    let m;
    if (s.startsWith('# ')) { d = {ad: s.slice(2), kart: [], say: {}, son: [], bilgi: true}; dersler.push(d); k = null; }
    else if (m = s.match(/^G: (.*)/)) { d.gorev = m[1]; k = null; }
    else if (m = s.match(/^([=?]|[DYMSKH]:)([+*~@]?) (.*)/)) {
      /* Kimlik kayıtlı ilerlemenin anahtarıdır: her işaret kendi sırasını sayar */
      const on = {'+': 'e', '~': 'f', '@': 'g', '*': 's'}[m[2]] || '', no = d.say[on] = (d.say[on] ?? -1) + 1;
      k = {t: m[1][0], b: m[3], x: [], id: `${c}-${dersler.length - 1}-${on}${no}`, konu: m[1] === '=' ? null : d.son};
      if (m[1] === '=') { if (m[2] !== '*') d.son = d.bilgi ? [...d.son, k] : [k]; d.bilgi = true; } else d.bilgi = false;
      d.kart.push(k);
    }
    else if (k && s.trim()) k.x.push(s);
  }
  return dersler;
}
const DERS = RAW.map(coz), KART = {};
DERS.flat().forEach(d => d.kart.forEach(k => KART[k.id] = k));
DERS.forEach((D, c) => D.forEach((_, i) => { KART[`${c}-${i}-sohbet`] = {t: 'C', c, i, x: []}; KART[`${c}-${i}-sahne`] = {t: 'Z', c, i, x: []}; }));
const soruMu = k => !'=CZ'.includes(k.t);
const dersIds = (c, i) => { const [ilk, ...k] = DERS[c][i].kart.map(k => k.id); return [`${c}-${i}-sohbet`, ilk, `${c}-${i}-sahne`, ...k]; };
const bag = k => { const [c, i] = k.split('-'); return `<a href="#oku/${c}-${i}">${CAGLAR[c].kod} ${kac(DERS[c][i].ad)}</a>`; };
/* Sözlükteki terimlere dokununca kısa açıklama açılır. Kart başına her terim bir kez işaretlenir */
const TERIM = SOZLUK.trim().split('\n').map(s => s.split('|')), BUL = new Map();
const sade = s => s.toLocaleLowerCase('tr').replace(/ı/g, 'i');
for (const t of TERIM) for (const a of [t[0], t[1]]) if (a.length > 2) for (const b of [a, a[0].toLocaleLowerCase('tr') + a.slice(1)]) BUL.set(b, t);
const ANLAM = new Map([...BUL].map(([a, t]) => [sade(a), t]));
const AD = new RegExp('(?<![\\p{L}\\d])(' + [...BUL.keys()].sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('|') + ')(?![\\p{L}\\d])', 'giu');
const terimle = (h, gor) => h.split(/(<code>.*?<\/code>|<[^>]+>|&#\d+;)/).map((p, i) => i % 2 ? p : p.replace(AD, s => { const t = ANLAM.get(sade(s)); if (!t || gor.has(t)) return s; gor.add(t); return `<button type="button" class="trm" data-t="${TERIM.indexOf(t)}" aria-expanded="false">${s}</button>`; })).join('');
document.addEventListener('click', e => { const b = e.target.closest('.trm'); if (!b) return; const p = b.closest('p'), eski = p.nextElementSibling, ayni = eski?.classList.contains('tanim') && eski.dataset.t === b.dataset.t, kok = b.closest('.metin'); kok.querySelectorAll('.tanim').forEach(x => x.remove()); kok.querySelectorAll('.trm').forEach(x => x.setAttribute('aria-expanded', 'false')); if (ayni) return; const t = TERIM[b.dataset.t]; b.setAttribute('aria-expanded', 'true'); p.insertAdjacentHTML('afterend', `<div class="tanim" role="status" data-t="${b.dataset.t}"><b>${kac(t[1])}</b> <span lang="en">${kac(t[0])}</span><br>${kac(t[2])}</div>`); });
function govde(k) {
  let h = '', pre = []; const gor = new Set(), dok = () => { if (pre.length) { h += `<pre>${kac(pre.join('\n'))}</pre>`; pre = []; } };
  for (const s of k.x) { if (s[0] === '|') pre.push(s.replace(/^\| ?/, '')); else { dok(); h += `<p>${terimle(bicim(s), gor)}</p>`; } } dok(); return h;
}

/* Kayıt: önce tarayıcı, yayınlanan sayfada ayrıca hesap */
const BOS = () => ({xp: 0, done: {}, sinav: {}, gunler: {}, kutu: {}, gorev: {}, lab: {}, yarim: {}, mulakat: {}, hedef: 60});
const ANAHTAR = 'cakmak-v1'; let S = BOS(), bulut = null, yaz = false, tekrarYaz = false;
/* Kayıt dışarıdan da gelir (yedek kodu, bulut). Her alan beklenen türe zorlanır, biçimi tutmayan atılır: hazırlanmış bir yedek kodu sayfaya HTML sokamaz */
const DERSNO = /^\d-\d+$/, KARTNO = /^\d-\d+-[a-z]?\d+$/, TARIH = /^\d{4}-\d\d-\d\d$/, sayi = x => (x = +x) > 0 && x < 1e15 ? x : 0, bir = v => v ? 1 : undefined;
const ayikla = (o, k, f) => Object.fromEntries(Object.entries(o || {}).filter(([a]) => k.test(a)).map(([a, v]) => [a, f(v)]).filter(([, v]) => v !== undefined));
const kartlar = x => Array.isArray(x) ? x.filter(i => typeof i === 'string' && KARTNO.test(i)) : [];
const temiz = s => ({
  xp: sayi(s.xp), hedef: [30, 60, 120].includes(s.hedef) ? s.hedef : 60,
  done: ayikla(s.done, DERSNO, bir), sinav: ayikla(s.sinav, /^\d$/, bir), lab: ayikla(s.lab, /^\d+$/, bir), gorev: ayikla(s.gorev, DERSNO, v => v ? 1 : 0),
  gunler: ayikla(s.gunler, TARIH, sayi), kutu: ayikla(s.kutu, KARTNO, v => ({b: Math.min(5, Math.floor(sayi(v?.b))), d: TARIH.test(v?.d) ? String(v.d) : gun()})),
  yarim: ayikla(s.yarim, DERSNO, v => v?.o === 'ek' || KARTNO.test(v?.o) ? {z: sayi(v.z), o: String(v.o), ek: kartlar(v.ek), d: sayi(v.d), y: kartlar(v.y)} : {z: sayi(v?.z)}),
  mulakat: ayikla(s.mulakat, /^[\w-]+$/, v => ({z: sayi(v?.z), n: sayi(v?.n)}))
});
const birles = (a, b) => { a = temiz(a); b = temiz(b); const r = {...a}; for (const n of ['done', 'sinav', 'gorev', 'lab']) r[n] = {...b[n], ...a[n]}; r.gunler = {...a.gunler}; for (const g in b.gunler || {}) r.gunler[g] = Math.max(r.gunler[g] || 0, b.gunler[g]); r.kutu = {...a.kutu}; for (const i in b.kutu || {}) if (!r.kutu[i] || b.kutu[i].d > r.kutu[i].d) r.kutu[i] = b.kutu[i]; for (const n of ['yarim', 'mulakat']) { r[n] = {...a[n]}; for (const i in b[n] || {}) if (!(r[n][i]?.z >= b[n][i].z)) r[n][i] = b[n][i]; } r.xp = Math.max(a.xp || 0, b.xp || 0); return r; };
try { S = birles(JSON.parse(localStorage.getItem(ANAHTAR)) || {}, {}); } catch {}
async function buluta() { if (!bulut) return; if (yaz) { tekrarYaz = true; return; } yaz = true; try { await bulut.set(JSON.parse(JSON.stringify(S))); } catch {} yaz = false; if (tekrarYaz) { tekrarYaz = false; buluta(); } }
const yerel = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch {} };
function kaydet() { yerel(); buluta(); sayac(); }
async function bagla() { try { const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return; const ref = db.doc('data/users/' + id + '/ilerleme'), sn = await ref.get(); if (sn.metadata?.fromCache && !sn.exists) return; if (sn.exists) S = birles(S, sn.data()); bulut = ref; kaydet(); if (dk.hidden && /^(#yol|#tekrar|#ben|)$/.test(location.hash)) git(); } catch {} }
const xpVer = n => { S.xp += n; S.gunler[gun()] = (S.gunler[gun()] || 0) + n; };
const seri = () => { let n = 0, i = S.gunler[gun()] ? 0 : -1; while (S.gunler[gun(i)]) { n++; i--; } return n; };
function sayac() { $('#sayac').innerHTML = `<span>${seri()} gün seri</span><span>${S.xp} puan</span>`; }

const cagAcik = c => c === 0 || !!S.sinav[c - 1];
const dersAcik = (c, i) => cagAcik(c) && (i === 0 || !!S.done[c + '-' + (i - 1)] || !!S.sinav[c]);
function siradaki() { for (let c = 0; c < DERS.length; c++) { const i = DERS[c].findIndex((_, i) => !S.done[c + '-' + i]); if (S.sinav[c] && (i < 0 || !S.done[c + '-0'])) continue; return {c, i}; } return null; }

/* Yarım kalan ders: nerede kalındığı kart kimliğiyle saklanır, araya kart eklense de bozulmaz */
const yarimYaz = p => { if (R.mod === 'ders' && p > 0) S.yarim[R.c + '-' + R.i] = {z: Date.now(), o: p < R.n ? R.ids[p] : 'ek', ek: R.ids.slice(Math.max(p, R.n)), d: R.dogru, y: Object.keys(R.yanlis)}; };
const yarimYer = (c, i) => { const y = S.yarim[c + '-' + i]; if (!y?.o) return 0; const t = dersIds(c, i); return y.o === 'ek' ? t.length : Math.max(0, t.indexOf(y.o)); };

/* Sayfalar */
const SAYFA = {
  yol() {
    const n = siradaki(), bas = Object.keys(S.done).length === 0, m = n ? n.c : 6, yarim = n && n.i >= 0 && yarimYer(n.c, n.i);
    ana.innerHTML = `<section class="giris"><div><h1>Taş devrinden uzay çağına AI güvenliği</h1><p>${n ? (bas && !yarim ? 'Bilgisayarı hiç bilmesen de olur. Her şey gerçekte nasıl çalışıyorsa öyle, adım adım anlatılıyor.' : `Sıradaki: ${CAGLAR[n.c].ad}, ${n.i < 0 ? 'çağ sınavı' : kac(DERS[n.c][n.i].ad)}.`) : 'Bütün çağları geçtin. Tekrar, mülakat provası ve gerçek görevlerle sıcak tut.'}</p>${n ? `<button id="devam">${yarim ? 'Kaldığın yerden devam et' : bas ? 'İlk derse başla' : 'Devam et'}</button>` : '<a class="btn" href="#tekrar">Tekrara git</a>'}</div>${maskot(m)}</section>` +
    CAGLAR.map((g, c) => `<section class="cag" id="cag${c}" style="--yer:${g.yer};--yazi:${g.yazi};--dug:${g.dug};--dugy:${g.dugy}">${sahne(c)}<div class="cagust"><h2>${g.kod} ${g.ad}</h2><p>${g.alt}</p></div><ol class="yolu">${DERS[c].map((d, i) => { const b = S.done[c + '-' + i], a = dersAcik(c, i), s = n && n.c === c && n.i === i, y = yarimYer(c, i), t = d.kart.length + 2; return `<li style="--k:${[0, 1.6, 3, 3.6, 2.8, 1.4, .2, 1.4, 2.8][i % 9]}"><button class="dugum ${s ? 'simdi' : ''}" data-ders="${c}-${i}" ${a ? '' : 'disabled'} aria-label="${kac(d.ad)}${b ? ', bitti' : a ? '' : ', kilitli'}">${b ? '✓' : i + 1}</button><div><b>${kac(d.ad)}</b><small>${y ? `Yarım kaldı, %${Math.min(99, Math.round(y / t * 100))}` : b ? `Bitti. Yine çöz ya da <a href="#oku/${c}-${i}">oku</a>` : a ? t + ' adım' : 'Kilitli'}</small></div></li>`; }).join('')}<li class="sinav"><button data-sinav="${c}" ${cagAcik(c) ? '' : 'disabled'}>${S.sinav[c] ? 'Sınav geçildi, tekrar çöz' : cagAcik(c) ? g.kod + (DERS[c].every((_, i) => S.done[c + '-' + i]) ? ' sınavına gir' : ' sınavı: dersler bitmeden anlatılmamış konu çıkar') : g.kod + ' sınavı kilitli'}</button></li></ol></section>`).join('');
    ana.querySelectorAll('[data-ders]').forEach(b => b.onclick = () => dersBasla(...b.dataset.ders.split('-').map(Number)));
    ana.querySelectorAll('[data-sinav]').forEach(b => b.onclick = () => sinavBasla(+b.dataset.sinav));
    if ($('#devam')) $('#devam').onclick = () => n.i < 0 ? sinavBasla(n.c) : dersBasla(n.c, n.i);
  },
  /* Kitap: bütün dersler, sorusuz. #oku liste, #oku/3 çağın tamamı, #oku/3-7 tek ders, #oku/3-7/e0 dersin içindeki kart */
  oku(alt) {
    const m = /^(\d)(?:-(\d+))?(?:\/(\w+))?$/.exec(alt || '');
    if (m && DERS[m[1]] && (m[2] === undefined || DERS[m[1]][m[2]])) return kitap(+m[1], m[2] === undefined ? null : +m[2], m[3]);
    ana.innerHTML = `<div class="oku"><div class="sayfa"><h1>Kitap</h1><p>${DERS.flat().length} dersin tamamı burada, soru sorulmadan okunacak halde. Unuttuğun şeyi de buradan ararsın.</p><input id="ara" type="search" placeholder="Bütün derslerde ara" aria-label="Bütün derslerde ara"><div id="liste" aria-live="polite"></div></div></div>`;
    const ciz = () => {
      const q = duz($('#ara').value.trim());
      if (q.length < 2) return $('#liste').innerHTML = CAGLAR.map((g, c) => `<h2>${g.kod} ${g.ad}</h2><ol class="icin">${DERS[c].map((d, i) => `<li${sonOku === c + '-' + i ? ' class="hedef"' : ''}><a href="#oku/${c}-${i}">${kac(d.ad)}</a>${S.done[c + '-' + i] ? ' <small>bitti</small>' : ''}</li>`).join('')}</ol><p><a href="#oku/${c}">${g.kod} çağını tek sayfada aç</a></p>`).join('');
      const b = aramaDizini().map(k => ({...k, y: k.d.indexOf(q), bas: duz(k.b).includes(q)})).filter(k => k.y >= 0).sort((a, b) => b.bas - a.bas);
      $('#liste').innerHTML = b.length ? `<p>${b.length} kartta geçiyor${b.length > 40 ? ', ilk 40 tanesi burada' : ''}.</p>` + b.slice(0, 40).map(k => { const s = Math.max(0, k.y - 60), kes = (a, z) => kac(k.m.slice(a, z)); return `<a class="bulgu" href="#oku/${k.yer}"><small>${CAGLAR[k.c].kod} ${kac(DERS[k.c][k.i].ad)}</small><b>${kac(k.b)}</b><span>${s ? '…' : ''}${kes(s, k.y)}<mark>${kes(k.y, k.y + q.length)}</mark>${kes(k.y + q.length, k.y + q.length + 110)}…</span></a>`; }).join('') : '<p>Hiçbir derste geçmiyor. Daha kısa bir parça dene.</p>';
    };
    $('#ara').oninput = ciz; ciz();
  },
  tekrar() {
    const hepsi = Object.keys(S.kutu).filter(i => KART[i]), vakti = hepsi.filter(i => S.kutu[i].d <= gun());
    ana.innerHTML = `<div class="sayfa"><h1>${vakti.length ? vakti.length + ' soru unutulmak üzere' : hepsi.length ? 'Bugünlük tekrar bitti' : 'Tekrar kutun boş'}</h1><p>${hepsi.length ? 'Yanlış yaptığın soru yarın, bildiğin soru giderek uzayan aralıklarla geri gelir: 3, 7, 16, 35, 90 gün.' : 'Bir ders bitirince soruları buraya düşer ve tam unutacağın zaman geri gelir.'}</p><div class="sira">${vakti.length ? '<button id="tk">Tekrara başla</button>' : ''}${hepsi.length ? '<button class="sade" id="kr">Karışık 12 soru</button>' : '<a class="btn" href="#yol">Yola dön</a>'}</div>${hepsi.length ? `<h2>Hafıza durumun</h2>${['Yeni ya da zor', 'Isınıyor', 'Oturuyor', 'Sağlam'].map((a, i) => { const s = hepsi.filter(x => Math.min(3, S.kutu[x].b >> (S.kutu[x].b > 3 ? 1 : 0)) === i).length; return `<div class="ilerle"><span>${a}</span><div class="bar"><i style="width:${s / hepsi.length * 100}%"></i></div><b>${s}</b></div>`; }).join('')}` : ''}
    <h2>Mülakat provası</h2><p>İş görüşmesinde şık yok. Soruyu kendi cümlelerinle cevaplayıp iyi cevabın kontrol listesiyle karşılaştır.</p><div class="sira"><a class="btn sade" href="#mulakat">Provaya gir</a></div></div>`;
    if ($('#tk')) $('#tk').onclick = () => basla({mod: 'tekrar', ad: 'Tekrar', ids: karis(vakti).slice(0, 12)});
    if ($('#kr')) $('#kr').onclick = () => basla({mod: 'tekrar', ad: 'Karışık', ids: karis(hepsi).slice(0, 12)});
  },
  /* Açık uçlu sorular. Dersi bitmeyen konunun sorusu görünmez */
  mulakat() {
    const acik = m => m.yer.every(k => S.done[k] || S.sinav[k.split('-')[0]]), A = MUL.filter(acik), puan = m => S.mulakat[m.id]?.n || 0, kalan = MUL.length - A.length;
    ana.innerHTML = `<div class="sayfa"><h1>Mülakat provası</h1><p>Önce soruyu sesli cevapla ya da yaz, sonra kontrol listesini aç ve söylediklerini işaretle. Takıldığında C2'deki iskeleti kullan: netleştir, çiz, en büyük riski seç, kesin önlemi söyle, nasıl ölçeceğini ekle.</p><p>${A.length ? `${A.length} soru açık.` : 'Henüz açık soru yok.'}${kalan ? ` ${kalan} soru, dersini bitirdikçe açılacak.` : ''}</p><div class="sira">${A.length ? '<button id="mras">Bana soru sor</button>' : '<a class="btn" href="#yol">Yola dön</a>'}</div>${A.map(m => `<details class="bot" id="m-${m.id}"><summary>${kac(m.tr)}${puan(m) ? ` <small>${puan(m)}/${m.nokta.length}</small>` : ''}</summary><p lang="en">${kac(m.en)}</p><textarea rows="4" aria-label="Cevabın" placeholder="Önce kendi cevabın. Yazdığın hiçbir yere kaydedilmez."></textarea><div class="sira"><button class="sade" data-mac="${m.id}">Kontrol listesini aç</button></div><div id="ml-${m.id}" hidden><h3>Cevabında hangileri vardı?</h3><div class="kutular">${m.nokta.map(n => `<label class="tik"><input type="checkbox" data-mn="${m.id}">${bicim(n)}</label>`).join('')}</div><h3>Örnek cevap</h3><p>${bicim(m.cevap)}</p><h3>İngilizcesi</h3><p lang="en">${bicim(m.ing)}</p><p>Konusu: ${m.yer.map(bag).join(', ')}</p></div></details>`).join('')}</div>`;
    ana.querySelectorAll('[data-mac]').forEach(b => b.onclick = () => { const l = $('#ml-' + b.dataset.mac); l.hidden = !l.hidden; b.textContent = l.hidden ? 'Kontrol listesini aç' : 'Listeyi kapat'; });
    ana.querySelectorAll('[data-mn]').forEach(b => b.onchange = () => { const id = b.dataset.mn, m = MUL.find(x => x.id === id), n = ana.querySelectorAll(`[data-mn="${id}"]:checked`).length, eski = S.mulakat[id]; if (!eski && n) xpVer(10); S.mulakat[id] = {z: Date.now(), n}; kaydet(); $(`#m-${id} summary`).innerHTML = kac(m.tr) + ` <small>${n}/${m.nokta.length}</small>`; });
    if ($('#mras')) $('#mras').onclick = () => { const az = Math.min(...A.map(m => puan(m) / m.nokta.length)), m = karis(A.filter(m => puan(m) / m.nokta.length === az))[0]; ana.querySelectorAll('details.bot').forEach(d => d.open = d.id === 'm-' + m.id); $('#m-' + m.id).scrollIntoView({block: 'center'}); $(`#m-${m.id} textarea`).focus({preventScroll: true}); };
  },
  laboratuvar() { labCiz(ana, S, i => { if (!S.lab[i]) { S.lab[i] = 1; xpVer(40); kaydet(); } }, bag); },
  sozluk() {
    const yer = terimYeri();
    ana.innerHTML = `<div class="sayfa"><h1>Sözlük</h1><p>${TERIM.length} terim. İngilizcesi solda, çünkü iş ilanında ve raporda onu göreceksin.</p><input id="ara" type="search" placeholder="Terim ara" aria-label="Terim ara"><div id="terimler"></div></div>`;
    const ciz = () => { const q = duz($('#ara').value.trim()); $('#terimler').innerHTML = TERIM.map((t, i) => duz(t.join(' ')).includes(q) ? `<div class="terim"><div><b lang="en">${kac(t[0])}</b>${kac(t[1])}</div><p>${kac(t[2])}${yer[i] ? ` <small>Dersi: ${bag(yer[i])}</small>` : ''}</p></div>` : '').join('') || '<p style="margin-top:20px">Bu terim yok. Daha kısa bir parça dene ya da <a href="#oku">Kitap</a> sayfasında ara.</p>'; };
    $('#ara').oninput = ciz; ciz();
  },
  ben() {
    const g = Array.from({length: 7}, (_, i) => gun(i - 6)), mx = Math.max(S.hedef, ...g.map(x => S.gunler[x] || 0)), bugun = S.gunler[gun()] || 0;
    const gorev = DERS.flatMap((D, c) => D.map((d, i) => ({k: c + '-' + i, d, c}))).filter(x => S.done[x.k] || S.gorev[x.k]);
    const zor = DERS.flatMap((D, c) => D.map((d, i) => ({k: c + '-' + i, s: d.kart.filter(x => S.kutu[x.id]?.b === 0).map(x => x.id)}))).filter(x => x.s.length).sort((a, b) => b.s.length - a.s.length).slice(0, 5);
    ana.innerHTML = `<div class="sayfa"><h1>${bugun >= S.hedef ? 'Bugünün hedefi tamam' : `Bugün ${S.hedef - bugun} puan kaldı`}</h1><p>Günlük hedefin ${S.hedef} puan.</p><div class="sira">${[30, 60, 120].map(h => `<button class="${S.hedef === h ? '' : 'sade'}" data-h="${h}">${h} puan</button>`).join('')}</div>
    <h2>Son yedi gün</h2><div class="hafta">${g.map(x => `<div>${S.gunler[x] || 0}<i style="height:${(S.gunler[x] || 0) / mx * 125}px"></i>${new Date(x + 'T12:00').toLocaleDateString('tr', {weekday: 'short'})}</div>`).join('')}</div>
    <h2>Zorlandığın dersler</h2>${zor.map(x => `<div class="zor"><p>${bag(x.k)}<br>${x.s.length} soruyu son denemende bilemedin.</p><button class="sade" data-zor="${x.k}">Bu soruları çöz</button></div>`).join('') || '<p>Şu an takıldığın soru yok. Bir soruyu yanlış yaparsan dersi burada görünür.</p>'}
    <h2>Çağlar</h2>${CAGLAR.map((a, c) => { const n = DERS[c].filter((_, i) => S.done[c + '-' + i]).length; return `<div class="ilerle"><span>${a.kod} ${a.ad}</span><div class="bar"><i style="width:${n / DERS[c].length * 100}%"></i></div><b>${n}/${DERS[c].length}</b></div>`; }).join('')}
    <h2>Gerçek görevler</h2><p>Seni ustalaştıran kısım burası. Yaptıkça işaretle, her biri 20 puan.</p>${gorev.map(x => `<label class="tik" style="margin-top:10px"><input type="checkbox" id="g${x.k}" data-g="${x.k}" ${S.gorev[x.k] ? 'checked' : ''}><span><b>${kac(x.d.ad)}</b><br>${bicim(x.d.gorev)}</span></label>`).join('') || '<p>İlk dersini bitirince görevin burada belirir.</p>'}
    <h2>Yedek</h2><p>İlerlemen bu tarayıcıda durur. Başka cihaza taşımak için kodu kopyala, orada yapıştırıp yükle.</p><textarea id="yedek" rows="3" aria-label="Yedek kodu" placeholder="Yedek kodu"></textarea><div class="sira"><button id="kop">Kodumu kopyala</button><button class="sade" id="yuk">Yapıştırdığım kodu yükle</button></div><p id="ydurum" role="status"></p></div>`;
    ana.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { S.hedef = +b.dataset.h; kaydet(); SAYFA.ben(); });
    ana.querySelectorAll('[data-g]').forEach(b => b.onchange = () => gorevIsaret(b.dataset.g, b.checked));
    ana.querySelectorAll('[data-zor]').forEach(b => b.onclick = () => basla({mod: 'tekrar', ad: 'Zorlandıkların', ids: karis(zor.find(x => x.k === b.dataset.zor).s)}));
    $('#kop').onclick = async () => { const k = btoa(JSON.stringify(S)); $('#yedek').value = k; try { await navigator.clipboard.writeText(k); $('#ydurum').textContent = 'Kopyalandı.'; } catch { $('#yedek').select(); $('#ydurum').textContent = 'Kod kutuda seçili, Ctrl+C ile kopyala.'; } };
    $('#yuk').onclick = () => { try { const y = JSON.parse(atob($('#yedek').value.trim())); if (typeof y.xp !== 'number' || !y.done) throw 0; S = birles(S, y); kaydet(); SAYFA.ben(); $('#ydurum').textContent = 'Yüklendi.'; } catch { $('#ydurum').textContent = 'Bu kod okunamadı. Tamamını kopyaladığından emin ol.'; } };
  }
};
function gorevIsaret(k, v) { if (v) { if (S.gorev[k] === undefined) xpVer(20); S.gorev[k] = 1; } else S.gorev[k] = 0; kaydet(); }

let DIZIN, YER, sonOku = '';
const aramaDizini = () => DIZIN ??= DERS.flatMap((D, c) => D.flatMap((d, i) => d.kart.filter(k => k.t === '=').map(k => { const m = [k.b, ...k.x].join(' ').replace(/\*\*|\^|\|/g, '').replace(/\s+/g, ' '); return {c, i, b: k.b.replace(/\*\*|\^/g, ''), m, d: duz(m), yer: `${c}-${i}/${k.id.split('-')[2]}`}; })));
/* Terimin dersi: ders adında geçmek 8, kart başlığında 5, kalın yazılmak 3, düz geçmek 1 puan. Terimin ilk kez başlıkta ya da kalın geçtiği ders, yani tanımın yeri, 8 puan daha alır */
const terimYeri = () => YER ??= (() => {
  const P = TERIM.map(() => ({})), ilk = new Set();
  DERS.forEach((D, c) => D.forEach((d, i) => {
    const say = (s, n) => { for (const m of s.matchAll(AD)) { const t = ANLAM.get(sade(m[0])), x = P[TERIM.indexOf(t)]; if (!x) continue; if ((n === 3 || n === 5) && !ilk.has(t)) { ilk.add(t); n += 8; } x[c + '-' + i] = (x[c + '-' + i] || 0) + n; } };
    say(d.ad, 8); d.kart.filter(k => k.t === '=').forEach(k => { say(k.b, 5); k.x.forEach(s => { say(s, 1); if (!/-s\d+$/.test(k.id)) (s.match(/\*\*(.+?)\*\*/g) || []).forEach(b => say(b, 3)); }); });
  }));
  /* Ek almış terimler (ortam değişkeninden gibi) yukarıda tutmaz, onları düz metinde ara */
  P.forEach((x, n) => { if (!Object.keys(x).length) for (const k of aramaDizini()) for (const a of [TERIM[n][0], TERIM[n][1]]) if (a.length > 3 && k.d.includes(duz(a))) x[k.c + '-' + k.i] = (x[k.c + '-' + k.i] || 0) + 1; });
  return P.map(x => Object.entries(x).sort((a, b) => b[1] - a[1])[0]?.[0]);
})();
const MUL = MULAKAT.trim().split(/\n(?=\? )/).map(s => { const [b, ...x] = s.split('\n'), [id, yer, tr, en] = b.slice(2).split(' | '), al = p => x.filter(l => l.startsWith(p + ' ')).map(l => l.slice(2)); return {id, yer: yer.split(' '), tr, en, nokta: al('-'), cevap: al('>').join(' '), ing: al('<').join(' ')}; });
const sekil = (s, n = 99) => `<svg class="fig" viewBox="0 0 320 190" role="img" aria-label="${kac(s.ad)}">${s.adim.map((a, i) => `<g class="lay"${i > n ? ' hidden' : ''}>${a.z}</g>`).join('')}</svg>`;
function kitap(c, i, yer) {
  const g = CAGLAR[c], tek = i !== null, H = tek ? 'h2' : 'h3';
  const yaz = i => {
    const d = DERS[c][i], s = SAHNE_DERS[c][i], [ilk, ...k] = d.kart.filter(k => k.t === '=');
    const kart = k => `<section${yer && k.id === `${c}-${i}-${yer}` ? ' class="hedef"' : ''}><${H}>${bicim(k.b)}</${H}><div class="metin${/-s\d+$/.test(k.id) ? ' ozet' : ''}">${govde(k)}</div></section>`;
    return `${tek ? '' : `<h2 class="dad">${i + 1}. ${kac(d.ad)}</h2>`}${kart(ilk)}<section><${H}>${kac(s.ad)}</${H}>${sekil(s)}<ol class="adimlar">${s.adim.map(a => `<li><b>${kac(a.ad)}${a.k ? ` (${kac(a.k)})` : ''}:</b> ${bicim(a.t)}</li>`).join('')}</ol></section>${k.map(kart).join('')}<div class="gorev"><${H}>Gerçek görev</${H}><p>${bicim(d.gorev)}</p></div>`;
  };
  const dizi = tek ? DERS.flatMap((D, c) => D.map((_, i) => c + '-' + i)) : DERS.map((_, c) => String(c)), y = dizi.indexOf(tek ? c + '-' + i : String(c)), ad = k => { const [c, i] = k.split('-'); return i === undefined ? CAGLAR[c].kod + ' ' + CAGLAR[c].ad : DERS[c][i].ad; };
  const yan = (k, s) => k === undefined ? '' : `<a class="btn sade" href="#oku/${k}">${s}: ${kac(ad(k))}</a>`, a = tek && dersAcik(c, i);
  sonOku = tek ? c + '-' + i : ''; document.title = 'PromptKale: ' + ad(dizi[y]);
  ana.innerHTML = `<article class="oku"><div class="sayfa dar"><p class="kyol"><a href="#oku">Kitap</a>${tek ? ` <a href="#oku/${c}">${g.kod} ${g.ad}</a>` : ''}</p><h1>${kac(tek ? DERS[c][i].ad : g.kod + ' ' + g.ad)}</h1>${tek ? yaz(i) : DERS[c].map((_, i) => yaz(i)).join('')}<div class="sira kalt">${tek ? `<button id="coz" ${a ? '' : 'disabled'}>${a ? 'Sorularını çöz' : 'Soruları için önceki dersi bitir'}</button>` : ''}${window.top === window ? '<button class="sade" id="yazdir">Yazdır ya da PDF yap</button>' : ''}</div><div class="sira kalt">${yan(dizi[y - 1], 'Önceki')}${yan(dizi[y + 1], 'Sonraki')}</div></div></article>`;
  if (a) $('#coz').onclick = () => dersBasla(c, i);
  if ($('#yazdir')) $('#yazdir').onclick = () => print();
}

function git() {
  const [h0, alt] = location.hash.slice(1).split(/\/(.*)/), h = Object.hasOwn(SAYFA, h0) ? h0 : 'yol', sekme = '#' + (h === 'mulakat' ? 'tekrar' : h);
  document.title = 'PromptKale: sıfırdan AI güvenliği';
  document.querySelectorAll('nav a').forEach(a => a.hash === sekme ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); SAYFA[h](alt); sayac();
}
const kaydir = () => { const y = $('.hedef'); y ? y.scrollIntoView({block: y.matches('section') ? 'start' : 'center'}) : scrollTo(0, 0); };
addEventListener('hashchange', () => { git(); kaydir(); });

/* Telefonun geri tuşu dersi kapatır, siteden çıkarmaz */
try { history.scrollRestoration = 'manual'; } catch {}
const gecmis = ac => { try { if (ac) history.pushState({ders: 1}, ''); else if (history.state?.ders) history.back(); } catch {} };
addEventListener('popstate', () => { if (!R || history.state?.ders) return; if (R.mod === 'ders' || R.sor || R.p === 0 || R.p >= R.ids.length) return kapat(); gecmis(1); $('#cik').click(); });

/* Ders motoru */
let R = null, cevap = null, bitti = false, ileri = null;
function dersBasla(c, i, bastan) {
  const t = dersIds(c, i), k = c + '-' + i, y = S.yarim[k], p = bastan ? 0 : yarimYer(c, i), r = {mod: 'ders', ad: DERS[c][i].ad, c, i, ids: t};
  if (bastan) S.yarim[k] = {z: Date.now()};
  if (p) Object.assign(r, {ids: [...t, ...(y.ek || []).filter(x => KART[x])], n: t.length, p, en: p, dogru: y.d || 0, yanlis: Object.fromEntries((y.y || []).map(x => [x, 1])), kaldi: 1});
  basla(r);
}
/* Sınavda her dersten en az bir soru çıkar */
function sinavBasla(c) {
  const her = DERS[c].map(d => karis(d.kart.filter(soruMu).map(k => k.id))), ilk = her.map(a => a.pop()), kalan = karis(her.flat());
  basla({mod: 'sinav', ad: CAGLAR[c].kod + ' sınavı', c, ids: karis([...ilk, ...kalan.slice(0, Math.max(0, 12 - ilk.length))])});
}
function basla(r) { const yeni = dk.hidden; R = {p: 0, en: 0, n: r.ids.length, dogru: 0, yanlis: {}, ...r}; dk.hidden = false; document.body.style.overflow = 'hidden'; if (yeni) gecmis(1); kart(); }
function kapat(hedef) {
  if (R?.mod === 'ders') kaydet();
  R = null; ileri = null; dk.hidden = true; document.body.style.overflow = '';
  if (hedef) { try { history.replaceState(null, '', hedef); } catch { location.hash = hedef; } git(); return kaydir(); }
  gecmis(0); git(); $('.simdi')?.scrollIntoView({block: 'center'});
}
/* İleri giderken cevaplanmış sorular, geri giderken bütün sorular atlanır */
function gec() { do R.p++; while (R.p < R.en && soruMu(KART[R.ids[R.p]])); kart(); }
function don() { do R.p--; while (R.p > 0 && soruMu(KART[R.ids[R.p]])); R.geri = 1; kart(); R.geri = 0; }
const cag = () => R.c ?? +R.ids[Math.min(R.p, R.ids.length - 1)].split('-')[0];
function iskelet(ic, alt, geri = don) {
  const g = geri && R.mod === 'ders' && R.p > 0;
  dk.innerHTML = `<div class="dust"><button class="sade" id="cik" aria-label="Çık">✕</button><div class="bar" role="progressbar" aria-label="İlerleme" aria-valuenow="${Math.round(R.p / R.ids.length * 100)}"><i style="width:${R.p / R.ids.length * 100}%"></i></div></div><div class="dic">${R.kaldi ? '<div class="kaldi"><span>Kaldığın yerden devam ediyorsun.</span><button class="sade" id="bas">Baştan başla</button></div>' : ''}${ic}</div><div class="dalt" aria-live="polite">${g ? '<button class="sade" id="ge" aria-label="Geri">←</button>' : ''}${alt}</div>`;
  if (g) $('#ge').onclick = geri;
  if (R.kaldi) { $('#bas').onclick = () => dersBasla(R.c, R.i, 1); R.kaldi = 0; }
  $('#cik').onclick = () => { if (R.mod === 'ders' || R.sor || R.p === 0 || R.p >= R.ids.length) return kapat(); R.sor = 1; const a = $('.dalt'), eski = [...a.childNodes], cls = a.className; a.className = 'dalt'; a.innerHTML = '<div><b>Çıkarsan bu turdaki ilerlemen gider.</b></div>'; const e = document.createElement('button'), h = document.createElement('button'); h.className = 'sade'; h.textContent = 'Yine de çık'; e.textContent = 'Devam et'; h.onclick = () => kapat(); e.onclick = () => { R.sor = 0; a.className = cls; a.replaceChildren(...eski); }; a.append(h, e); e.focus(); };
}
/* Karakter kendini tanıtır, balonlar tek tek gelir */
function sohbet(k) {
  const s = SAHNE_DERS[k.c][k.i], B = [[0, s.anlat], [1, s.soru], [0, 'Gel, adım adım çizerek göstereyim: ' + s.ad]]; let n = 0;
  iskelet(`<div class="talk">${karakter(k.c, k.i)}<h2>${kac(s.selam)}</h2></div><ul class="chat"></ul>`, '<button id="ile"></button>');
  ileri = () => { if (n >= B.length) return gec(); const [ben, t] = B[n++], li = document.createElement('li'); if (ben) li.className = 'me'; li.textContent = t; $('.chat').append(li); $('#ile').textContent = n < B.length ? (B[n][0] ? 'Sor' : 'Dinle') : 'Göster'; li.scrollIntoView({block: 'nearest'}); };
  do ileri(); while (R.geri && n < B.length); $('#ile').onclick = () => ileri(); $('#ile').focus({preventScroll: true});
}
/* Çizim her adımda bir parça büyür */
function sahneAdim(k) {
  const s = SAHNE_DERS[k.c][k.i], A = s.adim; let r = R.geri ? A.length - 1 : 0;
  iskelet(`<h2>${kac(s.ad)}</h2>${sekil(s, r)}<div class="say" aria-live="polite"></div><ul class="terms"></ul>`, '<button id="ile"></button>', () => { if (!r) return don(); r--; ciz(); });
  const ciz = () => { dk.querySelectorAll('.lay').forEach((g, i) => g.toggleAttribute('hidden', i > r)); const a = A[r]; $('.say').innerHTML = `<h3>${r ? r === A.length - 1 ? 'Son adım' : 'Şimdi' : 'Önce'}: <em>${kac(a.ad)}${a.k ? ', ' + kac(a.k) : ''}</em></h3><p>${bicim(a.t)}</p>`; $('.terms').innerHTML = A.slice(0, r).map(a => `<li>${a.k ? `<b>${kac(a.k)}</b> ` : ''}${kac(a.ad)}</li>`).join(''); $('#ile').textContent = r === A.length - 1 ? 'Anladım' : `Sonraki adım (${r + 1}/${A.length})`; };
  ciz(); ileri = () => { if (r === A.length - 1) return gec(); r++; ciz(); };
  $('#ile').onclick = () => ileri(); $('#ile').focus({preventScroll: true});
}
function kart() {
  if (R.p >= R.ids.length) return son();
  if (R.p >= R.en) { R.en = R.p; yarimYaz(R.p); yerel(); }
  const k = KART[R.ids[R.p]], al = p => k.x.filter(s => s.startsWith(p)).map(s => s.slice(p.length)); cevap = null; bitti = false; R.sor = 0;
  if (k.t === 'C') return sohbet(k);
  if (k.t === 'Z') return sahneAdim(k);
  const acik = al('! ').join(' ');
  if (k.t === '=') {
    iskelet(`<h2>${bicim(k.b)}</h2><div class="metin${/-s\d+$/.test(k.id) ? ' ozet' : ''}">${govde(k)}</div>`, '<button id="ile">Anladım</button>');
    ileri = gec; $('#ile').onclick = gec; $('#ile').focus({preventScroll: true}); return;
  }
  const dy = k.t === 'D' || k.t === 'Y', baslik = dy ? 'Doğru mu, yanlış mı?' : bicim(k.b); let ic = '';
  const sec = dy ? ['Doğru', 'Yanlış'] : k.t === '?' ? karis([...al('+ '), ...al('- ')]) : null, dogru = dy ? (k.t === 'D' ? 'Doğru' : 'Yanlış') : al('+ ')[0];
  const cift = k.t === 'M' ? k.x.filter(s => s.includes(' :: ')).map(s => s.split(' :: ')) : null, adim = k.t === 'S' ? al('> ') : null;
  if (sec) ic = (dy ? `<p class="metin">${bicim(k.b)}</p>` : '') + `<div class="sec">${sec.map((s, i) => `<button data-i="${i}">${bicim(s)}</button>`).join('')}</div>`;
  if (cift) { const sag = karis(cift.map(c => c[1])); ic = `<div class="par"><div>${karis(cift.map((_, i) => i)).map(i => `<button data-l="${i}">${bicim(cift[i][0])}</button>`).join('')}</div><div>${sag.map(s => `<button data-r="${kac(s)}">${bicim(s)}</button>`).join('')}</div></div>`; }
  if (adim) ic = '<div class="dizi" aria-label="Sıran"></div><div class="havuz"></div>';
  if (k.t === 'K') ic = `<div class="term"><label>&gt; <input id="yazi" aria-label="Cevabın" autocomplete="off" autocapitalize="off" spellcheck="false"></label><pre id="cikti"></pre></div>`;
  const satir = k.t === 'H' ? k.x.filter(s => /^[.*]( |$)/.test(s)).map(s => [s[0] === '*', s.slice(2)]) : null;
  if (satir) ic = `<div class="kod">${satir.map((s, i) => `<button data-i="${i}">${kac(s[1])}</button>`).join('')}</div>`;
  iskelet(`<h2>${baslik}</h2>${ic}`, cift ? '<div>Soldan birini, sonra sağdan eşini seç.</div>' : '<button id="kon" disabled>Kontrol et</button>');
  const dic = $('.dic'), kon = $('#kon');
  const anlatim = () => { if (k.konu?.length) dic.insertAdjacentHTML('beforeend', `<details class="anlatim"><summary>Anlatımı aç: ${bicim(k.konu.at(-1).b)}${k.konu.length > 1 ? ` ve ${k.konu.length - 1} kart daha` : ''}</summary>${k.konu.map(b => `<div class="metin">${k.konu.length > 1 ? `<h3>${bicim(b.b)}</h3>` : ''}${govde(b)}</div>`).join('')}</details>`); };
  if (R.mod !== 'sinav') anlatim();
  const sonuc = (ok, dg) => {
    if (bitti) return; bitti = true; const ilk = !R.yanlis[k.id];
    if (ok && ilk) R.dogru++; if (!ok) R.yanlis[k.id] = 1;
    const eski = S.kutu[k.id];
    if (ilk) {
      const b = ok ? Math.min(5, eski ? eski.b + (eski.d <= gun() ? 1 : 0) : 1) : 0;
      if (!(ok && eski && eski.d > gun())) S.kutu[k.id] = {b, d: gun([1, 3, 7, 16, 35, 90][b])};
      else if (!eski.b) eski.b = 1; /* vaktinden önce bildi: zorlandıklarından çıkar, tarihi aynı kalır */
    }
    if (!ok && R.mod !== 'sinav') R.ids.push(k.id);
    yarimYaz(R.p + 1); kaydet();
    dic.querySelectorAll('button:not(.trm)').forEach(b => b.disabled = true);
    if (R.mod === 'sinav') anlatim();
    const a = $('.dalt'); a.className = 'dalt ' + (ok ? 'ok' : 'bad');
    a.innerHTML = `<div><b>${ok ? ['Çaktın!', 'Aynen öyle', 'Tertemiz'][R.p % 3] : 'Olmadı' + (R.mod === 'sinav' ? '' : ', birazdan yine soracağım')}</b>${!ok && dg ? `<p>Doğrusu: ${bicim(dg)}</p>` : ''}${acik ? `<p>${bicim(acik)}</p>` : ''}</div><button id="ile">Devam</button>`;
    ileri = gec; $('#ile').onclick = gec; $('#ile').focus();
  };
  ileri = () => { if (kon && !kon.disabled) kon.click(); };
  if (sec || satir) {
    const bt = [...dic.querySelectorAll('[data-i]')];
    bt.forEach(b => b.onclick = () => { bt.forEach(x => x.classList.toggle('on', x === b)); cevap = +b.dataset.i; kon.disabled = false; });
    kon.onclick = () => { const dogruMu = i => sec ? sec[i] === dogru : satir[i][0]; bt.forEach((b, i) => { b.classList.remove('on'); if (dogruMu(i)) b.classList.add('dogru'); else if (i === cevap) b.classList.add('yanlis'); }); sonuc(dogruMu(cevap), sec ? dogru : ''); };
  }
  if (k.t === 'K') {
    const y = $('#yazi'), n = s => s.trim().replace(/\s+/g, ' ').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").toLowerCase(), kabul = al('$ ')[0].split(' || '); y.focus();
    y.oninput = () => kon.disabled = !y.value.trim();
    kon.onclick = () => { const ok = kabul.some(s => n(s) === n(y.value)); y.disabled = true; if (ok) $('#cikti').textContent = al('< ').join('\n'); sonuc(ok, '^' + kabul[0] + '^'); };
  }
  if (adim) {
    const sira = karis(adim.map((_, i) => i)); let konan = [];
    if (sira.every((x, i) => x === i)) sira.reverse();
    const ciz = () => { const f = i => `<button data-a="${i}">${bicim(adim[i])}</button>`; $('.dizi').innerHTML = konan.map(f).join('') || 'Adımlara sırayla dokun'; $('.havuz').innerHTML = sira.filter(i => !konan.includes(i)).map(f).join(''); dic.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const i = +b.dataset.a; konan = konan.includes(i) ? konan.filter(x => x !== i) : [...konan, i]; ciz(); }); kon.disabled = konan.length < adim.length; };
    ciz(); kon.onclick = () => { const ok = konan.every((x, i) => x === i); dic.querySelectorAll('.dizi button').forEach((b, i) => b.classList.add(konan[i] === i ? 'dogru' : 'yanlis')); sonuc(ok, adim.map((s, i) => (i + 1) + ') ' + s).join('  ')); };
  }
  if (cift) {
    let sol = null, kalan = cift.length, hata = 0; ileri = null;
    dic.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { dic.querySelectorAll('[data-l]').forEach(x => x.classList.toggle('on', x === b)); sol = b; });
    dic.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { if (!sol) return; const s = sol; if (cift[+s.dataset.l][1] === b.dataset.r) { for (const x of [s, b]) { x.classList.remove('on', 'yanlis'); x.classList.add('dogru'); x.disabled = true; } sol = null; if (!--kalan) sonuc(hata < 2, ''); } else { hata++; b.classList.add('yanlis'); setTimeout(() => b.classList.remove('yanlis'), 500); } });
  }
}
function son() {
  const ders = R.mod === 'ders', sinav = R.mod === 'sinav', soru = [...new Set(R.ids)].filter(i => soruMu(KART[i])).length, sinir = Math.ceil(soru * .8), gecti = !sinav || R.dogru >= sinir, key = R.c + '-' + R.i, puan = R.dogru * 3 + (ders && !S.done[key] ? 15 : 0) + (sinav && gecti && !S.sinav[R.c] ? 60 : 0);
  R.kaldi = 0;
  if (!R.odendi) { R.odendi = 1; if (ders) { S.done[key] = 1; S.yarim[key] = {z: Date.now()}; } if (sinav && gecti) S.sinav[R.c] = 1; xpVer(puan); kaydet(); }
  const g = ders ? DERS[R.c][R.i].gorev : '', n = ders || sinav && gecti ? siradaki() : null, bak = {};
  if (sinav) for (const x in R.yanlis) { const d = x.split('-', 2).join('-'); bak[d] = (bak[d] || 0) + 1; }
  const zayif = Object.entries(bak).sort((a, b) => b[1] - a[1]);
  iskelet(`<div class="son">${maskot(sinav && gecti ? Math.min(6, R.c + 1) : cag(), !gecti)}<h2>${sinav ? (gecti ? (R.c < 6 ? CAGLAR[R.c + 1].ad + ' kapısı açıldı' : 'Uzaydasın! Yolun tamamı bitti') : 'Bu sefer olmadı') : 'Bitti: ' + kac(R.ad)}</h2><p class="metin">${soru} sorudan ${R.dogru} tanesini ilk denemede bildin. +${puan} puan.${sinav && !gecti ? ` Geçmek için ${sinir} gerekiyor. Yanlışların Tekrar kutusunda.` : ''}${n ? ` Sırada: ${n.i < 0 ? CAGLAR[n.c].kod + ' sınavı' : kac(DERS[n.c][n.i].ad)}.` : ''}</p>${zayif.length ? `<div class="gorev"><h3>Bu derslere bir daha bak</h3>${zayif.map(([k, s]) => `<p class="bak"><button class="sade" data-oku="${k}">${kac(DERS[R.c][k.split('-')[1]].ad)}</button> ${s} yanlış</p>`).join('')}</div>` : ''}${g ? `<div class="gorev"><h3>Gerçek görev</h3><p>${bicim(g)}</p><label class="tik"><input type="checkbox" id="gy" ${S.gorev[key] ? 'checked' : ''}>Yaptım</label></div>` : ''}</div>`,
    n ? `<button class="sade" id="yola">Yola dön</button><button id="ile">${n.i < 0 ? CAGLAR[n.c].kod + ' sınavına gir' : 'Sıradaki ders'}</button>` : '<button id="ile">Yola dön</button>', null);
  if (g) $('#gy').onchange = e => gorevIsaret(key, e.target.checked);
  dk.querySelectorAll('[data-oku]').forEach(b => b.onclick = () => kapat('#oku/' + b.dataset.oku));
  if (n) $('#yola').onclick = () => kapat();
  ileri = () => !n ? kapat() : n.i < 0 ? sinavBasla(n.c) : dersBasla(n.c, n.i); $('#ile').onclick = () => ileri();
}
addEventListener('keydown', e => {
  if (!R) return; const yazi = e.target.closest?.('input');
  if (e.key === 'Escape') return $('#cik').click();
  if (e.key === 'Enter' && !e.target.closest('button,summary') && ileri) { e.preventDefault(); ileri(); }
  if (e.key === 'ArrowLeft' && !yazi) $('#ge')?.click();
  if (e.key === 'ArrowRight' && !yazi && R.p < R.ids.length && !soruMu(KART[R.ids[R.p]])) ileri?.();
  if (/^[1-9]$/.test(e.key) && !yazi) dk.querySelectorAll('.sec button,.kod button')[e.key - 1]?.click();
  if (e.key === 'Tab') { const f = [...dk.querySelectorAll('button:not(:disabled),input:not(:disabled),summary')]; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } }
});
/* Yeni sürüm gelirse yarım kalan ders geri açılır */
window.claude?.hot?.snapshot?.(() => ({R}));
const ac = d => { git(); kaydir(); if (d?.R?.ids?.every(i => KART[i])) { R = {en: d.R.p, n: new Set(d.R.ids).size, ...d.R}; dk.hidden = false; document.body.style.overflow = 'hidden'; kart(); } bagla(); };
window.claude?.hot?.ready ? window.claude.hot.ready(ac) : ac(window.claude?.hot?.data);

/* Telefona kurulabilsin ve internetsiz açılsın: yalnız kendi sitesinde */
if (/\.github\.io$|^localhost$/.test(location.hostname) && 'serviceWorker' in navigator) {
  document.head.insertAdjacentHTML('beforeend', '<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="gorsel/ikon-192.png">');
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
}
