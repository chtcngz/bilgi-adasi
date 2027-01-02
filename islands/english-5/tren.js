// English, Ada 5: the trains of its etaps (app/english/istasyon-tren.js; see app/islands/english-4/tren.js and english-3/tren.js for the fields).
// selam: true: no greeting questions; the conductor only says the time's greeting at the start.
// ekran: 'istasyon': the İstasyon Treni screen. The ticket clerk asks: for a picture he says the standard "look and build" line, for a
// dialogue the asker's line; the child builds the answer (no answerer shown). The extra word (yanlis) is a word of the station that the
// picture or the line rules out.
// yanlis: one word or a list (2–3 words → 3, 4–5 → 2, 6 → 1: the owner, 22.12.2026); veya: the answer's other right orders, only where
// the game cannot swap an and / or by itself (siralar in istasyon-tren.js).
// Progress: a question's first tries are saved against 'english-5/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-5'] = {
  // Meyveler, the station's last etap: Meyve Treni (the owner, 21.12.2026). Three balon pictures (without their bubble since 23.12.2026) with new sentences, one story kare
  // (meyve-2: Grandmother holds an orange), Efe's cherry at the market again for "What is it?" (the owner, 21.12.2026), four dialogues: Efe
  // holding a lemon (meyve-3) for "Who has a lemon?", the other three with the owner's pictures for this train
  // (tren/, 23.12.2026: Selin and the banana, Emir's green apples, Zeynep's green pears; the owner, 21.12.2026: a picture only when it shows what the sentence says, never a plain portrait). Dede is "my grandfather" in English (the owner, 21.12.2026).
  meyveler: { ad: 'Meyve Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'soru/balonsuz/do-you-like-apples-hala-selin', en: 'My apple is red.', tr: 'Elmam kırmızı.', yanlis: 'lemon' },
    { tip: 'resim', resim: 'hikaye/meyve-2', en: 'I like oranges.', tr: 'Portakal severim.', yanlis: 'pears' },
    { tip: 'resim', resim: 'soru/balonsuz/do-you-like-watermelon-ela-dede', en: 'My grandfather has a big watermelon.', tr: 'Dedemin kocaman bir karpuzu var.', yanlis: 'cherry' },
    { tip: 'resim', resim: 'soru/balonsuz/what-is-this-cherry-zeynep-efe', en: 'Efe has a red cherry.', tr: "Efe'nin kırmızı bir kirazı var.", yanlis: 'banana' },
    { tip: 'diyalog', soran: 'efe', soru: 'Do you like bananas?', resim: 'tren/do-you-like-bananas-selin', en: 'I do not like bananas.', tr: 'Muz sevmem.', yanlis: 'pears' },
    { tip: 'diyalog', soran: 'ela', soru: 'Who has a lemon?', resim: 'hikaye/meyve-3', en: 'Efe has a lemon.', tr: "Limon Efe'de.", yanlis: 'orange' },
    { tip: 'diyalog', soran: 'anne', soru: 'What colour are your apples?', resim: 'tren/what-colour-apples-green-emir', en: 'My apples are green.', tr: 'Elmalarım yeşil.', yanlis: 'pears' },
    { tip: 'diyalog', soran: 'efe', soru: 'Do you like pears?', resim: 'tren/do-you-like-pears-zeynep', en: 'Yes, I like green pears.', tr: 'Evet, yeşil armut severim.', yanlis: 'bananas' },
    { tip: 'diyalog', soru: 'What is it?', resim: 'soru/balonsuz/what-is-this-cherry-zeynep-efe', en: 'It is a cherry.', tr: 'Bu bir kiraz.', yanlis: 'watermelon' }
  ] },
  // Sebzeler, the station's last etap: Sebze Treni (the owner, 21.12.2026). The ticket clerk asks every question, to no one by name, and
  // the child builds the answer (no answerer). Every question has a picture that shows what the answer says: three balon pictures (without their bubble since 23.12.2026) and
  // one story kare with new sentences, and five pictures of the owner's for this train (tren/, 1248 × 832 like the balon pictures).
  // Tomatoes and onions are counted in the picture, so their extra wagons hold a number too (the owner, 21.12.2026).
  sebzeler: { ad: 'Sebze Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Who has three potatoes?', resim: 'soru/balonsuz/how-many-potatoes-zeynep-ela', en: 'Ela has three potatoes.', tr: "Üç patates Ela'da.", yanlis: 'tomatoes' },
    { tip: 'diyalog', soru: 'Do you like onions?', resim: 'soru/balonsuz/are-you-okay-onions-babaanne-efe', en: 'I do not like onions.', tr: 'Soğan sevmem.', yanlis: 'potatoes' },
    { tip: 'diyalog', soru: 'How many tomatoes?', resim: 'tren/how-many-tomatoes-five', en: 'Five tomatoes.', tr: 'Beş domates.', yanlis: ['potato', 'tomato', 'four'] },
    { tip: 'diyalog', soru: 'Who has a potato?', resim: 'tren/who-has-a-potato-selin', en: 'Selin has a potato.', tr: "Patates Selin'de.", yanlis: ['tomato', 'carrot'] },
    { tip: 'diyalog', soru: 'How many onions?', resim: 'tren/how-many-onions-seven', en: 'Seven onions.', tr: 'Yedi soğan.', yanlis: ['tomatoes', 'onion', 'six'] },
    { tip: 'diyalog', soru: 'Do you like yellow corn?', resim: 'hikaye/sebze-10', en: 'We like corn.', tr: 'Mısır severiz.', yanlis: ['onions', 'peppers'] },
    { tip: 'diyalog', soru: 'Do you like potatoes?', resim: 'tren/do-you-like-potatoes-selin', en: 'Yes, I like potatoes.', tr: 'Evet, patates severim.', yanlis: 'onions' },
    { tip: 'diyalog', soru: 'What colour are your onions?', resim: 'tren/what-colour-onions-purple', en: 'My onions are purple.', tr: 'Soğanlarım mor.', yanlis: 'potatoes' },
    { tip: 'diyalog', soru: 'Who has a mushroom?', resim: 'soru/balonsuz/how-many-mushrooms-ela-emir', en: 'Emir has a mushroom.', tr: "Mantar Emir'de.", yanlis: 'potato' }
  ] },
  // Yemekler, the station's last etap: Yemek Treni (the owner, 22.12.2026). The station's balon (without their bubble since 23.12.2026) and story pictures with new sentences, and two
  // pictures of the owner's for this train (tren/, 23.12.2026): one olive on Nehir's plate, so its extra words hold a number too; Selin with a big cookie.
  yemekler: { ad: 'Yemek Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Who is he?', resim: 'hikaye/yemek-2', en: 'He is Efe’s father.', tr: 'O Efe’nin babası.', yanlis: ['mother', 'she'] },
    { tip: 'diyalog', soru: 'How many olives?', resim: 'tren/how-many-olives-one', en: 'One olive.', tr: 'Bir zeytin.', yanlis: ['olives', 'egg', 'two'] },
    { tip: 'diyalog', soru: 'What is this?', resim: 'soru/balonsuz/do-you-want-salad-ogretmen-efe', en: 'It is a green salad.', tr: 'Bu yeşil bir salata.', yanlis: ['soup', 'cake'] },
    { tip: 'diyalog', soru: 'Who has meat?', resim: 'soru/balonsuz/is-your-meat-hot-dede-emir', en: 'Emir has meat.', tr: 'Et Emir’de.', yanlis: ['bread', 'cheese', 'soup'] },
    { tip: 'diyalog', soru: 'What colour is your butter?', resim: 'soru/balonsuz/is-it-cheese-efe-ela', en: 'My butter is yellow.', tr: 'Tereyağım sarı.', yanlis: ['bread', 'black'] },
    { tip: 'diyalog', soru: 'Who has a big cookie?', resim: 'tren/who-has-a-big-cookie-selin', en: 'Selin has a big cookie.', tr: 'Büyük kurabiye Selin’de.', yanlis: ['egg', 'small'] },
    { tip: 'diyalog', soru: 'Do you like bread and honey?', resim: 'soru/balonsuz/do-you-want-honey-baba-nehir', en: 'I like bread and honey.', tr: 'Ekmek ve bal severim.', yanlis: ['olives', 'soup'] },
    { tip: 'diyalog', soru: 'Do you want soup?', resim: 'hikaye/yemek-8', en: 'We do not want soup.', tr: 'Çorba istemiyoruz.', yanlis: ['cake', 'salad'] },
    { tip: 'diyalog', soru: 'What is Zeynep wearing?', resim: 'hikaye/yemek-10', en: 'She is wearing a white hat.', tr: 'Beyaz bir şapka takıyor.', yanlis: ['black'] }
  ] },

  // İçecekler, the station's last etap: İçecek Treni (the owner, 22.12.2026). The story's pictures and the balon ones without their bubbles
  // (soru/balonsuz/), new sentences; three have no picture. The child builds both new patterns twice (or; Can I have …?); no hot / cold.
  icecekler: { ad: 'İçecek Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Who has lemonade?', resim: 'hikaye/kermes-2', en: 'Ela has lemonade.', tr: 'Limonata Ela’da.', yanlis: ['Efe', 'tea', 'coffee'] },
    { tip: 'diyalog', soru: 'What is it?', resim: 'soru/balonsuz/efe-pamuk-sut', en: 'It is Pamuk’s milk.', tr: 'Bu Pamuk’un sütü.', yanlis: ['juice', 'water'] },
    { tip: 'diyalog', soru: 'Is your lemonade yellow or green?', resim: 'hikaye/kermes-9', en: 'Our lemonade is yellow.', tr: 'Limonatamız sarı.', yanlis: ['green', 'juice'] },
    { tip: 'diyalog', soru: 'I have tea and coffee!', resim: 'soru/balonsuz/do-you-want-tea-or-coffee-efe-dede', en: 'Can I have tea, please?', tr: 'Çay alabilir miyim, lütfen?', yanlis: ['milk', 'juice'] },
    { tip: 'diyalog', soru: 'Do you like coffee, Nehir?', en: 'I do not like coffee.', tr: 'Kahve sevmem.', yanlis: ['tea', 'am'] },
    { tip: 'diyalog', soru: 'My juice is not orange!', en: 'Is it red or green?', tr: 'Kırmızı mı, yeşil mi?', yanlis: ['orange', 'tea'], veya: ['Is it green or red?'] },
    { tip: 'diyalog', soru: 'Is this tea or coffee?', resim: 'soru/balonsuz/can-i-have-coffee-nehir-baba', en: 'It is my father’s coffee.', tr: 'Bu babamın kahvesi.', yanlis: ['tea', 'mother’s'] },
    { tip: 'diyalog', soru: 'I am thirsty!', en: 'Do you want water or milk?', tr: 'Su mu, süt mü istersin?', yanlis: ['bread'], veya: ['Do you want milk or water?'] },
    { tip: 'diyalog', soru: 'We have juice, Zeynep!', resim: 'soru/balonsuz/which-juice-zeynep-annesi', en: 'Can I have orange juice, please?', tr: 'Portakal suyu alabilir miyim, lütfen?', yanlis: ['tea'] }
  ] }
};
