// Mutfakta İçecekler (Ada 5 · İçecekler, 1. etap; the owner's plan card in app/islands/english-5/ISTASYON-PLANI.md, 20.12.2026).
// Efe's kitchen: the owner's picture covers the window (upright on a phone, wide on a tablet), its counter top split into four equal
// columns: at the back 1 · the closed blue jug (water, milk), 2 · the blender of Meyve Suyu Mikseri (juice, lemonade; mirrored so that
// its spout faces the glass), 3 · nothing (the names float on the clean wall over it), 4 · the hot drinks machine with the closed pot
// on its tray (tea, coffee); in front, under column 3, one empty clear glass. The six word buttons (3 × 2, only the English word)
// sit on the counter's wooden front.
// - A drink pressed: its tool fills the glass (the jug lifts and tips right; the blender takes the fruit (mixed fruit or a lemon),
//   runs, then tips right; the machine runs with a little steam, then the pot lifts and tips left). A curved stream comes down from
//   the spout, the liquid rises in the glass's mask (bardak-maske.webp, the body only) to about 80 %, then the drink's own touch:
//   water and lemonade an ice-blue sparkle (lemonade also bubbles), milk / juice / coffee a foam line, tea and coffee steam. Its
//   English and Turkish names float over the glass, no box, and the word is said. About 1.5–2 s; a new press resets everything at once.
// - 1 (tanıtım): any drink, in any order; Atla » on the top right; when all six are tried, it becomes Next Stage ▶ (the standard).
// - 2 (sınama): 6 questions, every drink once, mixed; the glass empty at each. The word is said (🔊 on the top left says it again).
//   Right: the button turns green, the buttons stay locked, the tool fills the glass, the names, the word again; wrong: no tool, the
//   button shakes with a dull warning edge, the word is said again; after two wrong the right one glows. First tries saved:
//   c.sonuc(word, right). After the six, a celebration and Next Stage ▶.
// - The progress capsule: plain, `3 / 6` and the dots (the current one long, sage green).
// englishIcecek.oyna(c): c = { stage, asama: 1 | 2, kelimeler: [[en, tr], …], baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishIcecek.rozet(): the etap's picture on the path (HTML): the glass full of orange juice.
const englishIcecek = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const V = 1;
  const RESIM = name => 'assets/images/english/icecekler/' + name + '.webp?v=' + V;
  const MEYVE = name => 'assets/images/english/meyveler/' + name + '.webp?v=1';
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  // which tool makes each drink; the drink's colour, its top (foam or surface), how clear it is, its last touch
  const ALET = { water: 'kap', milk: 'kap', juice: 'mikser', lemonade: 'mikser', tea: 'makine', coffee: 'makine' };
  const ICECEK = {
    water: { renk: '#8fcdf0', yuz: '#e3f5ff', saydam: 0.72, efekt: ['isilti'] },
    milk: { renk: '#fbf2df', yuz: '#ffffff', saydam: 0.97, efekt: ['kopuk'] },
    juice: { renk: '#ffa23f', yuz: '#ffe0b3', saydam: 0.93, efekt: ['kopuk'], meyve: RESIM('karisik-meyve') },
    lemonade: { renk: '#f8e47c', yuz: '#fff6c4', saydam: 0.9, efekt: ['kabarcik', 'isilti'], meyve: MEYVE('lemon') },
    tea: { renk: '#b84f16', yuz: '#d9803f', saydam: 0.95, efekt: ['buhar'] },
    coffee: { renk: '#5a3823', yuz: '#c79b6c', saydam: 0.97, efekt: ['kopuk', 'buhar'] }
  };

  /* ---------- the pictures (fractions, measured from them) ---------- */
  // the kitchen: the counter top's back edge and front edge, their left and right ends, the front lip's foot (the buttons go under it)
  const MUTFAK = {
    dik: { w: 1512, h: 2688, arka: 0.50, on: 0.725, arkaX: [0.06, 0.90], onX: [0, 1], dudak: 0.75, duvar: '#f6e8c8', zemin: '#c48a52' },
    yatay: { w: 2688, h: 1512, arka: 0.56, on: 0.735, arkaX: [0.175, 0.83], onX: [0.025, 0.975], dudak: 0.775, duvar: '#f7e9c9', zemin: '#c48a52' }
  };
  // the tools (width / height) and their spouts; the blender is Meyve Suyu Mikseri's body (mirrored: its spout on the right)
  const KAP = { en: 747 / 900, agiz: [0.99, 0.2] };
  const MIKSER = { en: 979 / 1709, agiz: [0.98, 0.05], agizX: 1 - 0.434, agizY: 0.035, dip: 0.575, ust: 0.165 };
  const MAKINE = { en: 551 / 900, emzik: [0.5, 0.52], dugme: [0.72, 0.3], tepsi: 0.83 };
  const DEMLIK = { en: 711 / 800, agiz: [0.03, 0.2] };
  // the glass (900 × 874, the handle on the right): the body's middle, its mouth, the liquid's bottom and its top at ~80 %
  // ICTEPE: where the stream goes into the glass (its back rim, fraction of the glass's height)
  const ICTEPE = 0.035;
  const BARDAK = { en: 900 / 874, orta: 0.369, agizY: 0.124, agizW: 0.68, dip: 0.128, dolu: 0.567 };

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1;
    const KELIME = (c.kelimeler || []).map(([en, tr]) => ({ en, tr }));
    const N = KELIME.length;
    const bul = en => KELIME.find(k => k.en === en);

    c.stage.innerHTML = '<div class="rk ic"><h2 id="eng1-prompt" class="ic-baslik" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<div class="rk-alan ic-alan"><div class="ic-sahne">' +
      '<i class="ic-golge" data-a="kap"></i><i class="ic-golge" data-a="mikser"></i><i class="ic-golge" data-a="makine"></i><i class="ic-golge" data-a="bardak"></i>' +
      '<svg class="ic-akis" aria-hidden="true"><path d=""/></svg>' +
      '<div class="ic-alet ic-kap"><img src="' + RESIM('kapali-kap') + '" alt="" draggable="false"></div>' +
      '<div class="ic-alet ic-mikser"><div class="ic-ayna"><div class="ic-salla">' +
      '<img class="mk-govde" src="' + MEYVE('mikser-govde') + '" alt="" draggable="false">' +
      '<div class="mk-hazne" aria-hidden="true"><div class="mk-sivi"><i class="mk-girdap"></i><i class="mk-kopuk"></i></div></div>' +
      '<img class="mk-kapak" src="' + MEYVE('mikser-kapak') + '" alt="" draggable="false">' +
      '</div></div></div>' +
      '<div class="ic-alet ic-makine"><div class="ic-salla"><img src="' + RESIM('icecek-makinesi') + '" alt="" draggable="false"><i class="ic-isik"></i></div>' +
      '<div class="ic-mbuhar"></div></div>' +
      '<div class="ic-alet ic-demlik"><img src="' + RESIM('demlik') + '" alt="" draggable="false"></div>' +
      '<div class="ic-bardak"><img src="' + RESIM('bardak') + '" alt="" draggable="false">' +
      '<div class="ic-maske"><div class="ic-sivi"></div></div><i class="ic-akis-ic"></i>' +
      '<img class="ic-parlak" src="' + RESIM('bardak') + '" alt="" draggable="false"><div class="ic-efekt"></div></div>' +
      '<div class="ic-ad" aria-live="polite"><b lang="en"></b><small lang="tr"></small></div>' +
      '</div>' +
      // the top bar: 🔊 on the left (sınama), the capsule in the middle, Atla » / Next Stage ▶ on the right (tanıtım)
      englishUstBar.html({ toplam: N, sol: asama === 2 ? '<button type="button" class="ub-dugme ic-dinle" aria-label="Tekrar dinle">' + HOPARLOR + '</button>' : '',
        sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="ic-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button><div class="ic-dugmeler">' +
      KELIME.map(k => '<button type="button" class="ic-dugme" data-k="' + esc(k.en) + '" lang="en">' + esc(k.en) + '</button>').join('') +
      '</div></div></div></div>';
    const root = c.stage.querySelector('.ic'), alan = root.querySelector('.ic-alan'), sahne = root.querySelector('.ic-sahne');
    const el = {
      kap: root.querySelector('.ic-kap'), mikser: root.querySelector('.ic-mikser'), makine: root.querySelector('.ic-makine'),
      demlik: root.querySelector('.ic-demlik'), bardak: root.querySelector('.ic-bardak')
    };
    const mSalla = el.mikser.querySelector('.ic-salla'), kapak = el.mikser.querySelector('.mk-kapak');
    const hSivi = el.mikser.querySelector('.mk-sivi'), girdap = el.mikser.querySelector('.mk-girdap'), hKopuk = el.mikser.querySelector('.mk-kopuk');
    const makSalla = el.makine.querySelector('.ic-salla'), mBuhar = el.makine.querySelector('.ic-mbuhar');
    const akis = root.querySelector('.ic-akis'), akisYol = akis.querySelector('path'), akisIc = root.querySelector('.ic-akis-ic');
    const golge = Object.fromEntries([...root.querySelectorAll('.ic-golge')].map(e => [e.dataset.a, e]));
    const sivi = root.querySelector('.ic-sivi'), efekt = root.querySelector('.ic-efekt');
    const ad = root.querySelector('.ic-ad'), adEn = ad.querySelector('b'), adTr = ad.querySelector('small');
    const atla = root.querySelector('.ub-atla'), ileri = root.querySelector('.rk-ileri'), dinle = root.querySelector('.ic-dinle');
    const alt = root.querySelector('.ic-alt'), kutu = root.querySelector('.ic-dugmeler');
    const bar = englishUstBar.kur(root, N);
    const buttons = Object.fromEntries([...root.querySelectorAll('.ic-dugme')].map(b => [b.dataset.k, b]));

    /* ---------- the kitchen: the picture covers the window, the counter's lip just over the buttons; four columns on the top ---------- */
    let geo = null, resimTur = '';
    const kutu4 = (e, r) => Object.assign(e.style, { left: r.l + 'px', top: r.t + 'px', width: r.w + 'px', height: r.h + 'px' });
    function yerlestir() {
      if (!root.isConnected) return;
      const W = alan.clientWidth, H = alan.clientHeight;
      if (!W || !H) return;
      // the buttons: three in a row, as wide as the room lets them be
      const gap = W < 420 ? 8 : 10;
      const bw = Math.floor(Math.max(92, Math.min((Math.min(W, 600) - 24 - 2 * gap) / 3, 190)));
      const bh = Math.round(Math.max(42, Math.min(H * 0.072, 56)));
      root.style.setProperty('--ic-bw', bw + 'px');
      root.style.setProperty('--ic-bh', bh + 'px');
      root.style.setProperty('--ic-gap', gap + 'px');
      // a long word gets a smaller font so that it fits its button (lemonade on a phone)
      for (const [k, b] of Object.entries(buttons)) b.style.fontSize = Math.round(Math.min(bh * 0.44, 25, (bw - 22) / (k.length * 0.6))) + 'px';
      const G = alt.offsetHeight || (2 * bh + gap + 24);
      const tur = W / H < 1.15 ? 'dik' : 'yatay', M = MUTFAK[tur];
      if (tur !== resimTur) { resimTur = tur; sahne.style.backgroundImage = 'url("' + RESIM(tur === 'dik' ? 'mutfak-dikey' : 'mutfak-yatay') + '")'; }
      // cover; up and down, the counter's lip is kept just over the buttons (they sit on its wooden front)
      const s = Math.max(W / M.w, H / M.h), sw = M.w * s, sh = M.h * s, ox = (W - sw) / 2;
      const oy = Math.max(H - sh, Math.min(0, H - G - 6 - M.dudak * sh));
      sahne.style.backgroundSize = sw + 'px ' + sh + 'px';
      sahne.style.backgroundPosition = ox + 'px ' + oy + 'px';
      sahne.style.backgroundColor = M.duvar;
      // the counter top on the screen; the back row's line (the tools' feet) and the glass's foot
      const yb = oy + M.arka * sh, yf = oy + M.on * sh, d = yf - yb;
      const kenar = f => [Math.max(ox + (M.arkaX[0] + (M.onX[0] - M.arkaX[0]) * f) * sw, 8), Math.min(ox + (M.arkaX[1] + (M.onX[1] - M.arkaX[1]) * f) * sw, W - 8)];
      const ySira = yb + 0.34 * d, yBardak = yb + 0.935 * d;
      // the four columns: as wide as the counter at the back row, never wider than a comfortable reach on a wide screen
      let [L, R] = kenar(0.34);
      const en = Math.min(R - L, W * 0.86);
      L = (L + R - en) / 2; R = L + en;
      const kol = en / 4, x = i => L + kol * (i + 0.5);
      // the names over everything (ust: under the top bar); the tools as tall as the wall lets them be, never past their column
      const ust = 58, adH = Math.max(58, Math.min(H * 0.1, 78));
      const h = Math.max(70, Math.min(ySira - ust - adH - 0.09 * (ySira - ust), kol * 0.96 / MIKSER.en, kol * 1.0 / MAKINE.en, d * 2.6));
      const hKap = Math.min(h * 0.74, kol * 0.92 / KAP.en);
      // the glass: in front, under column 3, about its column's width (15 % smaller than at first, the owner, 20.12.2026)
      const gw = Math.min(kol * 1.5, h * 1.0) * 0.85, gh = gw / BARDAK.en;
      geo = { W, H };
      geo.kap = { l: x(0) - hKap * KAP.en / 2, t: ySira - hKap, w: hKap * KAP.en, h: hKap };
      geo.mikser = { l: x(1) - h * MIKSER.en / 2, t: ySira - h, w: h * MIKSER.en, h };
      geo.makine = { l: x(3) - h * MAKINE.en / 2, t: ySira - h, w: h * MAKINE.en, h };
      const dh = h * 0.42, dw = dh * DEMLIK.en;
      geo.demlik = { l: x(3) - dw / 2, t: geo.makine.t + MAKINE.tepsi * h - dh, w: dw, h: dh };
      geo.bardak = { l: x(2) - BARDAK.orta * gw, t: yBardak - gh, w: gw, h: gh };
      for (const k of ['kap', 'mikser', 'makine', 'demlik', 'bardak']) kutu4(el[k], geo[k]);
      // a soft contact shadow right under each tool and the glass (its foot's middle and width, fractions of its box)
      const TABAN = { kap: [0.57, 0.66], mikser: [0.5, 0.9], makine: [0.5, 0.98], bardak: [BARDAK.orta, 0.56] };
      for (const [k, [fx, fw]] of Object.entries(TABAN)) {
        const r = geo[k], w = r.w * fw, hh = Math.max(7, w * 0.2);
        kutu4(golge[k], { l: r.l + r.w * fx - w / 2, t: r.t + r.h * (k === 'bardak' ? 0.985 : 0.99) - hh / 2, w, h: hh });
      }
      const g = geo.bardak;
      geo.agiz = { x: g.l + BARDAK.orta * g.w, y: g.t + BARDAK.agizY * g.h, w: BARDAK.agizW * g.w };
      geo.dip = g.t + (1 - BARDAK.dip) * g.h - 0.02 * g.h;
      // the names: over column 3, under the top bar, over the highest tool
      const tepe = Math.min(geo.mikser.t - 0.09 * h, geo.makine.t, geo.kap.t, g.t);
      const adY = Math.max(ust, tepe - adH - 4);
      Object.assign(ad.style, { left: Math.max(8 + 60, Math.min(W - 8 - 60, geo.agiz.x)) + 'px', top: adY + 'px', height: adH + 'px' });
      root.style.setProperty('--ic-ad', adH + 'px');
      root.style.setProperty('--ic-gw', gw + 'px');
      akis.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);
    yerlestir();

    /* ---------- one drink: every timer, animation and added piece of it can be stopped at once ---------- */
    let adim = 0, anims = [], ekler = [];
    const anim = (e, kf, o) => { const a = e.animate(kf, o); anims.push(a); return a; };
    const ekle = (yer, cls, html) => { const e = document.createElement('div'); e.className = cls; if (html) e.innerHTML = html; yer.appendChild(e); ekler.push(e); return e; };
    function sifirla() {
      adim++;
      for (const a of anims) a.cancel();
      anims = [];
      for (const e of ekler) e.remove();
      ekler = [];
      sivi.style.height = '0%';
      sivi.className = 'ic-sivi';
      hSivi.style.height = '0%';
      akisYol.setAttribute('d', '');
      akisIc.style.opacity = '0';
      for (const e of Object.values(golge)) e.classList.remove('kalkti');
      akis.style.opacity = '0';
      ad.classList.remove('acik');
      root.classList.remove('calisiyor');
      for (const k of ['kap', 'mikser', 'demlik']) el[k].classList.remove('dokuyor');
    }
    const bu = (no, fn) => () => { if (no === adim) fn(); };

    // where a tool goes to pour: its spout (fractions of its box) at the point t, the tool turned by a degrees
    function dokusDuru(r, agiz, a, t) {
      const rad = a * Math.PI / 180, px = (agiz[0] - 0.5) * r.w, py = (agiz[1] - 0.5) * r.h;
      const qx = px * Math.cos(rad) - py * Math.sin(rad), qy = px * Math.sin(rad) + py * Math.cos(rad);
      return { dx: t.x - (r.l + r.w / 2) - qx, dy: t.y - (r.t + r.h / 2) - qy };
    }
    // one pour: the tool lifts and tips, the stream comes down, the glass fills, the stream stops, the tool goes back.
    // ms: when it starts; returns when the glass is full
    function dok(no, k, alet, agiz, a, t, bas) {
      const r = geo[alet], e = el[alet], i = ICECEK[k];
      const p = dokusDuru(r, agiz, a, t);
      const poz = 'translate(' + p.dx + 'px, ' + p.dy + 'px) rotate(' + a + 'deg)';
      const yarim = 'translate(' + p.dx * 0.55 + 'px, ' + (p.dy * 0.55 - Math.min(24, r.h * 0.12)) + 'px) rotate(' + a * 0.25 + 'deg)';
      const KALK = 380, DOL = 620;
      later(bu(no, () => {
        e.classList.add('dokuyor');
        golge[alet]?.classList.add('kalkti');
        anim(e, [{ transform: 'none' }, { transform: yarim, offset: 0.55 }, { transform: poz }], { duration: KALK, easing: 'cubic-bezier(.4,.1,.4,1)', fill: 'forwards' });
      }), bas);
      // the stream: from the spout, out toward the glass, down to its back rim (behind the glass); inside the glass it goes on
      // (akisIc, over the drink, under the glass's shine) down to the drink's surface, every frame as the drink rises
      const ex = geo.agiz.x + (t.x < geo.agiz.x ? 0.08 : -0.08) * geo.agiz.w, ey = geo.bardak.t + ICTEPE * geo.bardak.h;
      later(bu(no, () => {
        const cx = ex, cy = t.y + (ey - t.y) * 0.08;
        akisYol.setAttribute('d', 'M' + t.x + ' ' + t.y + ' Q' + cx + ' ' + cy + ' ' + ex + ' ' + ey);
        akisYol.style.stroke = i.renk;
        akisYol.style.strokeWidth = Math.max(3, geo.bardak.w * 0.045) + 'px';
        akis.style.opacity = String(Math.min(1, i.saydam + 0.2));
        const L = akisYol.getTotalLength() || 1;
        akisYol.style.strokeDasharray = L + ' ' + L;
        anim(akisYol, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 170, easing: 'ease-in', fill: 'forwards' });
        cue('whoosh', { gain: 0.3 });
        icAkis(no, i, ex, bas + KALK - 40 + 150, bas + KALK + 60 + DOL + 120);
      }), bas + KALK - 40);
      // the glass fills (with bubbles for lemonade while it rises)
      later(bu(no, () => {
        sivi.style.setProperty('--renk', i.renk);
        sivi.style.setProperty('--yuz', i.yuz);
        sivi.style.opacity = String(i.saydam);
        if (i.efekt.includes('kabarcik')) {
          sivi.classList.add('kabarcikli');
          for (let n = 0; n < 7; n++) {
            const b = ekle(sivi, 'ic-kabarcik');
            Object.assign(b.style, { left: (14 + n * 11 + (n % 2) * 4) + '%', animationDelay: (n * 0.13) + 's' });
            b.style.setProperty('--s', String(0.7 + (n % 3) * 0.25));
          }
        }
        anim(sivi, [{ height: '0%' }, { height: (BARDAK.dolu * 100) + '%' }], { duration: DOL, easing: 'cubic-bezier(.3,.4,.5,1)', fill: 'forwards' });
        anim(sivi, [{ transform: 'none' }, { transform: 'translateY(-1.2%)' }, { transform: 'none' }, { transform: 'translateY(-.6%)' }, { transform: 'none' }],
          { duration: DOL + 260, easing: 'ease-in-out' });
      }), bas + KALK + 60);
      // the stream stops (its tail falls into the glass), the tool goes back
      const son = bas + KALK + 60 + DOL;
      later(bu(no, () => {
        const L = akisYol.getTotalLength() || 1;
        anim(akisYol, [{ strokeDashoffset: 0 }, { strokeDashoffset: -L }], { duration: 200, easing: 'ease-in', fill: 'forwards' });
        anim(e, [{ transform: poz }, { transform: yarim, offset: 0.45 }, { transform: 'none' }], { duration: 360, delay: 80, easing: 'cubic-bezier(.4,.1,.4,1)', fill: 'forwards' });
      }), son);
      later(bu(no, () => golge[alet]?.classList.remove('kalkti')), son + 300);
      later(bu(no, () => e.classList.remove('dokuyor')), son + 440);
      return son;
    }

    // the stream inside the glass: from the back rim (ICTEPE) down to the drink's surface; it comes down when the stream reaches
    // the rim (gel, ms from the game's start of this pour) and its tail falls to the surface when the pour ends (git)
    function icAkis(no, i, ex, gel, git) {
      const g = geo.bardak, t0 = performance.now() + 170, gelT = t0 + 130, gitT = t0 - 170 + (git - gel);  // t0: the outer stream has reached the rim
      Object.assign(akisIc.style, { left: ((ex - g.l) / g.w * 100) + '%', width: Math.max(3, g.w * 0.045) + 'px', background: i.renk,
        opacity: String(Math.min(1, i.saydam + 0.15)), top: (ICTEPE * 100) + '%', height: '0' });
      const kare = now => {
        if (!live.on || no !== adim) return;
        const H = el.bardak.offsetHeight || 1, yuz = 1 - BARDAK.dip - sivi.offsetHeight / H;  // the surface, from the glass's top
        const p = Math.max(0, Math.min(1, (now - t0) / (gelT - t0))), q = Math.max(0, Math.min(1, (now - gitT) / 200));
        const ust = ICTEPE + q * (yuz - ICTEPE), alt = ICTEPE + p * (yuz - ICTEPE);
        akisIc.style.top = (ust * 100) + '%';
        akisIc.style.height = Math.max(0, (alt - ust) * 100) + '%';
        if (q < 1) requestAnimationFrame(kare); else akisIc.style.opacity = '0';
      };
      requestAnimationFrame(kare);
    }

    // the drink's last touch: a foam line, an ice-blue sparkle, steam over the glass
    function bitis(k) {
      const i = ICECEK[k];
      if (i.efekt.includes('kopuk')) sivi.classList.add('kopuklu');
      if (i.efekt.includes('isilti')) {
        const yer = [[0.12, 0.3], [0.62, 0.22], [0.22, 0.62], [0.7, 0.55], [0.45, 0.12]];
        yer.forEach(([fx, fy], n) => {
          const s = ekle(efekt, 'ic-isilti', '✦');
          Object.assign(s.style, { left: (fx * 100) + '%', top: (fy * 100) + '%', animationDelay: (n * 0.12) + 's' });
        });
        const d = ekle(efekt, 'ic-damla');
        Object.assign(d.style, { left: '8%', top: '38%' });
      }
      if (i.efekt.includes('buhar')) buhar(efekt, 'ic-buhar', 3);
    }
    function buhar(yer, cls, n) {
      const b = ekle(yer, cls, Array.from({ length: n }, (_, j) =>
        '<svg viewBox="0 0 20 60" style="left:' + (18 + j * 26) + '%;animation-delay:' + (j * 0.35) + 's"><path d="M10 58 C2 48 18 40 10 30 C2 20 18 12 10 2"/></svg>').join(''));
      return b;
    }

    // the names over the glass, no box; the word is said
    function adlar(k) {
      const w = bul(k);
      adEn.textContent = w?.en || k;
      adTr.textContent = w?.tr || '';
      ad.classList.add('acik');
      anim(ad, [{ opacity: 0, transform: 'translate(-50%, 14px)' }, { opacity: 1, transform: 'translate(-50%, 0)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1)' });
      say(k);
    }

    function yap(k, sonra) {
      sifirla();
      sus();
      if (!geo) yerlestir();
      const no = adim, i = ICECEK[k], alet = ALET[k], b = buttons[k];
      const A = geo.agiz, g = geo.bardak;
      let dolu;
      if (alet === 'kap') {
        // the jug: up to the glass's upper left, tipped right
        dolu = dok(no, k, 'kap', KAP.agiz, 52, { x: A.x - A.w * 0.3, y: A.y - g.h * 0.3 }, 0);
      } else if (alet === 'mikser') {
        // the blender (Meyve Suyu Mikseri's way): the lid lifts and tips, the fruit flies in and is hidden, the lid closes, it runs
        anim(kapak, [{ transform: 'none' }, { transform: 'translate(0, -38%)', offset: 0.45 }, { transform: 'translate(34%, -62%) rotate(58deg)' }],
          { duration: 300, easing: 'ease-out', fill: 'forwards' });
        const a = alan.getBoundingClientRect(), r = b.getBoundingClientRect(), m = geo.mikser;
        const bx = r.left - a.left + r.width / 2, by = r.top - a.top + r.height / 2;
        const mx = m.l + MIKSER.agizX * m.w, my = m.t + MIKSER.agizY * m.h;
        const boy = Math.max(40, r.height * 1.3), son = m.w * 0.42 / boy;
        const ucan = document.createElement('img');
        ucan.className = 'ic-ucan';
        ucan.src = i.meyve;
        ucan.alt = '';
        Object.assign(ucan.style, { left: (bx - boy / 2) + 'px', top: (by - boy / 2) + 'px', width: boy + 'px', height: boy + 'px' });
        alan.appendChild(ucan);
        ekler.push(ucan);
        const tepe = Math.min(by, my) - Math.max(30, m.h * 0.16);
        const t = (x, y, s, d) => 'translate(' + (x - bx) + 'px, ' + (y - by) + 'px) scale(' + s + ') rotate(' + d + 'deg)';
        const ucus = anim(ucan, [{ transform: t(bx, by, 1, 0) }, { transform: t((bx + mx) / 2, tepe, (1 + son) / 2, -60), offset: 0.5 },
          { transform: t(mx, my - m.h * 0.05, son, -130), offset: 0.88 }, { transform: t(mx, my + m.h * 0.03, son * 0.9, -150) }],
          { duration: 480, delay: 60, easing: 'cubic-bezier(.35,.1,.45,1)', fill: 'both' });
        ucus.onfinish = () => { if (no === adim) { ucan.style.display = 'none'; cue('tap', { gain: 0.45 }); } };
        later(bu(no, () => anim(kapak, [{ transform: 'translate(34%, -62%) rotate(58deg)' }, { transform: 'translate(0, -30%)', offset: 0.6 }, { transform: 'none' }],
          { duration: 220, easing: 'ease-in', fill: 'forwards' })), 540);
        later(bu(no, () => {
          hSivi.style.setProperty('--renk', i.renk);
          root.classList.add('calisiyor');
          cue('whoosh', { gain: 0.45 });
          anim(mSalla, [0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => ({ transform: n === 0 || n === 8 ? 'none' : 'translate(' + (n % 2 ? -2 : 2) + 'px, ' + (n % 3 ? 1 : -1) + 'px) rotate(' + (n % 2 ? -0.6 : 0.6) + 'deg)' })),
            { duration: 520, easing: 'linear' });
          anim(hSivi, [{ height: '0%' }, { height: ((MIKSER.dip - MIKSER.ust) * 100 * 0.8) + '%' }], { duration: 480, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
          anim(girdap, [{ transform: 'translate(-50%, 0) scaleY(.32) rotate(0deg)', opacity: 0.85 }, { transform: 'translate(-50%, 0) scaleY(.32) rotate(700deg)', opacity: 0.85 },
            { transform: 'translate(-50%, 0) scaleY(.32) rotate(820deg)', opacity: 0 }], { duration: 560, easing: 'cubic-bezier(.3,.2,.6,1)', fill: 'forwards' });
          anim(hKopuk, [{ backgroundPositionX: '0px', opacity: 0.95 }, { backgroundPositionX: '-70px', opacity: 0.9 }, { backgroundPositionX: '-80px', opacity: 0 }],
            { duration: 560, easing: 'ease-out', fill: 'forwards' });
        }), 700);
        later(bu(no, () => root.classList.remove('calisiyor')), 1240);
        // then it tips right, to the glass's upper left, and its jar empties into the glass
        dolu = dok(no, k, 'mikser', MIKSER.agiz, 40, { x: A.x - A.w * 0.36, y: A.y - g.h * 0.42 }, 1200);
        later(bu(no, () => anim(hSivi, [{ height: ((MIKSER.dip - MIKSER.ust) * 100 * 0.8) + '%' }, { height: '0%' }], { duration: 640, easing: 'ease-in', fill: 'forwards' })), 1200 + 420);
      } else {
        // the machine runs: a little shake, its button lights, steam from its spout; then the pot lifts and tips left
        root.classList.add('makine-calisiyor');
        cue('whoosh', { gain: 0.35 });
        anim(makSalla, [0, 1, 2, 3, 4, 5, 6].map(n => ({ transform: n === 0 || n === 6 ? 'none' : 'translate(' + (n % 2 ? -1.5 : 1.5) + 'px, ' + (n % 2 ? 0.6 : -0.6) + 'px)' })),
          { duration: 460, easing: 'linear' });
        buhar(mBuhar, 'ic-buhar ic-buhar-makine', 2);
        later(bu(no, () => root.classList.remove('makine-calisiyor')), 700);
        dolu = dok(no, k, 'demlik', DEMLIK.agiz, -50, { x: A.x + A.w * 0.3, y: A.y - g.h * 0.3 }, 420);
      }
      later(bu(no, () => { bitis(k); adlar(k); cue('pop', { gain: 0.4 }); sonra?.(no); }), dolu + 60);
      return no;
    }

    /* ---------- the progress capsule ---------- */
    const ilerle = (n, simdi) => simdi == null ? bar.biten(n) : bar.soru(simdi);

    /* ---------- the end ---------- */
    function stop() { live.on = false; sifirla(); sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }
    function kutla() {
      cue('island', { gain: 0.7 });
      if (!geo || typeof ingilizceOyunlari === 'undefined') return;
      ingilizceOyunlari.parca.pieces(alan, geo.agiz.x, geo.bardak.t,
        { colours: ['#ffa23f', '#f8e47c', '#bfe3f5', '#8fbf7a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(80, geo.W * 0.35), fall: 10 });
    }

    /* ---------- 1: every drink, in any order ---------- */
    if (asama === 1) {
      const denenen = new Set();
      let hazir = false;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      for (const [k, b] of Object.entries(buttons)) b.onclick = () => {
        cue('tap');
        for (const o of Object.values(buttons)) o.classList.toggle('secili', o === b);
        yap(k, no => {
          if (!denenen.has(k)) { denenen.add(k); b.classList.add('yapildi'); ilerle(denenen.size); }
          later(bu(no, () => b.classList.remove('secili')), 900);
          if (denenen.size === N && !hazir) {
            hazir = true;
            later(() => {
              kutla();
              atla.innerHTML = 'Next Stage ▶';
              atla.setAttribute('aria-label', 'Next Stage');
              atla.classList.add('git');
            }, 1100);
          }
        });
      };
      ilerle(0);
      return stop;
    }

    /* ---------- 2: 6 questions, every drink once; the glass empty at each ---------- */
    const sorular = mix(KELIME.map(k => k.en));
    let soru = -1, yanlis = 0, kilit = true;
    const sor = () => { if (soru >= 0 && soru < sorular.length) { sus(); say(sorular[soru]); } };
    dinle.onclick = () => { cue('tap'); sor(); };
    function sonraki() {
      soru++;
      sifirla();
      for (const b of Object.values(buttons)) b.classList.remove('dogru', 'yanlis', 'ipucu-kalici', 'secili');
      if (soru >= sorular.length) { bitir(); return; }
      ilerle(soru + 1, soru);
      yanlis = 0;
      kilit = false;
      root.dataset.soru = sorular[soru];
      later(sor, 400);
    }
    for (const [k, b] of Object.entries(buttons)) b.onclick = () => {
      if (kilit) return;
      const dogru = sorular[soru];
      if (k === dogru) {
        kilit = true;
        delete root.dataset.soru;
        cue('correct');
        b.classList.remove('ipucu-kalici');
        b.classList.add('dogru');
        if (yanlis === 0) c.sonuc?.(dogru, true);
        yap(dogru, no => later(bu(no, sonraki), 1700));
      } else {
        cue('wrong');
        if (yanlis === 0) c.sonuc?.(dogru, false);
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => b.classList.remove('yanlis'), 900);
        later(sor, 500);
        if (yanlis >= 2) buttons[dogru].classList.add('ipucu-kalici');
      }
    };
    function bitir() {
      kilit = true;
      delete root.dataset.soru;
      ilerle(N);
      for (const b of Object.values(buttons)) b.disabled = true;
      kutu.style.visibility = 'hidden';
      kutla();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    later(sonraki, 500);
    return stop;
  }

  // the etap's picture on the path: the glass full of orange juice
  function rozet() {
    return '<span class="en-renk ic-rozet"><span class="ic-rozet-bardak"><img src="' + RESIM('bardak') + '" alt="" draggable="false"><i class="ic-rozet-sivi"></i></span></span>';
  }

  return { oyna, rozet };
})();
