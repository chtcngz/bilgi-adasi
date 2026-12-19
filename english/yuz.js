// Efe'nin Aynası (English for Kids, Ada 4 · Vücut · Yüz, the owner 14.12.2026): the game of the etap Yüz (yuz: true) in kelimeler.js,
// in place of its cards. Efe, the cartoon boy, looks out of a wooden mirror; he is animated from the owner's GIFs (their frames
// aligned and cut to atlases by hand: assets/images/english/yuz/, one clip per part, manifest.json holds each clip's fps and peak).
// The player plays a clip once (a short hold at its peak) and eases back to the neutral face; it also breathes, sways, blinks and
// leans a little towards the pointer. Over the mirror each part gets a small effect at its peak (the owner): ears, sky-blue sound waves coming
// in; mouth, waves going out; nose, two ice-blue airflow lines; eyes and eyebrows, small blue ticks; teeth, a white glint; cheeks, a pink blush
// (no yellow anywhere, the owner 14.12.2026). Idle breathing moves only the shoulders (_nefes). Seven pill buttons (eyes, ears, nose, mouth, eyebrows, cheeks, teeth); a frosted-glass capsule on top
// shows the progress.
//   1 (tanıtım): every button, in any order: Efe plays the part, a ring glows on it, its word (with the Turkish) rises on the mirror's
//     bottom edge and is said; a tried button keeps its ✓. The tag "face" on the mirror's top edge says face when tapped. ⏭ Atla at the
//     top; with all seven tried the "Sınamaya Geç" button wakes (and Atla goes).
//   2 (sınama, 7 questions): Efe plays a part without any word (🔁 Tekrar İzle on the mirror's corner plays it again); the child taps
//     the button of that part. Right: sparkles and a ring around the mirror, the word is said. Wrong: the button shakes. A word's first
//     try is saved (c.sonuc(word, right)). After the seventh a congratulation card: Tekrar dene, Next Stage ▶ (it ends the etap).
// englishYuz.oyna(c): c = { stage, asama: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishYuz.rozet(): the etap's picture on the path (HTML).
const englishYuz = (() => {
  const BASE = 'assets/images/english/yuz/', V = 1;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const svg = inner => '<svg viewBox="0 0 24 24" aria-hidden="true">' + inner + '</svg>';

  // the seven parts: the word, its single-colour line icon
  const PARCA = {
    eyes: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    ears: '<path d="M8.5 20.5c-2.2 0-3.5-1.6-3.5-3.6 0-1.3.8-2 1.4-3 1-1.5 1.1-2.9 1.1-4.4a4.5 4.5 0 0 1 9 0c0 3.2-3.200 3.600-3.200 6.600 0 2.400-1.300 4.400-3.800 4.400z"/><path d="M10.5 10a1.8 1.8 0 0 1 3.600 0c0 1.600-1.800 1.800-1.800 3.400"/>',
    nose: '<path d="M12 3.500v8.500"/><path d="M12 12c-3.200 0-5.200 1.700-5.200 4.200 0 1.500 1 2.600 2.600 2.600 1 0 1.800-.5 2.600-1.300.8.800 1.600 1.300 2.600 1.300 1.600 0 2.600-1.100 2.600-2.600 0-2.500-2-4.200-5.200-4.200z"/><circle cx="9.700" cy="16.200" r=".6"/><circle cx="14.300" cy="16.200" r=".6"/>',
    mouth: '<path d="M3.5 12c2.600-2.600 5.400-3 8.500-1.400 3.100-1.600 5.900-1.200 8.500 1.400-2 4.600-5 6.500-8.500 6.500S5.500 16.600 3.500 12z"/><path d="M3.500 12h17"/>',
    eyebrows: '<path d="M3 9.500c2.200-3 6-3.800 9-1.800"/><path d="M12 7.700c3-2 6.800-1.200 9 1.800"/><circle cx="7.500" cy="15.500" r="1.400"/><circle cx="16.500" cy="15.500" r="1.400"/>',
    cheeks: '<circle cx="7.500" cy="13" r="4"/><circle cx="16.500" cy="13" r="4"/><path d="M6 12.200l1 1.800M8.400 11.800l.9 1.800M15 12.200l1 1.800M17.400 11.800l.9 1.800"/>',
    teeth: '<rect x="2.800" y="6" width="18.400" height="12" rx="5"/><path d="M8.900 6v12M15.100 6v12M2.800 12h18.400"/>'
  };
  const SIRA = ['eyes', 'ears', 'nose', 'mouth', 'eyebrows', 'cheeks', 'teeth'];
  const CHECK = svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>');

  /* ---------- the face player ---------- */
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  // where the parts are on the face (0..1 of the cut frame)
  const FOCUS = {
    eyes: [[.40, .50], [.60, .50]], eyebrows: [[.40, .385], [.60, .385]], nose: [[.494, .578]],
    mouth: [[.494, .665]], teeth: [[.494, .665]], cheeks: [[.34, .60], [.65, .60]], ears: [[.215, .54], [.785, .54]]
  };

  class Yuz {
    constructor(root) {
      this.root = root;
      this.s = { name: 'idle', t: 0, dir: 1, hold: 0, holdDone: false };
      this.trans = null; this.resolve = null; this.live = true; this.timers = new Set();
      this.px = this.py = this.tx = this.ty = 0; this.blinkIn = 2.6; this.last = 0; this.raf = 0;
      root.classList.add('bf');
      root.innerHTML = '<div class="bf-hang"><div class="bf-tilt"><div class="bf-shadow"></div>' +
        '<div class="bf-faceclip"><div class="bf-par"><div class="bf-breath"><canvas class="bf-canvas"></canvas></div></div><div class="bf-sheen"></div></div>' +
        '<img class="bf-frame" alt="" draggable="false"><div class="bf-fx"></div></div></div>';
      this.tilt = root.querySelector('.bf-tilt'); this.clip = root.querySelector('.bf-faceclip');
      this.par = root.querySelector('.bf-par'); this.canvas = root.querySelector('.bf-canvas');
      this.ctx = this.canvas.getContext('2d'); this.frameImg = root.querySelector('.bf-frame');
      this.fx = root.querySelector('.bf-fx'); this.snap = document.createElement('canvas');
      this.ready = this._load().then(() => { if (this.live) this._start(); return this; });
    }
    _later(fn, ms) { const t = setTimeout(() => { this.timers.delete(t); if (this.live) fn(); }, ms); this.timers.add(t); }
    async _load() {
      const m = await (await fetch(BASE + 'manifest.json?v=' + V)).json();
      this.cell = m.cell; this.cols = m.cols;
      const g = this.geo = m.frame, pad = this.pad = 0.012;
      this.root.style.setProperty('aspect-ratio', String(g.aspect));
      Object.assign(this.clip.style, {
        left: ((g.x - pad) * 100) + '%', top: ((g.y - pad * g.aspect) * 100) + '%',
        width: ((g.w + 2 * pad) * 100) + '%', height: ((g.h + 2 * pad * g.aspect) * 100) + '%'
      });
      this.clips = {};
      const jobs = Object.entries(m.clips).map(async ([name, c]) => {
        const img = new Image(); img.decoding = 'async'; img.src = BASE + c.src + '?v=' + V; await img.decode();
        this.clips[name] = Object.assign({}, c, { img });
      });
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
      if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = this.snap.width = w; this.canvas.height = this.snap.height = h; }
      this.root.style.setProperty('--bf-u', (this.root.offsetWidth / 100) + 'px');
    }
    _switch(name, o) {
      o = o || {}; const s = this.s;
      this.snap.getContext('2d').drawImage(this.canvas, 0, 0);
      this.trans = { p: 0, dur: o.dur || 0.14 };
      s.name = name; s.t = o.t || 0; s.dir = 1; s.hold = 0; s.holdDone = false;
    }
    _toIdle() {
      const r = this.resolve; this.resolve = null;
      this._switch('idle', { t: 0, dur: 0.24 });
      if (r) r();
    }
    /** Plays a clip once (a short hold at the peak), then eases back to the neutral face; its effect runs with it. */
    play(name) {
      if (!this.clips || !this.clips[name] || name === 'idle') return Promise.resolve();
      if (this.resolve) { const r = this.resolve; this.resolve = null; r(); }
      this._switch(name, { dur: 0.12 });
      this.effect(name);
      return new Promise(res => { this.resolve = res; });
    }
    get busy() { return this.s.name !== 'idle'; }

    /* ---------- the rings and the effects over the mirror ---------- */
    _at(el, fx, fy) {
      const g = this.geo, pad = this.pad;
      el.style.left = ((g.x - pad + fx * (g.w + 2 * pad)) * 100) + '%';
      el.style.top = ((g.y - pad * g.aspect + fy * (g.h + 2 * pad * g.aspect)) * 100) + '%';
      this.fx.appendChild(el);
    }
    _drop(el, ms) { this._later(() => el.remove(), ms); }
    highlight(part, ms) {
      (FOCUS[part] || []).forEach(([fx, fy]) => {
        const d = document.createElement('i'); d.className = 'bf-glow'; d.style.animationDuration = (ms || 1400) + 'ms';
        this._at(d, fx, fy); this._drop(d, (ms || 1400) + 60);
      });
    }
    /** The part's small effect, timed to the clip (its peak frame at peak / fps seconds, plus the cross-fade). */
    effect(name) {
      const c = this.clips[name], pts = FOCUS[name];
      if (!c || !pts) return;
      const lead = 0.12, tp = lead + (c.peak ?? 0) / c.fps, hold = (c.holdMs || 0) / 1000, tot = lead + c.n / c.fps + hold;
      const run = (el, frames, o) => { el.animate(frames, Object.assign({ fill: 'both', easing: 'ease-out' }, o)); this._drop(el, (o.delay || 0) + o.duration + 80); };
      // wave arcs: 3 arcs per side; going in (ears) they travel from far to the part, going out (mouth) from the part to far
      const arcs = (fx, fy, side, dir, inward, start) => {
        for (let i = 0; i < 3; i++) {
          const e = document.createElement('i'); e.className = 'yz-yay ' + side;
          e.style.width = (6 + i * 2) + 'em'; e.style.height = (14 + i * 4.500) + 'em'; e.style.fontSize = 'var(--bf-u)';
          this._at(e, fx, fy);
          const far = 17 + i * 2, near = 3;
          const from = inward ? dir * far : dir * near, to = inward ? dir * near : dir * far;
          const t = (v) => 'translate(-50%,-50%) translateX(calc(var(--bf-u) * ' + v + '))';
          run(e, [{ opacity: 0, transform: t(from) + ' scale(.7)' }, { opacity: .8 - i * .15, offset: .3 }, { opacity: .8 - i * .15, offset: .65 }, { opacity: 0, transform: t(to) + ' scale(1.1)' }],
            { delay: Math.max(0, (start + i * 0.2) * 1000), duration: 950 });
        }
      };
      if (name === 'ears') {
        // the left ear is on the left: its waves come from the left, their curve ")" facing the ear
        arcs(pts[0][0], pts[0][1], 'sag', -1, true, tp - 0.7); arcs(pts[1][0], pts[1][1], 'sol', 1, true, tp - 0.7);
      } else if (name === 'mouth') {
        const [fx, fy] = pts[0];
        arcs(fx - 0.1, fy, 'sol', -1, false, tp - 0.45); arcs(fx + 0.1, fy, 'sag', 1, false, tp - 0.45);
      } else if (name === 'nose') {
        // pearl-white, thin, half-transparent airflow: it slides out from under each nostril, down and a little outwards (two soft puffs)
        const [fx, fy] = pts[0];
        [-1, 1].forEach(dir => [0, 0.55].forEach((late, k) => {
          const e = document.createElement('i'); e.className = 'yz-hava'; this._at(e, fx + dir * 0.03, fy + 0.035);
          const t = (x, y, sc) => 'translate(-50%,0) translate(calc(var(--bf-u) * ' + (dir * x) + '),calc(var(--bf-u) * ' + y + ')) scaleX(' + dir + ') scale(' + sc + ')';
          run(e, [{ opacity: 0, transform: t(0, 0, .6) }, { opacity: k ? .6 : .85, transform: t(.8, 1.5, .9), offset: .3 }, { opacity: 0, transform: t(3, 7, 1.15) }],
            { delay: (lead + 0.1 + late) * 1000, duration: 1100, easing: 'ease-out' });
        }));
      } else if (name === 'eyes' || name === 'eyebrows') {
        // a few small sky-blue ticks fanning out beside each eye while it blinks, above each brow while it lifts
        pts.forEach(([fx, fy]) => {
          const out = fx < 0.5 ? -1 : 1, up = name === 'eyebrows';
          const e = document.createElement('i'); e.className = 'yz-tik';
          e.innerHTML = '<svg viewBox="0 0 24 16" aria-hidden="true"><path d="M12 2v5.500M4.500 4.500l2.600 4.200M19.500 4.500l-2.600 4.200"/></svg>';
          this._at(e, fx + out * (up ? 0.02 : 0.095), fy - (up ? 0.085 : 0.045));
          const rot = out * (up ? 10 : 38), t = v => 'translate(-50%,-50%) rotate(' + rot + 'deg) translateY(calc(var(--bf-u) * ' + v + ')) scale(';
          run(e, [{ opacity: 0, transform: t(up ? 2.500 : 1) + '.5)' }, { opacity: 1, transform: t(up ? -0.500 : 0) + '1.1)', offset: .4 }, { opacity: 1, offset: .7 },
            { opacity: 0, transform: t(up ? -2.500 : -1) + '1)' }], { delay: Math.max(0, (tp - 0.14) * 1000), duration: 760 });
        });
      } else if (name === 'teeth') {
        const e = document.createElement('i'); e.className = 'yz-yildiz'; this._at(e, pts[0][0], pts[0][1]);
        run(e, [{ opacity: 0, transform: 'scale(.2) rotate(-30deg)' }, { opacity: 1, transform: 'scale(1.15) rotate(0)', offset: .35 }, { opacity: 0, transform: 'scale(.4) rotate(40deg)' }],
          { delay: Math.max(0, (tp - 0.08) * 1000), duration: 620 });
      } else if (name === 'cheeks') {
        pts.forEach(([fx, fy]) => {
          const e = document.createElement('i'); e.className = 'yz-allik'; this._at(e, fx, fy);
          const a = clamp(tp / tot, .05, .9), b = clamp((tp + hold) / tot, a, .97);
          run(e, [{ opacity: 0, offset: 0 }, { opacity: 1, offset: a }, { opacity: 1, offset: b }, { opacity: 0, offset: 1 }], { duration: tot * 1000 + 300, easing: 'ease-in-out' });
        });
      }
    }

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
      if (c.mode === 'pingpong') {
        s.t += s.dir * c.fps * dt;
        if (s.t >= c.n - 1) { s.t = 2 * (c.n - 1) - s.t; s.dir = -1; } else if (s.t <= 0) { s.t = -s.t; s.dir = 1; }
        return;
      }
      if (s.hold > 0) { s.hold -= dt; return; }
      const prev = s.t; s.t += c.fps * dt;
      if (c.peak != null && !s.holdDone && prev < c.peak && s.t >= c.peak) { s.t = c.peak; s.holdDone = true; s.hold = (c.holdMs || 0) / 1000; }
      if (s.t >= c.n - 1) { s.t = c.n - 1; this._toIdle(); }
    }
    _blit(c, i, w, h) {
      const k = this.cell, sx = (i % this.cols) * k, sy = Math.floor(i / this.cols) * k;
      this.ctx.drawImage(c.img, sx + 0.5, sy + 0.5, k - 1, k - 1, 0, 0, w, h);
    }
    _draw() {
      const ctx = this.ctx, w = this.canvas.width, h = this.canvas.height, c = this.clips[this.s.name];
      const t = clamp(this.s.t, 0, c.n - 1), i0 = Math.floor(t), f = t - i0, i1 = Math.min(i0 + 1, c.n - 1);
      ctx.globalAlpha = 1; this._blit(c, i0, w, h);
      if (f > 0.01 && i1 !== i0) { ctx.globalAlpha = smooth(f); this._blit(c, i1, w, h); }
      if (this.trans) { ctx.globalAlpha = 1 - smooth(this.trans.p); ctx.drawImage(this.snap, 0, 0, w, h); }
      ctx.globalAlpha = 1;
      this._nefes(w, h);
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
      this.timers.forEach(clearTimeout); this.timers.clear();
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

    c.stage.innerHTML = '<div class="rk yz"><div class="rk-alan yz-alan"><div class="yz-bg" aria-hidden="true"></div><div class="yz-vin" aria-hidden="true"></div>' +
      '<div class="yz-bar"><button type="button" class="yz-kapat" aria-label="Haritaya dön">' + svg('<path d="M6 6l12 12M18 6L6 18"/>') + '</button>' +
      '<div class="yz-ust"><span class="yz-mod">' + (asama === 1 ? 'Tanıtım' : 'Sınama') + '</span><div class="yz-seg" role="progressbar" aria-valuemin="0" aria-valuemax="' + N + '" aria-valuenow="0">' +
      '<i></i>'.repeat(N) + '</div></div>' +
      (asama === 1 ? '<button type="button" class="yz-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '<span></span>') + '</div>' +
      '<div class="yz-sahne"><div class="yz-ayna" id="yz-ayna"><div class="yz-efe"></div><div class="yz-halka" aria-hidden="true"></div>' +
      '<button type="button" class="yz-tag" aria-label="face">' + svg('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>') + '<span lang="en">face</span></button>' +
      (asama === 2 ? '<button type="button" class="yz-tekrar" aria-label="Tekrar izle">' + svg('<path d="M4 12a8 8 0 1 0 2.600-5.900"/><path d="M4 4.500v4.800h4.800"/>') + '<span>Tekrar izle</span></button>' : '') +
      '<div class="yz-kelime" aria-live="polite"><b lang="en"></b><span lang="tr"></span></div></div>' +
      '<div class="yz-dugmeler"><div class="yz-sol"></div><div class="yz-sag"></div></div>' +
      '</div></div></div>';
    const root = c.stage.querySelector('.yz'), alan = root.querySelector('.yz-alan');
    const ayna = root.querySelector('.yz-ayna'), halka = root.querySelector('.yz-halka');
    const seg = [...root.querySelectorAll('.yz-seg i')], segBar = root.querySelector('.yz-seg'), ust = root.querySelector('.yz-ust');
    const kelime = root.querySelector('.yz-kelime'), tag = root.querySelector('.yz-tag');
    const atla = root.querySelector('.yz-atla'), tekrar = root.querySelector('.yz-tekrar');
    root.querySelector('.yz-kapat').onclick = () => { cue('tap'); document.getElementById('eng1-close')?.click(); };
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
    const ilerle = n => { seg.forEach((s, i) => s.classList.toggle('on', i < n)); segBar.setAttribute('aria-valuenow', n); segBar.setAttribute('aria-label', n + ' / ' + N); };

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
          denendi.add(w); btn[w].classList.add('tamam'); ilerle(denendi.size);
          if (denendi.size === N) {
            // all seven tried: the cream Atla becomes the green "Sınamaya Geç →" in the same place
            ust.classList.add('tam'); atla.classList.add('git'); atla.innerHTML = 'Sınamaya Geç <span aria-hidden="true">→</span>'; atla.setAttribute('aria-label', 'Sınamaya geç');
          }
        }
      }; });
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- 2: sınama ---------- */
    if (asama === 2) {
      let sira = [], qi = 0, dogru = 0, ilk = 0, kilit = true, yanlis = false;
      const kayit = new Set();
      const sor = () => { yanlis = false; kilit = false; yuz.play(sira[qi]); };
      const baslat = () => {
        kelimeGizle(); sira = mix(words); qi = 0; dogru = 0; ilk = 0; kilit = true;
        root.querySelector('.yz-kapla')?.remove();
        words.forEach(w => btn[w].classList.remove('tamam', 'yanlis'));
        ilerle(0); later(sor, 700);
      };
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
          cue('correct'); btn[w].classList.add('tamam'); ilerle(dogru); parilti(); kelimeGoster(q, tr.get(q) || ''); sus(); say(q);
          qi++;
          if (qi >= N) later(bitir, 1700); else later(sor, 2100);
        } else {
          if (!yanlis && !kayit.has(q)) { kayit.add(q); c.sonuc?.(q, false); }
          yanlis = true; cue('retry');
          const b = btn[w]; b.classList.remove('titre'); void b.offsetWidth; b.classList.add('titre', 'yanlis'); later(() => b.classList.remove('yanlis'), 600);
        }
      }; });
      tekrar.onclick = () => { if (!kilit && hazir && qi < N) yuz.play(sira[qi]); };
      yuz.ready.then(baslat);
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
    return '<span class="en-renk yz-rozet-yol"><span class="yz-rozet-resim"><img class="yz-r-yuz" src="' + BASE + 'efe_neutral.webp?v=' + V + '" alt="" draggable="false">' +
      '<img class="yz-r-cerceve" src="' + BASE + 'frame.webp?v=' + V + '" alt="" draggable="false"></span></span>';
  }

  return { oyna, rozet, PARCA, SIRA };
})();
