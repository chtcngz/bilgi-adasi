// English, Ada 5: Beslenme (Nutrition), the 5. bölüm of the English for Kids topic map. The owner's word lists of its four stations
// are in ISTASYON-PLANI.md (19.12.2026); Meyveler is in the game with two etaps (the mixer, then Sever misin?'s tanıtım kartları), Sebzeler with five (Bahçede Hasat, Kaç Tane?'s tanıtım kartları, the story Dedenin Bahçesinde, the chat Anneyle Telefon, then its train Sebze Treni), and Yemekler with
// its first two (Sofrayı Kur, app/english/sofra.js, sofra: true: a dining table, the six foods come to a 3 × 2 grid on the cloth,
// six English word buttons; then 6 questions, the table empty at each, the plate comes to the table's middle on the right word) and its third, Ne İstersin?'s tanıtım kartları. Meyveler: Meyve Suyu Mikseri
// (app/english/mikser.js, mikser: true; the owner's plan card in ISTASYON-PLANI.md): a blender on a kitchen counter, the eight fruits
// in a 4 + 4 grid; tanıtım (a fruit flies into the jar, the blender makes its juice, the fruit is shown big with its English and
// Turkish, the word is said), then 8 questions in the same kitchen (the word is said, the child picks the fruit). Sebzeler: Bahçede
// Hasat (app/english/hasat.js, hasat: true): a garden cut through the soil, a vegetable comes off its place (pole, stalk, stump,
// hole), is shown big with its names, the word is said, it goes into the basket; then 8 questions in the same garden.
// İçecekler: Mutfakta İçecekler (app/english/icecek.js, icecek: true): a kitchen counter in four columns, a jug, the blender and a hot
// drinks machine with its pot fill one glass in front, the drink's names float over it; then 6 questions in the same kitchen; its 2. etap: Çay mı, Süt mü?'s tanıtım kartları.
// Questions are written only when the owner asks; Meyveler › Sever misin? and Sebzeler › Kaç Tane? have nine Konuşan Balonlar questions each (sorular.js, 20 and 21.12.2026).
(window.englishAdalari ||= []).push({
  id: 'english-5', ad: 'Beslenme', simge: '🍎', bolum: '5. Bölüm · Nutrition',
  istasyonlar: [
    { id: 'meyveler', ad: 'Meyveler', simge: '🍌', baslik: 'Fruits · Meyveler', gruplar: [
      { ad: 'Meyveler', oyunAdi: 'Meyve Suyu Mikseri', en: 'Fruits', mikser: true, kelimeler: [
        ['apple', 'elma', { tur: 'isim' }], ['banana', 'muz', { tur: 'isim' }], ['orange', 'portakal', { tur: ['isim', 'renk'] }], ['pear', 'armut', { tur: 'isim' }],
        ['grape', 'üzüm', { tur: 'isim' }], ['watermelon', 'karpuz', { tur: 'isim-ikisi' }], ['cherry', 'kiraz', { tur: 'isim' }], ['lemon', 'limon', { tur: 'isim' }]] },
      // 2. Sever misin? (the owner, 20.12.2026; plan: ISTASYON-PLANI.md): eight tanıtım kartları, the owner's pictures with the
      // writing in them. Cards 1–3 go over the fruits again (banana, apple, lemon); 4–8 bring the station's new words like, not,
      // do, yes, no (the owner chose these, 20.12.2026) with I like … / I do not like … / Do you like …? Yes, I do. / No, I do not.
      // Its nine Konuşan Balonlar questions (sorular.js, stop meyveler) follow in this same etap (the owner, 20.12.2026: etap 2,
      // with the cards); tur: 'balon', so banana, apple and lemon's questions are this etap's, not the mixer's.
      { ad: 'Sever misin?', tur: 'balon', en: 'Do you like …?', kelimeler: [
        ['banana', 'muz', { tur: 'isim', kartlar: [{ en: 'It is a banana.', tr: 'Bu bir muz.', resim: 'it-is-a-banana' }] }],
        ['apple', 'elma', { tur: 'isim', kartlar: [{ en: 'This is an apple.', tr: 'Bu bir elma.', resim: 'this-is-an-apple' }] }],
        ['lemon', 'limon', { tur: 'isim', kartlar: [{ en: 'Three lemons.', tr: 'Üç limon.', resim: 'three-lemons' }] }],
        ['like', 'sevmek', { tur: 'fiil', kartlar: [{ en: 'I like apples.', tr: 'Elma severim.', resim: 'i-like-apples' }] }],
        ['not', 'değil (olumsuz)', { tur: 'dilbilgisi', kartlar: [{ en: 'I do not like pears.', tr: 'Armut sevmem.', resim: 'i-do-not-like-pears' }] }],
        ['do', '(soru ve olumsuz yardımcısı)', { tur: 'dilbilgisi', kartlar: [{ en: 'Do you like grapes?', tr: 'Üzüm sever misin?', resim: 'do-you-like-grapes' }] }],
        ['yes', 'evet', { tur: 'dilbilgisi', kartlar: [{ en: 'Yes, I do.', tr: 'Evet, severim.', resim: 'yes-i-do' }] }],
        ['no', 'hayır', { tur: 'dilbilgisi', kartlar: [{ en: 'No, I do not.', tr: 'Hayır, sevmem.', resim: 'no-i-do-not' }] }]] },
      // 3. Babaannenin Mutfağında (the owner's story, 20.12.2026; hikayeler.js meyve): ten kareler at Grandmother's, the station's fruits
      { ad: 'Babaannenin Mutfağında', en: 'In Grandmother’s Kitchen', hikaye: 'meyve', kapak: 'hikaye/meyve-1', kelimeler: [] },
      // 4. Dedeyle Sohbet (the owner, 21.12.2026; sohbetler.js meyveler): Grandfather calls Efe in the evening; there is no ikon/dede picture yet
      { ad: 'Dedeyle Sohbet', en: 'Chat with Grandfather', sohbet: 'meyveler', kapak: 'hikaye/avatar-dede', kelimeler: [] },
      // 5. the station's last etap: its train on the İstasyon Treni screen (the owner, 21.12.2026; tren.js meyveler)
      { ad: 'Meyve Treni', en: 'Fruit Train', tren: 'meyveler', vagonlar: ['My', 'Apples'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'sebzeler', ad: 'Sebzeler', simge: '🥕', baslik: 'Vegetables · Sebzeler', gruplar: [
      { ad: 'Sebzeler', oyunAdi: 'Bahçede Hasat', en: 'Vegetables', hasat: true, kelimeler: [
        ['tomato', 'domates', { tur: 'isim' }], ['potato', 'patates', { tur: 'isim' }], ['carrot', 'havuç', { tur: 'isim' }], ['cucumber', 'salatalık', { tur: 'isim' }],
        ['onion', 'soğan', { tur: 'isim' }], ['pepper', 'biber', { tur: 'isim' }], ['corn', 'mısır', { tur: 'isim-ikisi' }], ['mushroom', 'mantar', { tur: 'isim' }]] },
      // 2. Kaç Tane? (the owner, 21.12.2026; plan: ISTASYON-PLANI.md): eight tanıtım kartları, the owner's pictures with the writing
      // in them, each a single sentence: four How many …? questions and their answers (two with has, two short). They show only
      // what is new here: How many …?, plural -es (tomatoes, potatoes), -s (carrots) and a singular answer (one onion); a / an
      // and -s were shown in Meyveler's cards. The cards go on the vegetable words, two each (question, then answer).
      // Its nine Konuşan Balonlar questions (sorular.js, stop sebzeler) follow in this same etap (the owner, 21.12.2026); tur: 'balon',
      // so tomato, carrot, potato and onion's questions are this etap's, not Bahçede Hasat's.
      { ad: 'Kaç Tane?', tur: 'balon', en: 'How many …?', kelimeler: [
        ['tomato', 'domates', { tur: 'isim', kartlar: [{ en: 'How many tomatoes?', tr: 'Kaç domates?', resim: 'how-many-tomatoes' }, { en: 'Efe has three tomatoes.', tr: 'Efe’nin üç domatesi var.', resim: 'efe-has-three-tomatoes' }] }],
        ['carrot', 'havuç', { tur: 'isim', kartlar: [{ en: 'How many carrots?', tr: 'Kaç havuç?', resim: 'how-many-carrots' }, { en: 'Five carrots.', tr: 'Beş havuç.', resim: 'five-carrots' }] }],
        ['potato', 'patates', { tur: 'isim', kartlar: [{ en: 'How many potatoes?', tr: 'Kaç patates?', resim: 'how-many-potatoes' }, { en: 'Ela has four potatoes.', tr: 'Ela’nın dört patatesi var.', resim: 'ela-has-four-potatoes' }] }],
        ['onion', 'soğan', { tur: 'isim', kartlar: [{ en: 'How many onions?', tr: 'Kaç soğan?', resim: 'how-many-onions' }, { en: 'One onion.', tr: 'Bir soğan.', resim: 'one-onion' }] }]] },
      // 3. Dedenin Bahçesinde (the owner's story, 21.12.2026; hikayeler.js sebze): ten kareler in Grandfather's garden, the station's vegetables
      { ad: 'Dedenin Bahçesinde', en: 'In Grandfather’s Garden', hikaye: 'sebze', kapak: 'hikaye/sebze-1', kelimeler: [] },
      // 4. Anneyle Telefon (the owner, 21.12.2026; sohbetler.js sebzeler): Mother phones Efe in Grandmother's garden; no picture
      { ad: 'Anneyle Telefon', en: 'Phone Call with Mother', sohbet: 'sebzeler', kapak: 'hikaye/avatar-anne', kelimeler: [] },
      // 5. the station's last etap: its train on the İstasyon Treni screen (the owner, 21.12.2026; tren.js sebzeler)
      { ad: 'Sebze Treni', en: 'Vegetable Train', tren: 'sebzeler', vagonlar: ['Five', 'Tomatoes'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'yemekler', ad: 'Yemekler', simge: '🍽️', baslik: 'Meals · Yemekler', gruplar: [
      { ad: 'Kahvaltı', oyunAdi: 'Sofrayı Kur', en: 'Breakfast', sofra: true, kelimeler: [
        ['bread', 'ekmek', { tur: 'isim-sayılamaz' }], ['egg', 'yumurta', { tur: 'isim' }], ['cheese', 'peynir', { tur: 'isim-sayılamaz' }], ['butter', 'tereyağı', { tur: 'isim-sayılamaz' }], ['honey', 'bal', { tur: 'isim-sayılamaz' }], ['olive', 'zeytin', { tur: 'isim' }]] },
      { ad: 'Ana Yemekler', oyunAdi: 'Sofrayı Kur', en: 'Meals', sofra: true, kelimeler: [
        ['soup', 'çorba', { tur: 'isim-sayılamaz' }], ['rice', 'pilav', { tur: 'isim-sayılamaz' }], ['meat', 'et', { tur: 'isim-sayılamaz' }], ['salad', 'salata', { tur: 'isim-ikisi' }], ['cake', 'pasta', { tur: 'isim-ikisi' }], ['cookie', 'kurabiye', { tur: 'isim' }]] },
      // 3. Ne İstersin? (the owner, 22.12.2026; plan: ISTASYON-PLANI.md): eight tanıtım kartları, the owner's pictures with the writing
      // in them: the station's new word want in all its dizimler, a question and its answer one after the other. The other cards go
      // on the station's foods (egg, olive, rice, bread). Its nine Konuşan Balonlar questions (sorular.js, stop yemekler) follow in this same etap.
      { ad: 'Ne İstersin?', tur: 'balon', en: 'What do you want?', kelimeler: [
        ['want', 'istemek', { tur: 'fiil', kartlar: [{ en: 'What do you want?', tr: 'Ne istersin?', resim: 'what-do-you-want' }, { en: 'I want soup, please.', tr: 'Çorba istiyorum, lütfen.', resim: 'i-want-soup' }] }],
        ['egg', 'yumurta', { tur: 'isim', kartlar: [{ en: 'Do you want an egg?', tr: 'Yumurta ister misin?', resim: 'do-you-want-an-egg' }, { en: 'Yes, please.', tr: 'Evet, lütfen.', resim: 'yes-please' }] }],
        ['olive', 'zeytin', { tur: 'isim', kartlar: [{ en: 'Do you want olives?', tr: 'Zeytin ister misin?', resim: 'do-you-want-olives' }, { en: 'No, thank you.', tr: 'Hayır, teşekkür ederim.', resim: 'no-thank-you' }] }],
        ['rice', 'pilav', { tur: 'isim-sayılamaz', kartlar: [{ en: 'I do not want rice.', tr: 'Pilav istemiyorum.', resim: 'i-do-not-want-rice' }] }],
        ['bread', 'ekmek', { tur: 'isim-sayılamaz', kartlar: [{ en: 'I want bread and cheese, please.', tr: 'Ekmek ve peynir istiyorum, lütfen.', resim: 'i-want-bread-and-cheese' }] }]] },
      // 4. Babanın Restoranında (the owner's story, 22.12.2026; hikayeler.js yemek): ten kareler in Efe's father's restaurant
      { ad: 'Babanın Restoranında', en: 'In Father’s Restaurant', hikaye: 'yemek', kapak: 'hikaye/yemek-1', kelimeler: [] },
      // 5. Teyzeyle Telefon (the owner, 22.12.2026; sohbetler.js yemekler): Aunt phones Efe from the market; no picture
      { ad: 'Teyzeyle Telefon', en: 'Phone Call with Aunt', sohbet: 'yemekler', kapak: 'hikaye/avatar-teyze', kelimeler: [] },
      // 6. the station's last etap: its train on the İstasyon Treni screen (the owner, 22.12.2026; tren.js yemekler)
      { ad: 'Yemek Treni', en: 'Food Train', tren: 'yemekler', vagonlar: ['Big', 'Cake'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    { id: 'icecekler', ad: 'İçecekler', simge: '🥤', baslik: 'Drinks · İçecekler', gruplar: [
      { ad: 'İçecekler', oyunAdi: 'Mutfakta İçecekler', en: 'Drinks', icecek: true, kelimeler: [
        ['water', 'su', { tur: 'isim-sayılamaz' }], ['milk', 'süt', { tur: 'isim-sayılamaz' }], ['juice', 'meyve suyu', { tur: 'isim-sayılamaz' }], ['tea', 'çay', { tur: 'isim-sayılamaz' }], ['coffee', 'kahve', { tur: 'isim-sayılamaz' }], ['lemonade', 'limonata', { tur: 'isim-sayılamaz' }]] },
      // 2. Çay mı, Süt mü? (the owner, 22.12.2026; plan: ISTASYON-PLANI.md): eight tanıtım kartları, the owner's pictures with the
      // writing in them, a question and its answer one after the other: … or …? and Can I have …?, the station's two new patterns
      { ad: 'Çay mı, Süt mü?', tur: 'balon', en: 'Tea or Milk?', kelimeler: [
        ['juice', 'meyve suyu', { tur: 'isim-sayılamaz', kartlar: [{ en: 'Juice or lemonade?', tr: 'Meyve suyu mu, limonata mı?', resim: 'juice-or-lemonade' }] }],
        ['lemonade', 'limonata', { tur: 'isim-sayılamaz', kartlar: [{ en: 'Lemonade, please.', tr: 'Limonata, lütfen.', resim: 'lemonade-please' }] }],
        ['tea', 'çay', { tur: 'isim-sayılamaz', kartlar: [{ en: 'Is it tea or coffee?', tr: 'Bu çay mı, kahve mi?', resim: 'is-it-tea-or-coffee' }] }],
        ['coffee', 'kahve', { tur: 'isim-sayılamaz', kartlar: [{ en: 'It is coffee.', tr: 'Bu kahve.', resim: 'it-is-coffee' }] }],
        ['milk', 'süt', { tur: 'isim-sayılamaz', kartlar: [{ en: 'Hot or cold?', tr: 'Sıcak mı, soğuk mu?', resim: 'hot-or-cold' }, { en: 'Hot, please.', tr: 'Sıcak, lütfen.', resim: 'hot-please' }] }],
        ['water', 'su', { tur: 'isim-sayılamaz', kartlar: [{ en: 'Can I have water, please?', tr: 'Su alabilir miyim, lütfen?', resim: 'can-i-have-water' }, { en: 'Yes, of course.', tr: 'Evet, tabii ki.', resim: 'yes-of-course' }] }]] },
      // 3. Okul Kermesi (the owner, 22.12.2026): the story, ten kareler (hikayeler.js)
      { ad: 'Okul Kermesi', en: 'School Fair', hikaye: 'kermes', kapak: 'hikaye/kermes-1', kelimeler: [] },
      { ad: 'Selin’le Telefon', en: 'Phone Call with Selin', sohbet: 'icecekler', kapak: 'hikaye/avatar-selin', kelimeler: [] },
      { ad: 'İçecek Treni', en: 'Drinks Train', tren: 'icecekler', vagonlar: ['Orange', 'Juice'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    // Kural İstasyonu (the owner's plan, 22.12.2026): the island's last station; the rules of a / an and plural -s / -es, one per etap,
    // both on the magnet game (app/english/miknatis.js: the Kural Kartı, then one round of eight words the child knows)
    { id: 'kural', ad: 'Kural İstasyonu', simge: '📐', baslik: 'Grammar · a / an ve çoğul -s / -es', gruplar: [
      { ad: 'a / an', oyunAdi: 'Mıknatıslı Kelimeler', en: 'a or an?', miknatis: 'an', kelimeler: [
        ['a', 'bir', { tur: 'dilbilgisi' }], ['an', 'bir (a, e, i, o, u sesinden önce)', { tur: 'dilbilgisi' }]] },
      { ad: 'Çoğul -s / -es', oyunAdi: 'Çoğul Mıknatısı', en: 'One or Many?', miknatis: 'cogul', kelimeler: [
        ['-s', '-ler, -lar', { tur: 'dilbilgisi' }], ['-es', '-ler, -lar (o ya da s ile bitenlerde)', { tur: 'dilbilgisi' }]] }
    ] }
  ]
});
