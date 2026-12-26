// Pamuk Nerede? (Ada 7 · Kural İstasyonu, 1. etap; the owner's plan, 25.12.2026: ingilizceoyunlar.md › OY-A7-KURAL): the rule of in / on / under / next to (Kural Kartı 9).
// Pamuk'un Yatak Odası's room with a table, a chair, a basket and the ball. Four buttons that never move: in, on, under, next to.
// 1: the Kural Kartı, then the tanıtım: a button sends Pamuk to one of its places (pressed again: to the next one), above stands "Pamuk is on the bed. · Pamuk yatağın üstünde."
// 2: 8 questions, each word twice: Pamuk is somewhere, the sentence has an empty box. Where he goes, and in what order, is new each time the game opens.
//    Twice he is hidden: in the closed wardrobe (its doors shake, a miyav) and under the basket turned upside down (it hops, his tail shows). Right: it opens, it lifts, he is there.
//    Wrong: he goes to a place of the pressed word, its sentence is said, then the question goes on. After two wrong the right button glows. None is asked again at the end.
// The room, the wardrobe and Pamuk are yatak.css's (.yo) and odalar.css's (.od-pamuk), the Kural Kartı yakin.css's (.yk); nerede.css has only this game's own.
// englishNerede.oyna(c): c = { stage, asama: 1 | 2, baslik, sonuc('yer-in-1', right), bitti() }. Returns a stop function.
// englishNerede.rozet(): the etap's picture on the path (HTML).
const englishNerede = (() => {
  const E = 'assets/images/english/', ODA = n => E + 'yatak/' + n + '.webp?v=2', V = '.webp?v=1', PAMUK = n => E + 'odalar/pamuk-' + n + V, KIYAFET = n => E + 'koala/ikon-' + n + '.webp';
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  const SOZ = ['in', 'on', 'under', 'next to'], TR = { in: 'içinde', on: 'üstünde', under: 'altında', 'next to': 'yanında' };
  const NIN = { wardrobe: 'gardırobun', basket: 'sepetin', bed: 'yatağın', table: 'masanın', chair: 'sandalyenin', ball: 'topun' };
  // a place: the word, the thing; ters: under the basket turned upside down (only the sınama hides him there)
  const YERLER = [['in', 'wardrobe'], ['in', 'basket'], ['on', 'bed'], ['on', 'table'], ['on', 'chair'], ['under', 'table'], ['under', 'chair'], ['next to', 'ball'], ['next to', 'chair'], ['next to', 'table']];
  const ad = ([s, e]) => s + '-' + e, cumle = ([s, e]) => 'Pamuk is ' + s + ' the ' + e + '.', turkce = ([s, e]) => 'Pamuk ' + NIN[e] + ' ' + TR[s] + '.';
  const KURAL = {
    kural: 'Bir şeyin nerede olduğunu bu dört kelimeyle söyleriz: içinde, üstünde, altında, yanında.',
    html: 'Bir şeyin <b>nerede</b> olduğunu bu dört kelimeyle söyleriz:'
  };
  const BOY = { pamuk: [570, 615], table: [874, 619], chair: [417, 776], basket: [440, 320], ball: [373, 374] };
  // The two rooms, in their pictures' px. x, ust, alt: what must be seen; bed, wardrobe: [left, top, right, bottom]; kapi: the doors' opening. A place: [middle x, foot y, scale]
  const YER = {
    dik: { ad: 'dik', w: 1125, h: 3020, x: [0, 1122], ust: 905, alt: 2365, bed: [0, 1290, 396, 1910], wardrobe: [174, 922, 574, 1575], kapi: [208, 966, 527, 1363],
      table: [815, 2310, .66], chair: [200, 2350, .7], basket: [895, 1800, .62], ball: [468, 1795, .37],
      pamuk: { 'in-wardrobe': [447, 1356, .32], 'in-basket': [895, 1775, .36], 'on-bed': [205, 1518, .45], 'on-table': [800, 1935, .42], 'on-chair': [200, 2102, .4], 'under-table': [815, 2292, .4], 'under-chair': [203, 2336, .29],
        'next to-ball': [648, 1808, .38], 'next to-chair': [434, 2350, .34], 'next to-table': [464, 2350, .34], 'under-basket': [895, 1797, .34], son: [205, 1520, .56] } },
    yatay: { ad: 'yatay', w: 2840, h: 2045, x: [460, 2400], ust: 505, alt: 1425, bed: [480, 817, 1091, 1321], wardrobe: [1151, 517, 1535, 1130], kapi: [1184, 559, 1496, 930],
      table: [2150, 1400, .52], chair: [1605, 1405, .62], basket: [1300, 1370, .54], ball: [640, 1412, .34],
      pamuk: { 'in-wardrobe': [1339, 921, .32], 'in-basket': [1300, 1348, .32], 'on-bed': [860, 1015, .42], 'on-table': [2150, 1118, .37], 'on-chair': [1605, 1185, .36], 'under-table': [2150, 1388, .32], 'under-chair': [1608, 1394, .255],
        'next to-ball': [802, 1416, .35], 'next to-chair': [1800, 1412, .33], 'next to-table': [1856, 1412, .33], 'under-basket': [1300, 1367, .3], son: [860, 1018, .52] } }
  };

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, N = asama === 1 ? SOZ.length : 8;
    const im = (src, s = '') => '<img' + (s ? ' class="' + s + '"' : '') + ' src="' + src + '" alt="" draggable="false">';
    const esya = (k, resim) => '<div class="nr-esya" data-k="' + k + '"><div class="nr-ic">' + resim + '</div></div>';
    const ornek = (s, resim) => '<button type="button" class="yk-ornek" data-k="' + s + '" lang="en"><span class="yk-resim" aria-hidden="true">' + resim + '</span><span class="nr-soz"><b>' + s + '</b> <small lang="tr">' + TR[s] + '</small></span></button>';
    const top = im(ODA('ball'), 'top'), sepet = im(E + 'mutfak/basket' + V, 'sepet'), sepetOn = im(E + 'nerede/sepet-on' + V, 'sepet on'), sandalye = im(E + 'mutfak/chair' + V, 'sandalye');
    c.stage.innerHTML = '<div class="ev yk yo nr' + (asama === 1 ? ' kartta' : ' sinama') + '" lang="tr"><div class="ev-sahne"><div class="ev-oda"></div>' +
      '<div class="yo-dolap" aria-hidden="true">' + im(ODA('dolap-ic')) + ['dress', 'shirt'].map(k => '<span class="' + k + '">' + im(KIYAFET(k)) + '</span>').join('') + '</div>' +
      '<div class="yo-kapilar" aria-hidden="true">' + im(ODA('kapi-sol'), 'sol') + im(ODA('kapi-sag'), 'sag') + '</div>' +
      '<div class="nr-esya nr-yatak" data-k="bed"></div>' +
      esya('basket', im(E + 'mutfak/basket' + V)) + esya('sepet-on', im(E + 'nerede/sepet-on' + V)) + esya('sepet-ters', im(E + 'nerede/sepet-ters' + V)) + esya('sepet-hava', im(E + 'mutfak/basket' + V)) +
      esya('ball', im(ODA('ball'))) + esya('chair', im(E + 'mutfak/chair' + V)) + esya('table', im(E + 'mutfak/table' + V)) +
      '<div class="od-pamuk yo-pamuk" role="img" aria-label="Pamuk"><i class="od-golge" aria-hidden="true">' + im(PAMUK('otur-golge'), 'otur') + im(PAMUK('salla-golge'), 'salla') + '</i>' +
      '<div class="od-ic">' + ['otur', 'salla', 'kol', 'zipla'].map(p => im(PAMUK(p), p)).join('') + '</div></div></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1"></h2><p>' + (asama === 1 ? 'Bir kelimeye dokun, Pamuk oraya gitsin.' : 'Pamuk nerede? Boşluğu doldur.') + '</p></div>' +
      '<button type="button" class="nr-yazi" aria-live="polite" hidden></button>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + SOZ.map(s => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + s + '">' + s + '</button>').join('') + '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div>' +
      (asama === 1 ? '<div class="yk-kart"><div><p class="yk-kart-bas">📐 Kural Kartı</p><div class="yk-kural"><p>' + KURAL.html + '</p><button type="button" class="ub-dugme yk-dinle" aria-label="Kuralı dinle">' + HOPARLOR + '</button></div>' +
      '<div class="yk-ornekler">' + ornek('in', sepet + top + sepetOn) + ornek('on', sandalye + top) + ornek('under', top + sandalye) + ornek('next to', sandalye + top) + '</div><button type="button" class="rk-ileri yk-basla">Başla ▶</button></div></div>' : '') + '</div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    $('#eng1-prompt').textContent = c.baslik;
    const oda = $('.ev-oda'), alt = $('.ev-alt'), ileri = $('.ev-alt .rk-ileri'), yazi = $('.nr-yazi'), pamuk = $('.yo-pamuk'), ic = $('.od-ic'), bar = englishUstBar.kur(root, N), dugme = {}, el = {};
    for (const b of root.querySelectorAll('.ev-dugme')) dugme[b.dataset.k] = b;
    for (const e of root.querySelectorAll('.nr-esya')) el[e.dataset.k] = e;
    bar.biten(0);

    /* ---------- the room ---------- */
    let geo = null, tur = '', spot = '';
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const M = YER[W / H < .8 ? 'dik' : 'yatay'], alcak = H < 480, bh = Math.round(Math.max(alcak ? 44 : 48, Math.min(H * .07, 62)));
      root.classList.toggle('alcak', alcak);
      for (const [k, v] of Object.entries({ bh: bh + 'px', gap: (W < 420 ? 7 : 12) + 'px', yazi: Math.min(bh * .5, W * .058, 29).toFixed(1) + 'px' })) root.style.setProperty('--ev-' + k, v);
      if (tur !== M.ad) { tur = M.ad; root.dataset.tur = tur; oda.style.backgroundImage = 'url("' + ODA('oda-' + tur) + '")'; el.bed.style.backgroundImage = 'url("' + ODA('bed-' + tur) + '")'; }
      // what must be seen stands between the sentence and the buttons, the window full of the room
      const ub = $('.ub').offsetTop + 42, ust = alcak ? ub - 34 : ub + 58, dip = H - alt.offsetHeight, boy = M.alt - M.ust, kis = (v, a, b) => Math.max(a, Math.min(b, v));
      const s = Math.max(Math.min(W / (M.x[1] - M.x[0]), (dip - ust) / boy), W / M.w, H / M.h);
      const ox = kis(W / 2 - (M.x[0] + M.x[1]) / 2 * s, W - M.w * s, 0), oy = kis(dip - M.alt * s - Math.max(0, dip - ust - boy * s) * .3, H - M.h * s, 0);
      geo = { W, H, M, s, ox, oy };
      kutu(oda, ox, oy, M.w * s, M.h * s);
      const cer = (e, [l, t, r, b]) => kutu(e, ox + l * s, oy + t * s, (r - l) * s, (b - t) * s);
      cer(el.bed, M.bed); cer($('.yo-dolap'), M.kapi); cer($('.yo-kapilar'), M.kapi);
      $('.yo-kapilar').style.perspective = (M.kapi[2] - M.kapi[0]) * s * 4 + 'px';
      const ayak = (e, [x, y, q], [w, h]) => kutu(e, ox + (x - w * q / 2) * s, oy + (y - h * q) * s, w * q * s, h * q * s);
      for (const k of ['table', 'chair', 'basket', 'ball']) ayak(el[k], M[k], BOY[k]);
      ayak(el['sepet-on'], M.basket, BOY.basket); ayak(el['sepet-ters'], M.basket, [440, 270]); ayak(el['sepet-hava'], M.basket, BOY.basket);
      if (spot) koyPamuk();
    }
    function koyPamuk() {
      const { M, s, ox, oy } = geo, [x, y, q] = M.pamuk[spot], [w, h] = BOY.pamuk;
      kutu(pamuk, ox + (x - w * q / 2) * s, oy + (y - h * q) * s, w * q * s, h * q * s);
      pamuk.dataset.spot = spot;
    }
    const temizle = e => e.getAnimations().filter(a => !a.animationName).forEach(a => a.cancel());
    // everything as at the start: the wardrobe closed, the basket on its foot, Pamuk away
    function topla() {
      root.classList.remove('acildi', 'tikir', 'ters', 'gizli', 'kalkti');
      pamuk.classList.remove('var'); spot = ''; clearTimeout(ziplama);
    }
    let ziplama = 0;
    function zipla(n, son = 'salla') {
      if (!n) { pamuk.dataset.poz = son; return; }
      cue('hop', { gain: .3 });
      pamuk.dataset.poz = 'zipla';
      ic.animate([{ transform: 'scale(1.06,.9)' }, { transform: 'translateY(-26%) scale(.97,1.04)', offset: .45, easing: 'ease-in' }, { transform: 'scale(1.06,.92)', offset: .92 }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.2,.6,.4,1)' });
      ziplama = later(() => zipla(n - 1, son), 580);
    }
    function gel(nereye, poz = 'otur') {
      spot = nereye; koyPamuk();
      pamuk.dataset.poz = poz; pamuk.classList.add('var');
      temizle(ic);
      ic.animate([{ transform: 'scale(.3,.05)', opacity: 0 }, { transform: 'scale(.94,1.1)', opacity: 1, offset: .55 }, { transform: 'scale(1.05,.95)', offset: .78 }, { transform: 'none' }], { duration: 440, easing: 'ease-out' });
    }
    // Pamuk at a place, seen; the wardrobe opens for him
    function git(y) {
      topla();
      cue('hop', { gain: .28 });
      if (y[1] === 'wardrobe') { cue('door', { gain: .5 }); root.classList.add('acildi'); }
      gel(ad(y));
    }
    // hidden: only a sign of him
    const gizli = ([s, e]) => (s === 'in' && e === 'wardrobe') || (s === 'under' && e === 'basket');
    function sakla(y) {
      topla();
      cue('whoosh', { gain: .25 });
      if (y[1] === 'wardrobe') root.classList.add('tikir');
      else { root.classList.add('ters', 'gizli'); spot = ad(y); koyPamuk(); pamuk.dataset.poz = 'otur'; pamuk.classList.add('var'); temizle(ic); }
      later(() => { if (root.matches('.tikir, .gizli')) cue('meow', { gain: .5 }); }, 450);
    }
    function ortayaCik(y) {
      if (y[1] === 'wardrobe') { root.classList.remove('tikir'); root.classList.add('acildi'); cue('door', { gain: .5 }); later(() => { gel(ad(y)); pamuk.dataset.poz = 'salla'; }, 260); }
      else { cue('whoosh', { gain: .35 }); root.classList.remove('gizli'); root.classList.add('kalkti'); pamuk.dataset.poz = 'salla'; }
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- the sentence over the room ---------- */
    let soylenen = '';
    const yaz = html => { yazi.hidden = false; yazi.innerHTML = html; yazi.animate([{ scale: .85, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.3,.7,.4,1.4)' }); };
    const cumleYaz = y => { soylenen = cumle(y); yaz('<span lang="en">Pamuk is <b>' + y[0] + '</b> the ' + y[1] + '.</span> <small>' + turkce(y) + '</small>'); };
    const soruYaz = y => { soylenen = 'Where is Pamuk?'; yaz('<span lang="en">Pamuk is <b class="bos" aria-label="boşluk"></b> the ' + y[1] + '.</span>'); };
    yazi.onclick = () => { if (!soylenen) return; cue('tap'); sus(); say(soylenen); };
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };

    /* ---------- 1: the Kural Kartı, then the words ---------- */
    if (asama === 1) {
      let ornekNo = 0, no = 0;
      const denenen = new Set(), sira = Object.fromEntries(SOZ.map(s => [s, mix(YERLER.filter(y => y[0] === s))]));      // where each word sends him, in turn
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      $('.yk-dinle').onclick = () => { ornekNo++; sus(); if ((typeof playCue !== 'function' || !playCue.isOn || playCue.isOn()) && typeof turkceSes !== 'undefined') turkceSes.say(KURAL.kural, { rate: .95 }); };
      for (const b of root.querySelectorAll('.yk-ornek')) b.onclick = () => {
        const bu = ++ornekNo, s = b.dataset.k;
        cue('tap'); sus();
        b.querySelector('.top').animate([{ translate: '0 0' }, { translate: '0 -9%' }, { translate: '0 0' }], { duration: 380, easing: 'ease-out' });
        Promise.resolve(say(s)).then(() => { if (live.on && bu === ornekNo && root.classList.contains('kartta')) say('The ball is ' + s + ' the ' + (s === 'in' ? 'basket' : 'chair') + '.'); });
      };
      $('.yk-basla').onclick = () => { ornekNo++; sus(); cue('start'); root.classList.remove('kartta'); englishUstBar.ucur(root, 'not'); gel('next to-ball', 'salla'); };
      for (const s of SOZ) dugme[s].onclick = () => {
        const bu = ++no, y = sira[s].shift();
        sira[s].push(y);
        cue('tap'); sus();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === s);
        root.classList.add('basladi'); git(y); cumleYaz(y);
        later(() => { if (bu === no) say(cumle(y)); }, 400);
        if (denenen.has(s)) return;
        denenen.add(s); dugme[s].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, 2400);
      };
      return stop;
    }

    /* ---------- 2: fill the empty box ---------- */
    // each word twice: in the wardrobe (hidden) and the basket, under the basket (hidden) and the table or the chair, two of the others; the same word never twice running
    const biri = s => mix(YERLER.filter(y => y[0] === s));
    const secilen = [...biri('in'), ['under', 'basket'], biri('under')[0], ...biri('on').slice(0, 2), ['next to', 'ball'], biri('next to').find(y => y[1] !== 'ball')];
    let sorular; do sorular = mix(secilen); while (sorular.some((y, i) => i && (y[0] === sorular[i - 1][0] || (gizli(y) && gizli(sorular[i - 1])))) || gizli(sorular[0]));
    const kacinci = {}, kayit = sorular.map(([s]) => 'yer-' + s.replace(' ', '') + '-' + (kacinci[s] = (kacinci[s] || 0) + 1));
    let soru = -1, yanlis = 0, kilit = true;
    const goster = y => (gizli(y) ? sakla(y) : git(y));
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(soylenen); } };
    const ac = y => { kilit = false; root.dataset.soru = y[0]; };
    function sonraki() {
      const y = sorular[++soru];
      bar.soru(soru);
      yanlis = 0;
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu', 'sondu');
      goster(y); soruYaz(y);
      later(() => { ac(y); say(soylenen); }, gizli(y) ? 1150 : 450);
    }
    for (const s of SOZ) dugme[s].onclick = () => {
      if (kilit) return;
      const y = sorular[soru], dogru = s === y[0];
      kilit = true; delete root.dataset.soru;
      if (yanlis === 0) c.sonuc?.(kayit[soru], dogru);
      sus();
      if (dogru) {
        cue('correct');
        for (const d in dugme) { dugme[d].classList.remove('ipucu', 'yanlis'); dugme[d].classList.toggle('sondu', d !== s); }
        dugme[s].classList.add('dogru');
        cumleYaz(y);
        if (gizli(y)) { ortayaCik(y); later(() => zipla(y[1] === 'wardrobe' ? 0 : 1), 900); } else zipla(1);
        later(() => say(cumle(y)), 450);
        later(soru === N - 1 ? bitir : sonraki, 3300);
      } else {
        cue('wrong');
        yanlis++;
        dugme[s].classList.add('yanlis');
        // what the pressed word means: with the same thing if it has such a place, else with another
        const o = YERLER.find(x => x[0] === s && x[1] === y[1]) || biri(s)[0];
        later(() => { git(o); cumleYaz(o); }, 450);
        later(() => say(cumle(o)), 850);
        later(() => {
          dugme[s].classList.remove('yanlis');
          goster(y); soruYaz(y);
          if (yanlis >= 2) dugme[y[0]].classList.add('ipucu');
          later(() => ac(y), 400);
        }, 3300);
      }
    };
    function bitir() {
      bar.biten(N);
      root.classList.add('bitti');
      topla(); yazi.hidden = true;
      kutla();
      gel('son', 'zipla');
      later(() => zipla(4), 480);
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishUstBar.ucur(root);
    englishUstBar.hazir(root).then(() => later(sonraki, 450));
    return stop;
  }

  const rozet = () => '<span class="en-renk nr-rozet"><img class="sepet" src="' + E + 'mutfak/basket' + V + '" alt="" draggable="false"><img class="kedi" src="' + PAMUK('otur') + '" alt="" draggable="false"><img class="sepet" src="' + E + 'nerede/sepet-on' + V + '" alt="" draggable="false"></span>';
  return { oyna, rozet };
})();
