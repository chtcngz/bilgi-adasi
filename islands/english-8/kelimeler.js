// English, Ada 8: Okul (School), the 8. bölüm of the English for Kids topic map. The island's plan (stations, words, patterns): ENGLISH-KALIP-PLANI.md › KP-A8
// (the owner, 25.12.2026). In the game so far: Okul Eşyaları's first etap (app/english/okul.js, okul: true): eight things of a classroom, each does its own
// work when its word is pressed; then a word is heard and the child finds the thing. Okulu Gezelim's first etap (app/english/gezelim.js,
// gezelim: true): the school's places and people.
// Sınıfta's first etap (app/english/sinifta.js, sinifta: true): Efe makes the six moves of a classroom, then a word is heard and the child finds it.
// Teneffüste's first etap (app/english/teneffus.js, teneffus: true): Efe with his ball, five actions. Questions are written only when the owner asks.
(window.englishAdalari ||= []).push({
  id: 'english-8', ad: 'Okul', simge: '🏫', bolum: '8. Bölüm · School',
  istasyonlar: [
    { id: 'esyalar', ad: 'Okul Eşyaları', simge: '🎒', baslik: 'School Things · Okul Eşyaları', gruplar: [
      { ad: 'Okul Eşyaları', oyunAdi: 'Okul Eşyaları', en: 'School Things', okul: true, kelimeler: [
        ['book', 'kitap', { tur: 'isim' }], ['notebook', 'defter', { tur: 'isim' }], ['pencil', 'kurşun kalem', { tur: 'isim' }], ['ruler', 'cetvel', { tur: 'isim' }],
        ['eraser', 'silgi', { tur: 'isim' }], ['scissors', 'makas', { tur: 'isim-çoğul' }], ['desk', 'sıra', { tur: 'isim' }], ['board', 'tahta', { tur: 'isim' }]] },
      // 2. Bu Kimin? (the owner, 26.12.2026; plan: ISTASYON-PLANI.md): the tanıtım kartları, the owner's pictures with the writing in them. Its Konuşan
      // Balonlar questions (sorular.js, stop esyalar) come in this same etap
      { ad: 'Bu Kimin?', tur: 'balon', en: 'Whose Is This?', kelimeler: [
        ['whose', 'kimin', { tur: 'dilbilgisi', kartlar: [{ en: 'Whose book is this?', tr: 'Bu kimin kitabı?', resim: 'whose-book-is-this' },
          { en: 'It is Ela’s book.', tr: 'Bu Ela’nın kitabı.', resim: 'it-is-elas-book' },
          { en: 'Whose pencils are these?', tr: 'Bunlar kimin kalemleri?', resim: 'whose-pencils-are-these' },
          { en: 'Whose is this?', tr: 'Bu kimin?', resim: 'whose-is-this' },
          { en: 'These are my scissors.', tr: 'Bunlar benim makaslarım.', resim: 'these-are-my-scissors' }] }]] },
      // 3. Kitap Kulesi: the story, hikayeler.js
      { ad: 'Kitap Kulesi', en: 'The Book Tower', hikaye: 'kule', kapak: 'hikaye/kule-4', kelimeler: [] },
      // 4. Çantalar Karıştı: the chat, sohbetler.js
      { ad: 'Çantalar Karıştı', en: 'The Wrong Bag', sohbet: 'esyalar', kapak: 'hikaye/avatar-ela', kelimeler: [] },
      // 5. Okul Treni: the train, tren.js
      { ad: 'Okul Treni', en: 'School Train', tren: 'esyalar', vagonlar: ['Board', 'Desk'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'gezelim', ad: 'Okulu Gezelim', simge: '🏫', baslik: 'Around the School · Okulu Gezelim', gruplar: [
      { ad: 'Okulu Gezelim', oyunAdi: 'Okulu Gezelim', en: 'Around the School', gezelim: true, kelimeler: [
        ['school', 'okul', { tur: 'isim' }], ['classroom', 'sınıf', { tur: 'isim' }], ['library', 'kütüphane', { tur: 'isim' }], ['canteen', 'kantin', { tur: 'isim' }],
        ['playground', 'oyun alanı', { tur: 'isim' }], ['teacher', 'öğretmen', { tur: 'isim' }], ['student', 'öğrenci', { tur: 'isim' }]] },
      // 2. Haydi Gidelim!: Let's …! and its answers (Yes, let's go! · Good idea!), a fixed pattern; to only in go to the + a place. The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Haydi Gidelim!', tur: 'balon', en: 'Let’s Go!', kelimeler: [
        ['let’s', 'haydi', { tur: 'dilbilgisi', kartlar: [{ en: 'Let’s go!', tr: 'Haydi gidelim!', resim: 'lets-go' },
          { en: 'Let’s go to the library!', tr: 'Haydi kütüphaneye gidelim!', resim: 'lets-go-to-the-library' },
          { en: 'Yes, let’s go!', tr: 'Evet, haydi gidelim!', resim: 'yes-lets-go' },
          { en: 'Let’s eat!', tr: 'Haydi yiyelim!', resim: 'lets-eat' }] }],
        ['idea', 'fikir', { tur: 'dilbilgisi', kartlar: [{ en: 'Good idea!', tr: 'İyi fikir!', resim: 'good-idea' }] }]] },
      // 3. Yeni Öğrenci: the story, hikayeler.js
      { ad: 'Yeni Öğrenci', en: 'The New Student', hikaye: 'ogrenci', kapak: 'hikaye/ogrenci-1', kelimeler: [] },
      // 4. Neredesin?: the chat, sohbetler.js
      { ad: 'Neredesin?', en: 'Where Are You?', sohbet: 'gezelim', kapak: 'hikaye/avatar-ela', kelimeler: [] },
      // 5. Gezi Treni: the train, tren.js
      { ad: 'Gezi Treni', en: 'Tour Train', tren: 'gezelim', vagonlar: ['School', 'Teacher'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'sinifta', ad: 'Sınıfta', simge: '✏️', baslik: 'In the Classroom · Sınıfta', gruplar: [
      { ad: 'Sınıfta', oyunAdi: 'Efe Sınıfta', en: 'In the Classroom', sinifta: true, kelimeler: [
        ['read', 'oku', { tur: 'fiil' }], ['write', 'yaz', { tur: 'fiil' }], ['draw', 'çiz', { tur: 'fiil' }], ['listen', 'dinle', { tur: 'fiil' }],
        ['sit down', 'otur', { tur: 'fiil' }], ['stand up', 'ayağa kalk', { tur: 'fiil' }]] },
      // 2. Koşma!: the school verbs told to somebody (Sit down, please. · Draw a cat.) first, then Do not …!, the new pattern (the owner, 26.12.2026: the cards were all negative at first). The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Koşma!', tur: 'balon', en: 'Do Not Run!', kelimeler: [
        ['sit down', 'otur', { tur: 'fiil', kartlar: [{ en: 'Sit down, please.', tr: 'Otur, lütfen.', resim: 'sit-down-please' }] }],
        ['stand up', 'ayağa kalk', { tur: 'fiil', kartlar: [{ en: 'Stand up, please.', tr: 'Ayağa kalk, lütfen.', resim: 'stand-up-please' }] }],
        ['write', 'yaz', { tur: 'fiil', kartlar: [{ en: 'Write your name, please.', tr: 'Adını yaz, lütfen.', resim: 'write-your-name-please' }] }],
        ['draw', 'çiz', { tur: 'fiil', kartlar: [{ en: 'Draw a cat.', tr: 'Bir kedi çiz.', resim: 'draw-a-cat' }] }],
        ['do not', 'yapma', { tur: 'dilbilgisi', kartlar: [{ en: 'Do not run!', tr: 'Koşma!', resim: 'do-not-run' },
          { en: 'Do not touch my book!', tr: 'Kitabıma dokunma!', resim: 'do-not-touch-my-book' },
          { en: 'Do not write on the desk!', tr: 'Sıraya yazma!', resim: 'do-not-write-on-the-desk' }] }]] },
      // 3. Küçük Öğretmen: the story, hikayeler.js
      { ad: 'Küçük Öğretmen', en: 'The Little Teacher', hikaye: 'ogretmencilik', kapak: 'hikaye/ogretmencilik-1', kelimeler: [] },
      // 4. Sınıfta Kedi Var!: the chat, sohbetler.js
      { ad: 'Sınıfta Kedi Var!', en: 'A Cat in the Classroom!', sohbet: 'sinifta', kapak: 'hikaye/avatar-efe', kelimeler: [] },
      // 5. Sınıf Treni: the train, tren.js
      { ad: 'Sınıf Treni', en: 'Classroom Train', tren: 'sinifta', vagonlar: ['Read', 'Write'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'teneffus', ad: 'Teneffüste', simge: '⚽', baslik: 'At Break Time · Teneffüste', gruplar: [
      { ad: 'Teneffüste', oyunAdi: 'Teneffüste', en: 'At Break Time', teneffus: true, kelimeler: [
        ['play', 'oynamak', { tur: 'fiil' }], ['walk', 'yürümek', { tur: 'fiil' }], ['throw', 'atmak', { tur: 'fiil' }], ['catch', 'yakalamak', { tur: 'fiil' }], ['kick', 'tekmelemek', { tur: 'fiil' }]] },
      // 2. Yapabilirim!: people's can (I can … · I cannot … · Can you …?), asking to join in (Can I play, too?) and Throw the ball, please.. The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Yapabilirim!', tur: 'balon', en: 'I Can Do It!', kelimeler: [
        ['can', 'yapabilmek', { tur: 'dilbilgisi', kartlar: [{ en: 'I can catch the ball.', tr: 'Topu yakalayabilirim.', resim: 'i-can-catch-the-ball' },
          { en: 'I cannot catch the ball.', tr: 'Topu yakalayamam.', resim: 'i-cannot-catch-the-ball' },
          { en: 'Can you catch?', tr: 'Yakalayabilir misin?', resim: 'can-you-catch' },
          { en: 'Yes, I can.', tr: 'Evet, yakalayabilirim.', resim: 'yes-i-can' },
          { en: 'No, I cannot.', tr: 'Hayır, yakalayamam.', resim: 'no-i-cannot' },
          { en: 'Can I play, too?', tr: 'Ben de oynayabilir miyim?', resim: 'can-i-play-too' }] }],
        ['throw', 'atmak', { tur: 'fiil', kartlar: [{ en: 'Throw the ball, please.', tr: 'Topu at, lütfen.', resim: 'throw-the-ball-please' }] }]] },
      // 3. Yakala, Zeynep!: the story, hikayeler.js
      { ad: 'Yakala, Zeynep!', en: 'Catch, Zeynep!', hikaye: 'yakala', kapak: 'hikaye/yakala-6', kelimeler: [] },
      // 4. Bizim Takım: the chat, sohbetler.js
      { ad: 'Bizim Takım', en: 'Our Team', sohbet: 'teneffus', kapak: 'hikaye/avatar-emir', kelimeler: [] },
      // 5. Teneffüs Treni: the train, tren.js
      { ad: 'Teneffüs Treni', en: 'Break Time Train', tren: 'teneffus', vagonlar: ['Play', 'Kick'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'kural', ad: 'Kural İstasyonu', simge: '📐', baslik: 'Grammar · have, has', gruplar: [
      { ad: 'have / has', oyunAdi: 'Kimde Ne Var?', en: 'Who Has It?', kimde: true, kelimeler: [
        ['have', 'var (I, you, we, they)', { tur: 'dilbilgisi' }], ['has', 'var (he, she, it)', { tur: 'dilbilgisi' }]] },
      // 2. Kural Treni: the train, tren.js
      { ad: 'Kural Treni', en: 'Rule Train', tren: 'kural', vagonlar: ['Have', 'Has'], kapak: 'final/gorevli', kelimeler: [] }
    ] }]
});
