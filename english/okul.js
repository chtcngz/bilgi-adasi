// Okul Eşyaları (Ada 8 · Okul Eşyaları, 1. etap; the owner, 25.12.2026): a classroom, two desks, a board. The owner's pictures (assets/images/english/okul/).
// Tanıtım: a word pressed (or the thing itself) does the thing's own work: the pencil draws a house on the board, the board's eraser wipes a scribble, the
// ruler draws a straight line, the scissors cut a paper, the book opens, the notebook's page turns, A B C comes on the board, the desks spring. All goes back.
// Sınama: no buttons; the English word is heard, the child presses the thing. The first four questions have the book on the desk, the last four the
// notebook, never both (KP-A8). pencil and eraser are twice in the room (on the desk, on the board's ledge): both are right.
//   englishOkul.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
const englishOkul = (() => {
  const V = '?v=1', RESIM = n => 'assets/images/english/okul/' + n + '.webp' + V;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Sınıfta duyduğun eşyayı bul.', soyle: 'Sınıfta duyduğun eşyayı bul.' };

  // each thing: its word, its picture, the picture's size. pencil2, eraser2, ruler: on the board's ledge; desk2: the second desk
  const ESYA = {
    desk: ['desk', 'desk', 1342, 932], desk2: ['desk', 'desk', 1342, 932],
    pencil2: ['pencil', 'pencil-raf', 338, 55], ruler: ['ruler', 'ruler', 360, 64], eraser2: ['eraser', 'tahta-silgi', 264, 104],
    book: ['book', 'book', 350, 206], pencil: ['pencil', 'pencil', 324, 112], eraser: ['eraser', 'eraser', 242, 129],
    notebook: ['notebook', 'notebook', 327, 210], scissors: ['scissors', 'scissors', 310, 147]
  };
  const RAF = ['pencil2', 'ruler', 'eraser2'], USTTE = ['book', 'pencil', 'eraser', 'notebook', 'scissors'], KUCUK = [...USTTE, ...RAF];
  // The two pictures. x, ust, alt: what must be seen (ustAlcak: in a low window). A thing: [middle x, foot y, scale]. tahta: the board with its frame, ic: its green.
  // cizim: where it is drawn on [x, y, w, h] (Alcak: in a low window, the name on its left); kes: the paper's middle x, foot y, scale; kalem: the drawing pencil's scale
  const YER = {
    dik: { ad: 'dik', w: 1500, h: 2400, x: [234, 1312], ust: 372, ustAlcak: 372, alt: 1830,
      desk: [640, 1800, .6], desk2: [1450, 1800, .6], canta: [640, 1814, .8],
      pencil2: [470, 967, .56], ruler: [755, 967, .7], eraser2: [1085, 968, .72],
      book: [372, 1341, .5], pencil: [543, 1338, .5], eraser: [694, 1339, .55], notebook: [884, 1341, .5], scissors: [1218, 1338, .5],
      tahta: [277, 382, 992, 608], ic: [330, 413, 885, 522], cizim: [520, 535, 510, 289], kes: [1152, 1240, .92], kalem: .8 },
    yatay: { ad: 'yatay', w: 2000, h: 1625, x: [280, 1720], ust: 250, ustAlcak: 400, alt: 1130,
      desk: [640, 1110, .48], desk2: [1360, 1110, .48], canta: [640, 1122, .62],
      pencil2: [690, 654, .46], ruler: [960, 654, .58], eraser2: [1290, 655, .56],
      book: [470, 745, .4], pencil: [664, 742, .42], eraser: [820, 743, .46], notebook: [1235, 745, .4], scissors: [1455, 742, .42],
      tahta: [535, 256, 930, 414], ic: [582, 278, 835, 352], cizim: [790, 385, 400, 227], cizimAlcak: [1010, 492, 236, 134], kes: [1570, 655, .62], kalem: .6 }
  };
  const EV = 'M72 148V82L150 28l78 54v66z', KARALA = 'M52 62C84 18 112 118 142 60s62-34 74 24-88 60-122 26 96-22 158 12', SILME = 'M34 46H262L36 84H264L36 124H266', CIZGI = 'M58 100H242';
  const ABC = ['M30 138 58 34 86 138M41 102H75', 'M124 34V138M124 34c44 0 44 50 0 50 50 0 50 54 0 54', 'M268 54c-30-34-72-16-72 32s42 66 72 32'];

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]), N = KELIME.length;
    const im = (n, s = '') => '<img' + (s ? ' class="' + s + '"' : '') + ' src="' + RESIM(n) + '" alt="" draggable="false">';
    const acilir = k => k === 'book' ? im('book-acik', 'acik') : k === 'notebook' ? '<span class="acik">' + im('notebook-acik') + im('notebook-acik', 'yaprak') + '</span>' : '';
    c.stage.innerHTML = '<div class="ev okl asama-' + asama + '" lang="tr"><div class="ev-sahne"><div class="ev-oda"></div>' +
      '<div class="okl-tahta" data-k="board"></div><svg class="okl-cizim" viewBox="0 0 300 170" aria-hidden="true"></svg>' +
      Object.entries(ESYA).map(([e, [k, r]]) => '<div class="okl-esya ' + (RAF.includes(e) ? 'raf' : USTTE.includes(e) ? 'ustte' : 'sira') + '" data-e="' + e + '" data-k="' + k + '"><div class="okl-ic">' + im(r, 'duz') + acilir(e) + '</div></div>').join('') +
      '<div class="okl-canta" aria-hidden="true">' + im('canta-acik', 'acik') + im('canta', 'kapali') + '</div>' +
      '<div class="okl-kalem" aria-hidden="true">' + im('pencil-dik') + '</div>' +
      '<div class="okl-kes" aria-hidden="true"><i class="sol">' + im('kagit') + '</i><i class="sag">' + im('kagit') + '</i><b>' + im('kes-acik', 'acik') + im('kes-kapali', 'kapali') + '</b></div>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye ya da eşyaya dokun.' : 'Duyduğun eşyaya dokun.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler"' + (asama === 2 ? ' aria-hidden="true"' : '') + '>' + KELIME.map((k, i) => (i === 4 ? '<i class="okl-satir" aria-hidden="true"></i>' : '') + '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '"' + (asama === 2 ? ' tabindex="-1"' : '') + '>' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const sahne = $('.ev-sahne'), oda = $('.ev-oda'), alt = $('.ev-alt'), ileri = $('.rk-ileri'), ad = $('.ev-ad'), svg = $('.okl-cizim'), tahta = $('.okl-tahta'), kalem = $('.okl-kalem'), kes = $('.okl-kes'), canta = $('.okl-canta');
    const bar = englishUstBar.kur(root, N), dugme = {}, esya = {};
    for (const b of root.querySelectorAll('.ev-dugme')) dugme[b.dataset.k] = b;
    for (const e of root.querySelectorAll('.okl-esya')) esya[e.dataset.e] = e;
    const icte = e => esya[e].querySelector('.okl-ic'), hepsi = k => Object.keys(ESYA).filter(e => ESYA[e][0] === k);
    bar.biten(0);

    /* ---------- the classroom ---------- */
    let geo = null, tur = '', isim = '';
    const KUTU = {};                                    // each thing's box in the picture: [left, top, width, height]
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      birak();                                          // what was moving was measured for the old window
      const M = YER[W / H < .8 ? 'dik' : 'yatay'], alcak = H < 480, iki = W < 760, gap = W < 420 ? 6 : 10, bh = Math.round(Math.max(alcak ? 44 : 48, Math.min(H * .07, 62)));
      root.classList.toggle('iki', iki);
      for (const [k, v] of Object.entries({ bh: bh + 'px', gap: gap + 'px', yazi: Math.min(bh * .46, W * (iki ? .0575 : .025), 27).toFixed(1) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const G = alt.offsetHeight, ub = $('.ub').offsetTop + 42;
      if (tur !== M.ad) { tur = M.ad; oda.style.backgroundImage = 'url("' + RESIM('sinif-' + tur) + '")'; root.dataset.tur = tur; }
      geo = { W, H, M, G, ub, alcak, ...englishSahne.yer({ ...M, ust: alcak ? M.ustAlcak : M.ust }, W, H, G, alcak ? ub - 40 : ub + 8) };
      // the sınama has no buttons: on a phone the room comes down, as far as the picture's top and Next Stage ▶ let it
      if (asama === 2 && tur === 'dik') geo.oy += Math.max(0, Math.min(-geo.oy, H - G - (geo.oy + M.alt * geo.s)));
      // the board's frame stands under the counter where the floor has room to spare
      if (!alcak) geo.oy += Math.max(0, Math.min(-geo.oy, H - G - (geo.oy + M.alt * geo.s), ub + 6 - (geo.oy + M.tahta[1] * geo.s)));
      const { ox, oy, sw, sh, s } = geo, koy = (e, [x, y, w, h]) => kutu(e, ox + x * s, oy + y * s, w * s, h * s);
      kutu(oda, ox, oy, sw, sh);
      sahne.classList.toggle('dar', geo.dar); sahne.classList.toggle('yatay', tur === 'yatay');
      root.style.setProperty('--okl-yer', oy + (tur === 'dik' ? 1225 : 828) * s + 'px');
      root.style.setProperty('--okl-s', s);
      for (const e in ESYA) { const [, , w, h] = ESYA[e], [x, y, q] = M[e]; koy(esya[e], KUTU[e] = [x - w * q / 2, y - h * q, w * q, h * q]); }
      koy(canta, KUTU.canta = [M.canta[0] - 142 * M.canta[2], M.canta[1] - 372 * M.canta[2], 284 * M.canta[2], 372 * M.canta[2]]);
      koy(tahta, KUTU.board = M.tahta);
      geo.cizim = alcak && M.cizimAlcak || M.cizim; koy(svg, geo.cizim);
      kutu(kalem, 0, 0, 264 * M.kalem * (alcak ? .6 : 1) * s, 238 * M.kalem * (alcak ? .6 : 1) * s);
      koy(kes, [M.kes[0] - 157 * M.kes[2], M.kes[1] - 221 * M.kes[2], 315 * M.kes[2], 221 * M.kes[2]]);
      root.style.setProperty('--ev-ad', Math.max(alcak ? 28 : 34, Math.min(W * .1, H * .075, 58)) + 'px');
      if (isim) adYeri();
    }

    /* ---------- what each thing does; everything ends where it began ---------- */
    let is = 0;                                         // the move of the moment: a new one (or birak) ends the one before it
    // f(t) at every frame, t: ms since its start
    function kosu(ms, f, son) {
      const bu = ++is; let ilk = 0;
      const kare = simdi => { if (!live.on || bu !== is) return; ilk ||= simdi; const t = simdi - ilk; f(Math.min(t, ms)); if (t < ms) requestAnimationFrame(kare); else son?.(); };
      requestAnimationFrame(kare);
    }
    const ara = (t, a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); }, duz = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
    const oynat = (e, kare, ms, o = {}) => icte(e).animate(kare, { duration: ms, easing: 'ease-in-out', ...o });
    // a point of the drawing, and the middle of a thing, in px of the window
    const cizimde = p => { const [x, y, w, h] = geo.cizim; return [geo.ox + (x + p.x / 300 * w) * geo.s, geo.oy + (y + p.y / 170 * h) * geo.s]; };
    const orta = e => { const [x, y, w, h] = KUTU[e]; return [geo.ox + (x + w / 2) * geo.s, geo.oy + (y + h / 2) * geo.s]; };
    const tebesir = (d, s = '') => '<path class="' + s + '" d="' + d + '" pathLength="1"/>';
    const ciz = (p, k) => { p.style.strokeDashoffset = 1 - k; };
    const HAREKET = {
      pencil() {
        svg.innerHTML = tebesir(EV); esya.pencil2.classList.add('yok'); kalem.classList.add('var');
        const p = svg.firstChild, boy = p.getTotalLength(), [bx, by] = orta('pencil2'), kh = kalem.offsetHeight;
        cue('whoosh', { gain: .25 });
        kosu(2500, t => {
          const [x, y] = cizimde(p.getPointAtLength(boy * duz(t, 420, 1750))), k = ara(t, 0, 420) - ara(t, 1900, 2400);
          ciz(p, duz(t, 420, 1750));
          kalem.style.transform = 'translate(' + (bx + (x - bx) * k) + 'px,' + (by + (y - by) * k - kh) + 'px) rotate(' + (-41 * (1 - k)) + 'deg)';
        }, () => { kalem.classList.remove('var'); esya.pencil2.classList.remove('yok'); });
      },
      eraser() {
        svg.innerHTML = '<mask id="okl-sil" maskUnits="userSpaceOnUse" x="-20" y="-20" width="340" height="210"><path d="M-20-20H320V190H-20z" fill="#fff" stroke="none"/><path class="iz" d="' + SILME + '" pathLength="1"/></mask><g mask="url(#okl-sil)">' + tebesir(KARALA, 'dolu') + '</g>';
        const iz = svg.querySelector('.iz'), boy = iz.getTotalLength(), [bx, by] = orta('eraser2');
        esya.eraser2.classList.add('tasinan'); cue('whoosh', { gain: .25 });
        kosu(2500, t => {
          const g = duz(t, 600, 1850), [x, y] = cizimde(iz.getPointAtLength(boy * g)), k = ara(t, 200, 600) - ara(t, 1900, 2400);
          ciz(iz, g);
          esya.eraser2.style.transform = 'translate(' + (x - bx) * k + 'px,' + (y - by) * k + 'px)';
        }, () => esya.eraser2.classList.remove('tasinan'));
      },
      ruler() {
        svg.innerHTML = tebesir(CIZGI) + Array.from({ length: 9 }, (_, i) => tebesir('M' + (62 + i * 22) + ' 94v-' + (i % 4 ? 13 : 26), 'ince')).join('');
        const [p, ...ince] = svg.children, [bx, by] = orta('ruler'), [x, y] = cizimde({ x: 150, y: 104 }), b = 1.15, h = KUTU.ruler[3] * geo.s * b / 2;
        esya.ruler.classList.add('tasinan'); cue('whoosh', { gain: .25 });
        kosu(2500, t => {
          const k = ara(t, 0, 420) - ara(t, 1950, 2400);
          ciz(p, duz(t, 500, 1100)); ince.forEach((q, i) => ciz(q, duz(t, 1100 + i * 60, 1220 + i * 60)));
          esya.ruler.style.transform = 'translate(' + (x - bx) * k + 'px,' + (y + h - by) * k + 'px) scale(' + (1 + (b - 1) * k) + ')';
        }, () => esya.ruler.classList.remove('tasinan'));
      },
      board() {
        svg.innerHTML = ABC.map(d => tebesir(d)).join('');
        kosu(1500, t => [...svg.children].forEach((p, i) => ciz(p, duz(t, 150 + i * 430, 530 + i * 430))));
      },
      scissors() {
        const [sol, sag, m] = kes.children, en = kes.offsetWidth, boy = kes.offsetHeight;
        kes.classList.add('var'); esya.scissors.classList.add('yok');
        kosu(2500, t => {
          const g = duz(t, 380, 1450), ac = ara(t, 1450, 1800), acik = g < 1 && Math.floor(t / 150) % 2 === 0;
          m.classList.toggle('kapa', !acik);
          m.style.transform = 'translateY(' + (boy * (1.05 - g * .95) + ac * boy * .5) + 'px)';
          const a = g * 4 + ac * 3;                          // open from below, where it is cut already
          sol.style.transform = 'translateX(' + -ac * en * .07 + 'px) rotate(' + a + 'deg)'; sag.style.transform = 'translateX(' + ac * en * .07 + 'px) rotate(' + -a + 'deg)';
          kes.style.opacity = duz(t, 0, 200) - duz(t, 2200, 2500);
        }, () => { kes.classList.remove('var'); esya.scissors.classList.remove('yok'); });
      },
      book() { cue('whoosh', { gain: .2 }); esya.book.classList.add('acildi'); kosu(2300, () => {}, () => esya.book.classList.remove('acildi')); },
      notebook() {
        cue('whoosh', { gain: .2 }); esya.notebook.classList.add('acildi');
        const y = esya.notebook.querySelector('.yaprak');
        kosu(2300, t => { const g = duz(t, 500, 1100) + duz(t, 1200, 1800), k = 1 - 2 * ara(g % 1 || (g ? 1 : 0), 0, 1); y.style.transform = 'scaleX(' + k + ')'; y.style.opacity = g > 0 && g < 2 && g !== 1 ? 1 : 0; }, () => esya.notebook.classList.remove('acildi'));
      },
      desk() {
        for (const e of ['desk', 'desk2']) oynat(e, [{ transform: 'none' }, { transform: 'scale(1.02,.94)' }, { transform: 'scale(.99,1.035)' }, { transform: 'scale(1.006,.988)' }, { transform: 'none' }], 800);
        USTTE.forEach((e, i) => oynat(e, [{ transform: 'none' }, { transform: 'translateY(16%)' }, { transform: 'translateY(-38%) rotate(' + (i % 2 ? 5 : -5) + 'deg)' }, { transform: 'none' }, { transform: 'translateY(-9%)' }, { transform: 'none' }], 860 + i * 40));
        cue('hop', { gain: .3 });
      }
    };
    function birak() {
      is++;
      svg.innerHTML = '';
      for (const e in esya) { esya[e].classList.remove('secili', 'yok', 'tasinan', 'acildi'); esya[e].style.transform = ''; icte(e).getAnimations().filter(a => !a.animationName).forEach(a => a.cancel()); }
      tahta.classList.remove('secili'); kalem.classList.remove('var'); kes.classList.remove('var');
    }
    function goster(k) {
      birak(); void root.offsetWidth;
      for (const e of k === 'board' ? [tahta] : hepsi(k).map(e => esya[e])) e.classList.add('secili');
      HAREKET[k]();
    }

    // the name stands on the board's green, over what is drawn there; in a low window on the left of it
    function adYeri() {
      const { M, W, s, ox, oy, ub, alcak } = geo, [x, y, w] = M.ic, aw = ad.offsetWidth, ort = alcak ? x + (geo.cizim[0] - x) / 2 : tur === 'dik' ? x + w / 2 : x + w / 2;
      ad.style.left = Math.max(8, Math.min(W - aw - 8, ox + ort * s - aw / 2)) + 'px';
      ad.style.top = Math.max(ub + 6, oy + (y + (alcak ? 0 : 8)) * s) + 'px';
    }
    const yazma = () => { isim = ''; ad.classList.remove('var'); };
    function yaz(k) {
      yazma(); isim = k;
      ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k];
      adYeri(); void ad.offsetWidth; ad.classList.add('var');
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    // the thing under a press: a small one first (at least 52 px to press; of two, the nearer), then a desk, the board; the bag answers nothing
    function neresi(e) {
      const { s, ox, oy } = geo, r = root.getBoundingClientRect(), x = (e.clientX - r.left - ox) / s, y = (e.clientY - r.top - oy) / s;
      const icinde = (k, en = 0) => { const [a, b, w, h] = KUTU[k], px = Math.max(8, en - w * s) / 2 / s, py = Math.max(8, en - h * s) / 2 / s; return x > a - px && x < a + w + px && y > b - py && y < b + h + py; };
      const uzak = k => { const [a, b, w, h] = KUTU[k]; return Math.hypot(Math.max(a - x, 0, x - a - w), Math.max(b - y, 0, y - b - h)) * 9 + Math.hypot((x - a - w / 2) / w, (y - b - h / 2) / h); };
      const yakin = KUCUK.filter(k => !esya[k].classList.contains('kalkti') && icinde(k, 52)).sort((a, b) => uzak(a) - uzak(b))[0];
      if (yakin) return ESYA[yakin][0];
      if (icinde('canta')) return '';
      return icinde('desk') || icinde('desk2') ? 'desk' : icinde('board') ? 'board' : '';
    }
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#fffdf2', '#8fc1ea', '#ffd98a', '#f2a08a', '#a9d18e'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      let no = 0;
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = k => {
        const bu = ++no;
        cue('tap'); sus();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        yaz(k); goster(k);
        later(() => { if (bu === no) say(k); }, 450);
        later(() => { if (bu === no) birak(); }, 3300);           // the drawing goes, the name stays until the next touch
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, 2700);
      };
      for (const k of KELIME) dugme[k].onclick = () => sec(k);
      sahne.onclick = e => { const k = neresi(e); if (k) sec(k); };
      englishUstBar.ucur(root);
      return stop;
    }

    /* ---------- 2: find it ---------- */
    // four questions with the book, then four with the notebook; a word missed at its first try is asked once more at the end (nothing is saved then)
    const oteki = mix(KELIME.filter(k => k !== 'book' && k !== 'notebook')), sorular = [...mix(['book', ...oteki.slice(0, 3)]), ...mix(['notebook', ...oteki.slice(3)])];
    let soru = -1, yanlis = 0, kilit = true;
    const masada = k => { esya.book.classList.toggle('kalkti', k !== 'book'); esya.notebook.classList.toggle('kalkti', k !== 'notebook'); };
    masada('book');
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    function sonraki() {
      const k = sorular[++soru];
      bar.soru(Math.min(soru, N - 1));
      if (soru === N) { $('.ev-baslik p').textContent = 'Bir kez daha bakalım.'; englishUstBar.ucur(root, 'not'); }
      if (soru === 4) { masada('notebook'); cue('whoosh', { gain: .3 }); } else if (soru > 4 && (k === 'book' || k === 'notebook')) masada(k);
      yanlis = 0;
      later(() => { kilit = false; root.dataset.soru = k; say(k); }, soru === 4 ? 700 : 350);
    }
    const ipucu = (k, var_) => (k === 'board' ? [tahta] : hepsi(k).map(e => esya[e])).forEach(e => e.classList.toggle('ipucu', var_));
    sahne.onclick = e => {
      if (kilit) return;
      const k = neresi(e), dogru = sorular[soru];
      if (!k) return;
      kilit = true;
      delete root.dataset.soru;
      sus();
      if (yanlis === 0 && soru < N) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        cue('correct');
        ipucu(k, false);
        yaz(k); goster(k);
        later(() => say(k), 450);
        later(() => { yazma(); birak(); later(soru === sorular.length - 1 ? bitir : sonraki, 400); }, 2900);
      } else {
        cue('wrong');
        yanlis++;
        yaz(k);
        const titre = [0, -5, 5, -4, 4, -2, 0].map(d => ({ transform: 'translateX(' + d + 'px)' }));
        if (k === 'board') tahta.animate([0, 1, 0, 1, 0].map(o => ({ boxShadow: '0 0 0 4px rgba(239, 120, 140, ' + o * .8 + ')' })), { duration: 420 }); else hepsi(k).forEach(q => oynat(q, titre, 420));
        later(() => say(k), 350);
        later(() => {
          yazma();
          if (yanlis >= 2) ipucu(dogru, true);
          later(() => { kilit = false; root.dataset.soru = dogru; say(dogru); }, 450);
        }, 1700);
      }
    };
    // one after another they jump into the bag; it closes and hops, the desks and the board shine
    function bitir() {
      bar.biten(N);
      root.classList.add('bitti');
      masada('book'); esya.notebook.classList.remove('kalkti');
      const [bx, by, bw, bh] = KUTU.canta, hx = geo.ox + (bx + bw * .5) * geo.s, hy = geo.oy + (by + bh * .27) * geo.s;
      const giren = ['book', 'pencil', 'eraser', 'notebook', 'scissors', 'ruler'];
      giren.forEach((e, i) => later(() => {
        const [x, y] = orta(e), dx = hx - x, dy = hy - y, tepe = Math.min(0, dy) - geo.H * .1;
        cue('hop', { gain: .25 }); esya[e].classList.add('tasinan');
        esya[e].animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + dx * .5 + 'px,' + tepe + 'px) scale(1.05) rotate(20deg)', opacity: 1, offset: .5 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.3) rotate(50deg)', opacity: 1, offset: .94 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.2) rotate(50deg)', opacity: 0 }],
          { duration: 620, easing: 'ease-in-out', fill: 'forwards' });
      }, 700 + i * 300));
      later(() => {
        canta.classList.add('kapandi'); kutla();
        canta.animate([{ transform: 'none' }, { transform: 'scale(1.08,.9)' }, { transform: 'translateY(-24%) scale(.96,1.06)' }, { transform: 'scale(1.06,.93)' }, { transform: 'none' }], { duration: 620, iterations: 3, easing: 'ease-in-out' });
        for (const e of [tahta, esya.desk, esya.desk2]) e.classList.add('secili');
        ileri.hidden = false;
        ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
        ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
      }, 700 + giren.length * 300 + 450);
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 600); } });
    return stop;
  }

  const rozet = () => '<span class="en-renk okl-rozet">' + ['book', 'pencil', 'scissors'].map(n => '<img class="' + n + '" src="' + RESIM(n) + '" alt="" draggable="false">').join('') + '</span>';
  return { oyna, rozet };
})();
