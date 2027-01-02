// Şimdi Ne Yapıyor? (Ada 6 · Kural İstasyonu, 3. etap; the owner's plan, 24.12.2026: ingilizceoyunlar.md › OY-A6-KURAL): the rule of -ing (Kural Kartı 8).
// Hayvanlar Harekette's meadow, animals and moves (hareketler.js › cayir), with two more: the same horse eats, a cat sleeps.
// First the Kural Kartı (its sentence said by 🔊, three examples said when tapped, Başla ▶), no tanıtım (-ing was met in Bitkiler), then 7 questions, mixed, each verb once.
// Two ducks, two birds, two rabbits (What are they doing? They are …) beside one horse, monkey, cat (What is it doing? It is …): the owner's yes, 24.12.2026.
//   the animal does it again and again (eating and sleeping go on without a rest: it is doing it now), above stands "What is it doing?" (🔊 or a tap says it),
//   below three sentences on three buttons that never move: It is running. · It can run. · another verb's It is eating. The right one's place changes. The other verb is one of
//   the same number (two flying birds for They are flying.), and its -ing was seen in a right sentence before: on the card (fly, eat, sleep) or in a question done.
//   Nothing is coloured before the answer (the colour would give it away).
//   Right: is and -ing in colour, above it the sentence with its Turkish, said. Wrong, too, shows what it means: It can fly. → the bird sits still, "Uçabilir.";
//   It is running. → the horse runs, "Koşuyor."; then the question goes on. After two wrong the right one glows. None is asked again at the end.
// The look is evde.css's, the Kural Kartı yakin.css's (.yk), the moves' hareketler.css's (.hk); simdi.css has only this game's own.
// englishSimdi.oyna(c): c = { stage, baslik, sonuc('ing-fly', right), bitti() }. Returns a stop function.
// englishSimdi.rozet(): the etap's picture on the path (HTML).
const englishSimdi = (() => {
  const E = 'assets/images/english/', V = '.webp?v=1';
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const soyleTr = t => { sus(); if ((typeof playCue !== 'function' || !playCue.isOn || playCue.isOn()) && typeof turkceSes !== 'undefined') turkceSes.say(t, { rate: .95 }); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  // a verb: what stands before its -ing, what it is doing now, what it can do
  const FIIL = {
    swim: { on: 'swimm', simdi: 'Yüzüyorlar.', can: 'Yüzebilirler.' }, fly: { on: 'fly', simdi: 'Uçuyorlar.', can: 'Uçabilirler.' }, run: { on: 'runn', simdi: 'Koşuyor.', can: 'Koşabilir.' },
    jump: { on: 'jump', simdi: 'Zıplıyorlar.', can: 'Zıplayabilirler.' }, climb: { on: 'climb', simdi: 'Tırmanıyor.', can: 'Tırmanabilir.' },
    eat: { on: 'eat', simdi: 'Yemek yiyor.', can: 'Yemek yiyebilir.' }, sleep: { on: 'sleep', simdi: 'Uyuyor.', can: 'Uyuyabilir.' }
  };
  const FIILLER = Object.keys(FIIL), COK = ['swim', 'fly', 'jump'], KARTTA = ['fly', 'eat', 'sleep'], N = FIILLER.length;
  const cok = k => COK.includes(k), hepsi = k => (cok(k) ? [k, k + '2'] : [k]), KIM = FIILLER.flatMap(hepsi);      // hepsi: the animals that do it
  const soruCumlesi = k => (cok(k) ? 'What are they doing?' : 'What is it doing?');
  // a sentence: { k: the verb, can }
  const cumle = ({ k, can }) => (cok(k) ? 'They ' : 'It ') + (can ? 'can ' + k + '.' : (cok(k) ? 'are ' : 'is ') + FIIL[k].on + 'ing.');
  const renkli = ({ k, can }) => (can ? cumle({ k, can }) : (cok(k) ? 'They <b>are</b> ' : 'It <b>is</b> ') + FIIL[k].on + '<b>ing</b>.');
  const KURAL = {
    kural: 'Şu anda yapılan işi anlatırken fiilin sonuna ing gelir. Önünde am, is ya da are olur.',
    html: 'Şu anda yapılan işi anlatırken fiilin sonuna <b>-ing</b> gelir. Önünde <b>am</b>, <b>is</b> ya da <b>are</b> olur.'
  };
  // the meadow's places here (hareketler.js › YER): the horse nearer, the rabbit farther up, the cat on the right (the owner, 24.12.2026: neither too far in front)
  const D = englishHareketler.YER.dik, Y = englishHareketler.YER.yatay;
  const YER = {
    // yaprak: the climbed tree's leaves fall beside the monkey, not over its face
    dik: { ...D, alt: 1745, climb: { ...D.climb, yaprak: [-185, -140] }, run: { ...D.run, b: .46, x: [585, 880], yer: 1085 }, eat: { b: .46, x: [585], yer: 1085 }, 
      jump: { ...D.jump, b: .46, x: [985, 1040, 930], yer: 1660, h: 70 }, jump2: { ...D.jump, b: .46, x: [690, 745, 635], yer: 1700, h: 70, gec: .25 },
      swim: { ...D.swim, b: .34, x: [275, 255, 300], y: 1330 }, swim2: { ...D.swim, b: .35, x: [600, 572, 628], y: 1440, gec: .5 },
      fly: { ...D.fly, b: .33, x: [180, 620] }, fly2: { ...D.fly, b: .33, x: [370, 880], yer: 900, y: 690, gec: .12 },
      sleep: { b: .33, x: [1235], yer: 1500 } },
    yatay: { ...Y, climb: { ...Y.climb, yaprak: [-185, -140] }, run: { ...Y.run, b: .46, yer: 865 }, eat: { b: .46, x: [Y.run.x[0]], yer: 865 }, 
      jump: { ...Y.jump, b: .5, x: [1330, 1420, 1240], yer: 1165, h: 90 }, jump2: { ...Y.jump, b: .5, x: [980, 1070, 890], yer: 1200, h: 90, gec: .25 },
      swim: { ...Y.swim, b: .32, x: [330, 280, 390], y: 1030 }, swim2: { ...Y.swim, b: .36, x: [590, 530, 650], y: 1110, gec: .5 },
      fly: { ...Y.fly, b: .33, x: [160, 560] }, fly2: { ...Y.fly, b: .33, x: [340, 800], yer: 650, y: 590, gec: .12 },
      sleep: { b: .31, x: [1625], yer: 1185 } }
  };

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const ornek = (k, resim) => '<button type="button" class="yk-ornek" data-k="' + k + '" lang="en"><span class="yk-resim" aria-hidden="true">' + resim.map(r => '<img src="' + E + r + V + '" alt="" draggable="false">').join('') + '</span>' +
      '<span class="sm-soz"><span>' + k + ' <i aria-hidden="true">→</i></span> <span>' + renkli({ k }) + '</span></span></button>';
    c.stage.innerHTML = '<div class="ev yk hk sm kartta" lang="tr"><div class="ev-sahne"><div class="hk-dunya">' + englishSahne.zemin() + englishSahne.katman() + englishHareketler.hayvanlar(KIM) +
      '</div>' + englishSahne.bitki(y => E + 'hareketler/cayir-on-' + y + V) + '</div>' +
      englishUstBar.html({ toplam: N, sol: '<button type="button" class="ub-dugme ev-dinle" aria-label="Soruyu dinle">' + HOPARLOR + '</button>' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1"></h2><button type="button" class="sm-yazi" aria-live="polite"></button></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + '<button type="button" class="ev-dugme sm-dugme" lang="en"></button>'.repeat(3) + '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div>' +
      '<div class="yk-kart"><div><p class="yk-kart-bas">📐 Kural Kartı</p><div class="yk-kural"><p>' + KURAL.html + '</p><button type="button" class="ub-dugme yk-dinle" aria-label="Kuralı dinle">' + HOPARLOR + '</button></div>' +
      '<div class="yk-ornekler">' + ornek('fly', ['hareketler/fly-2', 'hareketler/fly-3']) + ornek('eat', ['doga/horse-2']) + ornek('sleep', ['doga/cat-2']) + '</div><button type="button" class="rk-ileri yk-basla">Başla ▶</button></div></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), yazi = $('.sm-yazi'), alt = $('.ev-alt'), ileri = $('.ev-alt .rk-ileri'), dugme = [...root.querySelectorAll('.sm-dugme')];
    $('#eng1-prompt').textContent = c.baslik;
    ['#cfe8ee', '#8aa74f', '#7f9c49'].forEach((r, i) => root.style.setProperty('--ev-' + ['tavan', 'yer', 'yer2'][i], r));
    const { yerles, goster, sure, dur } = englishHareketler.cayir(root, KIM, YER), bar = englishUstBar.kur(root, N);
    bar.biten(0);
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      // the sentences: one under the other on an upright screen, side by side on a wide one
      const dik = W / H < 1.15, alcak = H < 480, kol = dik ? 1 : 3, gap = dik ? 9 : 12, bw = Math.floor(dik ? Math.min(W - 40, 440) : Math.min((Math.min(W, 1080) - 24 - 2 * gap) / 3, 330));
      const bh = Math.round(dik ? Math.max(44, Math.min(H * .062, 70)) : Math.max(44, Math.min(H * .09, 72)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.round(Math.min(bh * .46, bw * .092, 32)) + 'px' })) root.style.setProperty('--ev-' + k, v);
      root.classList.toggle('alcak', alcak);
      yerles(W, H, alt.offsetHeight, $('.ub').offsetTop + (alcak ? 42 : 96));
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    function stop() { live.on = false; sus(); ro.disconnect(); dur(); live.timers.forEach(clearTimeout); }
    // the question, or a sentence with its Turkish
    const yaz = html => { yazi.innerHTML = html; yazi.animate([{ scale: .85, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.3,.7,.4,1.4)' }); };
    let soylenen = '';
    const soruYaz = () => { soylenen = soruCumlesi(sorular[soru]); yaz('<span lang="en">' + soylenen + '</span>'); };
    const cumleYaz = s => { soylenen = cumle(s); yaz('<span lang="en">' + renkli(s) + '</span> <small>' + FIIL[s.k][s.can ? 'can' : 'simdi'] + '</small>'); };
    yazi.onclick = $('.ev-dinle').onclick = () => { cue('tap'); sus(); say(soylenen); };

    /* ---------- the Kural Kartı ---------- */
    let ornekNo = 0;
    $('.yk-dinle').onclick = () => { ornekNo++; soyleTr(KURAL.kural); };
    for (const b of root.querySelectorAll('.yk-ornek')) b.onclick = () => {
      const k = b.dataset.k, bu = ++ornekNo;
      cue('tap'); sus();
      for (const im of b.querySelectorAll('img')) im.animate([{ translate: '0 0' }, { translate: '0 -12%' }, { translate: '0 0' }], { duration: 380, easing: 'ease-out' });
      Promise.resolve(say(k)).then(() => { if (live.on && bu === ornekNo && root.classList.contains('kartta')) say(cumle({ k })); });
    };
    $('.yk-basla').onclick = () => { ornekNo++; sus(); cue('start'); root.classList.remove('kartta'); later(sonraki, 300); };

    /* ---------- the questions ---------- */
    const sorular = mix(FIILLER), yerler = [...mix([0, 1, 2]), ...mix([0, 1, 2]), Math.floor(Math.random() * 3)];      // yerler: the right one's button
    // the birds are never the first pair asked: They are flying. is the only one of its kind on the card, the first question's other sentence
    const ilkCok = sorular.findIndex(cok), kus = sorular.indexOf('fly');
    if (kus === ilkCok) { const j = sorular.findIndex((k, i) => i > kus && cok(k)); [sorular[kus], sorular[j]] = [sorular[j], sorular[kus]]; }
    let soru = -1, yanlis = 0, kilit = true, basis = 0, sik = [];      // basis: the presses so far (a wrong one's show ends at the next one); sik: the three sentences
    const DINLEN = 1300;      // ms: the rest before a move is done again
    function sonraki() {
      const k = sorular[++soru], gorulen = [...KARTTA, ...sorular.slice(0, soru)];
      const kalan = mix([{ k, can: true }, { k: mix(gorulen.filter(x => x !== k && cok(x) === cok(k)))[0] }]);
      sik = [0, 1, 2].map(i => (i === yerler[soru] ? { k } : kalan.shift()));
      dugme.forEach((b, i) => { b.classList.remove('dogru', 'yanlis', 'ipucu', 'sondu'); b.textContent = cumle(sik[i]); b.dataset.k = sik[i].can ? 'can' : sik[i].k; });
      bar.soru(soru);
      yanlis = 0;
      soruYaz();
      goster(hepsi(k), DINLEN);
      cue('pop', { gain: .25 });
      later(() => { kilit = false; root.dataset.soru = k; }, 350);
    }
    dugme.forEach((b, i) => b.onclick = () => {
      if (kilit) return;
      const k = sorular[soru], s = sik[i], bu = ++basis, dogru = i === yerler[soru];
      if (yanlis === 0) c.sonuc?.('ing-' + k, dogru);
      sus();
      if (dogru) {
        kilit = true;
        delete root.dataset.soru;
        cue('correct');
        dugme.forEach(d => { d.classList.remove('ipucu', 'yanlis'); d.classList.toggle('sondu', d !== b); });
        b.classList.add('dogru'); b.innerHTML = renkli(s);
        goster(hepsi(k), DINLEN); cumleYaz(s);
        later(() => say(cumle(s)), 350);
        later(soru === N - 1 ? bitir : sonraki, Math.max(3000, sure(k) + 350));
      } else {
        cue('wrong');
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => b.classList.remove('yanlis'), 900);
        // what it really means: it can, but now it stands still; or the other verb's animal does it. Then the question goes on
        goster(s.can ? [] : hepsi(s.k)); cumleYaz(s);
        later(() => { if (basis === bu) say(cumle(s)); }, 350);
        later(() => { if (basis === bu) { soruYaz(); goster(hepsi(k), DINLEN); } }, s.can ? 2900 : Math.max(2900, sure(s.k) + 250));
        if (yanlis >= 2) dugme[yerler[soru]].classList.add('ipucu');
      }
    });
    function bitir() {
      bar.biten(N);
      root.classList.add('bitti');
      goster(KIM.filter(k => k !== 'eat'), 900);      // the horse runs
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, root.clientWidth / 2, root.clientHeight * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, root.clientWidth * .35), fall: 10 });
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    return stop;
  }

  const rozet = () => '<span class="en-renk ev-rozet sm-rozet"><img src="' + E + 'hareketler/fly-2' + V + '" alt="" draggable="false"></span>';
  return { oyna, rozet };
})();
