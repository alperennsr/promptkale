/* Çağların renkleri, sahneleri ve maskot */
const CAGLAR = [
  {kod:'A0', ad:'Taş Devri', alt:'Bilgisayar ne, dosya ne, tuzak ne? Sıfırdan başlıyoruz.', yer:'#7a3b1d', yazi:'#fff3df', dug:'#ffc247', dugy:'#3a1a08'},
  {kod:'A1', ad:'İlk Çağ', alt:'Ağlar, web, şifreleme ve terminal. Makinelerin dilini söküyorsun.', yer:'#f2cf7e', yazi:'#3d2606', dug:'#0f6f78', dugy:'#ffffff'},
  {kod:'A2', ad:'Orta Çağ', alt:'Python, API ve klasik web saldırıları. Kaleyi hem kur hem kuşat.', yer:'#33502f', yazi:'#f4f7e4', dug:'#f3c64b', dugy:'#2c2205'},
  {kod:'B1', ad:'Sanayi Devrimi', alt:'AI makinesinin kapağını aç: token, bağlam, RAG, ajan.', yer:'#6b2a2a', yazi:'#ffeee2', dug:'#f4a582', dugy:'#3b1110'},
  {kod:'B2', ad:'Modern Çağ', alt:'Prompt injection, jailbreak, sızıntı, aşırı yetki. Asıl mesele.', yer:'#0f5e6b', yazi:'#e9fcff', dug:'#ffd23f', dugy:'#2d2300'},
  {kod:'C1', ad:'Yapay Zeka Çağı', alt:'Tehdit modeli, savunma mimarisi, tedarik zinciri, olay müdahalesi.', yer:'#dff3ee', yazi:'#0c2f2b', dug:'#e2385b', dugy:'#ffffff'},
  {kod:'C2', ad:'Uzay Çağı', alt:'Red team, ölçüm, rapor, SAP ajanı ve mesleğe geçiş.', yer:'#151233', yazi:'#f3f0ff', dug:'#ff8a5c', dugy:'#2a0d02'}
];
const tekrarla = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
const gok = (i, a, b) => `<defs><linearGradient id="g${i}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1200" height="400" fill="url(#g${i})"/>`;
const SAHNELER = [
  () => gok(0,'#f6a94a','#ffd98f') + `<circle cx="820" cy="150" r="70" fill="#fff0bd"/>
   <path d="M0 290Q160 150 330 250T640 220T940 240T1200 190V400H0Z" fill="#d9813f"/><path d="M0 330Q220 240 460 310T900 300T1200 280V400H0Z" fill="#a9552a"/>
   <path d="M90 400Q100 170 270 160Q450 150 490 400Z" fill="#5d2f1a"/><path d="M270 160Q450 150 490 400H400Q390 230 270 160Z" fill="#482212"/><path d="M190 400Q190 270 285 265Q380 270 385 400Z" fill="#21100a"/>
   <path d="M288 392Q250 350 285 310Q290 340 305 320Q335 360 310 392Z" fill="#ff7a1f"/><path d="M294 392Q278 366 298 345Q316 370 304 392Z" fill="#ffe07a"/><path d="M255 396L345 384M255 384L345 396" stroke="#8a5230" stroke-width="10" stroke-linecap="round"/>
   <g fill="#6b3820"><path d="M700 372V300Q705 225 800 222Q850 170 905 205Q950 235 935 300Q938 345 912 372Q900 372 905 350Q915 315 900 290Q880 310 862 305V372H825V325H760V372Z"/></g><path d="M890 300Q915 350 965 325" fill="none" stroke="#fff3d6" stroke-width="12" stroke-linecap="round"/><circle cx="893" cy="245" r="6" fill="#fff"/><path d="M850 230Q825 260 850 285Q868 262 850 230" fill="#4e2612"/>
   <rect y="370" width="1200" height="30" fill="var(--yer)"/>`,
  () => gok(1,'#58bfc9','#fbe7ae') + `<circle cx="250" cy="110" r="52" fill="#fff5cf"/>
   <path d="M480 370L700 110L920 370Z" fill="#e6ad52"/><path d="M700 110L920 370H740Z" fill="#b97c2e"/><path d="M820 370L960 205L1100 370Z" fill="#eebc67"/><path d="M960 205L1100 370H985Z" fill="#c58a38"/>
   <path d="M60 210L230 140L400 210Z" fill="#fff4dc"/><rect x="70" y="208" width="320" height="22" fill="#e9d2a4"/>${tekrarla(5,i=>`<rect x="${88+i*64}" y="230" width="30" height="125" fill="#fff4dc"/><rect x="${108+i*64}" y="230" width="10" height="125" fill="#d9bd88"/>`)}<rect x="55" y="355" width="350" height="22" fill="#e9d2a4"/>
   <path d="M1130 380Q1120 300 1140 240" stroke="#7a4a1c" stroke-width="14" fill="none"/><path d="M1140 240Q1080 215 1060 260Q1100 240 1140 240Q1200 225 1200 270M1140 240Q1120 190 1080 190M1140 240Q1160 185 1200 195" stroke="#1d7a55" stroke-width="16" fill="none" stroke-linecap="round"/><rect y="368" width="1200" height="32" fill="var(--yer)"/>`,
  () => gok(2,'#8ccbe0','#f6efc8') + `<path d="M0 300L180 170L340 290L520 150L760 300L980 180L1200 300V400H0Z" fill="#7fae8a"/><path d="M0 340Q300 260 600 320T1200 310V400H0Z" fill="#52804e"/>
   <g fill="#a9a397"><rect x="430" y="210" width="340" height="170"/><rect x="380" y="140" width="80" height="240"/><rect x="740" y="140" width="80" height="240"/><rect x="545" y="110" width="110" height="200"/></g><g fill="#7d776d"><rect x="435" y="140" width="25" height="240"/><rect x="795" y="140" width="25" height="240"/><rect x="622" y="110" width="33" height="100"/></g>
   <path d="M365 142L420 60L475 142ZM725 142L780 60L835 142ZM530 112L600 20L670 112Z" fill="#b5382e"/><path d="M420 60L475 142H440ZM780 60L835 142H800ZM600 20L670 112H625Z" fill="#83241e"/>
   ${tekrarla(7,i=>`<rect x="${462+i*42}" y="194" width="24" height="20" fill="#a9a397"/>`)}<path d="M555 380V300Q600 245 645 300V380Z" fill="#3b2415"/><path d="M575 380V290M600 380V275M625 380V290M556 320H644M556 350H644" stroke="#7a5230" stroke-width="5"/>
   <path d="M600 20V-10L645 5L600 16" fill="#f3c64b"/><rect y="372" width="1200" height="28" fill="var(--yer)"/>`,
  () => gok(3,'#c96f55','#f7c99a') + `<circle cx="960" cy="140" r="60" fill="#ffe3b3"/><path d="M0 310H140V260H240V300H380V240H470V310H700V270H820V310H1200V400H0Z" fill="#a34f42"/>
   <g fill="#4d1c1e"><path d="M160 380V250L250 200V250L340 200V250L430 200V250L520 200V380Z"/><path d="M560 380L575 90H625L640 380ZM680 380L692 140H738L750 380Z"/></g><path d="M600 90H625L640 380H610ZM715 140H738L750 380H722Z" fill="#331012"/>${tekrarla(4,i=>`<rect x="${185+i*85}" y="290" width="44" height="40" rx="4" fill="#ffc872"/>`)}
   <g fill="#f8ded0"><circle cx="620" cy="60" r="34"/><circle cx="665" cy="38" r="44"/><circle cx="725" cy="22" r="50"/><circle cx="735" cy="112" r="26"/><circle cx="775" cy="92" r="34"/></g>
   <g transform="translate(930 310)" fill="#d98a4a">${tekrarla(10,i=>`<rect x="-14" y="-98" width="28" height="196" transform="rotate(${i*18})"/>`)}<circle r="80"/><circle r="32" fill="#6b2a2a"/></g><g transform="translate(1085 345)" fill="#b0653a">${tekrarla(8,i=>`<rect x="-11" y="-68" width="22" height="136" transform="rotate(${i*22.5})"/>`)}<circle r="54"/><circle r="20" fill="#6b2a2a"/></g><rect y="376" width="1200" height="24" fill="var(--yer)"/>`,
  () => gok(4,'#1b8fa0','#9fe3dc') + `${tekrarla(12,i=>`<rect x="${i*105-10}" y="${170+(i*67)%110}" width="84" height="240" fill="#2f8e98"/>`)}
   ${tekrarla(8,i=>{const x=30+i*150,h=150+(i*83)%140,r=['#0b4552','#123c56','#0e5663'][i%3];return `<rect x="${x}" y="${385-h}" width="112" height="${h}" fill="${r}"/><rect x="${x+84}" y="${385-h}" width="28" height="${h}" fill="#08323c"/>`+tekrarla(Math.floor(h/34),j=>tekrarla(3,k=>(i+j*2+k)%4?`<rect x="${x+12+k*24}" y="${397-h+j*34}" width="14" height="18" fill="#ffd23f"/>`:''))})}
   <path d="M585 60Q600 45 615 60M570 45Q600 15 630 45" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="600" cy="74" r="7" fill="#fff"/><path d="M600 80V130" stroke="#08323c" stroke-width="7"/><rect y="378" width="1200" height="22" fill="var(--yer)"/>`,
  () => {const L=[[380,3],[520,5],[680,5],[820,2]],y=(n,j)=>200+(j-(n-1)/2)*62;return gok(5,'#ffb9a8','#fff1dd') + `<g stroke="#e2385b" stroke-width="2.5" opacity=".55">${L.slice(0,3).map(([x,n],a)=>tekrarla(n,j=>tekrarla(L[a+1][1],k=>`<path d="M${x} ${y(n,j)}L${L[a+1][0]} ${y(L[a+1][1],k)}"/>`))).join('')}</g>${L.map(([x,n],a)=>tekrarla(n,j=>`<circle cx="${x}" cy="${y(n,j)}" r="21" fill="${['#17796c','#e2385b','#e2385b','#17796c'][a]}"/><circle cx="${x-6}" cy="${y(n,j)-6}" r="6" fill="#fff" opacity=".7"/>`)).join('')}
   ${[60,190,940,1070].map((x,i)=>`<rect x="${x}" y="120" width="104" height="262" rx="8" fill="#17443f"/><rect x="${x+82}" y="120" width="22" height="262" rx="8" fill="#0d2f2b"/>`+tekrarla(7,j=>`<rect x="${x+10}" y="${134+j*34}" width="64" height="22" rx="4" fill="#2a6d64"/><circle cx="${x+62}" cy="${145+j*34}" r="5" fill="${(i+j)%3?'#8ff0c9':'#ffb03a'}"/>`)).join('')}<rect y="376" width="1200" height="24" fill="var(--yer)"/>`},
  () => gok(6,'#0b0920','#33246b') + `${tekrarla(70,i=>`<circle cx="${(i*197)%1200}" cy="${(i*89)%330}" r="${1+i%3}" fill="#fff" opacity="${.4+(i%5)/8}"/>`)}
   <circle cx="240" cy="175" r="88" fill="#ff8a5c"/><path d="M240 87A88 88 0 0 1 240 263A120 120 0 0 0 240 87" fill="#c9502f"/><ellipse cx="240" cy="178" rx="150" ry="26" fill="none" stroke="#ffd9a0" stroke-width="11" transform="rotate(-14 240 178)"/><path d="M155 150Q240 185 325 130A88 88 0 0 0 155 150" fill="#ff8a5c"/>
   <circle cx="1010" cy="95" r="36" fill="#cfc8ee"/><circle cx="1000" cy="86" r="8" fill="#a59cd0"/><circle cx="1022" cy="106" r="6" fill="#a59cd0"/>
   <g transform="translate(660 190) rotate(28)"><path d="M-24 80Q0 175 24 80Z" fill="#ffb03a"/><path d="M-12 80Q0 130 12 80Z" fill="#fff3c0"/><path d="M-40 50L-74 98L-34 84ZM40 50L74 98L34 84Z" fill="#e2385b"/><path d="M0 -125Q58 -50 38 84H-38Q-58 -50 0 -125Z" fill="#f7f2ff"/><path d="M0 -125Q58 -50 38 84H12Q32 -40 0 -125Z" fill="#c6bce8"/><path d="M0 -125Q24 -95 34 -62H-34Q-24 -95 0 -125Z" fill="#e2385b"/><circle cy="-18" r="21" fill="#33246b"/><circle cy="-18" r="14" fill="#7fe0f2"/></g>
   <path d="M0 370Q300 310 640 355T1200 335V400H0Z" fill="var(--yer)"/>`
];
const sahne = i => `<svg class="sahne" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${CAGLAR[i].ad} manzarası">${SAHNELER[i]()}</svg>`;
const SAPKA = [
  '<path d="M52 62Q60 30 100 34Q142 30 150 62Q100 48 52 62" fill="#5d2f1a"/><path d="M104 38L160 26" stroke="#111" stroke-width="18" stroke-linecap="round"/><path d="M104 38L160 26" stroke="#fff3d6" stroke-width="12" stroke-linecap="round"/>',
  '<path d="M50 66Q46 40 62 30M150 66Q154 40 138 30" stroke="#1d7a55" stroke-width="7" fill="none"/><g fill="#2f9a6c"><ellipse cx="52" cy="50" rx="7" ry="13"/><ellipse cx="66" cy="34" rx="7" ry="13" transform="rotate(40 66 34)"/><ellipse cx="148" cy="50" rx="7" ry="13"/><ellipse cx="134" cy="34" rx="7" ry="13" transform="rotate(-40 134 34)"/></g>',
  '<path d="M46 74Q46 18 100 18Q154 18 154 74Z" fill="#b9bec4"/><path d="M100 18Q154 18 154 74H128Q130 35 100 18" fill="#8a9199"/><path d="M100 20Q96 -4 128 0Q116 8 108 22Z" fill="#b5382e"/>',
  '<rect x="66" y="0" width="68" height="50" fill="#331012"/><rect x="66" y="36" width="68" height="12" fill="#d98a4a"/><rect x="44" y="48" width="112" height="12" rx="6" fill="#331012"/>',
  '<path d="M48 80Q44 22 100 22Q156 22 152 80" fill="none" stroke="#0b4552" stroke-width="10"/><rect x="36" y="72" width="20" height="36" rx="9" fill="#ffd23f"/><rect x="144" y="72" width="20" height="36" rx="9" fill="#ffd23f"/>',
  '<path d="M100 34V12" stroke="#17443f" stroke-width="7"/><circle cx="100" cy="10" r="10" fill="#e2385b"/><rect x="54" y="78" width="92" height="30" rx="15" fill="none" stroke="#17443f" stroke-width="7"/>',
  '<circle cx="100" cy="92" r="78" fill="#bfeaf5" opacity=".35"/><circle cx="100" cy="92" r="78" fill="none" stroke="#f7f2ff" stroke-width="10"/><path d="M48 62Q62 34 90 28" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>'
];
const maskot = (i, uzgun) => `<svg viewBox="0 -12 200 206" role="img" aria-label="PromptKale"><ellipse cx="100" cy="184" rx="56" ry="8" fill="#000" opacity=".18"/><path d="M68 160V182M132 160V182" stroke="#4b525c" stroke-width="14" stroke-linecap="round"/><path d="M40 110Q36 40 100 34Q166 38 160 112Q158 168 100 168Q44 168 40 110Z" fill="#77818e"/><path d="M124 38Q166 52 160 112Q158 168 100 168Q146 140 124 38" fill="#59626e"/><path d="M58 62L84 50L72 76Z" fill="#a2abb6"/><path d="M42 126L20 ${uzgun?146:104}M158 126L182 ${uzgun?146:100}" stroke="#59626e" stroke-width="12" stroke-linecap="round"/><circle cx="80" cy="94" r="14" fill="#fff"/><circle cx="122" cy="94" r="14" fill="#fff"/><circle cx="83" cy="96" r="7" fill="#22160f"/><circle cx="125" cy="96" r="7" fill="#22160f"/><path d="${uzgun?'M84 134Q101 120 118 134':'M80 122Q101 146 122 122'}" fill="none" stroke="#22160f" stroke-width="6" stroke-linecap="round"/>${SAPKA[i]}</svg>`;

