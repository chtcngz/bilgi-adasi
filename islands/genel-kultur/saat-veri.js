// Genel Kültür Koyu · Saat: the Turkish words for the time and the stations of its two islands, Analog Saat and
// Dijital Saat. No DOM here: the game (game.js) and the admin page both load it.
//
// A time is minutes from midnight (0 … 1439), written 'H:MM' in the data ('3:45', '15:30').
// A station: { id, ad, simge, adim (the minute step the hands snap to), kume (the minutes its wrong options may
// use, so a station never offers words the child has not learned yet), ders (its lesson cards), sorular }.
// Its questions, by t:
//   el     tap the hand: el 'akrep' | 'yelkovan'
//   oku    an analog clock; choose its time in words
//   kur    set the hands to the time in words (kaynak 'dijital': shown on a digital clock; m: a story instead)
//   dk     an analog clock; the minutes since the hour (yon 'gecti') or to the next hour (yon 'kaldi')
//   doku   a digital clock; choose its time in words (v: 1, with the part of the day: 24-hour times)
//   dsec   an analog clock (v: 1, the time in words with the part of the day); choose the digital clock
//   asec   a digital clock; choose the analog clock
//   dkur   type the time on a digital clock, from an analog clock (kaynak 'analog') or words ('soz'); with v: 1 the
//          part of the day is told and the 24-hour time must be typed, else 3:40 and 15:40 are both right
//   kacta  a story (m) and a clock (d: 1 digital); choose the answer to "saat kaçta?" (geçe / kala)
//   bilgi  a question of its own: s, a (four options, the first right), b; saatler / dijitaller: clocks shown with it
// y: 1 shows the minutes' ring around the clock while the question is asked (help that fades out in a station).
// Question ids are the station id and the position (tam:0): children's progress is saved against them, so
// questions are only ever appended to the end of a station.
const saatVeri = (() => {
  /* ---------- Numbers and their suffixes ---------- */
  const BIRLER = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'];
  const ONLAR = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli'];
  const sayi = n => n < 10 ? BIRLER[n] : ONLAR[Math.floor(n / 10)] + (n % 10 ? ' ' + BIRLER[n % 10] : '');
  // after a number, by its last word: the accusative (üçü), the dative (üçe), the locative (üçte) and the genitive (üçün)
  const EKLER = {
    sıfır: ['ı', 'a', 'da', 'ın'], bir: ['i', 'e', 'de', 'in'], iki: ['yi', 'ye', 'de', 'nin'], üç: ['ü', 'e', 'te', 'ün'], dört: ['ü', 'e', 'te', 'ün'],
    beş: ['i', 'e', 'te', 'in'], altı: ['yı', 'ya', 'da', 'nın'], yedi: ['yi', 'ye', 'de', 'nin'], sekiz: ['i', 'e', 'de', 'in'], dokuz: ['u', 'a', 'da', 'un'],
    on: ['u', 'a', 'da', 'un'], yirmi: ['yi', 'ye', 'de', 'nin'], otuz: ['u', 'a', 'da', 'un'], kırk: ['ı', 'a', 'ta', 'ın'], elli: ['yi', 'ye', 'de', 'nin']
  };
  // k: 0 accusative, 1 dative, 2 locative, 3 genitive, 4 ablative (the locative + n: üçten)
  const ekOf = (n, k) => k === 4 ? EKLER[sayi(n).split(' ').pop()][2] + 'n' : EKLER[sayi(n).split(' ').pop()][k];
  // the word with its suffix (dört softens before a vowel: dördü, dörde)
  const ekli = (n, k) => {
    const w = sayi(n), e = ekOf(n, k);
    return (/dört$/.test(w) && /^[aeıioöuü]/.test(e) ? w.slice(0, -1) + 'd' : w) + e;
  };
  // a figure with its suffix: 3’ü, 6’ya, 9’da, 4’ün, 15’ten
  const rakam = (n, k) => n + '’' + ekOf(n, k);
  const buyuk = text => text.charAt(0).toLocaleUpperCase('tr') + text.slice(1);

  /* ---------- Times ---------- */
  const zaman = text => { const [h, m] = String(text).split(':').map(Number); return h * 60 + m; };
  const mod = (x, n) => ((x % n) + n) % n;
  const saatOf = t => Math.floor(mod(t, 1440) / 60), dakikaOf = t => mod(t, 60);
  const saat12 = h => mod(h, 12) || 12;
  const dakikaSoz = m => m === 15 ? 'çeyrek' : sayi(m);
  // "üçü çeyrek geçiyor", "dörde çeyrek var", "üç buçuk": the time as it is said, without "Saat"
  function soz(t) {
    const h = saatOf(t), m = dakikaOf(t), H = saat12(h), N = saat12(h + 1);
    if (!m) return sayi(H);
    if (m === 30) return sayi(H) + ' buçuk';
    if (m < 30) return ekli(H, 0) + ' ' + dakikaSoz(m) + ' geçiyor';
    return ekli(N, 1) + ' ' + dakikaSoz(60 - m) + ' var';
  }
  const kac = t => 'Saat ' + soz(t);
  // the answer to "Saat kaçta?": saat üçte, üç buçukta, üçü çeyrek geçe, dörde çeyrek kala
  function kacta(t) {
    const h = saatOf(t), m = dakikaOf(t), H = saat12(h), N = saat12(h + 1);
    if (!m) return 'Saat ' + ekli(H, 2);
    if (m === 30) return 'Saat ' + sayi(H) + ' buçukta';
    if (m < 30) return 'Saat ' + ekli(H, 0) + ' ' + dakikaSoz(m) + ' geçe';
    return 'Saat ' + ekli(N, 1) + ' ' + dakikaSoz(60 - m) + ' kala';
  }
  // the part of the day
  function vakit(t) {
    const h = saatOf(t);
    if (mod(t, 1440) === 0) return 'gece yarısı';
    return h < 6 ? 'gece' : h < 12 ? 'sabah' : h < 13 ? 'öğlen' : h < 18 ? 'öğleden sonra' : h < 22 ? 'akşam' : 'gece';
  }
  const vakitli = t => buyuk(vakit(t)) + ' saat ' + soz(t);
  const iki = n => String(n).padStart(2, '0');
  const dijital = t => iki(saatOf(t)) + ':' + iki(dakikaOf(t));
  // a 12-hour time on a digital clock: 00:30 is shown as 12:30
  const dijital12 = t => { const x = mod(t, 720); return dijital(x < 60 ? x + 720 : x); };
  // how a 24-hour time is read: "on dokuz kırk beş", "sekiz sıfır beş"
  const dijitalSoz = t => { const m = dakikaOf(t); return sayi(saatOf(t)) + (m ? ' ' + (m < 10 ? 'sıfır ' : '') + sayi(m) : ''); };
  // where the minute hand points: "4’te", "3’ü 2 çizgi geçmiş"
  function yelkovanYeri(m) {
    const n = Math.floor(m / 5), r = m % 5, sayiAdi = n || 12;
    if (!r) return rakam(sayiAdi, 2);
    return rakam(sayiAdi, 0) + ' ' + r + ' çizgi geçmiş';
  }

  /* ---------- Wrong options ---------- */
  const KUME = {
    tam: [0], bucuk: [0, 30], ceyrek: [0, 15, 30], var: [0, 15, 30, 45],
    bes: [0, 5, 10, 15, 20, 25, 30], besVar: Array.from({ length: 12 }, (_, i) => i * 5), hepsi: Array.from({ length: 60 }, (_, i) => i)
  };
  const shuffle = list => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
  // Times a child could take the clock for: the mistakes children make most, in that order.
  // gun: 24-hour times; ters: the child turns words into a 24-hour time (akşam sekiz → 18:00, not 20:00), else the
  // other way (20:00 → akşam on)
  function yakinlar(t, gun, ters) {
    const h = saatOf(t), m = dakikaOf(t), at = (H, M) => H * 60 + M;
    const list = [];
    if (m > 30) list.push(at(h - 1, m), at(h + 1, 60 - m), at(h + 1, m), at(h, 60 - m));
    else list.push(at(h + 1, m), at(h - 1, 60 - m), at(h - 1, m), at(h, 60 - m));
    if (gun) {
      if (h >= 13 && h <= 21) list.unshift(ters ? t - 120 : t + 120);   // 10 added or taken away instead of 12
      list.unshift(t + 720);                                              // sabah ↔ akşam
    }
    if (m % 5 === 0 && m) list.push(at(m / 5, mod(5 * Math.round(saat12(h) + m / 60), 60)), at(h, m / 5));  // hands swapped; the number read as minutes
    if (!m) list.push(at(0, 0), at(h + 6, 0));                  // the minute hand on 12 read as the hour
    if (m === 30) list.push(at(6, 0), at(h, 0));
    return list;
  }
  // Three wrong times for t whose texts (metin) are not the right one's nor each other's: the two likeliest
  // mistakes first, the other drawn from the likely ones, then any time the station has words for.
  function yanlislar(t, { kume = KUME.hepsi, gun = false, ters = false, metin = kac, n = 3 } = {}) {
    const right = metin(t), seen = new Set([right]), out = [];
    const ok = x => kume.includes(dakikaOf(x)) && (gun ? mod(x, 1440) !== mod(t, 1440) : mod(x, 720) !== mod(t, 720));
    const take = x => { x = mod(x, gun ? 1440 : 720); const text = metin(x); if (out.length < n && ok(x) && !seen.has(text)) { seen.add(text); out.push(x); } };
    const near = yakinlar(t, gun, ters);
    near.slice(0, 2).forEach(take);
    shuffle(near.slice(2)).forEach(take);
    for (let i = 0; out.length < n && i < 200; i++) take(Math.floor(Math.random() * (gun ? 24 : 12)) * 60 + kume[Math.floor(Math.random() * kume.length)] + (gun ? 0 : saatOf(t) >= 12 ? 720 : 0));
    return out;
  }
  // the wrong numbers of a "how many minutes" question
  function yanlisSayilar(dogru, m) {
    const out = [], take = x => { if (x > 0 && x < 60 && x !== dogru && !out.includes(x) && out.length < 3) out.push(x); };
    if (m % 5 === 0) take(m / 5);
    take(60 - dogru);
    shuffle([dogru + 5, dogru - 5, dogru + 10, dogru - 10, m]).forEach(take);
    for (let x = 1; out.length < 3; x++) take(dogru + x * 5);
    return out;
  }

  /* ---------- The islands ---------- */
  const S = (t, z, more) => Object.assign({ t, z }, more);
  const analog = [
    {
      id: 'ibre', ad: 'Saat Yüzü ve İbreler', simge: '🕐', ornek: '4:00', adim: 60, kume: KUME.tam,
      ders: [
        { saat: '3:00', vurgu: 'sayilar', metin: 'Analog saatin yüzünde 1’den 12’ye kadar sayılar vardır. Sayılar sağa doğru, yani saat yönünde sıralanır!' },
        { saat: '3:00', vurgu: 'akrep', metin: 'Kısa ve kalın ibrenin adı **akrep**. Akrep bize **saati** gösterir!' },
        { saat: '3:00', vurgu: 'yelkovan', metin: 'Uzun ve ince ibrenin adı **yelkovan**. Yelkovan bize **dakikayı** gösterir!' },
        { anim: ['3:00', '4:00'], metin: 'Yelkovan bir tam tur döndüğünde **1 saat**, yani **60 dakika** geçer!' }
      ],
      sorular: [
        S('el', '3:00', { el: 'akrep' }),
        S('el', '8:00', { el: 'yelkovan' }),
        S('bilgi', '3:00', { s: 'Analog saatte kısa ve kalın olan ibrenin adı nedir?', a: ['Akrep', 'Yelkovan', 'Saniye ibresi', 'Saat yüzü'],
          b: 'Kısa ve kalın ibre akreptir. Akrep bize saati gösterir!' }),
        S('bilgi', '9:00', { s: 'Analog saatte uzun ve ince olan ibrenin adı nedir?', a: ['Yelkovan', 'Akrep', 'Saniye ibresi', 'Saat başı'],
          b: 'Uzun ve ince ibre yelkovandır. Yelkovan bize dakikayı gösterir!' }),
        S('bilgi', '12:00', { s: 'Analog saatin yüzünde hangi sayılar bulunur?', a: ['1’den 12’ye kadar', '1’den 10’a kadar', '1’den 24’e kadar', '0’dan 60’a kadar'],
          b: 'Analog saatin yüzünde 1’den 12’ye kadar sayılar sıralanır.' }),
        S('bilgi', '3:00', { s: 'Saat yüzündeki sayılar ve ibreler hangi yöne doğru döner?', a: ['Sağa doğru (saat yönünde)', 'Sola doğru (ters yönde)', 'Yukarıdan aşağıya', 'Önce sağa, sonra sola'],
          b: 'İbreler hep sağa doğru, yani 1, 2, 3 sırasıyla saat yönünde döner!' }),
        S('bilgi', '4:00', { s: 'Yelkovan 12’den başlayıp bir tam tur döndüğünde ne kadar zaman geçer?', a: ['1 saat', '1 dakika', 'Yarım saat', '1 gün'],
          b: 'Yelkovanın bir tam turu 1 saattir. Bu sırada akrep bir sonraki sayıya geçer!' }),
        S('bilgi', null, { s: '1 saat kaç dakikadır?', a: ['60 dakika', '12 dakika', '30 dakika', '100 dakika'],
          b: 'Yelkovan bir tam turu 60 dakikada tamamlar. Yani 1 saat, 60 dakikadır!' })
      ]
    },
    {
      id: 'tam', ad: 'Tam Saat', simge: '🕒', ornek: '3:00', adim: 60, kume: KUME.tam,
      ders: [
        { saat: '3:00', vurgu: 'sayilar', metin: 'Bu bir **analog saat**. Yüzünde 1’den 12’ye kadar sayılar var. Sayılar saat yönünde, yani sağa doğru dönerek sıralanır.' },
        { saat: '3:00', vurgu: 'akrep', metin: 'Kısa ve kalın ibrenin adı **akrep**. Akrep **saati** gösterir.' },
        { saat: '3:00', vurgu: 'yelkovan', metin: 'Uzun ve ince ibrenin adı **yelkovan**. Yelkovan **dakikayı** gösterir.' },
        { saat: '3:00', metin: 'Yelkovan 12’nin üstündeyse **saat başıdır**. O zaman akrebin gösterdiği sayıyı söyleriz: **Saat üç.**' },
        { anim: ['3:00', '4:00'], metin: 'Yelkovan bir tam tur dönünce akrep bir sonraki sayıya geçer. Yelkovanın bir turu **1 saattir**, yani **60 dakika**.' },
        { saat: '12:00', metin: 'İki ibre de 12’nin üstündeyse **saat on iki**dir: ya öğle vaktidir ya da gece yarısı.' }
      ],
      sorular: [
        S('el', '3:00', { el: 'akrep' }), S('el', '8:00', { el: 'yelkovan' }), S('oku', '3:00'), S('oku', '7:00'), S('kur', '4:00'),
        S('oku', '12:00'), S('kur', '9:00'), S('el', '10:00', { el: 'akrep' }), S('oku', '5:00'), S('kur', '1:00'), S('oku', '11:00'),
        S('kur', '6:00'), S('oku', '2:00'), S('kur', '8:00'),
        S('bilgi', '2:00', { s: 'Saat iki. Yelkovan bir tam tur dönerse saat kaç olur?', a: ['Saat üç', 'Saat iki', 'Saat dört', 'Saat on iki'],
          b: 'Yelkovanın bir turu 1 saattir. Saat ikiden 1 saat sonra saat üç olur; akrep 2’den 3’e geçer.' }),
        S('bilgi', null, { s: '1 saat kaç dakikadır?', a: ['60 dakika', '12 dakika', '100 dakika', '30 dakika'],
          b: 'Yelkovan bir tam turu 60 dakikada döner: 1 saat 60 dakikadır.' })
      ]
    },
    {
      id: 'bucuk', ad: 'Buçuk', simge: '🕞', ornek: '3:30', adim: 30, kume: KUME.bucuk,
      ders: [
        { anim: ['3:00', '3:30'], vurgu: 'yay', metin: 'Yelkovan 12’den 6’ya kadar yarım tur döner. Bu sırada **30 dakika**, yani **yarım saat** geçer.' },
        { saat: '3:30', vurgu: 'akrep', metin: 'Bu sırada akrep de yolun yarısına gelir: saat üç buçukta akrep **3 ile 4’ün tam ortasında** durur.' },
        { saat: '3:30', metin: 'Akrep iki sayının arasındaysa **geçtiği sayıyı**, yani öncekini söyleriz. Yelkovan 6’da: **Saat üç buçuk.**' },
        { saat: '12:30', metin: 'Akrep 12 ile 1’in ortasındaysa: **Saat on iki buçuk.** Buna **saat yarım** da denir.' }
      ],
      sorular: [
        S('oku', '3:30'), S('oku', '8:30'), S('kur', '2:30'), S('oku', '6:30'),
        S('bilgi', null, { s: 'Yarım saat kaç dakikadır?', a: ['30 dakika', '50 dakika', '15 dakika', '60 dakika'],
          b: 'Yelkovan yarım tur döner: 60 dakikanın yarısı 30 dakikadır.' }),
        S('kur', '9:30'), S('oku', '11:30'), S('oku', '4:00'), S('kur', '5:30'), S('oku', '1:30'), S('kur', '7:00'), S('oku', '12:30'),
        S('bilgi', '12:30', { s: 'Saat on iki buçuğa başka nasıl denir?', a: ['Saat yarım', 'Saat on iki', 'Yarım saat', 'Saat bir'],
          b: 'Saat on iki buçuğa “saat yarım” da denir. “Yarım saat” ise 30 dakikalık bir süredir.' }),
        S('kur', '10:30')
      ]
    },
    {
      id: 'ceyrek', ad: 'Çeyrek Geçiyor', simge: '¼', ornek: '3:15', adim: 15, kume: KUME.ceyrek,
      ders: [
        { saat: '3:00', vurgu: 'ceyrek', metin: 'Saatin yüzünü dört eşit parçaya bölelim. Her parçaya **çeyrek** denir. Yelkovan bir çeyreği **15 dakikada** geçer.' },
        { anim: ['3:00', '3:15'], vurgu: 'yay', metin: 'Yelkovan 12’den 3’e geldi: saat başından bu yana **çeyrek saat**, yani **15 dakika** geçti.' },
        { saat: '3:15', vurgu: 'akrep', metin: 'Akrep 3’ü biraz geçti. Geçtiği sayıyı söyleriz: **Saat üçü çeyrek geçiyor.**' },
        { saat: '6:15', metin: 'Sayıyı şöyle söyleriz: biri, ikiyi, üçü, dördü, beşi, **altıyı**, yediyi, sekizi, dokuzu, onu, on biri, on ikiyi çeyrek geçiyor.' }
      ],
      sorular: [
        S('oku', '3:15'), S('oku', '7:15'), S('kur', '4:15'),
        S('bilgi', null, { s: 'Çeyrek saat kaç dakikadır?', a: ['15 dakika', '25 dakika', '4 dakika', '30 dakika'],
          b: 'Çeyrek, dörtte bir demektir: 60 dakikanın dörtte biri 15 dakikadır.' }),
        S('oku', '10:15'), S('kur', '1:15'), S('oku', '6:15'), S('oku', '9:30'), S('kur', '8:15'), S('oku', '12:15'), S('oku', '2:00'),
        S('kur', '11:15'), S('oku', '5:15'), S('kur', '3:30')
      ]
    },
    {
      id: 'var', ad: 'Çeyrek Var', simge: '¾', ornek: '3:45', adim: 15, kume: KUME.var,
      ders: [
        { anim: ['3:00', '3:45'], vurgu: 'kalan', metin: 'Yelkovan 9’a geldi: 45 dakika geçti. Saat başına **15 dakika**, yani **bir çeyrek** kaldı.' },
        { saat: '3:45', vurgu: 'akrep', metin: 'Akrep 4’e çok yaklaştı ama daha varmadı. Yaklaştığı sayıyı söyleriz: **Saat dörde çeyrek var.**' },
        { saat: '3:45', metin: 'Dikkat! “Dörde çeyrek var” demek, saat **henüz dört olmadı** demektir. Akrep 3 ile 4’ün arasında, 4’e yakın durur.' },
        { saat: '6:45', metin: 'Yaklaşılan sayı söylenir: bire, ikiye, üçe, dörde, beşe, altıya, **yediye**, sekize, dokuza, ona, on bire, on ikiye çeyrek var.' },
        { saatler: ['3:15', '3:45'], metin: 'Yelkovan 3’teyse **geçiyor**, 9’daysa **var** deriz: saat üçü çeyrek geçiyor, ama saat dörde çeyrek var.' }
      ],
      sorular: [
        S('oku', '3:45'), S('oku', '8:45'), S('kur', '4:45'), S('oku', '11:45'), S('kur', '6:45'), S('oku', '5:15'), S('oku', '1:45'),
        S('kur', '9:45'), S('oku', '12:45'), S('kur', '2:15'), S('oku', '6:45'), S('kur', '10:45'), S('oku', '7:30'), S('kur', '7:45')
      ]
    },
    {
      id: 'bes', ad: 'Beşer Geçiyor', simge: '+5', ornek: '2:20', adim: 5, kume: KUME.bes,
      ders: [
        { saat: '2:00', vurgu: 'halka', metin: 'Yelkovan bir sayıdan ötekine **5 dakikada** gider. Dıştaki küçük sayılar dakikayı gösterir: 1’de 5, 2’de 10, 3’te 15 dakika…' },
        { anim: ['2:00', '2:20'], vurgu: 'yay', halka: 1, metin: '5’er sayalım: 5, 10, 15, 20. Yelkovan 4’te: saat başından bu yana **20 dakika** geçti.' },
        { saat: '2:20', vurgu: 'akrep', halka: 1, metin: 'Akrep 2’yi geçti: **Saat ikiyi yirmi geçiyor.**' },
        { saat: '2:20', vurgu: 'sag', metin: 'Yelkovan saatin **sağ yarısında**, 12 ile 6 arasındaysa saat başından geçen dakikayı sayarız ve **geçiyor** deriz.' },
        { saat: '2:20', vurgu: 'yelkovan', metin: 'Dikkat! Yelkovan 4’te ama 4 dakika değil, **20 dakika** geçti. Yelkovanın gösterdiği sayıya kadar 5’er say.' }
      ],
      sorular: [
        S('dk', '2:20', { yon: 'gecti', y: 1 }), S('oku', '2:20', { y: 1 }), S('oku', '5:10', { y: 1 }), S('kur', '7:25', { y: 1 }),
        S('dk', '9:05', { yon: 'gecti' }), S('oku', '10:25'), S('kur', '1:10'), S('oku', '4:05'), S('oku', '11:20'), S('kur', '6:20'),
        S('dk', '3:25', { yon: 'gecti' }), S('oku', '8:10'), S('kur', '12:05'), S('oku', '3:15')
      ]
    },
    {
      id: 'besvar', ad: 'Beşer Var', simge: '−5', ornek: '2:40', adim: 5, kume: KUME.besVar,
      ders: [
        { saat: '2:40', vurgu: 'sol', metin: 'Yelkovan saatin **sol yarısında**, 6 ile 12 arasındaysa saat başına kalan dakikayı sayarız ve **var** deriz.' },
        { saat: '2:40', vurgu: 'kalan', halka: 1, metin: 'Yelkovandan 12’ye kadar 5’er say: 8’den 12’ye 5, 10, 15, 20. Saat başına **20 dakika** var.' },
        { saat: '2:40', vurgu: 'akrep', metin: 'Akrep 3’e yaklaşıyor. Yaklaştığı sayıyı söyleriz: **Saat üçe yirmi var.**' },
        { saat: '2:55', vurgu: 'kalan', metin: 'Yelkovan 11’deyse saat başına 5 dakika var: **Saat üçe beş var.** Yelkovan 7’deyse 25 dakika var: üçe yirmi beş var.' },
        { saatler: ['2:20', '2:40'], metin: 'Sağda **geçiyor**, solda **var**: saat ikiyi yirmi geçiyor, ama saat üçe yirmi var.' }
      ],
      sorular: [
        S('dk', '2:40', { yon: 'kaldi', y: 1 }), S('oku', '2:40', { y: 1 }), S('oku', '6:50', { y: 1 }), S('kur', '4:55', { y: 1 }),
        S('dk', '9:35', { yon: 'kaldi' }), S('oku', '11:35'), S('kur', '7:40'), S('oku', '1:50'), S('oku', '5:25'), S('kur', '10:50'),
        S('dk', '12:55', { yon: 'kaldi' }), S('oku', '8:35'), S('kur', '3:20'), S('oku', '12:40')
      ]
    },
    {
      id: 'dakika', ad: 'Dakika Dakika', simge: '⏱️', ornek: '3:17', adim: 1, kume: KUME.hepsi,
      ders: [
        { saat: '3:00', vurgu: 'cizgiler', metin: 'Saatin kenarındaki küçük çizgilerin arası **1 dakikadır**. İki sayının arasında 5 aralık var, bütün turda 60.' },
        { anim: ['3:00', '3:17'], vurgu: 'yay', metin: 'Önce 5’er, sonra 1’er say: 5, 10, 15, 16, 17. Saat başından bu yana 17 dakika geçti: **Saat üçü on yedi geçiyor.**' },
        { saat: '3:48', vurgu: 'kalan', metin: '“Var” için 12’ye kadar kalan çizgileri say: 12 dakika kaldı. **Saat dörde on iki var.**' },
        { saat: '3:48', saniye: 1, metin: 'Bazı saatlerin ince bir **saniye ibresi** vardır. Saniye ibresi bir turu 60 saniyede döner: **1 dakika 60 saniyedir.**' }
      ],
      sorular: [
        S('dk', '3:17', { yon: 'gecti' }), S('oku', '3:17'), S('oku', '8:03'), S('kur', '5:12'), S('oku', '10:48'), S('dk', '6:52', { yon: 'kaldi' }),
        S('kur', '1:38'), S('oku', '7:26'), S('kur', '11:07'), S('oku', '2:41'),
        S('bilgi', null, { s: '1 dakika kaç saniyedir?', a: ['60 saniye', '100 saniye', '10 saniye', '30 saniye'],
          b: 'Saniye ibresi bir tam turu 60 saniyede döner: 1 dakika 60 saniyedir.' }),
        S('kur', '9:54'), S('oku', '12:33'), S('kur', '4:29')
      ]
    },
    {
      id: 'karisik', ad: 'Karışık', simge: '🎲', ornek: '10:10', adim: 1, kume: KUME.hepsi,
      ders: [
        { saat: '10:10', metin: 'Şimdi hepsi karışık! Önce **yelkovana** bak: geçiyor mu, var mı? Sonra **akrebe** bak: hangi sayıyı geçti, hangisine yaklaşıyor?' }
      ],
      sorular: [
        S('oku', '4:00'), S('kur', '7:30'), S('oku', '10:15'), S('kur', '2:45'), S('oku', '6:35'), S('kur', '11:20'), S('oku', '9:45'),
        S('el', '1:50', { el: 'yelkovan' }), S('oku', '12:25'), S('kur', '3:55'), S('oku', '5:09'), S('kur', '8:46'), S('oku', '1:30'), S('kur', '6:05')
      ]
    }
  ];
  const dijitalAda = [
    {
      id: 'dtanis', ad: 'Dijital Saat', simge: '🔢', ornek: '07:30', dijital: 1, adim: 1, kume: KUME.hepsi,
      ders: [
        { dijital: '07:30', metin: 'Bu bir **dijital saat**. İbresi yoktur; saati rakamlarla gösterir.' },
        { dijital: '07:30', vurgu: 'saat', metin: 'İki noktanın **solu saati** gösterir: 07, yani saat yedi.' },
        { dijital: '07:30', vurgu: 'dakika', metin: 'İki noktanın **sağı dakikayı** gösterir: 30 dakika. 07:30 → **Saat yedi buçuk.**' },
        { dijital: '08:15', saat: '8:15', metin: 'Dakika 15 ise **çeyrek geçiyor**, 30 ise **buçuk**: 08:15 → **Saat sekizi çeyrek geçiyor.**' },
        { dijital: '08:50', saat: '8:50', metin: 'Dakika 30’dan büyükse saat başına kalanı buluruz: 60 − 50 = 10. 08:50 → **Saat dokuza on var.**' },
        { dijital: '09:05', metin: 'Saat ya da dakika 10’dan küçükse başına **0** yazılır: 09:05 → Saat dokuzu beş geçiyor.' }
      ],
      sorular: [
        S('doku', '7:30'), S('doku', '8:15'), S('asec', '3:00'), S('doku', '10:45'), S('dsec', '5:30'), S('doku', '6:20'), S('asec', '9:45'),
        S('doku', '11:50'), S('dsec', '2:15'), S('doku', '9:05'), S('asec', '4:35'), S('doku', '1:40'), S('dsec', '10:55'), S('doku', '12:30')
      ]
    },
    {
      id: 'dkur', ad: 'Dijitali Kur', simge: '⌨️', ornek: '08:05', dijital: 1, adim: 1, kume: KUME.hepsi,
      ders: [
        { dijital: '--:--', metin: 'Şimdi dijital saati sen kur! Rakamlara dokun: önce saatin iki rakamı, sonra dakikanın iki rakamı.' },
        { dijital: '08:05', saat: '8:05', metin: 'Saat sekizi beş geçiyor → 0, 8, 0, 5: **08:05**. Saat ya da dakika tek rakamlıysa başına 0 gelir.' },
        { dijital: '03:40', saat: '3:40', metin: 'Dikkat! “Dörde yirmi var” demek saat **henüz üç** demektir: **03:40**. Akrep 3 ile 4’ün arasında.' }
      ],
      sorular: [
        S('dkur', '4:00', { kaynak: 'analog' }), S('dkur', '7:30', { kaynak: 'soz' }), S('dkur', '9:15', { kaynak: 'analog' }),
        S('dkur', '2:45', { kaynak: 'soz' }), S('dkur', '11:20', { kaynak: 'analog' }), S('dkur', '6:10', { kaynak: 'soz' }),
        S('dkur', '3:40', { kaynak: 'analog' }), S('dkur', '8:55', { kaynak: 'soz' }), S('dkur', '10:35', { kaynak: 'analog' }),
        S('dkur', '1:25', { kaynak: 'soz' }), S('dkur', '5:50', { kaynak: 'analog' }), S('dkur', '12:15', { kaynak: 'soz' }),
        S('dkur', '7:08', { kaynak: 'analog' }), S('dkur', '9:42', { kaynak: 'soz' })
      ]
    },
    {
      id: 'ogleden', ad: 'Öğleden Sonra', simge: '🌇', ornek: '15:00', dijital: 1, adim: 1, kume: KUME.hepsi,
      ders: [
        { anim: ['0:00', '23:59'], gun: 1, metin: 'Bir günde **24 saat** vardır. Akrep bir günde **iki tur** döner: gece yarısından öğleye bir, öğleden gece yarısına bir tur daha.' },
        { dijital: '15:00', saat: '3:00', metin: 'Dijital saat 12’den sonra saymayı sürdürür: 13, 14, 15… **15:00**, öğleden sonra saat üç demektir.' },
        { dijital: '20:00', metin: 'Kolay yol: 12’den büyük saatten **12 çıkar**. 15 − 12 = 3: saat üç. 20 − 12 = 8: **akşam saat sekiz.**' },
        { serit: 1, metin: 'Gece yarısından sonra **gece**, sonra **sabah**, 12:00’de **öğle**, sonra **öğleden sonra**, **akşam** ve yine **gece** gelir.' },
        { dijital: '00:00', metin: '**00:00 gece yarısıdır**, yeni gün başlar. **12:00 öğle** vaktidir.' },
        { dijital: '19:45', saat: '7:45', metin: '19:45 → 19 − 12 = 7: **akşam saat sekize çeyrek var.** Dijital saat gibi okursak: **on dokuz kırk beş.**' }
      ],
      sorular: [
        S('doku', '15:00', { v: 1 }), S('doku', '13:30', { v: 1 }), S('dsec', '20:00', { v: 1 }), S('doku', '18:15', { v: 1 }),
        S('dkur', '14:00', { kaynak: 'soz', v: 1 }),
        S('bilgi', null, { s: 'Gece yarısı dijital saat ne gösterir?', a: ['00:00', '12:00', '06:00', '18:00'],
          b: '00:00 gece yarısıdır; yeni gün başlar. 12:00 ise öğle vaktidir.' }),
        S('doku', '21:45', { v: 1 }), S('dkur', '17:30', { kaynak: 'analog', v: 1 }), S('dsec', '16:45', { v: 1 }), S('doku', '23:10', { v: 1 }),
        S('bilgi', null, { s: 'Hangisi öğleden sonradır?', a: ['14:20', '09:20', '07:45', '11:30'],
          b: '12’den büyük saatler öğleden sonradır: 14:20, öğleden sonra saat ikiyi yirmi geçiyor demektir.' }),
        S('dkur', '19:20', { kaynak: 'analog', v: 1 }),
        S('bilgi', null, { s: 'Dijital saat 12:00 gösteriyor. Hangi vakit?', a: ['Öğle', 'Gece yarısı', 'Sabah', 'Akşam'],
          b: '12:00 öğle vaktidir. Gece yarısı 00:00’dır.' }),
        S('dkur', '22:50', { kaynak: 'soz', v: 1 })
      ]
    },
    {
      id: 'kacta', ad: 'Saat Kaçta?', simge: '🚌', ornek: '8:30', dijital: 1, adim: 5, kume: KUME.hepsi,
      ders: [
        { saat: '8:15', metin: '“Saat kaç?” diye sorulunca **Saat sekizi çeyrek geçiyor** deriz. “Saat kaçta?” diye sorulunca **Saat sekizi çeyrek geçe** deriz.' },
        { saat: '8:45', metin: '**geçiyor → geçe**, **var → kala** olur: Teneffüs **saat dokuza çeyrek kala** biter.' },
        { saat: '9:00', metin: 'Tam saatte ve buçukta: Ders **saat dokuzda** başlar, **saat dokuz buçukta** biter.' }
      ],
      sorular: [
        S('kacta', '8:30', { m: 'Efe’nin okulu bu saatte başlıyor. Okul saat kaçta başlıyor?' }),
        S('kacta', '12:15', { d: 1, m: 'Ela öğle yemeğini bu saatte yiyor. Ela saat kaçta yemek yiyor?' }),
        S('kacta', '3:45', { m: 'Zeynep’in yüzme dersi bu saatte başlıyor. Ders saat kaçta başlıyor?' }),
        S('kacta', '7:00', { m: 'Efe her sabah bu saatte uyanıyor. Efe saat kaçta uyanıyor?' }),
        S('kur', '4:50', { m: 'Film saat beşe on kala başlıyor. Saati kur.' }),
        S('kacta', '10:20', { d: 1, m: 'Teneffüs bu saatte bitiyor. Teneffüs saat kaçta bitiyor?' }),
        S('kacta', '6:40', { m: 'Ela’nın babası işten bu saatte dönüyor. Babası saat kaçta dönüyor?' }),
        S('kur', '7:30', { m: 'Ela her akşam saat yedi buçukta kitap okuyor. Saati kur.' }),
        S('kacta', '9:10', { m: 'Zeynep bu saatte kütüphaneye gitti. Saat kaçta gitti?' }),
        S('kacta', '11:55', { d: 1, m: 'Efe’nin dersi bu saatte bitiyor. Ders saat kaçta bitiyor?' }),
        S('kur', '7:45', { m: 'Servis saat sekize çeyrek kala geliyor. Saati kur.' }),
        S('kacta', '2:35', { m: 'Ela’nın kardeşi bu saatte uyandı. Saat kaçta uyandı?' }),
        S('dkur', '4:20', { kaynak: 'soz', m: 'Maç saat dördü yirmi geçe başlıyor. Dijital saate yaz.' }),
        S('kacta', '13:05', { d: 1, m: 'Zeynep okuldan bu saatte çıkıyor. Saat kaçta çıkıyor?' })
      ]
    },
    {
      id: 'sure', ad: 'Ne Kadar Sürdü?', simge: '⏳', ornek: '9:40', dijital: 1, adim: 5, kume: KUME.hepsi,
      ders: [
        { anim: ['9:00', '9:40'], vurgu: 'yay', metin: 'Ders saat 9’da başladı, yelkovan 8’e gelince bitti. Yelkovanın gittiği yolu 5’er sayarız: **40 dakika** sürdü.' },
        { tablo: 1, metin: '**1 saat = 60 dakika.** Yarım saat 30, çeyrek saat 15 dakikadır. **1 dakika = 60 saniye**, **1 gün = 24 saat.**' },
        { anim: ['10:00', '11:30'], metin: '10:00’dan 11:30’a: 1 saat sonra 11:00, 30 dakika sonra 11:30. Toplam **1 saat 30 dakika**, yani 90 dakika.' },
        { dijital: '09:05', metin: 'İleri sayarken 60 dakikada yeni saate geçeriz: 08:45’ten 20 dakika sonra → 08:50, 08:55, 09:00, **09:05**.' }
      ],
      sorular: [
        S('bilgi', null, { saatler: ['9:00', '9:40'], s: 'Ders soldaki saatte başladı, sağdaki saatte bitti. Ders kaç dakika sürdü?',
          a: ['40 dakika', '8 dakika', '45 dakika', '30 dakika'], b: 'Yelkovan 12’den 8’e geldi. 5’er sayınca: 5, 10, 15, 20, 25, 30, 35, 40 dakika.' }),
        S('bilgi', null, { s: '2 saat kaç dakikadır?', a: ['120 dakika', '60 dakika', '200 dakika', '100 dakika'],
          b: '1 saat 60 dakikadır. 2 saat 60 + 60 = 120 dakikadır.' }),
        S('bilgi', null, { dijitaller: ['14:00', '14:30'], s: 'Film 14:00’te başladı, 14:30’da bitti. Film ne kadar sürdü?',
          a: ['Yarım saat', 'Çeyrek saat', '1 saat', '2 saat'], b: '14:00’ten 14:30’a 30 dakika geçer: yarım saat.' }),
        S('bilgi', null, { s: 'Teneffüs 10 dakika sürüyor. 10:40’ta başlarsa kaçta biter?', a: ['10:50', '10:30', '11:40', '10:41'],
          b: '10:40’tan 10 dakika sonra 10:50 olur.' }),
        S('bilgi', null, { s: '1 gün kaç saattir?', a: ['24 saat', '12 saat', '60 saat', '7 saat'],
          b: 'Akrep bir günde iki tur döner: 12 + 12 = 24 saat.' }),
        S('bilgi', null, { saatler: ['3:15', '4:15'], s: 'Efe parka soldaki saatte gitti, sağdaki saatte döndü. Parkta ne kadar kaldı?',
          a: ['1 saat', '15 dakika', '4 saat', '30 dakika'], b: 'Yelkovan yine 3’te, akrep 3’ten 4’e geçti: tam 1 saat geçti.' }),
        S('bilgi', null, { s: 'Saat 08:45. 20 dakika sonra saat kaç olur?', a: ['09:05', '08:65', '09:20', '08:25'],
          b: '08:45’e 15 dakika eklenince 09:00 olur, 5 dakika daha: 09:05. Bir saatte 60 dakika vardır; 65 dakika olmaz.' }),
        S('bilgi', null, { s: '90 dakika ne kadardır?', a: ['1 saat 30 dakika', '9 saat', '1 saat 9 dakika', '2 saat 30 dakika'],
          b: '60 dakika 1 saattir. 90 − 60 = 30 dakika kalır: 1 saat 30 dakika.' }),
        S('bilgi', null, { dijitaller: ['11:50', '12:15'], s: 'Ela 11:50’de yola çıktı, 12:15’te vardı. Yol kaç dakika sürdü?',
          a: ['25 dakika', '35 dakika', '65 dakika', '15 dakika'], b: '11:50’den 12:00’ye 10 dakika, 12:00’den 12:15’e 15 dakika: 10 + 15 = 25 dakika.' }),
        S('bilgi', null, { s: 'Yarım saat ile çeyrek saat toplam kaç dakikadır?', a: ['45 dakika', '30 dakika', '50 dakika', '75 dakika'],
          b: 'Yarım saat 30, çeyrek saat 15 dakikadır: 30 + 15 = 45 dakika.' }),
        S('bilgi', '7:30', { s: 'Zeynep saat yedi buçukta ödevine başladı ve 45 dakika çalıştı. Saat kaçta bitirdi?',
          a: ['Saat sekizi çeyrek geçe', 'Saat sekiz buçukta', 'Saat sekize çeyrek kala', 'Saat yediyi çeyrek geçe'],
          b: '7:30’a 30 dakika eklenince 8:00 olur, 15 dakika daha: 8:15, yani sekizi çeyrek geçe.' }),
        S('bilgi', null, { s: 'Maç 18:00’de başladı ve 2 saat sürdü. Kaçta bitti?', a: ['20:00', '18:02', '16:00', '19:00'],
          b: '18:00’e 2 saat eklenince 20:00 olur: akşam saat sekiz.' }),
        S('bilgi', null, { s: '120 saniye kaç dakikadır?', a: ['2 dakika', '12 dakika', '1 dakika', '20 dakika'],
          b: '1 dakika 60 saniyedir. 60 + 60 = 120 saniye, yani 2 dakika.' }),
        S('bilgi', null, { dijitaller: ['21:30', '07:00'], s: 'Efe akşam 21:30’da yattı, sabah 07:00’de kalktı. Kaç saat uyudu?',
          a: ['9 saat 30 dakika', '14 saat 30 dakika', '7 saat', '10 saat 30 dakika'],
          b: '21:30’dan gece yarısına 2 saat 30 dakika, gece yarısından 07:00’ye 7 saat: toplam 9 saat 30 dakika.' })
      ]
    },
    {
      id: 'dkarisik', ad: 'Karışık', simge: '🎲', ornek: '16:45', dijital: 1, adim: 5, kume: KUME.hepsi,
      ders: [
        { dijital: '16:45', saat: '4:45', metin: 'Şimdi analog ve dijital saatler karışık! Analog saatte önce **yelkovana**, dijital saatte önce **iki noktanın sağına** bak.' }
      ],
      sorular: [
        S('kur', '3:20', { kaynak: 'dijital' }), S('doku', '7:45'), S('dsec', '11:10'), S('doku', '16:30', { v: 1 }), S('kur', '9:50', { kaynak: 'dijital' }),
        S('dkur', '2:35', { kaynak: 'analog' }), S('asec', '6:55'),
        S('kacta', '17:15', { d: 1, m: 'Ela’nın resim kursu bu saatte bitiyor. Kurs saat kaçta bitiyor?' }),
        S('kur', '20:15', { kaynak: 'dijital' }), S('dsec', '13:45', { v: 1 }), S('dkur', '12:40', { kaynak: 'analog' }), S('doku', '22:05', { v: 1 }),
        S('asec', '10:25'),
        S('bilgi', null, { s: 'Okul 08:30’da başlıyor. Ela okula 08:10’da vardı. Okulun başlamasına kaç dakika var?',
          a: ['20 dakika', '30 dakika', '10 dakika', '40 dakika'], b: '08:10’dan 08:30’a 20 dakika vardır.' })
      ]
    }
  ];
  const adalar = [
    { id: 'analog', ad: 'Analog Saat', kisa: 'Analog Saat', simge: '🕰️', lead: 'Akrep ve yelkovanla saati okuma ve kurma', duraklar: analog },
    { id: 'dijital', ad: 'Dijital Saat', kisa: 'Dijital Saat', simge: '📟', lead: 'Dijital saat, 24 saat, geçe ve kala, süreler', duraklar: dijitalAda }
  ];
  for (const ada of adalar) for (const durak of ada.duraklar) {
    durak.ada = ada;
    durak.sorular.forEach((q, n) => { q.id = durak.id + ':' + n; q.durak = durak; q.zaman = q.z === null || q.z === undefined ? null : zaman(q.z); });
  }

  /* ---------- What a question asks and its right answer, in words ---------- */
  // (the game draws the clocks; the admin page shows these)
  function metinler(q) {
    const t = q.zaman;
    switch (q.t) {
      case 'el': return { s: (q.el === 'akrep' ? 'Akrebe' : 'Yelkovana') + ' dokun (' + dijital12(t) + ')', a: q.el === 'akrep' ? 'Akrep: kısa ibre' : 'Yelkovan: uzun ibre' };
      case 'oku': return { s: 'Saat kaç? (analog ' + dijital12(t) + ')', a: kac(t) };
      case 'kur': return { s: q.m || (q.kaynak === 'dijital' ? 'Analog saati kur: ' + dijital(t) : 'Saati kur: ' + kac(t)), a: dijital12(t) };
      case 'dk': return { s: (q.yon === 'kaldi' ? 'Saat başına kaç dakika var?' : 'Saat başından bu yana kaç dakika geçti?') + ' (' + dijital12(t) + ')',
        a: (q.yon === 'kaldi' ? 60 - dakikaOf(t) : dakikaOf(t)) + ' dakika' };
      case 'doku': return { s: 'Dijital saat kaçı gösteriyor? ' + dijital(t), a: q.v ? vakitli(t) : kac(t) };
      case 'dsec': return { s: 'Dijital saat hangisi? ' + (q.v ? vakitli(t) : '(analog ' + dijital12(t) + ')'), a: q.v ? dijital(t) : dijital12(t) };
      case 'asec': return { s: 'Analog saat hangisi? ' + dijital(t), a: 'analog ' + dijital12(t) };
      case 'dkur': return { s: q.m || ('Dijital saate yaz: ' + (q.kaynak === 'analog' ? (q.v ? buyuk(vakit(t)) + ', analog ' + dijital12(t) : 'analog ' + dijital12(t)) : q.v ? vakitli(t) : kac(t))),
        a: q.v ? dijital(t) : dijital12(t) };
      case 'kacta': return { s: q.m + ' (' + (q.d ? dijital(t) : 'analog ' + dijital12(t)) + ')', a: kacta(t) };
      default: return { s: q.s, a: q.a[0] };
    }
  }
  // The stations as the admin page reads a question island's bank.
  const adminDuraklari = () => adalar.flatMap(ada => ada.duraklar.map(durak => ({ id: durak.id, simge: durak.simge, ad: durak.ad, unite: ada.ad,
    sorular: durak.sorular.map(q => { const m = metinler(q); return { s: m.s, a: [m.a] }; }) })));

  return { adalar, KUME, sayi, ekli, rakam, buyuk, zaman, mod, saatOf, dakikaOf, saat12, soz, kac, kacta, vakit, vakitli, dijital, dijital12, dijitalSoz,
    yelkovanYeri, yanlislar, yanlisSayilar, shuffle, metinler, adminDuraklari };
})();
