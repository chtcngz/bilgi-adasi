// English, Ada 10: the trains of its etaps (app/english/istasyon-tren.js; see app/islands/english-5/tren.js for the fields).
// Progress: a question's first tries are saved against 'english-10/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-10'] = {
  // Günlük Yaşam Treni (Günlük Yaşam etap 5): the station's last etap: get dressed twice more, brushing and washing with he, they cook, and Efe's green towel
  gunluk: { ad: 'Günlük Yaşam Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'What time do you get dressed?', resim: 'hikaye/banyo-1', en: 'At half past seven.', tr: 'Yedi buçukta.', yanlis: ['six', 'nine'] },
    { tip: 'diyalog', soru: 'What is Emir doing?', resim: 'hikaye/banyo-2', en: 'He is brushing his teeth.', tr: 'O dişlerini fırçalıyor.', yanlis: ['her', 'hair'] },
    { tip: 'diyalog', soru: 'Your trousers are clean!', en: 'Can I get dressed now?', tr: 'Şimdi giyinebilir miyim?', yanlis: ['cook', 'eat'] },
    { tip: 'diyalog', soru: 'Do you drink coffee every day?', resim: 'hikaye/banyo-5', en: 'Yes, I love coffee!', tr: 'Evet, kahveyi çok severim!', yanlis: ['tea', 'milk'] },
    { tip: 'diyalog', soru: 'Whose towel is this?', resim: 'hikaye/banyo-4', en: "It is Efe's green towel.", tr: 'O, Efe’nin yeşil havlusu.', yanlis: ['white', "Nehir's"] },
    { tip: 'diyalog', soru: 'Our plates are dirty!', en: "Let's wash the plates!", tr: 'Haydi tabakları yıkayalım!', yanlis: ['apples', 'spoons'] },
    { tip: 'diyalog', soru: 'Do they cook every day?', resim: 'soru/balonsuz/what-do-you-cook-on-sunday-zeynep-babaanne', en: 'No, they cook on Sunday.', tr: 'Hayır, onlar pazar günü yemek yapar.', yanlis: ['we', 'clean'] },
    { tip: 'diyalog', soru: 'I am very thirsty!', en: 'Do you want cold lemonade?', tr: 'Soğuk limonata ister misin?', yanlis: ['rice', 'bread'] },
    { tip: 'diyalog', soru: 'Is your father sleeping?', resim: 'hikaye/banyo-7', en: 'No, he is washing his face.', tr: 'Hayır, o yüzünü yıkıyor.', yanlis: ['teeth'] }
  ] },
  // Hareket Treni (Hareket ve Beceriler etap 5): the station's last etap: stop twice more, sometimes and never with pictures, who can help me, and the map and shoes come back
  hareket: { ad: 'Hareket Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'It is red! Do you always stop?', resim: 'soru/balonsuz/lets-go-father-nehir-baba', en: 'Yes, we always stop.', tr: 'Evet, biz her zaman dururuz.', yanlis: ['never', 'dance'] },
    { tip: 'diyalog', soru: 'Do you ride your horse every day?', resim: 'soru/balonsuz/can-you-ride-a-horse-zeynep-selin', en: 'No, I sometimes ride my horse.', tr: 'Hayır, atıma bazen binerim.', yanlis: ['always'] },
    { tip: 'diyalog', soru: 'Can I sing now?', resim: 'soru/balonsuz/who-can-help-me-ogretmen-efe', en: 'We never sing in the library.', tr: 'Biz kütüphanede hiç şarkı söylemeyiz.', yanlis: ['always'] },
    { tip: 'diyalog', soru: 'Which way? I cannot find the library!', en: "Let's find a map!", tr: 'Haydi bir harita bulalım!', yanlis: ['clock', 'spoon'] },
    { tip: 'diyalog', soru: 'I love music!', resim: 'hikaye/gosteri-9', en: "Let's dance in the garden!", tr: 'Haydi bahçede dans edelim!', yanlis: ['sleep', 'kitchen'] },
    { tip: 'diyalog', soru: 'I have ten bags! Who can help me?', en: 'My strong brother can help you.', tr: 'Güçlü erkek kardeşim sana yardım edebilir.', yanlis: ['find'] },
    { tip: 'diyalog', soru: 'I am tired. That tree is big!', en: "Let's stop under the tree.", tr: 'Haydi ağacın altında duralım.', yanlis: ['dance', 'flag'] },
    { tip: 'diyalog', soru: 'Are your shoes clean?', en: 'Yes, I always clean my shoes.', tr: 'Evet, ayakkabılarımı her zaman temizlerim.', yanlis: ['never'] },
    { tip: 'diyalog', soru: 'Our party is on Friday!', en: 'Can I come to your party?', tr: 'Partinize gelebilir miyim?', yanlis: ['school'] }
  ] },
  // El İşleri Treni (El ile Yapılanlar etap 5): completes pull, hold, push and take; brings back always / sometimes, or, grandfather's
  elile: { ad: 'El İşleri Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Do I pull this door?', resim: 'soru/balonsuz/i-am-pulling-the-door-zeynep-efe', en: 'No, push the door, please.', tr: 'Hayır, kapıyı it lütfen.', yanlis: ['pull', 'window'] },
    { tip: 'diyalog', soru: 'Do you want a banana or a pear?', en: 'Give me the pear, please.', tr: 'Bana armudu ver lütfen.', yanlis: ['grape', 'lemon'] },
    { tip: 'diyalog', soru: 'Do you pull your sister every day?', resim: 'soru/balonsuz/what-is-emir-doing-ela-efe', en: 'No, I sometimes pull my sister.', tr: 'Hayır, kız kardeşimi bazen çekerim.', yanlis: ['always'] },
    { tip: 'diyalog', soru: 'Can you give me the watermelon?', resim: 'soru/balonsuz/can-you-take-this-bag-baba-nehir', en: 'No, carry the bread, please.', tr: 'Hayır, ekmeği taşı lütfen.', yanlis: ['watermelon', 'cake'] },
    { tip: 'diyalog', soru: 'Give me the black pencil, please.', en: 'Yes, take the black pencil.', tr: 'Evet, siyah kalemi al.', yanlis: ['purple', 'ruler'] },
    { tip: 'diyalog', soru: "Do you always hold your grandfather's hand?", resim: 'soru/balonsuz/i-am-scared-selin-dede', en: 'Yes, I always hold his hand.', tr: 'Evet, her zaman onun elini tutarım.', yanlis: ['never'] },
    { tip: 'diyalog', soru: 'I am pushing the table!', en: 'Can I push the table, too?', tr: 'Masayı ben de itebilir miyim?', yanlis: ['chair'] },
    { tip: 'diyalog', soru: 'Can you give me a clean jacket?', resim: 'soru/balonsuz/my-jacket-is-very-dirty-selin-hala', en: 'Yes, give me your dirty jacket.', tr: 'Evet, kirli ceketini bana ver.', yanlis: ['clean'] },
    { tip: 'diyalog', soru: 'Can I put my glass on the TV?', en: 'No, give me the glass, please.', tr: 'Hayır, bardağı bana ver lütfen.', yanlis: ['plate'] }
  ] },
  // Duyular Treni (Duyular ve İletişim etap 5): the station's last etap: say, ask, know and answer once more, Put twice and Give me once more; clever, wolf, old and notebook come back
  duyular: { ad: 'Duyular Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Can your grandfather see the chicken?', resim: 'hikaye/gozler-9', en: 'No, he can hear the chicken.', tr: 'Hayır, tavuğu duyabiliyor.', yanlis: ['donkey'] },
    { tip: 'diyalog', soru: 'Do you say hello every day?', en: 'Yes, I always say hello.', tr: 'Evet, her zaman merhaba derim.', yanlis: ['never', 'goodbye'] },
    { tip: 'diyalog', soru: 'I do not know the answer! Our teacher is here!', resim: 'soru/balonsuz/can-i-ask-a-question-efe-ogretmen', en: "Let's ask our teacher!", tr: 'Haydi öğretmenimize soralım!', yanlis: ['student', 'cousin'] },
    { tip: 'diyalog', soru: 'I am drawing a wolf!', en: 'How do you spell wolf?', tr: 'Wolf nasıl yazılır?', yanlis: ['fox', 'lion'] },
    { tip: 'diyalog', soru: 'Where do I put the cheese?', resim: 'soru/balonsuz/what-can-you-smell-teyze-nehir', en: 'Put the cheese on the table.', tr: 'Peyniri masanın üstüne koy.', yanlis: ['under'] },
    { tip: 'diyalog', soru: 'Do you and your cousin talk on Sunday?', en: 'Yes, we talk on Sunday.', tr: 'Evet, biz pazar günü konuşuruz.', yanlis: ['they', 'Monday'] },
    { tip: 'diyalog', soru: 'Your hat is very big! I cannot see!', resim: 'soru/balonsuz/can-you-answer-the-question-ogretmen-ela', en: 'Put your hat on the desk!', tr: 'Şapkanı sıranın üstüne koy!', yanlis: ['notebook'] },
    { tip: 'diyalog', soru: 'Here is an old notebook. Is it your notebook?', en: 'Give me my old notebook, please.', tr: 'Bana eski defterimi ver lütfen.', yanlis: ['clock'] },
    { tip: 'diyalog', soru: 'My sister can answer ten questions!', en: 'Your sister is very clever!', tr: 'Kız kardeşin çok zeki!', yanlis: ['brother', 'weak'] }
  ] }
};
