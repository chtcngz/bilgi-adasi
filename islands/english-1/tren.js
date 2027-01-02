// English, Ada 1: the Final Treni station (on İstasyon Treni's screen, app/english/istasyon-tren.js, since 22.12.2026). The owner's plan: three etaps (seferler), twenty
// questions each, on the sentence patterns of the Selamlaşma and Duygular stations; only the words of kelimeler.js (and the
// children's names and real ages: Efe 9, Ela 10, Zeynep 10). A ride is at one time of the
// day, chosen at random; first (selam: 'soru') the child tells it by its greeting (four options, GÖNDER), then the twenty questions come.
// A question's words go into the train's wagons in order; one more word of the lists (yanlis) is among the buttons and fits
// none of the wagons.
//   { tip: 'resim', resim: a picture of assets/images/english/, cevaplayan, en: the sentence, tr: its meaning (not shown), yanlis }
//     the conductor holds up the picture of the situation, nothing written: only what the picture alone tells (the owner).
//     cevaplayan: the one whose (empty) bubble it is in the picture; every question's speaker stands in the answer box.
//     A balon sorusu's picture (soru/…: its speech bubble is empty) gets the bubble's "?" from that question's balon.
//   { tip: 'diyalog', soran: one of the avatars of assets/images/english/hikaye/ (efe, ela, zeynep, anne, baba, babaanne,
//     ogretmen), cevaplayan: who answers (efe, ela, zeynep: the one the answer names or whose age it says; when nothing
//     tells, any other child; a grown-up of the avatars when the owner says so), soru: what it says (said aloud, nothing written), en: the answer, tr, yanlis }
//     the asker on the conductor's hand, the answerer in the answer box under the scene with the word buttons; the child
//     builds the answer to what it hears. Without cevaplayan the game picks a child (by the name or the age in the answer, or at random)
// Every sefer has ten questions of each station, spread over their etaps (Selamlaşma: greetings and farewells, meeting, how are
// you, friends and age, politeness; Duygular: feelings, how the body feels, How do you feel? / You are … / Are you …?), mixed
// anew every ride. In a dialogue about a feeling the extra word is never a feeling, so the answer is the one feeling among the
// buttons (it cannot be heard in the question).
// Progress: a question's first tries are saved against 'english-1/tren-<sefer>:<n>': only ever append to a sefer's list.
(window.englishTrenler ||= {})['english-1'] = {
  1: { ad: 'Birinci Sefer', selam: 'soru', ekran: 'istasyon', sorular: [
    // Selamlaşma
    { tip: 'resim', resim: 'soru/see-you-later-koridor', cevaplayan: 'efe', en: 'See you later!', tr: 'Sonra görüşürüz!', yanlis: 'name' },
    { tip: 'resim', resim: 'soru/thank-you-very-much-maya-hediye', cevaplayan: 'ela', en: 'Thank you very much!', tr: 'Çok teşekkür ederim!', yanlis: 'please' },
    { tip: 'resim', resim: 'soru/i-am-sorry-zoe-anne', cevaplayan: 'zeynep', en: 'I am sorry.', tr: 'Özür dilerim.', yanlis: 'you' },
    { tip: 'resim', resim: 'soru/take-care-baba', cevaplayan: 'efe', en: 'Take care!', tr: 'Kendine iyi bak!', yanlis: 'see' },
    { tip: 'diyalog', soran: 'ogretmen', cevaplayan: 'efe', soru: 'What is your name?', en: 'My name is Efe.', tr: 'Benim adım Efe.', yanlis: 'you' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'ela', soru: 'Nice to meet you.', en: 'Nice to meet you, too.', tr: 'Ben de memnun oldum.', yanlis: 'name' },
    { tip: 'diyalog', soran: 'anne', cevaplayan: 'efe', soru: 'How are you?', en: 'I am fine, thank you.', tr: 'İyiyim, teşekkür ederim.', yanlis: 'please' },
    { tip: 'diyalog', soran: 'babaanne', cevaplayan: 'zeynep', soru: 'How old are you?', en: 'I’m 10 years old.', tr: '10 yaşındayım.', yanlis: 'name' },
    { tip: 'diyalog', soran: 'anne', cevaplayan: 'ela', soru: 'Thank you!', en: 'You’re welcome.', tr: 'Rica ederim.', yanlis: 'please' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Hello!', en: 'Hi! I am Efe.', tr: 'Selam! Ben Efe.', yanlis: 'my' },
    // Duygular
    { tip: 'resim', resim: 'soru/feel-happy-efe-salincak', cevaplayan: 'efe', en: 'I am happy.', tr: 'Mutluyum.', yanlis: 'sad' },
    { tip: 'resim', resim: 'soru/feel-tired-efe-park', cevaplayan: 'efe', en: 'I am tired.', tr: 'Yorgunum.', yanlis: 'full' },
    { tip: 'resim', resim: 'soru/feel-thirsty-zeynep-su', cevaplayan: 'zeynep', en: 'I am thirsty.', tr: 'Susadım.', yanlis: 'sleepy' },
    { tip: 'resim', resim: 'soru/feel-scared-efe-orumcek', cevaplayan: 'efe', en: 'I feel scared.', tr: 'Korkuyorum.', yanlis: 'happy' },
    { tip: 'resim', resim: 'soru/are-you-hungry-anne-efe', cevaplayan: 'anne', en: 'Are you hungry?', tr: 'Aç mısın?', yanlis: 'sad' },
    { tip: 'resim', resim: 'soru/you-are-cold-efe-ela', cevaplayan: 'efe', en: 'You are cold!', tr: 'Üşümüşsün!', yanlis: 'hot' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'zeynep', soru: 'How do you feel?', en: 'I feel happy.', tr: 'Mutlu hissediyorum.', yanlis: 'name' },
    { tip: 'diyalog', soran: 'anne', cevaplayan: 'efe', soru: 'Are you sleepy?', en: 'Yes, I am.', tr: 'Evet, öyleyim.', yanlis: 'name' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'ela', soru: 'Are you cold?', en: 'No, I am not.', tr: 'Hayır, değilim.', yanlis: 'name' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'zeynep', soru: 'How do you feel?', en: 'I feel hungry.', tr: 'Aç hissediyorum.', yanlis: 'old' }
  ] },
  2: { ad: 'İkinci Sefer', selam: 'soru', ekran: 'istasyon', sorular: [
    // Selamlaşma
    { tip: 'resim', resim: 'soru/have-a-nice-day-ela-annesi', cevaplayan: 'ela-annesi', en: 'Have a nice day!', tr: 'İyi günler!', yanlis: 'name' },
    { tip: 'resim', resim: 'soru/excuse-me-maya-ogretmen', cevaplayan: 'ela', en: 'Excuse me.', tr: 'Affedersiniz.', yanlis: 'you' },
    { tip: 'resim', resim: 'soru/see-you-soon-bavul', cevaplayan: 'zeynep', en: 'See you soon!', tr: 'Yakında görüşürüz!', yanlis: 'name' },
    { tip: 'resim', resim: 'soru/see-you-tomorrow-okul', cevaplayan: 'ela', en: 'See you tomorrow!', tr: 'Yarın görüşürüz!', yanlis: 'old' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'ela', soru: 'What is your name?', en: 'My name is Ela.', tr: 'Benim adım Ela.', yanlis: 'I' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'zeynep', soru: 'What is your name?', en: 'I am Zeynep.', tr: 'Ben Zeynep.', yanlis: 'My' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'How are you?', en: 'I am great!', tr: 'Harikayım!', yanlis: 'you' },
    { tip: 'diyalog', soran: 'ogretmen', cevaplayan: 'efe', soru: 'How old are you?', en: 'I’m 9 years old.', tr: '9 yaşındayım.', yanlis: 'you' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'zeynep', soru: 'This is my friend Ela.', en: 'Nice to meet you.', tr: 'Tanıştığımıza memnun oldum.', yanlis: 'old' },
    { tip: 'diyalog', soran: 'baba', cevaplayan: 'efe', soru: 'Thank you very much!', en: 'You’re welcome.', tr: 'Rica ederim.', yanlis: 'please' },
    // Duygular
    { tip: 'resim', resim: 'soru/feel-sad-ela-oyuncak', cevaplayan: 'ela', en: 'I am sad.', tr: 'Üzgünüm.', yanlis: 'happy' },
    { tip: 'resim', resim: 'soru/feel-angry-efe-boya', cevaplayan: 'efe', en: 'I am angry.', tr: 'Kızgınım.', yanlis: 'sleepy' },
    { tip: 'resim', resim: 'soru/feel-sleepy-ela-gece', cevaplayan: 'ela', en: 'I feel sleepy.', tr: 'Uykum geldi.', yanlis: 'hot' },
    { tip: 'resim', resim: 'soru/feel-hot-efe-gunes', cevaplayan: 'efe', en: 'I am hot.', tr: 'Sıcakladım.', yanlis: 'cold' },
    { tip: 'resim', resim: 'soru/are-you-scared-efe-zeynep', cevaplayan: 'efe', en: 'Are you scared?', tr: 'Korktun mu?', yanlis: 'happy' },
    { tip: 'resim', resim: 'soru/you-are-happy-zeynep-efe', cevaplayan: 'zeynep', en: 'You are happy!', tr: 'Mutlusun!', yanlis: 'sad' },
    { tip: 'diyalog', soran: 'anne', cevaplayan: 'ela', soru: 'How do you feel?', en: 'I feel tired.', tr: 'Yorgun hissediyorum.', yanlis: 'name' },
    { tip: 'diyalog', soran: 'baba', cevaplayan: 'efe', soru: 'Are you hungry?', en: 'Yes, I am.', tr: 'Evet, öyleyim.', yanlis: 'old' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'zeynep', soru: 'Are you sad?', en: 'No, I am not.', tr: 'Hayır, değilim.', yanlis: 'name' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'How do you feel?', en: 'I feel excited.', tr: 'Heyecanlı hissediyorum.', yanlis: 'name' }
  ] },
  3: { ad: 'Üçüncü Sefer', selam: 'soru', ekran: 'istasyon', sorular: [
    // Selamlaşma
    { tip: 'resim', resim: 'soru/nice-to-meet-you-leo', cevaplayan: 'efe', en: 'Nice to meet you.', tr: 'Tanıştığımıza memnun oldum.', yanlis: 'name' },
    { tip: 'resim', resim: 'soru/thank-you-leo-kalem', cevaplayan: 'efe', en: 'Thank you!', tr: 'Teşekkür ederim!', yanlis: 'sorry' },
    { tip: 'resim', resim: 'soru/sorry-zoe-kitaplar', cevaplayan: 'zeynep', en: 'I am sorry.', tr: 'Özür dilerim.', yanlis: 'please' },
    { tip: 'resim', resim: 'soru/excuse-me-maya-ogretmen', cevaplayan: 'ela', en: 'Excuse me.', tr: 'Affedersiniz.', yanlis: 'thanks' },
    { tip: 'diyalog', soran: 'babaanne', cevaplayan: 'zeynep', soru: 'What is your name?', en: 'My name is Zeynep.', tr: 'Benim adım Zeynep.', yanlis: 'I' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'ela', soru: 'How are you?', en: 'I am good. And you?', tr: 'İyiyim. Ya sen?', yanlis: 'old' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'ela', soru: 'How old are you?', en: 'I’m 10 years old.', tr: '10 yaşındayım.', yanlis: 'name' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'This is my friend Zeynep.', en: 'Hello! Nice to meet you.', tr: 'Merhaba! Tanıştığımıza memnun oldum.', yanlis: 'old' },
    { tip: 'diyalog', soran: 'ogretmen', cevaplayan: 'zeynep', soru: 'Goodbye!', en: 'See you tomorrow!', tr: 'Yarın görüşürüz!', yanlis: 'name' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'ela', soru: 'Hi! I am Efe.', en: 'Hello! My name is Ela.', tr: 'Merhaba! Benim adım Ela.', yanlis: 'old' },
    // Duygular
    { tip: 'resim', resim: 'soru/feel-surprised-zeynep-hediye', cevaplayan: 'zeynep', en: 'I am surprised.', tr: 'Şaşırdım.', yanlis: 'bored' },
    { tip: 'resim', resim: 'soru/feel-bored-ela-yagmur', cevaplayan: 'ela', en: 'I am bored.', tr: 'Sıkıldım.', yanlis: 'excited' },
    { tip: 'resim', resim: 'soru/feel-worried-ela-defter', cevaplayan: 'ela', en: 'I feel worried.', tr: 'Endişeliyim.', yanlis: 'happy' },
    { tip: 'resim', resim: 'soru/feel-nervous-efe-sunum', cevaplayan: 'efe', en: 'I am nervous.', tr: 'Gerginim.', yanlis: 'full' },
    { tip: 'resim', resim: 'soru/feel-sick-zeynep-ates', cevaplayan: 'zeynep', en: 'I feel sick.', tr: 'Hasta hissediyorum.', yanlis: 'happy' },
    { tip: 'resim', resim: 'soru/feel-full-efe-tabak', cevaplayan: 'efe', en: 'I am full.', tr: 'Tokum.', yanlis: 'hungry' },
    { tip: 'resim', resim: 'soru/are-you-sick-ela-zeynep', cevaplayan: 'ela', en: 'Are you sick?', tr: 'Hasta mısın?', yanlis: 'happy' },
    { tip: 'diyalog', soran: 'babaanne', cevaplayan: 'efe', soru: 'How do you feel?', en: 'I feel cold.', tr: 'Üşüyorum.', yanlis: 'name' },
    { tip: 'diyalog', soran: 'ogretmen', cevaplayan: 'ela', soru: 'Are you tired?', en: 'No, I am not.', tr: 'Hayır, değilim.', yanlis: 'name' },
    { tip: 'diyalog', soran: 'anne', cevaplayan: 'zeynep', soru: 'Are you thirsty?', en: 'Yes, I am.', tr: 'Evet, öyleyim.', yanlis: 'name' }
  ] }
};
