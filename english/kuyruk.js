// Kuyruğu Bul (Ada 6 · Vahşi Hayvanlar, 3. etap; the owner's plan, 23.12.2026: ingilizceoyunlar.md › OY-A6-VAHSI): whose tail is it?
// A meadow with a big bush on its left (upright on a phone, wide on a tablet).
// - The opening teaches the station's last word: the fox stands in the middle, its tail glows and wags, "tail · kuyruk", the word is said;
//   then it hops behind the bush.
// - 5 questions, 3 wild animals and 2 of the house and the farm, those asked the least first (never the fox first: it was just seen). Only
//   the tail comes out of the bush and wags (a sea animal's among bubbles; the turtle's with its shell's end, the bear's with its back); 🔊 says "tail", never the
//   animal's name. Four word buttons, the English word alone; animals with a tail like this one are not among them (BENZER).
//   Right: the tail slips in, the bush shakes, the animal hops out to the middle in its happy pose (a sea animal in a bubble of
//   water), its names, "It's a fox." Wrong: the button shakes, the tail goes on; after two wrong the right one glows. The last animal stays
//   for the celebration, and Next Stage ▶.
// The look (buttons, names, dimming, heading) is evde.css's; kuyruk.css has only this game's own.
// englishKuyruk.oyna(c): c = { stage, baslik, soruldu(word) -> how often it was asked, sonuc(word, right), bitti() }. Returns a stop function.
// englishKuyruk.rozet(): the etap's picture on the path (HTML): the fox's tail.
const englishKuyruk = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const DOSYA = (klasor, name) => 'assets/images/english/' + klasor + '/' + name + '.webp?v=1';
  const RESIM = name => 'assets/images/english/kuyruk/' + name + '.webp?v=3';
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  // yer: the folder of its happy pose (<name>-sevinc.webp: evde.js's pictures), w, h: that picture; boy: its size in the middle;
  // kuyruk: its tail's picture (kuyruk/<name>.webp, tools/poz/kuyruk.json): w, h and its root on it; kok: where the root is behind the bush
  // (the upright picture's pixels), its scale (small tails bigger, so each is seen), turned by so many degrees; su: a sea animal; agir: it
  // only nudges (its body's end is seen too); az: it wags less; evcil: of the house or the farm
  const HAYVAN = {
    bear: { tr: 'ayı', yer: 'savan', w: 598, h: 663, boy: 0.9, kuyruk: [133, 344, 89, 83], kok: [528, 955, 1.35], agir: true },
    wolf: { tr: 'kurt', yer: 'savan', w: 642, h: 629, boy: 0.84, kuyruk: [163, 160, 23, 53], kok: [540, 1060, 1.6] },
    lion: { tr: 'aslan', yer: 'savan', w: 656, h: 671, boy: 0.92, kuyruk: [74, 232, 8, 215], kok: [550, 1190, 1.2] },
    elephant: { tr: 'fil', yer: 'savan', w: 762, h: 597, boy: 1, kuyruk: [97, 108, 12, 34], kok: [552, 1050, 2.4] },
    giraffe: { tr: 'zürafa', yer: 'savan', w: 440, h: 616, boy: 1.05, kuyruk: [68, 139, 5, 10], kok: [536, 1000, 1.9, -8] },
    monkey: { tr: 'maymun', yer: 'ada', w: 538, h: 636, boy: 0.82, kuyruk: [147, 316, 29, 298], kok: [548, 1200, 0.95] },
    fox: { tr: 'tilki', yer: 'ada', w: 594, h: 606, boy: 0.82, kuyruk: [167, 305, 23, 264], kok: [545, 1190, 0.95] },
    snake: { tr: 'yılan', yer: 'ada', w: 486, h: 532, boy: 0.74, kuyruk: [135, 269, 18, 229], kok: [545, 1180, 1.1] },
    shark: { tr: 'köpek balığı', yer: 'ada', w: 792, h: 477, boy: 0.86, kuyruk: [173, 296, 16, 175], kok: [536, 1090, 0.98], su: true },
    dolphin: { tr: 'yunus', yer: 'ada', w: 710, h: 512, boy: 0.88, kuyruk: [262, 266, 26, 194], kok: [500, 1130, 1.15], su: true },
    cat: { tr: 'kedi', yer: 'evde', w: 638, h: 571, boy: 0.74, kuyruk: [114, 245, 29, 221], kok: [545, 1170, 1.15], evcil: true },
    dog: { tr: 'köpek', yer: 'evde', w: 552, h: 586, boy: 0.8, kuyruk: [117, 186, 12, 153], kok: [545, 1160, 1.4], evcil: true },
    bird: { tr: 'kuş', yer: 'evde', w: 638, h: 511, boy: 0.66, kuyruk: [179, 174, 31, 86], kok: [468, 1112, 1.6], agir: true, evcil: true },
    fish: { tr: 'balık', yer: 'evde', w: 542, h: 425, boy: 0.6, kuyruk: [213, 291, 36, 138], kok: [536, 1090, 0.98], su: true, evcil: true },
    rabbit: { tr: 'tavşan', yer: 'evde', w: 492, h: 618, boy: 0.76, kuyruk: [62, 111, 10, 54], kok: [526, 1100, 2.4], az: true, evcil: true },
    turtle: { tr: 'kaplumbağa', yer: 'evde', w: 630, h: 474, boy: 0.66, kuyruk: [261, 325, 161, 198], kok: [545, 1108, 1.5], agir: true, evcil: true },
    cow: { tr: 'inek', yer: 'ciftlik', w: 664, h: 565, boy: 0.94, kuyruk: [106, 231, 13, 17], kok: [530, 995, 1.3, -8], evcil: true },
    sheep: { tr: 'koyun', yer: 'ciftlik', w: 538, h: 538, boy: 0.82, kuyruk: [70, 100, 20, 33], kok: [522, 1090, 2.6, -6], az: true, evcil: true },
    horse: { tr: 'at', yer: 'ciftlik', w: 638, h: 607, boy: 0.98, kuyruk: [147, 249, 11, 41], kok: [528, 985, 1.15], evcil: true },
    donkey: { tr: 'eşek', yer: 'ciftlik', w: 544, h: 572, boy: 0.88, kuyruk: [98, 184, 15, 27], kok: [534, 995, 1.6, -7], evcil: true },
    chicken: { tr: 'tavuk', yer: 'ciftlik', w: 458, h: 508, boy: 0.7, kuyruk: [151, 190, 36, 95], kok: [512, 1115, 1.4], az: true, evcil: true },
    duck: { tr: 'ördek', yer: 'ciftlik', w: 474, h: 517, boy: 0.7, kuyruk: [95, 115, 28, 57], kok: [514, 1105, 2.6, -6], az: true, evcil: true }
  };
  // tails too much alike: never in the same question
  const BENZER = [['cow', 'donkey', 'elephant', 'giraffe', 'lion'], ['chicken', 'duck'], ['sheep', 'rabbit', 'bear', 'duck'], ['shark', 'dolphin', 'fish'], ['wolf', 'fox', 'dog'], ['turtle', 'snake']];
  const benzer = (a, b) => BENZER.some(g => g.includes(a) && g.includes(b));
  // the two meadows. cali: the bush's outline (it lies over the tail and over an animal behind it); kay: the wide picture's bush next to the
  // upright one's; x: what must be seen, left to right; ust, alt: up and down; zemin: the foot line behind the bush; ufuk: the horizon
  const YER = {
    dik: { ad: 'cali-dikey', w: 1500, h: 2000, x: [0, 1180], ust: 420, alt: 1480, kay: [0, 0], zemin: 1290, ufuk: 975,
      cali: [[0, 420], [240, 420], [380, 520], [470, 660], [474, 730], [505, 740], [521, 765], [522, 800], [490, 832], [470, 838], [475, 865], [463, 880], [460, 905], [490, 908], [495, 925], [525, 925], [515, 945], [545, 965], [525, 975], [535, 990], [520, 1003], [533, 1025], [512, 1035], [525, 1055], [537, 1068], [565, 1053], [555, 1078], [587, 1100], [550, 1112], [560, 1125], [568, 1150], [530, 1175], [575, 1195], [568, 1218], [550, 1225], [548, 1245], [515, 1250], [535, 1275], [530, 1292], [505, 1293], [495, 1308], [480, 1310], [430, 1345], [430, 1400], [0, 1400]] },
    yatay: { ad: 'cali-yatay', w: 2000, h: 1333, x: [0, 2000], ust: 160, alt: 1215, kay: [-26, -292], zemin: 1000, ufuk: 700,
      cali: [[0, 170], [230, 165], [360, 260], [445, 400], [450, 455], [485, 466], [496, 480], [500, 515], [490, 535], [468, 560], [443, 566], [452, 585], [438, 600], [440, 626], [465, 633], [470, 646], [502, 646], [498, 660], [518, 680], [506, 690], [508, 706], [493, 718], [506, 735], [494, 750], [497, 765], [520, 766], [540, 768], [536, 785], [558, 808], [532, 822], [543, 850], [532, 860], [506, 872], [502, 883], [545, 890], [530, 905], [541, 922], [520, 930], [524, 942], [502, 952], [511, 978], [496, 988], [470, 1003], [425, 1040], [425, 1090], [0, 1090]] }
  };
  const GOVDE = [445, 577, 414, 331];   // the fox without its tail: its size and the tail's root on it
  const YAKIN = 1.28;                   // how near the camera comes to a tail
  const N = 5, CIKIS = 1050;            // questions; an animal's way from the bush to the middle (ms)

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    c.stage.innerHTML = '<div class="ev kb giris" lang="tr"><div class="ev-sahne derin"><i class="ev-zemin" aria-hidden="true"></i><div class="ev-oda"></div><div class="ev-oda ev-bulanik"></div><i class="ev-bulut" aria-hidden="true"><b></b><b></b></i>' +
      '<div class="kb-kuyruk" aria-hidden="true"><img alt="" draggable="false"></div><i class="kb-kabar" aria-hidden="true">' + '<b></b>'.repeat(5) + '</i><i class="kb-cali" aria-hidden="true"></i><i class="ev-on" aria-hidden="true"></i><i class="ev-on sag" aria-hidden="true"></i>' +
      '<div class="kb-hayvan"></div><i class="ev-karart"></i><i class="ev-isik"></i><div class="ev-pirilti" aria-hidden="true">' + '<b>✦</b>'.repeat(6) + '</div>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: '<button type="button" class="ub-dugme ev-dinle" aria-label="Tekrar dinle">' + HOPARLOR + '</button>', sag: '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>Bu kuyruk kimin?</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + '<button type="button" class="ev-dugme tema-dug" lang="en"></button>'.repeat(4) +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s);
    ['#c3e2ea', '#a9bd5e', '#9cb257'].forEach((r, i) => root.style.setProperty('--ev-' + ['tavan', 'yer', 'yer2'][i], r));
    const sahne = $('.ev-sahne'), oda = $('.ev-oda'), zemin = $('.ev-zemin'), cali = $('.kb-cali'), bulanik = $('.ev-bulanik'), bulut = $('.ev-bulut'), on = [...root.querySelectorAll('.ev-on')], kabar = $('.kb-kabar');
    const kuyruk = $('.kb-kuyruk'), yuva = $('.kb-hayvan'), ad = $('.ev-ad'), isik = $('.ev-isik'), pirilti = $('.ev-pirilti'), alt = $('.ev-alt'), ileri = $('.rk-ileri');
    sahne.style.setProperty('--zum', 1.09);
    on.forEach((e, i) => { e.style.backgroundImage = 'url("' + RESIM('cali-on-' + ['sol', 'sag'][i]) + '")'; });
    const dugmeler = [...root.querySelectorAll('.ev-dugme')], bar = englishUstBar.kur(root, N);

    // the questions: 3 wild, 2 of the house and the farm, the least asked first
    const az = evcil => mix(Object.keys(HAYVAN).filter(k => !!HAYVAN[k].evcil === evcil)).sort((a, b) => (c.soruldu?.(a) || 0) - (c.soruldu?.(b) || 0));
    const sorular = mix([...az(false).slice(0, 3), ...az(true).slice(0, 2)]);
    if (sorular[0] === 'fox') sorular.push(sorular.shift());
    for (const k of sorular) for (const src of [RESIM(k), DOSYA(HAYVAN[k].yer, k + '-sevinc')]) new Image().src = src;

    /* ---------- the meadow ---------- */
    let geo = null, tur = '', soru = -1, yanlis = 0, kilit = true, canli = null;   // canli: the animal out now: { e, w, h, orta }
    const kutu = (e, l, t, w, h) => Object.assign(e.style, { left: l + 'px', top: t + 'px', width: w + 'px', height: h + 'px' });
    const duru = (x, y, k) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + k.toFixed(4) + ')';
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, kol = dik ? 2 : 4, gap = W < 420 ? 8 : 10;
      const bw = Math.floor(Math.min((Math.min(W, dik ? 560 : 1000) - 24 - (kol - 1) * gap) / kol, 210)), bh = Math.round(Math.max(44, Math.min(H * .07, 62)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.round(Math.min(bh * .46, bw * .175, 27)) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const G = alt.offsetHeight, M = YER[dik ? 'dik' : 'yatay'], ust = $('.ub').offsetTop + 42;
      if (tur !== M.ad) { tur = M.ad; for (const e of [oda, bulanik, zemin, cali]) e.style.backgroundImage = 'url("' + RESIM(M.ad) + '")'; }
      // the bush at the window's left edge, as wide as the window
      const [xa, xb] = M.x;
      let s = Math.max(W / M.w, Math.min(W / (xb - xa), (H - G - ust) / (M.alt - M.ust)));
      s = Math.min(s, (H - G - 12) / (M.alt - M.ust));
      const sw = M.w * s, sh = M.h * s, ox = sw < W ? (W - sw) / 2 : 0;
      const oy = Math.max(Math.min(H - G - M.alt * s, (H - sh) * .7), 12 - M.ust * s);
      for (const e of [oda, bulanik, cali]) kutu(e, ox, oy, sw, sh);
      // depth: the clouds' shadows from the horizon down, the plants before everything in the corners
      kutu(bulut, sw < W - 1 ? ox + sw * .03 : 0, oy + M.ufuk * s, sw < W - 1 ? sw * .94 : W, Math.max(0, H - oy - M.ufuk * s));
      const gw = dik ? W * .42 : Math.min(W * .27, H * .42), gh = gw * 560 / 820, gy = H - G + gh * .28;
      kutu(on[0], -gw * .2, gy - gh, gw, gh); kutu(on[1], W - gw * .8, gy - gh, gw, gh);
      kutu(zemin, ox, oy + sh - 3, sw, sh);
      // the floor grows with the picture (css: from its left edge, .65 of its height), its upside-down turn about its own middle
      const zy = .65 * sh - sh + 3;
      zemin.style.transformOrigin = '0 ' + zy + 'px'; zemin.style.transform = 'translateY(' + (sh - 2 * zy) + 'px) scaleY(-1)';
      sahne.classList.toggle('dar', sw < W - 1);
      sahne.classList.toggle('yatay', !dik);
      cali.style.clipPath = 'polygon(' + M.cali.map(([x, y]) => (x / M.w * 100).toFixed(2) + '% ' + (y / M.h * 100).toFixed(2) + '%').join(',') + ')';
      const adH = Math.max(34, Math.min(W * .1, H * .085, 68)), ay = ust + 8, by = ay + adH + 10;
      root.style.setProperty('--ev-ad', adH + 'px');
      geo = { W, H, M, s, ox, oy, dar: sw < W - 1, ay, adH, by, bosluk: H - G - 10 - by };
      kuyrukYeri();
      if (canli) {
        boyla();
        for (const a of canli.e.getAnimations()) a.cancel();
        // the window changed while the fox hopped away: it is behind the bush now
        if (canli.kacis) canli.e.classList.remove('odak');
        canli.e.style.transform = canli.kacis ? yol()[0] : canli.orta;
      }
    }
    function kuyrukYeri() {
      const k = sorular[soru], A = HAYVAN[k];
      if (!A) return;
      const { s, ox, oy, M } = geo, [w, h, kx, ky] = A.kuyruk, [x, y, b, aci] = A.kok, q = b * s;
      const px = ox + (x + M.kay[0]) * s, py = oy + (y + M.kay[1]) * s;
      kutu(kuyruk, px - kx * q, py - ky * q, w * q, h * q);
      kuyruk.style.setProperty('--kok', (kx / w * 100).toFixed(1) + '% ' + (ky / h * 100).toFixed(1) + '%');
      kuyruk.style.rotate = (aci || 0) + 'deg';
      kuyruk.style.transformOrigin = kuyruk.style.getPropertyValue('--kok');
      // the camera comes near this tail (kuyrukta) and turns to it, so it is nearer the middle; the plants in the corners stay in sight
      const ty = py + (h / 2 - ky) * q, kay = 1 - 1 / YAKIN;
      sahne.style.transformOrigin = (geo.dar ? geo.W / 2 : px * .08).toFixed(0) + 'px ' + ty.toFixed(0) + 'px';
      for (const [v, n] of [['--yakin', YAKIN], ['--ix', -geo.W * kay * (geo.dar ? .5 : 1) + 'px'], ['--ixl', (geo.dar ? geo.W * kay / 2 : 0) + 'px'], ['--iy', -(geo.H - alt.offsetHeight - ty) * kay + 'px']]) sahne.style.setProperty(v, n);
      kuyruk.style.setProperty('--gir', -(w - kx + 30) * q + 'px');
      kutu(kabar, px, py - 190 * s, 250 * s, 330 * s);
    }
    // the animal out now: how big it is in the middle, its names over it, its sparkles and light round it
    function boyla() {
      const { W, by, bosluk, adH, ay } = geo, { e, A } = canli;
      const enc = Math.min(bosluk * .86, 440, geo.H * .5);
      const h = Math.min(enc * A.boy, W * (A.su ? .66 : .82) * A.h / A.w, A.su ? bosluk * .9 / 1.24 * A.h / A.w : 1e4), w = h * A.w / A.h, cap = A.su ? w * 1.24 : h;
      kutu(e, -w / 2, -h, w, h);
      canli.h = h; canli.w = w;
      canli.orta = duru(W / 2, by + (bosluk + h) / 2, 1);
      ad.style.top = Math.max(ay, by + (bosluk - cap) / 2 - adH - 14) + 'px';
      const r = Math.max(w, h) * (A.su ? 1.25 : 1.14), g = Math.min(bosluk, W) * 1.2;
      kutu(pirilti, W / 2 - r / 2, by + (bosluk - r) / 2, r, r);
      kutu(isik, W / 2 - g / 2, by + (bosluk - g) / 2, g, g);
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();

    /* ---------- an animal comes out of the bush, or goes behind it ---------- */
    // its three places: behind the bush, on the grass next to it, the middle
    function yol() {
      const { s, ox, oy, M } = geo, k = Math.min(470, 560 * canli.h / canli.w) * s / canli.h, gen = canli.w * k;
      const y = oy + M.zemin * s, kenar = ox + (590 + M.kay[0]) * s;
      return [duru(kenar - gen * .55 - 60 * s, y, k), duru(kenar + gen * .5, y + 30 * s, k * 1.12), canli.orta];
    }
    const salla = () => cali.animate([{ transform: 'none' }, { transform: 'scale(1.03,1.01)' }, { transform: 'scale(1,1.02)' }, { transform: 'scale(1.025,1)' }, { transform: 'none' }], { duration: 420, easing: 'ease-in-out' });
    const yaz = (en, tr) => { ad.querySelector('b').textContent = en; ad.querySelector('span').textContent = tr; };
    const parlat = var_ => { root.classList.remove('odakta'); if (var_) { void root.offsetWidth; root.classList.add('odakta'); } };
    function koy(A, ic) {
      yuva.innerHTML = '<div class="ev-hayvan sevinc"><div class="ev-ic">' + ic + '</div></div>';
      canli = { e: yuva.firstElementChild, A };
      boyla();
    }
    function cik(k) {
      const A = HAYVAN[k], w = 'aeiou'.includes(k[0]) ? 'an' : 'a';
      root.classList.remove('kuyrukta');
      kuyruk.classList.remove('var');
      kabar.classList.remove('var');
      later(() => {
        salla(); cue('whoosh', { gain: .35 });
        koy(A, (A.su ? '<i class="ev-baloncuk"></i>' : '') + '<img class="mutlu" src="' + DOSYA(A.yer, k + '-sevinc') + '" alt="" draggable="false">');
        const [a, b, o] = yol(), e = canli.e;
        e.style.transform = o;
        e.classList.add('var');
        e.animate([{ transform: a, easing: 'cubic-bezier(.3,.6,.5,1)' }, { transform: b, offset: .42, easing: 'cubic-bezier(.4,0,.3,1)' }, { transform: o }], { duration: CIKIS });
        e.firstElementChild.animate([{ transform: 'none' }, { transform: 'translateY(-14%)', offset: .2 }, { transform: 'scale(1.06,.93)', offset: .42 }, { transform: 'translateY(-9%)', offset: .7 }, { transform: 'scale(1.05,.94)', offset: .94 }, { transform: 'none' }], { duration: CIKIS + 80, easing: 'ease-in-out' });
        later(() => { e.classList.add('odak'); yaz(k, A.tr); parlat(true); }, CIKIS * .45);
        later(() => { cue('pop', { gain: .35 }); say("It's " + w + ' ' + k + '.'); }, CIKIS * .7);
      }, 240);
    }
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- the opening: tail · kuyruk ---------- */
    function giris() {
      const [gw, gh, kx, ky] = GOVDE, [w, h, x, y] = HAYVAN.fox.kuyruk, en = kx - x + w, yz = (v, t) => (v / t * 100).toFixed(2) + '%';
      koy({ w: en, h: gh, boy: .84 },
        '<img class="mutlu kb-parlak" src="' + RESIM('fox') + '" alt="" style="left:' + yz(kx - x, en) + ';top:' + yz(ky - y, gh) + ';width:' + yz(w, en) + ';height:' + yz(h, gh) + ';transform-origin:' + yz(x, w) + ' ' + yz(y, h) + '">' +
        '<img class="mutlu" src="' + RESIM('tilki-govde') + '" alt="" style="width:' + yz(gw, en) + '">');
      const e = canli.e;
      e.style.transform = canli.orta;
      e.classList.add('var', 'odak');
      yaz('tail', 'kuyruk');
      parlat(true);
      later(() => { cue('pop', { gain: .35 }); say('tail'); }, 700);
      later(() => say('tail'), 2300);
      later(() => {     // it faces the bush: two hops, and it is behind it
        parlat(false);
        const [a, b, o] = yol();
        cue('whoosh', { gain: .3 });
        canli.kacis = true;
        e.style.transform = a;
        e.animate([{ transform: o, easing: 'cubic-bezier(.4,0,.5,1)' }, { transform: b, offset: .55, easing: 'cubic-bezier(.4,0,.6,1)' }, { transform: a }], { duration: 1000 });
        e.firstElementChild.animate([{ transform: 'none' }, { transform: 'translateY(-9%)', offset: .28 }, { transform: 'scale(1.05,.94)', offset: .55 }, { transform: 'translateY(-10%)', offset: .78 }, { transform: 'none' }], { duration: 1000 });
        later(() => e.classList.remove('odak'), 540);
        later(salla, 820);
        later(() => { yuva.innerHTML = ''; canli = null; }, 1080);
        later(sonraki, 1350);
      }, 3700);
    }

    /* ---------- the questions ---------- */
    const sor = () => { sus(); say('tail'); };
    $('.ev-dinle').onclick = () => { if (!kilit) { cue('tap'); sor(); } };
    function sonraki() {
      soru++;
      const k = sorular[soru], A = HAYVAN[k];
      yuva.innerHTML = ''; canli = null;
      parlat(false);
      bar.soru(soru);
      yanlis = 0;
      const sik = mix([k, ...mix(Object.keys(HAYVAN).filter(x => x !== k && !benzer(x, k))).slice(0, 3)]);
      dugmeler.forEach((b, i) => { b.classList.remove('dogru', 'yanlis', 'ipucu'); b.dataset.k = b.textContent = sik[i]; });
      root.classList.remove('giris');
      kuyruk.classList.toggle('agir', !!A.agir);
      kuyruk.classList.toggle('az', !!A.az);
      kuyruk.firstElementChild.src = RESIM(k);
      kuyrukYeri();
      later(() => { salla(); }, 250);
      later(() => { root.classList.add('kuyrukta'); kuyruk.classList.add('var'); kabar.classList.toggle('var', !!A.su); cue('pop', { gain: .25 }); }, 450);
      later(() => { kilit = false; root.dataset.soru = k; sor(); }, 900);
    }
    for (const b of dugmeler) b.onclick = () => {
      if (kilit) return;
      const k = b.dataset.k, dogru = sorular[soru];
      if (yanlis === 0) c.sonuc?.(dogru, k === dogru);
      if (k === dogru) {
        kilit = true;
        delete root.dataset.soru;
        sus(); cue('correct');
        b.classList.remove('ipucu');
        b.classList.add('dogru');
        cik(k);
        if (soru === N - 1) later(bitir, CIKIS + 1900);
        else {
          later(() => { canli.e.classList.remove('var'); parlat(false); }, CIKIS + 2300);
          later(sonraki, CIKIS + 2650);
        }
      } else {
        cue('wrong');
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => b.classList.remove('yanlis'), 900);
        if (yanlis >= 2) dugmeler.find(x => x.dataset.k === dogru).classList.add('ipucu');
      }
    };
    function bitir() {
      bar.biten(N);
      root.classList.add('bitti');
      kutla();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    giris();
    return stop;
  }

  const rozet = () => '<span class="en-renk ev-rozet"><img src="' + RESIM('fox') + '" alt="" draggable="false"></span>';
  return { oyna, rozet };
})();
