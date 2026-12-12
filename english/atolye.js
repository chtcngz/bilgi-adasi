// Kunduzun Atölyesi (English for Kids, Ada 2, station sekiller): an etap of shapes (sekiller: ['circle', …] in kelimeler.js).
//   The owner's meadow with a workbench (assets/images/english/sekiller/atolye.webp, tall, 896 × 1200; atolye-yatay.webp, wide,
//   1376 × 768: a wide box gets the wide one, turning the screen swaps them and keeps the game). Usta Kunduz stands behind the
//   workbench (the workbench alone, <meadow>-tezgah.webp, is drawn over him), a raw log (drawn in code) lies on it over the tools,
//   and the shapes' buttons lie over the grass at the bottom (2 rows of 3 on a tall box, one row on a wide one).
//   - A shape's button: Usta Kunduz takes the log in both hands and gnaws it three times (wood shavings fly, the log gets smaller);
//     at the third bite it turns into the shape, in bright coloured wood, held up in his hands. The sign hanging in the sky turns
//     to its word in capitals, the shape beside it (TRIANGLE), and it is said ("triangle"). Tapping the shape says it again. Then he gives a thumbs up, the shape
//     flies down onto the grass, its button gets a ✓ and a new log rolls onto the workbench.
//   - A shape can be made again (he gnaws again); the made shapes sit side by side on the grass over the buttons, a shape made
//     more than once with a ×2, ×3 badge; tapping one says it. A wooden sign hangs in the sky with the Turkish line.
//   - Once every shape is made: both thumbs up, Next Stage ▶ (it ends the etap). ⏭ Atla goes on at once.
//   His five pictures (kunduz, kunduz-kemir, -goster, -aferin, -final) share one frame (tools/kunduz.py hizala), 832 × 1248.
// englishAtolye.oyna(c): c = { stage, sekiller, baslik, bitti() }. Returns a stop function. englishAtolye.rozet(sekiller): an SVG.
const englishAtolye = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/sekiller/' + name + '.webp?v=1';
  // the shapes: their colour (wood painted bright) and their outline, drawn around (0, 0) about 100 wide
  const SEKIL = {
    circle: { renk: '#339af0', d: 'M0 -46 A46 46 0 1 1 0 46 A46 46 0 1 1 0 -46 Z' },
    square: { renk: '#40c057', d: 'M-42 -42 H42 V42 H-42 Z' },
    triangle: { renk: '#ff922b', d: 'M0 -48 L52 42 H-52 Z' },
    star: { renk: '#fcc419', d: (() => { let p = ''; for (let i = 0; i < 10; i++) { const r = i % 2 ? 21 : 52, a = -Math.PI / 2 + i * Math.PI / 5; p += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r + 4).toFixed(1); } return p + 'Z'; })() },
    rectangle: { renk: '#9775fa', d: 'M-60 -30 H60 V30 H-60 Z' },
    heart: { renk: '#fa5252', d: 'M0 44 C -30 22, -54 4, -50 -20 C -46 -44, -14 -48, 0 -24 C 14 -48, 46 -44, 50 -20 C 54 4, 30 22, 0 44 Z' }
  };
  const CIZGI = '#4A3525';
  let sira = 0;
  // a shape in painted wood: its colour, a few darker grain lines inside, a glint, a thick brown outline
  function sekil(n, { cls = '' } = {}) {
    const s = SEKIL[n], id = 'at-k' + (++sira);
    return '<g class="' + cls + '"><clipPath id="' + id + '"><path d="' + s.d + '"/></clipPath>' +
      '<path d="' + s.d + '" fill="' + s.renk + '"/>' +
      '<g clip-path="url(#' + id + ')" fill="none" stroke="#00000026" stroke-width="3" stroke-linecap="round">' +
      '<path d="M-70 -24 C -30 -34, 10 -14, 70 -26"/><path d="M-70 2 C -24 -8, 20 12, 70 0"/><path d="M-70 26 C -30 18, 14 36, 70 24"/>' +
      '<ellipse cx="18" cy="6" rx="10" ry="5"/></g>' +
      '<path d="' + s.d + '" fill="none" stroke="' + CIZGI + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<ellipse cx="-20" cy="-20" rx="11" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 -20 -20)"/></g>';
  }
  // the raw log, about 200 × 80 around (0, 0): its bark and its cut end with rings
  const KUTUK = '<rect x="-96" y="-38" width="186" height="76" rx="30" fill="#b07a45" stroke="' + CIZGI + '" stroke-width="6"/>' +
    '<path d="M-70 -18 C -40 -24, -10 -14, 30 -20 M-60 10 C -20 4, 10 14, 50 8 M-80 -2 C -60 -6, -40 0, -20 -4" fill="none" stroke="#7a4e26" stroke-width="4" stroke-linecap="round"/>' +
    '<ellipse cx="90" cy="0" rx="22" ry="38" fill="#e9c48f" stroke="' + CIZGI + '" stroke-width="6"/>' +
    '<ellipse cx="90" cy="0" rx="13" ry="24" fill="none" stroke="#b9854d" stroke-width="3"/><ellipse cx="90" cy="0" rx="5" ry="10" fill="none" stroke="#b9854d" stroke-width="3"/>';
  const KUTUK_W = 200;
  // the two meadows, in their pictures' pixels: Usta Kunduz's box (left, top and the scale of his 832 × 1248 frame), the log on
  // the workbench (its middle and width; it rests on the workbench's top),  the part that must stay above the buttons, f (how big things are drawn) and whether the
  // sky above the picture is its mirrored copy (the wide one has clouds at its top edge) or the picture's plain top colour, and
  // uzak: the tall meadow is drawn smaller (seen from farther away), its mirrored edges go on at both sides
  const SAHNELER = {
    dikey: { resim: 'atolye', W: 896, H: 1200, f: 1, bk: { x: 155, y: 123, k: 0.7225 }, kutuk: { x: 468, y: 668, w: 232 },
      GORUNUR: { y0: 90, y1: 925 }, ustAyna: false, uzak: 0.8 },
    yatay: { resim: 'atolye-yatay', W: 1376, H: 768, f: 0.765, bk: { x: 503, y: 91, k: 0.455 }, kutuk: { x: 704, y: 424, w: 180 },
      GORUNUR: { y0: 60, y1: 600 }, ustAyna: true, uzak: 1 }
  };
  // in his frame: the middle of the log held at his mouth (and its width), the shape held up in his hands, over his head
  const CERCEVE = { W: 832, H: 1248, agiz: { x: 330, y: 690, w: 300 }, el: { x: 330, y: 735, w: 270 }, bas: { x: 405, y: 110 } };
  const POZLAR = ['kunduz', 'kunduz-kemir', 'kunduz-goster', 'kunduz-aferin', 'kunduz-final'];
  const say = word => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, draw, alive) => new Promise(resolve => {
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms); draw(k); if (k < 1 && alive()) requestAnimationFrame(step); else resolve(); };
    requestAnimationFrame(step);
  });
  const smooth = q => q * q * (3 - 2 * q);
  const easeOutBack = q => 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2);
  const buyuk = n => n.charAt(0).toUpperCase() + n.slice(1);

  function rozet(sekiller) {
    const list = sekiller.slice(0, 3);
    return '<svg class="at-rozet" viewBox="-110 -110 220 220" aria-hidden="true">' +
      list.map((n, i) => '<g transform="translate(' + [[-50, -42], [50, -42], [0, 48]][i].join(' ') + ') scale(.78)">' + sekil(n) + '</g>').join('') + '</svg>';
  }

  // the sign: a horizontal plank with a little bark texture and a nail at each top corner (the ropes are drawn in CSS)
  const TABELA = '<svg class="at-tabela-resim" viewBox="0 0 400 130" preserveAspectRatio="none" aria-hidden="true">' +
    '<rect x="6" y="8" width="388" height="114" rx="16" fill="#c8915a" stroke="#4A3525" stroke-width="6"/>' +
    '<path d="M24 40 C 120 30, 220 48, 380 36 M20 70 C 140 60, 260 80, 382 66 M24 100 C 130 92, 250 108, 376 98" fill="none" stroke="#a87443" stroke-width="3" stroke-linecap="round"/>' +
    '<ellipse cx="300" cy="84" rx="12" ry="6" fill="none" stroke="#a87443" stroke-width="3"/>' +
    '<circle cx="40" cy="30" r="8" fill="#9aa1a6" stroke="#4A3525" stroke-width="3"/><circle cx="360" cy="30" r="8" fill="#9aa1a6" stroke="#4A3525" stroke-width="3"/></svg>';
  const KELIME_RENK = ['#e03131', '#f76707', '#7048e8', '#1c7ed6', '#d6336c', '#f59f00'];

  function oyna(c) {
    const live = { on: true };
    const alive = () => live.on;
    const sekiller = c.sekiller;
    let S = SAHNELER.dikey;
    c.stage.innerHTML = '<div class="rk at"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">🌳 Bir şekle dokun, Usta Kunduz yapsın!</p></div>' +
      '<div class="rk-alan"><div class="rk-yansimalar" aria-hidden="true">' + '<i></i>'.repeat(8) + '</div><div class="rk-resim at-resim">' +
      '<div class="at-bk">' + POZLAR.map((p, i) => '<img class="' + (i ? '' : 'on') + '" data-poz="' + p + '" src="' + RESIM(p) + '" alt="' + (i ? '' : 'Usta Kunduz') + '" draggable="false">').join('') + '</div>' +
      '<img class="at-tezgah" alt="" draggable="false">' +
      '<svg class="at-ust"><ellipse class="at-golge" rx="0" ry="0"/><g class="at-kutuk">' + KUTUK + '</g><g class="at-sekil"></g></svg></div>' +
      '<button type="button" class="rk-atla" aria-label="Atla">Atla »</button>' +
      '<div class="rk-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button><div hidden>' +
      '</div><div class="at-sira" aria-label="Yapılan şekiller"></div><div class="at-dugmeler">' +
      sekiller.map(n => '<button type="button" class="at-dugme" data-n="' + n + '" aria-label="' + n + '"><svg viewBox="-62 -56 124 112" aria-hidden="true">' + sekil(n) +
        '</svg><b lang="en">' + n + '</b><i class="rk-tik" aria-hidden="true">✓</i></button>').join('') + '</div></div></div></div>';
    const root = c.stage.querySelector('.at'), alan = root.querySelector('.rk-alan'), resim = root.querySelector('.rk-resim');
    const bk = root.querySelector('.at-bk'), pozlar = [...bk.querySelectorAll('img')], tezgah = root.querySelector('.at-tezgah');
    const golge = root.querySelector('.at-golge');
    const ust = root.querySelector('.at-ust'), kutuk = root.querySelector('.at-kutuk'), sekilG = root.querySelector('.at-sekil');
    const yansimalar = [...root.querySelectorAll('.rk-yansimalar i')];
    const alt = root.querySelector('.rk-alt'), ileri = root.querySelector('.rk-ileri'), dugmeler = root.querySelector('.at-dugmeler');
    const buttons = new Map([...root.querySelectorAll('.at-dugme')].map(b => [b.dataset.n, b]));

    /* ---------- the meadow: whole, never cut, sitting on the buttons; mirrored around (renkler.js, sakla.js) ---------- */
    let olcek = 1, busy = false, bekleyen = false;
    function sahneKur(ad) {
      S = SAHNELER[ad];
      resim.style.backgroundImage = 'url(' + RESIM(S.resim) + ')';
      for (const y of yansimalar) y.style.backgroundImage = resim.style.backgroundImage;
      tezgah.src = RESIM(S.resim + '-tezgah');
      ust.setAttribute('viewBox', '0 0 ' + S.W + ' ' + S.H);
      const pct = (v, of) => (v / of * 100).toFixed(3) + '%';
      Object.assign(bk.style, { left: pct(S.bk.x, S.W), top: pct(S.bk.y, S.H), width: pct(CERCEVE.W * S.bk.k, S.W), height: pct(CERCEVE.H * S.bk.k, S.H) });
      kutukKoy(kutukYer);
    }
    function yerlestir() {
      if (!resim.isConnected) return;
      const w = alan.clientWidth, h = alan.clientHeight;
      if (!w || !h) return;
      const ad = w / h > 1.05 ? 'yatay' : 'dikey';
      dugmeler.classList.toggle('genis', ad === 'yatay');
      if (SAHNELER[ad] !== S || !resim.style.backgroundImage) { if (busy) bekleyen = true; else sahneKur(ad); }
      const room = Math.max(120, h - alt.offsetHeight - 6);
      const s = Math.min(w / S.W, h / S.H, room / (S.GORUNUR.y1 - S.GORUNUR.y0)) * S.uzak;
      const cw = Math.round(S.W * s), ch = Math.round(S.H * s), left = Math.round((w - cw) / 2);
      // (the wide meadow has clouds at its top edge: it keeps its top at the top, the room left is its grass mirrored below)
      const top = Math.round(S.ustAyna ? Math.max(-S.GORUNUR.y0 * s, Math.min(0, room - S.GORUNUR.y1 * s))
        // the tall one: the workbench a little above the middle of the room, grass left under it, never under the buttons
        : Math.min(room - S.GORUNUR.y1 * s - 8, room * 0.47 - (S.GORUNUR.y0 + S.GORUNUR.y1) / 2 * s));
      olcek = s;
      Object.assign(resim.style, { width: cw + 'px', height: ch + 'px', left: left + 'px', top: top + 'px' });
      resim.style.setProperty('--s', (s / S.f).toFixed(4));
      // the tall meadow: its plain sky goes on above it and its plain grass below it (only its sides are mirrored)
      if (tabela.isConnected) tabelaYer();
      alan.style.background = S.ustAyna ? '#8ad5f7' : 'linear-gradient(#7cd5fd 0 ' + (top + ch / 2) + 'px, #72a84a ' + (top + ch / 2) + 'px)';
      let k = 0;
      for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) {
        if (!dx && !dy) continue;
        const el = yansimalar[k++], x = left + dx * cw, y = top + dy * ch;
        const shows = (S.ustAyna || dy === 0) && x < w && x + cw > 0 && y < h && y + ch > 0;
        el.hidden = !shows;
        if (shows) Object.assign(el.style, { left: x + 'px', top: y + 'px', width: cw + 'px', height: ch + 'px', transform: 'scale(' + (dx ? -1 : 1) + ',' + (dy ? -1 : 1) + ')' });
      }
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);
    const birak = () => { busy = false; if (bekleyen) { bekleyen = false; yerlestir(); } };

    /* ---------- Usta Kunduz, the log and the shape ---------- */
    const poz = name => { for (const p of pozlar) p.classList.toggle('on', p.dataset.poz === name); };
    // a point of his frame in the meadow's pixels
    const cer = p => ({ x: S.bk.x + p.x * S.bk.k, y: S.bk.y + p.y * S.bk.k, w: (p.w || 0) * S.bk.k });
    // where the log is, by meaning: on the workbench, at his mouth, or gone; its size (1 whole, smaller as it is gnawed)
    let kutukYer = 'tezgah', kutukBoy = 1;
    const kutukNokta = yer => yer === 'agiz' ? cer(CERCEVE.agiz) : S.kutuk;
    function kutukCiz(p, boy = kutukBoy, aci = 0) {
      kutuk.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + aci.toFixed(1) + ') scale(' + (p.w / KUTUK_W * boy).toFixed(3) + ' ' + (p.w / KUTUK_W * (0.6 + boy * 0.4)).toFixed(3) + ')');
    }
    function kutukKoy(yer) { kutukYer = yer; kutuk.style.display = yer === 'yok' ? 'none' : ''; if (yer !== 'yok') kutukCiz(kutukNokta(yer)); golgeCiz(yer === 'tezgah'); }
    // a soft shadow under the log while it lies on the workbench
    function golgeCiz(on, k = 1) {
      const p = S.kutuk;
      golge.setAttribute('cx', p.x - p.w * 0.02); golge.setAttribute('cy', p.y + p.w * 0.17);
      golge.setAttribute('rx', on ? p.w * 0.5 * k : 0); golge.setAttribute('ry', on ? p.w * 0.06 * k : 0);
    }
    const lerp = (a, b, e) => ({ x: a.x + (b.x - a.x) * e, y: a.y + (b.y - a.y) * e, w: a.w + (b.w - a.w) * e });
    // the shape in his hands, or flying to its button
    let gosterilen = null;
    function sekilCiz(p, k = 1) { sekilG.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') scale(' + (p.w / 110 * k).toFixed(3) + ')'); }
    function sekilGoster(n) {
      gosterilen = n;
      sekilG.innerHTML = sekil(n) + '<circle class="at-dokun" r="70"/>';
      sekilG.style.display = '';
    }
    sekilG.addEventListener('click', () => {
      if (!gosterilen) return;
      const n = gosterilen, p = cer(CERCEVE.el);
      tween(380, q => sekilCiz({ x: p.x, y: p.y - Math.sin(q * Math.PI) * 26 * S.f, w: p.w }), alive);
      sus(); say(n);
    });
    // a little lean of his whole body (toward the workbench), in % of his box
    const egil = (dy, sc = 1) => { bk.style.transform = 'translateY(' + dy.toFixed(2) + '%) scale(' + sc.toFixed(3) + ')'; };
    // wood shavings from a point of the meadow
    function talas(p, count = 8, spread = 60) {
      const r = resim.getBoundingClientRect(), a = alan.getBoundingClientRect();
      ingilizceOyunlari.parca.pieces(alan, r.left - a.left + p.x * olcek, r.top - a.top + p.y * olcek,
        { colours: ['#e9c48f', '#c8915a', '#f3d9ad', '#a0703f'], count, spread, size: 9, fall: 34 });
    }
    // the sign hanging on two ropes in the middle of the sky, just over his head (under ⏭ Atla): the Turkish line carved in
    // its wood; while a shape is shown, the shape's word in capitals with the shape (in its colour) beside it
    const tabela = document.createElement('div');
    tabela.className = 'at-tabela';
    tabela.innerHTML = '<i class="at-ip"></i><i class="at-ip sag"></i>' + TABELA + '<p class="at-tabela-yazi"></p>';
    const tabelaYazi = tabela.querySelector('.at-tabela-yazi');
    const CUMLE = 'Bir şekle dokun, Usta Kunduz yapsın!';
    function tabelaYaz(n) {
      tabela.classList.toggle('kelime', !!n);
      if (n) { tabelaYazi.lang = 'en'; tabelaYazi.innerHTML = '<svg class="at-tabela-ikon" viewBox="-62 -56 124 112" aria-hidden="true">' + sekil(n) + '</svg><b>' + n.toUpperCase() + '</b>'; }
      else { tabelaYazi.lang = 'tr'; tabelaYazi.textContent = CUMLE; }
    }
    // it turns over to the new writing (it folds up and opens again)
    async function tabelaCevir(n) {
      await tween(140, q => { tabelaYazi.style.transform = 'scaleY(' + (1 - q).toFixed(3) + ')'; }, alive);
      tabelaYaz(n);
      await tween(200, q => { tabelaYazi.style.transform = 'scaleY(' + easeOutBack(q).toFixed(3) + ')'; }, alive);
      tabelaYazi.style.transform = '';
    }
    tabelaYaz(null);
    tabela.style.visibility = 'hidden';
    alan.append(tabela);
    // its place: under ⏭ Atla, its bottom just over his helmet; smaller if the sky is too low for it
    let tabelaOlcek = 1, tabelaAci = 0, tabelaIniyor = -1;
    const atla = root.querySelector('.rk-atla');
    function tabelaYer() {
      const r = resim.offsetTop, helmet = r + (S.bk.y + 165 * S.bk.k) * olcek;
      const ust = atla.offsetTop + atla.offsetHeight + 8, h = tabela.offsetHeight || 1;
      tabelaOlcek = Math.max(0.6, Math.min(1, (helmet - 6 - ust) / h));
      tabela.style.top = Math.max(ust, helmet - 6 - h * tabelaOlcek) + 'px';
      tabelaCiz();
    }
    const tabelaCiz = () => { tabela.style.transform = 'translate(-50%, ' + (tabelaIniyor < 0 ? 0 : tabelaIniyor).toFixed(1) + 'px) scale(' + tabelaOlcek.toFixed(3) + ') rotate(' + tabelaAci.toFixed(2) + 'deg)'; };
    async function tabelaIn() {
      tabelaYer();
      tabela.style.visibility = '';
      await tween(900, q => { const e = easeOutBack(q); tabelaIniyor = -(1 - e) * 260; tabelaAci = Math.sin(q * Math.PI * 2) * 6 * (1 - q); tabelaCiz(); }, alive);
      tabelaIniyor = -1;
      ingilizceOyunlari.parca.frames((dt, t) => { tabelaAci = Math.sin(t * 1.3) * 2; tabelaCiz(); }, () => live.on && tabela.isConnected);
    }

    /* ---------- making a shape ---------- */
    const yapildi = new Set();
    const bitti = () => sekiller.every(n => yapildi.has(n));
    async function yap(n) {
      if (busy || !live.on) return;
      busy = true;
      playCue('tap', { gain: 0.4 });
      // he leans to the workbench, takes the log in both hands and lifts it to his mouth
      await tween(220, q => egil(Math.sin(q * Math.PI / 2) * 3), alive);
      poz('kunduz-kemir');
      const from = S.kutuk, to = cer(CERCEVE.agiz);
      kutukYer = 'agiz';
      golgeCiz(false);
      await tween(420, q => { const e = smooth(q); egil(3 * (1 - e)); kutukCiz(lerp(from, to, e), 1, -8 * Math.sin(q * Math.PI)); }, alive);
      egil(0);
      // three quick bites: shavings fly, the log gets smaller
      for (let i = 0; i < 3 && live.on; i++) {
        playCue('tap', { gain: 0.55 });
        talas(to, 9, 55 * S.f + 20);
        const b0 = kutukBoy, b1 = 1 - (i + 1) * 0.22;
        await tween(190, q => { egil(Math.sin(q * Math.PI) * 1.4, 1 + Math.sin(q * Math.PI) * 0.015); kutukBoy = b0 + (b1 - b0) * q; kutukCiz(to, kutukBoy, Math.sin(q * Math.PI * 2) * 6); }, alive);
        await wait(110);
      }
      if (!live.on) return;
      // at the third bite it turns into the shape, held up in his hands
      kutukKoy('yok'); kutukBoy = 1;
      talas(to, 16, 90 * S.f + 20);
      poz('kunduz-goster');
      sekilGoster(n);
      const el = cer(CERCEVE.el);
      playCue('star', { gain: 0.6 });
      await tween(420, q => sekilCiz(lerp(to, el, smooth(q)), Math.max(0.2, easeOutBack(q))), alive);
      sekilCiz(el);
      tabelaCevir(n);
      sus(); say(n);
      await wait(1700);
      if (!live.on) return;
      // a thumbs up, and the shape flies into its button
      poz('kunduz-aferin');
      await ucur(n);
      tabelaCevir(null);
      yapildi.add(n);
      buttons.get(n).classList.add('yapildi');
      playCue('correct', { gain: 0.5 });
      if (bitti() && !finalOldu) return final();
      await wait(450);
      poz(finalOldu ? 'kunduz-final' : 'kunduz');
      await yeniKutuk();
      birak();
    }
    // the made shapes on the grass in front of the workbench, side by side; a shape made again gets a ×2, ×3 badge
    const siraEl = root.querySelector('.at-sira'), sayi = new Map(), yuvalar = new Map();
    function yuva(n) {
      if (yuvalar.has(n)) return yuvalar.get(n);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'at-yuva'; b.setAttribute('aria-label', n);
      b.innerHTML = '<svg viewBox="-62 -56 124 112" aria-hidden="true">' + sekil(n) + '</svg><i class="at-rozet-sayi" hidden></i>';
      b.style.visibility = 'hidden';
      b.onclick = () => { b.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-10px)' }, { transform: 'translateY(0)' }], { duration: 320, easing: 'ease-out' }); sus(); say(n); };
      siraEl.append(b);
      yuvalar.set(n, b);
      return b;
    }
    // the shape flies from his hands down to its place on the grass, shrinking
    async function ucur(n) {
      const y = yuva(n), b = y.getBoundingClientRect(), r = resim.getBoundingClientRect();
      const from = cer(CERCEVE.el), to = { x: (b.left + b.width / 2 - r.left) / olcek, y: (b.top + b.height / 2 - r.top) / olcek, w: b.width * 0.95 / olcek };
      await tween(650, q => { const e = smooth(q); const p = lerp(from, to, e); p.y -= Math.sin(q * Math.PI) * 90 * S.f; sekilCiz(p); }, alive);
      gosterilen = null;
      sekilG.style.display = 'none';
      y.style.visibility = '';
      const k = (sayi.get(n) || 0) + 1;
      sayi.set(n, k);
      const rozet = y.querySelector('.at-rozet-sayi');
      if (k > 1) {
        rozet.hidden = false;
        rozet.textContent = '×' + k;
        rozet.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.5) translateY(-4px)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      }
      y.animate([{ transform: 'scale(1.2)' }, { transform: 'scale(1)' }], { duration: 260 });
    }
    // a new log rolls onto the workbench from the side
    async function yeniKutuk() {
      kutukBoy = 1;
      kutukKoy('tezgah');
      const p = S.kutuk, d = 260 * S.f;
      playCue('tap', { gain: 0.3 });
      await tween(520, q => { const e = smooth(q); kutukCiz({ x: p.x + d * (1 - e), y: p.y, w: p.w }, 1, 0); kutuk.style.opacity = String(Math.min(1, q * 2.5)); golgeCiz(true, e); }, alive);
      kutuk.style.opacity = '';
      kutukCiz(p);
    }
    let finalOldu = false;
    async function final() {
      finalOldu = true;
      await wait(350);
      if (!live.on) return;
      poz('kunduz-final');
      playCue('island', { gain: 0.7 });
      const p = cer(CERCEVE.bas), r = resim.getBoundingClientRect(), a = alan.getBoundingClientRect();
      ingilizceOyunlari.parca.pieces(alan, r.left - a.left + p.x * olcek, r.top - a.top + (p.y + 200) * olcek,
        { colours: Object.values(SEKIL).map(s => s.renk), symbols: ['✦', '★', '✦', '•'], count: 24, spread: 160, fall: 10 });
      await wait(600);
      if (!live.on) return;
      await yeniKutuk();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' })
        .finished.then(() => { if (live.on) ileri.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'translateY(0)' }], { duration: 1600, iterations: Infinity, easing: 'ease-in-out' }); }, () => {});
      birak();
    }

    for (const [n, b] of buttons) b.onclick = () => {
      b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      yap(n);
    };
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    root.querySelector('.rk-atla').onclick = () => { playCue('tap'); stop(); c.bitti(); };
    function stop() { live.on = false; sus(); ro.disconnect(); }
    yerlestir();
    setTimeout(() => { if (live.on) tabelaIn(); }, 400);
    return stop;
  }

  return { oyna, rozet, SEKIL, sekil, TABELA };
})();
