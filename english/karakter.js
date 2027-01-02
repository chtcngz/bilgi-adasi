// The one player of the English for Kids characters who move from the owner's GIFs (the owner, 15.12.2026: Ela, Zeynep, and since 24.12.2026 Efe), packed
// by tools/karakter_kes.py (Efe: tools/govde_paket.py): each move on small pages (at most 2048 px a side) in its own order, played at the manifest's fps on a canvas.
// She shows as soon as her idle pose is in; her moves come in behind it, in the order of the manifest, while they fit in BELLEK; a move
// not in yet is fetched before all others and starts only when every file of it is in, so it never stops halfway (the owner, 23.12.2026:
// on a slow connection the moves began late and froze); its word is said as it begins (play's basla), and a ring turns on the button. At most BELLEK
// of pictures is kept decoded: the move used longest ago lets its pages go. A move fades in from the idle pose and back into it over
// 0.15 s (or the manifest's gecis, gecisBas: the fade in alone; a move's own gecis, both of its fades: ela-park's ride; a cross-fade: the two pictures are added, so where both are she stays solid). birak() lets all her pictures go.
// Her size on the stage is Efe's (efeBoyu: the height of Efe's figure in govde.js, the top of his head to his soles), the same for every
// character; her soles stand on `ayak` and her head's middle on the stage's middle.
//   const k = new englishKarakter.Oynatici(kutu);  await k.yukle('assets/images/english/karakter/ela/', V);
//   k.yer(W, ayak, ust, dik);  k.play('arms', () => say('arms'), button).then(…);  k.boy;  k.birak();
const englishKarakter = (() => {
  const GECIS = 0.15;                                   // the fade in and out of a move, in seconds
  const BELLEK = 270 * 2 ** 20;                        // the decoded moves kept at most (bytes; the idle pose besides)
  // Efe in govde.js: cell 699 × 1000, soles at .9658, his figure .911 of the cell (the top of his head to his soles)
  const EFE = { cellW: 699, cellH: 1000, fy: .9658, net: .911 };
  /** The height of a character's figure on the stage, in CSS px: Efe's (govde.js yerlestir). */
  function efeBoyu(W, ayak, ust, dik) {
    const hc = Math.max(160, Math.min((ayak - ust) / (EFE.fy - 0.02), (W * (dik ? 0.78 : 0.5)) * EFE.cellH / EFE.cellW));
    return hc * EFE.net;
  }

  const SABIR = 4000;                                   // a move not in by then: its word is said anyway (ms)

  /* the files: kept on the device (Cache Storage: a second opening asks the net for nothing) under their ?v=, an older version's let go;
     fetched a few at a time, those the child waits for (acele) before the ones that come in behind */
  const DEPO = 'karakter-dosyalari', AYNI_ANDA = { acele: 5, arka: 2 };
  const isler = new Map();                              // url → { url, acele, soz, coz, at, basladi }, from the asking to the end
  let kos = 0, acil = 0;                                // running now: all, and those waited for
  const depo = () => { try { return self.caches ? caches.open(DEPO).catch(() => null) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } };
  async function getir(url) {
    const d = await depo(), eski = d && await d.match(url).catch(() => null);
    if (eski) return eski.blob();
    for (let k = 0; ; k++) {
      try {
        const r = await fetch(url); if (!r.ok) throw new Error(r.status);
        const b = await r.clone().blob(); if (d) d.put(url, r).catch(() => {});
        if (d) temizle(d, url);
        return b;
      } catch (e) { if (k >= 2) throw e; await new Promise(o => setTimeout(o, 400 * (k + 1))); }
    }
  }
  // a file came in: its other versions go; with a manifest, the whole character's
  async function temizle(d, url) {
    const y = new URL(url, document.baseURI), klasor = y.pathname.replace(/[^/]*\.json$/, '');
    for (const r of await d.keys().catch(() => [])) { const u = new URL(r.url); if (u.pathname.startsWith(klasor) && u.search !== y.search) d.delete(r); }
  }
  function yurut() {
    for (const acele of [true, false]) for (const i of isler.values()) {
      if (i.basladi || i.acele !== acele || (acele ? kos >= AYNI_ANDA.acele : acil || kos >= AYNI_ANDA.arka)) continue;
      i.basladi = true; kos++; if (acele) acil++;
      getir(i.url).then(i.coz, i.at).finally(() => { kos--; if (acele) acil--; isler.delete(i.url); yurut(); });
    }
  }
  const one = url => { const i = isler.get(url); if (i && !i.acele) { i.acele = true; yurut(); } };
  /** A file as a blob, from the device or the net; asked for twice while it comes in, it is fetched once. */
  function al(url, acele = false) {
    let i = isler.get(url);
    if (i) { if (acele) one(url); return i.soz; }
    i = { url, acele }; i.soz = new Promise((c, a) => { i.coz = c; i.at = a; }); isler.set(url, i); yurut();
    return i.soz;
  }

  // a page, decoded once (an ImageBitmap where there is one; it is let go with close)
  const ac = async blob => {
    if (self.createImageBitmap) return createImageBitmap(blob);
    const i = new Image(), u = URL.createObjectURL(blob); i.src = u; await i.decode(); URL.revokeObjectURL(u); return i;
  };
  const kapa = b => { if (b && b.close) b.close(); else if (b) b.src = ''; };

  class Oynatici {
    constructor(root) {
      this.root = root; this.live = true; this.img = {}; this.s = { ad: 'idle', t: 0 };
      this.canvas = document.createElement('canvas'); this.canvas.className = 'kr-canvas';
      Object.assign(this.canvas.style, { position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' });
      root.appendChild(this.canvas); this.ctx = this.canvas.getContext('2d');
      this.canvas.addEventListener('contextrestored', () => { this._cizili = ''; });
    }
    async yukle(base, v) {
      this.base = base; this.q = v ? '?v=' + v : '';
      const [m, dur] = await Promise.all(['manifest.json', 'idle.webp'].map(f => al(base + f + this.q, true)));
      this.m = JSON.parse(await m.text());
      const idle = new Image(), u = URL.createObjectURL(dur); idle.src = u; await idle.decode(); URL.revokeObjectURL(u);
      if (!this.live) return;
      this.img.idle = idle; this.acik = {}; this.sira = []; this.blob = {};
      this.yuklendi = true; this.last = performance.now(); this.raf = requestAnimationFrame(this._loop);
      this._arka();
    }
    /** The game's background picture onto el, fetched before every move (it used to come in half, behind them) and kept on the device. → its picture, decoded (null: it did not come):
     *  for golge.zemin, and for englishSahne.hazir. */
    arkaPlan(el, url) {
      if (this._bg === url) return this._bgSoz; this._bg = url;
      return this._bgSoz = al(url, true).then(b => {
        if (!this.live || this._bg !== url) return null;
        if (this._bgU) URL.revokeObjectURL(this._bgU); this._bgU = URL.createObjectURL(b); el.style.backgroundImage = 'url(' + this._bgU + ')';
        const im = new Image(); im.src = this._bgU; return im.decode().then(() => im);
      }).catch(() => { if (this.live && this._bg === url) el.style.backgroundImage = 'url(' + url + ')'; return null; });
    }
    // a move's pages decoded, in bytes (from the manifest)
    _bayt(ad) {
      const c = this.m.clips[ad], W = this.m.cellW, H = this.m.cellH; let b = 0;
      for (let i = 0; i < c.n; i += c.per) { const k = Math.min(c.per, c.n - i); b += W * Math.min(c.cols, k) * H * Math.ceil(k / c.cols) * 4; }
      return b;
    }
    _toplam() { return Object.keys(this.acik).reduce((t, ad) => t + this._bayt(ad), 0); }
    // her moves in behind her idle pose, one after another, while they fit
    async _arka() {
      for (const ad of Object.keys(this.m.clips)) {
        if (!this.live) return;
        if (this.acik[ad]) { await this.acik[ad].hazir; continue; }
        if (this._toplam() + this._bayt(ad) > BELLEK) break;
        await this._ac(ad).hazir;
      }
      // the rest are fetched (not decoded): pressed, they only need decoding
      Object.values(this.m.clips).forEach(c => c.src.forEach(src => { if (this.live) this._al(src).catch(() => {}); }));
    }
    _al(src, acele) { return this.blob[src] ||= al(this.base + src + this.q, acele).catch(e => { delete this.blob[src]; throw e; }); }
    /** A move's files in, then its pages decoded (the first first); the moves used longest ago let theirs go to make room. acele: the child
     *  waits for it, its files go before all others. */
    _ac(ad, acele) {
      const c = this.m.clips[ad]; let p = this.acik[ad];
      this.sira = this.sira.filter(x => x !== ad); this.sira.push(ad);
      if (acele) c.src.forEach(src => one(this.base + src + this.q));
      if (p) return p;
      while (this._toplam() + this._bayt(ad) > BELLEK) {
        const eski = this.sira.find(x => x !== ad && x !== this.s.ad && this.acik[x]); if (!eski) break;
        this.acik[eski].sayfa.forEach(kapa); delete this.acik[eski];
      }
      p = this.acik[ad] = { sayfa: c.src.map(() => null) };
      p.hazir = (async () => {
        const dosya = await Promise.all(c.src.map(src => this._al(src, acele))); p.indi = true;
        for (let i = 0; i < dosya.length; i++) {
          const b = await ac(dosya[i]);
          if (!this.live || this.acik[ad] !== p) { kapa(b); return; }
          p.sayfa[i] = b;
        }
        p.tam = true;
      })().catch(() => {
        // no connection: the move is let go (pressed again, it is asked for again), its word is still said
        if (!this.live || this.acik[ad] !== p) return;
        p.sayfa.forEach(kapa); delete this.acik[ad]; if (this.s.ad === ad) { this._basla(); this._bitti(); }
      });
      return p;
    }
    /** The move that comes next (the sınama knows it): made ready now. */
    yaklas(ad) { if (this.acik && this.m.clips[ad]) this._ac(ad, true); }
    // a move may start: every file of it is in and its first two pages decoded (a page decodes faster than it plays), so it never stops halfway
    _oynar(ad) { const p = this.acik[ad]; return !!p && (p.tam || !!(p.indi && p.sayfa[1])); }
    // the move begins (or will not come): its word is said now, the waiting ring goes
    _basla() { clearTimeout(this._sabir); this._halka?.classList.remove('kr-bekliyor'); this._halka = null; const f = this._soz; this._soz = null; if (f) f(); }
    /** The page and cell of a move's k-th frame, or null while its page is not in. */
    _kare(ad, k) {
      const c = this.m.clips[ad], p = this.acik[ad]; if (!p) return null;
      const j = c.seq[Math.max(0, Math.min(c.seq.length - 1, k))], b = p.sayfa[Math.floor(j / c.per)];
      return b ? [b, j % c.per] : null;
    }
    /** Her place: stage width W, her soles at ayak, room above for the bar (ust), upright or wide; sets her box (CSS px). */
    yer(W, ayak, ust, dik) {
      const m = this.m, h = efeBoyu(W, ayak, ust, dik) / m.net[1], w = h * m.cellW / m.cellH, dpr = Math.min(devicePixelRatio || 1, 2);
      this.w = w; this.h = h; this.x = W / 2 - m.eksen[0] * w; this.y = ayak - m.eksen[1] * h;
      Object.assign(this.root.style, { width: w + 'px', height: h + 'px', left: this.x + 'px', top: this.y + 'px' });
      this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr);
      this._cizili = ''; this._ciz();
    }
    _loop = ts => {
      if (!this.live) return;
      if (ts - this.last > 500) this._cizili = '';          // back from another page: a phone may have let her canvas go
      const dt = Math.max(0, Math.min(0.05, (ts - this.last) / 1000)); this.last = ts;
      const s = this.s;
      // a move starts once it can go to its end (_oynar); should a page still be decoding, she waits on the frame she is on
      if (s.ad !== 'idle' && (s.t > 0 || this._oynar(s.ad)) && this._kare(s.ad, Math.floor((s.t + dt) * this.m.fps))) {
        if (!s.t) this._basla();
        s.t += dt; if (s.t >= this.sure(s.ad)) this._bitti();
      }
      if (this.her) this.her();
      this._ciz();
      this.raf = requestAnimationFrame(this._loop);
    };
    /** A move's length in seconds. */
    sure(ad) { const c = this.m.clips[ad]; return c ? c.seq.length / this.m.fps : 0; }
    _bitti() { this.s = { ad: 'idle', t: 0 }; const r = this.resolve; this.resolve = null; if (r) r(); }
    /** Plays a move once; resolves when she is back in the idle pose. basla() is called as the move begins, at once if it is in (say the word
     *  there: voice and move go together), after SABIR at the latest; halka: the element that shows a ring while the move is waited for. */
    play(ad, basla, halka) {
      if (this.resolve) { const r = this.resolve; this.resolve = null; r(); }
      this._soz = null; this._basla(); this._soz = basla || null;
      if (!this.m || !this.m.clips[ad]) { this.s = { ad: 'idle', t: 0 }; this._basla(); return Promise.resolve(); }
      this.s = { ad, t: 0 }; this._ac(ad, true);
      if (this._oynar(ad)) this._basla();
      else {
        if (halka) { this._halka = halka; halka.classList.add('kr-bekliyor'); }
        this._sabir = setTimeout(() => { const f = this._soz; this._soz = null; if (f) f(); }, SABIR);
      }
      return new Promise(r => { this.resolve = r; });
    }
    _hucre(ad, [b, i]) {
      const c = this.m.clips[ad], W = this.m.cellW, H = this.m.cellH;
      this.ctx.drawImage(b, (i % c.cols) * W, Math.floor(i / c.cols) * H, W, H, 0, 0, this.canvas.width, this.canvas.height);
    }
    _ciz() {
      if (!this.yuklendi || !this.canvas.width) return;
      const x = this.ctx, s = this.s, cw = this.canvas.width, ch = this.canvas.height;
      const d = this.sure(s.ad), n = Math.floor(s.t * this.m.fps), j = s.ad === 'idle' ? null : this._kare(s.ad, n);
      const kendi = this.m.clips[s.ad]?.gecis, G = kendi || this.m.gecis || GECIS, a = j ? Math.min(1, s.t / (kendi || this.m.gecisBas || G), (d - s.t) / G) : 0;      // how much of the move (the rest: the idle pose)
      // the picture on the canvas already is not drawn again (she stands still most of the time, and a move has 20 frames a second, not 60)
      const no = !j ? 'idle' : a >= 1 ? s.ad + n : ''; if (no && no === this._cizili) return; this._cizili = no;
      x.clearRect(0, 0, cw, ch); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
      if (!j) { x.drawImage(this.img.idle, 0, 0, cw, ch); return; }
      if (a >= 1) { this._hucre(s.ad, j); return; }
      x.globalAlpha = 1 - a; x.drawImage(this.img.idle, 0, 0, cw, ch);
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = Math.max(0, a); this._hucre(s.ad, j);
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    }
    /** Her figure's height on the stage (the top of the head to the soles), CSS px: the effects' sizes are in it. */
    get boy() { return this.h * this.m.net[1]; }
    /** Her breath, on the element her canvas is in, called every frame: only while she stands idle (in a move her whole body stretched a
     *  little and left its effects: it looked as if she slid; the owner, 23.12.2026). */
    nefesAl(el) {
      const t = performance.now(), dt = Math.min(0.05, (t - (this._nt || t)) / 1000), dur = this.s.ad === 'idle'; this._nt = t;
      this._nf = Math.max(0, Math.min(1, (this._nf ?? 0) + (dur ? dt / 0.8 : -dt / 0.15))); if (!this._nf) this._nb = t;
      const g = this._nf * (1 - Math.cos((t - (this._nb || t)) / 3600 * Math.PI * 2)) / 2;
      el.style.transform = 'scale(' + (1 + 0.003 * g) + ',' + (1 + 0.008 * g) + ')';
    }
    /** Lets her pictures go (the stage closes or another character comes on). */
    birak() {
      this.live = false; cancelAnimationFrame(this.raf); if (this._bgU) URL.revokeObjectURL(this._bgU); this._soz = null; this._basla();
      Object.values(this.img).forEach(i => { i.src = ''; }); this.img = {};
      Object.values(this.acik || {}).forEach(p => p.sayfa.forEach(kapa)); this.acik = {}; this.blob = {};
      this.canvas.width = this.canvas.height = 0; this.yuklendi = false;
      if (this.resolve) { const r = this.resolve; this.resolve = null; r(); }
    }
  }
  /** A character's idle pose and first moves fetched into the device before the game opens (its etap is the next one on the path): only the
   *  first `kac` moves, so a child who does not play it spends little. bg: { dik, yatay }, the game's backgrounds (the one of this screen). */
  async function onHazirla(base, v, bg, kac = 2) {
    try {
      if (bg) al(innerWidth / innerHeight < 1.1 ? bg.dik : bg.yatay).catch(() => {});
      const q = v ? '?v=' + v : '', m = JSON.parse(await (await al(base + 'manifest.json' + q)).text());
      ['idle.webp', ...Object.values(m.clips).slice(0, kac).flatMap(c => c.src)].forEach(f => al(base + f + q).catch(() => {}));
    } catch (e) { /* no connection: the game asks again */ }
  }
  /* the effects: a clear canvas over the stage, its lines and stars glowing in the character's colour (parilti) */
  // a four-pointed star (soft, curved sides)
  function yildiz(x, cx, cy, r, rot = 0) {
    x.save(); x.translate(cx, cy); x.rotate(rot); x.beginPath();
    const k = r * 0.16;
    x.moveTo(0, -r); x.quadraticCurveTo(k, -k, r, 0); x.quadraticCurveTo(k, k, 0, r); x.quadraticCurveTo(-k, k, -r, 0); x.quadraticCurveTo(-k, -k, 0, -r);
    x.closePath(); x.fill(); x.restore();
  }
  class Efekt {
    constructor(canvas, parilti) { this.c = canvas; this.parilti = parilti; this.x = canvas.getContext('2d'); this.liste = []; this.dpr = 1; }
    boyut(W, H) {
      this.dpr = Math.min(devicePixelRatio || 1, 2);
      this.c.width = Math.round(W * this.dpr); this.c.height = Math.round(H * this.dpr);
    }
    // fx: { sure (s; 0: until ciz returns false), ciz(x, p 0..1, t s) }; gecik: a delay (s)
    ekle(fx, gecik = 0) { fx.t0 = performance.now() / 1000 + gecik; this.liste.push(fx); return fx; }
    temizle() { this.liste = []; this.x.clearRect(0, 0, this.c.width, this.c.height); }
    ciz(now) {
      const x = this.x, t = now / 1000;
      if (!this.liste.length && this.bos) return; this.bos = !this.liste.length;      // nothing to draw and nothing left on it
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, this.c.width, this.c.height);
      if (!this.liste.length) return;
      x.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.liste = this.liste.filter(fx => {
        const g = t - fx.t0; if (g < 0) return true;
        if (fx.sure && g >= fx.sure) return false;
        x.save(); x.lineCap = 'round'; x.lineJoin = 'round'; x.shadowColor = this.parilti; x.shadowBlur = 7;
        const devam = fx.ciz(x, fx.sure ? g / fx.sure : 0, g);
        x.restore();
        return devam !== false;
      });
    }
  }

  // A figure's shadow on the floor (Efe Sınıfta's, which the owner liked; shared since 27.12.2026): its own shape, from the picture being shown, laid down away from the scene's
  // light and paler where it is farther. A game chooses only where the light comes from ('sol': the left, 'sag': the right) and the shadow's colour on its own floor:
  //   golge.kur(canvas, 'sol', [.5, .97])        once a size: the light, and where the soles are in the picture (0–1)
  //   golge.ciz(canvas, picture, { renk, koyu })  whenever the picture changes. The canvas stands exactly over the figure's box, under it; its css: a blur of about 2 % of the figure's height
  // The dark one where the feet touch: <i class="kr-temas"><b></b><b></b></i> (koy.css), .5 × .05 of the figure's height, its middle a little above the soles.
  // A new game does not choose the colour (the owner, 31.12.2026: rehber/KARARLAR.md B1): it is the ground's own, 48 % darker, a little colder, and the floor's lines stay in sight:
  //   z = golge.zemin(background, x, y)           once the background's picture is in: where the soles are, in the picture's own px
  //   golge.ciz(canvas, picture, z)               the thrown one
  //   golge.temas(i, z)                           the dark one under the feet (.kr-temas)
  // Both are multiplied with what is under them: they lie in the layer the background is in, with no layer of their own between (a transform, an opacity, a z-index on the parent), else
  // the shadow comes out pale (dene ilk: gölge SOLUK). tools/oklab.py has the same formula, its trial compares the two.
  const ISIK = { sol: 'matrix(1, 0, -.62, .27, 0, 0)', sag: 'matrix(1, 0, .62, .27, 0, 0)' };
  const lineer = v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, ekran = v => Math.round(255 * ((v = Math.min(1, Math.max(0, v))) <= .0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - .055));
  // the ground [r, g, b] → { hedef: the shadow's colour, renk: what gives it when multiplied with the ground, koyu, carp }
  function golgeRengi(zemin) {
    const [r, g, b] = zemin.map(lineer), l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    const A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s, h0 = (Math.atan2(B, A) * 180 / Math.PI + 360) % 360;
    const L = Math.max(.16, (.2104542553 * l + .793617785 * m - .0040720468 * s) * .52), C = Math.min(.085, Math.max(.025, Math.hypot(A, B) * .9 + .015)), h = (h0 + .18 * ((255 - h0 + 180) % 360 - 180)) * Math.PI / 180, a = C * Math.cos(h), c = C * Math.sin(h);
    const x = (L + .3963377774 * a + .2158037573 * c) ** 3, y = (L - .1055613458 * a - .0638541728 * c) ** 3, z = (L - .0894841775 * a - 1.291485548 * c) ** 3;
    const hedef = [4.0767416621 * x - 3.3077115913 * y + .2309699292 * z, -1.2684380046 * x + 2.6097574011 * y - .3413193965 * z, -.0041960863 * x - .7034186147 * y + 1.707614701 * z].map(ekran);
    return { hedef, renk: hedef.map((v, i) => Math.min(255, Math.round(255 * v / Math.max(1, zemin[i])))).join(', '), koyu: .36, carp: true };
  }
  const golge = {
    ISIK, renk: golgeRengi,
    zemin(resim, x, y) {
      const c = document.createElement('canvas'), w = resim.naturalWidth || resim.width, h = resim.naturalHeight || resim.height; c.width = 40; c.height = 20;
      const t = c.getContext('2d'); t.drawImage(resim, Math.min(Math.max(Math.round(x), 20), w - 20) - 20, Math.min(Math.max(Math.round(y), 0), h - 20), 40, 20, 0, 0, 40, 20);
      const d = t.getImageData(0, 0, 40, 20).data; return golgeRengi([0, 1, 2].map(k => { const l = []; for (let i = k; i < d.length; i += 4) l.push(d[i]); l.sort((a, b) => a - b); return (l[399] + l[400]) / 2; }));
    },
    temas(e, z) { e.style.setProperty('--kr-temas', z.renk); e.style.mixBlendMode = 'multiply'; },
    kur(c, isik = 'sol', [x, y] = [.5, 1]) { c.dataset.isik = isik; c.style.transform = ISIK[isik]; c.style.transformOrigin = x * 100 + '% ' + y * 100 + '%'; },
    ciz(c, resim, { renk = '104, 62, 26', koyu = .44, carp = false } = {}) {
      if (carp) c.style.mixBlendMode = 'multiply';
      const x = c.getContext('2d'), l = x.createLinearGradient(0, 0, 0, c.height);
      l.addColorStop(0, 'rgba(' + renk + ', ' + (carp ? .02 : .05) + ')'); l.addColorStop(1, 'rgba(' + renk + ', ' + koyu + ')');
      x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, c.width, c.height); x.drawImage(resim, 0, 0, c.width, c.height);
      x.globalCompositeOperation = 'source-in'; x.fillStyle = l; x.fillRect(0, 0, c.width, c.height);
    }
  };

  return { Oynatici, efeBoyu, onHazirla, Efekt, yildiz, golge };
})();
