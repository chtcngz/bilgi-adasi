// English, Ada 2: the trains of its etaps (app/english/final-tren.js; see app/islands/english-1/tren.js for the fields).
// An etap with tren: '<id>' plays that train (after its cards, if it has any; Renk Treni is an etap of its own). These trains have selam: true: no greeting questions;
// the ride is in one part of the day, picked at random, and the conductor only says its greeting at the start.
// Every question has cevaplayan (the speaker in the answer box; for tip 'renk' a child the owner's way: Ela, Efe).
// Extra fields of a question here:
//   renk: 'red'    the conductor's board shows a cluster of cherries of that colour (the chameleon's, app/english/renkler.js);
//                  with tip 'diyalog' on a card beside the asker, alone with tip 'renk'; when the asker asks the answerer's
//                  favourite colour, in the thought bubble of the answerer (in the answer box) instead (the hint), with no card
//   balon          the speech bubble of a soru/ picture ({ x, y, w, h } in %): its "?" is drawn there
// The owner's sentences (only the words of kelimeler.js; the Ada 1 words Yes / No answer Is it …?).
// Progress: a question's first tries are saved against 'english-2/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-2'] = {
  renk: { ad: 'Renk Treni', selam: true, sorular: [
    { tip: 'renk', renk: 'red', cevaplayan: 'ela', en: 'It is red.', tr: 'O kırmızıdır.', yanlis: 'blue' },
    { tip: 'diyalog', soran: 'ela', cevaplayan: 'zeynep', soru: 'Is it blue?', renk: 'blue', en: 'Yes, it is.', tr: 'Evet, öyle.', yanlis: 'No,' },
    { tip: 'diyalog', soran: 'efe', cevaplayan: 'ela', soru: 'Is it pink?', renk: 'green', en: 'No, it is not.', tr: 'Hayır, değil.', yanlis: 'Yes,' },
    { tip: 'resim', resim: 'soru/what-colour-is-it-tren', cevaplayan: 'zeynep', balon: { x: 52.7, y: 20.4, w: 44.8, h: 56.1 }, en: 'What colour is it?', tr: 'O ne renk?', yanlis: 'favourite' },
    { tip: 'renk', renk: 'yellow', cevaplayan: 'efe', en: 'It is yellow.', tr: 'O sarı.', yanlis: 'green' },
    { tip: 'resim', resim: 'soru/what-is-your-favourite-colour-tren', cevaplayan: 'efe', balon: { x: 50.9, y: 10.7, w: 43.8, h: 51.5 }, en: 'What is your favourite colour?', tr: 'En sevdiğin renk ne?', yanlis: 'it' },
    { tip: 'diyalog', soran: 'zeynep', cevaplayan: 'anne', soru: 'What is your favourite colour?', renk: 'purple', en: 'My favourite colour is purple.', tr: 'En sevdiğim renk mor.', yanlis: 'pink' }
  ] }
};
