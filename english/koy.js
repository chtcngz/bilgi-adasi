// English Koyu (app/english/): the bay of the English for Kids site on Keşif Haritası (core/js/harita.js).
// Its islands and stations come from the islands' kelimeler.js (window.englishAdalari): an island per bölüm of the topic map,
// a station per topic. A station is cut into etaps (its gruplar). Tapping a station opens its etaps as small round pictures on a
// path (the station's dialog, #eng1-game); tapping an etap shows its tanıtım kartları one by one (ingilizceOyunlari.kesif:
// a big picture, the English said, the Turkish meaning). An etap is done once its last card is reached; the next one opens then.
// When the etap has questions (the island's sorular.js, window.englishSorular: those whose k[0] is one of the etap's words),
// they come after the cards (englishBalon, app/english/balon-sorusu.js) and the etap is done once they are all answered.
// An etap with hikaye: '<id>' plays that story of the island's hikayeler.js instead (englishHikaye, app/english/hikaye-sorusu.js).
// An etap with sohbet: '<id>' plays that chat of the island's sohbetler.js (englishSohbet, app/english/sohbet.js).
// An etap with harfler: 'ABCDE' (the Alfabe station) plays its letters on the piano and with the slingshot (englishAlfabe,
// app/english/alfabe.js); with final: true it is only the slingshot round of all 26 letters. An etap with sayilar: [1, …] (the
// Sayılar station) plays its numbers on the piano and in the frog game (englishSayilar, app/english/sayilar.js). An etap with
// renkler: ['red', …] (the Renkler station of Ada 2) plays the chameleon's cherries (englishRenkler, app/english/renkler.js), then Bukalemunu Sakla! (englishSakla, app/english/sakla.js). An
// etap with sekiller: ['circle', …] plays Kunduzun Atölyesi (englishAtolye, app/english/atolye.js), then
// Köprüyü Tamamla (englishKopru, app/english/kopru.js). An etap with zit: ['big', …] (Zıt Kavramlar) plays Sihirli Bardak
// (englishBardak, app/english/bardak.js): the wizard's wands change a cup; with yol: n, then Sihirli Yol (englishIksir,
// app/english/iksir.js): the wands open the obstacles on the path to the tower. An etap with yon: true (Konum ve Yönler)
// plays the mole's Köstebeğin Bahçesi, then Karanlık Tünel (englishKostebek, app/english/kostebek.js); one with pusula: true
// the ship's Pusula Gemisi, then Dalgalardan Kaçış (englishGemi, app/english/gemi.js). An etap with
// tren: n (the Final Treni station, open once the stations of its sonra are done) plays sefer n of the island's tren.js
// (englishIstasyonTren, app/english/istasyon-tren.js; final-tren.js only lends it `isaret`, but must be loaded); an etap with cards and tren: '<id>' (Ada 2's Renk Treni) plays it after its cards and their questions.
// An etap with agac: 1 or 2 (Ada 3's Aile) plays Aile Ağacı, the family tree whose cards turn over (englishAileAgaci,
// app/english/aile-agaci.js), then its questions. An etap with degnek: true (Ada 3's Dış Görünüş) plays Sihirli Değnek
// Atölyesi (englishDegnek, app/english/degnek.js): the wizard's wand turns the bear tall, short, old …; then its questions. An etap
// with bebek: true (its Saç ve Göz) plays Babaannenin Oyuncak Atölyesi (englishBebek, app/english/bebek.js): babaanne sews eyes, hair
// and glasses on a rag doll; then its questions. An etap with koala: 1 or 2 (its Kıyafetler) plays Koalanın Gardırobu (englishKoala,
// app/english/koala.js): the child dresses the koala, the clothes piling up; then its questions. An etap with zamir: true (Ada 3's Kural
// İstasyonu) plays Spot Işığında Kim Var? (englishZamir, app/english/zamir.js): a spotlight falls on whom each pronoun means. zamir: 2 plays
// Üç Renkli Spot there: am / is / are in three coloured lights; zamir: 3 Soru Işığı: Am / Is / Are …? and Yes / No. A station without words yet stays locked ("Yakında"). Questions are written only when the owner asks.
// The island's game (its oyun.js, window.englishOyun; app/english/kosu.js): a world per station, open once every etap of its
// station is done. It is the last round picture of the station's etaps and the last stop of the island on the map.
// Progress: localStorage 'ingilizce-english-' + player id → { etap: { 'english-1/selam': 2 } (etaps done, in order),
// soru: { 'english-1/ilk:0': { d, y } } (first tries right and wrong),
// oyun: { 'english-1': { bolum: { 'selam/sabah': { yildiz, kez, yaprak } }, kelime: { 'good morning': { d, y } } } } (the game;
// yaprak: the most golden leaves taken in one run) }.
(() => {
  const adalar = window.englishAdalari || [];
  const $ = id => document.getElementById(id);
  const dialog = $('eng1-game'), stage = $('eng1-stage');
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/' + name + '.webp?v=6';
  const KEY = id => 'ingilizce-english-' + id;
  let progress = { etap: {}, soru: {}, oyun: {}, macera: {} };
  let cancel = null;

  /* ---------- progress ---------- */
  function load() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY(activeProfile.id))); } catch {}
    progress = { etap: {}, soru: {}, oyun: {}, macera: saved?.macera || {} };
    for (const [k, n] of Object.entries(saved?.etap || {})) if (Number.isInteger(n) && n > 0) progress.etap[k] = n;
    for (const [k, row] of Object.entries(saved?.soru || {})) if (row && typeof row === 'object') progress.soru[k] = { d: Number(row.d) || 0, y: Number(row.y) || 0 };
    for (const [ada, o] of Object.entries(saved?.oyun || {})) {
      if (!o || typeof o !== 'object') continue;
      const k = progress.oyun[ada] = { bolum: {}, kelime: {} };
      for (const [b, row] of Object.entries(o.bolum || {})) if (row && typeof row === 'object') k.bolum[b] = { yildiz: clamp3(row.yildiz), kez: Number(row.kez) || 0, yaprak: clamp3(row.yaprak) };
      for (const [w, row] of Object.entries(o.kelime || {})) if (row && typeof row === 'object') k.kelime[w] = { d: Number(row.d) || 0, y: Number(row.y) || 0 };
    }
  }
  function save() {
    try { localStorage.setItem(KEY(activeProfile.id), JSON.stringify(progress)); } catch { storageFailed = true; }
  }
  const clamp3 = n => Math.max(0, Math.min(3, Math.round(Number(n) || 0)));
  const stKey = (ada, st) => ada.id + '/' + st.id;
  // a station's etaps: up to the first one that cannot be played yet (Ada 3's word etaps wait for their pictures); a station
  // with none stays "Yakında". Progress is a count of etaps done in order, so only the end of the list is ever left out.
  const etaplar = st => { const n = st.gruplar.findIndex(g => !oynanir(st, g)); return n < 0 ? st.gruplar : st.gruplar.slice(0, n); };
  // an etap can be played: a game, a story, a chat, a train, a Test game or a mascot (Rakunun Karakterleri has no cards), or a card
  // with its picture, or a question
  const OYUN_ALAN = ['harfler', 'sayilar', 'renkler', 'sekiller', 'zit', 'yon', 'pusula', 'baykus', 'maskot', 'agac', 'degnek', 'bebek', 'koala', 'yuz', 'govde', 'kol', 'eylem', 'zamir', 'iyelik', 'mikser', 'hasat', 'sofra', 'icecek', 'miknatis', 'evde', 'kuyruk', 'hareketler', 'doga', 'yakin', 'daha', 'simdi', 'odalar', 'mutfak', 'oturma', 'yatak', 'okul', 'sinifta', 'teneffus', 'nerede', 'bircok', 'kimde', 'gunler', 'saat', 'aylar', 'parti', 'bugun', 'hikaye', 'sohbet', 'tren', 'macera'];
  // the older games; a newer one is in the register (core/js/english-oyunlar.js), looked at first everywhere below
  const kaydi = g => window.englishOyunlar?.bul(g);
  function oynanir(st, g) {
    if (kaydi(g) || OYUN_ALAN.some(k => g[k] !== undefined) || kartlar(g).length) return true;
    const ada = adalar.find(a => a.istasyonlar.includes(st));
    return !!ada && sorulari(ada, g).length > 0;
  }
  const done = (ada, st) => Math.min(progress.etap[stKey(ada, st)] || 0, etaplar(st).length);
  const ready = st => etaplar(st).length > 0;
  const finished = (ada, st) => ready(st) && done(ada, st) >= etaplar(st).length;
  // a station with serbest: true (Test) has every etap open
  const etapOpen = (ada, st, n) => devAll() || !!st.serbest || n <= done(ada, st);
  // a station with sonra: [ids] (the Final Treni) opens once those stations are done
  const stAcik = (ada, st) => devAll() || !st.sonra || st.sonra.every(id => { const o = ada.istasyonlar.find(s => s.id === id); return !o || finished(ada, o); });
  const stKilit = (ada, st) => st.sonra ? st.sonra.map(id => ada.istasyonlar.find(s => s.id === id)?.ad).filter(Boolean).join(', ') + ' istasyonlarını bitirince açılır.' : st.ad + ' istasyonu hazırlanıyor. Yakında!';
  // the cards of an etap: a word's own cards, or one card of the word with its picture
  const kartlar = g => g.kelimeler.flatMap(([en, tr, k]) => (k?.kartlar || [{ en, tr, resim: k?.resim }]).filter(c => c.resim));
  const kapak = g => g.kapak || kartlar(g)[0]?.resim;
  const HARF_RENK = ['#4dabf7', '#ffa94d', '#9775fa', '#f783ac', '#3bc9db', '#ffd43b'];
  // "Good morning!" answers the word "good morning": capitals and punctuation do not count
  const bare = t => String(t || '').toLocaleLowerCase('en').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  // the questions of an etap: the island's questions whose word (k[0]) is one of the etap's words, each with its id (ilk:0);
  // a question with etap (a word of another etap) goes to that etap instead (Kişilik's Is he brave?: k is brave, its etap is
  // Karakter Sorma, where the child uses Dış Görünüş's pattern again)
  // a mascot etap (maskot: true) takes none: its tanıtım and sınama are the mascot's, and the Konuşan Balonlar questions of its
  // words are an etap of their own (tur: 'balon', the same words without pictures: Ada 1's Duygu sorma, His sorma; the owner 13.12.2026)
  function sorulari(ada, g) {
    if (kaydi(g)?.sorusuz) return [];
    // a mascot etap, and Ada 4's Kimin Şapkası? (iyelik: its words are Yüz · İyelik Cümleleri's, whose questions stay there)
    // (miknatis, Ada 5's Kural İstasyonu: its words are a, an, -s, -es; yakin, Ada 6's: this, that, these, those; daha: small, smaller …; simdi: swimming …)
    if (g.maskot || g.iyelik || g.miknatis || g.yakin || g.daha || g.simdi || g.nerede || g.bircok || g.kimde || g.bugun) return [];   // the older games; a new one says sorusuz in the register
    // a word that a question etap (tur: 'balon') of the same station also has: its questions are that etap's (Ada 4 · Baş ve
    // Gövde: Efe ile Vücut Isıtma, then Baş ve Gövde Sorma with the same words)
    const st = ada.istasyonlar.find(o => o.gruplar.includes(g));
    const balonda = new Set(g.tur === 'balon' || !st ? [] : st.gruplar.filter(o => o.tur === 'balon').flatMap(o => o.kelimeler.map(w => bare(w[0]))));
    const words = new Set(g.kelimeler.map(w => bare(w[0])).filter(w => !balonda.has(w)));
    return (window.englishSorular?.[ada.id] || []).flatMap(stop => stop.sorular.map((q, n) => ({ ...q, id: ada.id + '/' + stop.id + ':' + n })))
      .filter(q => q.balon && words.has(bare(q.etap || q.k?.[0])));
  }

  /* ---------- the island's game ---------- */
  const oyunOf = ada => window.englishOyun?.[ada.id];
  const dunyaAcik = (ada, d) => { const st = ada.istasyonlar.find(s => s.id === d.istasyon); return devAll() || !!(st && finished(ada, st)); };
  const oyunAcik = ada => !!oyunOf(ada)?.dunyalar.some(d => dunyaAcik(ada, d));
  const oyunOynandi = ada => Object.values(progress.oyun[ada.id]?.bolum || {}).some(row => row.yildiz > 0);
  const oyunKayit = ada => (progress.oyun[ada.id] ||= { bolum: {}, kelime: {} });
  // what opens the game: the stations of its worlds
  const oyunKilit = ada => (oyunOf(ada)?.dunyalar || []).map(d => ada.istasyonlar.find(s => s.id === d.istasyon)?.ad).filter(Boolean).join(', ') +
    ' istasyonunun bütün etaplarını bitirince açılır.';

  /* ---------- the bay ---------- */
  const stationNow = ada => ada.istasyonlar.findIndex(st => ready(st) && stAcik(ada, st) && !finished(ada, st));
  kesifHaritasi.koy({
    id: 'eng1', kart: 'eng1-card', ad: 'English Koyu', lead: 'İngilizce · 8-12 yaş', simge: '🇬🇧', tema: 'ingilizce',
    hazirla: load,
    yakinda: () => !adalar.some(ada => ada.istasyonlar.some(ready)),
    adalar: () => adalar.map(ada => {
      // the Test station (serbest) counts for nothing
      const list = ada.istasyonlar.filter(st => ready(st) && !st.serbest);
      const all = list.reduce((sum, st) => sum + etaplar(st).length, 0), got = list.reduce((sum, st) => sum + done(ada, st), 0);
      return { ad: ada.ad, simge: ada.simge, not: got + ' / ' + all + ' etap', durum: list.length && list.every(st => finished(ada, st)) ? 'done' : list.length ? 'now' : 'locked' };
    }),
    duraklar: k => {
      const ada = adalar[k], now = stationNow(ada);
      const list = ada.istasyonlar.map((st, n) => ({
        simge: st.simge, ad: st.ad, etiket: ada.ad + ', ' + st.ad,
        not: !ready(st) ? 'Yakında' : !stAcik(ada, st) ? '🔒 ' + etaplar(st).length + ' etap' : done(ada, st) + ' / ' + etaplar(st).length + ' etap',
        durum: !ready(st) || !stAcik(ada, st) ? 'locked' : finished(ada, st) ? 'done' : n === now ? 'now' : 'open',
        kilit: stKilit(ada, st)
      }));
      // the island's game, its last stop
      const oyun = oyunOf(ada);
      if (oyun) {
        const open = oyunAcik(ada);
        list.push({ simge: oyun.simge || '🎮', ad: oyun.ad, etiket: ada.ad + ', ' + oyun.ad, not: open ? '🎮 Oyun' : '🔒 Oyun',
          durum: !open ? 'locked' : oyunOynandi(ada) ? 'done' : 'open', kilit: oyunKilit(ada) });
      }
      return list;
    },
    ac: (k, n) => {
      const ada = adalar[k];
      if (n === ada.istasyonlar.length) { if (oyunAcik(ada)) openOyun(ada); return; }
      if (ready(ada.istasyonlar[n]) && stAcik(ada, ada.istasyonlar[n])) openStation(ada, ada.istasyonlar[n]);
    },
    kilit: () => 'Bu ada hazırlanıyor. Yakında!',
    panel(level, k) {
      const { sonraki, kutu } = kesifHaritasi.parca;
      const ada = adalar[level === 'ada' ? k : 0];
      if (!ada) return null;
      const n = stationNow(ada), st = ada.istasyonlar[n >= 0 ? n : 0];
      const parts = [];
      if (ready(st)) {
        const e = Math.min(done(ada, st), etaplar(st).length - 1);
        parts.push(sonraki('▶', finished(ada, st) ? 'Yeniden bak' : 'Sıradaki', st.simge + ' ' + st.ad + ' · ' + (e + 1) + '. Etap', () => openStation(ada, st)));
      }
      if (oyunAcik(ada)) parts.push(sonraki(oyunOf(ada).simge || '🎮', 'Oyun', oyunOf(ada).ad, () => openOyun(ada)));
      const all = ada.istasyonlar.filter(ready);
      parts.push(kutu('<strong>' + esc(ada.simge + ' ' + ada.ad) + '</strong><small>' + esc(ada.bolum || '') + '</small>' +
        all.map(s => '<small>' + esc(s.simge + ' ' + s.ad) + ': ' + done(ada, s) + ' / ' + etaplar(s).length + ' etap</small>').join('') +
        '<small>Bir istasyona dokununca etapları açılır. Her etap kelimelerini resim ve sesle tanıtır; bir etap bitince sıradaki açılır. ' +
        'Öteki istasyonlar yakında geliyor.</small>'));
      return parts;
    }
  });

  /* ---------- a station: its etaps ---------- */
  function openStation(ada, st, justDone = -1) {
    cancel?.();
    cancel = null;
    if (!dialog.open) dialog.showModal();
    dialog.dataset.mode = 'oyun';
    const list = etaplar(st), got = done(ada, st);
    const now = Math.min(got, list.length - 1);
    // the etaps' round pictures and the first card of each etap are fetched now, while the child looks at the path
    // and of a character's game (karakter.js) that is the next etap, her first moves: in when the child presses it
    if (list[now]?.kol && typeof englishKol !== 'undefined') englishKol.hazirla();
    if (list[now]?.eylem && typeof englishEylem !== 'undefined') englishEylem.hazirla();
    if (list[now]?.teneffus && typeof englishTeneffus !== 'undefined') englishTeneffus.hazirla();
    if (list[now]?.govde && typeof englishGovde !== 'undefined') englishGovde.hazirla();
    if (list[now]?.sinifta && typeof englishSinifta !== 'undefined') englishSinifta.hazirla();
    if (list[now]) kaydi(list[now])?.motor?.hazirla?.();      // a game of the register
    ingilizceOyunlari.resimHazir(list.flatMap(g => [g.kapak || kartlar(g)[0]?.resim, kartlar(g)[0]?.resim]).filter(Boolean).map(RESIM));
    stage.innerHTML = '<div class="en-etaplar"><p class="en-ust">' + esc(ada.simge + ' ' + ada.ad) + '</p><h2 id="eng1-prompt" tabindex="-1">' + esc(st.simge + ' ' + st.ad) + '</h2>' +
      '<p class="en-alt">' + got + ' / ' + list.length + ' etap' + (got >= list.length ? ' · 🎉 Bütün etapları bitirdin!' : '') + '</p>' +
      '<svg class="en-cizgi" aria-hidden="true"></svg><div class="en-yol"></div></div>';
    const path = stage.querySelector('.en-yol');
    list.forEach((g, n) => {
      const open = etapOpen(ada, st, n), isDone = n < got;
      const b = document.createElement('button');
      b.type = 'button';
      // the etap's kind (the owner): a game etap is a crystal (its name is the game's, oyunAdi; a final says Final), a word etap
      // stays round, their outline's colour telling the state (koy.css); a story, a question etap (tur: 'balon'), a chat and a train
      // are drawn (etap-ikonlari.js: an oyster, a sea bubble, a shell, an engine with the etap's vagonlar words).
      const oyun = g.harfler || g.sayilar || g.renkler || g.sekiller || g.zit || g.yon || g.pusula || g.baykus || g.agac || g.degnek || g.bebek || g.koala || g.yuz || g.govde || g.kol || g.eylem || g.zamir || g.iyelik || g.mikser || g.hasat || g.sofra || g.icecek || g.miknatis || g.evde || g.kuyruk || g.hareketler || g.doga || g.yakin || g.daha || g.simdi || g.odalar || g.mutfak || g.oturma || g.yatak || g.okul || g.sinifta || g.teneffus || g.nerede || g.bircok || g.kimde || g.gunler || g.saat || g.aylar || g.parti || g.bugun || kaydi(g);
      const tur = g.hikaye ? 'hikaye' : g.sohbet ? 'sohbet' : g.tren ? 'tren' : oyun ? 'oyun' : g.tur === 'balon' ? 'balon' : '';
      const TUR = { hikaye: ['📖', 'Hikâye'], sohbet: ['🔊', 'Sohbet'], tren: ['🚂', 'Tren'], balon: ['💬', 'Balon'],
        oyun: g.final ? ['🏁', 'Final'] : ['🎮', 'Oyun'] }[tur];
      // a story, a chat, a question etap and a train are drawn as a picture of their own (etap-ikonlari.js); state: a halo
      // a word etap with Konuşan Balonlar questions (and a cut-out picture) is drawn as the speech bubbles too, its label unchanged
      const balonlu = !tur && g.ikon && sorulari(ada, g).length > 0;
      const ciz = typeof englishEtapIkon !== 'undefined' && englishEtapIkon[balonlu ? 'balon' : tur];
      const sekilli = tur && !ciz && tur !== 'tren';
      // en: '' (Ada 3's Family · Aile, whose name holds its English already): no English line
      const adi = tur === 'oyun' && g.oyunAdi ? g.oyunAdi : g.ad, ingilizce = tur === 'oyun' && g.oyunAdi ? (g.en === '' ? '' : g.en || g.ad) : g.en;
      b.className = 'en-etap ' + (n % 2 ? 'sag' : 'sol') + (tur ? ' tur-' + tur : balonlu ? ' tur-balon' : '') + (sekilli ? ' sekilli' : '') + (ciz ? ' ikonlu' : '') + (isDone ? ' done' : n === now ? ' now' : '') + (open ? '' : ' locked') + (n === justDone ? ' pop' : '');
      b.style.setProperty('--n', n);
      b.dataset.cue = '';
      b.setAttribute('aria-label', (n + 1) + '. Etap' + (TUR ? ', ' + TUR[1] : '') + ', ' + adi + (isDone ? ', bitti' : open ? '' : ', kilitli'));
      // a letter etap's round picture is its first letter (the final's a flag)
      const resim = kaydi(g)?.motor ? kaydi(g).motor.rozet(g)
        : g.harfler ? '<b class="en-harf" style="--c:' + HARF_RENK[n % HARF_RENK.length] + '" lang="en">' + esc(g.final ? '🏁' : g.harfler[0]) + '</b>'
        : g.sayilar ? '<b class="en-harf" style="--c:' + HARF_RENK[n % HARF_RENK.length] + '" lang="en">' + esc(g.final ? '🏁' : g.sayilar[0]) + '</b>'
        : g.renkler && typeof englishRenkler !== 'undefined' ? '<span class="en-renk">' + englishRenkler.rozet(g.renkler) + '</span>'
        : g.sekiller && typeof englishAtolye !== 'undefined' ? '<span class="en-renk">' + englishAtolye.rozet(g.sekiller) + '</span>'
        : g.yon && typeof englishKostebek !== 'undefined' ? englishKostebek.rozet()
        : g.pusula && typeof englishGemi !== 'undefined' ? englishGemi.rozet()
        : g.baykus && typeof englishBaykus !== 'undefined' ? englishBaykus.rozet(g.baykus)
        : g.agac && typeof englishAileAgaci !== 'undefined' ? englishAileAgaci.rozet()
        : g.degnek && typeof englishDegnek !== 'undefined' ? englishDegnek.rozet()
        : g.bebek && typeof englishBebek !== 'undefined' ? englishBebek.rozet()
        : g.koala && typeof englishKoala !== 'undefined' ? englishKoala.rozet(g.koala)
        : g.yuz && typeof englishYuz !== 'undefined' ? englishYuz.rozet()
        : g.govde && typeof englishGovde !== 'undefined' ? englishGovde.rozet()
        : g.kol && typeof englishKol !== 'undefined' ? englishKol.rozet()
        : g.eylem && typeof englishEylem !== 'undefined' ? englishEylem.rozet()
        : g.iyelik && typeof englishIyelik !== 'undefined' ? englishIyelik.rozet(g.iyelik === 2 ? 'sahip' : '')
        : g.mikser && typeof englishMikser !== 'undefined' ? englishMikser.rozet()
        : g.hasat && typeof englishHasat !== 'undefined' ? englishHasat.rozet()
        : g.sofra && typeof englishSofra !== 'undefined' ? englishSofra.rozet(g.kelimeler[1]?.[0])
        : g.icecek && typeof englishIcecek !== 'undefined' ? englishIcecek.rozet()
        : g.evde && typeof englishEvde !== 'undefined' ? englishEvde.rozet(g.evde)
        : g.kuyruk && typeof englishKuyruk !== 'undefined' ? englishKuyruk.rozet()
        : g.hareketler && typeof englishHareketler !== 'undefined' ? englishHareketler.rozet()
        : g.yakin && typeof englishYakin !== 'undefined' ? englishYakin.rozet()
        : g.daha && typeof englishDaha !== 'undefined' ? englishDaha.rozet()
        : g.simdi && typeof englishSimdi !== 'undefined' ? englishSimdi.rozet()
        : g.odalar && typeof englishOdalar !== 'undefined' ? englishOdalar.rozet()
        : g.mutfak && typeof englishMutfak !== 'undefined' ? englishMutfak.rozet()
        : g.oturma && typeof englishOturma !== 'undefined' ? englishOturma.rozet()
        : g.yatak && typeof englishYatak !== 'undefined' ? englishYatak.rozet()
        : g.okul && typeof englishOkul !== 'undefined' ? englishOkul.rozet()
        : g.sinifta && typeof englishSinifta !== 'undefined' ? englishSinifta.rozet()
        : g.teneffus && typeof englishTeneffus !== 'undefined' ? englishTeneffus.rozet()
        : g.nerede && typeof englishNerede !== 'undefined' ? englishNerede.rozet()
        : g.bircok && typeof englishBircok !== 'undefined' ? englishBircok.rozet()
        : g.kimde && typeof englishKimde !== 'undefined' ? englishKimde.rozet()
        : g.gunler && typeof englishGunler !== 'undefined' ? englishGunler.rozet()
        : g.saat && typeof englishSaat !== 'undefined' ? englishSaat.rozet()
        : g.aylar && typeof englishAylar !== 'undefined' ? englishAylar.rozet(g)
        : g.parti && typeof englishParti !== 'undefined' ? englishParti.rozet()
        : g.bugun && typeof englishBugun !== 'undefined' ? englishBugun.rozet(g)
        : g.doga && typeof englishDoga !== 'undefined' ? englishDoga.rozet()
        : g.miknatis && typeof englishMiknatis !== 'undefined' ? englishMiknatis.rozet(g.miknatis)
        : g.zamir === 4 && typeof englishYarisma !== 'undefined' ? englishYarisma.rozet()
        : g.zamir && typeof englishZamir !== 'undefined' ? englishZamir.rozet(g.zamir === 5 ? 'not' : g.zamir === 3 ? 'soru' : g.zamir === 2 ? 'be' : 'zamir')
        : etapMacerasi(ada, st, n) ? '<b class="en-harf" style="--c:' + HARF_RENK[n % HARF_RENK.length] + '">' + esc(etapMacerasi(ada, st, n).simge) + '</b>'
        : '<img src="' + esc(RESIM(kapak(g))) + '" alt="" draggable="false">';
      const ikon = ciz && (tur === 'tren' ? ciz(g.vagonlar) : ciz(RESIM(g.ikon || kapak(g)), !!g.ikon));
      b.innerHTML = '<span class="en-daire">' + (tur === 'hikaye' && !ikon ? '<i class="en-kapak" aria-hidden="true"></i>' : '') +
        '<span class="en-icerik">' + (ikon || resim) + '</span>' + (n === now && !isDone ? '<b class="en-ben" aria-hidden="true">' + esc(activeProfile?.icon || '🦊') + '</b>' : '') +
        '</span>' +
        // the etap's number sits in its card, in the kind's colour (koy.css --vurgu); the icon has no badge (0.278.0, the owner)
        '<span class="en-ad"><b class="en-no" aria-hidden="true">' + (n + 1) + '</b><span class="en-yazi"><small>' + esc(adi) + '</small>' +
        (ingilizce ? '<em lang="en">' + esc(ingilizce) + '</em>' : '') + '</span></span>';
      b.onclick = () => {
        if (!open) { playCue('retry', { gain: 0.5 }); fx.bump(b, 'denied'); return; }
        playCue('tap');
        openEtap(ada, st, n);
      };
      path.append(b);
    });
    // the island's game, after the last etap of a station that has a world in it
    const dunya = oyunOf(ada)?.dunyalar.find(d => d.istasyon === st.id);
    if (dunya && typeof englishKosu !== 'undefined') {
      const open = dunyaAcik(ada, dunya), yeni = open && justDone === list.length - 1;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'en-oyun' + (open ? '' : ' locked') + (yeni ? ' yeni' : '');
      b.setAttribute('aria-label', oyunOf(ada).ad + (open ? '' : ', kilitli'));
      b.innerHTML = '<span class="en-daire en-oyun-daire"><canvas width="184" height="184" aria-hidden="true"></canvas><i class="en-durum" aria-hidden="true">' + (open ? '🎮' : '🔒') + '</i></span>' +
        '<span class="en-ad"><strong>' + esc(oyunOf(ada).ad) + '</strong><small>' + (yeni ? '🎉 Oyun açıldı!' : open ? 'Öğrendiklerinle oyna!' : 'Bütün etapları bitirince açılır') + '</small></span>';
      englishKosu.rozet(b.querySelector('canvas'));
      b.onclick = () => {
        if (!open) { playCue('retry', { gain: 0.5 }); fx.bump(b, 'denied'); return; }
        playCue('tap');
        openOyun(ada);
      };
      stage.querySelector('.en-etaplar').append(b);
    }
    if (justDone >= 0) {
      playCue(got >= list.length ? 'island' : 'correct');
      if (typeof fx.confetti === 'function') fx.confetti(dialog);
    }
    yolCiz(stage.querySelector('.en-etaplar'), Math.min(got, list.length - 1), got >= list.length);
    requestAnimationFrame(() => stage.querySelector('.en-oyun.yeni, .en-etap.now, .en-etap.pop')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
  }

  // the path scrolls the window to the etap now, and a game that came into it stayed scrolled (its × out of the screen on a phone held
  // sideways, 25.12.2026): whatever comes new into the stage starts at the top; the path then scrolls itself, a frame later
  new MutationObserver(() => { dialog.scrollTop = 0; }).observe(stage, { childList: true });

  // the path (the owner): a soft dashed S-curve from each picture's centre to the next one's (and on to the island's game),
  // leaving and entering every picture straight down, so it bends in the gap between two rows and never runs behind a card; it
  // lies under everything. The part the child has walked (up to the etap they are on) is warm gold, the rest pale. A name that
  // does not fit its card on one line shrinks a little (16px down to 13px); one still too long gets its card under the picture (genis). Drawn again whenever the path's size changes.
  function yolCiz(kutu, simdi, hepsi) {
    const svg = kutu.querySelector('.en-cizgi');
    const merkez = el => {
      let x = el.offsetWidth / 2, y = el.offsetHeight / 2;
      for (let e = el; e && e !== kutu; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
      return [x, y];
    };
    const ciz = () => {
      kutu.querySelectorAll('.en-etap .en-ad small').forEach(el => {
        const etap = el.closest('.en-etap');
        etap.classList.remove('genis');
        el.style.fontSize = '';
        for (let px = 16; el.scrollWidth > el.clientWidth && px > 13; ) el.style.fontSize = (px -= .5) + 'px';
        // a name too long even at 13px: its card goes under the picture, across the row (the only names that do)
        if (el.scrollWidth > el.clientWidth) {
          el.style.fontSize = ''; etap.classList.add('genis');
          for (let px = 16; el.scrollWidth > el.clientWidth && px > 13; ) el.style.fontSize = (px -= .5) + 'px';
        }
      });
      const noktalar = [...kutu.querySelectorAll('.en-etap .en-daire, .en-oyun .en-daire')].map(merkez);
      const oyunAcik = !!kutu.querySelector('.en-oyun:not(.locked)');
      svg.setAttribute('viewBox', '0 0 ' + kutu.offsetWidth + ' ' + kutu.offsetHeight);
      let yuruk = '', kalan = '';
      for (let i = 1; i < noktalar.length; i++) {
        const [x1, y1] = noktalar[i - 1], [x2, y2] = noktalar[i], k = (y2 - y1) * .7;
        const d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'C' + x1.toFixed(1) + ' ' + (y1 + k).toFixed(1) + ' ' + x2.toFixed(1) + ' ' + (y2 - k).toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
        const yurundu = i <= simdi || (hepsi && (i < noktalar.length - 1 || oyunAcik));
        if (yurundu) yuruk += d; else kalan += d;
      }
      svg.innerHTML = '<path class="en-kalan" d="' + kalan + '"/><path class="en-yuruk" d="' + yuruk + '"/>';
    };
    ciz();
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => ciz()).observe(kutu);
    document.fonts?.ready.then(ciz);
  }

  // a Test etap (macera: n): one of the mini-games of app/english/macera-*.js (englishMacera.bolumler[n]); they were played
  // between the Selamlaşma etaps until the owner moved them into the Test station
  function etapMacerasi(ada, st, n) {
    const g = etaplar(st)[n];
    return g && g.macera !== undefined && typeof englishMacera !== 'undefined' ? englishMacera.bolumler[g.macera] || null : null;
  }
  function openMacera(ada, st, n) {
    cancel?.();
    dialog.dataset.mode = 'macera';
    const oyun = etapMacerasi(ada, st, n);
    const kayit = progress.macera[oyun.id] ||= { gecmis: {} };
    cancel = englishMacera.oyna(stage, oyun, kayit, save, () => {
      if (done(ada, st) === n) progress.etap[stKey(ada, st)] = n + 1;
      save();
    }, () => openStation(ada, st, n));
  }

  /* ---------- an etap: its tanıtım kartları ---------- */
  function openEtap(ada, st, n) {
    if (etapMacerasi(ada, st, n)) { openMacera(ada, st, n); return; }
    const g = etaplar(st)[n], questions = sorulari(ada, g);
    const finish = () => {
      cancel = null;
      const first = done(ada, st) === n;
      if (first) { progress.etap[stKey(ada, st)] = n + 1; save(); }
      openStation(ada, st, first ? n : -1);
    };
    // a letter etap (Alfabe): the piano, then the slingshot; a letter's tries are saved against 'english-1/alfabe:A'
    if (g.harfler) {
      cancel = englishAlfabe.oyna({
        stage, harfler: g.harfler, final: !!g.final, baslik: (n + 1) + '. Etap',
        sonuc: (h, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + h] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
        bitti: finish
      });
      return;
    }
    // a number etap (Sayılar): the piano, then the frog; a number's first tries are saved against 'english-1/sayilar:14'
    if (g.sayilar) {
      cancel = englishSayilar.oyna({
        stage, sayilar: g.sayilar, final: !!g.final, baslik: (n + 1) + '. Etap',
        sonuc: (x, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + x] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
        bitti: finish,
        // the final lost (the frog fell into the water): back to the etaps, the etap not done
        vazgec: () => { cancel = null; openStation(ada, st); }
      });
      return;
    }
    // a shape etap (Şekiller): Kunduzun Atölyesi (app/english/atolye.js), then Kunduzun Köprüsü (app/english/kopru.js), whose
    // Next Stage ▶ ends the etap
    if (g.sekiller && typeof englishAtolye !== 'undefined') {
      const baslik = (n + 1) + '. Etap';
      // then Kunduzun Köprüsü with the same shapes; a shape's first try is saved against 'english-2/sekiller:triangle'
      const kopru = () => {
        if (typeof englishKopru === 'undefined') return finish();
        cancel = englishKopru.oyna({ stage, sekiller: g.sekiller, baslik: baslik + ' · Kunduzun Köprüsü', bitti: finish,
          sonuc: (sekil, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + sekil] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishAtolye.oyna({ stage, sekiller: g.sekiller, kelimeler: g.kelimeler, baslik: baslik + ' · Kunduzun Atölyesi', bitti: kopru });
      return;
    }
    // an opposites etap (Zıt Kavramlar): Büyücünün Sihri (app/english/bardak.js), the wands change the cup; its Next Stage ▶
    // ends the etap
    if (g.zit && typeof englishBardak !== 'undefined') {
      // then Sihirli Yol (app/english/iksir.js) when the etap has a path (yol: n); an obstacle's first try is saved against
      // 'english-2/zit:big'
      const yol = () => {
        if (!g.yol || typeof englishIksir === 'undefined') return finish();
        cancel = englishIksir.oyna({ stage, yol: g.yol, kelimeler: g.kelimeler, baslik: (n + 1) + '. Etap · Sihirli Yol', bitti: finish,
          sonuc: (z, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + z] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishBardak.oyna({ stage, zitler: g.zit, kelimeler: g.kelimeler, baslik: (n + 1) + '. Etap · Büyücünün Sihri', bitti: yol });
      return;
    }
    // a direction etap (Konum ve Yönler, yon: true): Köstebeğin Bahçesi (app/english/kostebek.js), the mole goes where the child
    // presses; its Next Stage ▶ opens Karanlık Tünel, whose Next Stage ▶ ends the etap. A step's first try in the maze is saved
    // against 'english-2/konum:up'
    if (g.yon && typeof englishKostebek !== 'undefined') {
      const baslik = (n + 1) + '. Etap';
      const tunel = () => {
        cancel = englishKostebek.oyna({ stage, yon: 2, baslik: baslik + ' · Karanlık Tünel', bitti: finish,
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishKostebek.oyna({ stage, yon: 1, kelimeler: g.kelimeler, baslik: baslik + ' · Köstebeğin Bahçesi', bitti: tunel });
      return;
    }
    // a compass etap (Konum ve Yönler, pusula: true): Pusula Gemisi (app/english/gemi.js), the ship sails where the child presses;
    // its Next Stage ▶ opens Dalgalardan Kaçış, whose Next Stage ▶ ends the etap. A round's first try is saved against
    // 'english-2/konum:north'
    // an owl etap (Test, baykus: the id of a Duygular etap's words, its index in that station): the owl whose face changes with the
    // words (app/english/baykus.js); its Next Stage ▶ ends the etap
    if (g.baykus !== undefined && typeof englishBaykus !== 'undefined') {
      const kaynak = ada.istasyonlar.find(s => s.id === g.baykus[0])?.gruplar[g.baykus[1]];
      cancel = englishBaykus.oyna({ stage, kelimeler: (kaynak?.kelimeler || []).map(k => [k[0], k[1]]),
        baslik: (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad), bitti: finish });
      return;
    }
    if (g.pusula && typeof englishGemi !== 'undefined') {
      const baslik = (n + 1) + '. Etap';
      const kacis = () => {
        cancel = englishGemi.oyna({ stage, yon: 2, baslik: baslik + ' · Dalgalardan Kaçış', bitti: finish,
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishGemi.oyna({ stage, yon: 1, kelimeler: g.kelimeler, baslik: baslik + ' · Pusula Gemisi', bitti: kacis });
      return;
    }
    // a colour etap (Renkler): the chameleon eats the colours' cherries; their Next Stage ▶ opens Bukalemunu Sakla! (app/english/sakla.js),
    // whose Next Stage ▶ ends the etap
    if (g.renkler && typeof englishRenkler !== 'undefined') {
      const baslik = (n + 1) + '. Etap';
      // then Bukalemunu Sakla! with the same colours; a colour's first try is saved against 'english-2/renkler:red'
      const sakla = () => {
        if (typeof englishSakla === 'undefined') return finish();
        cancel = englishSakla.oyna({ stage, renkler: g.renkler, baslik: baslik + ' · Bukalemunu Sakla!', bitti: finish,
          sonuc: (renk, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + renk] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishRenkler.oyna({ stage, renkler: g.renkler, kelimeler: g.kelimeler, baslik: baslik + ' · Renkli Bukalemun', bitti: sakla });
      return;
    }
    // a train (tren: n): sefer n of the island's tren.js (every sefer has ekran: 'istasyon' now, app/english/istasyon-tren.js; a sefer with ekran: 'istasyon' plays on the new
    // İstasyon Treni screen, app/english/istasyon-tren.js); a question's first tries are saved against 'english-1/tren-<n>:<i>'.
    // A Final Treni etap (no cards) plays it at once; an etap with cards (Ada 2) plays it after them.
    const sefer = g.tren && typeof englishFinalTren !== 'undefined' && window.englishTrenler?.[ada.id]?.[g.tren];
    const tren = () => {
      const ekran = sefer.ekran === 'istasyon' && typeof englishIstasyonTren !== 'undefined' ? englishIstasyonTren : englishFinalTren;
      cancel = ekran.oyna({
        stage, sefer, baslik: (n + 1) + '. Etap · ' + sefer.ad,
        id: i => ada.id + '/tren-' + g.tren + ':' + i,
        sonuc: (id, right) => { const row = progress.soru[id] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
        bitti: finish
      });
    };
    if (sefer && !kartlar(g).length) { tren(); return; }
    // a chat etap (sohbet): its adımlar in order, saved against 'english-1/sohbet-<id>:<n>' (the hearing) and ':<n>c' (the answer)
    const sohbet = g.sohbet && window.englishSohbetler?.[ada.id]?.[g.sohbet];
    if (sohbet && typeof englishSohbet !== 'undefined') {
      cancel = englishSohbet.oyna({
        stage, sohbet, baslik: (n + 1) + '. Etap · Canlı Sohbet',
        adimlar: sohbet.adimlar.map((q, i) => ({ ...q, id: ada.id + '/sohbet-' + g.sohbet + ':' + i })),
        sonuc: (id, right) => { const row = progress.soru[id] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
        bitti: finish
      });
      return;
    }
    // a story etap (hikaye): its kareler in the story's order, saved against 'english-1/hikaye-<id>:<n>'
    const hikaye = g.hikaye && window.englishHikayeler?.[ada.id]?.[g.hikaye];
    if (hikaye) {
      cancel = englishHikaye.oyna({
        stage, hikaye, maskot: activeProfile?.icon, baslik: (n + 1) + '. Etap · Hikâyeyi Tamamla',
        kareler: hikaye.kareler.map((k, i) => ({ ...k, id: ada.id + '/hikaye-' + g.hikaye + ':' + i })),
        sonuc: (q, right) => { const row = progress.soru[q.id] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
        bitti: finish
      });
      return;
    }
    // after the cards (or at once, for an etap whose cards have no pictures yet): its questions, then its train
    const sonra = skipped => {
        cancel = null;
        // an etap with a train: the train after the cards and their questions (⏭ too)
        if (sefer && !questions.length) { tren(); return; }
        // skipping the cards (⏭) goes to the questions when there are any, else back to the etaps without finishing it
        if (!questions.length) { if (skipped) openStation(ada, st); else finish(); return; }
        // a round asks every question of the etap (as many as the owner wrote): one of every word first, then the others, all in
        // a new order every time
        const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
        const byWord = new Map();
        for (const q of mix(questions)) { const w = bare(q.k?.[0]); if (!byWord.has(w)) byWord.set(w, []); byWord.get(w).push(q); }
        const firsts = [...byWord.values()].map(list => list[0]);
        const rest = mix(questions.filter(q => !firsts.includes(q)));
        const mixed = [...mix(firsts), ...rest];
        cancel = englishBalon.oyna({
          stage, sorular: mixed, maskot: activeProfile?.icon, baslik: (n + 1) + '. Etap · Konuşan Balonlar',
          sonuc: (q, right) => { const row = progress.soru[q.id] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
          bitti: sefer ? tren : finish
        });
    };
    // a game of the register: its tanıtım; its Next Stage ▶ (or Atla) opens its sınama (a word's first try saved against '<ada>/<istasyon>:<word>')
    const motor = kaydi(g)?.motor;
    if (motor) {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = motor.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      if (motor.tanitimsiz) return sinama();      // no tanıtım: a Kural Kartı, then the questions (hergun.js)
      cancel = motor.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // a mascot etap (maskot: true: Ada 1's owl and panda, Ada 3's raccoon): the mascot whose face changes with the etap's words
    // (app/english/baykus.js) is its tanıtım, in place of the cards (⏭ Atla goes on to the sınama); then its sinama (Baykuş Nasıl
    // Hissediyor?, Panda Nasıl Hissediyor?, Rakun Nasıl Biri?): its questions in the same room (a word's first try is saved against
    // 'english-1/duygular:happy'). Its Konuşan Balonlar questions are the next etap (tur: 'balon'), never this one (ingilizceoyunlar.md)
    // baykus2: true, Baykuşun Duyguları (app/english/baykus2.js); panda2: true, Pandanın Hisleri (app/english/panda2.js): games of their own
    const maskotOyunu = g.panda2 && typeof englishPanda2 !== 'undefined' ? englishPanda2
      : g.baykus2 && typeof englishBaykus2 !== 'undefined' ? englishBaykus2 : null;
    if (maskotOyunu) {
      const kelimeler = g.kelimeler.map(k => [k[0], k[1]]);
      const sinama = () => {
        cancel = maskotOyunu.sor({ stage, kelimeler, baslik: (n + 1) + '. Etap · ' + g.sinama, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = maskotOyunu.oyna({ stage, kelimeler, baslik: (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad), bitti: sinama });
      return;
    }
    if (g.maskot && typeof englishBaykus !== 'undefined') {
      const kelimeler = g.kelimeler.map(k => [k[0], k[1]]);
      const sinama = () => {
        cancel = englishBaykus.sor({ stage, kelimeler, baslik: (n + 1) + '. Etap · ' + g.sinama, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishBaykus.oyna({ stage, kelimeler, baslik: (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad), bitti: g.sinama ? sinama : () => sonra(false) });
      return;
    }
    // a family tree etap (Ada 3 · Aile, agac: 1 or 2): Aile Ağacı (app/english/aile-agaci.js) is its tanıtım (⏭ Atla goes on to Kim O?); its Next Stage ▶ goes
    // on to Kim O? (app/english/kapi.js: the family rings at Efe's door), then to the etap's questions, if it has any. A person's
    // first try at the door is saved against 'english-3/aile:kapi-<id>'
    if (g.agac && typeof englishAileAgaci !== 'undefined') {
      const kimO = () => {
        if (typeof englishKapi === 'undefined') return sonra(false);
        cancel = englishKapi.oyna({ stage, agac: g.agac, baslik: (n + 1) + '. Etap · Kim O?', bitti: () => sonra(false),
          sonuc: (id, right) => { const row = progress.soru[ada.id + '/' + st.id + ':kapi-' + id] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishAileAgaci.oyna({ stage, agac: g.agac, kelimeler: g.kelimeler, baslik: (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad), bitti: kimO });
      return;
    }
    // a wand etap (Ada 3 · Dış Görünüş, degnek: true): Sihirli Değnek Atölyesi (app/english/degnek.js) is its tanıtım, the pairs
    // of opposites; its Next Stage ▶ opens the same room's questions (a word's first try is saved against 'english-3/gorunus:tall'),
    // whose Next Stage ▶ goes on to the etap's questions, if it has any
    if (g.degnek && typeof englishDegnek !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishDegnek.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishDegnek.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // a doll etap (Ada 3 · Dış Görünüş, bebek: true): Babaannenin Oyuncak Atölyesi (app/english/bebek.js) is its tanıtım, all
    // eleven patterns at once; its Next Stage ▶ opens the same room's 9 questions (a pattern's first try is saved against
    // 'english-3/gorunus:blue eyes'), whose Next Stage ▶ goes on to the etap's questions, if it has any
    if (g.bebek && typeof englishBebek !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishBebek.oyna({ stage, asama: 2, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishBebek.oyna({ stage, asama: 1, baslik, bitti: sinama });
      return;
    }
    // a koala etap (Ada 3 · Kıyafetler, koala: 1 or 2): Koalanın Gardırobu (app/english/koala.js) is its tanıtım, the child dresses
    // the koala; its Next Stage ▶ opens the same stage's 6 questions (a word's first try is saved against 'english-3/kiyafet:coat'),
    // whose Next Stage ▶ goes on to the etap's questions, if it has any
    if (g.koala && typeof englishKoala !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishKoala.oyna({ stage, asama: 2, etap: g.koala, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishKoala.oyna({ stage, asama: 1, etap: g.koala, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // a face etap (Ada 4 · Yüz, yuz: true): Efe'nin Aynası (app/english/yuz.js) is its tanıtım, the child presses the seven buttons and Efe
    // plays each part; its Next Stage ▶ (or ⏭ Atla) opens the same mirror's 7 questions (a word's first try is saved against
    // 'english-4/yuz:ears'), whose Next Stage ▶ goes on to the etap's questions, if it has any
    if (g.yuz && typeof englishYuz !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishYuz.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishYuz.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // a head-and-body etap (Ada 4 · Baş ve Gövde, govde: true): Efe ile Vücut Isıtma (app/english/govde.js) is its tanıtım, the child presses
    // the seven buttons and Efe moves in the gym; its Next Stage ▶ (or Atla) opens the same gym's 6 questions (the word said with Efe's
    // move, the child picks its button; first tries saved as 'english-4/govde:head'), whose Next Stage ▶ goes on
    if (g.govde && typeof englishGovde !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishGovde.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishGovde.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // an arms-and-legs etap (Ada 4 · Kollar ve Bacaklar, kol: true): Ela ile Sabah Esnemesi (app/english/kol.js) is its tanıtım, the child
    // presses the eight buttons and Ela moves in her room; its Next Stage ▶ (or Atla) opens the same room's 8 questions (the word said with
    // Ela's move, the child picks its button; first tries saved as 'english-4/kollar:arms'), whose Next Stage ▶ goes on
    if (g.kol && typeof englishKol !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishKol.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishKol.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // a body moves etap (Ada 4 · Hareket Et!, eylem: true): Zeynep ile Parkta Oyun (app/english/eylem.js) is its tanıtım, the child
    // presses the six buttons and Zeynep makes the move in the park with its effect; its Next Stage ▶ (or Atla) opens the same park's
    // 6 questions (the word said with Zeynep's move, the child picks its button; first tries saved as 'english-4/hareket:touch'), whose
    // Next Stage ▶ goes on
    if (g.eylem && typeof englishEylem !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishEylem.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishEylem.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // a pronoun etap (Ada 3 · Kural İstasyonu, zamir: true): Spot Işığında Kim Var? (app/english/zamir.js) is its tanıtım, the
    // spotlight falls on whom each pronoun means; its Next Stage ▶ (or ⏭ Atla) opens the same stage's 8 questions (a pronoun's
    // first try is saved against 'english-3/kural:you2'), whose Next Stage ▶ goes on to the etap's questions, if it has any
    // (zamir: 2, Üç Renkli Spot: the same stage, am / is / are in three coloured lights; its first tries saved as 'kural:be-we'; zamir: 3, Soru Işığı:
    // questions and short answers, saved as 'kural:soru-she')
    // zamir: 5, Kısık Spot (not, between am / is / are and Soru Işığı; saved as 'kural:not-she')
    // zamir: 4, Spot Yarışması (app/english/yarisma.js, the owner's design pack): no tanıtım, its 10 questions at once (saved as 'kural:yar-sapka')
    // a possessive etap (Ada 4 · Kural İstasyonu, iyelik: true): Kimin Şapkası? (app/english/iyelik.js) is its tanıtım (a light
    // slides from Efe to whose cap it is), its Next Stage ▶ (or ⏭ Atla) opens the same stage's 8 questions (a word's first try saved
    // against 'english-4/kural:iy-your2'); iyelik: 2, Renkli Şapkalar: the same stage, 's (Ela's pink hat), saved as 'kural:sa-ela'
    if (g.iyelik && typeof englishIyelik !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad), tur = g.iyelik === 2 ? 'sahip' : '';
      const sinama = () => {
        cancel = englishIyelik.oyna({ stage, asama: 2, tur, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishIyelik.oyna({ stage, asama: 1, tur, baslik, bitti: sinama });
      return;
    }
    // a fruit etap (Ada 5 · Meyveler, mikser: true): Meyve Suyu Mikseri (app/english/mikser.js) is its tanıtım (a fruit flies into the
    // blender, its juice is made, the fruit is shown big with its names); its Next Stage ▶ (or ⏭ Atla) opens the same kitchen's 8
    // questions (a fruit's first try saved against 'english-5/meyveler:apple')
    if (g.mikser && typeof englishMikser !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishMikser.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishMikser.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // a vegetable etap (Ada 5 · Sebzeler, hasat: true): Bahçede Hasat (app/english/hasat.js) is its tanıtım (a vegetable comes off
    // its place in the garden, is shown big with its names, goes into the basket); its Next Stage ▶ (or Atla) opens the same
    // garden's 8 questions (a vegetable's first try saved against 'english-5/sebzeler:tomato')
    if (g.hasat && typeof englishHasat !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishHasat.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishHasat.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // a meals etap (Ada 5 · Yemekler, sofra: true): Sofrayı Kur (app/english/sofra.js) is its tanıtım (the six foods come one by one
    // to the table, with their names); its Next Stage ▶ (or Atla) opens the same table's 6 questions (a food's first try saved
    // against 'english-5/yemekler:bread')
    if (g.sofra && typeof englishSofra !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishSofra.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishSofra.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // a drinks etap (Ada 5 · İçecekler, icecek: true): Mutfakta İçecekler (app/english/icecek.js) is its tanıtım (a drink pressed, its
    // tool fills the glass, its names float over it); its Next Stage ▶ (or Atla) opens the same kitchen's 6 questions (a drink's first
    // try saved against 'english-5/icecekler:water')
    if (g.icecek && typeof englishIcecek !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishIcecek.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishIcecek.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // the animals' etaps (Ada 6 · Evde ve Çiftlikte, evde: 'ev' | 'ciftlik' | 'ada' | 'savan'): Evdeki / Çiftlikteki Dostlar, Ada ve Deniz, Orman ve Savan (app/english/evde.js) is its tanıtım (an animal pressed comes
    // to the middle, big and happy, with its names); its Next Stage ▶ (or Atla) opens the same room's 6 questions, the room empty (an
    // animal's first try saved against 'english-6/ciftlik:cat')
    if (g.evde && typeof englishEvde !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishEvde.oyna({ stage, yer: g.evde, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishEvde.oyna({ stage, yer: g.evde, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Kuyruğu Bul (Ada 6 · Vahşi Hayvanlar, kuyruk: true; app/english/kuyruk.js): its opening teaches tail, then 5 questions, whose tail is it;
    // an animal's first try is saved against 'english-6/vahsi:kuyruk-fox', apart from its word's own
    if (g.kuyruk && typeof englishKuyruk !== 'undefined') {
      const anahtar = w => ada.id + '/' + st.id + ':kuyruk-' + w;
      cancel = englishKuyruk.oyna({ stage, baslik: (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad), bitti: () => sonra(false),
        soruldu: w => { const r = progress.soru[anahtar(w)]; return r ? r.d + r.y : 0; },
        sonuc: (w, right) => { const row = progress.soru[anahtar(w)] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      return;
    }
    // Hayvanlar Harekette (Ada 6 · Hareketler, hareketler: true; app/english/hareketler.js): its tanıtım (a verb pressed, its animal does it);
    // its Next Stage ▶ (or Atla) opens the 5 questions (a verb's first try saved against 'english-6/hareketler:swim')
    if (g.hareketler && typeof englishHareketler !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishHareketler.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishHareketler.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Doğada Keşif (Ada 6 · Bitkiler, doga: true; app/english/doga.js): its tanıtım (a plant's word lights it up, eat and sleep are done by
    // animals); its Next Stage ▶ (or Atla) opens the 6 questions (a word's first try saved against 'english-6/bitkiler:tree')
    if (g.doga && typeof englishDoga !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishDoga.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishDoga.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Yakın mı, Uzak mı? (Ada 6 · Kural İstasyonu, yakin: true; app/english/yakin.js): the Kural Kartı of this / that / these / those, its tanıtım, then
    // 8 questions (a sentence's first try saved against 'english-6/kural:yakin-those-duck')
    if (g.yakin && typeof englishYakin !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishYakin.oyna({ stage, asama: 2, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishYakin.oyna({ stage, asama: 1, baslik, bitti: sinama });
      return;
    }
    // Daha Büyük Yap (Ada 6 · Kural İstasyonu, daha: true; app/english/daha.js): the Kural Kartı of -er, its tanıtım, then 6 questions (a word's first try
    // saved against 'english-6/kural:daha-smaller')
    if (g.daha && typeof englishDaha !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishDaha.oyna({ stage, asama: 2, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishDaha.oyna({ stage, asama: 1, baslik, bitti: sinama });
      return;
    }
    // Şimdi Ne Yapıyor? (Ada 6 · Kural İstasyonu, simdi: true; app/english/simdi.js): the Kural Kartı of -ing, then 7 questions, no tanıtım (a verb's first try
    // saved against 'english-6/kural:ing-fly')
    if (g.simdi && typeof englishSimdi !== 'undefined') {
      cancel = englishSimdi.oyna({ stage, baslik: (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad), bitti: () => sonra(false),
        sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      return;
    }
    // Işıkları Yak (Ada 7 · Odalar, odalar: true; app/english/odalar.js): its tanıtım (a word puts its room's light on); its Next Stage ▶ (or Atla) opens the
    // hide and seek, 5 questions (a word's first try saved against 'english-7/odalar:kitchen')
    if (g.odalar && typeof englishOdalar !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishOdalar.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishOdalar.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Pamuk'un Mutfak Bulmacası (Ada 7 · Mutfak, mutfak: true; app/english/mutfak.js): its tanıtım (a word or a thing pressed moves the thing, Pamuk comes to it);
    // its Next Stage ▶ (or Atla) opens the sınama, 8 questions (a word's first try saved against 'english-7/mutfak:cup')
    if (g.mutfak && typeof englishMutfak !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishMutfak.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishMutfak.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Oturma Odası (Ada 7 · Oturma Odası, oturma: true; app/english/oturma.js): its tanıtım (a word brings its thing to life); its Next Stage ▶ (or Atla) opens
    // the 6 questions (a word's first try saved against 'english-7/oturma:sofa')
    if (g.oturma && typeof englishOturma !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishOturma.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishOturma.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Okul Eşyaları (Ada 8 · Okul Eşyaları, okul: true; app/english/okul.js): its tanıtım (a word or a thing pressed: the thing does its own work); its Next Stage ▶
    // (or Atla) opens the 8 questions (a word's first try saved against 'english-8/esyalar:book')
    if (g.okul && typeof englishOkul !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishOkul.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishOkul.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Efe Sınıfta (Ada 8 · Sınıfta, sinifta: true; app/english/sinifta.js): its tanıtım (a word pressed: Efe makes the move); its Next Stage ▶
    // (or Atla) opens the 6 questions (a word's first try saved against 'english-8/sinifta:sit down')
    if (g.sinifta && typeof englishSinifta !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishSinifta.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishSinifta.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Teneffüste (Ada 8 · Teneffüste, teneffus: true; app/english/teneffus.js): its tanıtım (a word pressed, Efe makes the move with his ball); its Next Stage ▶ (or
    // Atla) opens the 5 questions (a word's first try saved against 'english-8/teneffus:kick')
    if (g.teneffus && typeof englishTeneffus !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishTeneffus.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishTeneffus.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Pamuk'un Yatak Odası (Ada 7 · Yatak Odası ve Banyo, yatak: true; app/english/yatak.js): its tanıtım (a word or a thing pressed moves the thing, Pamuk comes to it);
    // its Next Stage ▶ (or Atla) opens the sınama, 7 questions (a word's first try saved against 'english-7/yatak:soap')
    if (g.yatak && typeof englishYatak !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishYatak.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishYatak.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Pamuk Nerede? (Ada 7 · Kural İstasyonu, nerede: true; app/english/nerede.js): the Kural Kartı of in / on / under / next to, its tanıtım, then 8 questions
    // (each word twice, its first tries saved against 'english-7/kural:yer-in-1')
    if (g.nerede && typeof englishNerede !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishNerede.oyna({ stage, asama: 2, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishNerede.oyna({ stage, asama: 1, baslik, bitti: sinama });
      return;
    }
    // Bir mi, Çok mu? (Ada 7 · Kural İstasyonu, bircok: true; app/english/bircok.js): the Kural Kartı of There is / There are, then at once 8 questions
    // (its first tries saved against 'english-7/kural:var-cat-1', 'kural:var-cat-2')
    if (g.bircok && typeof englishBircok !== 'undefined') {
      cancel = englishBircok.oyna({ stage, baslik: (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad), bitti: () => sonra(false),
        sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      return;
    }
    // Kimde Ne Var? (Ada 8 · Kural İstasyonu, kimde: true; app/english/kimde.js: the rule of have / has in the garden): its tanıtım; its Next Stage ▶ (or Atla) opens its sınama (a word's
    // first try saved against english-8/kural:have)
    if (g.kimde && typeof englishKimde !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishKimde.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishKimde.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Haftanın Günleri (Ada 9 · Günler, gunler: true; app/english/gunler.js: the seven days on a week board, pages flying from a calendar): its tanıtım; its Next Stage ▶ (or Atla) opens its sınama (a word's
    // first try saved against english-9/gunler:Monday)
    if (g.gunler && typeof englishGunler !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishGunler.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishGunler.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Zaman Odası (Ada 9 · Saat, saat: true; app/english/saat.js: three clocks that show one time, and the window's sky): its tanıtım; its Next Stage ▶ (or Atla) opens its sınama (a word's
    // first try saved against english-9/saat:clock)
    if (g.saat && typeof englishSaat !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishSaat.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishSaat.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Ocak – Haziran, Temmuz – Aralık (Ada 9 · Aylar, aylar: true; app/english/aylar.js: the light of the house, the view and the board go from month to month): its tanıtım; its Next Stage ▶ (or Atla) opens its sınama (a word's
    // first try saved against english-9/aylar:January)
    if (g.aylar && typeof englishAylar !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishAylar.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishAylar.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Parti Zamanı (Ada 9 · Özel Günler, parti: true; app/english/parti.js: the things of a party come to life in the living room): its tanıtım; its Next Stage ▶ (or Atla) opens its sınama (a word's
    // first try saved against english-9/ozel-gunler:party)
    if (g.parti && typeof englishParti !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishParti.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishParti.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // Bugün, Şimdi, Saat Kaçta? (Ada 9 · Kural İstasyonu, bugun: true; app/english/bugun.js: the rule of today, now and at in Zaman Odası; the 2. etap, whose words have on: at, on, in): its tanıtım; its Next Stage ▶ (or Atla) opens its sınama (a word's
    // first try saved against english-9/kural:today)
    if (g.bugun && typeof englishBugun !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const sinama = () => {
        cancel = englishBugun.oyna({ stage, asama: 2, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishBugun.oyna({ stage, asama: 1, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    // a magnet etap (Ada 5 · Kural İstasyonu, miknatis: 'an' | 'cogul'): Mıknatıslı Kelimeler and Çoğul Mıknatısı (app/english/miknatis.js),
    // the Kural Kartı, then one round of eight words, no tanıtım (first tries saved against 'english-5/kural:aan-apple', 'kural:cog-tomato')
    if (g.miknatis && typeof englishMiknatis !== 'undefined') {
      cancel = englishMiknatis.oyna({ stage, tur: g.miknatis, baslik: (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad), bitti: () => sonra(false),
        sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      return;
    }
    if (g.zamir === 4 && typeof englishYarisma !== 'undefined') {
      cancel = englishYarisma.oyna({ stage, baslik: (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad), bitti: () => sonra(false),
        sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      return;
    }
    if (g.zamir && typeof englishZamir !== 'undefined') {
      const baslik = (n + 1) + '. Etap · ' + (g.oyunAdi || g.ad);
      const tur = g.zamir === 5 ? 'not' : g.zamir === 3 ? 'soru' : g.zamir === 2 ? 'be' : 'zamir';
      const sinama = () => {
        cancel = englishZamir.oyna({ stage, asama: 2, tur, kelimeler: g.kelimeler, baslik, bitti: () => sonra(false),
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishZamir.oyna({ stage, asama: 1, tur, kelimeler: g.kelimeler, baslik, bitti: sinama });
      return;
    }
    if (!kartlar(g).length && questions.length) { sonra(false); return; }
    cancel = ingilizceOyunlari.kesif({
      stage, maskot: activeProfile?.icon, baslik: (n + 1) + '. Etap · ' + g.ad,
      kelimeler: kartlar(g).map(c => ({ en: c.en, tr: c.tr, foto: RESIM(c.resim) })),
      son: questions.length ? 'Sorulara geç ❓' : sefer ? 'Trene geç 🚂' : n < etaplar(st).length - 1 ? '✓ Etabı bitir' : '🏁 Bitir',
      bitti: sonra
    });
  }

  /* ---------- the island's game: its menu, its bölümler (app/english/kosu.js) ---------- */
  function openOyun(ada) {
    const oyun = oyunOf(ada);
    if (!oyun || typeof englishKosu === 'undefined') return;
    cancel?.();
    cancel = null;
    if (!dialog.open) dialog.showModal();
    dialog.dataset.mode = 'kosu';
    const sorular = (window.englishSorular?.[ada.id] || []).flatMap(stop => stop.sorular.map((q, n) => ({ ...q, id: ada.id + '/' + stop.id + ':' + n })));
    // the words the child got wrong in the etaps' questions
    const yanlis = new Map();
    for (const q of sorular) { const row = progress.soru[q.id]; if (row?.y) { const w = bare(q.k?.[0]); yanlis.set(w, (yanlis.get(w) || 0) + row.y); } }
    cancel = englishKosu.ac({
      stage, dialog, oyun, ada, sorular, hikayeler: window.englishHikayeler?.[ada.id],
      acik: d => dunyaAcik(ada, d),
      kayit: () => progress.oyun[ada.id] || { bolum: {}, kelime: {} },
      bitir: (d, b, yildiz, yaprak = 0) => {
        const row = oyunKayit(ada).bolum[d + '/' + b] ||= { yildiz: 0, kez: 0, yaprak: 0 };
        row.yildiz = Math.max(row.yildiz, yildiz); row.yaprak = Math.max(row.yaprak || 0, yaprak); row.kez++;
        save();
      },
      kelimeSonuc: (w, right) => { const row = oyunKayit(ada).kelime[w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
      zor: w => { const g = progress.oyun[ada.id]?.kelime[w]; return (yanlis.get(w) || 0) + (g?.y || 0) - (g?.d || 0) * 0.5 > 0; }
    });
  }

  /* ---------- the dialog ---------- */
  $('eng1-close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    cancel?.();
    cancel = null;
    stage.innerHTML = '';   // nothing of the question or the cards stays behind the closed window
    if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop();
    for (const canvas of dialog.querySelectorAll('.fx-confetti')) canvas.remove();
    kesifHaritasi.yenile();
  });
})();
