// Sihirli Bardak (English for Kids, Ada 2, station zit): the tanıtım of an etap of opposites (zit: ['big', …] in kelimeler.js),
// in place of its cards. The owner's wizard's room (assets/images/english/zit/oda.webp, wide, 1248 × 832; oda-dikey.webp, tall,
// 832 × 1248: a wide box gets the wide one, turning the screen swaps them and keeps the cup as it is). The wizard stands on the rug
// at the left, a cute cup of water stands on a magic platform in the middle of the part of the table in sight (the platform, drawn
// in code, turns all the time: the stars on its side go round), a spell scroll floats at the top in the middle, and the wands
// stand on a dark wooden shelf over the floor at the bottom (2 rows of 3 on a narrow box, one row of 6 on a wide one), each with
// its word under it.
//   - A wand: the wizard waves his wand, a spark flies from its star to the cup (LONG, SHORT: to the straw), a gold glow round the
//     cup (or round the straw only), and the cup changes: BIG it grows, SMALL it shrinks, LONG its straw grows long, SHORT its
//     straw gets short, HOT it turns red and steams, COLD it freezes and snow falls (FAST and SLOW: the platform turns fast or
//     slowly). Every wand starts from the plain cup: only one thing changes at a time; 2.5 s later (BEKLE) the cup turns back
//     into the plain cup. The scroll shows the wand, the word in capitals in the wand's colour and its Turkish under it, and
//     the word is said. Tapping the cup or the scroll says it again.
//   - Once every wand has been tried (their ✓ stay): stars, Next Stage ▶ (it ends the tanıtım). ⏭ Atla goes on at once.
//   The cups (bardak, bardak-hot, bardak-cold) share one frame, 712 × 624 (tools/bardak.py lines up their outlines); the straw is
//   its top end (pipet-uc) and one turn of its stripes (pipet-desen), repeated as long as it is; the wizard's two poses
//   (buyucu, buyucu-asa) share one frame, 638 × 624.
// englishBardak.oyna(c): c = { stage, zitler, kelimeler ([[en, tr], …]), baslik, bitti() }. Returns a stop function.
// englishBardak.IKSIR: the wands (colour, sign); englishBardak.asa(n): a wand as SVG (the game after it uses them too).
const englishBardak = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/zit/' + name + '.webp?v=1';
  const CIZGI = '#1d2240';

  /* ---------- the wands: a round flask with a cork, its liquid's colour, and a sign in the liquid ---------- */
  const ok = (x1, y1, x2, y2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), u = 6.5, s = 0.62;
    return 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + (x2 - u * Math.cos(a - s)).toFixed(1) + ' ' + (y2 - u * Math.sin(a - s)).toFixed(1) +
      'L' + x2 + ' ' + y2 + 'L' + (x2 - u * Math.cos(a + s)).toFixed(1) + ' ' + (y2 - u * Math.sin(a + s)).toFixed(1);
  };
  const kar = (r, w) => {
    let d = '';
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a), b = r * 0.55;
      d += 'M0 0L' + (c * r).toFixed(1) + ' ' + (s * r).toFixed(1);
      for (const k of [-1, 1]) { const a2 = a + k * 0.7; d += 'M' + (c * b).toFixed(1) + ' ' + (s * b).toFixed(1) + 'l' + (Math.cos(a2) * w).toFixed(1) + ' ' + (Math.sin(a2) * w).toFixed(1); }
    }
    return d;
  };
  // each sign is drawn around (0, 0), about 30 across: white, with the flask's dark line round it
  const ASA = {
    big: { renk: '#4dabf7', isaret: '<path d="' + ok(-3, -3, -13, -13) + ok(3, -3, 13, -13) + ok(-3, 3, -13, 13) + ok(3, 3, 13, 13) + '" class="bd-cizgi"/>' },
    small: { renk: '#d0743c', isaret: '<path d="' + ok(-14, -14, -4, -4) + ok(14, -14, 4, -4) + ok(-14, 14, -4, 4) + ok(14, 14, 4, 4) + '" class="bd-cizgi"/>' },
    long: { renk: '#51cf66', isaret: '<rect x="-4.5" y="-16" width="9" height="32" rx="4.5" class="bd-dolgu"/>' },
    short: { renk: '#fcc419', isaret: '<rect x="-4.5" y="2" width="9" height="12" rx="4.5" class="bd-dolgu"/>' },
    hot: { renk: '#fa5252', isaret: '<path d="M0 -16 C 4 -8, 13 -4, 12 6 C 11 13, 6 16, 0 16 C -6 16, -12 12, -12 5 C -12 -2, -7 -4, -6 -10 C -3 -6, -2 -4, -1 -2 C 1 -7, 0 -11, 0 -16 Z" class="bd-dolgu"/>' },
    cold: { renk: '#a5d8ff', isaret: '<path d="' + kar(15, 6) + '" class="bd-cizgi"/>' },
    clean: { renk: '#3bc9db', isaret: '<circle cx="-5" cy="4" r="8" class="bd-cizgi"/><circle cx="8" cy="-7" r="5" class="bd-cizgi"/><circle cx="9" cy="9" r="3.5" class="bd-cizgi"/>' },
    dirty: { renk: '#8d6e4c', yazi: '#d4a373', isaret: '<path d="M-2 -14 C 4 -14, 3 -6, 9 -8 C 16 -10, 16 0, 10 3 C 15 8, 9 15, 3 11 C 0 17, -9 15, -8 9 C -15 9, -16 0, -10 -2 C -14 -8, -7 -13, -2 -8 Z" class="bd-dolgu"/>' },
    new: { renk: '#f783ac', isaret: '<path d="M0 -16 L4.7 -6.5 L15.2 -4.9 L7.6 2.5 L9.4 13 L0 8 L-9.4 13 L-7.6 2.5 L-15.2 -4.9 L-4.7 -6.5 Z" class="bd-dolgu"/>' },
    old: { renk: '#adb5bd', yazi: '#dee2e6', isaret: '<path d="M-3 -16 L4 -7 L-3 0 L5 8 L0 16 M-3 0 L-11 4" class="bd-cizgi"/>' },
    fast: { renk: '#ff922b', isaret: '<path d="M3 -16 L-9 2 H0 L-3 16 L9 -3 H0 Z" class="bd-dolgu"/>' },
    slow: { renk: '#9775fa', isaret: '<path d="M-13 9 C -13 -9, 9 -11, 9 2 C 9 10, -3 10, -3 3 C -3 -2, 3 -2, 3 2 M-15 10 H14 C 16 10, 16 4, 13 2" class="bd-cizgi"/>' }
  };
  // Ada 3's Sihirli Değnek Atölyesi (degnek.js) uses these wands too, with tips of its own (ASA3: its words' looks)
  const ASA3 = {
    tall: { renk: '#4dabf7', isaret: '<path d="M0 -16 L12 -2 H5 V15 H-5 V-2 H-12 Z" class="bd-dolgu"/>' },
    short: { renk: '#ff922b', isaret: '<path d="M0 16 L12 2 H5 V-15 H-5 V2 H-12 Z" class="bd-dolgu"/>' },
    young: { renk: '#51cf66', isaret: '<path d="M0 15 V-1" class="bd-cizgi"/><path d="M0 -1 C -1 -11, -12 -15, -16 -8 C -13 -2, -5 1, 0 -1 Z M0 -1 C 1 -11, 12 -15, 16 -8 C 13 -2, 5 1, 0 -1 Z" class="bd-dolgu"/>' },
    old: { renk: '#adb5bd', yazi: '#dee2e6', isaret: '<path d="M-10 -14 H10 L2 0 L10 14 H-10 L-2 0 Z" class="bd-dolgu"/><path d="M-13 -15 H13 M-13 15 H13" class="bd-cizgi"/>' },
    fat: { renk: '#9775fa', isaret: '<ellipse rx="6" ry="11" class="bd-dolgu"/><path d="' + ok(9, 0, 18, 0) + ok(-9, 0, -18, 0) + '" class="bd-cizgi"/>' },
    slim: { renk: '#22b8cf', isaret: '<rect x="-2" y="-12" width="4" height="24" rx="2" class="bd-dolgu"/><path d="' + ok(18, 0, 7, 0) + ok(-18, 0, -7, 0) + '" class="bd-cizgi"/>' },
    strong: { renk: '#fa5252', isaret: '<path d="M3 -16 L-9 2 H0 L-3 16 L9 -3 H0 Z" class="bd-dolgu"/>' },
    weak: { renk: '#d4bb6a', yazi: '#f1e3a6', isaret: '<rect x="-14" y="-8" width="25" height="16" rx="3" class="bd-cizgi"/><rect x="11" y="-4" width="4" height="8" rx="1" class="bd-dolgu"/><rect x="-10" y="-4" width="5" height="8" rx="1" class="bd-dolgu"/>' }
  };
  // a wand (the owner, 0.315.0: no wands, a child must not learn that a drink changes the body): a wooden stick with gold bands,
  // leaning to the right, and on its top a glowing orb in the word's colour with the word's sign in it (p: { renk, isaret })
  let sira = 0;
  function asa(p) {
    if (typeof p === 'string') p = ASA[p];
    const id = 'bd-k' + (++sira), X = 5, Y = -15, R = 26;
    return '<g class="bd-asa"><radialGradient id="' + id + '"><stop offset="0" stop-color="' + p.renk + '" stop-opacity=".95"/><stop offset=".55" stop-color="' + p.renk + '" stop-opacity=".4"/>' +
      '<stop offset="1" stop-color="' + p.renk + '" stop-opacity="0"/></radialGradient>' +
      '<circle class="bd-asa-hale" cx="' + X + '" cy="' + Y + '" r="' + (R + 16) + '" fill="url(#' + id + ')"/>' +
      '<path d="M-15 44 L' + (X - 6) + ' ' + (Y + 18) + '" stroke="' + CIZGI + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M-15 44 L' + (X - 6) + ' ' + (Y + 18) + '" stroke="#a0673a" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M-13 38 L-11 32 M' + (X - 11) + ' ' + (Y + 33) + ' L' + (X - 9) + ' ' + (Y + 27) + '" stroke="#ffd43b" stroke-width="7.5"/>' +
      '<circle cx="' + X + '" cy="' + Y + '" r="' + R + '" fill="' + p.renk + '" stroke="' + CIZGI + '" stroke-width="4"/>' +
      '<ellipse cx="' + (X - 10) + '" cy="' + (Y - 12) + '" rx="6" ry="4" fill="#fff" opacity=".6" transform="rotate(-30 ' + (X - 10) + ' ' + (Y - 12) + ')"/>' +
      '<g transform="translate(' + X + ' ' + Y + ') scale(1.02)">' + p.isaret + '</g>' +
      '<path class="bd-asa-isilti" d="M' + (X + 27) + ' ' + (Y - 25) + ' l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z M' + (X - 31) + ' ' + (Y - 12) + ' l1.4 3.5 l3.5 1.4 l-3.5 1.4 l-1.4 3.5 l-1.4 -3.5 l-3.5 -1.4 l3.5 -1.4 Z" fill="#fff"/></g>';
  }

  /* ---------- the cup and its straw, in the cups' frame (712 × 624) ---------- */
  // the cup's outline (its left and right at the rim, the rim's top, its bottom; the rim's ellipse: middle, half width, half height)
  const BARDAK = { W: 712, H: 624, sol: 98, sag: 606, ust: 37, alt: 586, agiz: { cx: 352, cy: 90, rx: 254, ry: 47 } };
  // the straw: its width and the heights of its two pieces in the frame, the point inside the glass it leans from, its lean
  // (degrees, its top to the right), and how far its top stands above the rim's top
  const PIPET = { w: 56, uc: 47, desen: 73, x: 440, y: 330, aci: 12, boy: 140 };
  // what every wand changes (the rest stays as the plain cup): s its size, boy the straw's height over the rim, hot and cold
  // the red and the frozen cup, hiz the platform's speed; pipet: the spell is on the straw (its glow), not on the cup
  // (dirty, new, old: the cup's other pictures; clean: soap bubbles and a shine; sal: the snail of SLOW)
  const DUZ = { s: 1, boy: PIPET.boy, hot: 0, cold: 0, dirty: 0, new: 0, old: 0, clean: 0, hiz: 1, sal: 0 };
  const EFEKT = { big: { s: 1.42 }, small: { s: 0.5 }, long: { boy: 470 }, short: { boy: 22 }, hot: { hot: 1 }, cold: { cold: 1 },
    clean: { clean: 1 }, dirty: { dirty: 1 }, new: { new: 1 }, old: { old: 1 }, fast: { hiz: 7 }, slow: { hiz: 0.1, sal: 1 } };
  // the cup's pictures for its states (only those of the etap's wands are put in the page)
  const DURUM_RESMI = { hot: 'bardak-hot', cold: 'bardak-cold', dirty: 'bardak-dirty', new: 'bardak-new', old: 'bardak-old' };
  const PIPETE = new Set(['long', 'short']), PLATFORMA = new Set(['fast', 'slow']);
  // how long a spell's cup stays before it turns back into the plain cup (ms)
  const BEKLE = 2500;
  // the wizard's frame: his feet, the star of his wand in both poses, his height from the feet to the hat's tip
  const BUYUCU = { W: 638, H: 624, ayak: { x: 242, y: 608 }, uc: { dur: { x: 409, y: 322 }, asa: { x: 461, y: 122 } }, boy: 600 };
  // the two rooms, in their pictures' pixels: what must stay in sight over the shelf of wands (gor), the wizard's feet and his
  // height, the table's top (its left and right ends: the cup stands in the middle of the part of it in sight), the cup's bottom
  // (on the platform: the platform's foot sits in the middle of the table's top, front to back) and its outline's width, the platform (half width, half height of its top, its thickness)
  const SAHNELER = {
    yatay: { resim: 'oda', W: 1248, H: 832, gor: { x0: 40, x1: 1200, y0: 70, y1: 668 },
      buyucu: { x: 250, y: 652, h: 340 }, masa: { x0: 540, x1: 1180 }, bardak: { y: 528, w: 162 }, platform: { rx: 105, ry: 21, kalin: 18 } },
    dikey: { resim: 'oda-dikey', W: 832, H: 1248, gor: { x0: 120, x1: 712, y0: 150, y1: 790 },
      buyucu: { x: 212, y: 762, h: 330 }, masa: { x0: 352, x1: 818 }, bardak: { y: 643, w: 153 }, platform: { rx: 98, ry: 20, kalin: 17 } }
  };
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  // a spell's word: half a second after the spell's own sound (so the two never cover each other), said once;
  // alive() false stops it (a newer spell, the game closed)
  async function sozSoyle(n, alive) {
    await wait(450);
    if (!alive()) return;
    sus();
    await say(n);
  }
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, draw, alive) => new Promise(resolve => {
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms); draw(k); if (k < 1 && alive()) requestAnimationFrame(step); else resolve(); };
    requestAnimationFrame(step);
  });
  const smooth = q => q * q * (3 - 2 * q);
  const easeOutBack = q => 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2);

  // the spell scroll: a dark violet-blue sheet with a gold edge, rolled at both ends, gold curls in its corners
  const kivrim = (x, y, sx, sy) => '<path d="M' + x + ' ' + y + ' c ' + (sx * 14) + ' 0, ' + (sx * 18) + ' ' + (sy * 12) + ', ' + (sx * 10) + ' ' + (sy * 16) +
    ' c ' + (sx * -5) + ' ' + (sy * 3) + ', ' + (sx * -9) + ' ' + (sy * -2) + ', ' + (sx * -6) + ' ' + (sy * -6) + '" fill="none" stroke="#f3c95b" stroke-width="3" stroke-linecap="round"/>';
  const PARSOMEN = '<svg class="bd-ps-resim" viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden="true"><defs>' +
    '<linearGradient id="bd-ps-z" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#372470"/><stop offset="1" stop-color="#1a1d4d"/></linearGradient>' +
    '<linearGradient id="bd-ps-r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1c1545"/><stop offset=".5" stop-color="#4a3594"/><stop offset="1" stop-color="#1c1545"/></linearGradient></defs>' +
    '<path d="M24 16 C 120 8, 280 24, 376 16 V134 C 280 142, 120 126, 24 134 Z" fill="url(#bd-ps-z)" stroke="#f3c95b" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M38 28 C 130 21, 270 35, 362 28 V122 C 270 129, 130 115, 38 122 Z" fill="none" stroke="#f3c95b" stroke-opacity=".55" stroke-width="2"/>' +
    kivrim(42, 34, 1, 1) + kivrim(358, 34, -1, 1) + kivrim(42, 116, 1, -1) + kivrim(358, 116, -1, -1) +
    '<rect x="6" y="6" width="26" height="138" rx="12" fill="url(#bd-ps-r)" stroke="#f3c95b" stroke-width="4"/>' +
    '<rect x="368" y="6" width="26" height="138" rx="12" fill="url(#bd-ps-r)" stroke="#f3c95b" stroke-width="4"/>' +
    '<path d="M13 14 V136 M375 14 V136" stroke="#ffffff" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/></svg>';

  // the snail of SLOW, about 40 long, its foot at (0, 0), facing right
  const SALYANGOZ = '<path d="M-20 0 C -20 -6, 8 -6, 14 -8 L 18 -16 M 14 -8 L 22 -13 M 12 -6 C 20 -6, 22 0, 16 0 Z" fill="#c9b37e" stroke="#4a3b1f" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<circle cx="18" cy="-16" r="2" fill="#4a3b1f"/><circle cx="22" cy="-13" r="2" fill="#4a3b1f"/>' +
    '<circle cx="-4" cy="-13" r="11" fill="#d9822b" stroke="#4a3b1f" stroke-width="2.4"/>' +
    '<path d="M-4 -13 m 0 -6 a 6 6 0 1 1 -5 9 a 4 4 0 1 1 6 -5" fill="none" stroke="#4a3b1f" stroke-width="2" stroke-linecap="round"/>';

  /* ---------- every spell's own sound, made with Web Audio (no recording): BIG rises, SMALL falls, LONG and SHORT a short
     whistle up and down, HOT a sizzle, COLD an icy chime, FAST a quick run of notes, SLOW a low wobble ---------- */
  function sesEfekti(n) {
    const ctx = typeof playCue !== 'undefined' && playCue.isOn?.() ? playCue.context?.() : null;
    if (!ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime;
    const ton = (type, f0, f1, at, dur, vol = 0.18) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t + at);
      o.frequency.exponentialRampToValueAtTime(f1, t + at + dur);
      g.gain.setValueAtTime(0.0001, t + at);
      g.gain.exponentialRampToValueAtTime(vol, t + at + Math.min(0.04, dur / 4));
      g.gain.exponentialRampToValueAtTime(0.0001, t + at + dur);
      o.connect(g).connect(ctx.destination);
      o.start(t + at); o.stop(t + at + dur + 0.02);
    };
    const hisirti = (dur, freq, vol) => {
      const len = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (Math.random() < 0.08 ? 1 : 0.35);
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = buf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.8;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(f).connect(g).connect(ctx.destination);
      src.start(t);
    };
    if (n === 'big') { ton('sine', 260, 820, 0, 0.55); ton('triangle', 390, 1230, 0.02, 0.5, 0.06); }
    else if (n === 'small') { ton('sine', 900, 240, 0, 0.5); ton('triangle', 1350, 360, 0.02, 0.45, 0.06); }
    else if (n === 'long') ton('triangle', 520, 1250, 0, 0.42, 0.14);
    else if (n === 'short') ton('triangle', 1250, 520, 0, 0.24, 0.14);
    else if (n === 'hot') { hisirti(0.75, 3800, 0.22); ton('sawtooth', 120, 90, 0, 0.3, 0.04); }
    else if (n === 'cold') [1568, 2093, 2637, 3136].forEach((f, i) => ton('sine', f, f * 0.995, i * 0.08, 0.7, 0.09));
    else if (n === 'clean') for (let i = 0; i < 7; i++) { const f = 700 + Math.random() * 900; ton('sine', f, f * 1.6, i * 0.07, 0.07, 0.1); }
    else if (n === 'dirty') { hisirti(0.35, 420, 0.3); ton('sine', 150, 55, 0, 0.3, 0.2); }
    else if (n === 'new') [1047, 1319, 1568, 2093].forEach((f, i) => ton('triangle', f, f, i * 0.07, 0.35, 0.09));
    else if (n === 'old') { ton('sawtooth', 165, 112, 0, 0.6, 0.05); ton('sawtooth', 172, 104, 0.12, 0.55, 0.04); }
    else if (n === 'fast') [660, 784, 988, 1175, 1319].forEach((f, i) => ton('square', f, f, i * 0.05, 0.08, 0.05));
    else if (n === 'slow') { ton('sine', 220, 150, 0, 0.9, 0.16); ton('sine', 230, 160, 0.05, 0.85, 0.08); }
  }

  function oyna(c) {
    const live = { on: true };
    const alive = () => live.on;
    const zitler = c.zitler;
    const tr = new Map((c.kelimeler || []).map(([en, t]) => [en, t]));
    let S = SAHNELER.dikey;
    const kid = 'bd-ag' + (++sira), pid = 'bd-pd' + sira;
    // the opposites in pairs (big, small · long, short · …): a pair stands together on the shelf
    const durumlar = Object.keys(DURUM_RESMI).filter(d => zitler.includes(d));
    const ciftler = [];
    for (let i = 0; i < zitler.length; i += 2) ciftler.push(zitler.slice(i, i + 2));
    c.stage.innerHTML = '<div class="rk bd"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '</div>' +
      '<div class="rk-alan"><div class="rk-yansimalar" aria-hidden="true">' + '<i></i>'.repeat(8) + '</div><div class="rk-resim bd-resim">' +
      '<div class="bd-buyucu"><img class="on" data-poz="dur" src="' + RESIM('buyucu') + '" alt="Büyücü" draggable="false">' +
      '<img data-poz="asa" src="' + RESIM('buyucu-asa') + '" alt="" draggable="false"></div>' +
      '<svg class="bd-ust"><defs><clipPath id="' + kid + '"><path d="M-3000 -6000 H4000 V' + BARDAK.agiz.cy + ' H' + (BARDAK.agiz.cx + BARDAK.agiz.rx) +
        ' A' + BARDAK.agiz.rx + ' ' + BARDAK.agiz.ry + ' 0 0 1 ' + (BARDAK.agiz.cx - BARDAK.agiz.rx) + ' ' + BARDAK.agiz.cy + ' H-3000 Z"/></clipPath>' +
        '<pattern id="' + pid + '" patternUnits="userSpaceOnUse" width="' + PIPET.w + '" height="' + PIPET.desen + '">' +
        '<image href="' + RESIM('pipet-desen') + '" width="' + PIPET.w + '" height="' + PIPET.desen + '" preserveAspectRatio="none"/></pattern>' +
        '<radialGradient id="' + kid + 'p" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#9f8cff"/><stop offset="1" stop-color="#5b45c4"/></radialGradient>' +
        '<radialGradient id="' + kid + 'h"><stop offset="0" stop-color="#fff3bf" stop-opacity=".95"/><stop offset=".45" stop-color="#ffd43b" stop-opacity=".6"/>' +
        '<stop offset="1" stop-color="#ffd43b" stop-opacity="0"/></radialGradient><filter id="' + kid + 'b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>' +
        '<clipPath id="' + kid + 'c"><path d="M' + BARDAK.sol + ' ' + (BARDAK.ust + 20) + ' H' + BARDAK.sag + ' L' + (BARDAK.sag - 50) + ' ' + (BARDAK.alt - 10) + ' H' + (BARDAK.sol + 50) + ' Z"/></clipPath></defs>' +
      '<g class="bd-platform"><ellipse class="bd-golge" filter="url(#' + kid + 'b)"/><ellipse class="bd-isik" filter="url(#' + kid + 'b)"/><path class="bd-yan"/><ellipse class="bd-ust-yuz" fill="url(#' + kid + 'p)"/><ellipse class="bd-kenar"/><g class="bd-yildizlar"></g><ellipse class="bd-p-hale" fill="url(#' + kid + 'h)" opacity="0"/></g>' +
      '<g class="bd-salyangoz" opacity="0">' + SALYANGOZ + '</g>' +
      '<g class="bd-kar-arka"></g>' +
      '<g class="bd-bardak"><g class="bd-bardak-ic"><ellipse class="bd-hale" cx="' + BARDAK.agiz.cx + '" cy="' + ((BARDAK.ust + BARDAK.alt) / 2) + '" rx="420" ry="400" fill="url(#' + kid + 'h)" opacity="0"/>' +
        '<rect class="bd-dokun" x="' + BARDAK.sol + '" y="' + (BARDAK.ust - 60) + '" width="' + (BARDAK.sag - BARDAK.sol) + '" height="' + (BARDAK.alt - BARDAK.ust + 60) + '"/>' +
        '<image href="' + RESIM('bardak') + '" width="' + BARDAK.W + '" height="' + BARDAK.H + '"/>' +
        durumlar.map(d => '<image data-durum="' + d + '" href="' + RESIM(DURUM_RESMI[d]) + '" width="' + BARDAK.W + '" height="' + BARDAK.H + '" opacity="0"/>').join('') +
        '<g clip-path="url(#' + kid + 'c)"><rect class="bd-isilti-bant" x="-80" y="-100" width="70" height="900" fill="#fff" opacity="0" transform="rotate(18)"/></g>' +
        '<g class="bd-kopuk"></g>' +
        '<g clip-path="url(#' + kid + ')"><g class="bd-pipet"><ellipse class="bd-pipet-hale" cx="0" rx="120" fill="url(#' + kid + 'h)" opacity="0"/>' +
        '<rect class="bd-pipet-govde" x="' + (-PIPET.w / 2) + '" width="' + PIPET.w + '" fill="url(#' + pid + ')"/>' +
        '<image class="bd-pipet-uc" href="' + RESIM('pipet-uc') + '" x="' + (-PIPET.w / 2) + '" width="' + PIPET.w + '" height="' + PIPET.uc + '" preserveAspectRatio="none"/></g></g>' +
        '<g class="bd-buhar"></g></g></g>' +
      '<g class="bd-kar"></g><g class="bd-sinekler"></g><g class="bd-ruzgar"></g><g class="bd-isiltilar"></g><g class="bd-kivilcim"></g></svg></div>' +
      '<button type="button" class="rk-atla" aria-label="Atla">Atla »</button>' +
      '<div class="rk-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button><div class="bd-raf">' +
      ciftler.map((cf, i) => '<div class="bd-cift" data-i="' + i + '">' + cf.map((n, j) => (j ? '<i class="bd-cift-ok" aria-hidden="true">↔</i>' : '') +
        '<button type="button" class="bd-dugme" data-n="' + n + '" aria-label="' + n + '"><svg viewBox="-40 -48 80 96" aria-hidden="true">' + asa(n) +
        '</svg><b lang="en">' + n.toUpperCase() + '</b><i class="rk-tik" aria-hidden="true">✓</i></button>').join('') + '</div>').join('') + '</div></div></div></div>';
    const root = c.stage.querySelector('.bd'), alan = root.querySelector('.rk-alan'), resim = root.querySelector('.rk-resim');
    const buyucu = root.querySelector('.bd-buyucu'), pozlar = [...buyucu.querySelectorAll('img')];
    const ust = root.querySelector('.bd-ust'), yansimalar = [...root.querySelectorAll('.rk-yansimalar i')];
    const alt = root.querySelector('.rk-alt'), ileri = root.querySelector('.rk-ileri'), raf = root.querySelector('.bd-raf');
    const atla = root.querySelector('.rk-atla');
    const buttons = new Map([...root.querySelectorAll('.bd-dugme')].map(b => [b.dataset.n, b]));
    const q = sel => root.querySelector(sel);
    const bardakG = q('.bd-bardak'), bardakIc = q('.bd-bardak-ic'), hale = q('.bd-hale'), pHale = q('.bd-p-hale');
    const durumResimleri = durumlar.map(d => [d, q('[data-durum="' + d + '"]')]);
    const bant = q('.bd-isilti-bant'), kopukG = q('.bd-kopuk'), sineklerG = q('.bd-sinekler'), ruzgarG = q('.bd-ruzgar'), isiltiG = q('.bd-isiltilar');
    const salyangoz = q('.bd-salyangoz');
    const pipetG = q('.bd-pipet'), pipetGovde = q('.bd-pipet-govde'), pipetUc = q('.bd-pipet-uc'), pipetHale = q('.bd-pipet-hale'), desen = q('#' + pid);
    const buharG = q('.bd-buhar'), karG = q('.bd-kar'), karArka = q('.bd-kar-arka'), kivilcimG = q('.bd-kivilcim');
    const yildizG = q('.bd-yildizlar');
    const SVGNS = 'http://www.w3.org/2000/svg';
    const svgEl = (tag, attrs = {}) => { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };

    /* ---------- the room: it fills the box, cut at its sides rather than leaving out the rug or the table ---------- */
    let olcek = 1, sol = 0, ustY = 0, busy = false, BX = 0;
    function sahneKur(ad) {
      S = SAHNELER[ad];
      resim.style.backgroundImage = 'url(' + RESIM(S.resim) + ')';
      for (const y of yansimalar) y.style.backgroundImage = resim.style.backgroundImage;
      ust.setAttribute('viewBox', '0 0 ' + S.W + ' ' + S.H);
      const pct = (v, of) => (v / of * 100).toFixed(3) + '%';
      const k = S.buyucu.h / BUYUCU.boy;
      Object.assign(buyucu.style, { left: pct(S.buyucu.x - BUYUCU.ayak.x * k, S.W), top: pct(S.buyucu.y - BUYUCU.ayak.y * k, S.H),
        width: pct(BUYUCU.W * k, S.W), height: pct(BUYUCU.H * k, S.H) });
    }
    function yerlestir() {
      if (!resim.isConnected) return;
      const w = alan.clientWidth, h = alan.clientHeight;
      if (!w || !h) return;
      const ad = w / h > 1.05 ? 'yatay' : 'dikey';
      raf.classList.toggle('genis', ad === 'yatay' || w >= 600);
      if (SAHNELER[ad] !== S || !resim.style.backgroundImage) sahneKur(ad);
      const G = S.gor, t = alt.offsetHeight;
      const s = Math.min(Math.max(w / S.W, h / S.H), w / (G.x1 - G.x0), Math.max(80, h - t - 8) / (G.y1 - G.y0));
      const cw = S.W * s, ch = S.H * s;
      let left = w / 2 - (G.x0 + G.x1) / 2 * s;
      left = cw >= w ? Math.max(w - cw, Math.min(0, left)) : (w - cw) / 2;
      // its bottom at the box's bottom (the floor goes on under the shelf), unless that would hide the table under the shelf
      let top = h - ch;
      if (top + G.y1 * s > h - t - 8) top = h - t - 8 - G.y1 * s;
      if (top + G.y0 * s < 0) top = -G.y0 * s;
      olcek = s; sol = left; ustY = top;
      Object.assign(resim.style, { width: Math.round(cw) + 'px', height: Math.round(ch) + 'px', left: Math.round(left) + 'px', top: Math.round(top) + 'px' });
      // the cup in the middle of the part of the table in sight, its platform never over the table's ends
      const m = S.masa, P = S.platform;
      const g0 = Math.max(m.x0, -left / s), g1 = Math.min(m.x1, (w - left) / s);
      BX = Math.max(m.x0 + P.rx + 8, Math.min(m.x1 - P.rx - 8, (g0 + g1) / 2));
      platformKur();
      ciz();
      // mirrored copies at its sides and under it (the floor); above it the dark of the ceiling
      let k = 0;
      for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) {
        if (!dx && !dy) continue;
        const el = yansimalar[k++], x = left + dx * cw, y = top + dy * ch;
        const shows = dy >= 0 && x < w && x + cw > 0 && y < h && y + ch > 0;
        el.hidden = !shows;
        if (shows) Object.assign(el.style, { left: Math.round(x) + 'px', top: Math.round(y) + 'px', width: Math.round(cw) + 'px', height: Math.round(ch) + 'px',
          transform: 'scale(' + (dx ? -1 : 1) + ',' + (dy ? -1 : 1) + ')' });
      }
      parsomenYer();
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);
    // a point of the room in the box's pixels
    const kutu = p => ({ x: sol + p.x * olcek, y: ustY + p.y * olcek });

    /* ---------- the magic platform: a disc whose stars go round its side ---------- */
    const YILDIZ = 10;
    const yildizlar = [];
    function platformKur() {
      const P = S.platform, b = S.bardak, cy = b.y + 4;
      const isik = q('.bd-isik'), golge = q('.bd-golge');
      isik.setAttribute('cx', BX); isik.setAttribute('cy', cy + P.kalin + 2);
      isik.setAttribute('rx', P.rx * 1.08); isik.setAttribute('ry', P.ry * 1.1);
      // its shadow on the table, a little in front of its foot
      golge.setAttribute('cx', BX + P.rx * 0.05); golge.setAttribute('cy', cy + P.kalin + P.ry * 0.25);
      golge.setAttribute('rx', P.rx * 1.18); golge.setAttribute('ry', P.ry * 1.25);
      pHale.setAttribute('cx', BX); pHale.setAttribute('cy', cy + P.kalin / 2); pHale.setAttribute('rx', P.rx * 1.7); pHale.setAttribute('ry', P.ry * 3.2);
      q('.bd-yan').setAttribute('d', 'M' + (BX - P.rx) + ' ' + cy + ' V' + (cy + P.kalin) + ' A' + P.rx + ' ' + P.ry + ' 0 0 0 ' + (BX + P.rx) + ' ' + (cy + P.kalin) +
        ' V' + cy + ' Z');
      for (const sel of ['.bd-ust-yuz', '.bd-kenar']) { const e = q(sel); e.setAttribute('cx', BX); e.setAttribute('cy', cy); e.setAttribute('rx', P.rx); e.setAttribute('ry', P.ry); }
      if (!yildizlar.length) for (let i = 0; i < YILDIZ; i++) {
        const e = svgEl('text', { class: 'bd-yildiz', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
        e.textContent = '★';
        yildizG.append(e); yildizlar.push(e);
      }
      for (const e of yildizlar) e.setAttribute('font-size', P.kalin * 0.85);
    }
    let aci = 0;
    function platformDon(dt) {
      aci += dt * 0.7 * cur.hiz;
      const P = S.platform, cy = S.bardak.y + 4 + P.kalin / 2;
      yildizlar.forEach((e, i) => {
        const a = aci + i * Math.PI * 2 / YILDIZ, sn = Math.sin(a);
        if (sn < 0.05) { e.setAttribute('opacity', 0); return; }
        e.setAttribute('x', (BX + Math.cos(a) * P.rx * 0.97).toFixed(1));
        e.setAttribute('y', (cy + sn * P.ry).toFixed(1));
        e.setAttribute('opacity', Math.min(1, sn * 2.2).toFixed(2));
      });
    }

    /* ---------- the cup ---------- */
    const cur = { ...DUZ };
    let titreX = 0;
    let kelime = null;
    const olc = () => S.bardak.w / (BARDAK.sag - BARDAK.sol);
    // the straw's length in the frame, from its point inside the glass to its top
    const pipetBoy = boy => (PIPET.y - (BARDAK.ust - boy)) / Math.cos(PIPET.aci * Math.PI / 180);
    function ciz() {
      const b = S.bardak, k = olc() * cur.s;
      bardakG.setAttribute('transform', 'translate(' + (BX + titreX).toFixed(1) + ' ' + b.y + ') scale(' + k.toFixed(4) + ') translate(' + (-(BARDAK.sol + BARDAK.sag) / 2) + ' ' + (-BARDAK.alt) + ')');
      for (const [d, el] of durumResimleri) el.setAttribute('opacity', cur[d].toFixed(3));
      // the straw: from its point inside the glass up to boy over the rim's top, leaning
      const L = pipetBoy(cur.boy);
      pipetG.setAttribute('transform', 'translate(' + PIPET.x + ' ' + PIPET.y + ') rotate(' + PIPET.aci + ')');
      pipetUc.setAttribute('y', (-L).toFixed(1));
      pipetGovde.setAttribute('y', (-L + PIPET.uc - 1).toFixed(1));
      pipetGovde.setAttribute('height', Math.max(0, L - PIPET.uc + 1).toFixed(1));
      desen.setAttribute('patternTransform', 'translate(' + (-PIPET.w / 2) + ' ' + (-L + PIPET.uc - 1).toFixed(1) + ')');
      // the straw's glow: along the part of it over the rim
      const g = (L - (PIPET.y - BARDAK.ust) / Math.cos(PIPET.aci * Math.PI / 180)) / 2 + 40;
      pipetHale.setAttribute('cy', (-L + g - 20).toFixed(1));
      pipetHale.setAttribute('ry', Math.max(70, g + 40).toFixed(1));
    }
    // a point of the cup's frame in the room (the cup as it is now)
    const odada = p => { const k = olc() * cur.s; return { x: BX + (p.x - (BARDAK.sol + BARDAK.sag) / 2) * k, y: S.bardak.y + (p.y - BARDAK.alt) * k }; };
    const bardakOrta = () => odada({ x: BARDAK.agiz.cx, y: (BARDAK.ust + BARDAK.alt) / 2 });
    const pipetTepe = () => {
      const r = PIPET.aci * Math.PI / 180, L = pipetBoy(cur.boy) * 0.8;
      return odada({ x: PIPET.x + Math.sin(r) * L, y: PIPET.y - Math.cos(r) * L });
    };

    // steam rising from the hot cup (in the cup's frame) and snow falling around the cold one (in the room)
    const buharlar = [], karlar = [];
    let buharSaat = 0, karSaat = 0;
    function efektler(dt) {
      buharSaat += dt * cur.hot;
      while (buharSaat > 0.16) {
        buharSaat -= 0.16;
        const e = svgEl('ellipse', { class: 'bd-buhar-top' });
        buharG.append(e);
        buharlar.push({ e, x: BARDAK.agiz.cx + (Math.random() - 0.5) * BARDAK.agiz.rx * 1.3, y: BARDAK.agiz.cy - 10, t: 0, f: Math.random() * 6, r: 22 + Math.random() * 16 });
      }
      for (let i = buharlar.length - 1; i >= 0; i--) {
        const p = buharlar[i];
        p.t += dt;
        const life = 2.2;
        if (p.t > life) { p.e.remove(); buharlar.splice(i, 1); continue; }
        const k = p.t / life;
        p.e.setAttribute('cx', (p.x + Math.sin(p.f + p.t * 3) * 18).toFixed(1));
        p.e.setAttribute('cy', (p.y - p.t * 150).toFixed(1));
        p.e.setAttribute('rx', (p.r * (1 + k)).toFixed(1));
        p.e.setAttribute('ry', (p.r * 0.7 * (1 + k)).toFixed(1));
        p.e.setAttribute('opacity', (Math.sin(k * Math.PI) * 0.55 * Math.min(1, cur.hot * 1.5)).toFixed(3));
      }
      karSaat += dt * cur.cold;
      while (karSaat > 0.12) {
        karSaat -= 0.12;
        const arka = Math.random() < 0.4;
        const e = svgEl('path', { class: 'bd-kar-tane', d: kar(8, 3.5) });
        (arka ? karArka : karG).append(e);
        const b = S.bardak, w = b.w * 2.1;
        karlar.push({ e, x: BX + (Math.random() - 0.5) * w, y: b.y - b.w * 1.5 - Math.random() * 40, t: 0, v: 50 + Math.random() * 40, f: Math.random() * 6,
          s: (arka ? 0.7 : 1) * (0.8 + Math.random() * 0.8) * b.w / 230, d: Math.random() * 360 });
      }
      for (let i = karlar.length - 1; i >= 0; i--) {
        const p = karlar[i];
        p.t += dt;
        const y = p.y + p.t * p.v * p.s;
        if (y > S.bardak.y + 10 || p.t > 6) { p.e.remove(); karlar.splice(i, 1); continue; }
        p.e.setAttribute('transform', 'translate(' + (p.x + Math.sin(p.f + p.t * 1.6) * 14).toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (p.d + p.t * 40).toFixed(0) + ') scale(' + p.s.toFixed(2) + ')');
        p.e.setAttribute('opacity', (Math.min(1, p.t * 3) * Math.min(1, cur.cold * 1.5)).toFixed(2));
      }
    }

    // CLEAN: soap bubbles rising in the glass and popping, a shine sweeping over it; CLEAN and NEW: sparkles round it;
    // DIRTY: flies buzzing round it; OLD: dust drifting down; FAST: wind lines at its sides and the cup trembles; SLOW: a snail
    const kopukler = [], isiltilar2 = [], tozlar = [];
    // CLEAN's heap of foam: big soap bubbles piled over the rim and running down the glass (in the cup's frame), each with its
    // own wobble; it swells in with the spell and goes with it
    const tepe = [];
    if (zitler.includes('clean')) {
      const A = BARDAK.agiz, rnd = (a, b) => a + Math.random() * (b - a);
      for (let i = 0; i < 34; i++) {
        const u = i / 34, kenar = i % 5 === 4;
        const x = kenar ? (i % 2 ? BARDAK.sol + rnd(10, 60) : BARDAK.sag - rnd(10, 60)) : A.cx + (u - 0.5) * 2 * A.rx * rnd(0.85, 1.1);
        const y = kenar ? A.cy + rnd(40, 220) : A.cy + rnd(-70, 20) - Math.cos((u - 0.5) * Math.PI) * 50;
        const r = kenar ? rnd(16, 28) : rnd(26, 52);
        const e = svgEl('circle', { class: 'bd-kopuk-tepe', r });
        tepe.push({ e, x, y, r, f: Math.random() * 6, gec: Math.random() * 0.35 });
      }
    }
    let kopukSaat = 0, isiltiSaat = 0, tozSaat = 0, bantX = -200, salX = -1;
    const SINEK = 3, sinekler = [];
    for (let i = 0; i < SINEK && durumlar.includes('dirty'); i++) {
      const g = svgEl('g', { class: 'bd-sinek' });
      g.innerHTML = '<ellipse class="bd-kanat" cx="-2" cy="-4" rx="3.2" ry="5" transform="rotate(-25 -2 -4)"/><ellipse class="bd-kanat" cx="2" cy="-4" rx="3.2" ry="5" transform="rotate(25 2 -4)"/>' +
        '<ellipse cx="0" cy="0" rx="4.4" ry="3.4" fill="#1b1b1f"/><circle cx="4" cy="-1" r="2.4" fill="#1b1b1f"/>';
      sineklerG.append(g);
      sinekler.push({ g, a: i * 2.1, v: 1.4 + i * 0.35, f: Math.random() * 6 });
    }
    const ruzgarlar = [];
    for (let i = 0; i < 8 && zitler.includes('fast'); i++) {
      const e = svgEl('path', { class: 'bd-ruzgar-cizgi' });
      ruzgarG.append(e);
      ruzgarlar.push({ e, yon: i % 2 ? 1 : -1, y: 0.15 + (i >> 1) * 0.22, f: Math.random() });
    }
    function efektler2(dt, t) {
      const b = S.bardak, k = olc() * cur.s, R = b.w * cur.s / 2, orta = bardakOrta();
      // the heap of foam
      if (tepe.length) {
        if (cur.clean > 0.01 && !tepe[0].e.isConnected) for (const f of tepe) kopukG.append(f.e);
        for (const f of tepe) {
          const k = Math.max(0, Math.min(1, (cur.clean - f.gec) / (1 - f.gec)));
          f.e.setAttribute('cx', (f.x + Math.sin(t * 1.7 + f.f) * 5).toFixed(1));
          f.e.setAttribute('cy', (f.y + Math.cos(t * 1.3 + f.f) * 4).toFixed(1));
          f.e.setAttribute('r', (f.r * easeOutBack(k)).toFixed(1));
          f.e.setAttribute('opacity', Math.min(1, k * 2).toFixed(2));
        }
        if (cur.clean <= 0.01 && tepe[0].e.isConnected) for (const f of tepe) f.e.remove();
      }
      // soap bubbles, in the cup's frame
      kopukSaat += dt * cur.clean * 1.6;
      while (kopukSaat > 0.07) {
        kopukSaat -= 0.07;
        const r = 22 + Math.random() * 30;
        const e = svgEl('circle', { class: 'bd-kopuk-top', r });
        kopukG.append(e);
        kopukler.push({ e, x: BARDAK.sol + 70 + Math.random() * (BARDAK.sag - BARDAK.sol - 140), y: BARDAK.alt - 40 - Math.random() * 120, t: 0, v: 110 + Math.random() * 90, r });
      }
      for (let i = kopukler.length - 1; i >= 0; i--) {
        const p = kopukler[i];
        p.t += dt;
        const y = p.y - p.t * p.v;
        if (y < BARDAK.ust - 90 || p.t > 3) { p.e.remove(); kopukler.splice(i, 1); continue; }
        p.e.setAttribute('cx', (p.x + Math.sin(p.t * 4 + p.r) * 10).toFixed(1));
        p.e.setAttribute('cy', y.toFixed(1));
        p.e.setAttribute('opacity', (Math.min(1, p.t * 4) * Math.min(1, (y - BARDAK.ust + 90) / 60) * Math.min(1, cur.clean * 1.4) * 0.95).toFixed(2));
      }
      // the shine sweeping over the glass
      if (cur.clean > 0.3) { bantX += dt * 700; if (bantX > BARDAK.W + 200) bantX = -200; }
      bant.setAttribute('x', bantX.toFixed(0));
      bant.setAttribute('opacity', (Math.max(0, cur.clean - 0.3) * 0.6).toFixed(2));
      // sparkles round the cup (clean, new)
      isiltiSaat += dt * (cur.clean + cur.new);
      while (isiltiSaat > 0.15) {
        isiltiSaat -= 0.15;
        const e = svgEl('text', { class: 'bd-isilti', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
        e.textContent = '✦';
        e.setAttribute('fill', cur.new > cur.clean ? '#ffd43b' : '#ffffff');
        isiltiG.append(e);
        const a = Math.random() * Math.PI * 2;
        isiltilar2.push({ e, x: orta.x + Math.cos(a) * R * (0.8 + Math.random() * 0.5), y: orta.y + Math.sin(a) * R * (0.9 + Math.random() * 0.4), t: 0, s: b.w * (0.12 + Math.random() * 0.1) });
      }
      for (let i = isiltilar2.length - 1; i >= 0; i--) {
        const p = isiltilar2[i];
        p.t += dt;
        if (p.t > 0.9) { p.e.remove(); isiltilar2.splice(i, 1); continue; }
        const v = Math.sin(p.t / 0.9 * Math.PI);
        p.e.setAttribute('x', p.x.toFixed(1)); p.e.setAttribute('y', p.y.toFixed(1));
        p.e.setAttribute('font-size', (p.s * (0.4 + v)).toFixed(1));
        p.e.setAttribute('opacity', (v * Math.min(1, (cur.clean + cur.new) * 1.5)).toFixed(2));
      }
      // flies buzzing round the dirty cup
      for (const f of sinekler) {
        f.a += dt * f.v;
        const x = orta.x + Math.cos(f.a) * R * 1.3 + Math.sin(t * 7 + f.f) * 6, y = orta.y - R * 0.5 + Math.sin(f.a * 1.7 + f.f) * R * 0.55;
        const kanat = 0.4 + Math.abs(Math.sin(t * 60 + f.f)) * 0.6, sc = b.w / 55;
        f.g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (Math.cos(f.a) < 0 ? sc : -sc).toFixed(2) + ' ' + sc.toFixed(2) + ')');
        f.g.querySelectorAll('.bd-kanat').forEach(w => w.setAttribute('ry', (5 * kanat).toFixed(2)));
        f.g.setAttribute('opacity', Math.min(1, cur.dirty * 1.3).toFixed(2));
      }
      // dust drifting down round the old cup
      tozSaat += dt * cur.old;
      while (tozSaat > 0.07) {
        tozSaat -= 0.07;
        const e = svgEl('circle', { class: 'bd-toz', r: (2.5 + Math.random() * 3.5) * b.w / 80 });
        isiltiG.append(e);
        tozlar.push({ e, x: orta.x + (Math.random() - 0.5) * R * 2.6, y: orta.y - R * (1 + Math.random()), t: 0, f: Math.random() * 6 });
      }
      for (let i = tozlar.length - 1; i >= 0; i--) {
        const p = tozlar[i];
        p.t += dt;
        if (p.t > 3.5) { p.e.remove(); tozlar.splice(i, 1); continue; }
        p.e.setAttribute('cx', (p.x + Math.sin(p.t * 1.5 + p.f) * 8).toFixed(1));
        p.e.setAttribute('cy', (p.y + p.t * b.w * 0.18).toFixed(1));
        p.e.setAttribute('opacity', (Math.sin(p.t / 3.5 * Math.PI) * 0.8 * Math.min(1, cur.old * 1.4)).toFixed(2));
      }
      // FAST: wind lines blowing out from the cup's sides, and the cup trembles
      const hizli = Math.max(0, Math.min(1, (cur.hiz - 1) / 5));
      for (const r of ruzgarlar) {
        r.f = (r.f + dt * 1.8) % 1;
        const x0 = BX + r.yon * (R * 0.9 + r.f * R * 1.3), y0 = b.y - R * 2.2 * r.y - 4, L = R * 0.7 * r.yon;
        r.e.setAttribute('d', 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' q ' + (L / 2).toFixed(1) + ' ' + (-R * 0.08).toFixed(1) + ' ' + L.toFixed(1) + ' 0');
        r.e.setAttribute('opacity', (hizli * Math.sin(r.f * Math.PI)).toFixed(2));
        r.e.setAttribute('stroke-width', (b.w / 40).toFixed(1));
      }
      const tx = hizli > 0.02 ? Math.sin(t * 55) * hizli * b.w * 0.012 : 0;
      if (tx !== titreX) { titreX = tx; ciz(); }
      // SLOW: a snail creeping along the table in front of the platform
      if (cur.sal > 0.01) {
        const P = S.platform;
        if (salX < 0) salX = 0;
        salX += dt;
        const x = BX - P.rx * 1.3 + salX * P.rx * 0.06, y = b.y + 4 + P.kalin + P.ry * 1.35, sc = b.w / 80;
        salyangoz.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + sc.toFixed(2) + ')');
      }
      salyangoz.setAttribute('opacity', Math.min(1, cur.sal * 1.5).toFixed(2));
    }

    /* ---------- the spell scroll, floating at the top in the middle ---------- */
    const parsomen = document.createElement('div');
    parsomen.className = 'bd-parsomen';
    parsomen.innerHTML = PARSOMEN + '<div class="bd-ps-isiltilar" aria-hidden="true">' + '<i>✦</i>'.repeat(6) + '</div><div class="bd-ps-yazi"></div>';
    const psYazi = parsomen.querySelector('.bd-ps-yazi'), isiltilar = [...parsomen.querySelectorAll('.bd-ps-isiltilar i')];
    // the sparkles' places on the scroll's edge (% of its box) and their own beat
    const ISILTI = [[8, 4], [92, 6], [30, -4], [70, 98], [4, 90], [96, 92]];
    isiltilar.forEach((e, i) => { e.style.left = ISILTI[i][0] + '%'; e.style.top = ISILTI[i][1] + '%'; });
    function parsomenYaz(n) {
      parsomen.classList.toggle('kelime', !!n);
      if (n) {
        psYazi.innerHTML = '<svg class="bd-ps-asa" viewBox="-40 -48 80 96" aria-hidden="true">' + asa(n) + '</svg>' +
          '<span class="bd-ps-sozler"><b lang="en" style="--c:' + (ASA[n].yazi || ASA[n].renk) + '">' + esc(n.toUpperCase()) + '</b><small lang="tr">' + esc(tr.get(n) || '') + '</small></span>';
      } else psYazi.innerHTML = '<span class="bd-ps-davet">Bir değneğe dokun!</span>';
    }
    async function parsomenCevir(n) {
      await tween(130, k => { psYazi.style.transform = 'scale(' + (1 - k * 0.6).toFixed(3) + ')'; psYazi.style.opacity = String(1 - k); }, alive);
      parsomenYaz(n);
      await tween(260, k => { psYazi.style.transform = 'scale(' + (0.4 + 0.6 * easeOutBack(k)).toFixed(3) + ')'; psYazi.style.opacity = String(Math.min(1, k * 2)); }, alive);
      psYazi.style.transform = ''; psYazi.style.opacity = '';
    }
    parsomenYaz(null);
    alan.append(parsomen);
    // at the top in the middle; lower if ⏭ Atla would be under it
    let psUst = 10;
    function parsomenYer() {
      // (never taller than a quarter of the box: on a phone held sideways it must leave the room in sight)
      const w = alan.clientWidth, pw = Math.max(150, Math.min(w * 0.62, 380, alan.clientHeight * 0.25 * 400 / 150));
      parsomen.style.width = pw + 'px';
      psUst = (w + pw) / 2 > atla.offsetLeft - 6 ? atla.offsetTop + atla.offsetHeight + 6 : 10;
    }
    ingilizceOyunlari.parca.frames((dt, t) => {
      platformDon(dt);
      efektler(dt);
      efektler2(dt, t);
      parsomen.style.transform = 'translate(-50%, ' + (psUst + Math.sin(t * 1.4) * 4).toFixed(1) + 'px) rotate(' + (Math.sin(t * 0.9) * 0.8).toFixed(2) + 'deg)';
      isiltilar.forEach((e, i) => { const v = Math.max(0, Math.sin(t * 2.1 + i * 1.7)); e.style.opacity = (v * v).toFixed(2); e.style.transform = 'translate(-50%, -50%) scale(' + (0.5 + v * 0.7).toFixed(2) + ')'; });
    }, () => live.on && root.isConnected);
    parsomen.onclick = () => { if (kelime) { sus(); say(kelime); } };
    q('.bd-dokun').addEventListener('click', () => {
      if (!kelime || busy) return;
      sus(); say(kelime);
      bardakIc.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-30px)' }, { transform: 'translateY(0)' }], { duration: 380, easing: 'ease-out' });
    });

    /* ---------- a spell ---------- */
    const poz = name => { for (const p of pozlar) p.classList.toggle('on', p.dataset.poz === name); };
    // the wand's star in the room
    const asaUcu = name => { const k = S.buyucu.h / BUYUCU.boy, u = BUYUCU.uc[name]; return { x: S.buyucu.x + (u.x - BUYUCU.ayak.x) * k, y: S.buyucu.y + (u.y - BUYUCU.ayak.y) * k }; };
    async function kivilcim(from, to) {
      const g = svgEl('g');
      const r = S.bardak.w * 0.11;
      g.innerHTML = '<circle r="' + (r * 2.2) + '" fill="#ffe066" opacity=".35"/><circle r="' + r + '" fill="#fff6bf"/><path d="M0 ' + (-r * 2) + ' L' + (r * 0.5) + ' ' + (-r * 0.5) + ' L' + (r * 2) +
        ' 0 L' + (r * 0.5) + ' ' + (r * 0.5) + ' L0 ' + (r * 2) + ' L' + (-r * 0.5) + ' ' + (r * 0.5) + ' L' + (-r * 2) + ' 0 L' + (-r * 0.5) + ' ' + (-r * 0.5) + ' Z" fill="#ffd43b"/>';
      kivilcimG.append(g);
      let son = 0;
      await tween(560, k => {
        const e = smooth(k), x = from.x + (to.x - from.x) * e, y = from.y + (to.y - from.y) * e - Math.sin(k * Math.PI) * S.bardak.w * 0.8;
        g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (k * 360).toFixed(0) + ')');
        if (k - son > 0.12) {
          son = k;
          const p = kutu({ x, y });
          ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#ffe066', '#fff3bf', '#fcc419'], symbols: ['✦', '•'], count: 3, spread: 18, fall: 16 });
        }
      }, alive);
      g.remove();
    }
    // the gold glow round the cup or round the straw: it swells and fades
    function parla(el) {
      el.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)', offset: 0.35 }, { opacity: 0, transform: 'scale(1.15)' }],
        { duration: 1400, easing: 'ease-out' });
    }
    // the cup changes from what it is to `to`; a newer spell stops it (gen)
    let gen = 0, donus = 0;
    async function degis(to, ms, my) {
      const from = { ...cur };
      await tween(ms, k => {
        if (gen !== my) return;
        const e = smooth(k), eb = easeOutBack(k);
        for (const key in DUZ) cur[key] = from[key] + (to[key] - from[key]) * (key === 's' || key === 'boy' ? eb : e);
        ciz();
      }, () => live.on && gen === my);
      if (gen === my && live.on) { Object.assign(cur, to); ciz(); }
    }
    async function buyu(n) {
      if (busy || !live.on) return;
      busy = true;
      const my = ++gen;
      clearTimeout(donus);
      const pipete = PIPETE.has(n), platforma = PLATFORMA.has(n);
      const hedef = () => pipete ? pipetTepe() : platforma ? { x: BX, y: S.bardak.y + 4 + S.platform.kalin / 2 } : bardakOrta();
      playCue('tap', { gain: 0.4 });
      // he waves his wand; the spark flies from its star to the cup (or to the straw)
      poz('asa');
      buyucu.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-3%)' }, { transform: 'translateY(0)' }], { duration: 360, easing: 'ease-out' });
      playCue('star', { gain: 0.5 });
      await kivilcim(asaUcu('asa'), hedef());
      if (!live.on) return;
      // a puff of gold round the cup or the straw, and the change (from the plain cup: only this wand's change)
      const p = kutu(hedef());
      ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: [ASA[n].renk, '#ffffff', '#ffe066'], symbols: ['✦', '★', '•'], count: 14,
        spread: Math.max(50, S.bardak.w * olcek * (pipete ? 0.5 : 0.8)), fall: 10 });
      parla(pipete ? pipetHale : platforma ? pHale : hale);
      if (n === 'slow') salX = -1;
      sesEfekti(n);
      kelime = n;
      parsomenCevir(n);
      sozSoyle(n, () => live.on && gen === my);
      await degis({ ...DUZ, ...EFEKT[n] }, 800, my);
      if (!live.on) return;
      poz('dur');
      const yeni = !denendi.has(n);
      denendi.add(n);
      buttons.get(n).classList.add('yapildi');
      if (yeni) ciftTamam(n);
      if (!finalOldu && zitler.every(z => denendi.has(z))) final();
      busy = false;
      // a while later the cup and the straw turn back into the plain cup (a new wand before that starts at once)
      donus = setTimeout(() => { if (live.on && gen === my) degis({ ...DUZ }, 600, my); }, BEKLE);
    }
    const denendi = new Set();
    let finalOldu = false;
    // both wands of a pair tried: a gold ↔ shows between them, with a few sparkles
    function ciftTamam(n) {
      const cf = ciftler.find(c => c.includes(n));
      if (!cf || cf.length < 2 || !cf.every(z => denendi.has(z))) return;
      const el = root.querySelector('.bd-cift[data-i="' + ciftler.indexOf(cf) + '"]'), okEl = el.querySelector('.bd-cift-ok');
      setTimeout(() => {
        if (!live.on) return;
        el.classList.add('tamam');
        okEl.animate([{ opacity: 0, transform: 'translate(-50%, -50%) scale(.2) rotate(var(--r, 0deg))' },
          { opacity: 1, transform: 'translate(-50%, -50%) scale(1.5) rotate(var(--r, 0deg))', offset: 0.6 }, { opacity: 1, transform: 'translate(-50%, -50%) scale(1) rotate(var(--r, 0deg))' }],
          { duration: 520, easing: 'ease-out' });
        const r = okEl.getBoundingClientRect(), a = alan.getBoundingClientRect();
        ingilizceOyunlari.parca.pieces(alan, r.left - a.left + r.width / 2, r.top - a.top + r.height / 2, { colours: ['#ffe066', '#fff3bf', '#fcc419'], symbols: ['✦', '★', '•'], count: 12, spread: 46, fall: 8 });
        playCue('star', { gain: 0.6, rate: 1.25 });
      }, 500);
    }
    // until the first wand is tapped, one wand after another wiggles and glows now and then
    let ipucuSira = 0;
    const ipucu = setInterval(() => {
      if (!live.on || denendi.size || busy) { if (!live.on || denendi.size) clearInterval(ipucu); return; }
      const b = buttons.get(zitler[ipucuSira++ % zitler.length]);
      b.classList.add('ipucu');
      b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-10deg) scale(1.08)' }, { transform: 'rotate(9deg) scale(1.08)' }, { transform: 'rotate(-6deg)' }, { transform: 'rotate(0)' }],
        { duration: 800, easing: 'ease-in-out' }).finished.then(() => b.classList.remove('ipucu'), () => b.classList.remove('ipucu'));
    }, 3000);
    async function final() {
      finalOldu = true;
      await wait(900);
      if (!live.on) return;
      playCue('island', { gain: 0.7 });
      const p = kutu({ x: S.buyucu.x, y: S.buyucu.y - S.buyucu.h * 0.6 });
      ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: zitler.map(z => ASA[z].renk), symbols: ['✦', '★', '✦', '•'], count: 24, spread: 150, fall: 10 });
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' })
        .finished.then(() => { if (live.on) ileri.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'translateY(0)' }], { duration: 1600, iterations: Infinity, easing: 'ease-in-out' }); }, () => {});
      yerlestir();
    }

    for (const [n, b] of buttons) b.onclick = () => {
      b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12) rotate(-6deg)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      if (busy) { sus(); say(n); return; }
      buyu(n);
    };
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    atla.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    function stop() { live.on = false; sus(); ro.disconnect(); clearTimeout(donus); clearInterval(ipucu); }
    yerlestir();
    return stop;
  }

  return { oyna, ASA, ASA3, asa, sesEfekti, PARSOMEN, sozSoyle };
})();
