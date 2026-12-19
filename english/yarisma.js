// Spot Yarışması (English for Kids, Ada 3 · Kural İstasyonu, 4. etap, zamir: 4; the owner 13.12.2026): a mixed quiz on the station's
// rules (pronouns, am / is / are, questions, short answers, not), 10 questions, no tanıtım, in the owner's design pack.
// - The stage fills the screen (the owner: no small boxes, it fits a phone and a tablet): the owner's empty stage, upright on a
//   phone (yarisma/sahne-dik.webp) and wide on a tablet or a computer (sahne-yatay.webp), cut to the room like a cover; its three
//   lamps hang at the top and their beams come down from them. Efe stands under the left lamp, the friend under the right, the
//   thing (or the third one) under the middle. While a question is asked the light is on the asker (and on the thing); on the
//   answer it moves to the answerer and flashes gold and green.
// - Nothing on top of the stage (the owner: no score, no streak). The speech bubbles are soft clouds, each fixed over its own
//   one's head (one growing never pushes the other), narrow so their words go on 2 – 3 lines; a small 🔊 on the cloud's corner
//   says it again (it takes no room from the words). 🔇 in the header mutes the game.
// - The blank is a dashed box (?) in the bubble; a right word fills it in green (never red: red is only a wrong button).
// - A wrong button shakes and fades, the subject of the sentence glows amber and a short Turkish hint shows: the child finds the
//   right one alone (no answer is shown).
// - At the end: 1 – 3 stars by the questions right at the first try; Tekrar Oyna and Sonraki Etap.
// A question's first try (every step right at once) is saved as yar-<id>.
// englishYarisma.oyna(c): c = { stage, baslik, sonuc(key, right), bitti() }. Returns a stop function. englishYarisma.rozet(): its
// picture on the path.
const englishYarisma = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const V = 2;
  const RESIM = name => 'assets/images/english/yarisma/' + name + '.webp?v=' + V;
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const buyuk = w => w[0].toUpperCase() + w.slice(1);
  const FIILLER = ['am', 'is', 'are'];
  const KISILER = { efe: 'Efe', ela: 'Ela', zeynep: 'Zeynep' };
  const POZLAR = ['duz', 'soru', 'evet', 'hayir', 'ben'];
  // the two stage pictures: their size, their lamps' lenses (the beams start there), the wall's foot (zemin), the line the feet stand
  // on and the stage's front edge (on), in fractions of the picture; boy: a person's height in fractions of the picture's height
  const SAHNE = {
    dik: { w: 1125, h: 2000, lamba: { sol: [0.205, 0.105], orta: [0.496, 0.102], sag: [0.785, 0.105] }, zemin: 0.725, ayak: 0.835, on: 0.9, boy: 0.29 },
    yatay: { w: 2000, h: 1125, lamba: { sol: [0.245, 0.19], orta: [0.5, 0.185], sag: [0.765, 0.19] }, zemin: 0.722, ayak: 0.845, on: 0.92, boy: 0.43 }
  };
  const YERLER = ['sol', 'orta', 'sag'];
  // the things' height, as a part of a person's
  const ESYA = { sapka: 0.36, ayakkabi: 0.29, corap: 0.33, elbise: 0.48, yildiz: 0.15 };
  const RENK = { am: '92 172 255', is: '255 166 77', are: '56 217 180' };

  // the questions (13.12.2026, the owner: the child is to learn Am / Is / Are well and answer No too; no new pictures). sag: the
  // friend on the right; orta: the thing or the one it is about; soran / cevaplayan: who asks and who answers (a sentence to fill
  // has no answerer: its sayer is the soran); isik: who is lit while it is asked (else the asker and orta); cogul: the you of two;
  // fiil: the verb. adim: { tur: 'fiil' } (the blank at the front: Am / Is / Are), { tur: 'bosluk' } (the blank in the sentence),
  // { tur: 'cevap', dogru, yanlis: [..] } (the short answer). evet: the answer is Yes (thumbs up) or No (thumbs down).
  // Where the stage cannot show Yes or No (Are you tired?), the three answers all start the same (only the pattern is chosen);
  // where it can (the yellow hat, the blue shoes, the small star), Yes and No are mixed.
  const SORULAR = [
    { id: 'i', sag: 'ela', soran: 'efe', cevaplayan: 'ela', fiil: 'am', soru: ['Am', 'I', 'tall?'], evet: true,
      adimlar: [{ tur: 'fiil' }, { tur: 'cevap', dogru: 'Yes, you are.', yanlis: ['Yes, I am.', 'Yes, he is.'] }] },
    { id: 'you', sag: 'zeynep', soran: 'efe', cevaplayan: 'zeynep', fiil: 'are', soru: ['Are', 'you', 'tired?'], evet: false,
      adimlar: [{ tur: 'fiil' }, { tur: 'cevap', dogru: 'No, I am not.', yanlis: ['No, you are not.', 'No, she is not.'] }] },
    { id: 'you2', sag: 'ela', orta: 'zeynep', isik: ['efe', 'ela', 'zeynep'], cogul: true, soran: 'efe', cevaplayan: 'ela', fiil: 'are',
      soru: ['Are', 'you', 'hungry?'], evet: true,
      adimlar: [{ tur: 'fiil' }, { tur: 'cevap', dogru: 'Yes, we are.', yanlis: ['Yes, you are.', 'Yes, they are.'] }] },
    { id: 'she', sag: 'ela', orta: 'zeynep', soran: 'efe', cevaplayan: 'ela', fiil: 'is', soru: ['Is', 'she', 'kind?'], evet: true,
      adimlar: [{ tur: 'fiil' }, { tur: 'cevap', dogru: 'Yes, she is.', yanlis: ['Yes, he is.', 'Yes, I am.'] }] },
    { id: 'sapka', sag: 'zeynep', orta: 'sapka', soran: 'zeynep', cevaplayan: 'efe', fiil: 'is', soru: ['Is', 'it', 'red?'], evet: false,
      adimlar: [{ tur: 'fiil' }, { tur: 'cevap', dogru: 'No, it is not. It is yellow.', yanlis: ['Yes, it is.', 'No, they are not.'] }] },
    { id: 'ayakkabi', sag: 'ela', orta: 'ayakkabi', soran: 'ela', cevaplayan: 'efe', fiil: 'are', soru: ['Are', 'they', 'red?'], evet: false,
      adimlar: [{ tur: 'fiil' }, { tur: 'cevap', dogru: 'No, they are not. They are blue.', yanlis: ['Yes, they are.', 'No, it is not.'] }] },
    { id: 'we', sag: 'ela', isik: ['efe', 'ela'], soran: 'efe', cevaplayan: 'ela', fiil: 'are', soru: ['Are', 'we', 'friends?'], evet: true,
      adimlar: [{ tur: 'fiil' }, { tur: 'cevap', dogru: 'Yes, we are.', yanlis: ['Yes, they are.', 'Yes, you are.'] }] },
    { id: 'yildiz', sag: 'zeynep', orta: 'yildiz', soran: 'efe', cevaplayan: 'zeynep', fiil: 'is', soru: ['Is', 'it', 'big?'], evet: false,
      adimlar: [{ tur: 'fiil' }, { tur: 'cevap', dogru: 'No, it is not. It is small.', yanlis: ['Yes, it is.', 'No, they are not.'] }] },
    { id: 'he', sag: 'zeynep', isik: ['zeynep', 'efe'], soran: 'zeynep', fiil: 'is', cumle: ['He', 'is', 'happy.'],
      adimlar: [{ tur: 'bosluk' }] },
    { id: 'iNot', sag: 'ela', soran: 'efe', fiil: 'am', cumle: ['I', 'am', 'not', 'scared.'],
      adimlar: [{ tur: 'bosluk' }] }
  ];
  // the sounds of the pack (Web Audio: a bright chord when right, a soft low boop when wrong)
  let ctx = null;
  const ses = () => {
    if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (A) ctx = new A(); }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  };
  function ton(notalar, tip, sure, gain) {
    const a = ses();
    if (!a) return;
    const now = a.currentTime;
    notalar.forEach(([f, f2], i) => {
      const o = a.createOscillator(), g = a.createGain(), t = now + i * 0.07;
      o.type = tip;
      o.frequency.setValueAtTime(f, t);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
      g.gain.setValueAtTime(0.001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + sure);
      o.connect(g); g.connect(a.destination);
      o.start(t); o.stop(t + sure + 0.02);
    });
  }

  // the hint (the pack: the subject glows, a short line says what to look at)
  const OZNE_IPUCU = {
    i: 'İpucu: "I" her zaman kendi fiilini alır!',
    he: 'İpucu: Tek kişi ya da tek şey (he, she, it) için hangisi gelir?',
    she: 'İpucu: Tek kişi ya da tek şey (he, she, it) için hangisi gelir?',
    it: 'İpucu: Tek kişi ya da tek şey (he, she, it) için hangisi gelir?',
    you: 'İpucu: you, we ve they için hangisi gelir?',
    you2: 'İpucu: you, we ve they için hangisi gelir?',
    we: 'İpucu: you, we ve they için hangisi gelir?',
    they: 'İpucu: you, we ve they için hangisi gelir?'
  };
  const CEVAP_IPUCU = {
    i: 'İpucu: "Am I …?" diye sorana "you are" denir.',
    you2: 'İpucu: İki kişiye "you" diye sorulunca cevap "we" ile başlar.',
    you: 'İpucu: "Are you …?" diye sorulan kendisi için "I" der.',
    we: 'İpucu: "we" diye sorulunca cevap da "we" ile başlar.',
    she: 'İpucu: "she" diye sorulunca cevap da "she" ile başlar.',
    it: 'İpucu: "it" diye sorulunca cevap da "it" ile başlar.',
    they: 'İpucu: "they" diye sorulunca cevap da "they" ile başlar.'
  };
  const HOPARLOR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3l4.5-4v13L7 14.5H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/></svg>';

  function oyna(c) {
    const live = { on: true };
    let sessiz = false;
    const say = (text, b) => (!sessiz && typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(text, false, b ? 'b' : 'a') : wait(700));
    const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
    const dogruSes = seri => { if (!sessiz) ton((seri >= 3 ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 659.25, 783.99]).map(f => [f]), 'triangle', 0.28, 0.18); };
    const yanlisSes = () => { if (!sessiz) ton([[240, 175]], 'sine', 0.24, 0.16); };

    const kisiHTML = id => '<div class="y2-oge" data-id="' + id + '" role="img" aria-label="' + KISILER[id] + '" hidden>' +
      POZLAR.map(p => '<img data-poz="' + p + '"' + (p === 'duz' ? ' class="acik"' : '') + ' src="' + RESIM(id + '-' + p) + '" alt="" draggable="false">').join('') + '</div>';
    const esyaHTML = id => '<div class="y2-oge y2-esya" data-id="' + id + '" hidden><img class="acik" src="' + RESIM(id) + '" alt="" draggable="false"></div>';
    c.stage.innerHTML = '<div class="rk y2"><div class="ab-ust y2-ust"><div><h2 id="eng1-prompt" tabindex="-1">🏆 ' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">Soruları cevapla: doğru şıkka dokun!</p></div>' +
      '<button type="button" class="y2-sessiz" aria-label="Sesi kapat" aria-pressed="false">🔊</button></div>' +
      '<div class="y2-alan"><div class="y2-kart">' +
      '<div class="y2-sahne">' +
      YERLER.map(y => '<i class="y2-huzme" data-yer="' + y + '" aria-hidden="true"></i><i class="y2-havuz" data-yer="' + y + '" aria-hidden="true"></i>').join('') +
      Object.keys(KISILER).map(kisiHTML).join('') + Object.keys(ESYA).map(esyaHTML).join('') +
      '<div class="y2-balon" data-yer="sol" lang="en"></div><div class="y2-balon" data-yer="sag" lang="en"></div>' +
      '<p class="y2-ipucu" aria-live="polite"></p>' +
      '</div>' +
      '<div class="y2-alt">' +
      '<div class="y2-noktalar" aria-hidden="true">' + '<i></i>'.repeat(SORULAR.length) + '</div>' +
      '<div class="y2-siklar">' + '<button type="button" class="y2-sik" lang="en"></button>'.repeat(3) + '</div></div>' +
      '<div class="y2-ozet" hidden></div>' +
      '</div></div></div>';
    const root = c.stage.querySelector('.y2'), alan = root.querySelector('.y2-alan');
    const sahne = root.querySelector('.y2-sahne'), ipucu = root.querySelector('.y2-ipucu');
    const buttons = [...root.querySelectorAll('.y2-sik')], noktalar = [...root.querySelectorAll('.y2-noktalar i')];
    const ogeler = Object.fromEntries([...root.querySelectorAll('.y2-oge')].map(e => [e.dataset.id, e]));
    const huzme = {}, havuz = {}, balon = {};
    for (const e of root.querySelectorAll('.y2-huzme')) huzme[e.dataset.yer] = e;
    for (const e of root.querySelectorAll('.y2-havuz')) havuz[e.dataset.yer] = e;
    for (const e of root.querySelectorAll('.y2-balon')) balon[e.dataset.yer] = e;
    const ozet = root.querySelector('.y2-ozet');
    const sessizBtn = root.querySelector('.y2-sessiz');
    sessizBtn.onclick = () => {
      sessiz = !sessiz;
      if (sessiz) sus();
      sessizBtn.textContent = sessiz ? '🔇' : '🔊';
      sessizBtn.setAttribute('aria-pressed', String(sessiz));
      sessizBtn.setAttribute('aria-label', sessiz ? 'Sesi aç' : 'Sesi kapat');
    };

    let q = null;
    const yerler = () => q ? Object.fromEntries([['efe', 'sol'], [q.sag, 'sag'], ...(q.orta ? [[q.orta, 'orta']] : [])]) : { efe: 'sol', ela: 'sag' };
    const yerOf = id => yerler()[id];
    // who is lit while the question is asked
    const sorulanlar = () => q.isik || [q.soran, ...(q.orta ? [q.orta] : [])];

    /* ---------- the stage: it fills the room above the buttons ---------- */
    // The picture covers the stage (upright or wide, whichever is closer to the room); the lamps, the feet and the people are
    // placed on the picture as it is drawn. geo: where each place's middle and the heads are, for the bubbles.
    let geo = null, resimTur = '';
    function yerlestir() {
      if (!root.isConnected) return;
      const w = sahne.clientWidth, h = sahne.clientHeight;
      if (!w || !h) return;
      const tur = w / h < 0.95 ? 'dik' : 'yatay', S = SAHNE[tur];
      if (tur !== resimTur) { resimTur = tur; sahne.style.backgroundImage = 'url("' + RESIM('sahne-' + tur) + '")'; }
      // cut like a cover; up and down, the part from just over the lamps to the stage's front edge is kept in the middle; when
      // it does not fit, the lamps are kept if the floor still shows under them (a tablet held upright: the feet go to the
      // bottom), else the floor is kept (a phone on its side: the lamps go off the top, their beams still come down)
      const k = Math.max(w / S.w, h / S.h), W = S.w * k, H = S.h * k, ox = (w - W) / 2;
      const ust = S.lamba.orta[1] - 0.03;
      const oy = Math.min(0, Math.max(h - H, H * (S.on - ust) <= h ? h / 2 - H * (ust + S.on) / 2
        : H * (S.zemin - ust + 0.025) <= h ? -H * ust : h - H * (S.ayak + 0.035)));
      sahne.style.backgroundPosition = ox + 'px ' + oy + 'px';
      sahne.style.backgroundSize = W + 'px ' + H + 'px';
      const X = f => ox + W * f, Y = f => oy + H * f;
      const ayak = Math.min(Y(S.ayak), h - 4);
      // a person's height: from the picture, but never so tall the three touch or the heads go up to the lamps
      const boy = Math.min(H * S.boy, w * 0.42, (ayak - Math.max(0, Y(S.lamba.orta[1]))) * 0.62);
      // the places: under the lamps, but a person is never cut by the room's edge
      const kenar = boy * 0.32;
      const xOf = yer => Math.min(w - kenar, Math.max(kenar, X(S.lamba[yer][0])));
      const yr = yerler();
      for (const [id, e] of Object.entries(ogeler)) {
        const yer = yr[id];
        e.hidden = !yer;
        if (!yer) continue;
        const esya = id in ESYA;
        // a figure's canvas (tools/yarisma_kes.py): 560 px high for a 460 px figure, its feet on y 552, 480 px wide; a thing's is square
        const ch = esya ? boy * ESYA[id] * 400 / 380 : boy * 560 / 460, cw = esya ? ch : ch * 480 / 560;
        const ust = esya ? ayak - ch * 396 / 400 : ayak - ch * 552 / 560;
        Object.assign(e.style, { left: xOf(yer) - cw / 2 + 'px', top: ust + 'px', width: cw + 'px', height: ch + 'px' });
      }
      for (const yer of YERLER) {
        const lx = xOf(yer), ly = Math.max(0, Y(S.lamba[yer][1])), genis = boy * 0.95;
        Object.assign(huzme[yer].style, { left: lx - genis / 2 + 'px', top: ly + 'px', width: genis + 'px', height: ayak - ly + boy * 0.06 + 'px' });
        Object.assign(havuz[yer].style, { left: lx - genis * 0.55 + 'px', top: ayak - boy * 0.05 + 'px', width: genis * 1.1 + 'px', height: boy * 0.14 + 'px' });
      }
      geo = { w, h, sol: xOf('sol'), sag: xOf('sag'), tepe: ayak - boy * 0.97 };
      // a cloud is at most a little less than half the stage wide, so the two never meet and long words go on 2 – 3 lines
      const enGenis = Math.min(w * 0.44, 250);
      for (const b of Object.values(balon)) b.style.maxWidth = enGenis + 'px';
      for (const yer of ['sol', 'sag']) balonYerlestir(yer);
    }
    // a cloud over its own one's head: its middle over the head (as far as the stage's edge lets it), its bottom just over the
    // head, so it grows upwards; the tail points at the head
    function balonYerlestir(yer) {
      const b = balon[yer];
      if (!geo || !b.classList.contains('acik')) return;
      const x = geo[yer], bw = b.offsetWidth;
      const sol = Math.min(geo.w - bw - 14, Math.max(10, x - bw / 2));
      Object.assign(b.style, { left: sol + 'px', bottom: geo.h - geo.tepe + 14 + 'px' });
      b.style.setProperty('--kuyruk', Math.min(bw - 22, Math.max(22, x - sol)) + 'px');
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(sahne);

    /* ---------- poses, lights, bubbles ---------- */
    function poz(id, p) {
      const e = ogeler[id];
      if (!e || id in ESYA) return;
      const simdi = e.querySelector('img.acik'), yeni = e.querySelector('img[data-poz="' + p + '"]');
      if (!yeni || simdi === yeni) return;
      simdi?.classList.remove('acik');
      yeni.classList.add('acik');
    }
    // the light on these ids (kutla: the gold and green flash of a right answer)
    function yak(idler, kutla = false) {
      const yr = yerler(), yanan = new Set(idler.map(id => yr[id]).filter(Boolean));
      sahne.classList.toggle('karanlik', yanan.size > 0);
      for (const yer of YERLER) for (const e of [huzme[yer], havuz[yer]]) {
        e.classList.toggle('acik', yanan.has(yer));
        e.classList.toggle('kutla', kutla && yanan.has(yer));
      }
      for (const [id, e] of Object.entries(ogeler)) e.classList.toggle('isikta', idler.includes(id) && !!yr[id]);
    }
    const balonOf = id => balon[yerOf(id) === 'sol' ? 'sol' : 'sag'];
    // a bubble: 🔊 (says its sentence again) and its words; the subject is marked for the hint
    function balonAc(id, html, metin) {
      const b = balonOf(id);
      b.innerHTML = '<button type="button" class="y2-hop" aria-label="Dinle">' + HOPARLOR + '</button><span class="y2-metin">' + html + '</span>';
      b.dataset.metin = metin || '';
      b.querySelector('.y2-hop').onclick = () => { const t = b.dataset.metin; if (t) { sus(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.say(t); } };
      b.classList.add('acik');
      balonYerlestir(b.dataset.yer);
      b.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      return b;
    }
    const balonlarGizle = () => { for (const b of Object.values(balon)) { b.classList.remove('acik'); b.dataset.metin = ''; } };
    const OZNELER = ['i', 'you', 'he', 'she', 'it', 'we', 'they'];
    const kelime = w => OZNELER.includes(w.toLowerCase().replace(/[^a-z]/g, '')) ? '<span class="y2-ozne">' + esc(w) + '</span>' : esc(w);
    const slot = '<span class="blank-slot" aria-label="boşluk">?</span>';
    const dolu = w => '<span class="blank-slot filled-correct">' + esc(w) + '</span>';
    // (a question asked whole, with no verb to choose, has no box)
    const soruHTML = acik => q.soru.map((w, i) => i === 0 && q.adimlar[0].tur === 'fiil' ? (acik ? dolu(w) : slot) : kelime(w)).join(' ');
    const cumleHTML = acik => q.cumle.map((w, i) => i === 1 ? (acik ? dolu(w) : slot) : kelime(w)).join(' ');
    // the answer: its be verb (and not) green
    const cevapHTML = t => t.split(' ').map(w => /^(am|is|are|not)[.,]?$/.test(w) ? '<b class="y2-yesil">' + esc(w) + '</b>' : kelime(w)).join(' ');
    const soruMetni = () => q.soru.join(' ');

    let seri = 0, ilkte = 0;

    /* ---------- the questions ---------- */
    let sira = mix(SORULAR);
    let soru = 0, adim = 0, hata = false, adimHata = false, busy = false;
    const dogruDeger = () => { const a = q.adimlar[adim]; return a.tur === 'cevap' ? a.dogru : q.fiil; };
    function dugmeKur(degerler, etiket) {
      ipucu.textContent = '';
      ipucu.classList.remove('acik');
      buttons.forEach((b, i) => {
        b.dataset.v = degerler[i];
        b.innerHTML = '<span>' + etiket(degerler[i]) + '</span>';
        b.setAttribute('aria-label', degerler[i]);
        b.disabled = false;
        b.classList.remove('is-correct', 'is-wrong', 'sondu');
        b.classList.toggle('uzun', q.adimlar[adim].tur === 'cevap');
        b.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, delay: i * 60, easing: 'ease-out', fill: 'backwards' });
      });
    }
    function adimKur() {
      const a = q.adimlar[adim];
      adimHata = false;
      if (a.tur === 'fiil') dugmeKur(FIILLER, f => esc(buyuk(f)));
      else if (a.tur === 'bosluk') dugmeKur(FIILLER, esc);
      else dugmeKur(mix([a.dogru, ...a.yanlis]), esc);
    }
    async function sor() {
      if (!live.on) return;
      q = sira[soru];
      adim = 0; hata = false;
      noktalar.forEach((e, i) => { e.classList.toggle('simdi', i === soru); e.classList.toggle('tamam', i < soru); });
      balonlarGizle();
      for (const id of Object.keys(KISILER)) poz(id, 'duz');
      yak([]);
      yerlestir();
      await wait(300);
      if (!live.on) return;
      // the asker asks, the light on them (and on what the question is about)
      poz(q.soran, 'soru');
      yak(sorulanlar());
      adimKur();
      const ilk = q.adimlar[0].tur;
      if (q.cumle) balonAc(q.soran, cumleHTML(false), '');
      else balonAc(q.soran, soruHTML(ilk !== 'fiil'), ilk !== 'fiil' ? soruMetni() : '');
      if (ilk === 'cevap') { balonAc(q.cevaplayan, slot, ''); await wait(250); if (live.on) { sus(); say(soruMetni()); } }
      busy = false;
    }
    // the hint: the subject in the bubbles glows, the line under the stage says what to look at
    function ipucuVer(v) {
      const a = q.adimlar[adim];
      const ozne = (q.soru ? q.soru[1] : q.cumle[0]).toLowerCase() + (q.cogul ? '2' : '');
      let t;
      if (a.tur === 'cevap') {
        // the right subject with the wrong Yes / No: look at the stage
        const ilkKelime = s => s.split(' ')[1]?.replace(/[^a-z]/gi, '').toLowerCase();
        t = ilkKelime(v) === ilkKelime(a.dogru) && v.split(',')[0] !== a.dogru.split(',')[0]
          ? 'İpucu: Sahneye iyi bak: evet mi, hayır mı?' : CEVAP_IPUCU[ozne];
      } else t = OZNE_IPUCU[ozne];
      ipucu.textContent = '💡 ' + (t || 'İpucu: Cümledeki özneye bak!').replace(/^İpucu: /, '');
      ipucu.classList.add('acik');
      for (const e of root.querySelectorAll('.y2-balon.acik .y2-ozne')) {
        e.classList.remove('subject-hint-glow'); void e.offsetWidth; e.classList.add('subject-hint-glow');
        setTimeout(() => e.classList.remove('subject-hint-glow'), 1200);
      }
    }
    function sevin() {
      // Efe jumps, little stars rise from the stage
      const e = ogeler.efe;
      e.classList.remove('character-celebrate'); void e.offsetWidth; e.classList.add('character-celebrate');
      const r = sahne.getBoundingClientRect(), al = alan.getBoundingClientRect();
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(alan, r.left - al.left + r.width / 2, r.top - al.top + r.height * 0.6,
        { colours: ['#fbbf24', '#ffffff', '#86efac', '#fde68a'], symbols: ['★', '✦'], count: 10, spread: Math.max(60, r.width * 0.3), fall: -30 });
    }
    for (const b of buttons) b.onclick = async () => {
      const v = b.dataset.v;
      if (busy || !live.on || b.disabled || !q) return;
      ses();
      if (v !== dogruDeger()) {
        // wrong: it shakes and fades, the streak is gone, the hint comes; the child goes on looking
        hata = true; adimHata = true;
        seri = 0;
        b.disabled = true;
        b.classList.add('is-wrong');
        yanlisSes();
        ipucuVer(v);
        return;
      }
      busy = true;
      b.classList.add('is-correct');
      b.querySelector('span').insertAdjacentHTML('beforeend', ' <i class="y2-tik" aria-hidden="true">✓</i>');
      for (const o of buttons) if (o !== b) o.classList.add('sondu');
      ipucu.classList.remove('acik');
      seri = adimHata ? 0 : seri + 1;
      dogruSes(seri);
      sus();
      const a = q.adimlar[adim];
      let metin, b2 = false;
      if (a.tur === 'fiil') {
        const qb = balonOf(q.soran);
        qb.querySelector('.y2-metin').innerHTML = soruHTML(true);
        qb.dataset.metin = metin = soruMetni();
        balonYerlestir(qb.dataset.yer);
        yak(sorulanlar(), true);
      } else if (a.tur === 'bosluk') {
        const qb = balonOf(q.soran);
        qb.querySelector('.y2-metin').innerHTML = cumleHTML(true);
        qb.dataset.metin = metin = q.cumle.join(' ');
        balonYerlestir(qb.dataset.yer);
        yak(sorulanlar(), true);
      } else {
        // the answer: the light moves to the one who answers, thumbs up or down, the answer in their bubble
        balonAc(q.cevaplayan, cevapHTML(a.dogru), a.dogru);
        poz(q.soran, 'duz');
        poz(q.cevaplayan, q.evet ? 'evet' : 'hayir');
        yak([q.cevaplayan], true);
        metin = a.dogru; b2 = true;
      }
      setTimeout(() => { if (live.on) sevin(); }, 150);
      const basla = Date.now();
      await wait(250);
      if (!live.on) return;
      await say(metin, b2);
      if (!live.on) return;
      await wait(Math.max(400, 1400 - (Date.now() - basla)));
      if (!live.on) return;
      if (a.tur === 'fiil') {
        // the question is whole: now the answerer's turn, their bubble waits with the box
        adim++;
        yak(sorulanlar());
        balonAc(q.cevaplayan, slot, '');
        adimKur();
        busy = false;
        return;
      }
      if (!hata) ilkte++;
      c.sonuc?.('yar-' + q.id, !hata);
      noktalar[soru]?.classList.add('tamam');
      soru++;
      if (soru < sira.length) { sor(); return; }
      bitir();
    };

    /* ---------- the end: 1 – 3 stars, the score, the longest streak ---------- */
    function bitir() {
      q = null;
      balonlarGizle();
      for (const o of buttons) o.disabled = true;
      noktalar.forEach(e => { e.classList.remove('simdi'); e.classList.add('tamam'); });
      yerlestir();
      yak(['efe'], true);
      poz('efe', 'evet');
      if (typeof playCue === 'function' && !sessiz) playCue('island', { gain: 0.7 });
      const oran = ilkte / sira.length;
      const yildiz = oran >= 0.9 ? 3 : oran >= 0.65 ? 2 : 1;
      const baslik = yildiz === 3 ? 'Sahne Yıldızı!' : yildiz === 2 ? 'Harika Performans!' : 'İyi Deneme, Tekrar Dene!';
      ozet.innerHTML = '<div class="y2-ozet-kutu" role="dialog" aria-label="' + esc(baslik) + '">' +
        '<div class="y2-yildizlar" aria-label="' + yildiz + ' yıldız">' + [0, 1, 2].map(i => '<span class="' + (i < yildiz ? 'dolu' : '') + '" style="animation-delay:' + (0.15 + i * 0.18) + 's">★</span>').join('') + '</div>' +
        '<h3>' + esc(baslik) + '</h3>' +
        '<ul><li><span>🎯 İlk denemede doğru</span><b>' + ilkte + ' / ' + sira.length + '</b></li></ul>' +
        '<div class="y2-ozet-dugmeler"><button type="button" class="y2-tekrar">🔁 Tekrar Oyna</button><button type="button" class="y2-sonraki">Sonraki Etap ▶</button></div></div>';
      ozet.hidden = false;
      ozet.querySelector('.y2-ozet-kutu').animate([{ opacity: 0, transform: 'translateY(20px) scale(.85)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      const r = sahne.getBoundingClientRect(), al = alan.getBoundingClientRect();
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(alan, r.left - al.left + r.width / 2, r.top - al.top + r.height * 0.3,
        { colours: ['#ffe066', '#ffffff', '#86efac', '#ffa94d', '#fbbf24'], symbols: ['★', '✦', '•'], count: 34, spread: Math.max(80, r.width * 0.45), fall: 10 });
      ozet.querySelector('.y2-sonraki').onclick = () => { stop(); c.bitti(); };
      ozet.querySelector('.y2-tekrar').onclick = () => {
        ozet.hidden = true;
        seri = 0; ilkte = 0;
        sira = mix(SORULAR); soru = 0;
        busy = true;
        sor();
      };
      ozet.querySelector('.y2-sonraki').focus();
    }
    function stop() { live.on = false; sus(); ro.disconnect(); }
    busy = true;
    yerlestir();
    setTimeout(sor, 450);
    return stop;
  }

  // the etap's picture on the path: Efe in three coloured lights, a star
  function rozet() {
    return '<span class="en-renk zm-rozet zm-rozet-uc">' + Object.values(RENK).map(r => '<i class="zm-rozet-isik" style="--renk:' + r + '"></i>').join('') +
      '<img src="' + RESIM('efe-evet') + '" alt="" draggable="false"><b class="zm-rozet-soru">★</b></span>';
  }

  return { oyna, rozet };
})();
