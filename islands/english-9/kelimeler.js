// English, Ada 9: Zaman (Time), the 9. bölüm of the English for Kids topic map. The island's plan (stations, words, patterns): ENGLISH-KALIP-PLANI.md › KP-A9
// (the owner, 27.12.2026). In the game so far: Günler's first etap (app/english/gunler.js, gunler: true): the seven days, a page flying from a calendar to the week
// board; Saat's first etap (app/english/saat.js, saat: true): three clocks that show one time;
// Aylar's two etaps (app/english/aylar.js, aylar: true): six months each, asked; month and year in both, on the film, not asked; Özel Günler's first etap (app/english/parti.js, parti: true): the living room becomes a party. Questions are written only when the owner asks.
(window.englishAdalari ||= []).push({
  id: 'english-9', ad: 'Zaman', simge: '⏰', bolum: '9. Bölüm · Time',
  istasyonlar: [
    { id: 'gunler', ad: 'Günler', simge: '📅', baslik: 'Days · Günler', gruplar: [
      { ad: 'Haftanın Günleri', oyunAdi: 'Haftanın Günleri', en: 'Days of the Week', gunler: true, kelimeler: [
        ['Monday', 'Pazartesi', { tur: 'isim' }], ['Tuesday', 'Salı', { tur: 'isim' }], ['Wednesday', 'Çarşamba', { tur: 'isim' }], ['Thursday', 'Perşembe', { tur: 'isim' }],
        ['Friday', 'Cuma', { tur: 'isim' }], ['Saturday', 'Cumartesi', { tur: 'isim' }], ['Sunday', 'Pazar', { tur: 'isim' }]] },
      // 2. Bugün Günlerden Ne?: the four lessons, then What day is it today? and on + day. The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Bugün Günlerden Ne?', tur: 'balon', en: 'What Day Is It?', kelimeler: [
        ['maths', 'matematik', { tur: 'isim-sayılamaz', kartlar: [{ en: 'maths', tr: 'matematik', resim: 'maths' }] }],
        ['art', 'resim (ders)', { tur: 'isim-sayılamaz', kartlar: [{ en: 'art', tr: 'resim (ders)', resim: 'art' }] }],
        ['music', 'müzik', { tur: 'isim-sayılamaz', kartlar: [{ en: 'music', tr: 'müzik', resim: 'music' }] }],
        ['English', 'İngilizce', { tur: 'isim-sayılamaz', kartlar: [{ en: 'English', tr: 'İngilizce', resim: 'english' }] }],
        ['today', 'bugün', { tur: 'dilbilgisi', kartlar: [{ en: 'What day is it today?', tr: 'Bugün günlerden ne?', resim: 'what-day-is-it-today' },
          { en: 'It is Monday.', tr: 'Bugün pazartesi.', resim: 'it-is-monday' }] }],
        ['day', 'gün', { tur: 'dilbilgisi', kartlar: [{ en: 'What day is music?', tr: 'Müzik hangi gün?', resim: 'what-day-is-music' },
          { en: 'It is on Monday.', tr: 'Pazartesi günü.', resim: 'it-is-on-monday' },
          { en: 'I have music on Monday.', tr: 'Pazartesi günü müzik dersim var.', resim: 'i-have-music-on-monday' }] }],
        ['week', 'hafta', { tur: 'dilbilgisi', kartlar: [{ en: 'There are seven days in a week.', tr: 'Bir haftada yedi gün vardır.', resim: 'there-are-seven-days-in-a-week' }] }]] },
      // 3. Efe'nin Karışık Haftası: the story, hikayeler.js
      { ad: 'Efe’nin Karışık Haftası', en: 'Efe’s Mixed-Up Week', hikaye: 'hafta', kapak: 'hikaye/hafta-3', kelimeler: [] },
      // 4. Hangi Gün?: the chat, sohbetler.js
      { ad: 'Hangi Gün?', en: 'Which Day?', sohbet: 'hangigun', kapak: 'hikaye/avatar-dede', kelimeler: [] },
      // 5. Hafta Treni: the train, tren.js
      { ad: 'Hafta Treni', en: 'Week Train', tren: 'gunler', vagonlar: ['Music', 'Art'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'saat', ad: 'Saat', simge: '🕒', baslik: 'Clock · Saat', gruplar: [
      { ad: 'Zaman Odası', oyunAdi: 'Zaman Odası', en: 'The Time Room', saat: true, kelimeler: [
        ['clock', 'saat', { tur: 'isim' }], ['watch', 'kol saati', { tur: 'isim' }], ['alarm', 'alarm', { tur: 'isim' }], ['time', 'zaman', { tur: 'isim' }],
        ['hour', 'saat (60 dk)', { tur: 'isim' }], ['minute', 'dakika', { tur: 'isim' }], ['o\'clock', 'tam saat', { tur: 'zarf' }], ['half past', 'buçuk', { tur: 'zarf' }]] },
      // 2. Saat Kaç?: now, What time is it? and at + hour. The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap. The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Saat Kaç?', tur: 'balon', en: 'What Time Is It?', kelimeler: [
        ['now', 'şimdi', { tur: 'dilbilgisi', kartlar: [{ en: 'now', tr: 'şimdi', resim: 'now' }] }],
        ['time', 'zaman', { tur: 'isim', kartlar: [{ en: 'What time is it?', tr: 'Saat kaç?', resim: 'what-time-is-it' },
          { en: 'It is three o’clock.', tr: 'Saat üç.', resim: 'it-is-three-oclock' },
          { en: 'It is half past three.', tr: 'Saat üç buçuk.', resim: 'it-is-half-past-three' }] }],
        ['at', 'saat …’de / …’da', { tur: 'dilbilgisi', kartlar: [{ en: 'What time is music?', tr: 'Müzik saat kaçta?', resim: 'what-time-is-music' },
          { en: 'It is at ten o’clock.', tr: 'Saat onda.', resim: 'it-is-at-ten-oclock' }] }]] },
      // 3. Pasta Saati: the story, hikayeler.js
      { ad: 'Pasta Saati', en: 'Cake Time', hikaye: 'pasta', kapak: 'hikaye/pasta-9', kelimeler: [] },
      // 4. Orada Saat Kaç?: the chat, sohbetler.js
      { ad: 'Orada Saat Kaç?', en: 'Day and Night', sohbet: 'saat', kapak: 'hikaye/avatar-dayi', kelimeler: [] },
      // 5. Saat Treni: the train, tren.js
      { ad: 'Saat Treni', en: 'Clock Train', tren: 'saat', vagonlar: ['Clock', 'Watch'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'aylar', ad: 'Aylar', simge: '🌳', baslik: 'Months · Aylar', gruplar: [
      { ad: 'Ocak – Haziran', oyunAdi: 'Ocak – Haziran', en: 'January – June', aylar: true, kelimeler: [
        ['January', 'Ocak', { tur: 'isim' }], ['February', 'Şubat', { tur: 'isim' }], ['March', 'Mart', { tur: 'isim' }], ['April', 'Nisan', { tur: 'isim' }],
        ['May', 'Mayıs', { tur: 'isim' }], ['June', 'Haziran', { tur: 'isim' }], ['month', 'ay', { tur: 'isim' }], ['year', 'yıl', { tur: 'isim' }]] },
      { ad: 'Temmuz – Aralık', oyunAdi: 'Temmuz – Aralık', en: 'July – December', aylar: true, kelimeler: [
        ['July', 'Temmuz', { tur: 'isim' }], ['August', 'Ağustos', { tur: 'isim' }], ['September', 'Eylül', { tur: 'isim' }], ['October', 'Ekim', { tur: 'isim' }],
        ['November', 'Kasım', { tur: 'isim' }], ['December', 'Aralık', { tur: 'isim' }], ['month', 'ay', { tur: 'isim' }], ['year', 'yıl', { tur: 'isim' }]] },
      // 3. Doğum Günün Ne Zaman?: birthday, month, when and year: What month is it? It is May. When is your birthday? It is in May. (#45, #46). The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Doğum Günün Ne Zaman?', tur: 'balon', en: 'When Is Your Birthday?', kelimeler: [
        ['birthday', 'doğum günü', { tur: 'isim', kartlar: [{ en: 'birthday', tr: 'doğum günü', resim: 'birthday' }] }],
        ['month', 'ay', { tur: 'isim', kartlar: [{ en: 'What month is it?', tr: 'Hangi aydayız?', resim: 'what-month-is-it' },
          { en: 'It is May.', tr: 'Mayıs ayındayız.', resim: 'it-is-may' }] }],
        ['when', 'ne zaman', { tur: 'dilbilgisi', kartlar: [{ en: 'When is your birthday?', tr: 'Doğum günün ne zaman?', resim: 'when-is-your-birthday' },
          { en: 'It is in May.', tr: 'Mayısta.', resim: 'it-is-in-may' }] }],
        ['year', 'yıl', { tur: 'isim', kartlar: [{ en: 'There are twelve months in a year.', tr: 'Bir yılda on iki ay vardır.', resim: 'there-are-twelve-months-in-a-year' }] }]] },
      // 4. Doğum Günü Takvimi: the story, hikayeler.js
      { ad: 'Doğum Günü Takvimi', en: 'The Birthday Calendar', hikaye: 'takvim', kapak: 'hikaye/takvim-10', kelimeler: [] },
      // 5. Favori Ayım: the chat, sohbetler.js
      { ad: 'Favori Ayım', en: 'My Favourite Month', sohbet: 'favoriay', kapak: 'hikaye/avatar-ela', kelimeler: [] },
      // 6. Aylar Treni: the train, tren.js
      { ad: 'Aylar Treni', en: 'Month Train', tren: 'aylar', vagonlar: ['March', 'July'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'ozel-gunler', ad: 'Özel Günler', simge: '🎉', baslik: 'Celebrations · Özel Günler', gruplar: [
      { ad: 'Parti Zamanı', oyunAdi: 'Parti Zamanı', en: 'Party Time', parti: true, kelimeler: [
        ['gift', 'hediye', { tur: 'isim' }], ['candle', 'mum', { tur: 'isim' }], ['balloon', 'balon', { tur: 'isim' }],
        ['flag', 'bayrak', { tur: 'isim' }], ['card', 'kart', { tur: 'isim' }], ['party', 'parti', { tur: 'isim' }]] },
      // 2. Kutlu Olsun!: Happy Children’s Day! When is the party? It is on Saturday. (#47, When with a party). The tanıtım kartları, the owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js) come in this same etap
      { ad: 'Kutlu Olsun!', tur: 'balon', en: 'Happy Birthday!', kelimeler: [
        ['children’s day', 'Çocuk Bayramı', { tur: 'isim', kartlar: [{ en: 'Happy Children’s Day!', tr: 'Çocuk Bayramın kutlu olsun!', resim: 'happy-childrens-day' }] }],
        ['party', 'parti', { tur: 'isim', kartlar: [{ en: 'When is the party?', tr: 'Parti ne zaman?', resim: 'when-is-the-party' },
          { en: 'It is on Saturday.', tr: 'Cumartesi günü.', resim: 'it-is-on-saturday' }] }]] },
      // 3. Babaannenin Sürprizi: the story, hikayeler.js
      { ad: 'Babaannenin Sürprizi', en: 'Grandmother’s Surprise', hikaye: 'surpriz', kapak: 'hikaye/surpriz-4', kelimeler: [] },
      // 4. Parti Telefonu: the chat, sohbetler.js
      { ad: 'Parti Telefonu', en: 'When Is the Party?', sohbet: 'partitelefonu', kapak: 'hikaye/avatar-anneanne', kelimeler: [] },
      // 5. Kutlama Treni: the train, tren.js
      { ad: 'Kutlama Treni', en: 'Party Train', tren: 'ozelgunler', vagonlar: ['Party', 'Gift'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'kural', ad: 'Kural İstasyonu', simge: '📐', baslik: 'Grammar · today, now, at, on, in', gruplar: [
      { ad: 'today / now / at', oyunAdi: 'Bugün, Şimdi, Saat Kaçta?', en: 'Today, Now, At', bugun: true, kelimeler: [
        ['today', 'bugün', { tur: 'dilbilgisi' }], ['now', 'şimdi', { tur: 'dilbilgisi' }], ['at', 'saat …’de / …’da', { tur: 'dilbilgisi' }]] },
      { ad: 'at / on / in', oyunAdi: 'Saat mi, Gün mü, Ay mı?', en: 'At, On, In', bugun: true, kelimeler: [
        ['at', 'saat …’de / …’da', { tur: 'dilbilgisi' }], ['on', '… günü', { tur: 'dilbilgisi' }], ['in', '… ayında', { tur: 'dilbilgisi' }]] }] }]
});
