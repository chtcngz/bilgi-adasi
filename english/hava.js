// Hava Olayları and Hava Nasıl? (Ada 11 · Hava Durumu, 1. and 2. etap; the owner's pictures, design, css and effect file, 2.1.2027: ingilizceoyunlar.md › OY-A11-HAVA): one meadow, the weather
// over it is drawn by code, from the picture (cizim.js). One file for both etaps: which one it is, is told by the words.
// 1. etap (sun, cloud, rain, snow, wind): the sky stays the same and only the thing itself comes (snow: a fuller sky, or white flakes are not seen). 2. etap (sunny … windy): the whole sky and the
// meadow's light change. What would be taken for another word is left out: no cloud in rain, a dark covered sky in rainy, no sun in cloudy, no cloud in windy. Leaves are yellow: green is the right answer's.
// Tanıtım: a word pressed → its weather comes in .7 s, its names stand under the bar until the next touch. 2. etap begins with a card, sun → sunny …: a row pressed says both words.
// Sınama: the weather comes, the child finds its written word; the word is not said by itself, 🔊 says it. Right: 2 s; wrong: 2.2 s, the pressed word's own weather and name, then the asked one again.
//   englishHava.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// Rain, snow and wind do not stop while they are looked at, so they have a canvas and a loop of their own (the owner's file): englishEfekt's effects are short and hold 24 pieces.
// işaretsiz: bütün sahne tek resim, havası kodla çizilir, ayrı figür ya da eşya yok
const englishHava = (() => {
  const RESIM = n => 'assets/images/english/hava/' + n + '.webp?v=1';
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = [{ yazi: 'Ne görüyorsun? Kelimesini bul!', soyle: 'Ne görüyorsun? Kelimesini bul!' }, { yazi: 'Hava nasıl? Kelimesini bul!', soyle: 'Hava nasıl? Kelimesini bul!' }];
  // the card of the 2. etap: a thing's word, what is added to it, the two in Turkish
  const DONUSUM = [['sun', 'ny', 'güneş', 'güneşli'], ['cloud', 'y', 'bulut', 'bulutlu'], ['rain', 'y', 'yağmur', 'yağmurlu'], ['snow', 'y', 'kar', 'karlı'], ['wind', 'y', 'rüzgâr', 'rüzgârlı']];

  // the two pictures, in their own pixels. x, ust, alt: what must be seen; ufuk: where the hills begin; cay: the near meadow's top
  const YER = {
    dik: { ad: 'dik', w: 1688, h: 3001, x: [300, 1388], ust: 230, alt: 2300, ufuk: 2060, cay: 2290, dolu: true },
    yatay: { ad: 'yatay', w: 2800, h: 1575, x: [500, 2300], ust: 150, alt: 1290, ufuk: 960, cay: 1260, dolu: true }
  };
  const BAR = 62, GECIS = 700, KOYU = ['rainy'];      // KOYU: its names are light on a dark sky

  /* ---------- drawn once, from the meadow's own line, light and air (cizim.js) ---------- */
  // the tint each weather lays over the sky (hava.css has the same)
  const ORTU = { snow: [[74, 159, 214, .5], [96, 170, 216, .66]], sunny: [[90, 192, 255, .24], [255, 224, 130, .2]], cloudy: [[196, 210, 224, .48], [216, 226, 235, .36]], rainy: [[72, 92, 116, .62], [96, 116, 138, .48]], snowy: [[104, 151, 187, .82], [150, 186, 211, .84]], windy: [[142, 176, 204, .34], [184, 208, 226, .24]] };
  // geo: { W, H, M, s, ox, oy, ust, resim } → { S, arka: behind the hills, on: on the meadow }. The sun's place and size are the picture's own (cizim.js gunesYeri); the cloud's: shares of it
  function resimler(k, geo) {
    const { M, s, resim } = geo, gunesli = k === 'sun' || k === 'sunny', ayar = { ortu: ORTU[k], olcek: s * Math.min(devicePixelRatio || 1, 2) }, S = englishCizim.sahne(resim, { ...M, alt: M.h }, ayar);
    if (gunesli) { const { arka, on } = S.gunes(geo, { guc: k === 'sunny' ? 1.25 : 1 }); return { S, arka, on }; }
    if (k === 'cloud') { const g = englishCizim.yer(M, { x: .46, y: .44, en: .44 }, geo), l = S.gok({ ...g, en: g.en / S.derin(g.y, true).boy, no: 2 }, 5); return { S, arka: l, on: l.slice(3).map(b => S.golge(b)) }; }
    if (k === 'cloudy' || k === 'rainy') return { S, arka: S.kume({ koyu: k === 'rainy' ? 1 : .12 }), on: [] };
    return { S, arka: [], on: [] };
  }

  /* ---------- drawn at every frame: rain and its splashes, snow, wind with leaves and grass, the sun's motes → f(ctx, t) or null.
     All in the PICTURE's own px (the canvas is scaled and moved as the picture is): the window's size changes nothing of it (the owner, 2.1.2027) ---------- */
  const TUR = Math.PI * 2, yol = d => new Path2D(d);
  function hareketli(k, { w: W, h: H, ufuk, cay }, S) {
    const r = Math.random, u = 3.3, alan = W * H / 3.2e6, dizi = (n, f) => Array.from({ length: Math.round(n * alan) }, (_, i) => f(i));
    // a number of its own for each (piece, fall); where a piece falls: evenly over the width, a little elsewhere each time
    const has = (a, b) => { let q = Math.imul(a + 1, 374761393) + Math.imul(b + 7, 668265263); q = Math.imul(q ^ q >>> 13, 1274126177); q = Math.imul(q ^ q >>> 16, 2246822519); return ((q ^ q >>> 15) >>> 0) / 4294967296; };
    const yer = (i, n) => (i * .618034 + n * .381966 + has(i, n) * .05) % 1;
    if (k === 'rain' || k === 'rainy') {
      const koyu = k === 'rainy', a = .157, eg = Math.tan(a);
      // at every distance: the near ones long, quick and full, the far ones a fine veil in the air's own colour (cizim.js, zerre)
      const damla = S.zerre(Math.round((koyu ? 230 : 185) * alan), { uzak: 1.7 }).map(z => ({ ...z, z: z.m > 90, b: z.m * .2 * (.85 + r() * .3) + 9, w: z.m * .0135 + 2.4, v: z.m * 5 + 700, p: r() * 9, yer: z.son, c: z.renk(...(koyu ? [232, 245, 252] : [38, 120, 184])) }));
      return (c, t) => {
        c.strokeStyle = '#eef8ff';
        for (const d of damla) {
          const son = d.yer, P = (son + 60 * u) / d.v, q = (t + d.p) / P, n = Math.floor(q), y = (q - n) * P * d.v - 50 * u, x = yer(d.i, n) * (W + H * eg) - y * eg, e = d.w, b = d.b;
          c.globalAlpha = d.o; c.fillStyle = d.c; c.save(); c.translate(x, y); c.rotate(a);
          c.beginPath(); c.moveTo(0, -b); c.bezierCurveTo(e * .18, -b * .5, e * .5, -e * 1.1, e * .5, -e * .4); c.arc(0, -e * .4, e * .5, 0, Math.PI); c.bezierCurveTo(-e * .5, -e * 1.1, -e * .18, -b * .5, 0, -b); c.fill(); c.restore();
          const s = (q - n) * P / .32;      // where its last fall ended: a ring opens, two small drops jump
          if (!d.z || s >= 1 || son <= ufuk + 6 * u) continue;
          const X = yer(d.i, n - 1) * (W + H * eg) - son * eg, m = d.m * .0055;
          c.lineWidth = 1.3 * m; c.globalAlpha = .9 * (1 - s); c.beginPath(); c.ellipse(X, son, (3 + 9 * s) * m, (1 + 2.6 * s) * m, 0, 0, TUR); c.stroke(); c.fillStyle = '#eef8ff';
          for (const j of [-1, 1]) { c.beginPath(); c.arc(X + j * (3 + 8 * s) * m, son - (26 * s * (1 - s) + 1) * m, 1.3 * m, 0, TUR); c.fill(); }
        }
      };
    }
    if (k === 'snow' || k === 'snowy') {
      const kristal = new Path2D(), kol = yol('M0 0V-10M0 -4.2L-2.5 -6.3M0 -4.2L2.5 -6.3M0 -6.9L-1.9 -8.6M0 -6.9L1.9 -8.6'); for (let i = 0; i < 6; i++) kristal.addPath(kol, new DOMMatrix().rotate(i * 60));
      const tane = S.zerre(Math.round((k === 'snowy' ? 190 : 150) * alan), { uzak: 2.3 }).map(z => ({ ...z, z: z.m > 210 ? 2 : 0, b: z.m * .033 + 2.2, o: .6 + .4 * z.d, v: z.m * .3 + 45, p: r() * 60, s: r() * TUR, g: z.m * .035 + 3, w: .5 + r() * .6, yer: z.son }));
      return (c, t) => {
        c.fillStyle = c.strokeStyle = '#fff'; c.lineCap = 'round';
        for (const d of tane) {
          const son = d.yer, P = (son + 30 * u) / d.v, q = (t + d.p) / P, n = Math.floor(q), y = (q - n) * P * d.v - 15 * u, x = yer(d.i, n) * W + Math.sin(t * d.w + d.s) * d.g * u;
          c.globalAlpha = d.o * Math.max(0, Math.min(1, (son - y) / (25 * u))); c.save(); c.translate(x, y);
          if (d.z === 2) { c.rotate(t * .5 * (d.i % 2 ? 1 : -1) + d.s); c.scale(d.b / 10, d.b / 10); c.lineWidth = 1.5; c.stroke(kristal); } else { c.beginPath(); c.arc(0, 0, d.b, 0, TUR); c.fill(); }
          c.restore();
        }
      };
    }
    if (k === 'wind' || k === 'windy') {
      const cok = k === 'windy', n = cok ? 6 : 3, YAPRAK = yol('M-14 0Q0 -13 15 0Q0 13 -14 0Z'), DAMAR = yol('M-19 1Q0 -2 10 0');
      const esinti = Array.from({ length: n }, (_, i) => {
        const d = [1, .5, .78, .36, .9, .62][i], L = Math.sqrt(W * ufuk) * (cok ? .62 : .54) * (.85 + .15 * (i % 2)), a = u;      // d: a near gust is long, strong and high, a far one small, over the hills
        return { d: yol(`M0 0C${L * .25} ${-22 * a} ${L * .45} ${20 * a} ${L * .72} 0C${L * .9} ${-14 * a} ${L * 1.02} ${-44 * a} ${L * .9} ${-50 * a}C${L * .8} ${-54 * a} ${L * .78} ${-34 * a} ${L * .88} ${-32 * a}`), k: d, L: L * 1.33, x: W * [.08, .5, .36, .2, .44, .1][i], y: ufuk * (1 - .68 * (d - .2) ** .8), p: i * .37 % 1 };
      });
      const GOLGE = 'rgb(' + S.hava(0).map(v => Math.round(v * .74)).join(', ') + ')', CIZGI = 'rgb(' + S.cizgi.renk.join(', ') + ')', uzaklik = S.zerre(Math.round((cok ? 13 : 7) * alan), { uzak: 1.1 });
      const yaprak = uzaklik.map((z, i) => ({ y: ufuk - (ufuk * .84 * ((i * .382 + .1) % 1) - (cay - ufuk) * .5) * z.boy, x: z.x, v: z.m * (cok ? 1.3 : .8) + 110, p: r() * 20, s: (z.m * .13 + 9) / 29, c: z.renk(...[[242, 184, 75], [232, 149, 74], [246, 207, 107]][i % 3]), f: r() * TUR, a: z.m * (.05 + r() * .08) / u }));
      const ot = dizi(cok ? 22 : 12, i => ({ x: W * ((i * .618 + .05) % 1), y: cay + 8 * u + (H - cay) * .62 * ((i * .31 + .1) % 1) })).map(o => ({ ...o, q: S.metre(o.y) * .16 }));      // (as high as the picture's own tufts)
      return (c, t) => {
        c.lineCap = 'round'; c.strokeStyle = CIZGI;
        for (const o of ot) {
          c.lineWidth = o.q * .06; const b = (cok ? .75 : .35) + (Math.sin(t * (cok ? 5 : 3.2) - o.x / (90 * u)) * .5 + .5) * (cok ? .7 : .5); c.beginPath();
          for (const [m, y] of [[0, 1], [o.q * .24, .72], [-o.q * .24, 1.15]]) { c.moveTo(o.x + m, o.y); c.quadraticCurveTo(o.x + m + o.q * .15, o.y - o.q * .7 * y, o.x + m + o.q * 1.2 * b, o.y - o.q * y * (1.15 - b * .4)); }
          c.stroke();
        }
        // a gust draws itself, curls and goes
        for (const e of esinti) {
          const q = (t / (cok ? 1.9 : 2.6) + e.p) % 1, bas = Math.min(1, q / .6), son = Math.max(0, (q - .42) / .58), o = Math.min(1, (1 - q) * 5, q * 12); if (bas <= son) continue;
          c.save(); c.translate(e.x + q * W * .1 * e.k, e.y); c.scale(e.k, e.k); c.setLineDash([(bas - son) * e.L, e.L * 3]); c.lineDashOffset = -son * e.L;
          const o2 = o * (.35 + .65 * e.k); c.translate(0, 2.4 * u); c.globalAlpha = o2 * .5; c.strokeStyle = GOLGE; c.lineWidth = 3.4 * u; c.stroke(e.d); c.translate(0, -2.4 * u); c.globalAlpha = o2; c.strokeStyle = '#fff'; c.lineWidth = 2.7 * u; c.stroke(e.d); c.restore();
        }
        c.strokeStyle = CIZGI;
        for (const l of yaprak) {
          const x = ((t + l.p) * l.v + l.x * W) % (W + 80 * u) - 40 * u; c.save(); c.globalAlpha = 1; c.translate(x, l.y + Math.sin(t * 2.3 + l.f) * l.a * u); c.rotate(t * 3 + l.f); c.scale(l.s, l.s * (.55 + .45 * Math.cos(t * 4 + l.f)));
          c.fillStyle = l.c; c.lineWidth = 1.3; c.fill(YAPRAK); c.stroke(YAPRAK); c.lineWidth = 1; c.stroke(DAMAR); c.restore();
        }
      };
    }
    if (k === 'sunny') {
      const benek = dizi(7, i => ({ x: W * (.08 + .8 * ((i * .618 + .1) % 1)), y: cay * (.35 + .6 * has(i, 2)), q: u * (2.5 + r() * 3), f: r() * TUR, v: .7 + r() * .5 }));
      return (c, t) => { c.fillStyle = '#fffbe0'; for (const b of benek) { c.globalAlpha = .45 + .35 * Math.sin(t * 1.8 + b.f); c.beginPath(); c.arc(b.x + Math.sin(t * b.v * .6 + b.f) * 10 * u, b.y + Math.sin(t * b.v + b.f) * 12 * u, b.q, 0, TUR); c.fill(); } };
    }
    return null;
  }

  /* ---------- the weather over a picture: motor(box) → { goster(word, geo, at once), temizle(), yokEt() } (the owner's file's own doors) ----------
     a layer for each weather, its parts from the back: the sky's tint, what is behind the hills, the hills (cut out of the picture), their tint, the beams, the canvas */
  function motor(kutu) {
    let canli = null, istek = 0, bas = performance.now(); const gidenler = new Set();
    const ciz = simdi => {
      istek = 0; const t = (simdi - bas) / 1000 + 7; let var_ = false;
      for (const l of [...gidenler, canli]) if (l?.f) { var_ = true; l.c.globalAlpha = 1; l.c.clearRect(0, 0, l.W, l.H); l.f(l.c, t); }
      if (var_) istek = requestAnimationFrame(ciz);
    };
    const git = (l, hemen) => { if (!l) return; const sil = () => { gidenler.delete(l); l.e.remove(); }; clearTimeout(l.z); if (hemen) return sil(); gidenler.add(l); l.e.classList.remove('gorunur'); l.z = setTimeout(sil, GECIS + 40); };
    function goster(k, geo, hemen) {
      const { W, H, M, ox, oy, sw, sh } = geo, { S, arka, on } = resimler(k, geo), e = document.createElement('div'), yeri = ox + 'px ' + oy + 'px / ' + sw + 'px ' + sh + 'px no-repeat', kara = RESIM('kara-' + M.ad);
      e.className = 'hv-kat'; e.dataset.mod = k;
      e.innerHTML = '<div class="hv-atmosfer"></div><div class="hv-arka"></div>' + '<div class="hv-kara" style="background:url(\'' + (k === 'snowy' ? RESIM('kar-' + M.ad) : kara) + '\') ' + yeri + '"></div><div class="hv-atmosfer hv-cayir" style="-webkit-mask:url(\'' + kara + '\') ' + yeri + ';mask:url(\'' + kara + '\') ' + yeri + '"></div>' + '<div class="hv-on"></div><canvas class="hv-canvas-katman" aria-hidden="true"></canvas>';
      // (more than two at once, pressed quickly: the oldest goes at once)
      if (hemen) { [...gidenler].forEach(l => git(l, true)); git(canli, true); } else { [...gidenler].slice(0, -1).forEach(l => git(l, true)); git(canli); }
      for (const [yer, l] of [['.hv-arka', arka], ['.hv-on', on]]) l.forEach((it, i) => { const c = S.koy(e.querySelector(yer), it, geo); c.style.setProperty('--n', i); });
      const tuval = e.lastChild, f = hareketli(k, M, S), c = f && tuval.getContext('2d'), d = Math.min(devicePixelRatio || 1, W * H > 700000 ? 1.5 : 2);
      if (f) { tuval.width = Math.round(W * d); tuval.height = Math.round(H * d); c.setTransform(d * geo.s, 0, 0, d * geo.s, d * ox, d * oy); } else tuval.remove();
      canli = { e, f, c, W: M.w, H: M.h }; kutu.append(e);
      if (hemen) e.style.transition = 'none'; void e.offsetWidth; e.classList.add('gorunur'); if (hemen) { void e.offsetWidth; e.style.transition = ''; }
      if (!istek) istek = requestAnimationFrame(ciz);
    }
    const temizle = hemen => { git(canli, hemen); canli = null; };
    const yokEt = () => { cancelAnimationFrame(istek); istek = 0; [...gidenler].forEach(l => git(l, true)); temizle(true); };
    return { goster, temizle, yokEt, hazirla: resimler };
  }

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const z = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(z); return z; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]), N = KELIME.length, ikinci = KELIME.includes('sunny'), kartli = ikinci && asama === 1;
    c.stage.innerHTML = '<div data-malzeme="su" data-hareket="canli" class="ev hv yeni-gorunus asama-' + asama + (kartli ? ' kartta' : '') + '" lang="tr"><div class="ev-sahne" data-bekle><div class="ev-oda"></div><div class="hv-efekt-kapsayici"></div><canvas class="hv-kutlu" aria-hidden="true"></canvas>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye dokun.' : 'Kelimesini bul.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + esc(k) + '</button>').join('') + '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div>' +
      (kartli ? '<div class="hv-perde"><div class="hv-kart" role="dialog" aria-label="Kelimeler nasıl değişiyor?">' + DONUSUM.map(([a, ek, t, u], i) => '<button type="button" class="hv-satir" data-i="' + i + '" data-cue="basma" aria-label="' + a + ', ' + a + ek + '"><b lang="en">' + a + '</b><i aria-hidden="true">→</i><b lang="en">' + a + '<em>' + ek + '</em></b><small>' + t + '</small><i aria-hidden="true"></i><small>' + u + '</small></button>').join('') +
        '<button type="button" class="hv-basla">Başla <span aria-hidden="true">▶</span></button></div></div>' : '') + '</div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const sahne = $('.ev-sahne'), alt = $('.ev-alt'), ad = $('.ev-ad'), ileri = $('.rk-ileri'), kutlu = $('.hv-kutlu'), bar = englishUstBar.kur(root, N), hava = motor($('.hv-efekt-kapsayici'));
    const dugme = Object.fromEntries([...root.querySelectorAll('.ev-dugme')].map(b => [b.dataset.k, b])), birak = englishEfekt.kimlik(root);
    bar.biten(0);

    /* ---------- the window ---------- */
    const resmi = {}; let geo = null, tur = '', olan = '', isim = '', no = 0;
    const resimle = M => { if (tur === M.ad) return null; tur = M.ad; const yukle = n => { const i = new Image(); i.src = RESIM(n); resmi[n] = i; return i.decode().catch(() => {}); }; $('.ev-oda').style.backgroundImage = 'url("' + RESIM('hava-' + tur) + '")';
      const ilk = Promise.all([yukle('hava-' + tur), yukle('kara-' + tur)]); ilk.then(() => { if (!live.on) return; if (ikinci) yukle('kar-' + tur);
        // the covered skies are made now, not at the press (an old phone)
        (ikinci ? ['cloudy', 'rainy'] : ['rain']).forEach((k, i) => later(() => { if (geo?.resim?.naturalWidth) hava.hazirla(k, geo); }, 300 + 350 * i)); }); return ilk; };
    const olcer = document.createElement('canvas').getContext('2d'), en = x => { olcer.font = '700 100px "Baloo 2", Nunito, sans-serif'; return olcer.measureText(x).width / 100; };
    function dugmeleriDiz(W, H) {
      const d = englishSahne.altOlcu(KELIME.map(en), { W, H, kimlik: true, tv: document.documentElement.classList.contains('tv') });
      for (const [k, v] of Object.entries({ '--ev-bh': d.bh + 'px', '--ev-gap': d.araY + 'px ' + d.ara + 'px', '--hv-yazi': d.px.toFixed(1) + 'px', '--hv-pay': (d.pay - 4) / 2 + 'px', '--hv-en': Math.ceil(d.gen) + 2 + 'px' })) root.style.setProperty(k, v);
      return alt.offsetHeight;
    }
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const M = YER[W / H < 1.15 ? 'dik' : 'yatay'], yan = H < englishUstBar.ALCAK && W > H, d = englishSahne.dugmeler(root, { W, H }), G = d ? d.G : dugmeleriDiz(W, H), y = englishSahne.yer(M, W, H, G, 58, d ? d.yan : 0);
      resimle(M); kutu($('.ev-oda'), y.ox, y.oy, y.sw, y.sh); englishSahne.isaret(sahne, M, y);
      const px = yan ? 30 : W >= 600 ? 50 : Math.min(38, W * .095), ufuk = y.oy + M.ufuk * y.s, boy = px * 1.1, adY = yan ? (BAR + ufuk) / 2 - boy / 2 - 6 : BAR + (W >= 600 ? 16 : 10), ust = yan ? 56 : adY + boy + 8;
      root.style.setProperty('--hv-ad', px.toFixed(1) + 'px');
      geo = { ...y, resim: resmi['hava-' + M.ad], W, H, M, yan, adY, ust, ufuk };
      if (olan) hava.goster(olan, geo, true); adYeri();
    }
    // the word: under the bar; on a phone held sideways at the left of the sky, the weather's thing in the middle
    function adYeri() { const { W, yan, adY } = geo; ad.style.left = Math.max(14, Math.min(W - ad.offsetWidth - 10, (yan ? W * .2 : W / 2) - ad.offsetWidth / 2)) + 'px'; ad.style.top = adY + 'px'; }
    const yazma = () => { isim = ''; ad.classList.remove('var'); };
    function yaz(k) { yazma(); isim = k; ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k]; adYeri(); void ad.offsetWidth; ad.classList.add('var'); }
    function goster(k) { no++; if (k === olan) return; olan = k; root.classList.toggle('koyu', KOYU.includes(k)); hava.goster(k, geo); }
    /** A word's weather with its names, and the word said. */
    function anlat(k) { goster(k); const bu = no; yaz(k); later(() => { if (bu === no) say(k); }, 280); }

    const ro = new ResizeObserver(yerlestir); ro.observe(root);
    const ilk = resimle(YER[root.clientWidth / root.clientHeight < 1.15 ? 'dik' : 'yatay']); yerlestir();
    const yazi = englishSahne.YAZI(); yazi.then(() => { if (live.on) yerlestir(); });
    if (typeof ingilizceSes !== 'undefined') ingilizceSes.hazirla?.(KELIME);
    englishSahne.hazir(sahne, [ilk, yazi]);
    const kutla = () => { cue('island', { gain: .7 }); englishEfekt.oynat(kutlu, 'kutlama'); };
    function stop() { if (!live.on) return; live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); birak(); hava.yokEt(); englishEfekt.temizle(kutlu); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = k => {
        sus(); for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        anlat(k);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, 2400);
      };
      englishSahne.basma(dugme, sec);
      if (!kartli) { englishUstBar.ucur(root); return stop; }
      // the card: a row says its two words, one after the other
      const perde = $('.hv-perde'); let okunan = 0; root.querySelector('.ev-baslik').classList.add('ub-uctu');
      for (const b of root.querySelectorAll('.hv-satir')) b.onclick = async () => {
        const [a, ek] = DONUSUM[b.dataset.i], bu = ++okunan, surer = () => live.on && bu === okunan; cue('tap'); sus();
        root.querySelectorAll('.hv-satir').forEach(x => x.classList.toggle('okunuyor', x === b));
        await say(a); if (!surer()) return;
        await new Promise(z => later(z, 220)); if (surer()) await say(a + ek); if (surer()) b.classList.remove('okunuyor');
      };
      $('.hv-basla').onclick = () => { if (perde.matches('.gitti')) return; okunan++; cue('tap'); sus(); perde.classList.add('gitti'); root.classList.remove('kartta'); later(() => perde.remove(), 350); };
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(KELIME);
    let soru = -1, yanlis = 0, kilit = true;
    const kapa = () => { kilit = true; root.classList.add('kilitli'); delete root.dataset.soru; };
    const sor = () => { const k = sorular[soru]; yazma(); goster(k); later(() => { kilit = false; root.classList.remove('kilitli'); root.dataset.soru = k; }, 450); };
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    function sonraki() { soru++; yanlis = 0; for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu'); bar.soru(Math.min(soru, N - 1)); sor(); }
    englishSahne.basma(dugme, k => {
      if (kilit) return;
      const b = dugme[k], dogru = sorular[soru], ilkDeneme = !yanlis && soru < N;
      kapa(); sus(); if (ilkDeneme) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        cue('correct'); b.classList.remove('ipucu'); b.classList.add('dogru'); anlat(k);
        later(soru === sorular.length - 1 ? bitir : sonraki, 2000);
      } else {
        cue('wrong'); yanlis++; b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis'); dugme[dogru].classList.remove('ipucu'); anlat(k);
        later(() => { b.classList.remove('yanlis'); if (yanlis >= 2) dugme[dogru].classList.add('ipucu'); sor(); }, 2200);
      }
    }, () => { if (!kilit) cue('tap'); });
    function bitir() {
      root.classList.remove('kilitli'); root.classList.add('bitti'); bar.biten(N); yazma(); goster(KELIME[0]); kutla();
      ileri.hidden = false; ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    const gorev = GOREV[+ikinci];
    englishUstBar.basla(root, { yazi: gorev.yazi, soyle: () => { sus(); trSoyle(gorev.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 400); } });
    return stop;
  }

  // the etap's round picture: the sun behind a cloud; the 2. etap's: a dark cloud and its rain
  // (the badge's own small sun: the map has no scene to draw it from)
  const GUNES = '<g>' + Array.from({ length: 12 }, (_, k) => '<path d="M-11 -118Q0 ' + (k % 2 ? -158 : -170) + ' 11 -118Z" transform="rotate(' + k * 30 + ')" fill="#ffc94d" stroke="#b9802c" stroke-width="4" stroke-linejoin="round"/>').join('') + '</g>' +
    '<circle r="100" fill="#ffd966" stroke="#b9802c" stroke-width="5"/><path d="M-78 40A88 88 0 0 0 78 40A100 100 0 0 1-78 40Z" fill="#f7b93e" opacity=".55"/><ellipse cx="-42" cy="-48" rx="24" ry="13" fill="#fff3c4" opacity=".8" transform="rotate(-32 -42 -48)"/>' +
    '<g fill="#6b4423"><ellipse cx="-34" cy="-10" rx="8" ry="11"/><ellipse cx="34" cy="-10" rx="8" ry="11"/></g><g fill="#fff"><circle cx="-31" cy="-14" r="3"/><circle cx="37" cy="-14" r="3"/></g>' +
    '<g fill="#f59a5b" opacity=".6"><ellipse cx="-56" cy="18" rx="14" ry="9"/><ellipse cx="56" cy="18" rx="14" ry="9"/></g><path d="M-30 22Q0 54 30 22" fill="none" stroke="#6b4423" stroke-width="6" stroke-linecap="round"/>';
  const rozet = g => {
    const ikinci = g?.kelimeler?.some(k => k[0] === 'sunny');
    return '<span class="en-renk hv-rozet' + (ikinci ? ' yagmurlu' : '') + '"><svg viewBox="0 0 100 100" aria-hidden="true">' + (ikinci ? '<g stroke="#eef8ff" stroke-width="3" stroke-linecap="round">' + [[30, 66], [44, 72], [58, 66], [70, 73], [37, 82], [55, 84]].map(([x, y]) => '<path d="M' + x + ' ' + y + 'l-2 8"/>').join('') + '</g>' : '<g transform="translate(60 38) scale(.17)">' + GUNES + '</g>') +
      '<image href="' + RESIM('bulut') + '" x="8" y="' + (ikinci ? 14 : 36) + '" width="80" height="50"/></svg></span>';
  };
  /** The meadow into the device while the child looks at the path (koy.js: this etap is the next one). */
  const hazirla = () => { new Image().src = RESIM('hava-' + (innerWidth / innerHeight < 1.15 ? 'dik' : 'yatay')); };
  return { oyna, rozet, hazirla };
})();
englishOyunlar.motor('hava', englishHava);
