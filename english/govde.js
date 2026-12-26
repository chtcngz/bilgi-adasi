// Efe ile Vücut Isıtma (English for Kids, Ada 4 · Vücut · Baş ve Gövde, the owner 14.12.2026): the game of the etap Baş ve Gövde
// (govde: true) in kelimeler.js, in place of its cards. Efe stands on the centre circle of a school gym (the owner's two pictures, upright
// and wide, cut like a cover so the circle stays under his feet); he moves from the owner's GIFs (tools/govde_kes.py), packed for
// the shared player (karakter.js; tools/govde_paket.py: no new video, the owner 24.12.2026). A move plays once and ends in the idle pose;
// idle, he breathes and blinks. The part shines softly in ice blue (never yellow, the owner), as Ela's in rose: head, shoulders and body
// round their outline, behind him; chest, stomach and back on his T-shirt, never on his hands; neck has no move, only the light (the owner). The word floats up over his head without a box and fades.
// Seven buttons in a row at the bottom (upright: 4 + 3), cream with a light-brown edge (the owner), each with a small figure whose part
// is turquoise.
//   1 (tanıtım): every button, in any order: Efe plays the part, it glows, the word floats and is said; a tried button keeps its ✓.
//     Atla » at the top; with all seven tried it turns into the green "Next Stage ▶".
//   2 (sınama, 6 questions; body is not asked, the owner): the task is said in Turkish first; then each question the word is said while
//     Efe makes its move (Dinle, top left: again), and the child taps its button (the owner, 15.12.2026: every question with the voice and
//     the buttons; no touching Efe). Right: its ✓, stars on the part, the word floats and is said. A second wrong try: the right button
//     glows softly. A word's first try is saved: c.sonuc('head', right). After the last a congratulation card.
// englishGovde.oyna(c): c = { stage, asama: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishGovde.rozet(): the etap's picture on the path (HTML).
const englishGovde = (() => {
  const BASE = 'assets/images/english/govde/', KARE = 'assets/images/english/karakter/efe/', V = 8;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const svg = (inner, vb = '0 0 24 24') => '<svg viewBox="' + vb + '" aria-hidden="true">' + inner + '</svg>';

  // the buttons' order (the owner: head, neck, shoulders, chest, stomach, back, body)
  const SIRA = ['head', 'neck', 'shoulders', 'chest', 'stomach', 'back', 'body'];
  const MAVI = '#38BDF8', BUZ = '#7DD3FC', PARILTI = 'rgba(56, 189, 248, 0.75)';
  // the light on his T-shirt: how wide and high (1 % of his height)
  const GOMLEK = { chest: [15, 9.5], stomach: [15, 9.5], back: [17, 17] };
  const guc = (f, [a, b, c, d]) => Math.max(0, Math.min(1, (f - a) / (b - a), (d - f) / (d - c)));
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

  /* ---------- Efe: the shared player (karakter.js) with his light and his blink ---------- */
  const { yildiz, Efekt } = englishKarakter;
  class Efe extends englishKarakter.Oynatici {
    constructor(root, fxCanvas) {
      super(root); this._goz = this._gozSon = -1; this._kirp = 2.4; this._son = performance.now();
      const yap = (ad, cls) => { const e = document.createElement(ad); e.className = cls; return e; };
      const golge = yap('div', 'gv-golge'), nefes = this.nefes = yap('div', 'gv-nefes'); golge.setAttribute('aria-hidden', 'true');
      root.prepend(golge); root.insertBefore(nefes, this.canvas); nefes.appendChild(this.canvas);
      this.parilti = yap('canvas', 'gv-parilti'); root.insertBefore(this.parilti, nefes);
      this._parca = document.createElement('canvas'); this._bez = document.createElement('canvas');
      this.fx = new Efekt(fxCanvas, PARILTI);
      this.her = () => { this._kirpis(); this.nefesAl(this.nefes); };
      this.ready = this.yukle(KARE, V).then(() => { this.goz = new Image(); this.goz.src = KARE + 'goz.webp?v=' + V; return this; });
    }
    get u() { return this.boy / 91.1; }                                     // the effects' unit: 1 % of his cell's height
    px([nx, ny]) { return [this.x + nx * this.w, this.y + ny * this.h]; }      // a point of his cell (0..1) on the stage (px)
    get kareNo() { return Math.floor(this.s.t * this.m.fps); }
    /** The part's places now (px): it goes with the head as he tilts it, with the shoulders as he lifts them. */
    noktalar(ad) { const n = this.m.clips[ad].nok; return n[this.s.ad === ad ? Math.min(n.length - 1, this.kareNo) : 0].map(p => this.px(p)); }
    // idle, he blinks: goz.webp, the idle pose with half shut and shut eyes
    _kirpis() {
      const t = performance.now(), dt = Math.min(0.05, (t - this._son) / 1000); this._son = t;
      if (this.s.ad !== 'idle' || !this.goz?.naturalWidth) { this._goz = -1; this._kirp = Math.max(this._kirp, 1.2); return; }
      this._kirp -= dt; const k = -this._kirp;
      this._goz = k < 0 ? -1 : k < 0.06 ? 0 : k < 0.15 ? 1 : k < 0.21 ? 0 : -1;
      if (k >= 0.21) this._kirp = 2.6 + Math.random() * 2.6;
    }
    _ciz() {
      if (!this.yuklendi || !this.canvas.width) return;
      const g = this._goz, yeni = g !== this._gozSon; if (yeni) { this._gozSon = g; this._cizili = ''; }
      super._ciz();
      if (yeni && g >= 0) this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height), this.ctx.drawImage(this.goz, g * this.m.cellW, 0, this.m.cellW, this.m.cellH, 0, 0, this.canvas.width, this.canvas.height);
      this._pariltiCiz(); this.fx.ciz(performance.now());                 // after his frame: the light is never a frame behind his hands
    }
    // The light round a part's outline (head, neck, shoulders, body), on a canvas behind him, so it never lies on him: drawn only when his frame changes,
    // at half the screen's plain size (soft light needs no more; as Ela's, kol.js)
    _pariltiCiz() {
      const ad = this.s.ad, cl = this.m.clips[ad], c = this.parilti, g = cl && !GOMLEK[ad] ? guc(this.s.t * this.m.fps, cl.isik) : 0;
      if (c._g !== g) c.style.opacity = c._g = g; if (!g) { this._pariltiNo = ''; return; }
      const no = ad + cl.seq[Math.min(cl.seq.length - 1, this.kareNo)] + '|' + this.w; if (no === this._pariltiNo) return; this._pariltiNo = no;
      const u = this.u, q = 0.5, pay = 10 * u, alt = ad === 'body' ? 1 : 0.5;
      const W = Math.ceil((this.w + 2 * pay) * q), H = Math.ceil((this.h * alt + 2 * pay) * q), a = this._parca, p = a.getContext('2d'), h = c.getContext('2d');
      if (a.width !== W || a.height !== H) {
        a.width = c.width = W; a.height = c.height = H; Object.assign(c.style, { left: -pay + 'px', top: -pay + 'px', width: W / q + 'px', height: H / q + 'px' });
      } else { p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'source-over'; p.clearRect(0, 0, W, H); h.clearRect(0, 0, W, H); }
      p.setTransform(q, 0, 0, q, pay * q, pay * q);
      const daire = (x, y, r, ic) => { const gr = p.createRadialGradient(x, y, 0, x, y, r * u); gr.addColorStop(ic, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)'); p.fillStyle = gr; p.beginPath(); p.arc(x, y, r * u, 0, 7); p.fill(); };
      const n = this.noktalar(ad).map(([x, y]) => [x - this.x, y - this.y]);
      if (ad === 'body') { p.fillStyle = '#000'; p.fillRect(-pay, -pay, this.w + 2 * pay, this.h + 2 * pay); }
      else if (ad === 'head') {
        daire(n[0][0], n[0][1], 23, 0.8);
        // it ends at the chin: his shoulders do not shine
        p.globalCompositeOperation = 'destination-out'; const y = n[0][1], gr = p.createLinearGradient(0, y + 7 * u, 0, y + 13 * u); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, '#000');
        p.fillStyle = gr; p.fillRect(-pay, y + 7 * u, this.w + 2 * pay, this.h);
      } else n.forEach(([x, y], j) => (ad === 'neck' ? daire(x, y, 6, 0.4) : daire(x - (j ? 1 : -1) * 2 * u, y, 9.5, 0.5)));
      p.globalCompositeOperation = 'source-in'; p.drawImage(this.canvas, 0, 0, this.w, this.h);
      p.globalCompositeOperation = 'source-atop'; p.fillStyle = '#E0F5FF'; p.fillRect(-pay, -pay, this.w + 2 * pay, this.h + 2 * pay);      // a pale shape: no dark edge of it shows round him
      [[MAVI, 4], [MAVI, 2.2], ['#fff', 1]].forEach(([renk, b]) => { h.shadowColor = renk; h.shadowBlur = b * u * q; h.drawImage(a, 0, 0); });
    }
    // the light on his T-shirt round a point: only where the picture is white, so his hands stay clear in front of it
    _bezCiz(x, ad, g) {
      const [cx, cy] = this.noktalar(ad)[0], [rx, ry] = GOMLEK[ad].map(v => v * this.u), W = Math.ceil(2 * rx), H = Math.ceil(2 * ry), b = this._bez;
      const no = ad + this.m.clips[ad].seq[this.kareNo] + '|' + W;
      if (no !== this._bezNo) {
        this._bezNo = no; b.width = W; b.height = H; const p = b.getContext('2d', { willReadFrequently: true }), o = this.canvas.width / this.w;
        p.drawImage(this.canvas, (cx - rx - this.x) * o, (cy - ry - this.y) * o, 2 * rx * o, 2 * ry * o, 0, 0, W, H);
        const im = p.getImageData(0, 0, W, H), d = im.data;
        for (let i = 0; i < d.length; i += 4) {
          const n = i / 4, dx = (n % W + 0.5) / W * 2 - 1, dy = (Math.floor(n / W) + 0.5) / H * 2 - 1, k = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy)), beyaz = Math.max(0, Math.min(1, (Math.min(d[i], d[i + 1], d[i + 2]) - 195) / 45)), s = k * k * (3 - 2 * k);
          d[i + 3] = d[i + 3] * beyaz * Math.min(1, s * 1.25); d[i] = 86; d[i + 1] = 196; d[i + 2] = 250;
        }
        p.putImageData(im, 0, 0);
      }
      x.shadowBlur = 0; x.globalAlpha = 0.62 * g; x.imageSmoothingQuality = 'high'; x.drawImage(b, cx - rx, cy - ry, 2 * rx, 2 * ry);
    }
    // neck: a faint light on it; shoulders: two short arcs over each, going up with it
    _onCiz(x, ad, g) {
      const u = this.u, n = this.noktalar(ad);
      if (ad === 'neck') {
        const [cx, cy] = n[0]; x.shadowBlur = 0; x.globalAlpha = g; x.translate(cx, cy); x.scale(1, 0.62); const gr = x.createRadialGradient(0, 0, 0, 0, 0, 6.5 * u);
        [[0, 'rgba(214,242,255,.95)'], [0.45, 'rgba(125,211,252,.62)'], [1, 'rgba(125,211,252,0)']].forEach(k => gr.addColorStop(...k)); x.fillStyle = gr; x.beginPath(); x.arc(0, 0, 6.5 * u, 0, 7); x.fill();
      } else if (ad === 'shoulders') n.forEach(([mx, cy], j) => [[4.6, .5, 1], [6.6, .42, .6]].forEach(([r, e, k]) => {
        const orta = -Math.PI / 2 + (j ? 1 : -1) * 0.95; x.globalAlpha = g * k; x.beginPath(); x.arc(mx + (j ? 1 : -1) * 3 * u, cy, r * u, orta - e, orta + e);
        x.shadowBlur = 4; x.strokeStyle = '#fff'; x.lineWidth = 0.8 * u; x.stroke(); x.shadowBlur = 0; x.strokeStyle = MAVI; x.lineWidth = 0.38 * u; x.stroke();
      }));
    }
    /** Plays a move once, its light with it; resolves when he is back in the idle pose. */
    play(ad, basla, halka) {
      this.fx.temizle(); this.parilti.style.opacity = this.parilti._g = 0; this._bezNo = ''; const no = this._oyun = (this._oyun || 0) + 1;
      this.fx.ekle({ ciz: x => {
        if (this._oyun !== no || this.s.ad !== ad) return false; const g = this.s.t ? guc(this.s.t * this.m.fps, this.m.clips[ad].isik) : 0; if (!g) return;
        if (GOMLEK[ad]) this._bezCiz(x, ad, g); else this._onCiz(x, ad, g);
      } });
      return super.play(ad, basla, halka);
    }
    /** A burst of blue and white stars round the part (a right answer). */
    yildizlar(ad) {
      const pts = this.noktalar(ad), renk = [MAVI, '#fff', BUZ], ic = ad === 'head' ? 13 : ad === 'body' || ad === 'back' ? 10 : 4;
      for (let i = 0; i < 12; i++) {
        const [cx, cy] = pts[i % pts.length], a = Math.random() * Math.PI * 2, d = (ic + 6 + Math.random() * 7) * this.u, r = (1.2 + Math.random() * 0.9) * this.u, c = renk[i % 3];
        this.fx.ekle({ sure: 0.95, ciz: (x, p) => {
          const e = 1 - Math.pow(1 - p, 3), k = d * (0.4 + 0.6 * e); x.globalAlpha = p < 0.6 ? 1 : 1 - (p - 0.6) / 0.4; x.fillStyle = c;
          yildiz(x, cx + Math.cos(a) * k, cy + Math.sin(a) * k, r * (1 - 0.4 * p), p * 2);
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
    const sorulan = words.filter(w => w !== 'body');
    const N = asama === 1 ? words.length : sorulan.length;
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };

    c.stage.innerHTML = '<div class="rk gv"><div class="rk-alan gv-alan"><div class="gv-bg" aria-hidden="true"></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="gv-efe"></div><canvas class="gv-fx" aria-hidden="true"></canvas><div class="gv-kelime" aria-live="polite" lang="en"></div>' +
      '<div class="gv-dugmeler"></div></div></div>';
    const root = c.stage.querySelector('.gv'), alan = root.querySelector('.gv-alan'), bg = root.querySelector('.gv-bg');
    const kutu = root.querySelector('.gv-efe'), kelime = root.querySelector('.gv-kelime'), dugmeler = root.querySelector('.gv-dugmeler');
    const bar = englishUstBar.kur(root, N);
    const atla = root.querySelector('.ub-atla'), dinle = root.querySelector('.ub-dinle');
    const btn = {};
    words.forEach(w => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'gv-dug'; b.dataset.w = w; b.disabled = true;
      b.setAttribute('aria-label', w);
      b.innerHTML = figur(w) + '<span lang="en">' + esc(w) + '</span><i class="gv-tik" aria-hidden="true">' + CHECK + '</i>';
      dugmeler.appendChild(b); btn[w] = b;
    });
    const efe = new Efe(kutu, root.querySelector('.gv-fx'));
    let hazir = false;

    // the stage: Efe's feet on the gym's centre circle (portrait.webp 1125 × 2000, circle at 489, 1235; landscape.webp 2000 × 1125, at 986, 780)
    const BG = { dik: ['bg/portrait.webp', 1125, 2000, 489, 1235], yatay: ['bg/landscape.webp', 2000, 1125, 986, 780] };
    function yerlestir() {
      if (!efe.yuklendi || !alan.isConnected) return;
      const W = alan.clientWidth, H = alan.clientHeight, dik = W / H < 1.1;
      efe.fx.boyut(W, H);
      const altY = dugmeler.offsetTop;                      // the buttons' top
      const ayak = Math.round(altY - (dik ? 18 : 14));
      efe.yer(W, ayak, dik ? 140 : 178, dik);               // room for the bar and the word over his head
      const [src, iw, ih, cx, cy] = BG[dik ? 'dik' : 'yatay'];
      const s = Math.max(W / iw, H / ih, ayak / cy, (H - ayak) / (ih - cy), (W / 2) / cx, (W / 2) / (iw - cx));
      efe.arkaPlan(bg, BASE + src + '?v=' + V);
      Object.assign(bg.style, { backgroundSize: (iw * s) + 'px ' + (ih * s) + 'px',
        backgroundPosition: (W / 2 - cx * s) + 'px ' + (ayak - cy * s) + 'px' });
      root.style.setProperty('--gv-bas', (efe.y + (efe.m.net[0] - 0.034) * efe.h) + 'px');
    }
    efe.arkaPlan(bg, BASE + BG[alan.clientWidth / alan.clientHeight < 1.1 ? 'dik' : 'yatay'][0] + '?v=' + V);     // asked for before his idle pose is in
    const ro = new ResizeObserver(yerlestir); ro.observe(alan);

    // the word floats up over Efe's head and fades (no box)
    function kelimeGoster(w) {
      kelime.style.marginTop = w === 'body' ? -0.05 * efe.h + 'px' : '';             // he hops: the word stays clear of his hair
      kelime.classList.remove('gir'); void kelime.offsetWidth;
      kelime.textContent = w; kelime.classList.add('gir');
    }

    let stopped = false;
    const stop = () => { if (stopped) return; stopped = true; live.on = false; live.timers.forEach(clearTimeout); ro.disconnect(); efe.destroy(); sus(); };

    /* ---------- 1: tanıtım ---------- */
    if (asama === 1) {
      const denendi = new Set();
      words.forEach(w => { btn[w].onclick = () => {
        if (!hazir) return;
        cue('tap'); basildi(btn[w]); sus(); efe.play(w, () => { kelimeGoster(w); say(w); }, btn[w]);
        if (!denendi.has(w)) {
          denendi.add(w); btn[w].classList.add('tamam'); bar.biten(denendi.size);
          if (denendi.size === N) {
            atla.classList.add('git'); atla.textContent = 'Next Stage ▶'; atla.setAttribute('aria-label', 'Next Stage');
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
      // a question: the word is said while Efe makes its move (neck: only the light)
      // (a move still coming in: the ring turns on Dinle, never on its own button, which would give the answer away)
      const goster2 = q => { sus(); efe.play(q.w, () => { kilit = kilit && sira[qi] !== q; say(q.w); }, dinle); };
      const sor = () => {
        const q = sira[qi]; yanlis = 0; bar.soru(qi);                    // the buttons open as the word is said (goster2)
        goster2(q);
      };
      const kur = () => {
        root.querySelector('.gv-kapla')?.remove();
        sira = mix(sorulan).map(w => ({ w }));
        qi = 0; dogru = 0; ilk = 0; kilit = true; efe.yaklas(sira[0].w);
        words.forEach(w => btn[w].classList.remove('tamam', 'yanlis'));
        bar.soru(0);
      };
      const baslat = () => { kur(); later(sor, 700); };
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
          cue('correct'); bar.biten(dogru); b.classList.add('tamam');
          // the move once more with the word (the owner, 24.12.2026); the next question waits for its end
          const bitti = Promise.all([efe.play(q.w), new Promise(r => later(r, 2000))]);
          efe.yildizlar(q.w); kelimeGoster(q.w); sus(); say(q.w);
          qi++; if (sira[qi]) later(() => efe.yaklas(sira[qi].w), 300);
          bitti.then(() => later(qi >= sira.length ? bitir : sor, 300));
        } else {
          if (!yanlis && !kayit.has(q.w)) { kayit.add(q.w); c.sonuc?.(q.w, false); }
          yanlis++; cue('retry');
          b.classList.remove('titre'); void b.offsetWidth; b.classList.add('titre', 'yanlis'); later(() => b.classList.remove('yanlis'), 600);
          // after a second wrong try the right button glows softly
          if (yanlis >= 2) { btn[q.w].classList.remove('ipucu'); void btn[q.w].offsetWidth; btn[q.w].classList.add('ipucu'); }
        }
      }; });
      dinle.onclick = () => { const q = sira[qi]; if (kilit || !hazir || !q) return; cue('tap'); goster2(q); };
      // first the task on a card, then the questions: two voices never meet (the owner, 24.12.2026)
      efe.ready.then(() => later(() => {
        kur();
        englishUstBar.basla(alan, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => later(sor, 600) });
      }, 250));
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

  const hazirla = () => englishKarakter.onHazirla(KARE, V, { dik: BASE + 'bg/portrait.webp?v=' + V, yatay: BASE + 'bg/landscape.webp?v=' + V });
  return { oyna, rozet, hazirla, SIRA };
})();
