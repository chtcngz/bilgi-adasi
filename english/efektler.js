// The small effects every new game shares (the owner, 1.1.2027; rehber/GORSEL-TASARIM-REHBERI.md 7, "son 2.md" 2): springs, a press that squashes, and what nature does (snow, bubbles, sparks,
// leaves, water, steam …) drawn on one clear canvas over the scene. A game writes no drawing loop of its own: it names an effect, or changes two or three numbers of the nearest one.
// Not for a character's moves (karakter.js, Efekt); the older games keep their own effects. Which effect for which word: .claude/skills/oyun-sahnesi/tasarim.md, Effects.
//   englishEfekt.oynat(canvas, 'su', x, y, ayar)      from the point x, y (the canvas's own css px); what was there before is wiped first (E5). ayar, all may be left out:
//        renk: ['#fff', …]   sure: s (isik)   olcek: 1.4 (else by the canvas's size)   kutu: [l, t, w, h] where it snows or the fireflies are (else the whole canvas)   ekle: true  with what is there
//        sahne: S  what falls or wanders (ust, alan) is at every distance: far ones smaller, slower, paler, in the air's own colour (cizim.js, S.zerre; the owner, 2.1.2027: every new game)
//        geo: { s, ox, oy } (sahne.js yer), with sahne: x, y and kutu are then the PICTURE's px and the effect is as large as the picture, smaller where that place is far: the window's size
//        changes nothing (the owner, 2.1.2027: every new game; only 'kutlama', which is over the screen and not in the scene, goes without)
//   englishEfekt.oynat(canvas, englishEfekt.turet('polen', { ruzgar: .09, aci: [-25, 20] }), x, y)      one of its own
//   englishEfekt.temizle(canvas)      a new word is pressed, the game stops: nothing is left
//   englishEfekt.esne(el, .1)         the pressed thing squashes and springs back, its volume kept · kelimeAc(el): the word on the scene grows in and stays (K8)
//   englishEfekt.hareket(el, 'agir')  a touched thing moves as what it is (the owner, 1.1.2027: rehber/son.md 2.2): tuy a feather, a bird, a balloon · canli a ball, a cat, a toy · su water, a fish,
//                                     soap · ahsap a chair, a book, a door · agir an elephant, a bed, a stone. Left out: the game's own (data-hareket on its root)
//   englishEfekt.kimlik(root)         once in each new game: its word buttons move as its data-hareket says, and after 7 s without a touch one thing asks to be touched (E2): in the tanıtım the
//                                     first word not tried yet, in the sınama only 🔊 Dinle, never an answer. → stop(); it stops by itself when the game is gone
//   englishEfekt.yay('pop')           → { f(t s) 0 … 1, sure: s until it rests }, for a move of the game's own
//   englishEfekt.durum(canvas)        → { zerre, parlama }: on it now, flashes in the last second (the trial reads it: node tools/dene efekt)
// The limits are kept here, a game cannot pass them (rehber/KARARLAR.md B2): 24 pieces on a canvas at once, 3 flashes a second on the page (E1: safety, for those whom flicker harms); a 4th is not drawn.
// The canvas: position absolute, inset 0, no pointer events, over the figures and under the word; its size is taken here at each effect. Its loop runs only while something is on it.
const englishEfekt = (() => {
  const TAVAN = 24, PARLAMA = 3, D = Math.PI / 180, ara = ([a, b]) => a + Math.random() * (b - a), sec = l => l[Math.floor(Math.random() * l.length)], sinir = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- springs: mass, stiffness, damping, solved at once for any t, so a dropped frame changes nothing ---------- */
  const YAY = { dugme: [1, 420, 22], pop: [1, 320, 28], yumusak: [1.2, 180, 17] };
  function yay(ad = 'pop') {
    const [m, k, c] = Array.isArray(ad) ? ad : YAY[ad], a = -c / (2 * m), d = c * c - 4 * m * k;
    let f;
    if (Math.abs(d) < 1e-6) f = t => 1 - (1 - a * t) * Math.exp(a * t);
    else if (d > 0) { const r = a + Math.sqrt(d) / (2 * m), q = a - Math.sqrt(d) / (2 * m); f = t => 1 - (r * Math.exp(q * t) - q * Math.exp(r * t)) / (r - q); }
    else { const w = Math.sqrt(-d) / (2 * m); f = t => 1 - Math.exp(a * t) * (Math.cos(w * t) - a / w * Math.sin(w * t)); }
    let sure = 0; for (let t = 0; t < 3; t += 1 / 60) if (Math.abs(1 - f(t)) > .01) sure = t + 1 / 60;
    return { f, sure };
  }
  // its own transform (a middle, a turn) stays under the move; nothing is left on the element afterwards
  function oynatici(el, ad, olcu) {
    if (!el?.animate) return null;
    const { f, sure } = yay(ad), once = getComputedStyle(el).transform, bas = once === 'none' ? '' : once + ' ', n = Math.ceil(sure * 60);
    el.__efekt?.cancel();
    const kare = Array.from({ length: n + 1 }, (_, i) => { const [x, y, in_ = 0] = i === n ? [1, 1] : olcu(f(i / 60)); return { transform: bas + (in_ ? 'translateY(' + in_.toFixed(2) + 'px) ' : '') + 'scale(' + x.toFixed(4) + ', ' + y.toFixed(4) + ')' }; });
    return el.__efekt = el.animate(kare, { duration: sure * 1000, easing: 'linear' });
  }
  const esne = (el, guc = .1) => oynatici(el, 'dugme', p => { const x = 1 + sinir(guc, 0, .25) * (1 - p); return [x, 1 / x]; });
  // what a thing weighs (rehber/son.md 2.2): how long its move takes (s) and how much it is held back, its mass; its size at the touch (across, up), px it goes up (−) or sinks
  const higYay = (sure, sonum, kutle = 1) => { const w = 2 * Math.PI / sure; return [kutle, w * w * kutle, 2 * sonum * w * kutle]; };
  const HAREKET = { tuy: { yay: higYay(.46, .62, .7), en: 1.03, boy: .97, y: -4 }, canli: { yay: higYay(.28, .64), en: 1.07, boy: .93, y: 0 }, su: { yay: higYay(.36, .54), en: 1.085, boy: .92, y: 0 },
    ahsap: { yay: higYay(.22, .82, 1.1), en: 1.035, boy: .965, y: 0 }, agir: { yay: higYay(.44, .88, 1.8), en: 1.06, boy: .94, y: 2.5 } };
  const hareket = (el, ad = el?.closest?.('[data-hareket]')?.dataset.hareket || 'canli') => {
    const H = HAREKET[ad]; if (!H) throw new Error('efektler.js: böyle bir hareket yok: ' + ad + ' (' + Object.keys(HAREKET).join(', ') + ')');
    return oynatici(el, H.yay, p => [1 + (H.en - 1) * (1 - p), 1 + (H.boy - 1) * (1 - p), H.y * (1 - p)]);
  };
  const DAVET = 7000;      // ms without a touch
  function kimlik(root, bekle = DAVET) {
    let son = performance.now(), nefes = null, kim = null;
    const birak = () => { nefes?.cancel(); nefes = kim = null; }, dokundu = () => { son = performance.now(); birak(); };
    const gorunur = b => !!b && !b.disabled && !b.hidden && b.offsetWidth > 0 && getComputedStyle(b).visibility === 'visible';
    // nothing while a card or the heading waits for a tap, an answer is being shown, the hint already glows, or it is over
    const sec = () => {
      if (root.matches('.ub-bekle, .kilitli, .bitti') || root.querySelector('.ub-perde, .ub-bilgi, .tema-dug.ipucu, .ub-atla.git')) return null;
      const b = root.querySelector('.ub-dinle') || [...root.querySelectorAll('.tema-dug')].find(x => !x.matches('.denendi')); return gorunur(b) ? b : null;
    };
    const tikla = e => { const b = e.target.closest?.('.tema-dug'); if (b && root.contains(b) && !b.matches('.yanlis')) hareket(b); };
    const sayac = setInterval(() => {
      if (!root.isConnected) return dur();
      if (kim && sec() !== kim) { son = performance.now(); birak(); }
      if (kim || document.hidden || performance.now() - son < bekle || !(kim = sec())) return;
      // its own two properties, so a place or a turn given by transform stays
      nefes = kim.animate([{ scale: 1, translate: '0 0', easing: 'ease-in-out' }, { scale: 1.028, translate: '0 -2px', easing: 'ease-in-out' }, { scale: 1, translate: '0 0' }], { duration: 2200, iterations: Infinity });
    }, 250);
    function dur() { clearInterval(sayac); birak(); root.removeEventListener('click', tikla); for (const t of ['pointerdown', 'keydown']) removeEventListener(t, dokundu, true); }
    root.addEventListener('click', tikla); for (const t of ['pointerdown', 'keydown']) addEventListener(t, dokundu, true);
    return dur;
  }
  const kelimeAc = el => oynatici(el, 'pop', p => [.8 + .2 * p, .8 + .2 * p]);

  /* ---------- the effects: numbers only. A frame is 1/60 s; an angle: 0 right, 90 down
     kaynak: nokta (from the point) | ust (falls, over the box) | alan (wanders in the box)     sekil: daire | halka | yaprak | damla | cizgi | yildiz4 | kor (soft light round a dot)
     aci, hiz: where to and how fast, px a frame · yercekimi, ruzgar: added to it each frame · sonum: what is left of it · salinim: [px, how fast] from side to side
     boy: [least, most, growth a frame] · opaklik: [most, son: goes out at its end | nabiz: glows on and off, 0.8–1.4 a second | can: comes and goes] · omur: s
     yayil: px round the point where they begin · gecik: s, the last one begins so much later than the first
     dalga: true  a ripple on the ground · isik: a light instead of pieces · halkalar: rings instead of pieces ---------- */
  const PRESET = {
    kar: { kaynak: 'ust', adet: [14, 20], sekil: 'daire', aci: [80, 100], hiz: [.8, 1.8], yercekimi: .032, sonum: .988, ruzgar: .015, salinim: [16, .045], boy: [2.5, 6, 0], opaklik: [.85, 'son'], omur: [1.4, 2.2], renk: ['#ffffff', '#e3f4fc', '#d5eef8'] },
    baloncuk: { kaynak: 'nokta', yayil: 22, gecik: .5, adet: [10, 15], sekil: 'halka', aci: [-115, -65], hiz: [1, 2.4], yercekimi: -.055, sonum: .955, ruzgar: .008, salinim: [14, .07], boy: [4, 9.5, .045], opaklik: [.78, 'son'], omur: [.8, 1.35], renk: ['#ffffff', '#bfeaf5', '#8fd6e6'] },
    kivilcim: { kaynak: 'nokta', yayil: 7, gecik: .1, adet: [12, 18], sekil: 'kor', aci: [-130, -50], hiz: [2.4, 4.8], yercekimi: .15, sonum: .92, ruzgar: .01, salinim: [8, .1], boy: [2.5, 5, -.045], opaklik: [.95, 'son'], omur: [.45, .8], renk: ['#fff6cc', '#ffd166', '#f77f00'] },
    atesbocegi: { kaynak: 'alan', adet: [8, 12], sekil: 'kor', aci: [0, 360], hiz: [.3, .75], yercekimi: -.006, sonum: .99, ruzgar: .005, salinim: [20, .03], boy: [2.8, 5.2, 0], opaklik: [.88, 'nabiz'], omur: [1.5, 2.4], renk: ['#fff8d6', '#ffe066', '#ffd43b'] },
    polen: { kaynak: 'nokta', yayil: 18, gecik: .2, adet: [10, 16], sekil: 'daire', aci: [-160, -20], hiz: [.6, 1.8], yercekimi: -.012, sonum: .945, ruzgar: .024, salinim: [12, .045], boy: [2, 4.2, -.01], opaklik: [.8, 'can'], omur: [.75, 1.25], renk: ['#fffdf5', '#f8efe0', '#e8b86a'] },
    yaprak: { kaynak: 'nokta', yayil: 18, gecik: .15, adet: [8, 13], sekil: 'yaprak', aci: [-140, -40], hiz: [1.4, 3], yercekimi: .055, sonum: .962, ruzgar: .042, salinim: [26, .085], boy: [5, 8.5, 0], opaklik: [.92, 'son'], omur: [.9, 1.5], renk: ['#6fae5a', '#95c46c', '#f2b84b'] },
    su: { kaynak: 'nokta', yayil: 9, gecik: .08, adet: [10, 15], sekil: 'damla', aci: [-125, -55], hiz: [2.2, 4.2], yercekimi: .24, sonum: .93, ruzgar: 0, salinim: [0, 0], boy: [3, 6, -.02], opaklik: [.88, 'son'], omur: [.45, .75], dalga: true, renk: ['#ffffff', '#bde8f7', '#7cc8e6'] },
    yagmur: { kaynak: 'ust', adet: [16, 22], sekil: 'cizgi', aci: [94, 100], hiz: [6.5, 9.5], yercekimi: .18, sonum: .995, ruzgar: -.02, salinim: [0, 0], boy: [8, 14, 0], opaklik: [.7, 'son'], omur: [.5, .85], renk: ['#d8f1fc', '#90cdf4'] },
    buhar: { kaynak: 'nokta', yayil: 13, gecik: .7, adet: [7, 11], sekil: 'daire', aci: [-108, -72], hiz: [.5, 1.2], yercekimi: -.038, sonum: .95, ruzgar: .012, salinim: [10, .05], boy: [5.5, 10.5, .085], opaklik: [.34, 'can'], omur: [.85, 1.35], renk: ['#ffffff', '#f4f1ea'] },
    // only when the etap is over, in the game's own four colours (renk); no green: that is the right answer's
    kutlama: { kaynak: 'ust', adet: [18, 24], sekil: 'yaprak', aci: [65, 115], hiz: [1.8, 3.6], yercekimi: .085, sonum: .955, ruzgar: .02, salinim: [24, .11], boy: [5.5, 9, 0], opaklik: [.95, 'son'], omur: [1.3, 2.1], renk: ['var(--ub-nokta, #3b82f6)', 'var(--ub-kenar, #8fb4e8)', '#ffd166', '#fff3d6'] },
    isik: { isik: true, boy: [70, 70, 0], opaklik: [.7], omur: [1.5, 1.5], renk: ['#ffe89e'] },                       // a lamp, the sun, a candle, a screen
    halka: { halkalar: 2, boy: [46, 46, 0], opaklik: [.8], omur: [.75, .75], renk: ['#fff6e0'] }                       // a bell, a clock, a knock, a voice
  };
  PRESET.toz = { ...PRESET.polen, yayil: 26, hiz: [.9, 2.4], yercekimi: -.03, renk: ['#fffdf5', '#f3e7d2', '#e6d6bb'] };                            // a book, chalk, a pillow, a broom
  const turet = (baz, fark) => ({ ...(typeof baz === 'string' ? PRESET[baz] : baz), ...fark });

  /* ---------- the shapes, r px, at 0, 0 ---------- */
  const CIZ = {
    daire(x, r) { x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); },
    kor(x, r) { const o = x.globalAlpha; x.globalAlpha = o * .28; CIZ.daire(x, r * 2.1); x.globalAlpha = o; CIZ.daire(x, r); },
    halka(x, r) { x.lineWidth = 1.4; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(-.35 * r, -.35 * r, .22 * r, 0, 7); x.fill(); },
    yaprak(x, r, p) { x.rotate(p.donus); x.scale(1, .25 + .75 * Math.abs(Math.cos(p.dalga))); x.beginPath(); x.moveTo(-r, 0); x.quadraticCurveTo(0, -1.1 * r, r, 0); x.quadraticCurveTo(0, 1.1 * r, -r, 0); x.fill(); },
    damla(x, r, p) { x.rotate(Math.atan2(p.vy, p.vx)); x.beginPath(); x.moveTo(-2 * r, 0); x.quadraticCurveTo(-.4 * r, -.9 * r, .2 * r, -.8 * r); x.arc(.2 * r, 0, .8 * r, -Math.PI / 2, Math.PI / 2); x.quadraticCurveTo(-.4 * r, .9 * r, -2 * r, 0); x.fill(); },
    cizgi(x, r, p) { x.rotate(Math.atan2(p.vy, p.vx)); x.lineWidth = 1.8; x.beginPath(); x.moveTo(-r, 0); x.lineTo(r, 0); x.stroke(); },
    yildiz4(x, r) { const k = r * .18; x.beginPath(); x.moveTo(0, -r); x.quadraticCurveTo(k, -k, r, 0); x.quadraticCurveTo(k, k, 0, r); x.quadraticCurveTo(-k, k, -r, 0); x.quadraticCurveTo(-k, -k, 0, -r); x.fill(); }
  };

  /* ---------- the canvas and its loop ---------- */
  const tuval = new WeakMap(); let parlamalar = [];
  const parla = () => { const t = performance.now(); parlamalar = parlamalar.filter(p => t - p < 1000); if (parlamalar.length >= PARLAMA) return false; parlamalar.push(t); return true; };
  // a canvas knows no var(): read from the page
  const renkOku = (c, r) => { const m = /^var\((--[\w-]+)\s*,\s*(.+)\)$/.exec(r); return m ? getComputedStyle(c).getPropertyValue(m[1]).trim() || m[2] : r; };
  const al = c => { let s = tuval.get(c); if (!s) tuval.set(c, s = { c, x: c.getContext('2d'), liste: [], raf: 0, son: 0, W: 0, H: 0, dpr: 1 }); return s; };
  function boyut(s) {
    const W = s.c.clientWidth, H = s.c.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(W * dpr), h = Math.round(H * dpr);
    if (s.c.width !== w || s.c.height !== h) { s.c.width = w; s.c.height = h; } Object.assign(s, { W, H, dpr });
  }
  function kare(s, now) {
    const { x, c } = s, dt = Math.min(.05, Math.max(0, (now - s.son) / 1000)), k = dt * 60; s.son = now;      // back from another page: no leap
    if (c.clientWidth !== s.W || c.clientHeight !== s.H) boyut(s);                                             // the window was turned
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height);
    s.liste = s.liste.filter(p => (p.t += dt) < p.omur && c.isConnected);
    for (const p of s.liste) {
      if (p.t < 0) continue;
      const n = p.t / p.omur; let o = p.o, px = p.x, py = p.y, r = p.r;
      if (p.tur === 'isik') { r *= p.yay(p.t); o *= Math.min(1, (1 - n) / .3) * (.94 + .06 * Math.sin(p.t * 3)); }
      else if (p.tur === 'halka' || p.tur === 'dalga') { r *= p.yay(p.t * .45); o *= 1 - n; }
      else {
        const s_ = Math.pow(p.sonum, k); p.vx = p.vx * s_ + p.ruzgar * k; p.vy = p.vy * s_ + p.g * k; p.x += p.vx * k; p.y += p.vy * k; p.dalga += p.hizi * k; p.donus += p.doner * k; p.r = r = Math.max(.3, p.r + p.buyur * k);
        px = p.x + p.yana * (Math.sin(p.dalga) - p.sin0); py = p.y;
        if (p.mod === 'nabiz') o *= (.5 - .5 * Math.cos(2 * Math.PI * p.hz * p.t)) * Math.min(1, (1 - n) / .2); else if (p.mod === 'can') o *= Math.sin(Math.PI * n); else o *= Math.min(1, (1 - n) / .35) * (p.belir ? Math.min(1, p.t / .15) : 1);
      }
      x.setTransform(s.dpr, 0, 0, s.dpr, px * s.dpr, py * s.dpr); x.globalAlpha = sinir(o, 0, 1); x.fillStyle = x.strokeStyle = p.renk; x.lineCap = 'round';
      if (p.tur === 'isik') { const l = x.createRadialGradient(0, 0, 0, 0, 0, Math.max(1, r)); l.addColorStop(0, p.renk); l.addColorStop(1, p.renk0); x.fillStyle = l; CIZ.daire(x, Math.max(1, r)); }
      else if (p.tur === 'halka' || p.tur === 'dalga') { x.lineWidth = 1.8; x.beginPath(); x.ellipse(0, 0, Math.max(0, r), Math.max(0, r * (p.tur === 'dalga' ? .3 : 1)), 0, 0, 7); x.stroke(); }
      else CIZ[p.sekil](x, r, p);
    }
    s.raf = s.liste.length ? requestAnimationFrame(t => kare(s, t)) : 0;
    if (!s.raf) { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); }
  }
  function temizle(c) { const s = tuval.get(c); if (!s) return; cancelAnimationFrame(s.raf); s.raf = 0; s.liste = []; s.x.setTransform(1, 0, 0, 1, 0, 0); s.x.clearRect(0, 0, c.width, c.height); }
  // the light's outer edge: its own colour with nothing of it (a plain "transparent" greys it on old screens)
  const saydam = renk => { const x = document.createElement('canvas').getContext('2d'); x.fillStyle = renk; const h = x.fillStyle; return h[0] === '#' ? h.slice(0, 7) + '00' : 'rgba(255, 255, 255, 0)'; };
  const sayi = renk => { const x = document.createElement('canvas').getContext('2d'); x.fillStyle = renk; const h = x.fillStyle; return h[0] === '#' ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : h.match(/[\d.]+/g).slice(0, 3).map(Number); };
  function oynat(c, tur, x, y, ayar = {}) {
    const P = typeof tur === 'string' ? PRESET[tur] : tur; if (!P) throw new Error('efektler.js: böyle bir efekt yok: ' + tur + ' (' + Object.keys(PRESET).join(', ') + ')');
    if (!ayar.ekle) temizle(c);
    const s = al(c); boyut(s); if (!s.W || !s.H) return 0;
    const G = ayar.sahne && ayar.geo, M = ayar.sahne?.M, uzakta = G && y != null ? ayar.sahne.derin(y).boy : 1;
    if (G) { x = x == null ? null : G.ox + x * G.s; y = y == null ? null : G.oy + y * G.s; const [l, t, w, h] = ayar.kutu || [0, 0, M.w, M.h]; ayar = { ...ayar, kutu: [G.ox + l * G.s, G.oy + t * G.s, w * G.s, h * G.s] }; }
    const q0 = G ? G.s * 3.3 * uzakta * (ayar.olcek || 1) : ayar.olcek || sinir(Math.min(s.W, s.H) / 390, 1, 1.8), renk = (ayar.renk || P.renk).map(r => renkOku(c, r)), [kl, ku, kw, kh] = ayar.kutu || [0, 0, s.W, s.H], yeni = [];
    x ??= kl + kw / 2; y ??= ku + kh / 2;
    if (P.isik || P.halkalar) {
      if (!parla()) return 0;
      for (let i = 0; i < (P.halkalar || 1); i++) yeni.push({ tur: P.isik ? 'isik' : 'halka', x, y, t: -.2 * i, omur: P.isik ? ayar.sure || P.omur[0] : P.omur[0], r: P.boy[0] * q0, o: P.opaklik[0], renk: renk[0], renk0: P.isik ? saydam(renk[0]) : '', yay: yay('yumusak').f });
    } else {
      if (P.opaklik[1] === 'nabiz' && !parla()) return 0;
      if (P.dalga) yeni.push({ tur: 'dalga', x, y, t: 0, omur: .8, r: 34 * q0, o: .7, renk: renk[1] || renk[0], yay: yay('yumusak').f });
      const n = Math.round(ara(P.adet)), uzaklik = ayar.sahne && P.kaynak !== 'nokta' ? ayar.sahne.zerre(n) : null;
      for (let i = 0; i < n; i++) {
        const u = uzaklik?.[i], q = q0 * (u ? u.boy * 1.25 : 1), a = ara(P.aci) * D, v = ara(P.hiz) * q, d = Math.random() * 6.28, nokta = P.kaynak === 'nokta';
        yeni.push({ sekil: P.sekil, x: nokta ? x + (Math.random() - .5) * 2 * (P.yayil || 0) * q : kl + kw * (P.kaynak === 'ust' ? (i + Math.random()) / n : Math.random()), y: nokta ? y + (Math.random() - .5) * (P.yayil || 0) * q : ku + kh * (P.kaynak === 'ust' ? Math.random() * .55 - .03 : Math.random()), belir: !nokta,
          vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: P.yercekimi * q, ruzgar: P.ruzgar * q, sonum: P.sonum, yana: P.salinim[0] * q * .5, hizi: P.salinim[1], dalga: d, sin0: Math.sin(d), donus: Math.random() * 6.28, doner: (Math.random() - .5) * .08,
          r: ara(P.boy) * q, buyur: P.boy[2] * q, o: P.opaklik[0] * (u ? u.o : 1), mod: P.opaklik[1], hz: ara([.8, 1.4]), t: -Math.random() * (P.gecik ?? (P.kaynak === 'ust' ? .4 : 0)), omur: ara(P.omur), renk: u ? u.renk(...sayi(sec(renk))) : sec(renk) });
      }
    }
    s.liste.push(...yeni.slice(0, Math.max(0, TAVAN - s.liste.length)));
    if (!s.raf && s.liste.length) { s.son = performance.now(); s.raf = requestAnimationFrame(t => kare(s, t)); }
    return s.liste.length;
  }
  const durum = c => ({ zerre: tuval.get(c)?.liste.length || 0, parlama: parlamalar.filter(p => performance.now() - p < 1000).length });

  return { oynat, temizle, turet, yay, esne, hareket, kimlik, kelimeAc, durum, PRESET, HAREKET };
})();
