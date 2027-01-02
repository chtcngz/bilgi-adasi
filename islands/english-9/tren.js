// English, Ada 9: the trains of its etaps (app/english/istasyon-tren.js; see app/islands/english-5/tren.js for the fields).
// Progress: a question's first tries are saved against 'english-9/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-9'] = {
  // Hafta Treni (Günler etap 5): the station's last etap: the short answers of the two new patterns, week and days, and the new pattern with old words (swim, draw)
  gunler: { ad: 'Hafta Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'What day is it?', resim: 'soru/balonsuz/what-day-is-it-today-efe-anne', en: 'Monday, Efe!', tr: 'Pazartesi, Efe!', yanlis: ['Friday', 'Sunday', 'Wednesday'] },
    { tip: 'diyalog', soru: 'What day is maths?', resim: 'soru/balonsuz/what-day-is-maths-selin-zeynep', en: 'On Tuesday and Thursday.', tr: 'Salı ve perşembe günü.', yanlis: ['Friday', 'Sunday'], veya: ['On Thursday and Tuesday.'] },
    { tip: 'resim', resim: 'tren/we-can-swim-on-sunday', en: 'We can swim on Sunday!', tr: 'Pazar günü yüzebiliriz!', yanlis: ['Friday', 'read'] },
    { tip: 'diyalog', soru: 'Can you draw our family?', resim: 'soru/balonsuz/what-day-is-art-dede-efe', en: 'I can draw on Wednesday!', tr: 'Çarşamba günü çizebilirim!', yanlis: ['Saturday', 'swim'] },
    { tip: 'diyalog', soru: 'Is English on Thursday?', resim: 'soru/balonsuz/can-you-play-on-friday-nehir-efe', en: 'No, English is on Friday.', tr: 'Hayır, İngilizce cuma günü.', yanlis: ['Monday', 'music'] },
    { tip: 'diyalog', soru: "Let's swim on Wednesday!", en: 'No, I have art on Wednesday.', tr: 'Hayır, çarşamba günü resim dersim var.', yanlis: ['Sunday'] },
    { tip: 'diyalog', soru: 'Is Efe your friend?', resim: 'soru/balonsuz/it-is-saturday-nehir-efe', en: 'No, he is my brother.', tr: 'Hayır, o benim abim.', yanlis: ['uncle', 'teacher'] },
    { tip: 'diyalog', soru: 'There are seven days in a week!', resim: 'soru/balonsuz/is-english-on-saturday-nehir-efe', en: 'My favourite day is Saturday!', tr: 'En sevdiğim gün cumartesi!', yanlis: ['Monday', 'book'] },
    { tip: 'diyalog', soru: 'What is he doing?', resim: 'hikaye/hafta-8', en: 'He is drawing.', tr: 'O resim yapıyor.', yanlis: ['swimming', 'sleeping', 'reading'] }
  ] },
  // Saat Treni (Saat etap 5): completes hour and minute, the short answers of the two new patterns, and at + time with old words (swim, eat)
  saat: { ad: 'Saat Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'What time is it now?', resim: 'tren/what-time-is-it-now-nehir-efe', en: 'Half past two!', tr: 'İki buçuk!', yanlis: ['four', 'seven', 'ten'] },
    { tip: 'diyalog', soru: 'Is your alarm at six?', resim: 'tren/is-your-alarm-at-six-emir-efe', en: 'No, it is at seven.', tr: 'Hayır, yedide.', yanlis: ['eight', 'yes'] },
    { tip: 'diyalog', soru: 'What time is maths?', resim: 'tren/what-time-is-maths-zeynep-efe', en: "At two o'clock!", tr: 'Saat ikide!', yanlis: ['on', 'one', 'five'] },
    { tip: 'diyalog', soru: 'Art is not at nine!', en: 'What time is art?', tr: 'Resim dersi saat kaçta?', yanlis: ['day', 'music'] },
    { tip: 'diyalog', soru: "Let's swim on Sunday!", en: 'Can we swim at five?', tr: 'Saat beşte yüzebilir miyiz?', yanlis: ['on', 'read'] },
    { tip: 'diyalog', soru: "Let's eat at four!", resim: 'hikaye/pasta-5', en: 'We have two hours!', tr: 'İki saatimiz var!', yanlis: ['minutes', 'three'] },
    { tip: 'diyalog', soru: 'You can play now! Do you want one hour?', en: 'Yes, one hour, please!', tr: 'Evet, bir saat, lütfen!', yanlis: ['minute', 'two'] },
    { tip: 'diyalog', soru: 'Do you want five minutes?', resim: 'soru/balonsuz/how-many-minutes-anne-nehir', en: 'I want ten minutes, please!', tr: 'On dakika istiyorum, lütfen!', yanlis: ['hours', 'five'] },
    { tip: 'diyalog', soru: 'Where is your watch? We have five minutes!', en: 'It is next to the door!', tr: 'Kapının yanında!', yanlis: ['she'] }
  ] },
  // Aylar Treni (Aylar etap 6): the station's last etap: March, July, September, November, December, the short answer of What month is it?, the negative of When is …?, and What time again
  aylar: { ad: 'Aylar Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'What month is it?', resim: 'soru/balonsuz/is-your-birthday-in-november-emir-teyze', en: 'December, Emir!', tr: 'Aralık, Emir!', yanlis: ['October', 'November', 'September'] },
    { tip: 'resim', resim: 'hikaye/takvim-7', en: "Selin's birthday is in March!", tr: 'Selin’in doğum günü martta!', yanlis: ['April', 'clock'] },
    { tip: 'diyalog', soru: 'Is your coat blue?', resim: 'soru/balonsuz/what-month-is-it-now-nehir-efe', en: 'No, it is orange.', tr: 'Hayır, turuncu.', yanlis: ['black', 'white'] },
    { tip: 'diyalog', soru: "Let's swim now!", resim: 'hikaye/takvim-6', en: 'We can swim in July!', tr: 'Temmuzda yüzebiliriz!', yanlis: ['January', 'December'] },
    { tip: 'diyalog', soru: 'There are ten months in a year!', resim: 'soru/balonsuz/how-many-months-ogretmen-ela', en: 'No, there are twelve months.', tr: 'Hayır, on iki ay var.', yanlis: ['ten', 'days'] },
    { tip: 'diyalog', soru: 'I like August! And you?', resim: 'soru/balonsuz/is-it-your-birthday-today-ela-efe', en: 'I like September!', tr: 'Ben eylülü severim!', yanlis: ['October', 'November', 'April'] },
    { tip: 'diyalog', soru: "Let's eat cake at four!", en: 'What time is it now?', tr: 'Şimdi saat kaç?', yanlis: ['day', 'month'] },
    { tip: 'diyalog', soru: "Is Pamuk's birthday in November?", resim: 'hikaye/takvim-10', en: 'No, it is not in November.', tr: 'Hayır, kasımda değil.', yanlis: ['January'] },
    { tip: 'resim', resim: 'soru/balonsuz/what-is-your-favourite-month-ela-selin', en: 'Selin has blonde hair.', tr: 'Selin’in sarı saçları var.', yanlis: ['curly', 'black'] }
  ] },
  // Kutlama Treni (Özel Günler etap 5): closes the station: Children's Day as a question, Happy new year, one candle and cards in the plural
  ozelgunler: { ad: 'Kutlama Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Clap your hands! I am six years old today!', resim: 'soru/balonsuz/what-is-on-the-cake-baba-nehir', en: 'Happy birthday, Nehir!', tr: 'Doğum günün kutlu olsun, Nehir!', yanlis: ['gift', 'candle', 'card'] },
    { tip: 'diyalog', soru: 'It is April! I have a flag!', en: "When is Children's Day?", tr: 'Çocuk Bayramı ne zaman?', yanlis: ['where', 'party'] },
    { tip: 'diyalog', soru: 'There are flags in our school!', en: "Is it Children's Day?", tr: 'Çocuk Bayramı mı?', yanlis: ['candle', 'gift'] },
    { tip: 'diyalog', soru: 'Happy birthday, Defne!', en: 'There is one candle.', tr: 'Bir mum var.', yanlis: ['two', 'candles'] },
    { tip: 'resim', resim: 'soru/balonsuz/what-time-is-your-party-zeynep-ela', en: 'Zeynep has a red balloon.', tr: 'Zeynep’in kırmızı bir balonu var.', yanlis: ['flag', 'blue'] },
    { tip: 'diyalog', soru: "Is Children's Day in May?", en: 'No, it is in April.', tr: 'Hayır, nisanda.', yanlis: ['June', 'October'] },
    { tip: 'diyalog', soru: 'Are these your cards?', en: 'Yes, I have three cards!', tr: 'Evet, üç kartım var!', yanlis: ['card', 'balloons'] },
    { tip: 'diyalog', soru: 'It is not December now. It is January!', resim: 'hikaye/takvim-1', en: 'Happy new year!', tr: 'Yeni yılın kutlu olsun!', yanlis: ['old', 'candle', 'gift'] },
    { tip: 'resim', resim: 'soru/balonsuz/what-are-you-drawing-ogretmen-zeynep', en: "It is Children's Day today!", tr: 'Bugün Çocuk Bayramı!', yanlis: ['balloon', 'March'], veya: ["Today it is Children's Day!"] }
  ] }
};
