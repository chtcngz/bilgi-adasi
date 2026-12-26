// Sofrayı Kur (Ada 5 · Yemekler, 1. and 2. etap; the owner's plan card in app/islands/english-5/ISTASYON-PLANI.md, 20.12.2026).
// One dining table: the owner's picture (upright on a phone: the cloth runs off both sides, the legs show; wide on a tablet: the
// whole table, the window, two chairs), the six foods in two staggered rows in the middle of the cloth, the six word buttons (3 × 2, only the
// English word, cream with dark-brown writing) at the bottom, on the floor. The two etaps are the same game with their own six foods.
// - 1 (tanıtım): the table starts empty; a button pressed, its food comes from it to its place on the table (the child sets the
//   table, the owner, 20.12.2026), the word is said, its English and Turkish names shown. A plate on the table or its button
//   pressed again: the plate shakes a little and glows, its names are shown and the word is said again (nothing is set again).
//   When all six are on the table, Atla » becomes Next Stage ▶ (the standard).
// - 2 (sınama): 6 questions, every food once, mixed; the table is empty at every question (the owner: else the answers get easier).
//   The word is said (🔊 on the top left says it again), the child presses its button. Right: the button turns green, the plate
//   comes to the middle of the table, its names shown, then it goes; wrong: no plate, the button shakes with a dull warning edge,
//   the word is said again; after two wrong the right one glows. First tries saved: c.sonuc(word, right). When the six are asked,
//   all six plates come to their places on the table, a celebration, Next Stage ▶.
// - The progress capsule: plain, `3 / 6` and the standard dots.
// englishSofra.oyna(c): c = { stage, asama: 1 | 2, kelimeler: [[en, tr], …], baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishSofra.rozet(k): the etap's picture on the path (HTML): the food k on a cream disc.
const englishSofra = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const V = 1;
  const RESIM = name => 'assets/images/english/yemekler/' + name + '.webp?v=' + V;
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  // the foods' pictures: width / height
  const ORAN = { bread: 673 / 476, egg: 649 / 447, cheese: 649 / 446, butter: 609 / 401, honey: 523 / 488, olive: 475 / 406,
    soup: 490 / 519, rice: 648 / 445, meat: 647 / 445, salad: 593 / 490, cake: 592 / 486, cookie: 609 / 415 };

  /* ---------- the table (fractions of the picture, measured from it) ---------- */
  // arka / on: the cloth's back edge and front fold; arkaX / onX: where the table top is, left and right, at those lines;
  // etek: the cloth's hem (wide: kept just over the buttons); ayak: the legs' feet (upright: the whole table, its feet just over
  // the buttons, the owner, 20.12.2026); duvar / zemin: the wall's and the floor's colours, past the picture
  const MASA = {
    dik: { w: 1728, h: 2304, arka: 0.427, on: 0.589, arkaX: [0, 0.92], onX: [0, 1], etek: 0.72, ayak: 0.885, duvar: '#f2e3c6', zemin: '#d1a574' },
    yatay: { w: 2688, h: 1512, arka: 0.371, on: 0.52, arkaX: [0.228, 0.772], onX: [0.141, 0.859], etek: 0.70, duvar: '#f4e3c5', zemin: '#d8ac7b' }
  };

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1;
    const KELIME = (c.kelimeler || []).map(([en, tr]) => ({ en, tr }));
    const N = KELIME.length;
    const bul = en => KELIME.find(k => k.en === en);

    c.stage.innerHTML = '<div class="rk sf"><h2 id="eng1-prompt" class="sf-baslik" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<div class="rk-alan sf-alan"><div class="sf-sahne"><div class="sf-masa"></div>' +
      KELIME.map(k => '<div class="sf-tabak" data-k="' + esc(k.en) + '"><i class="sf-golge"></i><img src="' + RESIM(k.en) + '" alt="" draggable="false"></div>').join('') +
      '<div class="sf-kart" aria-live="polite"><b lang="en"></b><small lang="tr"></small></div>' +
      '</div>' +
      // the top bar: 🔊 on the left (sınama), the capsule in the middle, Atla » / Next Stage ▶ on the right (tanıtım)
      englishUstBar.html({ toplam: N, sol: asama === 2 ? '<button type="button" class="ub-dugme sf-dinle" aria-label="Tekrar dinle">' + HOPARLOR + '</button>' : '',
        sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="sf-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button><div class="sf-dugmeler">' +
      KELIME.map(k => '<button type="button" class="sf-dugme" data-k="' + esc(k.en) + '" lang="en">' + esc(k.en) + '</button>').join('') +
      '</div></div></div></div>';
    const root = c.stage.querySelector('.sf'), alan = root.querySelector('.sf-alan'), sahne = root.querySelector('.sf-sahne');
    const masa = root.querySelector('.sf-masa');
    const tabaklar = Object.fromEntries([...root.querySelectorAll('.sf-tabak')].map(e => [e.dataset.k, e]));
    const kart = root.querySelector('.sf-kart'), kartEn = kart.querySelector('b'), kartTr = kart.querySelector('small');
    const atla = root.querySelector('.ub-atla'), ileri = root.querySelector('.rk-ileri'), dinle = root.querySelector('.sf-dinle');
    const alt = root.querySelector('.sf-alt'), kutu = root.querySelector('.sf-dugmeler');
    const bar = englishUstBar.kur(root, N);
    const buttons = Object.fromEntries([...root.querySelectorAll('.sf-dugme')].map(b => [b.dataset.k, b]));

    /* ---------- the table: upright, the whole picture's width (its legs show); wide, the picture covers the window; the
       cloth's hem just over the buttons ---------- */
    let geo = null, resimTur = '';
    // where a plate stands: its picture's box (left, top, width, height) and its place in the depth (z). The foods are drawn from
    // high above, the table from low: a plate is shown a little flattened (YATIK) so that it lies on the cloth, its lower rim a
    // little into the cloth (GOM), not standing over it (the owner, 20.12.2026)
    // (wide: the table is seen from lower still, so a little flatter)
    const GOM = 0.05;
    let YATIK = 0.68;
    const kutuBoyu = (k, mw, x, y) => {
      const mh = mw * 0.75, r = ORAN[k] || 1.4;
      const w = r * mh > mw ? mw : mh * r, h = w / r * YATIK;
      return { l: x - w / 2, t: y - h * (1 - GOM), w, h };
    };
    function yerlestir() {
      if (!root.isConnected) return;
      const W = alan.clientWidth, H = alan.clientHeight;
      if (!W || !H) return;
      // the buttons: three in a row, as wide as the room lets them be
      const gap = W < 420 ? 8 : 10;
      const bw = Math.floor(Math.max(92, Math.min((Math.min(W, 600) - 24 - 2 * gap) / 3, 190)));
      const bh = Math.round(Math.max(42, Math.min(H * 0.075, 58)));
      root.style.setProperty('--sf-bw', bw + 'px');
      root.style.setProperty('--sf-bh', bh + 'px');
      root.style.setProperty('--sf-gap', gap + 'px');
      const G = alt.offsetHeight || (2 * bh + gap + 24);
      const tur = W / H < 1.15 ? 'dik' : 'yatay', B = MASA[tur];
      YATIK = tur === 'dik' ? 0.68 : 0.6;
      if (tur !== resimTur) {
        resimTur = tur;
        masa.style.backgroundImage = 'url("' + RESIM(tur === 'dik' ? 'sofra-dikey' : 'sofra-yatay') + '")';
      }
      // the picture covers the window; it moves up or down so that the cloth's hem is just over the buttons
      const A = H - G;
      const s = tur === 'dik' ? W / B.w : Math.max(W / B.w, H / B.h), sw = B.w * s, sh = B.h * s, ox = (W - sw) / 2;
      const oy = tur === 'dik' ? A - 4 - B.ayak * sh : Math.max(H - sh, Math.min(0, A - 6 - B.etek * sh));
      Object.assign(masa.style, { left: ox + 'px', top: oy + 'px', width: sw + 'px', height: sh + 'px' });
      sahne.style.background = 'linear-gradient(180deg, ' + B.duvar + ' 0, ' + B.duvar + ' ' + Math.max(0, oy + 2) + 'px, ' + B.zemin + ' ' + (oy + sh - 2) + 'px, ' + B.zemin + ' 100%)';
      // the table top on the screen: its back edge and front fold, its sides at a depth (never past the window)
      const yb = oy + B.arka * sh, yf = oy + B.on * sh, d = yf - yb;
      const kenar = y => {
        const f = Math.max(0, Math.min(1, (y - yb) / d));
        const l = B.arkaX[0] + (B.onX[0] - B.arkaX[0]) * f, r = B.arkaX[1] + (B.onX[1] - B.arkaX[1]) * f;
        return [Math.max(ox + l * sw, 10), Math.min(ox + r * sw, W - 10)];
      };
      // the staggered rows (the owner, 20.12.2026): the first three foods in the back row, the last three in the front row, each front
      // one in the gap between two back ones; the back row a little narrower (the table narrows to the back: its steps 85 %). The
      // two rows close together (a thin gap) and the group in the middle of the cloth's top, between its back line and its front
      // fold: no plate over either (both orientations, 20.12.2026). Sizes close to one another (the front 8 % bigger); no plate
      // touches another; nothing over the cloth's sides
      const ON = 1.08, DAR = 0.85, ara = Math.max(3, d * 0.04);
      const boy = k => kutuBoyu(k, 1, 0, 0).h;
      const arka = KELIME.slice(0, 3).map(k => k.en), onde = KELIME.slice(3).map(k => k.en);
      const a0 = Math.max(...arka.map(boy)), a1 = Math.max(...onde.map(boy)) * ON;
      const ic = d * 0.97;
      // the width the rows can take: the cloth's top at the back row (the narrower), a margin from the window's sides
      const pay = Math.max(10, W * 0.04);
      const [l0, r0] = kenar(yb + d * 0.3);
      const L = Math.max(l0, pay), R = Math.min(r0, W - pay), span = R - L;
      const mw0 = Math.max(36, Math.min((ic - ara) / (a0 + a1), span / 4.24, 230));
      const mw1 = mw0 * ON;
      // the steps: back plates at -2.2, -0.5, 1.2, front plates at -1.5, 0.5, 2.5 (steps), spread over the room they have
      const step = Math.max(0.68 * mw0, Math.min(mw0, (span - 1.04 * mw0) / 4.7));
      const sol = -2.2 * step - mw0 / 2, sag = 2.5 * step + mw1 / 2, c = (L + R) / 2 - (sol + sag) / 2;
      // the rows' lines: the group's top and bottom in the middle of the cloth's top
      const H0 = a0 * mw0, H1 = a1 * mw0, ust0 = (yb + yf) / 2 - (H0 + ara + H1) / 2;
      const y0 = ust0 + H0 * (1 - GOM), y1 = ust0 + H0 + ara + H1 * (1 - GOM);
      const [l1, r1] = kenar(y1);
      const ust = 60;
      geo = { W, H, A, sw, sh, ox, oy, yb, yf, yer: {} };
      root._geo = geo;
      KELIME.forEach((k, i) => {
        const on = i >= 3, j = on ? i - 3 : i;
        const x = on ? c + (-1.5 + 2 * j) * step : c + (-0.5 + (j - 1) * 2 * DAR) * step;
        geo.yer[k.en] = kutuBoyu(k.en, on ? mw1 : mw0, x, on ? y1 : y0);
        geo.yer[k.en].z = on ? 3 : 2;
      });
      // the middle of the table (sınama): one plate, bigger
      const yc = yb + 0.78 * d, mwc = Math.min(mw1 * 1.45, (r1 - l1) * 0.5, (yc - ust - 10) / 0.75, 320);
      geo.orta = {};
      for (const k of KELIME) { geo.orta[k.en] = kutuBoyu(k.en, mwc, (l1 + r1) / 2, yc); geo.orta[k.en].z = 4; }
      // the names' card: on the wall, between the top bar and the back plates
      const arkaUst = Math.min(...KELIME.slice(0, 3).map(k => geo.yer[k.en].t));
      const kh = kart.offsetHeight || 60;
      geo.kart = Math.max(ust + 2, Math.min((ust + arkaUst) / 2 - kh / 2, arkaUst - kh - 6));
      kart.style.top = geo.kart + 'px';
      root.style.setProperty('--sf-fs', Math.max(70, Math.min(mw1, 160)) + 'px');
      for (const [k, e] of Object.entries(tabaklar)) if (e.dataset.nerede) koy(k, e.dataset.nerede);
    }
    function koy(k, nerede) {
      const e = tabaklar[k], r = nerede === 'orta' ? geo.orta[k] : geo.yer[k];
      e.dataset.nerede = nerede;
      Object.assign(e.style, { left: r.l + 'px', top: r.t + 'px', width: r.w + 'px', height: r.h + 'px', zIndex: r.z });
    }

    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);
    yerlestir();

    /* ---------- a plate: it comes from its button to its place; a press shakes it and makes it glow ---------- */
    let anims = [];
    const anim = (el, kf, o) => { const a = el.animate(kf, o); anims.push(a); return a; };
    function getir(k, nerede, ms = 640) {
      if (!geo) yerlestir();
      koy(k, nerede);
      const e = tabaklar[k], r = nerede === 'orta' ? geo.orta[k] : geo.yer[k];
      const b = buttons[k].getBoundingClientRect(), a = alan.getBoundingClientRect();
      const bx = b.left + b.width / 2 - a.left, by = b.top + b.height / 2 - a.top;
      const dx = bx - (r.l + r.w / 2), dy = by - (r.t + r.h / 2), s0 = Math.min(0.5, b.height * 1.3 / r.h);
      e.classList.add('masada');
      // a soft arc up from the button, then down onto the cloth with a little settle
      return anim(e, [{ opacity: 0, transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(' + s0 + ')' },
        { opacity: 1, transform: 'translate(' + dx * 0.45 + 'px, ' + (dy * 0.45 - Math.min(60, r.h * 0.5)) + 'px) scale(' + ((s0 + 1) / 2) + ')', offset: 0.5 },
        { opacity: 1, transform: 'translateY(-4px) scale(1.03)', offset: 0.85 }, { opacity: 1, transform: 'none' }],
        { duration: ms, easing: 'cubic-bezier(.35,.55,.4,1)' });
    }
    function kaldir(k) {
      const e = tabaklar[k];
      const a = anim(e, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-10px) scale(.92)' }], { duration: 320, easing: 'ease-in', fill: 'forwards' });
      a.onfinish = () => { e.classList.remove('masada', 'parla'); delete e.dataset.nerede; a.cancel(); };
    }
    function salla(k) {
      const e = tabaklar[k];
      anim(e, [{ transform: 'none' }, { transform: 'rotate(-5deg)', offset: 0.2 }, { transform: 'rotate(4deg)', offset: 0.45 },
        { transform: 'rotate(-2.5deg)', offset: 0.7 }, { transform: 'none' }], { duration: 560, easing: 'ease-in-out' });
      parlat(k);
    }
    function parlat(k, ms = 1500) {
      const e = tabaklar[k];
      e.classList.remove('parla'); void e.offsetWidth; e.classList.add('parla');
      clearTimeout(e._parla);
      e._parla = setTimeout(() => e.classList.remove('parla'), ms);
    }
    // the names: English and Turkish, on the wall over the table
    let kartT = 0;
    function adlar(k, ms = 1700) {
      const w = bul(k);
      kartEn.textContent = w?.en || k;
      kartTr.textContent = w?.tr || '';
      kart.classList.add('acik');
      anim(kart, [{ opacity: 0, transform: 'translateY(8px) scale(.7)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'cubic-bezier(.3,.7,.4,1.3)' });
      clearTimeout(kartT);
      kartT = later(() => kart.classList.remove('acik'), ms);
    }

    /* ---------- the progress capsule ---------- */
    const ilerle = (n, simdi) => simdi == null ? bar.biten(n) : bar.soru(simdi);

    /* ---------- the end ---------- */
    function stop() {
      live.on = false;
      for (const a of anims) a.cancel();
      anims = [];
      for (const e of Object.values(tabaklar)) clearTimeout(e._parla);
      sus(); ro.disconnect(); live.timers.forEach(clearTimeout);
    }
    function kutla() {
      cue('island', { gain: 0.7 });
      if (!geo || typeof ingilizceOyunlari === 'undefined') return;
      const y = Math.min(...KELIME.map(k => geo.yer[k.en].t));
      ingilizceOyunlari.parca.pieces(alan, geo.W / 2, y,
        { colours: ['#f59f00', '#e8432f', '#8fbf4a', '#f6d743', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(80, geo.W * 0.35), fall: 10 });
    }

    /* ---------- 1: the foods come one by one; then any plate or lit button can be pressed ---------- */
    if (asama === 1) {
      const gelen = new Set();
      let hazir = false;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      const yolda = new Set();
      // a plate already on the table: it shakes, glows, its names, the word again (nothing is set again)
      const goster = k => { if (!gelen.has(k)) return; cue('tap'); sus(); salla(k); adlar(k); say(k); };
      // a button pressed: its plate comes from it to its place on the table (the owner: the child sets the table, 20.12.2026)
      const gel = k => {
        if (gelen.has(k)) { goster(k); return; }
        if (yolda.has(k)) return;
        yolda.add(k);
        const b = buttons[k];
        cue('tap');
        sus();
        b.classList.add('geliyor');
        getir(k, 'yer');
        later(() => {
          yolda.delete(k);
          gelen.add(k);
          cue('pop', { gain: 0.45 });
          b.classList.remove('geliyor');
          b.classList.add('yapildi');
          parlat(k, 1300);
          adlar(k, 1500);
          sus(); say(k);
          ilerle(gelen.size);
          if (gelen.size === N && !hazir) {
            hazir = true;
            later(() => {
              kutla();
              atla.innerHTML = 'Next Stage ▶';
              atla.setAttribute('aria-label', 'Next Stage');
              atla.classList.add('git');
            }, 700);
          }
        }, 640);
      };
      for (const [k, b] of Object.entries(buttons)) b.onclick = () => gel(k);
      for (const [k, e] of Object.entries(tabaklar)) e.onclick = () => goster(k);
      ilerle(0);
      return stop;
    }

    /* ---------- 2: 6 questions, every food once; the table empty at every question ---------- */
    const sorular = mix(KELIME.map(k => k.en));
    let soru = -1, yanlis = 0, kilit = true;
    const sor = () => { if (soru >= 0 && soru < sorular.length) { sus(); say(sorular[soru]); } };
    dinle.onclick = () => { cue('tap'); sor(); };
    function sonraki() {
      soru++;
      for (const b of Object.values(buttons)) b.classList.remove('dogru', 'yanlis', 'ipucu-kalici');
      if (soru >= sorular.length) { bitir(); return; }
      ilerle(soru + 1, soru);
      yanlis = 0;
      kilit = false;
      root.dataset.soru = sorular[soru];
      later(sor, 350);
    }
    for (const [k, b] of Object.entries(buttons)) b.onclick = () => {
      if (kilit) return;
      const dogru = sorular[soru];
      if (k === dogru) {
        kilit = true;
        delete root.dataset.soru;
        sus();
        cue('correct');
        b.classList.remove('ipucu-kalici');
        b.classList.add('dogru');
        if (yanlis === 0) c.sonuc?.(dogru, true);
        getir(dogru, 'orta', 600);
        later(() => { cue('pop', { gain: 0.45 }); parlat(dogru, 1500); adlar(dogru, 1600); say(dogru); }, 600);
        later(() => kaldir(dogru), 600 + 1750);
        later(sonraki, 600 + 1750 + 380);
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
    // the end: all six plates come to their places on the table, one after another
    function bitir() {
      kilit = true;
      delete root.dataset.soru;
      ilerle(N);
      for (const b of Object.values(buttons)) b.disabled = true;
      KELIME.forEach((k, i) => later(() => { getir(k.en, 'yer', 560); later(() => cue('pop', { gain: 0.35 }), 560); }, i * 260));
      later(() => {
        kutu.style.visibility = 'hidden';
        kutla();
        ileri.hidden = false;
        ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
        ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
      }, N * 260 + 700);
    }
    later(sonraki, 500);
    return stop;
  }

  // the etap's picture on the path: one of its foods on a cream disc
  function rozet(k) {
    return '<span class="en-renk sf-rozet"><img src="' + RESIM(k || 'egg') + '" alt="" draggable="false"></span>';
  }

  return { oyna, rozet };
})();
