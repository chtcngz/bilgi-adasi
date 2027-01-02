// Okulu Gezelim (Ada 8 · Okulu Gezelim, 1. etap; the owner's pictures, card and yes, 25.12.2026): a cut-open school by day, the teacher before its door, Efe
// (the student) in the playground, the flag on the roof.
// Tanıtım: a word pressed (or its place). A room: the camera goes near, its light comes on, the rest dims. playground: a little nearer, the garden shines, Efe stays
// still. student: Efe jumps; teacher: she waves; no camera for the two. school: a cream light round the building, its windows light up. Then all is as before.
// Sınama: a word is heard, the place or the person is pressed; school is not asked (the rooms are all in it).
//   englishGezelim.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// Everything drawn over the picture (lights, dimming, hint, flag) is an svg in the picture's own pixels; the camera moves the whole of .gz-dunya.
const englishGezelim = (() => {
  const V = '?v=1', RESIM = n => 'assets/images/english/gez/' + n + '.webp' + V;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = 'Duyduğun yeri ya da kişiyi bul!';

  // the two pictures. x, ust, alt: what must be seen; oda: a room's box; park: the playground; bina: the building's outline; cam: its windows; yer: the light round the building fades out here; direk: the flag's
  // corner on the pole and its height; kisi: [feet x, y, height]; isim: the name's middle in the open sky
  const YER = {
    dik: { ad: 'dik', w: 1500, h: 2900, x: [96, 1404], ust: 600, alt: 2215,
      oda: { classroom: [152, 1038, 756, 362], library: [932, 1038, 414, 362], canteen: [152, 1425, 756, 328] },
      yer: 1740, park: [[0, 1735], [950, 1735], [962, 1850], [1078, 2196], [0, 2196]],
      bina: [[96, 1010], [216, 853], [985, 864], [1146, 768], [1300, 861], [1500, 861], [1500, 1740], [1380, 1740], [1380, 1860], [975, 1860], [975, 1822], [120, 1822], [120, 1018]],
      cam: [[1104, 888, 84, 90], [1410, 1110, 90, 192], [1410, 1464, 90, 192], [1062, 1545, 78, 120], [1158, 1545, 78, 120]], direk: [1149, 640, 100],
      kisi: { teacher: [1200, 2065, 360], student: [490, 2130, 340] }, isim: [610, 706] },
    yatay: { ad: 'yatay', w: 2340, h: 1525, x: [440, 2004], ust: 225, alt: 1222,
      oda: { classroom: [518, 498, 720, 232], library: [1258, 498, 377, 232], canteen: [518, 745, 720, 208] },
      yer: 930, park: [[0, 925], [1275, 925], [1285, 1010], [1398, 1196], [0, 1196]],
      bina: [[460, 478], [560, 380], [1290, 380], [1452, 318], [1590, 380], [1888, 380], [1988, 478], [1954, 480], [1954, 990], [1665, 990], [1665, 1030], [1275, 1030], [1275, 990], [490, 990], [490, 480]],
      cam: [[1414, 405, 72, 57], [1696, 543, 216, 122], [1696, 771, 216, 120], [1360, 822, 80, 80], [1470, 822, 80, 80]], direk: [1455, 246, 66],
      kisi: { teacher: [1480, 1150, 234], student: [770, 1160, 214] }, isim: [1085, 296] }
  };
  const ODA = ['classroom', 'library', 'canteen'], KISI = ['teacher', 'student'], YERLER = [...ODA, 'playground'];
  const SIRA = ['school', 'library', 'canteen', 'teacher', 'classroom', 'playground', 'student'];      // upright: four short words, then three long ones
  const SURE = 750, TUVAL = { teacher: 1000 / 1810, student: 1100 / 1795 };      // the camera, ms; a figure's canvas: its width for its height
  const pts = l => 'M' + l.map(p => p.join(' ')).join('L') + 'Z', kare = ([x, y, w, h]) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

  // the flag (its own measures: height 100, width 150) in 25 strips, each a little behind the one before it: it waves. The star's one point looks to the pole
  const bayrak = () => {
    const y = [...Array(10)].map((_, i) => { const a = Math.PI + i * Math.PI / 5, r = i % 2 ? 12.5 * .382 : 12.5; return (82.1 + r * Math.cos(a)).toFixed(2) + ' ' + (50 + r * Math.sin(a)).toFixed(2); });
    const ic = '<rect width="150" height="100" fill="#e30a17"/><circle cx="50" cy="50" r="25" fill="#fff"/><circle cx="56.250" cy="50" r="20" fill="#e30a17"/><path d="M' + y.join('L') + 'Z" fill="#fff"/>';
    return [...Array(25)].map((_, i) => '<g class="gz-dilim" style="--i:' + i + '"><svg x="' + i * 6 + '" y="0" width="6.600" height="100" viewBox="' + i * 6 + ' 0 6.600 100">' + ic + '<rect class="gz-kivrim" width="150" height="100" fill="#4a0208"/></svg></g>').join('');
  };

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]]));
    const KELIME = [...c.kelimeler.map(k => k[0])].sort((a, b) => SIRA.indexOf(a) - SIRA.indexOf(b)), SOR = KELIME.filter(k => k !== 'school'), N = asama === 1 ? KELIME.length : SOR.length;
    const figur = (k, ad, pozlar) => '<div class="gz-kisi" data-k="' + k + '" data-poz="dur" role="img" aria-label="' + ad + '"><i class="gz-golge" aria-hidden="true"></i><div class="gz-ic">' +
      pozlar.map(([p, r]) => '<img class="' + p + '" src="' + RESIM(r) + '" alt="" draggable="false">').join('') + '</div></div>';
    c.stage.innerHTML = '<div class="ev gz asama-' + asama + '" lang="tr"><div class="ev-sahne"><div class="gz-dunya">' + englishSahne.zemin() + '<div class="ev-oda gz-resim" role="img" aria-label="İçi görünen bir okul"></div>' +
      '<i class="ev-bulut" aria-hidden="true"><b></b><b></b></i><svg class="gz-svg gz-arka" aria-hidden="true"></svg>' +
      figur('teacher', 'Öğretmen', [['dur', 'ogretmen'], ['salla', 'ogretmen-salla'], ['kol', 'ogretmen-kol']]) + figur('student', 'Efe', [['dur', 'efe'], ['zipla', 'efe-zipla']]) +
      '<svg class="gz-svg gz-on" aria-hidden="true"></svg></div><p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye ya da okula dokun.' : 'Duyduğun yere ya da kişiye dokun.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler"' + (asama === 2 ? ' aria-hidden="true"' : '') + '>' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '"' + (asama === 2 ? ' tabindex="-1"' : '') + '>' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const dunya = $('.gz-dunya'), sahne = $('.ev-sahne'), alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla'), ad = $('.ev-ad'), bar = englishUstBar.kur(root, N);
    const dugme = Object.fromEntries([...root.querySelectorAll('.ev-dugme')].map(b => [b.dataset.k, b])), kisi = Object.fromEntries(KISI.map(k => [k, $('.gz-kisi[data-k="' + k + '"]')]));
    bar.biten(0);

    /* ---------- the school ---------- */
    let geo = null, tur = '', isim = '', kamera = { k: '', z: 1 };
    function ciz(M) {      // what is drawn in the picture's own pixels
      const kutup = '0 0 ' + M.w + ' ' + M.h, dis = 'M-900-900H' + (M.w + 900) + 'V' + (M.h + 900) + 'H-900Z', [bx, by, bh] = M.direk;
      $('.gz-arka').setAttribute('viewBox', kutup); $('.gz-on').setAttribute('viewBox', kutup);
      $('.gz-arka').innerHTML = '<defs><linearGradient id="gz-i" x2="0" y2="1"><stop stop-color="#fff3b8" stop-opacity=".62"/><stop offset=".45" stop-color="#ffeeb0" stop-opacity=".2"/><stop offset="1" stop-color="#ffe9a0" stop-opacity=".04"/></linearGradient>' +
        '<radialGradient id="gz-p"><stop stop-color="#fffbd0" stop-opacity=".5"/><stop offset="1" stop-color="#fff3a0" stop-opacity=".1"/></radialGradient>' +
        '<clipPath id="gz-d"><path clip-rule="evenodd" d="' + dis + pts(M.bina) + '"/></clipPath><linearGradient id="gz-y" gradientUnits="userSpaceOnUse" x2="0" y1="' + (M.yer - 260) + '" y2="' + M.yer + '"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
        '<mask id="gz-m" maskUnits="userSpaceOnUse" x="-300" y="-300" width="' + (M.w + 600) + '" height="' + (M.h + 600) + '"><path fill="url(#gz-y)" d="M-300-300H' + (M.w + 300) + 'V' + M.yer + 'H-300Z"/></mask></defs>' +
        '<g class="gz-isik" data-k="school"><g mask="url(#gz-m)"><g clip-path="url(#gz-d)"><path class="gz-hale" d="' + pts(M.bina) + '"/></g><path class="gz-bina" d="' + pts(M.bina) + '"/></g>' + M.cam.map(q => '<path class="gz-cam" d="' + pts(kare(q)) + '"/>').join('') + '</g>' +
        ODA.map(k => '<g class="gz-isik gz-oda" data-k="' + k + '"><path fill="url(#gz-i)" d="' + pts(kare(M.oda[k])) + '"/></g>').join('') +
        '<g class="gz-isik" data-k="playground"><path fill="url(#gz-p)" d="' + pts(M.park) + '"/></g>' +
        '<g class="gz-bayrak" transform="translate(' + bx + ' ' + by + ') scale(' + bh / 100 + ')">' + bayrak() + '</g>';
      $('.gz-on').innerHTML = '<path class="gz-karart" fill-rule="evenodd"/>' + YERLER.map(k => '<path class="gz-cerceve" data-k="' + k + '" d="' + pts(k === 'playground' ? M.park : kare(M.oda[k])) + '"/>').join('');
      $('.gz-karart').dataset.dis = dis;
    }
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, gap = W < 420 ? 8 : 10, alcak = H < 480, en = Math.min(W - 20, dik ? 640 : 1160), dar = Math.floor((en - 3 * gap) / 4), genis = Math.floor((en - 2 * gap) / 3), tek = Math.floor((en - 6 * gap) / 7.9);      // 7.9: a long word's button is 1.3 of a short one's
      const bh = Math.round(Math.max(alcak ? 44 : 48, Math.min(H * .07, 62)));
      root.classList.toggle('gz-dik', dik);
      for (const [k, v] of Object.entries({ dar: (dik ? dar : tek) + 'px', genis: (dik ? genis : Math.floor(tek * 1.3)) + 'px', en: en + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.min(bh * .46, (dik ? dar : tek) * .215, 27).toFixed(1) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const M = YER[dik ? 'dik' : 'yatay'], G = alt.offsetHeight, ub = $('.ub').offsetTop + 42;
      if (tur !== M.ad) {
        tur = M.ad;
        for (const e of [$('.gz-resim'), $('.ev-zemin')]) e.style.backgroundImage = 'url("' + RESIM('okul-' + tur) + '")';
        ciz(M);
      }
      const adH = Math.max(32, Math.min(W * .092, H * .075, 54));
      geo = { W, H, M, G, ub, dik, alcak, adH, ...englishSahne.yer(M, W, H, G, alcak ? ub - 34 : ub + (dik ? adH * 1.3 : 8)) };
      const { s, ox, oy, sw, sh, dar: kisa } = geo, X = x => ox + x * s, Y = y => oy + y * s;
      root.style.setProperty('--ev-ad', adH + 'px'); root.style.setProperty('--gz-s', s); root.style.setProperty('--gz-yer', Y(dik ? 2240 : 1222) + 'px'); root.style.setProperty('--gz-ufuk', Y(dik ? 1700 : 900) + 'px');
      sahne.classList.toggle('dar', kisa); sahne.classList.toggle('yatay', !dik);
      for (const e of [$('.gz-resim'), $('.gz-arka'), $('.gz-on')]) kutu(e, ox, oy, sw, sh);
      kutu($('.ev-zemin'), ox, oy + sh - 3, sw, sh);
      { const p = M.park; kutu($('.ev-bulut'), X(0), Y(p[0][1] + (dik ? 90 : 80)), p[2][0] * s, (p[4][1] - p[0][1] - (dik ? 90 : 80)) * s); }
      for (const k of KISI) { const [x, y, h] = M.kisi[k], b = h * s / .994, w = b * TUVAL[k]; kutu(kisi[k], X(x) - w / 2, Y(y) - b * .998, w, b); }
      cek(kamera.k, kamera.z, true);
      if (isim) adYeri();
    }
    // a place's box in the picture [x, y, w, h]
    const kutusu = k => { const { M } = geo, p = M.park; return M.oda[k] || (k === 'playground' ? (M.ad === 'dik' ? [100, 1735, 940, 461] : [470, 925, 860, 271]) : [0, p[0][1], M.w, 10]); };
    // how near: a room fills the window's width, the playground only a little
    const yakinlik = k => { const { W, H, ub, G, s } = geo, [, , w, h] = kutusu(k); return k === 'playground' ? 1.22 : Math.max(1.35, Math.min(2.1, W * .92 / (w * s), (H - ub - (asama === 1 ? G : 0)) * .6 / (h * s))); };
    function cek(k, z, hemen) {
      if (k && z > 1) z = yakinlik(k);
      kamera = { k, z };
      const { M, W, H, G, s, ox, oy, sw, dar, ub } = geo;
      let x1 = 0, y1 = 0;
      if (z > 1) {
        const [a, b, w, h] = kutusu(k), x = ox + (a + w / 2) * s, y = oy + (b + h / 2) * s, son = H - (asama === 1 ? G : 0);
        x1 = W / 2 - z * x; if (!dar || z * sw > W) x1 = Math.min(-z * ox, Math.max(W - z * (ox + sw), x1));
        y1 = Math.max(H - z * (oy + (M.h + 200) * s), Math.min(-z * Math.min(0, oy), ub + (son - ub) * (k === 'playground' ? .62 : .56) - z * y));
      }
      dunya.style.transform = 'translate(' + x1 + 'px,' + y1 + 'px) scale(' + z + ')';
      root.classList.toggle('yakinda', z > 1);
      geo.ekran = (p, q) => [x1 + z * (ox + p * s), y1 + z * (oy + q * s)];
      if (hemen) { dunya.style.transition = 'none'; void dunya.offsetWidth; dunya.style.transition = ''; }
    }
    // the name: in the open sky; with the camera near, or in the sınama, over the place or the person
    function adYeri() {
      const { M, W, H, s, G, ub } = geo, w = ad.offsetWidth, h = ad.offsetHeight;
      const enUst = ub + 6;      // the heading has flown away by then
      let x, y;
      if (kamera.z > 1 || (asama === 2 && isim)) {
        const o = M.kisi[isim], q = o ? [o[0], o[1] - o[2]] : [kutusu(isim)[0] + kutusu(isim)[2] / 2, kutusu(isim)[1]];
        [x, y] = geo.ekran(...q); y -= h * .5 + 8;
      } else [x, y] = geo.ekran(...M.isim);
      ad.style.left = Math.max(10, Math.min(W - w - 10, x - w / 2)) + 'px';
      ad.style.top = Math.max(enUst, Math.min(H - G - h - 4, y - h / 2)) + 'px';
    }
    const yazma = () => { isim = ''; ad.classList.remove('var'); };
    function yaz(k) { yazma(); isim = k; ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k]; adYeri(); void ad.offsetWidth; ad.classList.add('var'); }
    // the lights: these places or people; the rest dims for one place alone
    function yak(liste, karart) {
      for (const e of root.querySelectorAll('.gz-isik')) e.classList.toggle('acik', liste.includes(e.dataset.k));
      for (const k of KISI) kisi[k].classList.toggle('parlak', liste.includes(k));
      const e = $('.gz-karart'), k = liste[0], M = geo.M;
      if (karart) e.setAttribute('d', e.dataset.dis + pts(k === 'playground' ? M.park : kare(M.oda[k])));
      e.classList.toggle('acik', !!karart); e.classList.toggle('yumusak', k === 'playground');
      root.classList.toggle('coskun', liste.includes('school'));
    }
    const parilti = k => { const r = kisi[k] ? kisi[k].getBoundingClientRect() : $('.gz-cerceve[data-k="' + k + '"]').getBoundingClientRect(), a = root.getBoundingClientRect(); if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, r.left - a.left + r.width / 2, r.top - a.top + r.height * .45, { colours: ['#ffe27a', '#ffffff', '#9cc7ee'], symbols: ['✦', '★', '•'], count: 14, spread: 70, fall: 2 }); };
    // Efe jumps n times; the teacher waves for ms
    let hareket = 0;
    const dur = () => { hareket++; for (const k of KISI) { kisi[k].dataset.poz = 'dur'; for (const a of kisi[k].getAnimations({ subtree: true })) if (a.id === 'gz') a.cancel(); } };
    function zipla(n) {
      const bu = hareket, e = kisi.student, ic = e.querySelector('.gz-ic'), golge = e.querySelector('.gz-golge');
      const bir = kalan => {
        if (bu !== hareket) return;
        if (!kalan) { e.dataset.poz = 'dur'; return; }
        ic.animate([{ transform: 'none' }, { transform: 'scale(1.07,.88)' }], { id: 'gz', duration: 130, easing: 'ease-out' });
        later(() => {
          if (bu !== hareket) return;
          cue('hop', { gain: .3 }); e.dataset.poz = 'zipla';
          ic.animate([{ transform: 'scale(.97,1.04)' }, { transform: 'translateY(-20%)', offset: .5, easing: 'cubic-bezier(.5,0,.9,.5)' }, { transform: 'none' }], { id: 'gz', duration: 560, easing: 'cubic-bezier(.1,.6,.4,1)' });
          golge.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.6)', opacity: .5 }, { transform: 'none', opacity: 1 }], { id: 'gz', duration: 560 });
          later(() => { if (bu !== hareket) return; e.dataset.poz = 'dur'; ic.animate([{ transform: 'scale(1.07,.9)' }, { transform: 'none' }], { id: 'gz', duration: 170 }); later(() => bir(kalan - 1), 190); }, 555);
        }, 125);
      };
      bir(n);
    }
    function salla(ms) { const bu = hareket; kisi.teacher.dataset.poz = 'salla'; if (ms) later(() => { if (bu === hareket) kisi.teacher.dataset.poz = 'dur'; }, ms); }
    // what a word does; near: with the camera
    function goster(k, yakin) {
      dur();
      yak([k], yakin && YERLER.includes(k));
      if (yakin) cek(YERLER.includes(k) ? k : '', YERLER.includes(k) ? 2 : 1);
      if (yakin && k === 'student') zipla(2);
      if (yakin && k === 'teacher') salla(2300);
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    // what is under a press: a person (at least 44 px wide), a room, the playground, the building (school), or nothing
    const icinde = (l, x, y) => l.reduce((r, [a, b], i) => { const [d, e] = l[(i + l.length - 1) % l.length]; return (b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a ? !r : r; }, false);
    function neresi(e) {
      const { M, s, ox, oy } = geo, r = root.getBoundingClientRect(), t = new DOMMatrix(getComputedStyle(dunya).transform);
      const x = ((e.clientX - r.left - t.e) / t.a - ox) / s, y = ((e.clientY - r.top - t.f) / t.d - oy) / s, en = 22 / s / t.a;
      for (const k of KISI) { const [a, b, h] = M.kisi[k]; if (Math.abs(x - a) < Math.max(en, h * .19) && y > b - h - 8 && y < b + 14) return k; }
      for (const k of ODA) { const [a, b, w, h] = M.oda[k]; if (x > a - 11 && x < a + w + 11 && y > b - 11 && y < b + h + 11) return k; }
      if (icinde(M.park, x, y)) return 'playground';
      return icinde(M.bina, x, y) ? 'school' : '';
    }
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4, { colours: ['#ffd43b', '#8fbf7a', '#6ea8dc', '#e8606a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      englishUstBar.ucur(root);
      const denenen = new Set();
      let no = 0;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = k => {
        const bu = ++no;
        cue('tap'); sus();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        goster(k, true); yaz(k);
        later(() => { if (bu === no) say(k); }, 300);
        // then all is as before
        later(() => { if (bu !== no) return; yazma(); yak([]); cek('', 1); dugme[k].classList.remove('secili'); }, 3600);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, 2400);
      };
      for (const k of KELIME) dugme[k].onclick = () => sec(k);
      sahne.onclick = e => { const k = neresi(e); if (k && dugme[k]) sec(k); };
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(SOR);
    let soru = -1, yanlis = 0, kilit = true;
    const ipucu = k => { for (const e of root.querySelectorAll('.gz-cerceve, .gz-kisi')) e.classList.toggle('ipucu', e.dataset.k === k); };
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    function sonraki() {
      const k = sorular[++soru];
      ipucu(''); bar.soru(Math.min(soru, N - 1));
      if (soru === N) { $('.ev-baslik p').textContent = 'Bir kez daha bakalım.'; englishUstBar.ucur(root, 'not'); }
      yanlis = 0;
      dur(); yak([]); yazma();
      later(() => { kilit = false; root.dataset.soru = k; say(k); }, 350);
    }
    sahne.onclick = e => {
      if (kilit) return;
      const k = neresi(e), dogru = sorular[soru];
      if (!SOR.includes(k)) return;
      kilit = true;
      delete root.dataset.soru;
      sus();
      if (yanlis === 0 && soru < N) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        const yer = YERLER.includes(k);
        cue('correct'); ipucu(''); goster(k, true);
        later(() => { yaz(k); say(k); parilti(k); }, yer ? SURE : 200);
        later(() => { yazma(); yak([]); cek('', 1); later(soru === sorular.length - 1 ? bitir : sonraki, yer ? SURE + 50 : 150); }, yer ? 3000 : 2500);
      } else {
        cue('wrong');
        yanlis++;
        goster(k, false); yaz(k);
        const e2 = kisi[k]?.querySelector('.gz-ic') || $('.gz-isik[data-k="' + k + '"]');
        e2.animate([0, -7, 7, -4, 4, 0].map(d => ({ translate: d + 'px 0' })), { id: 'gz', duration: 450 });
        later(() => say(k), 350);
        later(() => {
          yak([]); yazma();
          if (yanlis >= 2) ipucu(dogru);
          later(() => { kilit = false; root.dataset.soru = dogru; say(dogru); }, 450);
        }, 1700);
      }
    };
    function bitir() {
      bar.biten(N);
      root.classList.add('bitti');
      dur(); yak(['school', ...ODA]);
      kutla(); salla(0); zipla(5);
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishUstBar.basla(root, { yazi: GOREV, soyle: () => { sus(); trSoyle(GOREV); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 400); } });
    return stop;
  }

  const rozet = () => '<span class="en-renk gz-rozet"><img src="' + RESIM('rozet') + '" alt="" draggable="false"></span>';
  return { oyna, rozet, bayrak };      // bayrak: Teneffüste's flag too (teneffus.js)
})();
englishOyunlar.motor('gezelim', englishGezelim);
