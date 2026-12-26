// Efe Sınıfta (Ada 8 · Sınıfta, 1. etap, sinifta: true; the owner, 25.12.2026): Okul Eşyaları's classroom, Efe in front of his chair. He makes the six words' moves
// (the owner's video, packed by tools/karakter_kes.py as karakter/efe-sinif, played by karakter.js): read, write, draw, listen, sit down, stand up.
// write and draw are the same kind of move, so the board tells them apart: chalk writes A B C, or draws a cat, as far as his hand has come.
// He stays on the chair after sit down; before any other word he gets up first, before stand up he sits down first, both without a word (yap).
// Depth: the chair behind him, him in front (no desks: the owner, 25.12.2026); both throw a shadow to the right, away from the window, his own taken from the
// frame he is on. Effects: thin lines in a light blue on a clear canvas, drawn from the move's frame (EFEKT).
//   1 (tanıtım): a word pressed: he makes the move, the word stands on the board.   2 (sınama): Dinle ve seç, six questions, every word once.
//   englishSinifta.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
const englishSinifta = (() => {
  const V = 1, KARE = 'assets/images/english/karakter/efe-sinif/', RESIM = n => 'assets/images/english/okul/' + n + '.webp?v=1';
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Dinle ve seç', soyle: 'Dinle ve doğru kelimeyi seç.' };
  const MAVI = '#5fa8e0', hareket = w => w.split(' ')[0];      // 'sit down' → the clip 'sit'

  // The two pictures. x, ust, alt: what must be seen (ustAlcak: in a low window). A thing: [middle x, foot y, scale]; efe: [middle x, soles y, height].
  // cizim: the chalk [x, y, w, h]; yazi: the word's middle x, y (…Alcak: in a low window, the chalk [middle x, foot y] from the counter down, the word on the wall, left of Efe)
  const YER = {
    dik: { ad: 'dik', w: 1500, h: 2400, x: [234, 1312], ust: 372, ustAlcak: 372, alt: 1830,
      chair: [770, 1747, .652], efe: [770, 1780, 816], tahta: 382, cizim: [442, 540, 660, 374], yazi: [772, 484], yaziEn: 860 },
    yatay: { ad: 'yatay', w: 2000, h: 1625, x: [280, 1720], ust: 250, ustAlcak: 384, alt: 1140,
      chair: [800, 1092, .51], efe: [800, 1118, 638], tahta: 256, cizim: [950, 352, 470, 266], yazi: [1165, 322], yaziEn: 480, cizimAlcak: [1185, 652], yaziAlcak: [425, 598] }
  };
  const ABC = ['M30 138 58 34 86 138M41 102H75', 'M124 34V138M124 34c44 0 44 50 0 50 50 0 50 54 0 54', 'M268 54c-30-34-72-16-72 32s42 66 72 32'];
  const KEDI = ['M92 62 88 22 114 38Q128 33 142 38L168 22 164 62Q168 98 128 100 88 98 92 62Z', 'M113 62v7M143 62v7', 'M123 78h10l-5 6zM128 84q-7 9-14 2M128 84q7 9 14 2',
    'M82 72 58 66M82 81 58 84M174 72 198 66M174 81 198 84', 'M106 98Q88 126 94 156H164Q172 124 150 98', 'M116 156V134M140 156V134', 'M164 152Q214 158 208 122 204 104 190 112'];
  // the chalk of a word, and the frames of his move between which it is drawn (his pencil is on the page)
  const TAHTA = { write: [ABC, 11, 46], draw: [KEDI, 11, 50] };

  const sinir = v => Math.max(0, Math.min(1, v)), yumusak = v => { v = sinir(v); return v * v * (3 - 2 * v); };
  const gir = (f, a, b, c, d) => sinir((f - a) / (b - a)) * (1 - sinir((f - c) / (d - c)));
  // each word's effect at frame f. P(a, b): a point from the middle of his soles, 1: his height; u: his height in px
  const EFEKT = {
    read(x, P, u, f) {
      const g = gir(f, 11, 15, 38, 42) * (.72 + .28 * Math.cos(f * .4)); if (g <= 0) return;
      for (const [a, b, yon] of [[-.215, .56, 2.75], [-.225, .5, 3.14], [.225, .56, .39], [.235, .5, 0]]) { const [p, q] = P(a, b); cizgi(x, g * .9, [p, q], [p + Math.cos(yon) * .05 * u, q - Math.sin(yon) * .05 * u]); }
    },
    // the sound comes to his ear: three arcs on their way in, one after another
    listen(x, P, u, f) {
      const g = gir(f, 13, 17, 35, 39); if (g <= 0) return;
      for (let i = 0; i < 3; i++) {
        const p = (f / 21 + i / 3) % 1, [cx, cy] = P(.235, .73);
        x.globalAlpha = g * Math.sin(p * Math.PI); x.beginPath(); x.arc(cx, cy, (.17 - .11 * p) * u, -.62, .62); x.stroke();
      }
    },
    sit(x, P, u, f) { ok(x, P, gir(f, 2, 6, 17, 22), .6 - .06 * yumusak((f - 2) / 14), -1); },
    stand(x, P, u, f) { ok(x, P, gir(f, 1, 4, 16, 21), .5 + .06 * yumusak((f - 1) / 14), 1); }
  };
  function cizgi(x, guc, ...ps) { x.globalAlpha = guc; x.beginPath(); ps.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.stroke(); }
  // two small arrows at his sides, from height b on, up (1) or down (-1)
  function ok(x, P, guc, b, yon) {
    if (guc <= 0) return;
    for (const a of [-.235, .235]) { const c = b + yon * .1; cizgi(x, guc, P(a, b), P(a, c)); cizgi(x, guc, P(a - .024, c - yon * .025), P(a, c), P(a + .024, c - yon * .025)); }
  }

  /* ---------- Efe ---------- */
  class Efe extends englishKarakter.Oynatici {
    constructor(root, golge, fx) {
      super(root); this.no = 0;
      const nefes = document.createElement('div'); nefes.className = 'esf-nefes'; root.insertBefore(nefes, this.canvas); nefes.appendChild(this.canvas); this.nefes = nefes;
      this.golge = golge; this.fx = new englishKarakter.Efekt(fx, 'rgba(95, 168, 224, .22)');
      this.her = () => this._her();
      this.ready = this.yukle(KARE, V).then(() => this);
    }
    /** His place: his soles' middle (px) and his height (the scene's own, not Efe's standard size: he stands in a room with furniture). */
    koy(ax, ay, boy) {
      const m = this.m, h = boy / m.net[1], w = h * m.cellW / m.cellH, dpr = Math.min(devicePixelRatio || 1, 2), kutu = { width: w + 'px', height: h + 'px', left: ax - m.eksen[0] * w + 'px', top: ay - m.eksen[1] * h + 'px' };
      this.w = w; this.h = h; this.ax = ax; this.ay = ay;
      Object.assign(this.root.style, kutu); Object.assign(this.golge.style, kutu);
      this.nefes.style.transformOrigin = this.golge.style.transformOrigin = m.eksen[0] * 100 + '% ' + m.eksen[1] * 100 + '%';
      this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr); this.golge.width = 110; this.golge.height = Math.round(110 * h / w);
      this._cizili = this._golgeli = ''; this.bos = true; this._ciz();
    }
    /** Is he on the chair (or nearer to it than to standing)? */
    get oturuyor() { const { ad, t } = this.s; return ad === 'sit' ? t > .5 * this.boyu('sit') : ad === 'stand' && t < .4 * this.boyu('stand'); }
    boyu(ad) { return super.sure(ad); }
    // sit down has no end of its own: he stays on its last frame until another move
    sure(ad) { return ad === 'sit' ? Infinity : super.sure(ad); }
    _her() {
      const s = this.s, t = performance.now(), dt = Math.min(.05, (t - (this._ht || t)) / 1000); this._ht = t;
      if (this.sessiz && s.t) s.t += dt * .8;                         // getting up or down on the way to another word: quicker
      const son = this.boyu('sit');
      if (s.ad === 'sit' && s.t >= son) { s.t = son; const r = this.resolve; this.resolve = null; r?.(); }
      this.nefesAl(this.nefes); this.fx.ciz(t); this.adim?.(s.ad, s.t * this.m.fps, this.sessiz);
    }
    _ciz() {
      // stand up begins on the chair: until its first frame is in, the picture of him sitting stays (the player would show him standing)
      if (this.yuklendi && this.s.ad === 'stand' && !this.s.t && !this.bos) return;
      if (this.m) this.m.gecisBas = this.s.ad === 'stand' ? 1e-6 : .05;
      super._ciz(); this.bos = false;
      if (!this.yuklendi || (this._cizili && this._cizili === this._golgeli)) return;
      this._golgeli = this._cizili;
      const g = this.golge, x = g.getContext('2d'), l = x.createLinearGradient(0, 0, 0, g.height);
      l.addColorStop(0, 'rgba(104, 62, 26, .05)'); l.addColorStop(1, 'rgba(104, 62, 26, .44)');
      x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, g.width, g.height); x.drawImage(this.canvas, 0, 0, g.width, g.height);
      x.globalCompositeOperation = 'source-in'; x.fillStyle = l; x.fillRect(0, 0, g.width, g.height);
    }
    /** A word's move: first, without a word, to where it begins (standing, or on the chair); basla(): the move itself begins. Resolves true at its end, false when another came. */
    async yap(ad, basla, halka) {
      const bu = ++this.no, sandalyede = ad === 'stand';
      this.fx.temizle();
      if (this.oturuyor !== sandalyede) {
        this.sessiz = true; await this.play(sandalyede ? 'sit' : 'stand', null, halka);
        if (bu !== this.no || !this.live) return false;
        await new Promise(r => setTimeout(r, sandalyede ? 260 : 80));
        if (bu !== this.no || !this.live) return false;
      }
      this.sessiz = false;
      this.fx.ekle({ surekli: true, ciz: x => {
        if (this.s.ad !== ad || this.sessiz) return false;
        const u = this.boy; if (!this.s.t || !EFEKT[ad]) return;
        x.strokeStyle = MAVI; x.lineWidth = Math.max(2, u * .0085); EFEKT[ad](x, (a, b) => [this.ax + a * u, this.ay - b * u], u, this.s.t * this.m.fps);
      } });
      await this.play(ad, basla, halka);
      return bu === this.no && this.live;
    }
  }

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]), N = KELIME.length;
    const im = (n, s) => '<img class="' + s + '" src="' + RESIM(n) + '" alt="" draggable="false">';
    c.stage.innerHTML = '<div class="ev esf asama-' + asama + '" lang="tr"><div class="ev-sahne"><div class="ev-oda"></div>' +
      '<svg class="esf-cizim" viewBox="0 0 300 170" aria-hidden="true"></svg>' +
      '<i class="esf-s-golge" aria-hidden="true"></i><canvas class="esf-golge" aria-hidden="true"></canvas><i class="esf-temas s" aria-hidden="true"></i>' + im('chair', 'esf-sandalye') +
      '<i class="esf-temas e" aria-hidden="true"><b></b><b></b></i><div class="esf-efe"></div><canvas class="esf-fx" aria-hidden="true"></canvas>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye dokun, Efe yapsın.' : 'Dinle ve doğru kelimeyi seç.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug esf-dug" lang="en" data-k="' + k + '" data-w="' + hareket(k) + '" disabled>' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const oda = $('.ev-oda'), sahne = $('.ev-sahne'), alt = $('.ev-alt'), ad = $('.ev-ad'), svg = $('.esf-cizim'), ileri = $('.rk-ileri'), fx = $('.esf-fx');
    const bar = englishUstBar.kur(root, N), dugme = Object.fromEntries([...root.querySelectorAll('.ev-dugme')].map(b => [b.dataset.k, b]));
    const efe = new Efe($('.esf-efe'), $('.esf-golge'), fx);
    bar.biten(0);

    /* ---------- the classroom ---------- */
    let geo = null, isim = '', hazir = false;
    const yonu = () => YER[root.clientWidth / root.clientHeight < .8 ? 'dik' : 'yatay'];
    efe.arkaPlan(oda, RESIM('sinif-' + yonu().ad));                 // asked for before his pictures
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const M = yonu(), alcak = H < 480, uc = W < 700 && !alcak, gap = W < 420 ? 7 : 10, bh = Math.round(Math.max(alcak ? 44 : 48, Math.min(H * .07, 62)));
      const bw = Math.floor(Math.min(alcak ? 128 : 170, (W - 20 - gap * ((uc ? 3 : 6) - 1)) / (uc ? 3 : 6)));
      for (const [k, v] of Object.entries({ kol: uc ? 3 : 6, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.min(bh * .46, bw * .19, 27).toFixed(1) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const G = alt.offsetHeight, ub = $('.ub').offsetTop + 42;
      root.dataset.tur = M.ad; efe.arkaPlan(oda, RESIM('sinif-' + M.ad));
      const g = geo = { W, H, M, G, ub, alcak, ...englishSahne.yer({ ...M, ust: alcak ? M.ustAlcak : M.ust }, W, H, G, alcak ? ub - 40 : ub + 8) };
      // the board's frame stands under the counter where the floor has room to spare
      if (!alcak) g.oy += Math.max(0, Math.min(-g.oy, H - G - (g.oy + M.alt * g.s), ub + 6 - (g.oy + M.tahta * g.s)));
      const { ox, oy, sw, sh, s } = g, X = x => ox + x * s, Y = y => oy + y * s;
      kutu(oda, ox, oy, sw, sh); sahne.classList.toggle('dar', g.dar); sahne.classList.toggle('yatay', M.ad === 'yatay');
      root.style.setProperty('--esf-yer', Y(M.ad === 'dik' ? 1225 : 828) + 'px'); root.style.setProperty('--esf-s', s);
      const res = (e, [x, y, q], w, h) => kutu(e, X(x - w * q / 2), Y(y - h * q), w * q * s, h * q * s);
      res($('.esf-sandalye'), M.chair, 417, 776); res($('.esf-s-golge'), [M.chair[0], M.chair[1] - 5, M.chair[2]], 417, 776);
      kutu($('.esf-temas.s'), X(M.chair[0] - 235 * M.chair[2]), Y(M.chair[1] - 95 * M.chair[2]), 470 * M.chair[2] * s, 112 * M.chair[2] * s);
      const [ex, ey, boy] = M.efe;
      kutu($('.esf-temas.e'), X(ex - .25 * boy), Y(ey - .036 * boy), .5 * boy * s, .05 * boy * s);
      const [cx, cy, cw, ch] = M.cizim, dar = alcak && M.cizimAlcak;
      svg.setAttribute('viewBox', dar ? '20 18 260 144' : '0 0 300 170');
      if (dar) { const b = Y(dar[1]) - ub - 5, en = b * 260 / 144; kutu(svg, X(dar[0]) - en / 2, ub + 5, en, b); } else kutu(svg, X(cx), Y(cy), cw * s, ch * s);
      efe.fx.boyut(W, H); if (efe.yuklendi) efe.koy(X(ex), Y(ey), boy * s);
      adYeri();
    }
    // the word: on the board over the chalk, as large as the longest pair allows; in a low window on the wall, its Turkish under it
    function adYeri() {
      if (!geo) return;
      const { M, W, s, ox, oy, alcak, ub } = geo, iki = alcak && !!M.yaziAlcak, [x, y] = iki ? M.yaziAlcak : M.yazi;
      root.classList.toggle('ad-iki', iki);
      root.style.setProperty('--ev-ad', (iki ? 38 : Math.max(20, Math.min(M.yaziEn * s / 7.1, M.ad === 'dik' ? 60 : 64))).toFixed(1) + 'px');
      const en = ad.offsetWidth, boy = ad.offsetHeight;
      ad.style.left = Math.max(6, Math.min(W - en - 6, ox + x * s - en / 2)) + 'px'; ad.style.top = Math.max(ub + 4, oy + y * s - boy / 2) + 'px';
    }
    const yazma = () => { isim = ''; ad.classList.remove('var'); };
    function yaz(k) { yazma(); isim = k; ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k]; adYeri(); void ad.offsetWidth; ad.classList.add('var'); }

    // the chalk goes with his hand, and stays until the next word
    let tebesir = null;
    const sil = () => { tebesir = null; svg.innerHTML = ''; };
    function tahtaya(w) { sil(); const t = TAHTA[w]; if (!t) return; svg.innerHTML = t[0].map(d => '<path d="' + d + '" pathLength="1"/>').join(''); svg.classList.toggle('kedi', w === 'draw'); tebesir = { w, a: t[1], b: t[2], p: [...svg.children], boy: [...svg.children].map(p => p.getTotalLength()) }; }
    const temas = $('.esf-temas.e');
    efe.adim = (w, f, sessiz) => {
      temas.classList.toggle('otur', efe.oturuyor);
      if (!tebesir || tebesir.son) return;
      if (tebesir.w !== w) { if (tebesir.basladi) ilerlet(1); return; }
      tebesir.basladi = true; ilerlet((f - tebesir.a) / (tebesir.b - tebesir.a));
    };
    function ilerlet(k) {
      const t = tebesir; let kalan = sinir(k) * t.boy.reduce((a, b) => a + b, 0);
      t.p.forEach((p, i) => { p.style.strokeDashoffset = 1 - sinir(kalan / t.boy[i]); p.style.opacity = kalan > 0 ? 1 : 0; kalan -= t.boy[i]; });
      t.son = k >= 1;
    }
    /** Efe makes the word's move; the word is said as it begins. */
    function yap(k, basla, halka) { sil(); sus(); const w = hareket(k); return efe.yap(w, () => { tahtaya(w); basla?.(); say(k); }, halka); }

    const ro = new ResizeObserver(yerlestir); ro.observe(root); yerlestir();
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#fffdf2', '#8fc1ea', '#ffd98a', '#f2a08a', '#a9d18e'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    function stop() { if (!live.on) return; live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); efe.birak(); }
    efe.ready.then(() => { if (!live.on) return; hazir = true; yerlestir(); for (const k in dugme) dugme[k].disabled = false; later(() => root.classList.add('canli'), 40); });

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      for (const k of KELIME) dugme[k].onclick = () => {
        if (!hazir) return;
        cue('tap'); yazma();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        const bitti = yap(k, () => yaz(k), dugme[k]);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) bitti.then(() => { if (live.on) { kutla(); englishUstBar.gec(root); } });
      };
      englishUstBar.ucur(root);
      return stop;
    }

    /* ---------- 2: listen and choose ---------- */
    const sorular = mix(KELIME), dinle = $('.ub-dinle');
    let soru = -1, yanlis = 0, kilit = true;
    // (while a move comes in, the ring turns on Dinle, never on the answer's button)
    const goster = k => yap(k, () => { if (sorular[soru] === k) { kilit = false; root.dataset.soru = k; } }, dinle);
    function sonraki() { const k = sorular[++soru]; yanlis = 0; bar.soru(soru); yazma(); goster(k); }
    dinle.onclick = () => { if (!kilit) { cue('tap'); goster(sorular[soru]); } };
    for (const k of KELIME) dugme[k].onclick = () => {
      if (kilit || !hazir) return;
      const dogru = sorular[soru], b = dugme[k];
      if (k === dogru) {
        kilit = true; delete root.dataset.soru;
        if (!yanlis) c.sonuc?.(k, true);
        cue('correct'); b.classList.remove('ipucu'); b.classList.add('dogru'); bar.biten(soru + 1);
        // the move once more with the word; the next question waits for its end
        const sonra = yap(k, () => yaz(k), dinle);
        if (sorular[soru + 1]) later(() => efe.yaklas(hareket(sorular[soru + 1])), 300);
        sonra.then(() => later(() => { b.classList.remove('dogru'); soru === N - 1 ? bitir() : sonraki(); }, 700));
      } else {
        if (!yanlis) c.sonuc?.(dogru, false);
        yanlis++; cue('wrong');
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis'); later(() => b.classList.remove('yanlis'), 650);
        if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
      }
    };
    function bitir() {
      root.classList.add('bitti'); yazma(); kutla();
      ileri.hidden = false; ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    efe.ready.then(() => { if (live.on) { efe.yaklas(hareket(sorular[0])); englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 600); } }); } });
    return stop;
  }

  const rozet = () => '<span class="en-renk esf-rozet"><img src="' + KARE + 'idle.webp?v=' + V + '" alt="" draggable="false"></span>';
  /** His first files into the device while the child looks at the path (koy.js: this etap is the next one). */
  const hazirla = () => englishKarakter.onHazirla(KARE, V, { dik: RESIM('sinif-dik'), yatay: RESIM('sinif-yatay') });
  return { oyna, rozet, hazirla };
})();