/* Ders sahneleri: metin ders/sahne.js içinde */
const RENK = {n:'#1f56e0', p:'#d81e28', i:'#0b1f5c', w:'#fff'};
const kacis = s => String(s || '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
function parca(s) {
  const m = s.match(/^(\w) (\d+(?: \d+)*)(?: ([npiw])(?: (.*))?)?$/); if (!m) return '';
  const [x, y, a, b] = m[2].split(' ').map(Number), r = RENK[m[3]] || RENK.i, ic = m[3] === 'w' ? RENK.i : '#fff', t = kacis(m[4]);
  const yazi = (x, y, f, o = 13) => t ? `<text x="${x}" y="${y}" text-anchor="middle" font-size="${o}" font-weight="700" fill="${f}">${t}</text>` : '';
  switch (m[1]) {
    case 'b': return `<g class="bl"><rect x="${x - a / 2}" y="${y - b / 2}" width="${a}" height="${b}" rx="9" fill="${r}" stroke="${m[3] === 'w' ? RENK.i : r}" stroke-width="2"/>${yazi(x, y + 4.5, ic, 12.5)}</g>`;
    case 'c': return `<g class="bl"><circle cx="${x}" cy="${y}" r="${a}" fill="${r}"/>${yazi(x, y + 4.5, ic, 12)}</g>`;
    case 't': return `<g class="tx">${yazi(x, y, r)}</g>`;
    case 'u': return `<rect class="tx" x="${x - a / 2}" y="${y - b / 2}" width="${a}" height="${b}" rx="14" fill="none" stroke="${r}" stroke-width="2" stroke-dasharray="6 6"/>${yazi(x, y - b / 2 + 15, r)}`;
    case 'l': return `<path class="tx" d="M${x} ${y}L${a} ${b}" stroke="${r}" stroke-width="2.5" stroke-dasharray="6 6"/>`;
    case 'a': { const u = Math.hypot(a - x, b - y), dx = (a - x) / u, dy = (b - y) / u, p = a - dx * 9, q = b - dy * 9; return `<g class="ar"><path d="M${x} ${y}L${p} ${q}" pathLength="1" stroke="${r}" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M${a} ${b}L${p - dy * 6} ${q + dx * 6}L${p + dy * 6} ${q - dx * 6}z" fill="${r}"/></g>`; }
    case 'x': return `<g class="bl"><circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="${RENK.p}" stroke-width="3"/><path d="M${x - 5} ${y - 5}l10 10m0-10l-10 10" stroke="${RENK.p}" stroke-width="3" stroke-linecap="round"/></g>`;
    case 'v': return `<g class="bl"><circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="${RENK.n}" stroke-width="3"/><path d="M${x - 5} ${y}l4 4l7-8" stroke="${RENK.n}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }
  return '';
}
const bol = s => s.split(/ \|(?= |$)/).map(x => x.trim());
const SAHNE_DERS = SAHNE.split(/^@..\n/m).slice(1).map(c => c.split(/^# /m).slice(1).map(l => {
  const [bas, ad, ...ad2] = l.trim().split('\n'), [kim, tanit, soru] = bol(bas), m = tanit.match(/^(.+?[.!]) (.*)$/);
  return {kim, selam: m[1], anlat: m[2], soru, ad: ad.slice(2), adim: ad2.map(s => { const [a, k, t, z] = bol(s); return {ad: a.replace(/^!/, ''), k, t, z: z.split(/;\s+(?=[bcatulxv] \d)/).map(parca).join('')}; })};
}));
/* Konuşan karakterin üstündeki işaret. ! ile başlayan saldırgan taraftadır, kırmızı çizilir */
const ISARET = 'CPU .pdf OS 01 IP *** !@ 443 DNS GET KEY >_ rwx !5×5 x=5 for API 403 SQL !<s> a91f w,b tok sys T° 0.7 f(x) JSON !inj !@ RET !img </> YETKİ LLM TM !3 !PDF !.pkl !+ε KAT log İZİN % TEST ISO RAPOR !PDF 1·2·3'.split(' '), EK_ISARET = [['!C2', 'HARİTA'], ['LOG', '!→'], ['OAUTH', '[ ]'], ['4 bit', 'IMG'], ['ASI', '!U+'], ['aud', 'v4.2'], ['BOT', 'LİSTE']];
const karakter = (c, i) => { const s = i < 7 ? ISARET[c * 7 + i] : EK_ISARET[c][i - 7], kotu = s[0] === '!', y = kacis(s.replace(/^!/, '')), r = kotu ? RENK.p : RENK.n, k = kotu ? '#a10d19' : '#0d349f';
  return `<svg class="kar" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 14V5" stroke="${k}" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="6" r="5" fill="${k}"/><rect x="8" y="14" width="84" height="80" rx="${[24, 14, 40, 20, 34, 12, 30][i % 7]}" fill="${r}" stroke="${k}" stroke-width="4"/><circle cx="35" cy="40" r="11" fill="#fff"/><circle cx="65" cy="40" r="11" fill="#fff"/><circle cx="37" cy="41" r="5" fill="#0b1f5c"/><circle cx="67" cy="41" r="5" fill="#0b1f5c"/>${kotu ? '<path d="M24 25l18 6M76 25l-18 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' : ''}<path d="M42 57Q50 ${kotu ? 53 : 65} 58 57" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><text x="50" y="82" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${y}</text></svg>`; };
