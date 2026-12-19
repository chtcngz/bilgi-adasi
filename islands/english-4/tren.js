// English, Ada 4: the trains of its etaps (app/english/final-tren.js; see app/islands/english-3/tren.js for the fields).
// selam: true: no greeting questions; the conductor only says the time's greeting at the start.
// The extra word (yanlis) is a word of the STATION whenever one can be plainly wrong (the owner, 15.12.2026: the child must tell the
// station's words apart: head ↔ stomach, back ↔ chest); another word (He/Her, a colour far from the right one) only where no station
// word is plainly wrong. A tip 'resim' question shows a balon sorusu's picture (soru/…) and nothing else: no asker's line and no Turkish,
// so its extra word is one the picture alone rules out (another part of the body than the one shown, a boy or a girl, a cat), never
// one that depends on who is speaking about whom, never one that looks close in a picture (red for pink cheeks). A tip 'diyalog'
// question says the asker's line aloud: its extra word is the one the line rules out (the asker says "back", the answer is not "chest").
// Progress: a question's first tries are saved against 'english-4/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-4'] = {
  // Yüz, the last etap: Yüz Treni (the owner, 14.12.2026). The eight pictures of İyelik Cümleleri's Konuşan Balonlar, then two questions on the portraits (Nehir, Efe; the owner 15.12.2026: Nehir, not Emir, so it is not Boya Günü's 5th kare again)
  yuz: { ad: 'Yüz Treni', selam: true, sorular: [
    { tip: 'resim', resim: 'soru/my-eyes-brown-efe-zeynep', cevaplayan: 'efe', en: 'My eyes are brown.', tr: 'Gözlerim kahverengi.', yanlis: 'blue' },
    { tip: 'resim', resim: 'soru/your-cheeks-pink-zeynep-ela', cevaplayan: 'zeynep', en: 'Your cheeks are pink!', tr: 'Yanakların pembe!', yanlis: 'ears' },
    { tip: 'resim', resim: 'soru/his-ears-red-nehir-zeynep', cevaplayan: 'nehir', en: 'His ears are red.', tr: 'Onun kulakları kırmızı.', yanlis: 'Her' },
    { tip: 'resim', resim: 'soru/her-mouth-dirty-efe-anne', cevaplayan: 'efe', en: 'Her mouth is dirty.', tr: 'Onun ağzı kirli.', yanlis: 'clean' },
    { tip: 'resim', resim: 'soru/our-teeth-clean-ela-baba', cevaplayan: 'ela', en: 'Our teeth are clean.', tr: 'Dişlerimiz temiz.', yanlis: 'dirty' },
    { tip: 'resim', resim: 'soru/their-eyebrows-up-zeynep-ela', cevaplayan: 'zeynep', en: 'Their eyebrows are up.', tr: 'Onların kaşları yukarıda.', yanlis: 'down' },
    { tip: 'resim', resim: 'soru/its-face-happy-efe-ela', cevaplayan: 'efe', en: 'Its face is happy.', tr: 'Onun yüzü mutlu.', yanlis: 'His' },
    { tip: 'resim', resim: 'soru/your-nose-green-ela-efe', cevaplayan: 'ela', en: 'Your nose is green!', tr: 'Burnun yeşil!', yanlis: 'ears' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Are her eyes brown?', kart: 'aile/nehir', en: 'No, they are not. Her eyes are blue.', tr: 'Hayır, değil. Onun gözleri mavi.', yanlis: 'His' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Are your eyes blue?', kart: 'aile/efe', en: 'No, they are not. My eyes are brown.', tr: 'Hayır, değil. Benim gözlerim kahverengi.', yanlis: 'Your' }
  ] },
  // Baş ve Gövde, the last etap: Baş ve Gövde Treni (the owner, 15.12.2026). No new picture: four balon pictures with new sentences
  // (at most half), four dialogues on the Aile Ağacı portraits; every word of the station
  govde: { ad: 'Baş ve Gövde Treni', selam: true, sorular: [
    { tip: 'resim', resim: 'soru/he-is-my-uncle-efe-zeynep', cevaplayan: 'efe', en: 'His shoulders are strong.', tr: 'Onun omuzları güçlü.', yanlis: 'Her' },
    { tip: 'resim', resim: 'soru/its-neck-white-efe-selin', cevaplayan: 'efe', en: 'Its back is white.', tr: 'Onun sırtı beyaz.', yanlis: 'shoulders' },
    { tip: 'resim', resim: 'soru/my-head-hot-emir-baba', cevaplayan: 'emir', en: 'I am sick. My head is hot.', tr: 'Hastayım. Başım sıcak.', yanlis: 'stomach' },
    { tip: 'resim', resim: 'soru/his-back-dirty-ela-zeynep', cevaplayan: 'ela', en: 'His body is dirty.', tr: 'Onun vücudu kirli.', yanlis: 'Her' },
    { tip: 'diyalog', soran: 'selin', cevaplayan: 'dede', soru: 'Is your back tired?', kart: 'aile/dede', en: 'Yes, it is. My back is old!', tr: 'Evet, öyle. Sırtım yaşlı!', yanlis: 'chest' },
    { tip: 'diyalog', soran: 'anne', cevaplayan: 'nehir', soru: 'Is your neck cold?', kart: 'aile/nehir', en: 'Yes, it is. My neck is cold.', tr: 'Evet, öyle. Boynum üşüdü.', yanlis: 'head' },
    { tip: 'diyalog', soran: 'nehir', cevaplayan: 'emir', soru: 'Is your chest big?', kart: 'aile/emir', en: 'Yes, it is. My chest is big!', tr: 'Evet, öyle. Göğsüm geniş!', yanlis: 'back' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Are you hungry?', kart: 'aile/efe', en: 'Yes, I am. My stomach is not full.', tr: 'Evet, açım. Midem tok değil.', yanlis: 'head' }
  ] },
  // Kollar ve Bacaklar, the last etap: Kollar ve Bacaklar Treni (the owner, 17.12.2026: the owner's eight questions). ekran: 'istasyon':
  // the first train on the new screen (app/english/istasyon-tren.js); the other trains keep final-tren.js until the owner says so.
  // Four balon pictures with new sentences (at most half), four dialogues on the Aile Ağacı portraits. The 3rd: Nehir shows her
  // blue fingers to Efe, so Efe says it about her ("She has …"). The 4th (the owner, 17.12.2026): knees, so the word has its 3 sentences.
  kollar: { ad: 'Kollar ve Bacaklar Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'soru/are-my-elbows-red-selin-hala', cevaplayan: 'selin', en: 'My elbows are red.', tr: 'Dirseklerim kırmızı.', yanlis: 'knees' },
    { tip: 'resim', resim: 'soru/are-his-hands-dirty-zeynep-baba', cevaplayan: 'zeynep', en: 'His hands are dirty.', tr: 'Onun elleri kirli.', yanlis: 'feet' },
    { tip: 'resim', resim: 'soru/my-fingers-are-blue-nehir-efe', cevaplayan: 'efe', en: 'She has blue fingers.', tr: 'Onun mavi parmakları var.', yanlis: 'toes' },
    { tip: 'resim', resim: 'soru/our-knees-are-dirty-efe-anne', cevaplayan: 'efe', en: 'Our knees are not clean.', tr: 'Dizlerimiz temiz değil.', yanlis: 'elbows' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'amca', soru: 'Are your arms strong?', kart: 'aile/amca', en: 'Yes, they are. My arms are strong!', tr: 'Evet, öyle. Kollarım güçlü!', yanlis: 'legs' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Are her legs long?', kart: 'aile/nehir', en: 'No, they are not. Her legs are short.', tr: 'Hayır, değil. Onun bacakları kısa.', yanlis: 'arms' },
    { tip: 'diyalog', soran: 'hala', cevaplayan: 'selin', soru: 'Are your feet tired?', kart: 'aile/selin', en: 'Yes, they are. My feet are tired.', tr: 'Evet, öyle. Ayaklarım yorgun.', yanlis: 'hands' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'anne', soru: 'Are her toes big?', kart: 'aile/defne', en: 'No, they are not. She has small toes.', tr: 'Hayır, değil. Onun küçük ayak parmakları var.', yanlis: 'fingers' }
  ] },
  // Hareket Et!, the last etap: Hareket Treni (the owner, 18.12.2026). Five picture questions (one action each; the owner's pictures of 18.12.2026,
  // assets/images/english/tren/, WebP at the owner's size) and three dialogues (the clerk
  // says the line, the child builds the answer; no answerer shown). The extra word is an etap word that the picture or the line rules out.
  hareket: { ad: 'Hareket Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'tren/touch-your-toes', en: 'Touch your toes.', tr: 'Ayak parmaklarına dokun.', yanlis: 'ears' },
    { tip: 'resim', resim: 'tren/raise-your-legs', en: 'Raise your legs.', tr: 'Bacaklarını kaldır.', yanlis: 'arms' },
    { tip: 'resim', resim: 'tren/close-your-hands', en: 'Close your hands.', tr: 'Ellerini kapat.', yanlis: 'eyes' },
    { tip: 'resim', resim: 'tren/clap-her-hands', en: 'Clap your hands.', tr: 'Ellerini çırp.', yanlis: 'legs' },
    { tip: 'resim', resim: 'tren/open-your-arms', en: 'Open your arms.', tr: 'Kollarını aç.', yanlis: 'her' },
    { tip: 'diyalog', soru: 'My legs are cold!', en: 'Move your legs!', tr: 'Bacaklarını oynat!', yanlis: 'arms' },
    { tip: 'diyalog', soru: 'Is your head hot?', en: 'Touch my head!', tr: 'Başıma dokun!', yanlis: 'nose' },
    { tip: 'diyalog', soru: 'My feet are cold!', en: 'Move your feet!', tr: 'Ayaklarını oynat!', yanlis: 'hands' }
  ] }
};
