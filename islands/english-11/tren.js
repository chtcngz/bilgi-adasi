// English, Ada 11: the trains of its etaps (app/english/istasyon-tren.js; see app/islands/english-5/tren.js for the fields).
// Progress: a question's first tries are saved against 'english-11/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-11'] = {
  // Doğa Treni (Doğadaki Yerler etap 6): the station's last etap: star, river, sun, lake and sky once more; but and Look at in the asker's lines; How do you spell and How many come back
  yerler: { ad: 'Doğa Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Look at the forest! Is that a cat?', resim: 'soru/balonsuz/there-is-a-fox-dede-selin', en: 'No, it is a fox.', tr: 'Hayır, o bir tilki.', yanlis: ['wolf', 'bear'] },
    { tip: 'diyalog', soru: 'The sun is hot! Can we swim?', resim: 'soru/balonsuz/lets-swim-dayi-efe', en: 'No, the lake is cold!', tr: 'Hayır, göl soğuk!', yanlis: ['sun', 'mountain'] },
    { tip: 'diyalog', soru: 'Look at the map! How many lakes are there?', resim: 'tren/how-many-lakes-zeynep-efe', en: 'There is one lake.', tr: 'Bir göl var.', yanlis: ['two', 'island'] },
    { tip: 'diyalog', soru: 'I love the beach, but the sun is hot!', en: 'Here is your hat!', tr: 'İşte şapkan!', yanlis: ['coat', 'sweater'] },
    { tip: 'diyalog', soru: 'Is the sky blue?', resim: 'soru/balonsuz/are-you-reading-zeynep-annesi-zeynep', en: 'No, the sky is pink.', tr: 'Hayır, gökyüzü pembe.', yanlis: ['blue', 'moon'] },
    { tip: 'diyalog', soru: 'Look at the water! I can swim!', resim: 'soru/balonsuz/can-we-swim-in-the-river-ela-babasi', en: 'Do not swim in the river!', tr: 'Nehirde yüzme!', yanlis: ['sea'] },
    { tip: 'diyalog', soru: 'I can draw a star!', en: 'How do you spell star?', tr: 'Star nasıl yazılır?', yanlis: ['moon', 'sun'] },
    { tip: 'diyalog', soru: 'Look at my river! Is it small?', resim: 'hikaye/kumdan-4', en: 'No, your river is long!', tr: 'Hayır, senin nehrin uzun!', yanlis: ['short', 'island'] },
    { tip: 'diyalog', soru: 'I can see the sky, but it is black!', resim: 'soru/balonsuz/how-many-stars-babaanne-nehir', en: 'Look at the stars!', tr: 'Yıldızlara bak!', yanlis: ['sun', 'mountain'] }
  ] },
  // Hava Treni (Hava Durumu etap 6): the station's last etap: sun, cloud, rain, wind, cloudy, rainy and windy once more; or and holding come back
  hava: { ad: 'Hava Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Is it sunny or rainy?', resim: 'hikaye/kar-7', en: 'It is cloudy today.', tr: 'Bugün hava bulutlu.', yanlis: ['snowy', 'sunny'] },
    { tip: 'diyalog', soru: 'Why is she wearing a coat?', resim: 'hikaye/kar-4', en: 'Because it is rainy.', tr: 'Çünkü hava yağmurlu.', yanlis: ['sunny', 'snowy'] },
    { tip: 'diyalog', soru: 'Can you see the sun?', resim: 'soru/balonsuz/how-is-the-weather-ela-babasi-ela', en: 'No, I can see clouds.', tr: 'Hayır, bulutları görebiliyorum.', yanlis: ['snow', 'stars'] },
    { tip: 'diyalog', soru: 'Why are you holding your hat?', resim: 'soru/balonsuz/is-it-hot-today-emir-efe', en: 'Because the wind is strong.', tr: 'Çünkü rüzgâr kuvvetli.', yanlis: ['rain', 'weak'] },
    { tip: 'diyalog', soru: 'Look at the sun! Is it cold today?', resim: 'soru/balonsuz/can-we-go-to-the-forest-selin-hala', en: 'No, it is very hot.', tr: 'Hayır, hava çok sıcak.', yanlis: ['rainy', 'snowy'] },
    { tip: 'diyalog', soru: 'Can we play in the rain?', resim: 'soru/balonsuz/why-are-you-sad-zeynep-annesi-zeynep', en: 'No, the weather is cold.', tr: 'Hayır, hava soğuk.', yanlis: ['hot', 'sunny'] },
    { tip: 'diyalog', soru: 'It is windy! My socks are flying!', resim: 'hikaye/kar-6', en: 'Catch your socks, please!', tr: 'Çoraplarını yakala lütfen!', yanlis: ['skirt', 'dress'] },
    { tip: 'diyalog', soru: 'Is the weather sunny?', resim: 'soru/balonsuz/is-it-sunny-today-baba-nehir', en: 'No, look at that cloud!', tr: 'Hayır, şu buluta bak!', yanlis: ['snow', 'moon'] },
    { tip: 'diyalog', soru: 'Where is the white cat?', resim: 'hikaye/kar-10', en: 'It is in the snow!', tr: 'Karın içinde!', yanlis: ['rain', 'river'] }
  ] },
  // Mevsim Treni (Mevsimler etap 5): the station's last etap: shine, blow, grow, spring and autumn once more; a second negative of does; August and December come back
  mevsimler: { ad: 'Mevsim Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'The flowers are pink! Is it autumn?', resim: 'soru/balonsuz/how-is-the-weather-in-spring-selin-amca', en: 'No, it is spring.', tr: 'Hayır, mevsim ilkbahar.', yanlis: ['winter', 'autumn'] },
    { tip: 'diyalog', soru: 'Is the lake cold?', resim: 'soru/balonsuz/why-do-you-like-summer-zeynep-ela', en: 'No, the sun shines in summer!', tr: 'Hayır, yazın güneş parlar!', yanlis: ['winter'] },
    { tip: 'diyalog', soru: 'It is August! The sun always shines!', resim: 'soru/balonsuz/why-is-the-grass-brown-emir-dede', en: 'Yes, the grass is thirsty!', tr: 'Evet, çimenler susamış!', yanlis: ['cold', 'green'] },
    { tip: 'diyalog', soru: 'Why are you sad?', resim: 'hikaye/agac-2', en: 'My tree does not grow!', tr: 'Ağacım büyümüyor!', yanlis: ['flower', 'cat'] },
    { tip: 'diyalog', soru: 'The leaves are flying!', resim: 'soru/balonsuz/do-you-like-autumn-baba-efe', en: 'Yes, the wind blows in autumn!', tr: 'Evet, sonbaharda rüzgâr eser!', yanlis: ['spring'] },
    { tip: 'diyalog', soru: 'The wind always blows! Does the sun shine in autumn?', resim: 'hikaye/agac-7', en: 'Yes, the sun sometimes shines.', tr: 'Evet, güneş bazen parlar.', yanlis: ['always', 'moon'] },
    { tip: 'diyalog', soru: 'It is December! The garden is white!', resim: 'hikaye/agac-8', en: 'Yes, it snows in winter!', tr: 'Evet, kışın kar yağar!', yanlis: ['rains', 'summer'] },
    { tip: 'diyalog', soru: 'Look at my hat! Is it sunny?', resim: 'soru/balonsuz/why-are-you-wearing-a-skirt-anne-nehir', en: 'No, it is snowing!', tr: 'Hayır, kar yağıyor!', yanlis: ['raining', 'rainy'] },
    { tip: 'diyalog', soru: 'It is taller than Nehir!', resim: 'hikaye/agac-10', en: 'Yes, my tree grows in spring!', tr: 'Evet, ağacım ilkbaharda büyür!', yanlis: ['winter'] }
  ] },
  // Kural Treni (Kural İstasyonu etap 3): the rules of Kart 17 and 18 together: -s with likes, reads, jumps and rains; do, does and their negatives; Do you have a cat? opens here
  kural: { ad: 'Kural Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'It is April! Why are you wearing a coat?', resim: 'hikaye/agac-3', en: 'Because it rains in April!', tr: 'Çünkü nisanda yağmur yağar!', yanlis: ['rain', 'snows'] },
    { tip: 'diyalog', soru: 'I love cats!', en: 'Do you have a cat?', tr: 'Kedin var mı?', yanlis: ['does', 'dog'] },
    { tip: 'diyalog', soru: 'It is very cold! She does not like the snow!', resim: 'soru/balonsuz/why-do-you-like-the-snow-efe-selin', en: 'No, she likes the snow!', tr: 'Hayır, o karı sever!', yanlis: ['like', 'rain'] },
    { tip: 'diyalog', soru: "Here is my towel! Let's go to the sea!", en: 'We do not swim in winter!', tr: 'Biz kışın yüzmeyiz!', yanlis: ['does'] },
    { tip: 'diyalog', soru: 'Is your cat happy?', resim: 'tren/doga-jumps-pamuk', en: 'Yes, Pamuk jumps on the grass!', tr: 'Evet, Pamuk çimlerin üstünde zıplar!', yanlis: ['jump'] },
    { tip: 'diyalog', soru: 'It is very cold in January!', en: 'Does it snow in January?', tr: 'Ocakta kar yağar mı?', yanlis: ['do', 'July'] },
    { tip: 'diyalog', soru: 'Does she like books?', resim: 'soru/balonsuz/what-are-you-reading-efe-ela', en: 'Yes, she always reads books!', tr: 'Evet, o her zaman kitap okur!', yanlis: ['read', 'never'] },
    { tip: 'diyalog', soru: 'Does he run in the house?', resim: 'tren/doga-runs-efe', en: 'No, he does not!', tr: 'Hayır, koşmaz!', yanlis: ['do', 'is'] },
    { tip: 'diyalog', soru: 'Pamuk does not like water! Does it like milk?', resim: 'tren/doga-water-pamuk', en: 'Yes, it does!', tr: 'Evet, sever!', yanlis: ['do', 'is', 'no'] }
  ] }
};
