// Mevsim Ağacı (Ada 11 · Mevsimler, 1. etap; the owner's pictures and plan, 2.1.2027: ingilizceoyunlar.md › OY-A11-MEVSIM): one garden, one tree. A season changes the tree, the sky and the
// ground; a verb (shine, blow, grow) happens beside the plain green tree, which belongs to no season. Everything but the trees and the land is drawn by code.
// What would be taken for another word is left out: no sun in summer (it is shine's), no wind in autumn (the leaves fall straight down), many small flowers in spring and one plant that grows in grow.
// A verb begins calm and then happens: a pale sun starts to shine, a still tree bends, bare soil sprouts: the child sees the deed, not the thing. blow's leaves are green: yellow ones are autumn's.
// Tanıtım: a word pressed → its season comes in .8 s, or its deed is done; its names stand until the next touch. Sınama: the same without the word, the child finds the written one; 🔊 says it.
// Right: 1.9 s (a verb 2.4, it is done once more); wrong: 2.3 s (grow 3 both times, until the flower is open), the pressed word's own scene and name, then the asked one again.
//   englishMevsim.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// Snow, leaves and wind do not stop while they are looked at, so they have a canvas and a loop of their own, as in hava.js: englishEfekt's effects are short.
// işaretsiz: ağaç sahnenin kendisidir, tek figür ya da eşya yok
const englishMevsim = (() => {
  const RESIM = n => 'assets/images/english/mevsim/' + n + '.webp?v=1';
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Ne görüyorsun? Kelimesini bul!', soyle: 'Ne görüyorsun? Kelimesini bul!' };
  const MEVSIM = ['spring', 'summer', 'autumn', 'winter'], GOKLU = [...MEVSIM, 'shine'], FIIL = ['shine', 'blow', 'grow'];
  const SES = { spring: 'birds', summer: 'yaz', autumn: 'hisirti', winter: 'kis', shine: 'parla', blow: 'ruzgar', grow: 'filiz' };

  // the two pictures, in their own pixels. x, ust, alt: what must be seen; ufuk: where the hills begin; cay: the near meadow's top. [x, y, scale]: the middle of a thing's foot. The sun's
  // place is measured (cizim.js gunesYeri). yan: a phone held sideways. The owner's yes to the draft, 2.1.2027
  const YER = {
    dik: { ad: 'dik', w: 1688, h: 3001, x: [160, 1528], ust: 620, alt: 2450, ufuk: 1735, cay: 1930, dolu: true, agac: [844, 2215, 1.5], filiz: [1290, 2395, .42] },
    yatay: { ad: 'yatay', w: 2800, h: 1575, x: [420, 2380], ust: 150, alt: 1400, ufuk: 850, cay: 1160, dolu: true, agac: [1400, 1232, .97], filiz: [2000, 1290, .33],
      yan: { agac: [1400, 1183, .95], filiz: [1960, 1185, .34] } }
  };
  // the air of each scene (mevsim.css .mv-gok has the same)
  const ORTU = { spring: [[169, 222, 245, 1], [253, 238, 243, 1]], summer: [[77, 184, 240, 1], [212, 241, 251, 1]], autumn: [[188, 217, 226, 1], [253, 240, 210, 1]], winter: [[169, 188, 203, 1], [230, 238, 244, 1]], shine: [[134, 208, 245, 1], [255, 243, 207, 1]] };
  const BAR = 62, GECIS = 800, AGAC = { w: 864, h: 892, kok: 850 };      // kok: where the roots end in the tree's picture

  /* ---------- drawn once: the sun, the plant, spring's flowers ---------- */
  const KON = 'stroke="#4a3018" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const yaprakSvg = (x, y, r, s, renk, damar, sinif) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ' ' + Math.abs(s) + ')"><g class="mv-yp ' + sinif + '"><path d="M0 0C22 -46 82 -54 124 -22C92 18 36 24 0 0Z" fill="' + renk + '" ' + KON + '/><path d="M14 -4Q60 -22 104 -20" fill="none" stroke="' + damar + '" stroke-width="4" stroke-linecap="round"/></g></g>';
  const SAP = 'd="M160 392C150 330 172 262 160 150" pathLength="100" fill="none" stroke-linecap="round"';
  const FILIZ = '<svg viewBox="0 0 320 460" aria-hidden="true"><g class="mv-toprak"><path d="M42 430C50 396 98 384 130 380C150 366 184 368 200 382C240 384 274 400 280 430C250 452 76 452 42 430Z" fill="#8a5a35" ' + KON + '/><path d="M78 412Q104 398 132 398M196 402Q226 402 246 416" stroke="#a97850" stroke-width="7" fill="none" stroke-linecap="round"/>' +
    '<g fill="#6b4325"><ellipse cx="110" cy="426" rx="9" ry="5"/><ellipse cx="206" cy="428" rx="11" ry="5"/><ellipse cx="160" cy="434" rx="7" ry="4"/></g></g><path class="mv-sap" ' + SAP + ' stroke="#4a3018" stroke-width="19"/><path class="mv-sap" ' + SAP + ' stroke="#6fae45" stroke-width="10"/>' +
    yaprakSvg(160, 318, -16, .95, '#86c456', '#5d9638', 'a') + yaprakSvg(162, 270, 20, -.85, '#7cba4d', '#5d9638', 'b') +
    '<g class="mv-bas"><g class="mv-cicek">' + [0, 60, 120, 180, 240, 300].map(a => '<g transform="rotate(' + a + ')"><path d="M0 -14C-34 -40 -30 -84 0 -92C30 -84 34 -40 0 -14Z" fill="#f28fb3" ' + KON + '/><path d="M0 -36V-66" stroke="#d96c95" stroke-width="4" stroke-linecap="round"/></g>').join('') + '<circle r="27" fill="#ffd25e" ' + KON + '/><circle cx="-7" cy="-8" r="7" fill="#fff0b8"/></g></g></svg>';
  // spring's small flowers on the near meadow, already open: [x, y] shares of the width and of the meadow between its top and the buttons (the wide picture has its path at the left: they stand right of it)
  const CICEK = [[.05, .5], [.13, .82], [.22, .66], [.3, .93], [.38, .8], [.62, .84], [.7, .6], [.78, .9], [.86, .7], [.95, .88], [.91, .45]];
  // (in the picture's px; a flower is 20 cm high where it stands)
  function cicekler({ M, S }) {
    const RENK = ['#ffffff', '#ffd9e6', '#fff0a8', '#e6dcff'];
    const { w: W, cay, alt: yer } = M;
    return CICEK.map(([x, y], i) => '<g transform="translate(' + ((M.ad === 'dik' ? x : .35 + .62 * x) * W).toFixed(1) + ' ' + (cay + (yer - cay) * y).toFixed(1) + ') scale(' + (S.metre(cay + (yer - cay) * y) * .2 / 26).toFixed(2) + ')"><path d="M0 0Q2 9 0 17" stroke="#5d8a35" stroke-width="2.6" fill="none"/>' +
      [0, 72, 144, 216, 288].map(a => '<ellipse cy="-5.6" rx="3.9" ry="5.2" transform="rotate(' + a + ')" fill="' + RENK[i % 4] + '" stroke="#7a5a48" stroke-width="1.1"/>').join('') + '<circle r="3.2" fill="#f5b93f" stroke="#7a5a48" stroke-width="1"/></g>').join('');
  }

  /* ---------- drawn at every frame → f(ctx, t: seconds since the word came) or null.
     All in the PICTURE's px; sizes in metres (cizim.js metre): m, a metre at the tree's foot (the owner, 2.1.2027: nothing by the screen) ---------- */
  const TUR = Math.PI * 2, yol = d => new Path2D(d), YAPRAK = yol('M-14 0Q0 -13 15 0Q0 13 -14 0Z'), DAMAR = yol('M-19 1Q0 -2 10 0'), AKCA = yol('M0 13L-3 5L-12 8L-9 1L-15 -5L-7 -5L-6 -12L0 -7L6 -12L7 -5L15 -5L9 1L12 8L3 5Z');
  const sinirla = v => Math.max(0, Math.min(1, v));
  function hareketli(k, { M, S, agac: A }) {
    const { w: W, h: H, cay, ufuk, alt: yer } = M, u = 3.3, alan = W * H / 3.2e6, m = S.metre(A.kok);
    const has = (a, b) => { let q = Math.imul(a + 1, 374761393) + Math.imul(b + 7, 668265263); q = Math.imul(q ^ q >>> 13, 1274126177); q = Math.imul(q ^ q >>> 16, 2246822519); return ((q ^ q >>> 15) >>> 0) / 4294967296; };
    const dizi = (n, f) => Array.from({ length: Math.round(n) }, (_, i) => f(i));
    if (k === 'spring') {
      const KEL = [['#f7a8c4', '#fff'], ['#8fc7f2', '#fff'], ['#ffd166', '#fff6d8']], tac = dizi(3, i => ({ p: i * 2.3, x: A.x + A.w * (-.3 + .3 * i), d: 6.9 }));
      // three butterflies, each on its own soft eight round the tree
      const kelebek = KEL.map(([r, b], i) => ({ r, b, x: A.x + A.w * [-.34, .36, .1][i], y: A.ust + A.h * [.72, .62, .86][i], a: A.w * [.17, .15, .2][i], f: i * 2.1, v: [.55, .48, .62][i] }));
      return (c, t) => {
        c.strokeStyle = '#d98aa6'; c.lineWidth = 1.4;
        for (const d of tac) {
          const n = Math.floor((t + d.p) / d.d), q = ((t + d.p) % d.d) / d.d, y = A.ust + A.h * (.45 + .5 * q), x = d.x + (has(n, 3) - .5) * 60 * u + Math.sin(q * 11 + n) * 16 * u;
          c.save(); c.globalAlpha = Math.min(1, q * 8, (1 - q) * 6); c.translate(x, y); c.rotate(Math.sin(q * 9) * .9); c.scale(m * .11 / 29, m * .08 / 29); c.fillStyle = '#ffd3e0'; c.fill(YAPRAK); c.stroke(YAPRAK); c.restore();
        }
        for (const e of kelebek) {
          const s = t * e.v + e.f, x = e.x + Math.sin(s) * e.a, y = e.y + Math.sin(s * 2) * e.a * .32 + Math.sin(t * 5 + e.f) * 2.5 * u, kan = .35 + .65 * Math.abs(Math.sin(t * 7 + e.f)), yon = Math.cos(s) < 0 ? -1 : 1;
          c.save(); c.globalAlpha = 1; c.translate(x, y); c.rotate(yon * .22); c.scale(m * .26 / 33, m * .26 / 33); c.lineWidth = 1.5; c.strokeStyle = '#5a3a28';
          for (const j of [-1, 1]) { c.save(); c.scale(j * kan, 1); c.fillStyle = e.r; c.beginPath(); c.ellipse(8, -5.5, 8.5, 6.8, -.55, 0, TUR); c.fill(); c.stroke(); c.beginPath(); c.ellipse(6, 5, 5.8, 5, .5, 0, TUR); c.fill(); c.stroke(); c.fillStyle = e.b; c.beginPath(); c.arc(9, -6, 2.4, 0, TUR); c.fill(); c.restore(); }
          c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -6); c.lineTo(0, 7); c.stroke(); c.lineWidth = 1.1; c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(-2, -11, -5, -12); c.moveTo(0, -6); c.quadraticCurveTo(2, -11, 5, -12); c.stroke(); c.restore();
        }
      };
    }
    if (k === 'summer') {      // warm motes over the grass; no sun
      const benek = dizi(8, i => ({ x: W * (.06 + .88 * ((i * .618 + .1) % 1)), y: ufuk + (yer - ufuk) * (.05 + .8 * has(i, 2)), q: m * (.026 + has(i, 4) * .022), f: has(i, 6) * TUR, v: .6 + has(i, 8) * .5 }));
      return (c, t) => { c.fillStyle = '#fffbd6'; for (const b of benek) { c.globalAlpha = .5 + .35 * Math.sin(t * 1.6 + b.f); c.beginPath(); c.arc(b.x + Math.sin(t * b.v * .6 + b.f) * 10 * u, b.y + Math.sin(t * b.v + b.f) * 12 * u, b.q, 0, TUR); c.fill(); } };
    }
    if (k === 'autumn') {      // straight down, swinging a little; where one lands it lies for a while
      const RENK = ['#f0a63a', '#e0672f', '#f6c650', '#c8452e'], yp = dizi(14, i => ({ i, d: 9.5 + has(i, 1) * 4, p: has(i, 2) * 12, c: RENK[i % 4], s: m * (.15 + has(i, 3) * .06) / 29, b: i % 3 ? AKCA : YAPRAK }));
      return (c, t) => {
        c.strokeStyle = '#7a3d1c';
        for (const l of yp) {
          const z = t + l.p, n = Math.floor(z / l.d), q = (z / l.d) % 1, dus = Math.min(1, q / .5), x0 = A.x + (has(l.i, n * 2) - .5) * A.w * .86, y0 = A.ust + A.h * (.35 + .25 * has(l.i, n + 40)), y1 = A.kok + (has(l.i, n + 90) - .35) * (yer - A.kok) * .9;
          const sal = Math.sin(dus * 10 + l.i) * (1 - dus * .6), x = x0 + sal * 15 * u, y = y0 + (y1 - y0) * dus;
          c.save(); c.globalAlpha = Math.min(1, q * 14, (1 - q) * 9); c.translate(x, y); c.rotate(l.i + sal * .7); const yk = 1 + (S.metre(y1) / m - 1) * dus; c.scale(l.s * yk, l.s * yk * (dus < 1 ? .7 + .3 * Math.cos(dus * 14 + l.i) : .62)); c.fillStyle = l.c; c.lineWidth = 1.9; c.fill(l.b); c.stroke(l.b); c.restore();
        }
      };
    }
    if (k === 'winter') {
      const kristal = new Path2D(), kol = yol('M0 0V-10M0 -4.2L-2.5 -6.3M0 -4.2L2.5 -6.3M0 -6.9L-1.9 -8.6M0 -6.9L1.9 -8.6'); for (let i = 0; i < 6; i++) kristal.addPath(kol, new DOMMatrix().rotate(i * 60));
      const tane = S.zerre(Math.round(125 * alan), { uzak: 2.3 }).map(z => ({ ...z, z: z.m > 210 ? 2 : 0, b: z.m * .033 + 2.2, v: z.m * .3 + 45, p: has(z.i, 3) * 60, s: has(z.i, 4) * TUR, g: z.m * .035 + 3, w: .5 + has(z.i, 6) * .6 }));
      return (c, t) => {
        c.fillStyle = c.strokeStyle = '#fff'; c.lineCap = 'round';
        for (const d of tane) {
          const son = d.son, P = (son + 30 * u) / d.v, q = (t + d.p) / P, n = Math.floor(q), y = (q - n) * P * d.v - 15 * u, x = (d.i * .618034 + n * .381966 + has(d.i, n) * .05) % 1 * W + Math.sin(t * d.w + d.s) * d.g * u;
          c.globalAlpha = d.o * sinirla((son - y) / (25 * u)); c.save(); c.translate(x, y);
          if (d.z === 2) { c.rotate(t * .4 * (d.i % 2 ? 1 : -1) + d.s); c.scale(d.b / 10, d.b / 10); c.lineWidth = 1.7; c.stroke(kristal); } else { c.beginPath(); c.arc(0, 0, d.b, 0, TUR); c.fill(); }
          c.restore();
        }
      };
    }
    if (k === 'shine') {      // the light falls on the leaves and the grass
      const yil = [[-.27, .22], [.1, .1], [.24, .42], [-.08, .46]].map(([x, y]) => [A.x + A.w * x, A.ust + A.h * y]).concat([[A.x - A.w * .32, A.kok + (yer - A.kok) * .35], [A.x + A.w * .42, A.kok + (yer - A.kok) * .2]]);
      return (c, t) => yil.forEach(([x, y], i) => {
        const o = sinirla((t - 1) * 2) * (.5 + .5 * Math.sin(t * 2.6 + i * 1.7)), r = m * .09 * (.5 + .5 * o); if (o < .03) return;
        c.globalAlpha = o; c.fillStyle = '#fff6c2'; c.strokeStyle = '#e8ab2e'; c.lineWidth = 2; c.beginPath();
        for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4, q = j % 2 ? r * .3 : r; c.lineTo(x + Math.sin(a) * q, y - Math.cos(a) * q); } c.closePath(); c.fill(); c.stroke();
      });
    }
    if (k === 'blow') {
      const u0 = A.ust + A.h * .04, u1 = A.kok - A.h * .12, esinti = dizi(5, i => {
        const L = m * 3 * (.85 + .15 * (i % 2)), a = m / 95;
        return { d: yol(`M0 0C${L * .25} ${-22 * a} ${L * .45} ${20 * a} ${L * .72} 0C${L * .9} ${-14 * a} ${L * 1.02} ${-44 * a} ${L * .9} ${-50 * a}C${L * .8} ${-54 * a} ${L * .78} ${-34 * a} ${L * .88} ${-32 * a}`), L: L * 1.33, x: A.x - A.w * .75 + A.w * [0, .62, .12, .7, .3][i], y: u0 + (u1 - u0) * [.08, .3, .5, .72, .95][i], p: [0, .45, .2, .65, .85][i] };
      });
      const yaprak = dizi(6, i => ({ y: u0 + (u1 - u0) * ((i * .382 + .12) % 1), v: m * 2.4 * (.85 + has(i, 1) * .4), p: has(i, 2) * 3, s: m * (.13 + has(i, 3) * .05) / 29, c: ['#8cc65a', '#6fae45', '#a3d46e'][i % 3], f: has(i, 4) * TUR })), ot = dizi(18, i => ({ x: W * ((i * .618 + .05) % 1), y: cay + 14 * u + (yer - cay) * has(i, 5) * .9 })).map(o => ({ ...o, q: S.metre(o.y) * .15 })), CIZGI = 'rgb(' + S.cizgi.renk.join(', ') + ')';
      return (c, t) => {
        const g = sinirla((t - .45) * 2); c.lineCap = 'round'; c.globalAlpha = 1; c.strokeStyle = CIZGI;
        for (const o of ot) {
          c.lineWidth = o.q * .06;
          const b = g * (.7 + (Math.sin(t * 5 - o.x / (90 * u)) * .5 + .5) * .7); c.beginPath();
          for (const [m, y] of [[0, 1], [o.q * .24, .72], [-o.q * .24, 1.15]]) { c.moveTo(o.x + m, o.y); c.quadraticCurveTo(o.x + m + o.q * .15, o.y - o.q * .7 * y, o.x + m + o.q * 1.2 * b, o.y - o.q * y * (1.15 - b * .4)); }
          c.stroke();
        }
        if (t < .45) return;
        for (const e of esinti) {
          const q = ((t - .45) / 2.1 + 1 - e.p) % 1, bas = Math.min(1, q / .6), son = Math.max(0, (q - .42) / .58), o = Math.min(1, (1 - q) * 5, q * 12); if (bas <= son || t - .45 < e.p * .9) continue;
          c.save(); c.translate(e.x + q * 40 * u, e.y); c.setLineDash([(bas - son) * e.L, e.L * 3]); c.lineDashOffset = -son * e.L;
          c.globalAlpha = o * .45; c.strokeStyle = '#4f8fb8'; c.lineWidth = m * .045; c.stroke(e.d); c.globalAlpha = o; c.strokeStyle = '#fff'; c.lineWidth = m * .028; c.stroke(e.d); c.restore();
        }
        c.strokeStyle = '#3f5a26'; const bas = A.x - A.w * .1, yolu = W + 50 * u - bas;      // torn off the tree, they fly away to the right
        for (const l of yaprak) {
          const z = (t - .45) * l.v - l.p * l.v * .4; if (z < 0) continue; const y = z % yolu; c.save(); c.globalAlpha = Math.min(1, y / (50 * u)); c.translate(bas + y, l.y + Math.sin(t * 2.6 + l.f) * 16 * u); c.rotate(t * 3.4 + l.f); c.scale(l.s, l.s * (.6 + .4 * Math.cos(t * 4 + l.f)));
          c.fillStyle = l.c; c.lineWidth = 2; c.fill(YAPRAK); c.stroke(YAPRAK); c.lineWidth = 1.5; c.stroke(DAMAR); c.restore();
        }
      };
    }
    return null;
  }

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const z = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(z); return z; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), SIRA = c.kelimeler.map(k => k[0]), N = SIRA.length;
    const olcer = document.createElement('canvas').getContext('2d'), en = x => { olcer.font = '700 100px "Baloo 2", Nunito, sans-serif'; return olcer.measureText(x).width / 100; };
    // the sınama's buttons are mixed once (the seasons are in an order); on a phone they stand 3 + 4, so the two rows are kept about as wide as each other: the letters stay as big
    const toplam = l => l.reduce((a, k) => a + en(k), 0); let KELIME = SIRA;
    if (asama === 2) for (let i = 0; i < 60; i++) { KELIME = mix(SIRA); const p = toplam(KELIME.slice(0, 3)) / toplam(KELIME); if (p > .45 && p < .555 && KELIME.join() !== SIRA.join()) break; }
    c.stage.innerHTML = '<div data-malzeme="ahsap" data-hareket="canli" class="ev mv yeni-gorunus asama-' + asama + '" lang="tr"><div class="ev-sahne" data-bekle><div class="ev-oda"></div><div class="mv-katlar"></div><i class="mv-golge" aria-hidden="true"></i>' +
      '<div class="mv-agac">' + ['notr', ...MEVSIM].map(k => '<img data-a="' + k + '" alt="" draggable="false"' + (k === 'notr' ? ' class="var"' : '') + '>').join('') + '</div><div class="mv-filiz">' + FILIZ + '</div><canvas class="mv-tuval" aria-hidden="true"></canvas><canvas class="mv-kutlu" aria-hidden="true"></canvas>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye dokun.' : 'Kelimesini bul.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + esc(k) + '</button>').join('') + '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const sahne = $('.ev-sahne'), alt = $('.ev-alt'), ad = $('.ev-ad'), ileri = $('.rk-ileri'), kutlu = $('.mv-kutlu'), bar = englishUstBar.kur(root, N), katlar = $('.mv-katlar'), golge = $('.mv-golge'), agac = $('.mv-agac'), filiz = $('.mv-filiz'), tuval = $('.mv-tuval'), cx = tuval.getContext('2d');
    const dugme = Object.fromEntries([...root.querySelectorAll('.ev-dugme')].map(b => [b.dataset.k, b])), birak = englishEfekt.kimlik(root);
    bar.biten(0);

    /* ---------- the window ---------- */
    let resmi = null, geo = null, tur = '', olan = '', isim = '', no = 0, kat = null, cizen = null, bas = 0, istek = 0; const gidenler = new Set();
    const yukle = n => { const i = new Image(); i.src = RESIM(n); return i.decode().then(() => i, () => i); };
    const agaclar = () => agac.querySelectorAll('img:not([src])').forEach(i => { i.src = RESIM('agac-' + i.dataset.a); });
    const resimle = M => { if (tur === M.ad) return null; tur = M.ad; $('.ev-oda').style.backgroundImage = 'url("' + RESIM('mevsim-' + tur) + '")';
      const n = agac.firstChild; n.src = RESIM('agac-notr');
      const ilk = Promise.all([yukle('mevsim-' + tur).then(i => { if (live.on && i.naturalWidth) resmi = i; if (live.on && i.naturalWidth) englishKarakter.golge.temas(golge, englishKarakter.golge.zemin(i, M.agac[0], M.agac[1])); }), n.decode().catch(() => {})]);
      ilk.then(() => { if (live.on) { agaclar(); ['kara-', 'kar-'].forEach(k => yukle(k + tur)); } }); return ilk; };
    const dikMi = (W, H) => W < 900 && W < H;
    function dugmeleriDiz(W, H) {
      const d = englishSahne.altOlcu(KELIME.map(en), { W, H, kimlik: true, tv: document.documentElement.classList.contains('tv'), satir: dikMi(W, H) ? [3, 4] : undefined });
      for (const [k, v] of Object.entries({ '--ev-bh': d.bh + 'px', '--ev-gap': d.araY + 'px ' + d.ara + 'px', '--mv-yazi': d.px.toFixed(1) + 'px', '--mv-pay': (d.pay - 4) / 2 + 'px', '--mv-en': Math.ceil(d.gen) + 2 + 'px' })) root.style.setProperty(k, v);
      return alt.offsetHeight;
    }
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const M = YER[W / H < 1.15 ? 'dik' : 'yatay'], alcak = H < englishUstBar.ALCAK && W > H, d = englishSahne.dugmeler(root, { W, H }), G = d ? d.G : dugmeleriDiz(W, H), y = englishSahne.yer(M, W, H, G, 58, d ? d.yan : 0), P = { ...M, ...(alcak ? M.yan : {}) };
      resimle(M); kutu($('.ev-oda'), y.ox, y.oy, y.sw, y.sh); englishSahne.isaret(sahne, M, y);
      const X = x => y.ox + x * y.s, Y = v => y.oy + v * y.s, [ax, ay, as] = P.agac, w = AGAC.w * as * y.s, h = AGAC.h * as * y.s, A = { x: X(ax), ust: Y(ay) - h, w, h, kok: Y(ay) - h + AGAC.kok * as * y.s };
      kutu(agac, A.x - w / 2, A.ust, w, h); kutu(golge, A.x - w * .27, A.kok - h * .062, w * .54, h * .075);
      const [fx, fy, fs] = P.filiz, fw = 640 * fs * y.s, fh = 920 * fs * y.s; kutu(filiz, X(fx) - fw / 2, Y(fy) - fh, fw, fh);
      // the word: between the bar and the tree; where there is no room (a low window), at the tree's right
      const px = alcak ? 30 : W >= 600 ? 50 : Math.min(38, W * .095), boy = px * 1.1, yan = alcak || A.ust - BAR < boy + 6; root.style.setProperty('--mv-ad', px.toFixed(1) + 'px');
      const adY = yan ? Math.max(BAR + 8, A.ust + h * .03) : BAR + (A.ust - BAR - boy) * .58;
      // res: the tree in the picture's own px, for all that is drawn
      const res = { x: ax, ust: ay - AGAC.h * as, w: AGAC.w * as, h: AGAC.h * as, kok: ay - (AGAC.h - AGAC.kok) * as };
      const on = Math.max(M.cay + 40, Math.min(M.alt, (H - G - 6 - y.oy) / y.s));      // the meadow that is seen ends at the buttons
      geo = { ...y, W, H, M: { ...M, alt: on }, yan, adY, adAlt: adY + boy, agac: A, res, ufuk: Y(M.ufuk), kenar: d ? d.yan : 0 };
      const o = Math.min(devicePixelRatio || 1, W * H > 700000 ? 1.5 : 2); tuval.width = Math.round(W * o); tuval.height = Math.round(H * o); cx.setTransform(o * y.s, 0, 0, o * y.s, o * y.ox, o * y.oy);
      if (olan) { katla(olan, true); cizen = hareketli(olan, { M, S: cizimi(olan), agac: res }); } adYeri();
    }
    // the scene read from its picture (cizim.js), in a season's own air
    const cizimi = k => englishCizim.sahne(resmi, { ...geo.M, alt: geo.M.h }, { ortu: ORTU[k], olcek: geo.s * Math.min(devicePixelRatio || 1, 2) });
    /** The sun of shine: the picture's own place for it, beside the tree's crown or over it; never behind the word. */
    function gunesi() {
      const { M, res: A, yan, adAlt } = geo, ry = A.h * .36, my = A.ust + ry;
      const engel = x => { const q = (x - A.x) / (A.w * .5); return yan && q > .5 ? 0 : Math.abs(q) < 1 ? my - ry * Math.sqrt(1 - q * q) : M.h; };
      return cizimi('shine').gunes({ ...geo, ust: yan ? BAR : adAlt, engel }, { guc: 1.15 });
    }
    function adYeri() {
      const { W, yan, adY, agac: A, kenar } = geo; ad.classList.remove('iki'); let x = (W - ad.offsetWidth) / 2;
      if (yan) { const l = A.x + A.w * .42, r = W - 10 - kenar; ad.classList.toggle('iki', ad.offsetWidth > r - l); x = Math.min(r - ad.offsetWidth, l + (r - l - ad.offsetWidth) / 2); }
      ad.style.left = Math.max(10, x) + 'px'; ad.style.top = adY + 'px';
    }
    const yazma = () => { isim = ''; ad.classList.remove('var'); };
    function yaz(k) { yazma(); isim = k; ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k]; adYeri(); void ad.offsetWidth; ad.classList.add('var'); }

    /* ---------- a word's scene ---------- */
    // the sky and the land of a season (and of shine) over the plain picture: the coming one fades in, the going one out
    function katla(k, hemen) {
      const git = (e, hemen) => { clearTimeout(e.z); const sil = () => { gidenler.delete(e); e.remove(); }; if (hemen) return sil(); gidenler.add(e); e.classList.remove('gorunur'); e.z = setTimeout(sil, GECIS + 40); };
      if (hemen) [...gidenler].forEach(e => git(e, true)); else [...gidenler].slice(0, -1).forEach(e => git(e, true));
      if (kat) { git(kat, hemen); kat = null; }
      if (!GOKLU.includes(k)) return;
      const { s, ox, oy, sw, sh, M, W, H, ufuk } = geo, e = document.createElement('div'), yeri = ox + 'px ' + oy + 'px / ' + sw + 'px ' + sh + 'px no-repeat', kara = RESIM('kara-' + M.ad);
      e.className = 'mv-kat'; e.dataset.mod = k;
      e.innerHTML = '<div class="mv-gok" style="height:' + Math.ceil(ufuk + 30) + 'px"></div><div class="mv-arka"></div><div class="mv-kara" style="background:url(\'' + (k === 'winter' ? RESIM('kar-' + M.ad) : kara) + '\') ' + yeri + '"></div><div class="mv-cayir" style="-webkit-mask:url(\'' + kara + '\') ' + yeri + ';mask:url(\'' + kara + '\') ' + yeri + '"></div>' +
        (k === 'spring' ? '<svg class="mv-cicekler" viewBox="' + [-ox / s, -oy / s, W / s, H / s].join(' ') + '" aria-hidden="true">' + cicekler({ M, S: cizimi(k) }) + '</svg>' : '') + '<div class="mv-on"></div>';
      if (k === 'shine') { const S = cizimi(k), g = gunesi(); g.arka.forEach(i => S.koy(e.querySelector('.mv-arka'), i, geo)); g.on.forEach(i => S.koy(e.querySelector('.mv-on'), i, geo)); }
      kat = e; if (hemen) e.style.transition = 'none'; katlar.append(e); void e.offsetWidth; e.classList.add('gorunur'); if (hemen) { void e.offsetWidth; e.style.transition = ''; }
    }
    const dongu = simdi => { istek = 0; if (!live.on) return; cx.globalAlpha = 1; cx.clearRect(0, 0, geo.M.w, geo.M.h); if (!cizen) return; cizen(cx, Math.max(0, simdi - bas) / 1000); istek = requestAnimationFrame(dongu); };
    /** The scene of a word. bastan: a verb that is on the scene already is done once more. */
    function goster(k, bastan) {
      no++; if (k === olan && !(bastan && FIIL.includes(k))) return;
      const yeni = k !== olan; olan = k; root.classList.remove('shine', 'blow', 'grow'); void root.offsetWidth;
      if (yeni) { agaclar(); katla(k); agac.querySelectorAll('img').forEach(i => i.classList.toggle('var', i.dataset.a === (MEVSIM.includes(k) ? k : 'notr'))); }
      if (FIIL.includes(k)) root.classList.add(k);
      root.dataset.sahne = k; cizen = hareketli(k, { M: geo.M, S: cizimi(k), agac: geo.res }); bas = performance.now(); if (!istek) istek = requestAnimationFrame(dongu);
      tuval.classList.remove('gel'); void tuval.offsetWidth; tuval.classList.add('gel');
    }
    /** A word's scene with its names, its own sound, then the word said. sessiz: no sound (the right answer has one). */
    function anlat(k, sessiz) { goster(k, true); const bu = no; yaz(k); if (!sessiz) cue(SES[k], { gain: .8 }); later(() => { if (bu === no) say(k); }, sessiz ? 380 : 550); }

    const ro = new ResizeObserver(yerlestir); ro.observe(root);
    const ilk = resimle(YER[root.clientWidth / root.clientHeight < 1.15 ? 'dik' : 'yatay']); yerlestir();
    const yazi = englishSahne.YAZI(); yazi.then(() => { if (live.on) yerlestir(); });
    if (typeof ingilizceSes !== 'undefined') ingilizceSes.hazirla?.(KELIME);
    englishSahne.hazir(sahne, [ilk, yazi]);
    const kutla = () => { cue('island', { gain: .7 }); englishEfekt.oynat(kutlu, 'kutlama'); };
    function stop() { if (!live.on) return; live.on = false; sus(); ro.disconnect(); cancelAnimationFrame(istek); live.timers.forEach(clearTimeout); gidenler.forEach(e => clearTimeout(e.z)); birak(); englishEfekt.temizle(kutlu); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      englishSahne.basma(dugme, k => {
        sus(); for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        anlat(k);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, 2600);
      });
      englishUstBar.ucur(root); return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(KELIME);
    let soru = -1, yanlis = 0, kilit = true;
    const kapa = () => { kilit = true; root.classList.add('kilitli'); delete root.dataset.soru; };
    const sor = () => { const k = sorular[soru]; yazma(); goster(k); later(() => { kilit = false; root.classList.remove('kilitli'); root.dataset.soru = k; }, 450); };
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); goster(sorular[soru], true); say(sorular[soru]); } };
    function sonraki() { soru++; yanlis = 0; for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu'); bar.soru(Math.min(soru, N - 1)); sor(); }
    englishSahne.basma(dugme, k => {
      if (kilit) return;
      const b = dugme[k], dogru = sorular[soru], ilkDeneme = !yanlis && soru < N;
      kapa(); sus(); if (ilkDeneme) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        cue('correct'); b.classList.remove('ipucu'); b.classList.add('dogru'); anlat(k, true);
        later(soru === sorular.length - 1 ? bitir : sonraki, k === 'grow' ? 3000 : FIIL.includes(k) ? 2400 : 1900);
      } else {
        cue('wrong'); yanlis++; b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis'); dugme[dogru].classList.remove('ipucu'); anlat(k, true);
        later(() => { b.classList.remove('yanlis'); if (yanlis >= 2) dugme[dogru].classList.add('ipucu'); sor(); }, k === 'grow' ? 3000 : 2300);
      }
    }, () => { if (!kilit) cue('tap'); });
    function bitir() {
      root.classList.remove('kilitli'); root.classList.add('bitti'); bar.biten(N); yazma(); goster('spring'); kutla();
      ileri.hidden = false; ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 400); } });
    return stop;
  }

  // the etap's round picture: one tree, a quarter of it in each season
  const rozet = () => '<span class="en-renk mv-rozet"><img src="' + RESIM('rozet') + '" alt=""></span>';
  /** The garden into the device while the child looks at the path (koy.js: this etap is the next one). */
  const hazirla = () => { ['mevsim-' + (innerWidth / innerHeight < 1.15 ? 'dik' : 'yatay'), 'agac-notr'].forEach(n => { new Image().src = RESIM(n); }); };
  return { oyna, rozet, hazirla };
})();
englishOyunlar.motor('mevsim', englishMevsim);
