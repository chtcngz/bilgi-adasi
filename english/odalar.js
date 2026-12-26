// Işıkları Yak (Ada 7 · Odalar, 1. etap; the owner, 24.12.2026): a cut-open house at night, all its lights out. Pamuk is a white cat.
// Tanıtım: a word pressed (or its place on the house) puts its light on, Pamuk sits there and the names come up; house: every light on, Pamuk on the roof.
// Sınama · Saklambaç: only the English word is heard, the child presses the place. Right: the light, the camera goes there, Pamuk waves. Wrong: that room
// lights up empty and says its own name. The house itself is not asked (its rooms are all in it).
//   englishOdalar.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// Depth: two layers. Near: the house and its lawn, cut out of the picture (ev-*.webp: dark, and lit; a lit room is a window onto the lit one). Far: the sky, the
// trees and the fence, the house's place filled in (gok-*.webp, with a blurred twin). The camera moves the near one more than the far one; the corner plants most.
const englishOdalar = (() => {
  const V = '?v=1', RESIM = n => 'assets/images/english/odalar/' + n + '.webp' + V;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Pamuk saklandı! Pamuk nerede?', soyle: 'Pamuk saklandı! Pamuk nerede?' };

  // Pamuk's canvas (all poses): its bottom is the foot line, its middle the body's; boy: the sitting cat's height on it
  const P = { w: 570, h: 615, boy: 601 };
  // the two pictures. x, ust, alt: what must be seen; oda: a room's box; bahce: where the lawn begins (the fence's top outside the house: cit); ev: the walls' left and
  // right; cati: the roof's polygon; pamuk: [feet x, y, height]; ad: the names' middle in the tanıtım; kam: where the camera looks for the garden
  const YER = {
    dik: { ad: 'dik', w: 1125, h: 2000, x: [62, 1064], ust: 330, alt: 1625, ufuk: 1330, cit: 1225, bahce: 1401, ev: [128, 998],
      oda: { bedroom: [152, 723, 401, 327], bathroom: [572, 723, 402, 327], 'living room': [152, 1072, 401, 328], kitchen: [572, 1072, 402, 328] },
      cati: [[190, 518], [768, 518], [768, 462], [866, 462], [866, 518], [938, 518], [1038, 712], [88, 712]],
      pamuk: { bedroom: [365, 966, 150], bathroom: [838, 1043, 158], 'living room': [375, 1374, 165], kitchen: [650, 1388, 158], garden: [565, 1596, 200], house: [480, 530, 158], son: [640, 1612, 370] },
      isim: { house: [700, 260], '': [562, 392] }, kam: [540, 1490] },
    yatay: { ad: 'yatay', w: 2630, h: 1295, x: [880, 1700], ust: 88, alt: 1050, ufuk: 850, cit: 755, bahce: 890, ev: [938, 1640],
      oda: { bedroom: [958, 352, 324, 262], bathroom: [1297, 352, 324, 262], 'living room': [958, 631, 324, 263], kitchen: [1297, 631, 324, 263] },
      cati: [[987, 190], [1455, 190], [1455, 145], [1534, 145], [1534, 190], [1592, 190], [1674, 345], [905, 345]],
      pamuk: { bedroom: [1128, 545, 120], bathroom: [1512, 607, 126], 'living room': [1138, 874, 132], kitchen: [1358, 884, 126], garden: [1300, 1036, 160], house: [1032, 200, 112], son: [1360, 1046, 310] },
      isim: { '': [1930, 270] }, kam: [1240, 950] }
  };
  const ODA = ['bedroom', 'bathroom', 'living room', 'kitchen'], HEPSI = [...ODA, 'garden'];
  const YAKIN = 1.07, ZUM = 1.78, SURE = 750;      // the camera: a word of the tanıtım; Pamuk found; ms

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]]));
    const KELIME = c.kelimeler.map(k => k[0]), SOR = KELIME.filter(k => k !== 'house'), N = asama === 1 ? KELIME.length : SOR.length;
    c.stage.innerHTML = '<div class="ev od asama-' + asama + '" lang="tr"><div class="ev-sahne">' +
      '<div class="od-uzak" aria-hidden="true"><div class="ev-oda od-gok"></div><i class="ev-bulut"><b></b><b></b></i><div class="od-yildizlar">' + '<b></b>'.repeat(6) + '</div><div class="ev-oda od-bulanik"></div></div>' +
      '<div class="od-yakin"><i class="od-hale" aria-hidden="true"><b></b></i>' + englishSahne.zemin() + '<div class="od-ev" role="img" aria-label="Gece, içi görünen bir ev"></div>' +
      '<i class="od-bahce od-isik" data-k="garden" aria-hidden="true"></i><i class="od-bahce-yer od-isik" data-k="garden" aria-hidden="true"></i>' + ODA.map(k => '<i class="od-oda od-isik" data-k="' + k + '" aria-hidden="true"></i>').join('') +
      HEPSI.map(k => '<i class="od-cerceve" data-k="' + k + '" aria-hidden="true"></i>').join('') +
      '<div class="od-pamuk" role="img" aria-label="Pamuk"><i class="od-golge" aria-hidden="true"><img class="otur" src="' + RESIM('pamuk-otur-golge') + '" alt="" draggable="false"><img class="salla" src="' + RESIM('pamuk-salla-golge') + '" alt="" draggable="false"></i>' +
      '<div class="od-ic">' + ['otur', 'salla', 'kol', 'zipla'].map(p => '<img class="' + p + '" src="' + RESIM('pamuk-' + p) + '" alt="" draggable="false">').join('') + '</div></div></div>' +
      englishSahne.bitki(y => RESIM('oda-on-' + y)) + '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye ya da eve dokun, ışığı yak.' : 'Pamuk nerede? Duyduğun yere dokun.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler"' + (asama === 2 ? ' aria-hidden="true"' : '') + '>' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '"' + (asama === 2 ? ' tabindex="-1"' : '') + '>' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const sahne = $('.ev-sahne'), uzak = $('.od-uzak'), yakin = $('.od-yakin'), ev = $('.od-ev'), alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla'), ad = $('.ev-ad');
    const pamuk = $('.od-pamuk'), ic = $('.od-ic'), hale = $('.od-hale'), bar = englishUstBar.kur(root, N);
    const dugme = {}, isik = {}, cerceve = {};
    for (const b of root.querySelectorAll('.ev-dugme')) dugme[b.dataset.k] = b;
    for (const k of HEPSI) { isik[k] = [...root.querySelectorAll('.od-isik')].filter(e => e.dataset.k === k); cerceve[k] = [...root.querySelectorAll('.od-cerceve')].find(e => e.dataset.k === k); }
    bar.biten(0);

    /* ---------- the house ---------- */
    let geo = null, tur = '', yer = '', isim = '', kamera = { k: '', z: 1 };      // yer: where Pamuk is; isim: the word written; kamera: the place it looks at
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, kol = dik ? 3 : KELIME.length, gap = W < 420 ? 8 : 10, alcak = H < 480;
      const bw = Math.floor(Math.min((Math.min(W, dik ? 600 : 1100) - 20 - (kol - 1) * gap) / kol, 176)), bh = Math.round(Math.max(alcak ? 44 : 48, Math.min(H * .07, 62)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.min(bh * .46, bw * .185, 27).toFixed(1) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const M = YER[dik ? 'dik' : 'yatay'], G = alt.offsetHeight, ub = $('.ub').offsetTop + 42;
      if (tur !== M.ad) {
        tur = M.ad;
        const u = n => 'url("' + RESIM(n) + '")';
        $('.od-gok').style.backgroundImage = u('gok-' + tur); $('.od-bulanik').style.backgroundImage = u('gok-' + tur + '-bulanik');
        for (const e of [ev, $('.ev-zemin')]) e.style.backgroundImage = u('ev-' + tur + '-karanlik');
        for (const k of HEPSI) for (const e of isik[k]) e.style.backgroundImage = u('ev-' + tur + '-isikli');
        const x = M.cati.map(q => q[0]), x0 = Math.min(...x), en = Math.max(...x) - x0, y0 = Math.min(...M.cati.map(q => q[1])), boy = M.bahce - y0;
        M.hale = [x0, y0, en, boy];
        const [a, b, d, e, f, g, sag, sol] = M.cati, [l, r] = M.ev;
        hale.firstChild.style.clipPath = 'polygon(' + [a, b, d, e, f, g, sag, [r, sag[1]], [r, M.bahce], [l, M.bahce], [l, sol[1]], sol].map(q => ((q[0] - x0) / en * 100).toFixed(2) + '% ' + ((q[1] - y0) / boy * 100).toFixed(2) + '%').join(',') + ')';
      }
      const ust = alcak ? ub - 34 : dik ? ub + 6 : $('.ev-baslik').offsetTop + $('.ev-baslik').offsetHeight;
      geo = { W, H, M, G, ub, dik, alcak, ...englishSahne.yer(M, W, H, G, ust) };
      if (!dik) geo.oy = Math.max(H - G - M.alt * geo.s, 12 - M.ust * geo.s);      // wide: the garden stands on the buttons
      // an upright tablet, a very small phone: little sky between the heading and the roof. The house comes down a little, and once a word is out
      // the heading's second line gives its place to the word's name
      const adH = Math.max(34, Math.min(W * .1, H * .085, 58)), sikisik = dik && geo.oy + 468 * geo.s < $('.ev-baslik').offsetTop + $('.ev-baslik').offsetHeight + adH + 6;
      if (sikisik) geo.oy += 22 * geo.s;
      geo.sikisik = sikisik; root.classList.toggle('sikisik', sikisik);
      const { s, ox, oy, sw, sh } = geo, X = x => ox + x * s, Y = y => oy + y * s;
      root.style.setProperty('--od-ufuk', Y(M.ufuk + 40) + 'px');
      englishSahne.ser(sahne, M, geo, W, H, G);
      kutu($('.ev-bulut'), Math.min(0, ox), 0, Math.max(W, sw), Y(M.ufuk) * .62);
      kutu($('.od-yildizlar'), ox, oy, sw, sh);
      kutu(ev, ox, oy, sw, sh); kutu($('.od-bahce'), ox, oy, sw, sh); kutu($('.od-bahce-yer'), ox, oy + sh - 3, sw, sh);
      $('.od-bahce').style.setProperty('--ust', M.bahce / M.h * 100 + '%'); $('.od-bahce').style.setProperty('--alt', (M.bahce + 40) / M.h * 100 + '%');
      for (const k of ODA) {
        const [x, y, w, h] = M.oda[k];
        for (const e of [...isik[k], cerceve[k]]) kutu(e, X(x), Y(y), w * s, h * s);
        for (const e of isik[k]) { e.style.backgroundSize = sw + 'px ' + sh + 'px'; e.style.backgroundPosition = -x * s + 'px ' + -y * s + 'px'; }
      }
      const [gx, gy] = M.kam, gw = (dik ? 760 : 900) * s, gh = (dik ? 270 : 230) * s;
      kutu(cerceve.garden, X(gx) - gw / 2, Y(gy + (dik ? 40 : 30)) - gh / 2, gw, gh);
      { const [x, y, w, h] = M.hale; kutu(hale, X(x), Y(y), w * s, h * s); }
      root.style.setProperty('--ev-ad', adH + 'px');
      geo.adH = adH;
      if (yer) koyPamuk();
      cek(kamera.k, kamera.z, true);
      if (isim) adYeri();
    }
    function koyPamuk() {
      const { M, s, ox, oy, sikisik } = geo, [x0, y, h] = M.pamuk[yer], x = sikisik && yer === 'house' ? 265 : x0, q = h * s / P.boy;      // 265: beside the heading, not under it
      kutu(pamuk, ox + x * s - P.w * q / 2, oy + y * s - P.h * q, P.w * q, P.h * q);
    }
    // the middle of what the camera looks at, in the picture
    const orta = k => { const { M } = geo, o = M.oda[k]; return o ? [o[0] + o[2] / 2, o[1] + o[3] / 2] : k === 'garden' ? M.kam : k === 'house' ? [(M.ev[0] + M.ev[1]) / 2, M.bahce] : [M.w / 2, M.bahce]; };
    // the camera to a place: z near; from 1.2 on it also brings the place to the window's middle
    function cek(k, z, hemen) {
      kamera = { k, z };
      const { M, W, H, s, ox, oy, sw, dar, ub } = geo, [px, py] = orta(k), x = ox + px * s, y = oy + py * s, git = z > 1.2;
      const vx = git ? W / 2 : x, vy = git ? ub + (H - ub) * (k === 'garden' ? .64 : .53) : y, z2 = 1 + (z - 1) * .5;
      const kis = (t, zz) => (dar ? t : Math.min(-zz * ox, Math.max(W - zz * (ox + sw), t)));      // the picture's sides never come into the window
      const x1 = kis(vx - z * x, z), y1 = Math.max(vy - z * y, git ? H - z * (oy + (M.h + 50) * s) : -1e4), pay = x1 + z * x - x;
      yakin.style.transform = 'translate(' + x1 + 'px,' + y1 + 'px) scale(' + z + ')';
      uzak.style.transform = 'translate(' + kis(x + pay * .5 - z2 * x, z2) + 'px,' + (y + (y1 + z * y - y) * .5 - z2 * y) + 'px) scale(' + z2 + ')';
      root.classList.toggle('yakinda', git); root.classList.toggle('cekildi', z > 1);
      geo.ekran = (a, b) => [x1 + z * (ox + a * s), y1 + z * (oy + b * s)];
      if (hemen) { for (const e of [yakin, uzak]) e.style.transition = 'none'; void yakin.offsetWidth; for (const e of [yakin, uzak]) e.style.transition = ''; }
    }
    // the names: in the tanıtım in the open sky; with the camera near, over the room
    function adYeri() {
      const { M, W, H, s, ox, oy, adH, ub, G, sikisik } = geo, kk = (sikisik ? $('.ev-baslik p').getBoundingClientRect().top : $('.ev-baslik').getBoundingClientRect().bottom) - root.getBoundingClientRect().top;
      let x, y, enUst = kk + 2;
      ad.classList.toggle('iki', !geo.dik);
      const w = ad.offsetWidth, h = ad.offsetHeight;
      if (kamera.z > 1.2 || asama === 2 && isim !== 'son') {
        const o = M.oda[isim], q = o ? geo.ekran(o[0] + o[2] / 2, o[1]) : geo.ekran(M.pamuk.garden[0], M.pamuk.garden[1] - M.pamuk.garden[2]);
        [x, y] = q; y -= h * .5 + 10; if (kamera.z > 1.2) { enUst = ub + 8; } 
      } else { const q = M.isim[isim] || M.isim['']; x = ox + q[0] * s; y = oy + q[1] * s; if (sikisik) x = Math.min(x, ox + 745 * s - w / 2); }      // 745: left of the chimney
      ad.style.left = Math.max(10, Math.min(W - w - 10, x - w / 2)) + 'px';
      ad.style.top = Math.max(enUst, Math.min(H - G - h - 4, y - h / 2)) + 'px';
    }
    const yazma = () => { isim = ''; ad.classList.remove('var'); root.classList.remove('adli'); };
    function yaz(k) {
      yazma(); isim = k;
      ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k];
      adYeri(); void ad.offsetWidth; ad.classList.add('var'); root.classList.add('adli');
    }
    const yak = (...liste) => { for (const k of HEPSI) for (const e of isik[k]) e.classList.toggle('acik', liste.includes(k)); };
    const parilti = (x, y, n = 12) => { if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, x, y, { colours: ['#ffe27a', '#ffffff', '#ffd98a'], symbols: ['✦', '★', '•'], count: n, spread: 60, fall: 2 }); };
    const pamukOrta = () => { const r = pamuk.getBoundingClientRect(), a = root.getBoundingClientRect(); return [r.left - a.left + r.width / 2, r.top - a.top + r.height * .5]; };
    // Pamuk comes up at a place in a pose: otur, salla (its arm waves), zipla
    function gel(k, poz) {
      yer = k; koyPamuk();
      pamuk.dataset.poz = poz; pamuk.dataset.yer = k;
      pamuk.classList.add('var');
      ic.animate([{ transform: 'scale(.2,.1)', opacity: 0 }, { transform: 'scale(.94,1.1)', opacity: 1, offset: .55 }, { transform: 'scale(1.05,.95)', offset: .78 }, { transform: 'none' }], { duration: 460, easing: 'ease-out' });
    }
    const gitsin = () => { yer = ''; pamuk.classList.remove('var'); };
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    // the place under a press: a room, the garden, the roof (house), or nothing
    function neresi(e) {
      const { M, s, ox, oy } = geo, r = root.getBoundingClientRect(), t = new DOMMatrix(getComputedStyle(yakin).transform);
      const x = ((e.clientX - r.left - t.e) / t.a - ox) / s, y = ((e.clientY - r.top - t.f) / t.d - oy) / s, pay = 11;
      for (const k of ODA) { const [a, b, w, h] = M.oda[k]; if (x > a - pay && x < a + w + pay && y > b - pay && y < b + h + pay) return k; }
      if (y > M.bahce || (y > M.cit && (x < M.ev[0] || x > M.ev[1]))) return 'garden';
      const [sol, sag] = [M.cati[7][0], M.cati[6][0]];
      return x > sol && x < sag && y > M.cati[2][1] - 10 && y < M.bahce ? 'house' : '';
    }
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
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
        root.classList.toggle('hepsi', k === 'house');
        gitsin(); yak(...(k === 'house' ? HEPSI : [k]));
        cek(k, k === 'house' ? 1 : YAKIN); yaz(k);
        later(() => { if (bu === no) { cue('pop', { gain: .3 }); gel(k, 'otur'); } }, 260);
        later(() => { if (bu === no) say(k); }, 300);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, 2200);
      };
      for (const k of KELIME) dugme[k].onclick = () => sec(k);
      sahne.onclick = e => { const k = neresi(e); if (k && dugme[k]) sec(k); };
      return stop;
    }

    /* ---------- 2: hide and seek ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(SOR);
    let soru = -1, yanlis = 0, kilit = true;
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    const kapat = () => { yak(); yazma(); gitsin(); root.classList.remove('hepsi'); };
    function sonraki() {
      const k = sorular[++soru];
      for (const d in cerceve) cerceve[d].classList.remove('ipucu');
      bar.soru(Math.min(soru, N - 1));
      if (soru === N) { $('.ev-baslik p').textContent = 'Bir kez daha bakalım.'; englishUstBar.ucur(root, 'not'); }
      yanlis = 0;
      kapat();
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
      yak(k);
      if (k === dogru) {
        cue('correct');
        cerceve[k].classList.remove('ipucu');
        cek(k, k === 'garden' ? 1.5 : ZUM);
        later(() => { gel(k, 'salla'); cue('pop', { gain: .35 }); parilti(...pamukOrta(), 14); }, SURE - 150);
        later(() => { yaz(k); say(k); }, SURE + 150);
        later(() => {
          yazma(); parilti(...pamukOrta(), 10); cue('whoosh', { gain: .3 }); gitsin();
          cek('', 1);
          later(() => yak(), 250);
          later(soru === sorular.length - 1 ? bitir : sonraki, SURE + 100);
        }, 3300);
      } else {
        cue('wrong');
        yanlis++;
        yaz(k);
        later(() => say(k), 350);
        later(() => {
          yak(); yazma();
          if (yanlis >= 2) cerceve[dogru].classList.add('ipucu');
          later(() => { kilit = false; root.dataset.soru = dogru; say(dogru); }, 450);
        }, 1700);
      }
    };
    function bitir() {
      bar.biten(N);
      root.classList.add('bitti', 'hepsi');
      yak(...HEPSI);
      gel('son', 'zipla');
      kutla();
      // four jumps on the lawn, then it sits and waves
      const zip = n => {
        if (!n) { pamuk.dataset.poz = 'salla'; return; }
        cue('hop', { gain: .3 });
        pamuk.dataset.poz = 'zipla';
        ic.animate([{ transform: 'scale(1.06,.9)' }, { transform: 'translateY(-34%) scale(.97,1.04)', offset: .45, easing: 'ease-in' }, { transform: 'scale(1.06,.92)', offset: .92 }, { transform: 'none' }], { duration: 640, easing: 'cubic-bezier(.2,.6,.4,1)' });
        later(() => zip(n - 1), 660);
      };
      later(() => zip(4), 480);
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 400); } });
    return stop;
  }

  const rozet = () => '<span class="en-renk od-rozet"><img src="' + RESIM('pamuk-otur') + '" alt="" draggable="false"></span>';
  return { oyna, rozet };
})();
