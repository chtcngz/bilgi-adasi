// English, Ada 7: the trains of its etaps (app/english/istasyon-tren.js; see app/islands/english-5/tren.js for the fields).
// Progress: a question's first tries are saved against 'english-7/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-7'] = {
  // Odalar, the station's last etap: Ev Treni (the owner, 25.12.2026). It completes every room word to six sentences; old patterns stay in front.
  // Six balon pictures without their bubble, three story kareler (not kare 10: its grapes are tiny on a phone). living room is two stones, so
  // its sentence has six words and one extra.
  odalar: { ad: 'Ev Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'soru/balonsuz/where-is-ela-babasi-annesi', en: 'Her bedroom is pink.', tr: 'Onun yatak odası pembe.', yanlis: ['his', 'bathroom'] },
    { tip: 'diyalog', soru: 'What colour is the bathroom?', resim: 'soru/balonsuz/where-are-you-dede-nehir', en: 'The bathroom is blue.', tr: 'Banyo mavi.', yanlis: ['green', 'kitchen'] },
    { tip: 'diyalog', soru: 'Is this the living room?', resim: 'hikaye/karton-2', en: 'No, this is the kitchen.', tr: 'Hayır, burası mutfak.', yanlis: ['yes', 'bathroom'] },
    { tip: 'diyalog', soru: 'What do you like?', resim: 'soru/balonsuz/what-are-you-doing-kitchen-babaanne-emir', en: 'I like cookies and milk.', tr: 'Kurabiye ve süt severim.', yanlis: ['grapes', 'eggs'] },
    { tip: 'diyalog', soru: 'Is your father in the garden?', resim: 'hikaye/karton-3', en: 'He is in the living room.', tr: 'O, oturma odasında.', yanlis: ['she'] },
    { tip: 'diyalog', soru: 'Where are the flowers?', resim: 'soru/balonsuz/is-zeynep-in-her-room-efe-annesi', en: 'They are in the garden.', tr: 'Onlar bahçede.', yanlis: ['kitchen', 'bedroom'] },
    { tip: 'resim', resim: 'soru/balonsuz/where-is-the-bird-efe-ela', en: 'This garden has two trees.', tr: 'Bu bahçede iki ağaç var.', yanlis: ['kitchen', 'birds'] },
    { tip: 'diyalog', soru: 'Is the cat eating?', resim: 'hikaye/karton-5', en: 'The white cat is sleeping.', tr: 'Beyaz kedi uyuyor.', yanlis: ['black', 'eating'] },
    { tip: 'diyalog', soru: 'Where is the cat?', resim: 'soru/balonsuz/where-is-pamuk-zeynep-efe', en: 'The cat is in the bag.', tr: 'Kedi çantada.', yanlis: ['tree'] }
  ] },
  // Mutfak, the station's last etap: Mutfak Treni (the owner, 25.12.2026). It evens the kitchen words out (glass and fridge in front; table only in kare 9) and says fork
  // in the singular. Five balon pictures without their bubble, three story kareler, and the balcony with a magnifier on the glass (tools/buyutec.py).
  // Kare 9 is there for under, the least said of the three place words (the owner, 25.12.2026).
  mutfak: { ad: 'Mutfak Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'soru/balonsuz/my-fridge-is-very-big-dayi-nehir', en: 'This fridge is very big.', tr: 'Bu buzdolabı çok büyük.', yanlis: ['small', 'cup'] },
    { tip: 'diyalog', soru: 'What colour is the cup?', resim: 'soru/balonsuz/where-is-my-cup-ela-babasi-ela', en: 'The cup is blue.', tr: 'Fincan mavi.', yanlis: ['yellow', 'plate'] },
    { tip: 'diyalog', soru: 'A fork or a spoon?', resim: 'soru/balonsuz/are-you-hungry-dede-efe', en: 'A spoon, please.', tr: 'Bir kaşık, lütfen.', yanlis: ['fork', 'glass', 'plate'] },
    { tip: 'diyalog', soru: 'Where are the tomatoes?', resim: 'hikaye/kahvalti-2', en: 'They are in the fridge.', tr: 'Onlar buzdolabında.', yanlis: ['on', 'chair'] },
    { tip: 'diyalog', soru: 'What is next to the big glass?', resim: 'hikaye/kahvalti-4', en: 'A small glass.', tr: 'Küçük bir bardak.', yanlis: ['big', 'plate', 'spoon'] },
    { tip: 'resim', resim: 'hikaye/kahvalti-6', en: 'She has four spoons.', tr: 'Onun dört kaşığı var.', yanlis: ['he', 'forks'] },
    { tip: 'diyalog', soru: 'Do you want a glass?', resim: 'soru/balonsuz/can-i-have-a-plate-emir-teyze', en: 'No, I want a plate, please.', tr: 'Hayır, bir tabak istiyorum, lütfen.', yanlis: ['spoon'] },
    { tip: 'diyalog', soru: 'Where is the water?', resim: 'tren/where-is-the-water-selin', en: 'It is in the glass.', tr: 'O, bardağın içinde.', yanlis: ['under', 'fridge'] },
    { tip: 'diyalog', soru: 'What is under the table?', resim: 'soru/balonsuz/what-is-your-dog-doing-ela-amca', en: 'The dog is under the table.', tr: 'Köpek masanın altında.', yanlis: ['cat'] }
  ] },
  // Oturma Odası Treni (the owner, 25.12.2026; Oturma Odası etap 5): completes the word balance (TV, window; the plural TVs) and There is not a third time;
  // the key and the cat are small on a phone, so their pictures carry a magnifier (tren/)
  oturma: { ad: 'Oturma Odası Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'soru/balonsuz/your-tv-is-very-small-emir-amca', en: 'This TV is very small.', tr: 'Bu televizyon çok küçük.', yanlis: ['big', 'lamp'] },
    { tip: 'diyalog', soru: 'How many TVs are there?', resim: 'hikaye/golge-1', en: 'There is one TV.', tr: 'Bir televizyon var.', yanlis: ['two', 'are'] },
    { tip: 'resim', resim: 'soru/balonsuz/are-there-birds-zeynep-ela', en: 'Ela has a blue sofa.', tr: 'Ela’nın mavi bir koltuğu var.', yanlis: ['green', 'lamp'] },
    { tip: 'diyalog', soru: 'What is next to the window?', resim: 'soru/balonsuz/is-there-a-tv-nehir-dayi', en: 'A small TV.', tr: 'Küçük bir televizyon.', yanlis: ['big', 'lamp', 'key'] },
    { tip: 'resim', resim: 'soru/balonsuz/which-lamp-baba-nehir', en: 'There are six lamps.', tr: 'Altı lamba var.', yanlis: ['two', 'sofas'] },
    { tip: 'diyalog', soru: 'What is next to the lamp?', resim: 'tren/what-is-next-to-the-lamp-baba', en: 'A yellow key.', tr: 'Sarı bir anahtar.', yanlis: ['white', 'door', 'window'] },
    { tip: 'diyalog', soru: 'Are the windows small?', resim: 'soru/balonsuz/how-many-windows-ogretmen-efe', en: 'No, the windows are big.', tr: 'Hayır, pencereler büyük.', yanlis: ['small', 'doors'] },
    { tip: 'diyalog', soru: 'Where is the white cat?', resim: 'tren/where-is-the-white-cat-pamuk', en: 'It is under the sofa.', tr: 'O, koltuğun altında.', yanlis: ['on', 'TV'] },
    { tip: 'diyalog', soru: 'There is not a key in the bag!', resim: 'soru/balonsuz/where-is-my-key-hala-selin', en: 'The key is in the door.', tr: 'Anahtar kapının üzerinde.', yanlis: ['bag'] },
    // the plan card's words and patterns that had not come back (the owner, 25.12.2026)
    { tip: 'diyalog', soru: 'Which lamp?', resim: 'soru/balonsuz/which-lamp-baba-nehir', en: 'Can I have this lamp, please?', tr: 'Bu lambayı alabilir miyim, lütfen?', yanlis: ['sofa'] },
    { tip: 'diyalog', soru: 'Is the TV bigger than the fridge?', resim: 'soru/balonsuz/is-there-a-tv-nehir-dayi', en: 'No, the TV is smaller.', tr: 'Hayır, televizyon daha küçük.', yanlis: ['bigger', 'lamp'] },
    { tip: 'diyalog', soru: 'Is this a brown door?', resim: 'soru/balonsuz/open-the-door-annesi-zeynep', en: 'No, it is a green door.', tr: 'Hayır, o yeşil bir kapı.', yanlis: ['window'] }
  ] },
  // Yatak Odası Treni (Yatak Odası ve Banyo etap 5): the station's last etap (the owner, 25.12.2026). It evens the words out and says towels and beds in the plural; brushes and toothbrushes never come (KP-A7). Nehir's orange brush and Selin's ball are small on a phone, so their pictures carry a magnifier (tren/)
  yatak: { ad: 'Yatak Odası Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'hikaye/kopuk-8', en: 'Emir has a red toothbrush.', tr: 'Emir’in kırmızı bir diş fırçası var.', yanlis: ['white', 'towel'] },
    { tip: 'diyalog', soru: 'What colour is the ball?', resim: 'soru/balonsuz/is-my-ball-here-efe-ela', en: 'It is red and blue.', tr: 'O, kırmızı ve mavi.', yanlis: ['green', 'towel'] },
    { tip: 'diyalog', soru: 'How many towels are there?', resim: 'hikaye/kopuk-10', en: 'There are three towels.', tr: 'Üç havlu var.', yanlis: ['two', 'beds'] },
    { tip: 'diyalog', soru: "Is Nehir's brush purple?", resim: 'tren/is-nehirs-brush-purple-nehir', en: 'No, her brush is orange.', tr: 'Hayır, onun saç fırçası turuncu.', yanlis: ['purple', 'towel'] },
    { tip: 'diyalog', soru: 'How many beds are there?', resim: 'soru/balonsuz/where-are-you-ela-zeynep', en: 'There is one bed.', tr: 'Bir yatak var.', yanlis: ['two', 'are'] },
    { tip: 'diyalog', soru: 'Is the wardrobe taller than Zeynep?', resim: 'soru/balonsuz/where-are-you-ela-zeynep', en: 'Yes, the wardrobe is taller.', tr: 'Evet, gardırop daha uzun.', yanlis: ['shorter', 'ball'] },
    { tip: 'diyalog', soru: 'Is the monkey here?', resim: 'soru/balonsuz/where-are-your-toys-anneanne-nehir', en: 'Yes, the monkey is here.', tr: 'Evet, maymun burada.', yanlis: ['rabbit', 'bed'] },
    { tip: 'diyalog', soru: 'Is the soap small?', resim: 'hikaye/kopuk-2', en: 'No, the soap is big.', tr: 'Hayır, sabun büyük.', yanlis: ['small', 'ball'] },
    { tip: 'diyalog', soru: 'Where is the ball?', resim: 'tren/where-is-the-ball-selin', en: 'The ball is on the bed.', tr: 'Top yatağın üstünde.', yanlis: ['under'] }
  ] },
  // Kural Treni (Kural İstasyonu etap 3): both rules together: in, on, under, next to and There is / There are; the pictures from the games' things (tools/poz/ev-kural-tren.json)
  kural: { ad: 'Kural Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'tren/ev-birds', en: 'There are birds on the sofa.', tr: 'Koltukta kuşlar var.', yanlis: ['under'] },
    { tip: 'diyalog', soru: 'Where is the lamp?', resim: 'tren/ev-lamp', en: 'It is next to the sofa.', tr: 'O, koltuğun yanında.', yanlis: ['on'] },
    { tip: 'diyalog', soru: 'What is in the wardrobe?', resim: 'tren/ev-rabbit', en: 'There is a white rabbit.', tr: 'Beyaz bir tavşan var.', yanlis: ['are', 'black'] },
    { tip: 'diyalog', soru: 'How many balls are there?', resim: 'tren/ev-balls', en: 'There are two balls.', tr: 'İki top var.', yanlis: ['is', 'one'] },
    { tip: 'diyalog', soru: 'Where is the spoon?', resim: 'tren/ev-spoon', en: 'It is in the cup.', tr: 'O, fincanın içinde.', yanlis: ['under', 'plate'] },
    { tip: 'diyalog', soru: 'Is there a dog next to the door?', resim: 'tren/ev-cat', en: 'No, there is a cat.', tr: 'Hayır, bir kedi var.', yanlis: ['dog', 'are'] },
    { tip: 'diyalog', soru: 'Is the ball on the chair?', resim: 'tren/ev-ball', en: 'No, it is under the chair.', tr: 'Hayır, o sandalyenin altında.', yanlis: ['on'] },
    { tip: 'diyalog', soru: 'Are there dogs under the table?', resim: 'tren/ev-dogs', en: 'Yes, there are two dogs.', tr: 'Evet, iki köpek var.', yanlis: ['is', 'one'] },
    { tip: 'resim', resim: 'tren/ev-pamuk', en: 'Pamuk is on the fridge.', tr: 'Pamuk buzdolabının üstünde.', yanlis: ['in', 'chair'] }
  ] }
};
