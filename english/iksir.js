// Sihirli Yol (English for Kids, Ada 2, station zit): the game of an etap of opposites, after its Sihirli Bardak
// (app/english/bardak.js). The owner's path to the wizard's tower (assets/images/english/zit/yol.webp, 832 × 1248): seven round
// stones on the path, a bridge over the stream, the tower at the top. The wizard (bardak.js's, with his two walking pictures and his
// cheering one) stands on the first stone; an obstacle (one object each, the owner's pictures with their white taken out) stands on
// each of the six other stones. The wands stand on Sihirli Bardak's shelf, the spell scroll floats at the top.
//   - First the whole path (Start ▶). Then the camera comes close to the first obstacle: the child looks at it and picks a wand.
//   - The right wand: the wand's spark flies to the obstacle, a gold glow, and the obstacle changes (the mushroom grows and fills
//     the hole, the rock shrinks to a pebble, the old planks over the crack turn new, the new lock rusts and falls and the gate
//     opens, the ice melts into a puddle, the fire goes out); the scroll shows the word and its Turkish, the word is said. Next ▶:
//     the wizard walks onto that stone (over the bridge where the path crosses it) and the camera goes with him to the next one.
//   - A wrong wand: the scroll shows it and it is said; the obstacle's opposite wand does the opposite (the rock grows, the ice
//     grows …) and the obstacle comes back as it was; any other wand only makes a puff of smoke and the wizard shrugs.
//   - After the sixth: the wizard walks to the tower's door and cheers, stars, Next Stage ▶ (it ends the etap).
// An obstacle's first try is saved (c.sonuc(word, right)).
// englishIksir.oyna(c): c = { stage, yol (the path's number in YOLLAR), kelimeler ([[en, tr], …]), baslik, sonuc(word, right),
// bitti() }. Returns a stop function.
const englishIksir = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/zit/' + name + '.webp?v=1';
  const B = () => englishBardak;
  // the path, in its picture's pixels: the stones (middle, width), extra points the wizard walks through after a stone (the
  // bridge after the third), the tower's door, and the wizard's height at the bottom and at the top of the path
  const YOL = { W: 832, H: 1248,
    taslar: [{ x: 150, y: 1105, w: 185 }, { x: 262, y: 990, w: 125 }, { x: 375, y: 895, w: 112 }, { x: 622, y: 707, w: 95 },
      { x: 685, y: 618, w: 85 }, { x: 725, y: 540, w: 72 }, { x: 673, y: 480, w: 55 }],
    ara: { 2: [[395, 842], [505, 806], [612, 786], [632, 750]] },
    kapi: [[690, 440], [712, 402]],
    boy: { alt: { y: 1105, h: 175 }, ust: { y: 480, h: 72 } } };
  // the obstacles of each path (every game puts them on the six stones in a new order): the wand that opens it, its picture
  // before and after, their widths as times the stone's width (k, k2), their anchors (oy: 1 its bottom on the stone, 0.5 its
  // middle), a vertical squash (seen flatter, as the stones are), how far below the stone's middle the anchor is (dyk, times the
  // stone's width), its kind of spell, and its clue (ipucu: a fairy-tale line in Turkish that hints at the word: on the scroll and
  // said in Turkish when 💡 or the obstacle is tapped, and by itself after the first wrong wand)
  const YOLLAR = {
    1: [
      { n: 'big', ipucu: 'Çukur çok derin, mantar büyüsün!', on: 'mantar-kucuk', son: 'mantar-buyuk', k: 1.2, k2: 1.2, oy: 0.5, sy: 0.72, dyk: 0.03, tur: 'buyu' },
      { n: 'small', ipucu: 'Kaya yolu kapatmış, küçülüp ufalsın!', on: 'kaya', son: 'kaya', k: 1.12, k2: 1.12, oy: 1, sy: 1, dyk: 0.14, tur: 'kucul' },
      { n: 'old', ipucu: 'Kapı çok sağlam, eskiyip paslansın!', on: 'kapi-kilitli', son: 'kapi-acik', k: 1.3, k2: 1.34, oy: 1, sy: 1, dyk: 0.18, tur: 'pas' },
      { n: 'new', ipucu: 'Bu tahta çok yıpranmış, yenisi gelsin!', on: 'tahta-eski', son: 'tahta-yeni', k: 1.45, k2: 1.45, oy: 0.5, sy: 0.75, dyk: 0.02, tur: 'yeni', yarik: true },
      { n: 'hot', ipucu: 'Buzlar yolu kesmiş, sıcakla erisin!', on: 'buz', son: 'su', k: 1.18, k2: 1.42, oy: 1, sy: 1, dyk: 0.14, oy2: 0.6, sy2: 0.7, tur: 'eri' },
      { n: 'cold', ipucu: 'Alevler geçit vermiyor, soğuyup sönsün!', on: 'ates', son: 'kul', k: 1.25, k2: 1.36, oy: 1, sy: 1, dyk: 0.15, tur: 'son' }
    ],
    // (ek: a third picture beside it, the clean water by the pig: its width and offsets as times the stone's width; uzun: it
    // stays tall once open, so it turns see-through after the wizard has gone through it)
    2: [
      { n: 'long', ipucu: 'Tahta karşıya yetişmiyor, biraz uzasın!', on: 'tahta-kisa', son: 'tahta-kisa', k: 1.4, k2: 1.4, oy: 0.5, sy: 0.75, dyk: 0.02, tur: 'uza', yarik: true },
      { n: 'short', ipucu: 'Sarmaşıklar kapıyı sarmış, biraz kısalsın!', on: 'kemer-uzun', son: 'kemer-kisa', k: 1.3, k2: 1.3, oy: 1, sy: 1, dyk: 0.16, tur: 'sarmasik', uzun: true },
      { n: 'clean', ipucu: 'Yol çamur içinde, temizlenip parlasın!', on: 'camur', son: 'camur', k: 1.5, k2: 1.5, oy: 0.5, sy: 0.6, dyk: 0.02, tur: 'temizle' },
      { n: 'dirty', ipucu: 'Domuzcuk çamur istiyor, su kirlensin!', on: 'domuz', son: 'domuz-camur', k: 0.8, k2: 0.85, oy: 1, sy: 1, dyk: 0.12, tur: 'domuz', uzun: true,
        ek: { ad: 'su', k: 0.75, x: 0.45, y: 0.08, sy: 0.6 } },
      { n: 'fast', ipucu: 'Kaplumbağa çok ağır, biraz hızlansın!', on: 'kaplumbaga', son: 'kaplumbaga', k: 1.05, k2: 1.05, oy: 1, sy: 1, dyk: 0.1, tur: 'kos' },
      { n: 'slow', ipucu: 'Tavşan yerinde duramıyor, biraz yavaşlasın!', on: 'tavsan-kos', son: 'tavsan-otur', k: 0.9, k2: 0.65, oy: 1, sy: 1, dyk: 0.1, tur: 'yavas', uzun: true }
    ]
  };
  const karistir = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  // the pictures' sizes (tools/bardak.py saves the obstacles 380 wide)
  const BOY = { 'mantar-kucuk': 330, 'mantar-buyuk': 318, kaya: 386, 'tahta-eski': 268, 'tahta-yeni': 267, 'kapi-kilitli': 330,
    'kapi-acik': 381, buz: 416, su: 319, ates: 551, kul: 433, 'tahta-kisa': 112, 'kemer-uzun': 502, 'kemer-kisa': 523, camur: 326,
    domuz: 342, 'domuz-camur': 393, kaplumbaga: 234, 'tavsan-kos': 348, 'tavsan-otur': 531 };
  const ZIT = { big: 'small', small: 'big', new: 'old', old: 'new', hot: 'cold', cold: 'hot', long: 'short', short: 'long',
    clean: 'dirty', dirty: 'clean', fast: 'slow', slow: 'fast' };
  // the wizard's frame (bardak.js's): his feet, his height, the star of his wand while waving
  const BUYUCU = { W: 638, H: 624, ayak: { x: 242, y: 608 }, boy: 600, uc: { x: 461, y: 122 } };
  const POZLAR = ['buyucu', 'buyucu-asa', 'buyucu-yuru1', 'buyucu-yuru2', 'buyucu-sevinc'];
  const OVGU = ['Great job!', 'Well done!', 'Super!', 'Excellent!'];
  const say = word => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word) : Promise.resolve(false));
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  // the clues are said in Turkish (recorded tr-boy-1606 clip, falling back to the device's voice)
  function trSoyle(text) {
    sus();
    if (typeof turkceSes !== 'undefined') return turkceSes.say(text, { rate: 0.9 });
    const synth = window.speechSynthesis;
    const voice = synth?.getVoices().find(v => /^tr/i.test(v.lang));
    if (!synth || !voice || typeof SpeechSynthesisUtterance === 'undefined') return Promise.resolve();
    return new Promise(resolve => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'tr-TR'; u.voice = voice; u.rate = 0.9;
      u.onend = u.onerror = () => resolve();
      synth.speak(u);
      setTimeout(resolve, 9000);
    });
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, draw, alive) => new Promise(resolve => {
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms); draw(k); if (k < 1 && alive()) requestAnimationFrame(step); else resolve(); };
    requestAnimationFrame(step);
  });
  const smooth = q => q * q * (3 - 2 * q);
  const easeOutBack = q => 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2);
  const lerp = (a, b, k) => a + (b - a) * k;
  const easeInK = k => k * k * k;
  const boyAt = y => { const { alt, ust } = YOL.boy; return lerp(ust.h, alt.h, Math.max(0, Math.min(1, (y - ust.y) / (alt.y - ust.y)))); };

  // the game can be played again from its end (↻ Yeniden oyna): a new game in the same stage, the same stop function outside
  function oyna(c) {
    let dur = null;
    const basla = () => { dur = oyna1({ ...c, yeniden: basla }); };
    basla();
    return () => dur?.();
  }
  function oyna1(c) {
    const live = { on: true };
    const alive = () => live.on;
    // a new order on the stones every game (the child looks at the obstacle, not at its place)
    const engeller = karistir(YOLLAR[c.yol] || YOLLAR[1]).map((e, i) => {
      const t = YOL.taslar[i + 1];
      return { ...e, tas: i + 1, w: e.k * t.w, w2: e.k2 * t.w, dy: e.dyk * t.w, ekW: e.ek ? e.ek.k * t.w : 0 };
    });
    const zitler = engeller.map(e => e.n);
    // the shelf holds the etap's wands in pairs, as in Sihirli Bardak (in the etap's order)
    const sira = [];
    for (const n of (c.kelimeler || []).map(w => w[0]).concat(zitler)) for (const m of [n, ZIT[n]]) if (!sira.includes(m) && zitler.includes(m)) sira.push(m);
    const ciftler = [];
    for (let i = 0; i < sira.length; i += 2) ciftler.push(sira.slice(i, i + 2));
    const tr = new Map((c.kelimeler || []).map(([en, t]) => [en, t]));
    const SVGNS = 'http://www.w3.org/2000/svg';
    const svgEl = (tag, attrs = {}) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
    const { ASA, asa } = B();

    c.stage.innerHTML = '<div class="rk ik tam">' + englishUstBar.ust({ baslik: esc(c.baslik), toplam: engeller.length }) +
      '<div class="rk-alan tam-sahne"><div class="ik-dunya"><img class="ik-ayna sol" src="' + RESIM('yol') + '" alt="" draggable="false">' +
      '<img class="ik-ayna sag" src="' + RESIM('yol') + '" alt="" draggable="false">' +
      '<img class="ik-yol" src="' + RESIM('yol') + '" alt="Kuleye giden yol" draggable="false">' +
      '<svg class="ik-ust" viewBox="0 0 ' + YOL.W + ' ' + YOL.H + '"><defs><radialGradient id="ik-h"><stop offset="0" stop-color="#fff3bf" stop-opacity=".95"/>' +
        '<stop offset=".45" stop-color="#ffd43b" stop-opacity=".55"/><stop offset="1" stop-color="#ffd43b" stop-opacity="0"/></radialGradient></defs>' +
        '<g class="ik-engeller"></g><g class="ik-buyucu">' + POZLAR.map((p, i) => '<image data-poz="' + p + '" href="' + RESIM(p) + '" width="' + BUYUCU.W + '" height="' + BUYUCU.H +
        '" x="' + (-BUYUCU.ayak.x) + '" y="' + (-BUYUCU.ayak.y) + '" opacity="' + (i ? 0 : 1) + '"/>').join('') + '</g><g class="ik-kivilcim"></g></svg></div>' +
      '<div class="rk-alt"><button type="button" class="rk-ileri">Start ▶</button><div class="bd-raf">' +
      ciftler.map((cf, i) => '<div class="bd-cift" data-i="' + i + '">' + cf.map(n =>
        '<button type="button" class="bd-dugme" data-n="' + n + '" aria-label="' + n + '"><svg viewBox="-40 -48 80 96" aria-hidden="true">' + asa(n) +
        '</svg><b lang="en">' + n.toUpperCase() + '</b><i class="rk-tik" aria-hidden="true">✓</i></button>').join('') + '</div>').join('') + '</div></div></div></div>';
    const root = c.stage.querySelector('.ik'), alan = root.querySelector('.rk-alan'), dunya = root.querySelector('.ik-dunya');
    const bar = englishUstBar.kur(root, engeller.length);
    englishUstBar.ucur(root);
    const alt = root.querySelector('.rk-alt'), ileri = root.querySelector('.rk-ileri'), raf = root.querySelector('.bd-raf');
    const engelG = root.querySelector('.ik-engeller'), buyucuG = root.querySelector('.ik-buyucu'), kivilcimG = root.querySelector('.ik-kivilcim');
    const pozlar = [...buyucuG.querySelectorAll('image')];
    const buttons = new Map([...root.querySelectorAll('.bd-dugme')].map(b => [b.dataset.n, b]));

    /* ---------- the obstacles: their pictures on the map, drawn back to front ---------- */
    const E = engeller.map(e => {
      const t = YOL.taslar[e.tas];
      const g = svgEl('g', { class: 'ik-engel' });
      const golge = svgEl('ellipse', { class: 'ik-golge', cx: t.x, cy: t.y + e.dy * 0.6, rx: e.w * 0.46, ry: e.w * 0.12 });
      const yarik = e.yarik ? svgEl('path', { class: 'ik-yarik', d: yarikYolu(t.x, t.y + e.dy, e.w) }) : null;
      const hale = svgEl('ellipse', { fill: 'url(#ik-h)', cx: t.x, cy: t.y - (e.oy === 1 ? e.w * 0.35 : 0), rx: e.w * 0.9, ry: e.w * 0.75, opacity: 0 });
      const on = svgEl('image', { href: RESIM(e.on), width: 380, height: BOY[e.on], preserveAspectRatio: 'none' });
      const son = svgEl('image', { href: RESIM(e.son), width: 380, height: BOY[e.son], preserveAspectRatio: 'none', opacity: 0 });
      const ek = e.ek ? svgEl('image', { href: RESIM(e.ek.ad), width: 380, height: BOY[e.ek.ad], preserveAspectRatio: 'none' }) : null;
      // two tiny flies over the mud
      const sinekler = e.tur === 'temizle' ? [0, 1].map(() => {
        const f = svgEl('g', { class: 'ik-sinek' });
        f.innerHTML = '<ellipse cx="-1.4" cy="-2.6" rx="2" ry="3" class="ik-kanat"/><ellipse cx="1.4" cy="-2.6" rx="2" ry="3" class="ik-kanat"/><ellipse rx="2.8" ry="2.2" fill="#1b1b1f"/>';
        return f;
      }) : [];
      if (e.oy === 1 && e.tur !== 'eri') g.append(golge);
      if (yarik) g.append(yarik);
      if (ek) g.append(ek);
      g.append(hale, son, on, ...sinekler);
      return { ...e, t, g, on, son, ekImg: ek, hale, golge, sinekler, d: { s: 1, o: 1, x: 0, y: 0, sx: 1, sy: 1, yon: 1 }, d2: { s: 1, o: 0, x: 0, y: 0, sx: 1, sy: 1 },
        d3: { s: 1, o: 1, x: 0, y: 0, sx: 1, sy: 1 }, acik: false, ilk: true, faz: Math.random() * 6 };
    });
    for (const e of [...E].sort((a, b) => a.t.y - b.t.y)) engelG.append(e.g);
    // the crack under the old planks: a dark, jagged gap across the path
    function yarikYolu(x, y, w) {
      const rx = w * 0.56, ry = w * 0.2;
      let d = '';
      for (let i = 0; i <= 16; i++) {
        const a = i / 16 * Math.PI * 2, j = i % 2 ? 0.86 : 1;
        d += (i ? 'L' : 'M') + (x + Math.cos(a) * rx * j).toFixed(1) + ' ' + (y + Math.sin(a) * ry * j).toFixed(1);
      }
      return d + 'Z';
    }
    // an obstacle's pictures as its numbers say (scale, opacity, offsets; ates also flickers)
    let titrek = 1, titrekX = 1;
    function engelCiz(e) {
      const yer = (img, name, w, oy, sy, d) => {
        const k = w / 380, h = BOY[name];
        img.setAttribute('transform', 'translate(' + (e.t.x + (d.x || 0)).toFixed(1) + ' ' + (e.t.y + e.dy + (d.y || 0)).toFixed(1) + ') scale(' +
          (k * d.s * d.sx).toFixed(4) + ' ' + (k * d.s * d.sy * sy).toFixed(4) + ') translate(-190 ' + (-h * oy).toFixed(1) + ')');
        img.setAttribute('opacity', Math.max(0, Math.min(1, d.o)).toFixed(3));
      };
      const fl = e.tur === 'son' && !e.acik ? { ...e.d, sy: e.d.sy * titrek, sx: e.d.sx * titrekX } : { ...e.d, sx: e.d.sx * (e.d.yon || 1) };
      yer(e.on, e.on.getAttribute('href').split('/').pop().split('.')[0], e.w, e.oy, e.sy, fl);
      yer(e.son, e.son.getAttribute('href').split('/').pop().split('.')[0], e.w2, e.oy2 ?? e.oy, e.sy2 ?? e.sy, e.d2);
      if (e.ekImg) yer(e.ekImg, e.ek.ad, e.ekW, 0.5, e.ek.sy, { ...e.d3, x: e.ek.x * e.t.w + e.d3.x, y: e.ek.y * e.t.w + e.d3.y });
      if (e.golge.isConnected) {
        const s = e.tur === 'kucul' ? e.d.s : 1;
        e.golge.setAttribute('rx', (e.w * 0.46 * s).toFixed(1)); e.golge.setAttribute('ry', (e.w * 0.12 * s).toFixed(1));
      }
    }
    // the short plank lies over the crack's left half; LONG stretches it to the far side (its left end stays)
    for (const e of E) if (e.tur === 'uza') { e.d.sx = 0.5; e.d.x = -e.w * 0.25; }
    E.forEach(engelCiz);

    /* ---------- the wizard ---------- */
    const wiz = { x: YOL.taslar[0].x, y: YOL.taslar[0].y, poz: 'buyucu', yon: 1, zip: 0 };
    function buyucuCiz() {
      const k = boyAt(wiz.y) / BUYUCU.boy;
      buyucuG.setAttribute('transform', 'translate(' + wiz.x.toFixed(1) + ' ' + (wiz.y - wiz.zip).toFixed(1) + ') scale(' + (k * wiz.yon).toFixed(4) + ' ' + k.toFixed(4) + ')');
    }
    // (every pose is in the page from the start and only its opacity changes: an <image> with display none is not fetched until
    // it is shown, so on a phone the walking pictures came in only while he walked and he seemed to jump to the next stone)
    const poz = name => { wiz.poz = name; for (const p of pozlar) p.setAttribute('opacity', p.dataset.poz === name ? 1 : 0); };
    alan.style.background = 'linear-gradient(#1a2a1ed9, #1a2a1ed9), url(' + RESIM('yol') + ') center / cover';   // what the whole path leaves free
    ingilizceOyunlari.resimHazir?.(POZLAR.map(RESIM));
    const asaUcu = () => { const k = boyAt(wiz.y) / BUYUCU.boy; return { x: wiz.x + (BUYUCU.uc.x - BUYUCU.ayak.x) * k * wiz.yon, y: wiz.y + (BUYUCU.uc.y - BUYUCU.ayak.y) * k }; };
    buyucuCiz();

    /* ---------- the camera: the whole path, or close to an obstacle, or with the wizard ---------- */
    const cam = { x: YOL.W / 2, y: YOL.H / 2, s: 0.4 };
    let hedefCam = null; // a function giving the camera's aim now
    const olc = () => ({ w: alan.clientWidth, h: alan.clientHeight, t: alt.offsetHeight });
    function genel() {
      const { w, h, t } = olc();
      return { x: YOL.W / 2, y: YOL.H / 2, s: Math.min(w / YOL.W, (h - t - 8) / YOL.H) };
    }
    function yakin(i, x = null, y = null) {
      const { w, h, t } = olc(), e = E[i];
      const fx = x ?? wiz.x, fy = y ?? wiz.y, hb = boyAt(fy);
      // the wizard and the obstacle both in sight, the obstacle about 40 % of the box wide when they are close
      const eh = e.w * (BOY[e.on.getAttribute('href').split('/').pop().split('.')[0]] / 380) * e.sy;
      const ey0 = e.t.y + e.dy - eh * e.oy, ey1 = ey0 + eh;
      const x0 = Math.min(fx - hb * 0.4, e.t.x - e.w * 0.55), x1 = Math.max(fx + hb * 0.4, e.t.x + e.w * 0.55);
      const y0 = Math.min(fy - hb * 1.05, ey0), y1 = Math.max(fy + hb * 0.08, ey1);
      // (they stay in the part under the spell scroll)
      const ps = parsomen.offsetHeight + 64, room = Math.max(100, h - t - 8 - ps);
      const s = Math.max(genel().s, Math.min(0.42 * w / e.w, 0.88 * w / (x1 - x0), 0.8 * room / (y1 - y0), 3.2));
      return sinirla({ x: (x0 + x1) / 2, y: (y0 + y1) / 2 - ps / 2 / s, s });
    }
    // the camera never shows past the map's top or bottom (its sides may show the darker copies)
    function sinirla(p) {
      const { w, h, t } = olc(), vw = w / p.s, vh = Math.max(120, h - t - 8) / p.s;
      if (vw < YOL.W) p.x = Math.max(vw / 2, Math.min(YOL.W - vw / 2, p.x));
      else p.x = YOL.W / 2;
      if (vh < YOL.H) p.y = Math.max(vh / 2, Math.min(YOL.H - vh / 2, p.y));
      else p.y = YOL.H / 2;
      return p;
    }
    function camCiz() {
      const { w, h, t } = olc(), room = Math.max(120, h - t - 8);
      dunya.style.transform = 'translate(' + (w / 2 - cam.x * cam.s).toFixed(1) + 'px, ' + (room / 2 - cam.y * cam.s).toFixed(1) + 'px) scale(' + cam.s.toFixed(4) + ')';
    }
    const kutu = p => { const { w, h, t } = olc(), room = Math.max(120, h - t - 8); return { x: w / 2 + (p.x - cam.x) * cam.s, y: room / 2 + (p.y - cam.y) * cam.s }; };
    async function camGit(fn, ms = 1000) {
      hedefCam = null;
      const from = { ...cam };
      await tween(ms, k => { const to = fn(), e = smooth(k); cam.x = lerp(from.x, to.x, e); cam.y = lerp(from.y, to.y, e); cam.s = lerp(from.s, to.s, e); camCiz(); }, alive);
      hedefCam = fn;
    }
    const ro = new ResizeObserver(() => {
      raf.classList.toggle('genis', alan.clientWidth / alan.clientHeight > 1.05 || alan.clientWidth >= 600);
      if (hedefCam) Object.assign(cam, hedefCam());
      parsomenYer();
      camCiz();
    });
    ro.observe(alan);

    /* ---------- the spell scroll (Sihirli Bardak's) ---------- */
    const parsomen = document.createElement('div');
    parsomen.className = 'bd-parsomen';
    parsomen.innerHTML = B().PARSOMEN + '<div class="bd-ps-isiltilar" aria-hidden="true">' + '<i>✦</i>'.repeat(6) + '</div><div class="bd-ps-yazi"></div>' +
      '<button type="button" class="ik-ipucu-dugme" aria-label="İpucu" hidden>💡</button>';
    const psYazi = parsomen.querySelector('.bd-ps-yazi'), isiltilar = [...parsomen.querySelectorAll('.bd-ps-isiltilar i')];
    [[8, 4], [92, 6], [30, -4], [70, 98], [4, 90], [96, 92]].forEach(([x, y], i) => { isiltilar[i].style.left = x + '%'; isiltilar[i].style.top = y + '%'; });
    const ipucuDugme = parsomen.querySelector('.ik-ipucu-dugme');
    let kelime = null, psIpucu = null;
    function parsomenYaz(n, metin, ipucu = false) {
      kelime = n;
      psIpucu = ipucu ? metin : null;
      parsomen.classList.toggle('kelime', !!n);
      if (n) psYazi.innerHTML = '<svg class="bd-ps-asa" viewBox="-40 -48 80 96" aria-hidden="true">' + asa(n) + '</svg>' +
        '<span class="bd-ps-sozler"><b lang="en" style="--c:' + (ASA[n].yazi || ASA[n].renk) + '">' + esc(n.toUpperCase()) + '</b><small lang="tr">' + esc(tr.get(n) || '') + '</small></span>';
      else psYazi.innerHTML = '<span class="bd-ps-davet' + (ipucu ? ' ik-ps-ipucu' : '') + '">' + esc(metin) + '</span>';
    }
    async function parsomenCevir(n, metin, ipucu = false) {
      await tween(130, k => { psYazi.style.transform = 'scale(' + (1 - k * 0.6).toFixed(3) + ')'; psYazi.style.opacity = String(1 - k); }, alive);
      parsomenYaz(n, metin, ipucu);
      await tween(260, k => { psYazi.style.transform = 'scale(' + (0.4 + 0.6 * easeOutBack(k)).toFixed(3) + ')'; psYazi.style.opacity = String(Math.min(1, k * 2)); }, alive);
      psYazi.style.transform = ''; psYazi.style.opacity = '';
    }
    parsomenYaz(null, 'Kuleye giden yolu aç!');
    alan.append(parsomen);
    let psUst = 62;
    function parsomenYer() {
      const w = alan.clientWidth;
      parsomen.style.width = Math.max(150, Math.min(w * 0.62, 380, alan.clientHeight * 0.25 * 400 / 150)) + 'px';
    }
    parsomen.onclick = () => { if (kelime) { sus(); say(kelime); } else if (psIpucu) trSoyle(psIpucu); };

    // every frame: the scroll floats and twinkles, the fire flickers
    ingilizceOyunlari.parca.frames((dt, t) => {
      parsomen.style.transform = 'translate(-50%, ' + (psUst + Math.sin(t * 1.4) * 4).toFixed(1) + 'px) rotate(' + (Math.sin(t * 0.9) * 0.8).toFixed(2) + 'deg)';
      isiltilar.forEach((e, i) => { const v = Math.max(0, Math.sin(t * 2.1 + i * 1.7)); e.style.opacity = (v * v).toFixed(2); e.style.transform = 'translate(-50%, -50%) scale(' + (0.5 + v * 0.7).toFixed(2) + ')'; });
      titrek = 1 + Math.sin(t * 9) * 0.045 + Math.sin(t * 13.7) * 0.02; titrekX = 1 + Math.sin(t * 7.3) * 0.025;
      for (const e of E) if (e.tur === 'son' && !e.acik) engelCiz(e);
      for (const e of E) if (!e.acik && !e.mesgul) bekle(e, dt, t);
      if (hedefCam && !yuruyor) { const to = hedefCam(); cam.x = lerp(cam.x, to.x, 0.2); cam.y = lerp(cam.y, to.y, 0.2); cam.s = lerp(cam.s, to.s, 0.2); camCiz(); }
    }, () => live.on && root.isConnected);

    // the living obstacles while they wait: the turtle crawls to and fro, the rabbit dashes to and fro, the mud blups
    function bekle(e, dt, t) {
      if (e.tur === 'kos') {
        const v = Math.sin(t * 0.5 + e.faz);
        e.d.x = v * e.t.w * 0.18; e.d.yon = Math.cos(t * 0.5 + e.faz) >= 0 ? 1 : -1; e.d.y = -Math.abs(Math.sin(t * 3)) * 1.2;
        engelCiz(e);
      } else if (e.tur === 'yavas') {
        const hiz = e.hiz || 3.2, a = t * hiz + e.faz;
        e.d.x = Math.sin(a) * e.t.w * 0.45; e.d.yon = Math.cos(a) >= 0 ? 1 : -1; e.d.y = -Math.abs(Math.sin(a * 3)) * e.t.w * 0.08;
        engelCiz(e);
      } else if (e.tur === 'temizle') {
        e.sinekler.forEach((f, i) => {
          const a = t * (2.2 + i * 0.7) + i * 3, sc = e.t.w / 90;
          f.setAttribute('transform', 'translate(' + (e.t.x + Math.cos(a) * e.w * 0.3).toFixed(1) + ' ' + (e.t.y + e.dy - e.w * 0.12 + Math.sin(a * 1.6) * e.w * 0.08).toFixed(1) + ') scale(' + sc.toFixed(2) + ')');
          f.querySelectorAll('.ik-kanat').forEach(w => w.setAttribute('ry', (1 + Math.abs(Math.sin(t * 50 + i)) * 2.2).toFixed(2)));
        });
        if (Math.random() > dt * 1.6) return;
        const p = kutu({ x: e.t.x + (Math.random() - 0.5) * e.w * 0.6, y: e.t.y + e.dy + (Math.random() - 0.5) * e.w * 0.15 });
        ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#6b3f22', '#8b5a2b'], symbols: ['○', '◦'], count: 2, spread: 8, fall: -10 });
      }
    }

    /* ---------- spells ---------- */
    async function kivilcim(from, to) {
      const g = svgEl('g');
      const r = boyAt(to.y) * 0.08;
      g.innerHTML = '<circle r="' + (r * 2.2) + '" fill="#ffe066" opacity=".35"/><circle r="' + r + '" fill="#fff6bf"/><path d="M0 ' + (-r * 2) + ' L' + (r * 0.5) + ' ' + (-r * 0.5) + ' L' + (r * 2) +
        ' 0 L' + (r * 0.5) + ' ' + (r * 0.5) + ' L0 ' + (r * 2) + ' L' + (-r * 0.5) + ' ' + (r * 0.5) + ' L' + (-r * 2) + ' 0 L' + (-r * 0.5) + ' ' + (-r * 0.5) + ' Z" fill="#ffd43b"/>';
      kivilcimG.append(g);
      let son = 0;
      await tween(560, k => {
        const e = smooth(k), x = lerp(from.x, to.x, e), y = lerp(from.y, to.y, e) - Math.sin(k * Math.PI) * boyAt(to.y) * 0.6;
        g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (k * 360).toFixed(0) + ')');
        if (k - son > 0.12) {
          son = k;
          const p = kutu({ x, y });
          ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#ffe066', '#fff3bf', '#fcc419'], symbols: ['✦', '•'], count: 3, spread: 18, fall: 16 });
        }
      }, alive);
      g.remove();
    }
    const engelOrta = e => ({ x: e.t.x, y: e.t.y + e.dy - e.w * (e.oy === 1 ? 0.4 : 0) * e.sy });
    const parca = (e, colours, symbols, count = 14, spread = 1) => {
      const p = kutu(engelOrta(e));
      ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours, symbols, count, spread: Math.max(40, e.w * cam.s * 0.7 * spread), fall: 18 });
    };
    function parla(e) {
      e.hale.animate([{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], { duration: 1400, easing: 'ease-out' });
    }
    // the right wand's change, kind by kind
    async function ac(e) {
      const D = e.d, D2 = e.d2;
      const cizH = () => engelCiz(e);
      if (e.tur === 'buyu') {        // the mushroom grows and fills the hole
        parca(e, ['#fa5252', '#ffffff', '#ffe066'], ['✦', '★', '•']);
        await tween(900, k => { D.o = 1 - Math.min(1, k * 2.5); D2.o = Math.min(1, k * 2.5); D2.s = 0.6 + 0.4 * easeOutBack(k); cizH(); }, alive);
      } else if (e.tur === 'kucul') { // the rock shrinks to a pebble, hopping
        parca(e, ['#868e96', '#adb5bd', '#495057'], null, 16);
        await tween(1000, k => { D.s = 1 - 0.82 * easeOutBack(Math.min(1, k * 1.15)); D.y = -Math.abs(Math.sin(k * Math.PI * 2)) * e.w * 0.25 * (1 - k); cizH(); }, alive);
        D.y = 0;
      } else if (e.tur === 'pas') {  // the new lock rusts and falls, the gate opens
        parca(e, ['#a0522d', '#d9822b', '#8d6e4c', '#5c3d2e'], null, 22, 1.2);
        playCue('crack', { gain: 0.5 });
        await tween(1000, k => { D.o = 1 - smooth(Math.min(1, k * 1.4)); D2.o = smooth(Math.min(1, k * 1.4)); D.x = Math.sin(k * 40) * 3 * (1 - k); cizH(); }, alive);
      } else if (e.tur === 'yeni') { // the old planks turn new
        parca(e, ['#ffd43b', '#fff3bf', '#f783ac'], ['✦', '★'], 18);
        await tween(900, k => { D.o = 1 - smooth(k); D2.o = smooth(k); D2.s = 1.08 - 0.08 * easeOutBack(k); cizH(); }, alive);
      } else if (e.tur === 'eri') {  // the ice melts into a puddle
        parca(e, ['#74c0fc', '#a5d8ff', '#ffffff'], null, 16);
        await tween(1300, k => { D.sy = 1 - 0.92 * smooth(k); D.sx = 1 + 0.18 * smooth(k); D.o = 1 - smooth(Math.max(0, (k - 0.55) / 0.45));
          D2.o = smooth(Math.min(1, k * 1.6)); D2.sx = 0.35 + 0.65 * smooth(k); cizH(); }, alive);
      } else if (e.tur === 'uza') {  // the short plank stretches to the far side of the crack
        parca(e, ['#c8915a', '#ffe066', '#fff3bf'], ['✦', '•'], 12);
        await tween(1000, k => { const q = easeOutBack(k); D.sx = 0.5 + 0.5 * q; D.x = -e.w * 0.25 * (1 - q); cizH(); }, alive);
      } else if (e.tur === 'sarmasik') { // the hanging vines draw up into the arch
        parca(e, ['#51cf66', '#2f9e44', '#94d82d'], ['❦', '•'], 16);
        await tween(1100, k => { const q = smooth(k); D.o = 1 - q; D2.o = q; D.sy = 1 - 0.25 * q; cizH(); }, alive);
      } else if (e.tur === 'temizle') { // a heap of soap foam covers the mud, then foam and mud go, the flies fly off
        const kopuk = svgEl('g', { class: 'ik-kopuk' });
        const top = [];
        for (let i = 0; i < 26; i++) {
          const a = Math.random() * Math.PI * 2, d = Math.sqrt(Math.random());
          const c = svgEl('circle', { cx: (e.t.x + Math.cos(a) * d * e.w * 0.42).toFixed(1), cy: (e.t.y + e.dy + Math.sin(a) * d * e.w * 0.15 - Math.random() * e.w * 0.12).toFixed(1), r: 0 });
          kopuk.append(c);
          top.push({ c, r: e.w * (0.05 + Math.random() * 0.07), gec: Math.random() * 0.4 });
        }
        e.g.append(kopuk);
        await tween(700, k => { for (const b of top) b.c.setAttribute('r', (b.r * easeOutBack(Math.max(0, Math.min(1, (k - b.gec) / (1 - b.gec))))).toFixed(1)); }, alive);
        parca(e, ['#ffffff', '#e3fafc', '#c5f6fa'], ['○', '◯', '✦'], 18, 1.1);
        D.o = 0; cizH();
        e.sinekler.forEach(f => f.animate([{ opacity: 1, transform: f.getAttribute('transform') }, { opacity: 0, transform: f.getAttribute('transform') + ' translate(0 -40)' }], { duration: 600, fill: 'forwards' }));
        await wait(350);
        await tween(700, k => { kopuk.setAttribute('opacity', (1 - smooth(k)).toFixed(2)); }, alive);
        kopuk.remove();
      } else if (e.tur === 'domuz') { // the clean water turns to mud, the pig hops into it laughing and moves to the side
        const D3 = e.d3;
        await tween(600, k => { D3.o = 1 - k; cizH(); }, alive);
        parca(e, ['#8b5a2b', '#6b3f22', '#a9744f'], ['●', '•'], 14);
        await tween(700, k => { D.y = -Math.sin(k * Math.PI) * e.t.w * 0.35; D.x = e.ek.x * e.t.w * k; D2.x = D.x; D2.y = D.y; D.o = 1 - smooth(Math.max(0, (k - 0.5) * 2)); D2.o = smooth(Math.max(0, (k - 0.5) * 2)); cizH(); }, alive);
      } else if (e.tur === 'kos') {  // the turtle dashes off in a cloud of dust
        e.mesgul = true;
        const x0 = D.x; D.yon = 1;
        parca(e, ['#d9c59a', '#c8b07a', '#ffffff'], ['●', '•'], 12);
        await tween(900, k => { D.x = x0 + easeInK(k) * e.t.w * 3; D.y = -Math.abs(Math.sin(k * 40)) * 2; D.o = 1 - smooth(Math.max(0, (k - 0.6) / 0.4)); cizH();
          if (Math.random() < 0.3) { const p = kutu({ x: e.t.x + D.x - e.w * 0.4, y: e.t.y + e.dy }); ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#d9c59a', '#e9dcc0'], symbols: ['●'], count: 2, spread: 12, fall: -6 }); } }, alive);
      } else if (e.tur === 'yavas') { // the rabbit slows down, sits and moves to the edge
        e.mesgul = true;
        const x0 = D.x;
        await tween(1000, k => { D.x = lerp(x0, e.t.w * 0.55, smooth(k)); D.y = -Math.abs(Math.sin(k * 6)) * e.t.w * 0.06 * (1 - k); D.yon = 1; cizH(); }, alive);
        D2.x = D.x;
        await tween(500, k => { D.o = 1 - k; D2.o = k; cizH(); }, alive);
      } else if (e.tur === 'son') {  // the fire goes out: ice crystals, steam, the charred logs
        parca(e, ['#e7f5ff', '#a5d8ff', '#ffffff'], ['❄', '✦', '•'], 18);
        await tween(1100, k => { D.s = 1 - 0.75 * smooth(k); D.o = 1 - smooth(k); D2.o = smooth(Math.min(1, k * 1.5)); cizH(); }, alive);
      }
      e.acik = true;
    }
    // a wrong wand that is the obstacle's opposite: it does the opposite, then the obstacle comes back as it was
    async function ters(e) {
      const D = e.d;
      const cizH = () => engelCiz(e);
      const nabiz = (amt, ms = 1100) => tween(ms, k => { D.s = 1 + amt * Math.sin(k * Math.PI); cizH(); }, alive);
      if (e.tur === 'buyu') await nabiz(-0.4);                                       // SMALL: the little mushroom gets smaller still
      else if (e.tur === 'kucul') { parca(e, ['#868e96', '#adb5bd'], null, 8); await nabiz(0.35); }   // BIG: the rock grows
      else if (e.tur === 'pas') { parca(e, ['#ffd43b', '#fff3bf'], ['✦', '★'], 14); await nabiz(0.06, 900); } // NEW: the gate shines newer
      else if (e.tur === 'yeni') {                                                   // OLD: the old planks crumble more
        parca(e, ['#6c5f4b', '#8d7b62', '#4a4033'], null, 12);
        await tween(1000, k => { D.x = Math.sin(k * 50) * 4 * Math.sin(k * Math.PI); D.sy = 1 - 0.08 * Math.sin(k * Math.PI); cizH(); }, alive);
        D.x = 0; D.sy = 1;
      } else if (e.tur === 'eri') { parca(e, ['#ffffff', '#e7f5ff'], ['❄'], 12); await nabiz(0.28); }      // COLD: the ice grows
      else if (e.tur === 'son') { parca(e, ['#ff922b', '#ffd43b', '#fa5252'], ['•', '✦'], 16); await nabiz(0.38); } // HOT: the fire flares
      else if (e.tur === 'uza') {                                                    // SHORT: the plank gets shorter still
        await tween(1000, k => { const q = Math.sin(k * Math.PI); D.sx = 0.5 - 0.25 * q; D.x = -e.w * 0.25 - e.w * 0.125 * q; cizH(); }, alive);
        D.sx = 0.5; D.x = -e.w * 0.25;
      } else if (e.tur === 'sarmasik') { parca(e, ['#51cf66', '#2f9e44'], ['❦'], 10); await tween(1000, k => { D.sy = 1 + 0.08 * Math.sin(k * Math.PI); cizH(); }, alive); D.sy = 1; } // LONG: the vines grow longer
      else if (e.tur === 'temizle') { parca(e, ['#6b3f22', '#8b5a2b'], ['●'], 10); await nabiz(0.25); }  // DIRTY: the mud spreads
      else if (e.tur === 'domuz') {                                                  // CLEAN: the water shines, the pig stays sad
        const p = kutu({ x: e.t.x + e.ek.x * e.t.w, y: e.t.y + e.dy + e.ek.y * e.t.w });
        ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#ffffff', '#a5d8ff', '#ffe066'], symbols: ['✦', '★'], count: 12, spread: 40, fall: 4 });
        await tween(900, k => { e.d3.s = 1 + 0.12 * Math.sin(k * Math.PI); cizH(); }, alive); e.d3.s = 1;
      } else if (e.tur === 'kos') {                                                  // SLOW: the turtle stops and dozes off
        e.mesgul = true;
        for (let i = 0; i < 3; i++) setTimeout(() => { if (!live.on) return; const p = kutu({ x: e.t.x + e.d.x + e.w * 0.3, y: e.t.y + e.dy - e.w * 0.3 }); ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#495057', '#868e96'], symbols: ['z', 'Z'], count: 2, spread: 14, fall: -30 }); }, i * 400);
        await wait(1500);
        e.mesgul = false;
      } else if (e.tur === 'yavas') { e.hiz = 7; await wait(1400); e.hiz = 3.2; }    // FAST: the rabbit dashes faster still
      cizH();
    }
    async function pof(e) {
      const p = kutu(engelOrta(e));
      ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#adb5bd', '#ced4da', '#e9ecef'], symbols: ['●', '●', '•'], count: 12, spread: 40, fall: -20 });
      playCue('retry', { gain: 0.45 });
      // he shrugs: a little shake
      await tween(600, k => { wiz.x += Math.sin(k * 30) * 0.6 * (1 - k); wiz.zip = Math.sin(k * Math.PI) * boyAt(wiz.y) * 0.03; buyucuCiz(); }, alive);
      wiz.zip = 0; buyucuCiz();
    }

    /* ---------- the game's steps ---------- */
    let adim = -1, durum = 'basla', busy = false, yuruyor = false;
    // 💡 (and the obstacle) while the wizard waits at it: its clue on the scroll, said in Turkish
    const dugmeGoster = on => { ipucuDugme.hidden = !on; };
    const davet = () => { dugmeGoster(true); return parsomenCevir(null, 'Hangi değnek?'); };
    function ipucu(soyle = true) {
      const e = E[adim];
      if (!e || durum !== 'soru') return;
      dugmeGoster(true);
      if (psIpucu !== e.ipucu) parsomenCevir(null, e.ipucu, true);
      if (soyle) trSoyle(e.ipucu);
    }
    ipucuDugme.onclick = ev => {
      ev.stopPropagation();
      ipucuDugme.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2) rotate(8deg)' }, { transform: 'scale(1)' }], { duration: 300 });
      ipucu();
    };
    engelG.addEventListener('click', ev => {
      const e = E[adim];
      if (e && durum === 'soru' && !busy && e.g.contains(ev.target)) ipucu();
    });
    async function sec(n) {
      if (busy || durum !== 'soru' || !live.on) { sus(); say(n); return; }
      busy = true;
      dugmeGoster(false);
      const e = E[adim], dogru = n === e.n;
      poz('buyucu-asa');
      playCue('star', { gain: 0.5 });
      await kivilcim(asaUcu(), engelOrta(e));
      if (!live.on) return;
      B().sesEfekti(n);
      parsomenCevir(n);
      const soz = B().sozSoyle(n, () => live.on && durum !== 'gecis2');
      if (e.ilk) { e.ilk = false; c.sonuc?.(e.n, dogru); }
      if (dogru) {
        parla(e);
        bar.biten(adim + 1);
        playCue('correct', { gain: 0.45 });
        buttons.get(n).classList.remove('ipucu-kalici');
        // and a word of praise after the word
        soz.then(() => { if (live.on) say(OVGU[Math.floor(Math.random() * OVGU.length)]); });
        await ac(e);
        if (!live.on) return;
        poz('buyucu');
        durum = 'gecis';
        ileriGoster(adim === E.length - 1 ? 'Next ▶' : 'Next ▶');
      } else {
        // two wrong tries: the right wand glows until it is tapped
        e.yanlis = (e.yanlis || 0) + 1;
        if (e.yanlis >= 2) buttons.get(e.n).classList.add('ipucu-kalici');
        if (n === ZIT[e.n]) await ters(e);
        else { poz('buyucu'); await pof(e); }
        if (!live.on) return;
        poz('buyucu');
        await wait(500);
        // the first wrong wand: the clue comes by itself; after that it stays on the scroll
        if (live.on && durum === 'soru') ipucu(e.yanlis === 1);
      }
      busy = false;
    }
    function ileriGoster(yazi) {
      ileri.textContent = yazi;
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    // the wizard walks through points (the camera with him), with his two walking pictures, a little hop at each step
    // the wizard walks (about two thirds of his height a second, a step every 0.26 s), the camera going with him toward camFn's aim
    // (the next obstacle) or just following him
    const ADIM = 260;
    async function yuru(noktalar, camFn = null) {
      yuruyor = true;
      hedefCam = null;
      for (const [x, y] of noktalar) {
        const x0 = wiz.x, y0 = wiz.y, L = Math.hypot(x - x0, y - y0);
        if (L < 1) continue;
        wiz.yon = x < x0 - 2 ? -1 : 1;
        const ms = Math.max(500, L / (boyAt(y0) * 0.65) * 1000);
        await tween(ms, k => {
          wiz.x = lerp(x0, x, k); wiz.y = lerp(y0, y, k);
          const adimNo = Math.floor(performance.now() / ADIM) % 2;
          poz(adimNo ? 'buyucu-yuru2' : 'buyucu-yuru1');
          wiz.zip = Math.abs(Math.sin(performance.now() / ADIM * Math.PI)) * boyAt(wiz.y) * 0.035;
          buyucuCiz();
          const to = camFn ? camFn() : sinirla({ x: wiz.x, y: wiz.y - boyAt(wiz.y) * 0.4, s: cam.s });
          cam.x = lerp(cam.x, to.x, 0.06); cam.y = lerp(cam.y, to.y, 0.06); cam.s = lerp(cam.s, to.s, 0.06); camCiz();
        }, alive);
      }
      wiz.zip = 0; wiz.yon = 1;
      poz('buyucu'); buyucuCiz();
      yuruyor = false;
    }
    async function sonraki() {
      ileri.hidden = true;
      busy = true;
      if (adim >= 0) {
        const e = E[adim], i = adim + 1;
        const yol = [...(YOL.ara[e.tas - 1] || []), [e.t.x, e.t.y]];
        // the open gate is the one obstacle that stays tall: once he has gone through it, it turns see-through, so it never
        // hides the obstacle behind it
        await yuru(yol, i < E.length ? () => yakin(i) : null);
        if (!live.on) return;
        if (e.tur === 'pas' || e.uzun) e.g.animate([{ opacity: 1 }, { opacity: 0.4 }], { duration: 500, fill: 'forwards' });
      }
      adim++;
      if (adim >= E.length) return final();
      await camGit(() => yakin(adim), adim ? 450 : 1300);
      if (!live.on) return;
      await wait(250);
      if (!live.on) return;
      durum = 'soru';
      bar.soru(adim);
      root.dataset.soru = E[adim].n;   // for the trials (dene sinama)
      davet();
      busy = false;
    }
    async function final() {
      durum = 'son';
      await yuru([...YOL.kapi]);
      if (!live.on) return;
      poz('buyucu-sevinc');
      playCue('island', { gain: 0.7 });
      await tween(700, k => { wiz.zip = Math.sin(k * Math.PI) * boyAt(wiz.y) * 0.25; buyucuCiz(); }, alive);
      wiz.zip = 0; buyucuCiz();
      const p = kutu({ x: wiz.x, y: wiz.y - boyAt(wiz.y) * 0.6 });
      ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: zitler.map(z => ASA[z].renk), symbols: ['✦', '★', '✦', '•'], count: 26, spread: 150, fall: 10 });
      parsomenCevir(null, 'Kuleye ulaştın! 🎉');
      // what was learned: each obstacle as it was, with its word; tapping one says it
      const ozet = document.createElement('div');
      ozet.className = 'ik-ozet';
      ozet.innerHTML = E.map(e => '<button type="button" class="ik-ozet-kart" data-n="' + e.n + '"><img src="' + e.on.getAttribute('href') + '" alt="" draggable="false"><b lang="en" style="--c:' +
        (ASA[e.n].yazi || ASA[e.n].renk) + '">' + e.n.toUpperCase() + '</b></button>').join('') +
        '<div class="ik-ozet-alt"><button type="button" class="ik-yeniden">🔄 Yeniden oyna</button></div>';
      alt.prepend(ozet);
      ozet.querySelectorAll('.ik-ozet-kart').forEach((b, i) => {
        b.onclick = () => { b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 300 }); sus(); say(b.dataset.n); };
        b.animate([{ opacity: 0, transform: 'translateY(20px) scale(.5)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 90, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      });
      ozet.querySelector('.ik-yeniden').onclick = () => { playCue('tap'); stop(); c.yeniden?.(); };
      raf.style.display = 'none';
      ileri.textContent = 'Next Stage ▶';
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' })
        .finished.then(() => { if (live.on) ileri.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'translateY(0)' }], { duration: 1600, iterations: Infinity, easing: 'ease-in-out' }); }, () => {});
      busy = false;
    }

    for (const [n, b] of buttons) b.onclick = () => {
      b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12) rotate(-6deg)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      sec(n);
    };
    ileri.onclick = () => {
      playCue('tap');
      if (durum === 'son') { stop(); c.bitti(); return; }
      if (busy && durum !== 'basla') return;
      sonraki();
    };
    function stop() { live.on = false; sus(); ro.disconnect(); }
    // the whole path first
    raf.classList.toggle('genis', alan.clientWidth / alan.clientHeight > 1.05 || alan.clientWidth >= 600);
    parsomenYer();
    hedefCam = genel;
    Object.assign(cam, genel());
    camCiz();
    // the tap that opens the game is its Start
    ileri.style.visibility = 'hidden';
    englishUstBar.hazir(root).then(() => setTimeout(() => { ileri.style.visibility = ''; if (live.on && durum === 'basla') sonraki(); }, 900));
    return stop;
  }

  return { oyna, YOLLAR };
})();
