// English, Ada 2: the chats (Canlı Sohbet, app/english/sohbet.js), in the format of islands/english-1/sohbetler.js. An adım with
// kim: 'efe' turns the roles round: the child hears Efe (Efe ne dedi?) and answers as Zeynep (Zeynep ne der?).
// Progress is saved against 'english-2/sohbet-<id>:<n>' and ':<n>c': only ever append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-2'] = {
  // Renkler, 4. etap: Zeynep and Efe ask each other their favourite colour
  renk: {
    ad: 'Zeynep ile Sohbet',
    karsi: 'zeynep', ben: 'efe',
    kisiler: {
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: 'Hi, Efe! How are you?', duy: ['Hi, Efe! How are you?', 'Hi, Efe! How old are you?', 'Hi, Efe! How do you feel?'],
        a: ['I am good, thank you. And you?', 'My name is Efe.', 'Goodbye!'] },
      { soz: 'I am great! What is your favourite colour?', duy: ['I am great! What is your favourite colour?', 'I am great! What colour is it?', 'I am good! What is your favourite colour?'],
        a: ['My favourite colour is blue.', 'Yes, I am.', 'Good night!'] },
      { kim: 'efe', soz: 'What is your favourite colour? Is it pink?', duy: ['What is your favourite colour? Is it pink?', 'What is your favourite colour? Is it purple?', 'What colour is it? Is it pink?'],
        a: ['No, it is yellow!', 'Nice to meet you, too.', 'Good morning!'] },
      { kim: 'efe', soz: 'I feel sleepy. See you tomorrow!', duy: ['I feel sleepy. See you tomorrow!', 'I feel sleepy. See you later!', 'I feel sick. See you tomorrow!'],
        a: ['Goodbye, Efe!', 'Good morning, Efe!', 'Nice to meet you, Efe!'] }
    ]
  },
  // Şekiller, 4. etap: Renkleri Tahmin Et. Ela shows a shape, Zeynep guesses its colour, then shows her own shape
  sekil: {
    ad: 'Renkleri Tahmin Et',
    karsi: 'ela', ben: 'zeynep',
    kisiler: {
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'a' }
    },
    adimlar: [
      { soz: 'Hi, Zeynep!', duy: ['Hi, Zeynep!', 'Hi, Efe!', 'Bye, Zeynep!'],
        a: ['Hello!', 'Goodbye!', 'Yes, it is.'] },
      { soz: 'This is a star.', duy: ['This is a star.', 'This is a heart.', 'This is a square.'],
        a: ['Is it pink?', 'What is this?', 'No, it is not.'] },
      { soz: 'No, it is not.', duy: ['No, it is not.', 'Yes, it is.', 'Is it pink?'],
        a: ['What colour is it?', 'Yes, it is.', 'This is a heart.'] },
      { soz: 'It is yellow.', duy: ['It is yellow.', 'It is orange.', 'It is purple.'],
        a: ['This is a circle.', 'It is yellow.', 'No, it is not.'] },
      { soz: 'Is it blue?', duy: ['Is it blue?', 'Is it green?', 'It is blue.'],
        a: ['Yes, it is.', 'What is this?', 'This is a triangle.'] },
      { soz: 'Have a nice day!', duy: ['Have a nice day!', 'Good night!', 'Take care!'],
        a: ['Take care!', 'Hello!', 'No, it is not.'] }
    ]
  }
};
