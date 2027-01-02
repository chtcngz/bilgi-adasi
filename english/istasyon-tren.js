// İstasyon Treni: the new screen of a train (the owner, 17.12.2026; ekran: 'istasyon' in the
// island's tren.js; since 22.12.2026 every train). Mobile first: a phone held
// upright and a tablet on its side. Three layers, all the owner's pictures (assets/images/english/istasyon/, used as uploaded:
// WebP since 0.401.0, same size as the owner's files; their white grounds are keyed out on screen by the SVG filter #it-beyaz, the files are untouched):
// - the station without its board: arka-dikey (upright) or arka-yatay (on its side), placed so its near rail is the train's rail;
// - the floating wooden board (pano.webp) at the top middle: in its arched window the ticket clerk (an 8-pose sheet,
//   bilet-gorevlisi.webp) stands on the sill, facing right; a tap on the window says the question again (a pose and a little grow
//   while it speaks); in its wide frame the question's picture, whole (contain), a tap opens it large;
// - the red locomotive (lokomotif.webp, turned to face left) with the driver behind its cab window (an 8-pose sheet,
//   makinist.webp), then a wagon for every word, drawn here (the owner, 18.12.2026: warm wood, a cream panel, two wheels, a short
//   iron bar between them): its width follows its word, so the whole train fits the screen on one rail with no scrolling (the
//   word size is set once a question, from its longest stones); every wheel on the same rail line.
// The stones below show their words bare: lower case, no punctuation (Turkish names and I as they are). A word takes the form of
// the wagon it is put in, right or wrong: the capital and the mark (, . ? !) of the right sentence's word at that place, so the
// train always reads like a sentence and gives nothing away. Each stone is followed by itself (two "are" never mix up).
// The child taps a word stone: it goes into the cream panel of the first empty wagon (its place below stays as a faint empty
// slot); a tap on a stone in a wagon sends it back. GÖNDER ✓ checks the sentence; right: the unused stones go, the sentence's Turkish meaning
// stands in a cream box, SONRAKİ →; wrong: those wagons get an orange-red edge
// and shake and the words stay, the child taps the wrong ones back and GÖNDER opens again once the train is full and changed. No "listen" button and no avatar below: the clerk is the sound. The greeting at the start
// (only the sky and the train, no progress and no sound icons, only ×): the greeting written large in the sky while it is said.
// selam: 'soru' (Ada 1's Final Treni): the child chooses the time's greeting first, of four; the ride starts once it is right.
// At the top the shared bar (ust-bar.js, the owner 22.12.2026): a small sound on/off (the shared playCue switch) on the left, the
// counter capsule in the middle, the dialog's own close button on the right (18.12.2026: no home and no hint icon). The bottom area keeps one height for
// the whole ride (the most rows of stones any of its questions needs), so the station never moves between questions. The train
// can be dragged left and right with a finger; it moves by itself only as far as it must to show the wagon being filled.
// englishIstasyonTren.oyna(c): c = { stage, sefer: { ad, sorular, selam }, baslik, id(n), sonuc(id, right), bitti() }, as
// englishFinalTren. Returns a stop function.
const englishIstasyonTren = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const YOL = 'assets/images/english/istasyon/';
  const GORSEL = n => YOL + n + '?v=2';
  const RESIM = n => 'assets/images/english/' + n + '.webp?v=8';
  // a question's extra words: yanlis is one word, or a list of them (Ada 4's İyelik Treni: two, the owner 19.12.2026)
  const fazlalar = q => [].concat(q.yanlis || []);
  // every order of the answer that is right (the owner, 22.12.2026): the two words an "and" or "or" joins may change places (bread and
  // honey = honey and bread). By itself only when each side is one bare word: the left one starts the sentence or comes right after
  // SAG, the right one ends the sentence or its part (a comma). Elsewhere (an egg and olives, red and green peppers) the swap would
  // break the sentence: the question's veya lists its other right orders (veya: [] says there is none; tools/soru-listesi.js warns when it is missing).
  const SAG = /^(like|want|have|has|am|is|are)$/i;
  const siralar = q => {
    const w = q.en.split(' ');
    if (q.veya) return [w, ...[].concat(q.veya).map(x => x.split(' '))];
    const i = w.findIndex(x => /^(and|or)$/.test(x)), a = w[i - 1], b = w[i + 1];
    if (i < 1 || !b || (i > 1 && !SAG.test(w[i - 2])) || /[,.!?]$/.test(a) || !(i + 1 === w.length - 1 || /,$/.test(b))) return [w];
    if ([a, b].some(x => /^(I|you|me)\W*$/i.test(x))) return [w];
    const d = [...w];
    [d[i - 1], d[i + 1]] = [b, a];
    return [w, d];
  };
  // the pictures' measures (px of the owner's files), so every part keeps its place when the screen changes
  // the time of day of a ride, chosen at random (the owner, 18.12.2026: a child who plays only by day still sees the night): its
  // background (upright and sideways; the rail at the same place in all four) and its greeting
  const ARKA = {
    sabah: { dikey: { src: 'arka-dikey.webp', w: 1530, h: 2720, ray: 0.721 }, yatay: { src: 'arka-yatay.webp', w: 2720, h: 1530, ray: 0.718 } },
    ogle: { dikey: { src: 'arka-dikey-ogle.webp', w: 1512, h: 2688, ray: 0.721 }, yatay: { src: 'arka-yatay-ogle.webp', w: 2688, h: 1512, ray: 0.718 } },
    aksam: { dikey: { src: 'arka-dikey-aksam.webp', w: 1512, h: 2688, ray: 0.721 }, yatay: { src: 'arka-yatay-aksam.webp', w: 2688, h: 1512, ray: 0.718 } },
    gece: { dikey: { src: 'arka-dikey-gece.webp', w: 1512, h: 2688, ray: 0.721 }, yatay: { src: 'arka-yatay-gece.webp', w: 2688, h: 1512, ray: 0.718 } }
  };
  const SELAMLAR = { sabah: 'Good morning!', ogle: 'Good afternoon!', aksam: 'Good evening!', gece: 'Good night!' };
  // the board (2880 × 1440 with its ropes): the arched window and the wide frame, in % of the picture
  const PANO = { w: 2880, h: 1440, govdeUst: 0.09, govdeAlt: 0.937, sol: 0.072, sag: 0.928,
    pencere: { x: 484 / 2880, y: 456 / 1440, w: 509 / 2880, h: 618 / 1440 }, cerceve: { x: 1283 / 2880, y: 374 / 1440, w: 1205 / 2880, h: 816 / 1440 } };
  // the locomotive (2336 × 1752; what is drawn: x 196–2138, y 262–1513, the wheels' bottom on 1513) and its cab window, turned to face left
  const LOKO = { sw: 2336, sh: 1752, x: 196, y: 262, w: 1943, h: 1252, cam: { x: 0.668, w: 0.148, y: 0.204, h: 0.242 } };
  // the two 8-pose sheets (4 × 2): a pose is the 584 × 700 box of its cell (row 1 from y 120, row 2 from y 910)
  const POZ = { sw: 2336, sh: 1752, w: 584, h: 700, ust: [120, 910] };
  // a word bare (on a stone below) and in the form of wagon i of the right sentence
  const ADLAR = new Set(['Efe', 'Ela', 'Zeynep', 'Emir', 'Nehir', 'Defne', 'Selin', 'Murat', 'Elif', 'Pamuk']);
  // words written with a capital in every place (Ada 9): the days, the months, English, and Children's Day (day itself stays small)
  const BUYUK_HARFLI = new Set(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'English', "Children's", 'Day']);
  // a name keeps its capital, with 's too (Zeynep's), and so does TV, TVs; Renkli Şapkalar's name for Dayı counts as one (Ada 4's İyelik Treni)
  const ozel = w => { const ad = w.replace(/['’]s$/, ''); return w === 'I' || /^I['’]/.test(w) || /^[A-Z]{2,}s?$/.test(w) || ADLAR.has(ad) || BUYUK_HARFLI.has(w) || (typeof englishIyelik !== 'undefined' && ad === englishIyelik.ad('dayi')); };
  const yalin = w => {
    const k = w.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '');
    return ozel(k) ? k : k.toLowerCase();
  };
  // wagon i takes a capital only where a sentence starts (the first wagon, or after . ? !), not for a name standing there
  const bicim = (kok, words, i) => {
    const son = (words[i].match(/[^\p{L}\p{N}']+$/u) || [''])[0];
    const bas = i === 0 || /[.!?]$/.test(words[i - 1]);
    return (bas && !ozel(kok) ? kok.charAt(0).toUpperCase() + kok.slice(1) : kok) + son;
  };
  // the right sentence as the wagons write it: a word that needs a capital in every place (May, a new name) and is not known above comes out small;
  // tools/soru-listesi.js compares it with the sentence, a draft's too
  const tasYazisi = q => { const w = q.en.split(' '); return w.map((x, i) => bicim(yalin(x), w, i)).join(' '); };
  // the clerk: 1 hand at the ear, 2 showing to the right, 3 waving, 4 a ticket, 5 pointing right, 6 thumbs up, 7 thinking, 8 clapping
  const BILET = { bekle: 2, konus: 5, selam: 3, dogru: 6, yanlis: 7, son: 8, dinle: 1 };
  // the driver: 1 at the lever, 2 waving, 3 thumbs up, 4 hand at the ear, 5 cheering, 6 thinking, 8 the whistle
  const MAKINIST = { sur: 1, selam: 2, dogru: 3, yanlis: 6, son: 5, duduk: 8 };
  // what the clerk says for a picture question (a picture has no question line of its own)
  const RESIM_SOZU = { soyle: 'Resme bak ve cümleyi kur!' };
  const SVG = {
    ses: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="it-dalga" d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/><path class="it-kapali" d="M16 9l6 6M22 9l-6 6"/></svg>',
    tik: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12.5l5 5 10-11"/></svg>',
    buyutec: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  };
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  const sesAcik = () => typeof playCue !== 'function' || !playCue.isOn || playCue.isOn();
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  // a pose of a sheet as a background (its box scaled to the element)
  const pozStil = (n, src) => {
    const i = n - 1, sx = i % 4, sy = Math.floor(i / 4);
    return 'background-image:url(\'' + src + '\');background-size:' + (POZ.sw / POZ.w * 100) + '% ' + (POZ.sh / POZ.h * 100) + '%;' +
      'background-position:' + (sx * POZ.w / (POZ.sw - POZ.w) * 100) + '% ' + (POZ.ust[sy] / (POZ.sh - POZ.h) * 100) + '%';
  };
  // the drawn part of a picture as a background
  const kesitStil = (k, src) => 'background-image:url(\'' + src + '\');background-size:' + (k.sw / k.w * 100) + '% ' + (k.sh / k.h * 100) + '%;' +
    'background-position:' + (k.x / (k.sw - k.w) * 100) + '% ' + (k.y / (k.sh - k.h) * 100) + '%';

  function oyna(c) {
    const live = { on: true };
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const alive = () => live.on && root.isConnected;
    const sorular = shuffled(c.sefer.sorular.map((q, n) => ({ ...q, id: c.id(n) })));
    const vakit = shuffled(Object.keys(ARKA))[0], SELAM = SELAMLAR[vakit];
    let dogru = 0;

    c.stage.innerHTML = '<div class="it" data-yon="yatay" data-vakit="' + vakit + '">' +
      // the white key: alpha = 35.5 − 12 (r + g + b): white goes, cream and every colour stay; then kept inside the picture's own
      // alpha (feComposite in), or a transparent pixel (0, 0, 0, 0) would come out opaque black
      '<svg class="it-filtre" width="0" height="0" aria-hidden="true" focusable="false"><filter id="it-beyaz" color-interpolation-filters="sRGB">' +
      '<feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -12 -12 -12 0 35.5" result="k"/><feComposite in="k" in2="SourceAlpha" operator="in"/></filter>' +
      // the clerk on the dark booth: the same key, then its edge pulled in by a pixel so no pale rim is left around her
      '<filter id="it-beyaz-ince" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -12 -12 -12 0 35.5" result="k"/>' +
      '<feMorphology in="k" operator="erode" radius="1" result="e"/><feComposite in="SourceGraphic" in2="e" operator="in" result="s"/><feComposite in="s" in2="SourceAlpha" operator="in"/></filter></svg>' +
      '<img class="it-arka" alt="" draggable="false">' +
      '<h2 id="eng1-prompt" class="it-baslik" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      englishUstBar.html({ toplam: sorular.length, sol: '<button type="button" class="ub-dugme it-ses" aria-label="Ses">' + SVG.ses + '</button>' }) +
      '<div class="it-pano gizli">' +
      '<img class="it-pano-resim" src="' + GORSEL('pano.webp') + '" alt="" draggable="false">' +
      '<button type="button" class="it-pencere" aria-label="Soruyu tekrar dinle"><span class="it-bilet" style="' + pozStil(BILET.bekle, GORSEL('bilet-gorevlisi.webp')) + '"></span></button>' +
      '<span class="it-dalgalar" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<button type="button" class="it-cerceve" aria-label="Resmi büyüt"><span class="it-resim-kutu"></span><i class="it-buyutec" aria-hidden="true" hidden>' + SVG.buyutec + '</i></button></div>' +
      '<p class="it-selam-yazi" aria-hidden="true" hidden></p>' +
      '<div class="it-ray"></div>' +
      '<div class="it-alt"><div class="it-taslar"></div><div class="it-aksiyon">' +
      '<button type="button" class="it-btn it-sonraki" hidden><span>SONRAKİ</span><i class="it-tik">' + SVG.ok + '</i></button>' +
      '<button type="button" class="it-btn it-gonder" disabled><span>GÖNDER</span><i class="it-tik">' + SVG.tik + '</i></button></div></div>' +
      '<div class="it-buyuk" hidden><img alt="" draggable="false"></div></div>';

    const root = c.stage.querySelector('.it'), $ = s => root.querySelector(s);
    const arka = $('.it-arka'), pano = $('.it-pano'), pencere = $('.it-pencere'), bilet = $('.it-bilet');
    const cerceve = $('.it-cerceve'), resimKutu = $('.it-resim-kutu'), ray = $('.it-ray'), alt = $('.it-alt'), taslar = $('.it-taslar');
    const sonrakiBtn = $('.it-sonraki'), gonder = $('.it-gonder'), selamYazi = $('.it-selam-yazi'), buyutec = $('.it-buyutec');
    const buyuk = $('.it-buyuk'), sesBtn = $('.it-ses');
    const bar = englishUstBar.kur(root, sorular.length), ust = bar.el;

    // ---- sound: the shared switch (playCue) also silences the voices of this game ----
    const sesGoster = () => sesBtn.classList.toggle('kapali', !sesAcik());
    sesGoster();
    document.addEventListener('soundchange', sesGoster);
    sesBtn.onclick = () => {
      if (typeof playCue !== 'function' || !playCue.setEnabled) return;
      const ac = !sesAcik();
      if (!ac) sus();
      playCue.setEnabled(ac);
      sesGoster();
    };
    const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); window.speechSynthesis?.cancel(); };
    const say = (text, ses = 'a') => (!sesAcik() || typeof ingilizceSes === 'undefined' ? wait(400) : ingilizceSes.say(text, false, ses));
    const trSay = text => {
      if (!sesAcik()) return wait(400);
      if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop();
      return typeof turkceSes !== 'undefined' ? turkceSes.say(text, { rate: 0.95 }) : Promise.resolve();
    };

    // ---- the layout: the background placed on the rail line, the board in the sky, the train's size ----
    let olcu = { W: 0, H: 0, wh: 60, lw: 150, lh: 84, railY: 0 };
    let tren = null;
    // the greeting's letters as large as the sky's width allows (one line)
    const selamSigdir = () => {
      if (selamYazi.hidden || !selamYazi.firstChild) return;
      let f = root.dataset.yon === 'dikey' ? 52 : 80;
      selamYazi.style.fontSize = f + 'px';
      while (f > 22 && selamYazi.firstChild.offsetWidth > olcu.W - 32) { f -= 2; selamYazi.style.fontSize = f + 'px'; }
    };
    const yerlestir = () => {
      const W = root.clientWidth, H = root.clientHeight;
      if (!W || !H) return;
      const yon = W / H < 1 ? 'dikey' : 'yatay';
      root.dataset.yon = yon;
      const A = ARKA[vakit][yon];
      if (!arka.src.includes(A.src)) arka.src = GORSEL(A.src);
      const ustH = ust.offsetTop + ust.offsetHeight;
      const altH = altYuksekligi(W, yon);
      // drawn wagons: one height for the ride (their width follows the word); the locomotive a little taller than a wagon
      const wh = yon === 'dikey' ? Math.round(Math.max(42, Math.min(54, W * 0.13))) : Math.round(Math.max(54, Math.min(80, H * 0.1)));
      const lh = Math.round(wh * 1.3), lw = Math.round(lh * LOKO.w / LOKO.h);
      const railY = Math.round(H - altH - 4);
      // the background: as large as it must be to cover the screen with its near rail on railY
      const r = A.ray;
      const s = Math.max(W / A.w, H / A.h, railY / (r * A.h), (H - railY) / ((1 - r) * A.h));
      Object.assign(arka.style, { width: A.w * s + 'px', height: A.h * s + 'px', left: (W - A.w * s) / 2 + 'px', top: railY - r * A.h * s + 'px' });
      ray.style.height = railY + 'px';
      // the board: as large as the sky between the top buttons and the train allows, its body a little above the middle of it
      const trenUst = railY - lh - 10;
      const govde = PANO.govdeAlt - PANO.govdeUst;
      const bosluk = Math.max(60, trenUst - ustH - 6);
      const bw = Math.max(200, Math.min((W - 12) / (PANO.sag - PANO.sol), bosluk / (govde / 2), 1100));
      const bh = bw / 2;
      const govdeUst = ustH + 4 + Math.max(0, (bosluk - govde * bh) * (yon === 'dikey' ? 0.5 : 0.3));
      Object.assign(pano.style, { width: bw + 'px', height: bh + 'px', left: (W - bw) / 2 + 'px', top: govdeUst - PANO.govdeUst * bh + 'px' });
      olcu = { W, H, wh, lw, lh, railY };
      root.style.setProperty('--gok-ust', ustH + 'px');
      root.style.setProperty('--gok-boy', Math.max(60, trenUst - ustH) + 'px');
      root.style.setProperty('--wh', wh + 'px');
      root.style.setProperty('--lw', lw + 'px');
      root.style.setProperty('--lh', lh + 'px');
      resimSigdir();
      selamSigdir();
      tren?.boyut();
    };
    const izle = new ResizeObserver(() => yerlestir());
    izle.observe(root);
    // the bottom area's one height for this ride: the stones of every question are laid out once (unseen) and the tallest counts
    let altOlcu = '', secenekte = false;   // secenekte: the greeting question is on the screen
    // a long sentence on a phone held upright (the owner, 22.12.2026): when its stones need more than two rows they get smaller,
    // a step at a time (data-boy 1–3 in the css), never GÖNDER; done again for every question, as its shuffled order counts too
    const tasSigdir = yon => {
      for (let boy = 0; ; boy++) {
        taslar.dataset.boy = boy;
        if (yon !== 'dikey' || boy === 3 || new Set([...taslar.children].map(y => y.offsetTop)).size <= 2) return boy;
      }
    };
    // measured again once the letters' own font is in (a fallback font is narrower and gave a row too few)
    document.fonts?.ready.then(() => { if (alive()) { altOlcu = ''; yerlestir(); } });
    const altYuksekligi = (W, yon) => {
      if (altOlcu.startsWith(W + yon + ':')) return +altOlcu.split(':')[1];
      const eski = [...taslar.childNodes], gizli = [gonder.hidden, sonrakiBtn.hidden];
      alt.style.height = '';
      gonder.hidden = false; sonrakiBtn.hidden = true;
      const eskiBoy = taslar.dataset.boy || 0;
      let en = 0;
      for (const q of sorular) {
        taslar.replaceChildren(...[...q.en.split(' '), ...fazlalar(q)].filter(Boolean).map((w, i, hepsi) => { const y = el('span', 'it-yuva'); y.append(el('span', 'it-tas', esc(yalin(w)))); return y; }));
        tasSigdir(yon);
        en = Math.max(en, alt.offsetHeight);
      }
      // the greeting question's four options need their room too (selam: 'soru')
      if (c.sefer.selam === 'soru') {
        taslar.dataset.boy = 0;
        taslar.classList.add('secenekler');
        taslar.replaceChildren(...Object.values(SELAMLAR).map(w => el('span', 'it-tas', esc(w.slice(0, -1)))));
        en = Math.max(en, alt.offsetHeight);
      }
      taslar.classList.toggle('secenekler', secenekte);
      taslar.replaceChildren(...eski);
      taslar.dataset.boy = eskiBoy;
      [gonder.hidden, sonrakiBtn.hidden] = gizli;
      alt.style.height = en + 'px';
      altOlcu = W + yon + ':' + en;
      return en;
    };

    // the question's picture fills the frame whole (contain), its "?" where a balon picture's empty bubble is
    const resimSigdir = () => {
      const img = resimKutu.querySelector('img');
      if (resimKutu.querySelector('.it-soz')) { sozSigdir(); return; }
      if (resimKutu.querySelector('.it-cizim')) return;
      if (!img?.naturalWidth) return;
      const fw = cerceve.clientWidth, fh = cerceve.clientHeight, oran = img.naturalWidth / img.naturalHeight;
      const w = Math.min(fw, fh * oran), h = w / oran;
      Object.assign(resimKutu.style, { width: w + 'px', height: h + 'px' });
    };
    // a dialogue with no picture and no card (the owner, 18.12.2026): the clerk's line written in the frame, as large as fits
    // (one line or two, never under 14px); a tap on it says it again, as the window does
    const sozSigdir = () => {
      const soz = resimKutu.querySelector('.it-soz');
      if (!soz) return;
      const yazi = soz.firstChild;
      for (let px = Math.min(44, cerceve.clientHeight * 0.3); px >= 14; px -= 1) {
        soz.style.fontSize = px + 'px';
        if (yazi.offsetWidth <= soz.clientWidth * 0.88 && yazi.offsetHeight <= soz.clientHeight * 0.8) return;
      }
    };
    cerceve.onclick = () => {
      const img = resimKutu.querySelector('img');
      if (pano.classList.contains('gizli')) return;
      if (resimKutu.querySelector('.it-soz, .it-cizim')) { if (alive()) { cue('tap', { gain: 0.3 }); konus(); } return; }
      if (!img) return;
      buyuk.querySelector('img').src = img.src;
      buyuk.hidden = false;
      buyuk.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
    };
    buyuk.onclick = () => { buyuk.hidden = true; };

    // ---- the clerk and the driver ----
    const biletPoz = n => { bilet.style.cssText = pozStil(n, GORSEL('bilet-gorevlisi.webp')); };
    let soruSesi = null;        // what the clerk says again
    let konusmaNo = 0;
    const konus = async () => {
      if (!soruSesi || !alive()) return;
      const ben = ++konusmaNo;
      pencere.classList.add('konusuyor');
      biletPoz(BILET.konus);
      await soruSesi();
      if (ben !== konusmaNo || !alive()) return;
      pencere.classList.remove('konusuyor');
      biletPoz(BILET.bekle);
    };
    pencere.onclick = () => { if (!alive() || pano.classList.contains('gizli')) return; cue('tap', { gain: 0.3 }); konus(); };

    // ---- a train: the locomotive (the driver behind its window) and a wagon for every word ----
    // the word size of a train: it is built once unseen with its widest stones in the wagons, and the words get as large as they
    // can while the whole train still fits the screen (a short word's wagon keeps room for its two wheels: --enaz)
    const olcer = document.createElement('canvas').getContext('2d');
    const yaziBul = (t, sayi, kelimeler) => {
      olcer.font = '900 100px ' + getComputedStyle(root).fontFamily;
      const enler = kelimeler.map(w => [w, olcer.measureText(w).width]).sort((a, b) => b[1] - a[1]).slice(0, sayi).map(x => x[0]);
      const vagonlar = [...t.querySelectorAll('.it-vagon')];
      vagonlar.forEach((v, i) => { v.classList.remove('bos'); v.firstChild.replaceChildren(el('span', 'it-tas', esc(enler[i] || ''))); });
      const sinir = olcu.W - 10;
      let f = root.dataset.yon === 'dikey' ? 19 : 26;
      t.style.setProperty('--yazi', f + 'px');
      while (f > 10 && t.scrollWidth > sinir) { f -= 0.5; t.style.setProperty('--yazi', f + 'px'); }
      const gest = t.scrollWidth;
      // an empty wagon: as wide as the full ones are on average, so the train keeps its length while it fills
      const bos = sayi ? vagonlar.reduce((a, v) => a + v.firstChild.offsetWidth, 0) / sayi : 0;
      vagonlar.forEach(v => { v.classList.add('bos'); v.firstChild.replaceChildren(); });
      t.style.setProperty('--bos', bos + 'px');
      return gest;
    };
    const trenKur = (sayi, kelimeler = []) => {
      ray.querySelector('.it-tren')?.remove();
      const t = el('div', 'it-tren');
      // a long sentence on a narrow screen: a smaller locomotive, so the wagons keep their room
      const kucuk = olcu.W < 520 ? (sayi >= 7 ? 0.58 : sayi >= 5 ? 0.72 : 0.88) : 1;
      const lw = Math.round(olcu.lw * kucuk), lh = Math.round(olcu.lh * kucuk);
      t.style.setProperty('--lw', lw + 'px');
      t.style.setProperty('--lh', lh + 'px');
      t.style.setProperty('--enaz', Math.round(olcu.wh * 0.62) + 'px');
      t.innerHTML = '<span class="it-loko"><span class="it-makinist"></span><span class="it-loko-resim" style="' + kesitStil(LOKO, GORSEL('lokomotif.webp')) + '"></span></span>' +
        Array.from({ length: sayi }, (_, i) => '<span class="it-vagon bos" data-i="' + i + '"><span class="it-panel"></span><i class="it-teker"></i><i class="it-teker"></i></span>').join('');
      t.style.visibility = 'hidden';
      ray.append(t);
      const boy = { gest: yaziBul(t, sayi, kelimeler) };
      t.style.visibility = '';
      const makinist = t.querySelector('.it-makinist');
      let x = olcu.W + 40;
      const tr = {
        el: t, vagonlar: [...t.querySelectorAll('.it-vagon')], paneller: [...t.querySelectorAll('.it-panel')],
        poz: n => { makinist.style.cssText = pozStil(n, GORSEL('makinist.webp')); },
        genislik: () => Math.max(t.scrollWidth, boy.gest),
        boyut: () => { t.style.transition = 'none'; tr.git(tr.hedef(), 0); },
        // the train's place: whole and a little left of the middle when it fits; else where it is, moved only as far as it
        // must so wagon i (the one being filled) shows whole, with a little of the next one
        sinir: v => { const W = olcu.W, G = tr.genislik(); return G + 24 <= W ? Math.max(8, (W - G) * 0.35) : Math.min(5, Math.max(W - 5 - G, v)); },
        hedef: (i = tr.aktif()) => {
          const W = olcu.W, G = tr.genislik();
          if (G + 24 <= W) return tr.sinir(0);
          const v0 = tr.vagonlar[i], sol = v0 ? v0.offsetLeft : 0, sag = sol + (v0 ? v0.offsetWidth : 0);
          let v = x > W ? 5 : x;
          if (v + sol < 5) v = 5 - sol + (i ? olcu.wh * 0.5 : 0);
          else if (v + sag > W - 5) v = W - 5 - sag - (i < sayi - 1 ? olcu.wh * 0.5 : 0);
          return tr.sinir(v);
        },
        aktif: () => { const i = tr.paneller.findIndex(p => !p.firstChild); return i < 0 ? sayi - 1 : i; },
        git: (to, ms, ease = 'cubic-bezier(.3,.7,.3,1)') => new Promise(resolve => {
          x = to;
          t.style.transition = ms ? 'transform ' + ms + 'ms ' + ease : 'none';
          t.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
          if (!ms) return resolve();
          t.classList.add('yolda');
          setTimeout(() => { t.classList.remove('yolda'); resolve(); }, ms + 30);
        }),
        kamera: i => { const h = tr.hedef(i); return Math.abs(h - x) < 1 ? Promise.resolve() : tr.git(h, 420, 'ease'); },
        gel: () => { t.style.transition = 'none'; t.style.transform = 'translateX(' + (olcu.W + 40) + 'px)'; void t.offsetWidth; return tr.git(tr.hedef(), 1700); },
        ayril: () => tr.git(-(tr.genislik() + 80), 1800, 'cubic-bezier(.55,0,.8,.4)'),
        get x() { return x; }
      };
      // a finger drags the train left and right (a tap on a stone in a wagon still sends it back)
      let surukle = null;
      t.addEventListener('pointerdown', e => {
        if (t.classList.contains('yolda') || tr.genislik() + 24 <= olcu.W) return;
        surukle = { id: e.pointerId, x0: e.clientX, v0: x, oldu: false };
      });
      t.addEventListener('pointermove', e => {
        if (!surukle || e.pointerId !== surukle.id) return;
        const dx = e.clientX - surukle.x0;
        if (!surukle.oldu && Math.abs(dx) < 8) return;
        if (!surukle.oldu) { surukle.oldu = true; t.setPointerCapture?.(e.pointerId); }
        tr.git(tr.sinir(surukle.v0 + dx), 0);
      });
      const birak = e => { if (surukle && e.pointerId === surukle.id) { if (surukle.oldu) t._surukledi = Date.now(); surukle = null; } };
      t.addEventListener('pointerup', birak);
      t.addEventListener('pointercancel', birak);
      // the click that ends a drag is not a tap on a stone
      t.addEventListener('click', e => { if (Date.now() - (t._surukledi || 0) < 300) { e.stopPropagation(); e.preventDefault(); } }, true);
      tr.poz(MAKINIST.sur);
      tren = tr;
      tr.boyut();
      return tr;
    };

    // ---- a word stone: in its slot below, or in a wagon's panel; a FLIP move between the two ----
    const tasi = (tas, hedef) => {
      const once = tas.getBoundingClientRect();
      // its slot below keeps the stone's size while the stone is in a wagon (a faint empty place, nothing moves)
      const eski = tas.parentElement;
      if (eski?.classList.contains('it-yuva') && hedef !== eski) Object.assign(eski.style, { width: once.width + 'px', height: once.height + 'px' });
      if (hedef.classList.contains('it-yuva')) Object.assign(hedef.style, { width: '', height: '' });
      hedef.append(tas);
      const sonra = tas.getBoundingClientRect();
      const dx = once.left + once.width / 2 - (sonra.left + sonra.width / 2), dy = once.top + once.height / 2 - (sonra.top + sonra.height / 2);
      tas.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + (once.width / Math.max(1, sonra.width)) + ')' }, { transform: 'none' }],
        { duration: 320, easing: 'cubic-bezier(.3,.8,.4,1)' });
    };
    // a long word gets a smaller font in its wagon (the wagon keeps its size)
    const sigdir = tas => {
      tas.style.fontSize = '';
      if (!tas.closest('.it-panel')) return;
      let f = parseFloat(getComputedStyle(tas).fontSize);
      while (f > 9 && tas.scrollWidth > tas.clientWidth + 1) { f -= 1; tas.style.fontSize = f + 'px'; }
    };

    // ⏰ the greeting at the start: only the sky (the board hidden), the locomotive comes, the driver waves and says it
    const selamla = async () => {
      pano.classList.add('gizli');
      root.classList.add('selamda');
      taslar.innerHTML = '';
      for (const b of [gonder, sonrakiBtn]) b.hidden = true;
      const t = trenKur(0);
      t.poz(MAKINIST.duduk);
      await t.gel();
      if (!alive()) return;
      if (c.sefer.selam === 'soru') { t.poz(MAKINIST.sur); await selamSor(t); if (!alive()) return; }
      t.poz(MAKINIST.selam);
      // the greeting written large in the middle of the sky while it is said
      selamYazi.replaceChildren(el('span', '', esc(SELAM)));
      selamYazi.hidden = false;
      selamSigdir();
      selamYazi.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 420, easing: 'ease-out' });
      await say(SELAM, 'b');
      await wait(700);
      if (!alive()) return;
      await selamYazi.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).finished;
      selamYazi.hidden = true;
      t.poz(MAKINIST.duduk);
      await t.ayril();
      root.classList.remove('selamda');
      taslar.innerHTML = '';
      taslar.classList.remove('secenekler');
      gonder.style.visibility = '';
      gonder.hidden = true;
      secenekte = false;
    };
    // the greeting question (the owner, 18.12.2026; Ada 1's Final Treni): four options under the rails, the child tells the time by the
    // sky; the choice can be changed until GÖNDER. Wrong: only that button shakes, orange-red, and the child tries again; right: it
    // turns green, the others fade. It is no question of the ride: it is not counted and not saved
    const selamSor = t => new Promise(resolve => {
      let secili = null;
      secenekte = true;
      taslar.dataset.boy = 0;
      taslar.classList.add('secenekler');
      const dugmeler = Object.values(SELAMLAR).map(w => {
        const b = el('button', 'it-tas', esc(w.slice(0, -1)));
        b.type = 'button'; b.lang = 'en';
        b.onclick = () => {
          if (!alive()) return;
          for (const o of dugmeler) o.classList.remove('secili', 'yanlis');
          b.classList.add('secili');
          secili = b;
          gonder.disabled = false;
          cue('tap', { gain: 0.4 });
        };
        return b;
      });
      taslar.replaceChildren(...dugmeler);
      gonder.hidden = false; gonder.disabled = true;
      taslar.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'ease-out' });
      gonder.onclick = () => {
        if (!secili || gonder.disabled || !alive()) return;
        const b = secili;
        secili = null;
        gonder.disabled = true;
        b.classList.remove('secili');
        if (b.textContent + '!' === SELAM) {
          for (const o of dugmeler) { o.disabled = true; o.classList.add(o === b ? 'dogru' : 'silik'); }
          gonder.style.visibility = 'hidden';   // its place stays, so the options do not move
          cue('correct');
          resolve();
        } else {
          b.classList.add('yanlis');
          b.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(-2px)' }, { transform: 'translateX(0)' }], { duration: 360, easing: 'ease-in-out' });
          cue('retry');
          t.poz(MAKINIST.yanlis);
          setTimeout(() => { if (alive() && gonder.style.visibility !== 'hidden') t.poz(MAKINIST.sur); }, 1200);
        }
      };
    });

    // a question: the board, the train, the stones; GÖNDER, then Sonraki (right) or the red wagons to change (wrong)
    let ilkResim = true;
    const soru = (q, n) => new Promise(resolve => {
      const words = q.en.split(' '), kokler = words.map(yalin), dogruSiralar = siralar(q).map(d => d.map(yalin));
      bar.soru(n);
      // the board: the clerk in the window, the picture (a balon sorusu's, or a portrait card in a dialogue) in the frame
      pano.classList.remove('gizli');
      biletPoz(BILET.bekle);
      const ad = q.resim?.startsWith('soru/') ? q.resim.slice(5) : null;
      // a drawn question (Ada 2: renk, sekil, ok, pusula; the same drawings as the old trains'): on cream paper, whole; the cherries of a
      // favourite colour in a thought cloud, as they are the answer's hint. A tap says the question again, as with a written line
      if (q.renk || q.sekil || q.ok || q.pusula) {
        const favori = q.tip === 'diyalog' && !!q.renk && /favourite colou?r/i.test(q.soru);
        resimKutu.innerHTML = '<span class="it-cizim' + (favori ? ' dusunce' : '') + '">' + englishFinalTren.isaret(q) + '</span>';
        Object.assign(resimKutu.style, { width: '100%', height: '100%' });
        buyutec.hidden = true;
      } else
      // a dialogue with neither a picture nor a card: its line in the frame, no picture fetched (the owner, 18.12.2026)
      if (q.tip === 'diyalog' && !q.resim && !q.kart) {
        resimKutu.innerHTML = '<span class="it-soz" lang="en"><span>' + esc(q.soru) + '</span></span>';
        Object.assign(resimKutu.style, { width: '100%', height: '100%' });
        buyutec.hidden = true;
        sozSigdir();
        document.fonts?.ready.then(() => { if (alive()) sozSigdir(); });
      } else {
        const src = ad ? 'assets/images/english/soru/' + ad + '.webp?v=9' : RESIM(q.resim || q.kart);
        const b = q.balon || ad && Object.values(window.englishSorular || {}).flat().flatMap(st => st.sorular || []).find(x => x.balon?.resim === ad)?.balon;
        resimKutu.innerHTML = '<img src="' + esc(src) + '" alt="" draggable="false">' +
          (b ? '<b class="it-soru-isareti" style="left:' + (b.x + b.w / 2) + '%;top:' + (b.y + b.h / 2) + '%" aria-hidden="true">?</b>' : '') +
          ''; buyutec.hidden = false;
        const img = resimKutu.querySelector('img');
        if (img.complete) resimSigdir(); else img.addEventListener('load', resimSigdir, { once: true });
      }
      // what the clerk says: a dialogue's asker's line (in English); for a picture, look and build (in Turkish)
      soruSesi = q.tip === 'diyalog' ? () => say(q.soru) : () => trSay(RESIM_SOZU.soyle);
      // the stones, shuffled, each in a slot of its own
      taslar.innerHTML = '';
      const taslarListe = shuffled([...kokler, ...fazlalar(q).map(yalin)].filter(Boolean)).map((w, k) => {
        const yuva = el('span', 'it-yuva'), tas = el('button', 'it-tas', esc(w));
        tas.type = 'button'; tas.lang = 'en'; tas.disabled = true;
        tas.dataset.kok = w; tas.dataset.id = n + '-' + k;
        tas._yuva = yuva;
        yuva.append(tas);
        taslar.append(yuva);
        return tas;
      });
      sonrakiBtn.hidden = true;
      gonder.hidden = false; gonder.disabled = true;
      yerlestir();
      tasSigdir(root.dataset.yon);
      const t = trenKur(words.length, [...words, ...fazlalar(q).map(w => yalin(w) + ',')].filter(Boolean));
      let ilk = true, kilit = true, ayni = false;   // ayni: the train as it was when GÖNDER said wrong
      const guncelle = () => {
        const dolu = t.paneller.every(p => p.firstChild);
        t.vagonlar.forEach((v, i) => v.classList.toggle('bos', !t.paneller[i].firstChild));
        gonder.disabled = !dolu || kilit || ayni;
        t.vagonlar.forEach((v, i) => v.classList.toggle('aktif', !kilit && !t.paneller[i].firstChild && i === t.aktif()));
      };
      for (const tas of taslarListe) tas.onclick = () => {
        if (kilit || !alive()) return;
        const panel = tas.closest('.it-panel');
        if (panel) {
          // back to its slot below
          panel.closest('.it-vagon').classList.remove('yanlis');
          tas.textContent = tas.dataset.kok;
          tasi(tas, tas._yuva);
          tas._yuva.classList.remove('bos');
          sigdir(tas);
          cue('tap', { gain: 0.3 });
        } else {
          const bos = t.paneller.find(p => !p.firstChild);
          if (!bos) { if (typeof fx !== 'undefined') fx.bump?.(tas, 'missed'); return; }
          tas._yuva.classList.add('bos');
          tas.textContent = bicim(tas.dataset.kok, words, t.paneller.indexOf(bos));
          tasi(tas, bos);
          sigdir(tas);
          cue('tap', { gain: 0.4 });
          bos.closest('.it-vagon').animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' }], { duration: 260, easing: 'ease-out' });
        }
        ayni = false;
        guncelle();
        t.kamera();
      };
      gonder.onclick = async () => {
        if (gonder.disabled || kilit) return;
        kilit = true; guncelle();
        // held against the right order nearest to what the child built
        const yanlislar = dogruSiralar.map(d => t.paneller.map((p, i) => p.firstChild.dataset.kok !== d[i] ? i : -1).filter(i => i >= 0))
          .reduce((en, y) => (y.length < en.length ? y : en));
        if (!yanlislar.length) {
          // right: the wagons shine, the clerk and the driver are glad, the sentence is said; then Sonraki
          t.vagonlar.forEach(v => v.classList.add('dogru'));
          c.sonuc(q.id, ilk);
          if (ilk) dogru++;
          cue('correct');
          biletPoz(BILET.dogru); t.poz(MAKINIST.dogru);
          gonder.hidden = true;
          // the unused stones and the empty places go; the sentence's Turkish meaning stands in their place
          taslar.replaceChildren(el('p', 'it-aciklama', esc(q.tr || '')));
          taslar.firstChild.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
          await say(t.paneller.map(p => p.firstChild.textContent).join(' '), 'b');   // as the child built it
          if (!alive()) return;
          sonrakiBtn.hidden = false;
          sonrakiBtn.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.3,1.5,.5,1)' });
          sonrakiBtn.focus({ preventScroll: true });
        } else {
          // wrong: those wagons get an orange-red edge and a small shake, the words stay; a tap sends a wrong one back, GÖNDER opens once something changed
          ilk = false;
          cue('retry');
          biletPoz(BILET.yanlis); t.poz(MAKINIST.yanlis);
          for (const i of yanlislar) {
            const v = t.vagonlar[i];
            v.classList.add('yanlis');
            v.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(3px)' }, { transform: 'translateX(-2px)' }, { transform: 'translateX(0)' }], { duration: 360, easing: 'ease-in-out' });
          }
          await t.kamera(yanlislar[0]);
          if (!alive()) return;
          biletPoz(BILET.bekle); t.poz(MAKINIST.sur);
          ayni = true; kilit = false; guncelle();
        }
      };
      sonrakiBtn.onclick = async () => {
        if (!alive() || sonrakiBtn.hidden) return;
        sonrakiBtn.hidden = true;
        for (const tas of taslarListe) tas.disabled = true;
        t.poz(MAKINIST.duduk);
        await t.ayril();
        if (alive()) resolve();
      };
      (async () => {
        t.poz(MAKINIST.duduk);
        await t.gel();
        if (!alive()) return;
        t.poz(MAKINIST.sur);
        for (const tas of taslarListe) tas.disabled = false;
        taslar.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'ease-out' });
        kilit = false; guncelle();
        // the clerk says the question: a dialogue every time, the picture's instruction the first time only (again on a tap)
        if (q.tip === 'diyalog' || ilkResim) { if (q.tip !== 'diyalog') ilkResim = false; await konus(); }
      })();
    });

    // the end: the clerk claps, the driver cheers, the stars in the frame, 🏁 Bitir below
    const bitir = () => {
      const yildiz = dogru >= sorular.length - 1 ? 3 : dogru >= sorular.length - 4 ? 2 : 1;
      pano.classList.remove('gizli');
      biletPoz(BILET.son);
      soruSesi = null;
      resimKutu.innerHTML = '<span class="it-sonuc"><strong>' + '⭐'.repeat(yildiz) + '<i>' + '⭐'.repeat(3 - yildiz) + '</i></strong>' +
        '<small><b>' + dogru + '</b> / ' + sorular.length + ' ilk denemede doğru</small></span>';
      Object.assign(resimKutu.style, { width: '100%', height: '100%' });
      buyutec.hidden = true;
      bar.biten(sorular.length);
      const t = trenKur(0);
      t.poz(MAKINIST.son);
      t.gel();
      taslar.innerHTML = '';
      gonder.hidden = true;
      sonrakiBtn.hidden = false;
      sonrakiBtn.innerHTML = '<span>🏁 Bitir</span>';
      cue('island');
      if (typeof fx !== 'undefined' && typeof fx.confetti === 'function') fx.confetti(c.stage.closest('dialog'));
      sonrakiBtn.onclick = () => { if (live.on) { stop(); c.bitti(); } };
    };

    const stop = () => { live.on = false; izle.disconnect(); document.removeEventListener('soundchange', sesGoster); sus(); };

    (async () => {
      yerlestir();
      await wait(150);
      if (c.sefer.selam) await selamla();
      for (let i = 0; i < sorular.length; i++) {
        if (!alive()) return;
        await soru(sorular[i], i);
      }
      if (alive()) bitir();
    })();

    return stop;
  }

  return { oyna, RESIM_SOZU, siralar, yalin, tasYazisi };
})();
