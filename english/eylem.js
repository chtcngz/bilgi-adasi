// Zeynep ile Parkta Oyun (English for Kids, Ada 4 · Vücut · Hareket Et!, the owner 15.12.2026): the game of the etap Hareket Et!
// (eylem: true) in kelimeler.js, in place of its cards. The design is Ela ile Sabah Esnemesi's (kol.js): only Zeynep, on the grass of a
// park (the owner's two pictures, upright and wide, cut like a cover so the grass stays under her feet). She moves from the owner's video
// of the six moves (15.12.2026), packed by the shared tools/karakter_kes.py (assets/images/english/karakter/zeynep/) and played by the
// shared app/english/karakter.js at 16 fps, her size Efe's. A move plays once and ends in the idle pose; idle, she breathes.
// Zeynep's colour is yellow (the owner: Efe blue, Ela pink, Zeynep yellow): every move has its own fine effect, drawn on a clear canvas
// over her (triggerEffect), set off on the frame of the move it shows (the manifest's olay, from the video frame by frame) and placed
// by the hands found in every frame (the manifest's el, 0..1 of her cell), so the effect stays on the move in the upright and the wide
// park alike. Thin lines (1.5 – 2 px, round ends), ease-out, sun yellow #FFD32A for the stars and the focus, turquoise #00D2D3 and
// sky blue #54A0FF for the lines, all with a fine turquoise glow so they never fade into the sky, the white t-shirt or the yellow
// trousers:
//   touch: two thin rings spread from where her hand lands on her head, like a stone in water, and a star in the middle
//   move:  short ( ) arcs by her shoulders and ankles at each turn of the dance
//   clap:  at each clap five small stars fly out from her hands, short turquoise lines between them
//   raise: a turquoise light follows her hand up; at the top a star on her fingertips
//   open:  wide arcs (( and )) open outwards round her hands as her arms open
//   close: a fine yellow ring closes in on her fists as they meet at her chest, a soft turquoise light in the middle
// The word floats up over her head without a box and fades.
// Six buttons at the bottom (upright 3 + 3, wide one row), cream with a light-brown edge as kol.js, each with a small figure making the
// move (the moving part yellow, its marks turquoise); a pressed button glows yellow.
//   1 (tanıtım): every button, in any order: Zeynep makes the move with its effect, the word floats and is said; a tried button keeps
//     its ✓. Atla » at the top; with all six tried it turns into the green "Sınamaya Geç →".
//   2 (sınama, 6 questions, every word once): the task is said in Turkish first; then each question the word is said while Zeynep makes
//     the move (🔊 beside her: again), and the child taps its button. Right: its ✓, yellow stars round her, the word floats and is
//     said. A second wrong try: the right button glows softly. A word's first try is saved: c.sonuc('touch', right). After the last a
//     congratulation card.
// englishEylem.oyna(c): c = { stage, asama: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishEylem.rozet(): the etap's picture on the path (HTML).
const englishEylem = (() => {
  const BASE = 'assets/images/english/eylem/', KARE = 'assets/images/english/karakter/zeynep/', V = 2;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const svg = (inner, vb = '0 0 24 24') => '<svg viewBox="' + vb + '" aria-hidden="true">' + inner + '</svg>';

  // the buttons' order (the owner's list)
  const SIRA = ['touch', 'move', 'clap', 'raise', 'open', 'close'];
  const SARI = '#FFD32A', TURKUAZ = '#00D2D3', MAVI = '#54A0FF', PARILTI = 'rgba(0, 210, 211, 0.8)';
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
      '<path class="ey-iz" d="M2.6 13.4q-1.4 2 0 4M21.4 13.4q1.4 2 0 4"/>',
    clap: GOVDE + '<path class="ey-c ey-on" d="M9.2 8.6L8.6 11.6L11.6 10.6M14.8 8.6L15.4 11.6L12.4 10.6"/>' +
      '<path class="ey-iz" d="M12 7.6V6.6M9.8 7.9l-.6-.7M14.2 7.9l.6-.7"/>',
    raise: GOVDE + '<path class="ey-c" d="M9.2 8.4L7.4 12.4L7.1 15.4"/><path class="ey-c ey-on" d="M14.8 8.2L16.4 4.2L17.2 .8"/>' +
      '<path class="ey-iz" d="M19.4 8.6V3.6"/>',
    open: GOVDE + '<path class="ey-c ey-on" d="M9.2 8.4L5.2 8.8L1.8 8M14.8 8.4L18.8 8.8L22.2 8"/>' +
      '<path class="ey-iz" d="M1.2 5.2q-1.6 3 0 6M22.8 5.2q1.6 3 0 6"/>',
    close: GOVDE + '<path class="ey-c ey-on" d="M9.2 8.6L8.2 11.4L11.6 11.2M14.8 8.6L15.8 11.4L12.4 11.2"/>' +
      '<circle class="ey-iz" cx="12" cy="11.2" r="2.6"/>'
  };
  const figur = w => svg(FIGUR[w] || GOVDE, '0 0 24 24');
  const CHECK = svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>');

  /* ---------- the effects: a clear canvas over the stage ---------- */
  // a four-pointed star (soft, curved sides)
  function yildiz(x, cx, cy, r, rot = 0) {
    x.save(); x.translate(cx, cy); x.rotate(rot); x.beginPath();
    const k = r * 0.16;
    x.moveTo(0, -r); x.quadraticCurveTo(k, -k, r, 0); x.quadraticCurveTo(k, k, 0, r); x.quadraticCurveTo(-k, k, -r, 0); x.quadraticCurveTo(-k, -k, 0, -r);
    x.closePath(); x.fill(); x.restore();
  }
  class Efekt {
    constructor(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); this.liste = []; this.dpr = 1; }
    boyut(W, H) {
      this.dpr = Math.min(devicePixelRatio || 1, 2); this.W = W; this.H = H;
      this.c.width = Math.round(W * this.dpr); this.c.height = Math.round(H * this.dpr);
    }
    // fx: { sure (s), ciz(x, p 0..1, t s) }; gecik: a delay (s)
    ekle(fx, gecik = 0) { fx.t0 = performance.now() / 1000 + gecik; this.liste.push(fx); return fx; }
    temizle() { this.liste = []; this.x.clearRect(0, 0, this.c.width, this.c.height); }
    ciz(now) {
      const x = this.x, t = now / 1000;
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, this.c.width, this.c.height);
      if (!this.liste.length) return;
      x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.liste = this.liste.filter(fx => {
        const g = t - fx.t0; if (g < 0) return true;
        const p = fx.sure ? g / fx.sure : 0;
        if (fx.sure && p >= 1 && !fx.surekli) return false;
        x.save();
        // the owner's look: thin round lines, a fine turquoise glow on everything
        x.lineCap = 'round'; x.lineJoin = 'round'; x.shadowColor = PARILTI; x.shadowBlur = 7;
        const devam = fx.ciz(x, Math.min(1, p), g);
        x.restore();
        return devam !== false;
      });
    }
  }

  /** The move's effect: box is Zeynep's cell on the stage (x, y, w, h in px); o: the points of the frame (px). */
  function triggerEffect(type, box, fx, o = {}) {
    const u = box.h / 100;                                       // 1 % of her cell's height
    if (type === 'touch') {
      const [px, py] = o.nokta;
      // two thin turquoise rings, like a stone in water (scale .2 → 1.4, .45 s), and a yellow star in the middle
      [0, 0.14].forEach((d, i) => fx.ekle({ sure: 0.45, ciz(x, p) {
        const e = easeOut(p); x.globalAlpha = (1 - p) * (i ? 0.75 : 1); x.strokeStyle = i ? MAVI : TURKUAZ; x.lineWidth = i ? 1.5 : 2;
        x.beginPath(); x.arc(px, py, 5.2 * u * (0.2 + 1.2 * e), 0, Math.PI * 2); x.stroke();
      } }, d));
      fx.ekle({ sure: 0.7, ciz(x, p) {
        const s = p < 0.3 ? easeOut(p / 0.3) : 1 - (p - 0.3) / 0.7 * 0.6; x.globalAlpha = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4;
        x.fillStyle = SARI; yildiz(x, px, py, 2.2 * u * s, p * 0.8);
      } });
    } else if (type === 'move') {
      // short ( ) arcs by the shoulders and the ankles, yellow and turquoise, blinking (.25 s); o.dx: her shift in the dance
      const dx = o.dx || 0, R = 4.6 * u;
      [[.27, .41, -1], [.73, .41, 1], [.35, .89, -1], [.65, .89, 1]].forEach(([nx, ny, yon], i) => {
        const cx = box.x + nx * box.w + dx, cy = box.y + ny * box.h;
        fx.ekle({ sure: 0.34, ciz(x, p) {
          x.globalAlpha = Math.sin(Math.PI * p); x.lineWidth = 1.75;
          [[SARI, 0], [TURKUAZ, 1.6 * u]].forEach(([c, ek]) => {
            x.strokeStyle = c; x.beginPath();
            const ox = cx + yon * (ek + p * 0.8 * u) - yon * R;                 // the arc's centre: inside, so it bulges outwards
            x.arc(ox, cy, R + ek * 0.2, yon < 0 ? Math.PI - 0.55 : -0.55, yon < 0 ? Math.PI + 0.55 : 0.55); x.stroke();
          });
        } }, (i % 2) * 0.04);
      });
    } else if (type === 'clap') {
      // five small yellow stars fly out from the hands (24 px at a common size, .35 s), short turquoise lines between them
      const [px, py] = o.nokta, d = 5 * u, a0 = -Math.PI / 2;
      [-1.5, -0.75, 0, 0.75, 1.5].forEach(k => {
        const a = a0 + k;
        fx.ekle({ sure: 0.38, ciz(x, p) {
          const e = easeOut(p); x.globalAlpha = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4; x.fillStyle = SARI;
          yildiz(x, px + Math.cos(a) * d * (0.3 + e), py + Math.sin(a) * d * (0.3 + e), 1.2 * u * (1 - 0.45 * p), p);
        } });
      });
      [-1.125, -0.375, 0.375, 1.125].forEach(k => {
        const a = a0 + k;
        fx.ekle({ sure: 0.28, ciz(x, p) {
          const e = easeOut(p), r0 = 2.4 * u + 1.8 * u * e, r1 = r0 + 1.5 * u;
          x.globalAlpha = 1 - p; x.strokeStyle = TURKUAZ; x.lineWidth = 1.5;
          x.beginPath(); x.moveTo(px + Math.cos(a) * r0, py + Math.sin(a) * r0); x.lineTo(px + Math.cos(a) * r1, py + Math.sin(a) * r1); x.stroke();
        } });
      });
    } else if (type === 'raise') {
      // a turquoise light follows the hand up (o.iz(): its points so far, px), fading at its old end; at the top a yellow star
      let tepe = null;
      fx.ekle({ sure: 0, surekli: true, ciz(x, p, g) {
        const yol = o.iz(); if (!yol) return false;
        const { pts, bitti } = yol;
        if (bitti && !tepe) { tepe = { t: g, p: pts[pts.length - 1] }; }
        const son = tepe ? Math.max(0, 1 - (g - tepe.t) / 0.5) : 1;
        if (son <= 0) return false;
        x.globalAlpha = son;
        for (let i = 1; i < pts.length; i++) {
          const a = i / (pts.length - 1);
          x.strokeStyle = TURKUAZ; x.lineWidth = 1 + a; x.globalAlpha = son * (0.15 + 0.85 * a);
          x.beginPath(); x.moveTo(pts[i - 1][0], pts[i - 1][1]); x.lineTo(pts[i][0], pts[i][1]); x.stroke();
        }
        if (tepe) {
          const q = Math.min(1, (g - tepe.t) / 0.7), s = q < 0.3 ? easeOut(q / 0.3) : 1 - (q - 0.3) / 0.7 * 0.5;
          x.globalAlpha = q < 0.6 ? 1 : Math.max(0, 1 - (q - 0.6) / 0.4); x.fillStyle = SARI;
          yildiz(x, tepe.p[0], tepe.p[1] - 1.2 * u, 2.2 * u * s, q * 0.8);
          if (q >= 1) return false;
        }
        return true;
      } });
    } else if (type === 'open') {
      // wide arcs open outwards round the hands, (( on the left and )) on the right: yellow outside, turquoise inside (.4 s)
      // o.uclar(): the hands now (the arcs go with them while the arms open)
      [0, 1].forEach(i => {
        const yon = i === 0 ? -1 : 1;
        [[TURKUAZ, 4.2, 0], [SARI, 7, 0.06]].forEach(([c, r, d]) => fx.ekle({ sure: 0.5, ciz(x, p) {
          const e = easeOut(p), R = r * u * (0.8 + 0.4 * e), [hx, hy] = o.uclar()[i];
          x.globalAlpha = 1 - p * p; x.strokeStyle = c; x.lineWidth = c === SARI ? 2 : 1.6;
          x.beginPath(); x.arc(hx + yon * (1.2 * u + 3 * u * e) - yon * R, hy, R, yon < 0 ? Math.PI - 0.62 : -0.62, yon < 0 ? Math.PI + 0.62 : 0.62); x.stroke();
        } }, d));
      });
    } else if (type === 'close') {
      // a fine yellow ring closes in on the hands (scale 1.5 → .6, .35 s), then a soft turquoise light where they meet
      const [px, py] = o.nokta, R = 6 * u;
      fx.ekle({ sure: 0.42, ciz(x, p) {
        const e = easeOut(Math.min(1, p / 0.83)), s = 1.5 - 0.9 * e;
        x.globalAlpha = p < 0.15 ? p / 0.15 : p > 0.83 ? 1 - (p - 0.83) / 0.17 : 1; x.strokeStyle = SARI; x.lineWidth = 2;
        x.beginPath(); x.arc(px, py, R * s, 0, Math.PI * 2); x.stroke();
      } });
      fx.ekle({ sure: 0.5, ciz(x, p) {
        const r = 4.2 * u * (0.6 + 0.4 * easeOut(p)), gr = x.createRadialGradient(px, py, 0, px, py, r);
        gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(0.35, 'rgba(0,210,211,.55)'); gr.addColorStop(1, 'rgba(0,210,211,0)');
        x.globalAlpha = Math.sin(Math.PI * p); x.shadowBlur = 0; x.fillStyle = gr; x.beginPath(); x.arc(px, py, r, 0, Math.PI * 2); x.fill();
      } }, 0.3);
    }
  }

  /* ---------- Zeynep ---------- */
  // Her old cell (the GIFs' pack, 760 x 1000: her feet at .5014, .9799 of it, her figure .925 of its height): the effects were set in it
  // (sizes in 1 % of its height, the dance's arcs at its fractions), so they stay the same size and in the same places on her
  const ESKI = { w: .76, fx: .5014, fy: .9799, net: .925 };
  class Zeynep extends englishKarakter.Oynatici {
    constructor(root, fxCanvas) {
      super(root); this.timers = new Set(); this._son = -1;
      // her shadow, her breath round the picture, the effects' canvas over her (the player's own halo canvas is not used here)
      const golge = document.createElement('div'); golge.className = 'ey-golge'; golge.setAttribute('aria-hidden', 'true');
      const nefes = document.createElement('div'); nefes.className = 'ey-nefes';
      root.prepend(golge); root.insertBefore(nefes, this.canvas); nefes.appendChild(this.canvas);
      this.fx = new Efekt(fxCanvas);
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
    // the frame of the move she is on
    get kareNo() { return Math.floor(this.s.t * this.m.fps); }
    // the hands' points in a frame of a clip (px), left to right
    eller(ad, i) { const c = this.m.clips[ad], e = c.el?.[Math.max(0, Math.min(c.el.length - 1, i))] || []; return e.map(p => this.px(p)); }
    // every frame of the player: the frames that set off the move's effect, and the effects drawn
    _olaylar() {
      const s = this.s;
      if (s.ad !== 'idle') {
        const c = this.m.clips[s.ad], i = this.kareNo;
        (c.olay || []).forEach(f => { if (f > this._son && f <= i && f < c.seq.length) this._olay(s.ad, f); });
        this._son = i;
      }
      this.fx.ciz(performance.now());
    }
    _olay(ad, f) {
      const b = this.kutu, c = this.m.clips[ad], el = this.eller(ad, f);
      const orta = el.length === 1 ? el[0] : el.length ? [(el[0][0] + el[el.length - 1][0]) / 2, (el[0][1] + el[el.length - 1][1]) / 2] : this.eski([.5, .46]);
      if (ad === 'touch') {
        // the hand on her head: its highest point
        const p = el.length ? el.reduce((a, q) => (q[1] < a[1] ? q : a)) : this.px([this.m.eksen[0], this.m.net[0] + .02]);
        triggerEffect('touch', b, this.fx, { nokta: p });
      } else if (ad === 'move') {
        const k = c.kutu[f]; triggerEffect('move', b, this.fx, { dx: ((k[0] + k[2]) / 2 - this.m.eksen[0]) * this.w });
      } else if (ad === 'clap' || ad === 'close') {
        triggerEffect(ad, b, this.fx, { nokta: orta });
      } else if (ad === 'open') {
        let son = el.length >= 2 ? [el[0], el[el.length - 1]] : [this.eski([.2, .45]), this.eski([.8, .45])];
        triggerEffect('open', b, this.fx, { uclar: () => {
          const e = this.s.ad === ad ? this.eller(ad, this.kareNo) : [];
          if (e.length >= 2) son = [e[0], e[e.length - 1]];
          return son;
        } });
      } else if (ad === 'raise') {
        // the raised hand's way from this frame up to the top (the frame where it is highest)
        const yuk = j => { const e = this.eller(ad, j); return e.length ? e.reduce((a, q) => (q[1] < a[1] ? q : a)) : null; };
        let tepe = f;
        for (let j = f; j < c.seq.length; j++) { const p = yuk(j), t = yuk(tepe); if (p && (!t || p[1] < t[1] - 0.5)) tepe = j; }
        triggerEffect('raise', b, this.fx, { iz: () => {
          if (this.s.ad !== ad) return { pts: [f, tepe].map(yuk).filter(Boolean).slice(0, 1), bitti: true };
          const n = Math.min(this.kareNo, tepe), pts = [];
          for (let j = f; j <= n; j++) { const p = yuk(j); if (p) pts.push(p); }
          return pts.length ? { pts: pts.length > 1 ? pts : [pts[0], pts[0]], bitti: n >= tepe } : null;
        } });
      }
    }
    /** Plays a move once (with its effect); resolves when she is back in the idle pose. */
    play(ad) { this.fx.temizle(); this._son = -1; return super.play(ad); }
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
      '<div class="ey-bar"><button type="button" class="ey-kapat" aria-label="Haritaya dön">' + svg('<path d="M6 6l12 12M18 6L6 18"/>') + '</button>' +
      '<div class="ey-ust"><span class="ey-mod">' + (asama === 1 ? 'Tanıtım' : 'Sınama') + '</span><div class="ey-seg" role="progressbar" aria-valuemin="0" aria-valuemax="' + N + '" aria-valuenow="0">' +
      '<i></i>'.repeat(N) + '</div></div>' +
      (asama === 1 ? '<button type="button" class="ey-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '<span class="ey-bos"></span>') + '</div>' +
      (asama === 2 ? '<div class="ey-gorev" role="button" tabindex="0" aria-live="polite"></div>' : '') +
      '<div class="ey-zeynep"></div><canvas class="ey-fx" aria-hidden="true"></canvas><div class="ey-kelime" aria-live="polite" lang="en"></div>' +
      (asama === 2 ? '<button type="button" class="ey-tekrar" aria-label="Tekrar"></button>' : '') +
      '<div class="ey-dugmeler"></div></div></div>';
    const root = c.stage.querySelector('.ey'), alan = root.querySelector('.ey-alan'), bg = root.querySelector('.ey-bg');
    const kutu = root.querySelector('.ey-zeynep'), kelime = root.querySelector('.ey-kelime'), dugmeler = root.querySelector('.ey-dugmeler');
    const seg = [...root.querySelectorAll('.ey-seg i')], segBar = root.querySelector('.ey-seg'), ust = root.querySelector('.ey-ust');
    const atla = root.querySelector('.ey-atla'), tekrar = root.querySelector('.ey-tekrar'), gorev = root.querySelector('.ey-gorev');
    root.querySelector('.ey-kapat').onclick = () => { cue('tap'); document.getElementById('eng1-close')?.click(); };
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
    const ilerle = n => { seg.forEach((s, i) => s.classList.toggle('on', i < n)); segBar.setAttribute('aria-valuenow', n); segBar.setAttribute('aria-label', n + ' / ' + N); };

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
      Object.assign(bg.style, { backgroundImage: 'url(' + BASE + src + '?v=' + V + ')', backgroundSize: (iw * s) + 'px ' + (ih * s) + 'px',
        backgroundPosition: (W / 2 - cx * s) + 'px ' + (ayak - cy * s) + 'px' });
      root.style.setProperty('--ey-bas', (zeynep.y + (zeynep.m.net[0] - 0.01) * zeynep.h) + 'px');
      if (tekrar) { tekrar.style.left = (W / 2 + Math.min(w * 0.36, W / 2 - 58)) + 'px'; tekrar.style.top = (zeynep.y + 0.30 * zeynep.h) + 'px'; }
    }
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
        cue('tap'); basildi(btn[w]); zeynep.play(w); kelimeGoster(w); sus(); say(w);
        if (!denendi.has(w)) {
          denendi.add(w); btn[w].classList.add('tamam'); ilerle(denendi.size);
          if (denendi.size === N) {
            ust.classList.add('tam'); atla.classList.add('git'); atla.innerHTML = 'Sınamaya Geç <span aria-hidden="true">→</span>'; atla.setAttribute('aria-label', 'Sınamaya geç');
          }
        }
      }; });
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- 2: sınama ---------- */
    if (asama === 2) {
      let sira = [], qi = 0, dogru = 0, ilk = 0, kilit = true, yanlis = 0;
      const kayit = new Set();
      const DINLE = svg('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>');
      gorev.innerHTML = DINLE + '<span>' + GOREV.yazi + '</span>'; gorev.setAttribute('aria-label', GOREV.yazi);
      tekrar.innerHTML = DINLE; tekrar.setAttribute('aria-label', 'Tekrar dinle');
      // a question: the word is said while Zeynep makes the move
      const goster2 = q => { sus(); say(q.w); zeynep.play(q.w); };
      const sor = () => {
        const q = sira[qi]; yanlis = 0; kilit = false;
        const once = qi ? Promise.resolve() : (sus(), trSoyle(GOREV.soyle).then(() => new Promise(r => later(r, 250))));
        once.then(() => { if (sira[qi] === q) goster2(q); });
      };
      const baslat = () => {
        root.querySelector('.ey-kapla')?.remove();
        sira = mix(words).map(w => ({ w }));
        qi = 0; dogru = 0; ilk = 0; kilit = true;
        words.forEach(w => btn[w].classList.remove('tamam', 'yanlis'));
        ilerle(0); later(sor, 700);
      };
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
          cue('correct'); ilerle(dogru); b.classList.add('tamam');
          zeynep.yildizlar(); kelimeGoster(q.w); sus(); say(q.w);
          qi++;
          if (qi >= sira.length) later(bitir, 2200); else later(sor, 2300);
        } else {
          if (!yanlis && !kayit.has(q.w)) { kayit.add(q.w); c.sonuc?.(q.w, false); }
          yanlis++; cue('retry');
          b.classList.remove('titre'); void b.offsetWidth; b.classList.add('titre', 'yanlis'); later(() => b.classList.remove('yanlis'), 600);
          if (yanlis >= 2) { btn[q.w].classList.remove('ipucu'); void btn[q.w].offsetWidth; btn[q.w].classList.add('ipucu'); }
        }
      }; });
      gorev.onclick = () => { if (!hazir) return; cue('tap'); sus(); trSoyle(GOREV.soyle); };
      tekrar.onclick = () => { const q = sira[qi]; if (kilit || !hazir || !q) return; cue('tap'); goster2(q); };
      zeynep.ready.then(() => later(baslat, 150));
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

  return { oyna, rozet, SIRA, triggerEffect };
})();
