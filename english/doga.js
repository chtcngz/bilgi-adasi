// Doğada Keşif (Ada 6 · Bitkiler, 1. etap; the owner's plan, 23.12.2026: ingilizceoyunlar.md › OY-A6-BITKI): tree, flower, leaf, grass, eat, sleep.
// One sunny meadow (upright on a phone, wide on a tablet): a giraffe by the tree's low branch, a horse on the grass, a cat at the tree's foot.
// - A plant's word: the scene dims a little and that plant alone stays bright: the whole tree glows, the flowers sway, one leaf comes out
//   of the branch and grows, tufts of grass sway. eat: the horse eats grass, the giraffe leaves; sleep: the cat curls up, z z z.
// - asama 1 (tanıtım): six word buttons, or a press on the scene itself. "tree · ağaç" over it, the word is said; eat: both animals. A new
//   press cuts the one before at once. Atla » on the top right; when all six are tried it becomes Next Stage ▶.
// - asama 2 (sınama): 6 questions in a mixed order, the word is not said by itself, 🔊 says it; eat: the horse or the giraffe, by chance.
//   Right: the word is written and said, the next one comes. Wrong: the button shakes, the move starts again; after two wrong the
//   right one glows; a word missed at its first try is asked once more at the end. Then all three animals do their moves, and Next Stage ▶.
// The look (buttons, names, heading) is evde.css's; doga.css has only this game's own.
// englishDoga.oyna(c): c = { stage, asama: 1 | 2, kelimeler: [[en, tr], …], baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishDoga.rozet(): the etap's picture on the path (HTML): the sleeping cat.
const englishDoga = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/doga/' + name + '.webp?v=2';
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  const YAPRAK = '<svg viewBox="0 0 120 200" aria-hidden="true"><path d="M60 4C62 14 61 22 60 30" fill="none" stroke="#6b4a2a" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M60 28C104 58 112 118 60 194C8 118 16 58 60 28Z" fill="#8fb043"/><path d="M60 28C16 58 8 118 60 194Z" fill="#739a3a"/>' +
    '<path d="M60 28C104 58 112 118 60 194C8 118 16 58 60 28Z" fill="none" stroke="#3d451c" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M60 30V160M60 72L84 56M60 72L36 56M60 104L90 86M60 104L30 86M60 134L82 120M60 134L38 120" fill="none" stroke="#3d451c" stroke-width="3.5" stroke-linecap="round"/></svg>';
  const TUTAM = '<svg viewBox="0 0 160 120" aria-hidden="true"><g stroke="#4c6420" stroke-width="3" stroke-linejoin="round">' +
    '<path d="M44 120C40 84 26 58 6 44C38 50 58 80 62 120Z" fill="#7da33a"/><path d="M98 120C102 80 122 52 152 40C130 62 120 88 118 120Z" fill="#7da33a"/>' +
    '<path d="M56 120C52 74 46 40 32 14C62 38 76 76 78 120Z" fill="#94b946"/><path d="M84 120C86 72 98 36 122 10C112 44 108 82 106 120Z" fill="#94b946"/>' +
    '<path d="M68 120C66 70 70 32 82 2C92 36 94 78 92 120Z" fill="#a9ca55"/></g></svg>';

  // the animals' pictures (tools/poz/doga.json): w, h: the canvas; its middle is the hind foot (the cat: its body's middle), its bottom the foot line;
  // agiz: the mouth when it eats, on the canvas; golge: the shadow's middle (from the canvas's) and width
  const HAYVAN = {
    giraffe: { ad: 'zürafa', w: 1002, h: 549, poz: 3, agiz: [14, 90], golge: [-105, 400] },
    cat: { ad: 'kedi', w: 814, h: 801, poz: 2, golge: [0, 640] },
    horse: { ad: 'at', w: 976, h: 518, poz: 3, agiz: [44, 500], golge: [-130, 420] }
  };
  // the two scenes. x: what must be seen, left to right; ust, alt: up and down; the animals: x, y: the canvas's foot point in the picture's
  // pixels, b: its scale; parca: the plants cut out of the picture [x, y, w, h]; yaprak: the big leaf's stem and its height, dal: the
  // branch's leaves (a press there is leaf); tutam: the tufts [x, foot line, width]; ad: the names' middle ('iki': in two lines, between the horse, the giraffe and the cat); ufuk: the grass begins; the flowers are
  // not in the background (cayir-*.webp): they stand over it, sway, and are nearer than the horse
  const YER = {
    dik: { ad: 'dikey', w: 1500, h: 2000, x: [10, 1490], ust: 400, alt: 1745, ufuk: 1090,
      giraffe: { x: 1205, y: 1135, b: .66 }, horse: { x: 860, y: 1385, b: .72 }, cat: { x: 1005, y: 1740, b: .45 },
      parca: { agac: [0, 0, 1091, 1343], cicek1: [0, 1290, 609, 422], cicek2: [934, 1260, 566, 426], cimen: [0, 1087, 1500, 913] },
      yaprak: [720, 690, 260], dal: [[620, 670], [900, 670], [900, 860], [620, 860]], tutam: [[620, 1500, 170], [1080, 1215, 130], [420, 1735, 210], [690, 1740, 170], [1270, 1740, 200]],
      yer: { tree: [620, 330], leaf: [700, 575], flower: [1275, 1268, 'iki'], grass: [1275, 1268, 'iki'], eat: { giraffe: [1090, 660], horse: [400, 1605] }, sleep: [1200, 1445] },
      kam: { tree: 330, flower: 750, leaf: 690, grass: 750, eat: 800, sleep: 1005 } },
    yatay: { ad: 'yatay', w: 2000, h: 1333, x: [0, 2000], ust: 200, alt: 1262, ufuk: 890,
      giraffe: { x: 1210, y: 955, b: .63 }, horse: { x: 1690, y: 1065, b: .68 }, cat: { x: 790, y: 1252, b: .41 },
      parca: { agac: [0, 0, 1154, 1102], cicek1: [0, 1010, 619, 323], cicek2: [1423, 990, 577, 343], cimen: [0, 877, 2000, 456] },
      yaprak: [760, 580, 275], dal: [[660, 560], [950, 560], [950, 720], [660, 720]], tutam: [[560, 1240, 180], [1370, 985, 140], [1060, 1245, 210], [1270, 1200, 200], [1440, 1130, 170]],
      yer: { tree: [900, 230], leaf: [800, 465], flower: [1190, 1060], grass: [1190, 1060], eat: { giraffe: [1180, 520], horse: [1600, 670] }, sleep: [750, 870] },
      kam: { tree: 350, flower: 1000, leaf: 760, grass: 1000, eat: 1300, sleep: 790 } }
  };
  // depth: the scene comes near by ZUM while a word is on (kam: towards which x; the feet stay where they are)
  const ZUM = 1.07;
  const BITKI = ['tree', 'flower', 'leaf', 'grass'], YE = 1200, CIGNE = 900;
  // an animal's pose at t ms of its move: it stands, then eats and chews in turn (slowly: its head is up when it chews); the cat curls up
  const POZ = {
    yemek: t => (t < 450 ? 1 : (t - 450) % (YE + CIGNE) < YE ? 2 : 3),
    uyku: t => (t < 550 ? 1 : 2)
  };

  function oyna(c) {
    const live = { on: true, timers: [], kare: 0 };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, KELIME = c.kelimeler.filter(k => BITKI.includes(k[0]) || k[0] === 'eat' || k[0] === 'sleep'), N = KELIME.length, TR = Object.fromEntries(KELIME.map(k => [k[0], k[1]]));
    c.stage.innerHTML = '<div class="ev dg asama-' + asama + '" lang="tr"><div class="ev-sahne"><div class="dg-dunya"><i class="ev-zemin" aria-hidden="true"></i><div class="ev-oda"></div><div class="ev-oda dg-bulanik"></div><i class="dg-perde" aria-hidden="true"></i>' +
      ['cimen', 'agac', 'cicek1', 'cicek2'].map(p => '<i class="dg-parca" data-p="' + p + '" aria-hidden="true"></i>').join('') +
      '<div class="dg-tutamlar" aria-hidden="true">' + ('<i>' + TUTAM + '</i>').repeat(5) + '</div>' +
      Object.entries(HAYVAN).map(([h, A]) => '<i class="ev-golge var" data-g="' + h + '" aria-hidden="true"></i>' +
        '<div class="dg-hayvan" data-h="' + h + '" role="img" aria-label="' + A.ad + '"><div class="dg-ic">' + Array.from({ length: A.poz }, (_, i) => '<img src="' + RESIM(h + '-' + (i + 1)) + '" alt="" draggable="false">').join('') + '</div>' +
        (A.agiz ? '<span class="dg-kirinti" style="left:' + A.agiz[0] / A.w * 100 + '%;top:' + A.agiz[1] / A.h * 100 + '%">' + '<b></b>'.repeat(4) + '</span>' : '<span class="dg-zzz"><b>z</b><b>z</b><b>Z</b></span>') + '</div>').join('') +
      '<div class="dg-yaprak" aria-hidden="true">' + YAPRAK + '</div></div>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p><p class="ev-ad" aria-hidden="true"><b lang="en"></b><i>·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N,
        sol: asama === 2 ? '<button type="button" class="ub-dugme ev-dinle" aria-label="Kelimeyi dinle">' + HOPARLOR + '</button>' : '',
        sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' +
      (asama === 1 ? 'Bir kelimeye ya da sahneye dokun.' : 'Parlayan ne? Hayvan ne yapıyor?') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + KELIME.map(([k]) => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s);
    ['#cfe8f2', '#7c9d47', '#71923f'].forEach((r, i) => root.style.setProperty('--ev-' + ['tavan', 'yer', 'yer2'][i], r));
    const sahne = $('.ev-sahne'), dunya = $('.dg-dunya'), oda = $('.ev-oda'), bulanik = $('.dg-bulanik'), zemin = $('.ev-zemin'), alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla');
    const adlar = [...root.querySelectorAll('.ev-ad')], yaprak = $('.dg-yaprak'), tutamlar = [...root.querySelectorAll('.dg-tutamlar i')], bar = englishUstBar.kur(root, N);
    const dugme = {}, hayvan = {}, golge = {}, parca = {};
    for (const [k] of KELIME) dugme[k] = $('.ev-dugme[data-k="' + k + '"]');
    for (const h in HAYVAN) { hayvan[h] = $('.dg-hayvan[data-h="' + h + '"]'); golge[h] = $('[data-g="' + h + '"]'); }
    for (const p of root.querySelectorAll('.dg-parca')) parca[p.dataset.p] = p;

    /* ---------- the meadow ---------- */
    let geo = null, tur = '', yazili = [];     // yazili: the names on the scene now: [word, its place in the picture]
    const isler = {};      // the animals that move now -> when it began (ms)
    const kutu = (e, l, t, w, h) => Object.assign(e.style, { left: l + 'px', top: t + 'px', width: w + 'px', height: h + 'px' });
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, kol = dik ? 3 : N, gap = W < 420 ? 8 : 10;
      const bw = Math.floor(Math.min((Math.min(W, dik ? 560 : 1000) - 24 - (kol - 1) * gap) / kol, 150)), bh = Math.round(Math.max(44, Math.min(H * .07, 62)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.round(Math.min(bh * .46, bw * .24, 27)) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const G = alt.offsetHeight, M = YER[dik ? 'dik' : 'yatay'], ust = $('.ub').offsetTop + 42;
      if (tur !== M.ad) {
        tur = M.ad;
        for (const e of [oda, bulanik, zemin]) e.style.backgroundImage = 'url("' + RESIM('cayir-' + M.ad) + '")';
        for (const p in parca) parca[p].style.backgroundImage = 'url("' + RESIM(p + '-' + M.ad) + '")';
      }
      const [xa, xb] = M.x;
      let s = Math.max(W / M.w, Math.min(W / (xb - xa), (H - G - ust) / (M.alt - M.ust)));
      s = Math.min(s, (H - G - 12) / (M.alt - M.ust));
      const sw = M.w * s, sh = M.h * s, ox = sw < W ? (W - sw) / 2 : Math.max(W - sw, Math.min(0, W / 2 - (xa + xb) / 2 * s));
      const oy = Math.max(Math.min(H - G - M.alt * s, (H - sh) * .7), 12 - M.ust * s);
      kutu(oda, ox, oy, sw, sh); kutu(bulanik, ox, oy, sw, sh);
      kutu(zemin, ox, oy + sh - 3, sw, sh);
      sahne.classList.toggle('dar', sw < W - 1);
      sahne.classList.toggle('yatay', !dik);
      const adH = Math.max(34, Math.min(W * .1, H * .085, 60));
      root.style.setProperty('--ev-ad', adH + 'px');
      geo = { W, H, M, s, ox, oy, adH, ust };
      kamera();
      for (const p in parca) { const [x, y, w, h] = M.parca[p]; kutu(parca[p], ox + x * s, oy + y * s, w * s, h * s); }
      for (const h in HAYVAN) {
        const A = HAYVAN[h], Y = M[h], q = Y.b * s, x = ox + Y.x * s, y = oy + Y.y * s, gw = A.golge[1] * q;
        kutu(hayvan[h], x - A.w * q / 2, y - A.h * q, A.w * q, A.h * q);
        kutu(golge[h], x + A.golge[0] * q - gw / 2, y - gw * .1, gw, gw * .17);
      }
      const [lx, ly, lh] = M.yaprak;
      kutu(yaprak, ox + lx * s - lh * .3 * s, oy + ly * s, lh * .6 * s, lh * s);
      tutamlar.forEach((e, i) => { const t = M.tutam[i]; kutu(e, ox + (t[0] - t[2] / 2) * s, oy + (t[1] - t[2] * .75) * s, t[2] * s, t[2] * .75 * s); });
      adYeri();
    }
    let kelime = '';       // the word on the scene now
    const kamera = () => { const { M, s, ox, oy } = geo, x = ox + (M.kam[kelime] ?? M.w / 2) * s; dunya.style.transformOrigin = x + 'px ' + (oy + M.alt * s) + 'px'; geo.kx = x; geo.ky = oy + M.alt * s; };
    // the names stand over what they name, inside the window and under the heading
    function adYeri() {
      if (!geo) return;
      const { W, H, s, ox, oy, adH, ust, kx, ky } = geo, p = $('.ev-baslik').getBoundingClientRect().bottom - root.getBoundingClientRect().top;
      yazili.forEach(([, x, y], i) => {
        const w = adlar[i].offsetWidth;
        adlar[i].style.left = Math.max(10, Math.min(W - w - 10, kx + (ox + x * s - kx) * ZUM - w / 2)) + 'px';
        adlar[i].style.top = Math.min(H - alt.offsetHeight - adH, Math.max(ust + 4, p + 4, ky + (oy + y * s - ky) * ZUM - adH / 2)) + 'px';
      });
    }
    const pozla = (h, p) => { const e = hayvan[h]; if (e.dataset.poz === String(p)) return; e.dataset.poz = p; [...e.querySelectorAll('img')].forEach((im, i) => im.classList.toggle('acik', i === p - 1)); };
    const dongu = simdi => {
      if (!live.on) return;
      for (const h in isler) pozla(h, POZ[h === 'cat' ? 'uyku' : 'yemek'](Math.max(0, simdi - isler[h])));
      live.kare = requestAnimationFrame(dongu);
    };
    // what is on the scene is cut: the plant goes back, the animals stand still
    function dur() {
      delete root.dataset.bitki; delete root.dataset.kelime;
      for (const h in HAYVAN) { delete isler[h]; hayvan[h].classList.remove('isde'); pozla(h, 1); }
      yazma();
    }
    const YIYEN = ['horse', 'giraffe'];
    // a word's own scene, from its start. kim: which animals do it (eat: one or both)
    function goster(k, kim = k === 'sleep' ? ['cat'] : YIYEN) {
      dur();
      root.dataset.kelime = kelime = k; kamera();
      if (BITKI.includes(k)) { void root.offsetWidth; root.dataset.bitki = k; }
      else for (const h of kim) { void hayvan[h].offsetWidth; hayvan[h].classList.add('isde'); isler[h] = performance.now(); }
    }
    function yazma() { root.classList.remove('yazili'); yazili = []; for (const a of adlar) a.classList.remove('var'); }
    function yaz(k, kim = YIYEN) {
      const Y = geo.M.yer[k];
      yazma();
      yazili = k === 'eat' ? kim.map(h => [k, ...Y[h]]) : [[k, ...Y]];
      yazili.forEach((_, i) => { adlar[i].querySelector('b').textContent = k; adlar[i].querySelector('span').textContent = TR[k]; adlar[i].classList.toggle('iki', Y[2] === 'iki'); });
      adYeri();
      yazili.forEach((_, i) => { void adlar[i].offsetWidth; adlar[i].classList.add('var'); });
      root.classList.add('yazili');
      yazili.kim = kim;
    }
    // the window turned while names are on it: their places are the other picture's
    const ro = new ResizeObserver(() => { const [ilk] = yazili, kim = yazili.kim, once = tur; yerlestir(); if (ilk && tur !== once) yaz(ilk[0], kim); });
    ro.observe(root);
    yerlestir();
    dur();
    live.kare = requestAnimationFrame(dongu);
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    function stop() { live.on = false; sus(); ro.disconnect(); cancelAnimationFrame(live.kare); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      let no = 0;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = k => {
        const bu = ++no;
        cue('tap'); sus();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        goster(k); yaz(k);
        later(() => { if (bu === no) say(k); }, 250);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); atla.textContent = 'Next Stage ▶'; atla.setAttribute('aria-label', 'Next Stage'); atla.classList.add('git'); }, 2200);
      };
      for (const [k] of KELIME) dugme[k].onclick = () => sec(k);
      // a press on the scene: an animal, the branch's leaves, the flowers, the tree, and the grass where there is nothing else
      sahne.onclick = e => {
        const { M } = geo, b = oda.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * M.w, y = (e.clientY - b.top) / b.height * M.h;
        const ic = (px, py, w, h) => x >= px && x <= px + w && y >= py && y <= py + h;
        const h = Object.keys(HAYVAN).reverse().find(h => { const A = HAYVAN[h], Y = M[h], [g, w] = A.golge; return ic(Y.x + (g - w * .62) * Y.b, Y.y - A.h * Y.b, w * 1.24 * Y.b, A.h * Y.b); });
        const [, [x1, y1], [, y2]] = M.dal, [x0] = M.dal[0], P = M.parca, A = P.agac;
        const k = h ? (h === 'cat' ? 'sleep' : 'eat') : ic(x0, y1, x1 - x0, y2 - y1) ? 'leaf' : ic(...P.cicek1) || ic(...P.cicek2) ? 'flower'
          : y < M.dal[0][1] ? (x < A[2] ? 'tree' : '') : x > 40 && x < A[2] * .42 && y < A[3] ? 'tree' : y > M.ufuk ? 'grass' : '';
        if (k && dugme[k]) sec(k);
      };
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then: the owner, 23.12.2026)
    const sorular = mix(KELIME.map(k => k[0])), yiyen = [mix(YIYEN)[0]];
    const oynat = k => (k === 'eat' ? goster(k, yiyen) : goster(k));
    let soru = -1, yanlis = 0, kilit = true;
    $('.ev-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    function sonraki() {
      const k = sorular[++soru];
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu');
      bar.soru(Math.min(soru, N - 1));
      if (soru === N) $('.ev-baslik p').textContent = 'Bir kez daha bakalım.';
      yanlis = 0;
      oynat(k);
      cue('pop', { gain: .25 });
      later(() => { kilit = false; root.dataset.soru = k; }, 350);
    }
    for (const [k] of KELIME) dugme[k].onclick = () => {
      if (kilit) return;
      const b = dugme[k], dogru = sorular[soru];
      if (yanlis === 0 && soru < N) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        kilit = true;
        delete root.dataset.soru;
        sus(); cue('correct');
        b.classList.remove('ipucu');
        b.classList.add('dogru');
        yaz(k, k === 'eat' ? yiyen : undefined);
        later(() => say(k), 350);
        later(soru === sorular.length - 1 ? bitir : sonraki, 1900);
      } else {
        cue('wrong');
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => b.classList.remove('yanlis'), 900);
        oynat(dogru);
        if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
      }
    };
    function bitir() {
      dur();
      bar.biten(N);
      root.classList.add('bitti');
      for (const h in HAYVAN) { hayvan[h].classList.add('isde'); isler[h] = performance.now(); }
      kutla();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    later(sonraki, 300);
    return stop;
  }

  const rozet = () => '<span class="en-renk ev-rozet"><img src="' + RESIM('cat-2') + '" alt="" draggable="false"></span>';
  return { oyna, rozet };
})();
