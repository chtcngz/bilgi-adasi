// Sihirli Değnek Atölyesi (English for Kids, Ada 3 · Dış Görünüş, the owner 11.12.2026): the game of the etap Boy, Yaş ve Genel
// Görünüş (degnek: true in kelimeler.js), in place of its cards. The wizard of Ada 2 (assets/images/english/zit/buyucu*) stands on
// the rug at the top of his tower (the owner's room: assets/images/english/degnek/oda.webp, wide, 1248 × 832; oda-dikey.webp,
// tall, 832 × 1248: a wide box gets the wide one), a bear stands on the round stone stage in the middle, and his wand turns the
// bear into the word's look. Ada 2's spell scroll (englishBardak.PARSOMEN) floats at the top and shows the word and its Turkish.
//   Every word has a wand (englishBardak.asa with ASA3's tips: tall an up arrow, short a down arrow, young a sprout, old an
//   hourglass, fat a widening ring, slim a narrowing one, strong a lightning bolt, weak an empty battery), all eight on the wooden
//   shelf under the room in pairs of opposites, as in Ada 2's Büyücünün Sihri (the owner, 0.315.0).
//   1 (tanıtım): the child taps the wands in any order: the wand's spark flies to the bear, a gold puff, and the bear changes;
//     the scroll shows the word, the word is said; 3 s later (BEKLE) the bear turns back into the plain bear. A tried wand keeps
//     its ✓, a pair whose both wands are tried gets a gold ↔. Every wand tried: the wizard cheers, Next Stage ▶. ⏭ Atla.
//   2 (sınama, 8 questions): every word once, in a new order. The word is said (tapping the scroll or the bear says it again; no 🔊, the owner 0.317.0) and the child taps its wand
//     among all eight. The right one: the spell as in 1, stars, the next question. A wrong one: it turns red and shakes, it is
//     said, a puff of grey smoke round the bear, and the word asked is said again; after the second wrong one the right one
//     glows. A word's first try is saved (c.sonuc(word, right)). At the end the wizard cheers, Next Stage ▶ (it ends the etap).
// The bear (the owner's pictures, cut out of one sheet: degnek/ayi-<word>.webp, ayi-normal the plain bear) is drawn on a canvas:
// TALL has no picture of its own, it is the plain bear with its body and legs stretched (its head and feet as they are), so it
// grows before the child's eyes (the owner's idea, 11.12.2026).
// englishDegnek.oyna(c): c = { stage, asama: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }.
// Returns a stop function. englishDegnek.rozet(): the etap's picture on the path (HTML).
const englishDegnek = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/degnek/' + name + '.webp?v=1';
  const ZIT = name => 'assets/images/english/zit/' + name + '.webp?v=1';
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, draw, alive) => new Promise(resolve => {
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms); draw(k); if (k < 1 && alive()) requestAnimationFrame(step); else resolve(); };
    requestAnimationFrame(step);
  });
  const smooth = q => q * q * (3 - 2 * q);
  const easeOutBack = q => 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2);
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ---------- the bear ---------- */
  // each look's picture and its height as times the plain bear's (their feet stand on the stage)
  const AYI = { normal: 1, short: 0.62, young: 0.74, old: 0.96, fat: 0.95, slim: 1, strong: 1.05, weak: 1.02 };
  // TALL: the plain bear, the rows between its neck (boyun) and its feet (ayak), as parts of its height, stretched k times
  const UZA = { boyun: 0.556, ayak: 0.918, k: 2.38 };
  const gorunus = w => w === 'tall' ? { r: 'normal', k: UZA.k } : { r: AYI[w] ? w : 'normal', k: 1 };
  // every spell's sound: Ada 2's (englishBardak.sesEfekti)
  const SES = { tall: 'long', short: 'short', young: 'new', old: 'old', fat: 'big', slim: 'small', strong: 'fast', weak: 'slow' };
  // the wizard's frame (bardak.js's): his feet, the star of his wand in both poses, his height from the feet to the hat's tip
  const BUYUCU = { W: 638, H: 624, ayak: { x: 242, y: 608 }, uc: { dur: { x: 409, y: 322 }, asa: { x: 461, y: 122 } }, boy: 600 };
  // the two rooms, in their pictures' pixels: what must stay in sight over the buttons (gor: the wizard, the stage, the tall bear),
  // the wizard's feet and height, the bear's feet (the middle of the stage's top) and the plain bear's height
  const SAHNELER = {
    yatay: { resim: 'oda', W: 1248, H: 832, gor: { x0: 250, x1: 790, y0: 192, y1: 712 },
      buyucu: { x: 392, y: 688, h: 300 }, ayi: { x: 605, y: 504, h: 200 } },
    dikey: { resim: 'oda-dikey', W: 832, H: 1248, gor: { x0: 20, x1: 650, y0: 396, y1: 1035 },
      buyucu: { x: 172, y: 1008, h: 340 }, ayi: { x: 415, y: 754, h: 230 } }
  };
  const resimler = {};
  const yukle = () => { for (const r of Object.keys(AYI)) if (!resimler[r]) { const im = new Image(); im.src = RESIM('ayi-' + r); resimler[r] = im; } };

  // a word's wand (bardak.js draws it; ASA3: this etap's tips) and its colours
  const ASA = w => (typeof englishBardak !== 'undefined' && englishBardak.ASA3[w]) || { renk: '#b197fc', isaret: '' };
  const asaSvg = w => typeof englishBardak !== 'undefined' ? englishBardak.asa(ASA(w)) : '';

  function oyna(c) {
    const live = { on: true };
    const alive = () => live.on;
    const asama = c.asama === 2 ? 2 : 1;
    const words = (c.kelimeler || []).map(k => k[0]);
    const tr = new Map((c.kelimeler || []).map(([en, t]) => [en, t]));
    const ciftler = [];
    for (let i = 0; i < words.length; i += 2) ciftler.push(words.slice(i, i + 2));
    yukle();
    const PARSOMEN = typeof englishBardak !== 'undefined' ? englishBardak.PARSOMEN : '';
    c.stage.innerHTML = '<div class="rk bd dg"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">' + (asama === 1 ? '🪄 Kelimelere dokun, büyücü ayıyı dönüştürsün!' : '👂 Kelimeyi dinle, doğru yazıya dokun!') + '</p></div>' +
      '<div class="rk-alan"><div class="rk-yansimalar" aria-hidden="true">' + '<i></i>'.repeat(8) + '</div><div class="rk-resim dg-resim">' +
      '<i class="dg-hale" aria-hidden="true"></i>' +
      '<canvas class="dg-ayi" aria-hidden="true"></canvas>' +
      '<div class="bd-buyucu dg-buyucu"><img class="on" data-poz="dur" src="' + ZIT('buyucu') + '" alt="Büyücü" draggable="false">' +
      '<img data-poz="asa" src="' + ZIT('buyucu-asa') + '" alt="" draggable="false"><img data-poz="sevinc" src="' + ZIT('buyucu-sevinc') + '" alt="" draggable="false"></div>' +
      '</div>' +
      (asama === 1 ? '<button type="button" class="rk-atla" aria-label="Atla">Atla »</button>' : '') +
      '<div class="rk-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button>' +
      (asama === 2 ? '<div class="dg-noktalar" aria-hidden="true">' + '<i></i>'.repeat(words.length) + '</div>' : '') +
      '<div class="bd-raf dg-raf">' + ciftler.map((cf, i) => '<div class="bd-cift" data-i="' + i + '">' + cf.map((w, j) => (j ? '<i class="bd-cift-ok" aria-hidden="true">↔</i>' : '') +
        '<button type="button" class="bd-dugme" data-w="' + esc(w) + '" aria-label="' + esc(w) + '"><svg viewBox="-40 -48 80 96" aria-hidden="true">' + asaSvg(w) +
        '</svg><b lang="en">' + esc(w.toUpperCase()) + '</b><i class="rk-tik" aria-hidden="true">✓</i></button>').join('') + '</div>').join('') + '</div></div></div></div>';
    const root = c.stage.querySelector('.dg'), alan = root.querySelector('.rk-alan'), resim = root.querySelector('.rk-resim');
    const canvas = root.querySelector('.dg-ayi'), ctx = canvas.getContext('2d'), hale = root.querySelector('.dg-hale');
    const buyucu = root.querySelector('.dg-buyucu'), pozlar = [...buyucu.querySelectorAll('img')];
    const yansimalar = [...root.querySelectorAll('.rk-yansimalar i')];
    const alt = root.querySelector('.rk-alt'), ileri = root.querySelector('.rk-ileri'), raf = root.querySelector('.dg-raf');
    const buttons = new Map([...root.querySelectorAll('.bd-dugme')].map(b => [b.dataset.w, b]));
    const noktalar = [...root.querySelectorAll('.dg-noktalar i')];
    const atla = root.querySelector('.rk-atla');

    /* ---------- the room: it fills the box, cut at its sides rather than leaving out the wizard or the stage ---------- */
    let S = SAHNELER.dikey, olcek = 1, sol = 0, ustY = 0, psX = 0, psUst = 10;
    function sahneKur(ad) {
      S = SAHNELER[ad];
      resim.style.backgroundImage = 'url(' + RESIM(S.resim) + ')';
      for (const y of yansimalar) y.style.backgroundImage = resim.style.backgroundImage;
      const pct = (v, of) => (v / of * 100).toFixed(3) + '%';
      const k = S.buyucu.h / BUYUCU.boy;
      Object.assign(buyucu.style, { left: pct(S.buyucu.x - BUYUCU.ayak.x * k, S.W), top: pct(S.buyucu.y - BUYUCU.ayak.y * k, S.H),
        width: pct(BUYUCU.W * k, S.W), height: pct(BUYUCU.H * k, S.H) });
    }
    // the bear's canvas: as wide as 2.4 plain bears are tall, 1.75 high, its bottom in the middle on the stage
    const KUTU = { w: 2.4, h: 1.75 };
    function yerlestir() {
      if (!resim.isConnected) return;
      const w = alan.clientWidth, h = alan.clientHeight;
      if (!w || !h) return;
      const ad = w / h > 1.05 ? 'yatay' : 'dikey';
      if (SAHNELER[ad] !== S || !resim.style.backgroundImage) sahneKur(ad);
      // the eight wands in one row on a wide box, in two on a narrow one
      raf.classList.toggle('genis', w >= 560);
      const G = S.gor, t = alt.offsetHeight;
      // the room's scale and place; ust: the box's pixels at the top kept free for the scroll
      const yerles = (ust = 0) => {
        const s = Math.min(Math.max(w / S.W, h / S.H), w / (G.x1 - G.x0), Math.max(80, h - t - 8 - ust) / (G.y1 - G.y0));
        const cw = S.W * s, ch = S.H * s;
        let left = w / 2 - (G.x0 + G.x1) / 2 * s;
        left = cw >= w ? Math.max(w - cw, Math.min(0, left)) : (w - cw) / 2;
        // its bottom at the box's bottom (the floor goes on under the buttons), unless that would hide the rug under them
        let top = h - ch;
        if (top + G.y1 * s > h - t - 8) top = h - t - 8 - G.y1 * s;
        if (top + G.y0 * s < ust) top = ust - G.y0 * s;
        return { s, cw, ch, left, top };
      };
      // the scroll never hides the tall bear's head: on a wide box it floats at the top left, beside the bear, when there is
      // room for it there; otherwise at the top in the middle, with the room lowered under it
      const pw = Math.max(150, Math.min(w * 0.62, 380, h * 0.22 * 400 / 150)), ph = pw * 150 / 400;
      parsomen.style.width = pw + 'px';
      let L = yerles();
      const bx = L.left + S.ayi.x * L.s, yari = S.ayi.h * L.s * 0.6;
      if (10 + pw + 8 < bx - yari) { psX = 10 + pw / 2; psUst = 10; }
      else {
        psX = w / 2;
        psUst = atla && (w + pw) / 2 > atla.offsetLeft - 6 ? atla.offsetTop + atla.offsetHeight + 6 : 10;
        L = yerles(psUst + ph + 4);
      }
      parsomen.style.left = psX + 'px';
      const { s, cw, ch, left, top } = L;
      olcek = s; sol = left; ustY = top;
      Object.assign(resim.style, { width: Math.round(cw) + 'px', height: Math.round(ch) + 'px', left: Math.round(left) + 'px', top: Math.round(top) + 'px' });
      // the bear's canvas, in the room's pixels
      const hN = S.ayi.h * s, bw = hN * KUTU.w, bh = hN * KUTU.h, dpr = Math.min(2, window.devicePixelRatio || 1);
      Object.assign(canvas.style, { width: bw + 'px', height: bh + 'px', left: (S.ayi.x * s - bw / 2) + 'px', top: (S.ayi.y * s - bh) + 'px' });
      canvas.width = Math.round(bw * dpr); canvas.height = Math.round(bh * dpr);
      Object.assign(hale.style, { width: (hN * 1.9) + 'px', height: (hN * 1.9) + 'px', left: (S.ayi.x * s - hN * 0.95) + 'px', top: (S.ayi.y * s - hN * 1.45) + 'px' });
      ciz();
      // mirrored copies at its sides and under it (the floor)
      let k = 0;
      for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) {
        if (!dx && !dy) continue;
        const el = yansimalar[k++], x = left + dx * cw, y = top + dy * ch;
        const shows = dy >= 0 && x < w && x + cw > 0 && y < h && y + ch > 0;
        el.hidden = !shows;
        if (shows) Object.assign(el.style, { left: Math.round(x) + 'px', top: Math.round(y) + 'px', width: Math.round(cw) + 'px', height: Math.round(ch) + 'px',
          transform: 'scale(' + (dx ? -1 : 1) + ',' + (dy ? -1 : 1) + ')' });
      }
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);
    // a point of the room in the box's pixels
    const kutu = p => ({ x: sol + p.x * olcek, y: ustY + p.y * olcek });

    /* ---------- drawing the bear: its looks as layers (a spell fades one out and the next in), each { r, k, a, s } ---------- */
    let katmanlar = [{ r: 'normal', k: 1, a: 1, s: 1 }], nefes = 0, salla = 0;
    function katmanCiz(L) {
      const im = resimler[L.r];
      if (!im?.complete || !im.naturalWidth || L.a <= 0.002) return;
      const dpr = canvas.width / (parseFloat(canvas.style.width) || 1);
      const hN = S.ayi.h * olcek * dpr, H0 = hN * AYI[L.r] * L.s * (1 + nefes), W0 = H0 / (1 + nefes) * im.naturalWidth / im.naturalHeight;
      const cx = canvas.width / 2 + salla * hN, yb = canvas.height, iw = im.naturalWidth, ih = im.naturalHeight;
      ctx.globalAlpha = Math.min(1, L.a);
      if (Math.abs(L.k - 1) < 0.001) { ctx.drawImage(im, cx - W0 / 2, yb - H0, W0, H0); return; }
      // TALL: the feet as they are, the body and legs stretched, the head on top
      const a = UZA.boyun, f = UZA.ayak, hf = (1 - f) * H0, hm = (f - a) * H0 * L.k, hh = a * H0;
      ctx.drawImage(im, 0, f * ih, iw, (1 - f) * ih, cx - W0 / 2, yb - hf, W0, hf);
      ctx.drawImage(im, 0, a * ih, iw, (f - a) * ih, cx - W0 / 2, yb - hf - hm - 0.5, W0, hm + 1);
      ctx.drawImage(im, 0, 0, iw, a * ih, cx - W0 / 2, yb - hf - hm - hh, W0, hh + 0.5);
    }
    function ciz() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const L of katmanlar) katmanCiz(L);
      ctx.globalAlpha = 1;
    }
    for (const im of Object.values(resimler)) if (!im.complete) im.addEventListener('load', ciz, { once: true });
    // the bear's top in the room (for the spark and the puff)
    const ayiOrta = () => {
      const L = katmanlar[katmanlar.length - 1], g = L.k > 1 ? 1 + (L.k - 1) * (UZA.ayak - UZA.boyun) : AYI[L.r];
      return { x: S.ayi.x, y: S.ayi.y - S.ayi.h * g * 0.55 };
    };
    let simdi = 'normal';
    // the bear turns into `w`'s look (normal: the plain bear); a newer spell stops it (gen)
    let gen = 0;
    async function donustur(w) {
      const my = ++gen, hedef = gorunus(w), onceki = gorunus(simdi);
      simdi = w;
      const ust = katmanlar[katmanlar.length - 1];
      if (hedef.r === onceki.r && ust.r === hedef.r) {
        // the same picture (plain ↔ tall): it stretches or shrinks
        const k0 = ust.k;
        katmanlar = [ust];
        await tween(hedef.k > k0 ? 900 : 650, q => { if (gen !== my) return; ust.k = k0 + (hedef.k - k0) * easeOutBack(q); ust.a = 1; ust.s = 1; ciz(); }, () => live.on && gen === my);
        if (gen === my) { ust.k = hedef.k; ciz(); }
        return;
      }
      // another picture: the old look shrinks and fades in the puff, the new one pops up
      const eski = katmanlar.map(L => ({ ...L })), yeni = { r: hedef.r, k: hedef.r === 'normal' ? 1 : hedef.k, a: 0, s: 0.5 };
      katmanlar = [...eski, yeni];
      await tween(560, q => {
        if (gen !== my) return;
        for (const L of eski) { L.a = Math.max(0, 1 - q * 2); L.s = 1 - q * 0.25; }
        yeni.a = Math.min(1, q * 2); yeni.s = 0.5 + 0.5 * easeOutBack(q);
        ciz();
      }, () => live.on && gen === my);
      if (gen !== my || !live.on) return;
      yeni.a = 1; yeni.s = 1; katmanlar = [yeni];
      ciz();
      // TALL from another picture: back to the plain bear first, then it grows
      if (hedef.k !== yeni.k) {
        const k0 = yeni.k;
        await tween(900, q => { if (gen !== my) return; yeni.k = k0 + (hedef.k - k0) * easeOutBack(q); ciz(); }, () => live.on && gen === my);
        if (gen === my) { yeni.k = hedef.k; ciz(); }
      }
    }

    /* ---------- the spell scroll (Ada 2's), floating at the top in the middle ---------- */
    const parsomen = document.createElement('div');
    parsomen.className = 'bd-parsomen';
    parsomen.innerHTML = PARSOMEN + '<div class="bd-ps-isiltilar" aria-hidden="true">' + '<i>✦</i>'.repeat(6) + '</div><div class="bd-ps-yazi"></div>';
    const psYazi = parsomen.querySelector('.bd-ps-yazi'), isiltilar = [...parsomen.querySelectorAll('.bd-ps-isiltilar i')];
    const ISILTI = [[8, 4], [92, 6], [30, -4], [70, 98], [4, 90], [96, 92]];
    isiltilar.forEach((e, i) => { e.style.left = ISILTI[i][0] + '%'; e.style.top = ISILTI[i][1] + '%'; });
    let kelime = null;
    function parsomenYaz(w) {
      kelime = w;
      psYazi.innerHTML = w ? '<svg class="bd-ps-asa" viewBox="-40 -48 80 96" aria-hidden="true">' + asaSvg(w) + '</svg>' +
        '<span class="bd-ps-sozler"><b lang="en" style="--c:' + (ASA(w).yazi || ASA(w).renk) + '">' + esc(w.toUpperCase()) + '</b><small lang="tr">' + esc(tr.get(w) || '') + '</small></span>'
        : '<span class="bd-ps-davet">' + (asama === 1 ? 'Bir değneğe dokun!' : '👂 Dinle ve seç!') + '</span>';
    }
    async function parsomenCevir(w) {
      await tween(130, k => { psYazi.style.transform = 'scale(' + (1 - k * 0.6).toFixed(3) + ')'; psYazi.style.opacity = String(1 - k); }, alive);
      parsomenYaz(w);
      await tween(260, k => { psYazi.style.transform = 'scale(' + (0.4 + 0.6 * easeOutBack(k)).toFixed(3) + ')'; psYazi.style.opacity = String(Math.min(1, k * 2)); }, alive);
      psYazi.style.transform = ''; psYazi.style.opacity = '';
    }
    parsomenYaz(null);
    alan.append(parsomen);
    ingilizceOyunlari.parca.frames((dt, t) => {
      // the bear breathes (and wobbles after a wrong word: duman)
      nefes = Math.sin(t * 2.2) * 0.008;
      ciz();
      parsomen.style.transform = 'translate(-50%, ' + (psUst + Math.sin(t * 1.4) * 4).toFixed(1) + 'px) rotate(' + (Math.sin(t * 0.9) * 0.8).toFixed(2) + 'deg)';
      isiltilar.forEach((e, i) => { const v = Math.max(0, Math.sin(t * 2.1 + i * 1.7)); e.style.opacity = (v * v).toFixed(2); e.style.transform = 'translate(-50%, -50%) scale(' + (0.5 + v * 0.7).toFixed(2) + ')'; });
    }, () => live.on && root.isConnected);
    // tapping the scroll or the bear says the word again (the word asked, before it is answered)
    const tekrar = () => { const w = kelime || (asama === 2 && sorulan); if (w) { sus(); say(w); } };
    parsomen.onclick = tekrar;
    canvas.addEventListener('click', tekrar);

    /* ---------- a spell ---------- */
    const poz = name => { for (const p of pozlar) p.classList.toggle('on', p.dataset.poz === name); };
    const asaUcu = () => { const k = S.buyucu.h / BUYUCU.boy, u = BUYUCU.uc.asa; return { x: S.buyucu.x + (u.x - BUYUCU.ayak.x) * k, y: S.buyucu.y + (u.y - BUYUCU.ayak.y) * k }; };
    async function kivilcim(from, to) {
      const el = document.createElement('i');
      el.className = 'dg-kivilcim';
      el.setAttribute('aria-hidden', 'true');
      alan.append(el);
      let son = 0;
      const yay = S.ayi.h * 0.5;
      await tween(560, k => {
        const e = smooth(k), x = from.x + (to.x - from.x) * e, y = from.y + (to.y - from.y) * e - Math.sin(k * Math.PI) * yay;
        const p = kutu({ x, y });
        el.style.transform = 'translate(' + p.x.toFixed(1) + 'px, ' + p.y.toFixed(1) + 'px) translate(-50%, -50%) rotate(' + (k * 360).toFixed(0) + 'deg)';
        if (k - son > 0.12) {
          son = k;
          ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#ffe066', '#fff3bf', '#fcc419'], symbols: ['✦', '•'], count: 3, spread: 18, fall: 16 });
        }
      }, alive);
      el.remove();
    }
    let busy = false;
    async function buyu(w) {
      busy = true;
      cue('tap', { gain: 0.4 });
      poz('asa');
      buyucu.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-3%)' }, { transform: 'translateY(0)' }], { duration: 360, easing: 'ease-out' });
      cue('star', { gain: 0.5 });
      await kivilcim(asaUcu(), ayiOrta());
      if (!live.on) return;
      const p = kutu(ayiOrta());
      ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: [ASA(w).renk, '#ffffff', '#ffe066'], symbols: ['✦', '★', '•'], count: 16,
        spread: Math.max(50, S.ayi.h * olcek * 0.7), fall: 10 });
      hale.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)', offset: 0.35 }, { opacity: 0, transform: 'scale(1.15)' }], { duration: 1400, easing: 'ease-out' });
      if (typeof englishBardak !== 'undefined') englishBardak.sesEfekti(SES[w]);
      parsomenCevir(w);
      const soz = (async () => { await wait(450); if (live.on) { sus(); await say(w); } })();
      await donustur(w);
      if (!live.on) return;
      poz('dur');
      await soz;
      busy = false;
    }
    // a wrong word: a puff of grey smoke round the bear, which wobbles
    function duman() {
      const p = kutu(ayiOrta());
      ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#adb5bd', '#ced4da', '#868e96'], symbols: ['☁', '•'], count: 10, spread: Math.max(40, S.ayi.h * olcek * 0.5), fall: 6 });
      cue('retry', { gain: 0.4 });
      tween(600, k => { salla = Math.sin(k * Math.PI * 6) * (1 - k) * 0.04; }, alive).then(() => { salla = 0; });
    }

    /* ---------- the wands ---------- */
    let ipucu = 0;
    const ipucuDur = () => { clearInterval(ipucu); ipucu = 0; };
    let donus = 0;
    function stop() { live.on = false; sus(); ro.disconnect(); ipucuDur(); clearTimeout(donus); }
    if (atla) atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
    const salla1 = b => b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12) rotate(-6deg)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    async function final() {
      await wait(700);
      if (!live.on) return;
      poz('sevinc');
      cue('island', { gain: 0.7 });
      const p = kutu({ x: S.ayi.x, y: S.ayi.y - S.ayi.h * 0.8 });
      ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: words.map(w => ASA(w).renk), symbols: ['✦', '★', '✦', '•'], count: 30, spread: 160, fall: 10 });
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- 1: every wand, in any order ---------- */
    if (asama === 1) {
      const BEKLE = 3000;
      const denendi = new Set();
      let bitti = false;
      // both wands of a pair tried: a gold ↔ between them, with a few sparkles
      function ciftTamam(w) {
        const i = ciftler.findIndex(cf => cf.includes(w)), cf = ciftler[i];
        if (!cf || cf.length < 2 || !cf.every(x => denendi.has(x))) return;
        const el = raf.querySelector('.bd-cift[data-i="' + i + '"]'), okEl = el.querySelector('.bd-cift-ok');
        if (el.classList.contains('tamam')) return;
        el.classList.add('tamam');
        okEl.animate([{ opacity: 0, transform: 'translate(-50%, -50%) scale(.2) rotate(var(--r, 0deg))' },
          { opacity: 1, transform: 'translate(-50%, -50%) scale(1.5) rotate(var(--r, 0deg))', offset: 0.6 }, { opacity: 1, transform: 'translate(-50%, -50%) scale(1) rotate(var(--r, 0deg))' }],
          { duration: 520, easing: 'ease-out' });
        cue('star', { gain: 0.6, rate: 1.25 });
      }
      for (const [w, b] of buttons) b.onclick = async () => {
        salla1(b);
        if (busy) { sus(); say(w); return; }
        ipucuDur();
        clearTimeout(donus);
        await buyu(w);
        if (!live.on) return;
        denendi.add(w);
        b.classList.add('yapildi');
        ciftTamam(w);
        if (!bitti && words.every(x => denendi.has(x))) { bitti = true; final(); }
        // a while later the bear turns back into the plain bear (a new wand before that starts at once)
        donus = setTimeout(() => { if (live.on && !busy) { parsomenCevir(null); donustur('normal'); } }, BEKLE);
      };
      // until the first wand is tapped, one after another wiggles now and then
      let n = 0;
      ipucu = setInterval(() => {
        if (!live.on || busy) return;
        const b = buttons.get(words[n++ % words.length]);
        b.classList.add('ipucu');
        b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-10deg) scale(1.08)' }, { transform: 'rotate(9deg) scale(1.08)' }, { transform: 'rotate(-6deg)' }, { transform: 'rotate(0)' }],
          { duration: 800, easing: 'ease-in-out' }).finished.then(() => b.classList.remove('ipucu'), () => b.classList.remove('ipucu'));
      }, 3000);
      yerlestir();
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    const sira = mix(words);
    let soru = 0, yanlis = 0, sorulan = null;
    const dinlet = () => { if (!live.on || !sorulan) return; sus(); say(sorulan); };
    async function sor() {
      if (!live.on) return;
      sorulan = sira[soru];
      yanlis = 0;
      noktalar.forEach((e, i) => e.classList.toggle('simdi', i === soru));
      for (const b of buttons.values()) { b.disabled = false; b.classList.remove('dogru', 'yanlis', 'sondu', 'ipucu-kalici'); }
      busy = true;
      if (kelime) parsomenCevir(null);
      if (simdi !== 'normal') await donustur('normal');
      if (!live.on) return;
      await wait(250);
      busy = false;
      dinlet();
    }
    for (const [w, b] of buttons) b.onclick = async () => {
      if (busy || !live.on || b.disabled || !sorulan) return;
      salla1(b);
      if (w !== sorulan) {
        if (!yanlis) c.sonuc?.(sorulan, false);
        yanlis++;
        busy = true;
        b.disabled = true; b.classList.add('yanlis');
        duman();
        sus();
        await say(w);
        if (!live.on) return;
        await wait(350);
        if (!live.on) return;
        if (yanlis >= 2) buttons.get(sorulan)?.classList.add('ipucu-kalici');
        busy = false;
        dinlet();
        return;
      }
      if (!yanlis) c.sonuc?.(sorulan, true);
      b.classList.add('dogru');
      for (const o of buttons.values()) if (o !== b) o.classList.add('sondu');
      cue('correct', { gain: 0.5 });
      sus();
      await buyu(w);
      if (!live.on) return;
      noktalar[soru]?.classList.add('tamam');
      busy = true;
      await wait(1100);
      if (!live.on) return;
      soru++;
      if (soru < sira.length) { busy = false; sor(); }
      else { sorulan = null; for (const o of buttons.values()) { o.disabled = false; o.classList.remove('sondu', 'yanlis', 'ipucu-kalici'); } final(); }
    };
    setTimeout(sor, 500);
    yerlestir();
    return stop;
  }

  // the etap's picture on the path: the plain bear
  const rozet = () => '<span class="en-renk dg-rozet"><img src="' + RESIM('ayi-normal') + '" alt="" draggable="false"></span>';

  return { oyna, rozet };
})();
