// English, Ada 1 (İlk Adımlar): the words of every station, by the owner's lists. The questions may use only these words
// (and, in name and age questions, Turkish first names and ages from 5 to 20). A station is cut into etaps (gruplar), each a
// handful of related words; the owner's site opens a station on its etaps (app/english/koy.js).
// An etap may have en: its English name, shown under its Turkish one on the etap path (koy.js). An etap that starts with a
// game (sayilar, harfler; renkler, sekiller, zit, yon, pusula in english-2) has oyunAdi: the game's name, shown in place of ad,
// with en (else ad) under it. A question etap (the cards and Konuşan Balonlar of a pattern, Renk sorma …) has tur: 'balon': a speech bubble.
// Each word: [English, Türkçe, kart?]. kart: { resim } the picture of its tanıtım kartı (assets/images/english/<resim>.webp,
// chosen on app/english/resimler/), or { kartlar: [{ en, tr, resim }] } when the card says something more than the word
// (the names and ages: the boy is Efe, 9; the girl is Ela, 10). An etap with hikaye: '<id>' is a story (hikayeler.js): no cards,
// its kapak is its round picture. The pictures chosen on the picture page are kept in the cloud
// under "english-1/<station id>/<English>": the English of a word must not change, or its pictures are lost.
(window.englishAdalari ||= []).push({
  id: 'english-1', ad: 'İlk Adımlar', simge: '👣', bolum: '1. Bölüm · First Steps',
  istasyonlar: [
    { id: 'selam', ad: 'Selamlaşma', simge: '👋', baslik: 'Greetings · Selamlaşma, tanışma, nezaket', gruplar: [
      { ad: 'Selamlaşma', en: 'Greetings', ikon: 'ikon/hello', kelimeler: [
        ['hello', 'merhaba', { resim: 'hello' }], ['hi', 'selam', { resim: 'hi' }], ['good morning', 'günaydın', { resim: 'good-morning' }],
        ['good afternoon', 'tünaydın, iyi öğleden sonralar', { resim: 'good-afternoon' }], ['good evening', 'iyi akşamlar', { resim: 'good-evening' }],
        ['good night', 'iyi geceler', { resim: 'good-night' }], ['Welcome!', 'Hoş geldin!', { resim: 'welcome' }]] },
      { ad: 'Vedalaşma', en: 'Saying Goodbye', ikon: 'ikon/goodbye', kelimeler: [
        ['goodbye', 'hoşça kal', { resim: 'goodbye' }],
        ['bye / bye-bye', 'hoşça kal / bay bay', { kartlar: [{ en: 'Bye-bye!', tr: 'Bay bay! Hoşça kal!', resim: 'bye-bye' }] }],
        ['see you', 'görüşürüz', { resim: 'see-you' }], ['see you later', 'sonra görüşürüz', { resim: 'see-you-later' }],
        ['see you soon', 'yakında görüşürüz', { resim: 'see-you-soon' }], ['see you tomorrow', 'yarın görüşürüz', { resim: 'see-you-tomorrow' }],
        ['take care', 'kendine iyi bak', { resim: 'take-care' }], ['Have a nice day!', 'İyi günler!', { resim: 'have-a-nice-day' }]] },
      { ad: 'Tanışma', en: 'Meeting', ikon: 'ikon/name', kelimeler: [
        ['name', 'isim, ad', { resim: 'name' }], ['what', 'ne', { resim: 'what' }],
        ['I', 'ben', { resim: 'i' }], ['you', 'sen', { resim: 'you' }],
        ['What’s your name?', 'Adın ne?', { kartlar: [{ en: 'What is your name?', tr: 'Adın ne?', resim: 'whats-your-name' }] }],
        ['My name is …', 'Benim adım …', { kartlar: [{ en: 'My name is Efe.', tr: 'Benim adım Efe.', resim: 'my-name-is-leo' },
          { en: 'My name is Ela.', tr: 'Benim adım Ela.', resim: 'my-name-is-maya' }] }],
        ['I am … / I’m …', 'Ben …', { kartlar: [{ en: 'I am Ela.', tr: 'Ben Ela.', resim: 'i-am-maya' }] }],
        ['meet', 'tanışmak', { resim: 'meet' }], ['Nice to meet you.', 'Tanıştığımıza memnun oldum.', { resim: 'nice-to-meet-you' }],
        ['Nice to meet you, too.', 'Ben de memnun oldum.', { resim: 'nice-to-meet-you-too' }]] },
      { ad: 'Hal hatır', en: 'How are you?', ikon: 'ikon/how', kelimeler: [
        ['how', 'nasıl', { resim: 'how' }], ['How are you?', 'Nasılsın?', { resim: 'how-are-you' }],
        ['I am fine, thank you.', 'İyiyim, teşekkür ederim.', { resim: 'i-am-fine-thank-you' }],
        ['I am good.', 'İyiyim.', { resim: 'i-am-good' }], ['I am great!', 'Harikayım!', { resim: 'i-am-great' }],
        ['I am okay.', 'Fena değilim, iyiyim.', { resim: 'i-am-okay' }], ['And you?', 'Ya sen?', { resim: 'and-you' }]] },
      { ad: 'Arkadaş ve yaş', en: 'Friends and Age', ikon: 'ikon/friend', kelimeler: [
        ['friend', 'arkadaş', { resim: 'friend' }], ['friends', 'arkadaşlar', { resim: 'friends' }],
        ['This is my friend …', 'Bu benim arkadaşım …', { kartlar: [{ en: 'This is my friend Efe.', tr: 'Bu benim arkadaşım Efe.', resim: 'this-is-my-friend-leo' }] }],
        ['How old are you?', 'Kaç yaşındasın?', { resim: 'how-old-are-you' }],
        ['I’m … years old.', '… yaşındayım.', { kartlar: [{ en: 'I’m 9 years old.', tr: '9 yaşındayım.', resim: 'im-9-years-old' }] }],
        ['yes', 'evet', { resim: 'yes' }], ['no', 'hayır', { resim: 'no' }]] },
      { ad: 'Nezaket', en: 'Being Polite', ikon: 'ikon/please', kelimeler: [
        ['please', 'lütfen', { resim: 'please' }], ['thank you', 'teşekkür ederim', { resim: 'thank-you' }], ['thanks', 'teşekkürler', { resim: 'thanks' }],
        ['Thank you very much!', 'Çok teşekkür ederim!', { resim: 'thank-you-very-much' }], ['you’re welcome', 'rica ederim', { resim: 'youre-welcome' }],
        ['sorry', 'pardon, özür dilerim', { resim: 'sorry' }], ['I am sorry.', 'Özür dilerim.', { resim: 'i-am-sorry' }], ['excuse me', 'affedersiniz', { resim: 'excuse-me' }]] },
      // a story etap: no new words and no cards; it plays the story of hikayeler.js (app/english/hikaye-sorusu.js)
      { ad: 'Okulda Bir Gün', en: 'A Day at School', hikaye: 'okul', ikon: 'ikon/okul', kapak: 'hikaye/okul-1', kelimeler: [] },
      { ad: 'Efe’nin Hafta Sonu Macerası', en: 'Efe’s Weekend Adventure', hikaye: 'gun', ikon: 'ikon/gun', kapak: 'hikaye/gun-1', kelimeler: [] },
      // a chat etap: Dinle → Seç → Cevabı Ver, a conversation with Zeynep (sohbetler.js, app/english/sohbet.js)
      { ad: 'Zeynep ile Sohbet', en: 'Chat with Zeynep', sohbet: 'zeynep', ikon: 'ikon/zeynep', kapak: 'hikaye/avatar-zeynep', kelimeler: [] }
    ] },
    // a number etap (sayilar): no cards; its numbers are played on the piano and in the frog game (app/english/sayilar.js)
    { id: 'sayilar', ad: 'Sayılar', simge: '🔢', baslik: 'Numbers · 1–20', gruplar: [
      { ad: '1 – 5', oyunAdi: 'Kurbağa Korosu', sayilar: [1, 2, 3, 4, 5], kelimeler: [] }, { ad: '6 – 10', oyunAdi: 'Kurbağa Korosu', sayilar: [6, 7, 8, 9, 10], kelimeler: [] },
      { ad: '11 – 15', oyunAdi: 'Kurbağa Korosu', sayilar: [11, 12, 13, 14, 15], kelimeler: [] }, { ad: '16 – 20', oyunAdi: 'Kurbağa Korosu', sayilar: [16, 17, 18, 19, 20], kelimeler: [] },
      { ad: 'Büyük Final: 1 – 20', oyunAdi: 'Kabarcık Yakalama', en: '1 – 20', sayilar: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], final: true, kelimeler: [] }] },
    // a letter etap (harfler): no cards and no words; its letters are played on a piano and with a slingshot (app/english/alfabe.js)
    { id: 'alfabe', ad: 'Alfabe', simge: '🔤', baslik: 'Alphabet · Harfler, harf sesleri, heceleme', gruplar: [
      { ad: 'A – E', oyunAdi: 'Harf Piyanosu', harfler: 'ABCDE', kelimeler: [] }, { ad: 'F – J', oyunAdi: 'Harf Piyanosu', harfler: 'FGHIJ', kelimeler: [] },
      { ad: 'K – O', oyunAdi: 'Harf Piyanosu', harfler: 'KLMNO', kelimeler: [] }, { ad: 'P – T', oyunAdi: 'Harf Piyanosu', harfler: 'PQRST', kelimeler: [] },
      { ad: 'U – Z', oyunAdi: 'Harf Piyanosu', harfler: 'UVWXYZ', kelimeler: [] },
      { ad: 'Final: A – Z', oyunAdi: 'Harf Avı', en: 'A – Z', harfler: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', final: true, kelimeler: [] }] },
    { id: 'duygular', ad: 'Duygular', simge: '😊', baslik: 'Feelings · Duygular ve fiziksel hisler', gruplar: [
      // maskot: true (the owner): its tanıtım is the mascot whose face changes with the etap's words (app/english/baykus.js:
      // the owl for Duygular, the panda for Fiziksel hisler; oyunAdi: its heading) in place of the cards, then its sinama (the
      // same room's questions, as Ada 3's Rakun Nasıl Biri?). Their Konuşan Balonlar questions are the etap after each (tur: 'balon',
      // the same words without pictures, so no cards come again: Duygu sorma, His sorma; the owner 13.12.2026, ingilizceoyunlar.md)
      { ad: 'Duygular', en: 'Feelings', kapak: 'baykus/neutral', maskot: true, oyunAdi: 'Baykuşun Duyguları', sinama: 'Baykuş Nasıl Hissediyor?', kelimeler: [
        ['happy', 'mutlu', { resim: 'happy' }], ['sad', 'üzgün', { resim: 'sad' }], ['angry', 'kızgın', { resim: 'angry' }],
        ['excited', 'heyecanlı', { resim: 'excited' }], ['bored', 'sıkılmış', { resim: 'bored' }],
        ['scared', 'korkmuş', { resim: 'scared' }], ['surprised', 'şaşırmış', { resim: 'surprised' }],
        ['worried', 'endişeli', { resim: 'worried' }], ['nervous', 'gergin', { resim: 'nervous' }]] },
      // baykus2: true, the same etap in the owner's new owl design pack (app/english/baykus2.js, the owner 13.12.2026), beside the
      // old one to compare the two (one will go); its sınama's first tries are saved apart ('english-1/duygular:baykus2-happy')
      { ad: 'Duygular', en: 'Feelings · new look', kapak: 'baykus2/neutral', maskot: true, baykus2: true, oyunAdi: 'Baykuşun Duyguları · yeni görünüm', sinama: 'Baykuş Nasıl Hissediyor?', kelimeler: [
        ['happy', 'mutlu'], ['sad', 'üzgün'], ['angry', 'kızgın'], ['excited', 'heyecanlı'], ['bored', 'sıkılmış'],
        ['scared', 'korkmuş'], ['surprised', 'şaşırmış'], ['worried', 'endişeli'], ['nervous', 'gergin']] },
      { ad: 'Duygu sorma', tur: 'balon', en: 'Asking About Feelings', ikon: 'ikon/happy', kelimeler: [
        ['happy', 'mutlu'], ['sad', 'üzgün'], ['angry', 'kızgın'], ['excited', 'heyecanlı'], ['bored', 'sıkılmış'],
        ['scared', 'korkmuş'], ['surprised', 'şaşırmış'], ['worried', 'endişeli'], ['nervous', 'gergin']] },
      { ad: 'Fiziksel hisler', en: 'My Body Feels', kapak: 'panda/neutral', maskot: true, oyunAdi: 'Pandanın Hisleri', sinama: 'Panda Nasıl Hissediyor?', kelimeler: [
        ['hungry', 'aç', { resim: 'hungry' }], ['full', 'tok', { resim: 'full' }], ['thirsty', 'susamış', { resim: 'thirsty' }], ['tired', 'yorgun', { resim: 'tired' }],
        ['sleepy', 'uykulu', { resim: 'sleepy' }], ['hot', 'sıcaklamış', { resim: 'hot' }],
        ['cold', 'üşümüş', { resim: 'cold' }], ['sick', 'hasta', { resim: 'sick' }]] },
      // panda2: true, the same etap in the owner's new design pack (app/english/panda2.js, the owner 13.12.2026), beside the old one
      // to compare the two (one will go); maskot: true keeps its words' Konuşan Balonlar questions in His sorma; its sınama's first
      // tries are saved apart ('english-1/duygular:panda2-hungry')
      { ad: 'Fiziksel hisler', en: 'My Body Feels · new look', kapak: 'panda2/neutral', maskot: true, panda2: true, oyunAdi: 'Pandanın Hisleri · yeni görünüm', sinama: 'Panda Nasıl Hissediyor?', kelimeler: [
        ['hungry', 'aç'], ['full', 'tok'], ['thirsty', 'susamış'], ['tired', 'yorgun'],
        ['sleepy', 'uykulu'], ['hot', 'sıcaklamış'], ['cold', 'üşümüş'], ['sick', 'hasta']] },
      { ad: 'His sorma', tur: 'balon', en: 'Asking How You Feel', ikon: 'ikon/hungry', kelimeler: [
        ['hungry', 'aç'], ['full', 'tok'], ['thirsty', 'susamış'], ['tired', 'yorgun'],
        ['sleepy', 'uykulu'], ['hot', 'sıcaklamış'], ['cold', 'üşümüş'], ['sick', 'hasta']] },
      { ad: 'Nasıl hissediyorsun?', en: 'How do you feel?', ikon: 'ikon/how-do-you-feel', kelimeler: [
        ['How do you feel?', 'Nasıl hissediyorsun?', { resim: 'how-do-you-feel' }], ['I feel …', '… hissediyorum.', { resim: 'i-feel' }],
        ['You are …', 'Sen …sın.', { resim: 'you-are' }], ['Are you …?', '… misin?', { resim: 'are-you' }], ['Yes, I am.', 'Evet, öyleyim.', { resim: 'yes-i-am' }],
        ['No, I am not.', 'Hayır, değilim.', { resim: 'no-i-am-not' }]] },
      { ad: 'Piknik Günü', en: 'Picnic Day', hikaye: 'piknik', ikon: 'ikon/piknik', kapak: 'hikaye/piknik-1', kelimeler: [] },
      { ad: 'Sunum Günü', en: 'Presentation Day', hikaye: 'sunum', ikon: 'ikon/sunum', kapak: 'hikaye/sunum-1', kelimeler: [] },
      { ad: 'Ela ile Sohbet', en: 'Chat with Ela', sohbet: 'ela', ikon: 'ikon/ela', kapak: 'hikaye/avatar-ela', kelimeler: [] }] },
    // the island's final (the owner: three etaps of twenty questions on the sentence patterns of Selamlaşma and Duygular; it
    // opens once the other four stations are done, sonra): an etap with tren: <n> plays sefer n of tren.js (app/english/final-tren.js);
    // vagonlar: the two words on the wagons of its picture on the etap path (app/english/etap-ikonlari.js)
    // ikon (a story, a chat, a question etap, a word etap with Konuşan Balonlar questions): its cut-out picture (no background, assets/images/english/ikon/) for that path
    { id: 'final', ad: 'Final Treni', simge: '🚂', baslik: 'Final · Cümle Treni', sonra: ['selam', 'sayilar', 'alfabe', 'duygular'], gruplar: [
      { ad: 'Birinci Sefer', en: 'First Trip', tren: 1, vagonlar: ['Hello', 'Happy'], kapak: 'final/gorevli', kelimeler: [] },
      { ad: 'İkinci Sefer', en: 'Second Trip', tren: 2, vagonlar: ['Bye', 'Sad'], kapak: 'final/gorevli', kelimeler: [] },
      { ad: 'Üçüncü Sefer', en: 'Third Trip', tren: 3, vagonlar: ['Hi', 'Tired'], kapak: 'final/gorevli', kelimeler: [] }] },
    // Test (the owner): the mini-games that were played between the Selamlaşma etaps (app/english/macera-*.js), one etap each
    // (macera: n, englishMacera.bolumler[n]); every etap is open (serbest) and nothing waits for them
    { id: 'test', ad: 'Test', simge: '🧪', baslik: 'Test · Deneme oyunları', serbest: true, gruplar: [
      { ad: 'Tarçın’ın Günaydın Sokağı', macera: 0, kelimeler: [] },
      { ad: 'Su Samurunun Veda İskelesi', macera: 1, kelimeler: [] },
      { ad: 'Köstebeğin Tanışma Tünelleri', macera: 2, kelimeler: [] },
      { ad: 'Kaplumbağanın Mercan Telsizi', macera: 3, kelimeler: [] },
      { ad: 'Sincabın Ağaç Ev Şenliği', macera: 4, kelimeler: [] },
      { ad: 'Tarçın’ın Piknik Sofrası', macera: 5, kelimeler: [] },
      { ad: 'Okul Günümün Fotoğraf Şeridi', macera: 6, kelimeler: [] },
      { ad: 'Efe’nin Hafta Sonu Albümü', macera: 7, kelimeler: [] }] }
  ]
});
