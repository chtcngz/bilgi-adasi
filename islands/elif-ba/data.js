// Elif Ba Adası: letters, their readings with harekes, their joined shapes, coves and the island's sections.
// Readings follow the Turkish Elif-Ba convention (be-bi-bu, sa-sı-su for the thick letters). They are
// only spoken (by the device's Turkish voice when there is no recording) and compared, never shown.
const elifData = (() => {
  const glyphs = Array.from('ابتثجحخدذرزسشصضطظعغفقكلمنوهي');
  const names = ['Elif', 'Be', 'Te', 'Se', 'Cim', 'Ha', 'Hı', 'Dal', 'Zel', 'Ra', 'Ze', 'Sin', 'Şın', 'Sad',
    'Dad', 'Tı', 'Zı', 'Ayn', 'Gayn', 'Fe', 'Kaf', 'Kef', 'Lâm', 'Mim', 'Nun', 'Vav', 'He', 'Ye'];
  // [üstün, esre, ötre]
  const readings = [
    ['e', 'i', 'u'], ['be', 'bi', 'bu'], ['te', 'ti', 'tu'], ['se', 'si', 'su'], ['ce', 'ci', 'cu'],
    ['ha', 'hi', 'hu'], ['ha', 'hı', 'hu'], ['de', 'di', 'du'], ['ze', 'zi', 'zu'], ['ra', 'ri', 'ru'],
    ['ze', 'zi', 'zu'], ['se', 'si', 'su'], ['şe', 'şi', 'şu'], ['sa', 'sı', 'su'], ['da', 'dı', 'du'],
    ['ta', 'tı', 'tu'], ['za', 'zı', 'zu'], ['a', 'i', 'u'], ['ğa', 'ğı', 'ğu'], ['fe', 'fi', 'fu'],
    ['ka', 'kı', 'ku'], ['ke', 'ki', 'ku'], ['le', 'li', 'lu'], ['me', 'mi', 'mu'], ['ne', 'ni', 'nu'],
    ['ve', 'vi', 'vu'], ['he', 'hi', 'hu'], ['ye', 'yi', 'yu']
  ];
  const harekeler = [
    { name: 'Üstün', mark: 'َ', place: 'Harfin üstünde eğik bir çizgi' },
    { name: 'Esre', mark: 'ِ', place: 'Harfin altında eğik bir çizgi' },
    { name: 'Ötre', mark: 'ُ', place: 'Harfin üstünde küçük bir vav' }
  ];
  // The first seven coves teach the letters and their harekes, four letters each; the next seven go
  // through the same groups of four again to learn how they are written joined (bitişik yazılış), the
  // seven after them to read each letter with a cezm, the seven after those with a tenvin, the next seven with
  // a şedde, the seven after those long (uzatma, med: بَا بِي بُو), and the last seven read words and sûres (okuma: see
  // okumaIslets below). On the map a cove is an islet (adacık), and the seven islets of a section lie together in a bay (koy,
  // see `bays` below).
  const coves = ['Kaplumbağa Adacığı', 'İnci Adacığı', 'Mercan Adacığı', 'Yıldız Adacığı', 'Yunus Adacığı', 'Sedef Adacığı', 'Deniz Feneri Adacığı',
    'Martı Adacığı', 'Yengeç Adacığı', 'Ahtapot Adacığı', 'Denizatı Adacığı', 'Balina Adacığı', 'Pelikan Adacığı', 'Gökkuşağı Adacığı',
    'Dalga Adacığı', 'Yelken Adacığı', 'Köpük Adacığı', 'Rüzgâr Adacığı', 'Pusula Adacığı', 'Kumsal Adacığı', 'Ay Işığı Adacığı',
    'Şafak Adacığı', 'Midye Adacığı', 'Çapa Adacığı', 'Flamingo Adacığı', 'Kayık Adacığı', 'Lagün Adacığı', 'Güneş Adacığı',
    'İkiz Adacığı', 'Kayalık Adacığı', 'Mağara Adacığı', 'Şelale Adacığı', 'Kale Adacığı', 'Yanardağ Adacığı', 'Hazine Adacığı',
    'Nehir Adacığı', 'Kuğu Adacığı', 'Yosun Adacığı', 'Ufuk Adacığı', 'Kehribar Adacığı', 'Turna Adacığı', 'Uçurtma Adacığı',
    'Hilal Adacığı', 'Gül Adacığı', 'Zeytin Adacığı', 'Hurma Adacığı', 'Lale Adacığı', 'Kandil Adacığı', 'Kubbe Adacığı'];
  const LETTER_COVES = 7;
  const TOPICS = ['harf', 'bitisik', 'cezm', 'tenvin', 'sedde', 'med', 'okuma'];
  const coveTopic = k => TOPICS[Math.floor(k / LETTER_COVES)];
  const sections = [
    { id: 'harf', title: 'Harfler', lead: '28 harfi tanı, sesinden bul', prize: '🐚', prizeName: 'deniz kabuğu' },
    { id: 'hareke', title: 'Harekeler', lead: 'Üstün, esre ve ötre ile oku', prize: '🦪', prizeName: 'inci' },
    { id: 'bitisik', title: 'Bitişik yazılış', lead: 'Harflerin başta, ortada ve sonda yazılışı', prize: '🪸', prizeName: 'mercan' },
    { id: 'cezm', title: 'Cezm', lead: 'Sessiz harflerle hece kur', prize: '⭐', prizeName: 'deniz yıldızı' },
    { id: 'tenvin', title: 'Tenvin', lead: 'İki üstün, iki esre, iki ötre', prize: '🐬', prizeName: 'yunus' },
    { id: 'sedde', title: 'Şedde', lead: 'Harfi iki kez oku', prize: '🐙', prizeName: 'ahtapot' },
    { id: 'med', title: 'Uzatma', lead: 'Med harfleriyle uzun okuma', prize: '🐋', prizeName: 'balina' },
    { id: 'okuma', title: 'Kelime ve âyet', lead: 'Kısa surelerle cüze hazırlık', prize: '🌙', prizeName: 'hilal' },
    // the two kinds of step of an Âyet Koyu islet
    { id: 'kelime', title: 'Kelimeler', lead: 'Diyanet’in örnek kelimeleri', prize: '📜', prizeName: 'tomar' },
    { id: 'sure', title: 'Sûre', lead: 'Âyet âyet kısa sûreler', prize: '🌙', prizeName: 'hilal' }
  ];
  // The map shows the bays first: one for every section of seven coves (TOPICS), then the bays of the
  // sections still to come, locked and marked "Yakında" while their section is `soon`. `sample` is a
  // little sign of what is learned there, `say` is read aloud for the children who cannot read yet.
  const bays = [
    { id: 'harf', name: 'Harf Koyu', lead: '28 harf ve harekeleri', sample: 'ا ب ت', say: 'Harf Koyu. Harfleri ve harekeleri öğren.' },
    { id: 'bitisik', name: 'Bitişik Koyu', lead: 'Harfler başta, ortada, sonda', sample: 'ـبـ', say: 'Bitişik Koyu. Harflerin bitişik yazılışını öğren.' },
    { id: 'cezm', name: 'Cezm Koyu', lead: 'Cezimli harflerle hece', sample: 'بِسْ', say: 'Cezm Koyu. Cezimli harflerle hece oku.' },
    { id: 'tenvin', name: 'Tenvin Koyu', lead: 'İki üstün, iki esre, iki ötre', sample: 'بًا بٍ بٌ', say: 'Tenvin Koyu. İki üstün, iki esre ve iki ötre ile oku.' },
    { id: 'sedde', name: 'Şedde Koyu', lead: 'Harfi iki kez oku', sample: 'بِسَّ', say: 'Şedde Koyu. Şeddeli harfi iki kez oku.' },
    { id: 'med', name: 'Uzatma Koyu', lead: 'Med harfleriyle uzun okuma', sample: 'بَا', say: 'Uzatma Koyu. Harfleri uzatarak oku.' },
    { id: 'okuma', name: 'Âyet Koyu', lead: 'Kelime ve kısa sureler', sample: 'بِسْمِ', say: 'Âyet Koyu. Kelimeleri ve kısa sûreleri oku.' }
  ].map(bay => ({ ...bay, soon: sections.find(s => s.id === bay.id).soon === true }));
  // A bay's coves (none in a bay still to come) and the bay of cove k.
  const bayCoves = b => b < TOPICS.length ? Array.from({ length: LETTER_COVES }, (_, n) => b * LETTER_COVES + n) : [];
  const bayOf = k => Math.floor(k / LETTER_COVES);
  // Letters whose Turkish readings sound alike are never offered together in a listening question.
  const sameSound = (a, ha, b, hb) => readings[a][ha] === readings[b][hb];
  const syllable = (letter, hareke) => glyphs[letter] + harekeler[hareke].mark;
  const coveLetters = cove => [0, 1, 2, 3].map(offset => cove % LETTER_COVES * 4 + offset);
  // Bitişik yazılış. A letter has four shapes: alone (0), at the start of a word (1), in the middle (2)
  // and at the end (3); the kashida (ـ) shows the side it joins on. Elif, dal, zel, ra, ze and vav never
  // join the letter after them, so their start shape is the letter alone and their middle shape the end one.
  const places = ['Tek başına', 'Başta', 'Ortada', 'Sonda'];
  const apart = new Set([0, 7, 8, 9, 10, 25]);
  const joinsNext = i => !apart.has(i);
  const KASHIDA = 'ـ';
  // With a hareke h the mark sits on the letter, before the kashida that joins it on (ـبَـ).
  const shape = (i, f, h) => (f >= 2 ? KASHIDA : '') + glyphs[i] + (h === undefined ? '' : harekeler[h].mark) +
    ((f === 1 || f === 2) && joinsNext(i) ? KASHIDA : '');
  // Cezm: the letter with a cezm (sükûn, ْ) has no hareke of its own and is read together with the
  // harekeli letter before it (be esre bi, sin cezm: bis). Diyanet's Elifba ("Cezm", Kavrama) has one such
  // syllable for every letter, the letter being the one with the cezm; in Elif's place it is a hemze.
  const SUKUN = 'ْ';
  const cezmTexts = ['بِئْ', 'تِبْ', 'مُتْ', 'هَثْ', 'يَجْ', 'يَحْ', 'سِخْ', 'قَدْ', 'عُذْ', 'صِرْ', 'وَزْ', 'بِسْ', 'خَشْ', 'فَصْ',
    'رِضْ', 'شَطْ', 'تُظْ', 'نَعْ', 'مَغْ', 'غُفْ', 'فَقْ', 'رَكْ', 'زُلْ', 'هُمْ', 'مَنْ', 'اَوْ', 'صِهْ', 'وَىْ'];
  // Their readings, only spoken by the Turkish voice and compared, never shown.
  const cezmReadings = ['bi’', 'tib', 'mut', 'hes', 'yec', 'yah', 'sih', 'kad', '‘uz', 'sır', 'vez', 'bis', 'haş', 'fas',
    'rıd', 'şat', 'tuz', 'ne‘', 'mağ', 'ğuf', 'fak', 'rek', 'zul', 'hum', 'men', 'ev', 'sıh', 'vey'];
  // cezm(i): the syllable in which letter i has the cezm: its text, the harekeli letter before it
  // ({ i, h }) and the letter with its cezm on its own (سْ).
  function cezm(i) {
    const text = cezmTexts[i];
    const before = glyphs.indexOf(text[0] === 'ى' ? 'ي' : text[0]);
    return { text, before: { i: before, h: harekeler.findIndex(x => x.mark === text[1]) }, sakin: text.slice(2) };
  }
  const plain = reading => reading.replace(/[’‘]/g, '').replace(/ı/g, 'i');
  const cezmAlike = (a, b) => plain(cezmReadings[a]) === plain(cezmReadings[b]);
  // A hemze or ayn with a cezm is only a catch in the voice: its syllable is never set beside the same
  // syllable without the cezm (bi’ and bi), which cannot be told apart by ear.
  const cezmFaint = i => i === 0 || i === 17;
  // Diyanet's own five examples of a cezm: the letters without it, with it, then the word they begin.
  const cezmExamples = [['اَصَ', 'اَصْ', 'اَصْلَحَ'], ['وِرَ', 'وِرْ', 'وِرْدًا'], ['يَئِسَ', 'يَئِسْ', 'يَئِسْنَ'], ['فَحُكَ', 'فَحُكْ', 'فَحُكْمُ'],
    ['اِذَ', 'اِذْ', 'اِذْ قَامُوا']];
  const cezmExampleReadings = [['ase', 'as', 'aslaha'], ['vira', 'vir', 'virden'], ['yeise', 'yeis', 'yeisne'], ['fehuke', 'fehuk', 'fehukmu'],
    ['ize', 'iz', 'iz kamu']];
  // Tenvin: two harekes on the letter (iki üstün ً, iki esre ٍ, iki ötre ٌ) add an n to its sound (be: ben,
  // bin, bun). With iki üstün an elif is written after the letter (بًا) and not read; the elif itself and
  // the lâm-elif carry the mark on the elif (اً, لاً), as in Diyanet's Elifba. h: 0 iki üstün, 1 iki esre, 2 iki ötre.
  const tenvinler = [
    { name: 'İki üstün', mark: 'ً' },
    { name: 'İki esre', mark: 'ٍ' },
    { name: 'İki ötre', mark: 'ٌ' }
  ];
  const tenvin = (i, h) => h ? glyphs[i] + tenvinler[h].mark : i === 0 ? 'اً' : i === 22 ? 'لاً' : glyphs[i] + tenvinler[0].mark + 'ا';
  // Its reading (only spoken by the Turkish voice and compared, never shown): the hareke's and an n.
  const tenvinReading = (i, h) => readings[i][h] + 'n';
  // At the top of every tenvin cove one of Diyanet's words ending in a tenvin, in three steps: its last
  // letter with the hareke, with the tenvin, and the word (بُ ← بٌ ← كُتُبٌ). { i, h } is that last letter.
  const tenvinExamples = [
    { word: 'كُتُبٌ', i: 1, h: 2, reading: 'kutubun' }, { word: 'بِاَخٍ', i: 6, h: 1, reading: 'biehin' },
    { word: 'وِزْرٌ', i: 9, h: 2, reading: 'vizrun' }, { word: 'قَصَصًا', i: 13, h: 0, reading: 'kasasan' },
    { word: 'جَنَفًا', i: 19, h: 0, reading: 'cenefen' }, { word: 'فَلَكٍ', i: 21, h: 1, reading: 'felekin' },
    { word: 'سَكَنًا', i: 24, h: 0, reading: 'sekenen' }
  ];
  // Şedde (ّ): it always comes with a hareke, and the letter under it is read twice: once closing the syllable
  // before it, as with a cezm, and once again with its own hareke, without a break (Diyanet's Elifba: "bulunduğu
  // harfi bir önceki harf ile birleştirip sesi bölmeden tekrar okutur"). Every letter's şedde syllable is built on
  // its cezm syllable: بِسْ + سَ = بِسَّ (bis-se); in Elif's place, as in the cezm, the hemze. The same letters with
  // the hareke alone (بِسَ, bi-se) are what the şedde is told apart from. h is the letter's hareke (0-2); as in
  // Diyanet's Elifba the hareke is written before the şedde.
  const SEDDE = 'ّ';
  const seddeHead = i => { const head = cezmTexts[i].slice(0, 2); return (head[0] === 'ى' ? 'ي' : head[0]) + head[1]; };
  const seddeLetter = i => i === 0 ? cezmTexts[0][2] : glyphs[i];
  const sedde = (i, h) => seddeHead(i) + seddeLetter(i) + harekeler[h].mark + SEDDE;
  const seddesiz = (i, h) => seddeHead(i) + seddeLetter(i) + harekeler[h].mark;
  // Their readings, only spoken by the Turkish voice and compared: bisse, bise.
  const seddeReading = (i, h) => cezmReadings[i].replace(/[’‘]/g, '') + readings[i][h];
  const seddesizReading = (i, h) => { const { before } = cezm(i); return readings[before.i][before.h] + readings[i][h]; };
  // At the top of every şedde cove one of Diyanet's words with a şedde (from the lesson's Uygulama), the letter
  // with the şedde in braces.
  const seddeExamples = [
    { word: 'تَ{بَّ}تْ', reading: 'tebbet' }, { word: 'عَ{دَّ}', reading: 'adde' }, { word: 'مُسْتَقَ{رٌّ}', reading: 'mustekarrun' },
    { word: 'تَ{طَّ}لِعُ', reading: 'tattaliu' }, { word: 'يُكَ{ذِّ}بُ', reading: 'yukezzibu' }, { word: 'كُ{لٌّ}', reading: 'kullun' },
    { word: 'يَمُ{دُّ}هُمْ', reading: 'yemudduhum' }
  ];
  // Uzatma (med): a harekeli letter with a letter after it that has no hareke of its own, elif after üstün, ye after
  // esre, vav after ötre, is read long, twice as long as the hareke alone (Diyanet's Elifba: Fethanın, Kesranın,
  // Dammenin Uzatılması: بَا bâ, بِي bî, بُو bû). In Elif's place, as in Diyanet's Elifba, the hemze carries the üstün
  // (ءَا). h is the hareke (0-2); the long letter (elif, ye, vav) comes with it.
  const medLetters = ['ا', 'ي', 'و'];
  const med = (i, h) => (i === 0 && h === 0 ? 'ء' : glyphs[i]) + harekeler[h].mark + medLetters[h];
  // Its reading, only spoken by the Turkish voice and compared, never shown: bâ, bî, bû (sâ, sî, sû for the thick letters).
  const medReading = (i, h) => readings[i][h].slice(0, -1) + ['â', 'î', 'û'][h];
  // At the top of every Uzatma islet one of Diyanet's words with a long syllable (from the lessons' Uygulama), as its
  // syllables right to left: [letter, hareke, long]. Its text is the syllables written one after the other (كَ + مَا).
  const medExamples = [
    { parts: [[21, 0, 0], [23, 0, 1]], reading: 'kemâ' }, { parts: [[4, 0, 0], [25, 0, 1], [1, 0, 0]], reading: 'cevâbe' },
    { parts: [[20, 1, 1], [22, 0, 0]], reading: 'kîle' }, { parts: [[19, 1, 1], [26, 1, 0]], reading: 'fîhi' },
    { parts: [[2, 0, 0], [21, 2, 1], [24, 2, 0]], reading: 'tekûnu' }, { parts: [[27, 0, 0], [9, 1, 0], [3, 2, 1], [24, 0, 0]], reading: 'yerisûne' },
    { parts: [[22, 0, 0], [21, 0, 1], [24, 0, 0]], reading: 'lekâne' }
  ].map(x => ({ ...x, syllables: x.parts.map(([i, h, long]) => long ? med(i, h) : glyphs[i] + harekeler[h].mark) }))
    .map(x => ({ ...x, word: x.syllables.join('') }));
  // Kelime ve âyet (okuma): every islet of Âyet Koyu has a step of six words, Diyanet Elifba's Uygulama words (the path's
  // sections once more: harekeler, cezm, tenvin, şedde, uzatma, then mixed), and one or two sûres, âyet by âyet: the sûres
  // of the prayer, Fâtiha and Nâs back to Fil two by two, and to end the first five âyets of Bakara, where the first cüz
  // begins. Their writing and Diyanet's recordings are in okuma.js (window.elifOkuma, tools/ayet_sesleri.py), loaded
  // before this file: sureler[n] { ad, besmeleAyet, ayetler: [{ text, src }]: [0] the Besmele }, kelimeler[islet][w]
  // { text, reading, src }. `sure` lists an islet's sûres (indexes of sureler); `sample` is its sign on the map.
  const okuma = window.elifOkuma || { sureler: [], kelimeler: [] };
  const sureler = okuma.sureler, kelimeler = okuma.kelimeler;
  const okumaIslets = [
    { sure: [0], sample: 'اَلْحَمْدُ' }, { sure: [1, 2], sample: 'قُلْ اَعُوذُ' }, { sure: [3, 4], sample: 'قُلْ هُوَ' },
    { sure: [5, 6], sample: 'اِذَا جَاءَ' }, { sure: [7, 8], sample: 'اَلْكَوْثَرَ' }, { sure: [9, 10], sample: 'قُرَيْشٍ' }, { sure: [11], sample: 'الٓمٓ' }
  ];
  // The lines of a sûre that are asked: its âyets, and in Fâtiha its Besmele too (its first âyet).
  const sureLines = s => (sureler[s]?.ayetler || []).map((_, a) => a).filter(a => a > 0 || sureler[s].besmeleAyet);
  // Its name as said and shown ("Fâtiha Sûresi"; Bakara's first five âyets).
  const sureName = s => sureler[s] ? sureler[s].ad + ' Sûresi' + (sureler[s].ad === 'Bakara' ? ' (1-5)' : '') : '';
  // A cove's letters as the map and the path show them: alone, in their middle shape with an üstün in a
  // bitişik cove, with their cezm in a cezm cove, with the three tenvins in turn in a tenvin cove, with a şedde and
  // an üstün in a şedde cove, long with each hareke in turn in an uzatma cove.
  // An Âyet Koyu islet shows the first words of its first sûre instead.
  const coveGlyphs = k => coveTopic(k) === 'okuma' ? [okumaIslets[k % LETTER_COVES].sample] : coveLetters(k).map((i, n) => coveTopic(k) === 'bitisik' ? shape(i, 2, 0) : coveTopic(k) === 'cezm' ? cezm(i).sakin :
    coveTopic(k) === 'tenvin' ? tenvin(i, n % 3) : coveTopic(k) === 'sedde' ? seddeLetter(i) + harekeler[0].mark + SEDDE :
    coveTopic(k) === 'med' ? med(i, n % 3) : glyphs[i]);
  // The example words of the bitişik yazılış: for every letter one word with it at the start, one in the
  // middle and one at the end. The bitişik coves come after the harekes and before the cezm, so every
  // letter of a word has a hareke and none has a cezm, a şedde or a tenvin: three-letter words of the
  // Qur'an's Arabic (كَتَبَ, سَمِعَ, خُلِقَ). The letter meant is in braces. A word is read as its syllables,
  // right to left (ke-te-be).
  const words = [
    ['{اِ}رَمَ', 'سَ{اَ}لَ', 'قَرَ{اَ}'], ['{بَ}عَثَ', 'صَ{بَ}رَ', 'كَتَ{بَ}'], ['{تُ}رِكَ', 'فَ{تَ}حَ', 'نَبَ{تَ}'], ['{ثَ}بَتَ', 'كَ{ثُ}رَ', 'لَبِ{ثَ}'],
    ['{جُ}عِلَ', 'رَ{جَ}عَ', 'خَرَ{جَ}'], ['{حَ}مِدَ', 'بَ{حَ}ثَ', 'فَرِ{حَ}'], ['{خُ}لِقَ', 'دَ{خَ}لَ', 'نَفَ{خَ}'], ['{دَ}خَلَ', 'عَ{دَ}لَ', 'وَجَ{دَ}'],
    ['{ذُ}كِرَ', 'كَ{ذَ}بَ', 'نَفَ{ذَ}'], ['{رَ}جَعَ', 'فَ{رِ}حَ', 'نَصَ{رَ}'], ['{زَ}عَمَ', 'نَ{زَ}لَ', 'بَرَ{زَ}'], ['{سَ}مِعَ', 'حَ{سُ}نَ', 'جَلَ{سَ}'],
    ['{شَ}رِبَ', 'نَ{شَ}رَ', 'بَطَ{شَ}'], ['{صَ}بَرَ', 'نَ{صَ}رَ', 'نَقَ{صَ}'], ['{ضُ}رِبَ', 'حَ{ضَ}رَ', 'فَرَ{ضَ}'], ['{طَ}لَبَ', 'قَ{طَ}عَ', 'خَلَ{طَ}'],
    ['{ظَ}لَمَ', 'نَ{ظَ}رَ', 'حَفِ{ظَ}'], ['{عَ}لِمَ', 'جَ{عَ}لَ', 'سَمِ{عَ}'], ['{غَ}فَرَ', 'رَ{غِ}بَ', 'بَلَ{غَ}'], ['{فَ}تَحَ', 'حَ{فِ}ظَ', 'عَرَ{فَ}'],
    ['{قُ}تِلَ', 'سَ{قَ}طَ', 'خَلَ{قَ}'], ['{كُ}تِبَ', 'رَ{كِ}بَ', 'مَلَ{كَ}'], ['{لَ}عِبَ', 'حَ{لَ}فَ', 'عَمِ{لَ}'], ['{مَ}نَعَ', 'حَ{مِ}دَ', 'ظَلَ{مَ}'],
    ['{نُ}صِرَ', 'مَ{نَ}عَ', 'حَسُ{نَ}'], ['{وَ}جَدَ', 'قَ{وِ}يَ', 'سَرُ{وَ}'], ['{هَ}لَكَ', 'ذَ{هَ}بَ', 'فَقِ{هَ}'], ['{يَ}بِسَ', 'غَ{يِ}رَ', 'رَضِ{يَ}']
  ];
  // word(i, f): the example word of letter i at place f (1-3) as { text, letters, at }: its letters one by
  // one ({ c, i, h }: the letter with its hareke as written, the letter and the hareke) and the place in
  // `letters` of the letter meant.
  function word(i, f) {
    const source = words[i][f - 1];
    const letters = [];
    let at = -1;
    for (const c of source) {
      if (c === '{') { at = letters.length; continue; }
      if (c === '}') continue;
      const h = harekeler.findIndex(x => x.mark === c);
      if (h >= 0) { const last = letters.at(-1); last.c += c; last.h = h; continue; }
      letters.push({ c, i: glyphs.indexOf(c), h: -1 });
    }
    return { text: letters.map(l => l.c).join(''), letters, at };
  }
  // Letters on one skeleton, told apart only by their dots (ب ت ث, ج ح خ …): the games set them side by side.
  const families = [[1, 2, 3], [4, 5, 6], [7, 8], [9, 10], [11, 12], [13, 14], [15, 16], [17, 18], [19, 20]];
  const twins = i => (families.find(f => f.includes(i)) || []).filter(j => j !== i);
  return { glyphs, names, readings, harekeler, coves, LETTER_COVES, coveTopic, sections, bays, bayCoves, bayOf, sameSound, syllable, coveLetters, coveGlyphs, twins,
    places, joinsNext, shape, word, SUKUN, cezm, cezmReadings, cezmAlike, cezmFaint, cezmExamples, cezmExampleReadings,
    tenvinler, tenvin, tenvinReading, tenvinExamples, SEDDE, sedde, seddesiz, seddeLetter, seddeReading, seddesizReading, seddeExamples,
    medLetters, med, medReading, medExamples, sureler, kelimeler, okumaIslets, sureLines, sureName, mastery: 2 };
})();
