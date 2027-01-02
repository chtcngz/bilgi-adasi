// English, Ada 3: the trains of its etaps (all on İstasyon Treni's screen, app/english/istasyon-tren.js, since 22.12.2026; see app/islands/english-1/tren.js and english-2/tren.js for
// the fields). selam: true: no greeting questions; the conductor only says the time's greeting at the start.
//   kart: 'aile/hala'  with tip 'diyalog', a picture of assets/images/english/ on the card beside the asker (the Aile Ağacı
//                      portraits; aile/aile-kapi is the owner's picture of Efe's family at their door, with no bubble)
// A tip 'resim' question uses a balon sorusu's picture (soru/…): its "?" comes from that question's balon.
// Progress: a question's first tries are saved against 'english-3/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-3'] = {
  // Aile, 6. etap: Aile Treni. Efe tells who is who; the extra word is he/she or a near family word
  aile: { ad: 'Aile Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'soru/who-is-he-emir-ela-efe', cevaplayan: 'efe', en: 'He is my brother.', tr: 'O benim erkek kardeşim.', yanlis: 'She' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'Who is she?', kart: 'aile/nehir', en: 'She is my sister.', tr: 'O benim kız kardeşim.', yanlis: 'He' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Who is he?', kart: 'aile/baba', en: 'He is my father.', tr: 'O benim babam.', yanlis: 'mother' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'Who is she?', kart: 'aile/anne', en: 'She is my mother.', tr: 'O benim annem.', yanlis: 'He' },
    { tip: 'resim', resim: 'soru/who-is-he-dede-zeynep-efe', cevaplayan: 'efe', en: 'He is my grandfather.', tr: 'O benim dedem.', yanlis: 'grandmother' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Who is she?', kart: 'aile/babaanne', en: 'She is my grandmother.', tr: 'O benim babaannem.', yanlis: 'He' },
    { tip: 'resim', resim: 'soru/who-is-she-hala-ela-efe', cevaplayan: 'efe', en: 'She is my aunt.', tr: 'O benim halam.', yanlis: 'uncle' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'Who is he?', kart: 'aile/amca', en: 'He is my uncle.', tr: 'O benim amcam.', yanlis: 'aunt' },
    { tip: 'resim', resim: 'soru/who-is-she-selin-ela-efe', cevaplayan: 'efe', en: 'She is my cousin.', tr: 'O benim kuzenim.', yanlis: 'He' },
    { tip: 'resim', resim: 'soru/who-is-she-defne-zeynep-efe', cevaplayan: 'efe', en: 'She is a baby.', tr: 'O bir bebek.', yanlis: 'brother' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Hello, Efe!', kart: 'aile/aile-kapi', en: 'Hello! This is my family.', tr: 'Merhaba! Bu benim ailem.', yanlis: 'friend' }
  ] },
  // Dış Görünüş, 6. etap: Görünüş Treni. Every word and pattern of the station; fat and slim with Sihirli Değnek's bear (it, Ada 2's
  // Is it …?), as no person is fat or slim (KARAKTERLER.md). With eyes the extra word is always He/She (eye colours on a phone)
  gorunus: { ad: 'Görünüş Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'soru/he-is-tall-emir-ela-efe', cevaplayan: 'ela', en: 'He is tall.', tr: 'O uzun boylu.', yanlis: 'She' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'Is she short?', kart: 'aile/nehir', en: 'Yes, she is.', tr: 'Evet, öyle.', yanlis: 'He' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Is he old?', kart: 'aile/dede-anne', en: 'Yes, he is.', tr: 'Evet, öyle.', yanlis: 'She' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'Is she old?', kart: 'aile/teyze', en: 'No, she is not.', tr: 'Hayır, değil.', yanlis: 'He' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Is he weak?', kart: 'aile/amca', en: 'No, he is not. He is strong.', tr: 'Hayır, değil. O güçlü.', yanlis: 'weak' },
    { tip: 'resim', resim: 'soru/she-is-young-defne-zeynep-ela', cevaplayan: 'zeynep', en: 'She is young.', tr: 'O genç, küçük.', yanlis: 'old' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Is it fat?', kart: 'degnek/ayi-fat', en: 'Yes, it is. It is fat.', tr: 'Evet, öyle. O şişman.', yanlis: 'slim' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'Is it fat?', kart: 'degnek/ayi-slim', en: 'No, it is not. It is slim.', tr: 'Hayır, değil. O zayıf.', yanlis: 'fat' },
    { tip: 'resim', resim: 'soru/he-has-glasses-dayi-ela-efe', cevaplayan: 'ela', en: 'He has glasses.', tr: 'Onun gözlüğü var.', yanlis: 'She' },
    { tip: 'resim', resim: 'soru/she-has-curly-hair-teyze-ela-efe', cevaplayan: 'ela', en: 'She has curly hair.', tr: 'Onun kıvırcık saçları var.', yanlis: 'straight' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'zeynep', soru: 'She is my aunt.', kart: 'aile/hala', en: 'She has straight hair.', tr: 'Onun düz saçları var.', yanlis: 'curly' },
    { tip: 'resim', resim: 'soru/she-has-blonde-hair-selin-zeynep-efe', cevaplayan: 'zeynep', en: 'She has blonde hair.', tr: 'Onun sarı saçları var.', yanlis: 'He' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'ela', soru: 'Who is he?', kart: 'aile/efe', en: 'He is Efe. He has brown eyes.', tr: 'O Efe. Onun kahverengi gözleri var.', yanlis: 'She' },
    { tip: 'resim', resim: 'soru/he-has-green-eyes-emir-zeynep-efe', cevaplayan: 'zeynep', en: 'He has green eyes.', tr: 'Onun yeşil gözleri var.', yanlis: 'She' }
  ] },
  // Kişilik, 5. etap: Kişilik Treni (the owner, 12.12.2026). Karakter Sorma's pictures, then the uncle, the raccoon and Selin on cards.
  // The extra word is mostly a trait that does not fit (shy–friendly, lazy–hardworking, quiet–funny); He/She only three times
  kisilik: { ad: 'Kişilik Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'soru/kind-nehir-ela-efe', cevaplayan: 'efe', en: 'She is very kind.', tr: 'O çok nazik.', yanlis: 'He' },
    { tip: 'resim', resim: 'soru/funny-efe-zeynep-ela', cevaplayan: 'ela', en: 'He is very funny.', tr: 'O çok komik.', yanlis: 'shy' },
    { tip: 'resim', resim: 'soru/brave-emir-zeynep-efe', cevaplayan: 'efe', en: 'Yes, he is. He is brave.', tr: 'Evet, öyle. O cesur.', yanlis: 'She' },
    { tip: 'resim', resim: 'soru/friendly-zeynep-ela-efe', cevaplayan: 'efe', en: 'She is friendly.', tr: 'O arkadaş canlısı.', yanlis: 'quiet' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'What is he like?', kart: 'aile/dayi', en: 'He is very clever.', tr: 'O çok zeki.', yanlis: 'lazy' },
    { tip: 'resim', resim: 'soru/shy-selin-ela-efe', cevaplayan: 'efe', en: 'Yes, she is. She is shy.', tr: 'Evet, öyle. O utangaç.', yanlis: 'friendly' },
    { tip: 'resim', resim: 'soru/helpful-amca-zeynep-efe', cevaplayan: 'efe', en: 'He is very helpful.', tr: 'O çok yardımsever.', yanlis: 'She' },
    { tip: 'resim', resim: 'soru/hardworking-ogretmen-ela-zeynep', cevaplayan: 'zeynep', en: 'She is very hardworking.', tr: 'O çok çalışkan.', yanlis: 'lazy' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Is it lazy?', kart: 'rakun/lazy', en: 'Yes, it is. It is very lazy.', tr: 'Evet, öyle. O çok tembel.', yanlis: 'hardworking' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'What is she like?', kart: 'aile/selin', en: 'She is shy. She is very quiet.', tr: 'O utangaç. O çok sessiz.', yanlis: 'funny' }
  ] },
  // Kıyafetler, 6. etap: Kıyafet Treni (12.12.2026). Every clothes word once: Ne Giyiyorsun?'s pictures, then Koalanın Gardırobu's
  // clothes on cards (no colours, as on its cards; no a with trousers, shoes, socks; bag only with It is a …). The extra word is
  // the other pronoun or a near piece of clothing
  kiyafet: { ad: 'Kıyafet Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'soru/wearing-t-shirt-ela-efe', cevaplayan: 'efe', en: 'I am wearing a t-shirt.', tr: 'Bir tişört giyiyorum.', yanlis: 'He' },
    { tip: 'resim', resim: 'soru/wearing-skirt-efe-ela', cevaplayan: 'ela', en: 'I am wearing a skirt.', tr: 'Bir etek giyiyorum.', yanlis: 'dress' },
    { tip: 'resim', resim: 'soru/wearing-coat-zeynep-ela-efe', cevaplayan: 'ela', en: 'He is wearing a coat.', tr: 'O bir mont giyiyor.', yanlis: 'She' },
    { tip: 'resim', resim: 'soru/wearing-shirt-dede-nehir-efe', cevaplayan: 'efe', en: 'He is wearing a shirt.', tr: 'O bir gömlek giyiyor.', yanlis: 'skirt' },
    { tip: 'resim', resim: 'soru/wearing-dress-zeynep-ela-efe', cevaplayan: 'efe', en: 'She is wearing a dress.', tr: 'O bir elbise giyiyor.', yanlis: 'He' },
    { tip: 'resim', resim: 'soru/wearing-sweater-babaanne-emir-efe', cevaplayan: 'efe', en: 'She is wearing a sweater.', tr: 'O bir kazak giyiyor.', yanlis: 'jacket' },
    { tip: 'resim', resim: 'soru/wearing-jacket-anne-efe', cevaplayan: 'efe', en: 'I am wearing a jacket.', tr: 'Bir ceket giyiyorum.', yanlis: 'She' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'What are you wearing?', kart: 'koala/ikon-trousers', en: 'I am wearing trousers.', tr: 'Pantolon giyiyorum.', yanlis: 'skirt' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'What are you wearing?', kart: 'koala/ikon-shoes', en: 'I am wearing shoes.', tr: 'Ayakkabı giyiyorum.', yanlis: 'socks' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'zeynep', soru: 'What are you wearing?', kart: 'koala/ikon-socks', en: 'I am wearing socks.', tr: 'Çorap giyiyorum.', yanlis: 'shoes' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'What is this?', kart: 'koala/ikon-hat', en: 'It is a hat.', tr: 'O bir şapka.', yanlis: 'bag' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'ela', soru: 'What is this?', kart: 'koala/ikon-bag', en: 'It is a bag.', tr: 'O bir çanta.', yanlis: 'hat' }
  ] }
};
