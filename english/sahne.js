// The scene's shared code (the owner's plan, 24.12.2026): a background picture laid into the window, and what gives it depth. A new game with a
// scene uses this one, with evde.css's look (.ev, .derin); the older games (evde.js, kuyruk.js, doga.js) still have their own copy.
// How a scene is planned and looked over: .claude/skills/oyun-sahnesi/. Used by: hareketler.js, yakin.js, daha.js.
// M, a picture's plan: { w, h: its size; x: [left, right], ust, alt: what must be seen, in its pixels; ufuk: the horizon, for the clouds' shadows }
//   katman(bulanik)            the picture, (true: its blurred twin) and the clouds' shadows (HTML; inside the layer the camera moves, if one does)
//   zemin()                    the floor under the picture (HTML; before katman, in the same layer, or a seam shows when the camera is near)
//   bitki(resim)               the two corner plants (HTML; outside that layer). resim(side): the plant's address
//   yer(M, W, H, G, ust, yan)  the picture in a window W × H with G px of buttons below and ust px of bars above (yan: px of buttons on each side): { s, ox, oy, sw, sh, dar }
//                              M.dolu: the picture is never smaller than the window, no blurred twin and no floor under it is needed (the owner, 1.1.2027: every new game; its figures
//                              stand high enough for a phone held sideways: tools/yerlestir.py tells)
//   ser(sahne, M, g, W, H, G)  puts all of these layers there
//   isaret(sahne, M, geo)      tells the trials where the horizon and the front of the floor are (S12, rehber/KARARLAR.md B5; ser does it too): a game that places its picture itself calls it.
//                              M.ufukOran: how big a thing at the horizon is beside one in front (.62 a room; out of doors .45)
//   pus(p)                     the haze (a css filter): 1 far … 0 the middle … −1 near
//   kutu(e, l, t, w, h)        an element's box, in px
//   dokunma({ apple: el, … })  B4 (rehber/KARARLAR.md): where a finger may press each thing (first drawn first): its own box, a small one's at least 44 px round it, unseen; between two
//                              neighbours cut at the middle line. → { bul(clientX, clientY): the thing's name or '', alan: { apple: [l, t, r, b] } }. Called again after each layout; it writes
//                              data-alan (its size) on the element, the trial measures that and not the picture (M14)
//   dugmeler(root, { W, H, ust })   B7: the word buttons (.ev-dugmeler > .tema-dug) on a phone held sideways: one row below when the words fit (17 px letters and more), else half of them on
//                              each side of the scene. → { G: px of buttons below, yan: px taken on each side } for yer(…, yan); null on every other screen: the game lays them out itself.
//                              ust: how far down the bar reaches
//   yanOlcu(en, { W, H, … })   the sizes behind dugmeler, no page needed. en: each word's width at a letter size of 1 px. → { px: the letters, G, yan, and for two sides: bw, kol, sat }
//   altOlcu(en, { W, H, satir, kimlik, tv })  the word buttons below the scene on every other screen (gunluk.js): two rows on an upright phone or tablet, one on a wide screen (two there too when one would make the letters smaller than 22 px); satir: [3, 3] the words in each
//                              row, when the game wants another split; kimlik: true  a game with a card (data-malzeme): the room round its buttons on a tablet and a TV is kimlik.css's (U2), or the last word falls to a row of its own; tv: true  html.tv. → { satir, px: letters, bh, ara, araY: a button's height, between two, between two rows, pay: its padding and edge, gen: the
//                              widest row, G: px of buttons below }. The draft (tools/yerlestir.py) runs these two and yer itself, from this file: a number is changed here and nowhere else
//   basma(dugme, sec, ses)     the one door of the word buttons ({ word: button }): ses(word) as soon as a finger is down (left out: the tap's own sound), sec(word) at the click. Only the first
//                              finger counts, and a second press on the same button within 180 ms is swallowed. The game plays no tap sound of its own then
//   hazir(sahne, [söz, …])     no white flash, no half scene: the scene (<div class="ev-sahne" data-bekle>, hidden) opens softly once all of them are in (its picture, its figure, the
//                              letters: YAZI()), and after 2 s in any case
//   YAZI()                     a promise: the new look's letters are here (measure and lay out once more then)
const englishSahne = (() => {
  const kutu = (e, l, t, w, h) => Object.assign(e.style, { left: l + 'px', top: t + 'px', width: w + 'px', height: h + 'px' });
  const katman = bulanik => '<div class="ev-oda"></div>' + (bulanik ? '<div class="ev-oda ev-bulanik"></div>' : '') + '<i class="ev-bulut" aria-hidden="true"><b></b><b></b></i>';
  const zemin = () => '<i class="ev-zemin" aria-hidden="true"></i>';
  const bitki = resim => ['sol', 'sag'].map(y => '<i class="ev-on ' + y + '" style="background-image:url(\'' + resim(y) + '\')" aria-hidden="true"></i>').join('');
  // as wide as the window, what must be seen always in sight and over the buttons; in a low window all of its height fits (dar: it is narrower)
  function yer(M, W, H, G, ust, yan = 0) {
    const [xa, xb] = M.x, boy = M.alt - M.ust;
    const s = Math.max(M.dolu ? Math.max(W / M.w, H / M.h) : 0, Math.min(Math.max(yan ? 0 : W / M.w, Math.min((W - 2 * yan) / (xb - xa), (H - G - ust) / boy)), (H - G - 12) / boy)), sw = M.w * s, sh = M.h * s;
    const oy = Math.max(Math.min(H - G - M.alt * s, (H - sh) * .7), 12 - M.ust * s);
    return { s, sw, sh, dar: sw < W - 1, ox: sw < W ? (W - sw) / 2 : Math.max(W - sw, Math.min(0, W / 2 - (xa + xb) / 2 * s)),
      oy: M.dolu ? Math.min(0, Math.max(H - sh, oy)) : oy };
  }
  const isaret = (sahne, M, { s, oy }) => Object.assign(sahne.dataset, { ufuk: Math.round(oy + M.ufuk * s), on: Math.round(oy + M.alt * s), ufukOran: M.ufukOran || .62 });
  function ser(sahne, M, { s, ox, oy, sw, sh, dar }, W, H, G) {
    if (M.ufuk) isaret(sahne, M, { s, oy });
    const dik = W / H < 1.15, $ = q => sahne.querySelector(q);
    for (const e of sahne.querySelectorAll('.ev-oda')) kutu(e, ox, oy, sw, sh);
    kutu($('.ev-zemin'), ox, oy + sh - 3, sw, sh);      // 3: less leaves a line of the sky between them on some phones
    kutu($('.ev-bulut'), Math.max(0, ox + (dar ? sw * .03 : 0)), oy + M.ufuk * s, dar ? sw * .94 : W, Math.max(0, H - oy - M.ufuk * s));
    const gw = dik ? W * .4 : Math.min(W * .25, H * .4), gh = gw * 560 / 820, y = H - G + gh * (dik ? .34 : .3);     // their feet behind the buttons
    kutu($('.ev-on.sol'), -gw * .2, y - gh, gw, gh); kutu($('.ev-on.sag'), W - gw * .8, y - gh, gw, gh);
    sahne.classList.toggle('dar', dar);
    sahne.classList.toggle('yatay', !dik);
  }
  const pus = p => p > 0 ? 'contrast(' + (1 - .13 * p) + ') brightness(' + (1 + .06 * p) + ') saturate(' + (1 - .14 * p) + ')' : p < 0 ? 'contrast(' + (1 - .06 * p) + ') saturate(' + (1 - .16 * p) + ')' : 'none';
  function dokunma(ogeler, enAz = 44) {
    let l = [];
    const hesapla = () => { l = Object.entries(ogeler).filter(([, e]) => e).map(([k, e]) => {
        const r = e.getBoundingClientRect(), px = Math.max(0, (enAz - r.width) / 2), py = Math.max(0, (enAz - r.height) / 2);
        return { k, e, r: [r.left, r.top, r.right, r.bottom], a: [Math.max(0, r.left - px), Math.max(0, r.top - py), Math.min(innerWidth, r.right + px), Math.min(innerHeight, r.bottom + py)] };
      });
      l.forEach((p, i) => l.slice(i + 1).forEach(q => {
        if (Math.min(p.a[2], q.a[2]) <= Math.max(p.a[0], q.a[0]) || Math.min(p.a[3], q.a[3]) <= Math.max(p.a[1], q.a[1])) return;
        const ara = [0, 1].map(n => Math.max(q.r[n] - p.r[n + 2], p.r[n] - q.r[n + 2])), n = ara[0] >= ara[1] ? 0 : 1;
        if (ara[n] < 0) return;                             // one lies on the other: the one in front is taken
        const [once, sonra] = p.r[n] < q.r[n] ? [p, q] : [q, p], orta = (once.r[n + 2] + sonra.r[n]) / 2;
        once.a[n + 2] = Math.min(once.a[n + 2], orta); sonra.a[n] = Math.max(sonra.a[n], orta);
      }));
      for (const { e, a } of l) e.dataset.alan = Math.round(a[2] - a[0]) + 'x' + Math.round(a[3] - a[1]);
    };
    hesapla();                                            // (read again at each press: a window still opening, a thing that moved)
    return { bul: (x, y) => { hesapla(); return l.findLast(({ a }) => x >= a[0] && x <= a[2] && y >= a[1] && y <= a[3])?.k || ''; }, get alan() { hesapla(); return Object.fromEntries(l.map(({ k, a }) => [k, a])); } };
  }
  const YAN = { bh: 44, ara: 8, pay: 24, az: 17, cok: 22 };      // a button's height, between two, its padding and edge, its letters
  const topla = (l, f = x => x) => l.reduce((t, x) => t + f(x), 0);
  function yanOlcu(en, { W, H, ust = 58, kenar = 10, alt = 14 }) {
    const { bh, ara, pay, az, cok } = YAN, n = en.length, tek = (W - 2 * kenar - (n - 1) * ara - n * pay) / topla(en);
    if (tek >= az) return { tek: true, px: Math.min(cok, tek), G: 10 + bh + alt, yan: 0 };
    const yari = Math.ceil(n / 2), boy = Math.max(1, Math.floor((H - ust - alt + ara) / (bh + ara))), kol = Math.ceil(yari / boy), sat = Math.ceil(yari / kol);
    const px = Math.max(az, Math.min(cok, (W * .2 - pay) / Math.max(...en))), bw = Math.ceil(Math.max(...en) * px + pay);
    return { tek: false, px, bw, yari, kol, sat, G: 0, yan: Math.ceil(kenar + kol * (bw + ara)) };
  }
  function altOlcu(en, { W, H, satir, kimlik, tv }) {
    const n = en.length, iki = W < 900 && W < H, genis = kimlik && W >= 768 && H >= 600, ara = genis ? 12 : iki ? 8 : 10, araY = genis ? 12 : ara + (iki ? 3 : 0), pay = W < 380 ? 12 : iki ? 18 : 30, yer = W - (kimlik && tv ? 96 : iki && !genis ? 18 : 28), dik = kimlik && tv ? 46 : genis ? 30 : 22, bh = Math.round(Math.max(48, Math.min(H * .07, 62)));
    const secili = satir; satir = satir || (iki && n > 1 ? [Math.ceil(n / 2), Math.floor(n / 2)] : [n]); let b = 0; const l = satir.map(k => en.slice(b, b += k));
    const px = Math.min(iki && W < 600 ? 25 : Math.max(26, Math.min(34, W * .022)), ...l.map(s => (yer - (s.length - 1) * ara - s.length * pay) / topla(s)));
    if (!secili && !iki && n > 3 && px < 22) return altOlcu(en, { W, H, kimlik, tv, satir: [Math.ceil(n / 2), Math.floor(n / 2)] });
    const gen = Math.max(...l.map(s => (s.length - 1) * ara + topla(s, e => Math.max(56, bh, e * px + pay))));
    return { satir, px, bh, ara, araY, pay, gen, G: l.length * bh + (l.length - 1) * araY + dik };
  }
  function dugmeler(root, { W, H, ust = 58 }) {
    const alt = root.querySelector('.ev-alt'), kap = root.querySelector('.ev-dugmeler'), l = [...kap.children], n = l.length;
    alt.classList.remove('yan-tek', 'yan-iki'); kap.removeAttribute('style'); l.forEach(b => { b.style.gridArea = ''; });
    if (H >= 480 || W <= H || !n) return null;
    const x = document.createElement('canvas').getContext('2d'), c = getComputedStyle(l[0]), { bh, ara } = YAN; x.font = c.fontWeight + ' 100px ' + c.fontFamily;
    const en = l.map(b => x.measureText(b.textContent.trim()).width / 100), ver = o => { for (const [k, v] of Object.entries(o)) kap.style.setProperty(k, v); };
    alt.classList.add('yan-tek'); ver({ '--ev-bh': bh + 'px', '--ev-gap': ara + 'px' });
    const p = getComputedStyle(alt), kenar = Math.max(parseFloat(p.paddingLeft), parseFloat(p.paddingRight));
    const o = yanOlcu(en, { W, H, ust, kenar, alt: parseFloat(p.paddingBottom) });
    if (o.tek) { ver({ '--yan-yazi': o.px.toFixed(1) + 'px' }); return { G: alt.offsetHeight, yan: 0 }; }
    alt.classList.replace('yan-tek', 'yan-iki'); const { px, bw, yari, kol, sat } = o;
    ver({ '--yan-yazi': px.toFixed(1) + 'px', 'grid-template': 'repeat(' + sat + ', ' + bh + 'px) / repeat(' + kol + ', ' + bw + 'px) 1fr repeat(' + kol + ', ' + bw + 'px)' });
    l.forEach((b, i) => { const sag = i >= yari, j = sag ? i - yari : i; b.style.gridArea = (j % sat + 1) + ' / ' + (Math.floor(j / sat) + 1 + (sag ? kol + 1 : 0)); });
    return { G: 0, yan: o.yan };
  }
  function basma(dugme, sec, ses = () => { if (typeof playCue === 'function') playCue('tap'); }) {
    const basili = new Set(), son = {}; let yut = null;      // the fingers that are down; when each button was last taken; the button whose next click does not count
    for (const [k, b] of Object.entries(dugme)) {
      b.dataset.cue = 'basma';      // (sounds.js gives no tap of its own on it)
      b.addEventListener('pointerdown', e => {
        const t = performance.now(), fazla = [...basili].some(p => p !== e.pointerId) || t - (son[k] ?? -1e9) < 180;
        basili.add(e.pointerId); if (b.disabled) return;
        if (fazla) { yut = b; return; }
        if (yut === b) yut = null;
        son[k] = t; ses(k);
      });
      b.addEventListener('click', e => {
        if (yut === b) { yut = null; return; }
        if (!e.detail) { const t = performance.now(); if (t - (son[k] ?? -1e9) < 180) return; son[k] = t; ses(k); }      // the keyboard, the TV's remote: no finger went down
        sec(k);
      });
    }
    const kalkti = e => { basili.delete(e.pointerId); if (!Object.values(dugme).some(b => b.isConnected)) for (const t of ['pointerup', 'pointercancel']) removeEventListener(t, kalkti, true); };
    for (const t of ['pointerup', 'pointercancel']) addEventListener(t, kalkti, true);
  }
  const YAZI = () => Promise.all(['600 20px "Baloo 2 Alt"', '700 20px "Baloo 2"', '800 20px "Baloo 2"', '500 20px Lexend'].map(f => document.fonts?.load(f, 'aŞ'))).catch(() => {});
  const hazir = (sahne, sozler) => Promise.race([Promise.allSettled(sozler), new Promise(r => setTimeout(r, 2000))]).then(() => sahne.classList.add('hazir'));
  return { basma, YAZI, hazir, katman, zemin, bitki, yer, ser, isaret, pus, kutu, dokunma, dugmeler, yanOlcu, altOlcu };
})();
