// English, Ada 10: Temel Eylemler (Basic Actions), the 10. bölüm of the English for Kids topic map: the island of verbs. Its plan (stations, words, patterns): ENGLISH-KALIP-PLANI.md › KP-A10
// (the owner, 28.12.2026). In the game so far: Günlük Yaşam's first etap (app/english/gunluk.js, gunluk: true): Efe makes the moves of his day; Hareket ve Beceriler's first (parkta.js, parkta: true): Ela in the park. A station is written here when its
// first etap is made. Questions are written only when the owner asks.
(window.englishAdalari ||= []).push({
  id: 'english-10', ad: 'Temel Eylemler', simge: '🏃', bolum: '10. Bölüm · Basic Actions',
  istasyonlar: [
    { id: 'gunluk', ad: 'Günlük Yaşam', simge: '☀️', baslik: 'Daily Life · Günlük Yaşam', gruplar: [
      { ad: 'Efe’nin Günü', oyunAdi: 'Efe’nin Günü', en: 'Efe’s Day', gunluk: true, kelimeler: [
        ['wake up', 'uyanmak', { tur: 'fiil' }], ['wash', 'yıkamak', { tur: 'fiil' }], ['brush', 'fırçalamak', { tur: 'fiil' }], ['cook', 'yemek yapmak', { tur: 'fiil' }],
        ['get dressed', 'giyinmek', { tur: 'fiil' }], ['drink', 'içmek', { tur: 'fiil' }], ['clean', 'temizlemek', { tur: 'fiil' }], ['love', 'sevmek', { tur: 'fiil' }]] },
      // 2. Her Gün Ne Yaparsın?: the simple present with I, and its questions: I brush my teeth every day. Do you drink milk? What time do you wake up? (#48, #49). The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Her Gün Ne Yaparsın?', tur: 'balon', en: 'What Do You Do Every Day?', kelimeler: [
        ['wake up', 'uyanmak', { tur: 'fiil', kartlar: [{ en: 'What time do you wake up?', tr: 'Saat kaçta uyanırsın?', resim: 'what-time-do-you-wake-up' },
          { en: 'I wake up at seven.', tr: 'Yedide uyanırım.', resim: 'i-wake-up-at-seven' }] }],
        ['every day', 'her gün', { tur: 'zarf', kartlar: [{ en: 'I brush my teeth every day.', tr: 'Her gün dişlerimi fırçalarım.', resim: 'i-brush-my-teeth-every-day' }] }],
        ['clean', 'temizlemek', { tur: 'fiil', kartlar: [{ en: 'I clean my room.', tr: 'Odamı temizlerim.', resim: 'i-clean-my-room' }] }],
        ['drink', 'içmek', { tur: 'fiil', kartlar: [{ en: 'Do you drink milk?', tr: 'Süt içer misin?', resim: 'do-you-drink-milk' }] }],
        ['at', 'saat …’de / …’da', { tur: 'dilbilgisi', kartlar: [{ en: 'I go to bed at nine.', tr: 'Dokuzda yatarım.', resim: 'i-go-to-bed-at-nine' }] }],
        ['love', 'sevmek', { tur: 'fiil', kartlar: [{ en: 'I love you!', tr: 'Seni çok seviyorum!', resim: 'i-love-you' }] }]] },
      // 3. Banyo Sırası: the story, hikayeler.js
      { ad: 'Banyo Sırası', en: 'The Bathroom Queue', hikaye: 'banyo', kapak: 'hikaye/banyo-7', kelimeler: [] },
      // 4. Amcanın Günü: the chat, sohbetler.js
      { ad: 'Amcanın Günü', en: 'Uncle’s Day', sohbet: 'amca', kapak: 'hikaye/avatar-amca', kelimeler: [] },
      // 5. Günlük Yaşam Treni: the train, tren.js
      { ad: 'Günlük Yaşam Treni', en: 'Daily Life Train', tren: 'gunluk', vagonlar: ['Wash', 'Brush'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'hareket', ad: 'Hareket ve Beceriler', simge: '🚲', baslik: 'Move & Do · Hareket ve Beceriler', gruplar: [
      { ad: 'Ela Parkta', oyunAdi: 'Ela Parkta', en: 'Ela in the Park', parkta: true, kelimeler: [
        ['come', 'gelmek', { tur: 'fiil' }], ['stop', 'durmak', { tur: 'fiil' }], ['sing', 'şarkı söylemek', { tur: 'fiil' }], ['dance', 'dans etmek', { tur: 'fiil' }],
        ['find', 'bulmak', { tur: 'fiil' }], ['ride', 'binmek', { tur: 'fiil' }]] },
      // 2. Bana Yardım Eder misin?: asking for help and how often: Can you help me? I always help my mother. I never drink coffee. (#50, #51); Come here! Come to my party!. The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Bana Yardım Eder misin?', tur: 'balon', en: 'Can You Help Me?', kelimeler: [
        ['help', 'yardım etmek', { tur: 'fiil', kartlar: [{ en: 'Can you help me?', tr: 'Bana yardım eder misin?', resim: 'can-you-help-me' }] }],
        ['always', 'her zaman', { tur: 'zarf', kartlar: [{ en: 'I always help my mother.', tr: 'Anneme her zaman yardım ederim.', resim: 'i-always-help-my-mother' }] }],
        ['sometimes', 'bazen', { tur: 'zarf', kartlar: [{ en: 'I sometimes ride a horse.', tr: 'Bazen ata binerim.', resim: 'i-sometimes-ride-a-horse' }] }],
        ['never', 'hiç, hiçbir zaman', { tur: 'zarf', kartlar: [{ en: 'I never drink coffee.', tr: 'Hiç kahve içmem.', resim: 'i-never-drink-coffee' }] }],
        ['come', 'gelmek', { tur: 'fiil', kartlar: [{ en: 'Come here!', tr: 'Buraya gel!', resim: 'come-here' },
          { en: 'Come to my party!', tr: 'Partime gel!', resim: 'come-to-my-party' }] }]] },
      // 3. Bahçede Gösteri: the story, hikayeler.js
      { ad: 'Bahçede Gösteri', en: 'The Garden Show', hikaye: 'gosteri', kapak: 'hikaye/gosteri-7', kelimeler: [] },
      // 4. İnatçı Eşek: the chat, sohbetler.js
      { ad: 'İnatçı Eşek', en: 'The Stubborn Donkey', sohbet: 'esek', kapak: 'hikaye/avatar-selin', kelimeler: [] },
      // 5. Hareket Treni: the train, tren.js
      { ad: 'Hareket Treni', en: 'Move & Do Train', tren: 'hareket', vagonlar: ['Help', 'Stop'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'elile', ad: 'El ile Yapılanlar', simge: '✋', baslik: 'Hands & Actions · El ile Yapılanlar', gruplar: [
      { ad: 'Zeynep Bahçede', oyunAdi: 'Zeynep Bahçede', en: 'Zeynep in the Garden', bahcede: true, kelimeler: [
        ['give', 'vermek', { tur: 'fiil' }], ['take', 'almak', { tur: 'fiil' }], ['put', 'koymak', { tur: 'fiil' }], ['hold', 'tutmak', { tur: 'fiil' }],
        ['carry', 'taşımak', { tur: 'fiil' }], ['pull', 'çekmek', { tur: 'fiil' }], ['push', 'itmek', { tur: 'fiil' }]] },
      // 2. Bana Kaşığı Ver: asking for a thing and putting it somewhere: Give me the spoon, please. Put the cup on the table. (#52, #53); Take my hand. Hold the door, please. Push the door. I can carry my bag. The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Bana Kaşığı Ver', tur: 'balon', en: 'Give Me the Spoon', kelimeler: [
        ['give', 'vermek', { tur: 'fiil', kartlar: [{ en: 'Give me the spoon, please.', tr: 'Bana kaşığı ver, lütfen.', resim: 'give-me-the-spoon-please' }] }],
        ['put', 'koymak', { tur: 'fiil', kartlar: [{ en: 'Put the cup on the table.', tr: 'Fincanı masanın üstüne koy.', resim: 'put-the-cup-on-the-table' }] }],
        ['take', 'almak', { tur: 'fiil', kartlar: [{ en: 'Take my hand.', tr: 'Elimi tut.', resim: 'take-my-hand' }] }],
        ['hold', 'tutmak', { tur: 'fiil', kartlar: [{ en: 'Hold the door, please.', tr: 'Kapıyı tut, lütfen.', resim: 'hold-the-door-please' }] }],
        ['push', 'itmek', { tur: 'fiil', kartlar: [{ en: 'Push the door.', tr: 'Kapıyı it.', resim: 'push-the-door' }] }],
        ['carry', 'taşımak', { tur: 'fiil', kartlar: [{ en: 'I can carry my bag.', tr: 'Çantamı taşıyabilirim.', resim: 'i-can-carry-my-bag' }] }]] },
      // 3. Koltuk Nereye?: the story, hikayeler.js
      { ad: 'Koltuk Nereye?', en: 'Where Is the Sofa?', hikaye: 'koltuk', kapak: 'hikaye/koltuk-10', kelimeler: [] },
      // 4. Bir Tabak Fazla: the chat, sohbetler.js
      { ad: 'Bir Tabak Fazla', en: 'One More Plate', sohbet: 'tabak', kapak: 'hikaye/avatar-anne', kelimeler: [] },
      // 5. El İşleri Treni: the train, tren.js
      { ad: 'El İşleri Treni', en: 'Hands & Actions Train', tren: 'elile', vagonlar: ['Push', 'Pull'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'duyular', ad: 'Duyular ve İletişim', simge: '👂', baslik: 'Senses & Talking · Duyular ve İletişim', gruplar: [
      { ad: 'Zeynep Göl Kenarında', oyunAdi: 'Zeynep Göl Kenarında', en: 'Zeynep by the Lake', golde: true, kelimeler: [
        ['understand', 'anlamak', { tur: 'fiil' }], ['see', 'görmek', { tur: 'fiil' }], ['ask', 'sormak', { tur: 'fiil' }], ['hear', 'duymak', { tur: 'fiil' }],
        ['answer', 'cevap vermek', { tur: 'fiil' }], ['talk', 'konuşmak', { tur: 'fiil' }], ['know', 'bilmek', { tur: 'fiil' }], ['smell', 'koklamak', { tur: 'fiil' }]] },
      // 2. Ne Görüyorsun?: the senses with can, and words about talking: What can you see? I can see a bird. (#54); Can you hear me? Can I ask a question? Say hello! How do you spell cat? (#55). The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Ne Görüyorsun?', tur: 'balon', en: 'What Can You See?', kelimeler: [
        ['see', 'görmek', { tur: 'fiil', kartlar: [{ en: 'What can you see?', tr: 'Ne görebiliyorsun?', resim: 'what-can-you-see' },
          { en: 'I can see a bird.', tr: 'Bir kuş görebiliyorum.', resim: 'i-can-see-a-bird' }] }],
        ['hear', 'duymak', { tur: 'fiil', kartlar: [{ en: 'Can you hear me?', tr: 'Beni duyabiliyor musun?', resim: 'can-you-hear-me' }] }],
        ['question', 'soru', { tur: 'isim', kartlar: [{ en: 'Can I ask a question?', tr: 'Bir soru sorabilir miyim?', resim: 'can-i-ask-a-question' }] }],
        ['say', 'demek, söylemek', { tur: 'fiil', kartlar: [{ en: 'Say hello!', tr: 'Merhaba de!', resim: 'say-hello' }] }],
        ['spell', 'harf harf söylemek', { tur: 'dilbilgisi', kartlar: [{ en: 'How do you spell cat?', tr: '“Cat” kelimesi harf harf nasıl söylenir?', resim: 'how-do-you-spell-cat' }] }]] },
      // 3. Gözler Kapalı: the story, hikayeler.js
      { ad: 'Gözler Kapalı', en: 'Close Your Eyes', hikaye: 'gozler', kapak: 'hikaye/gozler-7', kelimeler: [] },
      // 4. Beni Duyuyor musun?: the chat, sohbetler.js
      { ad: 'Beni Duyuyor musun?', en: 'Can You Hear Me?', sohbet: 'duyuyor', kapak: 'hikaye/avatar-hala', kelimeler: [] },
      // 5. Duyular Treni: the train, tren.js
      { ad: 'Duyular Treni', en: 'Senses Train', tren: 'duyular', vagonlar: ['Ask', 'Answer'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'kural', ad: 'Kural İstasyonu', simge: '📐', baslik: 'Grammar · every day, now, always, sometimes, never', gruplar: [
      // hergun.js, two etaps of one game: the one whose words have always is the second. No tanıtım: its Kural Kartı, then the questions
      { ad: 'Her Gün mü, Şu An mı?', oyunAdi: 'Her Gün mü, Şu An mı?', en: 'Every Day or Now?', hergun: true, kelimeler: [
        ['every day', 'her gün', { tur: 'zarf' }], ['now', 'şimdi', { tur: 'zarf' }]] },
      { ad: 'Ne Sıklıkla?', oyunAdi: 'Ne Sıklıkla?', en: 'How Often?', hergun: true, kelimeler: [
        ['always', 'her zaman', { tur: 'zarf' }], ['sometimes', 'bazen', { tur: 'zarf' }], ['never', 'hiç, hiçbir zaman', { tur: 'zarf' }]] }] }]
});
