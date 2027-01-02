// Her Gün mü, Şu An mı? and Ne Sıklıkla? (Ada 10 · Kural İstasyonu, 1. and 2. etap; the owner's plan, 2.1.2027: ingilizceoyunlar.md › OY-A10-KURAL): one game, the etap whose words have always is the second.
// 1: the simple present with every day, -ing with now (Kural Kartı 15), 8 questions: eight verbs once each, four every day, four now. 2: always, sometimes, never before the verb (Kural Kartı 16), 9 questions, three of each.
// No tanıtım: the Kural Kartı, Başla ▶, the questions. What is asked is seen on a wall calendar drawn here: the device's own month, its real days.
//   every day, always: ticks on all the days, one after the other · now: today alone, the wall clock lights up and runs (the device's own time) · sometimes: a few days here and there · never: none.
//   Three questions of the 2. etap are of one weekday (… on Tuesday.): its column alone is bright, all of it ticked, some of it or none; the day changes at each play.
// The sentences come from pools, so a play is never the one before. A gap in the sentence, nothing is said (it would give the answer): 🔊 says the instruction, after the right answer the sentence.
// Wrong: the calendar shows what was pressed, the rule stands in the box, then the question comes back. Ticks are orange: green is the right answer's alone (B1–B10).
// The clock is saat.js's (englishSaat.parca), the Kural Kartı yakin.css's (.yk). englishHergun.oyna(c): c = { stage, kelimeler, baslik, sonuc('hergun-drink' | 'siklik-3', right), bitti() }. Returns a stop function.
const englishHergun = (() => {
  const RESIM = n => 'assets/images/english/hergun/' + n + '.webp?v=1';
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const soyleTr = t => { sus(); if ((typeof playCue !== 'function' || !playCue.isOn || playCue.isOn()) && typeof turkceSes !== 'undefined') turkceSes.say(t, { rate: .95 }); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  // the first mix that fits (the pools are wide: a few tries)
  const uyan = (yap, olur) => { let x; for (let i = 0; i < 500; i++) if (olur(x = yap())) return x; return x; };
  const ardArda = (l, n = 2) => l.every((t, i) => i < n || l.slice(i - n, i).some(x => x !== t));
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  const YONERGE = { soyle: 'Boşluğa hangisi gelir?' };
  const AY = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const GUN = [['Monday', 'Pazartesi'], ['Tuesday', 'Salı'], ['Wednesday', 'Çarşamba'], ['Thursday', 'Perşembe'], ['Friday', 'Cuma'], ['Saturday', 'Cumartesi'], ['Sunday', 'Pazar']];

  /* ---------- 1. etap: a verb: [who, what comes after, Turkish] every day and now ---------- */
  const FIIL = {
    drink: [['We', ' milk', 'Her gün süt içeriz.'], ['I', ' water', 'Şu an su içiyorum.']],
    eat: [['They', ' eggs', 'Her gün yumurta yerler.'], ['The horse', ' grass', 'At şu an ot yiyor.']],
    read: [['I', ' a book', 'Her gün kitap okurum.'], ['He', ' a book', 'O şu an kitap okuyor.']],
    play: [['They', ' in the garden', 'Her gün bahçede oynarlar.'], ['They', '', 'Onlar şu an oynuyor.']],
    wash: [['You', ' your hands', 'Her gün ellerini yıkarsın.'], ['I', ' my face', 'Şu an yüzümü yıkıyorum.']],
    clean: [['We', ' the house', 'Her gün evi temizleriz.'], ['She', ' her room', 'O şu an odasını temizliyor.']],
    help: [['I', ' my mother', 'Her gün anneme yardım ederim.'], ['We', ' our teacher', 'Şu an öğretmenimize yardım ediyoruz.']],
    sing: [['You', '', 'Her gün şarkı söylersin.'], ['They', '', 'Onlar şu an şarkı söylüyor.']]
  };
  const be = kim => (kim === 'I' ? 'am' : ['He', 'She', 'It', 'The horse'].includes(kim) ? 'is' : 'are');
  function sec1() {
    const F = Object.keys(FIIL);
    const simdi = uyan(() => mix(F).slice(0, 4), l => new Set(l.map(f => be(FIIL[f][1][0]))).size === 3);      // I, one and many among the four
    const sira = uyan(() => mix(F), l => ardArda(l.map(f => simdi.includes(f)))), yer = uyan(() => mix([0, 1, 2, 0, 1, 2, 0, 1]), ardArda);
    return sira.map((f, i) => {
      const now = simdi.includes(f), [kim, son, tr] = FIIL[f][now ? 1 : 0], ing = b => b + ' ' + f + 'ing', b = be(kim), obur = ing(b === 'is' ? 'are' : 'is');
      const dogru = now ? ing(b) : f, siklar = mix([now ? f : ing(b), obur]); siklar.splice(yer[i], 0, dogru);
      return { kayit: 'hergun-' + f, tur: now ? 'now' : 'every day', kim, son, zaman: now ? 'now' : 'every day', tr, f, dogru, siklar };
    });
  }

  /* ---------- 2. etap ---------- */
  const ZARF = ['always', 'sometimes', 'never'];
  // the whole month: [who, verb, what comes after, Turkish]. The place in the list is its record's number: new ones go to the end
  const GENEL = [
    ['always', 'I', 'wash', ' my hands', 'Ellerimi her zaman yıkarım.'], ['always', 'We', 'help', ' our mother', 'Annemize her zaman yardım ederiz.'],
    ['always', 'They', 'drink', ' milk', 'Her zaman süt içerler.'], ['always', 'You', 'brush', ' your teeth', 'Dişlerini her zaman fırçalarsın.'],
    ['sometimes', 'We', 'eat', ' fish', 'Bazen balık yeriz.'], ['sometimes', 'They', 'ride', ' horses', 'Bazen ata binerler.'],
    ['sometimes', 'I', 'drink', ' tea', 'Bazen çay içerim.'], ['sometimes', 'You', 'cook', ' eggs', 'Bazen yumurta pişirirsin.'],
    ['never', 'I', 'drink', ' coffee', 'Hiç kahve içmem.'], ['never', 'We', 'ride', ' donkeys', 'Hiç eşeğe binmeyiz.'],
    ['never', 'They', 'dance', ' in the library', 'Kütüphanede hiç dans etmezler.'], ['never', 'You', 'eat', ' onions', 'Hiç soğan yemezsin.']
  ];
  // one weekday, any of the three: [who, verb, what comes after, Turkish, Turkish with never]
  const GUNLU = [
    ['I', 'sing', '', 'şarkı söylerim', 'şarkı söylemem'], ['We', 'clean', ' our room', 'odamızı temizleriz', 'odamızı temizlemeyiz'], ['They', 'dance', '', 'dans ederler', 'dans etmezler'],
    ['You', 'read', '', 'kitap okursun', 'kitap okumazsın'], ['We', 'cook', '', 'yemek yaparız', 'yemek yapmayız'], ['I', 'swim', '', 'yüzerim', 'yüzmem'], ['They', 'play', '', 'oyun oynarlar', 'oyun oynamazlar']
  ];
  const ZARF_TR = { always: 'her zaman', sometimes: 'bazen', never: 'hiç' };
  function sec2() {
    const l = uyan(() => {
      const gunler = mix([0, 1, 2, 3, 4, 5, 6]), gunlu = mix(GUNLU);
      return ZARF.flatMap((z, i) => [...mix(GENEL.filter(g => g[0] === z)).slice(0, 2).map(g => ({ kayit: 'siklik-' + GENEL.indexOf(g), tur: z, kim: g[1], f: g[2], son: g[3], zaman: '', tr: g[4], gun: null })),
        { kayit: 'siklik-' + (GENEL.length + GUNLU.indexOf(gunlu[i])), tur: z, kim: gunlu[i][0], f: gunlu[i][1], son: gunlu[i][2], zaman: 'on ' + GUN[gunler[i]][0], gun: gunler[i], tr: GUN[gunler[i]][1] + ' günleri ' + ZARF_TR[z] + ' ' + gunlu[i][z === 'never' ? 4 : 3] + '.' }]);
    }, l => new Set(l.map(q => q.f)).size === 9);      // nine verbs
    return uyan(() => mix(l), x => ardArda(x.map(q => q.tur)) && x[0].gun == null).map(q => ({ ...q, dogru: q.tur + ' ' + q.f, siklar: ZARF.map(z => z + ' ' + q.f) }));
  }
  const cumle = q => q.kim + ' ' + q.dogru + q.son + (q.zaman ? ' ' + q.zaman : '') + '.';
  const cumleHtml = (q, dolu) => '<span>' + q.kim + '</span> ' + (dolu ? '<b class="hg-yer">' + q.dogru + '</b>' : '<i class="hg-bos"></i>') + q.son + (q.zaman ? ' <span class="hg-zaman">' + q.zaman + '</span>' : '') + '.';

  /* ---------- the Kural Kartları (the owner's sentences) ---------- */
  const KART = [{
    soyle: 'Her gün yapılan işler için fiil olduğu gibi kalır, ek almaz. Şu an yapılan işler için am, is ya da are ve ing ekleriz.',
    html: '<b>Her gün</b> yapılan işler için fiil olduğu gibi kalır (ek almaz). <b>Şu an</b> yapılan işler için <b>am / is / are</b> ve <b>-ing</b> ekleriz.',
    ornek: [['dolu', 'We <b>drink</b> milk <i>every day</i>.'], ['saat', 'I <b>am drinking</b> milk <i>now</i>.'], ['saat', 'She <b>is drinking</b> milk <i>now</i>.'], ['saat', 'They <b>are drinking</b> milk <i>now</i>.']]
  }, {
    soyle: 'Bir işi her zaman yapıyorsak always, bazen yapıyorsak sometimes, hiç yapmıyorsak never kullanırız. Bu kelimeler fiilden önce gelir.',
    html: 'Bir işi <b>her zaman</b> yapıyorsak <b>always</b>, <b>bazen</b> yapıyorsak <b>sometimes</b>, <b>hiç</b> yapmıyorsak <b>never</b> kullanırız. Bu kelimeler fiilden önce gelir.',
    ornek: [['dolu', 'I <b>always</b> brush my teeth.'], ['biraz', 'We <b>sometimes</b> play.'], ['bos', 'I <b>never</b> drink coffee.']]
  }];
  const duz = h => h.replace(/<[^>]+>/g, '');
  const TIK = '<path d="M3 12l6 7L21 3"/>';
  // a small month (7 × 4) or a small clock: on the cards, and the etap's picture on the path
  const mini = ne => ne === 'saat' ? '<svg class="hg-mini" viewBox="0 0 84 64"><circle cx="42" cy="32" r="28" fill="#fffaf0" stroke="#75421d" stroke-width="5"/><path d="M42 32V14M42 32l12 8" fill="none" stroke="#75421d" stroke-width="5" stroke-linecap="round"/><circle cx="42" cy="32" r="4" fill="#c2560c"/></svg>'
    : '<svg class="hg-mini" viewBox="0 0 84 64"><rect x="2" y="2" width="80" height="60" rx="7" fill="#fffaf0" stroke="#75421d" stroke-width="3.5"/><path d="M4 9a5 5 0 0 1 5-5h66a5 5 0 0 1 5 5v7H4z" fill="#d9782b"/>' +
      Array.from({ length: 28 }, (_, i) => { const x = 7 + (i % 7) * 10.2, y = 20 + Math.floor(i / 7) * 10.2, var_ = ne === 'dolu' || ne === 'biraz' && [2, 7, 12, 18, 22].includes(i);
        return '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="8.6" height="8.6" rx="1.5" fill="' + (var_ ? '#ffeec2' : '#f3e6d0') + '"/>' + (var_ ? '<path d="M' + (x + 1.6).toFixed(1) + ' ' + (y + 4.6).toFixed(1) + 'l2 2.2 3.4-4.8" fill="none" stroke="#c2560c" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>' : ''); }).join('') + '</svg>';

  /* ---------- the calendar: the month of a date, Monday first, five or six rows (February may have four) ---------- */
  function ay(t) {
    const y = t.getFullYear(), m = t.getMonth(), son = new Date(y, m + 1, 0).getDate(), ilk = (new Date(y, m, 1).getDay() + 6) % 7;
    return { ad: AY[m], son, ilk, bugun: t.getDate(), satir: Math.ceil((ilk + son) / 7), sutun: g => (ilk + g - 1) % 7, sira: g => Math.floor((ilk + g - 1) / 7), gunler: Array.from({ length: son }, (_, i) => i + 1) };
  }
  const GUNES = '<svg class="hg-gunes" viewBox="-20 -20 40 40" aria-hidden="true">' + Array.from({ length: 12 }, (_, i) => '<path d="M0-15V-19" transform="rotate(' + i * 30 + ')"/>').join('') + '<circle r="12"/><path d="M-4-2v.01M4-2v.01M-4 3q4 4 8 0"/></svg>';
  const takvimHtml = A => '<div class="hg-takvim" data-esya data-k="takvim" role="img" aria-label="aylık takvim"><i class="hg-halka"></i><i class="hg-halka"></i><div class="hg-serit">' + GUNES + '<b lang="en">' + A.ad + '</b><i aria-hidden="true">★</i><i aria-hidden="true">✦</i></div><div class="hg-izgara" lang="en">' +
    GUN.map(([g], i) => '<span data-s="' + i + '">' + g.slice(0, 3) + '</span>').join('') +
    Array.from({ length: A.satir * 7 }, (_, i) => { const g = i - A.ilk + 1, v = g > 0 && g <= A.son; return '<div' + (v ? ' data-g="' + g + '" data-s="' + i % 7 + '"><u>' + g + '</u><svg viewBox="0 0 24 22" aria-hidden="true">' + TIK + TIK + '</svg>' : ' class="yok">') + '</div>'; }).join('') + '</div></div>';
  // the ticked days of an answer. sometimes: never a whole week nor a whole weekday, so that it cannot be read as the other two
  function gunleri(A, ne, gun) {
    if (ne === 'now') return [A.bugun];
    if (ne === 'never') return [];
    const l = gun == null ? A.gunler : A.gunler.filter(g => A.sutun(g) === gun);
    if (ne !== 'sometimes') return l;
    if (gun != null) return uyan(() => mix(l).slice(0, 2), x => Math.abs(x[0] - x[1]) > 7).sort((a, b) => a - b);
    return uyan(() => mix(l).slice(0, 7), x => [A.sutun, A.sira].every(f => Object.values(Object.groupBy ? Object.groupBy(x, f) : x.reduce((o, g) => ((o[f(g)] ||= []).push(g), o), {})).every(k => k.length < 3))).sort((a, b) => a - b);
  }

  // the room: its floor begins at this height of the picture; the calendar hangs on the wall, so the floor comes under it
  const ODA = { dik: { w: 1125, h: 2000, yer: 1306 }, yatay: { w: 2000, h: 1125, yer: 801 } };

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const iki = (c.kelimeler || []).some(k => k[0] === 'always'), kart = KART[iki ? 1 : 0], TUR = iki ? sec2() : sec1(), N = TUR.length, A = ay(new Date()), { ORAN, SAAT_HTML, cizici } = englishSaat.parca, { kutu } = englishSahne;
    c.stage.innerHTML = '<div data-malzeme="ahsap" data-hareket="canli" class="ev yk hg yeni-gorunus asama-2 kartta' + (iki ? ' siklik' : '') + '" lang="tr"><div class="ev-sahne" data-bekle><div class="ev-oda"></div>' + (iki ? '' : SAAT_HTML.clock) + takvimHtml(A) + '<canvas class="hg-efekt" aria-hidden="true"></canvas></div>' +
      englishUstBar.html({ toplam: N, sol: englishUstBar.dinle }) + '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1"></h2></div>' +
      '<div class="hg-soru" aria-live="polite"><p lang="en"></p><small></small></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + '<button type="button" class="ev-dugme tema-dug" lang="en" data-k=""></button>'.repeat(3) + '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div>' +
      '<div class="yk-kart"><div><p class="yk-kart-bas">📐 Kural Kartı</p><div class="yk-kural"><p>' + kart.html + '</p><button type="button" class="ub-dugme yk-dinle" aria-label="Kuralı dinle">' + HOPARLOR + '</button></div>' +
      '<div class="yk-ornekler">' + kart.ornek.map(([m, h], i) => '<button type="button" class="yk-ornek" data-o="' + i + '" lang="en"><span class="yk-resim" aria-hidden="true">' + mini(m) + '</span><span>' + h + '</span></button>').join('') + '</div><p class="hg-yonerge">Sorularda boşluğa gelen sözü seç.</p><button type="button" class="rk-ileri yk-basla">Başla ▶</button></div></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
    $('#eng1-prompt').textContent = c.baslik;
    const sahne = $('.ev-sahne'), oda = $('.ev-oda'), saat = $('.zo-esya'), takvim = $('.hg-takvim'), kutucuk = $('.hg-soru'), yazi = $('.hg-soru p'), altYazi = $('.hg-soru small'), alt = $('.ev-alt'), dugme = $$('.ev-dugme'), ileri = $('.ev-alt .rk-ileri'), efekt = $('.hg-efekt');
    const gunler = $$('.hg-izgara [data-g]'), bar = englishUstBar.kur(root, N), birak = englishEfekt.kimlik(root);
    bar.biten(0);

    /* ---------- the clock: the device's own time ---------- */
    const zaman = { sa: 0, dk: 0 }, saatKur = saat ? cizici(root, zaman).ciz : () => {};
    if (saat) saat.querySelector('.zo-gobek').insertAdjacentHTML('beforebegin', '<path class="zo-saniye" d="M0 20V-84"/>');
    const saatiYaz = () => { const t = new Date(); zaman.sa = t.getHours(); zaman.dk = t.getMinutes(); saatKur(); root.style.setProperty('--hg-sn', -t.getSeconds() + 's'); };
    saatiYaz();

    /* ---------- the places (the draft the owner saw, 2.1.2027) ---------- */
    let enBoy = 28;
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, yan = !dik && H < 480, kisa = dik && H < 700, tv = !dik && W >= 1600, kf = root.style, U = $('.ub').offsetTop + 42;
      root.classList.toggle('yan', yan); root.classList.toggle('dik', dik);
      const ver = o => { for (const [k, v] of Object.entries(o)) kf.setProperty('--' + k, typeof v === 'number' ? v.toFixed(1) + 'px' : v); };
      // the buttons: one under the other upright and sideways, one row on a wide screen
      const tek = dik || yan, sol = Math.round(W * .55), gap = kisa || yan ? 8 : dik ? 11 : 16, bh = kisa ? 44 : yan ? 48 : dik ? Math.max(48, Math.min(H * .06, 66)) : Math.max(54, Math.min(H * .085, 84)), bw = yan ? Math.min(W - sol - 36, 380) : dik ? Math.min(W - 52, 520) : Math.min((W - 72 - 2 * gap) / 3, 440);
      ver({ 'ev-kol': tek ? '1' : '3', 'ev-gap': gap, 'ev-bh': bh, 'ev-bw': bw, 'ev-yazi': Math.min(bh * .5, bw / 8.6, 40) });
      alt.style.left = yan ? sol + 'px' : '0';
      const G = alt.offsetHeight, D = H - G;
      // the question's box: its letters as large as the longest sentence lets them
      const x = yan ? sol + 8 : Math.max(14, (W - Math.min(W - 28, dik ? 620 : Math.min(W * .78, 1100))) / 2), w = yan ? W - sol - 20 : W - 2 * x, y = U + (yan ? 10 : kisa ? 7 : 12);
      enBoy = yan ? 23 : kisa ? 21 : dik ? Math.max(26, Math.min(W * .07, 42)) : Math.max(34, Math.min(W * .036, 60));
      const sat = dik || yan ? 2 : 1, h = Math.round(enBoy * 1.12 * sat + enBoy * .72 * 1.2 + (kisa || yan ? 12 : 22));
      kutu(kutucuk, x, y, w, h); ver({ 'hg-yazi': enBoy }); sigdir();
      // the wall between the box and the buttons
      const u = yan ? U + 14 : y + h + (kisa ? 16 : 24), a = yan ? H - 16 : D - (kisa ? 6 : 12);
      const koyTakvim = (x, y, w, h) => {
        const ic = w - 2 * 10 - 6, bas = Math.max(26, Math.min(h * .125, 74)), gs = Math.max(22, Math.min(h * .09, 46)), hb = (h - bas - gs - 13 - 7 - 10 - 6 - 4 - A.satir * 1.5) / A.satir;
        kutu(takvim, x, y, w, h); for (const [k, v] of Object.entries({ c: ic / 7, h: hb, bas, gs })) takvim.style.setProperty('--' + k, v.toFixed(2) + 'px');
      };
      const koySaat = (x, y, h) => { const w = h * ORAN.clock, az = w < 165; kutu(saat, x, y, w, h); saat.classList.toggle('az', az); ver({ 'zo-sayi': Math.max(az ? 46 : 27, 15 * 365 / w) }); };
      if (dik) {
        const tw = Math.min(W - 28, 620), tavan = tw * 1.16;
        if (iki) { const th = Math.min(a - u, tavan); koyTakvim((W - tw) / 2, u + (a - u - th) * .45, tw, th); }
        else { const sh = Math.round((a - u) * (kisa ? .27 : .36)), ara = kisa ? 14 : 20, th = Math.min(a - u - sh - ara, tavan), bos = a - u - sh - ara - th; koySaat((W - sh * ORAN.clock) / 2, u - 6 + bos * .35, sh); koyTakvim((W - tw) / 2, u + sh + ara + bos * .6, tw, th); }
      } else if (yan) {
        if (iki) koyTakvim(16, u, sol - 32, a - u); else { const sw = Math.min(sol * .33, (a - u) * .86 * ORAN.clock); koySaat(14, u + 4, sw / ORAN.clock); koyTakvim(14 + sw + 16, u, sol - sw - 44, a - u); }
      } else {
        const th = a - u, tw = Math.min(W * (iki ? .6 : .54), th * 1.34), sh = Math.min(th * .96, W * .26 / ORAN.clock), sw = sh * ORAN.clock, ara = Math.min(W * .07, 90);
        if (iki) koyTakvim((W - tw) / 2, u, tw, th); else { const l = (W - sw - ara - tw) / 2; koySaat(l, u + 2, sh); koyTakvim(l + sw + ara, u, tw, th); }
      }
      const tur = dik ? 'dik' : 'yatay', M = ODA[tur], yer = yan ? H * .96 : D + 4, s = Math.max(W / M.w, yer / M.yer, (H - yer) / (M.h - M.yer)), oy = Math.max(H - M.h * s, Math.min(0, yer - M.yer * s));
      if (oda.dataset.tur !== tur) { oda.dataset.tur = tur; oda.style.backgroundImage = 'url("' + RESIM('oda-' + tur) + '")'; }
      kutu(oda, (W - M.w * s) / 2, oy, M.w * s, M.h * s);
      if (efekt.width !== W || efekt.height !== H) { efekt.width = W; efekt.height = H; }
    }
    // two lines upright and sideways, one on a wide screen; longer: smaller letters
    function sigdir() {
      const sat = root.matches('.dik, .yan') ? 2 : 1; let b = enBoy; yazi.style.fontSize = '';
      while (b > 15 && (yazi.offsetHeight > b * 1.12 * sat + 2 || yazi.scrollWidth > yazi.clientWidth + 1)) { b -= 1; yazi.style.fontSize = b + 'px'; }
      // its Turkish: one line
      let t = Math.max(14, enBoy * .68); altYazi.style.fontSize = t + 'px';
      while (t > 12 && altYazi.scrollWidth > yazi.clientWidth + 1) altYazi.style.fontSize = (t -= .5) + 'px';
    }
    const ro = new ResizeObserver(yerlestir);
    function stop() { live.on = false; sus(); birak(); englishEfekt.temizle(efekt); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- what the wall shows ---------- */
    const yaz = (html, tr = '') => { yazi.innerHTML = html; altYazi.textContent = tr; sigdir(); };
    const oynat = (e, s) => { e.classList.remove(s); void e.offsetWidth; e.classList.add(s); };
    // ne: every day, always, now, sometimes, never; the ticks come one after the other, all of them within 1.2 s
    function goster(ne, gun = null, l = gunleri(A, ne, gun)) {
      const simdi = ne === 'now', sure = l.length > 10 ? 1150 : l.length * 130;
      root.classList.toggle('simdi', simdi); root.classList.toggle('hergun', !simdi); takvim.classList.toggle('gunlu', gun != null); takvim.classList.toggle('hic', ne === 'never');
      for (const e of $$('.hg-izgara [data-s]')) e.classList.toggle('sec', gun != null && +e.dataset.s === gun);
      for (const e of gunler) { e.classList.remove('tik', 'bugun'); }
      void takvim.offsetWidth;
      for (const e of gunler) { const i = l.indexOf(+e.dataset.g); if (i < 0) continue; e.style.setProperty('--g', Math.round(i * sure / l.length) + 'ms'); e.classList.add('tik'); if (simdi) e.classList.add('bugun'); }
      if (simdi) saatiYaz();
      if (l.length) cue(l.length > 10 ? 'whoosh' : 'switch', { gain: .3 });
    }

    /* ---------- the questions ---------- */
    let tur = -1, yanlis = 0, kilit = true, bitmis = null, gorunen = [];
    const q = () => TUR[tur], ac = () => { kilit = false; root.dataset.soru = q().dogru; };
    const sor = () => { root.classList.remove('dogru', 'kuralda'); yaz(cumleHtml(q())); goster(q().tur, q().gun, gorunen); };
    function sonraki() {
      tur++; yanlis = 0; bitmis = null; root.classList.remove('kilitli'); bar.soru(tur);
      dugme.forEach((b, i) => { b.classList.remove('dogru', 'yanlis', 'ipucu', 'sondu'); b.textContent = b.dataset.k = q().siklar[i]; });
      gorunen = gunleri(A, q().tur, q().gun); sor(); kutucuk.animate([{ scale: .9, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      later(ac, 700);
    }
    $('.ub-dinle').onclick = () => { if (root.classList.contains('kartta')) return; cue('tap'); if (bitmis) { sus(); say(bitmis); } else if (!kilit) soyleTr(YONERGE.soyle); };
    // the rule's row in the box, the part that was asked for brighter
    const satir = (l, on) => '<span class="hg-kural">' + l.map(([a, b], i) => '<span' + (i === on ? ' class="on"' : '') + '>' + a + ' <i>→</i> <b>' + b + '</b></span>').join(' ') + '</span>';
    function kurali(secilen) {
      const Q = q();
      if (iki) return satir(Q.gun == null ? [['hepsi', 'always'], ['bazısı', 'sometimes'], ['hiç', 'never']] : [[GUN[Q.gun][0].slice(0, 3) + ': hepsi', 'always'], ['bazısı', 'sometimes'], ['hiç', 'never']], ZARF.indexOf(secilen.split(' ')[0]));
      if (Q.tur === 'every day') return satir([['every day', 'fiil olduğu gibi'], ['now', 'am / is / are + -ing']], 0);
      if (secilen === Q.f) return satir([['every day', 'fiil olduğu gibi'], ['now', 'am / is / are + -ing']], 1);
      return satir([['I', 'am'], ['he, she, it', 'is'], ['you, we, they', 'are']], ['am', 'is', 'are'].indexOf(be(Q.kim)));
    }
    function bas(i) {
      if (kilit) return;
      const Q = q(), b = dugme[i], sec = Q.siklar[i], dogru = sec === Q.dogru; kilit = true; delete root.dataset.soru; sus(); root.classList.add('kilitli');
      if (yanlis === 0) c.sonuc?.(Q.kayit, dogru);
      if (dogru) {
        dugme.forEach(x => x.classList.remove('ipucu', 'yanlis')); b.classList.add('dogru'); cue('correct');
        bitmis = cumle(Q); yaz(cumleHtml(Q, true), Q.tr); root.classList.add('dogru'); oynat(Q.tur === 'now' ? saat : takvim, 'sevin');
        // the next one once the sentence was said: 3 s at least, 6 at most
        const bu = tur; let soylendi = false, sure = false; const gec = () => { if (soylendi && sure && bu === tur) { sure = false; tur === N - 1 ? bitir() : sonraki(); } };
        later(() => Promise.resolve(say(bitmis)).catch(() => {}).then(() => later(() => { soylendi = true; gec(); }, 500)), 600);
        later(() => { sure = true; gec(); }, 3000); later(() => { soylendi = true; gec(); }, 6000);
        return;
      }
      cue('wrong'); yanlis++; b.classList.add('yanlis'); root.classList.add('kuralda');
      // what was pressed, on the wall: its own ticks; a wrong am / is / are is no other time, the wall stays
      const o = iki ? sec.split(' ')[0] : sec === Q.f ? 'every day' : 'now'; if (o !== Q.tur) goster(o, Q.gun);
      yaz(kurali(sec));
      later(() => { b.classList.remove('yanlis'); root.classList.remove('kilitli'); if (yanlis >= 2) dugme[Q.siklar.indexOf(Q.dogru)].classList.add('ipucu'); sor(); later(ac, 400); }, 2600);
    }
    function bitir() {
      bitmis = null; root.classList.remove('kilitli', 'kuralda'); bar.biten(N); goster('every day'); root.classList.add('bitti', 'simdi'); root.classList.remove('hergun');
      cue('island', { gain: .7 }); englishEfekt.oynat(efekt, 'kutlama', root.clientWidth / 2, root.clientHeight * .3);
      ileri.hidden = false; ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishSahne.basma(Object.fromEntries(dugme.map((b, i) => [i, b])), i => bas(+i));

    /* ---------- the Kural Kartı ---------- */
    $('.yk-dinle').onclick = () => soyleTr(kart.soyle);
    for (const b of $$('.yk-ornek')) b.onclick = () => { cue('tap'); sus(); say(duz(kart.ornek[+b.dataset.o][1])); };
    dugme.forEach((b, i) => { b.textContent = b.dataset.k = TUR[0].siklar[i]; }); root.classList.add('hergun');
    ro.observe(root); yerlestir();
    englishSahne.YAZI().then(() => live.on && yerlestir());      // the letters' width is known once the fonts are in
    const resim = new Image(); resim.src = RESIM('oda-' + oda.dataset.tur); englishSahne.hazir(sahne, [resim.decode(), englishSahne.YAZI()]);
    $('.yk-basla').onclick = () => { sus(); cue('start'); root.classList.remove('kartta'); later(sonraki, 300); };
    return stop;
  }

  const rozet = g => '<span class="en-renk hg-rozet">' + mini((g?.kelimeler || []).some(k => k[0] === 'always') ? 'biraz' : 'dolu') + ((g?.kelimeler || []).some(k => k[0] === 'always') ? '' : mini('saat')) + '</span>';
  return { oyna, rozet, tanitimsiz: true, ay, gunleri };      // ay, gunleri: the trial looks at all the months
})();
englishOyunlar.motor('hergun', englishHergun);
