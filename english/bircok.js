// Bir mi, Çok mu? (Ada 7 · Kural İstasyonu, 2. etap; the owner's plan, 25.12.2026: ingilizceoyunlar.md › OY-A7-KURAL): the rule of There is / There are (Kural Kartı 10).
// Oturma Odası's room with the sofa, a big table and, when it is asked for, the basket. First the Kural Kartı, then at once 8 questions, no tanıtım: one or two of a thing come,
// above stands "[ ] two cats on the sofa.", the child taps There is or There are (two buttons that never move).
// Cat, ball, bird and lamp, each once alone and once two of it; the places change with every question and every opening: in, on, under and next to twice each (1. etap's words again).
// Right: they are glad (the cats wave, the lamps come on), the whole sentence with its Turkish. Wrong: they are counted one by one (one, two), then the question goes on.
// After two wrong the right button glows. None is asked again at the end.
// englishBircok.oyna(c): c = { stage, baslik, sonuc('var-cat-1' | 'var-cat-2', right), bitti() }. Returns a stop function. englishBircok.rozet(): the etap's picture on the path (HTML).
const englishBircok = (() => {
  const E = 'assets/images/english/', V = '.webp?v=1', R = n => E + n + V;
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  // a thing: its picture and its glad one for the first and the second [name, glad, w, h, the drawn part's middle (0–1)]; ses: its sound when it is glad
  const KEDI = [['odalar/pamuk-otur', 'odalar/pamuk-salla', 570, 615, .505], ['evde/cat', 'evde/cat-sevinc', 638, 571, .55]], KUS = ['evde/bird', 'evde/bird-sevinc', 638, 511, .374], TOP = ['yatak/ball', '', 373, 374, .5], LAMBA = ['oturma/lamp', 'oturma/lamp-acik', 171, 377, .5];
  const NE = { cat: { tr: 'kedi', r: KEDI, ses: 'meow' }, ball: { tr: 'top', r: [TOP, TOP], ses: 'hop' }, bird: { tr: 'kuş', r: [KUS, KUS], ses: 'birds' }, lamp: { tr: 'lamba', r: [LAMBA, LAMBA], ses: 'switch' } };
  const TR = { in: 'içinde', on: 'üstünde', under: 'altında', 'next to': 'yanında' }, NIN = { basket: 'sepetin', sofa: 'koltuğun', table: 'masanın' };
  const IKI = ['There is', 'There are'];
  const kalan = q => (q.n === 1 ? 'a ' + q.k : 'two ' + q.k + 's') + ' ' + q.s + ' the ' + q.e + '.', cumle = q => IKI[q.n - 1] + ' ' + kalan(q);
  const turkce = q => NIN[q.e][0].toLocaleUpperCase('tr') + NIN[q.e].slice(1) + ' ' + TR[q.s] + ' ' + (q.n === 1 ? 'bir ' : 'iki ') + NE[q.k].tr + ' var.';
  const KURAL = {
    kural: 'Bir tane varsa there is, birden çok varsa there are deriz.',
    html: 'Bir tane varsa <b lang="en">There is</b>, birden çok varsa <b lang="en">There are</b> deriz.'
  };
  const BOY = { sofa: [862, 636], table: [874, 619], basket: [440, 320] };
  // The two rooms, in the picture's px. x, ust, alt: what must be seen; the sofa (turned round, it hides the room's own small table), the table, the basket: [middle x, foot y, scale].
  // yer: a place's two spots (one alone stands at tek, or the first); olcek: how big each thing is there (tekOlcek: alone).
  // Under the table two of a thing stand between its legs with their wings and tails; on the sofa they sit on a cushion each
  const YER = {
    dik: { ad: 'dik', w: 1125, h: 2000, x: [0, 1125], ust: 740, alt: 1900, sofa: [757, 1420, .85], table: [325, 1890, .72], basket: [855, 1885, .95],
      yer: {
        'in-basket': { yer: [[765, 1765], [945, 1765]], tek: [855, 1765], olcek: { cat: .42, ball: .47, bird: .46 } },
        'on-sofa': { yer: [[513, 1126], [636, 1168]], tek: [630, 1166], olcek: { cat: .27, ball: .33 }, tekOlcek: { cat: .32, ball: .42 } },
        'on-table': { yer: [[215, 1500], [435, 1500]], tek: [325, 1500], olcek: { bird: .42 } },
        'under-table': { yer: [[237, 1866], [413, 1866]], tek: [325, 1866], olcek: { cat: .31, ball: .42, bird: .28 }, tekOlcek: { cat: .4, bird: .42 } },
        'next to-sofa': { yer: [[305, 1222], [140, 1232]], olcek: { lamp: .92 } },
        'next to-table': { yer: [[745, 1885], [945, 1885]], olcek: { lamp: 1.1 } } } },
    yatay: { ad: 'yatay', w: 2000, h: 1125, x: [95, 1905], ust: 330, alt: 1030, sofa: [1467, 1010, .85], table: [420, 1025, .72], basket: [920, 1022, .85],
      yer: {
        'in-basket': { yer: [[840, 915], [1000, 915]], tek: [920, 915], olcek: { cat: .38, ball: .42, bird: .42 } },
        'on-sofa': { yer: [[1223, 716], [1346, 758]], tek: [1340, 756], olcek: { cat: .27, ball: .33 }, tekOlcek: { cat: .32, ball: .42 } },
        'on-table': { yer: [[310, 635], [530, 635]], tek: [420, 635], olcek: { bird: .42 } },
        'under-table': { yer: [[332, 1001], [508, 1001]], tek: [420, 1001], olcek: { cat: .31, ball: .42, bird: .28 }, tekOlcek: { cat: .4, bird: .42 } },
        'next to-sofa': { yer: [[1000, 800], [810, 800]], olcek: { lamp: 1.05 } },
        'next to-table': { yer: [[830, 960], [1005, 960]], olcek: { lamp: 1.1 } } } }
  };

  // The eight: the lamps stand next to the sofa and next to the table; cat, ball and bird share in, on and under so that each word comes twice (each thing leaves one of them out)
  function sec() {
    const cift = [], [a, b, d] = mix(['in', 'on', 'under']);
    [['cat', a], ['ball', b], ['bird', d]].forEach(([k, yok]) => cift.push([k, mix(['in', 'on', 'under'].filter(s => s !== yok)).map(s => [s, s === 'in' ? 'basket' : s === 'under' || k === 'bird' ? 'table' : 'sofa'])]));
    cift.push(['lamp', mix([['next to', 'sofa'], ['next to', 'table']])]);
    const hepsi = cift.flatMap(([k, y]) => y.map(([s, e], i) => ({ k, s, e, n: i + 1 })));
    // never the same thing or the same word twice running, never one answer three times running
    let r; do r = mix(hepsi); while (r.some((q, i) => i && (q.k === r[i - 1].k || q.s === r[i - 1].s || (i > 1 && q.n === r[i - 1].n && q.n === r[i - 2].n))));
    return r;
  }

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const N = 8, im = (src, s = '') => '<img' + (s ? ' class="' + s + '"' : '') + ' src="' + src + '" alt="" draggable="false">';
    const esya = (k, resim) => '<div class="bc-esya" data-k="' + k + '"><div class="bc-ic">' + im(resim) + '</div></div>';
    const ornek = (k, n) => '<button type="button" class="yk-ornek" data-k="' + k + '" data-n="' + n + '" lang="en"><span class="yk-resim" aria-hidden="true">' + NE[k].r.slice(0, n).map(r => im(R(r[0]))).join('') + '</span><span class="bc-soz"><b>' + IKI[n - 1] + '</b> ' +
      (n === 1 ? 'a ' + k : 'two ' + k + '<b>s</b>') + '.</span></button>';
    c.stage.innerHTML = '<div class="ev yk ot bc kartta" lang="tr"><div class="ev-sahne">' + englishSahne.zemin() + '<div class="ev-oda"></div>' +
      esya('sofa', R('oturma/sofa')) + esya('table', R('mutfak/table')) + esya('basket', R('mutfak/basket')) + esya('sepet-on', R('nerede/sepet-on')) +
      [0, 1].map(i => '<div class="bc-sey" data-i="' + i + '"><i class="bc-golge" aria-hidden="true"></i><div class="bc-ic"><img class="dur" alt="" draggable="false"><img class="sevinc" alt="" draggable="false"></div><b class="bc-sayi" aria-hidden="true">' + (i + 1) + '</b></div>').join('') + '</div>' +
      englishUstBar.html({ toplam: N, sol: englishUstBar.dinle }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1"></h2><p>Bir tane mi, birden çok mu? Boşluğu doldur.</p></div>' +
      '<button type="button" class="bc-yazi" aria-live="polite" hidden></button>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + IKI.map(s => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + s + '">' + s + '</button>').join('') + '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div>' +
      '<div class="yk-kart"><div><p class="yk-kart-bas">📐 Kural Kartı</p><div class="yk-kural"><p>' + KURAL.html + '</p><button type="button" class="ub-dugme yk-dinle" aria-label="Kuralı dinle">' + HOPARLOR + '</button></div>' +
      '<div class="yk-ornekler">' + ornek('cat', 1) + ornek('cat', 2) + ornek('ball', 1) + ornek('ball', 2) + '</div><button type="button" class="rk-ileri yk-basla">Başla ▶</button></div></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    ['#fbf2e0', '#d9a06a', '#c98f5b'].forEach((r, i) => root.style.setProperty('--ev-' + ['tavan', 'yer', 'yer2'][i], r));
    $('#eng1-prompt').textContent = c.baslik;
    const sahne = $('.ev-sahne'), alt = $('.ev-alt'), ileri = $('.ev-alt .rk-ileri'), yazi = $('.bc-yazi'), bar = englishUstBar.kur(root, N), dugme = {}, el = {}, sey = [...root.querySelectorAll('.bc-sey')];
    for (const b of root.querySelectorAll('.ev-dugme')) dugme[b.dataset.k] = b;
    for (const e of root.querySelectorAll('.bc-esya')) el[e.dataset.k] = e;
    bar.biten(0);
    // the glad pictures are ready before they are needed
    for (const r of [...KEDI, KUS, LAMBA]) for (const n of [r[0], r[1]]) new Image().src = R(n);

    /* ---------- the room ---------- */
    let geo = null, tur = '', simdi = null;
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, alcak = H < 480, bh = Math.round(Math.max(alcak ? 44 : 48, Math.min(H * .07, 62)));
      root.classList.toggle('alcak', alcak);
      for (const [k, v] of Object.entries({ bh: bh + 'px', gap: (W < 420 ? 10 : 16) + 'px', yazi: Math.min(bh * .5, W * .058, 29).toFixed(1) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const M = YER[dik ? 'dik' : 'yatay'], G = alt.offsetHeight, ub = $('.ub').offsetTop + 42;
      if (tur !== M.ad) { tur = M.ad; for (const e of [$('.ev-oda'), $('.ev-zemin')]) e.style.setProperty('background', 'url("' + R('oturma/oda-' + tur) + '") 0 0 / 100% 100% no-repeat', 'important'); }
      const bas = alcak ? ub - 30 : ub + 66;
      geo = { W, H, M, ...englishSahne.yer(M, W, H, G, bas) };
      if (geo.oy + M.ust * geo.s < bas) { const q = (H - G - bas - 6) / (M.alt - M.ust); if (q < geo.s) Object.assign(geo, { s: q, sw: M.w * q, sh: M.h * q, dar: M.w * q < W - 1, ox: (W - M.w * q) / 2, oy: bas - M.ust * q }); }
      const { s, ox, oy, sw, sh, dar } = geo;
      kutu($('.ev-oda'), ox, oy, sw, sh); kutu($('.ev-zemin'), ox, oy + sh - 3, sw, sh);
      sahne.classList.toggle('dar', dar); sahne.classList.toggle('yatay', !dik);
      for (const k of ['sofa', 'table', 'basket']) ayak(el[k], M[k], BOY[k]);
      ayak(el['sepet-on'], M.basket, BOY.basket);
      if (simdi) koy();
    }
    const ayak = (e, [x, y, q], [w, h], orta = .5) => { const { s, ox, oy } = geo; kutu(e, ox + (x - w * q * orta) * s, oy + (y - h * q) * s, w * q * s, h * q * s); };
    function koy() {
      const Y = geo.M.yer[simdi.s + '-' + simdi.e], q = (simdi.n === 1 && Y.tekOlcek?.[simdi.k]) || Y.olcek[simdi.k];
      sey.forEach((e, i) => { const r = NE[simdi.k].r[i]; if (i < simdi.n) ayak(e, [...(simdi.n === 1 && Y.tek || Y.yer[i]), q], [r[2], r[3]], r[4]); });
    }
    const oynat = (e, kare, sure) => e.querySelector('.bc-ic').animate(kare, { duration: sure, easing: 'ease-out' });
    // one or two of a thing come, one after the other
    function gel(q) {
      simdi = q; koy();
      root.classList.toggle('sepetli', q.e === 'basket'); root.dataset.ne = q.k;
      sey.forEach((e, i) => {
        const r = NE[q.k].r[i];
        e.classList.remove('var', 'mutlu', 'sayildi');
        if (i >= q.n) return;
        e.dataset.yer = q.s.replace(' ', '') + '-' + q.e; e.dataset.ne = q.k;
        e.querySelector('.dur').src = R(r[0]); e.querySelector('.sevinc').src = R(r[1] || r[0]);
        later(() => {
          e.classList.add('var'); cue('hop', { gain: .28 });
          oynat(e, [{ transform: 'scale(.3,.05)', opacity: 0 }, { transform: 'scale(.94,1.1)', opacity: 1, offset: .55 }, { transform: 'scale(1.05,.95)', offset: .78 }, { transform: 'none' }], 440);
        }, 120 + i * 260);
      });
    }
    const zipla = e => oynat(e, [{ transform: 'scale(1.05,.92)' }, { transform: 'translateY(-20%) scale(.98,1.03)', offset: .42, easing: 'ease-in' }, { transform: 'scale(1.05,.93)', offset: .9 }, { transform: 'none' }], 560);
    function sevin() {
      cue(NE[simdi.k].ses, { gain: .5 });
      sey.slice(0, simdi.n).forEach((e, i) => { e.classList.add('mutlu'); if (simdi.k !== 'lamp') for (const t of [0, 1]) later(() => zipla(e), i * 160 + t * 720); });
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- the sentence over the room ---------- */
    let soylenen = '';
    const yaz = html => { yazi.hidden = false; yazi.innerHTML = html; yazi.animate([{ scale: .85, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.3,.7,.4,1.4)' }); };
    const cumleYaz = q => { soylenen = cumle(q); yaz('<span lang="en"><b>' + IKI[q.n - 1] + '</b> ' + kalan(q) + '</span> <small>' + turkce(q) + '</small>'); };
    const soruYaz = q => { soylenen = kalan(q); yaz('<span lang="en"><b class="bos" aria-label="boşluk"></b> ' + kalan(q) + '</span>'); };
    yazi.onclick = () => { if (!soylenen) return; cue('tap'); sus(); say(soylenen); };
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4, { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };

    /* ---------- the questions ---------- */
    const sorular = sec();
    let soru = -1, yanlis = 0, kilit = true;
    const ac = () => { kilit = false; root.dataset.soru = IKI[sorular[soru].n - 1]; };
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(soylenen); } };
    function sonraki() {
      const q = sorular[++soru];
      bar.soru(soru);
      yanlis = 0;
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu', 'sondu');
      gel(q); soruYaz(q);
      later(() => { ac(); say(soylenen); }, 750);
    }
    for (const s of IKI) dugme[s].onclick = () => {
      if (kilit) return;
      const q = sorular[soru], dogru = s === IKI[q.n - 1];
      kilit = true; delete root.dataset.soru;
      if (yanlis === 0) c.sonuc?.('var-' + q.k + '-' + q.n, dogru);
      sus();
      if (dogru) {
        cue('correct');
        for (const d in dugme) { dugme[d].classList.remove('ipucu', 'yanlis'); dugme[d].classList.toggle('sondu', d !== s); }
        dugme[s].classList.add('dogru');
        cumleYaz(q);
        later(sevin, 200);
        later(() => say(cumle(q)), 500);
        later(soru === N - 1 ? bitir : sonraki, 3600);
      } else {
        cue('wrong');
        yanlis++;
        dugme[s].classList.add('yanlis');
        // counted one by one
        for (let i = 0; i < q.n; i++) later(() => { sey[i].classList.add('sayildi'); zipla(sey[i]); say(['one', 'two'][i]); }, 650 + i * 900);
        later(() => {
          dugme[s].classList.remove('yanlis');
          sey.forEach(e => e.classList.remove('sayildi'));
          if (yanlis >= 2) dugme[IKI[q.n - 1]].classList.add('ipucu');
          ac();
        }, 1700 + q.n * 900);
      }
    };
    function bitir() {
      bar.biten(N);
      root.classList.add('bitti');
      yazi.hidden = true;
      kutla();
      gel({ k: 'cat', s: 'on', e: 'sofa', n: 2 });
      later(sevin, 900);
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- the Kural Kartı, then the first question ---------- */
    $('.yk-dinle').onclick = () => { sus(); if ((typeof playCue !== 'function' || !playCue.isOn || playCue.isOn()) && typeof turkceSes !== 'undefined') turkceSes.say(KURAL.kural, { rate: .95 }); };
    for (const b of root.querySelectorAll('.yk-ornek')) b.onclick = () => {
      const { k, n } = b.dataset;
      cue('tap'); sus();
      b.querySelectorAll('img').forEach((e, i) => e.animate([{ translate: '0 0' }, { translate: '0 -9%' }, { translate: '0 0' }], { duration: 380, delay: i * 140, easing: 'ease-out' }));
      say(IKI[n - 1] + (n === '1' ? ' a ' + k : ' two ' + k + 's') + '.');
    };
    $('.yk-basla').onclick = () => { sus(); cue('start'); root.classList.remove('kartta'); englishUstBar.ucur(root); englishUstBar.hazir(root).then(() => later(sonraki, 450)); };
    return stop;
  }

  const rozet = () => '<span class="en-renk bc-rozet"><img src="' + R(KEDI[0][0]) + '" alt="" draggable="false"><img src="' + R(KEDI[1][0]) + '" alt="" draggable="false"></span>';
  return { oyna, rozet };
})();
