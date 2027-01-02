// The word game of a character who moves, shared (the owner, 1.1.2027): Efe'nin Günü (gunluk.js), Ela Parkta (parkta.js), Zeynep Bahçede (bahcede.js) and every one after them. The figure stands in
// its scene; the frames are karakter.js's, this is what was written three times over: the two parts of the game, the scene's, the figure's and the buttons' places, the word's line, a move cut short.
//   1 (tanıtım): a word pressed: the figure makes the move, the word stands over it.   2 (sınama): Dinle ve seç, every word once; a missed one once more at the end.
//   const englishX = englishKarakterOyunu.oyun({ … })   → { oyna, rozet, hazirla }
//     on: the classes' prefix ('zbh': .zbh-golge, -temas, -arka, -<kim>, -nefes, -fx, -rozet, and --zbh-ad, -yazi, -pay, -en: the game's css)   kim: 'zeynep' (data-figur, the class, YER's key)   ad: 'Zeynep'
//     kare, v: the pack's folder and its ?v=   resim(name): a picture's address   arka: 'bahce' → bahce-dik, bahce-yatay   yer: { dik, yatay }: the two pictures in their own px (tools/yerlestir.py):
//       x, ust, alt: what must be seen; <kim>: [middle x, soles y, height]; isim: the word's middle
//     kimlik: { malzeme, hareket } (every new game)   isik: where the light comes from, 'sag' | 'sol'   renkler: the last celebration's colours
//     efekt: { clip: (x, P, u, f, W) => … }   P(a, b): a point from the middle of the soles, 1: the figure's height; u: that height in px; f: the move's frame; W: the window's right edge, px
//     only where the game has them:   hareket: word → its clip   golgesi: the effects' soft edge (a colour), bulanik: its width   arkaya: html between the picture and the figure
//       esyalar: [names]: the pictures of the things, esya: { clip: (x, P, u, f, R, W) => … } (R: the pictures; .arka = true: behind the figure), alti: { clip: f => [middle, width, 0–1] }: the dark under a
//       thing on the floor. With things, a move cut short melts away with them; without, its effect goes at once
//       dogru(canvas, figure): more on a right answer   Oyuncu: a class that extends englishKarakterOyunu.Oyuncu (a move of its own rule: gunluk.js, parkta.js)
//   Its drawing helpers: sinir, yum, cik, iceri, egri, ara, yay, kalem({ … }) → { cizgi, yildiz }, resimKoy
// A change here is a change of all of them: node tools/dene degisen tries each game's station.
const englishKarakterOyunu = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Dinle ve seç', soyle: 'Dinle ve doğru kelimeyi seç.' };

  /* ---------- drawing ---------- */
  const sinir = v => Math.max(0, Math.min(1, v)), yum = v => { v = sinir(v); return v * v * (3 - 2 * v); }, cik = v => 1 - (1 - sinir(v)) ** 3, iceri = v => sinir(v) ** 1.8;
  // a cubic's points from i to j (0 … 1)
  const egri = ([a, b, c, d], i = 0, j = 1) => Array.from({ length: 19 }, (_, n) => { const t = i + (j - i) * n / 18, q = 1 - t; return [0, 1].map(k => q * q * q * a[k] + 3 * q * q * t * b[k] + 3 * q * t * t * c[k] + t * t * t * d[k]); });
  // a track [[frame, …values], …] at frame f
  const ara = (l, f) => { const i = Math.max(0, l.findIndex(p => p[0] > f) - 1), [a, b] = f >= l.at(-1)[0] ? [l.at(-1), l.at(-1)] : [l[i], l[i + 1]], t = b[0] > a[0] ? sinir((f - a[0]) / (b[0] - a[0])) : 0; return a.map((v, k) => v + (b[k] - v) * t); };
  const yay = (P, l) => l.map(([a, b]) => P(a, b));
  /** The game's line and star, each with an edge under it so that both are seen on every part of the scene. kenar: the edge's colour (or colour → its edge); en: [least px, u / this] the line's width,
      kat: the same, what the edge adds; yildiz: [the edge's colour, its size (1: the star's), the star's own colour]. */
  function kalem({ kenar, en, kat, yildiz: [dis, oran, ic] }) {
    const kenari = typeof kenar === 'function' ? kenar : () => kenar;
    return {
      cizgi(x, yol, renk, u, g, w = 1) {
        if (g <= .01 || yol.length < 2) return;
        x.shadowBlur = 0; x.lineCap = x.lineJoin = 'round'; x.beginPath(); yol.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p)));
        const k = Math.max(en[0], u / en[1]) * w; x.globalAlpha = g; x.strokeStyle = kenari(renk); x.lineWidth = k + Math.max(kat[0], u / kat[1]); x.stroke(); x.strokeStyle = renk; x.lineWidth = k; x.stroke();
      },
      yildiz(x, [p, q], r, g, renk = ic) {
        if (g <= .01 || r <= 0) return;
        x.shadowBlur = 0; x.globalAlpha = g; x.fillStyle = dis; englishKarakter.yildiz(x, p, q, r * oran); x.fillStyle = renk; englishKarakter.yildiz(x, p, q, r);
      }
    };
  }
  // a thing's picture r: its bottom middle at P(a, b), its height (1: the figure's)
  const resimKoy = (x, P, u, r, a, b, boy, g = 1) => { if (g <= .01 || !r) return; const h = boy * u, w = h * r.width / r.height, [p, q] = P(a, b); x.shadowBlur = 0; x.globalAlpha = g; x.drawImage(r, p - w / 2, q - h, w, h); x.globalAlpha = 1; };
  // where a thing stands on the floor it is dark under it: [middle, width, how far it has come in]; z: the floor's shadow
  function altGolge(x, P, u, [a, en, g], z) {
    if (!z || g <= .01) return;
    const [p, q] = P(a, .006), w = en * u * .56, h = .034 * u, l = x.createRadialGradient(0, 0, 0, 0, 0, w), c = v => 'rgba(' + z.hedef.join(', ') + ', ' + v + ')';
    l.addColorStop(0, c(.66)); l.addColorStop(.7, c(.5)); l.addColorStop(1, c(0));
    x.save(); x.shadowBlur = 0; x.globalAlpha = g; x.translate(p, q); x.scale(1, h / w); x.fillStyle = l; x.beginPath(); x.arc(0, 0, w, 0, 7); x.fill(); x.restore();
  }

  /* ---------- the figure ---------- */
  const GECIS = 200;      // ms: from a move cut short into the next one
  class Oyuncu extends englishKarakter.Oynatici {
    /** o: the game (oyun's), $: finds an element of the game by its selector. */
    constructor(o, $) {
      super($('.' + o.on + '-' + o.kim)); this.o = o; this.no = 0; this.zemin = null; this.R = {};
      this.golge = $('.' + o.on + '-golge'); this.temas = $('.' + o.on + '-temas');
      const nefes = document.createElement('div'); nefes.className = o.on + '-nefes'; this.root.insertBefore(nefes, this.canvas); nefes.appendChild(this.canvas); this.nefes = nefes;
      // before it: the effects and the things; behind it, in a game with things: some of them, the dark under them
      this.fx = new englishKarakter.Efekt($('.' + o.on + '-fx'), o.golgesi || 'transparent'); this.arka = o.esya ? new englishKarakter.Efekt($('.' + o.on + '-arka'), 'transparent') : null;
      this.katman = [this.arka, this.fx].filter(Boolean);
      this.her = () => this._her();
      this.ready = Promise.all([this.yukle(o.kare, o.v), ...(o.esyalar || []).map(n => this._esya(n))]).then(() => this);
    }
    // a thing's picture; one that does not come is not drawn (resimKoy), the move plays on
    async _esya(n) { const i = new Image(); i.src = this.o.resim(n); try { await i.decode(); this.R[n] = i; } catch { /* no connection */ } }
    /** The window (px), for the things and the effects. */
    pencere(W, H) { this.W = W; this.H = H; for (const k of this.katman) k.boyut(W, H); }
    /** Its place: its soles' middle (px) and its height; zemin: its shadow's colour, read from the floor. */
    koy(ax, ay, boy, zemin) {
      const m = this.m, h = boy / m.net[1], w = h * m.cellW / m.cellH, dpr = Math.min(devicePixelRatio || 1, 2), kutu = { width: w + 'px', height: h + 'px', left: ax - m.eksen[0] * w + 'px', top: ay - m.eksen[1] * h + 'px' };
      this.w = w; this.h = h; this.ax = ax; this.ay = ay; this.zemin = zemin; this.eski = null;
      Object.assign(this.root.style, kutu); Object.assign(this.golge.style, kutu);
      this.nefes.style.transformOrigin = m.eksen[0] * 100 + '% ' + m.eksen[1] * 100 + '%'; englishKarakter.golge.kur(this.golge, this.o.isik, m.eksen);
      this.golge.style.filter = 'blur(' + (boy * .012).toFixed(1) + 'px)';
      this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr); this.golge.width = 150; this.golge.height = Math.round(150 * h / w);
      this._cizili = this._golgeli = ''; this._ciz();
    }
    _nefes() { this.nefesAl(this.nefes); }
    _her() { this._nefes(); for (const k of this.katman) k.ciz(performance.now()); }
    _ciz() {
      const g = this.eski ? 1 - (performance.now() - this.eskiT) / GECIS : 0;
      if (this.eski) { this._cizili = ''; if (g <= 0) this.eski = null; }
      super._ciz();
      if (!this.yuklendi) return;
      if (this.eski) { this.ctx.globalAlpha = g; this.ctx.drawImage(this.eski, 0, 0); this.ctx.globalAlpha = 1; this._cizili = ''; }
      if (!this.zemin || (this._cizili && this._cizili === this._golgeli)) return;
      this._golgeli = this._cizili; englishKarakter.golge.ciz(this.golge, this.canvas, this.zemin);
    }
    /** A word's move (its clip's name). basla(): it begins. Resolves true at its end, false when another came. */
    async yap(ad, basla, halka) {
      const { efekt, esya: esyasi, alti: altlari, bulanik } = this.o, bu = ++this.no;
      const yarim = this.s.ad !== 'idle' && this.canvas.width, kopya = k => { const c = document.createElement('canvas'); c.width = k.width; c.height = k.height; c.getContext('2d').drawImage(k, 0, 0); return c; };
      // what it was in the middle of melts into the new move, its things with it: nothing jumps
      if (yarim) { this.eski = kopya(this.canvas); this.eskiT = performance.now(); }
      for (const k of this.katman) {
        const c = esyasi && yarim && !k.bos && k.c.width ? kopya(k.c) : null; k.temizle();
        if (c) k.ekle({ sure: GECIS / 1000, ciz: (x, p) => { x.globalAlpha = 1 - p; x.drawImage(c, 0, 0, this.W, this.H); } });
      }
      const ekle = (k, ciz) => k.ekle({ ciz: x => {
        if (this.s.ad !== ad || bu !== this.no) return false;
        const u = this.boy; if (this.s.t) ciz(x, (a, b) => [this.ax + a * u, this.ay - b * u], u, this.s.t * this.m.fps);
      } });
      const esya = esyasi?.[ad], alti = altlari?.[ad];
      if (alti) ekle(this.arka, (x, P, u, f) => altGolge(x, P, u, alti(f), this.zemin));
      if (esya) ekle(esya.arka ? this.arka : this.fx, (x, P, u, f) => esya(x, P, u, f, this.R, this.W));
      if (efekt[ad]) ekle(this.fx, (x, P, u, f) => { if (bulanik) x.shadowBlur = bulanik; efekt[ad](x, P, u, f, this.W); });
      await this.play(ad, basla, halka);
      return bu === this.no && this.live;
    }
  }

  /* ---------- the game ---------- */
  function oyna(o, c) {
    const { on, kim } = o, hareket = o.hareket || (w => w), sinif = ad => '.' + on + '-' + ad;
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]), N = KELIME.length;
    const tuval = (ad, ek = '') => '<canvas class="' + ad.split(' ').map(a => on + '-' + a).join(' ') + '"' + ek + ' aria-hidden="true"></canvas>';
    c.stage.innerHTML = '<div ' + (o.kimlik ? 'data-malzeme="' + o.kimlik.malzeme + '" data-hareket="' + o.kimlik.hareket + '" ' : '') + 'class="ev ' + on + ' yeni-gorunus asama-' + asama + '" lang="tr"><div class="ev-sahne" data-bekle><div class="ev-oda"></div>' + (o.arkaya || '') +
      tuval('golge', ' data-golge="' + kim + '"') + '<i class="' + on + '-temas kr-temas" aria-hidden="true"><b></b><b></b></i>' + (o.esya ? tuval('arka') : '') + '<div class="' + on + '-' + kim + '" data-figur="' + kim + '" data-insan></div>' + tuval('fx') + tuval('fx kutlu') +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye dokun, ' + o.ad + ' yapsın.' : GOREV.soyle) + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '" disabled>' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const oda = $('.ev-oda'), sahne = $('.ev-sahne'), alt = $('.ev-alt'), ad = $('.ev-ad'), ileri = $('.rk-ileri'), kutlu = $(sinif('kutlu'));
    const bar = englishUstBar.kur(root, N), dugme = Object.fromEntries([...root.querySelectorAll('.ev-dugme')].map(b => [b.dataset.k, b]));
    const figur = new (o.Oyuncu || Oyuncu)(o, $), birak = o.kimlik ? englishEfekt.kimlik(root) : () => {};
    bar.biten(0);

    /* ---------- the scene ---------- */
    let geo = null, hazir = false, zemin = null;
    // the picture's part that must be in sight; in a window narrower than that (a 4 : 3 tablet, a very tall phone) as much of it round the figure as lets the picture reach from the top to the bottom
    const yonu = () => {
      const W = root.clientWidth, H = root.clientHeight, M = o.yer[W / H < .8 ? 'dik' : 'yatay'], [xa, xb] = M.x, en = Math.min(xb - xa, Math.floor(W / H * M.h)), a = Math.max(xa, Math.min(xb - en, M[kim][0] - en / 2));
      return { ...M, x: [a, a + en] };
    };
    // the scene's picture; once it is in, the shadow's colour is read from the floor under the feet
    function resimle(M) {
      if (root.dataset.tur === M.ad) return;
      root.dataset.tur = M.ad; zemin = null;
      resim = figur.arkaPlan(oda, o.resim(o.arka + '-' + M.ad)).then(im => {
        if (!im || !live.on || root.dataset.tur !== M.ad) return;
        zemin = englishKarakter.golge.zemin(im, M[kim][0], M[kim][1] + 15); englishKarakter.golge.temas($(sinif('temas')), zemin); yerlestir();
      });
    }
    let resim = null; resimle(yonu());                                // asked for before the figure's pictures
    const olcer = document.createElement('canvas').getContext('2d'), en = t => { olcer.font = '700 100px "Baloo 2", Nunito, sans-serif'; return olcer.measureText(t).width / 100; };
    /** The buttons, two rows on an upright phone, one on a tablet: one lettering for all, as large as the wider row lets it be. → their height */
    function dugmeleriDiz(W, H) {
      const d = englishSahne.altOlcu(KELIME.map(en), { W, H, kimlik: !!o.kimlik, tv: document.documentElement.classList.contains('tv') });
      for (const [k, v] of Object.entries({ '--ev-bh': d.bh + 'px', '--ev-gap': d.araY + 'px ' + d.ara + 'px', ['--' + on + '-yazi']: d.px.toFixed(1) + 'px', ['--' + on + '-pay']: (d.pay - 4) / 2 + 'px', ['--' + on + '-en']: Math.ceil(d.gen) + 2 + 'px' })) root.style.setProperty(k, v);
      return alt.offsetHeight;
    }
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const M = yonu(), d = englishSahne.dugmeler(root, { W, H }), G = d ? d.G : dugmeleriDiz(W, H), ub = $('.ub').offsetTop + 42;
      resimle(M);
      const g = geo = { W, H, M, ub, yan: !!d, ...englishSahne.yer(M, W, H, G, d ? 58 : ub + 8, d ? d.yan : 0) };
      const { ox, oy, sw, sh, s } = g, X = x => ox + x * s, Y = y => oy + y * s, [ex, ey, boy] = M[kim];
      kutu(oda, ox, oy, sw, sh); sahne.classList.toggle('yatay', M.ad === 'yatay'); englishSahne.isaret(sahne, M, g);
      kutu($(sinif('temas')), X(ex - .25 * boy), Y(ey - .036 * boy), .5 * boy * s, .05 * boy * s);
      figur.pencere(W, H); if (figur.yuklendi) figur.koy(X(ex), Y(ey), boy * s, zemin);
      adYeri();
    }
    // the word over the head: as large as its line lets it be
    function adYeri() {
      if (!geo) return;
      const { M, W, H, s, ox, oy, ub, yan } = geo, [x, y] = M.isim, px = yan ? 30 : W < 600 ? 34 : Math.max(46, Math.min(H * .062, 64));
      const ver = p => { root.style.setProperty('--' + on + '-ad', p.toFixed(1) + 'px'); return ad.offsetWidth; };
      let gen = ver(px); if (gen > W - 16) gen = ver(px * (W - 16) / gen);
      ad.style.left = Math.max(8, Math.min(W - gen - 8, ox + x * s - gen / 2)) + 'px'; ad.style.top = Math.max(ub + 4, oy + y * s - ad.offsetHeight / 2) + 'px';
    }
    const yazma = () => ad.classList.remove('var');
    function yaz(k) { yazma(); ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k]; adYeri(); void ad.offsetWidth; ad.classList.add('var'); }
    const sil = () => englishEfekt.temizle(kutlu);
    /** The figure makes the word's move; the word is said as it begins. */
    const yap = (k, basla, halka) => { sus(); sil(); return figur.yap(hareket(k), () => { basla?.(); say(k); }, halka); };

    const ro = new ResizeObserver(yerlestir); ro.observe(root); yerlestir();
    const yazi = englishSahne.YAZI(); yazi.then(() => { if (live.on) yerlestir(); });
    if (typeof ingilizceSes !== 'undefined') ingilizceSes.hazirla?.(KELIME);
    const kutla = () => {
      cue('island', { gain: .7 });
      englishEfekt.oynat(kutlu, 'kutlama', null, null, { renk: o.renkler });
    };
    function stop() { if (!live.on) return; live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); birak(); sil(); figur.katman.forEach(k => k.temizle()); figur.birak(); }
    const acildi = figur.ready.then(() => { if (!live.on) return; hazir = true; yerlestir(); for (const k in dugme) dugme[k].disabled = false; });
    englishSahne.hazir(sahne, [resim, acildi, yazi]);

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      englishSahne.basma(dugme, k => {
        if (!hazir) return;
        yazma();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        const bitti = yap(k, () => yaz(k), dugme[k]);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) bitti.then(() => { if (live.on) { kutla(); englishUstBar.gec(root); } });
      });
      englishUstBar.ucur(root);
      return stop;
    }

    /* ---------- 2: listen and choose ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(KELIME), dinle = $('.ub-dinle');
    let soru = -1, yanlis = 0, kilit = true;
    const kapa = () => { kilit = true; root.classList.add('kilitli'); delete root.dataset.soru; };
    const ac = k => { kilit = false; root.classList.remove('kilitli'); root.dataset.soru = k; };
    // the move asked for, with its word said (while it comes in, the ring turns on Dinle, never on the answer's button)
    const sor = () => { const k = sorular[soru]; yazma(); yap(k, () => { if (kilit && sorular[soru] === k) ac(k); }, dinle); };
    function sonraki() { soru++; yanlis = 0; bar.soru(Math.min(soru, N - 1)); sor(); }
    dinle.onclick = () => { if (!kilit) { cue('tap'); sor(); } };
    englishSahne.basma(dugme, k => {
      if (kilit || !hazir) return;
      const dogru = sorular[soru], b = dugme[k], ilk = !yanlis && soru < N;
      kapa(); if (ilk) c.sonuc?.(dogru, k === dogru);
      if (k === dogru) {
        cue('correct'); dugme[dogru].classList.remove('ipucu'); b.classList.add('dogru');
        // the move once more with the word; the next question waits for its end
        const sonra = yap(k, () => { yaz(k); o.dogru?.(kutlu, figur); }, dinle);
        if (sorular[soru + 1]) later(() => figur.yaklas(hareket(sorular[soru + 1])), 300);
        sonra.then(() => later(() => { b.classList.remove('dogru'); soru === sorular.length - 1 ? bitir() : sonraki(); }, soru === sorular.length - 1 ? 150 : 700));
      } else {
        // the pressed word makes its own move, with its own name; then the asked one comes back
        if (ilk) sorular.push(dogru);
        yanlis++; cue('wrong'); b.classList.add('yanlis');
        yap(k, () => yaz(k), dinle).then(() => later(() => { b.classList.remove('yanlis'); if (yanlis >= 2) dugme[dogru].classList.add('ipucu'); sor(); }, 350));
      }
    });
    function bitir() {
      root.classList.remove('kilitli'); root.classList.add('bitti'); bar.biten(N); yazma(); kutla();
      ileri.hidden = false; ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    acildi.then(() => { if (live.on) { figur.yaklas(hareket(sorular[0])); englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 600); } }); } });
    return stop;
  }

  const oyun = o => ({
    oyna: c => oyna(o, c),
    rozet: () => '<span class="en-renk ' + o.on + '-rozet"><img src="' + o.kare + 'idle.webp?v=' + o.v + '" alt="" draggable="false"></span>',
    /** The figure's first files into the device while the child looks at the path (koy.js: this etap is the next one). */
    hazirla: () => englishKarakter.onHazirla(o.kare, o.v, { dik: o.resim(o.arka + '-dik'), yatay: o.resim(o.arka + '-yatay') })
  });
  return { oyun, Oyuncu, sinir, yum, cik, iceri, egri, ara, yay, kalem, resimKoy };
})();
