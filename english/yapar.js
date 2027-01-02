// Kim Ne Yapar? and Do mu, Does mu? (Ada 11 · Kural İstasyonu, 1. and 2. etap; the owner's plan, 2.1.2027: ENGLISH-KALIP-PLANI.md › KP-A11, ingilizceoyunlar.md › OY-A11-KURAL): one game, the etap whose words have does is the second.
// The garden of Kimde Ne Var? (Ada 8) in the new look; Efe is the one who speaks. 1. etap in the morning: -s after he, she, it and one name (Kural Kartı 17). 2. etap late in the afternoon: do / does (Kural Kartı 18).
// - asama 1, tanıtım. 1: like, read, jump: first without -s, then with it. 2: Do …?, Does …?, do not, does not: a plain sentence, then the -s leaves its verb and flies to do. All heard: Next Stage ▶.
// - asama 2: the Kural Kartı, then 8 questions, every subject once (I, you, we, they, he, she, it, a name). One gap, three buttons: read, reads, reading · do, does and the am / is / are of that subject.
// Who is spoken of is lit. Efe, Ela and Zeynep do the verb themselves (the poses of sources/karakter-pozlari), Pamuk jumps; what is eaten, liked or wanted is in a soap bubble over the head, struck through with not.
// The gap is not said (it would give the answer): 🔊 says the instruction, after the right answer the sentence. Wrong: the one row of the rule that is missing, then the question again; after two the right button glows.
// "you" is Ela or Zeynep, "we" has Efe in it, "they" never; he Emir, it Pamuk; she and the name are neither "you" nor each other. Sentences come from pools; a new one goes to its end.
// englishYapar.oyna(c): c = { stage, asama: 1 | 2, kelimeler, baslik, sonuc('ek-she' | 'do-she', right), bitti() }. Returns a stop function.
// kendi çizimi: the line over the food in a soap bubble (not) is a sign, nothing of the garden
const englishYapar = (() => {
  const E = 'assets/images/english/', V = '.webp?v=1';
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const soyleTr = t => { sus(); if ((typeof playCue !== 'function' || !playCue.isOn || playCue.isOn()) && typeof turkceSes !== 'undefined') turkceSes.say(t, { rate: .95 }); };
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const uyan = (yap, olur) => { let x; for (let i = 0; i < 500; i++) if (olur(x = yap())) return x; return x; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  const YONERGE = { soyle: 'Boşluğa hangisi gelir?' };

  /* ---------- who, where, which pose ---------- */
  const KIM = ['emir', 'nehir', 'efe', 'ela', 'zeynep', 'pamuk'], KIZ = ['ela', 'zeynep'], AD = { ela: 'Ela', zeynep: 'Zeynep', nehir: 'Nehir' };
  const BOY = { efe: 1, ela: .98, zeynep: 1.05, emir: 1.1, nehir: .84, pamuk: 1 };      // (the eyes level: kimde.js, the owner 27.12.2026)
  const arkada = k => k === 'emir' || k === 'nehir', HAREKET = ['read', 'run', 'jump'], YUZLESEN = ['soru', 'evet', 'hayir'];
  // a pose's picture, its size, the soles' line and the body's middle (shares), and its drawing's scale beside kimde's
  function resim(k, p) {
    if (k === 'pamuk') return { src: E + 'odalar/pamuk-' + ({ jump: 'zipla', sevin: 'salla' }[p] || 'otur') + V, w: 570, h: 615, ayak: 1, x: .5, olcek: 1 };
    if (HAREKET.includes(p)) return { src: E + 'yapar/' + k + '-' + p + V, w: 640, h: 640, ayak: .986, x: { read: .525, run: k === 'efe' ? .33 : .4, jump: .545 }[p], olcek: 462 / 542 };
    if (YUZLESEN.includes(p)) return { src: E + 'yarisma/' + k + '-' + p + V, w: 480, h: 560, ayak: .9893, x: k === 'efe' ? .43 : .61, olcek: 1 };
    return { src: E + 'kimde/' + k + '-' + p + V, w: 560, h: 560, ayak: 552 / 560, x: .5, olcek: 1 };
  }
  const POZLAR = k => k === 'pamuk' ? ['duz', 'sevin', 'jump'] : arkada(k) ? ['duz', 'sevin'] : ['duz', 'sevin', ...HAREKET, ...YUZLESEN, ...(k === 'efe' ? ['ben', 'sag', 'onsag', 'geri', 'gerisag', 'arkasag'] : ['don'])];
  // the two pictures of the garden, in their px. x, ust, alt: what must be seen; su: a soap bubble's width; each one: [the soles' middle, their line, scale]
  const YER = {
    dik: { ad: 'dik', dolu: true, w: 1125, h: 2000, x: [108, 1015], ust: 600, alt: 1690, ufuk: 1010, ufukOran: .45, su: 150, emir: [440, 1130, .72], nehir: [775, 1130, .72], efe: [234, 1570, .9], pamuk: [442, 1600, .28], ela: [640, 1570, .9], zeynep: [888, 1570, .9] },
    yatay: { ad: 'yatay', dolu: true, w: 2000, h: 1125, x: [330, 1670], ust: 330, alt: 985, ufuk: 690, ufukOran: .45, su: 112, emir: [798, 800, .6], nehir: [1235, 800, .6], efe: [600, 935, .74], pamuk: [880, 962, .235], ela: [1080, 935, .74], zeynep: [1400, 935, .74] }
  };

  /* ---------- the foods in the bubbles ---------- */
  const M = 'meyveler/', S = 'sebzeler/', Y = 'yemekler/';
  const ESYA = { apples: M + 'apple', bananas: M + 'banana', cherries: M + 'cherry', lemons: M + 'lemon', oranges: M + 'orange', pears: M + 'pear', grapes: M + 'grape', carrots: S + 'carrot', corn: S + 'corn', mushrooms: S + 'mushroom', onions: S + 'onion', tomatoes: S + 'tomato', potatoes: S + 'potato',
    bread: Y + 'bread', cheese: Y + 'cheese', cake: Y + 'cake', cookies: Y + 'cookie', eggs: Y + 'egg', soup: Y + 'soup', salad: Y + 'salad', honey: Y + 'honey', rice: Y + 'rice', meat: Y + 'meat' };
  const tekil = o => !['I', 'You', 'We', 'They'].includes(o), be = o => o === 'I' ? 'am' : tekil(o) ? 'is' : 'are', ING = { like: 'liking', run: 'running' }, ing = f => ING[f] || f + 'ing';
  const her = ' every day';

  /* ---------- 1. etap: the subject → [verb, what comes after, the food, Turkish] ({}: the name) ---------- */
  const EK = {
    I: [['read', her, '', 'Her gün kitap okurum.'], ['run', her, '', 'Her gün koşarım.'], ['like', ' cherries', 'cherries', 'Kiraz severim.'], ['eat', ' eggs' + her, 'eggs', 'Her gün yumurta yerim.']],
    You: [['read', her, '', 'Her gün kitap okursun.'], ['jump', her, '', 'Her gün zıplarsın.'], ['like', ' cookies', 'cookies', 'Kurabiye seversin.']],
    We: [['run', her, '', 'Her gün koşarız.'], ['read', her, '', 'Her gün kitap okuruz.'], ['eat', ' bread' + her, 'bread', 'Her gün ekmek yeriz.'], ['want', ' soup', 'soup', 'Çorba istiyoruz.']],
    They: [['like', ' grapes', 'grapes', 'Onlar üzüm sever.'], ['want', ' bananas', 'bananas', 'Onlar muz istiyor.'], ['jump', her, '', 'Onlar her gün zıplar.'], ['run', her, '', 'Onlar her gün koşar.']],
    He: [['like', ' corn', 'corn', 'O mısır sever.'], ['want', ' cake', 'cake', 'O pasta istiyor.'], ['eat', ' salad' + her, 'salad', 'O her gün salata yer.']],
    She: [['read', her, '', 'O her gün kitap okur.'], ['run', her, '', 'O her gün koşar.'], ['like', ' oranges', 'oranges', 'O portakal sever.'], ['want', ' honey', 'honey', 'O bal istiyor.']],
    It: [['jump', her, '', 'O her gün zıplar.'], ['want', ' cheese', 'cheese', 'O peynir istiyor.'], ['eat', ' meat' + her, 'meat', 'O her gün et yer.']],
    Ad: [['run', her, '', '{} her gün koşar.'], ['jump', her, '', '{} her gün zıplar.'], ['read', her, '', '{} her gün kitap okur.'], ['like', ' pears', 'pears', '{} armut sever.'], ['want', ' apples', 'apples', '{} elma istiyor.']]
  };
  /* ---------- 2. etap: asked (Efe never asks about himself) and with not: [verb, the food, Turkish] ---------- */
  const SORULAN = {
    You: [['like', 'apples', 'Elma sever misin?'], ['want', 'cake', 'Pasta ister misin?'], ['eat', 'carrots', 'Havuç yer misin?']],
    They: [['want', 'soup', 'Çorba istiyorlar mı?'], ['like', 'bananas', 'Muz severler mi?'], ['eat', 'rice', 'Pilav yerler mi?']],
    He: [['like', 'cookies', 'O kurabiye sever mi?'], ['want', 'bread', 'O ekmek istiyor mu?']], She: [['like', 'cherries', 'O kiraz sever mi?'], ['want', 'honey', 'O bal istiyor mu?']],
    It: [['like', 'cheese', 'O peynir sever mi?'], ['want', 'meat', 'O et istiyor mu?']], Ad: [['like', 'oranges', '{} portakal sever mi?'], ['eat', 'eggs', '{} yumurta yer mi?']]
  };
  const DEGIL = {
    I: [['like', 'onions', 'Soğan sevmem.'], ['want', 'corn', 'Mısır istemiyorum.'], ['eat', 'lemons', 'Limon yemem.']], We: [['eat', 'mushrooms', 'Mantar yemeyiz.'], ['like', 'lemons', 'Limon sevmeyiz.'], ['want', 'salad', 'Salata istemiyoruz.']],
    He: [['like', 'tomatoes', 'O domates sevmez.'], ['eat', 'onions', 'O soğan yemez.']], She: [['want', 'potatoes', 'O patates istemiyor.'], ['like', 'mushrooms', 'O mantar sevmez.']],
    It: [['eat', 'carrots', 'O havuç yemez.'], ['like', 'lemons', 'O limon sevmez.']], Ad: [['like', 'onions', '{} soğan sevmez.'], ['want', 'pears', '{} armut istemiyor.']]
  };
  // the people of a play: nobody is "you", "she" and the name at once; a verb that is played is played by one in front
  function kisiler() {
    const [sen, obur] = mix(KIZ), [o, ad] = mix([obur, 'nehir']);
    return { I: ['efe'], You: [sen], We: ['efe', obur], They: mix([['emir', 'nehir'], ['ela', 'zeynep']])[0], He: ['emir'], She: [o], It: ['pamuk'], Ad: [ad] };
  }
  const oynar = (f, kim) => !HAREKET.includes(f) || (kim[0] === 'pamuk' ? f === 'jump' : !kim.some(arkada));
  const ardArda = (l, n = 2) => l.every((t, i) => i < n || l.slice(i - n, i).some(x => x !== t));
  const OZNE = ['I', 'You', 'We', 'They', 'He', 'She', 'It', 'Ad'];
  function sec1() {
    const P = kisiler(), yer = uyan(() => mix([0, 1, 2, 0, 1, 2, 0, 1]), ardArda);
    const l = uyan(() => OZNE.map(o => ({ o, kim: P[o], s: mix(EK[o].filter(x => oynar(x[0], P[o])))[0] })), l => { const n = {}; l.forEach(q => { n[q.s[0]] = (n[q.s[0]] || 0) + 1; }); return Object.keys(n).length >= 5 && Object.values(n).every(x => x < 3); });
    return uyan(() => mix(l), x => ardArda(x.map(q => tekil(q.o))) && x.every((q, i) => !i || q.s[0] !== x[i - 1].s[0])).map(({ o, kim, s: [f, son, esya, tr] }, i) => {
      const ad = o === 'Ad' ? AD[kim[0]] : o, tek = tekil(o), dogru = tek ? f + 's' : f, siklar = mix([tek ? f : f + 's', ing(f)]); siklar.splice(yer[i], 0, dogru);
      return { kayit: 'ek-' + o.toLowerCase(), tur: 'duz', o, kim, f, esya, on: ad + ' ', son: son + '.', dogru, siklar, tr: tr.replace('{}', ad) };
    });
  }
  function sec2() {
    const P = kisiler(), degil = new Set(['I', 'We', ...mix(['He', 'She', 'It', 'Ad']).slice(0, 2)]);
    const l = uyan(() => OZNE.map(o => ({ o, kim: P[o], s: mix((degil.has(o) ? DEGIL : SORULAN)[o])[0] })), l => new Set(l.map(q => q.s[1])).size === 8);
    return uyan(() => mix(l), x => ardArda(x.map(q => tekil(q.o))) && ardArda(x.map(q => degil.has(q.o)))).map(({ o, kim, s: [f, esya, tr] }) => {
      const ad = o === 'Ad' ? AD[kim[0]] : o, sor = !degil.has(o), buyuk = w => sor ? w[0].toUpperCase() + w.slice(1) : w, siklar = ['do', 'does', be(o)].map(buyuk);
      return { kayit: 'do-' + o.toLowerCase(), tur: sor ? 'soru' : 'degil', o, kim, f, esya, on: sor ? '' : ad + ' ', son: sor ? ' ' + (o === 'Ad' ? ad : o.toLowerCase()) + ' ' + f + ' ' + esya + '?' : ' not ' + f + ' ' + esya + '.', dogru: siklar[tekil(o) ? 1 : 0], siklar, tr: tr.replace('{}', ad) };
    });
  }

  /* ---------- the tanıtım: a button → its steps. ek: the letters that are the rule; the one before it is where they come from ---------- */
  const ek = t => t.replace(/\*(.+?)\*/g, '<b class="yp-ek">$1</b>'), duz = t => t.replace(/<[^>]+>|\*/g, '');
  const TANIT = [{
    like: [['They', ['emir', 'nehir'], 'like', 'duz', 'apples', 'They like apples.', 'Onlar elma sever.'], ['Nehir', ['nehir'], 'like', 'duz', 'apples', 'Nehir like*s* apples.', 'Nehir elma sever.']],
    read: [['We', ['efe', 'ela'], 'read', 'duz', '', 'We read every day.', 'Her gün kitap okuruz.'], ['She', ['zeynep'], 'read', 'duz', '', 'She read*s* every day.', 'O her gün kitap okur.']],
    jump: [['I', ['efe'], 'jump', 'duz', '', 'I jump every day.', 'Her gün zıplarım.'], ['It', ['pamuk'], 'jump', 'duz', '', 'It jump*s* every day.', 'O her gün zıplar.']]
  }, {
    'Do …?': [['They', ['ela', 'zeynep'], 'like', 'duz', 'bananas', 'They like bananas.', 'Onlar muz sever.'], ['They', ['ela', 'zeynep'], 'like', 'soru', 'bananas', '*Do* they like bananas?', 'Onlar muz sever mi?']],
    'Does …?': [['She', ['zeynep'], 'like', 'duz', 'cake', 'She like*s* cake.', 'O pasta sever.'], ['She', ['zeynep'], 'like', 'soru', 'cake', 'Doe*s* she like cake?', 'O pasta sever mi?']],
    'do not': [['We', ['efe', 'ela'], 'eat', 'duz', 'lemons', 'We eat lemons.', 'Limon yeriz.'], ['We', ['efe', 'ela'], 'eat', 'degil', 'lemons', 'We *do* not eat lemons.', 'Limon yemeyiz.']],
    'does not': [['He', ['emir'], 'want', 'duz', 'soup', 'He want*s* soup.', 'O çorba istiyor.'], ['He', ['emir'], 'want', 'degil', 'soup', 'He doe*s* not want soup.', 'O çorba istemiyor.']]
  }];

  /* ---------- the Kural Kartları ---------- */
  const KART = [{
    soyle: 'He, she, it ya da tek bir isim varsa fiilin sonuna s ekleriz. I, you, we, they varsa fiil olduğu gibi kalır.',
    html: '<b lang="en">He, she, it</b> ya da tek bir isim varsa fiilin sonuna <b>-s</b> ekleriz. <b lang="en">I, you, we, they</b> varsa fiil olduğu gibi kalır.',
    ornek: [[['efe-read'], 'I read every day.'], [['ela-run', 'zeynep-run'], 'They run every day.'], [['zeynep-read'], 'She read*s* every day.'], [['pamuk-jump'], 'It jump*s* every day.']]
  }, {
    soyle: 'Soru sorarken ve olumsuz cümlede I, you, we, they ile do; he, she, it ve tek bir isimle does kullanırız. Fiil s almaz, s does kelimesine geçer.',
    html: 'Soruda ve olumsuz cümlede <b lang="en">I, you, we, they</b> ile <b lang="en">do</b>; <b lang="en">he, she, it</b> ve tek bir isimle <b lang="en">does</b> kullanırız. Fiil <b>-s</b> almaz.',
    ornek: [[['ela-evet'], '*Do* you like apples?'], [['pamuk-duz'], '*Does* it like cheese?'], [['efe-hayir'], 'I *do* not eat lemons.'], [['zeynep-hayir'], 'She *does* not like onions.']]
  }];

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const iki = (c.kelimeler || []).some(k => k[0] === 'does'), asama = c.asama === 2 ? 2 : 1, kart = KART[+iki], tanit = TANIT[+iki], TUR = asama === 2 ? (iki ? sec2() : sec1()) : [], sozler = asama === 1 ? Object.keys(tanit) : TUR[0].siklar, N = asama === 1 ? sozler.length : TUR.length;
    const { kutu } = englishSahne, { golge: G0 } = englishKarakter, img = s => '<img src="' + s + '" alt="" draggable="false">';
    c.stage.innerHTML = '<div data-malzeme="ahsap" data-hareket="canli" class="ev yk yp yeni-gorunus asama-' + asama + (asama === 2 ? ' kartta' : '') + (iki ? ' aksam' : '') + '" lang="tr"><div class="ev-sahne" data-bekle><div class="ev-oda"></div>' +
      KIM.map(k => '<i class="yp-isik" data-k="' + k + '" aria-hidden="true"></i><canvas class="yp-golge" data-golge="' + k + '" width="160" height="160" aria-hidden="true"></canvas><i class="yp-temas kr-temas" data-k="' + k + '" aria-hidden="true"><b></b><b></b></i>').join('') +
      KIM.map(k => '<div class="yp-kisi" data-k="' + k + '" data-figur="' + k + '"' + (k === 'pamuk' ? '' : ' data-insan') + '><div class="yp-nefes">' + img(resim(k, 'duz').src) + '</div></div>').join('') +
      '<i class="yp-hava" aria-hidden="true"></i><i class="yp-gunes" aria-hidden="true"></i>' + englishSahne.bitki(y => E + 'evde/evde-on-' + y + V) + KIM.map(k => '<div class="yp-su" data-k="' + k + '" data-esya aria-hidden="true"><i></i><img alt="" draggable="false"><svg viewBox="0 0 100 100"><path d="M17 17L83 83"/><path d="M17 17L83 83"/></svg></div>').join('') + '<canvas class="yp-efekt" aria-hidden="true"></canvas></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1"></h2>' + (asama === 1 ? '<p>Bir düğmeye dokun, Efe’yi dinle.</p>' : '') + '</div>' +
      '<button type="button" class="yp-balon" aria-live="polite" hidden><span lang="en"></span><small></small></button>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + sozler.map(s => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + s + '">' + s + '</button>').join('') + '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div>' +
      (asama === 2 ? '<div class="yk-kart"><div><p class="yk-kart-bas">📐 Kural Kartı</p><div class="yk-kural"><p>' + kart.html + '</p><button type="button" class="ub-dugme yk-dinle" aria-label="Kuralı dinle">' + HOPARLOR + '</button></div>' +
        '<div class="yk-ornekler">' + kart.ornek.map(([p, t], i) => '<button type="button" class="yk-ornek" data-o="' + i + '" lang="en"><span class="yk-resim" aria-hidden="true">' + p.map(x => img(resim(...x.split('-')).src)).join('') + '</span><span>' + ek(t) + '</span></button>').join('') +
        '</div><p class="yp-yonerge">Sorularda boşluğa gelen sözü seç.</p><button type="button" class="rk-ileri yk-basla">Başla ▶</button></div></div>' : '') + '</div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
    $('#eng1-prompt').textContent = c.baslik;
    const bul = s => Object.fromEntries($$(s).map(e => [e.dataset.k || e.dataset.golge, e]));
    const sahne = $('.ev-sahne'), oda = $('.ev-oda'), alt = $('.ev-alt'), balon = $('.yp-balon'), yazi = $('.yp-balon span'), altYazi = $('.yp-balon small'), dugme = $$('.ev-dugme'), ileri = $('.ev-alt .rk-ileri'), efekt = $('.yp-efekt');
    const kisi = bul('.yp-kisi'), su = bul('.yp-su'), golge = bul('.yp-golge'), temas = bul('.yp-temas'), isik = bul('.yp-isik'), bar = englishUstBar.kur(root, N), birak = englishEfekt.kimlik(root);
    bar.biten(0);
    const RESIM = {}; for (const k of KIM) for (const p of POZLAR(k)) (RESIM[k + '-' + p] = new Image()).src = resim(k, p).src;      // every pose is in before it is needed

    /* ---------- the garden ---------- */
    let geo = null, tur = '', arka = null, zemin = {}, enBoy = 24;
    // one figure in its pose: the soles and the size stay where they are whichever drawing it is
    function koy(k) {
      if (!geo) return;
      const { M, s, ox, oy } = geo, [x, y, q0] = M[k], p = kisi[k].dataset.poz || 'duz', r = resim(k, p), q = q0 * BOY[k] * s * r.olcek, yeri = [ox + x * s - r.w * r.x * q, oy + y * s - r.h * r.ayak * q, r.w * q, r.h * q];
      kutu(kisi[k], ...yeri); kutu(golge[k], ...yeri); kisi[k].style.setProperty('--ayak', r.ayak * 100 + '%');
      G0.kur(golge[k], 'sol', [r.x, r.ayak]); golge[k].style.filter = 'blur(' + (460 * q * .017).toFixed(1) + 'px)';
      const i = RESIM[k + '-' + p], ciz = () => { if (live.on && kisi[k].dataset.poz === p && i.naturalWidth) G0.ciz(golge[k], i, zemin[k]); };
      if (i.complete) ciz(); else i.addEventListener('load', ciz, { once: true });
    }
    function poz(k, p) { if (kisi[k].dataset.poz === p) return; kisi[k].dataset.poz = p; kisi[k].querySelector('img').src = resim(k, p).src; koy(k); }
    function dugmeleriDiz(W, H) {
      // the widest words this game puts on them: nothing changes its size between two questions
      const x = document.createElement('canvas').getContext('2d'); x.font = '700 100px ' + getComputedStyle(dugme[0]).fontFamily; const en = t => x.measureText(t).width / 100;
      const l = asama === 1 ? sozler.map(en) : Array(3).fill(Math.max(...TUR.flatMap(q => q.siklar).map(en)));
      const d = englishSahne.altOlcu(l, { W, H, kimlik: true, tv: document.documentElement.classList.contains('tv'), ...(l.length === 3 ? { satir: [3] } : {}) });
      for (const [k, v] of Object.entries({ '--ev-bh': d.bh + 'px', '--ev-gap': d.araY + 'px ' + d.ara + 'px', '--yp-yazi': d.px.toFixed(1) + 'px', '--yp-pay': (d.pay - 4) / 2 + 'px', '--yp-en': Math.ceil(d.gen) + 2 + 'px', '--yp-dug': asama === 2 ? Math.ceil((d.gen - 2 * d.ara) / 3) + 'px' : 'auto' })) root.style.setProperty(k, v);
      return alt.offsetHeight;
    }
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, alcak = H < 480, M = YER[dik ? 'dik' : 'yatay'], ub = $('.ub').offsetTop + 42;
      root.classList.toggle('alcak', alcak); root.classList.toggle('dik', dik);
      const d = englishSahne.dugmeler(root, { W, H }), G = d ? d.G : dugmeleriDiz(W, H);
      enBoy = alcak ? 19 : dik ? Math.max(23, Math.min(W * .066, 42)) : Math.max(28, Math.min(W * .03, 46)); balon.style.setProperty('--yazi', enBoy + 'px');
      const bw = alcak ? (asama === 1 ? Math.min(W / 2 - 136, 330) : (W - $('.ub-sayac').offsetWidth) / 2 - 70) : Math.min(W - 20, dik ? 620 : Math.max(620, W * .5)), bx = alcak ? (asama === 1 ? 12 : 62) : (W - bw) / 2, by = alcak ? 7 : ub + 10;
      Object.assign(balon.style, { left: bx + 'px', top: by + 'px', width: bw + (alcak && asama === 1 ? 50 : 0) + 'px' });
      const bh = alcak ? 60 : enBoy * 1.15 * (dik ? 2 : 1) + enBoy * .82 + 22, tavan = alcak ? 66 : by + bh + 16;      // the longest sentence takes two lines upright
      if (tur !== M.ad) { tur = M.ad; oda.style.backgroundImage = 'url("' + E + 'kimde/bahce-' + tur + V + '")'; }
      geo = { W, H, M, G, ...englishSahne.yer(M, W, H, G, alcak ? 66 : tavan) };
      // the bubble over Emir's head comes out under the speech box, the feet over the buttons
      const su_ = Math.max(M.su * geo.s, alcak ? 50 : dik ? 54 : 62), tepe = geo.oy + (M.emir[1] - 460 * M.emir[2] * BOY.emir) * geo.s - su_ * 1.08, yerAlti = H - G - 10 - (geo.oy + (M.pamuk[1] + 6) * geo.s);
      geo.oy = Math.min(0, Math.max(H - geo.sh, geo.oy + Math.max(0, Math.min(tavan - tepe, yerAlti)) + Math.min(0, yerAlti)));
      const { s, ox, oy, sw, sh } = geo;
      kutu(oda, ox, oy, sw, sh); englishSahne.isaret(sahne, M, geo); sahne.classList.toggle('yatay', !dik);
      // leaves near the eye, in the two lower corners
      const gw = dik ? W * .36 : Math.min(W * .22, H * .36), gh = gw * 560 / 820, gy = H + gh * .12; kutu($('.ev-on.sol'), -gw * .3, gy - gh, gw, gh); kutu($('.ev-on.sag'), W - gw * .7, gy - gh, gw, gh);
      if (arka?.ad === M.ad) for (const k of KIM) { zemin[k] = G0.zemin(arka, M[k][0], M[k][1]); G0.temas(temas[k], zemin[k]); }
      for (const k of KIM) {
        const [x, y, q0] = M[k], boy = (k === 'pamuk' ? 600 : 460) * q0 * BOY[k] * s, cx = ox + x * s, cy = oy + y * s, gen = k === 'pamuk' ? .9 : .46;
        koy(k); kutu(temas[k], cx - gen / 2 * boy, cy - .034 * boy, gen * boy, .05 * boy); kutu(isik[k], cx - .55 * boy, cy - .11 * boy, 1.1 * boy, .2 * boy);
        kutu(su[k], Math.max(4, Math.min(W - su_ - 4, cx - su_ * (dik && k === 'zeynep' ? .3 : .5))), cy - boy * (k === 'zeynep' ? 1.03 : 1) - su_ * 1.05, su_, su_);
      }
      balon.style.setProperty('--uc', Math.max(26, Math.min(bw - 44, ox + M.efe[0] * s - bx)) + 'px'); sigdir();
      if (efekt.width !== W || efekt.height !== H) { efekt.width = W; efekt.height = H; }
    }
    // the sentence as large as its lines let it be: two on a phone, one on a wide screen
    function sigdir() {
      if (balon.hidden) return;
      const sat = root.matches('.dik, .alcak') ? 2 : 1; let b = enBoy; yazi.style.fontSize = '';
      while (b > 15 && (yazi.offsetHeight > b * 1.15 * sat + 3 || yazi.scrollWidth > yazi.clientWidth + 1)) yazi.style.fontSize = (b -= 1) + 'px';
    }
    const arkaYukle = ad => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => { if (live.on && i.naturalWidth) { i.ad = ad; arka = i; yerlestir(); } r(); }; i.src = E + 'kimde/bahce-' + ad + V; });
    const ro = new ResizeObserver(() => { yerlestir(); if (arka && arka.ad !== tur) arkaYukle(tur); });
    function stop() { if (!live.on) return; live.on = false; sus(); birak(); englishEfekt.temizle(efekt); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- who is spoken of, what they do ---------- */
    const efeBakar = (kim, soru) => !kim.some(arkada) ? (soru ? 'soru' : 'onsag') : !kim.includes('nehir') ? 'geri' : kim.includes('emir') ? 'gerisag' : 'arkasag';
    // one who is spoken of: a verb that is played is played; else its food is in the bubble
    const pozu = (k, q, bitti) => HAREKET.includes(q.f) ? (arkada(k) ? 'duz' : q.f) : k === 'pamuk' || arkada(k) ? (bitti && q.tur !== 'degil' ? 'sevin' : 'duz') : q.tur === 'degil' ? 'hayir' : q.tur === 'soru' && !bitti ? 'don' : k === 'efe' && q.o === 'I' ? 'ben' : q.o === 'You' && !bitti ? 'don' : 'evet';
    function goster(q, bitti = false) {
      root.classList.toggle('odakli', !!q);
      for (const k of KIM) {
        const on = !!q?.kim.includes(k); for (const e of [kisi[k], isik[k]]) e.classList.toggle('on', on);
        const p = !q ? 'duz' : on ? pozu(k, q, bitti) : k === 'efe' ? efeBakar(q.kim, q.tur === 'soru') : 'duz'; poz(k, p); kisi[k].dataset.hareket = on && HAREKET.includes(p) ? p : '';
        const var_ = on && !!q.esya; if (var_ && su[k].dataset.ne !== q.esya) { su[k].dataset.ne = q.esya; su[k].querySelector('img').src = E + ESYA[q.esya] + V; }
        su[k].classList.toggle('var', var_); su[k].classList.toggle('degil', var_ && q.tur === 'degil');
      }
    }
    const hopla = e => e.animate([{ transform: 'none' }, { transform: 'translateY(-4%)', offset: .45 }, { transform: 'none' }], { duration: 480, easing: 'ease-in-out' });

    /* ---------- Efe's words ---------- */
    let soylenen = '';
    const yaz = (html, tr = '', sinif = '') => { const yeni = balon.hidden; balon.hidden = false; balon.className = 'yp-balon ' + sinif; yazi.innerHTML = html; altYazi.textContent = tr; sigdir(); if (yeni) balon.animate([{ scale: .85, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.3,.7,.4,1.4)' }); };
    balon.onclick = () => { if (soylenen) { cue('tap'); sus(); say(soylenen); } };
    // the letters of the rule leave the place they had and fly to their new one
    function ucur(once) {
      const yeni = yazi.querySelector('.yp-ek'); if (!yeni) return;
      const r = yeni.getBoundingClientRect();
      if (!once) { yeni.animate([{ scale: 0 }, { scale: 1.5, offset: .6 }, { scale: 1 }], { duration: 560, easing: 'ease-out' }); return; }
      const x = once.left - r.left, y = once.top - r.top;
      yeni.animate([{ transform: 'translate(' + x + 'px,' + y + 'px) scale(1.3)' }, { transform: 'translate(' + x / 2 + 'px,' + (y / 2 - r.height * .9) + 'px) scale(1.7)', offset: .5 }, { transform: 'none' }], { duration: 1000, easing: 'ease-in-out' });
    }

    englishSahne.YAZI().then(() => live.on && yerlestir());
    const dikMi = () => root.clientWidth / root.clientHeight < 1.15; for (const k of KIM) kisi[k].dataset.poz = 'duz';
    englishSahne.hazir(sahne, [arkaYukle(dikMi() ? 'dik' : 'yatay'), englishSahne.YAZI(), ...KIM.map(k => RESIM[k + '-duz'].decode())]);

    if (asama === 1) {
      const denendi = new Set(); let no = 0;
      const bas = s => {
        const bu = ++no, adimlar = tanit[s]; sus(); dugme.forEach(b => b.classList.toggle('secili', b.dataset.k === s));
        adimlar.forEach(([o, kim, f, tur, esya, t, tr], i) => later(() => {
          if (bu !== no) return;
          const eski = i && iki ? yazi.querySelector('.yp-ek')?.getBoundingClientRect() : null;
          goster({ o, kim, f, tur, esya }, true); soylenen = duz(t); yaz(ek(t), tr); if (i) { ucur(eski); cue('whoosh', { gain: .3 }); } later(() => { if (bu === no) say(soylenen); }, i && eski ? 700 : 80);
        }, 120 + i * 3100));
        later(() => {
          if (bu !== no) return;
          dugme.forEach(b => { b.classList.remove('secili'); if (b.dataset.k === s) b.classList.add('denendi'); }); denendi.add(s); bar.biten(denendi.size);
          if (denendi.size === N && !$('.ub-atla').classList.contains('git')) { englishUstBar.gec(root); cue('star'); }
        }, 120 + 3100 + (iki ? 3600 : 2900));
      };
      englishSahne.basma(Object.fromEntries(dugme.map(b => [b.dataset.k, b])), bas);
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      ro.observe(root); yerlestir(); englishUstBar.ucur(root);
      return stop;
    }

    /* ---------- the questions ---------- */
    let soru = -1, yanlis = 0, kilit = true, bitmis = '';
    const q = () => TUR[soru], ac = () => { kilit = false; root.dataset.soru = q().dogru; };
    const sor = () => yaz(q().on + '<i class="yp-bos" aria-label="boşluk"></i>' + q().son);
    function sonraki() {
      soru++; yanlis = 0; bitmis = soylenen = ''; root.classList.remove('kilitli'); bar.soru(soru);
      dugme.forEach((b, i) => { b.classList.remove('dogru', 'yanlis', 'ipucu'); b.textContent = b.dataset.k = q().siklar[i]; });
      goster(q()); sor(); cue('hop', { gain: .25 }); later(ac, 600);
    }
    $('.ub-dinle').onclick = () => { if (root.classList.contains('kartta')) return; cue('tap'); if (bitmis) { sus(); say(bitmis); } else if (!kilit) soyleTr(YONERGE.soyle); };
    // the one row of the rule that was missed
    function kurali(i) {
      const Q = q(), tek = tekil(Q.o), ozne = Q.o === 'Ad' ? AD[Q.kim[0]] + ' = ' + 'she' : tek ? 'he, she, it' : 'I, you, we, they', ok = ' <i>→</i> ', s = Q.siklar[i].toLowerCase();
      if (!iki) return s === ing(Q.f) ? '<b>-ing</b>' + ok + 'am / is / are ister' : ozne + ok + (tek ? 'fiil + <b>-s</b>' : 'fiil olduğu gibi');
      return ['am', 'is', 'are'].includes(s) ? 'Fiil var: <b>' + Q.f + '</b>' + ok + 'do ya da does' : ozne + ok + '<b>' + (tek ? 'does' : 'do') + '</b>';
    }
    function bas(i) {
      if (kilit) return;
      const Q = q(), b = dugme[i], dogru = Q.siklar[i] === Q.dogru; kilit = true; delete root.dataset.soru; sus(); root.classList.add('kilitli');
      if (yanlis === 0) c.sonuc?.(Q.kayit, dogru);
      if (dogru) {
        dugme.forEach(x => x.classList.remove('ipucu', 'yanlis')); b.classList.add('dogru'); cue('correct');
        bitmis = soylenen = Q.on + Q.dogru + Q.son; yaz(Q.on + '<b class="yp-yer">' + (tekil(Q.o) ? Q.dogru.slice(0, -1) + '<b class="yp-ek">s</b>' : Q.dogru) + '</b>' + Q.son, Q.tr); goster(Q, true);
        for (const k of Q.kim) { if (!HAREKET.includes(Q.f) && Q.tur !== 'degil') hopla(kisi[k]); if (Q.esya) su[k].animate([{ scale: 1 }, { scale: 1.2, offset: .4 }, { scale: 1 }], { duration: 520, easing: 'ease-in-out' }); }
        // the next one once the sentence was said: 3 s at least, 6 at most
        const bu = soru; let soylendi = false, sure = false; const gec = () => { if (soylendi && sure && bu === soru) { sure = false; soru === N - 1 ? bitir() : sonraki(); } };
        later(() => Promise.resolve(say(bitmis)).catch(() => {}).then(() => later(() => { soylendi = true; gec(); }, 500)), 500);
        later(() => { sure = true; gec(); }, 3000); later(() => { soylendi = true; gec(); }, 6000);
        return;
      }
      cue('wrong'); yanlis++; b.classList.add('yanlis'); yaz(kurali(i), '', 'kural');
      later(() => { b.classList.remove('yanlis'); root.classList.remove('kilitli'); if (yanlis >= 2) dugme[Q.siklar.indexOf(Q.dogru)].classList.add('ipucu'); sor(); later(ac, 300); }, 2600);
    }
    function bitir() {
      bitmis = soylenen = ''; root.classList.remove('kilitli'); root.classList.add('bitti'); bar.biten(N); balon.hidden = true; goster(null);
      cue('island', { gain: .7 }); englishEfekt.oynat(efekt, 'kutlama', root.clientWidth / 2, root.clientHeight * .3);
      for (const k of KIM) { poz(k, 'sevin'); later(() => hopla(kisi[k]), KIM.indexOf(k) * 130); }
      ileri.hidden = false; ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishSahne.basma(Object.fromEntries(dugme.map((b, i) => [i, b])), i => bas(+i));
    $('.yk-dinle').onclick = () => soyleTr(kart.soyle);
    for (const b of $$('.yk-ornek')) b.onclick = () => { cue('tap'); sus(); say(duz(kart.ornek[+b.dataset.o][1])); };
    $('.yk-basla').onclick = () => { sus(); cue('start'); root.classList.remove('kartta'); yerlestir(); later(sonraki, 300); };
    ro.observe(root); yerlestir();
    return stop;
  }

  const rozet = g => { const iki = (g?.kelimeler || []).some(k => k[0] === 'does'); return '<span class="en-renk yp-rozet' + (iki ? ' aksam' : '') + '"><img src="' + resim(iki ? 'efe' : 'zeynep', iki ? 'soru' : 'read').src + '" alt="" draggable="false"></span>'; };
  return { oyna, rozet, sec1, sec2 };      // sec1, sec2: the trial looks at many plays
})();
englishOyunlar.motor('yapar', englishYapar);
