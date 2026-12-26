// English, Ada 3 (İnsan): the words of every station, by the owner's lists (see app/islands/english-1/kelimeler.js for the
// fields). The 3. bölüm of the topic map: Aile, Dış Görünüş, Kişilik, Kıyafetler (Vücut and Sağlık went to an island of their
// own, the 4. bölüm). British spelling (trousers), and no short forms (He is not, never isn't): the owner, 10.12.2026.
// Most cards have no pictures yet: the owner picks them on app/english/resimler/ (a card without a picture is not shown). The
// game shows a station's etaps up to the first one that cannot be played yet (koy.js etaplar): so far Aile's two Aile Ağacı
// etaps and its Tanıtma ve Sorma cards, Dış Görünüş's Görünüş Betimleme cards; a station with none stays "Yakında".
// The example cards of the owner's list (He has brown eyes. She has curly hair. She is very kind. I am wearing a t-shirt.
// It is a hat.) come in as kartlar with their pictures. The story, chat and train etaps and the Final Treni station are
// added as the owner writes them. ENGLISH-KALIP-PLANI.md: where each pattern is taught.
(window.englishAdalari ||= []).push({
  id: 'english-3', ad: 'İnsan', simge: '👨‍👩‍👧', bolum: '3. Bölüm · People',
  istasyonlar: [
    { id: 'aile', ad: 'Aile', simge: '👨‍👩‍👧', baslik: 'Family · Çekirdek aile, akrabalar, tanıtma', gruplar: [
      // Aile Ağacı (app/english/aile-agaci.js) is these two etaps' tanıtım (the owner: etap 1 is called Family · Aile, not Çekirdek
      // Aile, so the child gets used to family; etap 2 Relatives · Akrabalar; their cards have no English line): the cards turn over on Efe's family tree (agac: 1 the
      // nuclear family, agac: 2 the two-sided tree with the relatives); the people and their portraits are in aile-agaci.js
      // After the tree, Kim O? (app/english/kapi.js, the owner 11.12.2026): the family rings at Efe's door, the child picks the one heard
      { ad: 'Çekirdek Aile', oyunAdi: 'Family · Aile', en: '', agac: 1, kelimeler: [
        ['family', 'aile'], ['mother', 'anne'], ['father', 'baba'], ['sister', 'kız kardeş'], ['brother', 'erkek kardeş'], ['baby', 'bebek']] },
      { ad: 'Akrabalar', oyunAdi: 'Relatives · Akrabalar', en: '', agac: 2, kelimeler: [
        ['grandmother', 'büyükanne'], ['grandfather', 'büyükbaba'], ['aunt', 'teyze, hala'], ['uncle', 'amca, dayı'], ['cousin', 'kuzen']] },
      // he and she start here (Ada 1's This is my friend … grows into them); his and her come later (Okul Eşyaları).
      // baby and cousin show no he/she: their pictures must make it clear, or they stay out of the he/she questions.
      { ad: 'Tanıtma ve Sorma', tur: 'balon', en: 'Who Is She?', kelimeler: [
        // the owner's pictures: he and she are said about someone else (Ela points at Efe, Efe at Ela), never about oneself
        ['he', 'o (erkek)', { resim: 'he' }], ['she', 'o (kız, kadın)', { resim: 'she' }], ['who', 'kim', { resim: 'who' }],
        ['Who is he?', 'O kim?', { resim: 'who-is-he' }],
        ['He is my …', 'O benim …', { kartlar: [{ en: 'He is my brother.', tr: 'O benim erkek kardeşim.', resim: 'he-is-my-brother' }] }],
        ['Who is she?', 'O kim?', { resim: 'who-is-she' }],
        ['She is my …', 'O benim …', { kartlar: [{ en: 'She is my sister.', tr: 'O benim kız kardeşim.', resim: 'she-is-my-sister' }] }],
        ['This is my …', 'Bu benim …', { kartlar: [{ en: 'This is my friend.', tr: 'Bu benim arkadaşım.', resim: 'this-is-my-friend-zeynep' }] }]]  },
      // the owner's story (hikayeler.js): Efe's friends come over, meet his mother and look at the family album
      { ad: 'Aile Albümü', en: 'The Family Album', hikaye: 'album', kapak: 'hikaye/album-1', kelimeler: [] },
      // a chat etap: Canlı Sohbet (sohbetler.js); Ela meets Efe's father, his aunt and baby Defne
      { ad: 'Efe’nin Ailesi', en: 'Meet My Family', sohbet: 'aile', ikon: 'ikon/efe', kapak: 'hikaye/avatar-efe', kelimeler: [] },
      // Aile Treni (tren.js, app/english/final-tren.js): no cards, it starts at once
      { ad: 'Aile Treni', en: 'Family Train', tren: 'aile', vagonlar: ['He', 'She'], kapak: 'final/gorevli', kelimeler: [] }] },
    { id: 'gorunus', ad: 'Dış Görünüş', simge: '🧑‍🦱', baslik: 'Appearance · Boy, yaş, saç ve göz', gruplar: [
      // short (Ada 2: long–short) and old (Ada 2: eski) get their meanings for people here: tall–short, young–old
      // Sihirli Değnek Atölyesi (app/english/degnek.js, the owner 11.12.2026) is its tanıtım and its game: the words come in pairs of
      // opposites, in this order (tall–short, young–old, fat–slim, strong–weak); the wizard's wand turns the bear into each look
      { ad: 'Boy, Yaş ve Genel Görünüş', oyunAdi: 'Sihirli Değnek Atölyesi', en: 'Height, Age and Looks', degnek: true, kelimeler: [
        ['tall', 'uzun boylu'], ['short', 'kısa boylu'], ['young', 'genç'], ['old', 'yaşlı'],
        ['fat', 'şişman'], ['slim', 'zayıf, ince'], ['strong', 'güçlü'], ['weak', 'güçsüz']] },
      // Babaannenin Oyuncak Atölyesi (app/english/bebek.js, the owner 11.12.2026) is its tanıtım and its game: babaanne sews eyes,
      // hair and glasses on a blank rag doll; its eleven patterns join these words with Ada 2's colours (blue eyes, curly hair …)
      { ad: 'Saç ve Göz', oyunAdi: 'Babaannenin Oyuncak Atölyesi', en: 'Hair and Eyes', bebek: true, kelimeler: [
        ['hair', 'saç'], ['eyes', 'gözler'], ['curly', 'kıvırcık'], ['straight', 'düz'], ['blonde', 'sarışın'], ['glasses', 'gözlük']] },
      // is with tall, young …; has with hair, eyes, glasses (only has: no has got, no have, which comes in Ada 4 with I have).
      // One adjective in a sentence (long hair, curly hair; never long curly hair). The colours and long/short come from Ada 2.
      // Is he …? and its short answers are Ada 1's Are you …? and Ada 2's Is it …? with he and she.
      { ad: 'Görünüş Betimleme', tur: 'balon', en: 'Describing People', kelimeler: [
        // the owner's pictures (11.12.2026): one child points at someone and says the card's sentence
        ['He is …', 'O …', { kartlar: [{ en: 'He is tall.', tr: 'O uzun boylu.', resim: 'he-is-tall' }] }],
        ['She is …', 'O …', { kartlar: [{ en: 'She is young.', tr: 'O genç.', resim: 'she-is-young' }] }],
        ['has', 'sahip (… var)', { resim: 'has' }],
        ['He has …', 'Onun … var.', { kartlar: [{ en: 'He has brown eyes.', tr: 'Onun kahverengi gözleri var.', resim: 'he-has-brown-eyes' }] }],
        ['She has …', 'Onun … var.', { kartlar: [{ en: 'She has curly hair.', tr: 'Onun kıvırcık saçları var.', resim: 'she-has-curly-hair' }] }],
        ['Is he …?', 'O … mı?', { kartlar: [{ en: 'Is he old?', tr: 'O yaşlı mı?', resim: 'is-he-old' }] }],
        ['Is she …?', 'O … mı?', { kartlar: [{ en: 'Is she blonde?', tr: 'O sarışın mı?', resim: 'is-she-blonde' }] }],
        ['Yes, he is.', 'Evet, öyle.', { resim: 'yes-he-is' }], ['No, he is not.', 'Hayır, değil.', { resim: 'no-he-is-not' }],
        ['Yes, she is.', 'Evet, öyle.', { resim: 'yes-she-is' }], ['No, she is not.', 'Hayır, değil.', { resim: 'no-she-is-not' }]] },
      // the owner's story (hikayeler.js): Efe's family in the park, how each of them looks
      { ad: 'Parkta Aile Günü', en: 'Family in the Park', hikaye: 'park', kapak: 'hikaye/park-12', kelimeler: [] },
      // a chat etap: Canlı Sohbet (sohbetler.js); Ela asks how Efe's family and friends look
      { ad: 'Ela ile Sohbet', en: 'Is She Tall?', sohbet: 'gorunus', ikon: 'ikon/ela', kapak: 'hikaye/avatar-ela', kelimeler: [] },
      // Görünüş Treni (tren.js, app/english/final-tren.js): no cards, it starts at once
      { ad: 'Görünüş Treni', en: 'Appearance Train', tren: 'gorunus', vagonlar: ['Tall', 'Curly'], kapak: 'final/gorevli', kelimeler: [] }] },
    { id: 'kisilik', ad: 'Kişilik', simge: '😊', baslik: 'Personality · Karakter özellikleri', gruplar: [
      // every trait is taught with a scene of its own (shy: hiding behind mum; quiet: reading in the library)
      // one etap (the owner, 0.324.0): its tanıtım is Rakunun Karakterleri (app/english/baykus.js, the owner's drawn raccoon), its
      // buttons 4 + 4 + 2, the two long words (friendly, hardworking) last, in the row of two; then Rakun Nasıl Biri? (sinama, 0.325.0):
      // every word once, said with the raccoon's pose, three English buttons
      { ad: 'Özellikler', en: 'Personality', ikon: 'ikon/rakun', kapak: 'rakun/rozet', maskot: true, oyunAdi: 'Rakunun Karakterleri', sinama: 'Rakun Nasıl Biri?', kelimeler: [
        ['kind', 'nazik, kibar'], ['funny', 'komik, eğlenceli'], ['brave', 'cesur'], ['clever', 'zeki'],
        ['shy', 'utangaç'], ['quiet', 'sessiz, sakin'], ['helpful', 'yardımsever'], ['lazy', 'tembel'],
        ['friendly', 'arkadaş canlısı'], ['hardworking', 'çalışkan']] },
      // Is he …? and Yes, he is. / No, he is not. are Görünüş Betimleme's cards (tekrar). very only with is (very kind, very tall).
      { ad: 'Karakter Sorma', tur: 'balon', en: 'What Is She Like?', kelimeler: [
        // the owner's cards (12.12.2026): Ela asks about Efe, Efe about Zeynep; very: Ela about Zeynep, Efe about Emir
        ['What is he like?', 'O nasıl biridir?', { resim: 'what-is-he-like' }], ['What is she like?', 'O nasıl biridir?', { resim: 'what-is-she-like' }],
        ['very', 'çok', { kartlar: [{ en: 'She is very kind.', tr: 'O çok nazik.', resim: 'she-is-very-kind' }, { en: 'He is very funny.', tr: 'O çok komik.', resim: 'he-is-very-funny' }] }]] },
      // the owner's story (hikayeler.js): shy cousin Selin and the cat Pamuk in Efe's back garden, every trait
      { ad: 'Selin ve Pamuk', en: 'Selin and Pamuk', hikaye: 'selin', kapak: 'hikaye/selin-8', kelimeler: [] },
      // a chat etap: Canlı Sohbet (sohbetler.js); Zeynep asks what Efe's uncle, Nehir, Emir and Pamuk are like
      { ad: 'Zeynep’in Soruları', en: 'What Is He Like?', sohbet: 'kisilik', ikon: 'ikon/zeynep', kapak: 'hikaye/avatar-zeynep', kelimeler: [] },
      // Kişilik Treni (tren.js, app/english/final-tren.js): no cards, it starts at once
      { ad: 'Kişilik Treni', en: 'Personality Train', tren: 'kisilik', vagonlar: ['Kind', 'Brave'], kapak: 'final/gorevli', kelimeler: [] }] },
    { id: 'kiyafet', ad: 'Kıyafetler', simge: '👕', baslik: 'Clothes · Günlük kıyafetler, ayakkabılar, aksesuarlar', gruplar: [
      // Koalanın Gardırobu (app/english/koala.js, the owner 12.12.2026) is the tanıtım and the game of these two etaps (koala: 1, 2):
      // the child dresses the owner's koala, the clothes pile up on her; then 6 questions (only the word is said, never a colour)
      { ad: 'Üst ve Alt Giyim', oyunAdi: 'Koalanın Gardırobu', en: 'Tops and Bottoms', koala: 1, kelimeler: [
        ['t-shirt', 'tişört'], ['shirt', 'gömlek'], ['sweater', 'kazak'], ['trousers', 'pantolon'], ['dress', 'elbise'], ['skirt', 'etek']] },
      // bag is not worn: it comes only as It is a … bag / This is my bag, never with wearing
      { ad: 'Dış Giyim ve Aksesuar', oyunAdi: 'Koalanın Gardırobu', en: 'Coats and Accessories', koala: 2, kelimeler: [
        ['coat', 'mont, kaban'], ['jacket', 'ceket'], ['hat', 'şapka'], ['shoes', 'ayakkabılar'], ['socks', 'çoraplar'], ['bag', 'çanta']] },
      // I am wearing … is a whole pattern (no -ing rule yet: that is Ada 8's Temel Hareketler). a only with one thing (a hat, a dress);
      // none with shoes, socks, trousers (blue shoes); It is a … only with one thing. The colours come before the clothes.
      { ad: 'Ne Giyiyorsun?', tur: 'balon', en: 'What Are You Wearing?', kelimeler: [
        // the owner's pictures (12.12.2026); no colours on the cards, on purpose (the owner: the child keeps to what is new)
        ['wear', 'giymek', { resim: 'wear' }],
        ['I am wearing …', 'Ben … giyiyorum.', { kartlar: [{ en: 'I am wearing a t-shirt.', tr: 'Bir tişört giyiyorum.', resim: 'i-am-wearing-a-t-shirt' }] }],
        ['He is wearing …', 'O … giyiyor.', { kartlar: [{ en: 'He is wearing a sweater.', tr: 'O bir kazak giyiyor.', resim: 'he-is-wearing-a-sweater' }] }],
        ['She is wearing …', 'O … giyiyor.', { kartlar: [{ en: 'She is wearing a dress.', tr: 'O bir elbise giyiyor.', resim: 'she-is-wearing-a-dress' }] }],
        ['What are you wearing?', 'Ne giyiyorsun?', { resim: 'what-are-you-wearing' }],
        ['What is he wearing?', 'O ne giyiyor?', { resim: 'what-is-he-wearing' }],
        ['What is she wearing?', 'O ne giyiyor?', { resim: 'what-is-she-wearing' }],
        ['It is a …', 'O bir …', { kartlar: [{ en: 'It is a hat.', tr: 'O bir şapka.', resim: 'it-is-a-hat' }] }]] },
      // the owner's story (hikayeler.js): Efe, Nehir and anne at the clothes shop, then Ela and her father
      { ad: 'Mağazada Bir Gün', en: 'A Day at the Clothes Shop', hikaye: 'magaza', kapak: 'hikaye/magaza-6', kelimeler: [] },
      // a chat etap: Canlı Sohbet (sohbetler.js); Efe and his aunt (hala) ask what everyone is wearing on a cold day
      { ad: 'Halayla Sohbet', en: 'What Are You Wearing?', sohbet: 'kiyafet', ikon: 'ikon/hala', kapak: 'hikaye/avatar-hala', kelimeler: [] },
      // Kıyafet Treni (tren.js, app/english/final-tren.js): no cards, it starts at once
      { ad: 'Kıyafet Treni', en: 'Clothes Train', tren: 'kiyafet', vagonlar: ['Dress', 'Hat'], kapak: 'final/gorevli', kelimeler: [] }] },
    // Kural İstasyonu (ENGLISH-KALIP-PLANI.md, the owner 13.12.2026): the island's last station; the rules of Ada 1–3, one per
    // etap, with the words of Ada 1–3 only. Its first etap: the pronoun table, taught with Spot Işığında Kim Var? (app/english/zamir.js,
    // zamir: true): a spotlight falls on whom each pronoun means (two you buttons: Ela; Ela and Zeynep), then its 8 questions in the
    // same room. Its second etap: am / is / are, Üç Renkli Spot (zamir: 2): the same stage, each verb's pronouns lit in its colour,
    // closing with the Kural Kartı (I → am · he, she, it → is · you, we, they → are), then 8 questions: Efe says "We …", the child
    // picks the verb. Its third etap: questions, Soru Işığı (zamir: 3): Üç Renkli Spot in the question form; a button lights its
    // pronouns one after another and Efe asks about each (Is he tall?); nobody answers. Then 8 questions: Efe's question has an
    // empty box (… they happy?), the child picks Am / Is / Are.
    { id: 'kural', ad: 'Kural İstasyonu', simge: '📐', baslik: 'Grammar · Zamirler ve am / is / are', gruplar: [
      { ad: 'Zamirler', oyunAdi: 'Spot Işığında Kim Var?', en: 'Pronouns', zamir: true, kelimeler: [
        ['I', 'ben'], ['you', 'sen, siz'], ['he', 'o (erkek)'], ['she', 'o (kız, kadın)'], ['it', 'o (eşya, hayvan)'],
        ['we', 'biz'], ['they', 'onlar']] },
      { ad: 'am / is / are', oyunAdi: 'Üç Renkli Spot', en: 'I am, he is, they are', zamir: 2, kelimeler: [
        ['am', '-ım (I am: ben …-ım)'], ['is', '-dır (he, she, it is: o …-dır)'], ['are', '-sın, -yız, -lar (you, we, they are)']] },
      // not (zamir: 5, the owner 13.12.2026): Kısık Spot, the same stage; a sentence, then not drops in and the light turns low;
      // then 8 questions with ✓ (the plain verb) or ✗ (the verb with not)
      { ad: 'Olumsuz', oyunAdi: 'Kısık Spot', en: 'He is not short.', zamir: 5, kelimeler: [
        ['am not', 'değilim (I am not)'], ['is not', 'değil (he, she, it is not)'], ['are not', 'değilsin, değiliz, değiller (you, we, they are not)']] },
      { ad: 'Sorular', oyunAdi: 'Soru Işığı', en: 'Is he tall?', zamir: 3, kelimeler: [
        // written apart from the topic stations' words (Is he …? …), so their Konuşan Balonlar questions stay there
        ['Am I … ?', 'Ben … miyim?'], ['Is he / she / it … ?', 'O … mı?'], ['Are you / we / they … ?', 'Sen / siz / biz / onlar … mı?']] },
      // Spot Yarışması (zamir: 4, app/english/yarisma.js, the owner's design pack): a mixed quiz on the station's rules, 10
      // questions, no tanıtım; no words of its own (the things' words are Kıyafetler's: listing them here would pull Kıyafetler's
      // balloon questions in)
      { ad: 'Spot Yarışması', oyunAdi: 'Spot Yarışması', en: 'Quiz', zamir: 4, kelimeler: [] }] }
  ]
});
