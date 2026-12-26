// English, Ada 7: Ev (Home), the 7. bölüm of the English for Kids topic map. The island's plan (stations, words, patterns): ENGLISH-KALIP-PLANI.md › KP-A7
// (the owner, 24.12.2026). In the game so far: Odalar's first etap, Işıkları Yak (app/english/odalar.js, odalar: true): a cut-open house at night; a word
// pressed puts its light on and Pamuk, a white cat, sits there; then hide and seek: the word is heard, the child finds the room.
// Mutfak's first etap, Pamuk'un Mutfak Bulmacası (app/english/mutfak.js, mutfak: true): eight things in a kitchen, then the small ones change places and are found.
// Oturma Odası's first etap (app/english/oturma.js, oturma: true): six things of a living room, each comes to life; then a thing moves, the child finds its written word.
// Yatak Odası ve Banyo's first etap, Pamuk'un Yatak Odası (app/english/yatak.js, yatak: true): seven things in a bedroom; toy comes in the second etap with its own tanıtım kartı.
// house is shown but not asked (its rooms are all in it); room comes in Odalar's second etap with its own tanıtım kartı. Questions are written only when the owner asks.
(window.englishAdalari ||= []).push({
  id: 'english-7', ad: 'Ev', simge: '🏠', bolum: '7. Bölüm · Home',
  istasyonlar: [
    { id: 'odalar', ad: 'Odalar', simge: '🚪', baslik: 'Rooms · Odalar', gruplar: [
      { ad: 'Işıkları Yak', oyunAdi: 'Işıkları Yak', en: 'Turn On the Lights', odalar: true, kelimeler: [
        ['house', 'ev', { tur: 'isim' }], ['kitchen', 'mutfak', { tur: 'isim' }], ['living room', 'oturma odası', { tur: 'isim' }],
        ['bedroom', 'yatak odası', { tur: 'isim' }], ['bathroom', 'banyo', { tur: 'isim' }], ['garden', 'bahçe', { tur: 'isim' }]] },
      // 2. Nerede? (the owner, 24.12.2026; plan: ISTASYON-PLANI.md): the tanıtım kartları, the owner's pictures with the writing in them; two questions
      // with their answers, then room and the. Its Konuşan Balonlar questions (sorular.js, stop odalar) are in this same etap
      { ad: 'Nerede?', tur: 'balon', en: 'Where Is It?', kelimeler: [
        ['where', 'nerede', { tur: 'dilbilgisi', kartlar: [{ en: 'Where is Efe?', tr: 'Efe nerede?', resim: 'where-is-efe' },
          { en: 'He is in the kitchen.', tr: 'O, mutfakta.', resim: 'he-is-in-the-kitchen' },
          { en: 'Where are my shoes?', tr: 'Ayakkabılarım nerede?', resim: 'where-are-my-shoes' }] }],
        ['in', 'içinde', { tur: 'dilbilgisi', kartlar: [{ en: 'They are in your bag.', tr: 'Onlar senin çantanda.', resim: 'they-are-in-your-bag' }] }],
        ['room', 'oda', { tur: 'isim', kartlar: [{ en: 'My house has four rooms.', tr: 'Evimin dört odası var.', resim: 'my-house-has-four-rooms' }] }],
        ['the', 'bilinen bir şeyi gösterir', { tur: 'dilbilgisi', kartlar: [{ en: 'The garden is big.', tr: 'Bahçe büyük.', resim: 'the-garden-is-big' }] }]] },
      // 3. Nehir'in Karton Evi (the owner, 25.12.2026): the story, hikayeler.js
      { ad: 'Nehir’in Karton Evi', en: 'Nehir’s House', hikaye: 'karton', kapak: 'hikaye/karton-9', kelimeler: [] },
      // 4. Teyzenin Yeni Evi (the owner, 25.12.2026): the chat, sohbetler.js
      { ad: 'Teyzenin Yeni Evi', en: 'Aunt’s New House', sohbet: 'odalar', kapak: 'hikaye/avatar-teyze', kelimeler: [] },
      // 5. Ev Treni (the owner, 25.12.2026): the station's last etap, tren.js
      { ad: 'Ev Treni', en: 'House Train', tren: 'odalar', vagonlar: ['Kitchen', 'Garden'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'mutfak', ad: 'Mutfak', simge: '🥄', baslik: 'Kitchen · Mutfak', gruplar: [
      { ad: 'Mutfak Bulmacası', oyunAdi: 'Pamuk’un Mutfak Bulmacası', en: 'Kitchen Puzzle', mutfak: true, kelimeler: [
        ['fridge', 'buzdolabı', { tur: 'isim' }], ['table', 'masa', { tur: 'isim' }], ['chair', 'sandalye', { tur: 'isim' }], ['plate', 'tabak', { tur: 'isim' }],
        ['cup', 'fincan', { tur: 'isim' }], ['glass', 'bardak', { tur: 'isim' }], ['spoon', 'kaşık', { tur: 'isim' }], ['fork', 'çatal', { tur: 'isim' }]] },
      // 2. Masanın Üstünde (the owner, 25.12.2026; plan: ISTASYON-PLANI.md): the tanıtım kartları, the owner's pictures with the writing in them, one card for each
      // place word. Its Konuşan Balonlar questions (sorular.js, stop mutfak) are in this same etap
      { ad: 'Masanın Üstünde', tur: 'balon', en: 'On the Table', kelimeler: [
        ['on', 'üstünde', { tur: 'dilbilgisi', kartlar: [{ en: 'The cup is on the table.', tr: 'Fincan masanın üstünde.', resim: 'the-cup-is-on-the-table' }] }],
        ['under', 'altında', { tur: 'dilbilgisi', kartlar: [{ en: 'Pamuk is under the chair.', tr: 'Pamuk sandalyenin altında.', resim: 'pamuk-is-under-the-chair' }] }],
        ['next to', 'yanında', { tur: 'dilbilgisi', kartlar: [{ en: 'The fridge is next to the table.', tr: 'Buzdolabı masanın yanında.', resim: 'the-fridge-is-next-to-the-table' }] }]] },
      // 3. Sürpriz Kahvaltı (the owner, 25.12.2026): the story, hikayeler.js
      { ad: 'Sürpriz Kahvaltı', en: 'Surprise Breakfast', hikaye: 'kahvalti', kapak: 'hikaye/kahvalti-8', kelimeler: [] },
      // 4. Zeynep'in Çay Partisi (the owner, 25.12.2026): the chat, sohbetler.js
      { ad: 'Zeynep’in Çay Partisi', en: 'Zeynep’s Tea Party', sohbet: 'mutfak', kapak: 'hikaye/avatar-zeynep', kelimeler: [] },
      // 5. Mutfak Treni (the owner, 25.12.2026): the station's last etap, tren.js
      { ad: 'Mutfak Treni', en: 'Kitchen Train', tren: 'mutfak', vagonlar: ['Spoon', 'Fork'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'oturma', ad: 'Oturma Odası', simge: '🛋️', baslik: 'Living Room · Oturma Odası', gruplar: [
      { ad: 'Oturma Odası', oyunAdi: 'Oturma Odası', en: 'Living Room', oturma: true, kelimeler: [
        ['sofa', 'koltuk', { tur: 'isim' }], ['TV', 'televizyon', { tur: 'isim' }], ['lamp', 'lamba', { tur: 'isim' }],
        ['door', 'kapı', { tur: 'isim' }], ['window', 'pencere', { tur: 'isim' }], ['key', 'anahtar', { tur: 'isim' }]] },
      // 2. Odada Ne Var? (the owner, 25.12.2026; plan: ISTASYON-PLANI.md): the tanıtım kartları, the owner's pictures with the writing in them: one lamp, two
      // lamps, then a question and its answer. Its Konuşan Balonlar questions (sorular.js, stop oturma) are in this same etap
      { ad: 'Odada Ne Var?', tur: 'balon', en: 'What Is in the Room?', kelimeler: [
        ['there is', 'var', { tur: 'dilbilgisi', kartlar: [{ en: 'There is a lamp next to the sofa.', tr: 'Koltuğun yanında bir lamba var.', resim: 'there-is-a-lamp-next-to-the-sofa' }] }],
        ['there are', 'var (birden çok)', { tur: 'dilbilgisi', kartlar: [{ en: 'There are two lamps in the living room.', tr: 'Oturma odasında iki lamba var.', resim: 'there-are-two-lamps-in-the-living-room' }] }],
        ['is there', 'var mı', { tur: 'dilbilgisi', kartlar: [{ en: 'Is there a TV in the living room?', tr: 'Oturma odasında televizyon var mı?', resim: 'is-there-a-tv-in-the-living-room' },
          { en: 'Yes, there is.', tr: 'Evet, var.', resim: 'yes-there-is' }] }]] },
      // 3. Penceredeki Gölge (the owner, 25.12.2026): the story, hikayeler.js
      { ad: 'Penceredeki Gölge', en: 'The Shadow', hikaye: 'golge', kapak: 'hikaye/golge-2', kelimeler: [] },
      // 4. Komik Oda (the owner, 25.12.2026): the chat, sohbetler.js
      { ad: 'Komik Oda', en: 'The Funny Room', sohbet: 'oturma', kapak: 'hikaye/avatar-selin', kelimeler: [] },
      // 5. Oturma Odası Treni (the owner, 25.12.2026): the station's last etap, tren.js
      { ad: 'Oturma Odası Treni', en: 'Living Room Train', tren: 'oturma', vagonlar: ['Lamp', 'Key'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'yatak', ad: 'Yatak Odası ve Banyo', simge: '🛏️', baslik: 'Bedroom & Bathroom · Yatak Odası ve Banyo', gruplar: [
      { ad: 'Pamuk’un Yatak Odası', oyunAdi: 'Pamuk’un Yatak Odası', en: 'Pamuk’s Bedroom', yatak: true, kelimeler: [
        ['bed', 'yatak', { tur: 'isim' }], ['wardrobe', 'gardırop', { tur: 'isim' }], ['ball', 'top', { tur: 'isim' }], ['towel', 'havlu', { tur: 'isim' }],
        ['toothbrush', 'diş fırçası', { tur: 'isim' }], ['brush', 'saç fırçası', { tur: 'isim' }], ['soap', 'sabun', { tur: 'isim-sayılamaz' }]] },
      // 2. İşte Burada! (the owner, 25.12.2026; plan: ISTASYON-PLANI.md): the tanıtım kartları, the owner's pictures with the writing in them: toy, then here
      // (the ball is not here, it is found, things are handed over). Its Konuşan Balonlar questions (sorular.js, stop yatak) come in this same etap
      { ad: 'İşte Burada!', tur: 'balon', en: 'Here It Is!', kelimeler: [
        ['toy', 'oyuncak', { tur: 'isim', kartlar: [{ en: 'This is my favourite toy.', tr: 'Bu benim en sevdiğim oyuncağım.', resim: 'this-is-my-favourite-toy' }] }],
        ['here', 'burada, işte', { tur: 'dilbilgisi', kartlar: [{ en: 'My ball is not here.', tr: 'Topum burada değil.', resim: 'my-ball-is-not-here' },
          { en: 'Here it is!', tr: 'İşte burada!', resim: 'here-it-is' },
          { en: 'Here is your towel.', tr: 'İşte havlun.', resim: 'here-is-your-towel' },
          { en: 'Here are your toys.', tr: 'İşte oyuncakların.', resim: 'here-are-your-toys' },
          { en: 'Here you are.', tr: 'Buyur.', resim: 'here-you-are' }] }]] },
      // 3. Pamuk'un Banyosu: the story, hikayeler.js
      { ad: 'Pamuk’un Banyosu', en: 'Pamuk’s Bath', hikaye: 'kopuk', kapak: 'hikaye/kopuk-4', kelimeler: [] },
      // 4. Selin'in Çantası: the chat, sohbetler.js
      { ad: 'Selin’in Çantası', en: 'Selin’s Bag', sohbet: 'yatak', kapak: 'hikaye/avatar-selin', kelimeler: [] },
      // 5. Yatak Odası Treni: the train, tren.js
      { ad: 'Yatak Odası Treni', en: 'Bedroom Train', tren: 'yatak', vagonlar: ['Bed', 'Ball'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    // Kural İstasyonu (the owner's plan, 25.12.2026; ISTASYON-PLANI.md): no new words
    { id: 'kural', ad: 'Kural İstasyonu', simge: '📐', baslik: 'Grammar · in, on, under, next to · There is, There are', gruplar: [
      // 1. etap: Pamuk Nerede? (app/english/nerede.js): the Kural Kartı of in / on / under / next to, then Pamuk in his bedroom
      { ad: 'in, on, under, next to', oyunAdi: 'Pamuk Nerede?', en: 'Where Is Pamuk?', nerede: true, kelimeler: [
        ['in', 'içinde', { tur: 'dilbilgisi' }], ['on', 'üstünde', { tur: 'dilbilgisi' }], ['under', 'altında', { tur: 'dilbilgisi' }], ['next to', 'yanında', { tur: 'dilbilgisi' }]] },
      // 2. etap: Bir mi, Çok mu? (app/english/bircok.js): the Kural Kartı of There is / There are, then 8 questions in the living room
      { ad: 'There is / There are', oyunAdi: 'Bir mi, Çok mu?', en: 'One or More?', bircok: true, kelimeler: [
        ['there is', 'bir tane var', { tur: 'dilbilgisi' }], ['there are', 'birden çok var', { tur: 'dilbilgisi' }]] },
      // 3. Kural Treni: the train, tren.js
      { ad: 'Kural Treni', en: 'Grammar Train', tren: 'kural', vagonlar: ['In', 'On'], kapak: 'final/gorevli', kelimeler: [] }
    ] }
  ]
});
