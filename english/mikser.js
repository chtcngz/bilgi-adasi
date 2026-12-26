// Meyve Suyu Mikseri (Ada 5 · Meyveler, 1. etap; the owner's plan card in app/islands/english-5/ISTASYON-PLANI.md, 19.12.2026).
// One kitchen: the owner's kitchen picture covers the window (upright on a phone, wide on a tablet), a blender stands on the counter,
// the eight fruits are buttons in a 4 + 4 grid at the bottom (each its cut-out picture on a light ring, no text).
// - A fruit pressed: the lid lifts and tips to the side (never gone), the fruit flies from its button to the jar's mouth and is
//   hidden the moment it goes in, the lid closes, the blender shakes; in the jar (its mask, mikser-hazne.webp, cut from the
//   body picture) juice of the fruit's colour rises, a swirl and foam turn. When it stops, the whole fruit is shown big in front,
//   glowing, with its English and Turkish name, and the word is said. A new press at any moment resets everything at once.
// - 1 (tanıtım): every fruit, in any order; ⏭ Atla on the top right; when all 8 are tried, Atla becomes Next Stage ▶ (the standard).
// - 2 (sınama): 8 questions, every fruit once, mixed: the word is said (🔊 on the top left says it again), the child presses
//   the fruit. Right: the button glows and the juice is made; wrong: the button shakes and the word is said again; after
//   two wrong the right one glows. First tries saved: c.sonuc(word, right). At the end Next Stage ▶.
// - The progress capsule (the owner, 19.12.2026): `3 / 8`, a little glass juice bottle that fills one layer per fruit in the
//   fruit's colour, and the standard dots.
// englishMikser.oyna(c): c = { stage, asama: 1 | 2, kelimeler: [[en, tr], …], baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishMikser.rozet(): the etap's picture on the path (HTML).
const englishMikser = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const V = 1;
  const RESIM = name => 'assets/images/english/meyveler/' + name + '.webp?v=' + V;
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  // the juice's colour of each fruit
  const RENK = { apple: '#f2c14e', banana: '#f6dc8c', orange: '#ff9f2e', pear: '#d9db73', grape: '#8e3b8f', watermelon: '#f2566a', cherry: '#c8283c', lemon: '#fbe962' };

  /* ---------- the pictures (fractions) ---------- */
  // the kitchen: the counter's back and front edge (the blender's feet stand a little behind the middle of it)
  const MUTFAK = { dik: { w: 1728, h: 2304, arka: 0.5, on: 0.68 }, yatay: { w: 2688, h: 1512, arka: 0.59, on: 0.765 } };
  const ayak = m => m.arka + 0.55 * (m.on - m.arka);
  // the blender body (979 × 1709): the jar's mouth, the jar's bottom, the highest the juice goes; the lid (1150 × 627) over the rim
  const GOVDE = { en: 979 / 1709, agizX: 0.434, agizY: 0.035, dip: 0.575, ust: 0.165 };
  const KAPAK = { x: 0.011, y: -0.0855, w: 0.843, oran: 627 / 1150 };

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1;
    const KELIME = (c.kelimeler || []).map(([en, tr]) => ({ en, tr }));
    const N = KELIME.length;
    const bul = en => KELIME.find(k => k.en === en);

    c.stage.innerHTML = '<div class="rk mk"><h2 id="eng1-prompt" class="mk-baslik" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<div class="rk-alan mk-alan"><div class="mk-sahne">' +
      '<div class="mk-mikser"><div class="mk-salla">' +
      '<img class="mk-govde" src="' + RESIM('mikser-govde') + '" alt="" draggable="false">' +
      '<div class="mk-hazne" aria-hidden="true"><div class="mk-sivi"><i class="mk-girdap"></i><i class="mk-kopuk"></i></div></div>' +
      '<img class="mk-kapak" src="' + RESIM('mikser-kapak') + '" alt="" draggable="false">' +
      '</div></div>' +
      '<div class="mk-vitrin" aria-live="polite"><div class="mk-kart"><b lang="en"></b><small lang="tr"></small></div><img alt="" draggable="false"></div>' +
      '</div>' +
      // the top bar: 🔊 on the left (sınama), the capsule in the middle, Atla » / Next Stage ▶ on the right (tanıtım)
      englishUstBar.html({ toplam: N, sol: asama === 2 ? '<button type="button" class="ub-dugme mk-dinle" aria-label="Tekrar dinle">' + HOPARLOR + '</button>' : '',
        sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="mk-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button><div class="mk-dugmeler">' +
      KELIME.map(k => '<button type="button" class="mk-dugme" data-k="' + esc(k.en) + '" lang="en" aria-label="' + esc(k.en) + '">' +
        '<img src="' + RESIM(k.en) + '" alt="" draggable="false"></button>').join('') +
      '</div></div></div></div>';
    const root = c.stage.querySelector('.mk'), alan = root.querySelector('.mk-alan'), sahne = root.querySelector('.mk-sahne');
    const mikser = root.querySelector('.mk-mikser'), salla = root.querySelector('.mk-salla'), kapak = root.querySelector('.mk-kapak');
    const sivi = root.querySelector('.mk-sivi'), girdap = root.querySelector('.mk-girdap'), kopuk = root.querySelector('.mk-kopuk');
    const vitrin = root.querySelector('.mk-vitrin'), vitrinResim = vitrin.querySelector('img'), kartEn = vitrin.querySelector('b'), kartTr = vitrin.querySelector('small');
    const atla = root.querySelector('.ub-atla'), ileri = root.querySelector('.rk-ileri'), dinle = root.querySelector('.mk-dinle');
    const alt = root.querySelector('.mk-alt'), kutu = root.querySelector('.mk-dugmeler');
    const bar = englishUstBar.kur(root, N);
    bar.el.querySelector('.ub-yazi').insertAdjacentHTML('afterend', sise(N));     // the bottle that fills, in the capsule
    const katmanlar = [...root.querySelectorAll('.mk-sise-katman')];
    const buttons = Object.fromEntries([...root.querySelectorAll('.mk-dugme')].map(b => [b.dataset.k, b]));

    /* ---------- the kitchen: the picture covers the window; the counter stays over the grid ---------- */
    let geo = null, resimTur = '';
    function yerlestir() {
      if (!root.isConnected) return;
      const W = alan.clientWidth, H = alan.clientHeight;
      if (!W || !H) return;
      // the buttons: four in a row, as big as the room lets them be
      const gap = W < 420 ? 8 : 10;
      const k = Math.floor(Math.max(54, Math.min((Math.min(W, 620) - 24 - 3 * gap) / 4, H * 0.15, 118)));
      root.style.setProperty('--mk-k', k + 'px');
      root.style.setProperty('--mk-gap', gap + 'px');
      const G = alt.offsetHeight || (2 * k + gap + 24);
      const tur = W / H < 1.15 ? 'dik' : 'yatay', M = MUTFAK[tur];
      if (tur !== resimTur) { resimTur = tur; sahne.style.backgroundImage = 'url("' + RESIM(tur === 'dik' ? 'mutfak-dikey' : 'mutfak-yatay') + '")'; }
      // cover; up and down, the counter is kept just over the grid (on an upright phone a gap stays between them, the owner)
      const s = Math.max(W / M.w, H / M.h), sw = M.w * s, sh = M.h * s;
      const hedef = H - G - (tur === 'dik' ? Math.max(18, H * 0.05) : 10);
      const oy = Math.max(H - sh, Math.min(0, hedef - ayak(M) * sh));
      sahne.style.backgroundSize = sw + 'px ' + sh + 'px';
      sahne.style.backgroundPosition = ((W - sw) / 2) + 'px ' + oy + 'px';
      const foot = Math.min(oy + ayak(M) * sh, H - G - 6);
      // the blender: as tall as the room over the counter lets it be (its lid lifts over it), never too wide
      const ustBosluk = 64;
      let mh = Math.min((foot - ustBosluk) / 1.1, (W * (tur === 'dik' ? 0.46 : 0.3)) / GOVDE.en);
      mh = Math.max(120, mh);
      const mw = mh * GOVDE.en, cx = W * (tur === 'dik' ? 0.38 : 0.42);
      geo = { W, H, foot, mh, mw, x: cx - mw / 2, y: foot - mh };
      Object.assign(mikser.style, { left: geo.x + 'px', top: geo.y + 'px', width: mw + 'px', height: mh + 'px' });
      // the fruit shown big: right of the blender, on the counter, its card over it
      const sag = geo.x + mw, fs = Math.max(70, Math.min(mh * 0.46, (W - sag) * 0.72, W * 0.3));
      const vx = sag + (W - sag) / 2;
      Object.assign(vitrin.style, { left: (vx - fs / 2) + 'px', top: (foot - fs) + 'px', width: fs + 'px', height: fs + 'px' });
      root.style.setProperty('--mk-fs', fs + 'px');
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);
    yerlestir();

    /* ---------- one juice: every timer and animation of it can be stopped at once ---------- */
    let adim = 0, anims = [], ucan = null;
    const anim = (el, kf, o) => { const a = el.animate(kf, o); anims.push(a); return a; };
    function sifirla() {
      adim++;
      for (const a of anims) a.cancel();
      anims = [];
      ucan?.remove();
      ucan = null;
      sivi.style.height = '0%';
      sivi.style.removeProperty('--renk');
      root.classList.remove('calisiyor');
      vitrin.classList.remove('acik');
    }
    const bu = (no, fn) => () => { if (no === adim) fn(); };

    function yap(k, sonra) {
      sifirla();
      sus();
      if (!geo) yerlestir();
      const no = adim, renk = RENK[k] || '#ffb347', b = buttons[k];
      // the lid lifts and tips to the side
      anim(kapak, [{ transform: 'none' }, { transform: 'translate(0, -38%)', offset: 0.45 }, { transform: 'translate(34%, -62%) rotate(58deg)' }],
        { duration: 480, easing: 'ease-out', fill: 'forwards' });
      // the fruit flies from its button to the jar's mouth and is hidden the moment it goes in
      const a = alan.getBoundingClientRect(), r = b.querySelector('img').getBoundingClientRect();
      const bx = r.left - a.left + r.width / 2, by = r.top - a.top + r.height / 2;
      const mx = geo.x + GOVDE.agizX * geo.mw, my = geo.y + GOVDE.agizY * geo.mh;
      const boy = Math.max(r.width, 1), son = geo.mw * 0.36 / boy;
      ucan = document.createElement('img');
      ucan.className = 'mk-ucan';
      ucan.src = RESIM(k);
      ucan.alt = '';
      Object.assign(ucan.style, { left: (bx - r.width / 2) + 'px', top: (by - r.height / 2) + 'px', width: r.width + 'px', height: r.height + 'px' });
      alan.appendChild(ucan);
      const tepe = Math.min(by, my) - Math.max(40, geo.mh * 0.18);
      const t = (x, y, s, d) => 'translate(' + (x - bx) + 'px, ' + (y - by) + 'px) scale(' + s + ') rotate(' + d + 'deg)';
      const ucus = anim(ucan, [
        { transform: t(bx, by, 1, 0), offset: 0 },
        { transform: t((bx + mx) / 2, tepe, (1 + son) / 2 * 1.1, -90), offset: 0.5 },
        { transform: t(mx, my - geo.mh * 0.06, son, -200), offset: 0.88 },
        { transform: t(mx, my + geo.mh * 0.03, son * 0.92, -220), offset: 1 }
      ], { duration: 720, delay: 220, easing: 'cubic-bezier(.35,.1,.45,1)', fill: 'both' });
      ucus.onfinish = () => { if (no === adim) { ucan?.remove(); ucan = null; cue('tap', { gain: 0.5 }); } };
      // the lid closes, the blender runs: a short shake, the juice rises, a swirl and foam turn
      later(bu(no, () => {
        anim(kapak, [{ transform: 'translate(34%, -62%) rotate(58deg)' }, { transform: 'translate(0, -30%)', offset: 0.6 }, { transform: 'none' }],
          { duration: 320, easing: 'ease-in', fill: 'forwards' });
      }), 960);
      later(bu(no, () => {
        sivi.style.setProperty('--renk', renk);
        root.classList.add('calisiyor');
        cue('whoosh', { gain: 0.5 });
        anim(salla, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => ({ transform: i === 0 || i === 10 ? 'none' : 'translate(' + (i % 2 ? -2.2 : 2.2) + 'px, ' + (i % 3 ? 1 : -1) + 'px) rotate(' + (i % 2 ? -0.6 : 0.6) + 'deg)' })),
          { duration: 1250, easing: 'linear' });
        const tam = ((GOVDE.dip - GOVDE.ust) * 100) + '%';
        anim(sivi, [{ height: '0%' }, { height: tam }], { duration: 1050, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
        anim(girdap, [{ transform: 'translate(-50%, 0) scaleY(.32) rotate(0deg)', opacity: 0.85 }, { transform: 'translate(-50%, 0) scaleY(.32) rotate(900deg)', opacity: 0.85 },
          { transform: 'translate(-50%, 0) scaleY(.32) rotate(1080deg)', opacity: 0 }], { duration: 1350, easing: 'cubic-bezier(.3,.2,.6,1)', fill: 'forwards' });
        anim(kopuk, [{ backgroundPositionX: '0px', opacity: 0.95 }, { backgroundPositionX: '-90px', opacity: 0.95 }, { backgroundPositionX: '-110px', opacity: 0.55 }],
          { duration: 1350, easing: 'ease-out', fill: 'forwards' });
      }), 1280);
      // the blender stops: the fruit shown big, glowing, with its names; the word is said
      later(bu(no, () => {
        root.classList.remove('calisiyor');
        const w = bul(k);
        vitrinResim.src = RESIM(k);
        kartEn.textContent = w?.en || k;
        kartTr.textContent = w?.tr || '';
        vitrin.classList.add('acik');
        anim(vitrin, [{ opacity: 0, transform: 'translateY(18px) scale(.4)' }, { opacity: 1, transform: 'translateY(-4px) scale(1.08)', offset: 0.7 }, { opacity: 1, transform: 'none' }],
          { duration: 460, easing: 'cubic-bezier(.3,.7,.4,1.3)' });
        say(k);
        sonra?.(no);
      }), 2600);
      return no;
    }

    /* ---------- the progress capsule ---------- */
    let dolu = 0;
    const ilerle = (n, simdi) => simdi == null ? bar.biten(n) : bar.soru(simdi);
    // one more layer of the bottle, in the fruit's colour
    function doldur(k) {
      const e = katmanlar[dolu++];
      if (!e) return;
      e.style.fill = RENK[k] || '#ffb347';
      e.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 380, easing: 'ease-out' });
    }

    /* ---------- the end ---------- */
    function stop() { live.on = false; adim++; for (const a of anims) a.cancel(); ucan?.remove(); sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }
    function kutla() {
      cue('island', { gain: 0.7 });
      if (!geo || typeof ingilizceOyunlari === 'undefined') return;
      ingilizceOyunlari.parca.pieces(alan, geo.x + geo.mw / 2, geo.y + geo.mh * 0.3,
        { colours: Object.values(RENK).concat('#ffffff'), symbols: ['★', '✦', '•'], count: 30, spread: Math.max(80, geo.W * 0.4), fall: 10 });
    }

    /* ---------- 1: every fruit, in any order ---------- */
    if (asama === 1) {
      const denenen = new Set();
      let hazir = false;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      for (const [k, b] of Object.entries(buttons)) b.onclick = () => {
        cue('tap');
        for (const o of Object.values(buttons)) o.classList.toggle('secili', o === b);
        yap(k, no => {
          if (!denenen.has(k)) { denenen.add(k); b.classList.add('yapildi'); ilerle(denenen.size); doldur(k); }
          later(bu(no, () => b.classList.remove('secili')), 1200);
          if (denenen.size === N && !hazir) {
            hazir = true;
            later(() => {
              kutla();
              atla.innerHTML = 'Next Stage ▶';
              atla.setAttribute('aria-label', 'Next Stage');
              atla.classList.add('git');
            }, 1300);
          }
        });
      };
      ilerle(0);
      return stop;
    }

    /* ---------- 2: 8 questions, every fruit once ---------- */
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
      later(sor, 450);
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
        yap(dogru, no => { doldur(dogru); later(bu(no, sonraki), 2000); });
      } else {
        cue('wrong');
        if (yanlis === 0) c.sonuc?.(dogru, false);
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => b.classList.remove('yanlis'), 700);
        later(sor, 500);
        if (yanlis >= 2) buttons[dogru].classList.add('ipucu-kalici');
      }
    };
    function bitir() {
      kilit = true;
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

  // the capsule's little glass juice bottle: n layers, filled from the bottom
  function sise(n) {
    const ust = 11, alt = 30.5, h = (alt - ust) / n;
    return '<svg class="mk-sise" viewBox="0 0 20 32" aria-hidden="true"><defs><clipPath id="mk-sise-ic">' +
      '<path d="M5 11.5 Q5 9.5 7.5 9 L12.5 9 Q15 9.5 15 11.5 L15 28.5 Q15 30.5 13 30.5 L7 30.5 Q5 30.5 5 28.5 Z"/></clipPath></defs>' +
      '<g clip-path="url(#mk-sise-ic)"><rect x="4" y="8" width="12" height="24" fill="#eef7f8"/>' +
      Array.from({ length: n }, (_, i) => '<rect class="mk-sise-katman" x="4" y="' + (alt - (i + 1) * h).toFixed(2) + '" width="12" height="' + (h + 0.15).toFixed(2) +
        '" fill="none" style="transform-origin: 50% ' + (alt - i * h).toFixed(2) + 'px; transform-box: view-box"/>').join('') + '</g>' +
      '<path d="M8 2.5 h4 v4.5 Q15.5 8 15.5 11.5 L15.5 28.5 Q15.5 31 13 31 L7 31 Q4.5 31 4.5 28.5 L4.5 11.5 Q4.5 8 8 7 Z" fill="none" stroke="#5a3a22" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<rect x="7.3" y="1" width="5.4" height="2.6" rx="1" fill="#8fbf7a" stroke="#5a3a22" stroke-width="1"/>' +
      '<path d="M6.6 13 L6.6 26" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/></svg>';
  }

  // the etap's picture on the path: the blender full of orange juice, an apple in front
  function rozet() {
    return '<span class="en-renk mk-rozet"><span class="mk-rozet-mikser"><img src="' + RESIM('mikser-govde') + '" alt="" draggable="false">' +
      '<i class="mk-rozet-sivi"></i></span><img class="mk-rozet-meyve" src="' + RESIM('apple') + '" alt="" draggable="false"></span>';
  }

  return { oyna, rozet, RENK };
})();
