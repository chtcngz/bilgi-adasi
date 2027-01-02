// English, Ada 6: the trains of its etaps (app/english/istasyon-tren.js; see app/islands/english-5/tren.js for the fields).
// Progress: a question's first tries are saved against 'english-6/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-6'] = {
  // Evde ve Çiftlikte, the station's last etap: Hayvan Treni (the owner, 23.12.2026). The clerk's lines name no one (the owner). Four balon
  // pictures without their bubble (one of them the spare Efe, Uncle and the sheep) and one story kare; the last four are written on the board.
  // No rabbit (the story is full of them); sheep only in the singular.
  ciftlik: { ad: 'Hayvan Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'How many birds?', resim: 'soru/balonsuz/what-are-those-nehir-emir', en: 'Three small birds.', tr: 'Üç küçük kuş.', yanlis: ['big', 'two', 'fish'] },
    { tip: 'diyalog', soru: 'What colour is this dog?', resim: 'soru/balonsuz/is-this-your-dog-zeynep-ela', en: 'It is brown and white.', tr: 'O kahverengi ve beyaz.', yanlis: ['black', 'green'] },
    { tip: 'diyalog', soru: 'Is that a duck?', resim: 'hikaye/tavsan-4', en: 'That is not a duck.', tr: 'Şu bir ördek değil.', yanlis: ['chicken', 'are'] },
    { tip: 'diyalog', soru: 'That sheep is small!', resim: 'soru/balonsuz/efe-amca-koyun', en: 'This sheep is very big.', tr: 'Bu koyun çok büyük.', yanlis: ['small', 'cow'] },
    { tip: 'diyalog', soru: 'What do you want?', resim: 'soru/balonsuz/what-colour-is-that-fish-ela-zeynep', en: 'I want that orange fish, please.', tr: 'Şu turuncu balığı istiyorum, lütfen.', yanlis: ['bird'] },
    { tip: 'diyalog', soru: 'How old is your turtle?', en: 'My turtle is ten years old.', tr: 'Kaplumbağam on yaşında.', yanlis: ['cow'] },
    { tip: 'diyalog', soru: 'It is small. It has two legs.', en: 'A duck or a chicken?', tr: 'Ördek mi, tavuk mu?', yanlis: ['cow', 'turtle'], veya: ['A chicken or a duck?'] },
    { tip: 'diyalog', soru: 'Do you like horses?', en: 'I like horses and donkeys.', tr: 'Atları ve eşekleri severim.', yanlis: ['cow', 'am'] },
    { tip: 'diyalog', soru: 'I have two birds and a fish!', en: 'Can I have a bird, please?', tr: 'Bir kuş alabilir miyim, lütfen?', yanlis: ['dog'] }
  ] },
  // Vahşi Hayvanlar, the station's last etap: Vahşi Hayvan Treni (the owner, 23.12.2026). It completes shark, dolphin, wolf and the plural tails;
  // no monkey (the story is full of it). Four balon pictures without their bubble, two story kares; the last three have the
  // owner's pictures for this train (tren/, 23.12.2026).
  vahsi: { ad: 'Vahşi Hayvan Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Who has big teeth?', resim: 'soru/balonsuz/is-this-dolphin-big-ela-zeynep', en: 'This shark has big teeth.', tr: 'Bu köpek balığının büyük dişleri var.', yanlis: ['dolphin', 'small'] },
    { tip: 'diyalog', soru: 'Is that dolphin sad?', resim: 'soru/balonsuz/is-that-a-shark-zeynep-efe', en: 'That dolphin is very happy.', tr: 'Şu yunus çok mutlu.', yanlis: ['shark', 'are'] },
    { tip: 'diyalog', soru: 'What is this?', resim: 'hikaye/maymun-2', en: 'It is a very tall giraffe.', tr: 'O çok uzun bir zürafa.', yanlis: ['elephant'] },
    { tip: 'diyalog', soru: 'Is your father taller?', resim: 'soru/balonsuz/is-that-bear-big-dayi-efe', en: 'He is shorter than that bear.', tr: 'O, şu ayıdan daha kısa.', yanlis: ['taller'] },
    { tip: 'diyalog', soru: 'Foxes are orange!', resim: 'hikaye/maymun-5', en: 'Their tails are orange and white.', tr: 'Onların kuyrukları turuncu ve beyaz.', yanlis: ['green'] },
    { tip: 'diyalog', soru: 'I have two snakes!', resim: 'soru/balonsuz/which-snake-is-bigger-hala-selin', en: 'Which snake is shorter?', tr: 'Hangi yılan daha kısa?', yanlis: ['shark', 'are'] },
    { tip: 'diyalog', soru: 'I am a hungry wolf!', resim: 'tren/hungry-wolf-efe-nehir', en: 'Are you bigger than a bear?', tr: 'Bir ayıdan daha büyük müsün?', yanlis: ['am'] },
    { tip: 'diyalog', soru: 'What do you like?', resim: 'tren/wolves-and-dolphins-efe', en: 'I like wolves and dolphins.', tr: 'Kurtları ve yunusları severim.', yanlis: ['elephant', 'am'] },
    { tip: 'diyalog', soru: 'Do sharks like bananas?', resim: 'tren/do-sharks-like-bananas-nehir', en: 'They do not like bananas.', tr: 'Onlar muz sevmez.', yanlis: ['lion', 'are'] }
  ] },
  // Hareketler, the station's last etap: Hareket Treni (the owner, 24.12.2026). It evens out the five verbs (jump most); can only with
  // animals. Five balon pictures without their bubble, one story kare; three are written
  // on the board (2: in the balon picture the donkey is small and running, it does not show very slow).
  hareketler: { ad: 'Hareket Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Is that your horse?', resim: 'soru/balonsuz/what-can-your-horse-do-nehir-dede', en: 'It is my grandfather\'s horse.', tr: 'O, büyükbabamın atı.', yanlis: ['grandmother\'s', 'donkey'] },
    { tip: 'diyalog', soru: 'Is that donkey fast?', en: 'That donkey is very slow.', tr: 'Şu eşek çok yavaş.', yanlis: ['horse', 'are'] },
    { tip: 'diyalog', soru: 'Who can jump?', resim: 'soru/balonsuz/can-your-dog-jump-emir-amca', en: 'My uncle\'s dog can jump.', tr: 'Amcamın köpeği zıplayabilir.', yanlis: ['climb', 'cat'] },
    { tip: 'diyalog', soru: 'Can ducks climb?', resim: 'soru/balonsuz/what-are-those-ela-zeynep', en: 'Ducks can swim and fly.', tr: 'Ördekler yüzebilir ve uçabilir.', yanlis: ['climb', 'horses'], veya: ['Ducks can fly and swim.'] },
    { tip: 'diyalog', soru: 'What can that bird do?', resim: 'soru/balonsuz/can-that-bird-fly-selin-hala', en: 'That blue bird can fly.', tr: 'Şu mavi kuş uçabilir.', yanlis: ['swim', 'green'] },
    { tip: 'diyalog', soru: 'That dog is big!', resim: 'hikaye/sapka-8', en: 'That duck is smaller.', tr: 'Şu ördek daha küçük.', yanlis: ['horse', 'bigger'] },
    { tip: 'diyalog', soru: 'What colour is your turtle?', resim: 'soru/balonsuz/can-your-turtle-jump-ela-selin', en: 'My turtle is green.', tr: 'Kaplumbağam yeşil.', yanlis: ['blue', 'duck'] },
    { tip: 'diyalog', soru: 'Is your brother fast?', en: 'I am faster than my brother.', tr: 'Kardeşimden daha hızlıyım.', yanlis: ['sister'] },
    { tip: 'diyalog', soru: 'Can rabbits run?', en: 'Rabbits are faster than turtles.', tr: 'Tavşanlar kaplumbağalardan daha hızlı.', yanlis: ['slow', 'is'] }
  ] },
  // Bitkiler, the station's last etap: Doğa Treni (the owner, 24.12.2026). It lifts grass, sleep, tree and leaf (the least said) and leaves eat out;
  // wearing comes back. Five balon pictures without their bubble, two story kareler and the bear with a magnifier on it (tren/bears-climb-big-trees,
  // tools/buyutec.py); only the last one is written on the board.
  bitkiler: { ad: 'Doğa Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Do cows like flowers?', resim: 'soru/balonsuz/is-that-cow-hungry-nehir-dayi', en: 'Cows like green grass.', tr: 'İnekler yeşil çimen sever.', yanlis: ['flowers', 'red'] },
    { tip: 'diyalog', soru: 'Is that dog hungry?', resim: 'soru/balonsuz/is-that-dog-eating-ela-emir', en: 'That brown dog is sleeping.', tr: 'Şu kahverengi köpek uyuyor.', yanlis: ['eating', 'white'] },
    { tip: 'diyalog', soru: 'Are those your flowers?', resim: 'hikaye/cicek-1', en: 'They are my grandmother\'s flowers.', tr: 'Onlar anneannemin çiçekleri.', yanlis: ['trees', 'grandfather\'s'] },
    { tip: 'diyalog', soru: 'What can bears do?', resim: 'tren/bears-climb-big-trees', en: 'Bears can climb big trees.', tr: 'Ayılar büyük ağaçlara tırmanabilir.', yanlis: ['flowers', 'fly'] },
    { tip: 'diyalog', soru: 'What are you wearing?', resim: 'soru/balonsuz/what-colour-are-your-leaves-ela-zeynep', en: 'We are wearing coats.', tr: 'Mont giyiyoruz.', yanlis: ['hats', 'is'] },
    { tip: 'diyalog', soru: 'Do turtles like bread?', resim: 'soru/balonsuz/what-is-your-turtle-eating-hala-selin', en: 'Turtles like big leaves.', tr: 'Kaplumbağalar büyük yaprakları sever.', yanlis: ['trees', 'small'] },
    { tip: 'diyalog', soru: 'What colour is grass?', resim: 'hikaye/cicek-10', en: 'Grass is green.', tr: 'Çimen yeşildir.', yanlis: ['red', 'blue', 'are'] },
    { tip: 'diyalog', soru: 'Are you sleeping?', resim: 'soru/balonsuz/who-is-sleeping-baba-emir', en: 'I am not sleeping.', tr: 'Uyumuyorum.', yanlis: ['eating', 'is'] },
    { tip: 'diyalog', soru: 'Do you want a leaf?', en: 'I want a white flower, please.', tr: 'Beyaz bir çiçek istiyorum, lütfen.', yanlis: ['leaf'] }
  ] },
  // Kural İstasyonu, the station's last etap: Kural Treni (the owner, 24.12.2026): its three rules in turn, three questions each (this … those · -er · -ing), most of
  // them plural, with the animals that had not come back. The boards are made of the games' own cut-outs (tools/poz/kural-tren.json): near in front, far behind.
  // Never lions as an extra word in the third: Those lions are smaller. would be right too.
  kural: { ad: 'Kural Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'tren/kural-ducks', en: 'These ducks are swimming.', tr: 'Bu ördekler yüzüyor.', yanlis: ['those', 'sleeping'] },
    { tip: 'diyalog', soru: 'Are these ducks?', resim: 'tren/kural-chickens', en: 'These are brown chickens.', tr: 'Bunlar kahverengi tavuklar.', yanlis: ['ducks', 'those'], veya: ['These chickens are brown.'] },
    { tip: 'diyalog', soru: 'Are those lions big?', resim: 'tren/kural-elephants', en: 'Those elephants are bigger.', tr: 'Şu filler daha büyük.', yanlis: ['these', 'smaller'] },
    { tip: 'resim', resim: 'tren/kural-birds', en: 'Those birds are flying.', tr: 'Şu kuşlar uçuyor.', yanlis: ['these', 'sleeping'] },
    { tip: 'diyalog', soru: 'Is that fox big?', resim: 'tren/kural-sheep', en: 'It is smaller than this sheep.', tr: 'O, bu koyundan daha küçük.', yanlis: ['bigger'] },
    { tip: 'diyalog', soru: 'What are those?', resim: 'tren/kural-dolphins', en: 'Those are dolphins.', tr: 'Şunlar yunus.', yanlis: ['birds', 'these', 'is'] },
    { tip: 'diyalog', soru: 'Are these horses eating?', resim: 'tren/kural-horses', en: 'They are running.', tr: 'Koşuyorlar.', yanlis: ['eating', 'sleeping', 'is'] },
    { tip: 'diyalog', soru: 'What is this?', resim: 'tren/kural-snake', en: 'This is a green snake.', tr: 'Bu yeşil bir yılan.', yanlis: ['that', 'white'] },
    { tip: 'diyalog', soru: 'Are these wolves tall?', resim: 'tren/kural-giraffe', en: 'They are shorter than that giraffe.', tr: 'Şu zürafadan daha kısalar.', yanlis: ['taller'] }
  ] }
};
