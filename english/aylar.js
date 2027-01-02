// Aylar (Ada 9 · Aylar, 1. and 2. etap; the owner, 27.12.2026: ingilizceoyunlar.md › OY-A9-AYLAR): January–June and July–December. Year is written over the film
// (a line as wide as the film), month under its middle tile (a line as wide as one): said when pressed, never asked, no buttons of their own (the owner: eight buttons were too many).
// Saat's room: behind its window's panes the same tree in every month, on the wall the month's picture, its name over it, and a film strip of the twelve months (1–12, Jan …): the month that is spoken of in the
// middle, the one before and the one after beside it; it lies under the picture on an upright screen, stands at the right on a wide one.
// Nothing jumps from a season to the next: the light of the house (how bright, how warm, how steep the sun's beam), the view, the frames' colour and what is in the air
// go over from a month to the other together. The wall keeps its paint: only the light on it changes (the owner).
//   a month   the room and the film go to it, its tile glows        month   the etap's months glow one after another        year   all twelve in the big frame at once, the film and the light go through a whole year
// - asama 1 (tanıtım): six word buttons; the film or its word: year, its middle tile or its word: month; the name comes up, the word is said. All six tried: Atla » is Next Stage ▶, and year comes once by itself if nobody pressed it.
// - asama 2 (sınama): a card and Başla ▶, then 6 questions in a mixed order: the tile and the sign show ?, the child finds the written word; it is not said by itself, 🔊 says it.
//   Right: the name, the word. Wrong: the button shakes, ITS month and name, then the asked one again; after two wrong the right button glows.
//   A word missed at its first try is asked once more at the end (not saved).
//   englishAylar.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()        englishAylar.rozet(grup): the etap's picture on the path (HTML)
const englishAylar = (() => {
  const RESIM = n => 'assets/images/english/aylar/' + n + '.webp?v=2', ODA_RESMI = t => 'assets/images/english/saat/oda-' + t + '.webp?v=1';
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Parlayan aya bak, doğru kelimeyi bul.', soyle: 'Parlayan aya bak, doğru kelimeyi bul.' };
  const AY = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  // the buttons, 3 + 3 (one row on a wide screen): each row about as wide as the other, so the lettering is as large as it can be
  const SIRA = [[['January', 'March', 'May'], ['February', 'April', 'June']], [['September', 'July', 'October'], ['November', 'August', 'December']]];
  const TEK = 1700, TUR = 11000, GEC = 2600, KAYMA = 1300;      // month: how long each month glows; year: how long a year takes; how long the light takes from a month to the next; the film (ms). Slow (the owner: it went by too fast)
  const SOZ = k => k === 'month' ? 700 : 800, BEKLE = 3600;      // when the word is said; how long a month stands before what comes next

  /* ---------- the months ---------- */
  // a month's frame and its dark tone: from ice to green, sun, leaves and back
  const TON = [['#6f9fc8', '#2f5f8a'], ['#7db4c4', '#2c6a7c'], ['#8cc3a0', '#2f7350'], ['#7dbb62', '#3f7a2c'], ['#a9c552', '#5c7420'], ['#e6c94a', '#946200'], ['#f2b632', '#8a5a08'], ['#e39f3a', '#8a4f10'], ['#cf9a45', '#7c5218'], ['#dd7a34', '#96430f'], ['#a9795a', '#6a4128'], ['#8fb0cc', '#3b6286']];
  // Ocak – Haziran, the pilot of the new look: March and April stood in the green of the right answer (OKLCH hue 128–166); March is turquoise, April a yellower leaf, May a bright yellow-green (its film lighter too: the third value), the other half of the year as it was
  const TON_YENI = [['#6e9ec7', '#2a5982'], ['#7eb5c5', '#1f5e70'], ['#79c4bb', '#0a625e'], ['#a4c745', '#516800'], ['#d7db29', '#626204', '44%'], ['#f3c443', '#8c5007'], ...TON.slice(6)];
  // the light of the house: near the window, far from it (both multiplied on the wall), the sunbeam's colour, its strength, how steep the sun stands
  const ISIK = [['#dbe4f0', '#bccae0', '#eaf2ff', .22, .25], ['#eaedf0', '#cdd4de', '#fff1d2', .5, .3], ['#f8f6ec', '#d9dacd', '#fff6d6', .55, .45], ['#dde4e4', '#c8d2d3', '#f3fbff', .16, .5], ['#fdf6ea', '#e6dac9', '#fff2d4', .75, .55], ['#fdf7e8', '#ecdfc4', '#fff5c8', .92, .62],
    ['#fdf6e2', '#f0dfba', '#fff0ae', 1, .7], ['#fbeed2', '#ecd2a6', '#ffe19a', .98, .55], ['#fbeed6', '#e2c9a2', '#ffd592', .7, .45], ['#f8e2c6', '#d3b08c', '#ffb873', .7, .32], ['#cfcdcb', '#b0adac', '#e6ebee', .1, .3], ['#dfe5ef', '#c3cde0', '#e6eeff', .2, .22]];
  // what is in the air: [kind, how many on a phone, colours, how many of them behind the panes]
  const HAVA = [['kar', 52, ['#fff'], 26], ['damla', 15, ['#8fc3e0'], 8], ['cicek', 14, ['#fff', '#f7d5e4', '#fff6d8'], 0], ['yagmur', 34, ['#5f97b8'], 22], ['petal', 24, ['#f59dbd', '#ffc9db', '#fff0f5'], 8], ['isik', 20, ['#ffe98a', '#fff3b0'], 0],
    ['isik', 26, ['#fff0a0', '#ffe070'], 0], ['toz', 34, ['#e0a336', '#f3c65c'], 0], ['yaprak', 9, ['#d8a92e', '#b0a83a'], 3], ['yaprak', 24, ['#e27a2c', '#c9501f', '#eaa933'], 8], ['yagmur', 50, ['#6d8592'], 30], ['kar', 22, ['#fff'], 12]];
  const ayir = r => [1, 3, 5].map(i => parseInt(r.slice(i, i + 2), 16)), rgba = (v, a) => 'rgba(' + v.map(Math.round).join() + ',' + a.toFixed(3) + ')';
  // a month's light as twelve numbers, to go from one to the next
  const SAYI = ISIK.map(l => [...ayir(l[0]), ...ayir(l[1]), ...ayir(l[2]), l[3], l[4]]);
  const sikis = t => Math.max(0, Math.min(1, t)), yumusak = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
  const rast = (a, b) => a + Math.random() * (b - a), hangi = l => l[Math.floor(Math.random() * l.length)];

  // Saat's two rooms, in the picture's pixels: the box round the window's panes, the panes, the right edge of its frame
  const ODA = {
    dik: { w: 1125, h: 2000, cam: [0, 312, 248, 769], sag: 340, panes: [[0, 312, 80, 487], [99, 312, 248, 487], [0, 505, 80, 676], [99, 505, 248, 676], [0, 712, 75, 888], [94, 712, 247, 888], [0, 906, 75, 1081], [94, 906, 247, 1081]] },
    yatay: { w: 2900, h: 1333, cam: [0, 208, 167, 512], sag: 245, panes: [[0, 208, 54, 325], [66, 208, 167, 325], [0, 336, 54, 450], [66, 336, 167, 450], [0, 473, 51, 592], [62, 473, 166, 592], [0, 603, 51, 720], [62, 603, 166, 720]] }
  };
  const ORAN = 438 / 380, KAY = .42;      // KAY: which part of the wide view stands behind the narrow window (its left edge, of the width)
  const camCiz = tur => {
    const M = ODA[tur], [x, y, w, h] = M.cam, g = h * ORAN;
    const res = n => '<image class="mvs-cam" data-n="' + n + '" x="' + (x - g * KAY).toFixed(1) + '" y="' + y + '" width="' + g.toFixed(1) + '" height="' + h + '" preserveAspectRatio="none"/>';
    return '<svg viewBox="0 0 ' + M.w + ' ' + M.h + '" aria-hidden="true"><clipPath id="mvs-c">' + M.panes.map(([a, b, c, d]) => '<rect x="' + a + '" y="' + b + '" width="' + (c - a) + '" height="' + (d - b) + '"/>').join('') + '</clipPath><g clip-path="url(#mvs-c)">' + res(0) + res(1) +
      '<path d="M' + x + ' ' + (y + h * .5) + 'L' + (x + w) + ' ' + (y + h * .1) + 'V' + (y + h * .24) + 'L' + x + ' ' + (y + h * .64) + 'z" fill="#fff" opacity=".2"/></g></svg>';
  };

  /* ---------- what flies: each drawn once, small, then only stamped ---------- */
  const damga = new Map();
  function resmi(tur, renk) {
    const ad = tur + renk; if (damga.has(ad)) return damga.get(ad);
    const c = document.createElement('canvas'), B = c.width = c.height = 72, x = c.getContext('2d'); x.translate(B / 2, B / 2);
    const yol = (d, dolgu, ken, kal) => { const p = new Path2D(d); if (dolgu) { x.fillStyle = dolgu; x.fill(p); } if (ken) { x.strokeStyle = ken; x.lineWidth = kal; x.lineCap = 'round'; x.stroke(p); } };
    const top = l => { const g = x.createRadialGradient(0, 0, 0, 0, 0, B / 2); l.forEach(([n, r]) => g.addColorStop(n, r)); x.fillStyle = g; x.fillRect(-B / 2, -B / 2, B, B); };
    const v = ayir(renk.length === 4 ? '#ffffff' : renk);
    if (tur === 'kar') top([[0, '#fff'], [.42, '#fffffff2'], [.62, '#dfeaf6c0'], [.8, '#8fb0d040'], [1, '#8fb0d000']]);
    else if (tur === 'isik') top([[0, rgba(v, .95)], [.3, rgba(v, .6)], [.65, rgba(v, .16)], [1, rgba(v, 0)]]);
    else if (tur === 'toz') top([[0, rgba(v, 1)], [.35, rgba(v, .85)], [.7, rgba(v, .18)], [1, rgba(v, 0)]]);
    else if (tur === 'damla') {
      const g = x.createLinearGradient(-9, 0, 10, 8); g.addColorStop(0, '#f4fbff'); g.addColorStop(.45, rgba(v, .8)); g.addColorStop(1, '#4f8fb5');
      yol('M0-27C3-14 12-2 12 9A12 12 0 0 1-12 9C-12-2-3-14 0-27z', g, '#4f8fb588', 1.5); yol('M-6 8q0 6 5 8', null, '#fff', 3);
    } else if (tur === 'cicek') {
      for (let i = 0; i < 5; i++) { x.rotate(Math.PI * 2 / 5); const g = x.createLinearGradient(0, 0, 0, -28); g.addColorStop(0, '#f0c4d4'); g.addColorStop(.5, rgba(v, 1)); yol('M0-3C-14-12-12-29 0-26C12-29 14-12 0-3z', g, '#c98fa588', 1.4); }
      yol('M6 0A6 6 0 1 1-6 0A6 6 0 1 1 6 0z', '#f0bf3a', '#b98516', 1);
    } else if (tur === 'petal') {
      const g = x.createLinearGradient(0, 26, 0, -26); g.addColorStop(0, '#e8799f'); g.addColorStop(.45, rgba(v, 1)); g.addColorStop(1, '#fff3f7');
      yol('M0 26C-20 12-20-16-5-25Q0-19 5-25C20-16 20 12 0 26z', g, '#c9688a77', 1.2); yol('M0 22Q-3 2-1-14', null, '#d9809f55', 1.2);
    } else if (tur === 'yaprak') {
      const g = x.createLinearGradient(-14, -20, 16, 20); g.addColorStop(0, '#f6cf62'); g.addColorStop(.4, rgba(v, 1)); g.addColorStop(1, rgba(v.map(n => n * .68), 1));
      yol('M0-31C5-22 15-20 16-8C20 2 12 14 0 22C-12 14-20 2-16-8C-15-20-5-22 0-31z', g, '#7a3f1a99', 1.4); yol('M0-24V34M0-12L9-17M0-12L-9-17M0-1L12-8M0-1L-12-8M0 10L9 4M0 10L-9 4', null, '#7a3f1aaa', 1.5);
    }
    damga.set(ad, c); return c;
  }
  // half its size (px), how fast it falls (px a second), how far the wind takes it
  const HUY = { kar: [6, 44, 1], damla: [10, 190, 0], cicek: [11, 34, .9], yagmur: [0, 760, .15], petal: [12, 42, 1.3], isik: [13, -9, .35], toz: [5, -5, .6], yaprak: [15, 58, 1.7] };

  function oyna(c) {
    const live = { on: true, timers: [], raf: 0 };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = { month: 'ay', year: 'yıl', ...Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])) }, KELIME = c.kelimeler.map(k => k[0]).filter(k => AY.includes(k)), N = KELIME.length;
    const aylar = KELIME.map(k => AY.indexOf(k)).filter(i => i >= 0).sort((a, b) => a - b), ILK = aylar[0], yeni = !ILK, ton = yeni ? TON_YENI : TON;      // this etap's months (0–11); the new look: the first etap alone (KARARLAR B10)
    // a sınama's buttons are mixed once, a row in itself: in the order of the year the third tile would be the third button
    const sira = asama === 2 ? mix(SIRA[ILK ? 1 : 0].map(mix)) : SIRA[ILK ? 1 : 0];
    c.stage.innerHTML = '<div class="ev mvs asama-' + asama + (yeni ? ' yeni-gorunus' : '') + '" lang="tr"><div class="ev-sahne"><div class="mvs-oda"></div><canvas class="mvs-los" aria-hidden="true"></canvas><div class="mvs-pencere"></div><canvas class="mvs-huzme" aria-hidden="true"></canvas><canvas class="mvs-hava" aria-hidden="true"></canvas>' +
      '<p class="mvs-ad" aria-live="polite"><span><b lang="en"></b><i></i></span></p><div class="mvs-resim"><img alt="" draggable="false"><img alt="" draggable="false"><div class="mvs-dort">' + AY.map((_, i) => '<img src="' + RESIM('ay-' + (i + 1)) + '" alt="" draggable="false">').join('') + '</div></div>' +
      '<div class="mvs-pano"><i class="mvs-delik"></i><i class="mvs-delik son"></i>' + AY.map((a, i) => '<div class="mvs-kutu' + (aylar.includes(i) ? '' : ' uzak') + '" data-ay="' + i + '" style="--c:' + ton[i][0] + '"><img src="' + RESIM('ay-' + (i + 1)) + '" alt="" draggable="false"><b>' + (i + 1) + '</b><u lang="en">' + a.slice(0, 3) + '</u></div>').join('') + '</div>' + '<button type="button" class="mvs-soz yil" data-soz="year"><span><b lang="en">year</b> · yıl</span></button>' + '<button type="button" class="mvs-soz ay" data-soz="month"><span><b lang="en">month</b> · ay</span></button>' + '</div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye dokun.' : GOREV.yazi) + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + sira.map(s => '<div class="mvs-sira">' + s.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + k + '</button>').join('') + '</div>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)], { kutu } = englishSahne;
    const alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla'), ad = $('.mvs-ad'), oda = $('.mvs-oda'), pencere = $('.mvs-pencere'), resim = $('.mvs-resim'), pano = $('.mvs-pano'), kutular = $$('.mvs-kutu'), sozler = $$('.mvs-soz'), bar = englishUstBar.kur(root, N);
    const los = $('.mvs-los'), huzme = $('.mvs-huzme'), hava = $('.mvs-hava'), xl = los.getContext('2d'), xz = huzme.getContext('2d'), xh = hava.getContext('2d');
    const dugme = Object.fromEntries($$('.ev-dugme').map(b => [b.dataset.k, b])), buyuk = $$('.mvs-resim > img');
    bar.biten(0);
    AY.forEach((_, i) => { new Image().src = RESIM('cam-' + (i + 1)); });

    /* ---------- the places ---------- */
    let tur = '', OL = null, SER = null;      // OL: the size of the scene, the window's panes on it; SER: the film: lying or standing, a tile's size, from a tile to the next, its middle
    let yer_ = ILK, yerBas = ILK, yerFark = 0, yerT = 0, yerMs = 1;      // the month in the film's middle (0–11, a fraction while it slides), from where, how far, since when, how long
    const olcer = document.createElement('canvas').getContext('2d'), en = (t, kalin = 800) => { olcer.font = yeni ? kalin + (kalin === 600 ? ' 100px "Baloo 2 Alt"' : ' 100px "Baloo 2"') + ', Nunito, sans-serif' : '900 100px Nunito, sans-serif'; return olcer.measureText(t).width / 100; }, TRB = yeni ? .68 : .64;
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, alcak = H < 480, kf = root.style, ara = alcak ? 5 : dik && W < 600 ? 6 : 9, bh = Math.round(alcak ? 44 : Math.max(46, Math.min(H * .062, 62)));
      // the buttons: as wide as their word, one lettering for all, as large as the wider row lets it be
      const satir = dik ? sira : [sira.flat()], dolgu = alcak ? 10 : W < 600 ? 9 : 18, max = (alcak ? 23 : W < 600 ? 27 : 30) * (yeni ? 1.1 : 1);      // (Baloo 2 looks smaller than Nunito at the same size)
      const by = Math.min(max, ...satir.map(s => (Math.min(W, 1240) - 14 - (s.length - 1) * ara - s.length * (dolgu * 2 + 4)) / s.reduce((t, k) => t + en(k, 700), 0)));
      for (const [k, v] of Object.entries({ '--ev-bh': bh + 'px', '--ev-gap': ara + 'px', '--mvs-by': by.toFixed(1) + 'px', '--mvs-dolgu': dolgu + 'px' })) kf.setProperty(k, v);
      root.classList.toggle('tek', !dik); root.classList.toggle('yan', !dik);
      if (tur !== (dik ? 'dik' : 'yatay')) {
        tur = dik ? 'dik' : 'yatay';
        oda.style.backgroundImage = 'url("' + ODA_RESMI(tur) + '")'; pencere.innerHTML = camCiz(tur); camda = 0;
        if (simdi !== null) manzara(simdi);
      }
      const M = ODA[tur], ub = $('.ub').offsetTop + 44, A = H - alt.offsetHeight;
      const s = dik ? W / M.w : Math.max(alcak ? .42 : .8 * Math.max(.75, H / 768), W / M.w), ow = M.w * s, oh = M.h * s, oy = dik ? (oh > H ? Math.min(-30, (H - oh) * .3) : -30) : alcak ? -4 : -40;
      kutu(oda, 0, oy, ow, oh); kutu(pencere, 0, oy, ow, oh);
      // the name over the picture (the longest name of the etap has room), then the picture, then the board
      const uzun = Math.max(...KELIME.map(k => en(k) + en(' · ' + TR[k], 600) * TRB)), sag = 10;
      let boy = alcak ? 28 : dik && W < 600 ? 32 : 44, x0 = M.sag * s + (alcak ? 9 : dik ? 0 : 8), ae, px, py, pw, ph, tx, ty, tw, th, ay_, sr = alcak ? 17.5 : W < 600 ? 18 : 21;
      const yaka = 9, ust = ub + (alcak ? 0 : W < 600 ? 8 : 14), ah = b => b * 1.12 + yaka;
      // the film: lying under the picture on an upright screen, standing at the right side on a wide one
      let lh = alcak ? 27 : 42, ka = dik ? Math.min(W * .27, 170) : alcak ? 108 : Math.min(H * .2, 190), kb = ka / ORAN + sr; const kenar = alcak ? 13 : W < 600 ? 15 : 19;
      if (dik) {
        const tam = W - x0 - sag; lh = W < 600 ? 34 : 46; th = kb + 2 * kenar + 8; tw = W; tx = 0;
        const bos = A - ust - ah(boy) - th - 2 * lh - (W < 600 ? 30 : 60); pw = Math.min(tam, bos * ORAN); ph = pw / ORAN;
        const b = Math.max(6, (A - ust - ah(boy) - ph - th - 2 * lh) / 4); ay_ = ust + b * .55; py = ay_ + ah(boy) + Math.min(b * .5, 14); px = x0 + (tam - pw) / 2;
        ty = py + ph + lh + (A - py - ph - th - 2 * lh) * .5;
      } else {
        tw = ka + 2 * kenar + 8; tx = W - tw - (alcak ? 24 : 30); ty = ust + (alcak ? 5 : 0) + lh; th = A - ty - lh - (alcak ? 0 : 6);
        const kalan = tx - x0 - (alcak ? 20 : 44), Hb = A - ust - (alcak ? 6 : 22); pw = Math.min(kalan, (Hb - ah(boy) - 10) * ORAN); ph = pw / ORAN;
        px = x0 + (tx - x0 - pw) / 2; const d = Math.max(0, (Hb - ah(boy) - 10 - ph) * .4); ay_ = ust + d; py = ay_ + ah(boy) + (alcak ? 5 : 10);
      }
      SER = { dik, ka, kb, adim: dik ? ka + 10 : kb + 9, orta: dik ? tw / 2 : th / 2, boy: dik ? tw : th };
      kf.setProperty('--ka', ka + 'px'); kf.setProperty('--kb', kb + 'px'); kf.setProperty('--kenar', kenar + 'px');
      // on a narrow phone the name may stand a little over the window's frame, never over the picture
      ae = uzun * boy + 26; const sinir = W - 6; if (ae > sinir - 8) { boy *= (sinir - 34) / (uzun * boy); ae = sinir - 8; }
      kf.setProperty('--mvs-ad', boy.toFixed(1) + 'px'); kf.setProperty('--mvs-sr', sr + 'px');
      const ao = Math.max(px + pw / 2, 0), al = Math.min(ao - Math.max(ae, pw) / 2, sinir - Math.max(ae, pw)); kutu(ad, al, ay_, Math.max(ae, pw), ah(boy));
      kutu(resim, px, py, pw, ph); kutu(pano, tx, ty, tw, th); // a finger's height for the two words: what is missing is taken from the film beside them, whose press says the same word; the words stay where they are
      const ek = Math.max(0, 34 - lh), yilE = $('.mvs-soz.yil'), ayE = $('.mvs-soz.ay');
      kutu(yilE, dik ? 8 : tx - 14, ty - lh, dik ? W - 16 : tw + 28, lh + ek); yilE.style.paddingBottom = ek + 'px';
      kutu(ayE, dik ? W / 2 - ka * .75 : tx + tw / 2 - ka * .62, ty + th - ek, dik ? ka * 1.5 : ka * 1.24, lh + ek); ayE.style.paddingTop = ek + 'px'; kf.setProperty('--soz', (alcak ? 19 : W < 600 ? 22 : 28) + 'px');
      // the canvases: the light small (it is soft by itself), what flies at the screen's own fineness
      const [cx, cy, cw, ch] = M.cam, pr = Math.min(1.5, devicePixelRatio || 1);
      los.width = Math.ceil(W / 8); los.height = Math.ceil(H / 8); huzme.width = Math.ceil(W / 5); huzme.height = Math.ceil(H / 5); hava.width = W * pr; hava.height = H * pr;
      const cam = [cx * s, oy + cy * s, cw * s, ch * s], delik = new Path2D(); for (const [a, b, d, e] of M.panes) delik.rect(a * s, oy + b * s, (d - a) * s, (e - b) * s);
      // the rows of panes, for the beams: a dark line where the frame's bars are
      const kat = [...new Set(M.panes.map(p => p[1]))].map(y => { const p = M.panes.find(q => q[1] === y); return [oy + p[1] * s, oy + p[3] * s]; });
      OL = { W, H, pr, dik, cam, delik, kat, cok: Math.min(2.2, Math.sqrt(W * H / 330000)) };
    }

    /* ---------- the light and the air ---------- */
    let hal = [...SAYI[ILK]], kaynak = null, hedef = null, tb = 0, ts = 0, son = 0, ayHava = -1;
    const uc = [];      // what flies: in the room, or small behind the panes (dis)
    function dogur(k, dis, ilkin) {
      const [ne, , renk] = HAVA[k], [b, hiz] = HUY[ne], z = Math.random(), [cx, cy, cw, ch] = OL.cam, m = dis ? .36 : 1;      // z: 0 far, 1 near: larger, faster, clearer
      const p = { k, ne, dis, z, b: b * m * (.55 + .8 * z), hiz: hiz * (dis ? .45 : 1) * (.6 + .75 * z), renk: hangi(renk), x: dis ? cx + rast(0, cw) : rast(-10, OL.W + 10), a: rast(0, 6.28), d: rast(-1.4, 1.4), t: rast(0, 6.28), tt: rast(1.1, 2.4), gor: 0, git: false };
      const A = dis ? cy : 0, Z = dis ? cy + ch : OL.H;
      p.y = ilkin || hiz < 0 ? rast(A, Z) : A - 20 * m; p.ust = A; p.alt = Z;
      return p;
    }
    function havaya(k) {
      if (k === ayHava || !OL) return;
      ayHava = k;
      for (const p of uc) p.git = true;
      if (k < 0) return;
      const [, n, , dis] = HAVA[k];
      for (let i = 0; i < Math.round(n * OL.cok); i++) uc.push(dogur(k, false, true));
      for (let i = 0; i < dis; i++) uc.push(dogur(k, true, true));
    }
    const isigaGec = (sayilar, ms) => { kaynak = [...hal]; hedef = sayilar; tb = performance.now(); ts = ms; };
    let yil = null;      // the light of a whole year goes by: { bas, sure, dur }
    function kare(an) {
      if (!live.on) return;
      live.raf = requestAnimationFrame(kare);
      if (!OL) return;
      const dt = Math.min(.05, (an - (son || an)) / 1000), sn = an / 1000; son = an;
      const simdiAn = performance.now();
      if (yil) {
        const v = (simdiAn - yil.bas) / yil.sure, t = yil.don ? v % 1 : Math.min(v, 1), y = t * 12, i = Math.floor(y) % 12, f = yumusak(y % 1), a = SAYI[i], b = SAYI[(i + 1) % 12];
        const g = sikis(v * 6); hal = hal.map((e, n) => e + (a[n] + (b[n] - a[n]) * f - e) * (g < 1 ? .18 : 1)); yil.kare?.(i);
        if (!yil.don && v >= 1) yil = null;
      } else if (hedef) { const t = sikis((simdiAn - tb) / ts), f = yumusak(t); hal = kaynak.map((a, n) => a + (hedef[n] - a) * f); if (t === 1) hedef = null; }
      if (yil) { let h = ((simdiAn - yil.bas) / yil.sure * 12); h = yil.don ? h % 12 : Math.min(h, 11); let f = (h - yer_) % 12; if (f > 6) f -= 12; if (f < -6) f += 12; yer_ += f * .05; yerBas = yer_; yerFark = 0; }
      else { const t = sikis((simdiAn - yerT) / yerMs); yer_ = yerBas + yerFark * yumusak(t); }
      kutular.forEach((e, i) => { const u = ((i - yer_) % 12 + 18) % 12 - 6, m = Math.max(0, 1 - Math.abs(u)), o = (SER.orta + u * SER.adim).toFixed(1), g = (.86 + .14 * m).toFixed(3); e.style.transform = 'translate(-50%,-50%) translate' + (SER.dik ? 'X' : 'Y') + '(' + o + 'px) scale(' + g + ')'; });
      pano.style.setProperty('--kay', (-yer_ * SER.adim).toFixed(1) + 'px');
      const { W, H, cam, kat, dik } = OL, yer = cam[1] + cam[3] / 2, parlak = hal[9], egim = hal[10];
      // the light on the wall: brightest by the window, dimmer far from it and in the corners; clouds go by before the sun, slowly
      const bulut = 1 + (.07 * Math.sin(sn * .55) + .05 * Math.sin(sn * 1.27 + 1)) * (parlak < .4 ? .5 : 1);
      xl.setTransform(los.width / W, 0, 0, los.height / H, 0, 0); xl.clearRect(0, 0, W, H);
      const R = dik ? Math.max(W * 1.5, H * .8) : W * .95, g = xl.createRadialGradient(cam[2] * .5, yer, 0, cam[2] * .5, yer + H * .06, R), yk = hal.slice(0, 3), uz = hal.slice(3, 6), ort = yk.map((a, n) => (a * 1.1 + uz[n]) / 2.1);
      g.addColorStop(.08, rgba(yk, 1)); g.addColorStop(.45, rgba(ort, 1)); g.addColorStop(1, rgba(uz, 1)); xl.fillStyle = g; xl.fillRect(0, 0, W, H);
      // the sunbeams: one through each row of panes, wider and weaker the farther they go; the glow round the window
      xz.setTransform(huzme.width / W, 0, 0, huzme.height / H, 0, 0); xz.clearRect(0, 0, W, H);
      const b = hal.slice(6, 9), x0 = cam[2], L = dik ? W * 1.1 : W * .72, guc = parlak * bulut, hg = xz.createRadialGradient(x0 * .6, yer, 0, x0 * .6, yer, cam[3] * .95);
      hg.addColorStop(0, rgba(b, .5 * guc)); hg.addColorStop(.5, rgba(b, .2 * guc)); hg.addColorStop(1, rgba(b, 0)); xz.fillStyle = hg; xz.fillRect(0, 0, W, H);
      const bg = xz.createLinearGradient(x0, 0, x0 + L, 0); bg.addColorStop(0, rgba(b, .85 * guc)); bg.addColorStop(.35, rgba(b, .66 * guc)); bg.addColorStop(1, rgba(b, 0)); xz.fillStyle = bg;
      for (const [u, a] of kat) { const ac = (a - u) * .5; xz.beginPath(); xz.moveTo(x0, u); xz.lineTo(x0 + L, u + L * egim); xz.lineTo(x0 + L, a + L * egim + ac); xz.lineTo(x0, a); xz.fill(); }
      // the glass itself stays clear: the view is not veiled by its own glow
      xz.globalCompositeOperation = 'destination-out'; xz.globalAlpha = .8; xz.fillRect(0, cam[1], x0, cam[3]); xz.globalCompositeOperation = 'source-over'; xz.globalAlpha = 1;

      /* what flies: the wind comes in gusts, a leaf turns over as it falls, the near ones are larger and faster than the far ones */
      const ruzgar = 14 * Math.sin(sn * .6) + 10 * Math.sin(sn * 1.7 + 2) + 8;
      xh.setTransform(OL.pr, 0, 0, OL.pr, 0, 0); xh.clearRect(0, 0, W, H);
      const ciz = p => {
        const [, , hava_] = HUY[p.ne], sal = Math.sin(sn * p.tt + p.t), m = p.dis ? .4 : 1;
        p.gor = sikis(p.gor + dt * (p.git ? -2.2 : 1.8));
        if (p.git && !p.gor) return false;
        const donen = p.ne === 'yaprak' || p.ne === 'petal' || p.ne === 'cicek';
        p.y += p.hiz * dt * (donen ? 1 + .45 * Math.cos(2 * (sn * p.tt + p.t)) : 1); p.x += (ruzgar * hava_ * (.5 + p.z) + sal * 26 * (donen ? 1.4 : hava_ ? .7 : 0)) * dt * m;
        if (p.ne === 'yagmur') p.x -= p.hiz * .2 * dt;
        p.a += p.d * dt;
        if (p.y > p.alt + 30 || p.y < p.ust - 40 || (!p.dis && (p.x < -50 || p.x > W + 60)) || (p.dis && (p.x < cam[0] - 20 || p.x > cam[0] + cam[2] + 20))) { if (p.git) return false; Object.assign(p, dogur(p.k, p.dis, HUY[p.ne][1] < 0)); }
        let gor = p.gor * (.5 + .5 * p.z);
        if (p.ne === 'yagmur') { const u = (p.dis ? 12 : 38) * (.6 + .8 * p.z); xh.globalAlpha = gor * .8; xh.strokeStyle = p.renk; xh.lineWidth = (p.dis ? 1 : 2.1) * (.6 + .7 * p.z); xh.lineCap = 'round'; xh.beginPath(); xh.moveTo(p.x, p.y); xh.lineTo(p.x + u * .2, p.y - u); xh.stroke(); return true; }
        if (p.ne === 'isik' || p.ne === 'toz') gor *= .45 + .55 * Math.abs(sal);
        xh.globalAlpha = p.ne === 'kar' || donen ? .55 * p.gor + .45 * gor : gor;
        const cs = Math.cos(p.a), sn_ = Math.sin(p.a), ters = donen ? .25 + .75 * Math.abs(Math.cos(sn * p.tt * .8 + p.t)) : 1, r = p.b;
        xh.save(); xh.translate(p.x, p.y); if (donen) { xh.transform(cs, sn_, -sn_, cs, 0, 0); xh.scale(ters, 1); }
        xh.drawImage(resmi(p.ne, p.renk), -r, -r, r * 2, r * 2); xh.restore();
        return true;
      };
      xh.save(); xh.clip(OL.delik); for (let i = uc.length; i--;) if (uc[i].dis && !ciz(uc[i])) uc.splice(i, 1); xh.restore();
      for (let i = uc.length; i--;) if (!uc[i].dis && !ciz(uc[i])) uc.splice(i, 1);
      xh.globalAlpha = 1;
    }

    /* ---------- a month comes ---------- */
    let simdi = null, camda = 0, onde = 0;
    function manzara(i) { const l = [...pencere.querySelectorAll('.mvs-cam')]; camda = 1 - camda; l[camda].setAttribute('href', RESIM('cam-' + (i + 1))); l[1].classList.toggle('var', camda === 1); l[0].classList.add('var'); }
    // the frames, the view, the picture and the light, all at once and softly
    function gec(i, { ms = GEC, isik = true, resimli = true, havali = true } = {}) {
      root.style.setProperty('--c', ton[i][0]); root.style.setProperty('--k', ton[i][1]); root.style.setProperty('--koyu', ton[i][2] || '58%'); root.style.setProperty('--mvs-ms', ms + 'ms');
      if (i !== simdi) {
        simdi = i; manzara(i);
        if (resimli) { onde = 1 - onde; buyuk[onde].src = RESIM('ay-' + (i + 1)); buyuk[1].classList.toggle('var', onde === 1); buyuk[0].classList.add('var'); }
      }
      if (isik) { yil = null; isigaGec(SAYI[i], ms); let f = (i - yer_) % 12; if (f > 6) f -= 12; if (f < -6) f += 12; yerBas = yer_; yerFark = f; yerT = performance.now(); yerMs = Math.min(ms, KAYMA + Math.abs(f) * 150); }
      if (havali) havaya(i);
    }
    let no = 0;
    const sonra = (fn, ms) => { const bu = no; later(() => { if (bu === no) fn(); }, ms); };
    const yak = l => kutular.forEach((e, i) => e.classList.toggle('yanan', l.includes(i)));
    const dur = () => { no++; yil = null; delete root.dataset.canli; yak([]); pano.classList.remove('hepsi'); resim.classList.remove('dortlu'); };
    // a word's move. don: again and again, while the child thinks
    function goster(k, { don = false } = {}) {
      dur();
      root.dataset.canli = k; sozler.forEach(e => e.classList.toggle('acik', e.dataset.soz === k));
      const i = AY.indexOf(k);
      if (i >= 0) { gec(i); yak([i]); return; }
      if (k === 'month') {
        const adim = n => { if (n === aylar.length) return; const a = aylar[n]; gec(a, { ms: 1300, havali: false }); havaya(a); yak([a]); cue('switch', { gain: .35 }); sonra(() => adim(n + 1), TEK); };
        adim(0); return;
      }
      // year: all twelve at once; the four seasons in the frame, the light of the year goes by
      pano.classList.add('hepsi'); resim.classList.add('dortlu'); yak(AY.map((_, n) => n));
      let eski = -1;
      yil = { bas: performance.now(), sure: don ? TUR * 2 : TUR, don, kare: n => { if (n === eski) return; eski = n; gec(n, { ms: 900, isik: false, resimli: false, havali: false }); if (n % 3 === 0) havaya(n); } };
    }

    /* ---------- the words ---------- */
    const yaz = k => { ad.classList.remove('var', 'soru'); ad.querySelector('b').textContent = k; ad.querySelector('i').textContent = ' · ' + TR[k]; void ad.offsetWidth; ad.classList.add('var'); };
    const yazma = () => ad.classList.remove('var', 'soru');
    // the asked one: ? in the sign and in its tile
    const isaret = k => { kutular.forEach((e, i) => { const s = AY[i] === k; e.classList.toggle('sorulan', s); e.querySelector('u').textContent = s ? '?' : AY[i].slice(0, 3); }); if (k) { ad.querySelector('b').textContent = '?'; ad.querySelector('i').textContent = ''; ad.classList.remove('var'); void ad.offsetWidth; ad.classList.add('var', 'soru'); } };
    const oynat = (e, s) => { e.classList.remove(s); void e.offsetWidth; e.classList.add(s); };

    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir(); gec(ILK, { ms: 1 }); document.fonts?.ready.then(() => { if (live.on) yerlestir(); });
    // the widths are measured in the new font: measured again once it is here
    if (yeni && document.fonts) Promise.all(['600 20px "Baloo 2 Alt"', '700 20px "Baloo 2"', '800 20px "Baloo 2"'].map(f => document.fonts.load(f, 'aŞ'))).then(() => { if (live.on) yerlestir(); }, () => {});
    live.raf = requestAnimationFrame(kare);
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, root.clientWidth / 2, root.clientHeight * .4, { colours: ['#6f9fc8', '#7dbb62', '#f2b632', '#dd7a34'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, root.clientWidth * .35), fall: 10 });
    };
    function stop() { live.on = false; no++; cancelAnimationFrame(live.raf); sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      englishUstBar.ucur(root);
      const denenen = new Set(); let yilli = false;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      // all six tried and year not heard yet: the film shows it once by itself (a press on anything stops it)
      const yilGelsin = () => { if (yilli) return; yilli = true; for (const d in dugme) dugme[d].classList.remove('secili'); goster('year'); yaz('year'); sonra(() => say('year'), SOZ('year')); };
      const sec = k => {
        cue('tap'); sus(); if (k === 'year') yilli = true; sozler.forEach(e => { if (e.dataset.soz === k) e.classList.add('denendi'); });
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        goster(k); yaz(k);
        sonra(() => say(k), SOZ(k));
        if (denenen.has(k) || !dugme[k]) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) { later(() => { kutla(); englishUstBar.gec(root); }, BEKLE); sonra(yilGelsin, BEKLE + 1500); }
      };
      for (const k of KELIME) dugme[k].onclick = () => sec(k);
      // the film: its middle frame is a month, the film itself the year
      pano.onclick = e => sec(+e.target.closest('.mvs-kutu')?.dataset.ay === Math.round(yer_ + 12) % 12 ? 'month' : 'year');
      for (const e of sozler) e.onclick = () => sec(e.dataset.soz);
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(KELIME);
    let soru = -1, yanlis = 0, kilit = true;
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    const sor = () => { const k = sorular[soru]; goster(k, { don: true }); isaret(k); later(() => { kilit = false; root.classList.remove('kilitli'); root.dataset.soru = k; }, 400); };
    function sonraki() {
      soru++;
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu');
      bar.soru(Math.min(soru, N - 1));
      yanlis = 0;
      yazma(); yak([]);
      later(sor, 350);
    }
    for (const k of KELIME) dugme[k].onclick = () => {
      if (kilit) return;
      const b = dugme[k], dogru = sorular[soru];
      kilit = true; root.classList.add('kilitli');
      delete root.dataset.soru;
      sus();
      if (yanlis === 0 && soru < N) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        cue('correct');
        b.classList.remove('ipucu'); b.classList.add('dogru');
        isaret(null); yaz(k); const i = AY.indexOf(k); if (i >= 0) oynat(kutular[i], 'bulundu');
        later(() => say(k), 500);
        later(soru === sorular.length - 1 ? bitir : sonraki, 3600);
      } else {
        cue('wrong');
        yanlis++;
        oynat(b, 'yanlis');
        later(() => { isaret(null); goster(k); yaz(k); }, 300);
        later(() => say(k), 300 + SOZ(k));
        later(() => {
          b.classList.remove('yanlis'); dur(); yazma();
          if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
          later(sor, 350);
        }, 300 + BEKLE);
      }
    };
    // the end: the whole year goes by once more, all the months alight
    function bitir() {
      isaret(null); yazma();
      for (const d in dugme) dugme[d].classList.remove('dogru', 'ipucu');
      bar.biten(N);
      root.classList.remove('kilitli'); root.classList.add('bitti');
      goster('year', { don: true });
      kutla();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 400); } });
    return stop;
  }

  // the path's picture: the first etap in spring, the second in autumn
  const rozet = g => '<span class="en-renk mvs-rozet"><img src="' + RESIM(g?.kelimeler?.some(k => k[0] === 'July') ? 'ay-10' : 'ay-5') + '" alt="" draggable="false"></span>';
  return { oyna, rozet };
})();
