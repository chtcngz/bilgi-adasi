// Yakın mı, Uzak mı? (Ada 6 · Kural İstasyonu, 1. etap; the owner's plan, 24.12.2026: ingilizceoyunlar.md › OY-A6-KURAL): the rule of this, that,
// these, those (Kural Kartı 7). The farm yard, Efe in front on the left; four groups of animals are on it at the same time, one for each word:
// near him one animal (this) and a pair (these), far away at the fence one (that) and a pair (those). The pair and the single one of a kind
// have different coats (a grey horse, a brown duck: tools/renk_degistir.py), so nobody takes them for the same animals.
// Two scenes: in the second one near and far change places, so a kind never belongs to a word (SAHNE).
// - asama 1: the Kural Kartı (its sentence said by 🔊, four examples said when tapped, Başla ▶), then the tanıtım on the first scene: four buttons
//   in the places the animals have (above: far, below: near; left: one, right: more). One pressed, or an animal tapped: its group hops
//   with joy, the others go pale, Efe points at it and says "Those are ducks." with its Turkish. Atla » → Next Stage ▶ when all four are tried.
// - asama 2: 8 questions, the first scene's four, then the second's, mixed. Efe points and his bubble has an empty box: "[…] ducks."; the child
//   picks the button. Right: the box is filled, the group hops, the sentence is said. Wrong: the pressed word's own group shows itself with its
//   sentence, then the question goes on; after two wrong the right button glows. One missed at its first try is asked once more at the end.
// Efe's poses (iyelik/efe-…): arka, his back to us, pointing far; asagi, down at the ones beside him; isaret, to the right at the others near.
// The scene's layers are sahne.js's, the look evde.css's; yakin.css has only this game's own.
// englishYakin.oyna(c): c = { stage, asama: 1 | 2, baslik, sonuc('yakin-those-duck', right), bitti() }. Returns a stop function.
// englishYakin.rozet(): the etap's picture on the path (HTML).
const englishYakin = (() => {
  const E = 'assets/images/english/', V = '.webp?v=1', AT = E + 'ciftlik/horse', ORDEK = E + 'ciftlik/duck', BOZ = E + 'yakin/horse-gri', KAHVE = E + 'yakin/duck-kahve';
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  // the buttons' order: far above, near below; one on the left, more on the right
  const SIRA = ['that', 'those', 'this', 'these'];
  const COK = { these: 1, those: 1 }, UZAK = { that: 1, those: 1 }, TR = { this: 'Bu bir', that: 'Şu bir', these: 'Bunlar', those: 'Şunlar' };
  const TUR = { horse: { tr: 'at', w: 638, h: 607 }, duck: { tr: 'ördek', w: 474, h: 517 }, efe: { w: 480, h: 560 } };
  const bas = k => k[0].toUpperCase() + k.slice(1) + (COK[k] ? ' are' : ' is');
  const ne = (k, tur) => (COK[k] ? tur + 's' : 'a ' + tur) + '.';
  const KURAL = {
    kural: 'Yakındaki için this, uzaktaki için that deriz. Birden fazlaysa yakındakilere these, uzaktakilere those deriz.',
    html: 'Yakındaki için <b>this</b>, uzaktaki için <b>that</b> deriz. Birden fazlaysa yakındakilere <b>these</b>, uzaktakilere <b>those</b> deriz.'
  };
  // each word's group: its kind, its coat, how Efe points at it
  const SAHNE = [
    { this: ['duck', KAHVE, 'asagi'], these: ['horse', AT, 'isaret'], that: ['horse', BOZ, 'arka'], those: ['duck', ORDEK, 'arka'] },
    { this: ['horse', BOZ, 'isaret'], these: ['duck', ORDEK, 'asagi'], that: ['duck', KAHVE, 'arka'], those: ['horse', AT, 'arka'] }
  ];
  // the two pictures of the yard. x: what must be seen, left to right; ust, alt: up and down; a figure: its feet (its picture's bottom middle) and its scale
  // (tools/yerlestir.py, the draft the owner saw)
  const YER = {
    dik: { ad: 'ciftlik-dikey', w: 1500, h: 2000, x: [30, 1470], ust: 420, alt: 1665, ufuk: 1040, efe: [300, 1610, .88], yer: [
      { this: [[555, 1652, .46]], these: [[905, 1600, .7], [1235, 1655, .7]], that: [[730, 1010, .4]], those: [[865, 1185, .33], [1015, 1172, .33]] },
      { this: [[1130, 1640, .7]], these: [[555, 1652, .46], [760, 1640, .46]], that: [[860, 1185, .33]], those: [[720, 1010, .38], [915, 990, .38]] }] },
    yatay: { ad: 'ciftlik-yatay', w: 2000, h: 1333, x: [30, 1960], ust: 235, alt: 1290, ufuk: 830, efe: [375, 1258, .95], yer: [
      { this: [[690, 1280, .5]], these: [[1040, 1262, .76], [1470, 1278, .76]], that: [[950, 795, .42]], those: [[1180, 815, .33], [1345, 803, .33]] },
      { this: [[1290, 1270, .76]], these: [[690, 1280, .5], [915, 1270, .5]], that: [[1362, 824, .33]], those: [[912, 800, .42], [1147, 790, .42]] }] }
  };
  const POZ = ['duz', 'asagi', 'isaret', 'arka', 'sevin'];
  const resim = (src, s) => '<img class="' + s + '" src="' + src + V + '" alt="" draggable="false">';

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, N = asama === 1 ? 4 : 8;
    const ornek = k => '<button type="button" class="yk-ornek' + (UZAK[k] ? ' uzak' : '') + '" data-k="' + k + '" lang="en"><span class="yk-resim" aria-hidden="true">' + resim(COK[k] ? ORDEK : KAHVE, '').repeat(COK[k] ? 2 : 1) +
      '</span><span><b>' + bas(k) + '</b> ' + ne(k, 'duck') + '</span></button>';
    c.stage.innerHTML = '<div class="ev yk asama-' + asama + (asama === 1 ? ' kartta' : '') + '" lang="tr"><div class="ev-sahne"><div class="yk-dunya">' + englishSahne.zemin() + englishSahne.katman() + '<div class="yk-grup"></div>' +
      '<i class="yk-golge yk-efe-golge" aria-hidden="true">' + POZ.map(p => resim(E + 'iyelik/efe-' + p + '-golge', p)).join('') + '</i>' +
      '<div class="yk-efe" role="img" aria-label="Efe">' + POZ.map(p => resim(E + 'iyelik/efe-' + p, p)).join('') + '</div></div>' + englishSahne.bitki(y => E + 'ciftlik/ciftlik-on-' + y + V) +
      '<p class="yk-balon" aria-live="polite" hidden><span lang="en"><b></b><span></span></span><small></small></p></div>' +
      englishUstBar.html({ toplam: N,
        sol: asama === 2 ? '<button type="button" class="ub-dugme ev-dinle" aria-label="Cümleyi dinle">' + HOPARLOR + '</button>' : '',
        sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1"></h2><p>' + (asama === 1 ? 'Bir düğmeye dokun, Efe’nin gösterdiğine bak.' : 'Efe neyi gösteriyor? Boşluğu doldur.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + SIRA.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + bas(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div>' +
      (asama === 1 ? '<div class="yk-kart"><div><p class="yk-kart-bas">📐 Kural Kartı</p><div class="yk-kural"><p>' + KURAL.html + '</p><button type="button" class="ub-dugme yk-dinle" aria-label="Kuralı dinle">' + HOPARLOR + '</button></div>' +
        '<div class="yk-ornekler"><i>Uzak</i>' + ornek('that') + ornek('those') + '<i>Yakın</i>' + ornek('this') + ornek('these') + '</div><button type="button" class="rk-ileri yk-basla">Başla ▶</button></div></div>' : '') + '</div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s);
    $('#eng1-prompt').textContent = c.baslik;
    ['#c3e1eb', '#a9bb62', '#9cb068'].forEach((r, i) => root.style.setProperty('--ev-' + ['tavan', 'yer', 'yer2'][i], r));
    const sahne = $('.ev-sahne'), { kutu } = englishSahne, alt = $('.ev-alt'), ileri = $('.ev-alt .rk-ileri'), atla = $('.ub-atla'), grup = $('.yk-grup'), efe = $('.yk-efe'), efeGolge = $('.yk-efe-golge'), balon = $('.yk-balon');
    const dugme = Object.fromEntries(SIRA.map(k => [k, $('.ev-dugme[data-k="' + k + '"]')])), bar = englishUstBar.kur(root, N);
    bar.biten(0);

    /* ---------- the yard ---------- */
    let geo = null, tur = '', no = -1;     // no: the scene on the stage (SAHNE)
    // the seven animals of a scene, each with its thin shadow (the same outline, so the other coat's shadow is the first one's)
    function sahneKur(n) {
      if (no === n) return;
      const ilk = no < 0;
      no = n;
      grup.innerHTML = SIRA.map(k => { const [t, src] = SAHNE[n][k];
        return Array.from({ length: COK[k] ? 2 : 1 }, (_, i) => '<i class="yk-golge" data-k="' + k + '" data-i="' + i + '" aria-hidden="true">' + resim(E + 'ciftlik/' + t + '-golge', 'duz') + resim(E + 'ciftlik/' + t + '-sevinc-golge', 'mutlu') + '</i>' +
          '<div class="yk-hayvan' + (UZAK[k] ? ' uzak' : '') + '" data-k="' + k + '" data-i="' + i + '" role="img" aria-label="' + TUR[t].tr + '">' + resim(src, 'duz') + resim(src + '-sevinc', 'mutlu') + '</div>').join(''); }).join('');
      yerlestir();
      if (!ilk) grup.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
    }
    // a figure's box in the window, from its feet and its scale
    const koy = (e, t, [x, y, b]) => { const { s, ox, oy } = geo, q = b * s, A = TUR[t]; kutu(e, ox + x * s - A.w * q / 2, oy + y * s - A.h * q, A.w * q, A.h * q); };
    const koyGolge = (e, t, [x, y, b]) => { const { s, ox, oy } = geo, q = b * s, w = TUR[t].w + 80; kutu(e, ox + x * s - w * q / 2, oy + y * s - 130 * q, w * q, 170 * q); };
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, kol = H < 480 ? 4 : 2, gap = W < 420 ? 8 : 10;
      const bw = Math.floor(Math.min((Math.min(W, 760) - 24 - (kol - 1) * gap) / kol, 200)), bh = Math.round(Math.max(44, Math.min(H * .065, 60)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.round(Math.min(bh * .47, bw * .17, 28)) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const G = alt.offsetHeight, M = YER[dik ? 'dik' : 'yatay'], ust = $('.ub').offsetTop + 42;
      if (tur !== M.ad) { tur = M.ad; for (const e of sahne.querySelectorAll('.ev-oda, .ev-zemin')) e.style.backgroundImage = 'url("' + E + 'ciftlik/' + M.ad + V + '")'; }
      geo = { W, H, M, ...englishSahne.yer(M, W, H, G, ust) };
      englishSahne.ser(sahne, M, geo, W, H, G);
      koy(efe, 'efe', M.efe); koyGolge(efeGolge, 'efe', M.efe);
      if (no >= 0) for (const e of grup.children) {
        const { k, i } = e.dataset, t = SAHNE[no][k][0], p = M.yer[no][k][i];
        (e.tagName === 'I' ? koyGolge : koy)(e, t, p);
        e.style.zIndex = e.tagName === 'I' ? 0 : p[1];
        if (e.tagName !== 'I') { e.style.setProperty('--pus', englishSahne.pus(UZAK[k] ? (t === 'horse' ? .9 : .6) : -.4)); e.style.setProperty('--n', (p[0] % 7) + ''); }
      }
      balonYeri();
    }
    // over Efe's head, inside the window
    function balonYeri() {
      if (balon.hidden || !geo) return;
      const { s, ox, oy, M, W } = geo, x = ox + M.efe[0] * s, tepe = oy + (M.efe[1] - 475 * M.efe[2]) * s, w = balon.offsetWidth, sol = Math.max(8, Math.min(W - w - 8, x - w * .5));
      balon.style.left = sol + 'px';
      balon.style.top = Math.max($('.ub').offsetTop + 40, tepe - balon.offsetHeight - Math.max(9, 24 * s)) + 'px';
      balon.style.setProperty('--uc', Math.max(18, Math.min(w - 18, x - sol)) + 'px');
    }
    // Efe's sentence for a word of this scene; bos: the word is still the empty box
    function soyle(k, bos) {
      const [t] = SAHNE[no][k], b = balon.querySelector('b');
      balon.hidden = false;
      b.textContent = bas(bos ? 'those' : k); b.classList.toggle('bos', !!bos);     // the empty box is as wide for every word
      balon.querySelector('span span').textContent = ne(k, t);
      balon.querySelector('small').textContent = bos ? '' : TR[k] + ' ' + TUR[t].tr + '.';
      balonYeri();
      balon.animate([{ scale: .8, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    const cumle = k => bas(k) + ' ' + ne(k, SAHNE[no][k][0]);
    const poz = p => { for (const e of [efe, efeGolge]) e.dataset.poz = p; };
    // this word's group hops, the others go pale, Efe points; '': all quiet
    const goster = k => {
      root.classList.toggle('odakli', !!k);
      for (const e of grup.children) { const bu = e.dataset.k === k; e.classList.remove('sevinc'); if (bu) { void e.offsetWidth; e.classList.add('sevinc'); } }
      if (k) poz(SAHNE[no][k][2]);
    };
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    poz('duz');
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    sahneKur(0);
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the Kural Kartı, then the four words ---------- */
    if (asama === 1) {
      $('.yk-dinle').onclick = () => { sus(); if ((typeof playCue !== 'function' || !playCue.isOn || playCue.isOn()) && typeof turkceSes !== 'undefined') turkceSes.say(KURAL.kural, { rate: .95 }); };
      for (const b of root.querySelectorAll('.yk-ornek')) b.onclick = () => {
        cue('tap'); sus(); say(bas(b.dataset.k) + ' ' + ne(b.dataset.k, 'duck'));
        for (const i of b.querySelectorAll('img')) i.animate([{ translate: '0 0' }, { translate: '0 -14%' }, { translate: '0 0' }], { duration: 380, easing: 'ease-out' });
      };
      $('.yk-basla').onclick = () => { sus(); cue('start'); root.classList.remove('kartta'); };
      const denenen = new Set();
      let sayi = 0;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      const bak = k => {
        const bu = ++sayi;
        cue('tap'); sus();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        goster(k); soyle(k);
        later(() => { if (bu === sayi) say(cumle(k)); }, 250);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); atla.textContent = 'Next Stage ▶'; atla.setAttribute('aria-label', 'Next Stage'); atla.classList.add('git'); }, 2200);
      };
      for (const k of SIRA) dugme[k].onclick = () => bak(k);
      grup.onclick = e => { const h = e.target.closest('.yk-hayvan'); if (h) bak(h.dataset.k); };
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // [the scene, the word]; one missed at its first try is asked once more at the end (nothing is saved then)
    const sorular = [0, 1].flatMap(n => mix(SIRA).map(k => [n, k]));
    let soru = -1, yanlis = 0, kilit = true, basis = 0;     // basis: the presses so far (a wrong word's show ends at the next one)
    const sor = k => { goster(''); poz(SAHNE[no][k][2]); soyle(k, true); };
    $('.ev-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(ne(sorular[soru][1], SAHNE[no][sorular[soru][1]][0])); } };
    function sonraki() {
      const [n, k] = sorular[++soru];
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu');
      bar.soru(Math.min(soru, N - 1));
      if (soru === N) $('.ev-baslik p').textContent = 'Bir kez daha bakalım.';
      yanlis = 0;
      sahneKur(n); sor(k);
      cue('pop', { gain: .25 });
      later(() => { kilit = false; root.dataset.soru = k; }, 350);
    }
    for (const k of SIRA) dugme[k].onclick = () => {
      if (kilit) return;
      const b = dugme[k], [n, dogru] = sorular[soru], bu = ++basis;
      if (yanlis === 0 && soru < N) { c.sonuc?.('yakin-' + dogru + '-' + SAHNE[n][dogru][0], k === dogru); if (k !== dogru) sorular.push([n, dogru]); }
      sus();
      if (k === dogru) {
        kilit = true;
        delete root.dataset.soru;
        cue('correct');
        b.classList.remove('ipucu'); b.classList.add('dogru');
        goster(k); soyle(k);
        later(() => say(cumle(k)), 350);
        later(soru === sorular.length - 1 ? bitir : sonraki, 2700);
      } else {
        cue('wrong');
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => b.classList.remove('yanlis'), 900);
        goster(k); soyle(k);     // what it really means; then the question goes on
        later(() => { if (basis === bu) say(cumle(k)); }, 350);
        later(() => { if (basis === bu) sor(dogru); }, 2600);
        if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
      }
    };
    function bitir() {
      bar.biten(N);
      balon.hidden = true;
      goster(''); poz('sevin');
      root.classList.add('bitti');
      for (const e of grup.children) e.classList.add('sevinc');
      kutla();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    later(sonraki, 300);
    return stop;
  }

  const rozet = () => '<span class="en-renk ev-rozet yk-rozet">' + resim(ORDEK, 'uzak') + resim(KAHVE + '-sevinc', '') + '</span>';
  return { oyna, rozet };
})();
