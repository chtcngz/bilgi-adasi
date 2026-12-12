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
  // Şekiller, 4. etap: Ela ile Sohbet (was Renkleri Tahmin Et). Ela shows a shape, Zeynep guesses its colour, then shows her own shape
  sekil: {
    ad: 'Ela ile Sohbet',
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
  },
  // Zıt Kavramlar, 5. etap: Efe ile Sohbet. In the park after school Efe asks Ela about things; she gives him her cold water
  zit: {
    ad: 'Efe ile Sohbet',
    karsi: 'efe', ben: 'ela',
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' }
    },
    adimlar: [
      { soz: 'Hi, Ela! How are you?', duy: ['Hi, Ela! How are you?', 'Hi, Ela! How old are you?', 'Bye, Ela! How are you?'],
        a: ['I am good, thank you. And you?', 'It is small!', 'Good night!'] },
      { soz: 'I am great! Is this a star?', duy: ['I am great! Is this a star?', 'I am great! Is this a heart?', 'I am good! Is this a star?'],
        a: ['Yes, it is! It is small.', 'Yes, I am.', 'Good morning!'] },
      { soz: 'Is it new?', duy: ['Is it new?', 'Is it old?', 'It is new.'],
        a: ['No, it is not. It is old!', 'No, it is not. It is short!', 'Yes, I am!'] },
      { soz: 'Is it clean?', duy: ['Is it clean?', 'Is it dirty?', 'It is clean.'],
        a: ['No, it is not. It is dirty!', 'No, it is not. It is slow!', 'Good night!'] },
      { soz: 'Is it short?', duy: ['Is it short?', 'Is it long?', 'It is short.'],
        a: ['Yes, it is! It is not long.', 'Yes, it is! It is not short.', 'I am sleepy.'] },
      { soz: 'Is it fast?', duy: ['Is it fast?', 'Is it slow?', 'It is fast.'],
        a: ['Yes, it is! It is not slow.', 'Yes, it is! It is not fast.', 'Good afternoon!'] },
      { soz: 'I am thirsty. Is it hot?', duy: ['I am thirsty. Is it hot?', 'I am hungry. Is it hot?', 'I am thirsty. Is it cold?'],
        a: ['No, it is not. It is cold!', 'No, it is not. It is dirty!', 'Yes, I am!'] },
      { soz: 'Thank you! See you tomorrow!', duy: ['Thank you! See you tomorrow!', 'Thank you! See you later!', 'Thank you! Good night!'],
        a: ['You’re welcome! Goodbye, Efe!', 'Good morning, Efe!', 'No, it is not.'] }
    ]
  },
  // Konum ve Yönler, 5. etap: Yol Tarifi. Zeynep is coming to Ela's and asks the way; Ela tells her, and she arrives
  yon: {
    ad: 'Yol Tarifi',
    karsi: 'zeynep', ben: 'ela',
    kisiler: {
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'a' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' }
    },
    adimlar: [
      { soz: 'Hi, Ela! How are you?', duy: ['Hi, Ela! How are you?', 'Hi, Ela! How old are you?', 'Bye, Ela! How are you?'],
        a: ['I am good, thank you. And you?', 'Go south!', 'Good night!'] },
      { soz: 'I am great! Is it north?', duy: ['I am great! Is it north?', 'I am great! Is it south?', 'I am good! Is it north?'],
        a: ['No, it is not. Go south!', 'No, it is not. Go north!', 'Yes, I am!'] },
      { soz: 'Which way? Left?', duy: ['Which way? Left?', 'Which way? Right?', 'Which way? Up?'],
        a: ['No! Turn right.', 'No! Turn left.', 'Yes, it is!'] },
      { soz: 'Is it east?', duy: ['Is it east?', 'Is it west?', 'It is east.'],
        a: ['Yes, it is! Go east!', 'Yes, it is! Go west!', 'No, I am not.'] },
      { soz: 'Which way? Up?', duy: ['Which way? Up?', 'Which way? Down?', 'Which way? Left?'],
        a: ['No! Go down.', 'No! Go up.', 'Yes, I am!'] },
      { soz: 'Thank you, Ela! I feel tired.', duy: ['Thank you, Ela! I feel tired.', 'Thank you, Ela! I feel sleepy.', 'Thank you, Ela! I feel happy.'],
        a: ['Welcome, Zeynep!', 'No, I am not. Go south!', 'I am sorry! Is it old?'] }
    ]
  }
};
