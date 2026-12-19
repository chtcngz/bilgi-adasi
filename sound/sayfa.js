// Sesler (sound/index.html): the Elif Ba clips the owner keeps, and the readings that still need a voice.
//
// Five sections (bölümler), opened from tiles: 1 Harekeli, harekesiz ve tenvin; 2 Cezm; 3 Şedde; 4 Uzatma; 5 Kelime ve âyet
// (Âyet Koyu's words and sûres, Diyanet's man's voice: islands/elif-ba/okuma.js). Inside a section: ✓ Seçilenler (every reading of it with a chosen clip, to listen to; the others
// are empty red slots), 🎙 Seslendirilecekler (the readings with none: they get new recordings) and its parts
// (kısımlar: Harekesiz, Harekeli, Tenvin; Cezimli heceler, Cezm örnekleri; Şeddeli, Şeddesiz heceler, Şedde örnekleri; Uzun
// heceler, Uzatma örnekleri),
// every reading a row with filters and a search. Addresses: #cezm, #cezm/seslendirilecek, #cezm/cezimli.
// In a row, on the left the clip the game plays now, on the right the new clips cut from the owner's recordings
// (window.sesListesi, sound/liste.js) of the same letter and hareke. Section 1 shows the girl's clips
// (window.elifRecordings.cocuk, assets/audio/elif-ba/kayitlar.js, with elifData from islands/elif-ba/data.js for the
// writing); the man's clips (Diyanet, elifRecordings.harf …) stay in kayitlar.js and in oyun() below, but are not shown
// there (ERKEK_SESI). The Cezm and Şedde islets play only the man's clips, so those sections show his (erkek: true). Uzatma
// shows the girl's, most of them made from her short syllables (tools/uzatma_sesleri.py); where she has her own recording
// too, the one the game does not play is on the right (window.uzatmaAdaylari, sound/uzatma.js).
// Choices: those the owner sent are window.sesSecimleri (sound/secimler.js), shown as "Kayıtlı" and not changed here (a new
// clip copied into the game, in its oyunda, is no longer listed: the game's clip on the left is that one now);
// a new one stays in this browser (localStorage): a game clip approved (✓ Onayla) is 'cocuk:hece:1-0' (the man's:
// 'kayit:cezm:11') in bilgi-adasi-ses-onaylar, a new clip chosen (⇄ Bunu kullan) is its id in bilgi-adasi-ses-secimleri,
// and "Seçimleri kopyala" copies the ones not saved yet.
(() => {
  const $ = id => document.getElementById(id);
  const ONAY = 'bilgi-adasi-ses-onaylar', SECIM = 'bilgi-adasi-ses-secimleri';
  // bump with every new cut of the new clips (tools/ses_kes.py), so no browser plays old ones from its cache
  const SES_V = 4;
  // the man's clips are kept for later; true shows them again beside the girl's
  const ERKEK_SESI = false;
  const G = window.elifRecordings || {};
  const C = G.cocuk || {};
  const D = elifData;     // a top-level const of data.js, not a window property
  const KAYIT = window.sesSecimleri || { onay: [], yeni: [] };
  // the new clips, but for those copied into the game (KAYIT.oyunda): the game's clip is now the same one
  const oyunda = new Set(KAYIT.oyunda || []);
  const seddeAdaylari = ['sedde', 'seddesiz'].flatMap(kat =>
    D.glyphs.flatMap((_, harf) => [0, 1, 2].map(h => ({
      id: 'gecis-' + kat + '-' + String(harf).padStart(2, '0') + '-' + h,
      kat, harf, h, incele: true, ad: 'Yeni hece geçişi',
      kaynak: 'Diyanet’in cezm ve hareke kayıtlarından birleştirildi'
    })))
  ).concat(D.seddeExamples.map((_, harf) => ({
    id: 'gecis-ornek-' + harf, kat: 'sedde-ornek', harf, incele: true,
    ad: 'Diyanet · özgün okuyuş', kaynak: 'Aynı kelime kaydının boşlukları ve ses düzeyi düzenlendi'
  })));
  const yeni = [...seddeAdaylari, ...(window.dadKayitlari || []), ...(window.sesListesi?.sesler || []), ...(window.sesAdaylari || []),
    ...(window.uzatmaAdaylari || [])].filter(s => !oyunda.has(s.id));
  const OKUMA = window.elifOkuma || { sureler: [], kelimeler: [] };
  const solKayit = new Set(KAYIT.solKayit || []);
  const ilkHal = new Set(KAYIT.ilkHal || []);   // letters recorded again: their rows show only the game's clip
  const kayitliOnay = new Set([...KAYIT.onay, ...solKayit]), kayitliYeni = new Set(KAYIT.yeni);
  const low = t => String(t ?? '').toLocaleLowerCase('tr');
  const load = key => { try { return new Set(JSON.parse(localStorage.getItem(key)) || []); } catch { return new Set(); } };
  const onay = load(ONAY), secim = load(SECIM);
  const kaydet = () => { try { localStorage.setItem(ONAY, JSON.stringify([...onay])); localStorage.setItem(SECIM, JSON.stringify([...secim])); } catch {} };
  // choices this browser kept that secimler.js has since taken back (KAYIT.temizle): dropped once per etiket
  try {
    const TEMIZ = 'bilgi-adasi-ses-temizlik', yapilan = new Set(JSON.parse(localStorage.getItem(TEMIZ)) || []);
    const sirada = (KAYIT.temizle || []).filter(t => !yapilan.has(t.etiket));
    for (const t of sirada) { for (const id of t.idler) { onay.delete(id); secim.delete(id); } yapilan.add(t.etiket); }
    if (sirada.length) { kaydet(); localStorage.setItem(TEMIZ, JSON.stringify([...yapilan])); }
  } catch {}
  const onaylandi = id => kayitliOnay.has(id) || onay.has(id);
  const secildi = id => kayitliYeni.has(id) || secim.has(id);
  const dakika = s => Math.floor(s / 60) + ':' + (s % 60).toFixed(1).padStart(4, '0');

  /* ---------- the rows ---------- */
  const name = i => low(D.names[i]);
  const HK = ['üstün', 'esre', 'ötre'], TK = ['iki üstün', 'iki esre', 'iki ötre'];
  const file = src => src.replace(/^assets\/audio\/elif-ba\//, '').replace(/\.mp3.*$/, '');
  // the game's clips of a reading: the girl's (the one the game plays when she has it) and, when ERKEK_SESI, the man's;
  // erkek: a reading of the Cezm and Şedde islets, which play only the man's clip
  function oyun(kind, key, erkek) {
    const out = [];
    const girl = erkek ? null : C[kind]?.[key], man = G[kind]?.[key];
    if (girl) out.push({ id: 'cocuk:' + kind + ':' + key, ses: 'Kız sesi', src: girl, calan: true, dosya: 'cocuk/' + file(girl).replace(/^cocuk\//, '') });
    if (man && (ERKEK_SESI || erkek)) out.push({ id: 'kayit:' + kind + ':' + key, ses: 'Erkek sesi', src: man, calan: !girl, dosya: file(man) });
    out.bos = out.length ? '' : man ? 'kız sesi yok' : 'oyunda yok';
    out.anahtar = kind + ':' + key;   // the reading, as secimler.js's ayni names it
    return out;
  }
  const BIRINCI = ['harf', 'harekeli', 'tenvin'];   // the kinds of section 1, where ilkHal and solKayit apply
  function yeniler(kat, harf, h) {
    const kind = kat === 'harekeli' ? 'hece' : kat;
    if (BIRINCI.includes(kat) && (ilkHal.has(harf) || solKayit.has('cocuk:' + kind + ':' + harf + '-' + h))) return [];
    const eslesen = yeni.filter(s => s.kat === kat && s.harf === harf && (h === undefined || s.h === h));
    return eslesen.some(s => s.incele) ? eslesen.filter(s => s.incele || secildi(s.id)) : eslesen;
  }
  const HEMZE = ['ءَ', 'ءِ', 'ءُ'], HEMZE_T = ['ءً', 'ءٍ', 'ءٌ'];

  function harekesiz() {
    const rows = [];
    D.glyphs.forEach((g, i) => {
      rows.push({ ad: name(i), ar: g, okunus: name(i), oyun: oyun('harf', i), yeni: yeniler('harf', i) });
      if (i === 0) rows.push({ ad: 'hemze', ar: 'ء', okunus: 'hemze', oyun: oyun('harf', 'hemze'), yeni: yeniler('harf', 'hemze') });
    });
    return rows;
  }
  function harekeli() {
    const rows = [];
    D.glyphs.forEach((g, i) => {
      for (let h = 0; h < 3; h++)
        rows.push({ grup: D.names[i], h, ad: HK[h] + ' ' + name(i), ar: D.syllable(i, h), okunus: D.readings[i][h], oyun: oyun('hece', i + '-' + h), yeni: yeniler('harekeli', i, h) });
      if (i === 0) for (let h = 0; h < 3; h++)
        rows.push({ grup: 'Hemze', h, ad: HK[h] + ' hemze', ar: HEMZE[h], okunus: D.readings[0][h], oyun: oyun('hece', 'hemze-' + h), yeni: yeniler('harekeli', 'hemze', h) });
    });
    return rows;
  }
  function tenvin() {
    const rows = [];
    D.glyphs.forEach((g, i) => {
      for (let h = 0; h < 3; h++)
        rows.push({ grup: D.names[i], h, ad: TK[h] + ' ' + name(i), ar: D.tenvin(i, h), okunus: D.tenvinReading(i, h), oyun: oyun('tenvin', i + '-' + h), yeni: yeniler('tenvin', i, h) });
      if (i === 0) for (let h = 0; h < 3; h++)
        rows.push({ grup: 'Hemze', h, ad: TK[h] + ' hemze', ar: HEMZE_T[h], okunus: D.tenvinReading(0, h), oyun: oyun('tenvin', 'hemze-' + h), yeni: yeniler('tenvin', 'hemze', h) });
    });
    D.tenvinExamples.forEach((x, p) =>
      rows.push({ grup: 'Tenvin örnek kelimeleri', kume: 'Tenvin örnek kelimeleri', ad: 'örnek kelime', ar: x.word, okunus: x.reading, oyun: oyun('tenvinOrnek', p), yeni: yeniler('ornek', p) }));
    return rows;
  }
  // Cezm and Şedde: the clips the game's islets play, all in the man's voice. In Elif's place the hemze (ئْ, ئَّ).
  const harfAdi = i => i ? name(i) : 'hemze';
  function cezimli() {
    return D.glyphs.map((g, i) => ({ ad: 'cezimli ' + harfAdi(i), ar: D.cezm(i).text, okunus: D.cezmReadings[i],
      oyun: oyun('cezm', i, true), yeni: yeniler('cezm', i) }));
  }
  // Diyanet's five examples, each in three steps: the letters without the cezm, with it, and the word they begin
  const ADIM = ['cezimsiz', 'cezimli', 'kelime'];
  function cezmOrnek() {
    return D.cezmExamples.flatMap((x, p) => x.map((ar, s) => ({ grup: (p + 1) + '. örnek', h: s, ad: (p + 1) + '. örnek, ' + ADIM[s],
      ar, okunus: D.cezmExampleReadings[p][s], oyun: oyun('cezmOrnek', p + '-' + s, true), yeni: yeniler('cezm-ornek', p, s) })));
  }
  // every letter's şedde syllable (bisse), and the same letters without the şedde that the game sets beside it (bise)
  function seddeli(sizmi) {
    const rows = [];
    D.glyphs.forEach((g, i) => {
      for (let h = 0; h < 3; h++) rows.push({
        grup: i ? D.names[i] : 'Hemze', h, ad: (sizmi ? 'şeddesiz ' : 'şeddeli ') + HK[h] + ' ' + harfAdi(i),
        ar: sizmi ? D.seddesiz(i, h) : D.sedde(i, h), okunus: sizmi ? D.seddesizReading(i, h) : D.seddeReading(i, h),
        oyun: oyun(sizmi ? 'seddesiz' : 'sedde', i + '-' + h, true), yeni: yeniler(sizmi ? 'seddesiz' : 'sedde', i, h)
      });
    });
    return rows;
  }
  function seddeOrnek() {
    return D.seddeExamples.map((x, p) => ({ ad: 'örnek kelime', ar: x.word.replace(/[{}]/g, ''), okunus: x.reading,
      oyun: oyun('seddeOrnek', p, true), yeni: yeniler('sedde-ornek', p) }));
  }
  // Uzatma: every letter's long syllable with each hareke (بَا بِي بُو) and the words at the top of the Uzatma islets, in the
  // girl's voice. In Elif's place the hemze carries the üstün (ءَا), as in Diyanet's Elifba.
  const UK = ['üstün + elif', 'esre + ye', 'ötre + vav'];
  function uzun() {
    const rows = [];
    D.glyphs.forEach((g, i) => {
      for (let h = 0; h < 3; h++) rows.push({ grup: D.names[i], h, ad: 'uzun ' + HK[h] + ' ' + name(i), ar: D.med(i, h), okunus: D.medReading(i, h),
        oyun: oyun('med', i + '-' + h), yeni: yeniler('med', i, h) });
    });
    return rows;
  }
  function uzatmaOrnek() {
    return D.medExamples.map((x, p) => ({ ad: 'örnek kelime', ar: x.word, okunus: x.reading, oyun: oyun('medOrnek', p), yeni: yeniler('med-ornek', p) }));
  }
  // Kelime ve âyet: Âyet Koyu's words, islet by islet, and its sûres line by line, Diyanet's recordings (okuma.js), always
  // the man's voice; their writing in Amiri Quran (quran).
  function okumaOyun(kind, key, src) {
    const out = [{ id: 'kayit:' + kind + ':' + key, ses: 'Erkek sesi', src, calan: true, dosya: file(src) }];
    out.bos = '';
    out.anahtar = kind + ':' + key;
    return out;
  }
  function kelimeler() {
    return OKUMA.kelimeler.flatMap((row, i) => row.map((w, n) => ({ grup: D.coves[6 * D.LETTER_COVES + i], kume: D.coves[6 * D.LETTER_COVES + i],
      ad: (n + 1) + '. kelime', ar: w.text, okunus: w.reading, quran: true, oyun: okumaOyun('okumaKelime', i + '-' + n, w.src), yeni: [] })));
  }
  function sureler() {
    return OKUMA.sureler.flatMap((x, s) => x.ayetler.map((a, n) => ({ grup: D.sureName(s), kume: D.sureName(s),
      ad: n === 0 ? 'Besmele' + (x.besmeleAyet ? ' (1. âyet)' : '') : (x.besmeleAyet ? n + 1 : n) + '. âyet', ar: a.text, okunus: '', quran: true,
      oyun: okumaOyun('okumaSure', s + '-' + n, a.src), yeni: [] })));
  }
  // The five sections and their parts (kısımlar). A section without parts would be only a title.
  const BOLUMLER = [
    { id: 'harekeler', no: 1, ad: 'Harekeli, harekesiz ve tenvin', ornek: 'ب بَ بًا', aciklama: 'Harf adları; üstün, esre, ötre; iki üstün, iki esre, iki ötre', ses: 'kız sesi', kisimlar: [
      { id: 'harekesiz', ad: 'Harekesiz', satirlar: harekesiz },
      { id: 'harekeli', ad: 'Harekeli', satirlar: harekeli, sutun: HK },
      { id: 'tenvin', ad: 'Tenvin', satirlar: tenvin, sutun: TK }] },
    { id: 'cezm', no: 2, ad: 'Cezm', ornek: 'بِسْ', aciklama: 'Cezimli heceler ve Diyanet’in beş örneği', ses: 'erkek sesi', kisimlar: [
      { id: 'cezimli', ad: 'Cezimli heceler', satirlar: cezimli },
      { id: 'cezm-ornek', ad: 'Cezm örnekleri', satirlar: cezmOrnek, sutun: ADIM, yazili: true }] },
    { id: 'sedde', no: 3, ad: 'Şedde', ornek: 'بِسَّ', aciklama: 'Şeddeli ve şeddesiz heceler, örnek kelimeler', ses: 'erkek sesi', kisimlar: [
      { id: 'seddeli', ad: 'Şeddeli heceler', satirlar: () => seddeli(false), sutun: HK },
      { id: 'seddesiz', ad: 'Şeddesiz heceler', satirlar: () => seddeli(true), sutun: HK },
      { id: 'sedde-ornek', ad: 'Şedde örnekleri', satirlar: seddeOrnek }] },
    { id: 'uzatma', no: 4, ad: 'Uzatma (med)', ornek: 'بَا بِي بُو', aciklama: 'Üstün, esre ve ötre ile uzun heceler; örnek kelimeler', ses: 'kız sesi', kisimlar: [
      { id: 'uzun', ad: 'Uzun heceler', satirlar: uzun, sutun: UK },
      { id: 'uzatma-ornek', ad: 'Uzatma örnekleri', satirlar: uzatmaOrnek }] },
    { id: 'ayet', no: 5, ad: 'Kelime ve âyet', ornek: 'بِسْمِ', aciklama: 'Âyet Koyu: Diyanet’in örnek kelimeleri ve kısa sûreler', ses: 'erkek sesi', kisimlar: [
      { id: 'kelimeler', ad: 'Kelimeler', satirlar: kelimeler },
      { id: 'sureler', ad: 'Sûreler', satirlar: sureler }] }
  ];
  const DOLU = BOLUMLER.flatMap(b => b.kisimlar);   // every part, each with its rows
  for (const b of BOLUMLER) for (const k of b.kisimlar) { k.bolum = b; k.rows = k.satirlar(); }
  for (const b of BOLUMLER) b.rows = b.kisimlar.flatMap(k => k.rows);
  // a reading that plays the clip chosen for another (KAYIT.ayni, e.g. harekesiz tı = esreli tı) has no clips of its own here
  const SATIR = new Map(DOLU.flatMap(b => b.rows).map(r => [r.oyun.anahtar, r]));
  for (const [kim, kimin] of Object.entries(KAYIT.ayni || {})) {
    const r = SATIR.get(kim), hedef = SATIR.get(kimin);
    if (r && hedef) { r.ayni = hedef; r.yeni = []; }
  }

  /* ---------- states ---------- */
  const onayli = r => r.ayni ? onayli(r.ayni) : r.oyun.some(k => onaylandi(k.id));
  const yenili = r => r.ayni ? yenili(r.ayni) : r.yeni.some(s => secildi(s.id));
  const secili = r => onayli(r) || yenili(r);
  const bekliyor = r => !secili(r) || r.yeni.some(s => s.incele && !secildi(s.id));
  const FILTRELER = [
    { id: 'hepsi', ad: 'Tümü', uyar: () => true },
    { id: 'secili', ad: '✓ Seçilenler', uyar: secili },
    { id: 'bekleyen', ad: '🎙 Seslendirilecekler', uyar: bekliyor }
  ];
  let filtre = 'hepsi';
  const say = (rows, f) => rows.filter(f).length;

  /* ---------- playing ---------- */
  let calan = null, sira = null;
  function dur() {
    if (calan) { calan.audio.pause(); calan.el.classList.remove('caliyor'); calan.el.querySelector('.oynat').textContent = '▶'; }
    calan = null;
  }
  function cal(src, el, sonra) {
    dur();
    const audio = new Audio(src);
    calan = { audio, el };
    el.classList.add('caliyor');
    el.querySelector('.oynat').textContent = '■';
    audio.onended = () => { if (calan?.audio === audio) { dur(); sonra?.(); } };
    audio.play().catch(() => { if (calan?.audio === audio) { dur(); bildir('Ses açılamadı'); } });
  }
  function sirayla(els) {
    sira = els.slice();
    const ilerle = () => {
      const el = sira?.shift();
      if (!el) { sira = null; return; }
      cal(el.dataset.src, el, () => setTimeout(() => sira && ilerle(), 300));
    };
    ilerle();
  }
  function bildir(text) {
    $('durum').textContent = text;
    clearTimeout(bildir.t);
    bildir.t = setTimeout(() => $('durum').textContent = '', 2500);
  }

  /* ---------- drawing ---------- */
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const arabic = (text, cls = 'ar') => { const e = el('span', cls, text); e.lang = 'ar'; return e; };
  const arabicOf = r => arabic(r.ar, r.quran ? 'ar quran' : 'ar');
  const yeniSrc = n => 'sound/ses/' + n.id + '.mp3?v=' + SES_V;
  function hepsiDugmesi(etiket, kapsam) {
    const b = el('button', 'hepsi', '▶▶');
    b.type = 'button';
    b.title = 'Hepsini sırayla dinle';
    b.setAttribute('aria-label', etiket + ': hepsini sırayla dinle');
    b.onclick = () => sirayla([...kapsam().querySelectorAll('[data-src]')]);
    return b;
  }
  function klip(src, ad, alt, etiket, secButon) {
    const k = el('div', 'klip');
    k.dataset.src = src;
    const b = el('button', 'oynat', '▶');
    b.type = 'button';
    b.setAttribute('aria-label', ad + ' dinle');
    b.onclick = () => { sira = null; calan?.el === k ? dur() : cal(src, k); };
    const yazi = el('div', 'klip-ad');
    const baslik = el('b', '', ad);
    if (etiket) baslik.append(el('span', 'etiket', etiket));
    yazi.append(baslik, el('small', '', alt));
    k.append(b, yazi, secButon);
    return k;
  }
  // ✓ Onayla / ⇄ Bunu kullan; a choice the owner sent (secimler.js) is "Kayıtlı" and cannot be taken back here
  function secDugmesi(kind, kayitli, on, metin, toggle) {
    const b = el('button', 'sec ' + kind);
    b.type = 'button';
    if (kayitli) {
      b.disabled = true;
      b.setAttribute('aria-pressed', 'true');
      b.textContent = metin[2];
      b.title = 'Kayıtlı seçim (sound/secimler.js)';
      return b;
    }
    const ciz = () => { b.setAttribute('aria-pressed', on()); b.textContent = on() ? metin[1] : metin[0]; };
    b.onclick = () => { toggle(); kaydet(); ciz(); b.dispatchEvent(new CustomEvent('degisti', { bubbles: true })); };
    ciz();
    return b;
  }
  const yorumTaslaklari = new Map();
  const yorumAnahtari = id => 'bilgi-adasi-ses-yorum:' + id;
  function yorumOku(id) {
    if (yorumTaslaklari.has(id)) return yorumTaslaklari.get(id);
    try { return localStorage.getItem(yorumAnahtari(id)) || ''; } catch { return ''; }
  }
  function yorumAlani(n, r) {
    const label = el('label', 'yorum', 'Kayıt yorumu');
    const input = el('textarea');
    input.rows = 2;
    input.placeholder = 'Bu kayıtta ne değişsin?';
    input.setAttribute('aria-label', r.ad + ' ' + r.ar + ' · ' + n.id + ' için yorum');
    input.value = yorumOku(n.id);
    input.oninput = () => {
      yorumTaslaklari.set(n.id, input.value);
      try {
        if (input.value) localStorage.setItem(yorumAnahtari(n.id), input.value);
        else localStorage.removeItem(yorumAnahtari(n.id));
        yorumTaslaklari.delete(n.id);
      } catch { bildir('Yorum bu cihazda saklanamadı. Sayfayı kapatmadan kopyala.'); }
    };
    label.append(input);
    return label;
  }
  function satir(r) {
    const s = el('div', 'satir');
    const bas = el('div', 'satir-bas');
    const ad = el('div', 'satir-ad');
    ad.append(el('b', '', r.ad));
    if (r.okunus) ad.append(el('span', '', '“' + r.okunus + '”'));
    const rozetler = el('div', 'rozetler');
    bas.append(arabicOf(r), ad, rozetler, hepsiDugmesi(r.ad, () => s));
    const govde = el('div', 'satir-govde');
    const sol = el('div', 'taraf'), sag = el('div', 'taraf');
    const ayniSes = r.ayni && secilenSes(r);
    if (r.ayni) sol.append(ayniSes
      ? klip(ayniSes.src, 'Kız sesi · ' + r.ayni.ad + ' ile aynı', ayniSes.dosya, '', secDugmesi('s-ok', true, () => true, ['', '', '✓ Kayıtlı'], () => {}))
      : el('div', 'bos', '— ' + r.ayni.ad + ' ile aynı olacak; onun sesi seçilmedi'));
    else if (!r.oyun.length) sol.append(el('div', 'bos', '— ' + r.oyun.bos));
    if (!r.ayni) for (const k of r.oyun)
      sol.append(klip(k.src, k.ses, k.dosya, k.calan ? 'çalan' : '',
        secDugmesi('s-ok', kayitliOnay.has(k.id), () => onay.has(k.id), ['✓ Onayla', '✓ Onaylı', '✓ Kayıtlı'], () => onay.has(k.id) ? onay.delete(k.id) : onay.add(k.id))));
    if (!r.yeni.length) sag.append(el('div', 'bos', '— yeni kayıt yok'));
    for (const n of r.yeni) {
      sag.append(klip(yeniSrc(n), n.ad + (n.okunus && n.okunus !== n.ad ? ' “' + n.okunus + '”' : ''), n.kaynak || n.id + ' · ' + n.dosya + '. kayıt ' + dakika(n.bas), n.not || '',
        secDugmesi('s-yeni', kayitliYeni.has(n.id), () => secim.has(n.id), ['⇄ Bunu kullan', '⇄ Seçildi', '⇄ Kayıtlı'], () => secim.has(n.id) ? secim.delete(n.id) : secim.add(n.id))));
      sag.append(yorumAlani(n, r));
    }
    govde.append(sol);
    if (!r.ayni && !r.oyun.some(k => solKayit.has(k.id))) govde.append(sag);
    s.append(bas, govde);
    const durumCiz = () => {
      s.classList.toggle('onayli', onayli(r));
      s.classList.toggle('yenili', yenili(r));
      s.classList.toggle('bekliyor', bekliyor(r));
      rozetler.replaceChildren();
      if (r.ayni) rozetler.append(el('span', 'rozet r-ok', '= ' + r.ayni.ad));
      if (onayli(r)) rozetler.append(el('span', 'rozet r-ok', '✓ onaylı'));
      if (yenili(r)) rozetler.append(el('span', 'rozet r-yeni', '⇄ yenisi'));
      if (bekliyor(r)) rozetler.append(el('span', 'rozet r-bekle', '🎙 seslendirilecek'));
    };
    s.addEventListener('degisti', () => { durumCiz(); filtreCiz(); sekmeCiz(); });
    durumCiz();
    return s;
  }
  // the clip a chosen reading plays: the new clip when one is chosen, else the approved game clip; a reading that is the
  // same as another (r.ayni) plays that one's
  function secilenSes(r) {
    if (r.ayni) return secilenSes(r.ayni);
    const n = r.yeni.find(x => secildi(x.id)), k = r.oyun.find(x => onaylandi(x.id));
    if (n) return { src: yeniSrc(n), yeni: true, dosya: n.id, ad: 'yeni kayıt (' + n.id + ')' };
    return k ? { src: k.src, dosya: k.dosya, ad: k.ses.toLocaleLowerCase('tr') + ' (' + k.dosya + ')' } : null;
  }
  // a chosen reading as a small card that plays its clip
  function kart(r) {
    const ses = secilenSes(r), src = ses.src;
    const b = el('button', 'kart');
    b.type = 'button';
    b.dataset.src = src;
    b.title = r.ad + (r.ayni ? ' · ' + r.ayni.ad + ' ile aynı' : '') + ' · ' + ses.ad;
    b.setAttribute('aria-label', r.ad + ' dinle');
    const yazi = el('span', 'kart-yazi');
    yazi.append(arabicOf(r), el('small', '', r.okunus || r.ad));
    b.append(el('span', 'oynat', '▶'), yazi);
    if (r.ayni) b.append(el('span', 'etiket', '= ' + r.ayni.okunus));
    else if (ses.yeni) b.append(el('span', 'etiket', 'yeni'));
    b.onclick = () => { sira = null; calan?.el === b ? dur() : cal(src, b); };
    return b;
  }

  // a reading with no chosen clip: an empty red slot, no sound. In the letter grids the row and the column name it; in a
  // plain grid (Harekesiz, the example words) and in the cezm examples' table (yazili) its writing stays, faint, so that
  // the gap can be told apart.
  function eksikKart(r, yazili) {
    const b = el('span', 'kart kart-eksik');
    b.title = r.ad + ' · seçilen ses yok';
    b.setAttribute('aria-label', r.ad + ': seçilen ses yok');
    const yazi = el('span', 'kart-yazi');
    yazi.append(arabicOf(r), el('small', '', r.okunus || r.ad));
    if (!yazili) yazi.style.visibility = 'hidden';   // kept, unseen, so the slot is as tall as a card
    b.append(yazi);
    return b;
  }

  /* ---------- the tabs ---------- */
  // In a section: its chosen clips, the readings to record again, then its parts (kısımlar), each a list of rows.
  const GORUNUMLER = [
    { id: 'secilenler', ikon: '✓', ad: 'Seçilenler', sayi: b => say(b.rows, secili) },
    { id: 'seslendirilecek', ikon: '🎙', ad: 'Seslendirilecekler', sayi: b => say(b.rows, bekliyor) }
  ];
  let bolum = null, gorunum = '', kisim = null;
  function sekmeCiz() {
    const box = $('sekmeler');
    box.replaceChildren();
    box.hidden = !bolum?.rows.length;
    if (box.hidden) return;
    const sekmeler = [...GORUNUMLER.map(g => ({ ...g, sayi: g.sayi(bolum) })),
      ...bolum.kisimlar.map(k => ({ id: k.id, ikon: '📂', ad: k.ad, sayi: k.rows.length, kisim: true }))];
    for (const t of sekmeler) {
      const b = el('button', 'sekme' + (t.kisim ? ' kisim' : ''));
      b.type = 'button';
      b.append(el('span', 'ikon', t.ikon + ' '), t.ad, ' ', el('b', '', String(t.sayi)));
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', t.id === gorunum);
      b.onclick = () => { location.hash = bolum.id + '/' + t.id; };
      box.append(b);
    }
  }

  // the five sections as tiles; a section with no clips would be only a title
  function bolumler() {
    const ana = $('ana');
    const yol = el('p', 'yol');
    yol.innerHTML = 'Bir bölüme girince: <b>✓ Seçilenler</b> (gönderdiğin seçimler, dinleyebilirsin), ' +
      '<b>🎙 Seslendirilecekler</b> (uygun sesi olmayanlar; bunlara yeni seslendirme yapılacak) ve bölümün kısımları. ' +
      'Her satırda solda oyunda çalan ses, sağda yeni kayıtlar. Cezm, şedde ve Âyet Koyu’nda oyun erkek sesini çalıyor.';
    ana.append(yol);
    const grid = el('div', 'kutular');
    for (const b of BOLUMLER) {
      const dolu = b.rows.length > 0;
      const k = el(dolu ? 'button' : 'div', 'kutu' + (dolu ? '' : ' bos-kutu'));
      if (b.ornek) k.append(arabic(b.ornek));
      k.append(el('strong', '', b.no + '. ' + b.ad));
      if (dolu) {
        const n = say(b.rows, secili);
        k.type = 'button';
        k.append(el('span', 'sayi', b.aciklama), el('span', 'sayi', '🎮 Oyunda ' + b.ses));
        const c = el('div', 'cubuk');
        const ok = el('i', 'c-ok'); ok.style.width = (100 * n / b.rows.length) + '%';
        c.append(ok);
        const il = el('span', 'ilerleme');
        il.append(el('span', '', '✓ ' + n + ' seçili'), el('span', '', '🎙 ' + say(b.rows, bekliyor) + ' seslendirilecek'));
        k.append(c, il);
        k.onclick = () => { location.hash = b.id; };
      } else k.append(el('span', 'sayi', '🔇 Ses dosyası örneği yok'));
      grid.append(k);
    }
    ana.append(grid);
  }

  // ✓ Seçilenler: a section's parts as cards; a part by letter and hareke one line a letter, a column a hareke
  function secilenler() {
    const ana = $('ana');
    // every reading of the part is in its place: a chosen one as a card to play, a missing one as an empty red slot
    for (const b of bolum.kisimlar) {
      const sayi = b.rows.filter(secili).length;
      const blok = el('section', 'blok');
      const h = el('h2', 'grup');
      h.append(b.ad + ' ', el('span', 'sayi', sayi + ' / ' + b.rows.length), hepsiDugmesi(b.ad, () => blok));
      blok.append(h);
      const harfli = b.rows.filter(r => r.h !== undefined && !r.kume), diger = b.rows.filter(r => r.h === undefined || r.kume);
      if (harfli.length) {
        const t = el('div', 'harfler');
        t.append(el('span', 'harfler-bas'), ...b.sutun.map(s => el('span', 'harfler-bas', s)));
        const gruplar = [...new Set(harfli.map(r => r.grup))];
        for (const g of gruplar) {
          t.append(el('span', 'harf-adi', g));
          for (let hh = 0; hh < 3; hh++) {
            const r = harfli.find(x => x.grup === g && x.h === hh);
            t.append(!r ? el('span', 'kart-yok') : secili(r) ? kart(r) : eksikKart(r, !!b.yazili));
          }
        }
        blok.append(t);
      }
      let kume, grid;
      for (const r of diger) {
        if (!grid || r.kume !== kume) {
          kume = r.kume;
          if (kume) blok.append(el('h3', 'alt-grup', kume));
          grid = el('div', 'kartlar');
          blok.append(grid);
        }
        grid.append(secili(r) ? kart(r) : eksikKart(r, true));
      }
      ana.append(blok);
    }
  }

  // 🎙 Seslendirilecekler: every reading of the section without a chosen clip, as a row with what the game plays now
  function seslendirilecekler() {
    const ana = $('ana');
    const rowsAll = bolum.kisimlar.map(b => [b, b.rows.filter(bekliyor)]).filter(([, rows]) => rows.length);
    if (!rowsAll.length) return ana.append(el('p', 'yok', 'Seslendirilecek ses kalmadı.'));
    ana.append(el('p', 'yol', bolum.rows.some(r => r.yeni.length)
      ? 'Yeni örneği sağdan dinle. İki kaydı art arda dinlemek için satırdaki ▶▶ düğmesini kullan.'
      : 'Solda oyunda çalan ' + bolum.ses + '. Bu bölümün yeni kayıtları henüz yok; hazırlanınca sağda görünecek.'));
    for (const [b, rows] of rowsAll) {
      const h = el('h2', 'grup');
      h.append(b.ad + ' ', el('span', 'sayi', String(rows.length)));
      ana.append(h);
      let kume;
      for (const r of rows) {
        if (r.kume && r.kume !== kume) ana.append(el('h3', 'alt-grup', r.kume));
        kume = r.kume;
        ana.append(satir(r));
      }
    }
  }

  function filtreCiz() {
    if (!kisim) return;
    const box = $('filtreler');
    box.replaceChildren();
    for (const f of FILTRELER) {
      const b = el('button', 'filtre');
      b.type = 'button';
      b.setAttribute('aria-pressed', f.id === filtre);
      b.append(f.ad + ' ', el('b', '', String(say(kisim.rows, f.uyar))));
      b.onclick = () => { filtre = f.id; filtreCiz(); listeCiz(); };
      box.append(b);
    }
  }
  // a part: every reading a row, filtered and searched
  function listeCiz() {
    dur(); sira = null;
    const ana = $('ana');
    ana.replaceChildren();
    const q = low($('ara').value.trim());
    const f = FILTRELER.find(x => x.id === filtre);
    const rows = kisim.rows.filter(r => f.uyar(r) && (!q || [r.ad, r.okunus, r.ar, r.grup, ...r.yeni.map(s => s.id)].some(t => low(t).includes(q))));
    let grup;
    for (const r of rows) {
      if (r.grup && r.grup !== grup) { grup = r.grup; ana.append(el('h2', 'grup', grup)); }
      ana.append(satir(r));
    }
    if (!rows.length) ana.append(el('p', 'yok', filtre === 'secili' ? 'Bu kısımda henüz seçilen ses yok.' : filtre === 'bekleyen' ? 'Bu kısımda seslendirilecek ses kalmadı.' : 'Bulunamadı.'));
  }
  // #cezm (its chosen clips), #cezm/seslendirilecek, #cezm/cezimli (a part). The addresses from before the sections
  // (#secilenler, #harekeli …) open the same view in section 1, or the part where it is now.
  function adres() {
    const [a, b] = location.hash.slice(1).split('/');
    const bul = id => BOLUMLER.find(x => x.id === id && x.rows.length);
    const kisimdan = id => DOLU.find(k => k.id === id);
    let bl = bul(a), g = b || 'secilenler';
    if (!bl && kisimdan(a)) { bl = kisimdan(a).bolum; g = a; }
    else if (!bl && GORUNUMLER.some(x => x.id === a)) { bl = BOLUMLER[0]; g = a; }
    if (bl && !GORUNUMLER.some(x => x.id === g) && !bl.kisimlar.some(k => k.id === g)) g = 'secilenler';
    return { bl: bl || null, g: bl ? g : '' };
  }
  function goster() {
    dur(); sira = null;
    ({ bl: bolum, g: gorunum } = adres());
    kisim = bolum?.kisimlar.find(k => k.id === gorunum) || null;
    $('geri').hidden = !bolum;
    $('arac').hidden = !kisim;
    $('sutunlar').hidden = !(kisim || gorunum === 'seslendirilecek');
    if (bolum) $('sutunlar').firstElementChild.textContent = '🎮 Oyunda (' + bolum.ses + ')';
    const g = GORUNUMLER.find(x => x.id === gorunum), alt = kisim ? kisim.ad : g?.ad;
    $('baslik').textContent = bolum ? bolum.no + '. ' + bolum.ad : '🔊 Sesler';
    document.title = (bolum ? alt + ' · ' + bolum.ad + ' · ' : '') + 'Sesler · Elif Ba';
    sekmeCiz();
    $('ana').replaceChildren();
    if (kisim) { filtreCiz(); listeCiz(); }
    else if (gorunum === 'secilenler') secilenler();
    else if (gorunum === 'seslendirilecek') seslendirilecekler();
    else bolumler();
    scrollTo(0, 0);
  }

  /* ---------- copying the choices not saved yet ---------- */
  $('kopyala').onclick = async () => {
    const satirlar = [];
    let a = 0, y = 0, j = 0;
    for (const b of DOLU) {
      const parcalar = [];
      for (const r of b.rows) {
        if (r.ayni) continue;
        const parca = [];
        for (const k of r.oyun) if (onay.has(k.id) && !kayitliOnay.has(k.id)) { parca.push('✓ ' + k.ses.toLocaleLowerCase('tr') + ' (' + k.dosya + ')'); a++; }
        for (const n of r.yeni) if (secim.has(n.id) && !kayitliYeni.has(n.id)) { parca.push('⇄ ' + n.id); y++; }
        for (const n of r.yeni) {
          const yorum = yorumOku(n.id).trim();
          if (yorum) { parca.push('Yorum (' + n.id + '): ' + yorum); j++; }
        }
        if (parca.length) parcalar.push('- ' + r.ad + (r.ar ? ' (' + r.ar + ')' : '') + ': ' + parca.join(', '));
      }
      if (parcalar.length) satirlar.push('', b.bolum.no + '. ' + b.bolum.ad + ' · ' + b.ad + ':', ...parcalar);
    }
    if (!a && !y && !j) return bildir('Kopyalanacak yeni seçim veya yorum yok.');
    const metin = 'Elif Ba sesleri: ' + a + ' onay, ' + y + ' yeni seçim, ' + j + ' yorum (kayıtlı ' + (kayitliOnay.size + kayitliYeni.size) + ' seçime ek)\n' + satirlar.join('\n');
    try {
      await navigator.clipboard.writeText(metin);
      bildir('✓ Kopyalandı: ' + a + ' onay, ' + y + ' yeni seçim, ' + j + ' yorum');
    } catch {
      const box = $('kopya');
      box.hidden = false;
      box.value = metin;
      box.select();
    }
  };
  $('geri').onclick = () => { location.hash = ''; };
  $('ara').oninput = () => listeCiz();
  addEventListener('hashchange', goster);
  goster();
})();
