// Baykuş (English for Kids, Ada 1 · Duygular: the tanıtım of its maskot etaps): an owl drawn in SVG whose face changes with the feeling words. Tapping a word's
// button at the bottom turns the owl's face to it (eyelids, pupils, brows, mouth, cheeks, wings, ear tufts and a prop or two:
// a tear, sweat, steam, zzz, snow, a thermometer…), and says the word. The face moves smoothly from one
// expression to the next (the numbers of the face are tweened, so it works the same in every browser); the owl blinks and
// breathes by itself. Once every button has been tapped, Next Stage ▶ goes on (to the sınama); ⏭ Atla goes on at once.
// englishBaykus.oyna(c): c = { stage, kelimeler: [[english, turkish], …], baslik, bitti() }. Returns a stop function.
// englishBaykus.sor(c): c = { stage, kelimeler, baslik, sonuc(word, right), bitti() }: the sınama after a drawn mascot's tanıtım
// (an etap with sinama: its name; Baykuş Nasıl Hissediyor?, Panda Nasıl Hissediyor?, Rakun Nasıl Biri?). No Atla. Returns a stop function.
// englishBaykus.rozet(kaynak): the etap's picture (HTML); kaynak: the etap's baykus ([station, etap]).
// The Duygular etap plays the owner's drawn owl (pictures), the Fiziksel hisler etap the owner's drawn panda (Pandanın Hisleri),
// Ada 3's Kişilik etap the owner's drawn raccoon (Rakunun Karakterleri); other words would get the coded owl.
const englishBaykus = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const say = (word, yavas = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, yavas) : Promise.resolve(false));
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  // the moves always play, whatever the phone asks (the owner 13.12.2026: no game cuts its animations for "less motion")
  const calm = () => false;

  /* ---------- the face's numbers ----------
     goz: pupil size · bx, by: where the owl looks (-1 … 1) · kapak: upper lids (0 open … 1 shut) · egim: the lids' slant (+ angry,
     inner end lower; - sad, outer end lower) · alt: lower lids (smiling eyes) · kasY: brows up/down · kasEgim: the brows' inner
     ends (+ up, worried; - down, angry) · gulus: the mouth's curve (-1 … 1) · agiz: how open the mouth is · agizGen: its width ·
     dis: teeth · dil: tongue out · allik: blush · ten: the face's tint (tenRenk) · kanat: wings raised (degrees, - hugging) ·
     tuy: ear tufts (degrees, + up) · cokme: slumping · gobek: belly size */
  const NOTR = { goz: 1, bx: 0, by: 0, kapak: .06, egim: 0, alt: .12, kasY: .2, kasEgim: .1, gulus: .6, agiz: 0, agizGen: 1, dis: 0, dil: 0,
    allik: .25, ten: 0, kanat: 0, tuy: 0, cokme: 0, gobek: 1 };
  // every word: its face, its colour tint, the body's animation and the props it shows
  const IFADE = {
    happy: { y: { gulus: 1, agiz: .55, alt: .34, kasY: .25, allik: .75, kanat: 18, tuy: 10 }, hareket: 'zipla', ek: ['parilti'] },
    sad: { y: { gulus: -1, kapak: .32, egim: -.7, kasEgim: 1, kasY: -.1, by: .6, kanat: -8, tuy: -28, cokme: .55, allik: .1 }, ek: ['gozyasi'] },
    angry: { y: { kapak: .38, egim: .9, kasEgim: -1, kasY: -.45, gulus: -.7, agiz: .25, dis: 1, allik: 0, ten: .45, tuy: 26, kanat: 32 }, renk: '#ff5a3c', hareket: 'titre-az', ek: ['buhar'] },
    excited: { y: { goz: 1.3, kapak: 0, kasY: .75, gulus: 1, agiz: .95, allik: .85, kanat: 75, tuy: 22 }, hareket: 'zipla-hizli', ek: ['yildiz'] },
    bored: { y: { kapak: .56, bx: .85, by: .15, kasY: -.25, gulus: 0, agizGen: .55, cokme: .65, kanat: -12, tuy: -16, allik: .1 }, hareket: 'salin', ek: ['of'] },
    scared: { y: { goz: .55, kapak: 0, kasY: .85, kasEgim: .85, gulus: -.75, agiz: .6, agizGen: .8, dis: 1, ten: .35, tuy: 34, kanat: -40, allik: 0 }, renk: '#bfe3ff', hareket: 'titre', ek: ['ter'] },
    surprised: { y: { goz: .85, kapak: 0, kasY: 1, kasEgim: .2, gulus: 0, agiz: 1, agizGen: .42, tuy: 32, kanat: 45, allik: .3 }, hareket: 'sicra', ek: ['unlem'] },
    worried: { y: { kasEgim: .95, kasY: .3, kapak: .14, bx: -.55, by: -.2, gulus: -.45, agiz: .08, agizGen: .7, kanat: -18, tuy: -6, allik: .1 }, hareket: 'salin', ek: ['ter'] },
    nervous: { y: { kasEgim: .6, kasY: .2, goz: .8, bx: .5, gulus: -.1, agiz: .4, agizGen: .9, dis: 1, kanat: -26, tuy: 14, allik: .2 }, hareket: 'titre-az', ek: ['ter', 'ter2'], bakinma: true },
    hungry: { y: { goz: 1.1, by: -.7, bx: .4, gulus: .2, agiz: .5, agizGen: .8, dil: .35, kanat: -30, gobek: .94, allik: .2 }, ek: ['dusunce', 'guruldama', 'salya'], dusunce: '🍪' },
    full: { y: { gobek: 1.28, alt: .36, kapak: .3, gulus: .85, agiz: 0, allik: .6, kanat: -34, tuy: 4 }, hareket: 'salin', ek: ['parilti'] },
    thirsty: { y: { kapak: .3, egim: -.2, gulus: -.25, agiz: .6, agizGen: .7, dil: 1, cokme: .3, kanat: -6, tuy: -10, allik: .1, by: -.5, bx: -.4 }, ek: ['dusunce', 'ter'], dusunce: '🥛' },
    tired: { y: { kapak: .58, egim: -.35, kasEgim: .45, kasY: -.1, gulus: -.35, agiz: .14, agizGen: .7, cokme: .9, kanat: -16, tuy: -24, allik: 0 }, hareket: 'salin', ek: ['ter', 'of'] },
    sleepy: { y: { kapak: .86, kasY: -.1, gulus: 0, agiz: 1, agizGen: .55, cokme: .45, tuy: -14, kanat: -4, allik: .2 }, hareket: 'esne', ek: ['zzz'] },
    hot: { y: { ten: .55, allik: 1, kapak: .3, gulus: -.2, agiz: .55, agizGen: .8, dil: .6, kanat: 40, tuy: -4 }, renk: '#ff6b4a', hareket: 'yelpaze', ek: ['gunes', 'ter', 'ter2'] },
    cold: { y: { ten: .5, kapak: .2, kasEgim: .5, kasY: .1, gulus: -.4, agiz: .3, agizGen: .9, dis: 1, kanat: -46, tuy: -10, allik: 0, cokme: .2 }, renk: '#7cc4ff', hareket: 'titre', ek: ['kar'] },
    sick: { y: { ten: .55, kapak: .46, egim: -.45, kasEgim: .6, gulus: -.55, agiz: .08, agizGen: .6, cokme: .45, kanat: -12, tuy: -20, allik: 0 }, renk: '#8fd18a', hareket: 'salin', ek: ['termometre'] }
  };
  const RENKLER = ['#3b9ce6', '#f59f1c', '#8e6be0', '#e8649a', '#2fb67c', '#e8590c', '#1c9fb8', '#c2410c', '#7048e8'];
  // a feeling's button in a colour that suits it (the owner)
  const DUYGU_RENK = { happy: '#f2a900', excited: '#ff7a1a', angry: '#ec5a4b', sad: '#5b9be0', bored: '#a596c2', scared: '#6b3fb3',
    surprised: '#17b3aa', worried: '#7189e2', nervous: '#8cc43c',
    hungry: '#f08c2e', full: '#d4a017', thirsty: '#16a9c4', tired: '#8d7bb5', sleepy: '#5c6bc0', hot: '#e5533d', cold: '#6aa8e0', sick: '#7cb342',
    kind: '#e8649a', funny: '#f59f1c', brave: '#e5533d', clever: '#7048e8', shy: '#c46fb4', quiet: '#5c8fd6', helpful: '#2fb67c',
    lazy: '#a596c2', friendly: '#17b3aa', hardworking: '#e8590c' };
  // a Turkish too long for its button (the owner: funny says only komik on it, as komik, eğlenceli broke into two lines)
  const KISA_TR = { funny: 'komik' };

  /* ---------- the drawing ---------- */
  const EYE = [[-30, -20], [30, -20]], R = 23;
  const f = v => (Math.round(v * 10) / 10).toString();
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // the geometry of every moving part for the numbers P: { key: { attribute: value } }
  function geo(P) {
    const g = {};
    EYE.forEach(([cx, cy], i) => {
      const ic = i ? -1 : 1;            // the inner side: +x for the left eye, -x for the right
      g['bebek' + i] = { cx: f(cx + P.bx * 8), cy: f(cy + P.by * 8), r: f(12 * P.goz) };
      g['isik' + i] = { cx: f(cx + P.bx * 8 - 4 * P.goz), cy: f(cy + P.by * 8 - 5 * P.goz), r: f(3.6 * P.goz) };
      // the upper lid: its lower edge from the inner end to the outer end, a little rounded
      const top = cy - R - 2, D = 2 * R + 4;
      const hIn = clamp(P.kapak * D + P.egim * 15, 0, D), hOut = clamp(P.kapak * D - P.egim * 15, 0, D);
      const xIn = cx + ic * (R + 2), xOut = cx - ic * (R + 2);
      const mid = (hIn + hOut) / 2 + (P.kapak > .02 || Math.abs(P.egim) > .02 ? 5 * Math.min(1, P.kapak * 4 + Math.abs(P.egim)) : 0);
      g['kapak' + i] = { d: 'M' + f(xIn) + ' ' + f(top - 4) + 'L' + f(xOut) + ' ' + f(top - 4) + 'L' + f(xOut) + ' ' + f(top + hOut) +
        'Q' + f(cx) + ' ' + f(top + mid) + ' ' + f(xIn) + ' ' + f(top + hIn) + 'Z' };
      const hasLid = hIn > .5 || hOut > .5;
      g['kirpik' + i] = { d: 'M' + f(xOut) + ' ' + f(top + hOut) + 'Q' + f(cx) + ' ' + f(top + mid) + ' ' + f(xIn) + ' ' + f(top + hIn), opacity: hasLid ? 1 : 0 };
      // the lower lid: rises with a smile (curved up)
      const bot = cy + R + 2, hA = P.alt * D;
      g['alt' + i] = { d: 'M' + f(cx - R - 3) + ' ' + f(bot + 4) + 'L' + f(cx - R - 3) + ' ' + f(bot - hA * .55) + 'Q' + f(cx) + ' ' + f(bot - hA * 1.45) +
        ' ' + f(cx + R + 3) + ' ' + f(bot - hA * .55) + 'L' + f(cx + R + 3) + ' ' + f(bot + 4) + 'Z' };
      // the brow
      const by = cy - R - 9 - P.kasY * 9;
      const inX = cx + ic * 5, outX = cx - ic * 24;
      const inY = by - P.kasEgim * 9, outY = by + P.kasEgim * 4 + (P.kasEgim < 0 ? -P.kasEgim * 3 : 0);
      g['kas' + i] = { d: 'M' + f(outX) + ' ' + f(outY) + 'Q' + f((inX + outX) / 2) + ' ' + f(Math.min(inY, outY) - 6 + Math.abs(P.kasEgim) * 3) + ' ' + f(inX) + ' ' + f(inY) };
      // the cheek
      g['allik' + i] = { opacity: f(P.allik * .8) };
      // the wing, turning about its shoulder
      const a = i ? -P.kanat : P.kanat;
      g['kanat' + i] = { transform: 'rotate(' + f(a) + ' ' + (i ? 54 : -54) + ' 18)' };
      g['tuy' + i] = { transform: 'rotate(' + f(i ? -P.tuy : P.tuy) + ' ' + (i ? 40 : -40) + ' -58)' };
    });
    // the mouth: corners, upper and lower curves
    const base = 30, w = 19 * P.agizGen, cyU = base + P.gulus * 11 - P.agiz * (P.gulus < 0 ? 8 : 3), cyL = base + P.gulus * 11 + P.agiz * 30;
    const cY = base - P.gulus * 7 + (P.agizGen < .6 ? P.agiz * 6 : 0);
    const agizD = 'M' + f(-w) + ' ' + f(cY) + 'Q0 ' + f(cyU) + ' ' + f(w) + ' ' + f(cY) + 'Q0 ' + f(cyL) + ' ' + f(-w) + ' ' + f(cY) + 'Z';
    g.agiz = { d: agizD };
    g.agizKes = { d: agizD };
    g.dis = { opacity: f(clamp(P.dis * P.agiz * 4, 0, 1)), d: 'M' + f(-w) + ' ' + f(Math.min(cY, cyU) - 4) + 'H' + f(w) + 'V' + f((cY + cyU) / 2 + 5) + 'H' + f(-w) + 'Z' };
    g.dil = { cx: '0', cy: f(Math.min((cY + cyL) / 2 + 3 + P.dil * 12, cyL - 3 + P.dil * 12)), rx: f(Math.max(4, w * .5)), ry: f(4 + P.dil * 7), opacity: f(clamp(P.agiz * 3, 0, 1) * clamp(P.dil * 3, 0, 1) * (P.dis > .5 ? 0 : 1)) };
    g.ten0 = g.ten1 = { opacity: f(P.ten) };
    g.gobek = { transform: 'translate(0 64) scale(' + f(P.gobek) + ') translate(0 -64)' };
    g.govde = { transform: 'translate(0 ' + f(P.cokme * 9) + ') translate(0 64) scale(' + f(1 + (P.gobek - 1) * .45) + ' ' + f(1 - P.cokme * .04) + ') translate(0 -64)' };
    g.bas = { transform: 'rotate(' + f(P.cokme * 4) + ' 0 20)' };
    return g;
  }
  const attrs = o => Object.entries(o).map(([k, v]) => ' ' + k + '="' + esc(v) + '"').join('');

  // the props (a tear, sweat, steam, sparkles, zzz, snow…), in the drawn owl's coordinates; hidden until a word shows them
  function ekler() {
    return '<g class="bk-ekler" aria-hidden="true">' +
      '<g class="bk-ek bk-gozyasi"><path d="M-44 4C-48 12 -50 17 -46 20C-42 23 -38 19 -40 13Z" fill="#7cc7ff" stroke="#3d93d6" stroke-width="1.5"/></g>' +
      '<g class="bk-ek bk-ter"><path d="M58 -58C52 -48 50 -42 55 -38C60 -34 65 -40 62 -48Z" fill="#a8dcff" stroke="#3d93d6" stroke-width="1.5"/></g>' +
      '<g class="bk-ek bk-ter2"><path d="M-62 -46C-67 -38 -68 -33 -64 -30C-60 -27 -56 -32 -58 -38Z" fill="#a8dcff" stroke="#3d93d6" stroke-width="1.5"/></g>' +
      '<g class="bk-ek bk-buhar"><g class="bk-puf"><circle cx="-80" cy="-66" r="9" fill="#fff" stroke="#c9c9c9" stroke-width="2"/><circle cx="-90" cy="-75" r="6" fill="#fff" stroke="#c9c9c9" stroke-width="2"/></g>' +
      '<g class="bk-puf ikinci"><circle cx="80" cy="-66" r="9" fill="#fff" stroke="#c9c9c9" stroke-width="2"/><circle cx="90" cy="-75" r="6" fill="#fff" stroke="#c9c9c9" stroke-width="2"/></g></g>' +
      '<g class="bk-ek bk-yildiz">' + [[-84, -70, 1], [84, -60, .8], [-80, 40, .7], [86, 30, 1], [0, -112, .8]].map(([x, y, s], n) =>
        '<path class="bk-pirilti" style="--d:' + (n * .18) + 's" transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z" fill="#ffd43b" stroke="#f08c00" stroke-width="1.5" stroke-linejoin="round"/>').join('') + '</g>' +
      '<g class="bk-ek bk-parilti">' + [[-78, -58], [80, -40], [-74, 52]].map(([x, y], n) =>
        '<path class="bk-pirilti" style="--d:' + (n * .3) + 's" transform="translate(' + x + ' ' + y + ') scale(.7)" d="M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z" fill="#ffe066" stroke="#f59f00" stroke-width="1.5"/>').join('') + '</g>' +
      '<g class="bk-ek bk-unlem"><text x="84" y="-52" text-anchor="middle" font-size="38" font-weight="900" fill="#f03e3e" stroke="#fff" stroke-width="3" paint-order="stroke">!</text></g>' +
      '<g class="bk-ek bk-of"><g class="bk-puf"><ellipse cx="70" cy="8" rx="11" ry="7" fill="#f1f4f7" stroke="#9aa8b5" stroke-width="2"/><ellipse cx="86" cy="14" rx="7" ry="5" fill="#f1f4f7" stroke="#9aa8b5" stroke-width="2"/></g></g>' +
      '<g class="bk-ek bk-zzz"><text class="bk-z" x="44" y="-74" font-size="18" font-weight="900" fill="#5c7cfa">z</text><text class="bk-z" style="--d:.5s" x="58" y="-92" font-size="24" font-weight="900" fill="#4c6ef5">z</text>' +
      '<text class="bk-z" style="--d:1s" x="74" y="-112" font-size="30" font-weight="900" fill="#3b5bdb">Z</text></g>' +
      '<g class="bk-ek bk-dusunce"><circle cx="58" cy="-70" r="4" fill="#fff" stroke="#adb5bd" stroke-width="2"/><circle cx="66" cy="-84" r="6" fill="#fff" stroke="#adb5bd" stroke-width="2"/>' +
      '<ellipse cx="84" cy="-110" rx="24" ry="20" fill="#fff" stroke="#adb5bd" stroke-width="2.5"/><text class="bk-dusunce-yazi" x="84" y="-101" text-anchor="middle" font-size="24"></text></g>' +
      '<g class="bk-ek bk-guruldama"><path d="M-46 52q-8 4 -4 10M-52 64q-8 4 -4 10M46 52q8 4 4 10M52 64q8 4 4 10" fill="none" stroke="#e8590c" stroke-width="3" stroke-linecap="round"/></g>' +
      '<g class="bk-ek bk-salya"><path d="M8 44C6 52 7 58 10 60C13 58 13 52 11 44Z" fill="#a8dcff" stroke="#3d93d6" stroke-width="1.2"/></g>' +
      '<g class="bk-ek bk-gunes"><g class="bk-gunes-ic"><circle cx="0" cy="0" r="14" fill="#ffd43b" stroke="#f59f00" stroke-width="2.5"/>' +
      Array.from({ length: 8 }, (_, n) => '<path d="M0 -20V-27" transform="rotate(' + n * 45 + ')" stroke="#f59f00" stroke-width="4" stroke-linecap="round"/>').join('') + '</g></g>' +
      '<g class="bk-ek bk-kar">' + [[-80, -100, 0], [70, -96, .7], [-40, -116, 1.4], [92, -40, 2], [-92, -20, 1.1]].map(([x, y, d]) =>
        '<text class="bk-tane" style="--d:' + d + 's" x="' + x + '" y="' + y + '" font-size="18" fill="#74c0fc" text-anchor="middle">❄</text>').join('') + '</g>' +
      '<g class="bk-ek bk-termometre"><g transform="rotate(-28 12 32)"><rect x="8" y="16" width="44" height="9" rx="4.5" fill="#f8f9fa" stroke="#868e96" stroke-width="2"/>' +
      '<rect x="12" y="18.5" width="20" height="4" rx="2" fill="#fa5252"/><circle cx="10" cy="20.5" r="6" fill="#fa5252" stroke="#868e96" stroke-width="2"/></g></g>' +
      '</g>';
  }

  // the owl's SVG, drawn for the numbers P (uid: ids of its gradients and clips, one per owl on the page)
  function cizim(P, uid, props = true) {
    const g = geo(P), A = k => attrs(g[k]);
    const eye = i => {
      const [cx, cy] = EYE[i];
      return '<g clip-path="url(#' + uid + 'goz' + i + ')">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="url(#' + uid + 'akGoz)"/>' +
        '<circle data-k="bebek' + i + '" fill="#2a1a10"' + A('bebek' + i) + '/>' +
        '<circle data-k="isik' + i + '" fill="#fff"' + A('isik' + i) + '/>' +
        '<path data-k="kapak' + i + '" fill="#a46b45"' + A('kapak' + i) + '/>' +
        '<path data-k="alt' + i + '" fill="#fbecd5"' + A('alt' + i) + '/>' +
        '</g><path data-k="kirpik' + i + '" fill="none" stroke="#5c3a22" stroke-width="3" stroke-linecap="round"' + A('kirpik' + i) + '/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#7a4d2e" stroke-width="2.5"/>';
    };
    const wing = i => '<g data-k="kanat' + i + '"' + A('kanat' + i) + '><path d="' + (i ? 'M50 10C80 22 86 66 64 100C56 90 46 60 50 10Z' : 'M-50 10C-80 22 -86 66 -64 100C-56 90 -46 60 -50 10Z') +
      '" fill="url(#' + uid + 'kanat)" stroke="#6e4527" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="' + (i ? 'M58 40C66 52 68 66 64 80M54 56C59 66 60 76 58 86' : 'M-58 40C-66 52 -68 66 -64 80M-54 56C-59 66 -60 76 -58 86') + '" fill="none" stroke="#6e4527" stroke-width="2" stroke-linecap="round" opacity=".55"/></g>';
    const tuft = i => '<g data-k="tuy' + i + '"' + A('tuy' + i) + '><path d="' + (i ? 'M26 -62C38 -78 52 -92 64 -96C62 -82 58 -66 50 -52Z' : 'M-26 -62C-38 -78 -52 -92 -64 -96C-62 -82 -58 -66 -50 -52Z') +
      '" fill="#8c5634" stroke="#6e4527" stroke-width="2.5" stroke-linejoin="round"/></g>';
    const feather = [];
    for (let r = 0; r < 3; r++) for (let c = -2 + (r % 2) * .5; c <= 2; c++) {
      const x = c * 14, y = 46 + r * 14;
      if (Math.abs(x) < 38 - r * 4) feather.push('M' + f(x - 5) + ' ' + y + 'Q' + f(x) + ' ' + (y + 6) + ' ' + f(x + 5) + ' ' + y);
    }
    const P_ = props ? ekler() : '';
    return '<svg class="bk-svg" viewBox="-110 -130 220 250" overflow="visible" aria-hidden="true"><defs>' +
      '<radialGradient id="' + uid + 'beden" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="#c9925f"/><stop offset=".65" stop-color="#ab7448"/><stop offset="1" stop-color="#8a5634"/></radialGradient>' +
      '<linearGradient id="' + uid + 'kanat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6440"/><stop offset="1" stop-color="#7a4a2b"/></linearGradient>' +
      '<radialGradient id="' + uid + 'gobekR" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#fff6e6"/><stop offset="1" stop-color="#f0d6ad"/></radialGradient>' +
      '<radialGradient id="' + uid + 'akGoz" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#eef3f7"/></radialGradient>' +
      '<radialGradient id="' + uid + 'disk" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#fff8ec"/><stop offset="1" stop-color="#f2dcb8"/></radialGradient>' +
      EYE.map(([cx, cy], i) => '<clipPath id="' + uid + 'goz' + i + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '"/></clipPath>').join('') +
      '<clipPath id="' + uid + 'agizK"><path data-k="agizKes"' + A('agizKes') + '/></clipPath>' +
      '<filter id="' + uid + 'golge" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#5a3a1a" flood-opacity=".28"/></filter>' +
      '</defs>' +
      '<ellipse class="bk-yer" cx="0" cy="116" rx="58" ry="8" fill="#000" opacity=".12"/>' +
      '<g class="bk-hareket"><g data-k="govde"' + A('govde') + ' filter="url(#' + uid + 'golge)">' +
      '<path d="M-20 104l-8 10M-14 106l0 11M-8 104l7 9M20 104l8 10M14 106l0 11M8 104l-7 9" stroke="#e8890c" stroke-width="5" stroke-linecap="round"/>' +
      tuft(0) + tuft(1) +
      '<path d="M0 -70C46 -70 72 -40 72 4C72 62 46 108 0 108C-46 108 -72 62 -72 4C-72 -40 -46 -70 0 -70Z" fill="url(#' + uid + 'beden)" stroke="#6e4527" stroke-width="3"/>' +
      '<g data-k="gobek"' + A('gobek') + '><ellipse cx="0" cy="66" rx="42" ry="38" fill="url(#' + uid + 'gobekR)"/>' +
      '<path d="' + feather.join('') + '" fill="none" stroke="#c99c66" stroke-width="2.2" stroke-linecap="round"/></g>' +
      '<g data-k="bas"' + A('bas') + '>' +
      '<path d="M0 -10C-6 -40 -26 -52 -40 -50C-62 -48 -70 -28 -66 -10C-62 10 -42 20 -24 16C-12 14 -4 6 0 2C4 6 12 14 24 16C42 20 62 10 66 -10C70 -28 62 -48 40 -50C26 -52 6 -40 0 -10Z" fill="url(#' + uid + 'disk)" stroke="#d8b98c" stroke-width="2"/>' +
      '<path data-k="ten0" d="M0 -10C-6 -40 -26 -52 -40 -50C-62 -48 -70 -28 -66 -10C-62 10 -42 20 -24 16C-12 14 -4 6 0 2C4 6 12 14 24 16C42 20 62 10 66 -10C70 -28 62 -48 40 -50C26 -52 6 -40 0 -10Z" class="bk-ten"' + A('ten0') + '/>' +
      '<ellipse data-k="allik0" cx="-50" cy="8" rx="11" ry="6.5" fill="#ff8fa3"' + A('allik0') + '/><ellipse data-k="allik1" cx="50" cy="8" rx="11" ry="6.5" fill="#ff8fa3"' + A('allik1') + '/>' +
      eye(0) + eye(1) +
      '<path data-k="kas0" fill="none" stroke="#5c3a22" stroke-width="6.5" stroke-linecap="round"' + A('kas0') + '/>' +
      '<path data-k="kas1" fill="none" stroke="#5c3a22" stroke-width="6.5" stroke-linecap="round"' + A('kas1') + '/>' +
      '<path data-k="agiz" fill="#7d2b2b" stroke="#5c3a22" stroke-width="3" stroke-linejoin="round"' + A('agiz') + '/>' +
      '<g clip-path="url(#' + uid + 'agizK)"><path data-k="dis" fill="#fff"' + A('dis') + '/></g>' +
      '<ellipse data-k="dil" fill="#ff8787" stroke="#d9485f" stroke-width="1.5"' + A('dil') + '/>' +
      '<path d="M-10 2Q0 -5 10 2L0 20Z" fill="#f4a63a" stroke="#c4741c" stroke-width="2.2" stroke-linejoin="round"/><path d="M-4 3Q0 1 4 3" stroke="#fff3" stroke-width="2" fill="none"/>' +
      '</g>' + wing(0) + wing(1) + '</g>' + P_ + '</g></svg>';
  }
  let sayac = 0;

  /* ---------- the drawn owl (the owner's pictures, assets/images/english/baykus/) ----------
     One picture a feeling, all cut out, the same size, the feet on the same line; neutral and blink were made from worried (brows and
     sweat painted out, a plain beak; the eyes shut). The props the pictures do not have yet are laid over them, in the coded owl's
     coordinates mapped onto the picture (MASKOT's ek). */
  // the drawn mascots (the owner's pictures): their folder, their words, their frames and parts (tools/baykus_kare.py makes them
  // from the owner's pictures), stacked in this order; baykus.css moves them: frames are shown in turn like a cartoon's (acik: the
  // wings spread; el-yukari, el-yarim: the panda's waving arm), parts move on their own (bas: the head, over govde: the body with
  // the head's place empty); '' is the picture itself (img.kare-ana). ek: the coded owl's props laid over a picture.
  const MASKOT = {
    baykus: { klasor: 'baykus', v: 2, ad: 'baykuşun', kelimeler: ['happy', 'sad', 'angry', 'excited', 'bored', 'scared', 'surprised', 'worried', 'nervous'],
      kareler: { happy: ['', 'acik'], excited: ['', 'acik'], sad: ['govde', 'bas'] },
      ek: { happy: ['parilti'], excited: ['yildiz'], angry: ['buhar'], surprised: ['unlem'], bored: ['of'] } },
    // the panda: one picture a feeling, cut from the owner's sheets, the same size, the feet on the same line and the head in the
    // same place; blink was made from neutral (the eyes shut); it waves now and then while neutral (el-yukari, el-yarim)
    panda: { klasor: 'panda', v: 1, ad: 'pandanın', kelimeler: ['hungry', 'full', 'thirsty', 'tired', 'sleepy', 'hot', 'cold', 'sick'],
      kareler: { neutral: ['', 'el-yukari', 'el-yarim'] }, ek: {}, selam: true },
    // the raccoon (Ada 3 · Kişilik, Rakunun Karakterleri): one picture a trait, cut from the owner's sheets (tools/rakun_kes.py), the
    // feet on the same line; blink made from neutral; it waves now and then while neutral (el-yukari); shy puts its paw to its cheek
    // and down again (el)
    rakun: { klasor: 'rakun', v: 4, ad: 'rakunun', kelimeler: ['kind', 'funny', 'brave', 'clever', 'shy', 'quiet', 'helpful', 'lazy', 'friendly', 'hardworking'],
      kareler: { neutral: ['', 'el-yukari'], shy: ['', 'el'] }, ek: {}, selam: true },
  };
  const ETAP_MASKOT = ['baykus', 'panda'];          // the etaps of the Duygular station that have a drawn mascot, in order
  const resimYolu = (m, name) => 'assets/images/english/' + m.klasor + '/' + name + '.webp?v=' + m.v;

  // the etap's picture on the path: the drawn mascot, else the coded owl
  function rozet(kaynak) {
    const m = MASKOT[ETAP_MASKOT[kaynak?.[1]]];
    if (m) return '<span class="bk-rozet bk-rozet-resim"><img src="' + resimYolu(m, 'neutral') + '" alt="" draggable="false"></span>';
    return '<span class="bk-rozet">' + cizim({ ...NOTR, ...IFADE.happy.y, agiz: .35 }, 'bkr' + (sayac++) + '-', false) + '</span>';
  }

  // the screen around the owl: the heading, Next Stage and the word buttons (sahne: the owl's HTML); no sign under the owl (the owner)
  // the buttons: 3 a row for 9, 4 a row for 8 or fewer, and 4 + 4 + 2 for 10 (the owner: the last two, the long words, twice as wide)
  function iskelet(c, kelimeler, sahne, kimin = 'baykuşun') {
    const on = kelimeler.length === 10, uc = kelimeler.length > 8 && !on;
    c.stage.innerHTML = '<div class="rk bk"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">Bir düğmeye dokun: ' + kimin + ' yüzü değişsin!</p></div>' +
      '<div class="bk-alan"><div class="bk-sahne">' + sahne + '</div>' +
      '<button type="button" class="rk-ileri bk-ileri" hidden>Next Stage ▶</button>' +
      '<button type="button" class="rk-atla" aria-label="Atla">Atla »</button></div>' +
      '<div class="bk-tuslar' + (uc ? '' : ' dort') + (on ? ' ikili' : '') + '" style="--sutun:' + (uc ? 3 : 4) + '">' +
      kelimeler.map(([w, tr], n) => '<button type="button" class="bk-tus" data-w="' + esc(w) + '" style="--c:' + (DUYGU_RENK[w] || RENKLER[n % RENKLER.length]) + '">' +
        '<b lang="en">' + esc(w) + '</b><small>' + esc(KISA_TR[w] || tr) + '</small><i class="bk-tik" aria-hidden="true">✓</i></button>').join('') + '</div></div>';
    return c.stage.querySelector('.bk');
  }

  // the drawn mascot's pictures, all stacked (neutral shown), the props' SVG over them
  function resimSahne(m, kelimeler) {
    const resimler = ['neutral', 'blink', ...kelimeler.map(([w]) => w)];
    const IMG = name => resimYolu(m, name);
    return '<div class="bk-resim bk-' + m.klasor + '"><i class="bk-golge" aria-hidden="true"></i><div class="bk-hareket"><div class="bk-pit">' +
      resimler.map(w => m.kareler[w]
        ? '<div class="bk-kare' + (w === 'neutral' ? ' on' : '') + '" data-w="' + esc(w) + '">' + m.kareler[w].map(k =>
            '<img class="kare-' + (k || 'ana') + '" src="' + IMG(k ? w + '-' + k : w) + '" alt="" draggable="false">').join('') + '</div>'
        : '<img data-w="' + esc(w) + '" src="' + IMG(w) + '" alt=""' + (w === 'neutral' ? ' class="on"' : '') + ' draggable="false">').join('') +
      '<svg class="bk-ust" viewBox="0 0 360 360" overflow="visible" aria-hidden="true"><g transform="translate(180 159) scale(1.62)">' + ekler() + '</g></svg>' +
      '</div></div></div>';
  }

  function oynaResim(c, kelimeler, m) {
    const live = { on: true };
    const root = iskelet(c, kelimeler, resimSahne(m, kelimeler), m.ad);
    const hareket = root.querySelector('.bk-hareket'), pit = root.querySelector('.bk-pit'), ust = root.querySelector('.bk-ust');
    const img = w => pit.querySelector('[data-w="' + w + '"]');
    const ileri = root.querySelector('.bk-ileri');
    const basildi = new Set();
    let secili = '', kirpZaman = 0;
    const yeniden = (e, cls) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); };
    // a feeling's moves (baykus.css): its entrance, played once (g-<word>), then a quiet loop that keeps it alive (i-<word>)
    // the feet stay on the ground (the moves bend the owl about its feet), and its shadow stays on the ground too, so a hop reads as
    // the owl leaving it, never as the picture sliding (data-g on .bk-resim drives the shadow)
    const kutu = root.querySelector('.bk-resim');
    const oynat = w => {
      hareket.className = 'bk-hareket';
      pit.className = 'bk-pit';
      kutu.dataset.g = '';
      if (calm()) return;
      void pit.offsetWidth;
      pit.classList.add('g-' + w);
      hareket.classList.add('i-' + w);
      kutu.dataset.g = w;
    };
    const goster = w => {
      const onceki = secili || 'neutral';
      secili = w;
      img(onceki)?.classList.remove('on');
      img('blink').classList.remove('on');
      img(w).classList.add('on');
      kutu.classList.remove('selam');
      ust.querySelectorAll('.bk-ek').forEach(e => e.classList.toggle('on', !!m.ek[w]?.includes(e.classList[1].slice(3))));
      oynat(w);
      root.querySelectorAll('.bk-tus').forEach(b => b.classList.toggle('secili', b.dataset.w === w));
      say(w);
    };
    // blinking, while the mascot is still neutral (before the first button); not while it waves
    const kirpistir = () => {
      if (!live.on) return;
      if (!secili && !calm() && !kutu.classList.contains('selam')) {
        img('blink').classList.add('on'); img('neutral').classList.remove('on');
        setTimeout(() => { if (!live.on || secili) return; img('blink').classList.remove('on'); img('neutral').classList.add('on'); }, 150);
      }
      kirpZaman = setTimeout(kirpistir, 2400 + Math.random() * 2600);
    };
    kirpZaman = setTimeout(kirpistir, 1500);
    // waving hello (the panda): when the etap opens, then now and then while it is still neutral (baykus.css .selam)
    let selamZaman = 0;
    const selamla = () => {
      if (!live.on || secili) return;
      yeniden(kutu, 'selam');
      selamZaman = setTimeout(selamla, 9000 + Math.random() * 5000);
    };
    if (m.selam) selamZaman = setTimeout(selamla, 700);
    kutu.addEventListener('animationend', e => { if (e.animationName === 'bk-f-selam') kutu.classList.remove('selam'); });
    root.querySelectorAll('.bk-tus').forEach(b => b.addEventListener('click', () => {
      playCue('tap');
      basildi.add(b.dataset.w);
      b.classList.add('basildi');
      goster(b.dataset.w);
      if (basildi.size === kelimeler.length && ileri.hidden) setTimeout(() => { if (!live.on) return; ileri.hidden = false; atla.hidden = true; playCue('correct'); }, 900);
    }));
    root.querySelector('.bk-sahne').addEventListener('click', () => { if (!secili) return; oynat(secili); say(secili); });
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    // ⏭ Atla (the tanıtım only, ingilizceoyunlar.md): on to the sınama at once
    const atla = root.querySelector('.rk-atla');
    atla.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    function stop() { live.on = false; clearTimeout(kirpZaman); clearTimeout(selamZaman); sus(); }
    return stop;
  }

  /* ---------- the questions after the tanıtım (Rakun Nasıl Biri?, the owner 12.12.2026) ----------
     Every word once, in a new order: the mascot takes the word's pose and move, and the word is said with it (the owner: the aim
     is listening, the pose shows the word); tapping the mascot says it again. Three English buttons (the word and two others, all
     one colour and with no Turkish, so only the sound and the word tell them apart). The right one: green, said again, the next
     question. A wrong one: red, it shakes and is said, then the word asked is said again; after the second wrong one the right
     one glows (as Sihirli Değnek's questions). A word's first try is saved (c.sonuc(word, right)). At the end the mascot waves,
     Next Stage ▶ (c.bitti). */
  function sor(c) {
    const m = Object.values(MASKOT).find(m => c.kelimeler.length && c.kelimeler.every(([w]) => m.kelimeler.includes(w)));
    if (!m) { c.bitti(); return () => {}; }
    const live = { on: true };
    const kelimeler = c.kelimeler;
    const karis = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
    c.stage.innerHTML = '<div class="rk bk bk-sor"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">Kelimeyi dinle, doğru düğmeye dokun!</p></div>' +
      '<div class="bk-alan"><div class="bk-noktalar" aria-hidden="true">' + '<i></i>'.repeat(kelimeler.length) + '</div>' +
      '<div class="bk-sahne">' + resimSahne(m, kelimeler) + '</div>' +
      '<button type="button" class="rk-ileri bk-ileri" hidden>Next Stage ▶</button></div>' +
      '<div class="bk-tuslar bk-secenekler" style="--sutun:3"></div></div>';
    const root = c.stage.querySelector('.bk');
    const kutu = root.querySelector('.bk-resim'), hareket = root.querySelector('.bk-hareket'), pit = root.querySelector('.bk-pit');
    const tuslar = root.querySelector('.bk-secenekler'), ileri = root.querySelector('.bk-ileri');
    const noktalar = [...root.querySelectorAll('.bk-noktalar i')];
    const img = w => pit.querySelector('[data-w="' + w + '"]');
    let gorunen = 'neutral', sorulan = null, yanlis = 0, busy = false;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const goster = w => {
      img(gorunen)?.classList.remove('on');
      img(w).classList.add('on');
      gorunen = w;
      // the owl's props (sparkles, steam …), as in its tanıtım
      pit.querySelectorAll('.bk-ust .bk-ek').forEach(e => e.classList.toggle('on', !!m.ek[w]?.includes(e.classList[1].slice(3))));
      hareket.className = 'bk-hareket'; pit.className = 'bk-pit'; kutu.dataset.g = '';
      kutu.classList.remove('selam');
      if (w === 'neutral') return;
      void pit.offsetWidth;
      pit.classList.add('g-' + w); hareket.classList.add('i-' + w); kutu.dataset.g = w;
    };
    const dinlet = () => { if (!live.on || !sorulan) return; sus(); say(sorulan); };
    const sira = karis(kelimeler.map(([w]) => w));
    let n = 0;
    function soruSor() {
      if (!live.on) return;
      sorulan = sira[n]; yanlis = 0; busy = false;
      noktalar.forEach((e, i) => e.classList.toggle('simdi', i === n));
      const secenek = karis([sorulan, ...karis(sira.filter(w => w !== sorulan)).slice(0, 2)]);
      tuslar.innerHTML = secenek.map(w => '<button type="button" class="bk-tus" data-w="' + esc(w) + '" style="--c:#2a8c9e"><b lang="en">' + esc(w) + '</b></button>').join('');
      tuslar.querySelectorAll('.bk-tus').forEach(b => b.addEventListener('click', () => sec(b)));
      goster(sorulan);
      dinlet();
    }
    async function sec(b) {
      const w = b.dataset.w;
      if (busy || !live.on || b.disabled || !sorulan) return;
      playCue('tap');
      if (w !== sorulan) {
        if (!yanlis) c.sonuc?.(sorulan, false);
        yanlis++;
        busy = true;
        b.disabled = true; b.classList.add('yanlis');
        playCue('retry', { gain: 0.5 });
        sus();
        await say(w);
        if (!live.on) return;
        await wait(350);
        if (!live.on) return;
        if (yanlis >= 2) tuslar.querySelector('[data-w="' + sorulan + '"]')?.classList.add('ipucu');
        busy = false;
        dinlet();
        return;
      }
      if (!yanlis) c.sonuc?.(sorulan, true);
      busy = true;
      b.classList.add('dogru');
      tuslar.querySelectorAll('.bk-tus').forEach(o => { if (o !== b) o.classList.add('sondu'); });
      playCue('correct', { gain: 0.5 });
      noktalar[n]?.classList.add('tamam');
      sus();
      await say(w);
      if (!live.on) return;
      await wait(900);
      if (!live.on) return;
      n++;
      if (n < sira.length) { soruSor(); return; }
      // the end: the mascot back to neutral, waving, and Next Stage ▶
      sorulan = null;
      noktalar.forEach(e => e.classList.remove('simdi'));
      tuslar.innerHTML = '';
      goster('neutral');
      if (m.selam) { void kutu.offsetWidth; kutu.classList.add('selam'); }
      ileri.hidden = false;
      playCue('correct');
    }
    kutu.addEventListener('animationend', e => { if (e.animationName === 'bk-f-rk-selam' || e.animationName === 'bk-f-selam') kutu.classList.remove('selam'); });
    root.querySelector('.bk-sahne').addEventListener('click', dinlet);
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    const ilk = setTimeout(soruSor, 500);
    function stop() { live.on = false; clearTimeout(ilk); sus(); }
    return stop;
  }

  /* ---------- the game ---------- */
  function oyna(c) {
    // words that are all a drawn mascot's: that mascot (pictures); other words: the coded owl
    const m = Object.values(MASKOT).find(m => c.kelimeler.length && c.kelimeler.every(([w]) => m.kelimeler.includes(w)));
    if (m) return oynaResim(c, c.kelimeler, m);
    const uid = 'bk' + (sayac++) + '-';
    const live = { on: true };
    const kelimeler = c.kelimeler.filter(([w]) => IFADE[w]);
    const root = iskelet(c, kelimeler, cizim(NOTR, uid));
    const svg = root.querySelector('.bk-svg'), hareket = svg.querySelector('.bk-hareket');
    const el = {};
    svg.querySelectorAll('[data-k]').forEach(e => { el[e.dataset.k] = e; });
    const ileri = root.querySelector('.bk-ileri');
    const basildi = new Set();
    let simdi = { ...NOTR }, hedef = { ...NOTR }, from = { ...NOTR }, t0 = 0, sure = 1, raf = 0, secili = '';
    let kirp = 0, bakinma = 0;

    const ciz = P => {
      const g = geo(P);
      for (const k in g) { const e = el[k]; if (e) for (const a in g[k]) e.setAttribute(a, g[k][a]); }
    };
    const kolay = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    const kare = now => {
      raf = 0;
      if (!live.on) return;
      const k = Math.min(1, (now - t0) / sure), e = kolay(k);
      for (const key in hedef) simdi[key] = from[key] + (hedef[key] - from[key]) * e;
      const P = { ...simdi };
      if (kirp) P.kapak = Math.max(P.kapak, kirp);
      if (bakinma) P.bx = Math.sin(now / 140) * .9;
      ciz(P);
      if (k < 1 || kirp || bakinma) raf = requestAnimationFrame(kare);
    };
    const git = (P, ms = 420) => {
      from = { ...simdi }; hedef = { ...P }; t0 = performance.now(); sure = calm() ? 1 : ms;
      if (!raf) raf = requestAnimationFrame(kare);
    };
    // blinking: now and then, unless the eyes are nearly shut already
    let kirpZaman = 0;
    const kirpistir = () => {
      if (!live.on) return;
      if (hedef.kapak < .6 && !calm()) {
        const bas = performance.now();
        const adim = now => {
          if (!live.on) return;
          const k = (now - bas) / 180;
          kirp = k < 1 ? Math.sin(Math.min(1, k) * Math.PI) : 0;
          if (!raf) raf = requestAnimationFrame(kare);
          if (k < 1) requestAnimationFrame(adim);
        };
        requestAnimationFrame(adim);
      }
      kirpZaman = setTimeout(kirpistir, 2600 + Math.random() * 2600);
    };
    kirpZaman = setTimeout(kirpistir, 1800);

    const goster = w => {
      const ifade = IFADE[w];
      secili = w;
      svg.querySelectorAll('.bk-ek').forEach(e => e.classList.toggle('on', ifade.ek?.includes(e.classList[1].slice(3))));
      if (ifade.dusunce) svg.querySelector('.bk-dusunce-yazi').textContent = ifade.dusunce;
      if (ifade.renk) svg.querySelectorAll('.bk-ten').forEach(e => e.setAttribute('fill', ifade.renk));
      hareket.setAttribute('class', 'bk-hareket' + (ifade.hareket ? ' ' + ifade.hareket : ''));
      bakinma = ifade.bakinma ? 1 : 0;
      git({ ...NOTR, ...ifade.y });
      root.querySelectorAll('.bk-tus').forEach(b => b.classList.toggle('secili', b.dataset.w === w));
      say(w);
    };
    root.querySelectorAll('.bk-tus').forEach(b => b.addEventListener('click', () => {
      playCue('tap');
      basildi.add(b.dataset.w);
      b.classList.add('basildi');
      goster(b.dataset.w);
      if (basildi.size === kelimeler.length && ileri.hidden) {
        setTimeout(() => { if (!live.on) return; ileri.hidden = false; atla.hidden = true; playCue('correct'); }, 900);
      }
    }));
    // tapping the owl: a little hop, and it says the word again
    root.querySelector('.bk-sahne').addEventListener('click', () => {
      if (!secili) return;
      hareket.classList.remove('dokun'); void hareket.getBBox(); hareket.classList.add('dokun');
      say(secili);
    });
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    const atla = root.querySelector('.rk-atla');
    atla.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    ciz(simdi);
    function stop() {
      live.on = false;
      clearTimeout(kirpZaman);
      if (raf) cancelAnimationFrame(raf);
      sus();
    }
    return stop;
  }

  return { oyna, sor, rozet };
})();
