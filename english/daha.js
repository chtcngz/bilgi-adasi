// Daha Büyük Yap (Ada 6 · Kural İstasyonu, 2. etap; the owner's plan, 24.12.2026: ingilizceoyunlar.md › OY-A6-KURAL): the rule of -er (Kural Kartı 26).
// The wizard of Ada 2 and 3 on a meadow, before him a giraffe: its size (small, smaller, big, bigger) and its height (tall, taller, short, shorter).
// A word without -er is ONE spell, with -er TWO: small makes it small, smaller makes it small and then even smaller (the owner's rule). A spell always starts
// from the plain giraffe; its plain size stays as a dashed line and, when it is lower now, as a pale silhouette behind it.
// big and small change all of it (the same picture, scaled); tall and short only its neck and legs, its head and hooves stay (the owner, 24.12.2026: a giraffe, not the giraffe or a
// tree): each has a picture of its own (daha/giraffe-<word>.webp, made by tools/zurafa_boy.py from savan/giraffe.webp, as wide as it, its hooves in the same place).
// The buttons are the wizard's wands on his shelf (bardak.js's englishBardak.asa, bardak.css's .bd-raf), -er in another colour: all eight, always, each in its
// place (the owner, 24.12.2026), in pairs: small smaller | big bigger, under them (on a wide screen beside them) short shorter | tall taller.
// What to do, and the word just seen, stands on the wizard's spell scroll as in Ada 2 and 3 (englishBardak.PARSOMEN); a tap on it says it again.
// - asama 1: the Kural Kartı (its sentence said by 🔊, three examples said when tapped, Başla ▶), then the tanıtım: the eight wands,
//   in any order; the pair whose turn it is glows. A wand's tip shows what it does (one arrow, with -er two). No counter. Atla » → Next Stage ▶ when all are tried.
// - asama 2: 6 questions, mixed: the four words with -er, and one without of its size and one of its height. "Zürafayı daha küçük yap." (🔊 says it); all tips are
//   the same star, so the word itself has to be read. Right: the spell. Wrong: the pressed word's own spell is seen, then the question again; after two wrong the
//   right wand glows. None is asked again at the end (the owner).
// The scene's layers are sahne.js's, the look evde.css's, the Kural Kartı yakin.css's (.yk); daha.css has only this game's own.
// englishDaha.oyna(c): c = { stage, asama: 1 | 2, baslik, sonuc('daha-smaller', right), bitti() }. Returns a stop function.
// englishDaha.rozet(): the etap's picture on the path (HTML).
const englishDaha = (() => {
  const E = 'assets/images/english/', V = '.webp?v=1', ZURAFA = E + 'savan/giraffe', BUYUCU = E + 'zit/buyucu';
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const soyleTr = t => { sus(); if ((typeof playCue !== 'function' || !playCue.isOn || playCue.isOn()) && typeof turkceSes !== 'undefined') turkceSes.say(t, { rate: .95 }); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  // a word: what it changes (its size or its height: grup), the word without -er (its first spell; with -er the word itself is the second), how high the giraffe is
  // then, as times the plain one
  const KELIME = {
    small: { grup: 'buyukluk', kok: 'small', boy: .7, tr: 'küçük', yonerge: 'Zürafayı küçük yap.' },
    smaller: { grup: 'buyukluk', kok: 'small', boy: .46, tr: 'daha küçük', yonerge: 'Zürafayı daha küçük yap.' },
    big: { grup: 'buyukluk', kok: 'big', boy: 1.36, tr: 'büyük', yonerge: 'Zürafayı büyük yap.' },
    bigger: { grup: 'buyukluk', kok: 'big', boy: 1.75, tr: 'daha büyük', yonerge: 'Zürafayı daha büyük yap.' },
    tall: { grup: 'boy', kok: 'tall', boy: 812 / 616, tr: 'uzun', yonerge: 'Zürafayı uzun yap.' },
    taller: { grup: 'boy', kok: 'tall', boy: 998 / 616, tr: 'daha uzun', yonerge: 'Zürafayı daha uzun yap.' },
    short: { grup: 'boy', kok: 'short', boy: 524 / 616, tr: 'kısa', yonerge: 'Zürafayı kısa yap.' },
    shorter: { grup: 'boy', kok: 'short', boy: 432 / 616, tr: 'daha kısa', yonerge: 'Zürafayı daha kısa yap.' }
  };
  const G0 = { w: 440, h: 616 }, BOYLAR = Object.keys(KELIME).filter(k => KELIME[k].grup === 'boy'), RESIM = k => (BOYLAR.includes(k) ? E + 'daha/giraffe-' + k : ZURAFA);
  const RAF = [[['small', 'smaller'], ['big', 'bigger']], [['short', 'shorter'], ['tall', 'taller']]];      // the shelf: two rows of two pairs
  const SIRA = RAF.flat();      // the tanıtım's order
  const KURAL = {
    kural: 'Kelimenin sonuna er gelince anlamı daha olur. Small küçük demek, smaller daha küçük demek.',
    html: 'Kelimenin sonuna <b>-er</b> gelince anlamı <b>daha</b> olur.'
  };
  const er = k => (KELIME[k].kok === k ? k : k.replace(/(ger|er)$/, '<b>$1</b>'));      // bigger: big + ger
  const daha = t => t.replace('daha', '<b>daha</b>');
  // the wands' tips: the word's sign as in Ada 2 and 3, with -er the same arrow twice; in the questions a star on every wand
  const UC = {
    big: ['#4dabf7', '<path d="M3 -14 H14 V-3 M14 -14 L3 -3 M-3 14 H-14 V3 M-14 14 L-3 3" class="bd-cizgi"/>'],
    bigger: ['#4dabf7', '<path d="M17 -17 L-17 17 M7 -17 H17 V-7 M0 -10 H10 V0 M-7 17 H-17 V7 M0 10 H-10 V0" class="bd-cizgi"/>'],
    small: ['#d0743c', '<path d="M3 -13 V-3 H13 M15 -15 L3 -3 M-3 13 V3 H-13 M-15 15 L-3 3" class="bd-cizgi"/>'],
    smaller: ['#d0743c', '<path d="M18 -18 L3 -3 M3 -11 V-3 H11 M10 -18 V-10 H18 M-18 18 L-3 3 M-3 11 V3 H-11 M-10 18 V10 H-18" class="bd-cizgi"/>'],
    tall: ['#51cf66', '<path d="M0 -16 L12 -2 H5 V15 H-5 V-2 H-12 Z" class="bd-dolgu"/>'],
    taller: ['#51cf66', '<path d="M0 -18 L12 -6 H5 L12 5 H5 V16 H-5 V5 H-12 L-5 -6 H-12 Z" class="bd-dolgu"/>'],
    short: ['#ff922b', '<path d="M0 16 L12 2 H5 V-15 H-5 V2 H-12 Z" class="bd-dolgu"/>'],
    shorter: ['#ff922b', '<path d="M0 18 L12 6 H5 L12 -5 H5 V-16 H-5 V-5 H-12 L-5 6 H-12 Z" class="bd-dolgu"/>']
  };
  const YILDIZ = ['#fcc419', '<path d="M0 -16 L4.7 -6.5 L15.2 -4.9 L7.6 2.5 L9.4 13 L0 8 L-9.4 13 L-7.6 2.5 L-15.2 -4.9 L-4.7 -6.5 Z" class="bd-dolgu"/>'];
  const asa = ([renk, isaret]) => (typeof englishBardak !== 'undefined' ? '<svg viewBox="-40 -48 80 96" aria-hidden="true">' + englishBardak.asa({ renk, isaret }) + '</svg>' : '');

  // the two pictures of the meadow (Kuyruğu Bul's). x: what must be seen, left to right; ust, alt: up and down; a figure: its feet (its picture's bottom
  // middle) and its scale (tools/yerlestir.py, the draft the owner saw)
  const YER = {
    dik: { ad: 'cali-dikey', w: 1500, h: 2000, x: [112, 1385], ust: 640, alt: 1735, ufuk: 975, buyucu: [342, 1430, .76], zurafa: [850, 1550, .74] },
    yatay: { ad: 'cali-yatay', w: 2000, h: 1333, x: [250, 1750], ust: 390, alt: 1280, ufuk: 700, buyucu: [615, 1172, .8], zurafa: [1110, 1240, .585] }
  };
  // the wizard's frame, and in it the star of his raised wand
  const B = { w: 638, h: 624, uc: [461, 122] }, POZ = { dur: '', asa: '-asa', sevinc: '-sevinc' };
  const VUR = 520, ARA = 1050;      // ms: a spark's way to the thing; from one spell to the second
  const resim = (src, s) => '<img class="' + s + '" src="' + src + V + '" alt="" draggable="false">';

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, N = 6, SAYI = asama === 1 ? SIRA.length * 2 : N;   // the bar counts the wands tried, then the questions
    const ornek = (k, k2) => { const m = Math.max(KELIME[k].boy, KELIME[k2].boy);
      return '<button type="button" class="yk-ornek" data-k="' + k + '" lang="en"><span class="yk-resim" aria-hidden="true">' +
        [k, k2].map(x => '<img src="' + RESIM(x) + V + '" alt="" draggable="false" style="height:' + Math.round(KELIME[x].boy / m * 100) + '%">').join('') +
        '</span><span class="dh-soz">' + k + ' <i aria-hidden="true">→</i> ' + er(k2) + '</span></button>'; };
    const dugmeler = RAF.map(sira => '<div class="dh-sira">' + sira.map(cift => '<div class="dh-cift">' + cift.map(k =>
      '<button type="button" class="bd-dugme dh-dugme" data-k="' + k + '" lang="en" aria-label="' + k + '">' + asa(asama === 1 ? UC[k] : YILDIZ) + '<span>' + er(k) + '</span><i class="rk-tik" aria-hidden="true">✓</i></button>').join('') + '</div>').join('') + '</div>').join('');
    c.stage.innerHTML = '<div class="ev yk dh asama-' + asama + (asama === 1 ? ' kartta' : '') + '" lang="tr"><div class="ev-sahne"><div class="yk-dunya">' + englishSahne.zemin() + englishSahne.katman() +
      '<i class="dh-cizgi" aria-hidden="true"></i>' +
      '<i class="dh-golge" aria-hidden="true">' + resim(ZURAFA + '-golge', '') + '</i><div class="dh-hedef" role="img" aria-label="zürafa">' + resim(ZURAFA, 'iz') +
      '<div class="dh-boy">' + ['', ...BOYLAR].map(k => '<img class="asil" data-k="' + k + '" src="' + RESIM(k) + V + '" alt="" draggable="false">').join('') + '</div></div>' +
      '<i class="dh-bgolge" aria-hidden="true">' + Object.keys(POZ).map(p => resim(BUYUCU + POZ[p] + '-golge', p)).join('') + '</i>' +
      '<div class="dh-buyucu" role="img" aria-label="Büyücü">' + Object.keys(POZ).map(p => resim(BUYUCU + POZ[p], p)).join('') + '</div></div>' + englishSahne.bitki(y => E + 'kuyruk/cali-on-' + y + V) + '</div>' +
      englishUstBar.html({ toplam: SAYI,
        sol: asama === 2 ? '<button type="button" class="ub-dugme ev-dinle" aria-label="Yönergeyi dinle">' + HOPARLOR + '</button>' : '',
        sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1"></h2><div class="bd-parsomen dh-parsomen">' + (typeof englishBardak !== 'undefined' ? englishBardak.PARSOMEN : '') +
      '<div class="bd-ps-isiltilar" aria-hidden="true">' + '<i>✦</i>'.repeat(6) + '</div><div class="bd-ps-yazi dh-yazi" aria-live="polite"></div></div></div>' +
      '<div class="ev-alt"><div class="bd-raf dh-raf">' + dugmeler + '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div>' +
      (asama === 1 ? '<div class="yk-kart"><div><p class="yk-kart-bas">📐 Kural Kartı</p><div class="yk-kural"><p>' + KURAL.html + '</p><button type="button" class="ub-dugme yk-dinle" aria-label="Kuralı dinle">' + HOPARLOR + '</button></div>' +
        '<div class="yk-ornekler">' + ornek('small', 'smaller') + ornek('big', 'bigger') + ornek('tall', 'taller') + '</div><button type="button" class="rk-ileri yk-basla">Başla ▶</button></div></div>' : '') + '</div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s);
    $('#eng1-prompt').textContent = c.baslik;
    ['#c3e2ea', '#a9bd5e', '#9cb257'].forEach((r, i) => root.style.setProperty('--ev-' + ['tavan', 'yer', 'yer2'][i], r));
    const sahne = $('.ev-sahne'), { kutu } = englishSahne, alt = $('.ev-alt'), ileri = $('.ev-alt .rk-ileri'), atla = $('.ub-atla'), yazi = $('.dh-yazi'), parsomen = $('.dh-parsomen'), cizgi = $('.dh-cizgi');
    const buyucu = $('.dh-buyucu'), bGolge = $('.dh-bgolge'), hedef = $('.dh-hedef'), boyE = $('.dh-boy'), golge = $('.dh-golge'), bar = englishUstBar.kur(root, SAYI);
    bar.biten(0);

    /* ---------- the meadow ---------- */
    let geo = null, tur = '', simdi = '';      // simdi: the word the giraffe is now ('' plain)
    let basildi = () => {}, tekrar = () => {};      // a wand pressed; the scroll tapped
    const dugme = Object.fromEntries([...root.querySelectorAll('.dh-dugme')].map(b => [b.dataset.k, b]));
    for (const k in dugme) dugme[k].onclick = () => basildi(k);
    parsomen.onclick = () => tekrar();
    const koy = (e, w, h, [x, y, b]) => { const { s, ox, oy } = geo, q = b * s; kutu(e, ox + x * s - w * q / 2, oy + y * s - h * q, w * q, h * q); };
    const koyGolge = (e, w, [x, y, b]) => { const { s, ox, oy } = geo, q = b * s; kutu(e, ox + x * s - (w + 80) * q / 2, oy + y * s - 130 * q, (w + 80) * q, 170 * q); };
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      // the shelf: two rows of four on an upright screen, one of eight on a wide one; the scroll: never higher than an eighth of the window
      const dik = W / H < 1.15, alcak = H < 480, bw = dik ? Math.floor((Math.min(W - 16, 620) - 44) / 4) : Math.floor((Math.min(W - 16, 1040) - 76) / 8);
      const bh = Math.round(alcak ? Math.max(34, H * .1) : dik ? Math.min(H * .068, bw * .95, 80) : Math.min(H * .088, bw * .95, 88)), pw = Math.round(Math.min(W * .66, 380, H * (alcak ? .155 : .125) * 400 / 150));
      for (const [k, v] of Object.entries({ bw: bw + 'px', asa: bh + 'px', yazi: Math.min(alcak ? 20 : 28, bw * .25).toFixed(1) + 'px', ps: pw + 'px' })) root.style.setProperty('--dh-' + k, v);
      root.classList.toggle('alcak', alcak);
      root.classList.toggle('dik', dik);
      const M = YER[dik ? 'dik' : 'yatay'], ust = alcak ? 60 : $('.ub').offsetTop + 78 + pw * .375, G = alt.offsetHeight;
      if (tur !== M.ad) { tur = M.ad; for (const e of sahne.querySelectorAll('.ev-oda, .ev-zemin')) e.style.backgroundImage = 'url("' + E + 'kuyruk/' + M.ad + V + '")'; }
      geo = { W, H, M, ...englishSahne.yer(M, W, H, G, ust) };
      englishSahne.ser(sahne, M, geo, W, H, G);
      koy(buyucu, B.w, B.h, M.buyucu); koyGolge(bGolge, B.w, M.buyucu);
      koy(hedef, G0.w, G0.h, M.zurafa); koyGolge(golge, G0.w, M.zurafa);
      const [x, y, b] = M.zurafa, { s, ox, oy } = geo, en = G0.w * b * s;
      kutu(cizgi, ox + x * s - en, oy + y * s - G0.h * b * s, en * 2, 0);
    }
    const noktalar = { uc: () => { const [x, y, b] = geo.M.buyucu; return [x + (B.uc[0] - B.w / 2) * b, y - (B.h - B.uc[1]) * b]; },
      orta: () => { const [x, y, b] = geo.M.zurafa; return [x, y - G0.h * b * (simdi ? KELIME[simdi].boy : 1) * .5]; } };
    const ekran = ([x, y]) => [geo.ox + x * geo.s, geo.oy + y * geo.s];
    const poz = p => { for (const e of [buyucu, bGolge]) e.dataset.poz = p; };
    // the giraffe becomes this word ('': the plain one): scaled for its size; for its height another picture, which grows out of the one before
    function boyla(k) {
      const once = simdi ? KELIME[simdi].boy : 1, y = k ? KELIME[k].boy : 1, r = BOYLAR.includes(k) ? k : '', eski = BOYLAR.includes(simdi) ? simdi : '';
      simdi = k;
      root.dataset.boy = k;
      for (const i of boyE.children) i.classList.toggle('on', i.dataset.k === r);
      boyE.style.transform = golge.style.transform = k && !r ? 'scale(' + y + ')' : '';
      if (r !== eski) boyE.animate([{ transform: 'scale(1,' + once / y + ')' }, { transform: 'scale(1,1)' }], { duration: 600, easing: 'cubic-bezier(.3,.7,.35,1.35)' });
      root.classList.toggle('izli', !!k);
      hedef.classList.toggle('kucuk', y < 1);
    }
    // on the scroll: something to do, or the word just seen with its wand
    const yaz = html => { yazi.innerHTML = html; yazi.animate([{ scale: .4, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 280, easing: 'cubic-bezier(.3,.7,.4,1.4)' }); };
    const davet = html => yaz('<span class="bd-ps-davet">' + html + '</span>');
    const kelimeYaz = k => yaz('<span class="bd-ps-asa">' + asa(UC[k]) + '</span><span class="bd-ps-sozler"><b lang="en">' + er(k) + '</b><small>' + daha(KELIME[k].tr) + '</small></span>');

    /* ---------- a spell: one wave of the wand, with -er two ---------- */
    let sihir = 0;      // the newest spell; an older one stops where it is
    function kivilcim() {
      const e = document.createElement('i'), [ax, ay] = ekran(noktalar.uc()), [bx, by] = ekran(noktalar.orta()), t = (x, y, r) => 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%) rotate(' + r + 'deg)';
      e.className = 'dg-kivilcim'; e.setAttribute('aria-hidden', 'true');
      root.append(e);
      e.animate([{ transform: t(ax, ay, 0) }, { transform: t((ax + bx) / 2, Math.min(ay, by) - 26, 180) }, { transform: t(bx, by, 360) }], { duration: VUR, easing: 'ease-in-out' }).finished.then(() => e.remove(), () => e.remove());
    }
    // returns when (ms) its last wave has landed
    function buyu(k) {
      const bu = ++sihir, at = (fn, ms) => later(() => { if (bu === sihir) fn(); }, ms), { kok } = KELIME[k], adimlar = kok === k ? [k] : [kok, k];
      let t = 0;
      if (simdi) { boyla(''); poz('dur'); t = 420; }
      adimlar.forEach((a, i) => {
        at(() => {
          poz('asa'); cue('star', { gain: .45, rate: 1 + i * .2 });
          buyucu.animate([{ rotate: '0deg', translate: '0 0' }, { rotate: '-3deg', translate: '0 -2%' }, { rotate: '3deg', translate: '0 -4%' }, { rotate: '0deg', translate: '0 0' }], { duration: 420, easing: 'ease-out' });
          kivilcim();
        }, t + i * ARA);
        at(() => {
          const [x, y] = ekran(noktalar.orta());
          if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, x, y, { colours: ['#ffe066', '#ffffff', UC[k][0]], symbols: ['✦', '★', '•'], count: 14, spread: Math.max(44, G0.w * geo.M.zurafa[2] * geo.s * .6), fall: 10 });
          if (typeof englishBardak !== 'undefined') englishBardak.sesEfekti({ small: 'small', big: 'big', tall: 'long', short: 'short' }[kok]);
          boyla(a);
          kelimeYaz(a);
        }, t + i * ARA + VUR);
      });
      const son = t + (adimlar.length - 1) * ARA + VUR;
      at(() => { say(k); }, son + 320);
      at(() => poz('dur'), son + 700);
      return son;
    }
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    const ro = new ResizeObserver(yerlestir);
    boyla(''); poz('dur');
    ro.observe(root);
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the Kural Kartı, then the eight wands ---------- */
    if (asama === 1) {
      $('.yk-dinle').onclick = () => soyleTr(KURAL.kural);
      for (const b of root.querySelectorAll('.yk-ornek')) b.onclick = () => {
        const k = b.dataset.k, k2 = SIRA.find(c => c[0] === k)[1], [i, i2] = b.querySelectorAll('img');
        const zipla = e => e.animate([{ translate: '0 0' }, { translate: '0 -12%' }, { translate: '0 0' }], { duration: 380, easing: 'ease-out' });
        cue('tap'); sus(); zipla(i);
        const bu = ++ornekNo;
        Promise.resolve(say(k)).then(() => { if (live.on && bu === ornekNo && root.classList.contains('kartta')) { zipla(i2); say(k2); } });
      };
      let ornekNo = 0;
      $('.yk-basla').onclick = () => { ornekNo++; sus(); cue('start'); root.classList.remove('kartta'); };
      davet('Bir değneğe dokun!');
      const denenen = new Set();
      // the first pair not tried yet glows
      const sirada = () => { const c = SIRA.find(c => c.some(k => !denenen.has(k))) || []; for (const d in dugme) dugme[d].classList.toggle('sirada', c.includes(d) && !denenen.has(d)); };
      sirada();
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      tekrar = () => { if (simdi) { cue('tap'); sus(); say(simdi); } };
      basildi = k => {
        cue('tap'); sus();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        denenen.add(k); bar.biten(denenen.size); dugme[k].classList.add('yapildi');
        const son = buyu(k), bu = sihir;
        sirada();
        // all eight tried and the last one seen: Next Stage
        later(() => {
          if (bu !== sihir || denenen.size < SIRA.length * 2 || atla.classList.contains('git')) return;
          kutla(); poz('sevinc'); atla.textContent = 'Next Stage ▶'; atla.setAttribute('aria-label', 'Next Stage'); atla.classList.add('git');
        }, son + 2000);
      };
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // the four with -er, one without of its size and one of its height; never twice the same pair in a row
    const secim = [...SIRA.map(c => c[1]), mix(['small', 'big'])[0], mix(['tall', 'short'])[0]];
    let sorular;
    do sorular = mix(secim); while (sorular.some((k, i) => i && KELIME[k].kok === KELIME[sorular[i - 1]].kok));
    let soru = -1, yanlis = 0, kilit = true, basis = 0;      // basis: the presses so far (a wrong word's show ends at the next one)
    const sor = () => { sihir++; boyla(''); poz('dur'); davet(daha(KELIME[sorular[soru]].yonerge).replace(' ', '<br>')); };
    tekrar = $('.ev-dinle').onclick = () => { if (!kilit) { cue('tap'); soyleTr(KELIME[sorular[soru]].yonerge); } };
    function sonraki() {
      const k = sorular[++soru];
      yanlis = 0;
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu', 'sondu');
      bar.soru(soru);
      sor();
      cue('pop', { gain: .25 });
      later(() => { kilit = false; root.dataset.soru = k; }, 450);
    }
    basildi = k => {
      if (kilit) return;
      const b = dugme[k], dogru = sorular[soru], bu = ++basis;
      if (yanlis === 0) c.sonuc?.('daha-' + dogru, k === dogru);
      sus();
      if (k === dogru) {
        kilit = true;
        delete root.dataset.soru;
        cue('correct');
        for (const d in dugme) { dugme[d].classList.remove('ipucu', 'yanlis'); dugme[d].classList.toggle('sondu', d !== k); }
        b.classList.add('dogru');
        later(soru === N - 1 ? bitir : sonraki, buyu(k) + 2100);
      } else {
        cue('wrong');
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => b.classList.remove('yanlis'), 900);
        const son = buyu(k);      // what it really does; then the question goes on
        later(() => { if (basis === bu) sor(); }, son + 1900);
        if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
      }
    };
    function bitir() {
      bar.biten(N);
      sihir++;
      boyla(''); poz('sevinc');
      root.classList.add('bitti');
      kutla();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    later(sonraki, 300);
    return stop;
  }

  const rozet = () => '<span class="en-renk ev-rozet dh-rozet">' + resim(ZURAFA, '') + resim(ZURAFA, 'kucuk') + '</span>';
  return { oyna, rozet };
})();
