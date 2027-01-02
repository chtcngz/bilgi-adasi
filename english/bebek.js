// Babaannenin Oyuncak Atölyesi (English for Kids, Ada 3 · Dış Görünüş, the owner 11.12.2026): the game of the etap Saç ve Göz
// (bebek: true in kelimeler.js), in place of its cards. Efe's babaanne stands on the rug of her sewing room (the owner's room:
// assets/images/english/bebek/oda.webp, wide, 1248 × 832; oda-dikey.webp, tall, 832 × 1248: a wide box gets the wide one) beside
// the round table, where a blank rag doll sits: no eyes, no hair, no glasses. The doll is drawn here (SVG, in layers), so every
// eye colour, hair shape and hair colour fit together. Her three poses (bebek/babaanne-dur, -el, -sevinc) share one frame.
//   The game's eleven patterns (KALIPLAR) are the etap's words with Ada 2's colours: eyes, blue/green/brown eyes, hair,
//   curly/straight/blonde/brown/black hair, glasses. A fabric tag floats at the top and shows the pattern and its Turkish.
//   1 (tanıtım): all eleven buttons at once, in any order: babaanne waves, her needle flies to the doll and the part appears
//     with a sparkle and a glow where it went (eyes and hair: that part of the doll glows), the pattern is said. The part stays
//     (the owner, 0.317.0): the doll has four places (eye colour, hair shape, hair colour, glasses), a newer pattern for the same
//     place takes the older one's, and the buttons whose part the doll has now are lit (secili). A tried button keeps its ✓.
//     Every button tried: babaanne cheers, Next Stage ▶. ⏭ Atla.
//   2 (sınama, 9 questions): every pattern but eyes and hair once, in a new order, the doll blank at the start; all nine buttons
//     stay on screen, as the wands of Sihirli Değnek. The pattern is said and the tag glows (tapping the tag or the doll says it
//     again; no 🔊, the owner). The right one: babaanne sews the part on, and it stays, as in 1. A wrong one: it turns red and
//     shakes, and the pattern is said again; after the second wrong one the right one glows. A pattern's first try is saved
//     (c.sonuc(pattern, right)). After the ninth the doll is finished, babaanne cheers, Next Stage ▶ (it ends the etap).
// englishBebek.oyna(c): c = { stage, asama: 1 | 2, baslik, sonuc(pattern, right), bitti() }. Returns a stop function.
// englishBebek.rozet(): the etap's picture on the path (HTML). englishBebek.KALIPLAR: the patterns, [[en, tr], …].
const englishBebek = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/bebek/' + name + '.webp?v=1';
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, draw, alive) => new Promise(resolve => {
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms); draw(k); if (k < 1 && alive()) requestAnimationFrame(step); else resolve(); };
    requestAnimationFrame(step);
  });
  const smooth = q => q * q * (3 - 2 * q);
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ---------- the patterns: what each puts on the doll ---------- */
  const KALIPLAR = [
    ['eyes', 'gözler'], ['blue eyes', 'mavi gözler'], ['green eyes', 'yeşil gözler'], ['brown eyes', 'kahverengi gözler'],
    ['hair', 'saç'], ['curly hair', 'kıvırcık saç'], ['straight hair', 'düz saç'],
    ['blonde hair', 'sarı saç'], ['brown hair', 'kahverengi saç'], ['black hair', 'siyah saç'], ['glasses', 'gözlük']];
  // part: the doll's place it fills (goz the eye colour, sekil the hair's shape, renk the hair's colour, gozluk); bolge: a glow only
  const PARCA = {
    'eyes': { bolge: 'goz' }, 'hair': { bolge: 'sac' },
    'blue eyes': { goz: 'blue' }, 'green eyes': { goz: 'green' }, 'brown eyes': { goz: 'brown' },
    'curly hair': { sekil: 'curly' }, 'straight hair': { sekil: 'straight' },
    'blonde hair': { renk: 'blonde' }, 'brown hair': { renk: 'brown' }, 'black hair': { renk: 'black' },
    'glasses': { gozluk: true }
  };
  // the doll's place a pattern fills
  const GRUP = w => PARCA[w].goz ? 'goz' : PARCA[w].sekil ? 'sekil' : PARCA[w].renk ? 'renk' : 'gozluk';
  const SORULAR = KALIPLAR.map(k => k[0]).filter(w => !PARCA[w].bolge);
  const GOZ = { blue: ['#4dabf7', '#1c6fb8'], green: ['#51cf66', '#2b8a3e'], brown: ['#9c6331', '#5c3317'] };
  // hair: its fill and its yarn stitches (the outline is one soft dark brown for every colour, bebek.css)
  const SAC = { blonde: ['#f7d774', '#c99a2e'], brown: ['#9a5b2c', '#6b3e1e'], black: ['#2c2523', '#6a5a52'] };

  /* ---------- the doll (viewBox 0 0 200 280; it sits on its bottom middle, 100 × 272) ---------- */
  // curly hair: a cloud of yarn curls round the top and the sides of the head (back) and over the forehead (front), each
  // with a little swirl of stitch
  const bukle = pts => pts.map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/>').join('');
  const kivrim = pts => pts.map(([x, y, r]) => 'M' + (x - r * 0.45).toFixed(1) + ' ' + (y + r * 0.1).toFixed(1) +
    ' a' + (r * 0.45).toFixed(1) + ' ' + (r * 0.45).toFixed(1) + ' 0 1 1 ' + (r * 0.5).toFixed(1) + ' ' + (r * 0.35).toFixed(1)).join(' ');
  const BUKLE_ARKA = [[38, 72, 19], [50, 46, 20], [72, 30, 21], [100, 24, 22], [128, 30, 21], [150, 46, 20], [162, 72, 19],
    [32, 100, 18], [168, 100, 18], [34, 126, 17], [166, 126, 17], [42, 150, 16], [158, 150, 16], [56, 166, 13], [144, 166, 13]];
  const BUKLE_ON = [[50, 66, 15], [66, 50, 16], [86, 40, 16], [108, 39, 16], [128, 46, 16], [146, 60, 15], [42, 88, 12], [158, 88, 12]];
  // straight hair: a soft fringe parted in the middle, two locks down to the shoulders whose ends curl in
  const tutam = x => { const m = v => x < 0 ? v : 200 - v; return 'M' + m(44) + ' 56 Q' + m(32) + ' 112 ' + m(38) + ' 150 Q' + m(40) + ' 174 ' + m(60) + ' 172 Q' + m(74) + ' 170 ' + m(70) + ' 158 Q' + m(66) + ' 150 ' + m(58) + ' 154 Q' + m(54) + ' 120 ' + m(64) + ' 60 Z'; };
  const BEBEK = '' +
    // straight and curly hair, behind the head (straight: its bottom a soft curve)
    '<g class="bb-sac bb-duz bb-arka"><path d="M36 92 Q36 24 100 24 Q164 24 164 92 L166 150 Q168 178 146 176 Q100 166 54 176 Q32 178 34 150 Z"/></g>' +
    '<g class="bb-sac bb-kivir bb-arka">' + bukle(BUKLE_ARKA) + '<path class="bb-tel" d="' + kivrim(BUKLE_ARKA) + '"/></g>' +
    // the body: legs forward, a patched dress, arms at its sides
    '<g class="bb-govde">' +
      '<path class="bb-bez" d="M74 236 q-6 20 -4 34 q2 6 12 6 q10 0 10 -8 l0 -32 Z M126 236 q6 20 4 34 q-2 6 -12 6 q-10 0 -10 -8 l0 -32 Z"/>' +
      '<path class="bb-corap" d="M71 256 h21 M71 264 h21 M108 256 h21 M108 264 h21"/>' +
      '<path class="bb-kol" d="M62 168 q-18 26 -16 56 q2 9 11 8 q8 -1 9 -10 l4 -40 Z M138 168 q18 26 16 56 q-2 9 -11 8 q-8 -1 -9 -10 l-4 -40 Z"/>' +
      '<path class="bb-elbise" d="M70 160 Q100 150 130 160 L148 244 Q100 256 52 244 Z"/>' +
      '<path class="bb-yama" d="M108 204 h20 v20 h-20 Z"/>' +
      '<path class="bb-dikis" d="M58 236 Q100 248 142 236 M110 206 h16 v16 h-16 Z"/>' +
      '<circle class="bb-dugmecik" cx="100" cy="176" r="3.2"/><circle class="bb-dugmecik" cx="100" cy="190" r="3.2"/>' +
    '</g>' +
    // the head: a round fabric face, a seam on the top, cheeks and a stitched smile
    '<g class="bb-bas"><circle class="bb-bez" cx="100" cy="94" r="62"/>' +
      '<path class="bb-dikis" d="M58 52 Q100 30 142 52"/>' +
      '<ellipse class="bb-yanak" cx="68" cy="120" rx="10" ry="6"/><ellipse class="bb-yanak" cx="132" cy="120" rx="10" ry="6"/>' +
      '<path class="bb-agiz" d="M88 126 Q100 136 112 126"/></g>' +
    // the eyes (big enough for their colour to read on a phone): white, the colour (--goz), the pupil, a light
    '<g class="bb-goz">' + [77, 123].map(x => '<ellipse class="bb-ak" cx="' + x + '" cy="98" rx="13.2" ry="14.4"/>' +
      '<circle class="bb-iris" cx="' + x + '" cy="99" r="9.6"/><circle class="bb-nokta" cx="' + x + '" cy="99" r="4.6"/>' +
      '<circle class="bb-isik" cx="' + (x + 3.4) + '" cy="95" r="2.8"/>').join('') + '</g>' +
    // the hair in front: the parted fringe and the two locks, or the curls
    '<g class="bb-sac bb-duz bb-on"><path d="' + tutam(-1) + '"/><path d="' + tutam(1) + '"/>' +
      '<path d="M38 96 Q34 26 100 26 Q166 26 162 96 Q158 72 138 64 Q114 56 100 40 Q86 56 62 64 Q42 72 38 96 Z"/>' +
      '<path class="bb-tel" d="M100 30 L100 40 M74 36 Q64 48 56 64 M126 36 Q136 48 144 64 M44 96 Q40 124 46 156 M156 96 Q160 124 154 156"/></g>' +
    '<g class="bb-sac bb-kivir bb-on">' + bukle(BUKLE_ON) + '<path class="bb-tel" d="' + kivrim(BUKLE_ON) + '"/></g>' +
    // round glasses
    '<g class="bb-gozluk"><circle cx="77" cy="98" r="19"/><circle cx="123" cy="98" r="19"/><path d="M96 96 Q100 91 104 96 M58 95 L38 89 M142 95 L162 89"/></g>' +
    // the glows of eyes and hair
    '<g class="bb-hale bb-hale-goz"><circle cx="77" cy="98" r="21"/><circle cx="123" cy="98" r="21"/></g>' +
    '<g class="bb-hale bb-hale-sac"><path d="M30 112 Q26 18 100 16 Q174 18 170 112"/></g>';
  const svg = cls => '<svg class="' + cls + '" viewBox="0 0 200 280" aria-hidden="true">' + BEBEK + '</svg>';
  // the doll's looks: { goz, sekil, renk, gozluk }; hair shows once it has a shape or a colour (straight, brown till told)
  function giydir(el, d) {
    const sac = d.sekil || d.renk;
    el.classList.toggle('goz-var', !!d.goz);
    el.classList.toggle('sac-duz', !!sac && (d.sekil || 'straight') === 'straight');
    el.classList.toggle('sac-kivir', !!sac && d.sekil === 'curly');
    el.classList.toggle('gozluk-var', !!d.gozluk);
    if (d.goz) { el.style.setProperty('--goz', GOZ[d.goz][0]); el.style.setProperty('--goz-k', GOZ[d.goz][1]); }
    const r = SAC[d.renk || 'brown'];
    el.style.setProperty('--sac', r[0]); el.style.setProperty('--sac-k', r[1]);
  }
  // a pattern's part is on the doll now (its button is lit)
  const takili = (w, d) => { const p = PARCA[w]; return !p.bolge && Object.keys(p).every(k => d[k] === p[k]); };

  /* ---------- the room ---------- */
  // babaanne's frame (460 × 774): her feet's middle, her raised hand (el) and her clapping hands (sevinc)
  const NINE = { W: 460, H: 774, ayak: { x: 230, y: 773 }, el: { x: 396, y: 86 } };
  // the two rooms, in their pictures' pixels: what must stay in sight over the buttons (gor), babaanne's feet and height, the
  // doll's bottom (on the middle of the table's top) and height
  const SAHNELER = {
    yatay: { resim: 'oda', W: 1248, H: 832, gor: { x0: 380, x1: 1010, y0: 100, y1: 705 },
      nine: { x: 555, y: 652, h: 542 }, bebek: { x: 818, y: 446, h: 295 } },
    dikey: { resim: 'oda-dikey', W: 832, H: 1248, gor: { x0: 130, x1: 820, y0: 270, y1: 985 },
      nine: { x: 330, y: 912, h: 633 }, bebek: { x: 607, y: 680, h: 335 } }
  };
  const BEBEK_W = 200 / 280;

  function oyna(c) {
    const live = { on: true };
    const alive = () => live.on;
    const asama = c.asama === 2 ? 2 : 1;
    const tr = new Map(KALIPLAR);
    const words = asama === 1 ? KALIPLAR.map(k => k[0]) : SORULAR;
    c.stage.innerHTML = '<div class="rk bb tam">' + englishUstBar.ust({ baslik: esc(c.baslik), not: (asama === 1 ? '🧵 Yazılara dokun, babaanne bebeğe eklesin!' : '👂 Dinle, doğru yazıya dokun!'), toplam: words.length, sol: asama === 2 ? englishUstBar.ses('bb-dinle', 'Tekrar dinle') : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="rk-alan tam-sahne"><div class="rk-yansimalar" aria-hidden="true">' + '<i></i>'.repeat(8) + '</div><div class="rk-resim bb-resim">' +
      '<div class="bb-nine"><img class="on" data-poz="dur" src="' + RESIM('babaanne-dur') + '" alt="Babaanne" draggable="false">' +
      '<img data-poz="el" src="' + RESIM('babaanne-el') + '" alt="" draggable="false"><img data-poz="sevinc" src="' + RESIM('babaanne-sevinc') + '" alt="" draggable="false"></div>' +
      svg('bb-bebek') + '</div>' +
      '<div class="bb-etiket" aria-live="polite"><div class="bb-etiket-yazi"></div></div>' +
      '<div class="rk-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button>' +
      '<div class="bb-dugmeler">' +
      words.map(w => '<button type="button" class="bb-dugme tema-dug" data-w="' + esc(w) + '" lang="en">' + esc(w) + '</button>').join('') +
      '</div></div></div></div>';
    const root = c.stage.querySelector('.bb'), alan = root.querySelector('.rk-alan'), resim = root.querySelector('.rk-resim');
    const bebek = root.querySelector('.bb-bebek'), nine = root.querySelector('.bb-nine'), pozlar = [...nine.querySelectorAll('img')];
    const etiket = root.querySelector('.bb-etiket'), etiketYazi = root.querySelector('.bb-etiket-yazi');
    const yansimalar = [...root.querySelectorAll('.rk-yansimalar i')];
    const alt = root.querySelector('.rk-alt'), ileri = root.querySelector('.rk-ileri'), kutuDugme = root.querySelector('.bb-dugmeler');
    const buttons = [...root.querySelectorAll('.bb-dugme')];
    const bar = (englishUstBar.ucur(root), englishUstBar.kur(root, words.length));
    const atla = root.querySelector('.ub-atla');

    /* ---------- the room fills the box, cut at its sides rather than leaving out babaanne or the doll ---------- */
    let S = null, olcek = 1, sol = 0, ustY = 0, etUst = 62;
    const pct = (v, of) => (v / of * 100).toFixed(3) + '%';
    function sahneKur(ad) {
      S = SAHNELER[ad];
      resim.style.backgroundImage = 'url(' + RESIM(S.resim) + ')';
      for (const y of yansimalar) y.style.backgroundImage = resim.style.backgroundImage;
      const k = S.nine.h / NINE.H;
      Object.assign(nine.style, { left: pct(S.nine.x - NINE.ayak.x * k, S.W), top: pct(S.nine.y - NINE.ayak.y * k, S.H),
        width: pct(NINE.W * k, S.W), height: pct(NINE.H * k, S.H) });
      const bh = S.bebek.h, bw = bh * BEBEK_W;
      Object.assign(bebek.style, { left: pct(S.bebek.x - bw / 2, S.W), top: pct(S.bebek.y - bh * 272 / 280, S.H), width: pct(bw, S.W), height: pct(bh, S.H) });
    }
    function yerlestir() {
      if (!resim.isConnected) return;
      const w = alan.clientWidth, h = alan.clientHeight;
      if (!w || !h) return;
      const ad = w / h > 1.05 ? 'yatay' : 'dikey';
      if (SAHNELER[ad] !== S) sahneKur(ad);
      kutuDugme.classList.toggle('genis', w >= 620);
      const G = S.gor, t = alt.offsetHeight;
      // the tag at the top in the middle (below ⏭ Atla when they would meet), the room lowered under it
      const alcak = h < englishUstBar.ALCAK;   // a phone held sideways: the tag beside babaanne, not over her
      const ew = Math.max(150, Math.min(w * (alcak ? 0.24 : 0.6), 340));

      etiket.style.width = ew + 'px';
      const eh = etiket.offsetHeight || ew * 0.32;
      etUst = 62;
      const ust = alcak ? 54 : etUst + eh + 4;
      const s = Math.min(Math.max(w / S.W, h / S.H), w / (G.x1 - G.x0), Math.max(80, h - t - 8 - ust) / (G.y1 - G.y0));
      const cw = S.W * s, ch = S.H * s;
      let left = w / 2 - (G.x0 + G.x1) / 2 * s;
      left = cw >= w ? Math.max(w - cw, Math.min(0, left)) : (w - cw) / 2;
      // its bottom at the box's bottom (the floor goes on under the buttons), unless that would hide babaanne's feet under them
      let top = h - ch;
      if (top + G.y1 * s > h - t - 8) top = h - t - 8 - G.y1 * s;
      if (top + G.y0 * s < ust) top = ust - G.y0 * s;
      olcek = s; sol = left; ustY = top;
      englishUstBar.tabela(etiket, alan, alcak ? left + (S.nine.x - 100) * s : 0);
      Object.assign(resim.style, { width: Math.round(cw) + 'px', height: Math.round(ch) + 'px', left: Math.round(left) + 'px', top: Math.round(top) + 'px' });
      // mirrored copies at its sides and under it (the floor)
      let k = 0;
      for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) {
        if (!dx && !dy) continue;
        const el = yansimalar[k++], x = left + dx * cw, y = top + dy * ch;
        const shows = dy >= 0 && x < w && x + cw > 0 && y < h && y + ch > 0;
        el.hidden = !shows;
        if (shows) Object.assign(el.style, { left: Math.round(x) + 'px', top: Math.round(y) + 'px', width: Math.round(cw) + 'px', height: Math.round(ch) + 'px',
          transform: 'scale(' + (dx ? -1 : 1) + ',' + (dy ? -1 : 1) + ')' });
      }
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);
    // a point of the room in the box's pixels; a point of the doll (its viewBox) in the room
    const kutu = p => ({ x: sol + p.x * olcek, y: ustY + p.y * olcek });
    const bebekNokta = (x, y) => { const k = S.bebek.h / 280; return { x: S.bebek.x + (x - 100) * k, y: S.bebek.y + (y - 272) * k }; };
    const HEDEF = { goz: [100, 98], sekil: [100, 40], renk: [100, 40], gozluk: [100, 98], sac: [100, 40] };

    /* ---------- the tag (a fabric label floating at the top) ---------- */
    let kelime = null;
    function etiketYaz(w) {
      kelime = w;
      etiketYazi.innerHTML = w ? '<b lang="en">' + esc(w) + '</b><small lang="tr">' + esc(tr.get(w) || '') + '</small>'
        : '<span class="bb-davet">' + (asama === 1 ? 'Bir yazıya dokun!' : '👂 Dinle ve seç!') + '</span>';
    }
    async function etiketCevir(w) {
      await tween(130, k => { etiketYazi.style.transform = 'scale(' + (1 - k * 0.6).toFixed(3) + ')'; etiketYazi.style.opacity = String(1 - k); }, alive);
      etiketYaz(w);
      await tween(240, k => { etiketYazi.style.transform = 'scale(' + (0.4 + 0.6 * smooth(k)).toFixed(3) + ')'; etiketYazi.style.opacity = String(Math.min(1, k * 2)); }, alive);
      etiketYazi.style.transform = ''; etiketYazi.style.opacity = '';
    }
    etiketYaz(null);
    ingilizceOyunlari.parca.frames((dt, t) => {
      etiket.style.transform = 'translate(-50%, ' + (etUst + Math.sin(t * 1.4) * 3).toFixed(1) + 'px) rotate(' + (Math.sin(t * 0.9) * 1.2).toFixed(2) + 'deg)';
    }, () => live.on && root.isConnected);
    // tapping the tag or the doll says the pattern again
    const tekrar = () => { const w = kelime || (asama === 2 && sorulan); if (w) { sus(); say(w); } };
    etiket.onclick = tekrar;
    root.querySelector('.bb-dinle')?.addEventListener('click', tekrar);
    bebek.addEventListener('click', tekrar);

    /* ---------- babaanne sews a part on ---------- */
    const poz = name => { for (const p of pozlar) p.classList.toggle('on', p.dataset.poz === name); };
    const eli = () => { const k = S.nine.h / NINE.H; return { x: S.nine.x + (NINE.el.x - NINE.ayak.x) * k, y: S.nine.y + (NINE.el.y - NINE.ayak.y) * k }; };
    // her needle flies from her hand to the doll, a coloured thread of dots behind it
    async function igne(from, to, renk) {
      const el = document.createElement('i');
      el.className = 'bb-igne';
      el.setAttribute('aria-hidden', 'true');
      el.innerHTML = '<svg viewBox="0 0 40 40"><path d="M6 34 L32 8" stroke="#ced4da" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M6 34 L32 8" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="29" cy="11" rx="2.6" ry="1.4" transform="rotate(-45 29 11)" fill="#495057"/></svg>';
      alan.append(el);
      let son = 0;
      const yay = S.bebek.h * 0.45;
      await tween(600, k => {
        const e = smooth(k), x = from.x + (to.x - from.x) * e, y = from.y + (to.y - from.y) * e - Math.sin(k * Math.PI) * yay;
        const p = kutu({ x, y });
        el.style.transform = 'translate(' + p.x.toFixed(1) + 'px, ' + p.y.toFixed(1) + 'px) translate(-50%, -50%) rotate(' + (k * 300 - 40).toFixed(0) + 'deg)';
        if (k - son > 0.1) { son = k; ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: [renk, renk, '#fff'], symbols: ['•'], count: 2, spread: 8, fall: 14 }); }
      }, alive);
      el.remove();
    }
    const RENK = w => { const p = PARCA[w]; return p.goz ? GOZ[p.goz][0] : p.renk ? SAC[p.renk][0] : p.sekil ? '#c08552' : p.gozluk ? '#a0522d' : '#ffd43b'; };
    let durum = {};
    giydir(bebek, durum);
    const pop = sel => { for (const g of bebek.querySelectorAll(sel)) g.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 1, offset: 0.6 }, { transform: 'scale(1)', opacity: 1 }], { duration: 480, easing: 'ease-out' }); };
    const parlat = (b, ms = 2200) => bebek.querySelector('.bb-hale-' + b)?.animate([{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0.35, offset: 0.45 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: ms, easing: 'ease-in-out' });
    const isikla = () => { if (asama === 1) for (const b of buttons) b.classList.toggle('secili', takili(b.dataset.w, durum)); };
    let busy = false;
    // w's part goes on the doll, which keeps its other parts (a newer one for the same place takes the older one's)
    async function dik(w) {
      busy = true;
      const p = PARCA[w];
      cue('tap', { gain: 0.4 });
      poz('el');
      nine.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-2%)' }, { transform: 'translateY(0)' }], { duration: 360, easing: 'ease-out' });
      etiketCevir(w);
      const soz = (async () => { await wait(p.bolge ? 150 : 500); if (live.on) { sus(); await say(w); } })();
      const hedef = HEDEF[p.bolge || GRUP(w)];
      if (!p.bolge) {
        await igne(eli(), bebekNokta(...hedef), RENK(w));
        if (!live.on) return;
        durum = { ...durum, ...p };
        giydir(bebek, durum);
        isikla();
        pop(p.goz ? '.bb-goz' : p.gozluk ? '.bb-gozluk' : '.bb-sac.bb-on');
        parlat(p.goz || p.gozluk ? 'goz' : 'sac', 1200);
        const at = kutu(bebekNokta(...hedef));
        ingilizceOyunlari.parca.pieces(alan, at.x, at.y, { colours: [RENK(w), '#ffffff', '#ffe066'], symbols: ['✦', '★', '•'], count: 14, spread: Math.max(40, S.bebek.h * olcek * 0.45), fall: 10 });
        cue('star', { gain: 0.5 });
      } else {
        await wait(250);
        parlat(p.bolge);
        cue('star', { gain: 0.4, rate: 0.9 });
      }
      await soz;
      if (!live.on) return;
      await wait(300);
      poz('dur');
      busy = false;
    }

    /* ---------- the buttons ---------- */
    let ipucu = 0;
    const ipucuDur = () => { clearInterval(ipucu); ipucu = 0; };
    function stop() { live.on = false; sus(); ro.disconnect(); ipucuDur(); }
    if (atla) atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
    const salla1 = b => b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    async function final() {
      await wait(600);
      if (!live.on) return;
      poz('sevinc');
      cue('island', { gain: 0.7 });
      const p = kutu(bebekNokta(100, 120));
      ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#4dabf7', '#51cf66', '#f7d774', '#b197fc', '#ff8fab'], symbols: ['✦', '★', '♥', '•'], count: 30, spread: 150, fall: 10 });
      if (asama === 1) { englishUstBar.gec(root); return; }
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- 1: every button, in any order ---------- */
    if (asama === 1) {
      const denendi = new Set();
      let bitti = false;
      for (const b of buttons) b.onclick = async () => {
        const w = b.dataset.w;
        salla1(b);
        if (busy) { sus(); say(w); return; }
        ipucuDur();
        await dik(w);
        if (!live.on) return;
        denendi.add(w); bar.biten(denendi.size);
        b.classList.add('denendi');
        if (!bitti && words.every(x => denendi.has(x))) { bitti = true; final(); }
      };
      // until the first button is tapped, one after another wiggles now and then
      let n = 0;
      ipucu = setInterval(() => {
        if (!live.on || busy) return;
        const b = buttons[n++ % buttons.length];
        b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-5deg) scale(1.06)' }, { transform: 'rotate(4deg) scale(1.06)' }, { transform: 'rotate(0)' }], { duration: 700, easing: 'ease-in-out' });
      }, 2600);
      yerlestir();
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    const sira = mix(words);
    let soru = 0, yanlis = 0, sorulan = null;
    const dinlet = () => { if (!live.on || !sorulan) return; sus(); say(sorulan); };
    // the tag glows when a question is asked: tapping it says the pattern again
    const etiketParla = () => { etiket.classList.remove('parla'); void etiket.offsetWidth; etiket.classList.add('parla'); };
    function sor() {
      if (!live.on) return;
      sorulan = sira[soru];
      yanlis = 0;
      bar.soru(soru);
      for (const b of buttons) { b.disabled = false; b.classList.remove('dogru', 'yanlis', 'sondu', 'ipucu'); }
      if (kelime) etiketCevir(null);
      etiketParla();
      setTimeout(dinlet, 250);
    }
    for (const b of buttons) b.onclick = async () => {
      const w = b.dataset.w;
      if (busy || !live.on || b.disabled || !sorulan) return;
      salla1(b);
      if (w !== sorulan) {
        if (!yanlis) c.sonuc?.(sorulan, false);
        yanlis++;
        busy = true;
        b.disabled = true; b.classList.add('yanlis');
        cue('retry', { gain: 0.4 });
        await wait(450);
        if (!live.on) return;
        if (yanlis >= 2) buttons.find(o => o.dataset.w === sorulan)?.classList.add('ipucu');
        busy = false;
        dinlet();
        return;
      }
      if (!yanlis) c.sonuc?.(sorulan, true);
      b.classList.add('dogru');
      for (const o of buttons) if (o !== b) o.classList.add('sondu');
      cue('correct', { gain: 0.5 });
      sus();
      await dik(w);
      if (!live.on) return;
      bar.biten(soru + 1);
      busy = true;
      await wait(700);
      if (!live.on) return;
      soru++;
      busy = false;
      if (soru < sira.length) sor();
      // the doll is finished: the buttons go (their place kept, so the room stays), Next Stage ▶ comes
      else { sorulan = null; for (const o of buttons) o.disabled = true; kutuDugme.style.visibility = 'hidden'; final(); }
    };
    englishUstBar.hazir(root).then(() => setTimeout(sor, 500));
    yerlestir();
    return stop;
  }

  // the etap's picture on the path: a finished doll
  function rozet() {
    return '<span class="en-renk bb-rozet">' + svg('bb-bebek goz-var sac-kivir gozluk-var" style="--goz:#4dabf7;--goz-k:#1c6fb8;--sac:#9a5b2c;--sac-k:#6b3e1e') + '</span>';
  }

  return { oyna, rozet, KALIPLAR };
})();
