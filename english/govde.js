// Efe ile Vücut Isıtma (English for Kids, Ada 4 · Vücut · Baş ve Gövde, the owner 14.12.2026): the game of the etap Baş ve Gövde
// (govde: true) in kelimeler.js, in place of its cards. Efe stands on the centre circle of a school gym (the owner's two pictures, upright
// and wide, cut like a cover so the circle stays under his feet); he moves from the owner's GIFs (tools/govde_kes.py: upscaled, cut from
// the white, aligned; assets/images/english/govde/). A move plays once and ends in the idle pose; idle, he breathes and blinks.
// Every part glows softly in ice blue and white with two or three small four-pointed sparks (never yellow, the owner); body glows along
// his whole outline; neck has no move, only the glow (the owner). The word floats up over his head without a box and fades.
// Seven buttons in a row at the bottom (upright: 4 + 3), cream with a light-brown edge (the owner), each with a small figure whose part
// is turquoise.
//   1 (tanıtım): every button, in any order: Efe plays the part, it glows, the word floats and is said; a tried button keeps its ✓.
//     Atla » at the top; with all seven tried it turns into the green "Sınamaya Geç →".
//   2 (sınama, 6 questions; body is not asked, the owner): the task is said in Turkish first; then each question the word is said while
//     Efe makes its move (🔊 beside him: again), and the child taps its button (the owner, 15.12.2026: every question with the voice and
//     the buttons; no touching Efe). Right: its ✓, stars on the part, the word floats and is said. A second wrong try: the right button
//     glows softly. A word's first try is saved: c.sonuc('head', right). After the last a congratulation card.
// englishGovde.oyna(c): c = { stage, asama: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishGovde.rozet(): the etap's picture on the path (HTML).
const englishGovde = (() => {
  const BASE = 'assets/images/english/govde/', V = 2;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const svg = (inner, vb = '0 0 24 24') => '<svg viewBox="' + vb + '" aria-hidden="true">' + inner + '</svg>';

  // the buttons' order (the owner: head, neck, shoulders, chest, stomach, back, body)
  const SIRA = ['head', 'neck', 'shoulders', 'chest', 'stomach', 'back', 'body'];
  // each move: frames a second, a hold (s) at a frame of its seq; back turns round, holds, and turns again
  const HAREKET = {
    head: { fps: 11 }, body: { fps: 12 }, shoulders: { fps: 10, tut: [5, 0.15] }, chest: { fps: 11, tut: [8, 0.35] },
    stomach: { fps: 14, tut: [14, 0.2] }, back: { fps: 13, geri: 0.8 }
  };
  // where the parts are, in the units of Efe's cell (x 0..1 of its width; y and r 0..1 of its height)
  const YER = {
    head: [[.50, .185]], neck: [[.50, .325]], shoulders: [[.35, .368], [.65, .368]], chest: [[.50, .44]], stomach: [[.50, .525]]
  };
  const YARI = { head: .13, neck: .05, shoulders: .05, chest: .085, stomach: .078, back: .12 };
  // back (a move that turns him round): its glow is on his back once he has turned
  const ARKA = { back: [[.50, .48]] };
  // the sınama's task, said in Turkish before its first question (the owner: the child hears it) and when its label is tapped
  const GOREV = { yazi: 'Dinle ve seç', soyle: 'Dinle ve doğru kelimeyi seç.' };
  const trSoyle = text => (typeof turkceSes !== 'undefined' ? turkceSes.say(text, { rate: 0.95 }) : Promise.resolve(false));

  // a small figure, its part in turquoise
  function figur(p) {
    const on = k => (p === k || p === 'body' ? 'gv-on' : '');
    const govde = p === 'back' ? 'gv-on' : '';
    return svg('<circle class="' + on('head') + '" cx="12" cy="4.6" r="3"/><rect class="' + on('neck') + '" x="10.9" y="7.4" width="2.2" height="1.7"/>' +
      '<path class="' + on('shoulders') + '" d="M6.2 11.3c0-1.4.9-2.3 2.4-2.3H10v2.6H6.2zM17.8 11.3c0-1.4-.9-2.3-2.4-2.3H14v2.6h3.8z"/>' +
      '<path class="' + (on('body')) + '" d="M10 9h4v2.6h-4z"/>' +
      '<rect class="' + (on('chest') || govde) + '" x="8.4" y="11.6" width="7.2" height="2.8"/><rect class="' + (on('stomach') || govde) + '" x="8.4" y="14.4" width="7.2" height="3.2"/>' +
      '<path class="' + on('body') + '" d="M5.4 11.6h1.8l-.4 6.2H5.2zM16.8 11.6h1.8l.2 6.2h-1.6zM8.6 17.8h3l-.2 5H9zM12.4 17.8h3l-.4 5h-2.4z"/>' +
      (p === 'back' ? '<path class="gv-omurga" d="M12 11.8v5.6"/>' : ''));
  }
  const CHECK = svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>');

  /* ---------- Efe ---------- */
  class Efe {
    constructor(root) {
      this.root = root; this.live = true; this.timers = new Set();
      this.s = { ad: 'idle', i: 0, t: 0, tut: 0, geri: false, bekle: 0 }; this.resolve = null; this.blinkIn = 2.4; this.blink = -1;
      root.innerHTML = '<div class="gv-golge" aria-hidden="true"></div><div class="gv-nefes"><canvas class="gv-canvas"></canvas></div><div class="gv-fx" aria-hidden="true"></div>';
      this.canvas = root.querySelector('canvas'); this.ctx = this.canvas.getContext('2d'); this.fx = root.querySelector('.gv-fx');
      this.ready = this._load().then(() => { if (this.live) { this.last = performance.now(); this.raf = requestAnimationFrame(this._loop); } return this; });
    }
    _later(fn, ms) { const t = setTimeout(() => { this.timers.delete(t); if (this.live) fn(); }, ms); this.timers.add(t); }
    async _load() {
      const m = this.m = await (await fetch(BASE + 'manifest.json?v=' + V)).json();
      this.img = {};
      await Promise.all(Object.entries(m.clips).map(async ([ad, c]) => {
        const img = new Image(); img.decoding = 'async'; img.src = BASE + c.src + '?v=' + V; await img.decode(); this.img[ad] = img;
      }));
    }
    /** Efe's size on the stage: his cell's height in CSS px. */
    boy(h) {
      const dpr = Math.min(devicePixelRatio || 1, 2), w = h * this.m.cellW / this.m.cellH;
      this.w = w; this.h = h;
      this.root.style.width = w + 'px'; this.root.style.height = h + 'px';
      this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr);
      this._ciz(true);
    }
    _kare(ad, i) {
      const c = this.m.clips[ad], j = c.seq[Math.max(0, Math.min(c.seq.length - 1, i))], W = this.m.cellW, H = this.m.cellH;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.drawImage(this.img[ad], (j % c.cols) * W, Math.floor(j / c.cols) * H, W, H, 0, 0, this.canvas.width, this.canvas.height);
    }
    _ciz(zorla) {
      const s = this.s, k = s.ad + ':' + Math.floor(s.i) + ':' + this.blink;
      if (!zorla && k === this._son) return; this._son = k;
      if (s.ad === 'idle' && this.blink >= 0) this._kare('blink', this.blink);
      else this._kare(s.ad, Math.floor(s.i));
    }
    _loop = ts => {
      if (!this.live) return;
      const dt = Math.min(0.05, (ts - this.last) / 1000); this.last = ts;
      const s = this.s;
      if (s.ad === 'idle') {
        this.blinkIn -= dt;
        if (this.blinkIn <= 0) { this.blink = 0; this._later(() => { this.blink = 1; }, 60); this._later(() => { this.blink = 0; }, 150); this._later(() => { this.blink = -1; }, 210); this.blinkIn = 2.6 + Math.random() * 2.6; }
      } else {
        const h = HAREKET[s.ad] || { fps: 12 }, n = this.m.clips[s.ad].seq.length;
        if (s.tut > 0) s.tut -= dt;
        else if (s.geri) { s.i -= h.fps * 1.15 * dt; if (s.i <= 0) this._bitti(); }
        else {
          const once = s.i; s.i += h.fps * dt;
          if (h.tut && !s.tutuldu && once <= h.tut[0] && s.i >= h.tut[0]) { s.i = h.tut[0]; s.tut = h.tut[1]; s.tutuldu = true; }
          if (s.i >= n - 1) {
            s.i = n - 1;
            if (h.geri && !s.dur) { s.geri = true; s.tut = h.geri; }
            else this._bitti();
          }
        }
      }
      this._takip();
      this._ciz();
      this.raf = requestAnimationFrame(this._loop);
    };
    // a glow on the head follows it while he shakes it, one on the shoulders while he shrugs (manifest: head.bas, shoulders.omuz)
    _takip() {
      const t = this.takipEt;
      if (!t || !t.list.length) return;
      if (!t.list[0].el.isConnected) { this.takipEt = null; return; }
      const s = this.s, c = this.m.clips[t.ad], yol = t.ad === 'head' ? c.bas : c.omuz;
      let dx = 0, dy = 0;
      if (s.ad === t.ad && yol) {
        const i = Math.max(0, Math.min(yol.length - 1, s.i)), n = Math.floor(i), f = i - n;
        const at = k => (t.ad === 'head' ? yol[k] : [0, yol[k]]), a = at(n), b = at(Math.min(yol.length - 1, n + 1));
        dx = a[0] + (b[0] - a[0]) * f; dy = a[1] + (b[1] - a[1]) * f;
      }
      t.list.forEach(o => { o.el.style.left = ((o.x + dx) * 100) + '%'; o.el.style.top = ((o.y + dy) * 100) + '%'; });
    }
    _bitti() {
      this.s = { ad: 'idle', i: 0, t: 0, tut: 0, geri: false };
      const r = this.resolve; this.resolve = null; if (r) r();
    }
    /** Plays a move once; resolves when he is back in the idle pose (back: he turns round, holds, and turns again). */
    play(ad, o = {}) {
      if (this.resolve) { const r = this.resolve; this.resolve = null; r(); }
      if (!HAREKET[ad]) { this.s = { ad: 'idle', i: 0 }; return Promise.resolve(); }
      this.blink = -1;
      this.s = { ad, i: 0, tut: 0, geri: false, tutuldu: false };
      return new Promise(r => { this.resolve = r; });
    }
    get mesgul() { return this.s.ad !== 'idle'; }

    /* the glow: a soft ice-blue light on the part and two or three small sparks; body: his outline glows */
    parla(ad, o = {}) {
      const ms = o.ms || 1500;
      if (!o.ipucu) this.fx.replaceChildren();
      if (ad === 'body') {
        this.root.classList.remove('gv-hat'); void this.root.offsetWidth; this.root.classList.add('gv-hat');
        this._later(() => this.root.classList.remove('gv-hat'), ms + 100);
        return;
      }
      const yer = (ad === 'back' ? ARKA : YER)[ad] || [], r = YARI[ad] || .08;
      yer.forEach(([x, y], n) => {
        const g = document.createElement('i'), halka = ad !== 'neck', kat = halka ? 1.45 : 1;
        g.className = 'gv-isik' + (halka ? '' : ' dolu') + (o.ipucu ? ' ipucu' : '');
        g.style.cssText = 'left:' + (x * 100) + '%;top:' + (y * 100) + '%;width:' + (r * 2.3 * kat * this.h) + 'px;height:' + (r * 2 * kat * this.h) + 'px;animation-duration:' + ms + 'ms;animation-delay:' + (o.gecik || 0) + 'ms';
        this.fx.appendChild(g); this._later(() => g.remove(), ms + (o.gecik || 0) + 80);
        if (ad === 'head' || ad === 'shoulders') { if (!n) this.takipEt = { ad, list: [] }; this.takipEt.list.push({ el: g, x, y }); }
        if (o.ipucu) return;
        const k = n ? 1 : 3;
        for (let i = 0; i < k; i++) {
          const a = (i / k) * Math.PI * 2 + Math.random() * 0.8 - 0.4 + (n ? Math.PI : -0.6), d = r * (0.85 + Math.random() * 0.35);
          const s = document.createElement('i'); s.className = 'gv-yildiz';
          s.style.cssText = 'left:' + ((x + Math.cos(a) * d * this.m.cellH / this.m.cellW) * 100) + '%;top:' + ((y + Math.sin(a) * d * 0.8) * 100) + '%;--s:' + (7 + Math.random() * 6) +
            'px;animation-delay:' + ((o.gecik || 0) + 120 + i * 160) + 'ms';
          this.fx.appendChild(s); this._later(() => s.remove(), (o.gecik || 0) + 1500);
        }
      });
    }
    /** A burst of stars around the part (a right answer). */
    yildizlar(ad) {
      const [x, y] = ((ad === 'back' ? ARKA : YER)[ad] || [[.5, .45]])[0];
      const renk = ['#7DD3FC', '#ffffff', '#38bdf8', '#a5f3fc'];
      for (let i = 0; i < 12; i++) {
        const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 50, s = document.createElement('i');
        s.className = 'gv-patla';
        s.style.cssText = 'left:' + (x * 100) + '%;top:' + (y * 100) + '%;--s:' + (9 + Math.random() * 9) + 'px;--c:' + renk[i % 4] + ';--dx:' + (Math.cos(a) * d) + 'px;--dy:' + (Math.sin(a) * d) + 'px';
        this.fx.appendChild(s); this._later(() => s.remove(), 1100);
      }
    }
    destroy() { this.live = false; cancelAnimationFrame(this.raf); this.timers.forEach(clearTimeout); }
  }

  /* ---------- the game ---------- */
  function oyna(c) {
    const asama = c.asama === 2 ? 2 : 1;
    const tr = new Map(c.kelimeler || []);
    const words = SIRA.filter(w => tr.has(w));
    const sorulan = words.filter(w => w !== 'body');
    const N = asama === 1 ? words.length : sorulan.length;
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };

    c.stage.innerHTML = '<div class="rk gv"><div class="rk-alan gv-alan"><div class="gv-bg" aria-hidden="true"></div>' +
      '<div class="gv-bar"><button type="button" class="gv-kapat" aria-label="Haritaya dön">' + svg('<path d="M6 6l12 12M18 6L6 18"/>') + '</button>' +
      '<div class="gv-ust"><span class="gv-mod">' + (asama === 1 ? 'Tanıtım' : 'Sınama') + '</span><div class="gv-seg" role="progressbar" aria-valuemin="0" aria-valuemax="' + N + '" aria-valuenow="0">' +
      '<i></i>'.repeat(N) + '</div></div>' +
      (asama === 1 ? '<button type="button" class="gv-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '<span class="gv-bos"></span>') + '</div>' +
      (asama === 2 ? '<div class="gv-gorev" role="button" tabindex="0" aria-live="polite"></div>' : '') +
      '<div class="gv-efe"></div><div class="gv-kelime" aria-live="polite" lang="en"></div>' +
      (asama === 2 ? '<button type="button" class="gv-tekrar" aria-label="Tekrar"></button>' : '') +
      '<div class="gv-dugmeler"></div></div></div>';
    const root = c.stage.querySelector('.gv'), alan = root.querySelector('.gv-alan'), bg = root.querySelector('.gv-bg');
    const kutu = root.querySelector('.gv-efe'), kelime = root.querySelector('.gv-kelime'), dugmeler = root.querySelector('.gv-dugmeler');
    const seg = [...root.querySelectorAll('.gv-seg i')], segBar = root.querySelector('.gv-seg'), ust = root.querySelector('.gv-ust');
    const atla = root.querySelector('.gv-atla'), tekrar = root.querySelector('.gv-tekrar'), gorev = root.querySelector('.gv-gorev');
    root.querySelector('.gv-kapat').onclick = () => { cue('tap'); document.getElementById('eng1-close')?.click(); };
    const btn = {};
    words.forEach(w => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'gv-dug'; b.dataset.w = w; b.disabled = true;
      b.setAttribute('aria-label', w);
      b.innerHTML = figur(w) + '<span lang="en">' + esc(w) + '</span><i class="gv-tik" aria-hidden="true">' + CHECK + '</i>';
      dugmeler.appendChild(b); btn[w] = b;
    });
    const efe = new Efe(kutu);
    let hazir = false;
    const ilerle = n => { seg.forEach((s, i) => s.classList.toggle('on', i < n)); segBar.setAttribute('aria-valuenow', n); segBar.setAttribute('aria-label', n + ' / ' + N); };

    // the stage: Efe's feet on the gym's centre circle (portrait.webp 1125 × 2000, circle at 489, 1235; landscape.webp 2000 × 1125, at 986, 780)
    const BG = { dik: ['bg/portrait.webp', 1125, 2000, 489, 1235], yatay: ['bg/landscape.webp', 2000, 1125, 986, 780] };
    function yerlestir() {
      if (!efe.m || !alan.isConnected) return;
      const W = alan.clientWidth, H = alan.clientHeight, dik = W / H < 1.1;
      const altY = dugmeler.offsetTop;                      // the buttons' top
      const ayak = Math.round(altY - (dik ? 18 : 14));
      const ust = dik ? 140 : 178;                          // room for the bar and the word over his head
      const m = efe.m, fy = m.feet[1];
      const hc = Math.max(160, Math.min((ayak - ust) / (fy - 0.02), (W * (dik ? 0.78 : 0.5)) * m.cellH / m.cellW));
      efe.boy(hc);
      kutu.style.left = (W / 2 - m.feet[0] * efe.w) + 'px'; kutu.style.top = (ayak - fy * hc) + 'px';
      const [src, iw, ih, cx, cy] = BG[dik ? 'dik' : 'yatay'];
      const s = Math.max(W / iw, H / ih, ayak / cy, (H - ayak) / (ih - cy), (W / 2) / cx, (W / 2) / (iw - cx));
      Object.assign(bg.style, { backgroundImage: 'url(' + BASE + src + '?v=' + V + ')', backgroundSize: (iw * s) + 'px ' + (ih * s) + 'px',
        backgroundPosition: (W / 2 - cx * s) + 'px ' + (ayak - cy * s) + 'px' });
      root.style.setProperty('--gv-bas', (ayak - fy * hc + 0.02 * hc) + 'px');
      if (tekrar) { tekrar.style.left = (W / 2 + efe.w * 0.42) + 'px'; tekrar.style.top = (ayak - fy * hc + 0.30 * hc) + 'px'; }
    }
    const ro = new ResizeObserver(yerlestir); ro.observe(alan);

    // the word floats up over Efe's head and fades (no box)
    function kelimeGoster(w) {
      kelime.classList.remove('gir'); void kelime.offsetWidth;
      kelime.textContent = w; kelime.classList.add('gir');
    }

    let stopped = false;
    const stop = () => { if (stopped) return; stopped = true; live.on = false; live.timers.forEach(clearTimeout); ro.disconnect(); efe.destroy(); sus(); };
    // a part shown: the move, its glow (neck only glows, the owner), the word and its voice
    function goster(w, sesli) {
      efe.play(w); efe.parla(w, { gecik: w === 'neck' ? 0 : 200 });
      if (sesli) { kelimeGoster(w); sus(); say(w); }
    }

    /* ---------- 1: tanıtım ---------- */
    if (asama === 1) {
      const denendi = new Set();
      words.forEach(w => { btn[w].onclick = () => {
        if (!hazir) return;
        cue('tap'); basildi(btn[w]); goster(w, true);
        if (!denendi.has(w)) {
          denendi.add(w); btn[w].classList.add('tamam'); ilerle(denendi.size);
          if (denendi.size === N) {
            ust.classList.add('tam'); atla.classList.add('git'); atla.innerHTML = 'Sınamaya Geç <span aria-hidden="true">→</span>'; atla.setAttribute('aria-label', 'Sınamaya geç');
          }
        }
      }; });
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    function basildi(b) { b.classList.remove('bas'); void b.offsetWidth; b.classList.add('bas'); }

    /* ---------- 2: sınama ---------- */
    if (asama === 2) {
      let sira = [], qi = 0, dogru = 0, ilk = 0, kilit = true, yanlis = 0;
      const kayit = new Set();
      const DINLE = svg('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>');
      gorev.innerHTML = DINLE + '<span>' + GOREV.yazi + '</span>'; gorev.setAttribute('aria-label', GOREV.yazi);
      tekrar.innerHTML = DINLE; tekrar.setAttribute('aria-label', 'Tekrar dinle');
      // a question: the word is said while Efe makes its move (neck: only the glow)
      const goster2 = q => { sus(); say(q.w); efe.play(q.w); efe.parla(q.w, { gecik: q.w === 'neck' ? 0 : 200 }); };
      const sor = () => {
        const q = sira[qi]; yanlis = 0; kilit = false;
        // the first question: the task is said first (in Turkish)
        const once = qi ? Promise.resolve() : (sus(), trSoyle(GOREV.soyle).then(() => new Promise(r => later(r, 250))));
        once.then(() => { if (sira[qi] === q) goster2(q); });
      };
      const baslat = () => {
        root.querySelector('.gv-kapla')?.remove();
        sira = mix(sorulan).map(w => ({ w }));
        qi = 0; dogru = 0; ilk = 0; kilit = true;
        words.forEach(w => btn[w].classList.remove('tamam', 'yanlis'));
        ilerle(0); later(sor, 700);
      };
      const bitir = () => {
        const kapla = document.createElement('div'); kapla.className = 'gv-kapla';
        kapla.innerHTML = '<div class="gv-kart" role="dialog" aria-labelledby="gv-bas"><div class="gv-madalya" aria-hidden="true">' +
          svg('<path d="M12 2.800l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17l-5.600 3.100 1.200-6.300L3 9.400l6.300-.8z"/>') + '</div>' +
          '<h2 id="gv-bas">Tebrikler!</h2><p>Efe ile vücudunu ısıttın.</p><div class="gv-ist">İlk denemede doğru <b>' + ilk + ' / ' + N + '</b></div>' +
          '<div class="gv-eylem"><button type="button" class="gv-dug gv-k" data-e="tekrar">Tekrar dene</button><button type="button" class="gv-dug gv-k birinci" data-e="ileri">Next Stage ▶</button></div></div>';
        alan.appendChild(kapla);
        kapla.querySelector('[data-e="tekrar"]').onclick = () => { cue('tap'); baslat(); };
        kapla.querySelector('[data-e="ileri"]').onclick = () => { cue('tap'); stop(); c.bitti(); };
        const renk = ['#7DD3FC', '#3dbb5c', '#4da3ff', '#ff8fa3', '#2ec4c4', '#a875ff'];
        for (let i = 0; i < 44; i++) {
          const k = document.createElement('i'); k.className = 'gv-konfeti';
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
          // right: its ✓, stars on the part, the word floats and is said again
          kilit = true; dogru++; if (!yanlis) ilk++;
          if (!kayit.has(q.w)) { kayit.add(q.w); if (!yanlis) c.sonuc?.(q.w, true); }
          cue('correct'); ilerle(dogru); b.classList.add('tamam');
          efe.yildizlar(q.w); efe.parla(q.w); kelimeGoster(q.w); sus(); say(q.w);
          qi++;
          if (qi >= sira.length) later(bitir, 2200); else later(sor, 2300);
        } else {
          if (!yanlis && !kayit.has(q.w)) { kayit.add(q.w); c.sonuc?.(q.w, false); }
          yanlis++; cue('retry');
          b.classList.remove('titre'); void b.offsetWidth; b.classList.add('titre', 'yanlis'); later(() => b.classList.remove('yanlis'), 600);
          // after a second wrong try the right button glows softly
          if (yanlis >= 2) { btn[q.w].classList.remove('ipucu'); void btn[q.w].offsetWidth; btn[q.w].classList.add('ipucu'); }
        }
      }; });
      gorev.onclick = () => { if (!hazir) return; cue('tap'); sus(); trSoyle(GOREV.soyle); };
      tekrar.onclick = () => { const q = sira[qi]; if (kilit || !hazir || !q) return; cue('tap'); goster2(q); };
      efe.ready.then(() => later(baslat, 150));
    }

    efe.ready.then(() => {
      if (!live.on) return;
      yerlestir(); hazir = true; words.forEach(w => { btn[w].disabled = false; });
      later(() => root.classList.add('canli'), 60);
    });
    return stop;
  }

  // the etap's picture on the path: Efe in the gym
  function rozet() {
    return '<span class="en-renk gv-rozet"><img src="' + BASE + 'rozet.webp?v=' + V + '" alt="" draggable="false"></span>';
  }

  return { oyna, rozet, SIRA };
})();
