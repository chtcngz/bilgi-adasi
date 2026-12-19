// Ela ile Sabah Esnemesi (English for Kids, Ada 4 · Vücut · Kollar ve Bacaklar, the owner 15.12.2026): the game of the etap Kollar ve
// Bacaklar (kol: true) in kelimeler.js, in place of its cards. The design is Efe ile Vücut Isıtma's (govde.js, the owner): only Ela, in her
// bedroom (the owner's two pictures, upright and wide, cut like a cover so the round rug stays under her feet). She moves from the
// owner's GIFs, packed by tools/karakter_kes.py and played by the shared player english/karakter.js (assets/images/english/karakter/ela/:
// every GIF set to her idle size, 8–14 frames a move, 12 fps, a short fade in and out of the idle pose, her size on the stage Efe's).
// A move plays once and ends in the idle pose; idle, she breathes (the owner sent no blink).
// The halos (the owner): Efe's halos (govde.js) in pink: a soft ring round the part, its size the part's (HALE), one on each side,
// following the part frame by frame while she moves (manifest nok, found by tools/kol_kes.py parca); fingers and toes also get small
// white stars. Rose #FF6B9E, candy pink #FF9EC0 and white; never yellow. The word floats up over her head without a box and fades.
// Eight buttons at the bottom (upright 4 + 4: arms, elbows, hands, fingers / legs, knees, feet, toes; wide one row), cream with a
// light-brown edge as govde.js, each with a small figure whose part is pink; a pressed button glows pink.
//   1 (tanıtım): every button, in any order: Ela makes the move, the shield, the word floats and is said; a tried button keeps its ✓.
//     Atla » at the top; with all eight tried it turns into the green "Sınamaya Geç →".
//   2 (sınama, 8 questions, every word once): the task is said in Turkish first; then each question the word is said while Ela makes
//     its move (🔊 beside her: again), and the child taps its button. Right: its ✓, stars on the part, the word floats and is said.
//     A second wrong try: the right button glows softly. A word's first try is saved: c.sonuc('arms', right). After the last a
//     congratulation card.
// englishKol.oyna(c): c = { stage, asama: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishKol.rozet(): the etap's picture on the path (HTML).
const englishKol = (() => {
  const BASE = 'assets/images/english/kol/', KARE = 'assets/images/english/karakter/ela/', V = 8;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const svg = (inner, vb = '0 0 24 24') => '<svg viewBox="' + vb + '" aria-hidden="true">' + inner + '</svg>';

  // the buttons' order (the owner: 4 + 4, the arms' words over the legs' words)
  const SIRA = ['arms', 'elbows', 'hands', 'fingers', 'legs', 'knees', 'feet', 'toes'];
  // the halos' half sizes, in her cell's height: [across, up and down] (the owner: each fitting its part)
  const HALE = { arms: [.085, .085], elbows: [.04, .04], hands: [.052, .052], fingers: [.042, .036], legs: [.07, .15], knees: [.045, .045],
    feet: [.05, .034], toes: [.034, .024] };
  // stars along with the shield: the small parts (the owner)
  const KUCUK = new Set(['fingers', 'toes']);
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

  /* ---------- Ela: the shared player (karakter.js) with her halos ---------- */
  class Ela extends englishKarakter.Oynatici {
    constructor(root) {
      super(root); this.timers = new Set();
      // her shadow, her breath round the picture, the halos over her (the player's own halo canvas is not used here)
      const golge = document.createElement('div'); golge.className = 'kl-golge'; golge.setAttribute('aria-hidden', 'true');
      const nefes = document.createElement('div'); nefes.className = 'kl-nefes';
      this.fx = document.createElement('div'); this.fx.className = 'kl-fx'; this.fx.setAttribute('aria-hidden', 'true');
      root.prepend(golge); root.insertBefore(nefes, this.canvas); nefes.appendChild(this.canvas); root.appendChild(this.fx);
      this.her = () => this._takip();
      this.ready = this.yukle(KARE, V).then(() => {
        const [x, y] = this.m.eksen;                                  // the shadow at her soles, the breath from them
        Object.assign(golge.style, { left: x * 100 + '%', top: (y - 0.017) * 100 + '%' }); nefes.style.transformOrigin = x * 100 + '% ' + y * 100 + '%';
        return this;
      });
    }
    _later(fn, ms) { const t = setTimeout(() => { this.timers.delete(t); if (this.live) fn(); }, ms); this.timers.add(t); }
    // the halos' sizes (HALE) are in the cell height of her old pictures (her figure was .938 of it): the same size on her as before
    get hk() { return this.boy / 0.938; }
    // the part's places now (0..1 of her cell; one a side): in its move, frame by frame; idle, its move's first frame
    noktalar(ad) {
      const c = this.m.clips[ad]; if (!c || !c.nok) return [[.5, .5]];
      const n = this.s.ad === ad ? Math.max(0, Math.min(c.nok.length - 1, this.s.t * this.m.fps)) : 0, a = Math.floor(n), f = n - a;
      const p = c.nok[a], q = c.nok[Math.min(c.nok.length - 1, a + 1)];
      return p.map((x, k) => (q[k] ? [x[0] + (q[k][0] - x[0]) * f, x[1] + (q[k][1] - x[1]) * f] : x));
    }
    // the halos follow the part
    _takip() {
      const t = this.izle;
      if (!t || !t.list[0].isConnected) { this.izle = null; return; }
      this.noktalar(t.ad).forEach(([x, y], k) => { const el = t.list[k]; if (el) { el.style.left = (x * 100) + '%'; el.style.top = (y * 100) + '%'; } });
    }
    /** Efe's halos in pink round the part, for as long as its move (fingers and toes: small stars too). */
    parla(ad, o = {}) {
      const c = this.m.clips[ad]; if (!c) return;
      this.fx.replaceChildren();
      const [rx, ry] = HALE[ad] || [.05, .05], ms = o.ms || Math.max(1500, this.sure(ad) * 1000 + 300);
      const list = this.noktalar(ad).map(() => {
        const g = document.createElement('i'); g.className = 'kl-hale';
        g.style.cssText = 'width:' + (rx * 2.3 * this.hk) + 'px;height:' + (ry * 2.3 * this.hk) + 'px;animation-duration:' + ms + 'ms;animation-delay:' + (o.gecik || 0) + 'ms';
        this.fx.appendChild(g); this._later(() => g.remove(), ms + (o.gecik || 0) + 80);
        return g;
      });
      this.izle = { ad, list }; this._takip();
      if (KUCUK.has(ad)) {
        const no = (this._kno = (this._kno || 0) + 1), son = performance.now() + ms;
        const yak = n => {
          if (this._kno !== no || performance.now() > son) return;
          this.noktalar(ad).forEach(([x, y]) => {
            const a = Math.random() * Math.PI * 2, d = ry * (0.5 + Math.random() * 0.5) * this.hk / this.h, s = document.createElement('i'); s.className = 'kl-yildiz';
            s.style.cssText = 'left:' + ((x + Math.cos(a) * d * this.m.cellH / this.m.cellW) * 100) + '%;top:' + ((y + Math.sin(a) * d) * 100) + '%;--s:' + (6 + Math.random() * 4) + 'px';
            this.fx.appendChild(s); this._later(() => s.remove(), 1000);
          });
          this._later(() => yak(n + 1), 320);
        };
        this._later(() => yak(0), (o.gecik || 0) + 200);
      }
    }
    /** A burst of pink and white stars around the part (a right answer). */
    yildizlar(ad) {
      const renk = ['#FF6B9E', '#ffffff', '#FF9EC0', '#ffd6e5'], pts = this.noktalar(ad);
      for (let i = 0; i < 12; i++) {
        const [x, y] = pts[i % pts.length], a = Math.random() * Math.PI * 2, d = 36 + Math.random() * 46, s = document.createElement('i');
        s.className = 'kl-patla';
        s.style.cssText = 'left:' + (x * 100) + '%;top:' + (y * 100) + '%;--s:' + (9 + Math.random() * 9) + 'px;--c:' + renk[i % 4] + ';--dx:' + (Math.cos(a) * d) + 'px;--dy:' + (Math.sin(a) * d) + 'px';
        this.fx.appendChild(s); this._later(() => s.remove(), 1100);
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

    c.stage.innerHTML = '<div class="rk kl"><div class="rk-alan kl-alan"><div class="kl-bg" aria-hidden="true"></div>' +
      '<div class="kl-bar"><button type="button" class="kl-kapat" aria-label="Haritaya dön">' + svg('<path d="M6 6l12 12M18 6L6 18"/>') + '</button>' +
      '<div class="kl-ust"><span class="kl-mod">' + (asama === 1 ? 'Tanıtım' : 'Sınama') + '</span><div class="kl-seg" role="progressbar" aria-valuemin="0" aria-valuemax="' + N + '" aria-valuenow="0">' +
      '<i></i>'.repeat(N) + '</div></div>' +
      (asama === 1 ? '<button type="button" class="kl-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '<span class="kl-bos"></span>') + '</div>' +
      (asama === 2 ? '<div class="kl-gorev" role="button" tabindex="0" aria-live="polite"></div>' : '') +
      '<div class="kl-ela"></div><div class="kl-kelime" aria-live="polite" lang="en"></div>' +
      (asama === 2 ? '<button type="button" class="kl-tekrar" aria-label="Tekrar"></button>' : '') +
      '<div class="kl-dugmeler"></div></div></div>';
    const root = c.stage.querySelector('.kl'), alan = root.querySelector('.kl-alan'), bg = root.querySelector('.kl-bg');
    const kutu = root.querySelector('.kl-ela'), kelime = root.querySelector('.kl-kelime'), dugmeler = root.querySelector('.kl-dugmeler');
    const seg = [...root.querySelectorAll('.kl-seg i')], segBar = root.querySelector('.kl-seg'), ust = root.querySelector('.kl-ust');
    const atla = root.querySelector('.kl-atla'), tekrar = root.querySelector('.kl-tekrar'), gorev = root.querySelector('.kl-gorev');
    root.querySelector('.kl-kapat').onclick = () => { cue('tap'); document.getElementById('eng1-close')?.click(); };
    const btn = {};
    words.forEach(w => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'kl-dug'; b.dataset.w = w; b.disabled = true;
      b.setAttribute('aria-label', w);
      b.innerHTML = figur(w) + '<span lang="en">' + esc(w) + '</span><i class="kl-tik" aria-hidden="true">' + CHECK + '</i>';
      dugmeler.appendChild(b); btn[w] = b;
    });
    const ela = new Ela(kutu);
    let hazir = false;
    const ilerle = n => { seg.forEach((s, i) => s.classList.toggle('on', i < n)); segBar.setAttribute('aria-valuenow', n); segBar.setAttribute('aria-label', n + ' / ' + N); };

    // the stage: Ela's feet on the round rug (portrait.webp 1125 × 2000, rug centre at 563, 1505; landscape.webp 2000 × 1333, at 1000, 1090)
    const BG = { dik: ['bg/portrait.webp', 1125, 2000, 563, 1505], yatay: ['bg/landscape.webp', 2000, 1333, 1000, 1090] };
    function yerlestir() {
      if (!ela.yuklendi || !alan.isConnected) return;
      const W = alan.clientWidth, H = alan.clientHeight, dik = W / H < 1.1;
      const altY = dugmeler.offsetTop;
      const ayak = Math.round(altY - (dik ? 18 : 14));
      const ust = dik ? 140 : 178;
      ela.yer(W, ayak, ust, dik);                         // her size: Efe's (karakter.js)
      const [src, iw, ih, cx, cy] = BG[dik ? 'dik' : 'yatay'];
      const s = Math.max(W / iw, H / ih, ayak / cy, (H - ayak) / (ih - cy), (W / 2) / cx, (W / 2) / (iw - cx));
      Object.assign(bg.style, { backgroundImage: 'url(' + BASE + src + '?v=' + V + ')', backgroundSize: (iw * s) + 'px ' + (ih * s) + 'px',
        backgroundPosition: (W / 2 - cx * s) + 'px ' + (ayak - cy * s) + 'px' });
      root.style.setProperty('--kl-bas', (ela.y + (ela.m.net[0] - 0.013) * ela.h) + 'px');
      if (tekrar) { tekrar.style.left = (W / 2 + Math.min(ela.w * 0.42, W / 2 - 58)) + 'px'; tekrar.style.top = (ela.y + 0.30 * ela.h) + 'px'; }
    }
    const ro = new ResizeObserver(yerlestir); ro.observe(alan);

    function kelimeGoster(w) {
      kelime.classList.remove('gir'); void kelime.offsetWidth;
      kelime.textContent = w; kelime.classList.add('gir');
    }

    let stopped = false;
    const stop = () => { if (stopped) return; stopped = true; live.on = false; live.timers.forEach(clearTimeout); ro.disconnect(); ela.destroy(); sus(); };
    function goster(w, sesli) {
      ela.play(w); ela.parla(w, { gecik: 150 });
      if (sesli) { kelimeGoster(w); sus(); say(w); }
    }
    function basildi(b) { b.classList.remove('bas'); void b.offsetWidth; b.classList.add('bas'); }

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

    /* ---------- 2: sınama ---------- */
    if (asama === 2) {
      let sira = [], qi = 0, dogru = 0, ilk = 0, kilit = true, yanlis = 0;
      const kayit = new Set();
      const DINLE = svg('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>');
      gorev.innerHTML = DINLE + '<span>' + GOREV.yazi + '</span>'; gorev.setAttribute('aria-label', GOREV.yazi);
      tekrar.innerHTML = DINLE; tekrar.setAttribute('aria-label', 'Tekrar dinle');
      // a question: the word is said while Ela makes its move
      const goster2 = q => { sus(); say(q.w); ela.play(q.w); ela.parla(q.w, { gecik: 150 }); };
      const sor = () => {
        const q = sira[qi]; yanlis = 0; kilit = false;
        const once = qi ? Promise.resolve() : (sus(), trSoyle(GOREV.soyle).then(() => new Promise(r => later(r, 250))));
        once.then(() => { if (sira[qi] === q) goster2(q); });
      };
      const baslat = () => {
        root.querySelector('.kl-kapla')?.remove();
        sira = mix(words).map(w => ({ w }));
        qi = 0; dogru = 0; ilk = 0; kilit = true;
        words.forEach(w => btn[w].classList.remove('tamam', 'yanlis'));
        ilerle(0); later(sor, 700);
      };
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
          cue('correct'); ilerle(dogru); b.classList.add('tamam');
          ela.yildizlar(q.w); ela.parla(q.w, { ms: 1500 }); kelimeGoster(q.w); sus(); say(q.w);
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
      ela.ready.then(() => later(baslat, 150));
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

  return { oyna, rozet, SIRA };
})();
