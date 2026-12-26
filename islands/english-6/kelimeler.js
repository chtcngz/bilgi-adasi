// English, Ada 6: Canlılar (Living Things), the 6. bölüm of the English for Kids topic map. The island's plan (stations, words, patterns):
// ENGLISH-KALIP-PLANI.md › KP-A6 (the owner, 23.12.2026). In the game so far: Evde ve Çiftlikte with its tanıtım kartları (3. etap) after two etaps on one game, Evdeki Dostlar
// and Çiftlikteki Dostlar (app/english/evde.js, evde: 'ev' | 'ciftlik'): a living room, six pets in their places; one pressed comes to the middle, big and happy, with its
// English and Turkish names (the farm: a yard with a barn, a coop and a pond); then 6 questions in the same room, empty (the word is said, the child picks the word's button).
// Vahşi Hayvanlar's first etap is the same game too: Ada ve Deniz (evde: 'ada'), five animals on an island and in the sea;
// the second Orman ve Savan (evde: 'savan'); the third, Kuyruğu Bul (app/english/kuyruk.js, kuyruk: true), teaches tail and asks whose tail it is.
// Hareketler's first etap, Hayvanlar Harekette (app/english/hareketler.js, hareketler: true): five verbs, each done by an animal; can comes in its later etaps.
// Bitkiler's first etap, Doğada Keşif (app/english/doga.js, doga: true): four plants of one scene, eat and sleep done by animals.
// fish and sheep are only used in the singular (KP-A6: their plural does not take -s); leaves opens with its own card in Bitkiler's 2. etap (the owner, 24.12.2026). Questions are written only when the owner asks.
(window.englishAdalari ||= []).push({
  id: 'english-6', ad: 'Canlılar', simge: '🐾', bolum: '6. Bölüm · Living Things',
  istasyonlar: [
    { id: 'ciftlik', ad: 'Evde ve Çiftlikte', simge: '🐱', baslik: 'At Home and on the Farm · Evde ve Çiftlikte', gruplar: [
      { ad: 'Evde', oyunAdi: 'Evdeki Dostlar', en: 'At Home', evde: 'ev', kelimeler: [
        ['cat', 'kedi', { tur: 'isim' }], ['dog', 'köpek', { tur: 'isim' }], ['bird', 'kuş', { tur: 'isim' }],
        ['fish', 'balık', { tur: 'isim-ikisi' }], ['rabbit', 'tavşan', { tur: 'isim' }], ['turtle', 'kaplumbağa', { tur: 'isim' }]] },
      { ad: 'Çiftlikte', oyunAdi: 'Çiftlikteki Dostlar', en: 'On the Farm', evde: 'ciftlik', kelimeler: [
        ['cow', 'inek', { tur: 'isim' }], ['sheep', 'koyun', { tur: 'isim' }], ['horse', 'at', { tur: 'isim' }],
        ['donkey', 'eşek', { tur: 'isim' }], ['chicken', 'tavuk', { tur: 'isim' }], ['duck', 'ördek', { tur: 'isim' }]] },
      // 3. Bu Ne, Şu Ne? (the owner, 23.12.2026; plan: ISTASYON-PLANI.md): the tanıtım kartları, the owner's pictures with the writing in
      // them: near (these, this rabbit) and far (that, those); its nine Konuşan Balonlar questions are in sorular.js, in this same etap
      { ad: 'Bu Ne, Şu Ne?', tur: 'balon', en: 'What Is That?', kelimeler: [
        ['that', 'şu', { tur: 'dilbilgisi', kartlar: [{ en: 'What is that?', tr: 'Şu ne?', resim: 'what-is-that' }, { en: 'That is a donkey.', tr: 'Şu bir eşek.', resim: 'that-is-a-donkey' }] }],
        ['these', 'bunlar', { tur: 'dilbilgisi', kartlar: [{ en: 'What are these?', tr: 'Bunlar ne?', resim: 'what-are-these' }, { en: 'These are rabbits.', tr: 'Bunlar tavşan.', resim: 'these-are-rabbits' }] }],
        ['those', 'şunlar', { tur: 'dilbilgisi', kartlar: [{ en: 'Those are ducks.', tr: 'Şunlar ördek.', resim: 'those-are-ducks' }] }],
        ['rabbit', 'tavşan', { tur: 'isim', kartlar: [{ en: 'This rabbit is white.', tr: 'Bu tavşan beyaz.', resim: 'this-rabbit-is-white' }] }],
        ['horse', 'at', { tur: 'isim', kartlar: [{ en: 'I like those horses.', tr: 'Şu atları seviyorum.', resim: 'i-like-those-horses' }] }],
        ['have', 'sahip olmak', { tur: 'dilbilgisi', kartlar: [{ en: 'I have a cat.', tr: 'Bir kedim var.', resim: 'i-have-a-cat' }] }],
        ['look', 'bakmak', { tur: 'dilbilgisi', kartlar: [{ en: 'Look!', tr: 'Bak!', resim: 'look' }] }]] },
      // 4. Kayıp Tavşan (the owner, 23.12.2026): the story, hikayeler.js
      { ad: 'Kayıp Tavşan', en: 'The Lost Rabbit', hikaye: 'tavsan', kapak: 'hikaye/tavsan-1', kelimeler: [] },
      // 5. Amcayla Bilmece (the owner, 23.12.2026): the chat, sohbetler.js
      { ad: 'Amcayla Bilmece', en: 'Animal Riddles', sohbet: 'ciftlik', kapak: 'hikaye/avatar-amca', kelimeler: [] },
      // 6. Hayvan Treni (the owner, 23.12.2026): the station's last etap, tren.js
      { ad: 'Hayvan Treni', en: 'Animal Train', tren: 'ciftlik', vagonlar: ['Small', 'Birds'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'vahsi', ad: 'Vahşi Hayvanlar', simge: '🦊', baslik: 'Wild Animals · Vahşi Hayvanlar', gruplar: [
      { ad: 'Ada ve Deniz', oyunAdi: 'Ada ve Deniz', en: 'Island and Sea', evde: 'ada', kelimeler: [
        ['monkey', 'maymun', { tur: 'isim' }], ['fox', 'tilki', { tur: 'isim' }], ['snake', 'yılan', { tur: 'isim' }],
        ['shark', 'köpek balığı', { tur: 'isim' }], ['dolphin', 'yunus', { tur: 'isim' }]] },
      { ad: 'Orman ve Savan', oyunAdi: 'Orman ve Savan', en: 'Forest and Savanna', evde: 'savan', kelimeler: [
        ['bear', 'ayı', { tur: 'isim' }], ['wolf', 'kurt', { tur: 'isim' }], ['lion', 'aslan', { tur: 'isim' }],
        ['elephant', 'fil', { tur: 'isim' }], ['giraffe', 'zürafa', { tur: 'isim' }]] },
      { ad: 'Kuyruğu Bul', oyunAdi: 'Kuyruğu Bul', en: 'Guess the Tail', kuyruk: true, kelimeler: [['tail', 'kuyruk', { tur: 'isim' }]] },
      // 4. Hangisi Daha Büyük? (the owner, 23.12.2026; plan: ISTASYON-PLANI.md): the tanıtım kartları, the owner's pictures with the
      // writing in them, then its Konuşan Balonlar questions (sorular.js)
      { ad: 'Hangisi Daha Büyük?', tur: 'balon', en: 'Which One Is Bigger?', kelimeler: [
        ['bigger', 'daha büyük', { tur: 'dilbilgisi', kartlar: [{ en: 'Bears are bigger than foxes.', tr: 'Ayılar tilkilerden daha büyük.', resim: 'bears-are-bigger-than-foxes' }, { en: 'Is a lion bigger than a monkey?', tr: 'Aslan maymundan daha mı büyük?', resim: 'is-a-lion-bigger-than-a-monkey' }, { en: 'Which one is bigger?', tr: 'Hangisi daha büyük?', resim: 'which-one-is-bigger' }] }],
        ['smaller', 'daha küçük', { tur: 'dilbilgisi', kartlar: [{ en: 'Foxes are smaller than wolves.', tr: 'Tilkiler kurtlardan daha küçük.', resim: 'foxes-are-smaller-than-wolves' }] }],
        ['taller', 'daha uzun', { tur: 'dilbilgisi', kartlar: [{ en: 'A giraffe is taller than an elephant.', tr: 'Zürafa filden daha uzun.', resim: 'a-giraffe-is-taller-than-an-elephant' }, { en: 'I am taller than you.', tr: 'Ben senden daha uzunum.', resim: 'i-am-taller-than-you' }, { en: 'Who is taller?', tr: 'Kim daha uzun?', resim: 'who-is-taller' }] }],
        ['shorter', 'daha kısa', { tur: 'dilbilgisi', kartlar: [{ en: 'Nehir is shorter than Efe.', tr: 'Nehir, Efe’den daha kısa.', resim: 'nehir-is-shorter-than-efe' }] }],
        ['tail', 'kuyruk', { tur: 'isim', kartlar: [{ en: 'A monkey has a long tail.', tr: 'Maymunun uzun bir kuyruğu var.', resim: 'a-monkey-has-a-long-tail' }] }]] },
      // 5. Maymuna Arkadaş (the owner, 23.12.2026): the story, hikayeler.js
      { ad: 'Maymuna Arkadaş', en: 'A Friend for My Monkey', hikaye: 'maymun', kapak: 'hikaye/maymun-1', kelimeler: [] },
      // 6. Dayı Safaride (the owner, 23.12.2026): the chat, sohbetler.js
      { ad: 'Dayı Safaride', en: 'Uncle on Safari', sohbet: 'vahsi', kapak: 'hikaye/avatar-dayi', kelimeler: [] },
      // 7. Vahşi Hayvan Treni (the owner, 23.12.2026): the station's last etap, tren.js
      { ad: 'Vahşi Hayvan Treni', en: 'Wild Animal Train', tren: 'vahsi', vagonlar: ['Bigger', 'Smaller'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'hareketler', ad: 'Hareketler', simge: '🐇', baslik: 'Animal Moves · Hareketler', gruplar: [
      { ad: 'Hayvanlar Harekette', oyunAdi: 'Hayvanlar Harekette', en: 'Animal Moves', hareketler: true, kelimeler: [
        ['swim', 'yüzmek', { tur: 'fiil' }], ['fly', 'uçmak', { tur: 'fiil' }], ['run', 'koşmak', { tur: 'fiil' }],
        ['jump', 'zıplamak', { tur: 'fiil' }], ['climb', 'tırmanmak', { tur: 'fiil' }]] },
      // 2. Neler Yapabilir? (the owner, 24.12.2026; plan: ISTASYON-PLANI.md): the tanıtım kartları, the owner's pictures with the
      // writing in them; its Konuşan Balonlar questions (sorular.js, stop hareketler) are in this same etap
      { ad: 'Neler Yapabilir?', tur: 'balon', en: 'What Can It Do?', kelimeler: [
        ['can', 'yapabilmek', { tur: 'dilbilgisi', kartlar: [{ en: 'A duck can swim.', tr: 'Ördek yüzebilir.', resim: 'a-duck-can-swim' }, { en: 'This rabbit can jump.', tr: 'Bu tavşan zıplayabilir.', resim: 'this-rabbit-can-jump' }, { en: 'What can it do?', tr: 'Ne yapabilir?', resim: 'what-can-it-do' }, { en: 'Which one can fly?', tr: 'Hangisi uçabilir?', resim: 'which-one-can-fly' }, { en: 'Can it climb?', tr: 'Tırmanabilir mi?', resim: 'can-it-climb' }, { en: 'Yes, it can.', tr: 'Evet, yapabilir.', resim: 'yes-it-can' }] }],
        ['cannot', 'yapamamak', { tur: 'dilbilgisi', kartlar: [{ en: 'No, it cannot.', tr: 'Hayır, yapamaz.', resim: 'no-it-cannot' }, { en: 'Horses cannot fly.', tr: 'Atlar uçamaz.', resim: 'horses-cannot-fly' }] }],
        ['faster', 'daha hızlı', { tur: 'dilbilgisi', kartlar: [{ en: 'Horses are faster than donkeys.', tr: 'Atlar eşeklerden daha hızlı.', resim: 'horses-are-faster-than-donkeys' }] }]] },
      // 3. Şapka Ağaçta (the owner, 24.12.2026): the story, hikayeler.js
      { ad: 'Şapka Ağaçta', en: 'The Hat in the Tree', hikaye: 'sapka', kapak: 'hikaye/sapka-1', kelimeler: [] },
      // 4. Ela Hayvan Seçiyor (the owner, 24.12.2026): the chat, sohbetler.js
      { ad: 'Ela Hayvan Seçiyor', en: 'A Pet for Ela', sohbet: 'hareketler', kapak: 'hikaye/avatar-ela', kelimeler: [] },
      // 5. Hareket Treni (the owner, 24.12.2026): the station's last etap, tren.js
      { ad: 'Hareket Treni', en: 'Moves Train', tren: 'hareketler', vagonlar: ['Jump', 'Fly'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'bitkiler', ad: 'Bitkiler', simge: '🌳', baslik: 'Plants · Bitkiler', gruplar: [
      { ad: 'Doğada Keşif', oyunAdi: 'Doğada Keşif', en: 'In Nature', doga: true, kelimeler: [
        ['tree', 'ağaç', { tur: 'isim' }], ['flower', 'çiçek', { tur: 'isim' }], ['leaf', 'yaprak', { tur: 'isim' }],
        ['grass', 'çimen', { tur: 'isim-sayılamaz' }], ['eat', 'yemek yemek', { tur: 'fiil' }], ['sleep', 'uyumak', { tur: 'fiil' }]] },
      // 2. Ne Yapıyor? (the owner, 24.12.2026; plan: ISTASYON-PLANI.md): the tanıtım kartları (only what is met for the first time), the
      // owner's pictures with the writing in them; its Konuşan Balonlar questions (sorular.js, stop bitkiler) are in this same etap
      { ad: 'Ne Yapıyor?', tur: 'balon', en: 'What Is It Doing?', kelimeler: [
        ['doing', 'yapmak', { tur: 'dilbilgisi', kartlar: [{ en: 'What is it doing?', tr: 'Ne yapıyor?', resim: 'what-is-it-doing' }] }],
        ['eat', 'yemek yemek', { tur: 'fiil', kartlar: [{ en: 'It is eating grass.', tr: 'Çimen yiyor.', resim: 'it-is-eating-grass' }] }],
        ['sleep', 'uyumak', { tur: 'fiil', kartlar: [{ en: 'It is sleeping.', tr: 'Uyuyor.', resim: 'it-is-sleeping' }] }],
        ['leaf', 'yaprak', { tur: 'isim', kartlar: [{ en: 'These leaves are yellow.', tr: 'Bu yapraklar sarı.', resim: 'these-leaves-are-yellow' }] }]] },
      // 3. Çiçekleri Kim Yiyor? (the owner, 24.12.2026): the story, hikayeler.js
      { ad: 'Çiçekleri Kim Yiyor?', en: 'Who Is Eating My Flowers?', hikaye: 'cicek', kapak: 'hikaye/cicek-1', kelimeler: [] },
      // 4. Zeynep'le Telefon (the owner, 24.12.2026): the chat, sohbetler.js
      { ad: 'Zeynep’le Telefon', en: 'Phone Call with Zeynep', sohbet: 'bitkiler', kapak: 'hikaye/avatar-zeynep', kelimeler: [] },
      // 5. Doğa Treni (the owner, 24.12.2026): the station's last etap, tren.js
      { ad: 'Doğa Treni', en: 'Nature Train', tren: 'bitkiler', vagonlar: ['Tree', 'Leaf'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    // Kural İstasyonu (the owner's plan, 24.12.2026): the island's last station; the rules of this / that / these / those, -er and -ing, one per etap.
    // 1. etap: Yakın mı, Uzak mı? (app/english/yakin.js): the Kural Kartı, then the farm yard with a group for each of the four words
    { id: 'kural', ad: 'Kural İstasyonu', simge: '📐', baslik: 'Grammar · this, that, these, those · -er · -ing', gruplar: [
      { ad: 'this, that, these, those', oyunAdi: 'Yakın mı, Uzak mı?', en: 'Near or Far?', yakin: true, kelimeler: [
        ['this', 'bu', { tur: 'dilbilgisi' }], ['that', 'şu', { tur: 'dilbilgisi' }], ['these', 'bunlar', { tur: 'dilbilgisi' }], ['those', 'şunlar', { tur: 'dilbilgisi' }]] },
      // 2. etap: Daha Büyük Yap (app/english/daha.js): the Kural Kartı of -er, then the wizard's wands on a giraffe: its size, then its height (words of Ada 2, 3 and Vahşi Hayvanlar)
      { ad: 'small, smaller · tall, taller', oyunAdi: 'Daha Büyük Yap', en: 'Make It Bigger', daha: true, kelimeler: [
        ['small', 'küçük'], ['smaller', 'daha küçük', { tur: 'dilbilgisi' }], ['big', 'büyük'], ['bigger', 'daha büyük', { tur: 'dilbilgisi' }],
        ['tall', 'uzun'], ['taller', 'daha uzun', { tur: 'dilbilgisi' }], ['short', 'kısa'], ['shorter', 'daha kısa', { tur: 'dilbilgisi' }]] },
      // 3. etap: Şimdi Ne Yapıyor? (app/english/simdi.js): the Kural Kartı of -ing, then What is it doing? on Hayvanlar Harekette's meadow
      { ad: 'swimming, eating, sleeping', oyunAdi: 'Şimdi Ne Yapıyor?', en: 'What Is It Doing?', simdi: true, kelimeler: [
        // the verbs themselves (swimming … would read as words first taught here; -ing is open since Bitkiler)
        ['swim', 'yüzmek'], ['fly', 'uçmak'], ['run', 'koşmak'], ['jump', 'zıplamak'], ['climb', 'tırmanmak'], ['eat', 'yemek yemek'], ['sleep', 'uyumak']] },
      // 4. etap, the station's last: Kural Treni (tren.js kural)
      { ad: 'Kural Treni', en: 'Grammar Train', tren: 'kural', vagonlar: ['These', 'Bigger'], kapak: 'final/gorevli', kelimeler: [] }
    ] }
  ]
});
