// Oturma Odası (Ada 7 · Oturma Odası, 1. etap; the owner, 24.12.2026: ingilizceoyunlar.md › OY-A7-OTURMA): sofa, TV, lamp, door, window, key.
// One living room (upright on a phone, wide on a tablet). A word's thing does what it is for: the lamp and the TV come on, the door opens, the curtains are
// drawn, the sofa springs, the key jingles. The rest of the room gets darker, that thing stays bright.
// - asama 1 (tanıtım): six word buttons, or a press on the thing itself; its names come up, the word is said. What was opened stays open, so the room wakes up
//   little by little; when all six are tried it is seen whole and bright, and Atla » is Next Stage ▶.
// - asama 2 (sınama): a card and Başla ▶, then 6 questions in a mixed order: a thing does its move, the child finds its written word; the word is not said by
//   itself, 🔊 says it. Right: the move once more, the names, the word. Wrong: the button shakes, ITS thing answers and says its own name, then the asked one
//   moves again; after two wrong the right button glows. A word missed at its first try is asked once more at the end (not saved). Then Pamuk on the rug.
// No camera: all the things stay where they are and one of them moves (.claude/skills/oyun-sahnesi).
// The look (buttons, names, heading) is evde.css's; oturma.css has only this game's own.
//   englishOturma.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
//   englishOturma.rozet(): the etap's picture on the path (HTML)
const englishOturma = (() => {
  const V = '.webp?v=1', RESIM = n => 'assets/images/english/oturma/' + n + V, PAMUK = n => 'assets/images/english/odalar/pamuk-' + n + V;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Hangi eşya canlandı? Adını bul.', soyle: 'Hangi eşya canlandı? Adını bul.' };

  // the things, the farther one first (the sofa stands before the door). w, h: the picture; iki: it has a second picture, on or open (<name>-acik), laid
  // exactly over the first; ses: its sound
  const ESYA = {
    window: { ad: 'pencere', w: 640, h: 652, iki: true, ses: 'birds' },
    TV: { ad: 'televizyon', iki: true, ses: 'tv' },
    door: { ad: 'kapı', w: 442, h: 790, iki: true, ses: 'door' },
    lamp: { ad: 'lamba', w: 171, h: 377, iki: true, ses: 'switch' },
    sofa: { ad: 'koltuk', w: 862, h: 636, ses: 'spring' },
    key: { ad: 'anahtar', w: 298, h: 109, ses: 'keys' }
  };
  const SIRA = Object.keys(ESYA);
  // the two rooms, in the picture's pixels. x, ust, alt: what must be seen; yer: a thing's [middle, bottom, scale] (TV: its box, drawn on the side wall: a
  // picture for each room); isim: its names' middle (alcak: in a low window); hale: the lamp's shade [x, y, radius]; isin: the sunbeam's four corners; son: Pamuk at the end [x, y, height]
  const YER = {
    dik: { ad: 'dik', w: 1125, h: 2000, x: [0, 1125], ust: 400, alt: 1440, tv: [952, 692, 160, 248],
      yer: { window: [690, 807, .48], door: [347, 1178, .68], lamp: [752, 1190, .95], sofa: [214, 1412, .4757], key: [930, 1149, .52] },
      isim: { window: [690, 440], TV: [1000, 630], door: [330, 588], lamp: [718, 770], sofa: [260, 1050], key: [930, 1035] },
      hale: [752, 896, 330], isin: [[585, 590], [795, 590], [800, 1420], [440, 1420]], son: [640, 1440, 300] },
    yatay: { ad: 'yatay', w: 2000, h: 1125, x: [95, 1905], ust: 175, alt: 985, tv: [1708, 310, 186, 222],
      yer: { window: [915, 542, .52], door: [442, 754, .6], lamp: [1200, 790, 1], sofa: [330, 968, .522], key: [1430, 700, .5] },
      isim: { window: [915, 610], TV: [1790, 575], door: [442, 225], lamp: [1310, 360], sofa: [330, 580], key: [1430, 585] },
      alcak: { door: [20, 440] },      // a phone on its side: left of the door
      hale: [1200, 480, 330], isin: [[815, 280], [1015, 280], [1090, 980], [690, 980]], son: [990, 985, 290] }
  };
  const EN_AZ = 52;                                 // a finger's place, px: the key, the lamp's pole
  const P = { w: 570, h: 615, boy: 601 };           // Pamuk's canvas (odalar.js)

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]), N = KELIME.length;
    const resim = (k, i) => '<img class="' + i + '" alt="" draggable="false"' + (k === 'TV' ? '' : ' src="' + RESIM(k + (i === 'acik' ? '-acik' : '')) + '"') + '>';
    c.stage.innerHTML = '<div class="ev ot asama-' + asama + '" lang="tr"><div class="ev-sahne">' + englishSahne.zemin() + '<div class="ev-oda"></div><i class="ot-los" aria-hidden="true"></i>' +
      '<i class="ot-isin" aria-hidden="true"><b></b></i><i class="ot-hale" aria-hidden="true"></i>' +
      SIRA.map(k => '<div class="ot-esya" data-k="' + k + '" role="img" aria-label="' + ESYA[k].ad + '">' + (k === 'sofa' ? '<img class="golge" src="' + RESIM('sofa-golge') + '" alt="" draggable="false">' : k === 'lamp' || k === 'key' ? '<i class="ot-golge"></i>' : '') +
        '<div class="ot-ic">' + resim(k, 'kapali') + (ESYA[k].iki ? resim(k, 'acik') : '') + (k === 'key' ? '<span class="ot-piril"><b>✦</b><b>✦</b><b>✦</b></span>' : '') + '</div></div>').join('') +
      '<div class="ot-pamuk" role="img" aria-label="Pamuk"><img class="golge" src="' + PAMUK('otur-golge') + '" alt="" draggable="false"><div class="ot-pic">' + ['otur', 'salla', 'kol', 'zipla'].map(p => '<img class="' + p + '" src="' + PAMUK(p) + '" alt="" draggable="false">').join('') + '</div></div>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye ya da eşyaya dokun.' : 'Hangi eşya canlandı? Adını bul.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    ['#fbf2e0', '#d9a06a', '#c98f5b'].forEach((r, i) => root.style.setProperty('--ev-' + ['tavan', 'yer', 'yer2'][i], r));
    const sahne = $('.ev-sahne'), alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla'), ad = $('.ev-ad'), pamuk = $('.ot-pamuk'), bar = englishUstBar.kur(root, N);
    const dugme = {}, esya = {};
    for (const b of root.querySelectorAll('.ev-dugme')) dugme[b.dataset.k] = b;
    for (const e of root.querySelectorAll('.ot-esya')) esya[e.dataset.k] = e;
    bar.biten(0);

    /* ---------- the room ---------- */
    let geo = null, tur = '', isim = '';
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, kol = dik ? 3 : N, gap = W < 420 ? 8 : 10;
      const bw = Math.floor(Math.min((Math.min(W, dik ? 560 : 1000) - 24 - (kol - 1) * gap) / kol, 150)), bh = Math.round(Math.max(44, Math.min(H * .07, 62)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.round(Math.min(bh * .46, bw * .2, 27)) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const M = YER[dik ? 'dik' : 'yatay'], G = alt.offsetHeight, ub = $('.ub').offsetTop + 42;
      if (tur !== M.ad) {
        tur = M.ad;
        for (const e of [$('.ev-oda'), $('.ev-zemin')]) e.style.setProperty('background', 'url("' + RESIM('oda-' + tur) + '") 0 0 / 100% 100% no-repeat', 'important');      // evde.css has no floor on a wide window
        esya.TV.querySelector('.kapali').src = RESIM('tv-' + tur); esya.TV.querySelector('.acik').src = RESIM('tv-' + tur + '-acik');
      }
      const bas = H < 480 ? ub : $('.ev-baslik').offsetTop + $('.ev-baslik').offsetHeight;
      geo = { W, H, M, G, ub, ...englishSahne.yer(M, W, H, G, bas) };
      // the window stays under the heading when there is room for it
      geo.oy = Math.max(geo.oy, Math.min(bas + 8 - M.ust * geo.s, H - G - M.alt * geo.s));
      // a phone on its side: the whole room between the bar and the buttons, a little smaller
      if (geo.oy + M.ust * geo.s < ub + 4) { const q = (H - G - ub - 6) / (M.alt - M.ust); if (q < geo.s) Object.assign(geo, { s: q, sw: M.w * q, sh: M.h * q, dar: M.w * q < W - 1, ox: (W - M.w * q) / 2, oy: ub + 4 - M.ust * q }); }
      const { s, ox, oy, sw, sh, dar } = geo, X = x => ox + x * s, Y = y => oy + y * s;
      kutu($('.ev-oda'), ox, oy, sw, sh); kutu($('.ev-zemin'), ox, oy + sh - 3, sw, sh);
      sahne.classList.toggle('dar', dar); sahne.classList.toggle('yatay', !dik);
      for (const k of SIRA) {
        const E = ESYA[k];
        if (k === 'TV') { const [x, y, w, h] = M.tv; kutu(esya.TV, X(x), Y(y), w * s, h * s); continue; }
        const [x, y, b] = M.yer[k];
        kutu(esya[k], X(x - E.w * b / 2), Y(y - E.h * b), E.w * b * s, E.h * b * s);
      }
      { const [x, y, r] = M.hale; kutu($('.ot-hale'), X(x - r), Y(y - r), r * 2 * s, r * 2 * s); }
      { const x = M.isin.map(q => q[0]), y = M.isin.map(q => q[1]), l = Math.min(...x), t = Math.min(...y), w = Math.max(...x) - l, h = Math.max(...y) - t;
        kutu($('.ot-isin'), X(l), Y(t), w * s, h * s);
        $('.ot-isin b').style.clipPath = 'polygon(' + M.isin.map(q => ((q[0] - l) / w * 100).toFixed(1) + '% ' + ((q[1] - t) / h * 100).toFixed(1) + '%').join(',') + ')'; }
      { const [x, y, h] = M.son, q = h * s / P.boy; kutu(pamuk, X(x) - P.w * q / 2, Y(y) - P.h * q, P.w * q, P.h * q); }
      root.style.setProperty('--ev-ad', Math.max(34, Math.min(W * .1, H * .085, 58)) + 'px');
      if (isim) adYeri();
    }
    // the names: by their thing, inside the window, under the heading and over the buttons
    function adYeri() {
      const { M, W, H, G, s, ox, oy, ub } = geo, [x, y] = (H < 480 && M.alcak?.[isim]) || M.isim[isim], b = $('.ev-baslik').getBoundingClientRect(), a = root.getBoundingClientRect(), w = ad.offsetWidth, h = ad.offsetHeight;
      const l = Math.max(10, Math.min(W - w - 10, ox + x * s - w / 2)), yanda = l > b.right - a.left + 6 || l + w < b.left - a.left - 6;
      ad.style.left = l + 'px';
      ad.style.top = Math.min(H - G - h - 2, Math.max((yanda ? ub : b.bottom - a.top) + 4, oy + y * s - h / 2)) + 'px';
    }
    const yazma = () => { isim = ''; ad.classList.remove('var'); };
    function yaz(k) {
      yazma(); isim = k;
      ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k];
      adYeri(); void ad.offsetWidth; ad.classList.add('var');
    }
    // a thing's move from its start: it closes at once if it was open, then opens; canli: the one that moves now
    let no = 0;
    const dur = () => { no++; delete root.dataset.canli; for (const k of SIRA) esya[k].classList.remove('canli'); };
    const kapat = (...liste) => { for (const k of liste.length ? liste : SIRA) { esya[k].classList.remove('acildi'); root.classList.remove('var-' + k); } };
    function goster(k) {
      dur();
      const bu = no, e = esya[k], vardi = e.classList.contains('acildi');
      root.dataset.canli = k;
      if (ESYA[k].iki) kapat(k);
      void e.offsetWidth;
      e.classList.add('canli');
      later(() => { if (bu !== no) return; cue(ESYA[k].ses, { gain: .8 }); if (ESYA[k].iki) { e.classList.add('acildi'); root.classList.add('var-' + k); } }, vardi ? 380 : 180);
    }
    // the thing under a press, the nearest first; a small one has a finger's place round it
    function neresi(e) {
      for (const k of [...SIRA].reverse()) {
        const r = esya[k].getBoundingClientRect(), px = Math.max(0, (EN_AZ - r.width) / 2), py = Math.max(0, (EN_AZ - r.height) / 2);
        if (e.clientX >= r.left - px && e.clientX <= r.right + px && e.clientY >= r.top - py && e.clientY <= r.bottom + py) return k;
      }
      return '';
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = k => {
        cue('tap'); sus();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        goster(k); yaz(k);
        const bu = no;
        later(() => { if (bu === no) say(k); }, 650);      // its own sound first, then the word
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        // the last one: a little later the whole room, awake and bright
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); if (bu === no) { dur(); yazma(); dugme[k].classList.remove('secili'); } }, 2600);
      };
      for (const k of KELIME) dugme[k].onclick = () => sec(k);
      sahne.onclick = e => { const k = neresi(e); if (k && dugme[k]) sec(k); };
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(KELIME);
    let soru = -1, yanlis = 0, kilit = true;
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    const sor = () => { goster(sorular[soru]); later(() => { kilit = false; root.dataset.soru = sorular[soru]; }, 400); };
    function sonraki() {
      soru++;
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu');
      bar.soru(Math.min(soru, N - 1));
      if (soru === N) $('.ev-baslik p').textContent = 'Bir kez daha bakalım.';
      yanlis = 0;
      dur(); kapat(); yazma();
      later(sor, 450);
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
        b.classList.remove('ipucu');
        b.classList.add('dogru');
        later(() => { goster(k); yaz(k); }, 250);
        later(() => say(k), 950);
        later(soru === sorular.length - 1 ? bitir : sonraki, 2900);
      } else {
        cue('wrong');
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => { kapat(dogru); goster(k); yaz(k); }, 250);
        later(() => say(k), 900);
        later(() => {
          b.classList.remove('yanlis'); dur(); kapat(k); yazma();
          if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
          later(sor, 350);
        }, 2300);
      }
    };
    function bitir() {
      dur(); yazma();
      bar.biten(N);
      root.classList.add('bitti');
      for (const k of SIRA) if (ESYA[k].iki) { esya[k].classList.add('acildi'); root.classList.add('var-' + k); }
      pamuk.classList.add('var');
      pamuk.dataset.poz = 'zipla';
      kutla();
      // Pamuk jumps on the rug three times, then sits and waves
      const zip = n => {
        if (!n) { pamuk.dataset.poz = 'salla'; return; }
        cue('hop', { gain: .3 });
        $('.ot-pic').animate([{ transform: 'scale(1.06,.9)' }, { transform: 'translateY(-30%) scale(.97,1.04)', offset: .45, easing: 'ease-in' }, { transform: 'scale(1.06,.92)', offset: .92 }, { transform: 'none' }], { duration: 640, easing: 'cubic-bezier(.2,.6,.4,1)' });
        later(() => zip(n - 1), 660);
      };
      later(() => zip(3), 400);
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => later(sonraki, 300) });
    return stop;
  }

  const rozet = () => '<span class="en-renk ot-rozet"><img src="' + RESIM('sofa') + '" alt="" draggable="false"></span>';
  return { oyna, rozet };
})();
