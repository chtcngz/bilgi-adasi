// English, Ada 1: the chats (sesli diyalog, app/english/sohbet.js). An etap of kelimeler.js with sohbet: '<id>' plays the chat
// of that id: a conversation in speech bubbles, the other speaker's avatar on the left, Efe's on the right. The words are only
// those of the station's lists (and Turkish names, ages 5-20).
// A chat: { ad, kisiler: { id: { ad, avatar (assets/images/english/hikaye/<avatar>.webp), renk, ses ('a' the main voice, 'b' the
//   answer voice) } }, karsi (the other speaker), ben (the child's speaker), adimlar: [adim] }.
// adim: { soz, duy: [soz, wrong, wrong] (Dinle → Seç: the written form of what was heard), a: [right, wrong, wrong] (Cevabı Ver) }.
// Progress is saved against 'english-1/sohbet-<id>:<n>' (the hearing) and 'english-1/sohbet-<id>:<n>c' (the answer): only ever
// append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-1'] = {
  zeynep: {
    ad: 'Zeynep ile Sohbet',
    karsi: 'zeynep', ben: 'efe',
    kisiler: {
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: 'Hello! Good afternoon!', duy: ['Hello! Good afternoon!', 'Hello! Good morning!', 'Hello! Good evening!'],
        a: ['Good afternoon!', 'Good night!', 'I am sorry.'] },
      { soz: 'What’s your name?', duy: ['What’s your name?', 'How old are you?', 'How are you?'],
        a: ['My name is Efe.', 'I am ten years old.', 'Excuse me!'] },
      { soz: 'Nice to meet you, Efe!', duy: ['Nice to meet you, Efe!', 'This is my friend Efe.', 'See you, Efe!'],
        a: ['Nice to meet you, too.', 'Good morning!', 'Goodbye!'] },
      { soz: 'How old are you?', duy: ['How old are you?', 'How are you?', 'What’s your name?'],
        a: ['I’m nine years old.', 'I am fine, thank you.', 'Welcome!'] },
      { soz: 'How are you?', duy: ['How are you?', 'How old are you?', 'And you?'],
        a: ['I am fine, thank you. And you?', 'Good evening!', 'No!'] },
      { soz: 'I am great, thanks! Goodbye, Efe!', duy: ['I am great, thanks! Goodbye, Efe!', 'I am okay, thanks! See you, Efe!', 'I am good, thanks! Good night, Efe!'],
        a: ['Goodbye! Have a nice day!', 'I am sorry.', 'Welcome!'] }
    ]
  },
  // Duygular, 6. etap: Ela asks Efe how he feels, then tells him she is sick
  ela: {
    ad: 'Ela ile Sohbet',
    karsi: 'ela', ben: 'efe',
    kisiler: {
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: 'Hi, Efe! How do you feel?', duy: ['Hi, Efe! How do you feel?', 'Hi, Efe! How are you?', 'Hi, Efe! How old are you?'],
        a: ['I feel tired.', 'Nice to meet you.', 'Goodbye!'] },
      { soz: 'You are tired! Are you sleepy?', duy: ['You are tired! Are you sleepy?', 'You are tired! Are you sick?', 'You are hot! Are you sleepy?'],
        a: ['Yes, I am.', 'Good morning!', 'Thank you very much!'] },
      { soz: 'Are you hungry?', duy: ['Are you hungry?', 'Are you angry?', 'Are you happy?'],
        a: ['No, I am not. I am full.', 'Welcome!', 'See you tomorrow!'] },
      { soz: 'I feel sick.', duy: ['I feel sick.', 'I feel sad.', 'I feel full.'],
        a: ['Are you hot?', 'Nice to meet you, too.', 'Good night!'] },
      { soz: 'Yes, I am. I am hot.', duy: ['Yes, I am. I am hot.', 'No, I am not. I am cold.', 'Yes, I am. I am happy.'],
        a: ['Take care!', 'Welcome!', 'I am great!'] },
      { soz: 'Thank you, Efe! See you tomorrow!', duy: ['Thank you, Efe! See you tomorrow!', 'Thank you, Efe! See you later!', 'Thank you, Efe! Good night!'],
        a: ['See you tomorrow!', 'Good morning!', 'Nice to meet you, too.'] }
    ]
  }
};
