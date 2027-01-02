// Parti Zamanı (Ada 9 · Özel Günler, 1. etap; the owner, 27.12.2026: ingilizceoyunlar.md › OY-A9-OZEL): party, gift, candle, balloon, flag, card.
// The living room of Ada 7 (its room, window and door), ready for the party from the start (the owner, 27.12.2026: not empty); each word brings its thing to life where it stands.
//   gift: the lid lifts, light and stars come out · candle: the room gets dark, the wick is lit, its light spreads and flickers · balloon: the yellow one swells, all sway ·
//   flag: it waves · card: it opens, hearts fly out · party: the garland swings, confetti falls, everything dances where it stands
// - asama 1 (tanıtım): six word buttons, or a press on the thing itself. The candle is not lit until its word; then it stays lit. When all six are tried Atla » is Next Stage ▶.
// - asama 2 (sınama): a thing does its move, the child finds its written word. party is the last of the six. Wrong: the pressed word's thing moves and says its name, then the asked
//   one again; after two wrong the right button glows. A word missed at its first try is asked once more at the end (not saved). Then the whole party.
// No camera: one thing moves where it stands, the rest gets a little darker (.claude/skills/oyun-sahnesi).
//   englishParti.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
//   englishParti.rozet(): the etap's picture on the path (HTML)
const englishParti = (() => {
  const RESIM = n => 'assets/images/english/parti/' + n + '.webp?v=1', ODA = n => 'assets/images/english/oturma/' + n + '.webp?v=1';
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Hangi eşya canlandı? Adını bul.', soyle: 'Hangi eşya canlandı? Adını bul.' };
  const RENK = ['#f9907c', '#fbc95f', '#a5d3b8', '#bfa6d3', '#8cc3da'], INK = '#7a5340';

  // the things and the furniture, the farther one first. w, h: the picture; ses: its sound; sure: how long its show takes before the next step; oda: the living room's own picture
  const ESYA = {
    window: { w: 640, h: 652, oda: 1 }, door: { w: 442, h: 790, oda: 1 }, party: { ad: 'parti süsü', ses: 'parti', sure: 4200 }, koltuk: { w: 860, h: 549 },
    balloon: { ad: 'balonlar', w: 420, h: 570, ses: 'pop', sure: 2900 }, flag: { ad: 'bayrak', w: 370, h: 482, ses: 'whoosh', sure: 2900 }, candle: { ad: 'mum', w: 384, h: 512, ses: 'kibrit', sure: 3600 },
    sehpa: { w: 592, h: 476 }, card: { ad: 'kart', w: 356, h: 510, ses: 'star', sure: 3100 }, gift: { ad: 'hediye', w: 456, h: 498, ses: 'start', sure: 3200 }
  };
  const SIRA = Object.keys(ESYA), SOZLER = ['gift', 'candle', 'balloon', 'flag', 'card', 'party'];
  // the two rooms, in the picture's pixels (tools/yerlestir.py; the owner's yes, 27.12.2026). yer: [middle, bottom, scale]; sus: the garland [left, top, width, how many arches];
  // isim: the word's middle, on the bare floor in front, the same for all six;
  // kacis: the room's vanishing point [x, the ceiling's y, the floor's y, where the two halves meet]; dis: how much larger the two copies are. Where the window is wider or longer than the
  // room, the same picture, enlarged about that point, goes on round it (every line of the walls and boards runs through the point, so they meet)
  const YER = {
    dik: { ad: 'dik', w: 1125, h: 2000, x: [0, 1125], ust: 262, alt: 1610, sus: [189, 282, 748, 2], isim: [562, 1552], kacis: [562, 544, 905, 640], dis: [1.7, 1.3],
      yer: { window: [610, 850, .42], door: [310, 1178, .52], koltuk: [612, 1205, .47], balloon: [752, 1012, .62], flag: [822, 1135, .36], candle: [985, 1147, .36], sehpa: [160, 1460, .48], card: [165, 1262, .36], gift: [590, 1440, .48] } },
    yatay: { ad: 'yatay', w: 2000, h: 1125, x: [95, 1905], ust: 140, alt: 1100, sus: [296, 146, 1388, 3], isim: [990, 1050], kacis: [990, 447, 447, 450], dis: [1.64, 1.28],
      yer: { window: [880, 440, .4], door: [450, 754, .6], koltuk: [900, 785, .6], balloon: [1112, 612, .6], flag: [1312, 682, .4], candle: [1480, 692, .4], sehpa: [440, 985, .52], card: [445, 772, .4], gift: [960, 938, .5] } }
  };
  const FITIL = [.43, .19];      // the wick's end in the candle's picture: the light's middle

  // the garland, wall to wall: a string in arches with pennants on it (viewBox: the picture's px)
  function susCiz(en, kol) {
    const n = 5, f = 72, sag = 54, w = en / kol, y = x => 8 + sag * 4 * ((x % w) / w) * (1 - (x % w) / w);
    let ip = '', b = '';
    for (let s = 0; s < kol; s++) {
      ip += (s ? '' : 'M0 8') + 'Q' + (s * w + w / 2) + ' ' + (8 + 2 * sag) + ' ' + (s + 1) * w + ' 8';
      for (let j = 0; j < n; j++) {
        const x0 = s * w + w * (j + .12) / n, x1 = s * w + w * (j + .88) / n, m = (x0 + x1) / 2, r = v => v.toFixed(1);
        b += '<path style="transform-origin:' + r(m) + 'px ' + r(y(m)) + 'px;--g:' + (s * n + j) + '" fill="' + RENK[(s * n + j) % 5] + '" d="M' + r(x0) + ' ' + r(y(x0)) + 'Q' + r(m) + ' ' + r(2 * y(m) - (y(x0) + y(x1)) / 2) + ' ' + r(x1) + ' ' + r(y(x1)) + 'L' + r(m) + ' ' + r(y(m) + f) + 'Z"/>';
      }
    }
    return '<svg viewBox="0 0 ' + en + ' 150" aria-hidden="true"><g stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">' + b + '<path class="ip" fill="none" stroke-width="5.5" d="' + ip + '"/></g></svg>';
  }
  // the confetti: the owner's shapes (a dot, a star, a curl, a strip of paper)
  const SEKIL = ['<circle cx="12" cy="12" r="6"/>', '<path d="M12 2l3 6.600 7 .8-5.200 4.800 1.500 7L12 17.600 5.700 21.200l1.500-7L2 9.400l7-.8z"/>',
    '<path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M4 5c7-4 10 2 6 5s-6-3-1-3 9 5 7 12"/>', '<path d="M7 3c5 5 5 11 1 17l7 2c5-8 4-14-1-20z"/>'];
  const parca = (i, stil) => '<svg viewBox="0 0 24 24" style="color:' + RENK[i % 5] + ';' + stil + '">' + SEKIL[(i * 7 + (i >> 2)) % 4] + '</svg>';
  const R = (a, b) => a + Math.random() * (b - a);

  function oyna(c) {
    const live = { on: true, timers: [], raf: 0 };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]), N = KELIME.length;
    const img = (n, s = '') => '<img class="' + s + '" src="' + RESIM(n) + '" alt="" draggable="false">';
    const IC = {
      party: '', balloon: img('balloon') + img('sari', 'sari'), flag: img('flag-direk') + '<canvas width="370" height="482"></canvas>',
      candle: img('candle') + img('alev', 'alev').replace('<img', '<img aria-hidden="true"'), koltuk: img('koltuk'), sehpa: img('sehpa'),
      card: img('card') + '<span class="pr-kalp">' + '<svg viewBox="0 0 24 22"><path d="M12 21C4 14 1 10 2 6c1-5 8-6 10-1 2-5 9-4 10 1 1 4-2 8-10 15z"/></svg>'.repeat(4) + '</span>' + img('card-kapak', 'kapak'),
      gift: img('gift') + '<i class="pr-isik"></i><span class="pr-yildiz"><b>★</b><b>✦</b><b>★</b><b>✦</b><b>★</b></span>' + img('gift-kapak', 'kapak')
    };
    c.stage.innerHTML = '<div class="ev pr asama-' + asama + '" lang="tr"><div class="ev-sahne">' + englishSahne.zemin() + '<div class="pr-dis" aria-hidden="true"></div>'.repeat(4) + '<div class="ev-oda"></div><i class="pr-los" aria-hidden="true"></i>' +
      SIRA.map(k => { const E = ESYA[k], soz = SOZLER.includes(k);
        return '<div class="pr-esya' + (soz ? ' pr-soz var' : '') + '" data-k="' + k + '"' + (soz ? ' data-esya role="img" aria-label="' + E.ad + '"' : ' aria-hidden="true"') + '>' +
          (E.oda || k === 'party' || k === 'balloon' ? '' : '<i class="pr-golge"></i>') + '<div class="pr-ic">' + (E.oda ? '<img src="' + ODA(k) + '" alt="" draggable="false">' : IC[k]) + '</div></div>'; }).join('') +
      '<div class="pr-konfeti" aria-hidden="true"></div><i class="pr-gece" aria-hidden="true"></i><i class="pr-hale" aria-hidden="true"></i>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Kelimelere dokun, parti canlansın.' : GOREV.yazi) + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    ['#fbf2e0', '#d9a06a', '#c98f5b'].forEach((r, i) => root.style.setProperty('--ev-' + ['tavan', 'yer', 'yer2'][i], r));
    const sahne = $('.ev-sahne'), alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla'), ad = $('.ev-ad'), konfeti = $('.pr-konfeti'), gece = $('.pr-gece'), hale = $('.pr-hale'), bar = englishUstBar.kur(root, N);
    const dugme = {}, esya = {};
    for (const b of root.querySelectorAll('.ev-dugme')) dugme[b.dataset.k] = b;
    for (const e of root.querySelectorAll('.pr-esya')) esya[e.dataset.k] = e;
    bar.biten(0);

    /* ---------- the room ---------- */
    let geo = null, tur = '';
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, kol = dik ? 3 : N, gap = W < 420 ? 8 : 10;
      const bw = Math.floor(Math.min((Math.min(W, dik ? 560 : 1000) - 24 - (kol - 1) * gap) / kol, 150)), bh = Math.round(Math.max(44, Math.min(H * .07, 62)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.round(Math.min(bh * .46, bw * .21, 27)) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const M = YER[dik ? 'dik' : 'yatay'], G = alt.offsetHeight, ub = $('.ub').offsetTop + 42;
      if (tur !== M.ad) {
        tur = M.ad;
        const zemin = (e, r) => e.style.setProperty('background', 'url("' + r + '") 0 0 / 100% 100% no-repeat', 'important');      // evde.css has no floor on a wide window
        for (const e of root.querySelectorAll('.ev-oda')) zemin(e, ODA('oda-' + tur));
        for (const e of root.querySelectorAll('.pr-dis')) zemin(e, RESIM(dik ? 'oda-bos-dik' : 'oda-halisiz'));      // without the rug (sources/oyun-resimleri/parti/halisiz.py): there is one on the scene
        esya.party.querySelector('.pr-ic').innerHTML = susCiz(M.sus[2], M.sus[3]);
      }
      geo = { W, H, M, G, ub, ...englishSahne.yer(M, W, H, G, ub) };
      // a phone on its side: the whole room between the bar and the buttons, a little smaller
      if (geo.oy + M.ust * geo.s < ub + 4) { const q = (H - G - ub - 6) / (M.alt - M.ust); if (q < geo.s) Object.assign(geo, { s: q, sw: M.w * q, sh: M.h * q, dar: M.w * q < W - 1, ox: (W - M.w * q) / 2 }); geo.oy = Math.max(geo.oy, ub + 4 - M.ust * geo.s); }
      const { s, ox, oy, sw, sh, dar } = geo, X = x => ox + x * s, Y = y => oy + y * s;
      kutu($('.ev-oda'), ox, oy, sw, sh); 
      // twice, the larger one under the other: so each copy's own corner of the room is hidden by the one over it. Each is an upper and a lower half, joined on the bare wall:
      // upright the cornice and the floor run to two different points
      root.querySelectorAll('.pr-dis').forEach((e, i) => {
        const q = i < 2 ? M.dis[0] : M.dis[1], ust = i % 2, [vx, y1, y2, ek] = M.kacis, vy = ust ? y1 : y2, yer = y => ((vy + (y - vy) / q) / M.h) * 100;
        kutu(e, X(vx - vx * q), Y(vy - vy * q), sw * q, sh * q);
        e.style.setProperty('--a', ust ? '0%' : yer(ek - 60) - 4 + '%'); e.style.setProperty('--b', ust ? yer(ek) + '%' : '96%');
      });
      sahne.classList.toggle('dar', dar); sahne.classList.toggle('yatay', !dik);
      for (const k of SIRA) {
        if (k === 'party') { const [x, y, w] = M.sus; kutu(esya.party, X(x), Y(y), w * s, 150 * s); continue; }
        const E = ESYA[k], [x, y, b] = M.yer[k];
        kutu(esya[k], X(x - E.w * b / 2), Y(y - E.h * b), E.w * b * s, E.h * b * s);
      }
      // the candle's light: its middle on the wick
      { const [x, y, b] = M.yer.candle, E = ESYA.candle, fx = X(x + (FITIL[0] - .5) * E.w * b), fy = Y(y - (1 - FITIL[1]) * E.h * b), r = Math.max(W, H) * .5;
        gece.style.setProperty('--x', fx + 'px'); gece.style.setProperty('--y', fy + 'px'); gece.style.setProperty('--r', (dik ? W * 1.5 : Math.min(W * .85, H * 1.7)) + 'px'); kutu(hale, fx - r * .5, fy - r * .5, r, r); }
      konfeti.style.setProperty('--boy', Y(M.alt) + 'px'); konfeti.style.setProperty('--p', Math.max(9, 34 * s) + 'px');
      const boy = Math.max(H < 480 ? 30 : 34, Math.min(W * .1, H * .07, 58));
      root.style.setProperty('--ev-ad', boy / .72 + 'px');
      ad.style.top = Math.min(H - G - boy / .72 - 1, Y(M.isim[1]) - boy / 1.44) + 'px';
    }
    const yazma = () => ad.classList.remove('var');
    function yaz(k) { yazma(); ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k]; void ad.offsetWidth; ad.classList.add('var'); }

    /* ---------- the things' moves ---------- */
    // the flag's cloth in thin strips, each a little up or down: the wave grows from the pole to its end. guc: how strong
    const bez = new Image(), tuval = esya.flag.querySelector('canvas').getContext('2d');
    let guc = 0, hedefGuc = 0, onceki = 0;
    function bezCiz(t) {
      const x0 = 94, son = 366, boy = 482, d = 3;
      tuval.clearRect(0, 0, 370, boy);
      if (!bez.naturalWidth) return;
      for (let x = x0; x < son; x += d) { const u = (x - x0) / (son - x0), y = Math.sin(u * 5.2 - t / 150) * 17 * u ** .8 * guc, ince = 1 + Math.cos(u * 5.2 - t / 150) * .03 * guc; tuval.drawImage(bez, x, 0, d + 1, boy, x, y - 100 * (ince - 1), d + 1, boy * ince); }
    }
    const dalga = t => {
      if (!live.on) return;
      guc += (hedefGuc - guc) * Math.min(1, (t - (onceki || t)) / 350); onceki = t;
      if (!hedefGuc && guc < .02) { guc = 0; onceki = 0; live.raf = 0; bezCiz(0); return; }
      bezCiz(t); live.raf = requestAnimationFrame(dalga);
    };
    const dalgalan = g => { hedefGuc = g; if (!live.raf) live.raf = requestAnimationFrame(dalga); };
    bez.onload = () => { if (live.on && !live.raf) bezCiz(0); };
    bez.src = RESIM('flag-bez');

    const yagmur = () => {      // the confetti falls while the party is on; a few pieces stay on the floor
      let h = '';
      for (let i = 0; i < 46; i++) h += parca(i, 'left:' + R(2, 98).toFixed(1) + '%;--s:' + R(2.6, 4.6).toFixed(2) + 's;--b:' + (-R(0, 4) + .5).toFixed(2) + 's;--d:' + Math.round(R(-420, 420)) + 'deg;--y:' + Math.round(R(-30, 30)) + 'px;scale:' + R(.7, 1.15).toFixed(2));
      konfeti.innerHTML = '<div class="yag">' + h + '</div>';
    };
    let no = 0;
    let yanik = false;                              // the candle stays lit
    const dur = () => {
      no++; delete root.dataset.canli; dalgalan(0); konfeti.classList.remove('var');
      for (const k of SOZLER) esya[k].classList.remove('canli', 'dans');
      root.classList.toggle('mum', yanik);
    };
    const sonra = (fn, ms) => { const bu = no; later(() => { if (bu === no) fn(); }, ms); };
    // nothing leaves the ground: a hop over a still shadow looked as if the box hung in the air (the owner, 27.12.2026)
    const dans = () => ['gift', 'candle', 'card', 'flag'].forEach((k, i) => { esya[k].style.setProperty('--z', i * .11 + 's'); esya[k].classList.add('dans'); });
    function goster(k) {
      dur();
      if (k === 'candle') root.classList.remove('mum');      // lit anew at each showing
      root.dataset.canli = k;
      void esya[k].offsetWidth; esya[k].classList.add('canli');
      sonra(() => {
        cue(ESYA[k].ses, { gain: .8 });
        if (k === 'candle') root.classList.add('mum');
        if (k === 'flag') dalgalan(1);
        if (k === 'party') { yagmur(); konfeti.classList.add('var'); dans(); dalgalan(.8); }
      }, k === 'candle' ? 420 : 120);
    }
    // the thing under a press, the nearest first; a small one has a finger's place round it
    function neresi(e) {
      for (const k of ['gift', 'card', 'candle', 'flag', 'balloon', 'party']) {
        const r = esya[k].getBoundingClientRect(), px = Math.max(0, (48 - r.width) / 2);
        if (e.clientX >= r.left - px && e.clientX <= r.right + px && e.clientY >= r.top && e.clientY <= r.bottom) return k;
      }
      return '';
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    function stop() { live.on = false; no++; cancelAnimationFrame(live.raf); sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }
    // the whole party: everything is there, the candle burns in the bright room, the gift opens, the flag waves
    function hepsi() {
      yanik = true; dur();
      root.classList.add('kutlama');
      yagmur(); konfeti.classList.add('var'); dans(); dalgalan(.8);
      cue('parti', { gain: .8 }); later(() => cue('island', { gain: .5 }), 900);
    }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      englishUstBar.ucur(root);
      const denenen = new Set();
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = k => {
        cue('tap'); sus();
        root.classList.remove('kutlama');
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        if (k === 'candle') yanik = true;
        goster(k); yaz(k);
        sonra(() => say(k), 900);      // its own sound first, then the word
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) { const bu = no; later(() => { englishUstBar.gec(root); if (bu === no) { yazma(); dugme[k].classList.remove('secili'); hepsi(); } }, ESYA[k].sure + 400); }
      };
      for (const k of KELIME) dugme[k].onclick = () => sec(k);
      sahne.onclick = e => { const k = neresi(e); if (k && dugme[k]) sec(k); };
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // party is the last of the six; a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = [...mix(KELIME.filter(k => k !== 'party')), ...KELIME.filter(k => k === 'party')];
    let soru = -1, yanlis = 0, kilit = true;
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    const sor = () => { goster(sorular[soru]); later(() => { kilit = false; root.dataset.soru = sorular[soru]; }, 700); };
    function sonraki() {
      soru++;
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu');
      bar.soru(Math.min(soru, N - 1));
      yanlis = 0;
      dur(); yazma();
      later(sor, 600);
    }
    for (const k of KELIME) dugme[k].onclick = () => {
      if (kilit) return;
      const b = dugme[k], dogru = sorular[soru];
      kilit = true;
      delete root.dataset.soru;
      sus();
      if (yanlis === 0 && soru < N) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        cue('correct');
        b.classList.remove('ipucu'); b.classList.add('dogru');
        if (k === 'candle') yanik = true;
        later(() => yaz(k), 250);
        later(() => say(k), 700);
        later(soru === sorular.length - 1 ? bitir : sonraki, 2600);
      } else {
        cue('wrong');
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => { goster(k); yaz(k); }, 300);
        later(() => say(k), 1450);
        later(() => {
          b.classList.remove('yanlis'); dur(); yazma();
          if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
          later(sor, 450);
        }, 300 + ESYA[k].sure);
      }
    };
    function bitir() {
      yazma();
      for (const d in dugme) dugme[d].classList.remove('dogru', 'ipucu');
      bar.biten(N);
      root.classList.add('bitti');
      hepsi();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 400); } });
    return stop;
  }

  const rozet = () => '<span class="en-renk pr-rozet"><img src="' + RESIM('balloon') + '" alt="" draggable="false"></span>';
  return { oyna, rozet };
})();
