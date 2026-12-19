// Kimin Şapkası? (English for Kids, Ada 4 · Kural İstasyonu, 1. etap, iyelik: true; the owner and Duet 19.12.2026,
// app/islands/english-4/ISTASYON-PLANI.md, 5. İstasyon): the possessives, taught like Ada 3's Spot Işığında Kim Var? on a night
// stage. Everyone wears a cap; a possessive is shown by its owner touching their cap.
// - The stage: the owner's night stage (iyelik/bg/portrait.webp on a phone held upright, landscape.webp on a tablet or a computer),
//   cut like a cover. In front Efe, the cat, Ela and Zeynep, facing us; at the back, smaller, Dayı and Selin with their backs to us.
//   The pictures are cut from the owner's pose sheets by tools/poz_kes.py, tools/poz/iyelik.json (assets/images/english/iyelik/).
// - Efe always speaks: his bubble ("his hat", "our hats") over his head, said too. A light starts on Efe and slides softly to the
//   owner (on a plural it splits to each one); the others stay a little dim (the front row never too dark). Back to neutral slowly.
//   my     Efe touches his cap                         your 👤  Efe points at Ela; she turns to him, then touches her cap
//   his    Efe, turned away, points back; Dayı         your 👥  … Ela and Zeynep turn to him, then touch their caps
//          (his back to us) touches his cap            our     Efe, Ela and Zeynep face us and touch their caps
//   her    … Selin (her back to us) touches her cap     their   Efe points back; Dayı and Selin touch their caps
//   its    Efe points down at the cat
//   The moves are only for that step: after it everyone goes back to how they stood.
// - 1 (tanıtım): 8 buttons (2 × 4); a tap plays the possessive's step (its Turkish under the bubble). Every button tried: everyone
//   turns to us and cheers (the owner), and ⏭ Atla becomes Next Stage ▶. ⏭ Atla goes on to the sınama at once.
// - 2 (sınama, 8 questions, every possessive once, a new order): only the word is said ("her"; 🔊 says it again), the back row keeps
//   its back to us. The right button: the light slides to the owner, who turns to us and cheers (the cat waves), and Efe's bubble
//   says "her hat". A wrong one shakes and the word is said again; after the second the right one glows. A word's first try is
//   saved (c.sonuc('iy-' + key, right)). After the eighth: everyone cheers, Next Stage ▶.
// - The top bar: ⏭ Atla (tanıtım) and a plain progress capsule in the middle; the dialog's × stays on the top right.
//
// Renkli Şapkalar (2. etap, iyelik: 2; the owner 19.12.2026): 's, on the same stage, lamps and bar. Efe, Ela, Zeynep, Selin and
// Eren (the copper-haired one: Dayı's pictures) stand in one row, facing us, and never leave their places; every cap has its own
// colour (blue, pink, yellow, purple, green: Ada 2's colours).
// - 1 (tanıtım): 5 buttons (Efe's … Eren's); a tap: the spot comes down on that one, who cheers, and Efe's bubble says
//   "Ela's pink hat" (its Turkish under it). Every button tried: everyone cheers at once, Next Stage ▶.
// - 2 (sınama, 5 questions, a new order each time): a question capsule under the top bar says "Pink hat" (one plain colour,
//   never the colour itself, so it gives nothing away; its 🔊 says it). Efe's bubble stays closed until the answer. The right
//   button: the bubble opens on "Ela's pink hat", the spot comes down on her and only she cheers. A wrong one shakes and the
//   stage stays as it is. Saved: c.sonuc('sa-ela', right).
// englishIyelik.oyna(c): c = { stage, asama: 1 | 2, tur: 'sahip' (Renkli Şapkalar) or none, baslik, sonuc(key, right), bitti() }.
// Returns a stop function.
// englishIyelik.rozet(): the etap's picture on the path (HTML).
const englishIyelik = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const V = 3;
  const RESIM = name => 'assets/images/english/iyelik/' + name + '.webp?v=' + V;
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ---------- the stage pictures: where the lamps hang and the feet stand (fractions of the picture) ---------- */
  // lamba: the lamps' lenses (the light comes down from that height); on / arka: the line the front and back row's feet stand on;
  // kenar: the stage's front edge; boy: a child's height in fractions of the picture's height; x: each one's place (a fraction of
  // the picture's width); yakin: how much nearer than a cover the picture is (upright, so the people are bigger on a phone).
  // lambalar: the lamps' x on the truss (a beam comes from the one nearest its target and stays there).
  // The back row (the owner, 19.12.2026): Dayı and Selin side by side in the middle, a little further back and a little smaller,
  // for depth; Selin never between Ela and Zeynep. The front row: the children and the cat.
  const SAHNE_1 = {
    dik: { w: 1512, h: 2688, lamba: 0.15, on: 0.762, arka: 0.675, kenar: 0.8, boy: 0.23, yakin: 1.12,
      lambalar: [0.08, 0.22, 0.4, 0.59, 0.77, 0.92],
      x: { efe: 0.13, kedi: 0.35, ela: 0.64, zeynep: 0.88, dayi: 0.43, selin: 0.545 } },
    yatay: { w: 2688, h: 1512, lamba: 0.22, on: 0.8, arka: 0.69, kenar: 0.845, boy: 0.36, yakin: 1,
      lambalar: [0.125, 0.245, 0.405, 0.57, 0.725, 0.865],
      x: { efe: 0.17, kedi: 0.32, ela: 0.62, zeynep: 0.8, dayi: 0.43, selin: 0.52 } }
  };
  // the people: their height (a child's is 1; the back row is also made smaller by the stage), their poses, the first one
  // (the pictures: a 480 x 560 canvas for a 460 px figure, the feet on y 552; the cat's 480 x 480, 440 px, sitting on y 472)
  const KISI_1 = {
    dayi: { ad: 'Dayı', boy: 1.28, arka: true, ilk: 'arka', pozlar: ['arka', 'arkasapka', 'sevin'] },
    selin: { ad: 'Selin', boy: 0.98, arka: true, ilk: 'arka', pozlar: ['arka', 'arkasapka', 'sevin'] },
    efe: { ad: 'Efe', boy: 1, ilk: 'duz', pozlar: ['duz', 'sapka', 'isaret', 'arka', 'asagi', 'sevin'] },
    kedi: { ad: 'Kedi', boy: 0.47, kedi: true, ilk: 'otur', pozlar: ['otur', 'el'] },
    ela: { ad: 'Ela', boy: 1.03, ilk: 'duz', pozlar: ['duz', 'don', 'donsapka', 'sapka', 'sevin'] },
    zeynep: { ad: 'Zeynep', boy: 1.03, ilk: 'duz', pozlar: ['duz', 'don', 'donsapka', 'sapka', 'sevin'] }
  };
  const SEVIN = { kedi: 'el' };
  // which way a pose faces: a change of side turns the figure like a card, a change on the same side is a quick fade
  const YON = p => /^arka/.test(p) ? 'arka' : /^don/.test(p) ? 'yan' : 'on';
  // each possessive: its word, its Turkish, its owners (the light falls on them), each one's poses one after another (Efe's
  // too: he points or touches his cap), and what Efe says (hats when the owners are more than one)
  const IYELIK_1 = {
    my: { w: 'my', tr: 'benim', sahip: ['efe'], poz: { efe: ['sapka'] }, soz: 'my hat', soz_tr: 'benim şapkam' },
    your: { w: 'your', tr: 'senin', sahip: ['ela'], poz: { efe: ['isaret'], ela: ['don', 'donsapka'] }, soz: 'your hat', soz_tr: 'senin şapkan' },
    his: { w: 'his', tr: 'onun (erkek)', sahip: ['dayi'], poz: { efe: ['arka'], dayi: ['arkasapka'] }, soz: 'his hat', soz_tr: 'onun şapkası' },
    her: { w: 'her', tr: 'onun (kız)', sahip: ['selin'], poz: { efe: ['arka'], selin: ['arkasapka'] }, soz: 'her hat', soz_tr: 'onun şapkası' },
    its: { w: 'its', tr: 'onun (hayvan)', sahip: ['kedi'], poz: { efe: ['asagi'] }, soz: 'its hat', soz_tr: 'onun şapkası' },
    our: { w: 'our', tr: 'bizim', sahip: ['efe', 'ela', 'zeynep'], poz: { efe: ['sapka'], ela: ['sapka'], zeynep: ['sapka'] }, soz: 'our hats', soz_tr: 'bizim şapkalarımız' },
    your2: { w: 'your', tr: 'sizin', sahip: ['ela', 'zeynep'], poz: { efe: ['isaret'], ela: ['don', 'donsapka'], zeynep: ['don', 'donsapka'] }, soz: 'your hats', soz_tr: 'sizin şapkalarınız' },
    their: { w: 'their', tr: 'onların', sahip: ['dayi', 'selin'], poz: { efe: ['arka'], dayi: ['arkasapka'], selin: ['arkasapka'] }, soz: 'their hats', soz_tr: 'onların şapkaları' }
  };
  // the buttons, 2 × 4 (Ada 3's Spot): the singulars on top, then its, our, your (more than one), their
  const SIRA_1 = ['my', 'your', 'his', 'her', 'its', 'our', 'your2', 'their'];
  const kac = k => k === 'your' ? '<span class="iy-kac" aria-hidden="true">👤</span>' : k === 'your2' ? '<span class="iy-kac" aria-hidden="true">👥</span>' : '';
  const dugmeAd = k => IYELIK_1[k].w + (k === 'your' ? ', senin' : k === 'your2' ? ', sizin' : '');
  const HOPARLOR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3l4.5-4v13L7 14.5H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';

  /* ---------- Renkli Şapkalar (2. etap): 's ---------- */
  const SAHNE_S = {
    // a phone held upright: the picture not nearer than a cover, so the row of five uses the whole width
    dik: { ...SAHNE_1.dik, boy: 0.23, yakin: 1, x: { efe: 0.125, ela: 0.305, zeynep: 0.485, selin: 0.665, dayi: 0.86 } },
    yatay: { ...SAHNE_1.yatay, boy: 0.33, x: { efe: 0.2, ela: 0.355, zeynep: 0.5, selin: 0.645, dayi: 0.8 } }
  };
  const KISI_S = {
    efe: { ad: 'Efe', boy: 1, ilk: 'duz', pozlar: ['duz', 'sevin'] },
    ela: { ad: 'Ela', boy: 1.03, ilk: 'duz', pozlar: ['duz', 'sevin'] },
    zeynep: { ad: 'Zeynep', boy: 1.03, ilk: 'duz', pozlar: ['duz', 'sevin'] },
    selin: { ad: 'Selin', boy: 0.98, ilk: 'duz', pozlar: ['duz', 'sevin'] },
    dayi: { ad: 'Eren', boy: 1.28, ilk: 'duz', pozlar: ['duz', 'sevin'] }
  };
  const sahip = (id, ad, ek, renk, tr) => ({ w: ad + "'s", sahip: [id], poz: {}, renk: renk + ' hat', soz: ad + "'s " + renk + ' hat',
    soz_tr: ad + ek + ' ' + tr + ' şapkası' });
  const SAHIP = {
    efe: sahip('efe', 'Efe', "'nin", 'blue', 'mavi'),
    ela: sahip('ela', 'Ela', "'nın", 'pink', 'pembe'),
    zeynep: sahip('zeynep', 'Zeynep', "'in", 'yellow', 'sarı'),
    selin: sahip('selin', 'Selin', "'in", 'purple', 'mor'),
    dayi: sahip('dayi', 'Eren', "'in", 'green', 'yeşil')
  };
  const SIRA_S = ['efe', 'ela', 'zeynep', 'selin', 'dayi'];

  function oyna(c) {
    const s2 = c.tur === 'sahip';
    // the game's own cast, stage and words (they hide the first game's here)
    const KISI = s2 ? KISI_S : KISI_1, SAHNE = s2 ? SAHNE_S : SAHNE_1, IYELIK = s2 ? SAHIP : IYELIK_1, SIRA = s2 ? SIRA_S : SIRA_1;
    const N = SIRA.length, onek = s2 ? 'sa-' : 'iy-';
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1;
    const kisiHTML = (id, k) => '<div class="iy-kisi' + (k.kedi ? ' iy-kedi' : '') + (k.arka ? ' iy-arka' : '') + '" data-id="' + id + '" role="img" aria-label="' + esc(k.ad) + '">' +
      k.pozlar.map(p => '<img data-poz="' + p + '"' + (p === k.ilk ? ' class="acik"' : '') + ' src="' + RESIM(id + '-' + p) + '" alt="" draggable="false">').join('') + '</div>';
    c.stage.innerHTML = '<div class="rk iy' + (s2 ? ' iy-s' : '') + '"><h2 id="eng1-prompt" class="iy-baslik" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<div class="rk-alan iy-alan"><div class="iy-sahne">' +
      '<i class="iy-perde" aria-hidden="true"></i>' +
      Object.entries(KISI).map(([id, k]) => kisiHTML(id, k)).join('') +
      [0, 1, 2].map(i => '<i class="iy-huzme" data-i="' + i + '" aria-hidden="true"></i><i class="iy-havuz" data-i="' + i + '" aria-hidden="true"></i>').join('') +
      '<div class="iy-balon" aria-live="polite"><b lang="en"></b><small lang="tr"></small></div>' +
      // Renkli Şapkalar's question capsule, under the top bar (sınama)
      (s2 && asama === 2 ? '<div class="iy-soru"><span class="iy-soru-yazi" lang="en"></span><button type="button" class="iy-soru-ses" aria-label="Tekrar dinle">' + HOPARLOR + '</button></div>' : '') +
      '</div>' +
      // the top bar (the owner, 19.12.2026): 🔊 on the left (sınama), the capsule in the middle, Atla » on the right (tanıtım)
      '<div class="iy-bar">' + (asama === 2 && !s2 ? '<button type="button" class="iy-dinle" aria-label="Tekrar dinle">' + HOPARLOR + '</button>' : '<span></span>') +
      '<div class="iy-sayac" role="progressbar" aria-valuemin="0" aria-valuemax="' + N + '" aria-valuenow="0"><span class="iy-sayac-yazi">' +
      (asama === 1 ? '0' : '1') + ' / ' + N + '</span><span class="iy-noktalar">' + '<i></i>'.repeat(SIRA.length) + '</span></div>' +
      (asama === 1 ? '<button type="button" class="iy-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '<span></span>') + '</div>' +
      '<div class="iy-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button><div class="iy-dugmeler">' +
      SIRA.map(k => '<button type="button" class="iy-dugme" data-k="' + k + '" lang="en" aria-label="' + esc(s2 ? IYELIK[k].w : dugmeAd(k)) + '">' + esc(IYELIK[k].w) + (s2 ? '' : kac(k)) +
        '<i class="iy-tik" aria-hidden="true">✓</i></button>').join('') +
      '</div></div></div></div>';
    const root = c.stage.querySelector('.iy'), alan = root.querySelector('.iy-alan'), sahne = root.querySelector('.iy-sahne');
    const balon = root.querySelector('.iy-balon'), balonEn = balon.querySelector('b'), balonTr = balon.querySelector('small');
    const atla = root.querySelector('.iy-atla'), ileri = root.querySelector('.rk-ileri'), dinle = root.querySelector('.iy-dinle, .iy-soru-ses');
    const soruYazi = root.querySelector('.iy-soru-yazi');
    const sayac = root.querySelector('.iy-sayac'), sayacYazi = root.querySelector('.iy-sayac-yazi'), noktalar = [...root.querySelectorAll('.iy-noktalar i')];
    const kutu = root.querySelector('.iy-dugmeler'), buttons = Object.fromEntries([...root.querySelectorAll('.iy-dugme')].map(b => [b.dataset.k, b]));
    const kisiler = Object.fromEntries([...root.querySelectorAll('.iy-kisi')].map(e => [e.dataset.id, e]));
    const huzme = [...root.querySelectorAll('.iy-huzme')], havuz = [...root.querySelectorAll('.iy-havuz')];

    /* ---------- the stage: the picture covers it; everyone stands on it as it is drawn ---------- */
    let geo = null, resimTur = '';
    function yerlestir() {
      if (!root.isConnected) return;
      const w = sahne.clientWidth, h = sahne.clientHeight;
      if (!w || !h) return;
      const tur = w / h < 0.95 ? 'dik' : 'yatay', S = SAHNE[tur];
      if (tur !== resimTur) { resimTur = tur; sahne.style.backgroundImage = 'url("' + RESIM('bg/' + (tur === 'dik' ? 'portrait' : 'landscape')) + '")'; }
      // cut like a cover; up and down, the part from just over the lamps to the stage's front edge is kept in the middle; when it
      // does not fit, the floor is kept (the lamps go off the top, their light still comes down)
      const k = Math.max(w / S.w, h / S.h) * S.yakin, W = S.w * k, H = S.h * k, ox = (w - W) / 2;
      const ust = S.lamba - 0.05;
      const oy = Math.min(0, Math.max(h - H, H * (S.kenar - ust) <= h ? h / 2 - H * (ust + S.kenar) / 2 : h - H * (S.kenar + 0.02)));
      sahne.style.backgroundPosition = ox + 'px ' + oy + 'px';
      sahne.style.backgroundSize = W + 'px ' + H + 'px';
      const X = f => ox + W * f, Y = f => oy + H * f;
      const onY = Math.min(Y(S.on), h - 6), arkaY = onY - (Y(S.on) - Y(S.arka));
      // a child's height: from the picture, but never so big that the four of the front row touch, or a head reaches the lamps
      const cocuk = Math.min(H * S.boy, w * (s2 ? 0.34 : 0.36), (onY - Math.max(0, Y(S.lamba))) * 0.6);
      const arkaOlcek = 0.88;
      const yer = {};
      for (const [id, kk] of Object.entries(KISI)) {
        const boy = cocuk * kk.boy * (kk.arka ? arkaOlcek : 1), ayak = kk.arka ? arkaY : onY;
        const ch = kk.kedi ? boy * 480 / 440 : boy * 560 / 460, cw = kk.kedi ? ch : ch * 480 / 560;
        const tepe = kk.kedi ? ayak - ch * 472 / 480 : ayak - ch * 552 / 560;
        const kenar = cocuk * 0.24;
        const x = Math.min(w - kenar, Math.max(kenar, X(S.x[id])));
        Object.assign(kisiler[id].style, { left: x - cw / 2 + 'px', top: tepe + 'px', width: cw + 'px', height: ch + 'px' });
        yer[id] = { x, ayak, boy, bas: ayak - boy };
      }
      geo = { w, h, lambaY: Math.max(0, Y(S.lamba)), lambaX: S.lambalar.map(X), yer, cocuk };
      // Efe's bubble: over his head, from the stage's left edge at most, never as far as Dayı's head (so it hides nobody)
      // Renkli Şapkalar: one row, so the bubble goes over the children's heads (wider, for "Zeynep's yellow hat"), short of Eren's
      const e = yer.efe, sol = Math.max(8, e.x - cocuk * 0.55);
      const bw = s2 ? Math.max(120, Math.min(cocuk * 2.1, w * 0.62, yer.dayi.x - cocuk * 0.35 - sol))
        : Math.max(96, Math.min(cocuk * 1.3, yer.dayi.x - cocuk * 0.2 - sol));
      const bas = s2 ? Math.min(...['efe', 'ela', 'zeynep', 'selin'].map(id => yer[id].bas)) : e.bas;
      // (Renkli Şapkalar: its tail too stays over the caps)
      Object.assign(balon.style, { left: sol + 'px', bottom: h - (bas - (s2 ? 20 : cocuk * 0.05)) + 'px', width: bw + 'px' });
      balon.style.setProperty('--kuyruk', Math.min(bw - 18, Math.max(18, e.x - sol)) + 'px');
      balon.style.setProperty('--yazi', Math.max(15, Math.min(26, cocuk * 0.13)) + 'px');
      isikYerlestir();
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(sahne);

    /* ---------- the light: up to three beams, each from a lamp, with a pool on the floor ---------- */
    // The owner (19.12.2026): the beam's start stays on its lamp, its foot goes to the one it lights; a beam that comes on comes
    // down from the lamp softly; on a step Efe (who speaks) and the owners are lit. isin[i]: { id, lamba } or null.
    let isin = [null, null, null];
    const enYakinLamba = x => geo.lambaX.reduce((en, lx, i) => Math.abs(lx - x) < Math.abs(geo.lambaX[en] - x) ? i : en, 0);
    // inmis: false is the beam not come down yet (its foot still at the lamp)
    function huzmeYol(b, inmis) {
      const { yer, lambaY, lambaX, cocuk } = geo, p = yer[b.id], lx = lambaX[b.lamba];
      const ust = cocuk * 0.06, alt = Math.max(p.boy * (KISI[b.id].kedi ? 0.95 : 0.42), cocuk * 0.4);
      const ay = inmis ? p.ayak + cocuk * 0.03 : lambaY + 2, ax = inmis ? p.x : lx, aw = inmis ? alt : ust;
      return 'polygon(' + (lx - ust) + 'px ' + lambaY + 'px, ' + (lx + ust) + 'px ' + lambaY + 'px, ' + (ax + aw) + 'px ' + ay + 'px, ' + (ax - aw) + 'px ' + ay + 'px)';
    }
    function havuzYer(e, id) {
      const p = geo.yer[id], gw = Math.max(p.boy * (KISI[id].kedi ? 2 : 0.95), geo.cocuk * 0.8), gh = geo.cocuk * 0.16;
      Object.assign(e.style, { left: p.x - gw / 2 + 'px', top: p.ayak - gh * 0.55 + 'px', width: gw + 'px', height: gh + 'px' });
    }
    // a resize: every beam at once where it is
    function isikYerlestir() {
      if (!geo) return;
      huzme.forEach((e, i) => {
        const b = isin[i];
        if (!b) return;
        for (const x of [e, havuz[i]]) x.classList.add('aninda');
        e.style.clipPath = huzmeYol(b, true); havuzYer(havuz[i], b.id);
        void e.offsetWidth;
        for (const x of [e, havuz[i]]) x.classList.remove('aninda');
      });
    }
    // the light on these ids (the others a little dim): a beam already on one of them stays; a lit beam with a new one swings
    // its foot there from its lamp; an unlit one comes down from the lamp nearest its one
    function yak(ids) {
      ids = [...new Set(ids)].slice(0, 3);
      sahne.classList.toggle('karanlik', ids.length > 0);
      for (const [id, e] of Object.entries(kisiler)) e.classList.toggle('isikta', ids.includes(id));
      if (!geo) return;
      const yeni = [null, null, null], kalan = [];
      for (const id of ids) { const i = isin.findIndex((b, j) => b && b.id === id && !yeni[j]); if (i >= 0) yeni[i] = isin[i]; else kalan.push(id); }
      for (const id of kalan) {
        let i = yeni.findIndex((b, j) => !b && isin[j]);
        if (i < 0) i = yeni.findIndex(b => !b);
        yeni[i] = isin[i] ? { id, lamba: isin[i].lamba } : { id, lamba: enYakinLamba(geo.yer[id].x), yeni: true };
      }
      huzme.forEach((e, i) => {
        const b = yeni[i];
        if (!b) { e.classList.remove('acik'); havuz[i].classList.remove('acik'); return; }
        if (b.yeni) {
          delete b.yeni;
          // from the lamp: its foot at the lamp at once, then down
          e.classList.add('aninda');
          e.style.clipPath = huzmeYol(b, false);
          void e.offsetWidth;
          e.classList.remove('aninda');
          havuz[i].classList.add('aninda'); havuzYer(havuz[i], b.id); void havuz[i].offsetWidth; havuz[i].classList.remove('aninda');
        } else havuzYer(havuz[i], b.id);
        e.classList.add('acik');
        havuz[i].classList.add('acik');
        requestAnimationFrame(() => { if (live.on && isin[i] === b) e.style.clipPath = huzmeYol(b, true); });
      });
      isin = yeni;
    }
    const sondur = () => {
      sahne.classList.remove('karanlik', 'kutlama');
      for (const e of Object.values(kisiler)) e.classList.remove('isikta');
      for (const e of [...huzme, ...havuz]) e.classList.remove('acik');
      isin = [null, null, null];
    };

    /* ---------- poses ---------- */
    // a change of side turns the figure like a card (the old pose turns away, the new one turns back with a little step);
    // on the same side the new pose fades in
    function poz(id, p) {
      const e = kisiler[id];
      const simdi = e.querySelector('img.acik'), yeni = e.querySelector('img[data-poz="' + p + '"]');
      if (!yeni || simdi === yeni) return;
      if (simdi && YON(simdi.dataset.poz) === YON(p)) { simdi.classList.remove('acik'); yeni.classList.add('acik'); return; }
      e.getAnimations().forEach(a => a.cancel());
      e.animate([{ transform: 'perspective(700px) rotateY(0) translateY(0)' }, { transform: 'perspective(700px) rotateY(88deg) translateY(-3%)' }],
        { duration: 150, easing: 'ease-in' }).finished.then(() => {
        if (!live.on) return;
        for (const i of e.querySelectorAll('img.acik')) i.classList.remove('acik');
        yeni.classList.add('acik');
        e.animate([{ transform: 'perspective(700px) rotateY(-88deg) translateY(-3%)' }, { transform: 'perspective(700px) rotateY(8deg) translateY(-1%)', offset: .75 },
          { transform: 'perspective(700px) rotateY(0) translateY(0)' }], { duration: 300, easing: 'ease-out' });
      }).catch(() => {});
    }
    const zipla = id => kisiler[id].animate([{ translate: '0 0' }, { translate: '0 -5%', offset: .35 }, { translate: '0 0' }], { duration: 560, easing: 'ease-out' });
    const herkesIlk = () => { for (const [id, k] of Object.entries(KISI)) poz(id, k.ilk); };

    /* ---------- Efe's bubble ---------- */
    // bos: the sınama's question, the word a blank before hat or hats (the owner, 19.12.2026: so your and your (more than
    // one) are told apart without giving any answer away: my, his, her, its say hat, our and their hats); dolu: the blank filled
    // The sign (the owner, 19.12.2026): the buttons' 👤 / 👥 stands after hat / hats too, so the two yous are told apart: in the
    // sınama after every question (👤 for hat, 👥 for hats, so it gives nothing away), in the tanıtım only after the two yous.
    function balonGoster(s, tr, bos, dolu) {
      const kalan = esc(s.soz.slice(s.w.length + 1));
      const cok = /hats$/.test(s.soz);
      const isaret = !s2 && (bos || dolu || s.w === 'your') ? ' <span class="iy-isaret" aria-hidden="true">' + (cok ? '👥' : '👤') + '</span>' : '';
      if (bos) balonEn.innerHTML = '<span class="iy-bos" aria-label="boşluk">___</span> ' + kalan + isaret;
      else if (dolu) balonEn.innerHTML = '<span class="iy-dolu">' + esc(s.w) + '</span> ' + kalan + isaret;
      else balonEn.innerHTML = esc(s.soz) + isaret;
      balonTr.textContent = tr ? s.soz_tr : '';
      balonTr.hidden = !tr;
      const kapali = !balon.classList.contains('acik');
      balon.classList.add('acik');
      if (dolu && !kapali) balonEn.querySelector('.iy-dolu').animate([{ transform: 'scale(.4)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1.5)' });
      else balon.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    const balonGizle = () => balon.classList.remove('acik');

    /* ---------- a possessive's step ---------- */
    // sevin (the sınama's right answer): the owners turn to us and cheer; else (the tanıtım) each owner's poses one after another
    // (turn, then touch the cap). A new step stops the old one; after it the stage goes back to how it was.
    let adim = 0;
    function oynat(k, sevin) {
      const s = IYELIK[k], no = ++adim;
      const bu = fn => () => { if (no === adim) fn(); };
      // everyone not in this step goes back to their first pose; Efe takes his pose at once
      for (const [id, kk] of Object.entries(KISI)) if (!s.poz[id] || sevin) poz(id, kk.ilk);
      if (s.poz.efe && !(sevin && s.sahip.includes('efe'))) poz('efe', s.poz.efe[0]);
      sahne.classList.remove('kutlama');
      // Efe (who speaks) and the owners (the owner, 19.12.2026); in Renkli Şapkalar the spot falls on the owner only
      yak(s2 ? s.sahip : ['efe', ...s.sahip]);
      // Renkli Şapkalar's tanıtım: the one whose cap it is cheers (the owner), the bubble with its Turkish
      if (s2 && !sevin) {
        balonGoster(s, true);
        say(s.soz);
        later(bu(() => { for (const id of s.sahip) { poz(id, 'sevin'); later(() => zipla(id), 300); } }), 450);
      } else if (sevin) {
        later(bu(() => { for (const id of s.sahip) { poz(id, SEVIN[id] || 'sevin'); later(() => zipla(id), 300); } }), 650);
        // the blank fills in green at once, said when the owner cheers
        balonGoster(s, false, false, true);
        later(bu(() => say(s.soz)), 900);
      } else {
        balonGoster(s, true);
        say(s.soz);
        for (const [id, list] of Object.entries(s.poz)) {
          if (id === 'efe') continue;
          list.forEach((p, i) => later(bu(() => poz(id, p)), 700 + i * 480));
        }
        if (k === 'its') later(bu(() => zipla('kedi')), 760);
      }
      return no;
    }
    // back to how the stage was: the poses, the light slowly to neutral, the bubble away
    function dinlen(no) {
      if (no !== adim) return;
      herkesIlk();
      sondur();
      balonGizle();
    }

    /* ---------- the progress capsule ---------- */
    function ilerle(n, simdi) {
      sayacYazi.textContent = n + ' / ' + N;
      sayac.setAttribute('aria-valuenow', String(n));
      noktalar.forEach((e, i) => { e.classList.toggle('dolu', i < (simdi == null ? n : simdi)); e.classList.toggle('simdi', i === simdi); });
    }

    /* ---------- the end ---------- */
    function stop() { live.on = false; adim++; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }
    function kutla() {
      cue('island', { gain: 0.7 });
      const r = sahne.getBoundingClientRect(), a = alan.getBoundingClientRect();
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(alan, r.left - a.left + r.width / 2, r.top - a.top + r.height * 0.3,
        { colours: ['#ffe066', '#ffffff', '#74c0fc', '#ffd8a8', '#b197fc'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(80, r.width * 0.45), fall: 10 });
    }
    // everyone turns to us and cheers, the whole stage lit (the owner: when every button is tried, and at the sınama's end)
    function herkesSevinsin() {
      adim++;
      balonGizle();
      sondur();
      sahne.classList.add('kutlama');
      for (const id of Object.keys(KISI)) { poz(id, SEVIN[id] || 'sevin'); later(() => zipla(id), 320 + Math.random() * 200); }
      kutla();
    }

    /* ---------- 1: every button, in any order ---------- */
    if (asama === 1) {
      const denenen = new Set();
      let hazir = false;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      for (const [k, b] of Object.entries(buttons)) b.onclick = () => {
        cue('tap');
        sus();
        for (const o of Object.values(buttons)) o.classList.toggle('secili', o === b);
        const no = oynat(k, false);
        if (!denenen.has(k)) { denenen.add(k); b.classList.add('yapildi'); ilerle(denenen.size); }
        if (denenen.size === SIRA.length && !hazir) {
          hazir = true;
          later(() => {
            for (const o of Object.values(buttons)) o.classList.remove('secili');
            herkesSevinsin();
            atla.innerHTML = 'Next Stage ▶';
            atla.setAttribute('aria-label', 'Next Stage');
            atla.classList.add('git');
            later(() => { if (adim === no + 1) dinlen(adim); }, 3200);
          }, 2600);
        } else later(() => { dinlen(no); if (no === adim) b.classList.remove('secili'); }, 3800);
      };
      ilerle(0);
      return stop;
    }

    /* ---------- 2: 8 questions, every possessive once ---------- */
    const sorular = mix(SIRA);
    let soru = -1, yanlis = 0, kilit = true;
    // Renkli Şapkalar says the capsule's words (pink hat), Kimin Şapkası? the word alone
    const sor = () => { if (soru >= 0 && soru < sorular.length) { sus(); const q = IYELIK[sorular[soru]]; say(s2 ? q.renk : q.w); } };
    dinle.onclick = () => { cue('tap'); sor(); };
    function sonraki() {
      soru++;
      for (const b of Object.values(buttons)) b.classList.remove('dogru', 'yanlis', 'ipucu-kalici');
      if (soru >= sorular.length) { bitir(); return; }
      ilerle(soru + 1, soru);
      if (s2) {
        // the bubble stays closed until the answer; the capsule says the hat, its first letter big
        balonGizle();
        const r = IYELIK[sorular[soru]].renk;
        soruYazi.textContent = r[0].toUpperCase() + r.slice(1);
        soruYazi.parentNode.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
      } else balonGoster(IYELIK[sorular[soru]], false, true);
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
        if (yanlis === 0) c.sonuc?.(onek + dogru, true);
        const no = oynat(dogru, true);
        later(() => { dinlen(no); }, 3000);
        later(sonraki, 3500);
      } else {
        cue('wrong');
        if (yanlis === 0) c.sonuc?.(onek + dogru, false);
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
      if (soruYazi) soruYazi.parentNode.hidden = true;
      for (const b of Object.values(buttons)) b.disabled = true;
      kutu.style.visibility = 'hidden';
      herkesSevinsin();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    later(sonraki, 500);
    return stop;
  }

  // the etap's picture on the path: Efe touching his cap in a soft light
  // Renkli Şapkalar's: Ela cheering
  function rozet(tur) {
    return '<span class="en-renk iy-rozet"><i class="iy-rozet-isik"></i><img src="' + RESIM(tur === 'sahip' ? 'ela-sevin' : 'efe-sapka') + '" alt="" draggable="false"></span>';
  }

  return { oyna, rozet, KISI: KISI_1, SAHNE: SAHNE_1, IYELIK: IYELIK_1 };
})();
