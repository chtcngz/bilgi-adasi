// English, Ada 3: the chats (Canlı Sohbet, app/english/sohbet.js), in the format of islands/english-1/sohbetler.js. kim names the
// one heard when it is not karsi: Efe's father (Mehmet), his aunt (Ayşe) and baby Defne speak on the left with their own avatars,
// and the child answers as Ela all the same. An adım with no duy (Defne's babble, which means nothing) has no listening step.
// Progress is saved against 'english-3/sohbet-<id>:<n>' and ':<n>c': only ever append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-3'] = {
  // Aile, 5. etap: Ela visits Efe and meets his father, his aunt and baby Defne. The child tells he from she by the name
  aile: {
    ad: 'Efe’nin Ailesi',
    karsi: 'efe', ben: 'ela',
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' },
      baba: { ad: 'Mehmet', avatar: 'avatar-baba', renk: '#d7f0d2', ses: 'b' },
      hala: { ad: 'Ayşe', avatar: 'avatar-hala', renk: '#ffd8c9', ses: 'a' },
      defne: { ad: 'Defne', avatar: 'avatar-defne', renk: '#fff2b3', ses: 'a' }
    },
    adimlar: [
      { soz: 'Hi, Ela! How are you?', duy: ['Hi, Ela! How are you?', 'Hi, Ela! How old are you?', 'Bye, Ela! How are you?'],
        a: ['I am fine, thank you.', 'He is my father.', 'Good night!'] },
      { kim: 'baba', soz: 'Hello, Ela! I am Mehmet!', duy: ['Hello, Ela! I am Mehmet!', 'Hello, Efe! I am Mehmet!', 'Goodbye, Ela! I am Mehmet!'],
        a: ['Hello! Who is he?', 'Hello! Who is she?', 'Goodbye!'] },
      { soz: 'He is my father!', duy: ['He is my father!', 'He is my brother!', 'She is my mother!'],
        a: ['Nice to meet you!', 'Who is she?', 'I am hungry.'] },
      { kim: 'hala', soz: 'Hi, Ela! I am Ayşe!', duy: ['Hi, Ela! I am Ayşe!', 'Hi, Efe! I am Ayşe!', 'Bye, Ela! I am Ayşe!'],
        a: ['Hi! Who is she?', 'Hi! Who is he?', 'Bye-bye!'] },
      { soz: 'She is my aunt!', duy: ['She is my aunt!', 'He is my uncle!', 'She is my cousin!'],
        a: ['Nice to meet you!', 'He is my grandfather.', 'Yes, I am.'] },
      { kim: 'defne', bebek: true, soz: 'Ba-ba! Da-da! Ga-ga!',
        a: ['Who is she?', 'Who is he?', 'I am full.'] },
      { soz: 'This is Defne. She is a baby!', duy: ['This is Defne. She is a baby!', 'This is Nehir. She is my sister!', 'This is Defne. She is my aunt!'],
        a: ['Hello, baby Defne!', 'He is my brother.', 'See you tomorrow!'] },
      { soz: 'Goodbye, Ela! See you tomorrow!', duy: ['Goodbye, Ela! See you tomorrow!', 'Goodbye, Ela! See you later!', 'Good night, Ela! See you tomorrow!'],
        a: ['Bye-bye! Take care!', 'Hello! Welcome!', 'This is my family.'] }
    ]
  },
  // Dış Görünüş, 5. etap (the owner, 11.12.2026): Ela asks how Efe's family and friends look; the child answers as Efe. There is no
  // picture in a chat, so the wrong answers use the other pronoun: the child tells he from she by the name
  gorunus: {
    ad: 'Ela ile Sohbet',
    karsi: 'ela', ben: 'efe',
    kisiler: {
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello! How are you?", duy: ["Hello! How are you?", "Hello! How old are you?", "Goodbye! How are you?"],
        a: ["I am great!", "She is my sister.", "Goodbye, Ela!"] },
      { soz: "Is Zeynep old?", duy: ["Is Zeynep old?", "Is Zeynep tall?", "Is Emir old?"],
        a: ["No, she is not. She has curly hair.", "No, he is not. He has curly hair.", "Yes, he is. He is old."] },
      { soz: "Is Selin blonde?", duy: ["Is Selin blonde?", "Is Selin short?", "Is Nehir blonde?"],
        a: ["Yes, she is. She has blue eyes.", "Yes, he is. He has blue eyes.", "No, he is not. He is old."] },
      { soz: "Is Emir tall?", duy: ["Is Emir tall?", "Is Emir old?", "Is Defne tall?"],
        a: ["Yes, he is. He has green eyes.", "Yes, she is. She has green eyes.", "No, she is not. She is short."] },
      { soz: "Is Nehir tall?", duy: ["Is Nehir tall?", "Is Nehir old?", "Is Emir tall?"],
        a: ["No, she is not. She is short.", "No, he is not. He is short.", "Yes, he is. He is tall."] },
      { soz: "Is Defne old?", duy: ["Is Defne old?", "Is Defne tall?", "Is Selin old?"],
        a: ["No, she is not. She is young.", "No, he is not. He is young.", "Yes, he is. He is old."] },
      { soz: "Are you tall?", duy: ["Are you tall?", "Are you happy?", "Is Emir tall?"],
        a: ["No, I am not. Emir is tall!", "Yes, she is. She is tall!", "No, he is not. He is old."] },
      { soz: "Thank you! Goodbye!", duy: ["Thank you! Goodbye!", "Thank you! Hello!", "Hello! How are you?"],
        a: ["Goodbye, Ela! See you later!", "Hello, Ela! Welcome!", "Good morning, Ela!"] }
    ]
  },
  // Kişilik, 4. etap (the owner, 12.12.2026): Efe shows Zeynep his family's photos and she asks what they are like; the child
  // answers as Efe. The uncle has no name: he is "he". Wrong answers use the other pronoun, or answer Who is …? for What is … like?
  kisilik: {
    ad: 'Zeynep’in Soruları',
    karsi: 'zeynep', ben: 'efe',
    kisiler: {
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: 'Hi, Efe! How are you?', duy: ['Hi, Efe! How are you?', 'Hi, Efe! How old are you?', 'Bye, Efe! How are you?'],
        a: ['I am fine, thank you.', 'He is my uncle.', 'Goodbye, Zeynep!'] },
      { soz: 'Who is he?', duy: ['Who is he?', 'Who is she?', 'What is he like?'],
        a: ['He is my uncle.', 'She is my aunt.', 'He is very brave.'] },
      { soz: 'What is he like?', duy: ['What is he like?', 'What is she like?', 'Who is he?'],
        a: ['He is brave. He is very helpful!', 'She is brave. She is very helpful!', 'He is my uncle.'] },
      { soz: 'Is Nehir shy?', duy: ['Is Nehir shy?', 'Is Nehir lazy?', 'Is Emir shy?'],
        a: ['No, she is not. She is very friendly!', 'No, he is not. He is very friendly!', 'Yes, it is.'] },
      { soz: 'What is she like?', duy: ['What is she like?', 'What is he like?', 'Who is she?'],
        a: ['She is quiet. She is very kind.', 'He is quiet. He is very kind.', 'She is my sister.'] },
      { soz: 'Is Emir funny?', duy: ['Is Emir funny?', 'Is Emir lazy?', 'Is Nehir funny?'],
        a: ['Yes, he is. He is very clever!', 'Yes, she is. She is very clever!', 'Yes, I am.'] },
      { soz: 'Is Pamuk lazy?', duy: ['Is Pamuk lazy?', 'Is Pamuk shy?', 'Is Emir lazy?'],
        a: ['Yes, it is. It is very lazy!', 'Yes, she is. She is very lazy!', 'No, he is not.'] },
      { soz: 'Are you lazy?', duy: ['Are you lazy?', 'Are you happy?', 'Is Pamuk lazy?'],
        a: ['No, I am not. I am hardworking!', 'No, he is not. He is hardworking!', 'Yes, it is. It is lazy!'] },
      { soz: 'Thank you, Efe! See you tomorrow!', duy: ['Thank you, Efe! See you tomorrow!', 'Thank you, Efe! See you later!', 'Hello, Efe! See you tomorrow!'],
        a: ['You’re welcome! Bye-bye!', 'Hello! Welcome!', 'Good morning, Zeynep!'] }
    ]
  }
};
