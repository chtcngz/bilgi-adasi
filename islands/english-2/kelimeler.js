// English, Ada 2 (Temel Kavramlar): the words of every station, by the owner's lists (see app/islands/english-1/kelimeler.js
// for the fields). A station without etaps yet stays locked on the map ("Yakında").
// A colour etap (renkler: ['red', …]): no cards; the chameleon eats the colours' cherries (app/english/renkler.js). An etap with
// cards: [English, Türkçe, { resim }] as in english-1 (assets/images/english/<resim>.webp). British spelling (colour, favourite).
(window.englishAdalari ||= []).push({
  id: 'english-2', ad: 'Temel Kavramlar', simge: '🎨', bolum: '2. Bölüm · Basic Concepts',
  istasyonlar: [
    { id: 'renkler', ad: 'Renkler', simge: '🎨', baslik: 'Colours · Renkler', gruplar: [
      { ad: 'Red, blue, yellow, green, orange', oyunAdi: 'Renkli Bukalemun', renkler: ['red', 'blue', 'yellow', 'green', 'orange'], kelimeler: [
        ['red', 'kırmızı'], ['blue', 'mavi'], ['yellow', 'sarı'], ['green', 'yeşil'], ['orange', 'turuncu']] },
      { ad: 'Purple, pink, brown, black, white', oyunAdi: 'Renkli Bukalemun', renkler: ['purple', 'pink', 'brown', 'black', 'white'], kelimeler: [
        ['purple', 'mor'], ['pink', 'pembe'], ['brown', 'kahverengi'], ['black', 'siyah'], ['white', 'beyaz']] },
      { ad: 'Renk sorma', tur: 'balon', ikon: 'ikon/bukalemun', en: 'Asking About Colours', kelimeler: [
        ['What colour is it?', 'O ne renk?', { resim: 'what-colour-is-it' }], ['It is …', 'O …', { resim: 'it-is' }],
        ['Is it …?', 'O … mi?', { resim: 'is-it' }], ['Yes, it is.', 'Evet, öyle.', { resim: 'yes-it-is' }],
        ['No, it is not.', 'Hayır, değil.', { resim: 'no-it-is-not' }], ['What is your favourite colour?', 'En sevdiğin renk ne?', { resim: 'what-is-your-favourite-colour' }],
        ['My favourite colour is …', 'En sevdiğim renk …', { resim: 'my-favourite-colour-is' }],
        ['colourful', 'rengârenk', { resim: 'colourful' }]] },
      // a story etap: Hikâyeyi Tamamla (hikayeler.js, app/english/hikaye-sorusu.js)
      { ad: 'Renkli Hediye Kutusu', en: 'The Colourful Gift Box', hikaye: 'renk', ikon: 'ikon/renk', kapak: 'hikaye/renk-1', kelimeler: [] },
      // a chat etap: Canlı Sohbet with Zeynep (sohbetler.js, app/english/sohbet.js)
      { ad: 'Zeynep ile Sohbet', en: 'Chat with Zeynep', sohbet: 'renk', ikon: 'ikon/zeynep', kapak: 'hikaye/avatar-zeynep', kelimeler: [] },
      // Renk Treni (tren.js, app/english/final-tren.js): no cards, it starts at once
      { ad: 'Renk Treni', en: 'Colour Train', tren: 'renk', vagonlar: ['Red', 'Blue'], kapak: 'final/gorevli', kelimeler: [] }] },
    // a shape etap (sekiller: […]): no cards; Usta Kunduz gnaws a log into each shape (app/english/atolye.js)
    { id: 'sekiller', ad: 'Şekiller', simge: '🔷', baslik: 'Shapes · Şekiller', gruplar: [
      { ad: 'Kunduzun Atölyesi', oyunAdi: 'Kunduzun Atölyesi', en: 'Circle, square, triangle, star, rectangle, heart', sekiller: ['circle', 'square', 'triangle', 'star', 'rectangle', 'heart'], kelimeler: [
        ['circle', 'daire'], ['square', 'kare'], ['triangle', 'üçgen'], ['star', 'yıldız'], ['rectangle', 'dikdörtgen'], ['heart', 'kalp']] },
      // the shape questions: tanıtım kartları, then Konuşan Balonlar. Yes, it is. / No, it is not. are Renk sorma's cards.
      { ad: 'Şekil sorma', tur: 'balon', ikon: 'ikon/kunduz', en: 'Asking About Shapes', kelimeler: [
        ['shapes', 'şekiller', { resim: 'shapes' }], ['What is this?', 'Bu ne?', { resim: 'what-is-this' }],
        ['This is a …', 'Bu bir …', { resim: 'this-is-a' }], ['Which?', 'Hangisi?', { resim: 'which' }],
        ['Which one is a …?', 'Hangisi bir …?', { resim: 'which-one-is-a' }],
        ['Is this a …?', 'Bu bir … mi?', { resim: 'is-this-a' }]] },
      // a story etap: Hikâyeyi Tamamla (hikayeler.js)
      { ad: 'Şekil Kutusu', en: 'Shape Box', hikaye: 'sekil', ikon: 'ikon/sekil', kapak: 'hikaye/sekil-1', kelimeler: [] },
      // a chat etap: Canlı Sohbet, Ela and Zeynep (sohbetler.js)
      { ad: 'Ela ile Sohbet', en: 'Chat with Ela', sohbet: 'sekil', ikon: 'ikon/ela', kapak: 'hikaye/avatar-ela', kelimeler: [] },
      // Şekil Treni (tren.js, app/english/final-tren.js): no cards, it starts at once
      { ad: 'Şekil Treni', en: 'Shape Train', tren: 'sekil', vagonlar: ['Star', 'Heart'], kapak: 'final/gorevli', kelimeler: [] }] },
    // an opposites etap (zit: […]): no cards; the wizard's potions change a cup (Büyücünün Sihri, app/english/bardak.js); with
    // yol: n, then Sihirli Yol on path n (app/english/iksir.js)
    { id: 'zit', ad: 'Zıt Kavramlar', simge: '↔️', baslik: 'Opposites · Zıt kavramlar', gruplar: [
      // (big, small and long, short in different etaps: size and length are the pair children mix up most)
      { ad: 'Big, small, new, old, hot, cold', oyunAdi: 'Büyücünün Sihri', kapak: 'zit/bardak', yol: 1, zit: ['big', 'small', 'new', 'old', 'hot', 'cold'], kelimeler: [
        ['big', 'büyük'], ['small', 'küçük'], ['new', 'yeni'], ['old', 'eski'], ['hot', 'sıcak'], ['cold', 'soğuk']] },
      { ad: 'Long, short, clean, dirty, fast, slow', oyunAdi: 'Büyücünün Sihri', kapak: 'zit/bardak-dirty', yol: 2, zit: ['long', 'short', 'clean', 'dirty', 'fast', 'slow'], kelimeler: [
        ['long', 'uzun'], ['short', 'kısa'], ['clean', 'temiz'], ['dirty', 'kirli'], ['fast', 'hızlı'], ['slow', 'yavaş']] },
      // the opposites questions: no cards (Is it …?, Yes, it is. and No, it is not. are Renk sorma's), Konuşan Balonlar at once.
      // Its words carry no picture, so no card is shown; each is the k of a "yes" question and of its opposite's "no" question.
      { ad: 'Zıt sorma', tur: 'balon', ikon: 'ikon/buyucu', en: 'Asking About Opposites', kapak: 'soru/is-it-big-top-ela', kelimeler: [
        ['Is it big?', 'O büyük mü?'], ['Is it new?', 'O yeni mi?'], ['Is it hot?', 'O sıcak mı?'],
        ['Is it long?', 'O uzun mu?'], ['Is it clean?', 'O temiz mi?'], ['Is it fast?', 'O hızlı mı?']] },
      // a story etap: Hikâyeyi Tamamla (hikayeler.js)
      { ad: 'Doğum Günü Partisi', en: 'Birthday Party', hikaye: 'dogum', ikon: 'ikon/dogum', kapak: 'hikaye/dogum-1', kelimeler: [] },
      // a chat etap: Canlı Sohbet, Efe and Ela (sohbetler.js)
      { ad: 'Efe ile Sohbet', en: 'Chat with Efe', sohbet: 'zit', ikon: 'ikon/efe', kapak: 'hikaye/avatar-efe', kelimeler: [] },
      // Zıt Treni (tren.js, app/english/final-tren.js): no cards, it starts at once
      { ad: 'Zıt Treni', en: 'Opposites Train', tren: 'zit', vagonlar: ['Big', 'Small'], kapak: 'final/gorevli', kelimeler: [] }] },
    // a direction etap (yon: true): no cards; the mole digs through the soil (app/english/kostebek.js): Köstebeğin Bahçesi
    // (the tanıtım: he goes where the child presses), then Karanlık Tünel (the dark maze: the voice leads him out).
    // a compass etap (pusula: true): no cards; the ship on the sea (app/english/gemi.js): Pusula Gemisi (the tanıtım), then
    // Dalgalardan Kaçış (a wave comes from the other side, the voice says the way to sail)
    { id: 'konum', ad: 'Konum ve Yönler', simge: '🧭', baslik: 'Positions · Konum ve yönler', gruplar: [
      { ad: 'Up, down, left, right', oyunAdi: 'Köstebeğin Bahçesi', yon: true, kelimeler: [['up', 'yukarı'], ['down', 'aşağı'], ['left', 'sol'], ['right', 'sağ']] },
      { ad: 'North, south, east, west', oyunAdi: 'Pusula Gemisi', pusula: true, kelimeler: [['north', 'kuzey'], ['south', 'güney'], ['east', 'doğu'], ['west', 'batı']] },
      // the way questions: tanıtım kartları, then Konuşan Balonlar (sorular.js)
      { ad: 'Yol sorma', tur: 'balon', ikon: 'ikon/kostebek', en: 'Asking the Way', kapak: 'which-way', kelimeler: [
        ['go', 'git', { resim: 'go' }], ['map', 'harita', { resim: 'map' }], ['turn', 'dön', { resim: 'turn' }],
        ['way', 'yol, yön', { resim: 'way' }], ['Which way?', 'Hangi yol? Hangi yön?', { resim: 'which-way' }],
        ['compass', 'pusula', { resim: 'compass' }]] },
      // a story etap: Hikâyeyi Tamamla (hikayeler.js)
      { ad: 'Hazine Avı', en: 'Treasure Hunt', hikaye: 'hazine', ikon: 'ikon/hazine', kapak: 'hikaye/hazine-1', kelimeler: [] },
      // a chat etap: Canlı Sohbet, Zeynep and Ela (sohbetler.js)
      { ad: 'Yol Tarifi', en: 'Directions', sohbet: 'yon', ikon: 'ikon/zeynep', kapak: 'hikaye/avatar-zeynep', kelimeler: [] },
      // Yön Treni (tren.js, app/english/final-tren.js): no cards, it starts at once
      { ad: 'Yön Treni', en: 'Direction Train', tren: 'yon', vagonlar: ['North', 'South'], kapak: 'final/gorevli', kelimeler: [] }] }
  ]
});
