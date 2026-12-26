// Pamuk'un Mutfak Bulmacası (Ada 7 · Mutfak, 1. etap; the owner, 24.12.2026): a kitchen, eight things, Pamuk the white cat.
// Tanıtım: a word pressed (or the thing itself) moves the thing in its own way, Pamuk comes to it, the names come up. The fridge opens.
// Sınama: no buttons. At Başla ▶ the five small things change places, once; then only the English word is heard and the child presses the thing.
// Right: the thing moves, Pamuk comes and waves. Wrong: that thing shakes and says its own name. While a question waits, Pamuk sits in the corner.
//   englishMutfak.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// Pamuk's pictures and look are Işıkları Yak's (odalar.css: .od-pamuk).
const englishMutfak = (() => {
  const V = '?v=1', RESIM = n => 'assets/images/english/mutfak/' + n + '.webp' + V, PAMUK = n => 'assets/images/english/odalar/pamuk-' + n + '.webp?v=1';
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Eşyalar yer değiştiriyor! Duyduğun eşyayı bul.', soyle: 'Eşyalar yer değiştiriyor! Duyduğun eşyayı bul.' };

  const BUYUK = ['fridge', 'table', 'chair'], KUCUK = ['plate', 'cup', 'glass', 'spoon', 'fork'];
  // the pictures' sizes; -dik: a spoon or a fork standing in the basket, else it lies
  const BOY = { fridge: [449, 964], table: [874, 619], chair: [417, 776], plate: [479, 190], cup: [374, 325], glass: [269, 378], spoon: [508, 158], fork: [516, 162],
    'spoon-dik': [142, 540], 'fork-dik': [115, 539], basket: [440, 320], napkin: [543, 224], pamuk: [570, 615] };
  const DOSYA = { plate: 'plate-yatik', spoon: 'spoon-yatik', fork: 'fork-yatik', 'spoon-dik': 'spoon', 'fork-dik': 'fork', napkin: 'napkin-yatik' };
  // the open fridge: 755 x 1012, its body on the closed one's (left edges together, the feet on one line)
  const ACIK = { sol: 0, ust: -41 / 964, en: 755 / 449, boy: 1012 / 964 };
  // The two pictures. x, ust, alt: what must be seen (ustAlcak: in a low window). A place: [middle x, foot y, scale]. masa: the small things in the tanıtım.
  // yuva: their places in the sınama; Pamuk's place beside each: [x, foot y, scale, turned round]; arka: it stands behind the table
  const YER = {
    dik: { ad: 'dik', w: 1125, h: 2560, x: [50, 1115], ust: 500, ustAlcak: 700, alt: 1945,
      fridge: [215, 1332, .62], chair: [955, 1690, .72], table: [520, 1750, .8], basket: [560, 1925, .55], napkin: [395, 1352, .34],
      olcek: { plate: .42, cup: .4, glass: .42, spoon: .4, fork: .4, 'spoon-dik': .5, 'fork-dik': .5 },
      masa: { cup: [330, 1296], plate: [520, 1318], glass: [735, 1292], spoon: [385, 1350], fork: [650, 1350] },
      yuva: { solTezgah: [458, 1026], sagTezgah: [1015, 1030], sandalye: [962, 1440], masa: [745, 1312], pecete: [548, 1349], sepet: [560, 1872] },
      pamuk: { kose: [225, 1920, .54], fridge: [175, 1425, .46, true], table: [300, 1905, .56, true], chair: [962, 1446, .44], chairDolu: [905, 1905, .5],
        cup: [525, 1384, .5], plate: [605, 1384, .5], glass: [545, 1384, .5, true], spoon: [525, 1384, .5], fork: [535, 1384, .5, true],
        solTezgah: [605, 1046, .34], sagTezgah: [868, 1046, .34, true], sandalye: [905, 1905, .5], masaYuva: [555, 1384, .5, true], pecete: [455, 1384, .5, true], sepet: [785, 1935, .54], son: [560, 1935, .82] } },
    yatay: { ad: 'yatay', w: 2000, h: 1840, x: [330, 1760], ust: 225, ustAlcak: 385, alt: 1262,
      fridge: [545, 885, .53], chair: [1500, 1105, .62], table: [1050, 1140, .7], basket: [1290, 1250, .46], napkin: [935, 782, .31],
      olcek: { plate: .36, cup: .33, glass: .34, spoon: .34, fork: .34, 'spoon-dik': .42, 'fork-dik': .42 },
      masa: { cup: [870, 738], plate: [1050, 755], glass: [1235, 734], spoon: [922, 784], fork: [1178, 784] },
      yuva: { solTezgah: [758, 641], sagTezgah: [1338, 641], sandalye: [1503, 890], masa: [1240, 750], pecete: [1068, 779], sepet: [1290, 1207] },
      pamuk: { kose: [630, 1200, .46], fridge: [690, 1010, .42], table: [700, 1215, .46, true], chair: [1503, 896, .4], chairDolu: [1610, 1225, .44],
        cup: [1035, 828, .46], plate: [1130, 828, .46], glass: [1070, 828, .46, true], spoon: [1035, 828, .46], fork: [1065, 828, .46, true],
        solTezgah: [888, 652, .32], sagTezgah: [1215, 652, .32, true], sandalye: [1610, 1225, .44], masaYuva: [1075, 828, .46, true], pecete: [985, 828, .46, true], sepet: [1080, 1255, .46, true], son: [1050, 1255, .72] } }
  };
  const ARKA = ['cup', 'plate', 'glass', 'spoon', 'fork', 'masaYuva', 'pecete'], TEZGAH = ['solTezgah', 'sagTezgah'];

  let dene = null;
  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]), N = KELIME.length;
    const img = (n, s = '') => '<img' + (s ? ' class="' + s + '"' : '') + ' src="' + RESIM(DOSYA[n] || n) + '" alt="" draggable="false">';
    c.stage.innerHTML = '<div class="ev mt asama-' + asama + '" lang="tr"><div class="ev-sahne"><div class="ev-oda"></div>' +
      '<div class="mt-esya buyuk" data-k="fridge"><i class="mt-buz" aria-hidden="true"></i><div class="mt-ic">' + img('fridge', 'kapali') + img('fridge-acik', 'acik') + '</div></div>' +
      ['chair', 'table'].map(k => '<div class="mt-esya buyuk" data-k="' + k + '"><div class="mt-ic">' + img(k) + '</div></div>').join('') +
      KUCUK.map(k => '<div class="mt-esya kucuk" data-k="' + k + '"><div class="mt-ic">' + img(k, 'yatan') + (BOY[k + '-dik'] ? img(k + '-dik', 'duran') : '') + '</div></div>').join('') +
      '<div class="mt-esya sus" data-k="napkin">' + img('napkin') + '</div><div class="mt-esya sus" data-k="basket">' + img('basket') + '</div>' +
      '<div class="od-pamuk mt-pamuk" role="img" aria-label="Pamuk"><i class="od-golge" aria-hidden="true"><img class="otur" src="' + PAMUK('otur-golge') + '" alt="" draggable="false"><img class="salla" src="' + PAMUK('salla-golge') + '" alt="" draggable="false"></i>' +
      '<div class="od-ic">' + ['otur', 'salla', 'kol', 'zipla'].map(p => '<img class="' + p + '" src="' + PAMUK(p) + '" alt="" draggable="false">').join('') + '</div></div>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye ya da eşyaya dokun.' : 'Duyduğun eşyaya dokun.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler"' + (asama === 2 ? ' aria-hidden="true"' : '') + '>' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '"' + (asama === 2 ? ' tabindex="-1"' : '') + '>' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const sahne = $('.ev-sahne'), oda = $('.ev-oda'), alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla'), ad = $('.ev-ad'), pamuk = $('.mt-pamuk'), ic = $('.od-ic');
    const bar = englishUstBar.kur(root, N), dugme = {}, esya = {};
    for (const b of root.querySelectorAll('.ev-dugme')) dugme[b.dataset.k] = b;
    for (const e of root.querySelectorAll('.mt-esya')) esya[e.dataset.k] = e;
    bar.biten(0);

    /* ---------- the kitchen ---------- */
    let geo = null, tur = '', isim = '', spot = '', yuva = null;      // spot: Pamuk's place; yuva: { thing: its place } in the sınama, null: all on the table
    const KUTU = {};                                                  // each thing's box in the picture: [left, top, width, height]
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const M = YER[W / H < .7 ? 'dik' : 'yatay'], alcak = H < 480, kol = W < 700 ? 4 : 8, gap = W < 420 ? 7 : 10;
      const bw = Math.floor(Math.min((Math.min(W, kol === 4 ? 600 : 1180) - 20 - (kol - 1) * gap) / kol, 150)), bh = Math.round(Math.max(alcak ? 44 : 48, Math.min(H * .07, 62)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.min(bh * .46, bw * .27, 27).toFixed(1) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const G = alt.offsetHeight, ub = $('.ub').offsetTop + 42, bas = $('.ev-baslik');
      if (tur !== M.ad) { tur = M.ad; oda.style.backgroundImage = 'url("' + RESIM('mutfak-' + tur) + '")'; root.dataset.tur = tur; }
      const ust = alcak ? ub - 40 : tur === 'dik' ? bas.offsetTop + bas.offsetHeight : ub + 10;
      geo = { W, H, M, G, ub, alcak, ...englishSahne.yer({ ...M, ust: alcak ? M.ustAlcak : M.ust }, W, H, G, ust) };
      // the sınama has no buttons: on a phone the kitchen comes down, as far as the picture's top and Next Stage ▶ let it
      if (asama === 2 && tur === 'dik') geo.oy += Math.max(0, Math.min(-geo.oy, H - G - (geo.oy + M.alt * geo.s)));
      const { ox, oy, sw, sh, s } = geo;
      kutu(oda, ox, oy, sw, sh);
      sahne.classList.toggle('dar', geo.dar); sahne.classList.toggle('yatay', tur === 'yatay');
      root.style.setProperty('--mt-yer', oy + (tur === 'dik' ? 1330 : 1000) * s + 'px');
      for (const k of [...BUYUK, 'napkin', 'basket']) koy(k, k, M[k]);
      for (const k of KUCUK) kucuk(k);
      root.style.setProperty('--ev-ad', Math.max(alcak ? 26 : 32, Math.min(W * .095, H * .075, 54)) + 'px');
      if (spot) koyPamuk();
      if (isim) adYeri();
    }
    // a thing on its foot: k its element, b its picture
    function koy(k, b, [x, y, q]) {
      const [w, h] = BOY[b], { s, ox, oy } = geo;
      KUTU[k] = [x - w * q / 2, y - h * q, w * q, h * q];
      kutu(esya[k], ox + KUTU[k][0] * s, oy + KUTU[k][1] * s, w * q * s, h * q * s);
    }
    function kucuk(k) {
      const { M } = geo, y = yuva && yuva[k], b = y === 'sepet' ? k + '-dik' : k, uzak = TEZGAH.includes(y);
      koy(k, b, [...(y ? M.yuva[y] : M.masa[k]), M.olcek[b] * (uzak ? .9 : 1)]);
      esya[k].classList.toggle('dik', y === 'sepet');
      esya[k].dataset.yer = y || 'masa';
    }
    function koyPamuk() {
      const { M, s, ox, oy } = geo, [x, y, q, ters] = M.pamuk[spot], [w, h] = BOY.pamuk;
      kutu(pamuk, ox + (x - w * q / 2) * s, oy + (y - h * q) * s, w * q * s, h * q * s);
      pamuk.classList.toggle('ters', !!ters);
      pamuk.dataset.kat = ARKA.includes(spot) ? 'arka' : TEZGAH.includes(spot) ? 'tezgah' : spot === 'fridge' ? 'dolap' : spot === 'chair' ? 'sandalye' : 'on';
    }
    // where Pamuk goes for a thing
    const yanina = k => {
      const dolu = yuva && Object.values(yuva).includes('sandalye');
      if (k === 'chair') return dolu ? 'chairDolu' : 'chair';
      if (BUYUK.includes(k) || !yuva) return k;
      return yuva[k] === 'masa' ? 'masaYuva' : yuva[k];
    };
    function gel(nereye, poz) {
      spot = nereye; koyPamuk();
      pamuk.dataset.poz = poz; pamuk.classList.add('var');
      ic.getAnimations().filter(a => !a.animationName).forEach(a => a.cancel());
      ic.animate([{ transform: 'scale(.3,.05)', opacity: 0 }, { transform: 'scale(.94,1.1)', opacity: 1, offset: .55 }, { transform: 'scale(1.05,.95)', offset: .78 }, { transform: 'none' }], { duration: 440, easing: 'ease-out' });
      $('.od-golge').animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(.7)', opacity: 0, offset: .4 }, { transform: 'none' }], { duration: 440, easing: 'ease-out' });
    }
    function zipla(n, sonra) {
      if (!n) { pamuk.dataset.poz = 'salla'; sonra?.(); return; }
      cue('hop', { gain: .3 });
      pamuk.dataset.poz = 'zipla';
      ic.animate([{ transform: 'scale(1.06,.9)' }, { transform: 'translateY(-26%) scale(.97,1.04)', offset: .45, easing: 'ease-in' }, { transform: 'scale(1.06,.92)', offset: .92 }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.2,.6,.4,1)' });
      later(() => zipla(n - 1, sonra), 580);
    }
    // each thing's own small move; it hides nothing and ends where it began
    const icte = k => esya[k].querySelector('.mt-ic');
    const oynat = (k, kare, ms, o = {}) => icte(k).animate(kare, { duration: ms, easing: 'ease-in-out', ...o });
    let kapak = 0;
    const HAREKET = {
      fridge() {
        cue('whoosh', { gain: .3 }); esya.fridge.classList.add('acildi');
        clearTimeout(kapak); kapak = later(() => esya.fridge.classList.remove('acildi'), 2300);
      },
      table: () => oynat('table', [{ transform: 'none' }, { transform: 'scale(1.04,.95)' }, { transform: 'scale(.98,1.035)' }, { transform: 'scale(1.012,.99)' }, { transform: 'none' }], 760),
      chair: () => oynat('chair', [{ transform: 'none' }, { transform: 'scale(1.05,.94)' }, { transform: 'scale(.98,1.04)' }, { transform: 'scale(1.012,.99)' }, { transform: 'none' }], 760),
      // the plate goes round like a coin, and lies down
      plate: () => oynat('plate', [{ transform: 'none' }, { transform: 'translateY(-60%) scaleX(.18)' }, { transform: 'translateY(-75%) scaleX(1.12)' }, { transform: 'translateY(-50%) scaleX(.18)' }, { transform: 'scale(1.1)' }, { transform: 'none' }], 1150),
      cup: () => { oynat('cup', [0, -11, 9, -6, 4, 0].map(d => ({ transform: 'rotate(' + d + 'deg)' })), 1150); },
      glass: () => { cue('glass', { gain: .3 }); oynat('glass', [{ transform: 'none' }, { transform: 'translateY(-14%)' }, { transform: 'scale(1.06,.95)' }, { transform: 'none' }], 700); },
      spoon: () => oynat('spoon', [0, -16, 12, -8, 4, 0].map(d => ({ transform: 'translateY(' + (d ? -18 : 0) + '%) rotate(' + d + 'deg)' })), 1150),
      fork: () => oynat('fork', [{ transform: 'none' }, { transform: 'translateY(-70%) rotate(-12deg)' }, { transform: 'none' }, { transform: 'translateY(-28%) rotate(6deg)' }, { transform: 'none' }], 1000, { easing: 'cubic-bezier(.3,.6,.5,1)' })
    };
    const birak = () => { for (const k of KELIME) { esya[k].classList.remove('secili'); icte(k).getAnimations().filter(a => !a.animationName).forEach(a => a.cancel()); } clearTimeout(kapak); esya.fridge.classList.remove('acildi'); };
    function goster(k) { birak(); void esya[k].offsetWidth; esya[k].classList.add('secili'); HAREKET[k](); }

    // the names, over the thing and over Pamuk's ears; the table's under its top, where only the floor is
    function adYeri() {
      const { M, W, H, G, s, ox, oy, ub, alcak } = geo, [x, y, w, h] = KUTU[isim], bas = $('.ev-baslik'), bb = alcak || (isim === 'fridge' && tur === 'yatay') ? ub : bas.offsetTop + bas.offsetHeight;
      const aw = ad.offsetWidth, ah = ad.offsetHeight;
      let ax = x + w / 2, ay = isim === 'table' ? y + h * .56 : y;
      if (isim !== 'table' && spot && spot !== 'kose') {
        const [px, py, q] = M.pamuk[spot], pw = BOY.pamuk[0] * q, pu = py - BOY.pamuk[1] * q * .93;
        if (Math.abs(px - ax) * s < (aw + pw * s) / 2 && ay > pu) ay = pu;
      }
      ad.style.left = Math.max(8, Math.min(W - aw - 8, ox + ax * s - aw / 2)) + 'px';
      ad.style.top = Math.max(bb + 4, Math.min(H - G - ah - 4, oy + ay * s - (isim === 'table' ? ah / 2 : ah + 4))) + 'px';
    }
    const yazma = () => { isim = ''; ad.classList.remove('var'); root.classList.remove('adli', 'dolapta'); };
    function yaz(k) {
      yazma(); isim = k;
      ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k];
      root.classList.add('adli'); root.classList.toggle('dolapta', k === 'fridge'); adYeri(); void ad.offsetWidth; ad.classList.add('var');
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    gel('kose', 'otur');
    // the thing under a press: a small one first (at least 52 px to press; of two, the nearer), then chair, table, fridge; the napkin and the basket answer nothing
    function neresi(e) {
      const { s, ox, oy } = geo, r = root.getBoundingClientRect(), x = (e.clientX - r.left - ox) / s, y = (e.clientY - r.top - oy) / s;
      const icinde = (k, en = 0) => { const [a, b, w, h] = KUTU[k], px = Math.max(8, en - w * s) / 2 / s, py = Math.max(8, en - h * s) / 2 / s; return x > a - px && x < a + w + px && y > b - py && y < b + h + py; };
      const uzak = k => { const [a, b, w, h] = KUTU[k]; return Math.hypot(Math.max(a - x, 0, x - a - w), Math.max(b - y, 0, y - b - h)) * 9 + Math.hypot((x - a - w / 2) / w, (y - b - h / 2) / h); };
      const yakin = KUCUK.filter(k => icinde(k, 52)).sort((a, b) => uzak(a) - uzak(b))[0];
      if (yakin) return yakin;
      if (yuva && (icinde('basket') || icinde('napkin'))) return '';
      return ['chair', 'table', 'fridge'].find(k => icinde(k)) || '';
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
        pamuk.classList.remove('var'); spot = yanina(k);
        yaz(k); goster(k);
        later(() => { if (bu !== no) return; gel(yanina(k), BUYUK.includes(k) && k !== 'chair' ? 'zipla' : k === 'chair' ? 'otur' : 'salla'); if (k === 'table' || k === 'fridge') zipla(2); }, 200);
        later(() => { if (bu === no) say(k); }, 260);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, 2200);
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
    // the places: the basket and the napkin take the spoon and the fork; the plate, the cup and the glass three of the other four
    function karistir(n) {
      let [a, b] = mix(['spoon', 'fork']), yer = mix(['solTezgah', 'sagTezgah', 'sandalye', 'masa']);
      if (n >= 0) {      // the trial (tools/dene mutfak dagilim): the n-th of the 48 ways, not by chance
        [a, b] = n % 2 ? ['fork', 'spoon'] : ['spoon', 'fork'];
        const kalan = ['solTezgah', 'sagTezgah', 'sandalye', 'masa']; let q = n >> 1; yer = [4, 3, 2, 1].map(m => { const i = q % m; q = Math.floor(q / m); return kalan.splice(i, 1)[0]; });
      }
      yuva = { [a]: 'sepet', [b]: 'pecete', plate: yer[0], cup: yer[1], glass: yer[2] };
      cue('whoosh', { gain: .4 });
      root.classList.add('tasiniyor', 'dagildi');
      yerlestir();
      later(() => root.classList.remove('tasiniyor'), 900);
    }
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
        pamuk.classList.remove('var'); spot = yanina(k);
        yaz(k); goster(k);
        later(() => { gel(yanina(k), 'salla'); if (BUYUK.includes(k) && k !== 'chair') zipla(2); }, 220);
        later(() => say(k), 450);
        later(() => {
          yazma(); birak(); pamuk.classList.remove('var');
          later(() => gel('kose', 'otur'), 150);
          later(soru === sorular.length - 1 ? bitir : sonraki, 450);
        }, 2700);
      } else {
        cue('wrong');
        yanlis++;
        yaz(k);
        oynat(k, [0, -5, 5, -4, 4, -2, 0].map(d => ({ transform: 'translateX(' + d + 'px)' })), 420);
        later(() => say(k), 350);
        later(() => {
          yazma();
          if (yanlis >= 2) esya[dogru].classList.add('ipucu');
          later(() => { kilit = false; root.dataset.soru = dogru; say(dogru); }, 450);
        }, 1700);
      }
    };
    function bitir() {
      bar.biten(N);
      // everything goes back to the table
      yuva = null; root.classList.add('tasiniyor', 'bitti'); root.classList.remove('dagildi');
      yerlestir();
      kutla();
      gel('son', 'zipla');
      later(() => zipla(4), 480);
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    dene = n => { yazma(); birak(); karistir(n); root.classList.remove('tasiniyor'); for (const k of KUCUK) esya[k].getAnimations().forEach(a => a.finish()); }; dene.neresi = (x, y) => neresi({ clientX: x, clientY: y });
    dene.goster = k => { spot = yanina(k); yaz(k); goster(k); gel(spot, 'salla'); };
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { later(() => karistir(), 350); later(sonraki, 1400); } });
    return stop;
  }

  const rozet = () => '<span class="en-renk mt-rozet">' + ['plate-yatik', 'cup', 'spoon'].map(n => '<img class="' + n + '" src="' + RESIM(n) + '" alt="" draggable="false">').join('') + '</span>';
  return { oyna, rozet, get dene() { return dene; } };
})();
