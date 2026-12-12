// Tarçın’ın Selam Yolu (English for Kids): the game of an island, a runner with a little platforming. Tarçın the fox runs through
// the town by itself. ⤒ (a tap anywhere, the button, Space, ↑) jumps, higher while held; ⤒ again in the air opens its scarf like a
// kite and it glides down slowly. ⤓ (a swipe down, the button, ↓) slides under what hangs low; in the air it comes down fast.
// The road is made of pieces that come in the parts of the day: things to jump over, two in a row, laundry lines, low branches,
// bunting and pigeons to slide under, crates in steps to climb (a crate hit from the side costs a heart), market awnings that
// throw Tarçın up, ditches to jump over (falling in costs a heart), a high road of planks, and long walls to jump up onto, run
// along and step down from (hitting the side costs a heart, and Tarçın scrambles up). Every part of the day has its own concept
// and its own things in the way (oyun.js: konu, engeller: the morning street, roadworks, the market …); the road never brings
// the same piece or the same thing twice in a row, and its word bubbles are spaced out. Three golden leaves 🍂 are hidden
// high on the crates, over the awnings and at the end of the high road (a bölüm may have its own pieces, low things, obstacles,
// leaves and background in oyun.js: Veda Parkı has a park, a lily pond to cross from pad to pad, and balloons that lift Tarçın
// over the park for a while, and ends at the park gate where the friends wave). Hitting what is in the way costs a heart (three; when
// they are gone Tarçın rests and goes on from the last stop it passed). Word bubbles on the road say their English when
// Tarçın takes them. At every stop on the road the run slows down and stops, and the child chooses what to say
// (the three answers in the tray under the road; nothing hangs on how fast the child is):
//   🪧 tabela   a balon sorusu of the island on a billboard: the right card goes into the picture's empty bubble
//   💬 sohbet   a story kare: the people stand by the road, one says something (or the anlatıcı's Turkish line is shown), the
//               child chooses the answer
//   👂 dinle    a stream with three stepping stones, each with a word's picture: the word is said, Tarçın hops onto its stone
//   🌉 kopru    a bridge with a plank missing and a sign with a Turkish meaning: the right English plank closes it
// A wrong answer costs no heart: the right one glows green and is said, and that word comes back later in the same bölüm
// (🏁 Son tekrar, before the end, until it is answered right). ✉️ An envelope on the road opens a word's tanıtım kartı (picture,
// English, Turkish, 🔊) just before its stop: a word the child got wrong before, or the first ones. Stars reward finishing, learning the words (including retries) and collecting 60% of the bubbles.
// englishKosu.ac(c) opens the game's menu in c.stage and returns a stop function:
//   c = { stage, dialog, oyun (islands/<ada>/oyun.js), ada (kelimeler.js), acik(dunya) (its station is finished),
//         sorular: [balon sorusu with id], hikayeler (hikayeler.js of the island), kayit() → saved progress { bolum, kelime },
//         bitir(dunya, bolum, yildiz), kelimeSonuc(word, right), zor(word) → true for a word the child gets wrong }
const englishKosu = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const bare = t => String(t || '').toLocaleLowerCase('en').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const smooth = k => k * k * (3 - 2 * k);
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
  // "good morning" → "Good morning", "iyi geceler" → "İyi geceler"
  const enBas = t => String(t).charAt(0).toLocaleUpperCase('en') + String(t).slice(1);
  const trBas = t => String(t).charAt(0).toLocaleUpperCase('tr') + String(t).slice(1);
  const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  const KART = n => 'assets/images/english/' + n + '.webp?v=4';
  const SORU = n => 'assets/images/english/soru/' + n + '.webp?v=8';
  const AVATAR = n => 'assets/images/english/hikaye/' + n + '.webp?v=1';
  const images = new Map();
  function resim(src) {
    let im = images.get(src);
    if (!im) { im = new Image(); im.decoding = 'async'; im.src = src; images.set(src, im); }
    return im;
  }
  const hazir = im => im && im.complete && im.naturalWidth > 0;
  const FONT = '"Baloo 2", Nunito, sans-serif';
  const fontHazir = document.fonts?.load ? Promise.all(['700 20px "Baloo 2"', '800 20px "Baloo 2"'].map(f => document.fonts.load(f, 'Good morning!').catch(() => {}))) : Promise.resolve();

  // the colours of the answers (no green and no red: those mean right and wrong)
  const RENKLER = ['#3b9ce6', '#f59f1c', '#8e6be0', '#e8649a'];
  const PRAISE = ['Harika!', 'Süper!', 'Aferin!', 'Bravo!', 'Şahane!', 'Müthiş!'];

  /* ---------- colours of the day ---------- */
  const hexes = new Map();
  const rgb = h => { let v = hexes.get(h); if (!v) { const n = parseInt(h.slice(1), 16); v = [n >> 16 & 255, n >> 8 & 255, n & 255]; hexes.set(h, v); } return v; };
  const mixHex = (a, b, k) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  // every part of the day: its sky (top, horizon), clouds, hills, how dark the town gets, stars, lit windows, the sun and the moon
  const GOKLER = {
    sabah: { ust: '#8cc6ff', alt: '#ffd9bd', bulut: '#fff4ee', tepe1: '#b2dca6', tepe2: '#8cc77f', karanlik: 0.03, yildiz: 0, isik: 0,
      gunes: { x: .2, y: .62, a: 1 }, gunesRenk: '#ffcd6b', ay: { x: .8, y: .3, a: 0 }, simge: '🌅' },
    gunduz: { ust: '#5db2ff', alt: '#c3e8ff', bulut: '#ffffff', tepe1: '#a3da92', tepe2: '#7bc569', karanlik: 0, yildiz: 0, isik: 0,
      gunes: { x: .5, y: .18, a: 1 }, gunesRenk: '#ffe27a', ay: { x: .8, y: .3, a: 0 }, simge: '☀️' },
    ogleden: { ust: '#71b1ee', alt: '#ffe4ad', bulut: '#fff7e3', tepe1: '#b8d98f', tepe2: '#96c36f', karanlik: 0.02, yildiz: 0, isik: 0,
      gunes: { x: .72, y: .34, a: 1 }, gunesRenk: '#ffc85a', ay: { x: .8, y: .3, a: 0 }, simge: '🌤️' },
    aksam: { ust: '#5a5cb4', alt: '#ff9b63', bulut: '#ffc2a6', tepe1: '#8f9c86', tepe2: '#6f8869', karanlik: 0.24, yildiz: .3, isik: .85,
      gunes: { x: .86, y: .8, a: 1 }, gunesRenk: '#ff7b47', ay: { x: .2, y: .4, a: .25 }, simge: '🌇' },
    gece: { ust: '#0c1745', alt: '#2b3d85', bulut: '#4f5a8c', tepe1: '#33506a', tepe2: '#27435d', karanlik: 0.42, yildiz: 1, isik: 1,
      gunes: { x: .9, y: .95, a: 0 }, gunesRenk: '#ff7b47', ay: { x: .72, y: .2, a: 1 }, simge: '🌙' }
  };
  function gokKaris(a, b, k) {
    const A = GOKLER[a], B = GOKLER[b || a];
    if (k <= 0 || A === B) return A;
    const o = {};
    for (const key of ['ust', 'alt', 'bulut', 'tepe1', 'tepe2', 'gunesRenk']) o[key] = mixHex(A[key], B[key], k);
    for (const key of ['karanlik', 'yildiz', 'isik']) o[key] = lerp(A[key], B[key], k);
    for (const key of ['gunes', 'ay']) o[key] = { x: lerp(A[key].x, B[key].x, k), y: lerp(A[key].y, B[key].y, k), a: lerp(A[key].a, B[key].a, k) };
    return o;
  }

  /* ---------- drawings (world units, y up from the ground line: a drawing's origin is where it stands) ---------- */
  function rr(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function ellipse(ctx, x, y, rx, ry, fill) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); }
  // Tarçın, the fox, facing right; the origin under its feet, y down (canvas). o = { t, poz, vy, faz, kirp }
  const KURK = '#f2862e', KOYU = '#d4661b', KREM = '#fff2dd', KAHVE = '#4a2b1b', BURUN = '#2a1a12', ATKI = '#1fa69a', ATKI2 = '#ffd166', CIZGI_T = '#5a2a10';
  function tilki(ctx, o) {
    const t = o.t, poz = o.poz;
    if (poz === 'uyku') return tilkiUyku(ctx, t);
    if (poz === 'kay') return tilkiKay(ctx, o);
    // gliding: the scarf opens over Tarçın like a kite (its ends are the kite's strings)
    if (o.suzul) {
      const s = Math.sin(t * 9) * 2;
      ctx.strokeStyle = 'rgba(40, 60, 70, .55)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-30, -96 + s); ctx.lineTo(12, -36); ctx.moveTo(30, -96 - s); ctx.lineTo(14, -36); ctx.moveTo(0, -100); ctx.lineTo(13, -36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-40, -94 + s); ctx.quadraticCurveTo(0, -132, 40, -94 - s); ctx.quadraticCurveTo(0, -108, -40, -94 + s); ctx.closePath();
      ctx.fillStyle = ATKI; ctx.fill();
      ctx.fillStyle = ATKI2;
      ctx.beginPath(); ctx.moveTo(-14, -110); ctx.quadraticCurveTo(-12, -104, -13, -100); ctx.lineTo(-7, -102); ctx.quadraticCurveTo(-7, -110, -8, -114); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(8, -114); ctx.quadraticCurveTo(8, -108, 7, -102); ctx.lineTo(13, -100); ctx.quadraticCurveTo(13, -106, 14, -111); ctx.closePath(); ctx.fill();
    }
    const kos = poz === 'kos', hava = poz === 'hava';
    const faz = o.faz || 0;
    const bob = kos ? -Math.abs(Math.sin(faz)) * 2.6 : poz === 'dur' || poz === 'uzgun' ? Math.sin(t * 2.4) * .8 : 0;
    const egim = hava ? clamp(-(o.vy || 0) * 0.00035, -0.22, 0.22) : kos ? Math.sin(faz * 2) * 0.03 : 0;
    ctx.save();
    ctx.translate(0, bob);
    ctx.rotate(egim);
    // the tail, behind everything, wagging
    const sall = kos ? Math.sin(faz) * 0.18 : hava ? -0.25 : Math.sin(t * 3) * 0.22;
    ctx.save();
    ctx.translate(-19, -27);
    ctx.rotate(sall - 0.1);
    ctx.beginPath();
    ctx.moveTo(2, -5); ctx.bezierCurveTo(-14, -22, -36, -26, -44, -12); ctx.bezierCurveTo(-38, -2, -20, 6, 2, 5); ctx.closePath();
    ctx.fillStyle = KURK; ctx.fill(); ctx.strokeStyle = CIZGI_T; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-31, -20); ctx.bezierCurveTo(-38, -21, -44, -18, -44, -12); ctx.bezierCurveTo(-41, -6, -35, -4, -29, -6); ctx.bezierCurveTo(-27, -12, -28, -17, -31, -20);
    ctx.fillStyle = KREM; ctx.fill();
    ctx.restore();
    // the legs: far ones darker, behind the body
    const bacak = (px, a, uzak) => {
      const len = 15, ex = px + Math.sin(a) * len, ey = -17 + Math.cos(a) * len;
      ctx.lineCap = 'round';
      ctx.strokeStyle = CIZGI_T; ctx.lineWidth = 9.5;
      ctx.beginPath(); ctx.moveTo(px, -19); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.strokeStyle = uzak ? KOYU : KURK; ctx.lineWidth = 6.5;
      ctx.beginPath(); ctx.moveTo(px, -19); ctx.lineTo(px + Math.sin(a) * 9, -17 + Math.cos(a) * 9); ctx.stroke();
      ctx.strokeStyle = KAHVE;
      ctx.beginPath(); ctx.moveTo(px + Math.sin(a) * 9, -17 + Math.cos(a) * 9); ctx.lineTo(ex, ey); ctx.stroke();
    };
    const sw = kos ? 0.85 : 0;
    const on = hava ? -0.95 : Math.sin(faz) * sw, arka = hava ? 0.9 : Math.sin(faz + Math.PI) * sw;
    bacak(13, kos ? Math.sin(faz + Math.PI) * sw : hava ? -0.7 : 0.05, true);
    bacak(-11, kos ? Math.sin(faz) * sw : hava ? 1.1 : -0.05, true);
    // the body
    ctx.beginPath(); ctx.ellipse(0, -27, 23, 13.5, 0, 0, Math.PI * 2); ctx.fillStyle = KURK; ctx.fill(); ctx.strokeStyle = CIZGI_T; ctx.lineWidth = 1.8; ctx.stroke();
    ellipse(ctx, 7, -22, 14, 8, KREM);
    bacak(15, on, false);
    bacak(-9, arka, false);
    // the scarf, its ends flying behind
    const ucus = kos || hava ? Math.sin(t * 14) * 3 : Math.sin(t * 3) * 1.2;
    ctx.fillStyle = ATKI;
    ctx.beginPath(); ctx.moveTo(8, -36); ctx.quadraticCurveTo(-4, -38 + ucus, -16, -33 + ucus * 1.4); ctx.lineTo(-14, -28 + ucus); ctx.quadraticCurveTo(-3, -31, 9, -29); ctx.closePath(); ctx.fill();
    rr(ctx, 6, -38, 15, 9, 4); ctx.fill();
    ctx.fillStyle = ATKI2; ctx.fillRect(10, -38, 2.5, 9); ctx.fillRect(15.5, -38, 2.5, 9);
    // the head
    ctx.save();
    ctx.translate(23, -41);
    ctx.rotate(poz === 'uzgun' ? 0.12 : 0);
    const kulak = (x, k) => {
      ctx.beginPath(); ctx.moveTo(x - 6, -8); ctx.lineTo(x + k, -26); ctx.lineTo(x + 6, -8); ctx.closePath(); ctx.fillStyle = KURK; ctx.fill(); ctx.strokeStyle = CIZGI_T; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 3, -10); ctx.lineTo(x + k * .8, -21); ctx.lineTo(x + 3, -10); ctx.closePath(); ctx.fillStyle = KAHVE; ctx.fill();
    };
    const sark = poz === 'uzgun' ? 6 : 0;
    kulak(-6, -3 - sark);
    kulak(5, 2 + sark);
    ctx.beginPath(); ctx.ellipse(0, 0, 14, 13, 0, 0, Math.PI * 2); ctx.fillStyle = KURK; ctx.fill(); ctx.strokeStyle = CIZGI_T; ctx.lineWidth = 1.8; ctx.stroke();
    // the muzzle and the cheeks
    ctx.beginPath(); ctx.moveTo(2, -3); ctx.quadraticCurveTo(14, -4, 19, 2); ctx.quadraticCurveTo(12, 9, -2, 8); ctx.quadraticCurveTo(-6, 4, 2, -3); ctx.fillStyle = KREM; ctx.fill();
    ellipse(ctx, 18.5, 1.2, 3.4, 2.8, BURUN);
    ellipse(ctx, 17.6, 0.2, 1, .7, '#fff');
    // the eye: blinking, or happy arcs
    const mutlu = poz === 'mutlu';
    ctx.strokeStyle = BURUN; ctx.lineWidth = 2; ctx.lineCap = 'round';
    if (mutlu) { ctx.beginPath(); ctx.arc(5, -3, 3.2, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    else if (o.kirp) { ctx.beginPath(); ctx.moveTo(2.4, -3); ctx.lineTo(8, -3); ctx.stroke(); }
    else { ellipse(ctx, 5.2, -3.4, 2.7, 3.1, BURUN); ellipse(ctx, 6, -4.6, 1, 1, '#fff'); }
    ellipse(ctx, 1, 3.5, 3.2, 2, 'rgba(255, 120, 120, .35)');
    if (mutlu || poz === 'kos' || poz === 'hava') { ctx.beginPath(); ctx.arc(13, 4.2, 2.6, 0.1, Math.PI * .9); ctx.strokeStyle = KAHVE; ctx.lineWidth = 1.4; ctx.stroke(); }
    ctx.restore();
    ctx.restore();
  }
  function tilkiUyku(ctx, t) {
    const nefes = Math.sin(t * 1.8) * 1.2;
    ellipse(ctx, 0, -14 - nefes * .3, 27, 14 + nefes * .4, KURK);
    ellipse(ctx, 4, -10, 18, 7, KREM);
    // the tail wrapped around the front
    ctx.beginPath(); ctx.moveTo(-24, -8); ctx.bezierCurveTo(-30, 6, 20, 8, 32, -2); ctx.bezierCurveTo(26, -10, 0, -6, -20, -14); ctx.closePath(); ctx.fillStyle = KURK; ctx.fill();
    ellipse(ctx, 30, -3, 7, 5, KREM);
    // the head resting, eyes closed
    ellipse(ctx, 14, -22, 12, 10, KURK);
    ctx.beginPath(); ctx.moveTo(8, -30); ctx.lineTo(5, -42); ctx.lineTo(14, -31); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(16, -31); ctx.lineTo(22, -42); ctx.lineTo(23, -29); ctx.closePath(); ctx.fill();
    ellipse(ctx, 22, -19, 8, 5, KREM);
    ellipse(ctx, 29, -19, 2.6, 2.2, BURUN);
    ctx.strokeStyle = BURUN; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(15, -24, 3, 0.1, Math.PI - 0.1); ctx.stroke();
    rr(ctx, 6, -16, 16, 6, 3); ctx.fillStyle = ATKI; ctx.fill();
  }
  // sliding under something low: long and flat, ears back, the tail streaming behind
  function tilkiKay(ctx, o) {
    const t = o.t, f = Math.sin(t * 22) * 1.2;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(-17, -14); ctx.bezierCurveTo(-32, -21, -50, -19, -60, -11 + f); ctx.bezierCurveTo(-50, -3, -32, -4, -16, -7); ctx.closePath();
    ctx.fillStyle = KURK; ctx.fill();
    ellipse(ctx, -55, -11 + f * .8, 7, 4.5, KREM);
    ctx.lineCap = 'round'; ctx.lineWidth = 6;
    for (const [x0, x1, c] of [[-11, -30, KOYU], [13, 33, KOYU], [-8, -28, KURK], [16, 35, KURK]]) {
      ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(x0, -8); ctx.lineTo(x0 + (x1 - x0) * .6, -4); ctx.stroke();
      ctx.strokeStyle = KAHVE; ctx.beginPath(); ctx.moveTo(x0 + (x1 - x0) * .6, -4); ctx.lineTo(x1, -3); ctx.stroke();
    }
    ellipse(ctx, 0, -13, 25, 9.5, KURK);
    ellipse(ctx, 6, -9, 16, 5, KREM);
    ctx.fillStyle = ATKI;
    ctx.beginPath(); ctx.moveTo(12, -19); ctx.quadraticCurveTo(-2, -24 + f, -18, -21 + f * 2); ctx.lineTo(-16, -16 + f); ctx.quadraticCurveTo(-2, -16, 12, -14); ctx.closePath(); ctx.fill();
    ctx.save();
    ctx.translate(26, -16);
    // the ears laid back
    ctx.fillStyle = KURK;
    ctx.beginPath(); ctx.moveTo(-4, -8); ctx.lineTo(-22, -12); ctx.lineTo(-6, -2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(2, -9); ctx.lineTo(-16, -15); ctx.lineTo(0, -3); ctx.closePath(); ctx.fill();
    ellipse(ctx, 0, 0, 13, 10.5, KURK);
    ctx.beginPath(); ctx.moveTo(3, -2); ctx.quadraticCurveTo(14, -3, 19, 2); ctx.quadraticCurveTo(12, 8, -1, 7); ctx.quadraticCurveTo(-4, 3, 3, -2); ctx.fillStyle = KREM; ctx.fill();
    ellipse(ctx, 18.5, 1.5, 3.2, 2.6, BURUN);
    ellipse(ctx, 6, -3, 2.4, 2.6, BURUN); ellipse(ctx, 6.8, -4, .9, .9, '#fff');
    ctx.restore();
    ctx.restore();
  }
  // Full-length child sprites: standing and waving, aligned at the soles in both rows.
  const COCUK_SUTUN = { efe: 0, ela: 1, zeynep: 2 };
  const cocukGorseli = () => resim('assets/images/english/hikaye/selam-yolu-cocuklar.webp');

  const GIYSI = { efe: '#3d7fd6', ela: '#f08bb4', zeynep: '#9b7be0', anne: '#7d63c9', baba: '#4d9a55', babaanne: '#b07aa8' };
  function insan(ctx, kisi, o) {
    const sutun = COCUK_SUTUN[kisi.id];
    if (sutun !== undefined) {
      const img = cocukGorseli();
      if (hazir(img)) {
        const genislik = img.naturalWidth / 3, boy = img.naturalHeight / 2;
        ellipse(ctx, 0, 0, 16, 3, 'rgba(38,44,48,.18)');
        ctx.drawImage(img, sutun * genislik, o.el ? boy : 0, genislik, boy, -40, -124, 80, 126);
        return;
      }
    }
    const giysi = GIYSI[kisi.id] || '#5f8fd0', t = o.t;
    const nefes = Math.sin(t * 2 + (kisi.id?.length || 0)) * 1;
    ctx.save();
    // legs and shoes
    ctx.fillStyle = '#34406b';
    rr(ctx, -11, -36, 9, 36, 4); ctx.fill(); rr(ctx, 2, -36, 9, 36, 4); ctx.fill();
    ctx.fillStyle = '#2b2b33';
    rr(ctx, -13, -6, 13, 7, 3.5); ctx.fill(); rr(ctx, 1, -6, 13, 7, 3.5); ctx.fill();
    // arms: one waves while the person speaks or greets
    ctx.strokeStyle = giysi; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-14, -64 + nefes); ctx.lineTo(-19, -40); ctx.stroke();
    const sallan = o.el ? -2.4 + Math.sin(t * 9) * 0.35 : 0.25;
    ctx.beginPath(); ctx.moveTo(14, -64 + nefes); ctx.lineTo(14 + Math.sin(sallan) * 24, -64 + nefes + Math.cos(sallan) * 24); ctx.stroke();
    ellipse(ctx, 14 + Math.sin(sallan) * 27, -64 + nefes + Math.cos(sallan) * 27, 4.5, 4.5, '#f3c9a6');
    ellipse(ctx, -19.5, -38, 4.5, 4.5, '#f3c9a6');
    // the body
    ctx.fillStyle = giysi;
    rr(ctx, -16, -72 + nefes, 32, 40, 11); ctx.fill();
    // the head: the avatar in a ring of the person's colour
    const hy = -96 + nefes;
    ellipse(ctx, 0, hy, 25, 25, kisi.renk || '#fff');
    if (hazir(o.img)) {
      ctx.save(); ctx.beginPath(); ctx.arc(0, hy, 22, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(o.img, -22, hy - 22, 44, 44); ctx.restore();
    } else ellipse(ctx, 0, hy, 22, 22, '#f3c9a6');
    ctx.restore();
  }
  // words in a few lines that fit a width; returns the lines and the font size that fits
  function satirlar(ctx, text, maxW, size, weight = 800, maxLines = 3) {
    for (let s = size; s >= 10; s -= 1) {
      ctx.font = weight + ' ' + s + 'px ' + FONT;
      const words = String(text).split(' '), lines = [];
      let line = '';
      for (const w of words) {
        const next = line ? line + ' ' + w : w;
        if (ctx.measureText(next).width <= maxW || !line) line = next; else { lines.push(line); line = w; }
      }
      if (line) lines.push(line);
      if (lines.length <= maxLines && lines.every(l => ctx.measureText(l).width <= maxW)) return { lines, size: s };
    }
    return { lines: [String(text)], size: 10 };
  }
  // a speech bubble whose tail points down at (x, y)
  function konusma(ctx, x, y, text, { renk = '#fff', yazi = '#173f40', soru = false, sag = true } = {}) {
    const fit = satirlar(ctx, text, 190, 19, 800, 3);
    ctx.font = '800 ' + fit.size + 'px ' + FONT;
    const lh = fit.size * 1.1;
    const w = Math.max(48, ...fit.lines.map(l => ctx.measureText(l).width)) + 24, h = fit.lines.length * lh + 16;
    const bx = sag ? x - 20 : x - w + 20, by = y - 12 - h;
    ctx.save();
    ctx.fillStyle = 'rgba(20, 40, 60, .2)';
    rr(ctx, bx, by + 3, w, h, 14); ctx.fill();
    ctx.fillStyle = renk;
    rr(ctx, bx, by, w, h, 14); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 7, by + h - 1); ctx.lineTo(x, y); ctx.lineTo(x + 8, by + h - 1); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (soru) { ctx.strokeStyle = '#ffb703'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]); rr(ctx, bx + 2, by + 2, w - 4, h - 4, 12); ctx.stroke(); ctx.setLineDash([]); }
    ctx.fillStyle = yazi; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    fit.lines.forEach((l, i) => ctx.fillText(l, bx + w / 2, by + 8 + lh * (i + .5) + 1));
  }

  // What is in the way: bold, saturated, outlined in dark ink and casting a shadow on the path, so it never looks like the
  // background (which is soft, hazy and has no outlines). Every one is jumped over.
  const MUREKKEP = '#2d2a32';
  const golge = (ctx, w) => ellipse(ctx, 0, 1, w * 0.62, 4.5, 'rgba(30, 30, 40, .28)');
  const cizgi = (ctx, w = 2.6) => { ctx.strokeStyle = MUREKKEP; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
  const ENGELLER = {
    // a traffic cone: orange and white, the first thing anyone jumps over
    koni: { w: 36, h: 44, ciz(ctx) {
      golge(ctx, 40);
      rr(ctx, -20, -7, 40, 8, 3); ctx.fillStyle = '#f2601f'; ctx.fill(); cizgi(ctx);
      ctx.beginPath(); ctx.moveTo(-15, -7); ctx.lineTo(-4, -44); ctx.lineTo(4, -44); ctx.lineTo(15, -7); ctx.closePath();
      ctx.fillStyle = '#ff7a2f'; ctx.fill();
      ctx.save(); ctx.clip();
      ctx.fillStyle = '#fff'; ctx.fillRect(-20, -32, 40, 7); ctx.fillRect(-20, -18, 40, 6);
      ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(4, -46, 14, 40);
      ctx.restore();
      ctx.beginPath(); ctx.moveTo(-15, -7); ctx.lineTo(-4, -44); ctx.lineTo(4, -44); ctx.lineTo(15, -7); ctx.closePath(); cizgi(ctx);
    } },
    // A low moulded roadworks barrier, with broad feet and recessed reflectors.
    bariyer: { w: 54, h: 40, ciz(ctx) {
      golge(ctx, 49);
      ctx.beginPath(); ctx.moveTo(-26, -3); ctx.lineTo(-23, -13); ctx.lineTo(-20, -17);
      ctx.lineTo(-18, -36); ctx.quadraticCurveTo(-18, -40, -14, -40); ctx.lineTo(14, -40);
      ctx.quadraticCurveTo(18, -40, 18, -36); ctx.lineTo(20, -17); ctx.lineTo(23, -13);
      ctx.lineTo(26, -3); ctx.quadraticCurveTo(26, 0, 22, 0); ctx.lineTo(-22, 0); ctx.closePath();
      ctx.fillStyle = '#eb7237'; ctx.fill(); cizgi(ctx, 2);
      rr(ctx, -14, -34, 28, 7, 3); ctx.fillStyle = '#fff4ce'; ctx.fill();
      rr(ctx, -16, -21, 32, 5, 2); ctx.fillStyle = '#bc4b26'; ctx.fill();
      for (const dx of [-18, 10]) { rr(ctx, dx, -8, 8, 7, 2); ctx.fillStyle = '#743e32'; ctx.fill(); }
    } },
    // a tree stump with its rings
    kutuk: { w: 40, h: 32, ciz(ctx) {
      golge(ctx, 44);
      ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-16, -26); ctx.lineTo(16, -26); ctx.lineTo(18, 0); ctx.closePath();
      ctx.fillStyle = '#8a5a35'; ctx.fill();
      ctx.strokeStyle = '#6b4226'; ctx.lineWidth = 2;
      for (const x of [-9, 0, 9]) { ctx.beginPath(); ctx.moveTo(x, -24); ctx.lineTo(x + 1, -2); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-16, -26); ctx.lineTo(16, -26); ctx.lineTo(18, 0); ctx.closePath(); cizgi(ctx);
      ellipse(ctx, 0, -27, 17, 6, '#e8c28a');
      ctx.strokeStyle = '#b98a52'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(0, -27, 11, 3.6, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -27, 5, 1.6, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -27, 17, 6, 0, 0, Math.PI * 2); cizgi(ctx);
      ellipse(ctx, 12, -14, 4, 3, '#6fae4f');
    } },
    tas: { w: 38, h: 26, ciz(ctx) {
      golge(ctx, 40);
      ctx.beginPath(); ctx.moveTo(-19, 0); ctx.quadraticCurveTo(-20, -18, -6, -25); ctx.quadraticCurveTo(10, -30, 17, -16); ctx.quadraticCurveTo(22, -6, 19, 0); ctx.closePath();
      ctx.fillStyle = '#8d97a3'; ctx.fill(); cizgi(ctx);
      ctx.beginPath(); ctx.moveTo(-10, -18); ctx.quadraticCurveTo(-3, -24, 6, -22); ctx.strokeStyle = '#c7ced6'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.stroke();
    } },
    cit: { w: 46, h: 36, ciz(ctx) {
      golge(ctx, 50);
      ctx.fillStyle = '#fff7ea';
      for (const x of [-20, -5, 10]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, -30); ctx.lineTo(x + 5, -37); ctx.lineTo(x + 10, -30); ctx.lineTo(x + 10, 0); ctx.closePath(); ctx.fill(); cizgi(ctx, 2); }
      rr(ctx, -23, -26, 46, 6, 2); ctx.fill(); cizgi(ctx, 2); rr(ctx, -23, -12, 46, 6, 2); ctx.fill(); cizgi(ctx, 2);
    } },
    su: { w: 62, h: 8, ciz(ctx, t) {
      ellipse(ctx, 0, -2, 33, 7, '#3fa9e8');
      ctx.beginPath(); ctx.ellipse(0, -2, 33, 7, 0, 0, Math.PI * 2); cizgi(ctx, 2);
      ellipse(ctx, -4, -3, 22, 4, '#8fd6ff');
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.lineCap = 'round';
      const k = (t * 2) % 1;
      ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.ellipse(10, -3, 4 + k * 10, 1 + k * 2.5, 0, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
    } },
    // a ginger cat asleep in the middle of the path
    kedi: { w: 48, h: 28, ciz(ctx, t) {
      golge(ctx, 52);
      ctx.beginPath(); ctx.moveTo(22, -6); ctx.quadraticCurveTo(36, -4, 31, -18);
      ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke(); ctx.strokeStyle = '#f08a32'; ctx.lineWidth = 5.5; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -12, 24, 12, 0, 0, Math.PI * 2); ctx.fillStyle = '#f39a3d'; ctx.fill(); cizgi(ctx);
      ctx.strokeStyle = '#c96a1a'; ctx.lineWidth = 2.4;
      for (const x of [-4, 4, 12]) { ctx.beginPath(); ctx.moveTo(x, -23); ctx.quadraticCurveTo(x + 3, -16, x, -10); ctx.stroke(); }
      ctx.beginPath();
      ctx.moveTo(-26, -14); ctx.lineTo(-26, -32); ctx.lineTo(-19, -25); ctx.lineTo(-12, -33); ctx.lineTo(-7, -18); ctx.quadraticCurveTo(-7, -7, -16, -7); ctx.quadraticCurveTo(-27, -7, -26, -14); ctx.closePath();
      ctx.fillStyle = '#f39a3d'; ctx.fill(); cizgi(ctx);
      ellipse(ctx, -16, -12, 5, 3.5, '#fff1dc');
      ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(-21, -19, 2.2, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(-12, -19, 2.2, 0.2, Math.PI - 0.2); ctx.stroke();
      ellipse(ctx, -16.5, -14, 1.6, 1.2, '#e8647a');
      ctx.fillStyle = '#3d5a80'; ctx.font = '800 12px ' + FONT; ctx.textAlign = 'center';
      const z = (t * 0.8) % 1;
      ctx.globalAlpha = 1 - z; ctx.fillText('z', -10 + z * 8, -38 - z * 14); ctx.globalAlpha = 1;
    } },
    saksi: { w: 32, h: 40, ciz(ctx, t) {
      golge(ctx, 36);
      const s = Math.sin(t * 2) * 1.5;
      for (const [x, c] of [[-8, '#ff4f7b'], [0, '#ffd23f'], [8, '#ff8c42']]) {
        ctx.strokeStyle = '#2f7d3a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x * .5, -22); ctx.lineTo(x + s * .3, -34); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + s * .3, -37, 5.5, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); cizgi(ctx, 1.6);
        ellipse(ctx, x + s * .3, -37, 2, 2, '#fff3b0');
      }
      ctx.beginPath(); ctx.moveTo(-15, -24); ctx.lineTo(15, -24); ctx.lineTo(11, 0); ctx.lineTo(-11, 0); ctx.closePath(); ctx.fillStyle = '#d9662c'; ctx.fill(); cizgi(ctx);
      rr(ctx, -17, -28, 34, 7, 3); ctx.fillStyle = '#c4531f'; ctx.fill(); cizgi(ctx, 2.2);
    } },
    kova: { w: 30, h: 32, ciz(ctx) {
      golge(ctx, 34);
      ctx.beginPath(); ctx.arc(0, -27, 11, Math.PI, 0); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-14, -28); ctx.lineTo(14, -28); ctx.lineTo(10, 0); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fillStyle = '#2f8fe0'; ctx.fill(); cizgi(ctx);
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(-12.5, -21, 25, 5);
      ctx.save(); ctx.translate(8, -30); ctx.rotate(0.5);
      ctx.fillStyle = '#7a4b2a'; ctx.fillRect(-1.5, -18, 3, 18); rr(ctx, -5, -27, 10, 11, 3); ctx.fillStyle = '#ef476f'; ctx.fill(); cizgi(ctx, 1.8);
      ctx.restore();
    } },
    kirpi: { w: 42, h: 26, ciz(ctx, t) {
      golge(ctx, 46);
      ctx.beginPath(); ctx.moveTo(-21, 0);
      for (let i = 0; i <= 12; i++) { const a = Math.PI + i * Math.PI / 12, r = i % 2 ? 27 : 21; ctx.lineTo(Math.cos(a) * r * 0.85, Math.sin(a) * r); }
      ctx.closePath(); ctx.fillStyle = '#5a3d2b'; ctx.fill(); cizgi(ctx, 2.2);
      ellipse(ctx, 0, -9, 16, 9, '#7a5640');
      ctx.beginPath(); ctx.ellipse(16, -6, 8.5, 6.5, 0, 0, Math.PI * 2); ctx.fillStyle = '#efcfa6'; ctx.fill(); cizgi(ctx, 2);
      ellipse(ctx, 24, -6, 2.4, 2.4, MUREKKEP);
      ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(15, -8, 2, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.fillStyle = '#3d5a80'; ctx.font = '800 11px ' + FONT; ctx.textAlign = 'center';
      const z = (t * 0.7) % 1; ctx.globalAlpha = 1 - z; ctx.fillText('z', 14 + z * 6, -24 - z * 12); ctx.globalAlpha = 1;
    } },
    top: { w: 28, h: 28, yuvarlan: true, ciz(ctx, t, e) {
      golge(ctx, 30);
      ctx.save(); ctx.translate(0, -14); ctx.rotate(e.don || 0);
      ellipse(ctx, 0, 0, 14, 14, '#fff');
      ctx.fillStyle = '#ef233c';
      ctx.beginPath(); ctx.arc(0, 0, 14, -0.6, 0.6); ctx.lineTo(0, 0); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, 14, Math.PI - 0.6, Math.PI + 0.6); ctx.lineTo(0, 0); ctx.fill();
      ctx.fillStyle = '#118ab2'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); cizgi(ctx);
      ctx.restore();
    } },
    // the things of a part of the day's own concept (oyun.js: an evre's konu and engeller)
    // the morning street: a simit seller's tray on its folding stand
    simit: { w: 46, h: 42, ciz(ctx) {
      golge(ctx, 46);
      const ayak = () => { ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(11, -27); ctx.moveTo(15, 0); ctx.lineTo(-11, -27); };
      ayak(); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 6.5; ctx.lineCap = 'round'; ctx.stroke();
      ayak(); ctx.strokeStyle = '#b07a45'; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -29, 24, 6, 0, 0, Math.PI * 2); ctx.fillStyle = '#d9b26f'; ctx.fill(); cizgi(ctx, 2.2);
      for (const [sx, sy] of [[-13, -33], [13, -33], [0, -32.5], [-6.5, -38], [6.5, -38]]) {
        ctx.beginPath(); ctx.ellipse(sx, sy, 9, 4.6, 0, 0, Math.PI * 2); ctx.fillStyle = '#c9782f'; ctx.fill(); cizgi(ctx, 1.7);
        ellipse(ctx, sx, sy - 0.4, 3.4, 1.4, '#8a4a1c');
        for (const d of [-5.5, -2, 2, 5.5]) ellipse(ctx, sx + d, sy - 2.7 + Math.abs(d) * 0.2, 0.9, 0.6, '#fff1d0');
      }
    } },
    // a bundle of newspapers tied with red string
    gazete: { w: 44, h: 30, ciz(ctx) {
      golge(ctx, 48);
      const yuz = (pts, renk) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = renk; ctx.fill(); };
      yuz([[-21, -24], [19, -24], [19, 0], [-21, 0]], '#f3f0e7');
      yuz([[19, -24], [25, -30], [25, -6], [19, 0]], '#d8d3c4');
      yuz([[-21, -24], [-15, -30], [25, -30], [19, -24]], '#fbfaf5');
      ctx.strokeStyle = '#c9c2b0'; ctx.lineWidth = 1.2; ctx.beginPath();
      for (let y = -20; y < 0; y += 4) { ctx.moveTo(-20, y); ctx.lineTo(18, y); ctx.moveTo(20, y); ctx.lineTo(24, y - 5); }
      ctx.stroke();
      ctx.fillStyle = '#7d8492'; ctx.beginPath(); ctx.moveTo(-12, -26.5); ctx.lineTo(-10, -28.5); ctx.lineTo(6, -28.5); ctx.lineTo(4, -26.5); ctx.fill();
      ctx.strokeStyle = '#d1495b'; ctx.lineWidth = 2.6; ctx.beginPath();
      ctx.moveTo(-1, 0); ctx.lineTo(-1, -24); ctx.lineTo(5, -30); ctx.moveTo(-18, -27); ctx.lineTo(22, -27); ctx.moveTo(22, -27); ctx.lineTo(22, -3); ctx.stroke();
      yuz([[-21, -24], [-15, -30], [25, -30], [25, -6], [19, 0], [-21, 0]], 'rgba(0,0,0,0)'); cizgi(ctx, 2.4);
      ctx.beginPath(); ctx.moveTo(-21, -24); ctx.lineTo(19, -24); ctx.lineTo(25, -30); ctx.moveTo(19, -24); ctx.lineTo(19, 0); cizgi(ctx, 1.8);
    } },
    // the roadworks: a stack of bricks
    tugla: { w: 50, h: 33, ciz(ctx) {
      golge(ctx, 54);
      const renk = ['#c8502f', '#d9653d', '#b9472a'];
      let n = 0;
      for (const [y, xs, w] of [[-11, [-25, -8.3, 8.4], 16.6], [-22, [-17, 0], 17], [-33, [-8.5], 17]]) for (const x of xs) {
        rr(ctx, x, y, w, 11, 1.8); ctx.fillStyle = renk[n++ % renk.length]; ctx.fill(); cizgi(ctx, 2);
        ctx.fillStyle = 'rgba(255, 255, 255, .22)'; ctx.fillRect(x + 2.5, y + 2, w - 5, 2);
      }
    } },
    // a wheelbarrow full of sand
    elarabasi: { w: 58, h: 36, ciz(ctx) {
      golge(ctx, 60);
      const kol = () => { ctx.beginPath(); ctx.moveTo(-33, -25); ctx.lineTo(-12, -18); ctx.moveTo(-12, -16); ctx.lineTo(-15, 0); };
      kol(); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 6.5; ctx.lineCap = 'round'; ctx.stroke();
      kol(); ctx.strokeStyle = '#8a96a3'; ctx.lineWidth = 3.2; ctx.stroke();
      ellipse(ctx, 18, -8.5, 9, 9, MUREKKEP); ellipse(ctx, 18, -8.5, 6.2, 6.2, '#3d434c'); ellipse(ctx, 18, -8.5, 2.4, 2.4, '#d0d5dc');
      ctx.beginPath(); ctx.moveTo(-22, -29); ctx.quadraticCurveTo(-4, -42, 22, -29); ctx.closePath(); ctx.fillStyle = '#ecc77f'; ctx.fill(); cizgi(ctx, 1.8);
      for (const [dx, dy] of [[-8, -33], [2, -35], [10, -32]]) ellipse(ctx, dx, dy, 1.2, 1, '#c9a058');
      ctx.beginPath(); ctx.moveTo(-25, -30); ctx.lineTo(25, -30); ctx.lineTo(16, -13); ctx.lineTo(-15, -13); ctx.closePath(); ctx.fillStyle = '#f2a71e'; ctx.fill(); cizgi(ctx, 2.4);
      ctx.fillStyle = 'rgba(255, 255, 255, .3)'; ctx.fillRect(-21, -27, 40, 3);
    } },
    // the market: a watermelon and half of another
    karpuz: { w: 48, h: 30, ciz(ctx) {
      golge(ctx, 52);
      ctx.beginPath(); ctx.ellipse(5, -15, 21, 15, 0, 0, Math.PI * 2); ctx.fillStyle = '#2f9e44'; ctx.fill();
      ctx.save(); ctx.clip();
      ctx.strokeStyle = '#1b6b2c'; ctx.lineWidth = 3.2; ctx.beginPath();
      for (let k = -2; k <= 2; k++) { const x = 5 + k * 8; ctx.moveTo(x, -31); ctx.quadraticCurveTo(x + k * 5 + 3, -22, x + k * 3, -15); ctx.quadraticCurveTo(x + k * 2 - 3, -7, x + k * 4, 1); }
      ctx.stroke(); ctx.restore();
      ctx.beginPath(); ctx.ellipse(5, -15, 21, 15, 0, 0, Math.PI * 2); cizgi(ctx, 2.4);
      ellipse(ctx, -3, -24, 7, 3, 'rgba(255, 255, 255, .3)');
      ctx.beginPath(); ctx.arc(-14, 0, 12, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#2f9e44'; ctx.fill(); cizgi(ctx, 2.2);
      ctx.beginPath(); ctx.arc(-14, 0, 9.5, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#c9eeb0'; ctx.fill();
      ctx.beginPath(); ctx.arc(-14, 0, 8.2, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#f0414f'; ctx.fill();
      for (const [dx, dy] of [[-4, -2.5], [0, -5], [4, -2.5], [-2, -7]]) ellipse(ctx, -14 + dx, dy, 0.9, 1.4, MUREKKEP);
    } },
    // a basket of oranges
    sepet: { w: 42, h: 37, ciz(ctx) {
      golge(ctx, 46);
      for (const [x, y] of [[-10, -26], [10, -26], [0, -31], [-3, -26]]) {
        ctx.beginPath(); ctx.arc(x, y, 7.5, 0, Math.PI * 2); ctx.fillStyle = '#ff8f1f'; ctx.fill(); cizgi(ctx, 1.8);
        ellipse(ctx, x - 2.5, y - 2.5, 2, 1.4, 'rgba(255, 255, 255, .5)');
      }
      ctx.beginPath(); ctx.ellipse(3, -38.5, 3.6, 1.8, -0.5, 0, Math.PI * 2); ctx.fillStyle = '#3c9a46'; ctx.fill(); cizgi(ctx, 1.2);
      ctx.beginPath(); ctx.moveTo(-19, -22); ctx.lineTo(19, -22); ctx.lineTo(14, 0); ctx.lineTo(-14, 0); ctx.closePath(); ctx.fillStyle = '#c98a3e'; ctx.fill();
      ctx.save(); ctx.clip();
      ctx.strokeStyle = '#9c6428'; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let y = -17; y < 0; y += 5) { ctx.moveTo(-20, y); ctx.lineTo(20, y); }
      for (let x = -18; x < 20; x += 6) { ctx.moveTo(x, -22); ctx.lineTo(x * 0.75, 0); }
      ctx.stroke(); ctx.restore();
      ctx.beginPath(); ctx.moveTo(-19, -22); ctx.lineTo(19, -22); ctx.lineTo(14, 0); ctx.lineTo(-14, 0); ctx.closePath(); cizgi(ctx, 2.4);
      rr(ctx, -21, -25, 42, 6, 3); ctx.fillStyle = '#a86b2c'; ctx.fill(); cizgi(ctx, 2.2);
    } },
    // an open sack of potatoes, one of them rolled out
    cuval: { w: 40, h: 38, ciz(ctx) {
      golge(ctx, 50);
      ctx.beginPath(); ctx.moveTo(-17, 0); ctx.bezierCurveTo(-24, -10, -21, -26, -14, -31); ctx.lineTo(14, -31); ctx.bezierCurveTo(21, -26, 24, -10, 17, 0); ctx.closePath();
      ctx.fillStyle = '#d6b273'; ctx.fill(); cizgi(ctx, 2.4);
      ctx.strokeStyle = '#b48c4c'; ctx.lineWidth = 1.2; ctx.beginPath();
      for (const [x, y] of [[-12, -20], [-6, -9], [9, -22], [11, -8], [0, -16]]) { ctx.moveTo(x - 3, y); ctx.lineTo(x + 3, y + 1); ctx.moveTo(x, y - 3); ctx.lineTo(x + 1, y + 3); }
      ctx.stroke();
      for (const [x, y, rx] of [[-7, -32.5, 6], [6, -33.5, 6.5], [0, -36.5, 5.5]]) { ctx.beginPath(); ctx.ellipse(x, y, rx, rx * 0.72, 0.2, 0, Math.PI * 2); ctx.fillStyle = '#b97d44'; ctx.fill(); cizgi(ctx, 1.6); ellipse(ctx, x + 1.5, y - 0.5, 0.9, 0.7, '#8a5627'); }
      ctx.beginPath(); ctx.ellipse(0, -30.5, 15.5, 4.2, 0, 0, Math.PI); ctx.fillStyle = '#c4a062'; ctx.fill(); cizgi(ctx, 2);
      ctx.beginPath(); ctx.ellipse(21, -4.5, 6, 4.5, 0.3, 0, Math.PI * 2); ctx.fillStyle = '#b97d44'; ctx.fill(); cizgi(ctx, 1.8);
    } },
    // the street where children play in the evening: a teddy bear sitting
    ayi: { w: 40, h: 42, ciz(ctx) {
      golge(ctx, 44);
      const kurk = '#b9783c', acikK = '#efc993';
      const yuvar = (x, y, rx, ry, renk, w = 2, a = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, Math.PI * 2); ctx.fillStyle = renk; ctx.fill(); cizgi(ctx, w); };
      yuvar(-10, -6.5, 8, 6.5, kurk); yuvar(10, -6.5, 8, 6.5, kurk);
      ellipse(ctx, -12, -6, 4, 3.6, acikK); ellipse(ctx, 12, -6, 4, 3.6, acikK);
      yuvar(0, -17, 14, 13, kurk, 2.4);
      ellipse(ctx, 0, -15, 8.5, 8, acikK);
      yuvar(-14, -19, 5, 8.5, kurk, 2, 0.5); yuvar(14, -19, 5, 8.5, kurk, 2, -0.5);
      yuvar(-9, -40, 5, 5, kurk); yuvar(9, -40, 5, 5, kurk);
      ellipse(ctx, -9, -40, 2.4, 2.4, acikK); ellipse(ctx, 9, -40, 2.4, 2.4, acikK);
      yuvar(0, -32, 11.5, 11, kurk, 2.4);
      ellipse(ctx, 0, -28.5, 5.8, 4.2, acikK);
      ellipse(ctx, 0, -30, 2.3, 1.7, MUREKKEP);
      ellipse(ctx, -4.6, -34.5, 1.7, 1.9, MUREKKEP); ellipse(ctx, 4.6, -34.5, 1.7, 1.9, MUREKKEP);
      ctx.beginPath(); ctx.arc(0, -28.5, 2.4, 0.3, Math.PI - 0.3); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = '#e63946';
      ctx.beginPath(); ctx.moveTo(0, -21.5); ctx.lineTo(-7, -25); ctx.lineTo(-7, -18); ctx.closePath(); ctx.fill(); cizgi(ctx, 1.4);
      ctx.beginPath(); ctx.moveTo(0, -21.5); ctx.lineTo(7, -25); ctx.lineTo(7, -18); ctx.closePath(); ctx.fill(); cizgi(ctx, 1.4);
    } },
    // a toy car left in the street
    araba: { w: 50, h: 28, ciz(ctx) {
      golge(ctx, 54);
      ctx.beginPath(); ctx.moveTo(-13, -18); ctx.lineTo(-7, -28); ctx.lineTo(9, -28); ctx.lineTo(16, -18); ctx.closePath(); ctx.fillStyle = '#e63946'; ctx.fill(); cizgi(ctx, 2.2);
      ctx.fillStyle = '#bfe3ff';
      ctx.beginPath(); ctx.moveTo(-9, -19); ctx.lineTo(-5, -25.5); ctx.lineTo(0, -25.5); ctx.lineTo(0, -19); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(3, -19); ctx.lineTo(3, -25.5); ctx.lineTo(8, -25.5); ctx.lineTo(12, -19); ctx.closePath(); ctx.fill();
      rr(ctx, -25, -20, 50, 13, 5); ctx.fillStyle = '#e63946'; ctx.fill(); cizgi(ctx, 2.4);
      ctx.fillStyle = '#fff'; ctx.fillRect(-22, -15.5, 44, 2.6);
      ellipse(ctx, 22.5, -16, 2.2, 1.8, '#ffd23f'); ellipse(ctx, -22.8, -16, 1.6, 1.8, '#ffb3b8');
      for (const x of [-14, 14]) { ellipse(ctx, x, -7, 7, 7, MUREKKEP); ellipse(ctx, x, -7, 4.6, 4.6, '#4a4f57'); ellipse(ctx, x, -7, 1.8, 1.8, '#d7dbe0'); }
    } },
    // the park in the morning: a watering can
    sulama: { w: 48, h: 38, ciz(ctx) {
      golge(ctx, 46);
      ctx.lineCap = 'round';
      const lule = () => { ctx.beginPath(); ctx.moveTo(10, -10); ctx.lineTo(25, -29); };
      lule(); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 7.5; ctx.stroke(); lule(); ctx.strokeStyle = '#3b8fd9'; ctx.lineWidth = 4.2; ctx.stroke();
      ctx.beginPath(); ctx.ellipse(26.5, -31, 3.8, 6, -0.7, 0, Math.PI * 2); ctx.fillStyle = '#2d75b8'; ctx.fill(); cizgi(ctx, 1.8);
      const sap = () => { ctx.beginPath(); ctx.arc(-3, -27, 10, Math.PI, 0); };
      sap(); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 6.5; ctx.stroke(); sap(); ctx.strokeStyle = '#3b8fd9'; ctx.lineWidth = 3.2; ctx.stroke();
      rr(ctx, -16, -28, 30, 28, 6); ctx.fillStyle = '#3b8fd9'; ctx.fill(); cizgi(ctx, 2.4);
      ctx.fillStyle = '#2d75b8'; ctx.fillRect(-14.5, -13, 27, 4);
      ctx.fillStyle = 'rgba(255, 255, 255, .35)'; ctx.fillRect(-12, -25, 4, 18);
    } },
    // the sand pit: a sand castle with a flag
    kale: { w: 46, h: 40, ciz(ctx) {
      golge(ctx, 50);
      const kum = '#f0b445', koyuK = '#c98a26';
      const kutu = (x, y, w, h) => { ctx.beginPath(); ctx.rect(x, y, w, h); ctx.fillStyle = kum; ctx.fill(); cizgi(ctx, 2.2); };
      ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-15.5, -36); ctx.lineTo(-15.5, -48); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-15.5, -48); ctx.lineTo(-5, -45); ctx.lineTo(-15.5, -42); ctx.closePath(); ctx.fillStyle = '#ef233c'; ctx.fill(); cizgi(ctx, 1.4);
      kutu(-18, -22, 36, 22);
      for (const x of [-8, -2, 4]) kutu(x, -26, 4, 4);
      kutu(-22, -32, 13, 32); kutu(9, -32, 13, 32);
      for (const x of [-22, -17.5, -13]) kutu(x, -36, 4, 4);
      for (const x of [9, 13.5, 18]) kutu(x, -36, 4, 4);
      ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(-5, -7); ctx.arc(0, -7, 5, Math.PI, 0); ctx.lineTo(5, 0); ctx.closePath(); ctx.fillStyle = '#8f5f1c'; ctx.fill();
      ctx.fillStyle = koyuK;
      for (const [x, y] of [[-17, -25], [-13, -12], [14, -24], [17, -10], [-3, -14], [8, -6]]) ctx.fillRect(x, y, 2, 2);
    } },
    // a picnic: a basket with a checked cloth
    piknik: { w: 46, h: 36, ciz(ctx) {
      golge(ctx, 50);
      const sap = () => { ctx.beginPath(); ctx.arc(0, -24, 15, Math.PI, 0); };
      sap(); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 6.5; ctx.stroke(); sap(); ctx.strokeStyle = '#a86b2c'; ctx.lineWidth = 3.2; ctx.stroke();
      ctx.save(); ctx.beginPath(); ctx.moveTo(-17, -24); ctx.lineTo(-12, -32); ctx.lineTo(-4, -27); ctx.lineTo(4, -33); ctx.lineTo(11, -27); ctx.lineTo(17, -24); ctx.closePath();
      ctx.fillStyle = '#fff'; ctx.fill(); ctx.clip();
      ctx.fillStyle = '#e5383b';
      for (let x = -18; x < 18; x += 4) for (let y = -34; y < -22; y += 4) if (((x + y) / 4) % 2 === 0) ctx.fillRect(x, y, 4, 4);
      ctx.restore();
      ctx.beginPath(); ctx.moveTo(-17, -24); ctx.lineTo(-12, -32); ctx.lineTo(-4, -27); ctx.lineTo(4, -33); ctx.lineTo(11, -27); ctx.lineTo(17, -24); cizgi(ctx, 1.6);
      rr(ctx, -21, -24, 42, 24, 4); ctx.fillStyle = '#c98a3e'; ctx.fill();
      ctx.save(); ctx.clip();
      ctx.strokeStyle = '#9c6428'; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let y = -18; y < 0; y += 5) { ctx.moveTo(-22, y); ctx.lineTo(22, y); }
      for (let x = -17; x < 22; x += 6) { ctx.moveTo(x, -24); ctx.lineTo(x, 0); }
      ctx.stroke(); ctx.restore();
      rr(ctx, -21, -24, 42, 24, 4); cizgi(ctx, 2.4);
      rr(ctx, -23, -26, 46, 6, 3); ctx.fillStyle = '#a86b2c'; ctx.fill(); cizgi(ctx, 2.2);
    } }
  };

  /* ---------- the shell: the road, the tray, the screens ---------- */
  function ac(c) {
    const live = { on: true };
    const stage = c.stage;
    const say = text => (typeof englishBalon !== 'undefined' ? englishBalon.say(text) : Promise.resolve());
    const sus = () => { window.speechSynthesis?.cancel(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
    stage.innerHTML = '<div class="ks">' +
      '<div class="ks-alan"><canvas class="ks-tuval" aria-hidden="true"></canvas>' +
      '<div class="ks-hud" hidden><span class="ks-kalpler" aria-label="Can"></span><span class="ks-ilerleme" aria-hidden="true"><i class="ks-yol"></i><b class="ks-ben">🦊</b></span>' +
      '<span class="ks-balonsay" aria-label="Toplanan baloncuk">💧 <b>0</b></span><button type="button" class="ks-mola" aria-label="Mola"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" style="display:block;margin:auto" aria-hidden="true"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg></button></div>' +
      '<div class="ks-evre" aria-live="polite"></div>' +
      '<div class="ks-pano" hidden></div>' +
      '<div class="ks-ipucu" hidden></div>' +
      '<div class="ks-ekran" hidden></div></div>' +
      '<div class="ks-tepsi"></div></div>';
    const root = stage.querySelector('.ks'), alan = root.querySelector('.ks-alan'), canvas = root.querySelector('canvas'), ctx = canvas.getContext('2d');
    const hud = root.querySelector('.ks-hud'), pano = root.querySelector('.ks-pano'), tepsi = root.querySelector('.ks-tepsi'), ekran = root.querySelector('.ks-ekran');
    const evreYazi = root.querySelector('.ks-evre'), ipucu = root.querySelector('.ks-ipucu');
    const oyun = c.oyun;

    // the words of a station: bare English → { en (what is said), yazi (shown), tr, resim }
    function kelimeler(dunya) {
      const st = c.ada.istasyonlar.find(s => s.id === dunya.istasyon);
      const map = new Map();
      (st?.gruplar || []).forEach((g, n) => g.kelimeler.forEach(([en, tr, k]) => {
        const card = k?.kartlar?.[0] || { en, tr, resim: k?.resim };
        map.set(bare(en), { en: card.en, yazi: enBas(card.en), tr: trBas(tr), resim: card.resim, etap: n });
      }));
      return map;
    }

    /* ---------- size and camera ---------- */
    let W = 300, H = 300, dpr = 1, s = 1, viewW = 400, viewH = 380, zemin = 300;
    let tabelaGenislikPx = 220;
    function boyut() {
      W = Math.max(1, alan.clientWidth); H = Math.max(1, alan.clientHeight);
      // Size the illustration against the whole game, independent of the camera and answer tray.
      tabelaGenislikPx = Math.min(W * 0.56, root.clientHeight * 0.5, 460);
      dpr = window.bilgiTV?.tuvalOlcek ? window.bilgiTV.tuvalOlcek(W, H) : Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      const dikey = W < 600 && H > W;
      s = Math.min(H / 380, W / (dikey ? 398 : 430));
      viewW = W / s; viewH = H / s;
      zemin = viewH - (dikey ? Math.min(105, viewH * .16) : 58);   // the ground line, in units from the top
    }
    let hudU = 48;
    function olc() {
      const a = alan.getBoundingClientRect();
      if (!hud.hidden) hudU = (hud.getBoundingClientRect().bottom - a.top) / s;
    }
    const watch = new ResizeObserver(() => { boyut(); olc(); });
    watch.observe(alan);
    boyut();

    /* ---------- the state of a run ---------- */
    let run = null;          // the bölüm being played
    let durum = 'menu';      // menu | kos | soru | mola | dinlen | bitti
    let camX = 0, t = 0;
    // Tarçın: zTut / eTut, the jump and duck being held; tutT, how long the jump has been held while rising; kay, how much longer
    // it slides at least; suzul, gliding on its scarf (suzulT: how long, at most SUZUL_SURE a jump)
    const fox = { x: 0, y: 0, vy: 0, vx: 0, hava: false, faz: 0, kirp: 0, poz: 'kos', yerde: 0, tampon: 0, hasar: 0, sevinc: 0, uzgun: 0,
      zTut: false, eTut: false, tutT: 0, kay: 0, egik: false, suzul: false, suzulT: 0, ziplaT: 9, balonT: 0 };
    let parcalar = [], yazilar = [];

    /* ---------- input: ⤒ jump (held: higher; again in the air: glide), ⤓ duck (in the air: down fast) ---------- */
    function zipla() {
      if (durum === 'menu') { fox.tampon = 0.14; fox.zTut = true; return; }
      if (durum !== 'kos') return;
      if (!run.ipucuSure) ipucu.hidden = true;
      const e = siradaki();
      if (e && e.durX - fox.x < 170) return;   // no jumping right before a stop
      fox.zTut = true;
      fox.tampon = 0.14;
      // in the air (not just after leaving the ground): the scarf opens; but a tap just before coming down is the next jump,
      // and over the lily pond (from pad to pad) a tap is only ever the next jump
      if (fox.hava && fox.yerde <= 0 && fox.ziplaT > 0.12 && !yereYakin() && !golUstunde()) { fox.suzul = true; }
    }
    const golUstunde = () => !!run?.hendekler.some(h => h.gol && fox.x > h.x0 - 20 && fox.x < h.x1 + 10);
    // Tarçın comes down within a moment (onto what is under it, or over the water onto the pads' level)
    function yereYakin() {
      if (fox.vy > 0 || fox.balonT > 0 || !run) return false;
      let top = altindaki(fox.x + fox.vx * 0.1, fox.y).top;
      if (top === -Infinity) top = NILUFER_Y;
      const T = 0.16;
      return fox.y - top < -fox.vy * T + 0.5 * G * T * T;
    }
    function ziplaBirak() { fox.zTut = false; fox.suzul = false; }
    function egil() {
      if (durum !== 'kos' && durum !== 'menu') return;
      fox.eTut = true;
      if (fox.balonT > 0) { balonBirak(); return; }
      fox.suzul = false;
      if (fox.hava) { fox.vy = Math.min(fox.vy, DALIS); fox.kay = 0.5; }
      else { if (!fox.egik) { ses('erase', { gain: 0.35, rate: 1.3 }); toz(); } fox.kay = Math.max(fox.kay, 0.5); }
    }
    function egilBirak() { fox.eTut = false; }
    // on the road: a tap jumps (held: higher), a swipe down ducks
    let dokunus = null;
    const onDown = ev => {
      if (ev.button > 0) return;
      if (ev.target.closest('button, .ks-ekran, .ks-pano')) return;
      if (dokunus || (durum !== 'kos' && durum !== 'menu')) return;
      const temas = { id: ev.pointerId, y: ev.clientY, hareket: 'bekle', timer: 0 };
      dokunus = temas;
      ev.currentTarget.setPointerCapture(ev.pointerId);
      const bas = () => { temas.hareket = 'zipla'; zipla(); };
      if (ev.pointerType === 'mouse') bas();
      else temas.timer = setTimeout(bas, 115);
    };
    const onMove = ev => {
      if (!dokunus || ev.pointerId !== dokunus.id || dokunus.hareket !== 'bekle') return;
      const mesafe = ev.clientY - dokunus.y;
      if (mesafe > 5) clearTimeout(dokunus.timer);
      if (mesafe < 16) return;
      dokunus.hareket = 'egil';
      egil();
    };
    const onUp = ev => {
      if (!dokunus || ev.pointerId !== dokunus.id) return;
      clearTimeout(dokunus.timer);
      if (dokunus.hareket === 'bekle' && ev.type === 'pointerup') zipla();
      if (dokunus.hareket === 'egil') egilBirak();
      ziplaBirak();
      dokunus = null;
    };
    alan.addEventListener('pointerdown', onDown);
    tepsi.addEventListener('pointerdown', onDown);
    for (const host of [alan, tepsi]) { host.addEventListener('pointermove', onMove); host.addEventListener('pointerup', onUp); host.addEventListener('pointercancel', onUp); }
    const ZIPLA_TUS = new Set([' ', 'ArrowUp', 'w', 'W']), EGIL_TUS = new Set(['ArrowDown', 's', 'S']);
    const onKey = ev => {
      if (!live.on) return;
      if (ZIPLA_TUS.has(ev.key)) {
        if (ev.target.closest?.('button') && ev.key === ' ') return;
        ev.preventDefault();
        if (!ev.repeat) zipla();
      } else if (EGIL_TUS.has(ev.key)) {
        if (durum === 'kos' || durum === 'menu') ev.preventDefault();
        if (!ev.repeat) egil();
      } else if ((ev.key === 'p' || ev.key === 'P') && durum === 'kos') mola();
      else if (durum === 'soru' && /^[1-3]$/.test(ev.key)) tepsi.querySelectorAll('.ks-secenek')[Number(ev.key) - 1]?.click();
    };
    const onKeyUp = ev => {
      if (ZIPLA_TUS.has(ev.key)) ziplaBirak();
      else if (EGIL_TUS.has(ev.key)) egilBirak();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('keyup', onKeyUp);
    // Escape pauses the run instead of closing the window
    const onCancel = ev => { if (durum === 'kos' || durum === 'soru') { ev.preventDefault(); if (durum === 'kos') mola(); } };
    c.dialog?.addEventListener('cancel', onCancel);
    const onHide = () => { if (document.hidden && durum === 'kos') mola(); };
    document.addEventListener('visibilitychange', onHide);
    hud.querySelector('.ks-mola').onclick = () => { if (durum === 'kos') mola(); };

    /* ---------- the world of a bölüm ---------- */
    const OLAY_SIMGE = { tabela: '📋', sohbet: '💬', dinle: '👂', kopru: '🌉' };
    function yeniDunya(dunya, bolum) {
      const words = kelimeler(dunya);
      const etapWords = [...words.entries()].filter(([, w]) => w.etap === bolum.etap).map(([k]) => k);
      return {
        dunya, bolum, words, etapWords,
        evreler: [], evreAt: -1,         // the parts of the day generated so far (each { saat, ad, x0, x1, olaylar })
        engeller: [], balonlar: [], zarflar: [], bayraklar: [], olaylar: [], dere: [], ev: null,
        kutular: [], platformlar: [], tavanlar: [], hendekler: [], yapraklar: [], ipucular: [], gorulen: new Set(), duvarlar: [], duvarCiz: [],
        uretim: null, sonParca: null, sonEngel: null,
        yaprakAl: 0, yaprakListe: bolum.yapraklar || ['merdiven', 'tente', 'ustyol'], yaprakKoy: new Set(bolum.yapraklar || ['merdiven', 'tente', 'ustyol']),
        yanlis: new Map(Object.entries(dunya.yanlis || {}).map(([k, v]) => [bare(k), v.map(bare)])),
        ucanlar: [],
        sonX: 0, bayrakX: 0,
        kalp: 3, balonToplam: 0, balonAl: 0, ilk: 0, ilkDogru: 0,
        eksikler: new Set(), durakToplam: bolum.evreler.reduce((n, v) => n + Math.min(v.sec, v.olaylar.length), 0),
        tekrar: [],                       // words answered wrong, asked again later
        sorulan: new Set(),               // the balon soruları shown in this run (a word's next one is another)
        hiz: 224, zorlandi: 0, bitti: false, ipucuGordu: false
      };
    }
    const kartOf = w => run.words.get(w);
    function balonSorusu(word, haric) {
      const list = c.sorular.filter(q => q.balon && bare(q.k?.[0]) === word);
      const fresh = list.filter(q => !run.sorulan.has(q.id) && q.id !== haric);
      return pick(fresh.length ? fresh : list);
    }
    // an olay's word: the right answer of its question
    function olayKelime(o) {
      if (o.kelime) return bare(o.kelime);
      if (o.tur === 'sohbet') { const k = kare(o.kare); return k ? bare((k.ust.a || k.alt.a)[0]) : null; }
      return null;
    }
    function kare(ref) {
      const [id, n] = String(ref).split(':');
      const story = c.hikayeler?.[id];
      return story?.kareler[Number(n)] ? { ...story.kareler[Number(n)], story, ref } : null;
    }
    // places the next part of the day on the road: a flag, then its stops, with obstacles and bubbles between them
    function evreUret() {
      const b = run.bolum;
      const n = run.evreler.length;
      const tanim = b.evreler[n];
      const sonTekrar = !tanim;
      if (sonTekrar && !run.tekrar.length) return sonUret();
      const saat = tanim ? tanim.saat : b.evreler[b.evreler.length - 1].saat;
      // the stops: the words answered wrong come first, then this part's own stops (as many as sec, different kinds first)
      const tekrar = [...new Set(run.tekrar.splice(0))].map(word => {
        const q = balonSorusu(word);
        return q && (!run.sorulan.has(q.id) || Math.random() < 0.6) ? { tur: 'tabela', kelime: word, tekrar: true } : { tur: Math.random() < 0.5 ? 'dinle' : 'kopru', kelime: word, tekrar: true };
      });
      let own = [];
      if (tanim) {
        const turler = new Set();
        for (const o of shuffled(tanim.olaylar)) { if (own.length < tanim.sec && !turler.has(o.tur)) { own.push(o); turler.add(o.tur); } }
        for (const o of shuffled(tanim.olaylar)) if (own.length < tanim.sec && !own.includes(o)) own.push(o);
        own = shuffled(own);
      }
      const list = [...tekrar, ...own];
      const evre = { saat, ad: tanim ? tanim.ad : 'Son tekrar', konu: tanim?.konu, sonTekrar, x0: run.sonX, olaylar: [] };
      // what is in the way comes from this part of the day's concept (Son tekrar: all of them)
      run.uretim = tanim || { engeller: [...new Set(b.evreler.flatMap(v => v.engeller || []))] };
      let x = run.sonX;
      run.bayraklar.push({ x: x + 60, gecti: false, evre: run.evreler.length });
      x += 320;
      x = balonSirasi(x, 3);
      // a reminder: before the stop of a word the child gets wrong, else before the first stop of the first parts of the day
      const zorlar = list.filter(o => c.zor?.(olayKelime(o)));
      const hatirlat = zorlar[0] || (n === 0 || n === 2 ? list[0] : null);
      const bosluk = run.zorlandi ? 70 : 0;
      // what comes between the stops: the pieces of this part of the day (its own new piece first)
      const havuzlar = b.parcalar || HAVUZ, havuz = havuzlar[Math.min(n, havuzlar.length - 1)], yeni = [...havuz.yeni];
      list.forEach((o, i) => {
        const kac = i === 0 && n === 0 ? 1 : 1 + (Math.random() < 0.5 ? 1 : 0);
        for (let k = 0; k < kac || (i === list.length - 1 && yeni.length); k++) {
          x += 330 + Math.random() * 150 + bosluk;
          // a piece hiding a golden leaf that is still missing comes in the last parts of the day
          const eksik = n >= b.evreler.length - 2 ? run.yaprakListe.find(p => run.yaprakKoy.has(p)) : null;
          x = parca(yeni.shift() || eksik || pickYeni(havuz.hep, run.sonParca), x);
        }
        x += 360;
        const word = olayKelime(o);
        if (o === hatirlat && word && kartOf(word)) { run.zarflar.push({ x, word, alindi: false }); x += 380; }
        const e = olayYap(o, x) || (word && o.tur !== 'tabela' ? olayYap({ tur: 'tabela', kelime: word, tekrar: o.tekrar }, x) : null);
        if (e) { run.olaylar.push(e); evre.olaylar.push(e); x = e.sonX; }
        else if (!o.tekrar) run.durakToplam--;
        x = balonSirasi(x + 40, 3);
      });
      x += 520;
      evre.x1 = x;
      run.sonX = x;
      run.evreler.push(evre);
    }
    // the pieces of the road in every part of the day: yeni, the new ones (they come first, in this order), then any of hep
    const HAVUZ = [
      { yeni: ['engel', 'merdiven'], hep: ['engel', 'ikili', 'merdiven'] },
      { yeni: ['tavan', 'duvar'], hep: ['tavan', 'engel', 'merdiven', 'ikili', 'duvar'] },
      { yeni: ['tente', 'hendek'], hep: ['tavan', 'engel', 'tente', 'hendek', 'duvar'] },
      { yeni: ['ustyol', 'kayzipla'], hep: ['hendek', 'ikili', 'tente', 'kayzipla', 'duvar'] },
      { yeni: [], hep: ['merdiven', 'tente', 'ustyol', 'kayzipla', 'hendek', 'tavan', 'duvar'] }
    ];
    // one of the list, not the one that came last (when there is another): the road does not repeat itself
    const pickYeni = (list, son) => pick(list.length > 1 ? list.filter(v => v !== son) : list);
    const IPUCU = {
      merdiven: '📦 Kasaya zıpla, oradan daha yükseğe!<small>Zıplarken basılı tutarsan daha yükseğe çıkarsın.</small>',
      tavan: '⬇️ Altından kay!<small>Aşağı kaydır ya da ↓ düğmesine bas.</small>',
      tente: '⛱️ Tentenin üstüne zıpla!<small>Tente seni havaya fırlatır.</small>',
      hendek: '💧 Hendeğin üstünden atla!<small>Havada bir daha dokun: atkın açılır, süzülürsün.</small>',
      ustyol: '🌳 Yukarıdaki tahtalardan git!<small>Tahtadan tahtaya zıpla.</small>',
      gol: '🌸 Nilüferden nilüfere zıpla!<small>Suya düşersen bir can gider.</small>',
      duvar: '🧱 Duvarın üstüne zıpla!<small>Üstünde koş; duvar alçalınca aşağı in, orada devam et.</small>',
      balon: '🎈 Zıpla, balonları yakala!<small>Balonlar seni havaya kaldırır. ↓ ile bırakırsın.</small>'
    };
    const ZEMIN_ENGEL = ['koni', 'bariyer', 'kedi', 'saksi', 'top'];
    // the obstacles of the part of the day being placed (its concept), else of the bölüm; sabit: not the rolling ball; kuru: not
    // the puddle either (under planks, after a slide, on a wall)
    const engeller = () => run.uretim?.engeller?.length ? run.uretim.engeller : run.bolum.engeller || ZEMIN_ENGEL;
    const sabit = () => { const l = engeller().filter(t => !ENGELLER[t].yuvarlan); return l.length ? l : ['koni']; };
    const kuru = () => { const l = sabit().filter(t => t !== 'su'); return l.length ? l : ['koni']; };
    // an obstacle at x, standing on the road or (y0) on the top of a wall; never the same one twice in a row
    const engelKoy = (x, turler = engeller(), y0 = 0) => {
      const tur = pickYeni(turler, run.sonEngel);
      run.sonEngel = tur;
      run.engeller.push({ x, tur, ...ENGELLER[tur], don: 0, y0 });
      return ENGELLER[tur];
    };
    const yaprak = (tur, x, y) => { if (run.yaprakKoy.delete(tur)) run.yapraklar.push({ x, y, alindi: false, faz: Math.random() * 6 }); };
    // long walls: [height, length] from the left; Tarçın jumps up onto them, runs along the top, comes down to their lower part
    // and goes on there, then down to the road
    const DUVARLAR_PLAN = [
      [[62, 330], [110, 300], [62, 290]],
      [[48, 100], [108, 380], [60, 330]],
      [[64, 640]],
      [[60, 360], [104, 420]]
    ];
    function parca(tur, x) {
      if (!run.gorulen.has(tur) && IPUCU[tur]) run.ipucular.push({ x: x - 440, metin: IPUCU[tur] });
      if (tur === 'kayzipla' && !run.gorulen.has('tavan') && !run.gorulen.has('kayzipla')) run.ipucular.push({ x: x - 440, metin: IPUCU.tavan });
      run.gorulen.add(tur);
      run.sonParca = tur;
      switch (tur) {
        case 'engel': {
          const e = engelKoy(x);
          if (Math.random() < 0.6) balonKoy(x + (e.yuvarlan ? 60 : 0), 120 + Math.random() * 20);
          return x + 60;
        }
        case 'ikili': {
          engelKoy(x, sabit());
          engelKoy(x + 210, sabit());
          balonKoy(x + 210, 118);
          return x + 270;
        }
        case 'tavan': case 'kayzipla': {
          const c = tavanKoy(x);
          // a bubble under it: only for one who slides
          balonKoy(c.x, 14);
          if (tur === 'tavan') return x + c.w;
          engelKoy(x + c.w + 240, kuru());
          return x + c.w + 300;
        }
        case 'merdiven': {
          // crates in steps: 1, 2 (and at night 3) high; the high bubble and the leaf only from the top one
          const kat = run.evreler.length >= 4 && Math.random() < 0.6 ? 3 : 2;
          for (let i = 0; i < kat; i++) run.kutular.push({ x: x + i * 120, w: 56, h: 46 * (i + 1) });
          const son = x + (kat - 1) * 120;
          balonKoy((x + son) / 2 + 95, 46 * kat + 110);
          yaprak('merdiven', son + 120, 46 * kat + 160);
          return son + 230;
        }
        case 'tente': {
          run.platformlar.push({ tur: 'tente', x0: x, x1: x + 120, y: 78, ziplat: true });
          balonKoy(x + 150, 290);
          yaprak('tente', x + 190, 330);
          return x + 330;
        }
        case 'hendek': {
          const w = 82 + Math.random() * 38;
          run.hendekler.push({ x0: x, x1: x + w });
          balonKoy(x + w / 2, 150);
          return x + w + 40;
        }
        case 'ustyol': {
          run.platformlar.push({ tur: 'iskele', x0: x, x1: x + 110, y: 66 }, { tur: 'iskele', x0: x + 165, x1: x + 295, y: 118 }, { tur: 'iskele', x0: x + 350, x1: x + 480, y: 118 });
          engelKoy(x + 230, kuru());
          engelKoy(x + 415, kuru());
          for (const bx of [x + 200, x + 460]) balonKoy(bx, 150);
          yaprak('ustyol', x + 500, 170);
          return x + 540;
        }
        case 'gol': {
          // a pond with three lily pads: from pad to pad (the water costs a heart); the leaf high over the middle one
          const w = 300;
          run.hendekler.push({ x0: x, x1: x + w, gol: true });
          for (const cx of [x + 58, x + 152, x + 246]) run.platformlar.push({ tur: 'nilufer', x0: cx - 30, x1: cx + 30, y: -4, faz: Math.random() * 6, cicek: Math.random() < 0.5 });
          balonKoy(x + 152, 44);
          yaprak('gol', x + 152, 168);
          return x + w + 40;
        }
        case 'balon': {
          // a bunch of balloons to jump for: they lift Tarçın up over the park for a while, past two bubbles in the sky
          run.ucanlar.push({ x: x + 20, alindi: false, faz: Math.random() * 6 });
          balonKoy(x + 200, 205); balonKoy(x + 470, 214);
          yaprak('balon', x + 640, 232);
          return x + 720;
        }
        case 'duvar': {
          // a long wall: its parts from the left, the lower ones first when drawn; something to jump over on a long top
          const plan = pick(DUVARLAR_PLAN);
          let wx = x;
          for (const [h, len] of plan) {
            const d = { x0: wx, x1: wx + len, h, park: parkta() };
            run.duvarlar.push(d);
            if (len >= 400) { engelKoy(wx + len * 0.55, kuru(), h); balonKoy(wx + len * 0.55, h + 118); }
            else balonKoy(wx + len * 0.5, h + 36);
            wx += len;
          }
          run.duvarCiz = [...run.duvarlar].sort((a, b) => a.h - b.h);
          return wx + 60;
        }
      }
      return x;
    }
    // something low over the road: the child slides under it (or, under bunting and pigeons, jumps very high over it)
    function tavanKoy(x) {
      const tur = pick(run.bolum.tavanlar || ['camasir', 'dal', 'bayrak', 'kuslar']);
      const w = tur === 'kuslar' ? 90 : tur === 'dal' ? 110 : 130;
      const c = { tur, w, x: x + w / 2, y0: 38, y1: tur === 'bayrak' ? 104 : tur === 'kuslar' ? 92 : tur === 'camasir' ? 124 : 999, ucar: tur === 'kuslar', faz: Math.random() * 6 };
      c.alistirma = run.acemi && !run.tavanlar.length;
      run.tavanlar.push(c);
      return c;
    }
    function sonUret() {
      const x = run.sonX + 300;
      const veda = run.bolum.son?.tur === 'veda';
      run.ev = { x: x + 260, tur: run.bolum.son?.tur || 'uyku' };
      run.sonX = x + 900;
      run.evreler.push({ saat: run.bolum.evreler[run.bolum.evreler.length - 1].saat, ad: veda ? 'Parkın kapısı' : 'Eve dönüş', son: true, x0: x - 300, x1: run.sonX, olaylar: [] });
    }
    function balon(x, y) {
      const list = run.etapWords.length ? run.etapWords : [...run.words.keys()];
      run.balonSira = (run.balonSira || 0) + 1;
      const word = list[(run.balonSira * 7 + Math.floor(Math.random() * 3)) % list.length];
      run.balonToplam++;
      return { x, y, word, alindi: false, faz: Math.random() * 6 };
    }
    // a word bubble, never close to another one (the owner: spaced out, not one after another), so every word is heard
    // before the next one comes
    const BALON_ARA = 260;
    function balonKoy(x, y) {
      if (run.balonlar.some(b => Math.abs(b.x - x) < BALON_ARA)) return;
      run.balonlar.push(balon(x, y));
    }
    // a bubble on the road, and the room it takes (a stretch of n bubbles' width, as when they came in rows)
    function balonSirasi(x, n) {
      balonKoy(x + 62, 30);
      return x + n * 62 + 60;
    }
    // a stop: where Tarçın stops (durX), what it shows, where the road goes on (sonX)
    function olayYap(o, x) {
      const word = olayKelime(o);
      const base = { tur: o.tur, word, tekrar: !!o.tekrar, cozuldu: false, ilk: true };
      if (o.tur === 'tabela') {
        const q = balonSorusu(word);
        if (!q) return null;
        run.sorulan.add(q.id);
        const ex = x + 240;
        return { ...base, q, x: ex, durX: ex - 160, sonX: ex + 300, img: resim(SORU(q.balon.resim)), cevap: null };
      }
      if (o.tur === 'sohbet') {
        const k = kare(o.kare);
        if (!k) return null;
        const said = k.ust.soz !== undefined ? k.ust : k.alt, ask = said === k.ust ? k.alt : k.ust;
        const kisi = id => ({ id, ...(k.story.kisiler[id] || {}) });
        const konusan = said.kim !== 'anlatici' ? kisi(said.kim) : null, soran = kisi(ask.kim);
        const ex = x + 240;
        return { ...base, k, said, ask, konusan, soran, x: ex, durX: ex - (konusan ? 190 : 140), sonX: ex + 360,
          img1: konusan?.avatar ? resim(AVATAR(konusan.avatar)) : null, img2: soran.avatar ? resim(AVATAR(soran.avatar)) : null, cevap: null };
      }
      if (o.tur === 'dinle' || o.tur === 'kopru') {
        const card = kartOf(word);
        if (!card) return null;
        const wrong = shuffled((run.yanlis.get(word) || []).filter(w => kartOf(w))).slice(0, 2);
        if (wrong.length < 2) return null;
        const secenek = shuffled([word, ...wrong]).map(w => ({ word: w, ...kartOf(w), img: resim(KART(kartOf(w).resim)) }));
        const d0 = x + 120, d1 = d0 + (o.tur === 'dinle' ? 330 : 300);
        run.dere.push({ x0: d0, x1: d1, kopru: o.tur === 'kopru' });
        return { ...base, card, secenek, x: d0, x1: d1, durX: d0 - (o.tur === 'kopru' ? 40 : 18), sonX: d1 + 260, secilen: -1, plank: 0 };
      }
      return null;
    }
    const siradaki = () => run?.olaylar.find(e => !e.cozuldu && e.durX >= fox.x - 1);
    const evreNow = () => { let e = run.evreler[0]; for (const v of run.evreler) if (v.x0 <= fox.x) e = v; return e; };

    /* ---------- drawing the world ---------- */
    const SX = wx => (wx - camX) * s, SY = wy => (zemin - wy) * s;
    function gokNow() {
      if (!run) return GOKLER[menuSaat];
      const i = run.evreler.indexOf(evreNow()), now = run.evreler[i], next = run.evreler[i + 1];
      if (!next) return GOKLER[now.saat];
      const k = clamp((fox.x - (next.x0 - 800)) / 800, 0, 1);
      return gokKaris(now.saat, next.saat, smooth(k));
    }
    let menuSaat = 'sabah', menuSaatT = 0;
    function cizGok(g) {
      const grad = ctx.createLinearGradient(0, 0, 0, zemin);
      grad.addColorStop(0, g.ust); grad.addColorStop(1, g.alt);
      ctx.fillStyle = grad; ctx.fillRect(0, 0, viewW, viewH);
      if (g.yildiz > 0.01) {
        for (let i = 0; i < 46; i++) {
          const x = hash(i * 3.1) * viewW, y = hash(i * 7.7) * zemin * 0.75, tw = 0.5 + 0.5 * Math.sin(t * 2 + i);
          ctx.globalAlpha = g.yildiz * (0.35 + tw * 0.65); ellipse(ctx, x, y, 1.3 + hash(i) * 1.2, 1.3 + hash(i) * 1.2, '#fff');
        }
        ctx.globalAlpha = 1;
      }
      if (g.gunes.a > 0.01) {
        const x = g.gunes.x * viewW, y = g.gunes.y * zemin;
        ctx.globalAlpha = g.gunes.a;
        const glow = ctx.createRadialGradient(x, y, 10, x, y, 80);
        glow.addColorStop(0, g.gunesRenk + 'aa'); glow.addColorStop(1, g.gunesRenk + '00');
        ctx.fillStyle = glow; ctx.fillRect(x - 80, y - 80, 160, 160);
        ellipse(ctx, x, y, 30, 30, g.gunesRenk);
        ctx.globalAlpha = 1;
      }
      if (g.ay.a > 0.01) {
        const x = g.ay.x * viewW, y = g.ay.y * zemin;
        ctx.globalAlpha = g.ay.a;
        const glow = ctx.createRadialGradient(x, y, 8, x, y, 70);
        glow.addColorStop(0, 'rgba(255, 248, 210, .45)'); glow.addColorStop(1, 'rgba(255, 248, 210, 0)');
        ctx.fillStyle = glow; ctx.fillRect(x - 70, y - 70, 140, 140);
        ellipse(ctx, x, y, 22, 22, '#fff6d2');
        ellipse(ctx, x - 7, y - 5, 4, 4, '#ece0b4'); ellipse(ctx, x + 6, y + 6, 3, 3, '#ece0b4'); ellipse(ctx, x + 8, y - 8, 2, 2, '#ece0b4');
        ctx.globalAlpha = 1;
      }
      // clouds
      const px = camX * 0.06 + t * 6;
      for (let i = Math.floor(px / 260) - 1; i < Math.floor((px + viewW) / 260) + 2; i++) {
        if (hash(i * 1.7) < 0.35) continue;
        const x = i * 260 - px + hash(i) * 100, y = 40 + hash(i * 2.3) * zemin * 0.35, k = 0.7 + hash(i * 4.1) * 0.6;
        ctx.fillStyle = g.bulut; ctx.globalAlpha = 0.9;
        ellipse(ctx, x, y, 34 * k, 16 * k, g.bulut); ellipse(ctx, x + 26 * k, y + 4, 26 * k, 13 * k, g.bulut); ellipse(ctx, x - 26 * k, y + 5, 22 * k, 11 * k, g.bulut);
        ctx.globalAlpha = 1;
      }
      // hills
      ctx.save(); ctx.translate(0, camY * 0.3);
      for (const [p, renk, amp, yuk] of [[0.12, g.tepe1, 26, 120], [0.25, g.tepe2, 18, 78]]) {
        const off = camX * p;
        ctx.beginPath(); ctx.moveTo(0, viewH);
        for (let x = 0; x <= viewW + 20; x += 20) {
          const wx = x + off;
          ctx.lineTo(x, zemin - yuk - Math.sin(wx * 0.0045) * amp - Math.sin(wx * 0.013 + 1) * amp * 0.4);
        }
        ctx.lineTo(viewW, viewH); ctx.closePath(); ctx.fillStyle = mixHex(renk, g.alt, 0.35); ctx.fill();
      }
      ctx.restore();
    }
    /* ---------- the background: soft and hazy, without outlines, standing behind the path ----------
       The far and the middle layers are drawn once, in detail, into tiles (cached until the size changes) and hazed, so they
       sit back; the things on the verge behind the path are soft too. Nothing back there looks like what is on the road. */
    const parkta = () => run?.bolum.tema === 'park';
    const tiles = new Map();
    let tileK = 0;
    function tile(key, TW, TH, draw) {
      const k = s * dpr;
      if (k !== tileK) { tiles.clear(); tileK = k; }
      let tl = tiles.get(key);
      if (!tl) {
        const cv = document.createElement('canvas');
        cv.width = Math.ceil(TW * k); cv.height = Math.ceil(TH * k);
        const c2 = cv.getContext('2d');
        c2.scale(k, k);
        const meta = { pencereler: [] };
        draw(c2, meta);
        tl = { cv, meta, TW, TH };
        tiles.set(key, tl);
        if (tiles.size > 60) tiles.delete(tiles.keys().next().value);
      }
      return tl;
    }
    const pusla = (c2, TW, TH, renk) => { c2.globalCompositeOperation = 'source-atop'; c2.fillStyle = renk; c2.fillRect(0, 0, TW, TH); c2.globalCompositeOperation = 'source-over'; };
    const acik = (c, k = 0.18) => mixHex(c, '#ffffff', k), koyu = (c, k = 0.12) => mixHex(c, '#000000', k);
    const el = (c2, x, y, rx, ry, fill) => { c2.beginPath(); c2.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c2.fillStyle = fill; c2.fill(); };
    const DUVARLAR = ['#f3e3c3', '#f6cfae', '#cfe1f0', '#d9e9c9', '#f2d4d9', '#e6dbf2', '#f4efe6', '#fbe3a8'];
    const CATILAR = ['#c8553d', '#b8462f', '#c8553d', '#5b6b8c', '#a8432f', '#4d7c6b'];
    // a tree: a trunk and a crown of leaves, lit from the top left
    function agac(c2, x, base, k, r, tur = 'yuvarlak') {
      const g = c2.createLinearGradient(x - 5 * k, 0, x + 5 * k, 0); g.addColorStop(0, '#9a6a44'); g.addColorStop(1, '#6b4429');
      c2.fillStyle = g; c2.fillRect(x - 4.5 * k, base - 46 * k, 9 * k, 46 * k);
      if (tur === 'kavak') {
        el(c2, x, base - 90 * k, 20 * k, 52 * k, '#3f8a4c'); el(c2, x - 5 * k, base - 100 * k, 12 * k, 34 * k, '#57a45e'); el(c2, x - 8 * k, base - 112 * k, 6 * k, 14 * k, '#79bf72');
        return;
      }
      if (tur === 'cam') {
        for (let i = 0; i < 4; i++) {
          const w = (34 - i * 7) * k, y = base - (34 + i * 22) * k;
          c2.beginPath(); c2.moveTo(x - w, y); c2.lineTo(x, y - 34 * k); c2.lineTo(x + w, y); c2.closePath(); c2.fillStyle = i % 2 ? '#2f6f48' : '#38804f'; c2.fill();
          c2.beginPath(); c2.moveTo(x - w * 0.8, y - 2); c2.lineTo(x, y - 32 * k); c2.lineTo(x - w * 0.1, y - 2); c2.closePath(); c2.fillStyle = 'rgba(255,255,255,.12)'; c2.fill();
        }
        return;
      }
      const cy = base - 70 * k;
      for (const [dx, dy, rr2, col] of [[14, 10, 26, '#3f8a4c'], [-16, 8, 24, '#468f50'], [0, -4, 32, '#4f9a55'], [-10, -16, 22, '#5fa960'], [12, -18, 20, '#5aa45d'], [-4, -26, 16, '#74bb6e']]) {
        el(c2, x + dx * k, cy + dy * k, rr2 * k, rr2 * 0.92 * k, col);
      }
      for (let i = 0; i < 6; i++) el(c2, x + (-18 + hash(r * 9 + i) * 26) * k, cy + (-24 + hash(r * 7 + i) * 18) * k, 3 * k, 2.4 * k, 'rgba(255,255,255,.18)');
      if (hash(r * 3.3) > 0.7) for (let i = 0; i < 5; i++) el(c2, x + (-20 + i * 9) * k, cy + (-6 + (i % 2) * 10) * k, 2.6 * k, 2.6 * k, '#e8505b');
    }
    // a house of the town: floors, windows with frames and sills, a door, a tiled roof and a chimney
    function bina(c2, x, base, w, h, r, meta) {
      const duvar = DUVARLAR[Math.floor(hash(r) * DUVARLAR.length)], cati = CATILAR[Math.floor(hash(r + 1) * CATILAR.length)];
      const kat = Math.max(1, Math.round(h / 44)), FH = h / kat;
      const g = c2.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, acik(duvar, 0.1)); g.addColorStop(1, koyu(duvar, 0.07));
      c2.fillStyle = g; c2.fillRect(x, base - h, w, h);
      c2.fillStyle = koyu(duvar, 0.16); c2.fillRect(x, base - 9, w, 9);
      for (let f = 1; f < kat; f++) { c2.fillStyle = 'rgba(0,0,0,.08)'; c2.fillRect(x, base - f * FH - 2, w, 3); c2.fillStyle = 'rgba(255,255,255,.35)'; c2.fillRect(x, base - f * FH - 4, w, 2); }
      const cols = Math.max(2, Math.round(w / 34)), kepenk = hash(r + 2) > 0.55, perde = ['#e76f51', '#2a9d8f', '#e9c46a', '#8ab4f8'][Math.floor(hash(r + 3) * 4)];
      const dukkan = hash(r + 4) < 0.28 && w > 90;
      for (let f = 0; f < kat; f++) for (let c = 0; c < cols; c++) {
        const ww = 16, wh = 22, wx = x + (c + 0.5) * w / cols - ww / 2, wy = base - (f + 1) * FH + (FH - wh) / 2 - 2;
        if (f === 0 && (dukkan || c === Math.floor(cols / 2))) continue;
        if (kepenk) { c2.fillStyle = koyu('#5b8c6e', 0.05); c2.fillRect(wx - 7, wy, 6, wh); c2.fillRect(wx + ww + 1, wy, 6, wh); }
        c2.fillStyle = '#fbfaf6'; c2.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);
        const gg = c2.createLinearGradient(0, wy, 0, wy + wh); gg.addColorStop(0, '#a9cde9'); gg.addColorStop(1, '#e2f0fa');
        c2.fillStyle = gg; c2.fillRect(wx, wy, ww, wh);
        if (hash(r * 5 + f * 3 + c) > 0.55) { c2.fillStyle = perde; c2.fillRect(wx, wy, 5, wh); c2.fillRect(wx + ww - 5, wy, 5, wh); }
        c2.fillStyle = '#fbfaf6'; c2.fillRect(wx + ww / 2 - 1, wy, 2, wh); c2.fillRect(wx, wy + wh * 0.45, ww, 2);
        c2.fillStyle = koyu(duvar, 0.25); c2.fillRect(wx - 3, wy + wh + 2, ww + 6, 3);
        if (f > 0 && hash(r * 11 + f + c * 7) > 0.78) { c2.fillStyle = '#9c5a3c'; c2.fillRect(wx - 1, wy + wh - 2, ww + 2, 5); for (let k2 = 0; k2 < 4; k2++) el(c2, wx + 2 + k2 * 4, wy + wh - 3, 2.4, 2.4, ['#e63946', '#ffb703', '#e63946', '#f28482'][k2]); }
        meta.pencereler.push([wx, wy, ww, wh]);
      }
      // the ground floor: a shop window with a plain board, or the door with its step and lamp
      if (dukkan) {
        c2.fillStyle = ['#2a6f97', '#9b2226', '#386641', '#6a4c93'][Math.floor(hash(r + 6) * 4)]; c2.fillRect(x + 6, base - FH + 4, w - 12, 9);
        c2.fillStyle = '#fbfaf6'; c2.fillRect(x + 8, base - FH + 16, w - 16, FH - 26);
        const gg = c2.createLinearGradient(0, base - FH + 18, 0, base - 10); gg.addColorStop(0, '#9fc6e3'); gg.addColorStop(1, '#dbeaf5');
        c2.fillStyle = gg; c2.fillRect(x + 11, base - FH + 19, w - 22, FH - 32);
        meta.pencereler.push([x + 11, base - FH + 19, w - 22, FH - 32]);
      } else {
        const dx = x + w / 2 - 9;
        c2.fillStyle = koyu(duvar, 0.3); c2.fillRect(dx - 3, base - 34, 24, 34);
        c2.fillStyle = '#7a4a2a'; c2.fillRect(dx, base - 31, 18, 31);
        c2.fillStyle = '#5f3820'; c2.fillRect(dx + 3, base - 27, 5, 10); c2.fillRect(dx + 10, base - 27, 5, 10); c2.fillRect(dx + 3, base - 14, 5, 10); c2.fillRect(dx + 10, base - 14, 5, 10);
        el(c2, dx + 15, base - 16, 1.4, 1.4, '#e9c46a');
        c2.fillStyle = '#d6d0c4'; c2.fillRect(dx - 5, base - 3, 28, 3);
        el(c2, dx + 9, base - 39, 3, 3, '#ffe08a');
      }
      // the roof
      if (hash(r + 7) < 0.7) {
        const top = base - h - 30 - hash(r + 8) * 10;
        if (hash(r + 9) > 0.4) { c2.fillStyle = koyu(cati, 0.2); c2.fillRect(x + w * 0.7, top + 6, 10, base - h - top); c2.fillStyle = koyu(cati, 0.35); c2.fillRect(x + w * 0.7 - 2, top + 3, 14, 4); }
        const rg = c2.createLinearGradient(0, top, 0, base - h); rg.addColorStop(0, acik(cati, 0.12)); rg.addColorStop(1, koyu(cati, 0.1));
        c2.beginPath(); c2.moveTo(x - 7, base - h + 2); c2.lineTo(x + w / 2, top); c2.lineTo(x + w + 7, base - h + 2); c2.closePath(); c2.fillStyle = rg; c2.fill();
        c2.save(); c2.clip();
        c2.strokeStyle = koyu(cati, 0.22); c2.lineWidth = 1;
        for (let yy = top + 5; yy < base - h; yy += 5) { c2.beginPath(); c2.moveTo(x - 10, yy); c2.lineTo(x + w + 10, yy); c2.stroke(); for (let xx = x - 8 + ((yy / 5) % 2) * 4; xx < x + w + 8; xx += 8) { c2.beginPath(); c2.moveTo(xx, yy); c2.lineTo(xx, yy - 5); c2.stroke(); } }
        c2.restore();
        c2.fillStyle = koyu(cati, 0.3); c2.fillRect(x - 8, base - h, w + 16, 3);
      } else {
        c2.fillStyle = koyu(duvar, 0.12); c2.fillRect(x - 3, base - h - 7, w + 6, 8);
        c2.fillStyle = '#9aa5b1'; c2.fillRect(x + w * 0.2, base - h - 18, 2, 11); c2.fillRect(x + w * 0.2 - 6, base - h - 16, 14, 2);
      }
      // the shade on its right side and on the ground
      c2.fillStyle = 'rgba(40, 40, 60, .08)'; c2.fillRect(x + w - 7, base - h, 7, h);
      const sg = c2.createLinearGradient(0, base - 6, 0, base); sg.addColorStop(0, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(0,0,0,.14)');
      c2.fillStyle = sg; c2.fillRect(x - 4, base - 6, w + 8, 6);
    }
    // the town far away: blocks of houses, now and then a mosque with two minarets, bluish in the haze
    function uzakKasaba(c2, i, TW, TH) {
      const base = TH;
      for (let k = 0; k < 6; k++) {
        const r = hash(i * 13.7 + k), w = 26 + r * 30, h = 26 + hash(i * 5.1 + k) * 46, x = k * 44 + hash(i + k) * 10 - 6;
        c2.fillStyle = ['#8fa3bb', '#9aaec4', '#8496b0'][k % 3]; c2.fillRect(x, base - h, w, h);
        if (hash(i * 3.9 + k) > 0.5) { c2.beginPath(); c2.moveTo(x - 3, base - h); c2.lineTo(x + w / 2, base - h - 12); c2.lineTo(x + w + 3, base - h); c2.closePath(); c2.fillStyle = '#9a7f86'; c2.fill(); }
        c2.fillStyle = 'rgba(255,255,255,.35)';
        for (let yy = base - h + 6; yy < base - 6; yy += 10) for (let xx = x + 4; xx < x + w - 4; xx += 8) c2.fillRect(xx, yy, 3, 4);
      }
      if (hash(i * 2.2) < 0.22) {
        const mx = 110 + hash(i) * 60;
        c2.fillStyle = '#8193ac';
        c2.fillRect(mx - 40, base - 40, 80, 40);
        c2.beginPath(); c2.arc(mx, base - 40, 30, Math.PI, 0); c2.fill();
        c2.beginPath(); c2.arc(mx - 30, base - 40, 12, Math.PI, 0); c2.arc(mx + 30, base - 40, 12, Math.PI, 0); c2.fill();
        c2.fillRect(mx - 1, base - 80, 2, 12);
        for (const px of [mx - 56, mx + 52]) { c2.fillRect(px, base - 112, 5, 112); c2.beginPath(); c2.moveTo(px - 1, base - 112); c2.lineTo(px + 2.5, base - 128); c2.lineTo(px + 6, base - 112); c2.fill(); c2.fillRect(px - 2, base - 90, 9, 3); }
      }
    }
    function uzakAgaclar(c2, i, TW, TH) {
      const base = TH;
      for (let k = 0; k < 9; k++) {
        const x = k * 32 + hash(i * 3 + k) * 14, r = 16 + hash(i * 7 + k) * 16;
        el(c2, x, base - r * 0.9, r, r, ['#6f9b76', '#628f6b', '#7aa680'][k % 3]);
        if (hash(i * 11 + k) > 0.6) { c2.beginPath(); c2.moveTo(x - 10, base); c2.lineTo(x + 4, base - r * 2.6); c2.lineTo(x + 16, base); c2.closePath(); c2.fillStyle = '#577f60'; c2.fill(); }
      }
      c2.fillStyle = '#7aa680'; c2.fillRect(0, base - 10, TW, 10);
    }
    // the middle layer: houses and trees (the town), or trees, a playground, a gazebo, a pond with ducks (the park)
    function ortaKasaba(c2, i, TW, TH, meta) {
      const base = TH, r = k => hash(i * 9.13 + k);
      if (r(8) < 0.86) {
        const w = 84 + r(1) * 46, h = 64 + r(2) * 86;
        bina(c2, 10 + r(3) * 14, base, w, h, i * 17.3, meta);
        if (r(10) > 0.45 && w < 108) bina(c2, 10 + r(3) * 14 + w + 6, base, TW - w - 34 - r(3) * 14, 50 + r(11) * 60, i * 17.3 + 5, meta);
      }
      if (r(9) > 0.35) agac(c2, TW - 20, base, 0.8 + r(12) * 0.35, i, r(13) > 0.75 ? 'kavak' : 'yuvarlak');
    }
    function ortaPark(c2, i, TW, TH) {
      const base = TH, r = k => hash(i * 7.31 + k), tur = r(1);
      if (tur < 0.16) {
        // swings
        const sx = 26;
        c2.strokeStyle = '#c4463f'; c2.lineWidth = 5; c2.lineCap = 'round';
        c2.beginPath(); c2.moveTo(sx, base); c2.lineTo(sx + 20, base - 78); c2.lineTo(sx + 40, base);
        c2.moveTo(sx + 100, base); c2.lineTo(sx + 120, base - 78); c2.lineTo(sx + 140, base); c2.moveTo(sx + 20, base - 78); c2.lineTo(sx + 120, base - 78); c2.stroke();
        c2.strokeStyle = '#7b8794'; c2.lineWidth = 1.4;
        for (const px of [52, 88]) { c2.beginPath(); c2.moveTo(sx + px - 6, base - 78); c2.lineTo(sx + px - 6, base - 24); c2.moveTo(sx + px + 6, base - 78); c2.lineTo(sx + px + 6, base - 24); c2.stroke(); c2.fillStyle = '#f4b942'; c2.fillRect(sx + px - 9, base - 26, 18, 4); }
      } else if (tur < 0.3) {
        // a slide
        const sx = 30;
        c2.fillStyle = '#4f6fc2'; c2.fillRect(sx, base - 72, 6, 72); c2.fillRect(sx + 26, base - 72, 6, 72);
        c2.strokeStyle = '#4f6fc2'; c2.lineWidth = 3; c2.beginPath();
        for (let k = 1; k < 6; k++) { c2.moveTo(sx + 3, base - k * 12); c2.lineTo(sx + 29, base - k * 12); }
        c2.stroke();
        c2.fillStyle = '#f2a83b'; c2.beginPath(); c2.moveTo(sx + 28, base - 74); c2.quadraticCurveTo(sx + 70, base - 60, sx + 104, base - 4); c2.lineTo(sx + 112, base - 8); c2.quadraticCurveTo(sx + 80, base - 70, sx + 30, base - 84); c2.closePath(); c2.fill();
        c2.fillStyle = '#d95d6e'; c2.fillRect(sx - 4, base - 92, 40, 18);
      } else if (tur < 0.42) {
        // a pond with ducks and reeds
        el(c2, 86, base - 4, 76, 14, '#6aaed0'); el(c2, 78, base - 6, 54, 7, '#9fd0e6');
        for (const dx of [54, 100]) { el(c2, dx, base - 8, 9, 5, '#fff'); el(c2, dx + 7, base - 15, 4.5, 4.5, '#fff'); c2.fillStyle = '#e09a3a'; c2.beginPath(); c2.moveTo(dx + 11, base - 16); c2.lineTo(dx + 16, base - 15); c2.lineTo(dx + 11, base - 13); c2.fill(); }
        c2.strokeStyle = '#5e8a46'; c2.lineWidth = 2;
        for (const rx of [12, 18, 156, 162]) { c2.beginPath(); c2.moveTo(rx, base - 4); c2.lineTo(rx + 2, base - 30); c2.stroke(); }
      } else if (tur < 0.5) {
        // a gazebo
        const gx = 30;
        c2.fillStyle = '#f7f1e3'; for (const px of [6, 48, 92]) c2.fillRect(gx + px, base - 60, 6, 60);
        c2.fillStyle = '#3d8577'; c2.beginPath(); c2.moveTo(gx - 8, base - 58); c2.lineTo(gx + 52, base - 98); c2.lineTo(gx + 112, base - 58); c2.closePath(); c2.fill();
        c2.fillRect(gx - 4, base - 64, 112, 8);
      }
      for (const [dx, k] of [[r(2) * 60, r(3)], [110 + r(4) * 40, r(5)]]) {
        if (k < 0.2) continue;
        agac(c2, dx + 10, base, 0.8 + k * 0.45, i * 3 + dx, k > 0.82 ? 'cam' : k > 0.66 ? 'kavak' : 'yuvarlak');
      }
    }
    let pencereler = [], lambalar = [];
    function cizKasaba(g) {
      pencereler = []; lambalar = [];
      const park = parkta();
      // far away: the town's roofs and minarets, or a line of trees
      {
        const p = 0.2, TW = 300, TH = 150, off = camX * p, base = zemin - 22;
        for (let i = Math.floor(off / TW) - 1; i < Math.floor((off + viewW) / TW) + 2; i++) {
          const tl = tile((park ? 'pu' : 'ku') + i, TW, TH, c2 => { (park ? uzakAgaclar : uzakKasaba)(c2, i, TW, TH); pusla(c2, TW, TH, 'rgba(214, 230, 244, .55)'); });
          ctx.drawImage(tl.cv, i * TW - off, base - TH, TW, TH);
        }
      }
      // the middle layer
      {
        const p = 0.45, TW = park ? 190 : 210, TH = 260, off = camX * p, base = zemin - 14;
        for (let i = Math.floor(off / TW) - 1; i < Math.floor((off + viewW) / TW) + 2; i++) {
          const tl = tile((park ? 'po' : 'ko') + i, TW, TH, (c2, meta) => { (park ? ortaPark : ortaKasaba)(c2, i, TW, TH, meta); pusla(c2, TW, TH, 'rgba(226, 238, 248, .26)'); });
          const x = i * TW - off, y = base - TH;
          ctx.drawImage(tl.cv, x, y, TW, TH);
          for (const [wx, wy, ww, wh] of tl.meta.pencereler) pencereler.push([x + wx, y + wy, ww, wh]);
        }
      }
      // the verge behind the path, and on it lamps, hedges and flower beds (soft colours, smaller than what is on the road)
      ctx.fillStyle = park ? '#93c97c' : '#9ccb84'; ctx.fillRect(0, zemin - 16, viewW, viewH - zemin + 16);
      ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, zemin - 16, viewW, 3);
      const p2 = 0.75, off2 = camX * p2, VB = zemin - 9;
      for (let i = Math.floor(off2 / 130) - 1; i < Math.floor((off2 + viewW) / 130) + 2; i++) {
        const x = i * 130 - off2 + hash(i * 2.7) * 30, r = hash(i * 4.4);
        if (i % 4 === 0) {
          ctx.fillStyle = '#56606e'; ctx.fillRect(x - 2.5, VB - 112, 5, 112);
          ctx.fillRect(x - 6, VB - 6, 12, 6);
          if (park) { ellipse(ctx, x, VB - 116, 9, 9, '#56606e'); ellipse(ctx, x, VB - 116, 6.5, 6.5, '#fff6cf'); }
          else { ctx.beginPath(); ctx.moveTo(x, VB - 112); ctx.quadraticCurveTo(x + 4, VB - 124, x + 16, VB - 122); ctx.strokeStyle = '#56606e'; ctx.lineWidth = 3; ctx.stroke(); rr(ctx, x + 9, VB - 124, 16, 7, 3); ctx.fillStyle = '#56606e'; ctx.fill(); ctx.fillStyle = '#fff6cf'; ctx.fillRect(x + 11, VB - 118, 12, 3); }
          lambalar.push([park ? x : x + 17, VB - (park ? 114 : 116)]);
        } else if (park && r < 0.5) {
          ellipse(ctx, x, VB - 2, 30, 7, '#8a6a4a');
          for (let a = 0; a < 6; a++) ellipse(ctx, x - 22 + a * 9, VB - 7 - (a % 2) * 3, 3.5, 3.5, ['#f28ba8', '#f6d55c', '#b48ae0', '#f7a46b'][a % 4]);
        } else if (r < 0.75) {
          // a trimmed hedge
          const w = 46 + r * 30;
          rr(ctx, x - w / 2, VB - 18, w, 18, 8); ctx.fillStyle = '#6aa860'; ctx.fill();
          rr(ctx, x - w / 2 + 3, VB - 18, w - 6, 6, 4); ctx.fillStyle = '#86be78'; ctx.fill();
        }
      }
    }
    // the path Tarçın runs on (from zemin - 6 to zemin + 16; everything on it stands at zemin + 2), and what is in front of it
    const YOL_UST = -6, YOL_ALT = 16;
    function cizZemin() {
      const y0 = zemin + YOL_UST, y1 = zemin + YOL_ALT;
      if (parkta()) {
        // an earth and gravel path with grass tufts on its edges, the lawn in front
        const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#dcc596'); g.addColorStop(1, '#ead7ae');
        ctx.fillStyle = g; ctx.fillRect(0, y0, viewW, y1 - y0);
        for (let i = Math.floor(camX / 22) - 1; i < Math.floor((camX + viewW) / 22) + 1; i++) {
          const px = i * 22 - camX + hash(i) * 12, py = y0 + 4 + hash(i * 3.3) * (y1 - y0 - 8);
          ellipse(ctx, px, py, 2.2 + hash(i * 5.1) * 2, 1.6, hash(i * 7.7) > 0.5 ? '#c3a977' : '#f4e6c6');
        }
        ctx.fillStyle = '#6fb45c'; ctx.fillRect(0, y1, viewW, viewH - y1);
        const gg = ctx.createLinearGradient(0, y1, 0, viewH); gg.addColorStop(0, 'rgba(0,0,0,.12)'); gg.addColorStop(0.25, 'rgba(0,0,0,0)');
        ctx.fillStyle = gg; ctx.fillRect(0, y1, viewW, viewH - y1);
        ctx.strokeStyle = '#5a9c48'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = Math.floor(camX / 9) - 1; i < Math.floor((camX + viewW) / 9) + 1; i++) {
          const px = i * 9 - camX;
          ctx.moveTo(px, y1 + 1); ctx.lineTo(px + 2, y1 - 3 - hash(i) * 3);
          ctx.moveTo(px + 3, y0 + 1); ctx.lineTo(px + 4, y0 - 2 - hash(i * 2) * 3);
          if (hash(i * 4.1) > 0.7) { ctx.moveTo(px, y1 + 14 + hash(i) * 20); ctx.lineTo(px + 2, y1 + 9 + hash(i) * 20); }
        }
        ctx.stroke();
      } else {
        // a pavement of stone slabs, the kerb, and the street below with its dashed line
        ctx.fillStyle = '#e4dccd'; ctx.fillRect(0, y0, viewW, y1 - y0);
        const S = 38, mid = (y0 + y1) / 2;
        for (let i = Math.floor(camX / S) - 1; i < Math.floor((camX + viewW) / S) + 1; i++) {
          const px = i * S - camX;
          ctx.fillStyle = hash(i * 1.7) > 0.5 ? '#ebe4d6' : '#ddd3c1'; ctx.fillRect(px + 1, y0 + 1, S - 2, mid - y0 - 1.5);
          ctx.fillStyle = hash(i * 2.9) > 0.5 ? '#e7dfd0' : '#d9cfbc'; ctx.fillRect(px + S / 2 + 1, mid + 0.5, S - 2, y1 - mid - 1.5);
        }
        ctx.fillStyle = 'rgba(0,0,0,.1)'; ctx.fillRect(0, y0, viewW, 2);
        ctx.fillStyle = '#c3c9d0'; ctx.fillRect(0, y1, viewW, 6);
        ctx.fillStyle = '#e6eaee'; ctx.fillRect(0, y1, viewW, 2);
        const ag = ctx.createLinearGradient(0, y1 + 6, 0, viewH); ag.addColorStop(0, '#5c626b'); ag.addColorStop(1, '#6e747d');
        ctx.fillStyle = ag; ctx.fillRect(0, y1 + 6, viewW, viewH - y1 - 6);
        ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(0, y1 + 6, viewW, 3);
        ctx.fillStyle = '#f1f1ea';
        const D = 90, lane = y1 + 30;
        for (let i = Math.floor(camX / D) - 1; i < Math.floor((camX + viewW) / D) + 1; i++) ctx.fillRect(i * D - camX, lane, 46, 4);
      }
      // ditches: a narrow cut with water at the bottom; a pond: water up to the grass, reeds on its banks
      for (const h of run?.hendekler || []) {
        const x0 = h.x0 - camX, x1 = h.x1 - camX;
        if (x1 < -20 || x0 > viewW + 20) continue;
        if (h.gol) {
          ctx.fillStyle = '#6b8f4e'; rr(ctx, x0 - 8, zemin + YOL_UST - 1, x1 - x0 + 16, viewH - zemin + 10, 16); ctx.fill();
          const grad = ctx.createLinearGradient(0, zemin + 4, 0, viewH);
          grad.addColorStop(0, '#6fcbe9'); grad.addColorStop(1, '#2f86c9');
          ctx.fillStyle = grad; rr(ctx, x0, zemin + 4, x1 - x0, viewH - zemin, 12); ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
          for (let i = 0; i < 7; i++) {
            const wx = x0 + ((i * 47 + t * 18) % (x1 - x0 - 24)) + 12, wy = zemin + 14 + (i % 3) * 9;
            ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 6, wy - 3, wx + 12, wy); ctx.stroke();
          }
          for (const [rx, d] of [[x0 - 2, -1], [x1 + 2, 1]]) for (let k = 0; k < 3; k++) {
            const bx = rx + d * k * 6, hgt = 30 + k * 8;
            ctx.strokeStyle = '#4f8a3c'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx, zemin + 6); ctx.quadraticCurveTo(bx + d * 4, zemin - hgt / 2, bx + d * 2, zemin - hgt); ctx.stroke();
            if (k === 1) { ctx.fillStyle = '#7a4b2a'; rr(ctx, bx + d * 2 - 3, zemin - hgt - 12, 6, 14, 3); ctx.fill(); }
          }
          continue;
        }
        ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x0 - 4, zemin + YOL_UST, x1 - x0 + 8, viewH - zemin);
        ctx.fillStyle = '#5a3f28'; ctx.fillRect(x0 + 2, zemin + 2, x1 - x0 - 4, viewH - zemin);
        const grad = ctx.createLinearGradient(0, zemin + 30, 0, viewH);
        grad.addColorStop(0, '#4fb6e8'); grad.addColorStop(1, '#2f86c9');
        ctx.fillStyle = grad; ctx.fillRect(x0 + 2, zemin + 30, x1 - x0 - 4, viewH - zemin);
        ellipse(ctx, x0 + 2, zemin + 2, 7, 5, '#58a84a'); ellipse(ctx, x1 - 2, zemin + 2, 7, 5, '#58a84a');
      }
      // streams cut the ground
      for (const d of run?.dere || []) {
        const x0 = d.x0 - camX, x1 = d.x1 - camX;
        if (x1 < -20 || x0 > viewW + 20) continue;
        ctx.fillStyle = '#8a6a48'; rr(ctx, x0 - 6, zemin + YOL_UST - 1, x1 - x0 + 12, viewH - zemin + 10, 10); ctx.fill();
        const grad = ctx.createLinearGradient(0, zemin + 8, 0, viewH);
        grad.addColorStop(0, '#5cc3ef'); grad.addColorStop(1, '#2f86c9');
        ctx.fillStyle = grad; ctx.fillRect(x0, zemin + 8, x1 - x0, viewH - zemin);
        ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2; ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          const wx = x0 + ((i * 53 + t * 30) % (x1 - x0 - 20)) + 10, wy = zemin + 16 + (i % 3) * 10;
          ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 6, wy - 3, wx + 12, wy); ctx.stroke();
        }
      }
    }
    function cizGece(g) {
      if (g.karanlik > 0.005) {
        const y0 = zemin - 240 + camY * 0.6;
        const grad = ctx.createLinearGradient(0, y0, 0, y0 + 100);
        grad.addColorStop(0, 'rgba(16, 26, 70, 0)'); grad.addColorStop(1, 'rgba(16, 26, 70,' + g.karanlik + ')');
        ctx.fillStyle = grad; ctx.fillRect(0, y0, viewW, viewH);
      }
      if (g.isik > 0.01) {
        ctx.save(); ctx.translate(0, camY * 0.6);
        ctx.globalAlpha = g.isik;
        for (const [x, y, w, h] of pencereler) { ctx.fillStyle = '#ffd76a'; ctx.fillRect(x, y, w, h); }
        for (const [x, y] of lambalar) {
          const glow = ctx.createRadialGradient(x, y, 4, x, y + 30, 90);
          glow.addColorStop(0, 'rgba(255, 228, 140, .7)'); glow.addColorStop(1, 'rgba(255, 228, 140, 0)');
          ctx.fillStyle = glow; ctx.fillRect(x - 90, y - 40, 180, 180);
        }
        ctx.globalAlpha = 1;
        ctx.restore();
      }
    }
    // the stops on the road
    function cizOlay(e, g) {
      const x = e.x - camX;
      if (x < -420 || x > viewW + 420) return;
      if (e.tur === 'tabela') {
        const bw = tabelaGenislikPx / s, bh = bw * 2 / 3;
        const by = zemin - 58;
        const bx = x - bw / 2;
        if (g.isik > 0.2) { const glow = ctx.createRadialGradient(x, by - bh / 2, 20, x, by - bh / 2, bw); glow.addColorStop(0, 'rgba(255,230,150,' + 0.35 * g.isik + ')'); glow.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = glow; ctx.fillRect(x - bw, by - bh - bw / 2, bw * 2, bh + bw); }
        ctx.fillStyle = '#7a4b2a';
        ctx.fillRect(bx + bw * 0.18, by - 4, 10, 62); ctx.fillRect(bx + bw * 0.82 - 10, by - 4, 10, 62);
        ctx.fillStyle = '#b9783f'; rr(ctx, bx - 10, by - bh - 10, bw + 20, bh + 20, 10); ctx.fill();
        ctx.fillStyle = '#9a6233'; rr(ctx, bx - 4, by - bh - 4, bw + 8, bh + 8, 6); ctx.fill();
        if (hazir(e.img)) ctx.drawImage(e.img, bx, by - bh, bw, bh);
        else { ctx.fillStyle = '#f3ead7'; ctx.fillRect(bx, by - bh, bw, bh); }
        const b = e.q.balon, zx = bx + b.x / 100 * bw, zy = by - bh + b.y / 100 * bh, zw = b.w / 100 * bw, zh = b.h / 100 * bh;
        if (e.cevap) {
          // the picture's bubble is small: it lights up, and the answer is said in a large bubble over it
          ctx.fillStyle = '#e7fbef'; rr(ctx, zx, zy, zw, zh, Math.min(zw, zh) * 0.3); ctx.fill();
          ctx.strokeStyle = '#2fb36b'; ctx.lineWidth = 2.5; rr(ctx, zx, zy, zw, zh, Math.min(zw, zh) * 0.3); ctx.stroke();
          ctx.fillStyle = '#2fb36b'; ctx.font = '800 ' + Math.max(12, zh * 0.6) + 'px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('✓', zx + zw / 2, zy + zh / 2 + 1);
          konusma(ctx, clamp(zx + zw / 2, bx + 30, bx + bw - 30), Math.min(zy - 2, by - bh + 4), e.cevap, { renk: '#e7fbef', sag: zx + zw / 2 < bx + bw / 2 });
        } else {
          const nab = 0.5 + 0.5 * Math.sin(t * 5);
          ctx.strokeStyle = RENKLER[Math.floor(t * 1.2) % 3]; ctx.lineWidth = 2 + nab * 1.5;
          rr(ctx, zx, zy, zw, zh, Math.min(zw, zh) * 0.3); ctx.stroke();
          ctx.fillStyle = ctx.strokeStyle; ctx.font = '800 ' + Math.max(12, zh * 0.6) + 'px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('?', zx + zw / 2, zy + zh / 2 + 1);
        }
        cizDurakLevhasi(x + bw / 2 + 25, e.cozuldu);
      } else if (e.tur === 'sohbet') {
        const ax = e.konusan ? x - 34 : x + 10, bx = x + 50;
        if (e.konusan) {
          ctx.save(); ctx.translate(ax, zemin + 2); insan(ctx, e.konusan, { t, el: e.konusuyor, img: e.img1 }); ctx.restore();
        }
        ctx.save(); ctx.translate(bx, zemin + 2); insan(ctx, e.soran, { t, el: !!e.cevap, img: e.img2 }); ctx.restore();
        cizDurakLevhasi(x + 115, e.cozuldu);
        if (durum === 'soru' && e === aktif || e.cevap) {
          if (e.konusan && e.said.soz) konusma(ctx, ax, zemin - 126, e.said.soz, { sag: false });
          if (e.cevap) konusma(ctx, bx, zemin - 126, e.cevap, { renk: '#e7fbef' });
          else if (e === aktif) konusma(ctx, bx, zemin - 126, '?', { soru: true });
        }
      } else if (e.tur === 'dinle') {
        const w = e.x1 - e.x;
        e.secenek.forEach((o, i) => {
          const sx = x + w * (i + 1) / 4, batik = e.batan === i ? clamp((t - e.batT) * 1.5, 0, 1) : 0;
          ctx.save(); ctx.translate(sx, zemin + 12 + batik * 26); ctx.globalAlpha = 1 - batik * 0.8;
          ellipse(ctx, 0, 0, 32, 11, '#8f99a3'); ellipse(ctx, -4, -3, 24, 7, '#aeb7c0');
          ctx.fillStyle = '#7a4b2a'; ctx.fillRect(-3, -64, 6, 58);
          const cw = 66, ch = 44;
          ctx.fillStyle = RENKLER[i]; rr(ctx, -cw / 2 - 4, -64 - ch - 4, cw + 8, ch + 8, 9); ctx.fill();
          if (hazir(o.img)) { ctx.save(); rr(ctx, -cw / 2, -64 - ch, cw, ch, 6); ctx.clip(); ctx.drawImage(o.img, -cw / 2, -64 - ch, cw, ch); ctx.restore(); }
          ctx.fillStyle = '#fff'; ctx.font = '800 15px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ellipse(ctx, cw / 2 - 2, -64 - ch + 2, 11, 11, RENKLER[i]); ctx.fillStyle = '#fff'; ctx.fillText(String(i + 1), cw / 2 - 2, -64 - ch + 3);
          if (e.dogru === i && e.cozuldu) { ctx.strokeStyle = '#2fb36b'; ctx.lineWidth = 4; rr(ctx, -cw / 2 - 6, -64 - ch - 6, cw + 12, ch + 12, 10); ctx.stroke(); }
          ctx.restore();
        });
      } else if (e.tur === 'kopru') {
        const w = e.x1 - e.x, y = zemin;
        // the sign with the Turkish meaning
        const sx = x - 128;
        ctx.fillStyle = '#7a4b2a'; ctx.fillRect(sx - 3, y - 92, 6, 92);
        const fit = satirlar(ctx, e.card.tr, 128, 18, 800, 3);
        const sh = fit.lines.length * fit.size * 1.1 + 18;
        ctx.fillStyle = '#c98d4b'; rr(ctx, sx - 76, y - 92 - sh, 152, sh, 10); ctx.fill();
        ctx.fillStyle = '#e8b679'; rr(ctx, sx - 70, y - 86 - sh, 140, sh - 12, 7); ctx.fill();
        ctx.font = '800 ' + fit.size + 'px ' + FONT; ctx.fillStyle = '#4a2b1b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        fit.lines.forEach((l, i) => ctx.fillText(l, sx, y - 86 - sh + 6 + fit.size * 1.1 * (i + .5)));
        ctx.font = '800 12px ' + FONT; ctx.fillText('🇹🇷', sx - 62, y - 86 - sh + 9);
        // the bridge: planks, rails, the gap in the middle
        const n = 12, pw = w / n, gap = [5, 6];
        for (let i = 0; i < n; i++) {
          if (gap.includes(i) && !e.cozuldu) continue;
          const px = x + i * pw, yeni = gap.includes(i);
          const dus = yeni ? (1 - clamp(e.plank, 0, 1)) * -60 : 0;
          ctx.fillStyle = yeni ? '#e0a95e' : (i % 2 ? '#b07a45' : '#c08850');
          rr(ctx, px + 1, y - 2 + dus, pw - 2, 12, 3); ctx.fill();
        }
        if (e.cozuldu && e.plankYazi) {
          ctx.font = '800 13px ' + FONT; ctx.fillStyle = '#4a2b1b'; ctx.textAlign = 'center';
          ctx.fillText(e.plankYazi, x + 6 * pw, y + 26);
        }
        if (e.dusen) {
          const k = clamp((t - e.dusen.t) * 1.6, 0, 1);
          ctx.save(); ctx.globalAlpha = 1 - k; ctx.translate(x + 6 * pw, y + k * 60); ctx.rotate(k * 0.8);
          ctx.fillStyle = '#e0a95e'; rr(ctx, -pw, -6, pw * 2, 12, 3); ctx.fill(); ctx.restore();
        }
        ctx.strokeStyle = '#7a4b2a'; ctx.lineWidth = 3;
        for (const px of [x, x + w]) { ctx.fillStyle = '#7a4b2a'; ctx.fillRect(px - 4, y - 44, 8, 46); }
        ctx.beginPath(); ctx.moveTo(x, y - 40); ctx.quadraticCurveTo(x + w / 2, y - 16, x + w, y - 40); ctx.stroke();
      }
    }
    // A small wayside marker invites a greeting, then points along the path.
    function cizDurakLevhasi(x, acik) {
      ctx.save(); ctx.translate(x, zemin + 1);
      ellipse(ctx, 0, 0, 12, 3, 'rgba(55,43,27,.2)');
      rr(ctx, -3, -45, 6, 45, 2); ctx.fillStyle = '#986641'; ctx.fill();
      rr(ctx, -16, -57, 32, 25, 7); ctx.fillStyle = acik ? '#28735c' : '#246c7b'; ctx.fill();
      ctx.strokeStyle = '#fff3cf'; ctx.lineWidth = 2; ctx.stroke();
      if (acik) {
        ctx.beginPath(); ctx.moveTo(-8, -45); ctx.lineTo(8, -45); ctx.moveTo(2, -51); ctx.lineTo(8, -45); ctx.lineTo(2, -39); ctx.stroke();
      } else {
        rr(ctx, -9, -51, 18, 11, 4); ctx.fillStyle = '#fff3cf'; ctx.fill();
        ctx.beginPath(); ctx.moveTo(-5, -41); ctx.lineTo(-5, -36); ctx.lineTo(1, -41); ctx.fill();
        for (const dx of [-5, 0, 5]) ellipse(ctx, dx, -45, 1, 1, '#246c7b');
      }
      ctx.restore();
    }
    function cizKapi() {
      const x = run.ev.x - camX, y = zemin + 2;
      if (x < -300 || x > viewW + 300) return;
      // the gate of the park: two pillars and an iron arch with the park's name
      for (const px of [x - 70, x + 70]) {
        ctx.fillStyle = '#c9b8a0'; ctx.fillRect(px - 12, y - 120, 24, 120);
        ctx.fillStyle = '#b3a189'; ctx.fillRect(px - 15, y - 128, 30, 10);
        ellipse(ctx, px, y - 134, 9, 9, '#ffd166');
      }
      ctx.strokeStyle = '#2f3b4c'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(x - 58, y - 112); ctx.quadraticCurveTo(x, y - 160, x + 58, y - 112); ctx.stroke();
      ctx.fillStyle = '#e8b679'; rr(ctx, x - 52, y - 156, 104, 26, 7); ctx.fill();
      ctx.font = '800 15px ' + FONT; ctx.fillStyle = '#4a2b1b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(run.bolum.ad, x, y - 142);
      // the friends past the gate
      const kisiler = c.hikayeler?.okul?.kisiler || {};
      ['efe', 'ela', 'zeynep'].forEach((id, i) => {
        const k = kisiler[id];
        if (!k) return;
        ctx.save(); ctx.translate(x + 110 + i * 52, y); ctx.scale(0.86, 0.86);
        insan(ctx, { id, ...k }, { t: t + i, el: true, img: resim(AVATAR(k.avatar)) });
        ctx.restore();
      });
      if (durum === 'bitti' && run.bolum.son?.soz) konusma(ctx, x + 162, y - 112, run.bolum.son.soz, { sag: true });
    }
    function cizEv(g) {
      if (run.ev.tur === 'veda') return cizKapi();
      const x = run.ev.x - camX, y = zemin;
      if (x < -300 || x > viewW + 300) return;
      ctx.beginPath(); ctx.ellipse(x, y, 120, 96, 0, Math.PI, 0); ctx.fillStyle = '#7cb46b'; ctx.fill();
      ctx.beginPath(); ctx.ellipse(x, y, 108, 84, 0, Math.PI, 0); ctx.fillStyle = '#8fc47c'; ctx.fill();
      ellipse(ctx, x - 50, y - 58, 16, 12, '#a8d68f'); ellipse(ctx, x + 56, y - 46, 12, 9, '#a8d68f');
      ctx.beginPath(); ctx.arc(x, y, 38, Math.PI, 0); ctx.fillStyle = '#6b4226'; ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, 32, Math.PI, 0); ctx.fillStyle = '#8a5a35'; ctx.fill();
      ellipse(ctx, x + 18, y - 14, 3.5, 3.5, '#ffd166');
      // the window and the lantern, lit at night
      ellipse(ctx, x + 66, y - 40, 14, 14, g.isik > 0.3 ? '#ffd76a' : '#cfe9ff');
      ctx.strokeStyle = '#6b4226'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 52, y - 40); ctx.lineTo(x + 80, y - 40); ctx.moveTo(x + 66, y - 54); ctx.lineTo(x + 66, y - 26); ctx.stroke();
      // the name on the mailbox
      ctx.fillStyle = '#7a4b2a'; ctx.fillRect(x - 96, y - 40, 5, 40);
      ctx.fillStyle = '#e8b679'; rr(ctx, x - 128, y - 64, 70, 28, 6); ctx.fill();
      ctx.font = '800 14px ' + FONT; ctx.fillStyle = '#4a2b1b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(oyun.kahraman || 'Tarçın', x - 93, y - 49);
    }
    function cizBayrak(b) {
      const x = b.x - camX, y = zemin;
      if (x < -40 || x > viewW + 40) return;
      ctx.fillStyle = '#8a8f99'; ctx.fillRect(x - 2.5, y - 86, 5, 86);
      const k = b.gecti ? clamp((t - b.t) * 2, 0, 1) : 0, fy = y - 30 - k * 50;
      ctx.fillStyle = b.gecti ? '#2fb36b' : '#ffb703';
      ctx.beginPath(); ctx.moveTo(x + 2, fy - 14); ctx.lineTo(x + 34 + Math.sin(t * 6) * 2, fy - 7); ctx.lineTo(x + 2, fy); ctx.closePath(); ctx.fill();
      ellipse(ctx, x, y - 88, 4, 4, '#ffd166');
    }
    function cizBalon(b) {
      const x = b.x - camX, y = zemin - b.y + Math.sin(t * 2.4 + b.faz) * 4;
      if (x < -40 || x > viewW + 40) return;
      const card = kartOf(b.word), im = card && resim(KART(card.resim));
      ctx.save();
      const glow = ctx.createRadialGradient(x, y, 16, x, y, 34);
      glow.addColorStop(0, 'rgba(120, 200, 255, .45)'); glow.addColorStop(1, 'rgba(120, 200, 255, 0)');
      ctx.fillStyle = glow; ctx.fillRect(x - 34, y - 34, 68, 68);
      ctx.beginPath(); ctx.arc(x, y, 22, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
      if (hazir(im)) { ctx.save(); ctx.beginPath(); ctx.arc(x, y, 19, 0, Math.PI * 2); ctx.clip(); ctx.drawImage(im, x - 28, y - 19, 56, 38); ctx.restore(); }
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#1f7fd6'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, y, 23.5, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 15, -2.4, -1.7); ctx.stroke();
      ctx.restore();
    }
    function cizZarf(z) {
      const x = z.x - camX, y = zemin - 34 + Math.sin(t * 3) * 5;
      if (x < -40 || x > viewW + 40) return;
      const kanat = Math.sin(t * 16) * 0.5;
      ctx.fillStyle = 'rgba(255,255,255,.85)';
      for (const d of [-1, 1]) { ctx.save(); ctx.translate(x + d * 14, y - 6); ctx.rotate(d * (0.5 + kanat)); ctx.beginPath(); ctx.ellipse(d * 10, 0, 12, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
      ctx.fillStyle = '#fff'; rr(ctx, x - 17, y - 12, 34, 24, 4); ctx.fill();
      ctx.strokeStyle = '#d9c7a8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 17, y - 11); ctx.lineTo(x, y + 2); ctx.lineTo(x + 17, y - 11); ctx.stroke();
      ellipse(ctx, x, y + 1, 5, 5, '#ef476f');
      const glow = 0.5 + 0.5 * Math.sin(t * 4);
      ctx.strokeStyle = 'rgba(255, 209, 102,' + (0.4 + glow * 0.5) + ')'; ctx.lineWidth = 3; rr(ctx, x - 21, y - 16, 42, 32, 7); ctx.stroke();
    }
    // crates, stacked 46 high each
    function cizKutu(k) {
      const x = k.x - camX;
      if (k.kirik || x < -60 || x > viewW + 60) return;
      ellipse(ctx, x, zemin + 3, k.w * 0.66, 5, 'rgba(30, 30, 40, .28)');
      const n = Math.round(k.h / 46);
      for (let i = 0; i < n; i++) {
        const y = zemin + 2 - (i + 1) * 46, bx = x - k.w / 2;
        ctx.fillStyle = '#7a4a26'; rr(ctx, bx, y, k.w, 46, 4); ctx.fill();
        ctx.fillStyle = i % 2 ? '#e0a45c' : '#d4954e'; rr(ctx, bx + 4, y + 4, k.w - 8, 38, 3); ctx.fill();
        ctx.strokeStyle = '#7a4a26'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(bx + 7, y + 7); ctx.lineTo(bx + k.w - 7, y + 39); ctx.moveTo(bx + 4, y + 23); ctx.lineTo(bx + k.w - 4, y + 23); ctx.stroke();
        for (const [nx, ny] of [[6, 6], [k.w - 6, 6], [6, 40], [k.w - 6, 40]]) ellipse(ctx, bx + nx, y + ny, 1.8, 1.8, '#4a2b14');
        rr(ctx, bx, y, k.w, 46, 4); cizgi(ctx, 2.8);
      }
      // the top of the stack: a light edge to stand on
      ctx.fillStyle = 'rgba(255, 240, 200, .9)'; rr(ctx, x - k.w / 2 + 3, zemin + 2 - n * 46 + 2, k.w - 6, 4, 2); ctx.fill();
    }
    // a part of a long wall: bricks with light joints (the town) or grey stones with ivy (the park), and a cap of slabs on top
    // to run on; the joints stay fixed to the wall as it goes by
    function cizDuvar(d) {
      const x0 = d.x0 - camX, x1 = d.x1 - camX, w = x1 - x0, top = zemin + 2 - d.h, alt = zemin + 2;
      if (x1 < -40 || x0 > viewW + 40) return;
      const park = d.park, RH = park ? 15 : 12, BW = park ? 32 : 26;
      ctx.fillStyle = 'rgba(30, 30, 40, .22)'; rr(ctx, x0 - 6, zemin, w + 12, 7, 3.5); ctx.fill();
      ctx.fillStyle = park ? '#a9b2a6' : '#c65a36'; ctx.fillRect(x0, top + 6, w, d.h - 6);
      ctx.save();
      ctx.beginPath(); ctx.rect(x0, top + 6, w, d.h - 6); ctx.clip();
      if (park) for (let r = 0, y = alt; y > top; r++, y -= RH) {
        // stones of a few greys
        for (let bx = d.x0 - (r % 2) * BW / 2; bx < d.x1; bx += BW) {
          const sx = bx - camX, k = hash(Math.floor(bx) * 0.37 + r * 3.1);
          ctx.fillStyle = k > 0.66 ? '#b9c1b5' : k > 0.33 ? '#a0aa9d' : '#949f92';
          ctx.fillRect(sx + 1, y - RH + 1, BW - 2, RH - 2);
        }
      }
      ctx.strokeStyle = park ? '#7d877a' : '#efcfae'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let r = 0, y = alt; y > top; r++, y -= RH) {
        ctx.moveTo(x0, y); ctx.lineTo(x1, y);
        for (let bx = d.x0 + (r % 2) * BW / 2; bx < d.x1; bx += BW) if (bx > d.x0 + 2) { ctx.moveTo(bx - camX, y); ctx.lineTo(bx - camX, y - RH); }
      }
      ctx.stroke();
      // light under the cap, shade at the foot
      ctx.fillStyle = 'rgba(0, 0, 0, .14)'; ctx.fillRect(x0, top + 6, w, 4);
      const g = ctx.createLinearGradient(0, alt - 16, 0, alt); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.18)');
      ctx.fillStyle = g; ctx.fillRect(x0, alt - 16, w, 16);
      ctx.restore();
      ctx.beginPath(); ctx.rect(x0, top + 6, w, d.h - 6); cizgi(ctx, 2.6);
      // the cap: slabs Tarçın runs on
      rr(ctx, x0 - 4, top, w + 8, 9, 3); ctx.fillStyle = park ? '#dfe3d8' : '#f2e3c6'; ctx.fill(); cizgi(ctx, 2.4);
      ctx.strokeStyle = park ? '#a9b0a2' : '#cdb48a'; ctx.lineWidth = 1.4; ctx.beginPath();
      for (let bx = d.x0 + 44; bx < d.x1 - 10; bx += 44) { ctx.moveTo(bx - camX, top + 2); ctx.lineTo(bx - camX, top + 8); }
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 250, 235, .9)'; rr(ctx, x0 - 1, top + 1.5, w + 2, 2.5, 1.2); ctx.fill();
      // ivy hanging from the cap of a park wall
      if (park) for (let bx = d.x0 + 30; bx < d.x1 - 20; bx += 70) {
        const k = hash(bx * 0.13), len = 14 + k * Math.min(30, d.h - 24);
        if (k < 0.3) continue;
        const sx = bx - camX + k * 20;
        ctx.strokeStyle = '#2f7d3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, top + 8); ctx.quadraticCurveTo(sx + 5, top + 8 + len / 2, sx - 2, top + 8 + len); ctx.stroke();
        for (let i = 0; i < 4; i++) { const ly = top + 10 + i * len / 4; ctx.beginPath(); ctx.ellipse(sx + (i % 2 ? 4 : -3), ly, 4.6, 3.2, i % 2 ? 0.5 : -0.5, 0, Math.PI * 2); ctx.fillStyle = i % 2 ? '#3fa34d' : '#4cb85a'; ctx.fill(); cizgi(ctx, 1.2); }
      }
    }
    // a plank on posts (Tarçın runs under it and lands on it), or a market stall whose awning throws it up
    function cizPlatform(p) {
      const x0 = p.x0 - camX, x1 = p.x1 - camX, y = zemin + 2 - p.y;
      if (x1 < -40 || x0 > viewW + 40) return;
      if (p.tur === 'nilufer') {
        const cx = (x0 + x1) / 2, by = y + Math.sin(t * 2 + p.faz) * 1.5;
        ctx.beginPath(); ctx.ellipse(cx, by + 4, 32, 8, 0, 0.18, Math.PI * 2 - 0.18); ctx.lineTo(cx, by + 4); ctx.closePath();
        ctx.fillStyle = '#2f8a3a'; ctx.fill(); cizgi(ctx, 2.4);
        ctx.beginPath(); ctx.ellipse(cx, by + 2, 28, 6, 0, 0.2, Math.PI * 2 - 0.2); ctx.lineTo(cx, by + 2); ctx.closePath();
        ctx.fillStyle = '#62b45c'; ctx.fill();
        if (p.cicek) { ellipse(ctx, cx - 12, by - 2, 6, 4, '#ff8fb1'); ellipse(ctx, cx - 12, by - 5, 4, 4, '#ffc2d4'); ellipse(ctx, cx - 12, by - 3, 1.8, 1.8, '#ffd166'); }
        return;
      }
      if (p.tur === 'iskele') {
        const VB = zemin - 9;
        ctx.fillStyle = '#8a5a35';
        ctx.fillRect(x0 + 10, y + 8, 6, VB - y - 8); ctx.fillRect(x1 - 16, y + 8, 6, VB - y - 8);
        ctx.strokeStyle = '#8a5a35'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x0 + 13, y + 10); ctx.lineTo(x1 - 13, Math.min(VB - 4, y + p.y * 0.6)); ctx.stroke();
        ctx.fillStyle = '#7a4a26'; rr(ctx, x0 - 2, y - 1, x1 - x0 + 4, 15, 4); ctx.fill();
        ctx.fillStyle = '#e0a45c'; rr(ctx, x0, y, x1 - x0, 10, 3); ctx.fill();
        ctx.strokeStyle = '#a8713f'; ctx.lineWidth = 1.5; ctx.beginPath();
        for (let px = x0 + 22; px < x1 - 4; px += 22) { ctx.moveTo(px, y + 1); ctx.lineTo(px, y + 9); }
        ctx.stroke();
        rr(ctx, x0 - 2, y - 1, x1 - x0 + 4, 15, 4); cizgi(ctx, 2.6);
        ctx.fillStyle = 'rgba(255, 240, 200, .9)'; rr(ctx, x0 + 2, y + 1, x1 - x0 - 4, 3, 1.5); ctx.fill();
      } else {
        // the stall: a counter with fruit under the awning
        const w = x1 - x0, esne = p.esne ? Math.max(0, 1 - (t - p.esne) * 4) : 0, ay = y + Math.sin(esne * Math.PI) * 10;
        const VB = zemin - 9;
        ctx.fillStyle = '#7a4b2a'; ctx.fillRect(x0 + 6, ay + 6, 6, VB - ay - 6); ctx.fillRect(x1 - 12, ay + 6, 6, VB - ay - 6);
        ctx.fillStyle = '#e8b679'; rr(ctx, x0 + 10, VB - 40, w - 20, 40, 5); ctx.fill();
        ctx.fillStyle = '#c98d4b'; ctx.fillRect(x0 + 10, VB - 40, w - 20, 7);
        for (let i = 0; i < 6; i++) ellipse(ctx, x0 + 22 + i * (w - 44) / 5, VB - 45, 7, 7, ['#ef476f', '#ffd23f', '#f28c28', '#7cc46f'][i % 4]);
        // the awning, red and white, with a scalloped edge
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = i % 2 ? '#fff' : '#e5484d';
          const sx = x0 - 8 + i * (w + 16) / 6, sw = (w + 16) / 6;
          ctx.beginPath(); ctx.moveTo(sx + 4, ay - 10); ctx.lineTo(sx + sw + 4, ay - 10); ctx.lineTo(sx + sw, ay + 8); ctx.arc(sx + sw / 2, ay + 8, sw / 2, 0, Math.PI); ctx.closePath(); ctx.fill();
        }
        ctx.fillStyle = '#b83236'; rr(ctx, x0 - 6, ay - 13, w + 12, 5, 2); ctx.fill(); cizgi(ctx, 2.6);
        ctx.beginPath(); ctx.moveTo(x0 - 4, ay - 10); ctx.lineTo(x1 + 4, ay - 10); cizgi(ctx, 2.2);
      }
    }
    // the low things over the road: bright, outlined, with their shadow on the path so it is clear Tarçın goes under them
    // on: false draws what stands behind Tarçın (the shadow on the path, the poles and the trunk, on the verge behind the path),
    // true what hangs in front of it
    function cizTavan(c, on) {
      const x = c.x - camX, x0 = x - c.w / 2, x1 = x + c.w / 2, Y = h => zemin + 2 - h, VB = zemin - 9;
      if (x1 < -80 || x0 > viewW + 80) return;
      const sal = Math.sin(t * 2.2 + c.faz) * 3;
      const direk = (px, h) => { rr(ctx, px - 3.5, Y(h), 7, VB - Y(h), 3); ctx.fillStyle = '#5f6b7a'; ctx.fill(); cizgi(ctx, 2); ellipse(ctx, px, Y(h) - 2, 5, 5, '#ffd23f'); };
      if (!on) {
        if (c.tur !== 'kuslar') { ctx.fillStyle = 'rgba(30, 30, 40, .22)'; rr(ctx, x0 - 4, zemin, c.w + 8, 7, 3.5); ctx.fill(); }
        if (c.tur === 'camasir') { direk(x0 - 8, 140); direk(x1 + 8, 140); }
        if (c.tur === 'bayrak') { direk(x0 - 8, 110); direk(x1 + 8, 110); }
        if (c.tur === 'dal') {
          ctx.beginPath(); ctx.moveTo(x1 + 4, VB); ctx.lineTo(x1 + 6, Y(262)); ctx.lineTo(x1 + 28, Y(262)); ctx.lineTo(x1 + 30, VB); ctx.closePath();
          ctx.fillStyle = '#6b4226'; ctx.fill(); cizgi(ctx, 2.6);
          ellipse(ctx, x1 + 17, VB + 1, 18, 4, 'rgba(30, 30, 40, .2)');
        }
        return;
      }
      if (c.tur === 'camasir') {
        ctx.beginPath(); ctx.moveTo(x0 - 8, Y(132)); ctx.quadraticCurveTo(x, Y(116), x1 + 8, Y(132)); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.4; ctx.stroke();
        const renk = ['#2f8fe0', '#ffc300', '#ff4f8b', '#2fb36b', '#9b5de5'];
        for (let i = 0; i < 4; i++) {
          const cx = x0 + 18 + i * (c.w - 36) / 3, top = Y(124 + Math.abs(i - 1.5) * 4), alt = Y(c.y0) + sal * (i % 2 ? 1 : -1);
          ctx.fillStyle = renk[(i + Math.floor(c.faz)) % renk.length];
          if (i % 2) { rr(ctx, cx - 13, top, 26, alt - top, 4); ctx.fill(); cizgi(ctx, 2.2); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(cx - 13, top + 10, 26, 4); }
          else { ctx.beginPath(); ctx.moveTo(cx - 16, top); ctx.lineTo(cx + 16, top); ctx.lineTo(cx + 22, top + 12); ctx.lineTo(cx + 12, top + 16); ctx.lineTo(cx + 12, alt); ctx.lineTo(cx - 12, alt); ctx.lineTo(cx - 12, top + 16); ctx.lineTo(cx - 22, top + 12); ctx.closePath(); ctx.fill(); cizgi(ctx, 2.2); }
          ctx.fillStyle = '#c9b28f'; ctx.fillRect(cx - 2, top - 4, 4, 7);
        }
      } else if (c.tur === 'dal') {
        // a big tree behind the path on the right; its low branch reaches over the road (outlined: not one of the trees far away)
        ctx.beginPath(); ctx.moveTo(x1 + 8, Y(72)); ctx.quadraticCurveTo(x, Y(54), x0 - 12, Y(62)); ctx.lineTo(x0 - 12, Y(46)); ctx.quadraticCurveTo(x, Y(36), x1 + 8, Y(52)); ctx.closePath();
        ctx.fillStyle = '#6b4226'; ctx.fill(); cizgi(ctx, 2.6);
        for (let i = 0; i < 5; i++) {
          const lx = x0 + i * (c.w + 20) / 4, ly = Y(c.y0 + 18) + sal * 0.5;
          ctx.beginPath(); ctx.ellipse(lx, ly, 20, 13, 0, 0, Math.PI * 2); ctx.fillStyle = i % 2 ? '#2e9e44' : '#3cb554'; ctx.fill(); cizgi(ctx, 2.2);
          ellipse(ctx, lx - 6, ly - 4, 6, 3.5, 'rgba(255,255,255,.3)');
        }
        for (const [dx, dy, rx, ry, col] of [[10, 250, 70, 40, '#2e9e44'], [-30, 225, 50, 32, '#3cb554'], [50, 220, 46, 30, '#34a84c']]) {
          ctx.beginPath(); ctx.ellipse(x1 + dx, Y(dy), rx, ry, 0, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); cizgi(ctx, 2.4);
        }
      } else if (c.tur === 'bayrak') {
        ctx.beginPath(); ctx.moveTo(x0 - 8, Y(104)); ctx.quadraticCurveTo(x, Y(76), x1 + 8, Y(104)); ctx.strokeStyle = MUREKKEP; ctx.lineWidth = 2.4; ctx.stroke();
        const renk = ['#ef233c', '#ffc300', '#06d6a0', '#118ab2', '#9b5de5'];
        for (let i = 0; i < 7; i++) {
          const k = (i + 0.5) / 7, fx2 = lerp(x0 - 7, x1 + 7, k), fy2 = Y(104 - Math.sin(k * Math.PI) * 26);
          ctx.fillStyle = renk[i % renk.length];
          ctx.beginPath(); ctx.moveTo(fx2 - 9, fy2); ctx.lineTo(fx2 + 9, fy2); ctx.lineTo(fx2 + sal * 0.4, Y(c.y0 + 6)); ctx.closePath(); ctx.fill(); cizgi(ctx, 1.8);
        }
      } else {
        // three pigeons flying low towards Tarçın; their shadows run along the path
        for (let i = 0; i < 3; i++) {
          const bx = x - 30 + i * 30, by = Y(c.y0 + 18 + (i % 2) * 22) + Math.sin(t * 6 + i) * 3, kanat = Math.sin(t * 18 + i * 2) * 9;
          ellipse(ctx, bx, zemin + 3, 11, 3, 'rgba(30, 30, 40, .2)');
          ctx.beginPath(); ctx.ellipse(bx, by, 13, 8, 0, 0, Math.PI * 2); ctx.fillStyle = '#8f9bb3'; ctx.fill(); cizgi(ctx, 2);
          ctx.beginPath(); ctx.ellipse(bx - 11, by - 3, 6, 6, 0, 0, Math.PI * 2); ctx.fillStyle = '#6e7c99'; ctx.fill(); cizgi(ctx, 1.8);
          ellipse(ctx, bx - 9, by + 1, 3.5, 2.5, '#7fc8a9');
          ctx.fillStyle = '#f2a93b'; ctx.beginPath(); ctx.moveTo(bx - 17, by - 3); ctx.lineTo(bx - 22, by - 1); ctx.lineTo(bx - 17, by); ctx.fill();
          ellipse(ctx, bx - 12, by - 4, 1.4, 1.4, MUREKKEP);
          ctx.beginPath(); ctx.moveTo(bx - 2, by - 3); ctx.lineTo(bx + 8, by - 6 - kanat); ctx.lineTo(bx + 10, by - 1); ctx.closePath(); ctx.fillStyle = '#c6ccd8'; ctx.fill(); cizgi(ctx, 1.6);
          ctx.beginPath(); ctx.moveTo(bx + 11, by - 1); ctx.lineTo(bx + 20, by - 5); ctx.lineTo(bx + 19, by + 3); ctx.closePath(); ctx.fillStyle = '#6e7c99'; ctx.fill(); cizgi(ctx, 1.6);
        }
      }
    }
    // three balloons: on a stake by the road (yerde), or in Tarçın's paw (x, y: the end of their strings)
    function cizUcan(x, y, faz, yerde) {
      if (x < -60 || x > viewW + 60) return;
      const ust = yerde ? y - 86 : y - 72;
      if (yerde) { ctx.fillStyle = '#7a4b2a'; ctx.fillRect(x - 2, y - 14, 4, 14); }
      [['#ef476f', -14, -6], ['#ffd166', 0, -18], ['#3b9ce6', 14, -4]].forEach(([renk, dx, dy], i) => {
        const bx = x + dx + Math.sin(t * 2 + faz + i) * 3, by = ust + dy + Math.cos(t * 1.7 + i) * 2;
        ctx.strokeStyle = 'rgba(60, 60, 70, .6)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(x, yerde ? y - 14 : y); ctx.quadraticCurveTo((x + bx) / 2 + 4, (y + by) / 2, bx, by + 17); ctx.stroke();
        ellipse(ctx, bx, by, 14, 17, renk);
        ellipse(ctx, bx - 5, by - 6, 3.5, 5, 'rgba(255,255,255,.55)');
        ctx.fillStyle = renk; ctx.beginPath(); ctx.moveTo(bx - 3, by + 18); ctx.lineTo(bx + 3, by + 18); ctx.lineTo(bx, by + 15); ctx.fill();
      });
    }
    // a golden leaf, turning in the air
    function cizYaprak(y) {
      const x = y.x - camX, yy = zemin - y.y + Math.sin(t * 2.5 + y.faz) * 4;
      if (x < -30 || x > viewW + 30) return;
      const glow = ctx.createRadialGradient(x, yy, 2, x, yy, 30);
      glow.addColorStop(0, 'rgba(255, 214, 102, .65)'); glow.addColorStop(1, 'rgba(255, 214, 102, 0)');
      ctx.fillStyle = glow; ctx.fillRect(x - 30, yy - 30, 60, 60);
      ctx.save(); ctx.translate(x, yy); ctx.scale(Math.cos(t * 2.2 + y.faz) * 0.35 + 0.75, 1); ctx.rotate(-0.3);
      ctx.beginPath();
      ctx.moveTo(0, -16); ctx.lineTo(4, -7); ctx.lineTo(12, -10); ctx.lineTo(9, -1); ctx.lineTo(15, 2); ctx.lineTo(6, 6); ctx.lineTo(7, 12); ctx.lineTo(0, 8);
      ctx.lineTo(-7, 12); ctx.lineTo(-6, 6); ctx.lineTo(-15, 2); ctx.lineTo(-9, -1); ctx.lineTo(-12, -10); ctx.lineTo(-4, -7); ctx.closePath();
      ctx.fillStyle = '#f6b81e'; ctx.fill(); ctx.strokeStyle = '#c98c1a'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(0, 16); ctx.stroke();
      ctx.restore();
    }
    function cizEngel(e) {
      const x = e.x - camX;
      if (x < -60 || x > viewW + 60) return;
      ctx.save(); ctx.translate(x, zemin + 2 - (e.y0 || 0)); e.ciz(ctx, t, e); ctx.restore();
    }
    function cizParcalar(dt) {
      for (let i = parcalar.length - 1; i >= 0; i--) {
        const p = parcalar[i];
        p.life -= dt;
        if (p.life <= 0) { parcalar.splice(i, 1); continue; }
        p.vy += (p.g ?? 600) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        ctx.globalAlpha = clamp(p.life / p.max, 0, 1);
        if (p.sym) { ctx.fillStyle = p.renk; ctx.font = '800 ' + p.size + 'px ' + FONT; ctx.textAlign = 'center'; ctx.fillText(p.sym, p.x - camX, p.y); }
        else ellipse(ctx, p.x - camX, p.y, p.size, p.size, p.renk);
      }
      ctx.globalAlpha = 1;
      for (let i = yazilar.length - 1; i >= 0; i--) {
        const y = yazilar[i];
        y.life -= dt;
        if (y.life <= 0) { yazilar.splice(i, 1); continue; }
        const k = 1 - y.life / y.max;
        ctx.globalAlpha = clamp(y.life / y.max * 2, 0, 1);
        ctx.font = '800 ' + y.size + 'px ' + FONT; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.strokeText(y.text, y.x - camX, y.y - k * 40);
        ctx.fillStyle = y.renk; ctx.fillText(y.text, y.x - camX, y.y - k * 40);
      }
      ctx.globalAlpha = 1;
    }
    function patlat(x, y, { renkler = ['#ffd166', '#ef476f', '#06d6a0', '#118ab2'], sayi = 12, sym = null, hiz = 220 } = {}) {
      if (calm.matches) sayi = Math.min(sayi, 4);
      for (let i = 0; i < sayi; i++) {
        const a = Math.random() * Math.PI * 2, v = hiz * (0.4 + Math.random() * 0.6);
        parcalar.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, life: 0.9, max: 0.9, size: sym ? 16 : 3 + Math.random() * 3, renk: renkler[i % renkler.length], sym });
      }
    }
    const yaz = (text, x, y, renk = '#173f40', size = 20) => yazilar.push({ text, x, y, renk, size, life: 1.2, max: 1.2 });

    function ciz(dt) {
      const g = gokNow();
      ctx.setTransform(dpr * s, 0, 0, dpr * s, 0, 0);
      cizGok(g);
      ctx.save(); ctx.translate(0, camY * 0.6); cizKasaba(g); ctx.restore();
      ctx.save(); ctx.translate(0, camY); cizZemin(); ctx.restore();
      cizGece(g);
      // the road and everything on it go down as Tarçın climbs
      ctx.save(); ctx.translate(0, camY);
      if (run) {
        for (const b of run.bayraklar) cizBayrak(b);
        if (run.ev) cizEv(g);
        for (const p of run.platformlar) cizPlatform(p);
        for (const d of run.duvarCiz) cizDuvar(d);
        for (const e of run.olaylar) cizOlay(e, g);
        for (const k of run.kutular) cizKutu(k);
        for (const c of run.tavanlar) cizTavan(c, false);
        for (const e of run.engeller) cizEngel(e);
        for (const z of run.zarflar) if (!z.alindi) cizZarf(z);
        for (const u of run.ucanlar) if (!u.alindi) cizUcan(u.x - camX, zemin + 2, u.faz, true);
      }
      // Tarçın, its shadow on what is under it
      const fx0 = fox.x - camX, fy = zemin + 2 - fox.y;
      const alt = run ? altindaki(fox.x, fox.y).top : 0;
      if (alt > -1000) ellipse(ctx, fx0, zemin + 2 - alt, 22 * clamp(1 - (fox.y - alt) / 260, 0.4, 1), 4, 'rgba(0,0,0,.15)');
      if (fox.balonT > 0) cizUcan(fx0 + 16, fy - 30, 0, false);
      ctx.save(); ctx.translate(fx0, fy);
      if (!(fox.hasar > 0 && Math.floor(fox.hasar * 12) % 2 === 0)) {
        const sq = fox.inis > 0 ? 1 - fox.inis * 0.9 : 1;
        ctx.scale(2 - sq, sq);
        tilki(ctx, { t, poz: fox.poz, vy: fox.vy, faz: fox.faz, kirp: fox.kirp > 0, suzul: fox.suzul && fox.hava && fox.vy <= SUZUL + 1 });
      }
      ctx.restore();
      // what hangs low is in front of Tarçın: it slides under it
      if (run) for (const c of run.tavanlar) cizTavan(c, true);
      if (run) for (const y of run.yapraklar) if (!y.alindi) cizYaprak(y);
      if (fox.poz === 'uyku') {
        ctx.fillStyle = '#fff'; ctx.font = '800 16px ' + FONT; ctx.textAlign = 'center';
        for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; ctx.globalAlpha = 1 - k; ctx.fillText('z', fx0 + 26 + k * 20, fy - 40 - k * 40); }
        ctx.globalAlpha = 1;
      }
      if (run) for (const b of run.balonlar) if (!b.alindi) cizBalon(b);
      cizParcalar(dt);
      ctx.restore();
    }

    /* ---------- the loop ---------- */
    // a tap jumps 111 high; held while rising (TUT_SURE), gravity is lighter and the jump goes up to about 186; an awning throws
    // Tarçın 254 high; gliding, it comes down no faster than SUZUL; ducking in the air it comes down at DALIS
    const G = 2600, ZIPLA = 760, TUT_G = 0.42, TUT_SURE = 0.2, ZIPLAT = 1150, SUZUL = -105, SUZUL_SURE = 1.6, DALIS = -950;
    const BOY = 44, BOY_KAY = 22;
    let raf = 0, last = 0, durakCizildi = false;
    function dongu(now) {
      if (!live.on) return;
      raf = requestAnimationFrame(dongu);
      if (document.hidden) { last = 0; return; }
      const durak = durum === 'mola' || durum === 'dinlen' || durum === 'bitti';
      if (durak) {
        last = 0;
        if (!durakCizildi) { durakCizildi = true; ciz(0); }
        return;
      }
      durakCizildi = false;
      if (window.bilgiTV?.dusukGuc && last && now - last < 28) return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      t += dt; guncelle(dt);
      ciz(dt);
    }
    /* what Tarçın can stand on: the ground (not over a ditch), the tops of crates, the planks and awnings it comes down on */
    const yerVar = x => !run || !run.hendekler.some(h => x > h.x0 + 8 && x < h.x1 - 8);
    const kutuUstu = (k, x) => !k.kirik && x + 12 > k.x - k.w / 2 && x - 10 < k.x + k.w / 2;
    // (a lily pad holds Tarçın a little longer at its far edge: a moment more for the next jump)
    const platformUstu = (p, x) => x > p.x0 - 8 && x < p.x1 + (p.tur === 'nilufer' ? 14 : 8);
    const duvarUstu = (d, x) => x + 12 > d.x0 && x - 10 < d.x1;
    // the highest surface under Tarçın at or below y (for its shadow, and to know whether it still stands); the top of a wall
    // also a little above y: coming down by its edge, Tarçın steps up onto it
    function altindaki(x, y) {
      let top = yerVar(x) ? 0 : -Infinity, ne = null;
      if (run) {
        for (const k of run.kutular) if (kutuUstu(k, x) && k.h <= y + 0.5 && k.h > top) { top = k.h; ne = k; }
        for (const p of run.platformlar) if (platformUstu(p, x) && p.y <= y + 0.5 && p.y > top) { top = p.y; ne = p; }
        for (const d of run.duvarlar) if (duvarUstu(d, x) && d.h <= y + 8.5 && d.h > top) { top = d.h; ne = d; }
      }
      return { top, ne };
    }
    // Over the lily pond Tarçın aims for a pad (the owner: jumping onto the pads, Tarçın should not fall in): where its jump
    // comes down is worked out ahead (with the jump held and the scarf open as they are now); if that is water, its speed in
    // the air changes (between 0.45 and 1.7 times) so that it comes down on the near half of the pad, or on the far bank, that
    // needs the least change. The target is kept for the whole jump. Over the pond Tarçın also runs a little slower (GOL_HIZ),
    // its scarf does not open (a tap is the next jump), and a pad holds it a little past its far edge.
    const NILUFER_Y = -4, GOL_HIZ = 0.76;
    function inisSuresi() {
      // the time until Tarçın comes down to the pads' level
      let y = fox.y, vy = fox.vy, tut = fox.tutT, suz = fox.suzulT, tt = 0;
      const h = 1 / 120;
      for (let i = 0; i < 480; i++) {
        let g = G;
        if (fox.zTut && vy > 0 && tut < TUT_SURE) { g *= TUT_G; tut += h; }
        vy -= g * h;
        if (fox.suzul && vy < SUZUL && suz < SUZUL_SURE) { vy = SUZUL; suz += h; }
        const once = y;
        y += vy * h; tt += h;
        if (vy <= 0 && y <= NILUFER_Y) return once > NILUFER_Y ? tt - h * (NILUFER_Y - y) / (once - y) : null;
      }
      return null;
    }
    function niluferHizi(hiz) {
      if (!fox.hava || fox.balonT > 0) return null;
      const gol = run?.hendekler.find(h => h.gol && fox.x > h.x0 - 300 && fox.x < h.x1 - 8);
      if (!gol) return null;
      const kalan = inisSuresi();
      if (kalan === null || kalan < 0.03) return null;
      const LO = hiz * 0.45, HI = hiz * 1.7, hizOf = hx => (hx - fox.x) / kalan;
      if (typeof fox.hedef === 'number') { const v = hizOf(fox.hedef); if (v >= LO && v <= HI) return v; }
      else {
        // not while the jump is still being held (how high it goes is not known yet)
        if (fox.zTut && fox.vy > 0 && fox.tutT < TUT_SURE) return null;
        // where it comes down at its own speed: well before the water, or past it, no help
        const duz = fox.x + hiz * kalan;
        if (duz < gol.x0 - 30 || duz > gol.x1 - 2) return null;
      }
      // the near half of the pad (time on it for the next jump), or the far bank, that needs the least change of speed; again
      // when the one chosen can no longer be reached (the scarf opened)
      const pads = run.platformlar.filter(p => p.tur === 'nilufer' && p.x0 >= gol.x0 && p.x1 <= gol.x1);
      let en = null;
      for (const hx of [...pads.map(p => (p.x0 + p.x1) / 2 - 16), gol.x1 + 18]) {
        const v = hizOf(hx);
        if (hx < fox.x + 6) continue;
        const fark = (v < LO ? (LO - v) * 4 : v > HI ? (v - HI) * 4 : 0) + Math.abs(v - hiz);
        if (en === null || fark < en.fark) en = { hx, fark };
      }
      if (!en) return null;
      fox.hedef = en.hx;
      return clamp(hizOf(en.hx), LO, HI);
    }
    const tavanUstte = () => run?.tavanlar.some(c => !c.vurdu && Math.abs(c.x - fox.x) < c.w / 2 + 16 && fox.y < c.y1);
    function fizik(dt, hiz) {
      const yardim = run ? niluferHizi(hiz) : null;
      if (yardim !== null) fox.vx += (yardim - fox.vx) * Math.min(1, dt * 12);
      else fox.vx += (hiz - fox.vx) * Math.min(1, dt * 5);
      fox.x += fox.vx * dt;
      fox.faz += dt * (6 + fox.vx * 0.045);
      fox.tampon -= dt;
      fox.ziplaT += dt;
      fox.yerde = fox.hava ? fox.yerde - dt : 0.1;
      // ducking: at least a moment, as long as ⤓ is held, and while something low is still overhead
      fox.kay = Math.max(0, fox.kay - dt);
      const egikti = fox.egik;
      fox.egik = !fox.hava && (fox.kay > 0 || fox.eTut || (egikti && tavanUstte()));
      if (fox.egik && Math.random() < dt * 20) toz();
      if (fox.tampon > 0 && (!fox.hava || fox.yerde > 0)) {
        if (run?.ilkZiplaIpucu) { run.ilkZiplaIpucu = false; run.ipucuSure = 0; ipucu.hidden = true; }
        fox.vy = ZIPLA; fox.hava = true; fox.tampon = 0; fox.yerde = 0; fox.tutT = 0; fox.ziplaT = 0; fox.kay = 0; fox.egik = false; fox.suzulT = 0; fox.hedef = null;
        ses('tap', { gain: 0.3, rate: 1.5 }); toz();
      }
      if (fox.balonT > 0) {
        // up to the bubbles' road and along it, until the balloons go
        fox.balonT -= dt;
        fox.vy = clamp((214 - fox.y) * 3.2, -120, 300);
        fox.y += fox.vy * dt;
        if (fox.balonT <= 0) balonBirak();
      } else if (fox.hava) {
        let g = G;
        if (fox.zTut && fox.vy > 0 && fox.tutT < TUT_SURE) { g *= TUT_G; fox.tutT += dt; }
        fox.vy -= g * dt;
        if (fox.suzul && fox.vy < SUZUL && fox.suzulT < SUZUL_SURE) { fox.vy = SUZUL; fox.suzulT += dt; }
        else if (fox.suzulT >= SUZUL_SURE) fox.suzul = false;
        const once = fox.y;
        fox.y += fox.vy * dt;
        // coming down onto the highest surface it crosses
        if (fox.vy <= 0) {
          const { top, ne } = altindaki(fox.x, once);
          if (fox.y <= top) {
            fox.y = top; fox.vy = 0; fox.hava = false; fox.suzul = false; fox.inis = 0.12; fox.hedef = null; toz();
            if (fox.eTut || fox.kay > 0) fox.egik = true;
            if (ne?.ziplat) { fox.vy = ZIPLAT; fox.hava = true; fox.ziplaT = 0; fox.tutT = TUT_SURE; ne.esne = t; ses('pop', { gain: 0.6, rate: 0.7 }); patlat(fox.x, zemin - fox.y, { sym: '✦', renkler: ['#ff6b8a', '#ffd166'], sayi: 5, hiz: 90 }); }
          }
        }
        if (fox.y < -80) dustu();
      } else {
        // walking off the end of a crate, a plank or into a ditch: falling (a jump still works for a moment)
        const { top } = altindaki(fox.x, fox.y);
        if (top < fox.y - 0.5) { fox.hava = true; fox.vy = 0; fox.ziplaT = 1; fox.egik = false; }
      }
      fox.inis = Math.max(0, (fox.inis || 0) - dt);
      fox.kirp = fox.kirp > 0 ? fox.kirp - dt : (Math.random() < dt * 0.4 ? 0.14 : 0);
      fox.hasar = Math.max(0, fox.hasar - dt);
      fox.sevinc = Math.max(0, fox.sevinc - dt);
    }
    // the balloons fly away; Tarçın comes down (its scarf still opens)
    function balonBirak() {
      fox.balonT = 0; fox.vy = 0; fox.hava = true; fox.ziplaT = 1; fox.suzulT = 0;
      ses('pop', { gain: 0.5, rate: 1.4 });
      for (let i = 0; i < 3; i++) parcalar.push({ x: fox.x - 8 + i * 12, y: zemin - fox.y - 110 - i * 8, vx: -20 + i * 20, vy: -90, g: -30, life: 2, max: 2, size: 26, renk: '#fff', sym: '🎈' });
    }
    // into a ditch: a heart, and back on the road before it
    function dustu() {
      const h = run?.hendekler.find(h => fox.x > h.x0 - 20 && fox.x < h.x1 + 20);
      ses('splash', { gain: 0.7 });
      patlat(fox.x, zemin + 20, { renkler: ['#9fdcff', '#fff', '#5cc3ef'], sayi: 10, hiz: 160 });
      fox.x = (h ? h.x0 : fox.x) - 110; fox.y = 0; fox.vy = 0; fox.hava = false; fox.suzul = false; fox.vx = 60; fox.balonT = 0;
      camX = Math.min(camX, fox.x - 80);
      vuruldu({ x: fox.x + 110, h: 0 });
      fox.hasar = Math.max(fox.hasar, 1.6);
    }
    const toz = () => { for (let i = 0; i < (calm.matches ? 1 : 4); i++) parcalar.push({ x: fox.x - 10 + Math.random() * 10, y: zemin - 2, vx: -40 - Math.random() * 60, vy: -40 - Math.random() * 40, g: 120, life: 0.4, max: 0.4, size: 3 + Math.random() * 3, renk: 'rgba(200, 180, 150, .8)' }); };
    const ses = (name, o) => { try { playCue(name, o); } catch {} };
    let aktif = null, boost = 0;

    let camY = 0;
    function guncelle(dt) {
      // Tarçın's head stays clear of the HUD and the board: the road goes down when it climbs high
      const yHedef = Math.max(0, fox.y - (zemin - hudU - 110));
      camY += (yHedef - camY) * Math.min(1, dt * (yHedef > camY ? 12 : 4));
      if (durum === 'menu') {
        fizik(dt, 170);
        fox.poz = fox.egik ? 'kay' : fox.hava ? 'hava' : 'kos';
        camX = fox.x - viewW * 0.3;
        menuSaatT += dt;
        if (menuSaatT > 9) { menuSaatT = 0; const keys = Object.keys(GOKLER); menuSaat = keys[(keys.indexOf(menuSaat) + 1) % keys.length]; }
        return;
      }
      if (!run) return;
      if (durum === 'kos') {
        boost = Math.max(0, boost - dt);
        let hiz = (run.hiz + run.evreler.indexOf(evreNow()) * 7) * (boost > 0 ? 1.3 : 1);
        // over the lily pond a little slower: time on every pad for the next jump
        if (run.hendekler.some(h => h.gol && fox.x > h.x0 - 40 && fox.x < h.x1)) hiz *= GOL_HIZ;
        const e = siradaki();
        const durX = e ? e.durX : run.ev ? run.ev.x + (run.ev.tur === 'veda' ? 20 : -40) : Infinity;
        const kalan = durX - fox.x;
        if (kalan < 125) hiz = Math.max(82, hiz * clamp(kalan / 125, 0, 1));
        fizik(dt, hiz);
        if (fox.x >= durX) {
          fox.x = durX; fox.vx = 0;
          if (!fox.hava) {
            if (e) olayBasla(e); else bitir();
            return;
          }
        }
        fox.poz = fox.egik ? 'kay' : fox.hava ? 'hava' : fox.vx < 30 ? 'dur' : 'kos';
        // the camera: Tarçın on the left, a little more room ahead on a wide screen; up with Tarçın when it climbs high
        const hedef = fox.x - Math.min(viewW * 0.26, 190);
        camX += (hedef - camX) * Math.min(1, dt * 8);
        carpismalar();
        // the first time something new comes: what to do, for a moment (until the child has a star in this bölüm)
        for (const ip of run.ipucular) if (!ip.gosterildi && fox.x >= ip.x) {
          ip.gosterildi = true;
          if (run.acemi) {
            run.ilkZiplaIpucu = false;
            ipucu.innerHTML = ip.metin;
            ipucu.hidden = false;
            run.ipucuSure = 2.3;
          }
        }
        if (run.ipucuSure) { run.ipucuSure -= dt; if (run.ipucuSure <= 0) { run.ipucuSure = 0; ipucu.hidden = true; } }
        // the next part of the day is placed once the last stop of this one is behind
        const ev = run.evreler[run.evreler.length - 1];
        if (!run.ev && ev.olaylar.every(o => o.cozuldu) && fox.x > ev.x1 - 1800) evreUret();
        // a flag: a new part of the day
        for (const b of run.bayraklar) if (!b.gecti && fox.x >= b.x) {
          b.gecti = true; b.t = t; run.bayrakX = b.x;
          ses('star', { gain: 0.5 });
          const v = run.evreler[b.evre];
          if (v) evreGoster(v);
        }
        // moving balls roll towards Tarçın when they come into view (never into a ditch), pigeons fly towards it
        for (const o of run.engeller) if (o.yuvarlan && o.x - camX < viewW + 30 && o.x > fox.x + 60 && yerVar(o.x - 20) && !run.duvarlar.some(d => o.x - 34 < d.x1 && o.x > d.x0)) { o.x -= 70 * dt; o.don -= 70 * dt / 14; }
        for (const c of run.tavanlar) if (c.ucar && c.x - camX < viewW + 60 && c.x > fox.x + 90) c.x -= 55 * dt;
      } else if (durum === 'soru' || durum === 'gec') {
        fox.poz = fox.sevinc > 0 ? 'mutlu' : fox.uzgun > 0 ? 'uzgun' : 'dur';
        fox.uzgun = Math.max(0, fox.uzgun - dt);
        fox.sevinc = Math.max(0, fox.sevinc - dt);
        fox.kirp = fox.kirp > 0 ? fox.kirp - dt : (Math.random() < dt * 0.4 ? 0.14 : 0);
        if (fox.zipla) { fox.zipla.k += dt / fox.zipla.sure; const k = clamp(fox.zipla.k, 0, 1); fox.x = lerp(fox.zipla.x0, fox.zipla.x1, k); fox.y = Math.sin(k * Math.PI) * fox.zipla.h + lerp(fox.zipla.y0 || 0, fox.zipla.y1 || 0, k); fox.poz = 'hava'; if (k >= 1) { fox.zipla.bitti?.(); fox.zipla = null; } }
        if (aktif) {
          const hedef = aktif.tur === 'tabela' ? aktif.x - viewW * 0.55 : aktif.tur === 'sohbet' ? aktif.x - viewW * 0.5
            : aktif.tur === 'kopru' ? aktif.x - Math.max(viewW * 0.3, 218) : (aktif.x + aktif.x1) / 2 - viewW / 2;
          const enAz = fox.x - (aktif.tur === 'kopru' ? 180 : viewW * 0.12);
          camX += (Math.min(hedef, enAz) - camX) * Math.min(1, dt * 4);
          if (aktif.tur === 'kopru' && aktif.cozuldu) aktif.plank = Math.min(1, (aktif.plank || 0) + dt * 3);
        }
      } else if (durum === 'bitti') {
        // asleep at home, or happy at the park gate, hopping now and then
        if (run.ev.tur === 'veda') {
          fox.poz = 'mutlu';
          const k = (t * 1.2) % 1;
          fox.y = k < 0.35 ? Math.sin(k / 0.35 * Math.PI) * 26 : 0;
        } else fox.poz = 'uyku';
        camX += (run.ev.x + (run.ev.tur === 'veda' ? 60 : 0) - viewW * 0.5 - camX) * Math.min(1, dt * 2);
      }
    }
    function carpismalar() {
      // the side of a wall: Tarçın bumps into it (a heart, as for a crate) and scrambles up onto it
      for (const d of run.duvarlar) {
        if (!(fox.x + 16 > d.x0 + 4 && fox.x - 14 < d.x1 - 4 && fox.y < d.h - 8)) continue;
        fox.x = Math.min(fox.x, d.x0 - 12); fox.vx = Math.min(fox.vx, 60);
        if (!fox.tirman) {
          fox.tirman = true;
          fox.hava = true; fox.suzul = false; fox.egik = false; fox.kay = 0; fox.tutT = TUT_SURE; fox.ziplaT = 1; fox.hedef = null;
          fox.vy = Math.max(fox.vy, Math.sqrt(2 * G * Math.max(20, d.h + 16 - fox.y)));
          if (fox.hasar <= 0) vuruldu({ x: d.x0, h: Math.min(d.h, fox.y + 40) });
          else ses('tap', { gain: 0.3, rate: 0.8 });
        }
        break;
      }
      if (fox.tirman && (!fox.hava || fox.vy <= 0)) fox.tirman = false;
      const fx0 = fox.x, fy = fox.y, boy = fox.egik ? BOY_KAY : BOY;
      if (fox.hasar <= 0) {
        let vurdu = null;
        for (const o of run.engeller) {
          if (o.vurdu) continue;
          const half = o.w / 2 - 5, y0 = o.y0 || 0;
          if (fx0 + 16 > o.x - half && fx0 - 14 < o.x + half && fy < y0 + o.h - 6 && fy + boy > y0 + 2) { o.vurdu = true; vurdu = o; break; }
        }
        // a crate hit from the side falls apart
        if (!vurdu) for (const k of run.kutular) {
          if (k.kirik) continue;
          if (fx0 + 16 > k.x - k.w / 2 + 4 && fx0 - 14 < k.x + k.w / 2 && fy < k.h - 8) {
            k.kirik = true; vurdu = { x: k.x, h: k.h };
            patlat(k.x, zemin - k.h / 2, { renkler: ['#c98d4b', '#8a5a35', '#e7b574'], sayi: 12, hiz: 200 });
            break;
          }
        }
        // something low, met standing up
        if (!vurdu) for (const c of run.tavanlar) {
          if (c.vurdu) continue;
          if (Math.abs(c.x - fx0) < c.w / 2 + 12 && fy + boy > c.y0 + 3 && fy < c.y1) {
            c.vurdu = true;
            if (c.alistirma) {
              ipucu.textContent = 'Alçak engelde eğilmek için aşağı kaydır.';
              ipucu.hidden = false; run.ipucuSure = 2;
              continue;
            }
            vurdu = { x: c.x, h: c.y0 + 20 }; break;
          }
        }
        if (vurdu) { vuruldu(vurdu); return; }
      }
      for (const u of run.ucanlar) {
        if (u.alindi || Math.abs(u.x - fx0) > 30 || fy + boy < 58 || fy > 112) continue;
        u.alindi = true;
        fox.balonT = 2.7; fox.suzul = false; fox.egik = false; fox.kay = 0;
        ses('pop', { gain: 0.7, rate: 0.8 });
        yaz('🎈', u.x, zemin - 120, '#ef476f', 26);
      }
      for (const y of run.yapraklar) {
        if (y.alindi || Math.abs(y.x - fx0) > 30 || Math.abs(y.y - (fy + boy / 2)) > 36) continue;
        y.alindi = true; run.yaprakAl++;
        ses('star', { gain: 0.8, rate: 1.2 });
        patlat(y.x, zemin - y.y, { sym: '✦', renkler: ['#ffd166', '#ffb703', '#fff3b0'], sayi: 10, hiz: 160 });
        yaz('🍂 ' + run.yaprakAl + ' / 3', y.x, zemin - y.y - 30, '#c47a00', 22);
      }
      for (const b of run.balonlar) {
        if (b.alindi) continue;
        const dx = b.x - fx0, dy = (b.y) - (fy + 30);
        if (Math.abs(dx) < 34 && Math.abs(dy) < 40) {
          b.alindi = true; run.balonAl++;
          hud.querySelector('.ks-balonsay b').textContent = run.balonAl;
          ses('pop', { gain: 0.6, rate: 0.9 + Math.random() * 0.3 });
          patlat(b.x, zemin - b.y, { renkler: ['#bfe6ff', '#fff', '#9fd8ff'], sayi: 8, hiz: 140 });
          const card = kartOf(b.word);
          if (card) {
            yaz(card.yazi, b.x, zemin - b.y - 34, '#1f6fb2', 18);
            sonKelime(card);
            if (!konusuyor) { konusuyor = true; say(card.en).finally(() => { konusuyor = false; }); }
          }
        }
      }
      for (const z of run.zarflar) if (!z.alindi && Math.abs(z.x - fx0) < 26 && fy < 60) { z.alindi = true; hatirlatma(z); break; }
    }
    let konusuyor = false;
    function vuruldu(o) {
      run.kalp--;
      run.evreHasar = (run.evreHasar || 0) + 1;
      if (run.evreHasar >= 2) run.zorlandi = 1;
      fox.hasar = 1.4;
      ses('oops', { gain: 0.7 });
      patlat(o.x, zemin - o.h, { sym: '✦', renkler: ['#ffd166'], sayi: 5, hiz: 120 });
      kalpler();
      if (calm.matches === false) fx.bump(alan, 'ks-sars');
      if (run.kalp <= 0) dinlen();
    }

    /* ---------- the HUD and the tray ---------- */
    function kalpler() {
      hud.querySelector('.ks-kalpler').innerHTML = [0, 1, 2].map(i => '<i class="' + (i < run.kalp ? 'dolu' : 'bos') + '">' + (i < run.kalp ? '❤️' : '🤍') + '</i>').join('');
      hud.querySelector('.ks-kalpler').setAttribute('aria-label', run.kalp + ' can');
    }
    function ilerleme() {
      if (!run) return;
      const n = run.bolum.evreler.length;
      const i = Math.min(n - 1, run.evreler.indexOf(evreNow())), v = run.evreler[i];
      const k = v ? clamp((fox.x - v.x0) / Math.max(1, v.x1 - v.x0), 0, 1) : 0;
      const p = run.ev ? 1 : clamp((i + k) / n, 0, 1);
      hud.querySelector('.ks-ben').style.left = (p * 100) + '%';
    }
    function yolSimgeleri() {
      const yol = hud.querySelector('.ks-yol');
      yol.innerHTML = run.bolum.evreler.map((v, i) => '<span style="left:' + (i / run.bolum.evreler.length * 100) + '%">' + GOKLER[v.saat].simge + '</span>').join('') + '<span style="left:100%">🏠</span>';
    }
    function tepsiKos() {
      tepsi.className = 'ks-tepsi kos';
      tepsi.innerHTML = '<button type="button" class="ks-egil" aria-label="Eğil"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:0 auto" aria-hidden="true"><path d="M12 5v14M5 12l7 7 7-7"/></svg><small>Eğil</small></button>' +
        '<div class="ks-sonkelime" aria-live="polite"><span class="ks-sk-bos">💧 Baloncukları topla: her biri bir kelime söyler!</span></div>' +
        '<button type="button" class="ks-zipla" aria-label="Zıpla"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:0 auto" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg><small>Zıpla</small></button>';
      const tus = (b, bas, birak) => {
        b.addEventListener('pointerdown', ev => { ev.preventDefault(); try { b.setPointerCapture(ev.pointerId); } catch {} bas(); });
        for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(type, birak);
        b.addEventListener('click', ev => { if (ev.detail === 0) { bas(); setTimeout(birak, 120); } });
      };
      tus(tepsi.querySelector('.ks-zipla'), zipla, ziplaBirak);
      tus(tepsi.querySelector('.ks-egil'), egil, egilBirak);
    }
    function sonKelime(card) {
      const box = tepsi.querySelector('.ks-sonkelime');
      if (!box) return;
      box.innerHTML = '<img src="' + esc(KART(card.resim)) + '" alt=""><span><b lang="en">' + esc(card.yazi) + '</b><small>' + esc(card.tr) + '</small></span>';
      fx.bump(box, 'ks-pop');
    }
    function evreGoster(v) {
      evreYazi.textContent = (v.sonTekrar ? '🏁 ' : v.son ? '🏠 ' : GOKLER[v.saat].simge + ' ') + v.ad + (v.konu ? ' · ' + v.konu : '');
      fx.bump(evreYazi, 'goster');
    }

    /* ---------- a stop ---------- */
    function olayBasla(e) {
      durum = 'soru';
      aktif = e;
      ipucu.hidden = true; run.ipucuSure = 0; run.ilkZiplaIpucu = false;
      fox.poz = 'dur';
      const right = e.tur === 'tabela' ? e.q.a[0] : e.tur === 'sohbet' ? e.ask.a[0] : e.card.en;
      const secenekler = e.tur === 'tabela' ? shuffled(e.q.a).map(a => ({ yazi: a, soz: a, dogru: a === right }))
        : e.tur === 'sohbet' ? shuffled(e.ask.a).map(a => ({ yazi: a, soz: a, dogru: a === right }))
        : e.secenek.map(o => ({ yazi: o.yazi, soz: o.en, resim: o.resim, dogru: o.word === e.word }));
      // the board over the road: what happens and what is asked
      let html = '';
      if (e.tur === 'tabela') {
        const m = String(e.q.s).match(/^(.*[.!…])\s+((?:[^.!…“]|“[^”]*”)+\?)$/);
        html = (m ? '<p class="ks-durum">' + esc(m[1]) + '</p><h2>' + esc(m[2]) + '</h2>' : '<h2>' + esc(e.q.s) + '</h2>');
      } else if (e.tur === 'sohbet') {
        const ad = e.soran.ad || '';
        html = (e.said.kim === 'anlatici' ? '<p class="ks-durum">' + esc(e.said.soz) + '</p>' : '') + '<h2>' + esc(ad) + ' ne der?</h2>';
      } else if (e.tur === 'dinle') {
        html = '<div class="ks-dinle-baslik"><h2>Tarçın hangi taşa zıplasın?</h2><button type="button" class="ks-dinle" aria-label="Bir daha dinle">🔊</button></div>';
      } else {
        html = '<h2>🌉 Köprüyü tamamla!</h2><p class="ks-durum">“' + esc(e.card.tr) + '” İngilizce nasıl söylenir?</p>';
      }
      pano.innerHTML = html + (e.tekrar ? '<span class="ks-tekrar-etiket">🔁 Bir daha</span>' : '');
      pano.hidden = false;
      fx.bump(pano, 'goster');
      tepsi.className = 'ks-tepsi soru ' + e.tur;
      tepsi.innerHTML = (e.tur === 'sohbet' && e.said.kim !== 'anlatici') ? '<button type="button" class="ks-dinle" aria-label="Bir daha dinle">🔊</button>' : '';
      const grup = document.createElement('div');
      grup.className = 'ks-secenekler';
      grup.setAttribute('role', 'group');
      grup.setAttribute('aria-label', 'Şıklar');
      tepsi.append(grup);
      const dinleSoz = e.tur === 'dinle' ? e.card.en : e.tur === 'sohbet' && e.said.kim !== 'anlatici' ? e.said.soz : null;
      if (dinleSoz) root.querySelector('.ks-dinle').onclick = () => { if (e.tur === 'sohbet') e.konusuyor = true; say(dinleSoz).finally(() => { e.konusuyor = false; }); };
      let cevaplandi = false;
      secenekler.forEach((o, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ks-secenek' + (e.tur === 'dinle' ? ' resimli' : '') + (e.tur === 'kopru' ? ' tahta' : '');
        b.style.setProperty('--renk', RENKLER[i]);
        if (e.tur === 'dinle') {
          b.innerHTML = '<img src="' + esc(KART(o.resim)) + '" alt="" draggable="false"><i>' + (i + 1) + '</i>';
          b.setAttribute('aria-label', (i + 1) + '. ' + o.tr);
        } else { b.lang = 'en'; b.textContent = o.yazi; }
        b.onclick = () => {
          if (cevaplandi || !live.on) return;
          cevaplandi = true;
          cevapla(e, o, b, i, grup, secenekler);
        };
        grup.append(b);
      });
      // what is said when the stop comes
      if (dinleSoz) { if (e.tur === 'sohbet') e.konusuyor = true; say(dinleSoz).finally(() => { e.konusuyor = false; }); }
      requestAnimationFrame(() => grup.querySelector('button')?.focus({ preventScroll: true }));
    }
    async function cevapla(e, o, b, i, grup, secenekler) {
      const dogru = o.dogru;
      const rightIndex = secenekler.findIndex(x => x.dogru), right = secenekler[rightIndex];
      const rightBtn = grup.children[rightIndex];
      e.ilkSonuc = dogru;
      if (!e.tekrar) { run.ilk++; if (dogru) run.ilkDogru++; }
      if (e.word) c.kelimeSonuc?.(e.word, dogru);
      if (dogru && e.tekrar) run.eksikler.delete(e.word);
      if (!dogru) {
        run.eksikler.add(e.word);
        run.tekrar.push(e.word);
        b.classList.add('yanlis');
        ses('retry', { gain: 0.7 });
        fox.uzgun = 1.2;
        if (e.tur === 'dinle') { e.batan = i; e.batT = t; fox.zipla = null; setTimeout(() => ses('splash', { gain: 0.6 }), 250); }
        if (e.tur === 'kopru') { e.dusen = { t }; setTimeout(() => ses('splash', { gain: 0.6 }), 300); }
        await wait(500);
        if (!live.on) return;
        rightBtn.classList.add('dogru');
        for (const x of grup.children) if (x !== rightBtn && x !== b) x.classList.add('soluk');
        const aciklama = e.q?.b || e.k?.b || (e.card.yazi + ' — ' + e.card.tr);
        pano.innerHTML = '<p class="ks-durum">' + esc(aciklama) + '</p><button type="button" class="ks-onay">Devam ▶</button>';
        const onay = pano.querySelector('button');
        onay.focus({ preventScroll: true });
        say(right.soz);
        await new Promise(resolve => { onay.onclick = resolve; });
      } else {
        b.classList.add('dogru');
        for (const x of grup.children) if (x !== b) x.classList.add('soluk');
        ses('correct', { gain: 0.8 });
        fox.sevinc = 1.4;
        yaz(pick(PRAISE), fox.x + 10, zemin - fox.y - 90, '#2f9b7f', 24);
      }
      if (!live.on) return;
      // the answer goes where it belongs (the board goes: the answer's bubble may stand where it was)
      e.cozuldu = true;
      pano.hidden = true;
      if (e.tur === 'tabela') e.cevap = right.yazi;
      if (e.tur === 'sohbet') e.cevap = right.yazi;
      if (e.tur === 'kopru') { e.plank = 0; e.plankYazi = right.yazi; }
      if (e.tur === 'dinle') e.dogru = rightIndex;
      const yer = e.tur === 'tabela' ? e.x : e.tur === 'sohbet' ? e.x + 50 : e.tur === 'kopru' ? (e.x + e.x1) / 2 : e.x + (e.x1 - e.x) * (rightIndex + 1) / 4;
      patlat(yer, zemin - 120, { sym: '★', renkler: ['#ffd166', '#ffb703', '#fff3b0'], sayi: dogru ? 10 : 4 });
      if (dogru) await say(right.soz);
      if (!live.on) return;
      // Tarçın crosses a stream: onto the right stone, then to the far bank
      if (e.tur === 'dinle') {
        const sx = e.x + (e.x1 - e.x) * (rightIndex + 1) / 4;
        await hopla(sx, 70, 0.45, 0, -6);
        await hopla(e.x1 + 30, 70, 0.5, -6, 0);
      }
      await wait(dogru ? 250 : 150);
      if (!live.on || durum !== 'soru') return;
      devam(dogru);
    }
    const hopla = (x1, h, sure, y0 = 0, y1 = 0) => new Promise(resolve => { fox.zipla = { x0: fox.x, x1, h, sure, k: 0, y0, y1, bitti: resolve }; ses('tap', { gain: 0.3, rate: 1.5 }); });
    function devam(dogru) {
      run.bayrakX = Math.max(run.bayrakX, fox.x);
      pano.hidden = true;
      evreYazi.textContent = aktif.tekrar ? '🔁 Tekrar tamamlandı' : run.ilk + ' / ' + run.durakToplam + ' durak tamamlandı';
      fx.bump(evreYazi, 'goster');
      aktif = null;
      tepsiKos();
      durum = 'kos';
      fox.y = 0; fox.hava = false;
      if (dogru) boost = 1.6;
      fox.vx = dogru ? 120 : 60;
    }

    /* ---------- the envelope: a word's tanıtım kartı ---------- */
    function hatirlatma(z) {
      const card = kartOf(z.word);
      if (!card) return;
      durum = 'mola';
      ses('star', { gain: 0.6 });
      ekran.hidden = false;
      ekran.className = 'ks-ekran zarf';
      ekran.innerHTML = '<div class="ks-kart ks-hatirlat" role="dialog" aria-label="Hatırlatma kartı"><p class="ks-ust">✉️ Hatırlatma kartı</p>' +
        '<img src="' + esc(KART(card.resim)) + '" alt="">' +
        '<p class="ks-en" lang="en">' + esc(card.yazi) + ' <button type="button" class="ks-ses" aria-label="Dinle">🔊</button></p><p class="ks-tr">' + esc(card.tr) + '</p>' +
        '<button type="button" class="ks-btn ana">Devam ▶</button></div>';
      const kart = ekran.querySelector('.ks-kart');
      kart.querySelector('.ks-ses').onclick = () => say(card.en);
      kart.querySelector('.ks-btn').onclick = () => { ekran.hidden = true; ekran.innerHTML = ''; durum = 'kos'; last = 0; };
      say(card.en);
      requestAnimationFrame(() => kart.querySelector('.ks-btn').focus({ preventScroll: true }));
    }

    /* ---------- pause, rest, the end ---------- */
    function mola() {
      if (durum !== 'kos') return;
      durum = 'mola';
      sus();
      ekran.hidden = false;
      ekran.className = 'ks-ekran';
      ekran.innerHTML = '<div class="ks-kart" role="dialog" aria-label="Mola"><h2>⏸️ Mola</h2>' +
        '<div class="ks-dugmeler"><button type="button" class="ks-btn ana" data-k="devam">▶ Devam</button>' +
        '<button type="button" class="ks-btn" data-k="bastan">🔄 Baştan başla</button><button type="button" class="ks-btn" data-k="menu">📋 Bölümler</button></div></div>';
      ekran.querySelector('[data-k=devam]').onclick = () => { ekran.hidden = true; durum = 'kos'; last = 0; };
      ekran.querySelector('[data-k=bastan]').onclick = () => basla(run.dunya, run.bolum);
      ekran.querySelector('[data-k=menu]').onclick = () => menu();
      requestAnimationFrame(() => ekran.querySelector('[data-k=devam]').focus({ preventScroll: true }));
    }
    function dinlen() {
      durum = 'dinlen';
      sus();
      ekran.hidden = false;
      ekran.className = 'ks-ekran';
      ekran.innerHTML = '<div class="ks-kart" role="dialog" aria-label="Dinlenme"><h2>😴 Tarçın biraz yoruldu</h2><p>Biraz dinlensin, sonra geçtiği son duraktan koşmaya devam etsin!</p>' +
        '<div class="ks-dugmeler"><button type="button" class="ks-btn ana">▶ Devam</button></div></div>';
      ekran.querySelector('.ks-btn').onclick = () => {
        ekran.hidden = true;
        run.kalp = 3; kalpler();
        fox.x = run.bayrakX || 0; fox.y = 0; fox.vy = 0; fox.hava = false; fox.vx = 0; fox.hasar = 1.2; fox.balonT = 0;
        camX = fox.x - Math.min(viewW * 0.26, 190);
        // what was in the way after the flag can hit again
        for (const o of [...run.engeller, ...run.tavanlar]) if (o.x > fox.x) o.vurdu = false;
        durum = 'kos'; last = 0;
      };
      requestAnimationFrame(() => ekran.querySelector('.ks-btn').focus({ preventScroll: true }));
    }
    async function bitir() {
      durum = 'bitti';
      fox.vx = 0;
      pano.hidden = true;
      const kelimeYildizi = run.ilk > 0 && run.eksikler.size === 0;
      const balonHedef = Math.ceil(run.balonToplam * .6);
      const balonYildizi = balonHedef > 0 && run.balonAl >= balonHedef;
      const yildiz = 1 + Number(kelimeYildizi) + Number(balonYildizi);
      c.bitir?.(run.dunya.id, run.bolum.id, yildiz, run.yaprakAl);
      ses('victory');
      if (run.bolum.son?.soz) await say(run.bolum.son.soz);
      await wait(700);
      if (!live.on || durum !== 'bitti') return;
      if (typeof fx.confetti === 'function') fx.confetti(c.dialog || root);
      const sonraki = sonrakiBolum(run.dunya, run.bolum);
      ekran.hidden = false;
      ekran.className = 'ks-ekran';
      ekran.innerHTML = '<div class="ks-kart ks-sonuc" role="dialog" aria-label="Bölüm bitti"><p class="ks-ust">' + esc(run.bolum.simge + ' ' + run.bolum.ad) + '</p>' +
        '<h2>' + (yildiz === 3 ? '🌟 Muhteşem!' : yildiz === 2 ? '🎉 Çok güzel!' : '👏 Bölümü bitirdin!') + '</h2>' +
        '<div class="ks-yildizlar" aria-label="' + yildiz + ' yıldız">' + [1, 2, 3].map(i => '<i class="' + (i <= yildiz ? 'kazandi' : '') + '" style="--i:' + i + '">★</i>').join('') + '</div>' +
        '<ul class="ks-ozet"><li><span>✅ İlk denemede doğru</span><b>' + run.ilkDogru + ' / ' + run.ilk + '</b></li>' +
        '<li><span>💧 Baloncuk</span><b>' + run.balonAl + ' / ' + run.balonToplam + '</b></li>' +
        '<li><span>🍂 Altın yaprak</span><b>' + run.yaprakAl + ' / 3</b></li></ul>' +
        '<p class="ks-not">★ Bölümü bitirdin · ' + (kelimeYildizi ? '★' : '☆') + ' Kelimeleri öğrendin · ' +
        (balonYildizi ? '★' : '☆') + ' Baloncuk hedefi (' + balonHedef + ')</p>' +
        '<div class="ks-dugmeler">' + (sonraki ? '<button type="button" class="ks-btn ana" data-k="sonraki">▶ ' + esc(sonraki.ad) + '</button>' : '') +
        '<button type="button" class="ks-btn' + (sonraki ? '' : ' ana') + '" data-k="tekrar">🔄 Tekrar oyna</button><button type="button" class="ks-btn" data-k="menu">📋 Bölümler</button></div></div>';
      ekran.querySelector('[data-k=tekrar]').onclick = () => basla(run.dunya, run.bolum);
      ekran.querySelector('[data-k=menu]').onclick = () => menu();
      if (sonraki) ekran.querySelector('[data-k=sonraki]').onclick = () => basla(run.dunya, sonraki);
      requestAnimationFrame(() => ekran.querySelector('.ks-btn.ana').focus({ preventScroll: true }));
    }

    /* ---------- the menu: the worlds and their bölümler ---------- */
    const kayit = () => c.kayit?.() || {};
    const yildizOf = (dunya, bolum) => kayit().bolum?.[dunya.id + '/' + bolum.id]?.yildiz || 0;
    const yaprakOf = (dunya, bolum) => kayit().bolum?.[dunya.id + '/' + bolum.id]?.yaprak || 0;
    const hazirBolum = b => !!b.evreler?.length;
    function bolumAcik(dunya, i) {
      const b = dunya.bolumler[i];
      if (!hazirBolum(b)) return false;
      if (devAll()) return true;
      for (let k = i - 1; k >= 0; k--) if (hazirBolum(dunya.bolumler[k])) return yildizOf(dunya, dunya.bolumler[k]) > 0;
      return true;
    }
    function sonrakiBolum(dunya, bolum) {
      const i = dunya.bolumler.indexOf(bolum);
      for (let k = i + 1; k < dunya.bolumler.length; k++) if (bolumAcik(dunya, k)) return dunya.bolumler[k];
      return null;
    }
    function menu() {
      sus();
      durum = 'menu';
      run = null;
      aktif = null;
      parcalar = []; yazilar = [];
      fox.y = 0; fox.hava = false; fox.hasar = 0; fox.balonT = 0;
      hud.hidden = true; pano.hidden = true; ipucu.hidden = true;
      evreYazi.textContent = '';
      tepsi.className = 'ks-tepsi menu';
      tepsi.innerHTML = '<p class="ks-menu-ipucu">👆 Ekrana dokun: Tarçın zıplasın!</p>';
      ekran.hidden = false;
      ekran.className = 'ks-ekran menu';
      const istasyonlar = c.ada.istasyonlar;
      const dunyaOf = st => oyun.dunyalar.find(d => d.istasyon === st.id);
      const secili = oyun.dunyalar.find(d => c.acik?.(d)) || oyun.dunyalar[0];
      ekran.innerHTML = '<div class="ks-kart ks-menu"><p class="ks-ust">' + esc(c.ada.simge + ' ' + c.ada.ad) + '</p>' +
        '<h2 id="eng1-prompt" tabindex="-1">🦊 ' + esc(oyun.ad) + '</h2>' +
        '<p class="ks-giris">Tarçın’la kasabada koş! Engellerin üstünden zıpla, baloncukları topla ve yolda karşına çıkan herkese doğru sözü söyle.</p>' +
        '<div class="ks-dunyalar" role="tablist" aria-label="Dünyalar">' + istasyonlar.map(st => {
          const d = dunyaOf(st), acik = d && c.acik?.(d);
          return '<span class="ks-dunya' + (d === secili ? ' secili' : '') + (acik ? '' : ' kapali') + '">' + esc(st.simge + ' ' + st.ad) + (d ? acik ? '' : ' 🔒' : ' · Yakında') + '</span>';
        }).join('') + '</div>' +
        '<div class="ks-bolumler"></div><details class="ks-diger"><summary>Diğer bölümler</summary><div class="ks-bolumler"></div></details>' +
        '<p class="ks-not">👆 Dokun: zıpla (basılı tut: daha yükseğe) · havada yine dokun: atkınla süzül · aşağı kaydır ya da ↓: eğil · ↑ ↓</p></div>';
      const list = ekran.querySelector('.ks-bolumler');
      secili.bolumler.forEach((b, i) => {
        const acik = c.acik?.(secili) && bolumAcik(secili, i), y = yildizOf(secili, b);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ks-bolum' + (acik ? '' : hazirBolum(b) ? ' kilitli' : ' yakinda') + (y ? ' bitti' : '');
        btn.innerHTML = '<span class="ks-b-simge">' + esc(b.simge) + '</span><span class="ks-b-ad"><b>' + (i + 1 < 7 ? (i + 1) + '. ' : '') + esc(b.ad) + '</b><small>' +
          (acik ? (y ? '★'.repeat(y) + '☆'.repeat(3 - y) + ' · 🍂' + yaprakOf(secili, b) : 'Oyna ▶') : hazirBolum(b) ? '🔒 Öncekini bitir' : 'Yakında') + '</small></span>';
        btn.disabled = !acik;
        btn.onclick = () => { ses('tap'); basla(secili, b); };
        const hedef = hazirBolum(b) ? list : ekran.querySelector('.ks-diger .ks-bolumler');
        if (acik && !y && !list.querySelector('.onerilen')) {
          btn.classList.add('onerilen');
          btn.querySelector('small').textContent = 'Oyna ▶';
        }
        if (!acik && hazirBolum(b) && i > 0) btn.querySelector('small').textContent = secili.bolumler[i - 1].ad + ' bitince açılır';
        hedef.append(btn);
      });
      ekran.querySelector('.ks-diger').hidden = !ekran.querySelector('.ks-diger button');
      requestAnimationFrame(() => (list.querySelector('.onerilen') || list.querySelector('button:not(:disabled)') || ekran.querySelector('h2')).focus({ preventScroll: true }));
    }
    function basla(dunya, bolum) {
      sus();
      ekran.hidden = true; ekran.innerHTML = '';
      cocukGorseli();
      run = yeniDunya(dunya, bolum);
      parcalar = []; yazilar = [];
      fox.x = 0; fox.y = 0; fox.vy = 0; fox.vx = 0; fox.hava = false; fox.hasar = 0; fox.zipla = null; fox.sevinc = 0; fox.uzgun = 0; fox.balonT = 0;
      camX = -Math.min(viewW * 0.26, 190);
      boost = 0;
      run.acemi = !yildizOf(dunya, bolum);
      evreUret();
      kalpler();
      hud.querySelector('.ks-balonsay b').textContent = '0';
      yolSimgeleri();
      hud.hidden = false;
      requestAnimationFrame(olc);
      tepsiKos();
      durum = 'kos';
      ses('start', { gain: 0.7 });
      // until the child has a star in this bölüm: how to jump, and what to do the first time something new comes
      if (run.acemi) {
        ipucu.innerHTML = '👆 Zıplamak için ekrana dokun<small>Basılı tutarsan daha yükseğe zıplarsın.</small>';
        ipucu.hidden = false;
        run.ilkZiplaIpucu = true; run.ipucuSure = 4;
      }
      // the pictures of the stops, fetched ahead
      for (const w of run.words.values()) resim(KART(w.resim));
    }
    const hudTimer = setInterval(() => { if (run && durum === 'kos' && !document.hidden) ilerleme(); }, 200);

    fontHazir.then(() => { if (live.on) last = 0; });
    menu();
    raf = requestAnimationFrame(dongu);
    return () => {
      clearTimeout(dokunus?.timer);
      live.on = false;
      cancelAnimationFrame(raf);
      clearInterval(hudTimer);
      watch.disconnect();
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('visibilitychange', onHide);
      c.dialog?.removeEventListener('cancel', onCancel);
      sus();
    };
  }

  // the fox drawn on a small canvas (the round picture of the game on the etap path)
  function rozet(canvas) {
    const ctx = canvas.getContext('2d'), w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.save(); ctx.translate(w * 0.57, h * 0.8); ctx.scale(w / 122, w / 122);
    tilki(ctx, { t: 0.3, poz: 'mutlu', faz: 0 });
    ctx.restore();
  }
  return { ac, rozet };
})();
