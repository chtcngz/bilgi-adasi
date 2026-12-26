// Ela ile Sabah Esnemesi (English for Kids, Ada 4 · Vücut · Kollar ve Bacaklar, the owner 15.12.2026): the game of the etap Kollar ve
// Bacaklar (kol: true) in kelimeler.js, in place of its cards. The design is Efe ile Vücut Isıtma's (govde.js, the owner): only Ela, in her
// bedroom (the owner's two pictures, upright and wide, cut like a cover so the round rug stays under her feet). She moves from the
// owner's two videos (22.12.2026: arms, legs), packed by tools/karakter_kes.py and played by the shared player english/karakter.js
// (assets/images/english/karakter/ela/: every frame of each move, 20 fps, her size on the stage Efe's). A move plays once and ends in the
// idle pose; idle, she breathes.
// The effects (the owner, 22–24.12.2026): one language, they back the word and never catch the eye. A big part shines softly round its
// outline, with a short thin line at most; only the small tips (fingers, toes) spark, all their stars one size. Each word shows only its
// own part, and every light and line stays on it while it moves.
//   arms      light from the shoulder to the wrist, two short arcs under the arm      legs   white light round both legs to the ankle (the
//   elbows    light only outside its corner (never in the gap: that reads as arm),               lifted one stronger), two short arcs behind it
//             a small V of soft light                                                 knees  light round the knee, a faint one on the kneecap
//   hands     light round the hand only, two short waving arcs beside it              feet   a thin arc round the turning foot, light
//   fingers   only small sparks on the ten fingertips                                 toes   two small sparks a foot, short wiggle lines over them
// Rose #FF6B9E, candy pink #FF9EC0 and white; never yellow or turquoise.
// The word floats up over her head without a box and fades.
// Eight buttons at the bottom (upright 4 + 4: arms, elbows, hands, fingers / legs, knees, feet, toes; wide one row), cream with a
// light-brown edge as govde.js, each with a small figure whose part is pink; a pressed button glows pink.
//   1 (tanıtım): every button, in any order: Ela makes the move with its effect, the word floats and is said; a tried button keeps its ✓.
//     Atla » at the top; with all eight tried it turns into the green "Next Stage ▶".
//   2 (sınama, 8 questions, every word once): the task is said in Turkish first; then each question the word is said while Ela makes
//     its move (Dinle, top left: again), and the child taps its button. Right: its ✓, stars on the part, the word floats and is said.
//     A second wrong try: the right button glows softly. A word's first try is saved: c.sonuc('arms', right). After the last a
//     congratulation card.
// englishKol.oyna(c): c = { stage, asama: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishKol.rozet(): the etap's picture on the path (HTML).
const englishKol = (() => {
  const BASE = 'assets/images/english/kol/', KARE = 'assets/images/english/karakter/ela/', V = 13;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const svg = (inner, vb = '0 0 24 24') => '<svg viewBox="' + vb + '" aria-hidden="true">' + inner + '</svg>';

  // the buttons' order (the owner: 4 + 4, the arms' words over the legs' words)
  const SIRA = ['arms', 'elbows', 'hands', 'fingers', 'legs', 'knees', 'feet', 'toes'];
  const GUL = '#FF6B9E', SEKER = '#FF9EC0', PARILTI = 'rgba(255, 107, 158, 0.75)';
  // the light round a part: from which frame it comes (a to b), until when it stays (c) and goes (d)
  const ISIK = { arms: [4, 12, 23, 31], elbows: [8, 13, 25, 32], hands: [10, 15, 34, 41], legs: [3, 11, 21, 29], feet: [9, 14, 20, 26], knees: [6, 11, 16, 21], knees2: [26, 30, 36, 41] };
  const TOES = [[-2.5, -1.4], [0.9, -0.1]];       // two toes a foot, round the toes' point (u, outwards)
  const guc = (f, [a, b, c, d]) => Math.max(0, Math.min(1, (f - a) / (b - a), (d - f) / (d - c)));
  const easeOut = p => 1 - Math.pow(1 - p, 3);
  const GOREV = { yazi: 'Dinle ve seç', soyle: 'Dinle ve doğru kelimeyi seç.' };
  const trSoyle = text => (typeof turkceSes !== 'undefined' ? turkceSes.say(text, { rate: 0.95 }) : Promise.resolve(false));

  // a small figure (arms down, legs apart), its part in pink
  function figur(p) {
    const on = k => (p === k ? ' kl-on' : '');
    const kol = on('arms'), bacak = on('legs');
    return svg(
      '<circle class="kl-g" cx="12" cy="3.4" r="2.5"/><rect class="kl-g" x="9.3" y="6.3" width="5.4" height="7.4" rx="1.4"/>' +
      '<path class="kl-c' + kol + '" d="M8.9 7.4L7.1 11.2L6.4 14.6M15.1 7.4L16.9 11.2L17.6 14.6"/>' +
      '<path class="kl-c' + bacak + '" d="M10.6 13.4L10.3 17.6L10.1 21.2M13.4 13.4L13.7 17.6L13.9 21.2"/>' +
      '<circle class="kl-e' + on('elbows') + '" cx="7.1" cy="11.2" r="1.25"/><circle class="kl-e' + on('elbows') + '" cx="16.9" cy="11.2" r="1.25"/>' +
      '<circle class="kl-e' + on('knees') + '" cx="10.3" cy="17.6" r="1.3"/><circle class="kl-e' + on('knees') + '" cx="13.7" cy="17.6" r="1.3"/>' +
      '<circle class="kl-g' + on('hands') + '" cx="6.2" cy="16" r="1.45"/><circle class="kl-g' + on('hands') + '" cx="17.8" cy="16" r="1.45"/>' +
      '<path class="kl-p' + on('fingers') + '" d="M5.2 17.2l-.3 1.3M6.2 17.4v1.4M7.2 17.2l.3 1.3M18.8 17.2l.3 1.3M17.8 17.4v1.4M16.8 17.2l-.3 1.3"/>' +
      '<ellipse class="kl-g' + on('feet') + '" cx="9.6" cy="22.1" rx="1.8" ry=".95"/><ellipse class="kl-g' + on('feet') + '" cx="14.4" cy="22.1" rx="1.8" ry=".95"/>' +
      [[8.1, 23.3], [9.3, 23.6], [10.5, 23.4], [13.5, 23.4], [14.7, 23.6], [15.9, 23.3]].map(([x, y]) => '<circle class="kl-t' + on('toes') + '" cx="' + x + '" cy="' + y + '" r=".55"/>').join(''), '0 0 24 24.6');
  }
  const CHECK = svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>');

  /* ---------- the effects: a clear canvas over the stage (as eylem.js's, in pink) ---------- */
  const { yildiz, Efekt } = englishKarakter;
  // a ribbon along the points, w0 wide at its old end and w1 at the new one, in one piece (its corners rounded first)
  function serit(x, pts, w0, w1) {
    let p = pts;
    for (let k = 0; k < 2; k++) p = [p[0], ...p.slice(1).flatMap((q, i) => [[.75, .25], [.25, .75]].map(([a, b]) => [p[i][0] * a + q[0] * b, p[i][1] * a + q[1] * b])), p[p.length - 1]];
    const n = p.length, kenar = [[], []];
    p.forEach((q, i) => {
      const [a, b] = [p[Math.max(0, i - 1)], p[Math.min(n - 1, i + 1)]], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * i / (n - 1)) / 2;
      kenar[0].push([q[0] - dy / L * w, q[1] + dx / L * w]); kenar[1].unshift([q[0] + dy / L * w, q[1] - dx / L * w]);
    });
    x.beginPath(); [...kenar[0], ...kenar[1]].forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q))); x.closePath(); x.fill();
  }
  // the effects' star: candy pink with a white heart
  function pembeYildiz(x, cx, cy, r, rot) {
    x.fillStyle = GUL; yildiz(x, cx, cy, r, rot); x.shadowBlur = 0; x.fillStyle = '#fff'; yildiz(x, cx, cy, r * 0.62, rot);
  }
  /* ---------- Ela: the shared player (karakter.js) with her effects ---------- */
  class Ela extends englishKarakter.Oynatici {
    constructor(root, fxCanvas) {
      super(root); this._son = -1;
      // her shadow, her breath round the picture, the effects' canvas over her
      const golge = document.createElement('div'); golge.className = 'kl-golge'; golge.setAttribute('aria-hidden', 'true');
      const nefes = document.createElement('div'); nefes.className = 'kl-nefes';
      root.prepend(golge); root.insertBefore(nefes, this.canvas); nefes.appendChild(this.canvas); this.nefes = nefes;
      this.parilti = document.createElement('canvas'); this.parilti.className = 'kl-parilti'; root.insertBefore(this.parilti, nefes); this._parca = document.createElement('canvas');
      this.fx = new Efekt(fxCanvas, PARILTI);
      this.her = () => this._olaylar();
      this.ready = this.yukle(KARE, V).then(() => {
        const [x, y] = this.m.eksen;                                  // the shadow at her soles, the breath from them
        Object.assign(golge.style, { left: x * 100 + '%', top: (y - 0.017) * 100 + '%' }); nefes.style.transformOrigin = x * 100 + '% ' + y * 100 + '%';
        return this;
      });
    }
    // the effects' unit: 1 % of the cell her sizes were set in (her figure was .938 of it), so they are the same size on every screen
    get u() { return this.boy / 93.8; }
    px([nx, ny]) { return [this.x + nx * this.w, this.y + ny * this.h]; }      // a point of her cell (0..1) on the stage (px)
    get kareNo() { return Math.floor(this.s.t * this.m.fps); }
    // the part's places in a frame of its move (px): one a side
    noktalar(ad, i = this.s.ad === ad ? this.kareNo : 0) {
      const n = this.m.clips[ad].nok; return n[Math.max(0, Math.min(n.length - 1, i))].map(p => this.px(p));
    }
    // every frame of the player: the frames that set off the move's trails and stars, and the effects drawn
    _olaylar() {
      const s = this.s;
      if (s.ad !== 'idle' && s.t > 0) {               // not while she still waits for the move's files: its effect would be missed
        if (this._son < 0) this._efekt(s.ad);
        const c = this.m.clips[s.ad], i = this.kareNo, yeni = f => f > this._son && f <= i;
        if (s.ad === 'feet') c.iz.forEach(([a, b]) => { if (yeni(a)) [0, 1].forEach(k => this._iz(s.ad, a, b, k, i => this._yay(i, k), 0.75)); });      // the turning feet's arcs
        this._son = i;
      }
      this.nefesAl(this.nefes);
      this.fx.ciz(performance.now());
    }
    // the trail of one side, from frame a to b: it grows with the part, thin and faint at its old end, and fades once its star opens
    // the turning foot's arc: round its heel, a little outside its toes
    _yay(i, k) {
      const son = this.m.clips.feet.iz[0][1], [x, y] = this.noktalar('feet', i)[k], [x0] = this.noktalar('feet', 0)[k], [x1, y1] = this.noktalar('feet', son)[k];
      const yon = k ? 1 : -1, p = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))), r = 10.5 * this.u, cx = x1 - yon * 7.5 * this.u, cy = y1 - 2.5 * this.u, a = (80 - 72 * p) * Math.PI / 180;
      return [cx + yon * Math.cos(a) * r, cy + Math.sin(a) * r * 0.62];
    }
    _iz(ad, a, b, k, yer, kalin = 1) {
      const oyun = this._oyun, acilis = this.m.clips[ad].olay.find(f => f >= b); let son = a, bitti = 0;
      this.fx.ekle({ sure: 0, ciz: (x, p, g) => {
        const oynuyor = this._oyun === oyun && this.s.ad === ad; if (oynuyor) son = Math.min(b, this.kareNo);
        if (!bitti && (!oynuyor || this.kareNo >= acilis)) bitti = g;
        const kalan = bitti ? 1 - (g - bitti) / 0.3 : 1; if (kalan <= 0) return false;
        const pts = []; for (let i = a; i <= son; i++) pts.push(yer(i));
        if (pts.length < 2) return;
        // a white ribbon under the rose one, so it is seen on her pink trousers and in her pink room
        const [bas, uc] = [pts[0], pts[pts.length - 1]];
        [['255,255,255', 0.55, 0.75], ['255,107,158', 0, 1]].forEach(([renk, ek, guc]) => {
          const gr = x.createLinearGradient(...bas, ...uc); gr.addColorStop(0, 'rgba(' + renk + ',0.15)'); gr.addColorStop(1, 'rgba(' + renk + ',1)');
          x.fillStyle = gr; x.globalAlpha = kalan * guc; x.shadowBlur = ek ? 7 : 0;
          serit(x, pts, (0.3 + ek) * kalin * this.u, (0.8 + ek) * kalin * this.u);
        });
      } });
    }
    // the shoulder and the hip of a side, on the stage
    _omuz(j) { return this.px([this.m.eksen[0] + (j ? 0.115 : -0.115), 0.345]); }
    _kalca(j) { return this.px([this.m.eksen[0] + (j ? 0.085 : -0.085), 0.655]); }
    _ciz() { super._ciz(); if (this.parilti) this._pariltiCiz(); }           // right after her frame is drawn, so the light is never a frame behind
    // The light round a part (arms, elbows, hands, legs, knees, feet): white at her outline, rose further out, on a canvas of its own behind her, so it
    // never lies on her. Drawn only when her frame changes, at half the screen's plain size and only over
    // the part's half of her (soft light needs no more): at full size it slowed a phone's frames (arms 37 → 54 ms, legs 27 → 59).
    _pariltiCiz() {
      const ad = this.s.ad, f = this.s.t * this.m.fps, g = ISIK[ad] ? Math.max(guc(f, ISIK[ad]), ad === 'knees' ? guc(f, ISIK.knees2) : 0) : 0, c = this.parilti;
      if (c._g !== g) c.style.opacity = c._g = g; if (!g) { this._pariltiNo = ''; return; }
      const no = ad + this.kareNo + '|' + this.w; if (no === this._pariltiNo) return; this._pariltiNo = no;
      const u = this.u, q = 0.5, pay = 9 * u, [ust, alt] = ad === 'legs' || ad === 'knees' ? [0.58, 1] : ad === 'feet' ? [0.86, 1] : [0.2, 0.66];     // the part's stretch of her cell
      const Y = ust * this.h - pay, W = Math.ceil((this.w + 2 * pay) * q), H = Math.ceil(((alt - ust) * this.h + 2 * pay) * q), a = this._parca, p = a.getContext('2d'), h = c.getContext('2d');
      if (a.width !== W || a.height !== H) {
        a.width = c.width = W; a.height = c.height = H; Object.assign(c.style, { left: -pay + 'px', top: Y + 'px', width: W / q + 'px', height: H / q + 'px' });
      } else { p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'source-over'; p.clearRect(0, 0, W, H); h.clearRect(0, 0, W, H); }
      p.lineCap = 'butt'; p.setTransform(q, 0, 0, q, (pay - this.x) * q, (-Y - this.y) * q);
      // a stretch of a limb: a wide line whose light comes in at its start and goes at its end
      const boy = ([x0, y0], [x1, y1], en, bas, son, k = 1) => {
        const gr = p.createLinearGradient(x0, y0, x1, y1), r = 'rgba(0,0,0,'; gr.addColorStop(0, r + '0)'); gr.addColorStop(bas, r + k + ')'); gr.addColorStop(son, r + k + ')'); gr.addColorStop(1, r + '0)');
        p.strokeStyle = gr; p.lineWidth = en * u; p.beginPath(); p.moveTo(x0, y0); p.lineTo(x1, y1); p.stroke();
      };
      const daire = (x, y, r, ic) => { const gr = p.createRadialGradient(x, y, 0, x, y, r * u); gr.addColorStop(ic, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)'); p.fillStyle = gr; p.beginPath(); p.arc(x, y, r * u, 0, 7); p.fill(); };
      const n = this.noktalar(ad);
      [0, 1].forEach(j => {
        const yon = j ? 1 : -1;
        if (ad === 'arms') boy(this._omuz(j), n[j], 11, 0.2, 0.74);
        else if (ad === 'elbows') daire(n[j][0] - yon * 1.5 * u, n[j][1], 9.5, 0.5);
        else if (ad === 'hands') daire(n[j][0], n[j][1] - 2.5 * u, 9, 0.68);
        else if (ad === 'knees') { if (guc(f, j ? ISIK.knees2 : ISIK.knees)) daire(n[j][0], n[j][1], 8.5, 0.5); }
        else if (ad === 'feet') daire(n[j][0] - yon * 4.4 * u, n[j][1] - 0.5 * u, 9, 0.55);
        else boy(this._kalca(j), n[j], 15, 0.15, 0.8, j ? 1 : 0.85);                  // legs: both, the lifted one stronger; it ends at the ankle
      });
      p.globalCompositeOperation = 'source-in'; p.drawImage(this.canvas, this.x, this.y, this.w, this.h);
      (ad === 'legs' ? [[GUL, 5], ['#fff', 2.6], ['#fff', 1.4], ['#fff', 0.8]] : ad === 'feet' ? [['#FF5C95', 3.2], ['#FF5C95', 1.4]] : [['#FF3D80', 4], ['#FF3D80', 2.2], ['#fff', 1]]).forEach(([renk, b]) => { h.shadowColor = renk; h.shadowBlur = b * u * q; h.drawImage(a, 0, 0); });
      if (ad !== 'elbows') return;
      // the elbow shines only on its outside (the owner, 24.12.2026): light in the gap between the arm and the body reads as the whole arm
      h.save(); h.shadowBlur = 0; h.globalCompositeOperation = 'destination-out'; h.setTransform(q, 0, 0, q, (pay - this.x) * q, (-Y - this.y) * q);
      [0, 1].forEach(j => {
        const yon = j ? 1 : -1, x0 = n[j][0] - yon * 2.2 * u, x1 = n[j][0] - yon * 4.6 * u, orta = this.x + this.m.eksen[0] * this.w, gr = h.createLinearGradient(x0, 0, x1, 0);
        gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, '#000'); h.fillStyle = gr; h.fillRect(Math.min(x0, orta), this.y, Math.abs(x0 - orta), this.h);
      });
      h.restore();
    }
    // a short, thin line, rose on white: one thickness in every move (the owner: it only backs the move, never catches the eye)
    _cizgi(x, pts) {
      x.beginPath(); pts.forEach((q, i) => (i ? x.lineTo(...q) : x.moveTo(...q)));
      x.shadowBlur = 4; x.strokeStyle = '#fff'; x.lineWidth = 0.8 * this.u; x.stroke(); x.shadowBlur = 0; x.strokeStyle = GUL; x.lineWidth = 0.38 * this.u; x.stroke();
    }
    // a piece of a circle round (cx, cy), from a0 to a1 (rad), as a short line
    _kavis(x, cx, cy, r, a0, a1) { const pts = []; for (let i = 0; i <= 10; i++) { const a = a0 + (a1 - a0) * i / 10; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } this._cizgi(x, pts); }
    // The small signs of a move, drawn by its frame (f), so they stay with the part and end with it: short arcs, sparks, the elbow's V.
    _efekt(ad) {
      const oyun = this._oyun, ciz = this['_e_' + ad]; if (!ciz) return;
      this.fx.ekle({ sure: 0, ciz: x => { if (this._oyun !== oyun || this.s.ad !== ad) return false; ciz.call(this, x, this.s.t * this.m.fps, this.noktalar(ad), this.u); } });
    }
    // a spark: opens and closes within n frames from f0
    _kivilcim(x, f, f0, n, [cx, cy], r) { const p = (f - f0) / n; if (p <= 0 || p >= 1) return; x.globalAlpha = 1; x.shadowBlur = 6; pembeYildiz(x, cx, cy, r * this.u * Math.sin(p * Math.PI), p * 0.9); }
    // two arcs under a limb, running after it on its way up, never past where it hung: round (ox, oy), at the parts [k] of its length
    _pesi(x, ad, j, [ox, oy], f, z, yaylar) {
      const g = guc(f, z); if (!g) return; const n = this.noktalar(ad), [bx, by] = this.noktalar(ad, 0)[j], [hx, hy] = n[j], yon = j ? 1 : -1;
      const aci = (X, Y) => Math.atan2(yon * (X - ox), Y - oy), a = aci(hx, hy), a0 = aci(bx, by), L = Math.hypot(hx - ox, hy - oy);       // from straight down, outwards
      yaylar.forEach(([k, b, s]) => {
        const ust = a - b, alt = Math.max(a0 + 0.06, a - s); if (ust - alt < 0.08) return; x.globalAlpha = g;
        this._kavis(x, ox, oy, L * k, Math.PI / 2 - yon * ust, Math.PI / 2 - yon * alt);
      });
    }
    _e_arms(x, f) { [0, 1].forEach(j => this._pesi(x, 'arms', j, this._omuz(j), f, [6, 10, 20, 25], [[0.64, 0.17, 0.46], [0.86, 0.14, 0.52]])); }
    _e_legs(x, f) { this._pesi(x, 'legs', 1, this._kalca(1), f, [4, 8, 18, 24], [[0.66, 0.24, 0.5], [0.86, 0.2, 0.56]]); }
    // elbows: a V round the elbow's corner
    _e_elbows(x, f, n, u) {
      const g = guc(f, [10, 14, 24, 29]); if (!g) return;
      n.forEach(([ex, ey], j) => {
        const yon = j ? 1 : -1, d = 2.7 * u; x.globalAlpha = g;
        // the V: a thin soft light, not a line (a wide faint stroke under a thin one, both glowing)
        x.beginPath(); [[-2.3, -2.9], [-0.35, -0.6], [-0.35, 0.6], [-2.3, 2.9]].forEach(([dx, dy], i) => x[i ? 'lineTo' : 'moveTo'](ex + yon * (d + dx * u), ey + dy * u));
        x.shadowBlur = 9; x.strokeStyle = '#fff'; x.globalAlpha = g * 0.5; x.lineWidth = 0.8 * u; x.stroke(); x.globalAlpha = g; x.strokeStyle = GUL; x.lineWidth = 0.27 * u; x.stroke();
      });
    }
    // feet: small stars along the sole, gone before the foot is back (the foot shines: ISIK)
    // hands: two short waving arcs beside each hand, the two sides mirrored
    _e_hands(x, f, n, u) {
      const g = guc(f, [12, 16, 32, 37]); if (!g) return; x.globalAlpha = g;
      n.forEach(([hx, hy], j) => {
        const s = Math.sin(f / 20 * Math.PI * 4) * 0.12, orta = j ? -0.2 - s : Math.PI + 0.2 + s;
        [[8, 0.28], [9.6, 0.32]].forEach(([r, e]) => this._kavis(x, hx, hy - 2.5 * u, r * u, orta - e, orta + e));
      });
    }
    // fingers: only small sparks on the ten fingertips, twinkling one after another, two slow rounds: as long as the fingers move
    _e_fingers(x, f) {
      const { bas, yol } = this.m.clips.fingers.parmak, i = Math.floor(f) - bas; if (i < 0 || i >= yol.length) return;
      for (let y = 0; y < 2; y++) for (let n = 0; n < 5; n++) { const s = y ? n : 4 - n, yer = this.px(yol[i][y][n]); [0, 16.5].forEach(tur => this._kivilcim(x, f, bas + 2 + tur + s * 2, 10, yer, 1.4)); }
    }
    // knees: a faint white light on the kneecap (the light round the knee: ISIK)
    _e_knees(x, f, n, u) {
      [[6, 11, 16, 21], [26, 30, 36, 41]].forEach((z, j) => {
        const g = guc(f, z); if (!g) return; const [cx, cy] = n[j], r = 6.2 * u, gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
        [[0, '255,255,255,.6'], [0.4, '255,240,246,.4'], [1, '255,240,246,0']].forEach(([k, c]) => gr.addColorStop(k, 'rgba(' + c + ')'));
        x.globalAlpha = g; x.shadowBlur = 0; x.fillStyle = gr; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
      });
    }
    // toes: sparks on the toes' tips and short wiggle lines over them
    _e_toes(x, f, n, u) {
      const g = guc(f, [5, 9, 16, 21]); if (!g) return;
      n.forEach(([tx, ty], j) => {
        const yon = j ? 1 : -1;
        TOES.forEach(([dx, dy], i) => this._kivilcim(x, f, 6 + i * 4, 10, [tx + yon * dx * u, ty + dy * u], 1.4));
        x.globalAlpha = g; const s = Math.sin(f / 20 * Math.PI * 6) * 0.35;
        [[-1.2, 0], [1.1, 0.35], [3.2, 0.7]].forEach(([dx, e]) => this._cizgi(x, [[tx + yon * dx * u, ty - (3.2 + s - Math.max(0, dx) * 0.35) * u], [tx + yon * (dx + e * 1.2) * u, ty - (4.4 + s - Math.max(0, dx) * 0.35) * u]]));
      });
    }
    /** Plays a move once (with its effect); resolves when she is back in the idle pose. */
    play(ad, basla, halka) { this.fx.temizle(); this.parilti.style.opacity = this.parilti._g = 0; this._son = -1; this._oyun = (this._oyun || 0) + 1; return super.play(ad, basla, halka); }
    /** A burst of pink and white stars around the part (a right answer). */
    yildizlar(ad) {
      const pts = this.noktalar(ad);
      for (let i = 0; i < 12; i++) {
        const [cx, cy] = pts[i % pts.length], a = Math.random() * Math.PI * 2, d = (7 + Math.random() * 8) * this.u, r = 1.1 + Math.random() * 0.9, beyaz = i % 3 === 0;
        this.fx.ekle({ sure: 0.95, ciz: (x, p) => {
          const e = easeOut(p), X = cx + Math.cos(a) * d * (0.3 + 0.7 * e), Y = cy + Math.sin(a) * d * (0.3 + 0.7 * e), R = r * this.u * (1 - 0.4 * p);
          x.globalAlpha = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4;
          if (beyaz) { x.fillStyle = SEKER; yildiz(x, X, Y, R, p * 2); } else pembeYildiz(x, X, Y, R, p * 2);
        } }, (i % 3) * 0.04);
      }
    }
    destroy() { this.fx.temizle(); this.birak(); }
  }

  /* ---------- the game ---------- */
  function oyna(c) {
    const asama = c.asama === 2 ? 2 : 1;
    const tr = new Map(c.kelimeler || []);
    const words = SIRA.filter(w => tr.has(w));
    const N = words.length;
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };

    c.stage.innerHTML = '<div class="rk kl"><div class="rk-alan kl-alan"><div class="kl-bg" aria-hidden="true"></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="kl-ela"></div><canvas class="kl-fx" aria-hidden="true"></canvas><div class="kl-kelime" aria-live="polite" lang="en"></div>' +
      '<div class="kl-dugmeler"></div></div></div>';
    const root = c.stage.querySelector('.kl'), alan = root.querySelector('.kl-alan'), bg = root.querySelector('.kl-bg');
    const kutu = root.querySelector('.kl-ela'), kelime = root.querySelector('.kl-kelime'), dugmeler = root.querySelector('.kl-dugmeler');
    const bar = englishUstBar.kur(root, N);
    const atla = root.querySelector('.ub-atla'), dinle = root.querySelector('.ub-dinle');
    const btn = {};
    words.forEach(w => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'kl-dug'; b.dataset.w = w; b.disabled = true;
      b.setAttribute('aria-label', w);
      b.innerHTML = figur(w) + '<span lang="en">' + esc(w) + '</span><i class="kl-tik" aria-hidden="true">' + CHECK + '</i>';
      dugmeler.appendChild(b); btn[w] = b;
    });
    const ela = new Ela(kutu, root.querySelector('.kl-fx'));
    let hazir = false;

    // the stage: Ela's feet on the round rug (portrait.webp 1125 × 2000, rug centre at 563, 1505; landscape.webp 2000 × 1333, at 1000, 1090)
    const BG = { dik: ['bg/portrait.webp', 1125, 2000, 563, 1505], yatay: ['bg/landscape.webp', 2000, 1333, 1000, 1090] };
    function yerlestir() {
      if (!ela.yuklendi || !alan.isConnected) return;
      const W = alan.clientWidth, H = alan.clientHeight, dik = W / H < 1.1;
      ela.fx.boyut(W, H);
      const altY = dugmeler.offsetTop;
      const ayak = Math.round(altY - (dik ? 18 : 14));
      const ust = dik ? 140 : 178;
      ela.yer(W, ayak, ust, dik);                         // her size: Efe's (karakter.js)
      const [src, iw, ih, cx, cy] = BG[dik ? 'dik' : 'yatay'];
      const s = Math.max(W / iw, H / ih, ayak / cy, (H - ayak) / (ih - cy), (W / 2) / cx, (W / 2) / (iw - cx));
      ela.arkaPlan(bg, BASE + src + '?v=' + V);
      Object.assign(bg.style, { backgroundSize: (iw * s) + 'px ' + (ih * s) + 'px',
        backgroundPosition: (W / 2 - cx * s) + 'px ' + (ayak - cy * s) + 'px' });
      root.style.setProperty('--kl-bas', (ela.y + (ela.m.net[0] - 0.029) * ela.h) + 'px');
    }
    ela.arkaPlan(bg, BASE + BG[alan.clientWidth / alan.clientHeight < 1.1 ? 'dik' : 'yatay'][0] + '?v=' + V);     // asked for before her idle pose is in
    const ro = new ResizeObserver(yerlestir); ro.observe(alan);

    function kelimeGoster(w) {
      kelime.classList.remove('gir'); void kelime.offsetWidth;
      kelime.textContent = w; kelime.classList.add('gir');
    }

    let stopped = false;
    const stop = () => { if (stopped) return; stopped = true; live.on = false; live.timers.forEach(clearTimeout); ro.disconnect(); ela.destroy(); sus(); };
    function basildi(b) { b.classList.remove('bas'); void b.offsetWidth; b.classList.add('bas'); }

    /* ---------- 1: tanıtım ---------- */
    if (asama === 1) {
      const denendi = new Set();
      words.forEach(w => { btn[w].onclick = () => {
        if (!hazir) return;
        cue('tap'); basildi(btn[w]); sus(); ela.play(w, () => { kelimeGoster(w); say(w); }, btn[w]);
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
      // a question: the word is said while Ela makes its move
      // (a move still coming in: the ring turns on Dinle, never on its own button, which would give the answer away)
      const goster2 = q => { sus(); ela.play(q.w, () => { kilit = kilit && sira[qi] !== q; say(q.w); }, dinle); };
      const sor = () => {
        const q = sira[qi]; yanlis = 0; bar.soru(qi);                    // the buttons open as the word is said (goster2)
        goster2(q);
      };
      const kur = () => {
        root.querySelector('.kl-kapla')?.remove();
        sira = mix(words).map(w => ({ w }));
        qi = 0; dogru = 0; ilk = 0; kilit = true; ela.yaklas(sira[0].w);
        words.forEach(w => btn[w].classList.remove('tamam', 'yanlis'));
        bar.soru(0);
      };
      const baslat = () => { kur(); later(sor, 700); };
      const bitir = () => {
        const kapla = document.createElement('div'); kapla.className = 'kl-kapla';
        kapla.innerHTML = '<div class="kl-kart" role="dialog" aria-labelledby="kl-bas"><div class="kl-madalya" aria-hidden="true">' +
          svg('<path d="M12 2.800l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17l-5.600 3.100 1.200-6.300L3 9.400l6.300-.8z"/>') + '</div>' +
          '<h2 id="kl-bas">Tebrikler!</h2><p>Ela ile kollarını ve bacaklarını esnettin.</p><div class="kl-ist">İlk denemede doğru <b>' + ilk + ' / ' + N + '</b></div>' +
          '<div class="kl-eylem"><button type="button" class="kl-dug kl-k" data-e="tekrar">Tekrar dene</button><button type="button" class="kl-dug kl-k birinci" data-e="ileri">Next Stage ▶</button></div></div>';
        alan.appendChild(kapla);
        kapla.querySelector('[data-e="tekrar"]').onclick = () => { cue('tap'); baslat(); };
        kapla.querySelector('[data-e="ileri"]').onclick = () => { cue('tap'); stop(); c.bitti(); };
        const renk = ['#FF6B9E', '#3dbb5c', '#4da3ff', '#FF9EC0', '#2ec4c4', '#a875ff'];
        for (let i = 0; i < 44; i++) {
          const k = document.createElement('i'); k.className = 'kl-konfeti';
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
          const bitti = Promise.all([ela.play(q.w), new Promise(r => later(r, 2000))]);
          ela.yildizlar(q.w); kelimeGoster(q.w); sus(); say(q.w);
          qi++; if (sira[qi]) later(() => ela.yaklas(sira[qi].w), 300);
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
      ela.ready.then(() => later(() => {
        kur();
        englishUstBar.basla(alan, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => later(sor, 600) });
      }, 250));
    }

    ela.ready.then(() => {
      if (!live.on) return;
      yerlestir(); hazir = true; words.forEach(w => { btn[w].disabled = false; });
      later(() => root.classList.add('canli'), 60);
    });
    return stop;
  }

  // the etap's picture on the path: Ela in her room
  function rozet() {
    return '<span class="en-renk kl-rozet"><img src="' + BASE + 'rozet.webp?v=' + V + '" alt="" draggable="false"></span>';
  }

  /** Her first files into the device while the child looks at the path (koy.js: this etap is the next one). */
  const hazirla = () => englishKarakter.onHazirla(KARE, V, { dik: BASE + 'bg/portrait.webp?v=' + V, yatay: BASE + 'bg/landscape.webp?v=' + V });
  return { oyna, rozet, hazirla, SIRA };
})();
