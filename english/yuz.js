// Efe'nin Aynası (English for Kids, Ada 4 · Vücut · Yüz, the owner 14.12.2026): the game of the etap Yüz (yuz: true) in kelimeler.js,
// in place of its cards. Efe, the cartoon boy, looks out of a wooden mirror; he is animated from the owner's GIFs (assets/images/english/yuz/,
// made by tools/yuz_paket.py, 24.12.2026: drawn again with clean lines, a frame between every two). The neutral face is one picture; a move is
// only the part of the face that moves, laid on it: one frame at a time, never two over each other (two ears were seen). He breathes with his
// shoulders (_nefes), blinks and leans a little towards the pointer.
// The effects (EFEKT) are drawn on a clear canvas over the face, by the move's time. Thin and few (the owner, 24.12.2026: the light round the part was
// too much, it shaded the move): fine sky-blue lines beside the part, never on what moves, and no light round it. ears, two waves come in from each side;
// mouth, two small waves leave its corners; nose, thin waving air comes in from one side;
// eyes, three small lines and a glint as they open; eyebrows, a faint shine goes along them once; teeth, one small glint; cheeks, a faint pink blush (no yellow anywhere, the owner 14.12.2026).
//   1 (tanıtım): every button, in any order: Efe plays the part, a ring glows on it, its word (with the Turkish) rises on the mirror's
//     bottom edge and is said; a tried button keeps its ✓. The tag "face" on the mirror's top edge says face when tapped. ⏭ Atla at the
//     top; with all seven tried the "Next Stage ▶" button wakes (and Atla goes).
//   2 (sınama, 7 questions): Efe plays a part without any word (🔁 Tekrar İzle on the mirror's corner plays it again); the child taps
//     the button of that part. Right: sparkles and a ring around the mirror, the word is said. Wrong: the button shakes. A word's first
//     try is saved (c.sonuc(word, right)). After the seventh a congratulation card: Tekrar dene, Next Stage ▶ (it ends the etap).
// englishYuz.oyna(c): c = { stage, asama: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishYuz.rozet(): the etap's picture on the path (HTML).
const englishYuz = (() => {
  const BASE = 'assets/images/english/yuz/', V = 3;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop?.(); };
  // the instruction before the sınama, on the card and said (Turkish: turkce-ses.js)
  const GOREV = { yazi: 'İzle ve seç', soyle: 'Efe’yi izle ve doğru kelimeyi seç.' };
  const trSoyle = text => (typeof turkceSes !== 'undefined' ? turkceSes.say(text, { rate: 0.95 }) : Promise.resolve(false));
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const svg = inner => '<svg viewBox="0 0 24 24" aria-hidden="true">' + inner + '</svg>';

  // the seven parts: the word, its single-colour line icon
  const PARCA = {
    eyes: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    ears: '<path d="M8.5 20.5c-2.2 0-3.5-1.6-3.5-3.6 0-1.3.8-2 1.4-3 1-1.5 1.1-2.9 1.1-4.4a4.5 4.5 0 0 1 9 0c0 3.2-3.200 3.600-3.200 6.600 0 2.400-1.300 4.400-3.800 4.400z"/><path d="M10.5 10a1.8 1.8 0 0 1 3.600 0c0 1.600-1.800 1.800-1.800 3.400"/>',
    nose: '<path d="M13.500 3c.3 4.200-1.200 6.600-3.800 9.600-1.900 2.200-1.300 4.600 1 4.900 1 .1 1.700-.1 2.300-.5.300 1.900 1.700 3 3.900 2.700"/><path d="M12.900 17c.2-1.200 1-1.900 2.200-1.900"/>',
    mouth: '<path d="M3.5 12c2.600-2.600 5.400-3 8.500-1.400 3.100-1.600 5.900-1.200 8.500 1.400-2 4.600-5 6.500-8.500 6.500S5.500 16.600 3.500 12z"/><path d="M3.500 12h17"/>',
    eyebrows: '<path stroke-width="3.200" d="M2.800 9.800c1-2.700 3.400-3.700 6.200-2.900M21.200 9.800c-1-2.700-3.400-3.700-6.200-2.900"/><circle cx="6.500" cy="16" r="1.900" fill="#9a5d1f" stroke="none"/><circle cx="17.500" cy="16" r="1.900" fill="#9a5d1f" stroke="none"/>',
    cheeks: '<circle cx="12" cy="12" r="9.300" stroke-width="2"/><path stroke-width="2" d="M8.500 8.300v1M15.500 8.300v1M10 16.200c1.200.9 2.800.9 4 0"/><circle class="yz-al" cx="6.900" cy="13.200" r="2.500"/><circle class="yz-al" cx="17.100" cy="13.200" r="2.500"/>',
    teeth: '<rect x="2.800" y="6" width="18.400" height="12" rx="5"/><path d="M8.900 6v12M15.100 6v12M2.800 12h18.400"/>'
  };
  const SIRA = ['eyes', 'ears', 'nose', 'mouth', 'eyebrows', 'cheeks', 'teeth'];
  const CHECK = svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>');

  /* ---------- the face player ---------- */
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  /* ---------- the effects, drawn on a canvas over the face; places are 0..1 of the picture, measured on efe.webp ---------- */
  const MAVI = '#2ba6dc';
  const ara = (t, a, b) => smooth((t - a) / (b - a));
  // a thin line, a breath of white under it so that it is seen on skin too
  function cizgi(x, w, yol, k, g = .0055) {
    if (k <= 0.01) return;
    x.save(); x.lineCap = x.lineJoin = 'round'; x.beginPath(); yol(x);
    x.globalAlpha = .45 * k; x.strokeStyle = '#fff'; x.lineWidth = g * 2 * w; x.stroke();
    x.globalAlpha = .85 * k; x.strokeStyle = MAVI; x.lineWidth = g * w; x.stroke(); x.restore();
  }
  // a breath of air going along a curve (n: its four points): thin, its tail fades and narrows; q: 0–1, how far it has gone
  function akis(x, w, n, q, k, g, renk = MAVI, boy = .5) {
    if (q <= 0 || q >= 1) return;
    const P = t => [0, 1].map(i => ((1 - t) ** 3 * n[0][i] + 3 * (1 - t) ** 2 * t * n[1][i] + 3 * (1 - t) * t * t * n[2][i] + t ** 3 * n[3][i]) * w);
    const bas = q * (1 + boy), N = 18;
    x.save(); x.lineCap = 'butt'; x.strokeStyle = renk;
    for (let i = 0; i < N; i++) {
      const a = bas - boy + boy * i / N, b = a + boy / N * 1.15; if (b <= 0 || a >= 1) continue;
      const f = (i + 1) / N; x.globalAlpha = k * f * Math.min(1, 4 * (1 - q)); x.lineWidth = g * w * (.35 + .65 * f);
      x.beginPath(); x.moveTo(...P(Math.max(0, a))); x.lineTo(...P(Math.min(1, b))); x.stroke();
    }
    x.restore();
  }
  function parla(x, w, cx, cy, r, k, don = 0) {
    if (k <= 0.01) return;
    x.save(); x.translate(cx * w, cy * w); x.rotate(don); x.globalAlpha = k; x.fillStyle = '#fff'; x.shadowColor = MAVI; x.shadowBlur = .012 * w;
    x.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = (i % 2 ? .3 : 1) * r * w; x.lineTo(Math.sin(a) * q, -Math.cos(a) * q); }
    x.closePath(); x.fill(); x.restore();
  }
  const IKI = [-1, 1], ORTA = .4955;                                       // left and right of the face's middle line
  // e: { t (s), a (s: the part at its fullest), ac (s: the eyes open again), son (s: the move's end), kay: how far the part has moved in this frame [x, y] }
  const EFEKT = {
    ears(x, w, e) {
      IKI.forEach(s => { for (let i = 0; i < 4; i++) {
        const p = (e.t - .15 - i * .38) / .9; if (p <= 0 || p >= 1) continue;
        const r = .452 - .070 * p, h = .046 - .016 * p, X = v => (ORTA + s * v) * w;
        cizgi(x, w, c => { c.moveTo(X(r), (.530 - h) * w); c.quadraticCurveTo(X(r - .018), .530 * w, X(r), (.530 + h) * w); }, Math.sin(p * Math.PI));
      } });
    },
    mouth(x, w, e) {
      IKI.forEach(s => { for (let i = 0; i < 4; i++) {
        const p = (e.t - .3 - i * .4) / .8; if (p <= 0 || p >= 1) continue;
        const r = .104 + .034 * p, h = .012 + .012 * p, X = v => (.494 + s * v) * w;
        cizgi(x, w, c => { c.moveTo(X(r), (.652 - h) * w); c.quadraticCurveTo(X(r + .010), .652 * w, X(r), (.652 + h) * w); }, Math.sin(p * Math.PI), .005);
      } });
    },
    nose(x, w, e) {
      // two breaths of air come in from one side only, from outside the face, waving, and go into the nose (on both sides the lines were whiskers or a moustache)
      const X = v => .4945 + v;
      [0, .62].forEach(g => [[0, 0, .0062, .9], [.09, -.024, .0050, .7]].forEach(([g2, y, g3, k]) =>
        akis(x, w, [[X(.400), .640 + y], [X(.270), .510 + y], [X(.190), .666 + y * .6], [X(.042), .594 + y * .2]], (e.t - g - g2) / .82, k, g3, MAVI, .6)));
    },
    eyes(x, w, e) {
      const q = (e.t - e.ac + .15) / .8, p = (e.t - e.ac) / .6;
      IKI.forEach(s => {
        const X = v => (ORTA + s * v) * w;
        if (q > 0 && q < 1) [-.1, .45, 1].forEach(a => { const r = .030 + .012 * smooth(q), u = .017 * Math.sin(q * Math.PI);
          cizgi(x, w, c => { c.moveTo(X(.160 + Math.cos(a) * r), (.474 - Math.sin(a) * r) * w); c.lineTo(X(.160 + Math.cos(a) * (r + u)), (.474 - Math.sin(a) * (r + u)) * w); }, Math.sin(q * Math.PI), .005); });
        if (p > 0 && p < 1) parla(x, w, ORTA + s * .1175 + .020, .466, .018 * Math.sin(p * Math.PI) + .002, Math.sin(p * Math.PI), p * .6);
      });
    },
    eyebrows(x, w, e) {
      // a faint shine goes once along each brow while they are up, from the inside out; nothing is drawn round them
      const d = e.kay[1], q = (e.t - e.a + .12) / .62;
      IKI.forEach(s => { const X = v => ORTA + s * v;
        akis(x, w, [[X(.078), .392 + d], [X(.100), .380 + d], [X(.128), .378 + d], [X(.156), .398 + d]], q, .75, .0085, '#fff', .55); });
    },
    cheeks(x, w, e) {
      const k = ara(e.t, .1, e.a) * (1 - ara(e.t, e.son - .6, e.son - .1));
      IKI.forEach(s => {
        const cx = (.494 + s * .155) * w, cy = .610 * w, r = .066 * w, g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, '#ff86a466'); g.addColorStop(.5, '#ff8fab40'); g.addColorStop(1, '#ff9eb600');
        x.save(); x.globalAlpha = k; x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.restore();
      });
    },
    teeth(x, w, e) {
      const q = (e.t - e.a - .05) / .7;
      if (q > 0 && q < 1) parla(x, w, .550, .634, .024 * Math.sin(q * Math.PI) + .002, Math.sin(q * Math.PI), q * .7);
    }
  };

  class Yuz {
    constructor(root) {
      this.root = root;
      this.s = { name: 'idle', t: 0 };
      this.trans = null; this.resolve = null; this.live = true;
      this.px = this.py = this.tx = this.ty = 0; this.blinkIn = 2.6; this.last = 0; this.raf = 0;
      root.classList.add('bf');
      root.innerHTML = '<div class="bf-hang"><div class="bf-tilt"><div class="bf-shadow"></div>' +
        '<div class="bf-faceclip"><div class="bf-par"><canvas class="bf-canvas"></canvas><canvas class="bf-canvas bf-fx"></canvas></div><div class="bf-sheen"></div><div class="bf-ic"></div></div>' +
        '<img class="bf-frame" alt="" draggable="false"></div></div>';
      this.tilt = root.querySelector('.bf-tilt'); this.clip = root.querySelector('.bf-faceclip');
      this.par = root.querySelector('.bf-par'); this.canvas = root.querySelector('.bf-canvas');
      this.ctx = this.canvas.getContext('2d'); this.frameImg = root.querySelector('.bf-frame');
      this.fx = root.querySelector('.bf-fx'); this.fxx = this.fx.getContext('2d'); this.snap = document.createElement('canvas');
      this.fxBos = true;
      this.ready = this._load().then(() => { if (this.live) this._start(); return this; });
    }
    async _load() {
      const m = await (await fetch(BASE + 'manifest.json?v=' + V)).json();
      this.fps = m.fps;
      const g = this.geo = m.frame, pad = this.pad = 0.012;
      this.root.style.setProperty('aspect-ratio', String(g.aspect));
      Object.assign(this.clip.style, {
        left: ((g.x - pad) * 100) + '%', top: ((g.y - pad * g.aspect) * 100) + '%',
        width: ((g.w + 2 * pad) * 100) + '%', height: ((g.h + 2 * pad * g.aspect) * 100) + '%'
      });
      this.clips = {};
      const jobs = Object.entries(m.clips).map(async ([name, c]) => {
        const img = new Image(); img.decoding = 'async'; img.src = BASE + c.src + '?v=' + V; await img.decode();
        const bas = []; let n = 0; c.sira.forEach(q => { bas.push(n); n += q[1]; });      // the tick each cell begins at
        this.clips[name] = Object.assign({}, c, { img, bas, n });
      });
      this.duz = new Image(); this.duz.src = BASE + m.src + '?v=' + V; jobs.push(this.duz.decode());
      this.frameImg.src = BASE + m.frameSrc + '?v=' + V;
      await Promise.all(jobs.concat([this.frameImg.decode()]));
    }
    _start() {
      this._resize();
      this.ro = new ResizeObserver(() => this._resize()); this.ro.observe(this.root);
      this._onMove = e => { this.tx = (e.clientX / innerWidth - 0.5) * 2; this.ty = (e.clientY / innerHeight - 0.5) * 2; };
      addEventListener('pointermove', this._onMove, { passive: true });
      this.root.classList.add('bf-ready');
      this.last = performance.now(); this.raf = requestAnimationFrame(this._loop);
    }
    _resize() {
      if (!this.root.isConnected) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.max(2, Math.round(this.clip.offsetWidth * dpr)), h = Math.max(2, Math.round(this.clip.offsetHeight * dpr));
      if (this.canvas.width !== w || this.canvas.height !== h) { [this.canvas, this.snap, this.fx].forEach(c => { c.width = w; c.height = h; }); }
      this.root.style.setProperty('--bf-u', (this.root.offsetWidth / 100) + 'px');
    }
    _switch(name) {
      // only a move cut short by another is faded over; a move begins and ends on the neutral face
      if (this.s.name !== 'idle') { this.snap.getContext('2d').drawImage(this.canvas, 0, 0); this.trans = { p: 0, dur: 0.1 }; }
      this.s.name = name; this.s.t = 0;
    }
    /** Plays a move once, back to the neutral face; its effect runs with it. */
    play(name) {
      if (!this.clips || !this.clips[name]) return Promise.resolve();
      if (this.resolve) { const r = this.resolve; this.resolve = null; r(); }
      this._switch(name);
      return new Promise(res => { this.resolve = res; });
    }
    get busy() { return this.s.name !== 'idle'; }

    /* ---------- the loop ---------- */
    _loop = ts => {
      if (!this.live) return;
      const dt = Math.min(0.05, Math.max(0, (ts - this.last) / 1000)); this.last = ts;
      this._update(dt); this._draw(); this._pose(dt);
      this.raf = requestAnimationFrame(this._loop);
    };
    _update(dt) {
      const s = this.s, c = this.clips[s.name];
      if (this.trans) { this.trans.p += dt / this.trans.dur; if (this.trans.p >= 1) this.trans = null; }
      if (!c) return;
      s.t += dt * this.fps;
      if (s.t >= c.n) { s.name = 'idle'; s.t = 0; const r = this.resolve; this.resolve = null; if (r) r(); }
    }
    _draw() {
      const ctx = this.ctx, w = this.canvas.width, h = this.canvas.height, c = this.clips[this.s.name];
      let i = -1;
      if (c) { while (i + 1 < c.bas.length && c.bas[i + 1] <= this.s.t) i++; }
      ctx.globalAlpha = 1; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(this.duz, 0, 0, w, h);
      if (i >= 0) {
        const k = c.sira[i][0], b = c.box;
        ctx.drawImage(c.img, (k % c.cols) * c.w, Math.floor(k / c.cols) * c.h, c.w, c.h, b[0] * w, b[1] * h, b[2] * w, b[3] * h);
      }
      if (this.trans) { ctx.globalAlpha = 1 - smooth(this.trans.p); ctx.drawImage(this.snap, 0, 0, w, h); ctx.globalAlpha = 1; }
      this._nefes(w, h);
      const ef = c && EFEKT[this.s.name];
      if (!ef && this.fxBos) return;
      this.fxx.clearRect(0, 0, w, h); this.fxBos = !ef;
      if (ef) ef(this.fxx, w, { t: this.s.t / this.fps, a: c.tepe[0] / this.fps, b: c.tepe[1] / this.fps, ac: (c.ac || 0) / this.fps, son: c.n / this.fps, kay: c.kay?.[c.sira[i][0]] || [0, 0] });
    }
    /** Idle breathing, shoulders and chest only (the owner): the rows below the chin are slid up and down by a pixel or two (very slow,
     *  eased in from the neck down), so the head and the face lines never change. */
    _nefes(w, h) {
      const ph = (performance.now() / 1000) % 6.4 / 6.4, d = (0.5 - 0.5 * Math.cos(ph * Math.PI * 2)) * 0.0075 * h;
      if (d < 0.15) return;
      const b = this.base || (this.base = document.createElement('canvas'));
      if (b.width !== w || b.height !== h) { b.width = w; b.height = h; }
      const bx = b.getContext('2d'); bx.clearRect(0, 0, w, h); bx.drawImage(this.canvas, 0, 0);
      const y0 = Math.floor(h * 0.77), y1 = h * 0.9, step = 2;
      for (let y = y0; y < h; y += step) {
        const wgt = smooth((y - y0) / (y1 - y0));
        this.ctx.clearRect(0, y, w, step);
        this.ctx.drawImage(b, 0, y - d * wgt, w, step, 0, y, w, step);
      }
    }
    _pose(dt) {
      this.blinkIn -= dt;
      if (this.blinkIn <= 0) {
        if (!this.busy && !this.trans) { this.play('blink'); this.blinkIn = Math.random() < 0.2 ? 0.7 : 2.6 + Math.random() * 3.6; }
        else this.blinkIn = 0.5;
      }
      const k = Math.min(1, dt * 4);
      this.px += (this.tx - this.px) * k; this.py += (this.ty - this.py) * k;
      this.par.style.transform = 'translate3d(' + (this.px * 0.9).toFixed(3) + '%,' + (this.py * 0.7).toFixed(3) + '%,0)';
      this.tilt.style.transform = 'rotate(' + (this.px * 0.9).toFixed(3) + 'deg)';
    }
    destroy() {
      this.live = false; cancelAnimationFrame(this.raf); removeEventListener('pointermove', this._onMove);
      if (this.ro) this.ro.disconnect();
    }
  }

  /* ---------- the game ---------- */
  function oyna(c) {
    const asama = c.asama === 2 ? 2 : 1;
    const tr = new Map(c.kelimeler || []);
    const words = SIRA.filter(w => tr.has(w));
    const N = words.length;
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };

    c.stage.innerHTML = '<div class="rk yz"><div class="rk-alan yz-alan"><div class="yz-bg" aria-hidden="true"></div><div class="yz-gunes" aria-hidden="true"></div><div class="yz-vin" aria-hidden="true"></div>' +
      englishUstBar.html({ toplam: N, sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="yz-sahne"><div class="yz-ayna" id="yz-ayna"><div class="yz-efe"></div><div class="yz-halka" aria-hidden="true"></div>' +
      '<button type="button" class="yz-tag" aria-label="face">' + svg('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>') + '<span lang="en">face</span></button>' +
      (asama === 2 ? '<button type="button" class="yz-tekrar" aria-label="Tekrar izle">' + svg('<path d="M4 12a8 8 0 1 0 2.600-5.900"/><path d="M4 4.500v4.800h4.800"/>') + '<span>Tekrar izle</span></button>' : '') +
      '<div class="yz-kelime" aria-live="polite"><b lang="en"></b><span lang="tr"></span></div></div>' +
      '<div class="yz-dugmeler"><div class="yz-sol"></div><div class="yz-sag"></div></div>' +
      '</div></div></div>';
    const root = c.stage.querySelector('.yz'), alan = root.querySelector('.yz-alan');
    const ayna = root.querySelector('.yz-ayna'), halka = root.querySelector('.yz-halka');
    const bar = englishUstBar.kur(root, N);
    const kelime = root.querySelector('.yz-kelime'), tag = root.querySelector('.yz-tag');
    const atla = root.querySelector('.ub-atla'), tekrar = root.querySelector('.yz-tekrar');
    const btn = {};
    words.forEach((w, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'yz-pil'; b.dataset.w = w; b.disabled = true;
      b.setAttribute('aria-label', asama === 1 ? w : 'Bölüm');
      b.innerHTML = svg(PARCA[w]) + '<span lang="en">' + esc(w) + '</span><i class="yz-rozet" aria-hidden="true">' + CHECK + '</i>';
      root.querySelector(i < 4 ? '.yz-sol' : '.yz-sag').appendChild(b);
      btn[w] = b;
    });
    const yuz = new Yuz(root.querySelector('.yz-efe'));
    let hazir = false;

    // the word card rises with a spring and floats up after 2 s; a quick tap updates it at once
    let kTimer = 0;
    function kelimeGoster(en, trk) {
      clearTimeout(kTimer);
      kelime.classList.remove('gir', 'cik'); void kelime.offsetWidth;
      kelime.querySelector('b').textContent = en; kelime.querySelector('span').textContent = trk;
      kelime.classList.add('gir');
      kTimer = setTimeout(() => { kelime.classList.remove('gir'); kelime.classList.add('cik'); }, 2000);
    }
    function kelimeGizle() { clearTimeout(kTimer); kelime.classList.remove('gir', 'cik'); kelime.style.opacity = 0; }
    function parilti() {
      halka.classList.remove('git'); void halka.offsetWidth; halka.classList.add('git');
      const renk = ['#38b6f0', '#9fe3ff', '#2ec4c4', '#ffffff'];
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * Math.PI * 2, s = document.createElement('i'), d = 26 + Math.random() * 38;
        s.className = 'yz-kivilcim';
        s.style.cssText = 'left:' + (50 + Math.cos(a) * 52) + '%;top:' + (50 + Math.sin(a) * 52) + '%;--s:' + (10 + Math.random() * 14) + 'px;--c:' + renk[i % 4] +
          ';--dx:' + (Math.cos(a) * d) + 'px;--dy:' + (Math.sin(a) * d) + 'px;animation-delay:' + (Math.random() * 0.25) + 's';
        ayna.appendChild(s); later(() => s.remove(), 1400);
      }
    }
    tag.onclick = () => {
      tag.classList.remove('dokun'); void tag.offsetWidth; tag.classList.add('dokun');
      sus(); say('face'); if (asama === 1) kelimeGoster('face', 'yüz');
    };

    let stopped = false;
    const stop = () => { if (stopped) return; stopped = true; live.on = false; live.timers.forEach(clearTimeout); clearTimeout(kTimer); yuz.destroy(); sus(); };

    /* ---------- 1: tanıtım ---------- */
    if (asama === 1) {
      const denendi = new Set();
      words.forEach(w => { btn[w].onclick = () => {
        if (!hazir) return;
        cue('tap'); yuz.play(w); kelimeGoster(w, tr.get(w) || ''); sus(); say(w);
        if (!denendi.has(w)) {
          denendi.add(w); btn[w].classList.add('tamam'); bar.biten(denendi.size);
          if (denendi.size === N) {
            // all seven tried: the cream Atla becomes the green "Next Stage ▶" in the same place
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
      const sor = () => { bar.soru(qi); yanlis = 0; kilit = false; words.forEach(w => btn[w].classList.remove('ipucu')); yuz.play(sira[qi]); };
      const kur = () => {
        kelimeGizle(); sira = mix(words); qi = 0; dogru = 0; ilk = 0; kilit = true;
        root.querySelector('.yz-kapla')?.remove();
        words.forEach(w => btn[w].classList.remove('tamam', 'yanlis', 'ipucu'));
        bar.soru(0);
      };
      const baslat = () => { kur(); later(sor, 700); };
      const bitir = () => {
        const kapla = document.createElement('div'); kapla.className = 'yz-kapla';
        kapla.innerHTML = '<div class="yz-kart" role="dialog" aria-labelledby="yz-bas"><div class="yz-madalya" aria-hidden="true">' +
          svg('<path d="M12 2.800l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17l-5.600 3.100 1.200-6.300L3 9.400l6.300-.8z"/>') + '</div>' +
          '<h2 id="yz-bas">Tebrikler!</h2><p>Efe’nin yüzünü baştan sona öğrendin.</p><div class="yz-ist">İlk denemede doğru <b>' + ilk + ' / ' + N + '</b></div>' +
          '<div class="yz-eylem"><button type="button" class="yz-pil" data-e="tekrar">Tekrar dene</button><button type="button" class="yz-pil birinci" data-e="ileri">Next Stage ▶</button></div></div>';
        alan.appendChild(kapla);
        kapla.querySelector('[data-e="tekrar"]').onclick = () => { cue('tap'); baslat(); };
        kapla.querySelector('[data-e="ileri"]').onclick = () => { cue('tap'); stop(); c.bitti(); };
        const renk = ['#38b6f0', '#3dbb5c', '#4da3ff', '#ff6f91', '#2ec4c4', '#a875ff'];
        for (let i = 0; i < 44; i++) {
          const k = document.createElement('i'); k.className = 'yz-konfeti';
          k.style.cssText = 'left:' + (Math.random() * 100) + '%;--w:' + (7 + Math.random() * 7) + 'px;--c:' + renk[i % 6] + ';--x:' + ((Math.random() - 0.5) * 160) + 'px;--r:' +
            ((Math.random() - 0.5) * 900) + 'deg;--d:' + (2.6 + Math.random() * 2.2) + 's;--dl:' + (Math.random() * 0.9) + 's';
          alan.appendChild(k); later(() => k.remove(), 6200);
        }
        cue('star');
      };
      words.forEach(w => { btn[w].onclick = () => {
        if (kilit || !hazir) return;
        const q = sira[qi];
        if (w === q) {
          kilit = true; dogru++; if (!yanlis) { ilk++; }
          if (!kayit.has(q)) { kayit.add(q); if (!yanlis) c.sonuc?.(q, true); }
          cue('correct'); btn[w].classList.add('tamam'); bar.biten(dogru); btn[w].classList.remove('ipucu'); parilti(); kelimeGoster(q, tr.get(q) || ''); sus(); say(q);
          // the word is said over the move once more, so the two are heard and seen together; then the next question
          qi++;
          yuz.play(q).then(() => { if (live.on) later(qi >= N ? bitir : sor, 600); });
        } else {
          if (!yanlis && !kayit.has(q)) { kayit.add(q); c.sonuc?.(q, false); }
          yanlis++; cue('retry');
          const b = btn[w]; b.classList.remove('titre'); void b.offsetWidth; b.classList.add('titre', 'yanlis'); later(() => b.classList.remove('yanlis'), 600);
          if (yanlis >= 2) { btn[q].classList.remove('ipucu'); void btn[q].offsetWidth; btn[q].classList.add('ipucu'); }
        }
      }; });
      tekrar.onclick = () => { if (!kilit && hazir && qi < N) yuz.play(sira[qi]); };
      // first the card: what to do (the face shows the question, no word is said), the first question after Başla
      yuz.ready.then(() => { if (!live.on) return; kur();
        later(() => englishUstBar.basla(alan, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => later(sor, 600) }), 900); });
    }

    yuz.ready.then(() => {
      if (!live.on) return;
      hazir = true; words.forEach(w => { btn[w].disabled = false; });
      later(() => ayna.classList.add('canli'), 100);
    });
    return stop;
  }

  // the etap's picture on the path: the wooden mirror
  function rozet() {
    return '<span class="en-renk yz-rozet-yol"><span class="yz-rozet-resim"><img class="yz-r-yuz" src="' + BASE + 'efe.webp?v=' + V + '" alt="" draggable="false">' +
      '<img class="yz-r-cerceve" src="' + BASE + 'frame.webp?v=' + V + '" alt="" draggable="false"></span></span>';
  }

  return { oyna, rozet, PARCA, SIRA };
})();
