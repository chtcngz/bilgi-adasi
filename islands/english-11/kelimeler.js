// English, Ada 11: Doğa ve Hava (Nature & Weather), the 11. bölüm of the English for Kids topic map: the places of nature, the weather, the seasons. Its plan (stations, words, patterns): ENGLISH-KALIP-PLANI.md › KP-A11. A station is written here
// when its first etap is made. Questions are written only when the owner asks.
(window.englishAdalari ||= []).push({
  id: 'english-11', ad: 'Doğa ve Hava', simge: '🌦️', bolum: '11. Bölüm · Nature & Weather',
  istasyonlar: [
    { id: 'yerler', ad: 'Doğadaki Yerler', simge: '🏞️', baslik: 'Places in Nature · Doğadaki Yerler', gruplar: [
      { ad: 'Dürbünle Doğa Keşfi', oyunAdi: 'Dürbünle Doğa Keşfi', en: 'Nature Lookout', durbun: true, kelimeler: [
        ['forest', 'orman', { tur: 'isim' }], ['river', 'nehir', { tur: 'isim' }], ['island', 'ada', { tur: 'isim' }],
        ['sea', 'deniz', { tur: 'isim' }], ['sun', 'güneş', { tur: 'isim' }], ['sky', 'gökyüzü', { tur: 'isim' }]] },
      { ad: 'Gece Manzarası', oyunAdi: 'Gece Manzarası', en: 'Night View', durbun: true, kelimeler: [
        ['mountain', 'dağ', { tur: 'isim' }], ['lake', 'göl', { tur: 'isim' }], ['beach', 'plaj', { tur: 'isim' }],
        ['moon', 'ay', { tur: 'isim' }], ['star', 'yıldız', { tur: 'isim' }]] },
      // 3. Büyük ama Küçük: two sentences joined with but: The sea is big, but the lake is small. (#56); Look at the moon! (#57); We are on the beach. The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Büyük ama Küçük', tur: 'balon', en: 'Big but Small', kelimeler: [
        ['but', 'ama', { tur: 'dilbilgisi', kartlar: [{ en: 'The sea is big, but the lake is small.', tr: 'Deniz büyük ama göl küçük.', resim: 'the-sea-is-big-but-the-lake-is-small' },
          { en: 'The sun is yellow, but the moon is white.', tr: 'Güneş sarı ama ay beyaz.', resim: 'the-sun-is-yellow-but-the-moon-is-white' },
          { en: 'I can swim, but I cannot fly.', tr: 'Yüzebilirim ama uçamam.', resim: 'i-can-swim-but-i-cannot-fly' }] }],
        ['moon', 'ay', { tur: 'isim', kartlar: [{ en: 'I can see the moon, but I cannot see the stars.', tr: 'Ayı görebiliyorum ama yıldızları göremiyorum.', resim: 'i-can-see-the-moon-but-i-cannot-see-the-stars' }] }],
        ['beach', 'plaj', { tur: 'isim', kartlar: [{ en: 'We are on the beach.', tr: 'Plajdayız.', resim: 'we-are-on-the-beach' }] }],
        ['look', 'bakmak', { tur: 'dilbilgisi', kartlar: [{ en: 'Look at the moon!', tr: 'Aya bak!', resim: 'look-at-the-moon' }] }]] },
      // 4. Kumdan Dağ: the story, hikayeler.js
      { ad: 'Kumdan Dağ', en: 'The Sand Mountain', hikaye: 'kumdan', kapak: 'hikaye/kumdan-6', kelimeler: [] },
      // 5. Aynı Ay: the chat, sohbetler.js
      { ad: 'Aynı Ay', en: 'The Same Moon', sohbet: 'ayniay', kapak: 'hikaye/avatar-selin', kelimeler: [] },
      // 6. Doğa Treni: the train, tren.js
      { ad: 'Doğa Treni', en: 'Nature Train', tren: 'yerler', vagonlar: ['Lake', 'Star'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'hava', ad: 'Hava Durumu', simge: '🌦️', baslik: 'The Weather · Hava Durumu', gruplar: [
      { ad: 'Hava Olayları', oyunAdi: 'Hava Olayları', en: 'Weather Watch', hava: true, kelimeler: [
        ['sun', 'güneş', { tur: 'isim' }], ['cloud', 'bulut', { tur: 'isim' }], ['rain', 'yağmur', { tur: 'isim-sayılamaz' }], ['snow', 'kar', { tur: 'isim-sayılamaz' }],
        ['wind', 'rüzgâr', { tur: 'isim-sayılamaz' }]] },
      { ad: 'Hava Nasıl?', oyunAdi: 'Hava Nasıl?', en: 'How Is the Weather?', hava: true, kelimeler: [
        ['sunny', 'güneşli', { tur: 'sıfat' }], ['cloudy', 'bulutlu', { tur: 'sıfat' }], ['rainy', 'yağmurlu', { tur: 'sıfat' }], ['snowy', 'karlı', { tur: 'sıfat' }],
        ['windy', 'rüzgârlı', { tur: 'sıfat' }]] },
      // 3. Neden Mont Giydin?: How is the weather? It is sunny. (#58); Why are you wearing a coat? Because it is snowy. (#59). The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Neden Mont Giydin?', tur: 'balon', en: 'Why Are You Wearing a Coat?', kelimeler: [
        ['weather', 'hava', { tur: 'isim-sayılamaz', kartlar: [{ en: 'How is the weather?', tr: 'Hava nasıl?', resim: 'how-is-the-weather' },
          { en: 'It is sunny.', tr: 'Hava güneşli.', resim: 'it-is-sunny' },
          { en: 'The weather is cold.', tr: 'Hava soğuk.', resim: 'the-weather-is-cold' }] }],
        ['why', 'neden', { tur: 'dilbilgisi', kartlar: [{ en: 'Why are you wearing a coat?', tr: 'Neden mont giyiyorsun?', resim: 'why-are-you-wearing-a-coat' }] }],
        ['because', 'çünkü', { tur: 'dilbilgisi', kartlar: [{ en: 'Because it is snowy.', tr: 'Çünkü hava karlı.', resim: 'because-it-is-snowy' },
          { en: 'I am happy because it is sunny.', tr: 'Mutluyum çünkü hava güneşli.', resim: 'i-am-happy-because-it-is-sunny' }] }]] },
      // 4. Efe Kar Bekliyor: the story, hikayeler.js
      { ad: 'Efe Kar Bekliyor', en: 'Waiting for Snow', hikaye: 'kar', kapak: 'hikaye/kar-1', kelimeler: [] },
      // 5. Anneannenin Çantası: the chat, sohbetler.js
      { ad: 'Anneannenin Çantası', en: 'Grandmother’s Bag', sohbet: 'canta', kapak: 'hikaye/avatar-anneanne', kelimeler: [] },
      // 6. Hava Treni: the train, tren.js
      { ad: 'Hava Treni', en: 'Weather Train', tren: 'hava', vagonlar: ['Sun', 'Cloud'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'mevsimler', ad: 'Mevsimler', simge: '🍂', baslik: 'The Seasons · Mevsimler', gruplar: [
      { ad: 'Mevsim Ağacı', oyunAdi: 'Mevsim Ağacı', en: 'The Season Tree', mevsim: true, kelimeler: [
        ['spring', 'ilkbahar', { tur: 'isim' }], ['summer', 'yaz', { tur: 'isim' }], ['autumn', 'sonbahar', { tur: 'isim' }], ['winter', 'kış', { tur: 'isim' }],
        ['shine', 'parlamak', { tur: 'fiil' }], ['blow', 'esmek', { tur: 'fiil' }], ['grow', 'büyümek', { tur: 'fiil' }]] },
      // 2. Kışın Kar Yağar: It snows in winter. The sun shines. (#60); Does it rain in summer? It does not snow in summer. (#61). The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Kışın Kar Yağar', tur: 'balon', en: 'It Snows in Winter', kelimeler: [
        ['winter', 'kış', { tur: 'isim', kartlar: [{ en: 'It snows in winter.', tr: 'Kışın kar yağar.', resim: 'it-snows-in-winter' }] }],
        ['autumn', 'sonbahar', { tur: 'isim', kartlar: [{ en: 'It rains in autumn.', tr: 'Sonbaharda yağmur yağar.', resim: 'it-rains-in-autumn' }] }],
        ['summer', 'yaz', { tur: 'isim', kartlar: [{ en: 'The sun shines in summer.', tr: 'Yazın güneş parlar.', resim: 'the-sun-shines-in-summer' }] }],
        ['blow', 'esmek', { tur: 'fiil', kartlar: [{ en: 'The wind blows in autumn.', tr: 'Sonbaharda rüzgâr eser.', resim: 'the-wind-blows-in-autumn' }] }],
        ['spring', 'ilkbahar', { tur: 'isim', kartlar: [{ en: 'Flowers grow in spring.', tr: 'Çiçekler ilkbaharda büyür.', resim: 'flowers-grow-in-spring' }] }],
        ['does', '(he, she, it için soru ve olumsuz yardımcısı)', { tur: 'dilbilgisi', kartlar: [{ en: 'Does it rain in summer?', tr: 'Yazın yağmur yağar mı?', resim: 'does-it-rain-in-summer' },
          { en: 'It does not snow in summer.', tr: 'Yazın kar yağmaz.', resim: 'it-does-not-snow-in-summer' }] }]] },
      // 3. Efe'nin Ağacı: the story, hikayeler.js
      { ad: 'Efe’nin Ağacı', en: 'Efe’s Tree', hikaye: 'agac', kapak: 'hikaye/agac-1', kelimeler: [] },
      // 4. Ters Mevsimler: the chat, sohbetler.js
      { ad: 'Ters Mevsimler', en: 'Upside-Down Seasons', sohbet: 'ters', kapak: 'hikaye/avatar-dayi', kelimeler: [] },
      // 5. Mevsim Treni: the train, tren.js
      { ad: 'Mevsim Treni', en: 'Season Train', tren: 'mevsimler', vagonlar: ['Spring', 'Winter'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'kural', ad: 'Kural İstasyonu', simge: '📐', baslik: 'Grammar · Kural İstasyonu', gruplar: [
      // yapar.js, two etaps of one game: the one whose words have does is the second
      { ad: 'Kim Ne Yapar?', oyunAdi: 'Kim Ne Yapar?', en: 'Who Does What?', yapar: true, kelimeler: [
        ['likes', 'sever', { tur: 'fiil' }], ['reads', 'okur', { tur: 'fiil' }], ['jumps', 'zıplar', { tur: 'fiil' }]] },
      { ad: 'Do mu, Does mu?', oyunAdi: 'Do mu, Does mu?', en: 'Do or Does?', yapar: true, kelimeler: [
        ['do', '(I, you, we, they için soru ve olumsuz yardımcısı)', { tur: 'dilbilgisi' }], ['does', '(he, she, it için soru ve olumsuz yardımcısı)', { tur: 'dilbilgisi' }]] },
      // 3. Kural Treni: the train, tren.js
      { ad: 'Kural Treni', en: 'Rule Train', tren: 'kural', vagonlar: ['Likes', 'Does'], kapak: 'final/gorevli', kelimeler: [] }
    ] }]
});
