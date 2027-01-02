// Zeynep ile Parkta Oyun (English for Kids, Ada 4 · Vücut · Hareket Et!, the owner 15.12.2026): the game of the etap Hareket Et!
// (eylem: true) in kelimeler.js, in place of its cards. The design is Ela ile Sabah Esnemesi's (kol.js): only Zeynep, on the grass of a
// park (the owner's two pictures, upright and wide, cut like a cover so the grass stays under her feet). She moves from the owner's video
// of the six moves (15.12.2026), packed by the shared tools/karakter_kes.py (assets/images/english/karakter/zeynep/) and played by the
// shared app/english/karakter.js at 16 fps, her size Efe's. A move plays once and ends in the idle pose; idle, she breathes.
// Zeynep's colour is yellow (the owner: Efe blue, Ela pink, Zeynep yellow). Every move has its own fine effect on a clear canvas over her
// (EFEKT; the owner, 24.12.2026: one look, turquoise lines and one yellow star), drawn from the frame of the move she is on, with the hands
// found in every frame (the manifest's el, 0..1 of her cell), so it starts with the hand, goes with it and is over when it leaves:
//   touch: two thin rings spread from where her hand lands on her head, a star in the middle
//   move:  short arcs behind her, on the side she leaves
//   clap:  at each clap light sound waves come out from between her palms, beside her hands
//   raise: a turquoise light follows her hand up; a star on her fingertips
//   open:  raise's broken way behind both hands, a star on each hand's fingertips
//   close: the same broken way following her fists in
// The word floats up over her head without a box and fades.
// Six buttons at the bottom (upright 3 + 3, wide one row), cream with a light-brown edge as kol.js, each with a small figure making the
// move (the moving part yellow, its marks turquoise); a pressed button glows yellow.
//   1 (tanıtım): every button, in any order: Zeynep makes the move with its effect, the word floats and is said; a tried button keeps
//     its ✓. Atla » at the top; with all six tried it turns into the green "Next Stage ▶".
//   2 (sınama, 6 questions, every word once): the task is said in Turkish first; then each question the word is said while Zeynep makes
//     the move (Dinle, top left: again), and the child taps its button. Right: its ✓, yellow stars round her, the word floats and is
//     said. A second wrong try: the right button glows softly. A word's first try is saved: c.sonuc('touch', right). After the last a
//     congratulation card.
// englishEylem.oyna(c): c = { stage, asama: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishEylem.rozet(): the etap's picture on the path (HTML).
const englishEylem = (() => {
  const BASE = 'assets/images/english/eylem/', KARE = 'assets/images/english/karakter/zeynep/', V = 6;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const svg = (inner, vb = '0 0 24 24') => '<svg viewBox="' + vb + '" aria-hidden="true">' + inner + '</svg>';

  // the buttons' order (the owner's list)
  const SIRA = ['touch', 'move', 'clap', 'raise', 'open', 'close'];
  const SARI = '#FFD32A', TURKUAZ = '#00D2D3', PARILTI = 'rgba(0, 210, 211, 0.8)';
  const GOREV = { yazi: 'Dinle ve seç', soyle: 'Dinle ve doğru kelimeyi seç.' };
  const trSoyle = text => (typeof turkceSes !== 'undefined' ? turkceSes.say(text, { rate: 0.95 }) : Promise.resolve(false));
  const easeOut = p => 1 - Math.pow(1 - p, 3);

  // a small figure making the move: the moving part in Zeynep's yellow (ey-on), its marks turquoise (ey-iz)
  const GOVDE = '<circle class="ey-g" cx="12" cy="4.2" r="2.6"/><rect class="ey-g" x="9.4" y="7.4" width="5.2" height="7.2" rx="1.4"/>' +
    '<path class="ey-c" d="M10.7 14.4L10.4 21.6M13.3 14.4L13.6 21.6"/>';
  const FIGUR = {
    touch: GOVDE + '<path class="ey-c" d="M14.8 8.4L16.6 12.4L16.9 15.4"/><path class="ey-c ey-on" d="M9.2 8.4L6.6 5.6L9.6 2.4"/>' +
      '<circle class="ey-iz" cx="11.2" cy="1.6" r="1.5"/>',
    move: '<g transform="rotate(-9 12 22)">' + GOVDE + '<path class="ey-c ey-on" d="M9.2 8.6L6.2 10.6L4.6 8.6M14.8 8.6L17.2 11.4L16.2 14.2"/></g>' +
      '<path class="ey-iz" d="M21.2 5.6q1.4 2 0 4M20.4 15.4q1.4 2 0 4"/>',
    clap: GOVDE + '<path class="ey-c ey-on" d="M9.2 8.6L8.6 11.6L11.6 10.6M14.8 8.6L15.4 11.6L12.4 10.6"/>' +
      '<path class="ey-iz" d="M6.4 9q-1 1.6 0 3.2M4.2 8.2q-1.5 2.4 0 4.8M17.6 9q1 1.6 0 3.2M19.8 8.2q1.5 2.4 0 4.8"/>',
    raise: GOVDE + '<path class="ey-c" d="M9.2 8.4L7.4 12.4L7.1 15.4"/><path class="ey-c ey-on" d="M14.8 8.2L16.4 4.2L17.2 .8"/>' +
      '<path class="ey-iz" d="M19.4 8.6V3.6"/>',
    open: GOVDE + '<path class="ey-c ey-on" d="M9.2 8.4L5.2 8.8L1.8 8M14.8 8.4L18.8 8.8L22.2 8"/>' +
      '<path class="ey-iz" d="M1.8 10.4L3 13.6L6.4 16.4M22.2 10.4L21 13.6L17.6 16.4"/>',
    close: GOVDE + '<path class="ey-c ey-on" d="M9.2 8.6L8.2 11.4L11.6 11.2M14.8 8.6L15.8 11.4L12.4 11.2"/>' +
      '<path class="ey-iz" d="M7.4 7.2L4.4 9L3.2 13M16.6 7.2L19.6 9L20.8 13"/>'
  };
  const figur = w => svg(FIGUR[w] || GOVDE, '0 0 24 24');
  const CHECK = svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>');

  /* ---------- the effects: a clear canvas over the stage ---------- */
  const { yildiz, Efekt } = englishKarakter;

  // one look for all six moves (the owner, 24.12.2026): the lines turquoise, thin and round, the star yellow and always one size
  const YILDIZ = 2.2, sinir = v => Math.max(0, Math.min(1, v));
  // 0 → 1 from a to b, then 1 → 0 from c to d (frames of the move)
  const gir = (f, a, b, c, d) => sinir((f - a) / (b - a)) * (1 - sinir((f - c) / (d - c)));
  // a short arc bulging to yon (-1 left, 1 right), its outermost point at cx, cy
  function yay(x, cx, cy, yon, R, aci, guc, kalin = 2) {
    if (guc <= 0) return;
    x.globalAlpha = guc; x.strokeStyle = TURKUAZ; x.lineWidth = kalin; x.beginPath();
    x.arc(cx - yon * R, cy, R, yon < 0 ? Math.PI - aci : -aci, yon < 0 ? Math.PI + aci : aci); x.stroke();
  }
  // the broken way a hand came (the owner likes its corners): points ps up to the n-th, thin and pale where it began
  function iz(x, ps, n, guc) {
    if (guc <= 0) return;
    x.strokeStyle = TURKUAZ;
    for (let i = 1; i <= n; i++) {
      const a = i / Math.max(n, 3); x.globalAlpha = guc * (0.15 + 0.85 * a); x.lineWidth = 1 + a;
      x.beginPath(); x.moveTo(...ps[i - 1]); x.lineTo(...ps[i]); x.stroke();
    }
  }
  // where her palms meet at each clap (0..1 of her cell; read on the frames: joined hands are one patch, the packer cannot part them), and
  // the way her left fist comes in close, frames 3 to 6 (the right one mirrored about KAPA_ORTA), up to her sleeve: past it the line would lie on her
  const ALKIS = [.512, .43], KAPA = [[.215, .575], [.24, .50], [.285, .44], [.355, .41]], KAPA_ORTA = .5025;

  /** Each move's effect, drawn from the frame she is on (f, with its fraction), so it goes with her hand and is over when the hand leaves.
   *  z: Zeynep, x: the canvas, u: 1 % of her old cell's height (px), c: the move's clip in the manifest (olay: the frame it shows itself). */
  const EFEKT = {
    // two rings spread from where her hand lands on her head, a star in the middle while it is there
    touch(z, x, u, c, f) {
      const f0 = c.olay[0], [px, py] = z.elUst('touch', f);
      [0, 2].forEach(d => {
        const p = (f - f0 - d) / 6; if (p <= 0 || p >= 1) return;
        x.globalAlpha = (1 - p) * (d ? 0.7 : 1); x.strokeStyle = TURKUAZ; x.lineWidth = d ? 1.6 : 2;
        x.beginPath(); x.arc(px, py, 5.2 * u * (0.25 + 1.1 * easeOut(p)), 0, Math.PI * 2); x.stroke();
      });
      x.globalAlpha = 1; x.fillStyle = SARI; yildiz(x, px, py, YILDIZ * u * gir(f, f0, f0 + 2, 16, 18), 0);
    },
    // short arcs on the side she leaves, stronger the faster she sways (bas: her head's place in every frame)
    move(z, x, u, c, f) {
      const b = i => c.bas[Math.max(0, Math.min(c.bas.length - 1, i))], n = Math.floor(f), k = f - n;
      const v = (b(n + 1) - b(n - 1)) * (1 - k) + (b(n + 2) - b(n)) * k, yer = b(n) * (1 - k) + b(n + 1) * k, yon = v > 0 ? -1 : 1;
      const guc = sinir((Math.abs(v) - 0.009) / 0.012) * gir(f, 2, 4, 30, 33); if (!guc) return;
      [[yer + (yon < 0 ? -.265 : .2), .2], [(yer + .5) / 2 + (yon < 0 ? -.205 : .18), .7]].forEach(q => {
        const [px, py] = z.px(q);
        yay(x, px, py, yon, 6 * u, 0.5, guc); yay(x, px + yon * 1.9 * u, py, yon, 6 * u, 0.36, guc * 0.6, 1.6);
      });
    },
    // the clap is heard: at each one light sound waves come out from between her palms to both sides, always ahead of her hands, never on them
    clap(z, x, u, c, f) {
      const [px, py] = z.px(ALKIS);
      c.olay.forEach(f0 => [0, 1, 2].forEach((d, n) => {
        const p = (f - f0 - d) / 3.2; if (p <= 0 || p >= 1) return;
        const r = (4.8 + d * 2.4 + 5.2 * easeOut(p)) * u, guc = 0.75 * sinir(p * 8) * (1 - p) * (1 - n * 0.15);
        [-1, 1].forEach(yon => yay(x, px + yon * r, py, yon, r, 0.3, guc, 1.5));
      }));
    },
    // the turquoise way her hand came up (the owner likes it with its corners), a star on her fingertips that comes down with her hand
    raise(z, x, u, c, f) {
      const f0 = c.olay[0], el = i => z.elUst('raise', i); let tepe = f0;
      for (let i = f0; i < c.seq.length; i++) if (el(i)[1] < el(tepe)[1] - 0.5) tepe = i;
      const n = Math.min(Math.floor(f), tepe) - f0;
      if (n > 0) iz(x, Array.from({ length: n + 1 }, (_, i) => el(f0 + i)), n, 1 - sinir((f - tepe) / 6));
      const [px, py] = el(f); x.globalAlpha = 1; x.fillStyle = SARI;
      yildiz(x, px - 0.02 * z.w, py - 0.056 * z.h, YILDIZ * u * gir(f, 9, 11, 16.5, 19), 0);
    },
    // raise's broken way, behind both hands as they open; a star on each hand's fingertips once her arms are wide, going with them
    open(z, x, u, c, f) {
      const f0 = c.olay[0], son = 10, n = Math.min(Math.floor(f), son) - f0;
      [0, 1].forEach(yan => {
        const el = i => { const e = z.eller('open', i); return e[yan ? e.length - 1 : 0]; };
        if (n > 0) iz(x, Array.from({ length: n + 1 }, (_, i) => el(f0 + i)), n, 1 - sinir((f - son) / 5));
        const k = Math.floor(f), a = el(k), b = el(k + 1), t = f - k;
        x.globalAlpha = 1; x.fillStyle = SARI;
        yildiz(x, a[0] + (b[0] - a[0]) * t + (yan ? 0.03 : -0.03) * z.w, a[1] + (b[1] - a[1]) * t - 0.033 * z.h, YILDIZ * u * gir(f, 8, 10, 15.5, 18), 0);
      });
    },
    // the same broken way the other way round: it follows her fists in and goes as they meet
    close(z, x, u, c, f) {
      const f0 = c.olay[0] - 5, n = Math.min(KAPA.length - 1, Math.floor(f) - f0); if (n <= 0) return;
      const guc = 1 - sinir((f - c.olay[0] - 1) / 5);
      [-1, 1].forEach(yon => iz(x, KAPA.map(([a, b]) => z.px([KAPA_ORTA + yon * (KAPA_ORTA - a), b])), n, guc));
    }
  };

  /* ---------- Zeynep ---------- */
  // Her old cell (the GIFs' pack, 760 x 1000: her feet at .5014, .9799 of it, her figure .925 of its height): the effects were set in it
  // (sizes in 1 % of its height, the dance's arcs at its fractions), so they stay the same size and in the same places on her
  const ESKI = { w: .76, fx: .5014, fy: .9799, net: .925 };
  class Zeynep extends englishKarakter.Oynatici {
    constructor(root, fxCanvas) {
      super(root); this.timers = new Set();
      // her shadow, her breath round the picture, the effects' canvas over her (the player's own halo canvas is not used here)
      const golge = document.createElement('div'); golge.className = 'ey-golge'; golge.setAttribute('aria-hidden', 'true');
      const nefes = document.createElement('div'); nefes.className = 'ey-nefes';
      root.prepend(golge); root.insertBefore(nefes, this.canvas); nefes.appendChild(this.canvas); this.nefes = nefes;
      this.fx = new Efekt(fxCanvas, PARILTI);
      this.her = () => this._olaylar();
      this.ready = this.yukle(KARE, V).then(() => {
        const [x, y] = this.m.eksen;                                  // the shadow at her soles, the breath from them
        Object.assign(golge.style, { left: x * 100 + '%', top: (y - 0.017) * 100 + '%' }); nefes.style.transformOrigin = x * 100 + '% ' + y * 100 + '%';
        return this;
      });
    }
    _later(fn, ms) { const t = setTimeout(() => { this.timers.delete(t); if (this.live) fn(); }, ms); this.timers.add(t); }
    /** Her old cell on the stage (px): the box the effects are drawn in. */
    get kutu() {
      const h = this.boy / ESKI.net, w = h * ESKI.w, ax = this.x + this.m.eksen[0] * this.w, ay = this.y + this.m.eksen[1] * this.h;
      return { x: ax - ESKI.fx * w, y: ay - ESKI.fy * h, w, h };
    }
    // a point of her cell (0..1) on the stage (px); a point of her old cell (eski)
    px([nx, ny]) { return [this.x + nx * this.w, this.y + ny * this.h]; }
    eski([nx, ny]) { const b = this.kutu; return [b.x + nx * b.w, b.y + ny * b.h]; }
    // the hands' points in a frame of a clip (px), left to right
    eller(ad, i) { const c = this.m.clips[ad], e = c.el?.[Math.max(0, Math.min(c.el.length - 1, i))] || []; return e.map(p => this.px(p)); }
    // the higher hand between two frames (px)
    elUst(ad, f) {
      const n = Math.floor(f), k = f - n, y = i => this.eller(ad, i).reduce((a, q) => (q[1] < a[1] ? q : a)), a = y(n), b = y(n + 1);
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    }
    // every frame of the player: her breath, the effects drawn
    _olaylar() { this.nefesAl(this.nefes); this.fx.ciz(performance.now()); }
    /** Plays a move once (with its effect); resolves when she is back in the idle pose. */
    play(ad, basla, halka) {
      this.fx.temizle();
      this.fx.ekle({ surekli: true, ciz: x => { if (this.s.ad !== ad) return false; if (this.s.t) EFEKT[ad]?.(this, x, this.kutu.h / 100, this.m.clips[ad], this.s.t * this.m.fps); } });
      return super.play(ad, basla, halka);
    }
    /** A burst of yellow, white and turquoise stars round her (a right answer). */
    yildizlar() {
      const b = this.kutu, u = b.h / 100, [cx, cy] = this.eski([ESKI.fx, .42]), renk = [SARI, '#ffffff', SARI, TURKUAZ];
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + Math.random() * 0.4, d = (16 + Math.random() * 12) * u, r = (1 + Math.random() * 0.9) * u, c = renk[i % 4];
        this.fx.ekle({ sure: 0.95, ciz(x, p) {
          const e = easeOut(p); x.globalAlpha = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4; x.fillStyle = c;
          yildiz(x, cx + Math.cos(a) * d * (0.3 + 0.7 * e), cy + Math.sin(a) * d * (0.3 + 0.7 * e), r * (1 - 0.4 * p), p * 2);
        } }, (i % 3) * 0.04);
      }
    }
    destroy() { this.timers.forEach(clearTimeout); this.birak(); }
  }

  /* ---------- the game ---------- */
  function oyna(c) {
    const asama = c.asama === 2 ? 2 : 1;
    const tr = new Map(c.kelimeler || []);
    const words = SIRA.filter(w => tr.has(w));
    const N = words.length;
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };

    c.stage.innerHTML = '<div class="rk ey"><div class="rk-alan ey-alan"><div class="ey-bg" aria-hidden="true"></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="ey-zeynep"></div><canvas class="ey-fx" aria-hidden="true"></canvas><div class="ey-kelime" aria-live="polite" lang="en"></div>' +
      '<div class="ey-dugmeler"></div></div></div>';
    const root = c.stage.querySelector('.ey'), alan = root.querySelector('.ey-alan'), bg = root.querySelector('.ey-bg');
    const kutu = root.querySelector('.ey-zeynep'), kelime = root.querySelector('.ey-kelime'), dugmeler = root.querySelector('.ey-dugmeler');
    const bar = englishUstBar.kur(root, N);
    const atla = root.querySelector('.ub-atla'), dinle = root.querySelector('.ub-dinle');
    const btn = {};
    words.forEach(w => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ey-dug'; b.dataset.w = w; b.disabled = true;
      b.setAttribute('aria-label', w);
      b.innerHTML = figur(w) + '<span lang="en">' + esc(w) + '</span><i class="ey-tik" aria-hidden="true">' + CHECK + '</i>';
      dugmeler.appendChild(b); btn[w] = b;
    });
    const zeynep = new Zeynep(kutu, root.querySelector('.ey-fx'));
    let hazir = false;

    // the stage: her feet on the grass (portrait.webp 1125 × 2000: inside the path's curve, at 563, 1395; landscape.webp 2000 × 1333:
    // the middle of the grass, at 1000, 1110)
    const BG = { dik: ['bg/portrait.webp', 1125, 2000, 563, 1395], yatay: ['bg/landscape.webp', 2000, 1333, 1000, 1110] };
    function yerlestir() {
      if (!zeynep.yuklendi || !alan.isConnected) return;
      const W = alan.clientWidth, H = alan.clientHeight, dik = W / H < 1.1;
      zeynep.fx.boyut(W, H);
      const altY = dugmeler.offsetTop;
      const ayak = Math.round(altY - (dik ? 18 : 14));
      const ust = dik ? 140 : 178;
      zeynep.yer(W, ayak, ust, dik);                      // her size: Efe's (karakter.js)
      const w = zeynep.w;
      const [src, iw, ih, cx, cy] = BG[dik ? 'dik' : 'yatay'];
      const s = Math.max(W / iw, H / ih, ayak / cy, (H - ayak) / (ih - cy), (W / 2) / cx, (W / 2) / (iw - cx));
      zeynep.arkaPlan(bg, BASE + src + '?v=' + V);
      Object.assign(bg.style, { backgroundSize: (iw * s) + 'px ' + (ih * s) + 'px',
        backgroundPosition: (W / 2 - cx * s) + 'px ' + (ayak - cy * s) + 'px' });
      root.style.setProperty('--ey-bas', (zeynep.y + (zeynep.m.net[0] - 0.026) * zeynep.h) + 'px');
    }
    zeynep.arkaPlan(bg, BASE + BG[alan.clientWidth / alan.clientHeight < 1.1 ? 'dik' : 'yatay'][0] + '?v=' + V);     // asked for before her idle pose is in
    const ro = new ResizeObserver(yerlestir); ro.observe(alan);

    function kelimeGoster(w) {
      kelime.classList.remove('gir'); void kelime.offsetWidth;
      kelime.textContent = w; kelime.classList.add('gir');
    }

    let stopped = false;
    const stop = () => { if (stopped) return; stopped = true; live.on = false; live.timers.forEach(clearTimeout); ro.disconnect(); zeynep.destroy(); sus(); };
    function basildi(b) { b.classList.remove('bas'); void b.offsetWidth; b.classList.add('bas'); }

    /* ---------- 1: tanıtım ---------- */
    if (asama === 1) {
      const denendi = new Set();
      words.forEach(w => { btn[w].onclick = () => {
        if (!hazir) return;
        cue('tap'); basildi(btn[w]); sus(); zeynep.play(w, () => { kelimeGoster(w); say(w); }, btn[w]);
        if (!denendi.has(w)) {
          denendi.add(w); btn[w].classList.add('tamam'); bar.biten(denendi.size);
          if (denendi.size === N) {
            atla.classList.add('git'); atla.textContent = 'Next Stage ▶'; atla.setAttribute('aria-label', 'Next Stage');
          }
        }
      }; });
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- 2: sınama ---------- */
    if (asama === 2) {
      let sira = [], qi = 0, dogru = 0, ilk = 0, kilit = true, yanlis = 0;
      const kayit = new Set();
      // a question: the word is said while Zeynep makes the move
      // (a move still coming in: the ring turns on Dinle, never on its own button, which would give the answer away)
      const goster2 = q => { sus(); zeynep.play(q.w, () => { kilit = kilit && sira[qi] !== q; say(q.w); }, dinle); };
      const sor = () => {
        const q = sira[qi]; yanlis = 0; bar.soru(qi);                    // the buttons open as the word is said (goster2)
        goster2(q);
      };
      const kur = () => {
        root.querySelector('.ey-kapla')?.remove();
        sira = mix(words).map(w => ({ w }));
        qi = 0; dogru = 0; ilk = 0; kilit = true; zeynep.yaklas(sira[0].w);
        words.forEach(w => btn[w].classList.remove('tamam', 'yanlis'));
        bar.soru(0);
      };
      const baslat = () => { kur(); later(sor, 700); };
      const bitir = () => {
        const kapla = document.createElement('div'); kapla.className = 'ey-kapla';
        kapla.innerHTML = '<div class="ey-kart" role="dialog" aria-labelledby="ey-bas"><div class="ey-madalya" aria-hidden="true">' +
          svg('<path d="M12 2.800l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17l-5.600 3.100 1.200-6.300L3 9.400l6.300-.8z"/>') + '</div>' +
          '<h2 id="ey-bas">Tebrikler!</h2><p>Zeynep ile parkta hareket ettin.</p><div class="ey-ist">İlk denemede doğru <b>' + ilk + ' / ' + N + '</b></div>' +
          '<div class="ey-eylem"><button type="button" class="ey-dug ey-k" data-e="tekrar">Tekrar dene</button><button type="button" class="ey-dug ey-k birinci" data-e="ileri">Next Stage ▶</button></div></div>';
        alan.appendChild(kapla);
        kapla.querySelector('[data-e="tekrar"]').onclick = () => { cue('tap'); baslat(); };
        kapla.querySelector('[data-e="ileri"]').onclick = () => { cue('tap'); stop(); c.bitti(); };
        const renk = ['#FFD32A', '#3dbb5c', '#54A0FF', '#FFB238', '#00D2D3', '#a875ff'];
        for (let i = 0; i < 44; i++) {
          const k = document.createElement('i'); k.className = 'ey-konfeti';
          k.style.cssText = 'left:' + (Math.random() * 100) + '%;--w:' + (7 + Math.random() * 7) + 'px;--c:' + renk[i % 6] + ';--x:' + ((Math.random() - 0.5) * 160) + 'px;--r:' +
            ((Math.random() - 0.5) * 900) + 'deg;--d:' + (2.6 + Math.random() * 2.2) + 's;--dl:' + (Math.random() * 0.9) + 's';
          alan.appendChild(k); later(() => k.remove(), 6200);
        }
        cue('star');
      };
      words.forEach(w => { btn[w].onclick = () => {
        if (kilit || !hazir) return;
        const q = sira[qi], b = btn[w];
        basildi(b);
        if (w === q.w) {
          kilit = true; dogru++; if (!yanlis) ilk++;
          if (!kayit.has(q.w)) { kayit.add(q.w); if (!yanlis) c.sonuc?.(q.w, true); }
          cue('correct'); bar.biten(dogru); b.classList.add('tamam');
          // the move once more with the word (the owner, 24.12.2026); the next question waits for its end
          const bitti = Promise.all([zeynep.play(q.w), new Promise(r => later(r, 2000))]);
          zeynep.yildizlar(); kelimeGoster(q.w); sus(); say(q.w);
          qi++; if (sira[qi]) later(() => zeynep.yaklas(sira[qi].w), 300);
          bitti.then(() => later(qi >= sira.length ? bitir : sor, 300));
        } else {
          if (!yanlis && !kayit.has(q.w)) { kayit.add(q.w); c.sonuc?.(q.w, false); }
          yanlis++; cue('retry');
          b.classList.remove('titre'); void b.offsetWidth; b.classList.add('titre', 'yanlis'); later(() => b.classList.remove('yanlis'), 600);
          if (yanlis >= 2) { btn[q.w].classList.remove('ipucu'); void btn[q.w].offsetWidth; btn[q.w].classList.add('ipucu'); }
        }
      }; });
      dinle.onclick = () => { const q = sira[qi]; if (kilit || !hazir || !q) return; cue('tap'); goster2(q); };
      // first the task on a card, then the questions: two voices never meet (the owner, 24.12.2026)
      zeynep.ready.then(() => later(() => {
        kur();
        englishUstBar.basla(alan, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => later(sor, 600) });
      }, 250));
    }

    zeynep.ready.then(() => {
      if (!live.on) return;
      yerlestir(); hazir = true; words.forEach(w => { btn[w].disabled = false; });
      later(() => root.classList.add('canli'), 60);
    });
    return stop;
  }

  // the etap's picture on the path: Zeynep in the park
  function rozet() {
    return '<span class="en-renk ey-rozet"><img src="' + BASE + 'rozet.webp?v=' + V + '" alt="" draggable="false"></span>';
  }

  /** Her first files into the device while the child looks at the path (koy.js: this etap is the next one). */
  const hazirla = () => englishKarakter.onHazirla(KARE, V, { dik: BASE + 'bg/portrait.webp?v=' + V, yatay: BASE + 'bg/landscape.webp?v=' + V });
  return { oyna, rozet, hazirla, SIRA };
})();
