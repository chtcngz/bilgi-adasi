// Since 22.12.2026 no train plays on this old screen (they are all on İstasyon Treni's, istasyon-tren.js); only isaret(q) is used.
// Final Treni (English for Kids, Ada 1's last station): a ride through the day on the island's sentence patterns
// (app/islands/english-1/tren.js). The sky behind the station is the owner's beach in four parts of the day (sabah,
// öğleden sonra, akşam, gece; assets/images/english/final/), five questions each. The ride starts in a part of the day picked at
// random and goes on in order (after gece comes sabah). Before every part of the day the child says its greeting: "Etaba devam
// etmek için önce zamanı söyle!", four greetings at the bottom, the chosen one ✓ Devam.
// A train with selam: true (the trains of Ada 2's etaps, app/islands/english-2/tren.js) has no greeting questions: the whole ride
// is in one part of the day, picked at random, and the conductor only says its greeting in a speech bubble before the first train.
// A question with renk: 'red' shows a cluster of cherries of that colour on the board (beside the asker in a dialogue, or in the
// answerer's thought bubble when the asker asks its favourite colour); one with sekil: 'star' shows that shape in painted wood
// (Kunduzun Atölyesi's, app/english/atolye.js) in the same places (tip 'sekil' alone on the board); one with kart: 'zit/bardak-hot'
// shows that picture of assets/images/english/ on the card beside the asker in a dialogue; ok: 'left' an arrow on a round wooden
// button (Köstebeğin Bahçesi's), pusula: true the little compass of Pusula Gemisi (app/english/gemi.js), on the card or alone on the
// board (tip 'ok', tip 'pusula'); a picture's balon ({ x, y, w, h }) says where its "?" goes.
// Every question's speaker (its cevaplayan; in a dialogue the answerer) stands under the scene as in the stories' dialogue rows:
// the round avatar and name, and beside it a cream speech bubble (its tail towards the avatar) holding the word stones: the
// sentence the child builds is that person's words.
// A question: the conductor (riding on the locomotive, he comes and goes with every train) holds up either the picture of the situation, nothing written (tip 'resim'), or the
// round avatar of someone who says something aloud, again on a tap, with sound waves round it while it speaks (tip 'diyalog');
// a train rolls in with an empty wagon for every word, and the child puts the words in, in order (tap or drag; one word of the
// buttons fits no wagon). A wrong word shakes. Full, the sentence is said (the answer voice), the train drives off and the
// next one comes. At the end of the night: the first tries right and the stars.
// englishFinalTren.oyna(c): c = { stage, sefer: { ad, sorular }, baslik, id(n): a question's id, sonuc(id, right), bitti() }.
// Returns a stop function.
const englishFinalTren = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/' + name + '.webp?v=4';
  const FINAL = name => 'assets/images/english/final/' + name + '.webp?v=3';
  const AVATAR = name => 'assets/images/english/hikaye/avatar-' + name + '.webp?v=1';
  // a small speaker (the badge of an avatar that says a sentence, not a question)
  const HOPARLOR = '<svg viewBox="0 0 24 24" width="62%" height="62%" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  const AD = { efe: 'Efe', ela: 'Ela', zeynep: 'Zeynep', anne: 'Anne', baba: 'Baba', babaanne: 'Babaanne', ogretmen: 'Öğretmen',
    'ela-annesi': 'Ela’nın annesi', 'ela-babasi': 'Ela’nın babası', 'zeynep-annesi': 'Zeynep’in annesi', 'zeynep-babasi': 'Zeynep’in babası',
    emir: 'Emir', nehir: 'Nehir', selin: 'Selin', dede: 'Dede', hala: 'Hala', defne: 'Defne' };
  // who says a question's sentence: its cevaplayan (a child or a grown-up); else the child the answer names (My name is Ela.) or whose age it says (Efe 9,
  // Ela and Zeynep 10); else any child but the asker, at random
  const COCUK = ['efe', 'ela', 'zeynep'];
  const cevaplayanBul = q => {
    if (AD[q.cevaplayan] && q.cevaplayan !== q.soran) return q.cevaplayan;
    const adli = COCUK.find(k => new RegExp('\\b' + AD[k] + '\\b').test(q.en));
    if (adli) return adli;
    const yas = String(q.en).match(/\b(9|10) years\b/)?.[1];
    const aday = (yas === '9' ? ['efe'] : yas === '10' ? ['ela', 'zeynep'] : COCUK).filter(k => k !== q.soran);
    const liste = aday.length ? aday : COCUK.filter(k => k !== q.soran);
    return liste[Math.floor(Math.random() * liste.length)];
  };
  const VAKIT = [
    { id: 'sabah', ad: 'Sabah', simge: '🌅', en: 'Good morning!' },
    { id: 'ogleden', ad: 'Öğleden sonra', simge: '☀️', en: 'Good afternoon!' },
    { id: 'aksam', ad: 'Akşam', simge: '🌇', en: 'Good evening!' },
    { id: 'gece', ad: 'Gece', simge: '🌙', en: 'Good night!' }
  ];
  const BLOK = 5;
  // the wagons' soft colours, matching the owner's pictures
  const RENK = ['#f4a6a0', '#f6cf9c', '#b8dab1', '#a9c4e6', '#cdb9e4', '#f3b9cb', '#f1e09e'];
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
  // a cluster of three cherries of one colour (the chameleon's, app/english/renkler.js)
  const kirazlar = renk => '<span class="ft-kiraz" aria-hidden="true">' +
    (typeof englishRenkler !== 'undefined' ? englishRenkler.rozet([renk, renk, renk]) : '') + '</span>';
  // a shape in painted wood (the beaver's, app/english/atolye.js)
  const sekilResmi = n => '<span class="ft-kiraz ft-sekil" aria-hidden="true">' +
    (typeof englishAtolye !== 'undefined' ? '<svg viewBox="-62 -56 124 112">' + englishAtolye.sekil(n) + '</svg>' : '') + '</span>';
  // what a question shows: its cherries or its shape
  const kartResmi = name => '<span class="ft-kiraz ft-kart-resim" aria-hidden="true"><img src="' + esc(RESIM(name)) + '" alt="" draggable="false"></span>';
  // an arrow on a round wooden button, as on the mole's pad (app/english/kostebek.js)
  const OK = { up: 'M0 -26 L24 14 H-24 Z', down: 'M0 26 L24 -14 H-24 Z', left: 'M-26 0 L14 -24 V24 Z', right: 'M26 0 L-14 -24 V24 Z' };
  const okResmi = w => '<span class="ft-kiraz ft-ok" aria-hidden="true"><svg viewBox="-50 -50 100 100"><defs><radialGradient id="ft-ok-g" cx="40%" cy="32%" r="70%">' +
    '<stop offset="0" stop-color="#fbe6c4"/><stop offset=".6" stop-color="#e2b47c"/><stop offset="1" stop-color="#c48a50"/></radialGradient></defs>' +
    '<circle r="44" cy="4" fill="#3a210e"/><circle r="44" fill="url(#ft-ok-g)" stroke="#4a2c14" stroke-width="3.5"/>' +
    '<path d="' + OK[w] + '" transform="scale(1.15)" fill="#fff8ec" stroke="#6e4320" stroke-width="5" stroke-linejoin="round"/></svg></span>';
  const pusulaResmi = () => '<span class="ft-kiraz ft-pusula" aria-hidden="true">' + (typeof englishGemi !== 'undefined' ? englishGemi.pusula() : '') + '</span>';
  const isaret = q => q.kart ? kartResmi(q.kart) : q.ok ? okResmi(q.ok) : q.pusula ? pusulaResmi() : q.sekil ? sekilResmi(q.sekil) : kirazlar(q.renk);
  const say = (text, ses = 'a') => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(text, false, ses) : Promise.resolve());

  function oyna(c) {
    const live = { on: true };
    const P = ingilizceOyunlari.parca.tren;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const sorular = shuffled(c.sefer.sorular.map((q, n) => ({ ...q, id: c.id(n) })));
    let dogru = 0;
    c.stage.innerHTML = '<div class="ft">' +
      '<div class="ft-ust"><h2 id="eng1-prompt" tabindex="-1">🚂 ' + esc(c.baslik) + '</h2>' +
      '<div class="ft-ilerleme" aria-hidden="true">' + sorular.map(() => '<i></i>').join('') + '</div></div>' +
      // the beach: the picture of the part of the day fills it (the owner's picture, made longer with its own sand), the conductor,
      // his board and the train on its beach, the word buttons on the sand under them
      '<div class="ft-sahil">' + VAKIT.map(v => '<img class="ft-gok" data-v="' + v.id + '" src="' + FINAL(v.id) + '" alt="" draggable="false">').join('') +
      '<div class="ft-sahne">' +
      '<img class="ft-gorevli" src="' + FINAL('gorevli') + '" alt="Tren görevlisi" draggable="false">' +
      '<div class="ft-pano"></div>' +
      '<div class="ft-ray og-track"><i class="og-rails"></i></div></div>' +
      '<div class="ft-alt"></div></div></div>';
    const root = c.stage.querySelector('.ft'), sahil = root.querySelector('.ft-sahil'), sahne = root.querySelector('.ft-sahne'), pano = root.querySelector('.ft-pano');
    const gorevli = root.querySelector('.ft-gorevli'), ray = root.querySelector('.ft-ray'), alt = root.querySelector('.ft-alt');
    const noktalar = [...root.querySelectorAll('.ft-ilerleme i')];
    const alive = () => live.on && root.isConnected;

    // The conductor rides on the locomotive, standing on the roof of its cab (the owner), and holds the picture or the avatar up on
    // his raised hand (his palm is at the right of his picture, a fifth down from its top): they come and go with the train.
    // The scene leaves only the room the word buttons need (two rows) under it, or, before a part of the day, the room of the four
    // greetings and Devam (the owner: no empty sand under the buttons).
    const LOKO = { cab: 96 * 104 / 124, roof: (96 - 10) * 104 / 124 - 6, h: 96 * 104 / 124 };   // the locomotive's cab and roof, in px
    let tr = null;      // the train now on the track
    const boyut = () => {
      const SH = sahil.clientHeight, kapiMi = pano.classList.contains('gizli') || pano.classList.contains('son');
      // a dialogue's answer box: as much room as it needs (its buttons can take three rows on a phone)
      const kutu = !kapiMi && alt.querySelector('.ft-cevap-satir');
      // the greetings, Devam and the note: what they take, measured (with the panel's padding and gaps), never less than 240
      const icerik = [...alt.children].reduce((h, n) => h + n.offsetHeight + 10, 22);
      const pay = kapiMi ? Math.max(240, alt.children.length ? icerik : 0) : Math.max(150, kutu ? kutu.offsetHeight + 30 : 0);
      sahne.style.height = Math.round(Math.max(220, SH - pay)) + 'px';
    };
    const yerlestir = () => {
      if (!sahil.clientWidth) return;
      boyut();
      tr?.yerles();
    };
    const watch = new ResizeObserver(yerlestir);
    watch.observe(sahil);
    gorevli.addEventListener('load', yerlestir);

    // a train: the locomotive (with the conductor on it) and a wagon for every word; place(px) moves it all, roll(...) drives it
    const trenKur = words => {
      ray.querySelector('.og-train')?.remove();
      const train = el('div', 'og-train', P.LOKOMOTIF + words.map((w, i) => '<span class="og-wagon" style="--c:' + RENK[i % RENK.length] + '"><i class="og-coupler"></i>' +
        '<b class="og-word" aria-hidden="true" lang="en">' + esc(w) + '</b>' +
        '<svg class="og-ww l" viewBox="0 0 20 20" aria-hidden="true">' + P.wheel(10, 10, 8.5) + '</svg><svg class="og-ww r" viewBox="0 0 20 20" aria-hidden="true">' + P.wheel(10, 10, 8.5) + '</svg></span>').join(''));
      ray.append(train);
      const scale = Math.min(1, (ray.clientWidth - 12) / train.offsetWidth);
      const wheels = [...train.querySelectorAll('.og-loco .og-wheel')], small = [...train.querySelectorAll('.og-ww')];
      const chimney = train.querySelector('.og-chimney');
      let px = ray.clientWidth + 20, bob = 0, gx = 0, panoX = 0;
      const t = {
        train, scale, wagons: train.querySelectorAll('.og-wagon'), get px() { return px; },
        // the conductor's size and the board's place for this train (again when the window changes)
        yerles() {
          const iw = gorevli.naturalWidth || 474, ih = gorevli.naturalHeight || 791, H = sahne.clientHeight, W = sahne.clientWidth;
          const roof = 18 + LOKO.roof * scale;
          // about twice as tall as the train (the owner), as the sky above it allows
          let gh = Math.round(Math.min(H * 0.55, Math.max(150, 2 * 115 * scale)));
          // a dialogue with a card: room right of his palm for the asker and the card: on a narrow screen a smaller conductor
          // first, then a smaller avatar (never too small)
          const ikili = pano.classList.contains('ikili');
          const birim = ikili ? 1.86 + 0.16 + 0.1 : 0;
          if (ikili) gh = Math.max(112, Math.min(gh, Math.round((W - 40 - LOKO.cab * scale - 60 * birim) / 0.44 * ih / iw)));
          const gw = Math.round(gh * iw / ih);
          gorevli.style.width = gw + 'px'; gorevli.style.height = gh + 'px';
          gorevli.style.left = '0px'; gorevli.style.bottom = Math.round(roof - gh * 0.03) + 'px';
          gx = LOKO.cab * scale - gw * 0.42;
          pano.style.left = '0px';
          pano.style.maxWidth = Math.max(140, W - 16) + 'px';
          pano.style.maxHeight = Math.max(100, H - roof - 12) + 'px';
          // a picture as large as the sky above his hand allows (pictures are 3 : 2), so it never covers his head
          const res = pano.querySelector('.ft-resim');
          // and as wide as the room right of his palm where the train stops (it never slides over him)
          const sag = W - 14 - (6 + gx + gw * 0.86) - 26;
          if (res) res.style.width = Math.round(Math.max(130, Math.min(280, sag, (H - roof - gh * 0.78 - 30) * 1.5))) + 'px';
          if (ikili) pano.style.setProperty('--av', Math.round(Math.max(56, Math.min(82, (sag + 14) / birim, (H - roof - 28) / 1.4))) + 'px');
          const pw = pano.offsetWidth || 0, ph = pano.offsetHeight || 0;
          // on the palm; never out of the scene where the train stops (6 px from the left)
          panoX = gx + gw * 0.86;
          panoX = Math.min(panoX, W - 8 - pw - 6);
          pano.style.bottom = Math.round(Math.max(roof + 20, Math.min(roof + gh * 0.78, H - 8 - ph))) + 'px';
          t.place(px, 0, true);
        },
        place(x, time = 0, kalsin = false) {
          px = x;
          if (!kalsin) bob = Math.sin(time * 22) * 1.2;
          train.style.transform = 'translate(' + px.toFixed(1) + 'px,' + bob.toFixed(1) + 'px) scale(' + scale + ')';
          gorevli.style.transform = 'translate(' + (px + gx).toFixed(1) + 'px,' + bob.toFixed(1) + 'px)';
          pano.style.transform = 'translate(' + (px + panoX).toFixed(1) + 'px,' + bob.toFixed(1) + 'px)';
          const turn = px * 2.2;
          for (const w of wheels) w.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + w.dataset.c + ')');
          for (const w of small) w.style.transform = 'rotate(' + (turn * 1.6).toFixed(1) + 'deg)';
        },
        puff(big = false) {
          if (!alive() || !train.isConnected) return;
          const at = P.relTo(chimney, ray), p = el('i', 'og-puff');
          p.style.left = at.x + 'px'; p.style.top = (at.y - at.h / 2) + 'px';
          ray.append(p);
          const drift = 20 + Math.random() * 25;
          p.animate([{ transform: 'translate(-50%,-50%) scale(.35)', opacity: 0.95 },
            { transform: 'translate(calc(-50% + ' + drift + 'px), calc(-50% - ' + (big ? 40 : 30) + 'px)) scale(' + (big ? 2 : 1.5) + ')', opacity: 0 }],
            { duration: big ? 1300 : 1600, easing: 'ease-out' }).finished.then(() => p.remove(), () => p.remove());
        },
        roll(from, to, ms, ease, every) {
          let last = 0;
          return P.tween(ms, k => {
            const now = performance.now();
            t.place(from + (to - from) * k, now / 1000);
            if (now - last > every) { last = now; t.puff(every < 300); }
          }, ease, alive);
        },
        // in from the right, to stop at x
        gel: x => t.roll(px, x, 1600, P.easeOut, 260),
        // a little jolt back, then away to the left, faster and faster
        git: async () => { await t.roll(px, px + 10, 260, P.easeOut, 1000); await t.roll(px, -(train.offsetWidth * scale + 220), 2400, P.easeIn, 150); }
      };
      tr = t;
      t.yerles();
      return t;
    };

    const vakit = k => {
      const v = VAKIT[k];
      for (const img of sahil.querySelectorAll('.ft-gok')) img.classList.toggle('on', img.dataset.v === v.id);
      root.dataset.vakit = v.id;
    };

    // ⏰ before every part of the day: its greeting, four options, ✓ Devam
    const kapi = k => new Promise(resolve => {
      const v = VAKIT[k];
      // only the conductor on his locomotive and the sky: the child finds the time by looking at it
      pano.className = 'ft-pano gizli';
      pano.innerHTML = '';
      boyut();
      const loko = trenKur([]);
      loko.gel(Math.max(6, (sahne.clientWidth - 110) * 0.3));
      alt.innerHTML = '<p class="ft-uyari">⏰ Etaba devam etmek için önce zamanı söyle!</p><div class="ft-secenekler"></div>' +
        '<button type="button" class="ft-devam" disabled>Devam et ▶</button>';
      const box = alt.querySelector('.ft-secenekler'), devam = alt.querySelector('.ft-devam');
      let secili = null, ilk = true;
      for (const w of VAKIT) {
        const b = el('button', 'ft-secenek', esc(w.en));
        b.type = 'button'; b.lang = 'en';
        b.onclick = () => {
          if (b.disabled) return;
          for (const o of box.children) o.classList.remove('secili', 'yanlis');
          b.classList.add('secili');
          secili = w;
          devam.disabled = false;
          playCue('tap', { gain: 0.4 });
          say(w.en);
        };
        box.append(b);
      }
      boyut();
      devam.onclick = async () => {
        if (!secili || devam.disabled) return;
        const b = [...box.children].find(o => o.textContent === secili.en);
        if (secili === v) {
          devam.disabled = true;
          for (const o of box.children) o.disabled = true;
          b.classList.add('dogru');
          playCue('correct');
          await say(v.en, 'b');
          await loko.git();
          if (alive()) resolve(ilk);
        } else {
          ilk = false;
          b.classList.remove('secili'); b.classList.add('yanlis');
          void b.offsetWidth;
          fx.bump(b, 'missed');
          playCue('retry');
          secili = null;
          devam.disabled = true;
        }
      };
    });

    // selam: the conductor comes on his locomotive and says the time's greeting in a speech bubble, then drives on
    const selamla = async k => {
      const v = VAKIT[k];
      pano.className = 'ft-pano selam';
      pano.innerHTML = '<span class="ft-balon" lang="en">' + esc(v.en) + '</span>';
      boyut();
      const loko = trenKur([]);
      alt.innerHTML = '';
      // it stops where the trains stop, so the bubble has the room right of his hand
      await loko.gel(6);
      if (!alive()) return;
      await say(v.en, 'b');
      await wait(500);
      if (alive()) await loko.git();
    };

    // a question: the board, the train, the word buttons
    const soru = (q, n) => new Promise(resolve => {
      const words = q.en.split(' ');
      // a dialogue: only the asker's round avatar on the conductor's hand, nothing written; what it says is heard at once and
      // again on a tap, sound waves round it while it speaks
      let soyle = null;
      // every question's speaker in the answer box with the word buttons; its thought bubble only for the hint (the colour,
      // when a dialogue's asker asks its favourite colour)
      const cevap = cevaplayanBul(q), favori = q.tip === 'diyalog' && !!q.renk && /favourite colou?r/i.test(q.soru);
      alt.innerHTML = '<div class="ft-cevap-satir' + (favori ? ' ipuclu' : '') + '">' +
        '<span class="ft-cevaplayan" role="img" aria-label="' + esc(AD[cevap]) + '">' +
        (favori ? '<span class="ft-dusunce" aria-hidden="true">' + isaret(q) + '</span>' : '') +
        '<span class="ft-avatar-yuz"><img src="' + esc(AVATAR(cevap)) + '" alt="" draggable="false"></span>' +
        '<span class="ft-kim" aria-hidden="true">' + esc(AD[cevap]) + '</span></span>' +
        '<div class="ft-cevap-kutu"><div class="og-chips ft-kelimeler"></div></div></div>';
      const kutu = alt.querySelector('.ft-cevap-kutu');
      if (q.tip === 'diyalog') {
        // on his hand the asker and, for a thing's colour, the card beside it (a little forward while it is asked)
        const kartli = (!!q.renk || !!q.sekil || !!q.kart || !!q.ok || !!q.pusula) && !favori;
        pano.className = 'ft-pano avatar' + (kartli ? ' ikili' : '');
        // a badge on the asker's top edge: "?" when it asks something, a speaker when it only says something
        const rozet = /\?\s*$/.test(q.soru) ? '?' : HOPARLOR;
        pano.innerHTML = '<button type="button" class="ft-avatar" aria-label="' + esc((AD[q.soran] || 'Soru') + ': dinlemek için dokun') + '">' +
          '<span class="ft-avatar-yuz"><img src="' + esc(AVATAR(q.soran)) + '" alt="" draggable="false"></span>' +
          '<span class="ft-avatar-rozet" aria-hidden="true">' + rozet + '</span></button>' +
          (kartli ? '<span class="ft-kart">' + isaret(q) + '</span>' : '');
        const av = pano.querySelector('.ft-avatar');
        // sound waves: a soft white ring, one every half second, each spreading out behind the face once and fading; they
        // go on while it speaks and at least 2 seconds (short lines end before a ring has spread), and the last ones finish
        let kez = 0, dalgaSayac = null, dalgaBitis = 0;
        const dalga = () => {
          if (!alive() || !av.isConnected) { clearInterval(dalgaSayac); dalgaSayac = null; return; }
          const d = el('span', 'ft-dalga');
          av.prepend(d);
          d.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.75)', opacity: 0 }], { duration: 1000, easing: 'ease-out' })
            .finished.catch(() => {}).then(() => d.remove());
        };
        const dalgaDur = ben => {
          const kalan = dalgaBitis - performance.now();
          if (kalan > 0) return setTimeout(() => dalgaDur(ben), kalan);
          if (ben === kez) { clearInterval(dalgaSayac); dalgaSayac = null; av.classList.remove('konusuyor'); }
        };
        soyle = async () => {
          const ben = ++kez;
          av.classList.add('konusuyor');
          pano.classList.add('soruyor');
          dalgaBitis = performance.now() + 2000;
          if (!dalgaSayac) { dalga(); dalgaSayac = setInterval(dalga, 500); }
          await say(q.soru);
          if (ben === kez) pano.classList.remove('soruyor');
          dalgaDur(ben);
        };
        av.onclick = () => {
          if (!alive()) return;
          // a little bounce on every tap (restarted), then it says it again with its waves
          av.classList.remove('yaylan'); void av.offsetWidth; av.classList.add('yaylan');
          playCue('tap', { gain: 0.3 }); soyle();
        };
        av.onanimationend = e => { if (e.animationName === 'ft-yaylan') av.classList.remove('yaylan'); };
      } else if (['renk', 'sekil', 'ok', 'pusula'].includes(q.tip)) {
        pano.className = 'ft-pano renk';
        pano.innerHTML = isaret(q);
      } else {
        pano.className = 'ft-pano resim';
        // a balon sorusu's picture: its empty bubble gets the "?" (where that question's balon says the bubble is)
        const ad = q.resim.startsWith('soru/') ? q.resim.slice(5) : null;
        const b = q.balon || ad && Object.values(window.englishSorular || {}).flat().flatMap(st => st.sorular).find(x => x.balon?.resim === ad)?.balon;
        pano.innerHTML = '<div class="ft-resim"><img src="' + esc(ad ? 'assets/images/english/soru/' + ad + '.webp?v=9' : RESIM(q.resim)) + '" alt="" draggable="false">' +
          (b ? '<b class="ft-soru-isareti" style="left:' + (b.x + b.w / 2) + '%;top:' + (b.y + b.h / 2) + '%" aria-hidden="true">?</b>' : '') + '</div>';
      }
      const chips = alt.querySelector('.ft-kelimeler');
      let fill = null;
      // the word buttons are laid out at once (so the answer box knows its height) and shown when the train has come;
      // the extra word ends like the sentence (happy. beside sad.), so punctuation never tells which one is wrong
      const son = words[words.length - 1].match(/[.!?]$/)?.[0];
      const fazla = q.yanlis && son && /^[a-z]/.test(q.yanlis) && !/[.!?,]$/.test(q.yanlis) ? q.yanlis + son : q.yanlis;
      chips.classList.add('bekle');
      chips.append(...shuffled([...words, fazla].filter(Boolean)).map(w => {
        const chip = el('button', 'og-chip', esc(w));
        chip.type = 'button'; chip.lang = 'en';
        P.draggable(chip, { drop: under => { if (under?.closest('.ft-ray')) fill(chip); }, tap: () => fill(chip) });
        return chip;
      }));
      boyut();
      const t = trenKur(words), train = t.train, scale = t.scale;
      for (const img of [...pano.querySelectorAll('img'), ...alt.querySelectorAll('img')]) if (!img.complete) img.addEventListener('load', () => { boyut(); t.yerles(); }, { once: true });
      let placed = 0, first = true, idle = null, sira = false;
      // the first empty wagon glows (gold-orange) once it is the child's turn: after the asker has spoken, or at once when
      // nothing is said; it moves on as the wagons fill (always the first empty one)
      const vurgula = () => {
        const bos = sira && alive() ? [...t.wagons].find(w => !w.classList.contains('full')) : null;
        for (const w of t.wagons) w.classList.toggle('aktif', w === bos);
      };
      fill = async chip => {
        if (chip.disabled || !alive()) return;
        if (chip.textContent === words[placed]) {
          const wagon = t.wagons[placed++];
          chip.disabled = true;
          chip.classList.add('gidiyor');
          if (!sira) { sira = true; vurgula(); }
          playCue('tap');
          const from = chip.getBoundingClientRect(), to = wagon.getBoundingClientRect();
          const fly = chip.animate([{ transform: 'none' }, { transform: 'translate(' + (to.left + to.width / 2 - from.left - from.width / 2) + 'px,' +
            (to.top + to.height / 2 - from.top - from.height / 2) + 'px) scale(' + Math.max(0.5, scale * 0.85) + ')', opacity: 0.4 }], { duration: 380, easing: 'ease-in' });
          const last = placed === words.length;
          if (last) for (const o of chips.children) o.disabled = true;
          await fly.finished.catch(() => {});
          chip.classList.add('used');
          wagon.classList.add('full');
          wagon.querySelector('.og-word').removeAttribute('aria-hidden');
          vurgula();
          wagon.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-8px)' }, { transform: 'translateY(0)' }], { duration: 300, easing: 'ease-out' });
          if (!last) return;
          clearInterval(idle);
          kutu.classList.add('tamam');
          c.sonuc(q.id, first);
          if (first) dogru++;
          noktalar[n].classList.add(first ? 'dogru' : 'oldu');
          playCue('correct');
          const drive = t.git();
          await wait(250);
          await say(q.en, 'b');
          await drive;
          if (alive()) resolve();
        } else {
          first = false;
          fx.bump(chip, 'missed');
          playCue('retry');
        }
      };
      (async () => {
        await t.gel(6);
        if (!alive()) return;
        idle = setInterval(() => { if (!alive()) { clearInterval(idle); return; } t.puff(); }, 1200);
        const konusma = soyle ? soyle() : null;
        chips.classList.remove('bekle');
        chips.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
        if (konusma) await konusma;
        if (!sira) { sira = true; vurgula(); }
      })();
    });

    // the end of the ride
    const son = v => {
      const yildiz = dogru >= sorular.length - 2 ? 3 : dogru >= sorular.length - 6 ? 2 : 1;
      pano.className = 'ft-pano son';
      pano.innerHTML = '<span class="ft-son-simge" aria-hidden="true">🏁</span>';
      boyut();
      trenKur([]).gel(Math.max(6, (sahne.clientWidth - 110) * 0.3));
      alt.innerHTML = '<div class="ft-sonuc"><strong>' + v.simge + ' ' + esc(v.ad) + ' istasyonuna vardın!</strong>' +
        '<span class="ft-yildiz" aria-label="' + yildiz + ' yıldız">' + '⭐'.repeat(yildiz) + '<i>' + '⭐'.repeat(3 - yildiz) + '</i></span>' +
        '<small><b>' + dogru + '</b> / ' + sorular.length + ' ilk denemede doğru</small>' +
        '<button type="button" class="ft-devam">🏁 Bitir</button></div>';
      playCue('island');
      if (typeof fx.confetti === 'function') fx.confetti(c.stage.closest('dialog'));
      alt.querySelector('.ft-devam').onclick = () => { if (live.on) { live.on = false; watch.disconnect(); c.bitti(); } };
    };

    (async () => {
      const ilk = Math.floor(Math.random() * VAKIT.length);
      const sor = async (from, to) => {
        for (let i = from; i < to; i++) {
          if (!alive()) return;
          noktalar[i].classList.add('simdi');
          await soru(sorular[i], i);
          noktalar[i].classList.remove('simdi');
        }
      };
      if (c.sefer.selam) {
        vakit(ilk);
        await wait(200);
        await selamla(ilk);
        await sor(0, sorular.length);
        if (alive()) son(VAKIT[ilk]);
        return;
      }
      let k = ilk;
      for (let b = 0; b < VAKIT.length; b++) {
        if (!alive()) return;
        k = (ilk + b) % VAKIT.length;
        vakit(k);
        await wait(b ? 500 : 200);
        await kapi(k);
        await sor(b * BLOK, Math.min(sorular.length, (b + 1) * BLOK));
      }
      if (alive()) son(VAKIT[k]);
    })();

    return () => { live.on = false; watch.disconnect(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  }

  // isaret(q): a question's drawing (cherries, a shape, an arrow, the compass), used by İstasyon Treni's board too
  return { oyna, isaret };
})();
