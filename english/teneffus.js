// Teneffüste (English for Kids, Ada 8 · Teneffüste, 1. etap; the owner's videos, picture and yes, 25.12.2026): Efe in the school yard with a ball. The game is
// Zeynep ile Parkta Oyun's (eylem.js): only the character, one picture behind him, a button for every word. He moves from the owner's two videos, packed by
// tools/karakter_kes.py (assets/images/english/karakter/efe-top/) and played by the shared karakter.js at 20 fps, his size the standard one (efeBoyu).
// The ball is in the frames while he holds it. In the air it is a picture of its own (top.webp) on the canvas over him, on the way it has in the video (the
// manifest's top: a clip's frame → [x, y, radius], 0..1 of his cell), so it leaves or enters the screen at its real edge, on a phone and on a tablet.
// No other effect: the ball shows the action (the owner's plan). The flag on the roof is Okulu Gezelim's (englishGezelim.bayrak).
// The word stands in the sky over him, "kick · tekmelemek" (.tema-soz); on a phone held sideways in the free room on his left.
//   1 (tanıtım): every button, in any order: Efe makes the move, the word is said; a tried button keeps its ✓. Atla » → with all tried Next Stage ▶.
//   2 (sınama, 5 questions, every word once): the start card, then the word is said while Efe makes the move (Dinle: again), the child taps its
//     button. Right: its ✓, the move and the word once more. A second wrong try: the right button glows. A word's first try is saved: c.sonuc('kick', right).
// englishTeneffus.oyna(c): c = { stage, asama: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishTeneffus.rozet(): the etap's picture on the path (HTML). englishTeneffus.hazirla(): his first files in while the child looks at the path.
const englishTeneffus = (() => {
  const BASE = 'assets/images/english/teneffus/', KARE = 'assets/images/english/karakter/efe-top/', V = 3;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const svg = (inner, vb = '0 0 24 24') => '<svg viewBox="' + vb + '" aria-hidden="true">' + inner + '</svg>';

  const SIRA = ['play', 'walk', 'throw', 'catch', 'kick'];                 // the owner's list
  const GOREV = { yazi: 'Dinle ve seç', soyle: 'Dinle ve doğru kelimeyi seç.' };
  const trSoyle = text => (typeof turkceSes !== 'undefined' ? turkceSes.say(text, { rate: 0.95 }) : Promise.resolve(false));

  // a small figure making the move: the moving part (tf-on) and the ball (tf-top) turquoise, how it flies in thin lines (tf-iz)
  const BAS = '<circle class="tf-g" cx="9" cy="4.200" r="2.600"/><rect class="tf-g" x="6.400" y="7.400" width="5.200" height="7.200" rx="1.400"/>';
  const BACAK = '<path class="tf-c" d="M7.700 14.400L7.400 21.600M10.300 14.400L10.600 21.600"/>', top = (x, y) => '<circle class="tf-top" cx="' + x + '" cy="' + y + '" r="2.900"/>';
  const FIGUR = {
    play: BAS + BACAK + '<path class="tf-c" d="M6.200 8.600L4 11.200L5.800 13.400"/><path class="tf-c tf-on" d="M11.800 8.800L15.600 10.200L17.600 6.600"/>' + top(18, 3.200) + '<path class="tf-iz" d="M13.600 2.400q-.8 1.600.4 3M22.400 2.400q.8 1.600-.4 3"/>',
    walk: '<g transform="translate(3 0)">' + BAS + '<path class="tf-c tf-on" d="M8 14.400L4.600 17.600L3.600 21.600M10 14.400L12.800 18L15.600 20.800"/><path class="tf-c" d="M6.200 8.600L3.800 11.600L5 14M11.800 8.600L14 11.400L16.400 11.600"/></g>',
    throw: BAS + BACAK + '<path class="tf-c" d="M6.200 8.600L4 11.200L3.800 14"/><path class="tf-c tf-on" d="M11.800 8.600L15.400 7.400"/>' + top(21.200, 4.600) + '<path class="tf-iz" d="M14.400 3.200h2.400M13.600 5.200h2.600"/>',
    catch: BAS + BACAK + '<path class="tf-c tf-on" d="M11.600 8.400L14.600 5.200M11.600 10.600L15.400 11.400"/><path class="tf-c" d="M6.200 8.600L4.600 11.400L5.200 14"/>' + top(17.400, 8) + '<path class="tf-iz" d="M20.400 4.800l2.200-2M21.600 7.200l2.400-1"/>',
    kick: BAS + '<path class="tf-c" d="M7.900 14.400L7.400 21.600M6.200 8.600L3.400 10.600L2.400 13M11.800 8.600L15 10.200L17 9.200"/><path class="tf-c tf-on" d="M10.200 14.400L13 17.600L15.800 18.600"/>' + top(20.400, 17.200) + '<path class="tf-iz" d="M15 21.400h3M17 23h3.600"/>'
  };
  const figur = w => svg(FIGUR[w] || GOVDE, '0 0 24 24');
  const CHECK = svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>');

  /* ---------- Efe ---------- */
  const { Efekt } = englishKarakter;
  class Efe extends englishKarakter.Oynatici {
    constructor(root, fxCanvas) {
      super(root); this.timers = new Set();
      const golge = document.createElement('div'); golge.className = 'tf-golge'; golge.setAttribute('aria-hidden', 'true');
      const nefes = document.createElement('div'); nefes.className = 'tf-nefes';
      root.prepend(golge); root.insertBefore(nefes, this.canvas); nefes.appendChild(this.canvas); this.nefes = nefes;
      this.fx = new Efekt(fxCanvas, 'transparent'); this.her = () => { this.nefesAl(this.nefes); this.fx.ciz(performance.now()); };
      this.top = new Image(); this.top.src = KARE + 'top.webp?v=' + V;
      this.ready = this.yukle(KARE, V).then(() => {
        const [x, y] = this.m.eksen;
        Object.assign(golge.style, { left: x * 100 + '%', top: (y - 0.012) * 100 + '%' }); nefes.style.transformOrigin = x * 100 + '% ' + y * 100 + '%';
        return this;
      });
    }
    // the ball in the air, between two frames of the move
    _topCiz(x, yol, f) {
      const a = yol[Math.floor(f)], b = yol[Math.floor(f) + 1] || a, k = f % 1; if (!a || !this.top.naturalWidth) return;
      const [u, v, r] = a.map((q, i) => q + (b[i] - q) * k), R = r * this.h;
      x.drawImage(this.top, this.x + u * this.w - R, this.y + v * this.h - R, 2 * R, 2 * R);
    }
    /** Plays a move once, its ball with it; resolves when he is back in the idle pose. */
    play(ad, basla, halka) {
      this.fx.temizle(); const yol = this.m?.clips[ad]?.top;
      if (yol) this.fx.ekle({ surekli: true, ciz: x => { if (this.s.ad !== ad) return false; if (this.s.t) this._topCiz(x, yol, this.s.t * this.m.fps); } });
      return super.play(ad, basla, halka);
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

    c.stage.innerHTML = '<div class="rk tam tf">' + englishUstBar.ust({ baslik: esc(c.baslik), not: asama === 1 ? 'Bir kelimeye dokun, Efe yapsın!' : 'Duyduğun kelimeyi seç.', toplam: N,
      sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) + '<div class="rk-alan tam-sahne tf-alan"><div class="tf-bg" aria-hidden="true"><svg viewBox="0 0 1500 2000">' +
      '<g transform="translate(751 533) scale(.44)">' + (typeof englishGezelim !== 'undefined' ? englishGezelim.bayrak() : '') + '</g></svg></div>' +
      '<div class="tf-efe"></div><canvas class="tf-fx" aria-hidden="true"></canvas><div class="tf-kelime tema-soz" aria-live="polite" lang="en"></div>' +
      '<div class="tf-dugmeler"></div></div></div>';
    const root = c.stage.querySelector('.tf'), alan = root.querySelector('.tf-alan'), bg = root.querySelector('.tf-bg');
    const kutu = root.querySelector('.tf-efe'), kelime = root.querySelector('.tf-kelime'), dugmeler = root.querySelector('.tf-dugmeler');
    const bar = englishUstBar.kur(root, N);
    const atla = root.querySelector('.ub-atla'), dinle = root.querySelector('.ub-dinle');
    const btn = {};
    words.forEach(w => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'tf-dug'; b.dataset.w = w; b.disabled = true;
      b.setAttribute('aria-label', w);
      b.innerHTML = figur(w) + '<span lang="en">' + esc(w) + '</span><i class="tf-tik" aria-hidden="true">' + CHECK + '</i>';
      dugmeler.appendChild(b); btn[w] = b;
    });
    const efe = new Efe(kutu, root.querySelector('.tf-fx'));
    let hazir = false;

    // the stage: his soles on the yard's stones; the one picture (1500 × 2000), its middle x and the y his soles stand on for each shape of the window
    const BG = { src: BASE + 'bahce.webp?v=' + V, w: 1500, h: 2000, x: 750, dik: 1480, yatay: 1450, yan: 1250 };
    function yerlestir() {
      if (!efe.yuklendi || !alan.isConnected) return;
      const W = alan.clientWidth, H = alan.clientHeight, dik = W / H < 1.1, yan = !dik && H <= englishUstBar.ALCAK;
      efe.fx.boyut(W, H);
      const ayak = Math.round(dugmeler.offsetTop - (dik ? 18 : 14));
      efe.yer(W, ayak, dik ? 140 : yan ? 52 : 178, dik);                      // his size: the standard one (karakter.js)
      // wide: the yard is lifted no more than lets the flag (its top at y 525) stay under the counter
      const cy = dik ? BG.dik : Math.max(BG.yan - 50, Math.min(BG.yatay, 525 + (ayak - 62) / (W / BG.w)));
      const s = Math.max(W / BG.w, H / BG.h, ayak / cy, (H - ayak) / (BG.h - cy));
      // upright the school stands to the right as far as the picture allows: the flag on its roof beside his hair, not behind it
      const kay = dik ? Math.max(0, Math.min(efe.boy * .22, BG.x * s - W / 2)) : 0;
      Object.assign(bg.style, { width: BG.w * s + 'px', height: BG.h * s + 'px', left: W / 2 + kay - BG.x * s + 'px', top: ayak - cy * s + 'px' });
      // the word: in the sky between the counter and his hair; on a phone held sideways in the middle of the room on his left
      const bas = efe.y + efe.m.net[0] * efe.h, ust = bar.el.getBoundingClientRect().bottom - alan.getBoundingClientRect().top;
      kelime.style.top = (yan ? (ust + ayak) / 2 : (ust + bas) / 2) + 'px'; solda = yan ? W / 2 - efe.boy * .33 : 0; englishUstBar.tabela(kelime, alan, solda);
    }
    let solda = 0;
    efe.arkaPlan(bg, BG.src);                                    // asked for before his idle pose is in
    const ro = new ResizeObserver(yerlestir); ro.observe(alan);

    function kelimeGoster(w) {
      kelime.classList.remove('gir'); void kelime.offsetWidth;
      kelime.innerHTML = esc(w) + ' <i>·</i> <small lang="tr">' + esc(tr.get(w)) + '</small>'; englishUstBar.tabela(kelime, alan, solda); kelime.classList.add('gir');
    }
    const kelimeGit = () => kelime.classList.remove('gir');

    let stopped = false;
    const stop = () => { if (stopped) return; stopped = true; live.on = false; live.timers.forEach(clearTimeout); ro.disconnect(); efe.destroy(); sus(); };
    function basildi(b) { b.classList.remove('bas'); void b.offsetWidth; b.classList.add('bas'); }

    /* ---------- 1: tanıtım ---------- */
    if (asama === 1) {
      englishUstBar.ucur(root);
      const denendi = new Set();
      words.forEach(w => { btn[w].onclick = () => {
        if (!hazir) return;
        cue('tap'); basildi(btn[w]); sus(); kelimeGit(); efe.play(w, () => { kelimeGoster(w); say(w); }, btn[w]);
        if (!denendi.has(w)) {
          denendi.add(w); btn[w].classList.add('tamam'); bar.biten(denendi.size);
          if (denendi.size === N) {
            englishUstBar.gec(root);
          }
        }
      }; });
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- 2: sınama ---------- */
    if (asama === 2) {
      let sira = [], qi = 0, dogru = 0, ilk = 0, kilit = true, yanlis = 0;
      const kayit = new Set();
      // a question: the word is said while Efe makes the move
      // (a move still coming in: the ring turns on Dinle, never on its own button, which would give the answer away)
      const goster2 = q => { sus(); kelimeGit(); efe.play(q.w, () => { kilit = kilit && sira[qi] !== q; say(q.w); }, dinle); };
      const sor = () => {
        const q = sira[qi]; yanlis = 0; bar.soru(qi);                    // the buttons open as the word is said (goster2)
        goster2(q);
      };
      const kur = () => {
        root.querySelector('.tf-kapla')?.remove();
        sira = mix(words).map(w => ({ w }));
        qi = 0; dogru = 0; ilk = 0; kilit = true; efe.yaklas(sira[0].w);
        words.forEach(w => btn[w].classList.remove('tamam', 'yanlis'));
        bar.soru(0);
      };
      const baslat = () => { kur(); later(sor, 700); };
      const bitir = () => {
        const kapla = document.createElement('div'); kapla.className = 'tf-kapla';
        kapla.innerHTML = '<div class="tf-kart" role="dialog" aria-labelledby="tf-bas"><div class="tf-madalya" aria-hidden="true">' +
          svg('<path d="M12 2.800l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17l-5.600 3.100 1.200-6.300L3 9.400l6.300-.8z"/>') + '</div>' +
          '<h2 id="tf-bas">Tebrikler!</h2><p>Efe ile teneffüste oynadın.</p><div class="tf-ist">İlk denemede doğru <b>' + ilk + ' / ' + N + '</b></div>' +
          '<div class="tf-eylem"><button type="button" class="tf-dug tf-k" data-e="tekrar">Tekrar dene</button><button type="button" class="tf-dug tf-k birinci" data-e="ileri">Next Stage ▶</button></div></div>';
        alan.appendChild(kapla);
        kapla.querySelector('[data-e="tekrar"]').onclick = () => { cue('tap'); baslat(); };
        kapla.querySelector('[data-e="ileri"]').onclick = () => { cue('tap'); stop(); c.bitti(); };
        const renk = ['#16b0c6', '#ffffff', '#2b4a6f', '#ffd23f', '#8fd3e6', '#ee6a5b'];
        for (let i = 0; i < 44; i++) {
          const k = document.createElement('i'); k.className = 'tf-konfeti';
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
          const bitti = Promise.all([efe.play(q.w), new Promise(r => later(r, 2000))]);
          kelimeGoster(q.w); sus(); say(q.w);
          qi++; if (sira[qi]) later(() => efe.yaklas(sira[qi].w), 300);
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
      efe.ready.then(() => later(() => {
        kur();
        englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sor, 600); } });
      }, 250));
    }

    efe.ready.then(() => {
      if (!live.on) return;
      yerlestir(); hazir = true; words.forEach(w => { btn[w].disabled = false; });
      later(() => root.classList.add('canli'), 60);
    });
    return stop;
  }

  // the etap's picture on the path: Efe with his ball in the yard
  function rozet() {
    return '<span class="en-renk tf-rozet"><img src="' + BASE + 'rozet.webp?v=' + V + '" alt="" draggable="false"></span>';
  }

  /** Her first files into the device while the child looks at the path (koy.js: this etap is the next one). */
  const hazirla = () => englishKarakter.onHazirla(KARE, V, { dik: BASE + 'bahce.webp?v=' + V, yatay: BASE + 'bahce.webp?v=' + V });
  return { oyna, rozet, hazirla, SIRA };
})();
