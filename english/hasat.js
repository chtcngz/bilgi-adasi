// Bahçede Hasat (Ada 5 · Sebzeler, 1. etap; the owner's plan card in app/islands/english-5/ISTASYON-PLANI.md, 19.12.2026).
// One garden: the owner's garden picture (a cut through the soil; upright on a phone, wide on a tablet), the eight vegetables in
// their places (tomato, cucumber, pepper on the three poles; corn on its stalk; mushroom at the stump's foot; carrot, potato,
// onion in the three holes of the soil), the basket on the grass at the right, the eight buttons in a 4 + 4 grid at the bottom.
// - A vegetable pressed: it comes off its place (a little shake and it pops off the pole or the stalk; the mushroom wiggles
//   up; a root vegetable slides up out of its hole), comes to the middle big, glowing, with its English and Turkish name, the
//   word is said, then it flies into the basket (between the basket's back and its front edge) and stays there; a new one
//   grows back in its place (a root vegetable goes back down into its hole). While one is on its way the buttons wait.
// - The plants carry one or two more of their vegetable (smaller, at other heights; they stay). A vegetable tapped in the garden
//   (or one of its plant's others) does what its button does (the owner, 20.12.2026).
// - The holes (the owner's note, 19.12.2026): while a root vegetable sits in its hole, soft soil (yuva-*.webp: the hole's own
//   shape cut from the garden picture) fills the hole around it and a little soil patch sits on its lower edge; when it is
//   pulled out they fade and the empty hole is seen; when the new one goes back in they come back.
// - 1 (tanıtım): every vegetable, in any order; Atla » on the top right; when all 8 are tried, it becomes Next Stage ▶ (the standard).
// - 2 (sınama): 8 questions, every vegetable once, mixed: the word is said (🔊 on the top left says it again), the child presses
//   the vegetable. Right: the button glows and the harvest plays; wrong: the button shakes and the word is said again; after
//   two wrong the right one glows. First tries saved: c.sonuc(word, right). At the end Next Stage ▶.
// - The progress capsule: plain, `3 / 8` and the standard dots.
// englishHasat.oyna(c): c = { stage, asama: 1 | 2, kelimeler: [[en, tr], …], baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishHasat.rozet(): the etap's picture on the path (HTML).
const englishHasat = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const V = 1;
  const RESIM = name => 'assets/images/english/sebzeler/' + name + '.webp?v=' + V;
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  // the vegetables' pictures (width / height) and how each comes off: 'dal' (pole, stalk), 'kutuk' (the stump), 'yuva' (a hole)
  const ORAN = { tomato: 425 / 436, potato: 466 / 609, carrot: 530 / 715, cucumber: 464 / 624, onion: 358 / 651, pepper: 403 / 539, corn: 463 / 619, mushroom: 414 / 489 };
  const NASIL = { tomato: 'dal', cucumber: 'dal', pepper: 'dal', corn: 'dal', mushroom: 'kutuk', carrot: 'yuva', potato: 'yuva', onion: 'yuva' };
  const YUVA = { carrot: 0, potato: 1, onion: 2 };

  /* ---------- the pictures (fractions of the garden picture; h: the vegetable's height against the picture's height) ---------- */
  // band: the bottom of the soil cut (kept just over the grid); ust: the highest that may be cut off on the top
  // yuva: the three holes (measured from the picture: their middle, top at the grass line, bottom, left, right)
  // sepet: the basket's bottom (on the grass over the soil cut) and height
  const BAHCE = {
    dik: { w: 1728, h: 2304, band: 0.815, ust: 0.16, kenar: 0.9, gok: '#acdcec', cim: '#78803c',
      yer: { tomato: [0.150, 0.405, 0.062, 0], cucumber: [0.252, 0.415, 0.082, 8], pepper: [0.352, 0.375, 0.066, 0],
        corn: [0.530, 0.425, 0.092, -8], mushroom: [0.835, 0.4195, 0.072, 0] },
      ek: { tomato: [[0.104, 0.470, 0.75, -10], [0.142, 0.322, 0.7, 12]], cucumber: [[0.218, 0.345, 0.8, -14]],
        pepper: [[0.322, 0.450, 0.8, -8], [0.362, 0.300, 0.7, 10]], corn: [[0.470, 0.362, 0.85, 10, 1]] },
      yuva: [{ x: 0.278, ust: 0.652, alt: 0.768, sol: 0.204, sag: 0.352 }, { x: 0.5, ust: 0.650, alt: 0.770, sol: 0.426, sag: 0.574 },
        { x: 0.723, ust: 0.652, alt: 0.767, sol: 0.648, sag: 0.796 }],
      kok: 0.165, sepet: { alt: 0.642, h: 0.15 } },
    yatay: { w: 2688, h: 1512, band: 0.875, ust: 0.13, kenar: 1, gok: '#afdfee', cim: '#8b7d42',
      yer: { tomato: [0.130, 0.400, 0.078, 0], cucumber: [0.192, 0.420, 0.105, 8], pepper: [0.250, 0.380, 0.082, 0],
        corn: [0.348, 0.430, 0.120, -8], mushroom: [0.733, 0.478, 0.088, 0] },
      ek: { tomato: [[0.104, 0.468, 0.75, -10], [0.140, 0.312, 0.7, 12]], cucumber: [[0.166, 0.330, 0.8, -14]],
        pepper: [[0.226, 0.458, 0.8, -8], [0.246, 0.318, 0.7, 10]], corn: [[0.314, 0.362, 0.85, 10, 1]] },
      yuva: [{ x: 0.366, ust: 0.696, alt: 0.842, sol: 0.323, sag: 0.409 }, { x: 0.5, ust: 0.696, alt: 0.844, sol: 0.458, sag: 0.543 },
        { x: 0.636, ust: 0.696, alt: 0.841, sol: 0.593, sag: 0.679 }],
      kok: 0.215, sepet: { alt: 0.676, h: 0.235 } }
  };
  // a root vegetable in its hole (the owner, 20.12.2026): its root or bulb fills the hole, the tip never past the hole's bottom,
  // the leaves and sprouts over the grass line. Measured from the pictures, turned about their middle by don: where the body
  // (all that is not green) begins and ends (fractions of the picture's height) and its middle across (of the width).
  const KOK = { carrot: { don: -33, ust: 0.365, alt: 1.07, x: 0.462, en: 0.235 }, potato: { don: 0, ust: 0.378, alt: 0.972, x: 0.375, en: 0.494 },
    onion: { don: 0, ust: 0.364, alt: 0.955, x: 0.5, en: 0.476 } };
  // the basket picture (1518 × 1664): the opening (back rim at 0.36, the front rim's top edge 0.60 in the middle, 0.52 at the
  // sides; its front edge layer is cut along it in hasat.css), so the vegetables sit down in it and the front weave covers their foot
  const SEPET = { oran: 1518 / 1664, agiz: 0.5, dip: 0.72 };
  // where the vegetables lie in the basket (fractions of the basket's width; how much higher than the first ones), one per harvest
  const SEPET_YER = [[0.32, 0], [0.62, 0], [0.47, -0.04], [0.22, -0.02], [0.76, -0.02], [0.38, -0.1], [0.58, -0.1], [0.48, -0.16]];

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1;
    const KELIME = (c.kelimeler || []).map(([en, tr]) => ({ en, tr }));
    const N = KELIME.length;
    const bul = en => KELIME.find(k => k.en === en);

    c.stage.innerHTML = '<div class="rk hs"><h2 id="eng1-prompt" class="hs-baslik" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<div class="rk-alan hs-alan"><div class="hs-sahne">' +
      '<div class="hs-bahce"></div>' +
      [0, 1, 2].map(i => '<i class="hs-dolgu" data-i="' + i + '"></i>').join('') +
      KELIME.map(k => (BAHCE.yatay.ek[k.en] || []).map((_, i) => '<div class="hs-sebze hs-ek" data-k="' + esc(k.en) + '" data-i="' + i + '"><img src="' + RESIM(k.en) + '" alt="" draggable="false"></div>').join('') +
        '<div class="hs-sebze" data-k="' + esc(k.en) + '"><img src="' + RESIM(k.en) + '" alt="" draggable="false"></div>' +
        (NASIL[k.en] === 'yuva' ? '<i class="hs-yama" data-k="' + esc(k.en) + '"></i>' : '')).join('') +
      '<div class="hs-sepet"><img class="hs-sepet-arka" src="' + RESIM('sepet') + '" alt="" draggable="false"><div class="hs-sepet-ic"></div>' +
      '<img class="hs-sepet-on" src="' + RESIM('sepet') + '" alt="" draggable="false"></div>' +
      '<div class="hs-vitrin" aria-live="polite"><div class="hs-kart"><b lang="en"></b><small lang="tr"></small></div></div>' +
      '</div>' +
      // the top bar: 🔊 on the left (sınama), the capsule in the middle, Atla » / Next Stage ▶ on the right (tanıtım)
      englishUstBar.html({ toplam: N, sol: asama === 2 ? '<button type="button" class="ub-dugme hs-dinle" aria-label="Tekrar dinle">' + HOPARLOR + '</button>' : '',
        sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="hs-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button><div class="hs-dugmeler">' +
      KELIME.map(k => '<button type="button" class="hs-dugme" data-k="' + esc(k.en) + '" lang="en" aria-label="' + esc(k.en) + '">' +
        '<img src="' + RESIM(k.en) + '" alt="" draggable="false"></button>').join('') +
      '</div></div></div></div>';
    const root = c.stage.querySelector('.hs'), alan = root.querySelector('.hs-alan'), sahne = root.querySelector('.hs-sahne');
    const bahce = root.querySelector('.hs-bahce');
    const dolgular = [...root.querySelectorAll('.hs-dolgu')];
    const sebzeler = Object.fromEntries([...root.querySelectorAll('.hs-sebze:not(.hs-ek)')].map(e => [e.dataset.k, e]));
    const ekler = [...root.querySelectorAll('.hs-ek')];
    const yamalar = Object.fromEntries([...root.querySelectorAll('.hs-yama')].map(e => [e.dataset.k, e]));
    const sepet = root.querySelector('.hs-sepet'), sepetIc = root.querySelector('.hs-sepet-ic');
    const vitrin = root.querySelector('.hs-vitrin'), kartEn = vitrin.querySelector('b'), kartTr = vitrin.querySelector('small');
    const atla = root.querySelector('.ub-atla'), ileri = root.querySelector('.rk-ileri'), dinle = root.querySelector('.hs-dinle');
    const alt = root.querySelector('.hs-alt'), kutu = root.querySelector('.hs-dugmeler');
    const bar = englishUstBar.kur(root, N);
    const buttons = Object.fromEntries([...root.querySelectorAll('.hs-dugme')].map(b => [b.dataset.k, b]));

    /* ---------- the garden: the whole width shown, the soil cut kept just over the grid ---------- */
    let geo = null, resimTur = '';
    // a vegetable's box in its place: left, top, width, height (px in the scene) and its turn
    function yeri(k) {
      const { B, sw, sh, ox, oy } = geo;
      if (NASIL[k] === 'yuva') {
        // the body from just under the grass line to just over the hole's bottom
        const y = B.yuva[YUVA[k]], K = KOK[k], ust = oy + (y.ust + 0.012) * sh, alt = oy + (y.alt - 0.016) * sh;
        const h = (alt - ust) / (K.alt - K.ust), w = h * ORAN[k];
        return { l: ox + y.x * sw - K.x * w, t: ust - K.ust * h, w, h, don: K.don, yama: { x: ox + y.x * sw, y: alt, w: Math.max(K.en * h * 1.5, (y.sag - y.sol) * sw * 0.55) } };
      }
      const [x, yc, hf, don] = B.yer[k], h = hf * sh, w = h * ORAN[k];
      return { l: ox + x * sw - w / 2, t: oy + yc * sh - h / 2, w, h, don };
    }
    function yerlestir() {
      if (!root.isConnected) return;
      const W = alan.clientWidth, H = alan.clientHeight;
      if (!W || !H) return;
      // the buttons: four in a row, as big as the room lets them be
      const gap = W < 420 ? 8 : 10;
      const k = Math.floor(Math.max(54, Math.min((Math.min(W, 620) - 24 - 3 * gap) / 4, H * 0.14, 112)));
      root.style.setProperty('--hs-k', k + 'px');
      root.style.setProperty('--hs-gap', gap + 'px');
      const G = alt.offsetHeight || (2 * k + gap + 24);
      const tur = W / H < 1.15 ? 'dik' : 'yatay', B = BAHCE[tur];
      if (tur !== resimTur) {
        resimTur = tur;
        const url = 'url("' + RESIM(tur === 'dik' ? 'bahce-dikey' : 'bahce-yatay') + '")';
        bahce.style.backgroundImage = url;
        const maske = 'url("' + RESIM(tur === 'dik' ? 'yuva-dikey' : 'yuva-yatay') + '")';
        for (const d of dolgular) { d.style.webkitMaskImage = maske; d.style.maskImage = maske; }
      }
      // the whole width (on a phone a little of both sides may go); the soil cut's bottom just over the grid. Where that would
      // cut too much off the top (a wide, low window), the picture gets smaller. Over it the sky goes on in the picture's own
      // sky colour, under it the grass in its grass colour (the picture's edges fade into them).
      const A = H - G - 2;
      let s = W / (B.w * B.kenar), sh = B.h * s;
      if (B.band * sh - A > B.ust * sh) { sh = A / (B.band - B.ust); s = sh / B.h; }
      const sw = B.w * s, ox = (W - sw) / 2, oy = A - B.band * sh;
      Object.assign(bahce.style, { left: ox + 'px', top: oy + 'px', width: sw + 'px', height: sh + 'px' });
      sahne.style.background = 'linear-gradient(180deg, ' + B.gok + ' 0, ' + B.gok + ' ' + (oy + 4) + 'px, ' + B.cim + ' ' + (oy + sh - 4) + 'px, ' + B.cim + ' 100%)';
      geo = { W, H, A, B, sw, sh, ox, oy };
      // the holes' soil: the hole's mask over the picture's box, each clipped to its own hole
      dolgular.forEach((d, i) => {
        const y = B.yuva[i];
        Object.assign(d.style, { left: ox + 'px', top: oy + 'px', width: sw + 'px', height: sh + 'px',
          clipPath: 'inset(' + ((y.ust - 0.02) * 100) + '% ' + ((1 - y.sag - 0.01) * 100) + '% ' + ((1 - y.alt - 0.01) * 100) + '% ' + ((y.sol - 0.01) * 100) + '%)' });
      });
      for (const [k, e] of Object.entries(sebzeler)) {
        const r = yeri(k);
        Object.assign(e.style, { left: r.l + 'px', top: r.t + 'px', width: r.w + 'px', height: r.h + 'px', rotate: r.don + 'deg' });
        // a root vegetable's soil patch: over the bottom of its body (the carrot's tip), level
        if (r.yama) Object.assign(yamalar[k].style, { left: (r.yama.x - r.yama.w / 2) + 'px', top: (r.yama.y - r.yama.w * 0.2) + 'px', width: r.yama.w + 'px', height: (r.yama.w * 0.32) + 'px' });
      }
      // the plants' other vegetables (the owner, 20.12.2026): smaller, at other heights and turns; they stay on the plant
      for (const e of ekler) {
        const k = e.dataset.k, [x, yc, o, don, ayna] = B.ek[k][+e.dataset.i], h = B.yer[k][2] * o * sh, w = h * ORAN[k];
        Object.assign(e.style, { left: (ox + x * sw - w / 2) + 'px', top: (oy + yc * sh - h / 2) + 'px', width: w + 'px', height: h + 'px',
          rotate: don + 'deg', scale: ayna ? '-1 1' : '' });
      }
      // the basket: on the grass over the soil cut, at the right (never past the window's edge)
      const bh = B.sepet.h * sh, bw = bh * SEPET.oran;
      const sag = Math.min(ox + sw, W) - Math.max(8, W * 0.025);
      Object.assign(sepet.style, { left: (sag - bw) + 'px', top: (oy + B.sepet.alt * sh - bh) + 'px', width: bw + 'px', height: bh + 'px' });
      geo.sepet = { l: sag - bw, t: oy + B.sepet.alt * sh - bh, w: bw, h: bh };
      // the vegetable shown big: in the middle, over the grass, its card over it
      const ust = 58, fs = Math.max(70, Math.min(sh * 0.2, W * 0.26, 170, (A - ust) * 0.42));
      geo.orta = { x: W / 2, y: Math.max(ust + 50 + fs / 2, Math.min(oy + 0.5 * sh, A - fs * 0.7)), fs };
      Object.assign(vitrin.style, { left: (W / 2 - fs / 2) + 'px', top: (geo.orta.y - fs / 2) + 'px', width: fs + 'px', height: fs + 'px' });
      root.style.setProperty('--hs-fs', fs + 'px');
      sepetteki.forEach(yerlestirSepet);
    }

    /* ---------- the basket: what is in it stays, between its back and its front edge ---------- */
    const sepetteki = [];
    function yerlestirSepet(img, i) {
      const [fx, fy] = SEPET_YER[i % SEPET_YER.length];
      const g = geo.sepet, k = img.dataset.k, h = g.h * 0.4, w = h * ORAN[k];
      Object.assign(img.style, { left: (fx * g.w - w / 2) + 'px', top: ((SEPET.dip + fy) * g.h - h) + 'px', width: w + 'px', height: h + 'px',
        rotate: ((i % 2 ? 1 : -1) * (8 + (i * 7) % 14)) + 'deg' });
    }
    function sepeteKoy(k) {
      const img = document.createElement('img');
      img.className = 'hs-sepette';
      img.src = RESIM(k);
      img.alt = '';
      img.dataset.k = k;
      sepetIc.appendChild(img);
      sepetteki.push(img);
      yerlestirSepet(img, sepetteki.length - 1);
      img.animate([{ transform: 'translateY(-30%) scale(.7)' }, { transform: 'translateY(6%) scale(1.04)', offset: 0.6 }, { transform: 'none' }],
        { duration: 320, easing: 'ease-out' });
      sepet.animate([{ transform: 'none' }, { transform: 'translateY(3px) scaleY(.97)' }, { transform: 'none' }], { duration: 300, easing: 'ease-out' });
    }

    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);
    yerlestir();

    /* ---------- one harvest: the vegetable comes off its place, is shown in the middle, goes into the basket, grows back ---------- */
    let anims = [], ucan = null, mesgul = false;
    const anim = (el, kf, o) => { const a = el.animate(kf, o); anims.push(a); return a; };
    function topla(k, sonra, sepeteDe = true) {
      if (!geo) yerlestir();
      mesgul = true;
      root.classList.add('mesgul');
      sus();
      const e = sebzeler[k], r = yeri(k), nasil = NASIL[k], w = bul(k);
      const dolgu = nasil === 'yuva' ? dolgular[YUVA[k]] : null;
      // 1. off its place
      let cikis = 0, dx = 0, dy = 0;
      if (nasil === 'yuva') {
        // up out of the hole: the soft soil fades, the empty hole is seen
        dy = -(geo.B.yuva[YUVA[k]].alt - geo.B.yuva[YUVA[k]].ust) * geo.sh * 0.95;
        anim(e, [{ transform: 'none' }, { transform: 'translate(0, 3px)', offset: 0.15 }, { transform: 'translate(0, ' + dy + 'px)' }],
          { duration: 620, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'forwards' });
        anim(yamalar[k], [{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' });
        anim(dolgu, [{ opacity: 1 }, { opacity: 0 }], { duration: 520, delay: 120, fill: 'forwards' });
        cikis = 640;
      } else {
        // a little shake, then it pops off
        dy = -r.h * (nasil === 'kutuk' ? 0.35 : 0.18);
        anim(e, [{ transform: 'none' }, { transform: 'rotate(-9deg)', offset: 0.18 }, { transform: 'rotate(8deg)', offset: 0.36 },
          { transform: 'rotate(-6deg)', offset: 0.54 }, { transform: 'rotate(4deg)', offset: 0.7 }, { transform: 'translate(0, ' + dy + 'px) scale(1.05)' }],
          { duration: 600, easing: 'ease-in-out', fill: 'forwards' });
        cikis = 600;
      }
      later(() => cue('pop', { gain: 0.5 }), Math.max(0, cikis - 120));
      // 2. to the middle, big; its names; the word said
      later(() => {
        e.style.visibility = 'hidden';
        for (const a of e.getAnimations()) a.cancel();
        const o = geo.orta;
        ucan = document.createElement('img');
        ucan.className = 'hs-ucan';
        ucan.src = RESIM(k);
        ucan.alt = '';
        const bx = r.l + r.w / 2 + dx, by = r.t + r.h / 2 + dy;
        const fw = o.fs * Math.min(1, ORAN[k]), fh = fw / ORAN[k];
        Object.assign(ucan.style, { left: (o.x - fw / 2) + 'px', top: (o.y - fh / 2) + 'px', width: fw + 'px', height: fh + 'px' });
        sahne.appendChild(ucan);
        const s0 = r.h / fh;
        anim(ucan, [{ transform: 'translate(' + (bx - o.x) + 'px, ' + (by - o.y) + 'px) scale(' + s0 + ') rotate(' + r.don + 'deg)' },
          { transform: 'translate(' + ((bx - o.x) * 0.4) + 'px, ' + ((by - o.y) * 0.4 - 30) + 'px) scale(' + ((s0 + 1) / 2) + ') rotate(' + (r.don / 2) + 'deg)', offset: 0.55 },
          { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.3,.6,.4,1)', fill: 'both' });
        later(() => {
          ucan?.classList.add('parla');
          kartEn.textContent = w?.en || k;
          kartTr.textContent = w?.tr || '';
          vitrin.classList.add('acik');
          anim(vitrin, [{ opacity: 0, transform: 'translateY(10px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1.3)' });
          say(k);
        }, 480);
      }, cikis);
      // 3. into the basket
      const ortada = cikis + 480 + 1350;
      later(() => {
        vitrin.classList.remove('acik');
        if (!ucan) return;
        ucan.classList.remove('parla');
        const g = geo.sepet, o = geo.orta, tx = g.l + g.w / 2, ty = g.t + g.h * SEPET.agiz;
        const fh = parseFloat(ucan.style.height), son = (g.h * 0.4) / fh;
        const tepe = Math.min(o.y, ty) - 50;
        const u = anim(ucan, [{ transform: 'none' }, { transform: 'translate(' + ((tx - o.x) * 0.55) + 'px, ' + (tepe - o.y) + 'px) scale(' + ((1 + son) / 2) + ') rotate(80deg)', offset: 0.5 },
          { transform: 'translate(' + (tx - o.x) + 'px, ' + (ty - o.y) + 'px) scale(' + son + ') rotate(170deg)' }], { duration: 560, easing: 'cubic-bezier(.4,.1,.5,1)', fill: 'forwards' });
        u.onfinish = () => { ucan?.remove(); ucan = null; if (sepeteDe) sepeteKoy(k); cue('tap', { gain: 0.5 }); };
      }, ortada);
      // 4. a new one grows back in its place (a root vegetable goes back down into its hole, the soft soil comes back)
      const geri = ortada + 600;
      later(() => {
        e.style.visibility = '';
        if (nasil === 'yuva') {
          anim(e, [{ opacity: 0, transform: 'translate(0, ' + dy + 'px)' }, { opacity: 1, transform: 'translate(0, ' + (dy * 0.7) + 'px)', offset: 0.3 }, { opacity: 1, transform: 'none' }],
            { duration: 620, easing: 'cubic-bezier(.4,0,.4,1)' });
          anim(dolgu, [{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], { duration: 700, fill: 'forwards' });
          anim(yamalar[k], [{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }], { duration: 700, fill: 'forwards' });
        } else {
          anim(e, [{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'scale(1.08)', offset: 0.7 }, { opacity: 1, transform: 'none' }],
            { duration: 520, easing: 'ease-out' });
        }
      }, geri);
      later(() => {
        for (const a of anims) if (a.playState === 'finished') a.cancel();
        anims = anims.filter(a => a.playState !== 'idle');
        mesgul = false;
        root.classList.remove('mesgul');
        sonra?.();
      }, geri + 720);
    }

    /* ---------- the progress capsule ---------- */
    const ilerle = (n, simdi) => simdi == null ? bar.biten(n) : bar.soru(simdi);

    /* ---------- the end ---------- */
    function stop() {
      live.on = false;
      for (const a of anims) a.cancel();
      anims = [];
      ucan?.remove();
      for (const im of sepetteki) im.remove();
      sepetteki.length = 0;
      sus(); ro.disconnect(); live.timers.forEach(clearTimeout);
    }
    function kutla() {
      cue('island', { gain: 0.7 });
      if (!geo || typeof ingilizceOyunlari === 'undefined') return;
      ingilizceOyunlari.parca.pieces(alan, geo.sepet.l + geo.sepet.w / 2, geo.sepet.t,
        { colours: ['#e8432f', '#f59f00', '#8fbf4a', '#f6d743', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(80, geo.W * 0.35), fall: 10 });
    }

    /* ---------- a vegetable tapped in the garden (or one of its plant's others) is its button pressed (the owner, 20.12.2026) ---------- */
    function bahcedenDe() {
      for (const e of [...Object.values(sebzeler), ...ekler]) e.onclick = ev => { const b = buttons[e.dataset.k]; if (b && !b.disabled) b.onclick(ev, e); };
    }

    /* ---------- 1: every vegetable, in any order ---------- */
    if (asama === 1) {
      const denenen = new Set();
      let hazir = false;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      for (const [k, b] of Object.entries(buttons)) b.onclick = () => {
        if (mesgul) return;
        cue('tap');
        b.classList.remove('yanlis', 'ipucu-kalici');
        b.classList.add('secili');
        const yeni = !denenen.has(k);
        if (yeni) { denenen.add(k); ilerle(denenen.size); }
        topla(k, () => {
          b.classList.remove('secili');
          b.classList.add('yapildi');
          if (denenen.size === N && !hazir) {
            hazir = true;
            kutla();
            atla.innerHTML = 'Next Stage ▶';
            atla.setAttribute('aria-label', 'Next Stage');
            atla.classList.add('git');
          }
        }, yeni);
      };
      bahcedenDe();
      ilerle(0);
      return stop;
    }

    /* ---------- 2: 8 questions, every vegetable once ---------- */
    const sorular = mix(KELIME.map(k => k.en));
    let soru = -1, yanlis = 0, kilit = true;
    const sor = () => { if (soru >= 0 && soru < sorular.length) { sus(); say(sorular[soru]); } };
    dinle.onclick = () => { cue('tap'); sor(); };
    function sonraki() {
      soru++;
      for (const b of Object.values(buttons)) b.classList.remove('dogru', 'yanlis', 'ipucu-kalici', 'secili');
      if (soru >= sorular.length) { bitir(); return; }
      ilerle(soru + 1, soru);
      yanlis = 0;
      kilit = false;
      root.dataset.soru = sorular[soru];
      later(sor, 350);
    }
    for (const [k, b] of Object.entries(buttons)) b.onclick = (ev, yerdeki) => {
      if (kilit || mesgul) return;
      const dogru = sorular[soru];
      if (k === dogru) {
        kilit = true;
        delete root.dataset.soru;
        cue('correct');
        b.classList.remove('ipucu-kalici');
        b.classList.add('dogru');
        if (yanlis === 0) c.sonuc?.(dogru, true);
        topla(dogru, () => later(sonraki, 250));
      } else {
        cue('wrong');
        if (yanlis === 0) c.sonuc?.(dogru, false);
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        // tapped in the garden: the vegetable there shakes too
        yerdeki?.querySelector('img').animate([{ translate: '0 0' }, { translate: '-6px 0' }, { translate: '6px 0' }, { translate: '-4px 0' }, { translate: '0 0' }], { duration: 420 });
        later(() => b.classList.remove('yanlis'), 700);
        later(sor, 500);
        if (yanlis >= 2) buttons[dogru].classList.add('ipucu-kalici');
      }
    };
    function bitir() {
      kilit = true;
      ilerle(N);
      for (const b of Object.values(buttons)) b.disabled = true;
      kutu.style.visibility = 'hidden';
      kutla();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    bahcedenDe();
    later(sonraki, 500);
    return stop;
  }

  // the etap's picture on the path: the basket with a carrot, a tomato and a corn in it
  function rozet() {
    const s = n => '<img class="hs-rozet-' + n + '" src="' + RESIM(n) + '" alt="" draggable="false">';
    return '<span class="en-renk hs-rozet"><img class="hs-rozet-sepet" src="' + RESIM('sepet') + '" alt="" draggable="false">' +
      s('corn') + s('carrot') + s('tomato') + '<img class="hs-rozet-on" src="' + RESIM('sepet') + '" alt="" draggable="false"></span>';
  }

  return { oyna, rozet };
})();
