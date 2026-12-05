// English, Ada 1: Tarçın’ın Selam Yolu, the island's game (app/english/kosu.js). Tarçın the fox runs through the town; the
// child jumps over what is in the way and, at every stop on the road, says the right thing. A world per station: it opens
// once every etap of its station is done, and stays open. Nothing here is a new question: the stops play the island's own
// balon soruları (tabela), story kareler (sohbet) and, made from the station's word lists, a word heard → its picture
// (dinle) and a Turkish meaning → the English (kopru). Only the words of kelimeler.js are said or shown in English.
//
// A world: { id, istasyon (its station in kelimeler.js), ad, simge,
//   yanlis: { word: [words] }: the only wrong options a word may get in dinle and kopru (by the owner's rule for greetings: a
//     time-of-day greeting only gets the time-of-day greetings its meaning rules out; Hi and Hello are never wrong options
//     for each other, nor Good evening and Good night),
//   bolumler: [bölüm] }.
// A bölüm: { id, ad, simge, etap (index into the station's gruplar: its words are the bubbles on the road), evreler, son }.
//   With no evreler yet it is shown as "Yakında".
// An evre (a part of the day, with its own sky): { saat: sabah | gunduz | ogleden | aksam | gece, ad, sec (how many of its
//   olaylar are played; picked anew every time), olaylar: [olay], konu, engeller }. konu and engeller (the owner: every part
//   of the road has obstacles of its own concept, so it never gets boring): the concept's name, shown with the part's name when
//   it begins, and what is jumped over in it (kosu.js ENGELLER); without them, the bölüm's engeller.
// An olay (a stop on the road): { tur: 'tabela', kelime: a balon sorusu of this word (k[0]), picked anew every time }
//   | { tur: 'sohbet', kare: '<story id>:<n>' } | { tur: 'dinle', kelime } | { tur: 'kopru', kelime }.
// son: what ends the bölüm (uyku: Tarçın goes home to sleep; veda: the friends wave goodbye at the park gate), and soz is said.
// Optional, else Günaydın Sokağı's: tema (sokak | park: the background), parcalar (the pieces of the road in every part of the
// day, { yeni: first, in order; hep: any }), yapraklar (the three pieces that hide a golden leaf), tavanlar (the low things),
// engeller (what is jumped over).
// Progress (app/english/koy.js): 'ingilizce-english-<player>' → oyun: { 'english-1': { bolum: { 'selam/sabah': { yildiz, kez } },
//   kelime: { 'good morning': { d, y } } } }: the ids of worlds and bölümler must not change.
(window.englishOyun ||= {})['english-1'] = {
  ad: 'Tarçın’ın Selam Yolu', kahraman: 'Tarçın', simge: '🦊',
  dunyalar: [{
    id: 'selam', istasyon: 'selam', ad: 'Selamlaşma', simge: '👋',
    yanlis: {
      'good morning': ['good afternoon', 'good evening', 'good night'],
      'good afternoon': ['good morning', 'good evening', 'good night'],
      'good evening': ['good morning', 'good afternoon'],
      'good night': ['good morning', 'good afternoon'],
      hello: ['good evening', 'good night'],
      hi: ['good evening', 'good night'],
      welcome: ['good morning', 'good afternoon', 'good evening', 'good night'],
      // a farewell gets greetings as its wrong options, never another farewell (goodbye and bye, the see you's are too close)
      goodbye: ['welcome', 'good morning', 'hello'],
      'bye / bye-bye': ['welcome', 'good morning', 'hi'],
      'see you': ['welcome', 'good morning', 'hello'],
      'see you later': ['welcome', 'good morning', 'hello'],
      'see you soon': ['welcome', 'good morning', 'hello'],
      'see you tomorrow': ['welcome', 'good morning', 'hello'],
      'take care': ['welcome', 'good morning', 'hello'],
      'Have a nice day!': ['welcome', 'good evening', 'good night']
    },
    bolumler: [
      { id: 'sabah', ad: 'Günaydın Sokağı', simge: '🌅', etap: 0,
        evreler: [
          { saat: 'sabah', ad: 'Sabah', konu: 'Mahalle uyanıyor', engeller: ['simit', 'gazete', 'kedi', 'saksi'], sec: 2, olaylar: [
            { tur: 'tabela', kelime: 'good morning' }, { tur: 'sohbet', kare: 'okul:0' }, { tur: 'dinle', kelime: 'good morning' }] },
          { saat: 'gunduz', ad: 'Gündüz', konu: 'Yol çalışması', engeller: ['koni', 'bariyer', 'tugla', 'elarabasi'], sec: 2, olaylar: [
            { tur: 'tabela', kelime: 'hello' }, { tur: 'tabela', kelime: 'hi' }, { tur: 'tabela', kelime: 'welcome' },
            { tur: 'sohbet', kare: 'gun:1' }, { tur: 'sohbet', kare: 'gun:4' }, { tur: 'kopru', kelime: 'hello' }, { tur: 'dinle', kelime: 'welcome' }] },
          { saat: 'ogleden', ad: 'Öğleden sonra', konu: 'Pazar yeri', engeller: ['karpuz', 'sepet', 'cuval'], sec: 2, olaylar: [
            { tur: 'tabela', kelime: 'good afternoon' }, { tur: 'sohbet', kare: 'gun:10' }, { tur: 'kopru', kelime: 'good afternoon' }] },
          { saat: 'aksam', ad: 'Akşam', konu: 'Oyun sokağı', engeller: ['top', 'ayi', 'araba'], sec: 2, olaylar: [
            { tur: 'tabela', kelime: 'good evening' }, { tur: 'sohbet', kare: 'gun:14' }, { tur: 'dinle', kelime: 'good evening' }] },
          // the night: a bit of every concept of the day
          { saat: 'gece', ad: 'Gece', engeller: ['kedi', 'gazete', 'koni', 'tugla', 'karpuz', 'sepet', 'ayi', 'top'], sec: 2, olaylar: [
            { tur: 'tabela', kelime: 'good night' }, { tur: 'sohbet', kare: 'gun:15' }, { tur: 'kopru', kelime: 'good night' }] }
        ],
        son: { tur: 'uyku', soz: 'Good night!' } },
      // the park, by day: its own pieces (the lily pond, the balloons), its own low things and obstacles
      { id: 'veda', ad: 'Veda Parkı', simge: '👋', etap: 1, tema: 'park',
        parcalar: [
          { yeni: ['engel', 'gol'], hep: ['engel', 'tavan', 'merdiven', 'gol', 'hendek'] },
          { yeni: ['balon', 'duvar'], hep: ['engel', 'tente', 'balon', 'kayzipla', 'gol', 'ikili', 'duvar'] },
          { yeni: ['ustyol'], hep: ['gol', 'balon', 'merdiven', 'tavan', 'kayzipla', 'tente', 'duvar'] }
        ],
        yapraklar: ['gol', 'balon', 'ustyol'], tavanlar: ['dal', 'kuslar', 'bayrak'], engeller: ['kutuk', 'kova', 'kirpi', 'top', 'koni'],
        evreler: [
          { saat: 'sabah', ad: 'Sabah', konu: 'Çiçek bahçesi', engeller: ['kutuk', 'saksi', 'sulama', 'kirpi'], sec: 3, olaylar: [
            { tur: 'tabela', kelime: 'Have a nice day!' }, { tur: 'tabela', kelime: 'take care' }, { tur: 'sohbet', kare: 'gun:0' },
            { tur: 'kopru', kelime: 'Have a nice day!' }, { tur: 'dinle', kelime: 'take care' }] },
          { saat: 'gunduz', ad: 'Gündüz', konu: 'Kum havuzu', engeller: ['kova', 'kale', 'top'], sec: 3, olaylar: [
            { tur: 'tabela', kelime: 'goodbye' }, { tur: 'tabela', kelime: 'bye / bye-bye' }, { tur: 'tabela', kelime: 'see you' },
            { tur: 'sohbet', kare: 'gun:3' }, { tur: 'dinle', kelime: 'goodbye' }, { tur: 'kopru', kelime: 'bye / bye-bye' }] },
          { saat: 'ogleden', ad: 'Öğleden sonra', konu: 'Piknik', engeller: ['piknik', 'karpuz', 'kirpi', 'kutuk'], sec: 3, olaylar: [
            { tur: 'tabela', kelime: 'see you later' }, { tur: 'tabela', kelime: 'see you soon' }, { tur: 'tabela', kelime: 'see you tomorrow' },
            { tur: 'sohbet', kare: 'gun:13' }, { tur: 'sohbet', kare: 'okul:12' }, { tur: 'kopru', kelime: 'see you tomorrow' }, { tur: 'dinle', kelime: 'see you later' }] }
        ],
        son: { tur: 'veda', soz: 'See you tomorrow!' } },
      { id: 'tanisma', ad: 'Okul Bahçesi', simge: '🤝', etap: 2 },
      { id: 'halhatir', ad: 'Babaannenin Evi', simge: '🏡', etap: 3 },
      { id: 'arkadas', ad: 'Oyun Parkı', simge: '🎈', etap: 4 },
      { id: 'nezaket', ad: 'Sınıf', simge: '📚', etap: 5 },
      { id: 'buyukgun', ad: 'Büyük Gün', simge: '🌙' },
      { id: 'serbest', ad: 'Serbest Koşu', simge: '♾️' }
    ]
  }],
  // the English lines the game says besides the words, the questions and the stories (for tools/ingilizce_sesler.py)
  sozler() { return this.dunyalar.flatMap(d => d.bolumler.map(b => b.son?.soz).filter(Boolean)); }
};
