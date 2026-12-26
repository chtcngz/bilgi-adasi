// English, Ada 2: the trains of its etaps (all on İstasyon Treni's screen, app/english/istasyon-tren.js, since 22.12.2026; see app/islands/english-1/tren.js for the fields).
// An etap with tren: '<id>' plays that train (after its cards, if it has any; Renk Treni is an etap of its own). These trains have selam: true: no greeting questions;
// the ride is in one part of the day, picked at random, and the conductor only says its greeting at the start.
//   sekil: 'star'  the board shows that shape in painted wood (Kunduzun Atölyesi's, app/english/atolye.js), as renk does: on a card
//                  beside the asker with tip 'diyalog', alone with tip 'sekil'
//   kart: 'zit/…'  with tip 'diyalog', a picture of assets/images/english/ on the card beside the asker (Zıt Treni)
//   ok: 'left'     an arrow on a round wooden button (the mole's pad), on the card (tip 'diyalog') or alone (tip 'ok')
//   pusula: true   the little compass of Pusula Gemisi, on the card or alone (tip 'pusula')
// Every question has cevaplayan (the speaker in the answer box; for tip 'renk' a child the owner's way: Ela, Efe).
// Extra fields of a question here:
//   renk: 'red'    the conductor's board shows a cluster of cherries of that colour (the chameleon's, app/english/renkler.js);
//                  with tip 'diyalog' on a card beside the asker, alone with tip 'renk'; when the asker asks the answerer's
//                  favourite colour, in the thought bubble of the answerer (in the answer box) instead (the hint), with no card
//   balon          the speech bubble of a soru/ picture ({ x, y, w, h } in %): its "?" is drawn there
// The owner's sentences (only the words of kelimeler.js; the Ada 1 words Yes / No answer Is it …?).
// Progress: a question's first tries are saved against 'english-2/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-2'] = {
  renk: { ad: 'Renk Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'renk', renk: 'red', cevaplayan: 'ela', en: 'It is red.', tr: 'O kırmızıdır.', yanlis: 'blue' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'zeynep', soru: 'Is it blue?', renk: 'blue', en: 'Yes, it is.', tr: 'Evet, öyle.', yanlis: 'No,' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'ela', soru: 'Is it pink?', renk: 'green', en: 'No, it is not.', tr: 'Hayır, değil.', yanlis: 'Yes,' },
    { tip: 'resim', resim: 'soru/what-colour-is-it-tren', cevaplayan: 'zeynep', balon: { x: 52.7, y: 20.4, w: 44.8, h: 56.1 }, en: 'What colour is it?', tr: 'O ne renk?', yanlis: 'favourite' },
    { tip: 'renk', renk: 'yellow', cevaplayan: 'efe', en: 'It is yellow.', tr: 'O sarı.', yanlis: 'green' },
    { tip: 'resim', resim: 'soru/what-is-your-favourite-colour-tren', cevaplayan: 'efe', balon: { x: 50.9, y: 10.7, w: 43.8, h: 51.5 }, en: 'What is your favourite colour?', tr: 'En sevdiğin renk ne?', yanlis: 'it' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'anne', soru: 'What is your favourite colour?', renk: 'purple', en: 'My favourite colour is purple.', tr: 'En sevdiğim renk mor.', yanlis: 'pink' }
  ] },
  // Şekiller, 5. etap: Şekil Treni (the shapes and Şekil sorma's patterns; Yes, it is. / No, it is not. are Renk sorma's)
  sekil: { ad: 'Şekil Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'sekil', sekil: 'circle', cevaplayan: 'ela', en: 'This is a circle.', tr: 'Bu bir daire.', yanlis: 'square' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'zeynep', soru: 'What is this?', sekil: 'triangle', en: 'This is a triangle.', tr: 'Bu bir üçgen.', yanlis: 'star' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Is this a square?', sekil: 'square', en: 'Yes, it is.', tr: 'Evet, öyle.', yanlis: 'No,' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'ela', soru: 'Is this a heart?', sekil: 'star', en: 'No, it is not.', tr: 'Hayır, değil.', yanlis: 'Yes,' },
    { tip: 'sekil', sekil: 'rectangle', cevaplayan: 'efe', en: 'This is a rectangle.', tr: 'Bu bir dikdörtgen.', yanlis: 'triangle' },
    { tip: 'diyalog', soran: 'ogretmen', cevaplayan: 'efe', soru: 'Shapes! Which one is a star?', sekil: 'star', en: 'This is a star.', tr: 'Bu bir yıldız.', yanlis: 'heart' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'ela', soru: 'Is this a circle?', sekil: 'square', en: 'No, it is not. This is a square.', tr: 'Hayır, değil. Bu bir kare.', yanlis: 'Yes,' }
  ] },
  // Zıt Kavramlar, 6. etap: Zıt Treni (Zıt sorma's patterns; the pictures of Büyücünün Sihri and Sihirli Yol; the owner: no
  // long, short, the arch's ivy is hard to tell)
  zit: { ad: 'Zıt Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'zit/mantar-buyuk', cevaplayan: 'efe', en: 'It is big.', tr: 'O büyük.', yanlis: 'small' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'zeynep', soru: 'Is it big?', kart: 'zit/mantar-kucuk', en: 'No, it is not. It is small.', tr: 'Hayır, değil. O küçük.', yanlis: 'Yes,' },
    { tip: 'resim', resim: 'zit/bardak-hot', cevaplayan: 'ela', en: 'It is hot.', tr: 'O sıcak.', yanlis: 'cold' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'ela', soru: 'Is it cold?', kart: 'zit/bardak-cold', en: 'Yes, it is.', tr: 'Evet, öyle.', yanlis: 'No,' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'Is it old?', kart: 'zit/bardak-old', en: 'Yes, it is. It is old.', tr: 'Evet, öyle. O eski.', yanlis: 'new' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'zeynep', soru: 'Is it clean?', kart: 'zit/bardak-dirty', en: 'No, it is not. It is dirty.', tr: 'Hayır, değil. O kirli.', yanlis: 'Yes,' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'ela', soru: 'Is it slow?', kart: 'zit/kaplumbaga', en: 'Yes, it is. It is slow.', tr: 'Evet, öyle. O yavaş.', yanlis: 'fast' }
  ] },
  // Konum ve Yönler, 6. etap: Yön Treni (the ship of Pusula Gemisi for the compass words; arrows, not the mole, for up, down, left,
  // right: the owner, so a child never reads a way off where the mole looks)
  yon: { ad: 'Yön Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'konum/gemi-north', cevaplayan: 'efe', en: 'Go north.', tr: 'Kuzeye git.', yanlis: 'south' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'zeynep', soru: 'Which way?', kart: 'konum/gemi-east', en: 'Go east.', tr: 'Doğuya git.', yanlis: 'west' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'efe', soru: 'Is it south?', kart: 'konum/gemi-west', en: 'No, it is not. Go west.', tr: 'Hayır, değil. Batıya git.', yanlis: 'Yes,' },
    { tip: 'ok', ok: 'left', cevaplayan: 'ela', en: 'Go left.', tr: 'Sola git.', yanlis: 'right' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'ela', soru: 'Which way? Left?', ok: 'right', en: 'No! Turn right.', tr: 'Hayır! Sağa dön.', yanlis: 'left' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'efe', soru: 'Is it up?', ok: 'down', en: 'No, it is not. Go down.', tr: 'Hayır, değil. Aşağı git.', yanlis: 'Yes,' },
    { tip: 'pusula', pusula: true, cevaplayan: 'zeynep', en: 'It is a compass.', tr: 'O bir pusula.', yanlis: 'map' }
  ] }
};
