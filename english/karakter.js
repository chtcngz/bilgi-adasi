// The one player of the English for Kids characters who move from the owner's GIFs (the owner, 15.12.2026: Ela, Zeynep; Efe last), packed
// by tools/karakter_kes.py: each move on small pages (at most 2048 px a side) in its own order, played at the manifest's fps on a canvas.
// She shows as soon as her idle pose is in; her moves come in behind it, in the order of the manifest, while they fit in BELLEK; a move
// not in yet is decoded when it is played and starts once its first two pages are in (the files of every move are fetched early). At most BELLEK
// of pictures is kept decoded: the move used longest ago lets its pages go. A move fades in from the idle pose and back into it over
// 0.15 s (a cross-fade: the two pictures are added, so where both are she stays solid). birak() lets all her pictures go.
// Her size on the stage is Efe's (efeBoyu: the height of Efe's figure in govde.js, the top of his head to his soles), the same for every
// character; her soles stand on `ayak` and her head's middle on the stage's middle.
//   const k = new englishKarakter.Oynatici(kutu);  await k.yukle('assets/images/english/karakter/ela/', V);
//   k.yer(W, ayak, ust, dik);  k.play('arms').then(…);  k.haleler('arms') → [[x, y, angle], …] (a manifest with hale);  k.boy;  k.birak();
const englishKarakter = (() => {
  const GECIS = 0.15;                                   // the fade in and out of a move, in seconds
  const BELLEK = 270 * 2 ** 20;                        // the decoded moves kept at most (bytes; the idle pose besides)
  const PAY = 0.15;                                     // the halos' canvas reaches this much of her cell out on each side
  // the halo (the owner): a fine rose ring with a thin white edge and a soft pink glow, round the part along its axis
  const HALE_RENK = { cizgi: '#FF4F8B', kenar: 'rgba(255,255,255,.9)', isik: 'rgba(255,107,158,.75)' };
  // Efe in govde.js: cell 699 × 1000, soles at .9658, his figure .911 of the cell (the top of his head to his soles)
  const EFE = { cellW: 699, cellH: 1000, fy: .9658, net: .911 };
  /** The height of a character's figure on the stage, in CSS px: Efe's (govde.js yerlestir). */
  function efeBoyu(W, ayak, ust, dik) {
    const hc = Math.max(160, Math.min((ayak - ust) / (EFE.fy - 0.02), (W * (dik ? 0.78 : 0.5)) * EFE.cellH / EFE.cellW));
    return hc * EFE.net;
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
      // the halos are drawn on a canvas too (every phone that draws her draws them): over her, PAY of her cell wider on each side
      this.isikC = document.createElement('canvas'); this.isikC.className = 'kr-isik';
      Object.assign(this.isikC.style, { position: 'absolute', left: -PAY * 100 + '%', top: -PAY * 100 + '%', width: (1 + 2 * PAY) * 100 + '%',
        height: (1 + 2 * PAY) * 100 + '%', pointerEvents: 'none', zIndex: 4 });
      root.appendChild(this.isikC); this.ix = this.isikC.getContext('2d'); this.isik = null;
    }
    async yukle(base, v) {
      this.base = base; this.q = v ? '?v=' + v : '';
      this.m = await (await fetch(base + 'manifest.json' + this.q)).json();
      const idle = new Image(); idle.src = base + 'idle.webp' + this.q; await idle.decode();
      if (!this.live) return;
      this.img.idle = idle; this.acik = {}; this.sira = []; this.blob = {};
      this.yuklendi = true; this.last = performance.now(); this.raf = requestAnimationFrame(this._loop);
      this._arka();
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
      Object.values(this.m.clips).forEach(c => c.src.forEach(src => { if (this.live) this._al(src); }));
    }
    async _al(src) {
      if (!this.blob[src]) this.blob[src] = fetch(this.base + src + this.q).then(r => r.blob());
      return this.blob[src];
    }
    /** A move's pages decoded (the first first); the moves used longest ago let theirs go to make room. */
    _ac(ad) {
      let p = this.acik[ad];
      this.sira = this.sira.filter(x => x !== ad); this.sira.push(ad);
      if (p) return p;
      while (this._toplam() + this._bayt(ad) > BELLEK) {
        const eski = this.sira.find(x => x !== ad && x !== this.s.ad && this.acik[x]); if (!eski) break;
        this.acik[eski].sayfa.forEach(kapa); delete this.acik[eski];
      }
      const c = this.m.clips[ad];
      p = this.acik[ad] = { sayfa: c.src.map(() => null) };
      p.hazir = (async () => {
        for (let i = 0; i < c.src.length; i++) {
          const b = await ac(await this._al(c.src[i]));
          if (!this.live || this.acik[ad] !== p) { kapa(b); return; }
          p.sayfa[i] = b;
        }
        p.tam = true;
      })().catch(() => {});
      return p;
    }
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
      this.isikC.width = Math.round(w * (1 + 2 * PAY) * dpr); this.isikC.height = Math.round(h * (1 + 2 * PAY) * dpr); this.dpr = dpr;
      this._ciz();
    }
    _loop = ts => {
      if (!this.live) return;
      const dt = Math.max(0, Math.min(0.05, (ts - this.last) / 1000)); this.last = ts;
      const s = this.s;
      // a move starts once its first two pages are in (a page decodes faster than it plays: the rest come in while it plays); if a page
      // is still coming, she waits on the frame she is on
      const p = s.ad !== 'idle' && this.acik[s.ad];
      if (p && (p.tam || p.sayfa[1] || (s.t > 0 && this._kare(s.ad, Math.floor((s.t + dt) * this.m.fps))))) {
        if (this._kare(s.ad, Math.floor((s.t + dt) * this.m.fps))) { s.t += dt; if (s.t >= this.sure(s.ad)) this._bitti(); }
      }
      if (this.her) this.her();
      this._ciz(); this._isikCiz(ts);
      this.raf = requestAnimationFrame(this._loop);
    };
    /** A move's length in seconds. */
    sure(ad) { const c = this.m.clips[ad]; return c ? c.seq.length / this.m.fps : 0; }
    _bitti() { this.s = { ad: 'idle', t: 0 }; const r = this.resolve; this.resolve = null; if (r) r(); }
    /** Plays a move once; resolves when she is back in the idle pose. */
    play(ad) {
      if (this.resolve) { const r = this.resolve; this.resolve = null; r(); }
      if (!this.m || !this.m.clips[ad]) { this.s = { ad: 'idle', t: 0 }; return Promise.resolve(); }
      this.s = { ad, t: 0 }; this._ac(ad);
      return new Promise(r => { this.resolve = r; });
    }
    _hucre(ad, [b, i]) {
      const c = this.m.clips[ad], W = this.m.cellW, H = this.m.cellH;
      this.ctx.drawImage(b, (i % c.cols) * W, Math.floor(i / c.cols) * H, W, H, 0, 0, this.canvas.width, this.canvas.height);
    }
    _ciz() {
      if (!this.yuklendi || !this.canvas.width) return;
      const x = this.ctx, s = this.s, cw = this.canvas.width, ch = this.canvas.height;
      x.clearRect(0, 0, cw, ch); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
      const d = this.sure(s.ad), j = s.ad === 'idle' ? null : this._kare(s.ad, Math.floor(s.t * this.m.fps));
      if (!j) { x.drawImage(this.img.idle, 0, 0, cw, ch); return; }
      const a = Math.min(1, s.t / GECIS, (d - s.t) / GECIS);      // how much of the move (the rest: the idle pose)
      if (a >= 1) { this._hucre(s.ad, j); return; }
      x.globalAlpha = 1 - a; x.drawImage(this.img.idle, 0, 0, cw, ch);
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = Math.max(0, a); this._hucre(s.ad, j);
      x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    }
    /** The halos now: one a side, [x, y, angle] (x, y 0..1 of her cell; the angle of the part's long axis, degrees), on the very frame
     *  drawn now (between frames they would run ahead of a fast arm); idle, its move's first frame. */
    haleler(ad) {
      const c = this.m && this.m.clips[ad]; if (!c || !c.hale) return [];
      return c.hale[this.s.ad === ad ? Math.min(c.hale.length - 1, Math.floor(this.s.t * this.m.fps)) : 0];
    }
    /** Halos round a part for as long as its move: o.boyut [width, height] in her figure's height (the owner's sizes). They follow
     *  the part and its angle frame by frame (haleler), fade in and out, and go when the move ends. */
    hale(ad, boyut, o = {}) {
      const ms = o.ms || this.sure(ad) * 1000;
      this.isik = { ad, boyut, bas: performance.now() + (o.gecik || 0), ms };
    }
    _isikCiz(ts) {
      const x = this.ix, C = this.isikC; if (!x || !C.width) return;
      x.clearRect(0, 0, C.width, C.height);
      const L = this.isik; if (!L) return;
      const t = (ts - L.bas) / L.ms; if (t >= 1) { this.isik = null; return; } if (t < 0) return;
      const a = Math.min(1, t / 0.15, (1 - t) / 0.15), sc = 0.85 + 0.15 * Math.min(1, t / 0.15);
      const W = this.canvas.width, H = this.canvas.height, P = PAY, d = this.dpr || 1, boy = this.boy * d;
      const [bw, bh] = L.boyut;
      x.save(); x.globalAlpha = a;
      this.haleler(L.ad).forEach(([px, py, aci]) => {
        x.save(); x.translate((px + P) * W, (py + P) * H); x.rotate(aci * Math.PI / 180); x.scale(sc, sc);
        x.beginPath(); x.ellipse(0, 0, bw * boy / 2, bh * boy / 2, 0, 0, Math.PI * 2);
        x.shadowColor = HALE_RENK.isik; x.shadowBlur = 10 * d; x.lineWidth = 5.5 * d; x.strokeStyle = HALE_RENK.kenar; x.stroke();
        x.shadowBlur = 0; x.lineWidth = 3 * d; x.strokeStyle = HALE_RENK.cizgi; x.stroke();
        x.restore();
      });
      x.restore();
    }
    /** Her figure's height on the stage (the top of the head to the soles), CSS px: the halos' sizes are in it. */
    get boy() { return this.h * this.m.net[1]; }
    /** Lets her pictures go (the stage closes or another character comes on). */
    birak() {
      this.live = false; cancelAnimationFrame(this.raf);
      Object.values(this.img).forEach(i => { i.src = ''; }); this.img = {};
      Object.values(this.acik || {}).forEach(p => p.sayfa.forEach(kapa)); this.acik = {}; this.blob = {};
      this.canvas.width = this.canvas.height = 0; this.isikC.width = this.isikC.height = 0; this.isik = null; this.yuklendi = false;
      if (this.resolve) { const r = this.resolve; this.resolve = null; r(); }
    }
  }
  return { Oynatici, efeBoyu };
})();
