// Pamuk'un Yatak Odası (Ada 7 · Yatak Odası ve Banyo, 1. etap; the owner, 24.12.2026): a bedroom, seven things, Pamuk the white cat.
// Tanıtım: a word pressed (or the thing itself) moves the thing in its own way with Pamuk, the names come up. The bed: he jumps on it; the wardrobe opens, he sits
// among the clothes; the three small ones on the chest of drawers come forward and grow, the room goes dim: the toothbrush brushes his teeth, the brush his fur.
// Sınama: no buttons. At Başla ▶ the three on the chest change places, once; then only the English word is heard and the child presses the thing.
//   englishYatak.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// The bed, the wardrobe, its doors and its inside are layers cut out of the owner's room picture; the room itself is that picture made larger on all sides.
// Pamuk's pictures and look are Işıkları Yak's (odalar.css: .od-pamuk).
const englishYatak = (() => {
  const V = '?v=2', RESIM = n => 'assets/images/english/yatak/' + n + '.webp' + V, PAMUK = n => 'assets/images/english/odalar/pamuk-' + n + '.webp?v=1', KIYAFET = n => 'assets/images/english/koala/ikon-' + n + '.webp';
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Eşyalar yer değiştiriyor! Duyduğun eşyayı bul.', soyle: 'Eşyalar yer değiştiriyor! Duyduğun eşyayı bul.' };

  const SIFON = ['toothbrush', 'soap', 'brush'], KUCUK = [...SIFON, 'towel', 'ball'];      // SIFON: on the chest of drawers; they come forward
  const BOY = { ball: [373, 374], toothbrush: [150, 468], brush: [218, 456], soap: [376, 215], towel: [419, 707], pamuk: [570, 615] };
  // The two pictures, in the owner's pictures' px. oda: the larger room's box; x, ust, alt: what must be seen. bed, wardrobe: [left, top, right, bottom], kapi: the
  // doors' opening. A place: [middle x, foot y, scale]. yuva: the three places on the chest. one: how a thing stands forward: [the point it is held by, on its
  // picture; where that point goes; scale, turn]; Pamuk is then at hali, and the ball rolls to topYana
  const YER = {
    dik: { ad: 'dik', oda: [0, -320, 1125, 3020], x: [0, 1122], ust: 545, alt: 1745, bed: [0, 970, 396, 1590], wardrobe: [174, 602, 574, 1255], kapi: [208, 646, 527, 1043],
      yatakYer: [[0, 970], [396, 970], [396, 1312], [232, 1512], [232, 1590], [0, 1590]],
      olcek: { toothbrush: .42, brush: .42, soap: .34 }, yuva: [[672, 984], [775, 985], [878, 984]], towel: [1035, 1006, .37], ball: [590, 1450, .58], topYana: [285, 1680],
      one: { toothbrush: [[.2, .1], [505, 1312], 1.02, -62], brush: [[.5, .5], [724, 1400], 1, 0], soap: [[.5, 1], [905, 1640], .92, 0] },
      pamuk: { kose: [905, 1700, .5], bed: [205, 1198, .45], wardrobe: [447, 1036, .32], ball: [850, 1530, .52], towel: [900, 1500, .5], hali: [585, 1620, .8], son: [205, 1200, .56] } },
    yatay: { ad: 'yatay', oda: [-420, -300, 2840, 2045], x: [40, 1880], ust: 205, alt: 1085, bed: [60, 517, 671, 1021], wardrobe: [731, 217, 1115, 830], kapi: [764, 259, 1076, 630],
      yatakYer: [[60, 725], [350, 640], [350, 517], [671, 517], [671, 815], [481, 955], [481, 1021], [60, 1021]],
      olcek: { toothbrush: .42, brush: .42, soap: .35 }, yuva: [[1262, 577], [1368, 578], [1474, 577]], towel: [1764, 655, .45], ball: [900, 985, .5], topYana: [600, 1040],
      one: { toothbrush: [[.2, .1], [836, 772], .92, -62], brush: [[.5, .5], [1034, 838], .9, 0], soap: [[.5, 1], [1255, 1045], .86, 0] },
      pamuk: { kose: [1560, 1055, .45], bed: [440, 715, .42], wardrobe: [919, 621, .32], ball: [1140, 1015, .46], towel: [1640, 1010, .45], hali: [908, 1045, .74], son: [440, 718, .52] } }
  };

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]), N = KELIME.length;
    const img = (n, s = '') => '<img' + (s ? ' class="' + s + '"' : '') + ' src="' + RESIM(n) + '" alt="" draggable="false">';
    c.stage.innerHTML = '<div class="ev yo asama-' + asama + '" lang="tr"><div class="ev-sahne"><div class="ev-oda"></div>' +
      '<div class="yo-esya buyuk" data-k="wardrobe"><div class="yo-ic"><i class="yo-resim"></i></div></div>' +
      '<div class="yo-dolap" aria-hidden="true">' + img('dolap-ic') + ['dress', 'shirt'].map(k => '<span class="' + k + '"><img src="' + KIYAFET(k) + '" alt="" draggable="false"></span>').join('') + '</div>' +
      '<div class="yo-kapilar" aria-hidden="true">' + img('kapi-sol', 'sol') + img('kapi-sag', 'sag') + '</div>' +
      '<div class="yo-esya buyuk" data-k="bed"><div class="yo-ic"><i class="yo-resim"></i></div></div>' +
      KUCUK.map(k => '<div class="yo-esya kucuk" data-k="' + k + '"><div class="yo-ic">' + img(k) + '</div></div>').join('') + '<i class="yo-los" aria-hidden="true"></i>' +
      '<div class="od-pamuk yo-pamuk" role="img" aria-label="Pamuk"><i class="od-golge" aria-hidden="true"><img class="otur" src="' + PAMUK('otur-golge') + '" alt="" draggable="false"><img class="salla" src="' + PAMUK('salla-golge') + '" alt="" draggable="false"></i>' +
      '<div class="od-ic">' + ['otur', 'salla', 'kol', 'zipla'].map(p => '<img class="' + p + '" src="' + PAMUK(p) + '" alt="" draggable="false">').join('') + '</div></div>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye ya da eşyaya dokun.' : 'Duyduğun eşyaya dokun.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler"' + (asama === 2 ? ' aria-hidden="true"' : '') + '>' + KELIME.map((k, i) => (i === 4 ? '<i class="yo-satir"></i>' : '') + '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '"' + (asama === 2 ? ' tabindex="-1"' : '') + '>' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const sahne = $('.ev-sahne'), oda = $('.ev-oda'), alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla'), ad = $('.ev-ad'), pamuk = $('.yo-pamuk'), ic = $('.od-ic');
    const bar = englishUstBar.kur(root, N), dugme = {}, esya = {};
    for (const b of root.querySelectorAll('.ev-dugme')) dugme[b.dataset.k] = b;
    for (const e of root.querySelectorAll('.yo-esya')) esya[e.dataset.k] = e;
    bar.biten(0);

    /* ---------- the room ---------- */
    let geo = null, tur = '', isim = '', spot = '', one = '', sira = [...SIFON];      // one: the thing that stands forward; sira: who is where on the chest
    const KUTU = {};                                                                  // each thing's box in the picture: [left, top, width, height]
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const M = YER[W / H < .8 ? 'dik' : 'yatay'], alcak = H < 480, iki = W < 700;
      const bh = Math.round(Math.max(alcak ? 44 : 48, Math.min(H * .07, 62)));
      root.classList.toggle('iki', iki);
      for (const [k, v] of Object.entries({ bh: bh + 'px', gap: (W < 420 ? 7 : 10) + 'px', yazi: Math.min(bh * .46, iki ? W * .0575 : W * .0235, 27).toFixed(1) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const G = alt.offsetHeight, ub = $('.ub').offsetTop + 42, bas = $('.ev-baslik');
      if (tur !== M.ad) {
        tur = M.ad; root.dataset.tur = tur; oda.style.backgroundImage = 'url("' + RESIM('oda-' + tur) + '")';
        for (const k of ['bed', 'wardrobe']) esya[k].querySelector('i').style.backgroundImage = 'url("' + RESIM(k + '-' + tur) + '")';
      }
      // all of what must be seen between the heading and the buttons, the window full of the room; what height is left is shared out.
      // The sınama has no buttons: the room comes down into half of their place
      const ust = alcak ? ub - 34 : bas.offsetTop + bas.offsetHeight, dip = H - (asama === 2 ? G * .5 : G), [ol, ot, ow, oh] = M.oda, boy = M.alt - M.ust;
      const s = Math.max(Math.min(W / (M.x[1] - M.x[0]), (dip - ust) / boy), W / ow, H / oh), kis = (v, a, b) => Math.max(a, Math.min(b, v));
      const ox = kis(W / 2 - (M.x[0] + M.x[1]) / 2 * s, W - (ol + ow) * s, -ol * s), oy = kis(dip - M.alt * s - Math.max(0, dip - ust - boy * s) * .3, H - (ot + oh) * s, -ot * s);
      geo = { W, H, M, G, ub, alcak, s, ox, oy };
      kutu(oda, ox + ol * s, oy + ot * s, ow * s, oh * s);
      const cer = (e, [l, t, r, b]) => kutu(e, ox + l * s, oy + t * s, (r - l) * s, (b - t) * s);
      for (const k of ['bed', 'wardrobe']) { const [l, t, r, b] = M[k]; KUTU[k] = [l, t, r - l, b - t]; cer(esya[k], M[k]); }
      cer($('.yo-dolap'), M.kapi); cer($('.yo-kapilar'), M.kapi);
      $('.yo-kapilar').style.perspective = (M.kapi[2] - M.kapi[0]) * s * 4 + 'px';
      koy('towel', M.towel); koy('ball', one ? [...M.topYana, M.ball[2]] : M.ball);
      SIFON.forEach(k => { const i = sira.indexOf(k); koy(k, [...M.yuva[i], M.olcek[k]]); esya[k].dataset.yer = i; });
      if (one) onde(one);
      root.style.setProperty('--ev-ad', Math.max(alcak ? 26 : 32, Math.min(W * .095, H * .075, 54)) + 'px');
      if (spot) koyPamuk();
      if (isim) adYeri();
    }
    // a thing on its foot
    function koy(k, [x, y, q]) {
      const [w, h] = BOY[k], { s, ox, oy } = geo;
      KUTU[k] = [x - w * q / 2, y - h * q, w * q, h * q];
      kutu(esya[k], ox + KUTU[k][0] * s, oy + KUTU[k][1] * s, w * q * s, h * q * s);
    }
    // forward: the thing keeps its place, only its transform changes, so it goes back by itself
    function onde(k) {
      const { M, s } = geo, [[a, b], [x, y], q, don] = M.one[k], [l, t, w, h] = KUTU[k], e = esya[k];
      e.style.transformOrigin = a * 100 + '% ' + b * 100 + '%';
      e.style.transform = 'translate(' + (x - l - a * w) * s + 'px,' + (y - t - b * h) * s + 'px) rotate(' + don + 'deg) scale(' + q / M.olcek[k] + ')';
    }
    function koyPamuk() {
      const { M, s, ox, oy } = geo, [x, y, q] = M.pamuk[spot], [w, h] = BOY.pamuk;
      kutu(pamuk, ox + (x - w * q / 2) * s, oy + (y - h * q) * s, w * q * s, h * q * s);
      pamuk.dataset.kat = spot === 'wardrobe' ? 'dolap' : spot === 'hali' ? 'onde' : 'on';
      pamuk.dataset.spot = spot;
    }
    function gel(nereye, poz) {
      spot = nereye; koyPamuk();
      pamuk.dataset.poz = poz; pamuk.classList.add('var');
      ic.getAnimations().filter(a => !a.animationName).forEach(a => a.cancel());
      ic.animate([{ transform: 'scale(.3,.05)', opacity: 0 }, { transform: 'scale(.94,1.1)', opacity: 1, offset: .55 }, { transform: 'scale(1.05,.95)', offset: .78 }, { transform: 'none' }], { duration: 440, easing: 'ease-out' });
      $('.od-golge').animate([{ opacity: 0 }, { opacity: 0, offset: .4 }, {}], { duration: 440, easing: 'ease-out' });
    }
    // Pamuk jumps n times; on the bed it springs with him
    let ziplama = 0;
    function zipla(n, son = 'salla') {
      if (!n) { pamuk.dataset.poz = son; return; }
      cue('hop', { gain: .3 });
      pamuk.dataset.poz = 'zipla';
      ic.animate([{ transform: 'scale(1.06,.9)' }, { transform: 'translateY(-26%) scale(.97,1.04)', offset: .45, easing: 'ease-in' }, { transform: 'scale(1.06,.92)', offset: .92 }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.2,.6,.4,1)' });
      if (spot === 'bed' || spot === 'son') oynat('bed', [{ transform: 'none' }, { transform: 'scale(1.004,1.03)', offset: .25 }, { transform: 'none', offset: .6 }, { transform: 'none' }], 560);
      ziplama = later(() => zipla(n - 1, son), 580);
    }
    const zip = n => ziplama = later(() => zipla(n), 420);

    // small bubbles that rise from a thing and are gone (cik: how high, of the usual)
    function kopuk(k, n, [a, b], en, cik = 1) {
      const r = esya[k].querySelector('img').getBoundingClientRect(), R = root.getBoundingClientRect(), boy = Math.min(geo.W, geo.H) * .03;
      for (let i = 0; i < n; i++) {
        const e = document.createElement('i'), q = boy * (.5 + Math.random() * .9), sag = (Math.random() - .5) * boy * 3;
        e.className = 'yo-kopuk'; kutu(e, r.left - R.left + r.width * (a + (Math.random() - .5) * en) - q / 2, r.top - R.top + r.height * b - q / 2, q, q);
        sahne.appendChild(e);
        e.animate([{ transform: 'scale(.2)', opacity: 0 }, { transform: 'translate(' + sag * .3 + 'px,' + -boy * cik + 'px)', opacity: .95, offset: .25 }, { transform: 'translate(' + sag + 'px,' + -boy * (4 + Math.random() * 3) * cik + 'px) scale(1.15)', opacity: 0 }],
          { duration: 1300 + Math.random() * 700, delay: i * 90, easing: 'ease-out', fill: 'both' }).onfinish = () => e.remove();
      }
    }
    // each thing's own move; it ends where it began
    const icte = k => esya[k].querySelector('.yo-ic');
    const oynat = (k, kare, ms, o = {}) => icte(k).animate(kare, { duration: ms, easing: 'ease-in-out', ...o });
    let hareketler = [];
    const sonra = (fn, ms) => hareketler.push(later(fn, ms));
    const HAREKET = {
      bed() { },                                     // Pamuk's jumps move it
      wardrobe() { cue('whoosh', { gain: .3 }); root.classList.add('acildi'); sonra(() => root.classList.remove('acildi'), 2500); },
      ball() {
        oynat('ball', [{ transform: 'none', easing: 'ease-out' }, { transform: 'translateY(-62%) rotate(50deg)', offset: .2, easing: 'ease-in' }, { transform: 'scale(1.08,.9) rotate(100deg)', offset: .4, easing: 'ease-out' }, { transform: 'translateY(-34%) rotate(170deg)', offset: .56, easing: 'ease-in' },
          { transform: 'scale(1.05,.94) rotate(240deg)', offset: .73, easing: 'ease-out' }, { transform: 'translateY(-12%) rotate(300deg)', offset: .85, easing: 'ease-in' }, { transform: 'rotate(360deg)' }], 1500, { easing: 'linear' });
        for (const ms of [600, 1090, 1480]) sonra(() => cue('hop', { gain: .22 }), ms);
      },
      towel: () => oynat('towel', [0, 13, -11, 8, -6, 3, 0].map(d => ({ transform: 'rotate(' + d + 'deg)' })), 1900),
      toothbrush() {
        sonra(() => oynat('toothbrush', [0, 7, -6, 7, -6, 7, -6, 5, 0].map(d => ({ transform: 'translateY(' + d + '%)' })), 1500), 520);
        sonra(() => kopuk('toothbrush', 7, [.12, .42], .3, .12), 800);
      },
      brush: () => sonra(() => oynat('brush', [{ transform: 'none' }, { transform: 'translate(-22%,-20%) rotate(-8deg)', offset: .14 }, { transform: 'translate(16%,22%) rotate(10deg)', offset: .4 }, { transform: 'translate(-22%,-20%) rotate(-8deg)', offset: .56 },
        { transform: 'translate(16%,22%) rotate(10deg)', offset: .84 }, { transform: 'none' }], 1800), 480),
      soap() {
        sonra(() => { oynat('soap', [0, -8, 7, -5, 3, 0].map(d => ({ transform: 'rotate(' + d + 'deg)' })), 1300); cue('pop', { gain: .25 }); }, 480);
        sonra(() => kopuk('soap', 12, [.5, .3], .8), 620);
      }
    };
    function birak() {
      hareketler.forEach(clearTimeout); hareketler = []; clearTimeout(ziplama);
      root.classList.remove('acildi', 'one-geldi');
      for (const e of root.querySelectorAll('.yo-kopuk')) e.remove();
      for (const k of KELIME) { esya[k].classList.remove('secili', 'one'); esya[k].style.transform = ''; icte(k).getAnimations().filter(a => !a.animationName).forEach(a => a.cancel()); }
      if (one) { const e = esya[one]; e.classList.add('donuyor'); later(() => e.classList.remove('donuyor'), 480); one = ''; }
      if (geo) koy('ball', geo.M.ball);
    }
    function goster(k) {
      birak(); void esya[k].offsetWidth; esya[k].classList.add('secili');
      if (SIFON.includes(k)) { one = k; esya[k].classList.remove('donuyor'); esya[k].classList.add('one'); root.classList.add('one-geldi'); cue('whoosh', { gain: .25 }); koy('ball', [...geo.M.topYana, geo.M.ball[2]]); onde(k); }
      HAREKET[k]();
    }
    // Pamuk to a thing, and what he does there
    function yanina(k) {
      const on = SIFON.includes(k);
      gel(on ? 'hali' : k, k === 'bed' ? 'zipla' : k === 'towel' || k === 'ball' ? 'salla' : 'otur');
      if (k === 'bed') zip(3); else if (k === 'ball') zip(2);
    }

    // the names, over the thing and over Pamuk's ears (on the bed: over his jump)
    function adYeri() {
      const { M, W, H, G, s, ox, oy, ub, alcak } = geo, [x, y, w] = KUTU[isim], bas = $('.ev-baslik'), bb = alcak || (isim === 'wardrobe' && tur === 'yatay') ? ub : bas.offsetTop + bas.offsetHeight;
      const aw = ad.offsetWidth, ah = ad.offsetHeight, on = SIFON.includes(isim), [px, py, q] = M.pamuk[on ? 'hali' : isim], pu = py - BOY.pamuk[1] * q * .97;
      let ax = on ? px : x + w / 2, ay = on ? pu : y;
      if (isim === 'bed') ay = Math.min(ay, pu - BOY.pamuk[1] * q * .28);
      else if (!on && isim !== 'wardrobe' && Math.abs(px - ax) * s < (aw + BOY.pamuk[0] * q * s) / 2 && ay > pu) ay = pu;
      if (isim === 'ball') ay = Math.min(ay - BOY.ball[1] * M.ball[2] * .62, pu - BOY.pamuk[1] * q * .28);
      // a low window: the wardrobe goes up under the bar, so its name is on the wall beside its open door
      if (alcak && isim === 'wardrobe') ax = x - 70 - aw / 2 / s;
      ad.style.left = Math.max(8, Math.min(W - aw - 8, ox + ax * s - aw / 2)) + 'px';
      ad.style.top = Math.max(bb + 4, Math.min(H - G - ah - 4, oy + ay * s - ah - 4)) + 'px';
    }
    const yazma = () => { isim = ''; ad.classList.remove('var'); root.classList.remove('adli', 'dolapta'); };
    function yaz(k) {
      yazma(); isim = k;
      ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k];
      root.classList.add('adli'); root.classList.toggle('dolapta', k === 'wardrobe'); adYeri(); void ad.offsetWidth; ad.classList.add('var');
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    gel('kose', 'otur');
    // the thing under a press: a small one first (at least 52 px to press; of two, the nearer), then the bed, then the wardrobe
    function neresi(e) {
      const { M, s, ox, oy } = geo, r = root.getBoundingClientRect(), x = (e.clientX - r.left - ox) / s, y = (e.clientY - r.top - oy) / s;
      if (one) { const b = esya[one].getBoundingClientRect(); if (e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom) return one; }
      const icinde = (k, en = 0) => { const [a, b, w, h] = KUTU[k], px = Math.max(8, en - w * s) / 2 / s, py = Math.max(8, en - h * s) / 2 / s; return x > a - px && x < a + w + px && y > b - py && y < b + h + py; };
      const uzak = k => { const [a, b, w, h] = KUTU[k]; return Math.hypot(Math.max(a - x, 0, x - a - w), Math.max(b - y, 0, y - b - h)) * 9 + Math.hypot((x - a - w / 2) / w, (y - b - h / 2) / h); };
      const yakin = KUCUK.filter(k => icinde(k, 52)).sort((a, b) => uzak(a) - uzak(b))[0];
      if (yakin) return yakin;
      let yatakta = false; const p = M.yatakYer;
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) yatakta = !yatakta;
      return yatakta ? 'bed' : icinde('wardrobe') ? 'wardrobe' : '';
    }
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      let no = 0;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = k => {
        const bu = ++no;
        cue('tap'); sus();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        pamuk.classList.remove('var');
        goster(k); yaz(k);
        later(() => { if (bu === no) yanina(k); }, k === 'wardrobe' ? 260 : 160);
        later(() => { if (bu === no) say(k); }, 260);
        // what came forward goes back to its place, Pamuk to his corner
        later(() => { if (bu !== no || !one) return; birak(); yazma(); pamuk.classList.remove('var'); later(() => { if (bu === no) gel('kose', 'otur'); }, 200); }, 3300);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, 2400);
      };
      for (const k of KELIME) dugme[k].onclick = () => sec(k);
      sahne.onclick = e => { const k = neresi(e); if (k) sec(k); };
      return stop;
    }

    /* ---------- 2: find it ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(KELIME);
    let soru = -1, yanlis = 0, kilit = true;
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    function tasin(yeni) {
      sira = yeni;
      cue('whoosh', { gain: .4 });
      root.classList.add('tasiniyor');
      yerlestir();
      later(() => root.classList.remove('tasiniyor'), 900);
    }
    function karistir() { let y; do y = mix(SIFON); while (y.join() === SIFON.join()); tasin(y); }
    function sonraki() {
      const k = sorular[++soru];
      bar.soru(Math.min(soru, N - 1));
      if (soru === N) $('.ev-baslik p').textContent = 'Bir kez daha bakalım.';
      yanlis = 0;
      later(() => { kilit = false; root.dataset.soru = k; say(k); }, 350);
    }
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
        esya[k].classList.remove('ipucu');
        pamuk.classList.remove('var');
        goster(k); yaz(k);
        later(() => yanina(k), k === 'wardrobe' ? 280 : 180);
        later(() => say(k), 450);
        later(() => {
          yazma(); birak(); pamuk.classList.remove('var');
          later(() => gel('kose', 'otur'), 200);
          later(soru === sorular.length - 1 ? bitir : sonraki, 550);
        }, 3000);
      } else {
        cue('wrong');
        yanlis++;
        yanlisYaz(k);
        oynat(k, [0, -5, 5, -4, 4, -2, 0].map(d => ({ transform: 'translateX(' + d + 'px)' })), 420);
        later(() => say(k), 350);
        later(() => {
          yazma();
          if (yanlis >= 2) esya[dogru].classList.add('ipucu');
          later(() => { kilit = false; root.dataset.soru = dogru; say(dogru); }, 450);
        }, 1700);
      }
    };
    // a wrong press: the thing stays in its place, so its name is over it there
    function yanlisYaz(k) {
      yaz(k);
      const { W, s, ox, oy, ub, alcak } = geo, [x, y, w] = KUTU[k], bas = $('.ev-baslik'), aw = ad.offsetWidth, bb = alcak || (k === 'wardrobe' && tur === 'yatay') ? ub : bas.offsetTop + bas.offsetHeight;
      ad.style.left = Math.max(8, Math.min(W - aw - 8, ox + (x + w / 2) * s - aw / 2)) + 'px';
      ad.style.top = Math.max(bb + 4, oy + y * s - ad.offsetHeight - 4) + 'px';
    }
    function bitir() {
      bar.biten(N);
      root.classList.add('bitti');
      tasin([...SIFON]);
      kutla();
      gel('son', 'zipla');
      later(() => zipla(4), 480);
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { later(karistir, 350); later(sonraki, 1400); } });
    return stop;
  }

  const rozet = () => '<span class="en-renk yo-rozet">' + ['bed-yatay', 'ball'].map(n => '<img class="' + n + '" src="' + RESIM(n) + '" alt="" draggable="false">').join('') + '</span>';
  return { oyna, rozet };
})();
