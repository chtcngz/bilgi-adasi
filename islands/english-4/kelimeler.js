// English, Ada 4: Vücut (Body), the 4. bölüm of the English for Kids topic map. The words of its stations are in kelimeler.js;
// questions are written only when the owner asks. Yüz (the station of the face) has five etaps: 1. Yüz Bölümleri, played as Efe'nin Aynası
// (app/english/yuz.js, yuz: true, the owner's design pack of 14.12.2026: Efe in a wooden mirror, animated from the owner's GIFs; tanıtım
// (the seven buttons), then sınama (seven questions) in the same mirror); 2. İyelik Cümleleri (seven tanıtım kartları, one possessive
// each, then their Konuşan Balonlar questions, sorular.js); 3. Boya Günü (Hikâyeyi Tamamla, hikayeler.js); 4. Ela ile Sohbet (Canlı Sohbet, sohbetler.js); 5. Yüz Treni (tren.js). Baş ve Gövde has five etaps: Efe ile Vücut Isıtma (app/english/govde.js, govde: true: Efe in the
// school gym, moved from the owner's GIFs; tanıtım (seven buttons), then 6 questions: the word is said with Efe's move, the child picks its button; body is not asked), then Baş ve Gövde Sorma (Konuşan Balonlar, 8 questions, sorular.js), then the story Emir ile Isınma (hikayeler.js), then the chat Zeynep ile Sohbet (sohbetler.js), then Baş ve Gövde Treni (tren.js).
// Kollar ve Bacaklar has five etaps: Ela ile Sabah Esnemesi (app/english/kol.js, kol: true: Ela in her bedroom, moved from the owner's
// GIFs, a pink shield on the part; tanıtım (eight buttons), then 8 questions: the word is said with Ela's move, the child picks its button), then Kollar ve Bacaklar Sorma (Konuşan Balonlar, 9 questions, sorular.js), then the story Halayla Kumsalda (hikayeler.js), then the chat Halayla Sohbet (sohbetler.js), then Kollar ve Bacaklar Treni (tren.js).
// Hareket Et! (six verbs, the owner 15.12.2026) has two etaps so far: Zeynep ile Parkta Oyun (app/english/eylem.js, eylem: true: Zeynep in
// a park, moved from the owner's GIFs, each move with its own fine yellow and turquoise effect; tanıtım (six buttons), then 6 questions:
// the word is said with Zeynep's move, the child picks its button), then Hareketleri Sorma (six tanıtım kartları, the commands). The Kural İstasyonu
// has two etaps so far: Kimin Şapkası? (app/english/iyelik.js, iyelik: true), the possessives on a night stage, and Renkli Şapkalar
// (iyelik: 2), 's on the same stage.
(window.englishAdalari ||= []).push({
  id: 'english-4', ad: 'Vücut', simge: '🧍', bolum: '4. Bölüm · Body',
  istasyonlar: [
    { id: 'yuz', ad: 'Yüz', simge: '🪞', baslik: 'Face · Yüz bölümleri', gruplar: [
      // Efe'nin Aynası is this etap's tanıtım and sınama (yuz: true); the word "face" is the mirror's tag, not a card
      { ad: 'Yüz Bölümleri', oyunAdi: 'Efe’nin Aynası', en: 'Face', yuz: true, kelimeler: [
        ['eyes', 'gözler'], ['ears', 'kulaklar'], ['nose', 'burun'], ['mouth', 'ağız'], ['eyebrows', 'kaşlar'], ['cheeks', 'yanaklar'], ['teeth', 'dişler'], ['face', 'yüz']] },
      // İyelik cümleleri (the owner, 14.12.2026): the possessives are first met as patterns here, one sentence each, about the face; the rule
      // itself is taught later, in Ada 4's Kural İstasyonu. The cards' pictures are the owner's (15.12.2026, 1024 × 683 webp, Efe, Ela and Zeynep). Its eight Konuşan Balonlar questions (sorular.js, each with etap: its card word) follow the cards in this same etap (the owner, 14.12.2026: not an etap of their own).
      { ad: 'İyelik Cümleleri', en: 'My, Your, His, Her …', kelimeler: [
        ['my', 'benim', { kartlar: [{ en: 'This is my nose.', tr: 'Bu benim burnum.', resim: 'this-is-my-nose' }] }],
        ['your', 'senin', { kartlar: [{ en: 'Is this your mouth?', tr: 'Bu senin ağzın mı?', resim: 'is-this-your-mouth' }] }],
        ['his', 'onun (erkek)', { kartlar: [{ en: 'His eyes are brown.', tr: 'Onun gözleri kahverengi.', resim: 'his-eyes-are-brown' }] }],
        ['her', 'onun (kız)', { kartlar: [{ en: 'Her nose is small.', tr: 'Onun burnu küçük.', resim: 'her-nose-is-small' }] }],
        ['our', 'bizim', { kartlar: [{ en: 'Our ears are small.', tr: 'Bizim kulaklarımız küçük.', resim: 'our-ears-are-small' }] }],
        ['their', 'onların', { kartlar: [{ en: 'Are their eyes blue?', tr: 'Onların gözleri mavi mi?', resim: 'are-their-eyes-blue' }] }],
        ['its', 'onun (hayvan, nesne)', { kartlar: [{ en: 'Its face is happy.', tr: 'Onun yüzü mutlu.', resim: 'its-face-is-happy' }] }]] },
      // the owner's story (hikayeler.js): Efe, Ela and Zeynep paint their faces; every possessive is used once in a sentence
      { ad: 'Boya Günü', en: 'Painting Day', hikaye: 'boya', kapak: 'hikaye/boya-2', kelimeler: [] },
      // a chat etap: Canlı Sohbet (sohbetler.js); Ela asks Efe about the faces of Emir, Defne, Nehir, Pamuk and himself (the owner, 14.12.2026)
      { ad: 'Ela ile Sohbet', en: 'Faces', sohbet: 'yuz', ikon: 'ikon/ela', kapak: 'hikaye/avatar-ela', kelimeler: [] },
      // a train etap: Yüz Treni (tren.js): the eight pictures of İyelik Cümleleri's Konuşan Balonlar and two questions on the portraits
      { ad: 'Yüz Treni', en: 'Face Train', tren: 'yuz', vagonlar: ['His', 'Eyes'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    // Baş ve Gövde (the owner, 14.12.2026: these seven words; tummy is not used)
    { id: 'govde', ad: 'Baş ve Gövde', simge: '🧍', baslik: 'Head and Body · Baş ve gövde', gruplar: [
      // Efe ile Vücut Isıtma is this etap's tanıtım and sınama (govde: true)
      { ad: 'Baş ve Gövde', oyunAdi: 'Efe ile Vücut Isıtma', en: 'Head and Body', govde: true, kelimeler: [
        ['head', 'baş'], ['neck', 'boyun'], ['shoulders', 'omuzlar'], ['chest', 'göğüs'], ['stomach', 'karın'], ['back', 'sırt'], ['body', 'vücut']] },
      // its Konuşan Balonlar questions (sorular.js, stop govde): the same words without pictures, so no cards come again (as Ada 1's His sorma)
      { ad: 'Baş ve Gövde Sorma', tur: 'balon', en: 'Asking About the Body', kapak: 'soru/what-is-this-head-selin-dede', kelimeler: [
        ['head', 'baş'], ['neck', 'boyun'], ['shoulders', 'omuzlar'], ['chest', 'göğüs'], ['stomach', 'karın'], ['back', 'sırt'], ['body', 'vücut']] },
      // the owner's story (hikayeler.js, 15.12.2026): Emir warms Efe, Ela and Zeynep up in the school gym; all seven words
      { ad: 'Emir ile Isınma', en: 'Warm-Up with Emir', hikaye: 'isinma', kapak: 'hikaye/isinma-1', kelimeler: [] },
      // a chat etap: Canlı Sohbet (sohbetler.js); Zeynep calls Efe after the warm-up (the owner, 15.12.2026)
      { ad: 'Zeynep ile Sohbet', en: 'Body', sohbet: 'govde', ikon: 'ikon/zeynep', kapak: 'hikaye/avatar-zeynep', kelimeler: [] },
      // a train etap: Baş ve Gövde Treni (tren.js): four balon pictures with new sentences, four dialogues on the family portraits
      { ad: 'Baş ve Gövde Treni', en: 'Body Train', tren: 'govde', vagonlar: ['Its', 'Back'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    // Kollar ve Bacaklar (the owner, 15.12.2026: these eight words, the pairs arms ↔ legs, elbows ↔ knees, hands ↔ feet, fingers ↔ toes)
    { id: 'kollar', ad: 'Kollar ve Bacaklar', simge: '💪', baslik: 'Arms and Legs · Kollar ve bacaklar', gruplar: [
      // Ela ile Sabah Esnemesi is this etap's tanıtım and sınama (kol: true; the owner: one game, all eight words, 8 questions)
      { ad: 'Kollar ve Bacaklar', oyunAdi: 'Ela ile Sabah Esnemesi', en: 'Arms and Legs', kol: true, kelimeler: [
        ['arms', 'kollar'], ['elbows', 'dirsekler'], ['hands', 'eller'], ['fingers', 'parmaklar'],
        ['legs', 'bacaklar'], ['knees', 'dizler'], ['feet', 'ayaklar'], ['toes', 'ayak parmakları']] },
      // its Konuşan Balonlar questions (sorular.js, stop kollar): the same words without pictures, so no cards come again (as Baş ve Gövde Sorma)
      { ad: 'Kollar ve Bacaklar Sorma', tur: 'balon', en: 'Asking About Arms and Legs', kapak: 'soru/he-has-strong-arms-efe-zeynep', kelimeler: [
        ['arms', 'kollar'], ['elbows', 'dirsekler'], ['hands', 'eller'], ['fingers', 'parmaklar'],
        ['legs', 'bacaklar'], ['knees', 'dizler'], ['feet', 'ayaklar'], ['toes', 'ayak parmakları']] },
      // the owner's story (hikayeler.js, 15.12.2026): a day at the beach with Hala; the station's eight words, one a kare
      { ad: 'Halayla Kumsalda', en: 'A Day at the Beach', hikaye: 'kumsal', kapak: 'hikaye/kumsal-1', kelimeler: [] },
      // a chat etap: Canlı Sohbet (sohbetler.js); Hala calls Efe in the evening (the owner, 18.12.2026), before the train as in the other stations
      { ad: 'Halayla Sohbet', en: 'Arms and Legs', sohbet: 'kollar', ikon: 'ikon/hala', kapak: 'hikaye/avatar-hala', kelimeler: [] },
      // the station's last etap: its train, the first on the new İstasyon Treni screen (the owner, 17.12.2026; tren.js kollar)
      { ad: 'Kollar ve Bacaklar Treni', en: 'Arms and Legs Train', tren: 'kollar', vagonlar: ['My', 'Arms'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    // Hareket Et! (the owner, 15.12.2026: six verbs; their sentences and patterns are the owner's to set)
    { id: 'hareket', ad: 'Hareket Et!', simge: '🤸', baslik: 'Body Moves · Hareket et', gruplar: [
      // Zeynep ile Parkta Oyun is this etap's tanıtım and sınama (eylem: true; the owner: all six words, 6 questions)
      { ad: 'Hareket Et!', oyunAdi: 'Zeynep ile Parkta Oyun', en: 'Body Moves', eylem: true, kelimeler: [
        ['touch', 'dokun'], ['move', 'hareket ettir'], ['clap', 'alkışla, çırp'], ['raise', 'kaldır'], ['open', 'aç'], ['close', 'kapat']] },
      // 2. Hareketleri Sorma (the owner, 18.12.2026; plan: ISTASYON-PLANI.md): the verbs are first met in sentences here, as
      // commands (emir + vücut), one tanıtım kartı each; tur: 'balon', so the six verbs' balon questions are this etap's, not etap 1's; the owner's pictures (1024 × 683 webp, Efe, Ela and Zeynep: one says the
      // command, the other does it). Its Konuşan Balonlar questions (sorular.js, stop hareket) follow in this same etap.
      { ad: 'Hareketleri Sorma', tur: 'balon', en: 'Touch, Move, Clap …', kelimeler: [
        ['touch', 'dokun', { kartlar: [{ en: 'Touch your nose.', tr: 'Burnuna dokun.', resim: 'touch-your-nose' }] }],
        ['move', 'hareket ettir', { kartlar: [{ en: 'Move your fingers.', tr: 'Parmaklarını oynat.', resim: 'move-your-fingers' }] }],
        ['clap', 'alkışla, çırp', { kartlar: [{ en: 'Clap your hands.', tr: 'Ellerini çırp.', resim: 'clap-your-hands' }] }],
        ['raise', 'kaldır', { kartlar: [{ en: 'Raise your hands.', tr: 'Ellerini kaldır.', resim: 'raise-your-hands' }] }],
        ['open', 'aç', { kartlar: [{ en: 'Open your eyes.', tr: 'Gözlerini aç.', resim: 'open-your-eyes' }] }],
        ['close', 'kapat', { kartlar: [{ en: 'Close your eyes.', tr: 'Gözlerini kapat.', resim: 'close-your-eyes' }] }]] },
      // 3. Defne’nin İlk Alkışı (the owner’s story, 18.12.2026; hikayeler.js alkis)
      { ad: 'Defne’nin İlk Alkışı', en: 'Defne Claps', hikaye: 'alkis', kapak: 'hikaye/alkis-1', kelimeler: [] },
      // 4. Selin’le Sohbet (the owner, 18.12.2026; sohbetler.js hareket): Selin phones Efe in the evening
      { ad: 'Selin’le Sohbet', en: 'Good Night, Selin', sohbet: 'hareket', kapak: 'hikaye/avatar-selin', kelimeler: [] },
      // 5. the station's last etap: its train on the İstasyon Treni screen (tren.js hareket; picture questions' pictures to come)
      { ad: 'Hareket Treni', en: 'Body Moves Train', tren: 'hareket', vagonlar: ['Touch', 'Toes'], kapak: 'final/gorevli', kelimeler: [] }
    ] },
    // Kural İstasyonu (ENGLISH-KALIP-PLANI.md; ISTASYON-PLANI.md, 5. İstasyon, the owner 19.12.2026): the island's last station. Its
    // first etap: the possessives, Kimin Şapkası? (app/english/iyelik.js, iyelik: true): a light slides from Efe to whose cap it is
    // (my, your, his, her, its, our, your, their), the owner touches their cap; then 8 questions on the same stage. Its words are the
    // ones İyelik Cümleleri (Yüz) taught as patterns: their Konuşan Balonlar questions stay there (koy.js, sorulari).
    { id: 'kural', ad: 'Kural İstasyonu', simge: '📐', baslik: 'Grammar · İyelikler', gruplar: [
      { ad: 'İyelikler', oyunAdi: 'Kimin Şapkası?', en: 'Whose Hat?', iyelik: true, kelimeler: [
        ['my', 'benim'], ['your', 'senin, sizin'], ['his', 'onun (erkek)'], ['her', 'onun (kız, kadın)'], ['its', 'onun (hayvan, eşya)'],
        ['our', 'bizim'], ['their', 'onların']] },
      // second etap: 's, Renkli Şapkalar (iyelik: 2, the owner 19.12.2026): Efe, Ela, Zeynep, Selin and Eren in one row, each cap its
      // own colour (Ada 2's); "Ela's pink hat"; then 5 questions ("Pink hat" → Ela's)
      { ad: "İyelik 's", oyunAdi: 'Renkli Şapkalar', en: "Whose Hat Is It?", iyelik: 2, kelimeler: [
        ["'s", '-ın, -in, -un, -ün (sahiplik: Ela’s hat, Ela’nın şapkası)']] },
      // third etap: İyelik Treni (the owner, 19.12.2026), on the İstasyon Treni screen: tren.js kural
      { ad: 'İyelik Treni', en: 'Possessives Train', tren: 'kural', vagonlar: ['Her', 'Hat'], kapak: 'final/gorevli', kelimeler: [] }
    ] }
  ]
});
