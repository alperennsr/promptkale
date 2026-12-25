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
    if (s.startsWith('# ')) { d = {ad: s.slice(2), kart: [], n: 0, e: 0, s: 0, f: 0, son: [], bilgi: true}; dersler.push(d); k = null; }
    else if (m = s.match(/^G: (.*)/)) { d.gorev = m[1]; k = null; }
    else if (m = s.match(/^([=?]|[DYMSKH]:)([+*~]?) (.*)/)) { k = {t: m[1][0], b: m[3], x: [], id: `${c}-${dersler.length - 1}-${m[2] === '+' ? 'e' + d.e++ : m[2] === '~' ? 'f' + d.f++ : m[2] ? 's' + d.s++ : d.n++}`, konu: m[1] === '=' ? null : d.son}; if (m[1] === '=') { if (m[2] !== '*') d.son = d.bilgi ? [...d.son, k] : [k]; d.bilgi = true; } else d.bilgi = false; d.kart.push(k); }
    else if (k && s.trim()) k.x.push(s);
  }
  return dersler;
}
const DERS = RAW.map(coz), KART = {};
DERS.flat().forEach(d => d.kart.forEach(k => KART[k.id] = k));
DERS.forEach((D, c) => D.forEach((_, i) => { KART[`${c}-${i}-sohbet`] = {t: 'C', c, i, x: []}; KART[`${c}-${i}-sahne`] = {t: 'Z', c, i, x: []}; }));
const soruMu = k => !'=CZ'.includes(k.t);
/* Sözlükteki terimlere dokununca kısa açıklama açılır. Kart başına her terim bir kez işaretlenir */
const TERIM = SOZLUK.trim().split('\n').map(s => s.split('|')), BUL = new Map();
const sade = s => s.toLocaleLowerCase('tr').replace(/ı/g, 'i');
for (const t of TERIM) for (const a of [t[0], t[1]]) if (a.length > 2) for (const b of [a, a[0].toLocaleLowerCase('tr') + a.slice(1)]) BUL.set(b, t);
const ANLAM = new Map([...BUL].map(([a, t]) => [sade(a), t]));
const AD = new RegExp('(?<![\\p{L}\\d])(' + [...BUL.keys()].sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).join('|') + ')(?![\\p{L}\\d])', 'giu');
const terimle = (h, gor) => h.split(/(<code>.*?<\/code>|<[^>]+>|&#\d+;)/).map((p, i) => i % 2 ? p : p.replace(AD, s => { const t = ANLAM.get(sade(s)); if (!t || gor.has(t)) return s; gor.add(t); return `<button type="button" class="trm" data-t="${TERIM.indexOf(t)}" aria-expanded="false">${s}</button>`; })).join('');
dk.addEventListener('click', e => { const b = e.target.closest('.trm'); if (!b) return; const p = b.closest('p'), eski = p.nextElementSibling, ayni = eski?.classList.contains('tanim') && eski.dataset.t === b.dataset.t; b.closest('.metin').querySelectorAll('.tanim').forEach(x => x.remove()); dk.querySelectorAll('.trm').forEach(x => x.setAttribute('aria-expanded', 'false')); if (ayni) return; const t = TERIM[b.dataset.t]; b.setAttribute('aria-expanded', 'true'); p.insertAdjacentHTML('afterend', `<div class="tanim" role="status" data-t="${b.dataset.t}"><b>${kac(t[1])}</b> <span lang="en">${kac(t[0])}</span><br>${kac(t[2])}</div>`); });
function govde(k) {
  let h = '', pre = []; const gor = new Set(), dok = () => { if (pre.length) { h += `<pre>${kac(pre.join('\n'))}</pre>`; pre = []; } };
  for (const s of k.x) { if (s[0] === '|') pre.push(s.replace(/^\| ?/, '')); else { dok(); h += `<p>${terimle(bicim(s), gor)}</p>`; } } dok(); return h;
}

/* Kayıt: önce tarayıcı, yayınlanan sayfada ayrıca hesap */
const BOS = () => ({xp: 0, done: {}, sinav: {}, gunler: {}, kutu: {}, gorev: {}, lab: {}, hedef: 60});
const ANAHTAR = 'cakmak-v1'; let S = BOS(), bulut = null, yaz = false, tekrarYaz = false;
const birles = (a, b) => { const r = {...BOS(), ...a}; for (const n of ['done', 'sinav', 'gorev', 'lab']) r[n] = {...b[n], ...a[n]}; r.gunler = {...a.gunler}; for (const g in b.gunler || {}) r.gunler[g] = Math.max(r.gunler[g] || 0, b.gunler[g]); r.kutu = {...a.kutu}; for (const i in b.kutu || {}) if (!r.kutu[i] || b.kutu[i].d > r.kutu[i].d) r.kutu[i] = b.kutu[i]; r.xp = Math.max(a.xp || 0, b.xp || 0); return r; };
try { S = birles(JSON.parse(localStorage.getItem(ANAHTAR)) || {}, {}); } catch {}
async function buluta() { if (!bulut) return; if (yaz) { tekrarYaz = true; return; } yaz = true; try { await bulut.set(JSON.parse(JSON.stringify(S))); } catch {} yaz = false; if (tekrarYaz) { tekrarYaz = false; buluta(); } }
function kaydet() { try { localStorage.setItem(ANAHTAR, JSON.stringify(S)); } catch {} buluta(); sayac(); }
async function bagla() { try { const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]); if (!db || !user) return; const id = await user.id(); if (!id) return; const ref = db.doc('data/users/' + id + '/ilerleme'), sn = await ref.get(); if (sn.metadata?.fromCache && !sn.exists) return; if (sn.exists) S = birles(S, sn.data()); bulut = ref; kaydet(); if (dk.hidden && !/^#(lab|soz)/.test(location.hash)) git(); } catch {} }
const xpVer = n => { S.xp += n; S.gunler[gun()] = (S.gunler[gun()] || 0) + n; };
const seri = () => { let n = 0, i = S.gunler[gun()] ? 0 : -1; while (S.gunler[gun(i)]) { n++; i--; } return n; };
function sayac() { $('#sayac').innerHTML = `<span>${seri()} gün seri</span><span>${S.xp} puan</span>`; }

const cagAcik = c => c === 0 || !!S.sinav[c - 1];
const dersAcik = (c, i) => cagAcik(c) && (i === 0 || !!S.done[c + '-' + (i - 1)] || !!S.sinav[c]);
function siradaki() { for (let c = 0; c < DERS.length; c++) { const i = DERS[c].findIndex((_, i) => !S.done[c + '-' + i]); if (S.sinav[c] && (i < 0 || !S.done[c + '-0'])) continue; return {c, i}; } return null; }

/* Sayfalar */
const SAYFA = {
  yol() {
    const n = siradaki(), bas = Object.keys(S.done).length === 0, m = n ? n.c : 6;
    ana.innerHTML = `<section class="giris"><div><h1>Taş devrinden uzay çağına AI güvenliği</h1><p>${n ? (bas ? 'Bilgisayarı hiç bilmesen de olur. Her şey gerçekte nasıl çalışıyorsa öyle, adım adım anlatılıyor.' : `Sıradaki: ${CAGLAR[n.c].ad}, ${n.i < 0 ? 'çağ sınavı' : kac(DERS[n.c][n.i].ad)}.`) : 'Bütün çağları geçtin. Tekrar ve gerçek görevlerle sıcak tut.'}</p>${n ? `<button id="devam">${bas ? 'İlk derse başla' : 'Devam et'}</button>` : '<a class="btn" href="#tekrar">Tekrara git</a>'}</div>${maskot(m)}</section>` +
    CAGLAR.map((g, c) => `<section class="cag" id="cag${c}" style="--yer:${g.yer};--yazi:${g.yazi};--dug:${g.dug};--dugy:${g.dugy}">${sahne(c)}<div class="cagust"><h2>${g.kod} ${g.ad}</h2><p>${g.alt}</p></div><ol class="yolu">${DERS[c].map((d, i) => { const b = S.done[c + '-' + i], a = dersAcik(c, i), s = n && n.c === c && n.i === i; return `<li style="--k:${[0, 1.6, 3, 3.6, 2.8, 1.4, .2, 1.4, 2.8][i % 9]}"><button class="dugum ${s ? 'simdi' : ''}" data-ders="${c}-${i}" ${a ? '' : 'disabled'} aria-label="${kac(d.ad)}${b ? ', bitti' : a ? '' : ', kilitli'}">${b ? '✓' : i + 1}</button><div><b>${kac(d.ad)}</b><small>${b ? 'Bitti, yine oynayabilirsin' : a ? d.kart.length + 2 + ' adım' : 'Kilitli'}</small></div></li>`; }).join('')}<li class="sinav"><button data-sinav="${c}" ${cagAcik(c) ? '' : 'disabled'}>${S.sinav[c] ? 'Sınav geçildi, tekrar çöz' : cagAcik(c) ? g.kod + (DERS[c].every((_, i) => S.done[c + '-' + i]) ? ' sınavına gir' : ' sınavı: dersler bitmeden anlatılmamış konu çıkar') : g.kod + ' sınavı kilitli'}</button></li></ol></section>`).join('');
    ana.querySelectorAll('[data-ders]').forEach(b => b.onclick = () => dersBasla(...b.dataset.ders.split('-').map(Number)));
    ana.querySelectorAll('[data-sinav]').forEach(b => b.onclick = () => sinavBasla(+b.dataset.sinav));
    if ($('#devam')) $('#devam').onclick = () => n.i < 0 ? sinavBasla(n.c) : dersBasla(n.c, n.i);
  },
  tekrar() {
    const hepsi = Object.keys(S.kutu).filter(i => KART[i]), vakti = hepsi.filter(i => S.kutu[i].d <= gun());
    ana.innerHTML = `<div class="sayfa"><h1>${vakti.length ? vakti.length + ' soru unutulmak üzere' : hepsi.length ? 'Bugünlük tekrar bitti' : 'Tekrar kutun boş'}</h1><p>${hepsi.length ? 'Yanlış yaptığın soru yarın, bildiğin soru giderek uzayan aralıklarla geri gelir: 3, 7, 16, 35, 90 gün.' : 'Bir ders bitirince soruları buraya düşer ve tam unutacağın zaman geri gelir.'}</p><div class="sira">${vakti.length ? '<button id="tk">Tekrara başla</button>' : ''}${hepsi.length ? '<button class="sade" id="kr">Karışık 12 soru</button>' : '<a class="btn" href="#yol">Yola dön</a>'}</div>${hepsi.length ? `<h2>Hafıza durumun</h2>${['Yeni ya da zor', 'Isınıyor', 'Oturuyor', 'Sağlam'].map((a, i) => { const s = hepsi.filter(x => Math.min(3, S.kutu[x].b >> (S.kutu[x].b > 3 ? 1 : 0)) === i).length; return `<div class="ilerle"><span>${a}</span><div class="bar"><i style="width:${s / hepsi.length * 100}%"></i></div><b>${s}</b></div>`; }).join('')}` : ''}</div>`;
    if ($('#tk')) $('#tk').onclick = () => basla({mod: 'tekrar', ad: 'Tekrar', ids: karis(vakti).slice(0, 12)});
    if ($('#kr')) $('#kr').onclick = () => basla({mod: 'tekrar', ad: 'Karışık', ids: karis(hepsi).slice(0, 12)});
  },
  laboratuvar() { labCiz(ana, S, i => { if (!S.lab[i]) { S.lab[i] = 1; xpVer(40); kaydet(); } }); },
  sozluk() {
    const T = SOZLUK.trim().split('\n').map(s => s.split('|'));
    ana.innerHTML = `<div class="sayfa"><h1>Sözlük</h1><p>İngilizcesi solda, çünkü iş ilanında ve raporda onu göreceksin.</p><input id="ara" type="search" placeholder="Terim ara" aria-label="Terim ara"><div id="terimler"></div></div>`;
    const ciz = () => { const q = duz($('#ara').value), r = T.filter(t => duz(t.join(' ')).includes(q)); $('#terimler').innerHTML = r.map(t => `<div class="terim"><div><b lang="en">${kac(t[0])}</b>${kac(t[1])}</div><p>${kac(t[2])}</p></div>`).join('') || '<p style="margin-top:20px">Bu terim yok. Daha kısa bir parça dene.</p>'; };
    $('#ara').oninput = ciz; ciz();
  },
  ben() {
    const g = Array.from({length: 7}, (_, i) => gun(i - 6)), mx = Math.max(S.hedef, ...g.map(x => S.gunler[x] || 0)), bugun = S.gunler[gun()] || 0;
    const gorev = DERS.flatMap((D, c) => D.map((d, i) => ({k: c + '-' + i, d, c}))).filter(x => S.done[x.k] || S.gorev[x.k]);
    ana.innerHTML = `<div class="sayfa"><h1>${bugun >= S.hedef ? 'Bugünün hedefi tamam' : `Bugün ${S.hedef - bugun} puan kaldı`}</h1><p>Günlük hedefin ${S.hedef} puan.</p><div class="sira">${[30, 60, 120].map(h => `<button class="${S.hedef === h ? '' : 'sade'}" data-h="${h}">${h} puan</button>`).join('')}</div>
    <h2>Son yedi gün</h2><div class="hafta">${g.map(x => `<div>${S.gunler[x] || 0}<i style="height:${(S.gunler[x] || 0) / mx * 125}px"></i>${new Date(x + 'T12:00').toLocaleDateString('tr', {weekday: 'short'})}</div>`).join('')}</div>
    <h2>Çağlar</h2>${CAGLAR.map((a, c) => { const n = DERS[c].filter((_, i) => S.done[c + '-' + i]).length; return `<div class="ilerle"><span>${a.kod} ${a.ad}</span><div class="bar"><i style="width:${n / DERS[c].length * 100}%"></i></div><b>${n}/${DERS[c].length}</b></div>`; }).join('')}
    <h2>Gerçek görevler</h2><p>Seni ustalaştıran kısım burası. Yaptıkça işaretle, her biri 20 puan.</p>${gorev.map(x => `<label class="tik" style="margin-top:10px"><input type="checkbox" id="g${x.k}" data-g="${x.k}" ${S.gorev[x.k] ? 'checked' : ''}><span><b>${kac(x.d.ad)}</b><br>${bicim(x.d.gorev)}</span></label>`).join('') || '<p>İlk dersini bitirince görevin burada belirir.</p>'}
    <h2>Yedek</h2><p>İlerlemen bu tarayıcıda durur. Başka cihaza taşımak için kodu kopyala, orada yapıştırıp yükle.</p><textarea id="yedek" rows="3" aria-label="Yedek kodu" placeholder="Yedek kodu"></textarea><div class="sira"><button id="kop">Kodumu kopyala</button><button class="sade" id="yuk">Yapıştırdığım kodu yükle</button></div><p id="ydurum" role="status"></p></div>`;
    ana.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { S.hedef = +b.dataset.h; kaydet(); SAYFA.ben(); });
    ana.querySelectorAll('[data-g]').forEach(b => b.onchange = () => gorevIsaret(b.dataset.g, b.checked));
    $('#kop').onclick = async () => { const k = btoa(JSON.stringify(S)); $('#yedek').value = k; try { await navigator.clipboard.writeText(k); $('#ydurum').textContent = 'Kopyalandı.'; } catch { $('#yedek').select(); $('#ydurum').textContent = 'Kod kutuda seçili, Ctrl+C ile kopyala.'; } };
    $('#yuk').onclick = () => { try { const y = JSON.parse(atob($('#yedek').value.trim())); if (typeof y.xp !== 'number' || !y.done) throw 0; S = birles(S, y); kaydet(); SAYFA.ben(); $('#ydurum').textContent = 'Yüklendi.'; } catch { $('#ydurum').textContent = 'Bu kod okunamadı. Tamamını kopyaladığından emin ol.'; } };
  }
};
function gorevIsaret(k, v) { if (v) { if (S.gorev[k] === undefined) xpVer(20); S.gorev[k] = 1; } else S.gorev[k] = 0; kaydet(); }
function git() { const h = SAYFA[location.hash.slice(1)] ? location.hash.slice(1) : 'yol'; document.querySelectorAll('nav a').forEach(a => a.hash === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); SAYFA[h](); sayac(); }
addEventListener('hashchange', () => { git(); scrollTo(0, 0); });

/* Ders motoru */
let R = null, cevap = null, bitti = false, ileri = null;
const dersBasla = (c, i) => basla({mod: 'ders', ad: DERS[c][i].ad, c, i, ids: (([ilk, ...k]) => [`${c}-${i}-sohbet`, ilk, `${c}-${i}-sahne`, ...k])(DERS[c][i].kart.map(k => k.id))});
const sinavBasla = c => basla({mod: 'sinav', ad: CAGLAR[c].kod + ' sınavı', c, ids: karis(DERS[c].flatMap(d => d.kart).filter(soruMu)).slice(0, 12).map(k => k.id)});
function basla(r) { R = {p: 0, dogru: 0, yanlis: {}, top: r.ids.length, ...r}; dk.hidden = false; document.body.style.overflow = 'hidden'; kart(); }
function kapat() { R = null; ileri = null; dk.hidden = true; document.body.style.overflow = ''; git(); const s = $('.simdi'); if (s) s.scrollIntoView({block: 'center'}); }
const cag = () => R.c ?? +R.ids[Math.min(R.p, R.ids.length - 1)].split('-')[0];
function iskelet(ic, alt) {
  dk.innerHTML = `<div class="dust"><button class="sade" id="cik" aria-label="Çık">✕</button><div class="bar" role="progressbar" aria-label="İlerleme" aria-valuenow="${Math.round(R.p / R.ids.length * 100)}"><i style="width:${R.p / R.ids.length * 100}%"></i></div></div><div class="dic">${ic}</div><div class="dalt" aria-live="polite">${alt}</div>`;
  $('#cik').onclick = () => { if (R.p === 0 || R.p >= R.ids.length) return kapat(); const a = $('.dalt'), eski = [...a.childNodes], cls = a.className; a.className = 'dalt'; a.innerHTML = '<div><b>Çıkarsan bu turdaki ilerlemen gider.</b></div>'; const e = document.createElement('button'), h = document.createElement('button'); h.className = 'sade'; h.textContent = 'Yine de çık'; e.textContent = 'Devam et'; h.onclick = kapat; e.onclick = () => { a.className = cls; a.replaceChildren(...eski); }; a.append(h, e); e.focus(); };
}
/* Karakter kendini tanıtır, balonlar tek tek gelir */
function sohbet(k) {
  const s = SAHNE_DERS[k.c][k.i], B = [[0, s.anlat], [1, s.soru], [0, 'Gel, adım adım çizerek göstereyim: ' + s.ad]]; let n = 0;
  iskelet(`<div class="talk">${karakter(k.c, k.i)}<h2>${kac(s.selam)}</h2></div><ul class="chat"></ul>`, '<button id="ile"></button>');
  ileri = () => { if (n >= B.length) { R.p++; return kart(); } const [ben, t] = B[n++], li = document.createElement('li'); if (ben) li.className = 'me'; li.textContent = t; $('.chat').append(li); $('#ile').textContent = n < B.length ? (B[n][0] ? 'Sor' : 'Dinle') : 'Göster'; li.scrollIntoView({block: 'nearest'}); };
  ileri(); $('#ile').onclick = () => ileri(); $('#ile').focus({preventScroll: true});
}
/* Çizim her adımda bir parça büyür */
function sahneAdim(k) {
  const s = SAHNE_DERS[k.c][k.i], A = s.adim; let r = 0;
  iskelet(`<h2>${kac(s.ad)}</h2><svg class="fig" viewBox="0 0 320 190" role="img" aria-label="${kac(s.ad)}">${A.map(a => `<g class="lay" hidden>${a.z}</g>`).join('')}</svg><div class="say" aria-live="polite"></div><ul class="terms"></ul>`, '<button class="sade" id="ge" aria-label="Önceki adım">←</button><button id="ile"></button>');
  const ciz = () => { dk.querySelectorAll('.lay').forEach((g, i) => g.toggleAttribute('hidden', i > r)); const a = A[r]; $('.say').innerHTML = `<h3>${r ? r === A.length - 1 ? 'Son adım' : 'Şimdi' : 'Önce'}: <em>${kac(a.ad)}${a.k ? ', ' + kac(a.k) : ''}</em></h3><p>${bicim(a.t)}</p>`; $('.terms').innerHTML = A.slice(0, r).map(a => `<li>${a.k ? `<b>${kac(a.k)}</b> ` : ''}${kac(a.ad)}</li>`).join(''); $('#ge').disabled = !r; $('#ile').textContent = r === A.length - 1 ? 'Anladım' : `Sonraki adım (${r + 1}/${A.length})`; };
  ciz(); ileri = () => { if (r === A.length - 1) { R.p++; return kart(); } r++; ciz(); };
  $('#ile').onclick = () => ileri(); $('#ge').onclick = () => { r--; ciz(); if (!r) $('#ile').focus(); }; $('#ile').focus({preventScroll: true});
}
function kart() {
  if (R.p >= R.ids.length) return son();
  const k = KART[R.ids[R.p]], al = p => k.x.filter(s => s.startsWith(p)).map(s => s.slice(p.length)); cevap = null; bitti = false;
  if (k.t === 'C') return sohbet(k);
  if (k.t === 'Z') return sahneAdim(k);
  const acik = al('! ').join(' ');
  if (k.t === '=') {
    iskelet(`<h2>${bicim(k.b)}</h2><div class="metin${/-s\d+$/.test(k.id) ? ' ozet' : ''}">${govde(k)}</div>`, '<button id="ile">Anladım</button>');
    ileri = () => { R.p++; kart(); }; $('#ile').onclick = ileri; $('#ile').focus({preventScroll: true}); return;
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
    const eski = S.kutu[k.id]; if (ilk) { const b = ok ? Math.min(5, eski ? eski.b + (eski.d <= gun() ? 1 : 0) : 1) : 0; if (!(ok && eski && eski.d > gun())) S.kutu[k.id] = {b, d: gun([1, 3, 7, 16, 35, 90][b])}; kaydet(); }
    if (!ok && R.mod !== 'sinav') R.ids.push(k.id);
    dic.querySelectorAll('button:not(.trm)').forEach(b => b.disabled = true);
    if (R.mod === 'sinav') anlatim();
    const a = $('.dalt'); a.className = 'dalt ' + (ok ? 'ok' : 'bad');
    a.innerHTML = `<div><b>${ok ? ['Çaktın!', 'Aynen öyle', 'Tertemiz'][R.p % 3] : 'Olmadı' + (R.mod === 'sinav' ? '' : ', birazdan yine soracağım')}</b>${!ok && dg ? `<p>Doğrusu: ${bicim(dg)}</p>` : ''}${acik ? `<p>${bicim(acik)}</p>` : ''}</div><button id="ile">Devam</button>`;
    ileri = () => { R.p++; kart(); }; $('#ile').onclick = ileri; $('#ile').focus();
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
  const soru = [...new Set(R.ids)].filter(i => soruMu(KART[i])).length, sinav = R.mod === 'sinav', gecti = !sinav || R.dogru >= Math.ceil(soru * .8), key = R.c + '-' + R.i; let puan = R.dogru * 3 + (R.mod === 'ders' ? (S.done[key] ? 0 : 15) : 0) + (sinav && gecti && !S.sinav[R.c] ? 60 : 0);
  if (!R.odendi) { R.odendi = 1; if (R.mod === 'ders') S.done[key] = 1; if (sinav && gecti) S.sinav[R.c] = 1; xpVer(puan); kaydet(); }
  const g = R.mod === 'ders' ? DERS[R.c][R.i].gorev : '';
  iskelet(`<div class="son">${maskot(sinav && gecti ? Math.min(6, R.c + 1) : cag(), !gecti)}<h2>${sinav ? (gecti ? (R.c < 6 ? CAGLAR[R.c + 1].ad + ' kapısı açıldı' : 'Uzaydasın! Yolun tamamı bitti') : 'Bu sefer olmadı') : 'Bitti: ' + kac(R.ad)}</h2><p class="metin">${soru} sorudan ${R.dogru} tanesini ilk denemede bildin. +${puan} puan.${sinav && !gecti ? ` Geçmek için ${Math.ceil(soru * .8)} gerekiyor. Yanlışların Tekrar kutusunda.` : ''}</p>${g ? `<div class="gorev"><h3>Gerçek görev</h3><p>${bicim(g)}</p><label class="tik"><input type="checkbox" id="gy" ${S.gorev[key] ? 'checked' : ''}>Yaptım</label></div>` : ''}</div>`, '<div></div><button id="ile">Yola dön</button>');
  if (g) $('#gy').onchange = e => gorevIsaret(key, e.target.checked);
  ileri = kapat; $('#ile').onclick = kapat;
}
addEventListener('keydown', e => {
  if (!R) return;
  if (e.key === 'Escape') return $('#cik').click();
  if (e.key === 'Enter' && !e.target.closest('button,summary') && ileri) { e.preventDefault(); ileri(); }
  if (/^[1-9]$/.test(e.key) && !e.target.closest('input')) dk.querySelectorAll('.sec button,.kod button')[e.key - 1]?.click();
  if (e.key === 'Tab') { const f = [...dk.querySelectorAll('button:not(:disabled),input:not(:disabled),summary')]; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } }
});
/* Yeni sürüm gelirse yarım kalan ders geri açılır */
window.claude?.hot?.snapshot?.(() => ({R}));
const ac = d => { git(); if (d?.R?.ids?.every(i => KART[i])) { R = d.R; dk.hidden = false; document.body.style.overflow = 'hidden'; kart(); } bagla(); };
window.claude?.hot?.ready ? window.claude.hot.ready(ac) : ac(window.claude?.hot?.data);
}
