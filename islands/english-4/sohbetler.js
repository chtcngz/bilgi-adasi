// English, Ada 4: the chats (Canlı Sohbet, app/english/sohbet.js), in the format of islands/english-3/sohbetler.js. Progress is saved
// against 'english-4/sohbet-<id>:<n>' and ':<n>c': only ever append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-4'] = {
  // Yüz, 4. etap (the owner, 14.12.2026): Ela asks Efe about the faces of everyone around them; the child answers as Efe. There is no
  // picture in a chat, so the wrong answers use another possessive (my / her / his / our / their / your) or another part of the face
  // for the same sentence: the child tells whose face it is by the name. 9 adım (the owner, 15.12.2026: the step about their eyebrows
  // was taken out); ears, eyebrows and their are asked in the etap's balon questions and the story; the scenes are not the balon ones
  yuz: {
    ad: 'Ela ile Sohbet',
    karsi: 'ela', ben: 'efe',
    kisiler: {
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: 'Hello, Efe! How are you?', duy: ['Hello, Efe! How are you?', 'Hello, Efe! How old are you?', 'Goodbye, Efe! How are you?'],
        a: ['Hi, Ela! I am great, thank you.', 'Goodbye, Ela!', 'My eyes are brown.'] },
      { soz: 'I am cold!', duy: ['I am cold!', 'I am hot!', 'I am hungry!'],
        a: ['Are your cheeks red?', 'Are my cheeks red?', 'Are his cheeks red?'] },
      { soz: 'Yes, they are! Is your face cold?', duy: ['Yes, they are! Is your face cold?', 'Yes, they are! Is your nose cold?', 'No, they are not! Is your face cold?'],
        a: ['No, it is not. My face is hot!', 'No, it is not. Her face is hot!', 'No, it is not. My nose is hot!'] },
      { soz: 'My eyes are brown. Are your eyes brown?', duy: ['My eyes are brown. Are your eyes brown?', 'My eyes are blue. Are your eyes brown?', 'My eyes are brown. Are his eyes brown?'],
        a: ['Yes, they are. Our eyes are brown!', 'Yes, they are. Their eyes are brown!', 'Yes, they are. Our ears are brown!'] },
      { soz: 'Emir has green eyes. Are his eyes big?', duy: ['Emir has green eyes. Are his eyes big?', 'Emir has blue eyes. Are his eyes big?', 'Emir has green eyes. Are his ears big?'],
        a: ['Yes, they are. His eyes are big!', 'Yes, they are. Her eyes are big!', 'Yes, they are. His ears are big!'] },
      { soz: 'Defne is a baby. Is her mouth small?', duy: ['Defne is a baby. Is her mouth small?', 'Defne is a baby. Is her mouth big?', 'Defne is a baby. Is his mouth small?'],
        a: ['Yes, it is. Her mouth is small!', 'Yes, it is. His mouth is small!', 'Yes, it is. Her nose is small!'] },
      { soz: 'Pamuk is white! Is its nose small?', duy: ['Pamuk is white! Is its nose small?', 'Pamuk is black! Is its nose small?', 'Pamuk is white! Is its mouth small?'],
        a: ['Yes, it is. Its nose is small!', 'Yes, it is. His nose is small!', 'Yes, it is. Its mouth is small!'] },
      { soz: 'Are your teeth white?', duy: ['Are your teeth white?', 'Are your ears white?', 'Are their teeth white?'],
        a: ['Yes, they are. My teeth are white!', 'Yes, they are. Your teeth are white!', 'Yes, they are. My ears are white!'] },
      { soz: 'Thank you, Efe! See you tomorrow!', duy: ['Thank you, Efe! See you tomorrow!', 'Thank you, Efe! See you later!', 'Hello, Efe! See you tomorrow!'],
        a: ['You’re welcome! Bye-bye!', 'Hello! Welcome!', 'Good morning, Ela!'] }
    ]
  },
  // Baş ve Gövde, 4. etap (the owner, 15.12.2026): after the warm-up Zeynep calls Efe; the child answers as Efe. No picture, so the
  // wrong answers use another possessive or another part of the body; the sentences are not the balon questions' or the story's
  govde: {
    ad: 'Zeynep ile Sohbet',
    karsi: 'zeynep', ben: 'efe',
    kisiler: {
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: 'Hello, Efe! How are you?', duy: ['Hello, Efe! How are you?', 'Hello, Efe! How old are you?', 'Goodbye, Efe! How are you?'],
        a: ['Hi, Zeynep! I am good, thank you.', 'Goodbye, Zeynep!', 'My name is Efe.'] },
      { soz: 'Are you tired?', duy: ['Are you tired?', 'Are you hungry?', 'Is he tired?'],
        a: ['No, I am not. My body is strong!', 'No, I am not. Your body is strong!', 'No, I am not. My neck is strong!'] },
      { soz: 'Is your head hot?', duy: ['Is your head hot?', 'Is your back hot?', 'Is your head cold?'],
        a: ['No, it is not. I feel good!', 'No, it is not. I feel hot!', 'Yes, it is. I feel good!'] },
      { soz: 'Is your back okay?', duy: ['Is your back okay?', 'Is your neck okay?', 'Is his back okay?'],
        a: ['Yes, it is. My back is okay.', 'Yes, it is. Your back is okay.', 'Yes, it is. My neck is okay.'] },
      { soz: 'Are you hungry?', duy: ['Are you hungry?', 'Are you tired?', 'Is he hungry?'],
        a: ['No, I am not. My stomach is full!', 'No, I am not. His stomach is full!', 'No, I am not. My chest is full!'] },
      { soz: 'How is your uncle?', duy: ['How is your uncle?', 'Who is your uncle?', 'How old is your uncle?'],
        a: ['He is fine, thank you.', 'She is fine, thank you.', 'He is my uncle.'] },
      { soz: 'What is he like?', duy: ['What is he like?', 'What is she like?', 'Who is he?'],
        a: ['He is very strong. His shoulders are big!', 'He is very strong. Her shoulders are big!', 'He is very strong. His back is big!'] },
      { soz: 'Pamuk is white! Is its chest white?', duy: ['Pamuk is white! Is its chest white?', 'Pamuk is black! Is its chest white?', 'Pamuk is white! Is its back white?'],
        a: ['Yes, it is. Its chest is white.', 'Yes, it is. His chest is white.', 'Yes, it is. Its back is white.'] },
      { soz: 'Is its neck black?', duy: ['Is its neck black?', 'Is its head black?', 'Is its neck white?'],
        a: ['No, it is not. Its body is white!', 'No, it is not. Her body is white!', 'No, it is not. Its head is white!'] },
      { soz: 'Thank you, Efe! See you tomorrow!', duy: ['Thank you, Efe! See you tomorrow!', 'Thank you, Efe! See you later!', 'Hello, Efe! See you tomorrow!'],
        a: ['You’re welcome! Bye-bye!', 'Hello! Welcome!', 'Good morning, Zeynep!'] }
    ]
  },
  // Kollar ve Bacaklar, 4. etap (the owner's chat, 18.12.2026): Hala calls Efe in the evening and asks about his and his family's
  // arms and legs; the child answers as Efe. No picture, so the wrong answers use another possessive or pronoun (my / her / his /
  // our / their / its, she / he / it); Defne's 's is not taught yet (Ada 8), so step 8 says "Defne is a baby. Are her fingers small?"
  kollar: {
    ad: 'Halayla Sohbet',
    karsi: 'hala', ben: 'efe',
    kisiler: {
      hala: { ad: 'Hala', avatar: 'avatar-hala', renk: '#ffd6cc', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: 'Good evening, Efe! How are you?', duy: ['Good evening, Efe! How are you?', 'Good morning, Efe! How are you?', 'Good evening, Efe! How old are you?'],
        a: ['I am good, thank you.', 'Goodbye, Aunt!', 'Good morning!'] },
      { soz: 'Are your hands dirty?', duy: ['Are your hands dirty?', 'Are your feet dirty?', 'Are your hands cold?'],
        a: ['No, my hands are clean.', 'No, her hands are clean.', 'No, his hands are clean.'] },
      { soz: 'And your elbows?', duy: ['And your elbows?', 'And your knees?', 'And his elbows?'],
        a: ['My elbows are clean, too.', 'His elbows are clean, too.', 'Their elbows are clean, too.'] },
      { soz: 'Are your feet cold?', duy: ['Are your feet cold?', 'Are your toes cold?', 'Are your feet clean?'],
        a: ['No, my feet are hot.', 'No, her feet are hot.', 'No, our feet are hot.'] },
      { soz: 'Are Nehir and Emir clean?', duy: ['Are Nehir and Emir clean?', 'Are Nehir and Emir cold?', 'Are Nehir and Defne clean?'],
        a: ['No! Their knees are dirty.', 'No! Our knees are dirty.', 'No! His knees are dirty.'] },
      { soz: 'Is Emir strong?', duy: ['Is Emir strong?', 'Is Emir tall?', 'Is Nehir strong?'],
        a: ['Yes! His arms are strong.', 'Yes! Her arms are strong.', 'Yes! Its arms are strong.'] },
      { soz: 'Is Nehir okay? Are her toes cold?', duy: ['Is Nehir okay? Are her toes cold?', 'Is Nehir okay? Are her feet cold?', 'Is Nehir okay? Are her toes clean?'],
        a: ['She is okay. Her toes are hot.', 'He is okay. His toes are hot.', 'She is okay. My toes are hot.'] },
      { soz: 'Defne is a baby. Are her fingers small?', duy: ['Defne is a baby. Are her fingers small?', 'Defne is a baby. Are her fingers big?', 'Defne is a baby. Are her toes small?'],
        a: ['Yes! She has small fingers.', 'Yes! He has small fingers.', 'Yes! She has small toes.'] },
      { soz: 'How is Pamuk? Are its legs short?', duy: ['How is Pamuk? Are its legs short?', 'How is Pamuk? Are its legs long?', 'How is Emir? Are his legs short?'],
        a: ['It is fine. Its legs are short.', 'It is fine. Their legs are short.', 'They are fine. Their legs are short.'] },
      { soz: 'Thank you, Efe! Good night!', duy: ['Thank you, Efe! Good night!', 'Thank you, Efe! Good morning!', 'Hello, Efe! Good night!'],
        a: ['Good night!', 'Good morning!', 'Hello!'] }
    ]
  },
  // Hareket Et!, 4. etap (the owner, 18.12.2026): Selin phones Efe in the evening, after Defne's first clap at Babaanne's; one short
  // sentence a line. Her hands and toes are cold (clap, move), and Selin says good night (close: Efe is the sleepy one). The child answers as Efe. 10 adım.
  hareket: {
    ad: 'Selin’le Sohbet',
    karsi: 'selin', ben: 'efe',
    kisiler: {
      selin: { ad: 'Selin', avatar: 'avatar-selin', renk: '#e3f0d0', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: 'How are you, Efe?', duy: ['How are you, Efe?', 'How old are you, Efe?', 'How are you, Ela?'],
        a: ['I am great, thank you!', 'I am nine years old.', 'Goodbye, Selin!'] },
      { soz: 'How is our grandmother?', duy: ['How is our grandmother?', 'How is our grandfather?', 'How is your grandmother?'],
        a: ['She is fine.', 'He is fine.', 'It is fine.'] },
      { soz: 'And Defne?', duy: ['And Defne?', 'And Nehir?', 'And Pamuk?'],
        a: ['She is very happy!', 'He is very happy!', 'They are very happy!'] },
      { soz: 'Is she hungry?', duy: ['Is she hungry?', 'Is she happy?', 'Is he hungry?'],
        a: ['No, she is sleepy.', 'No, he is sleepy.', 'Yes, she is sleepy.'] },
      { soz: 'My hands are cold, Efe!', duy: ['My hands are cold, Efe!', 'My hands are hot, Efe!', 'My feet are cold, Efe!'],
        a: ['Clap your hands, Selin!', 'Clap your ears, Selin!', 'Clap your teeth, Selin!'] },
      { soz: 'My toes are cold!', duy: ['My toes are cold!', 'My toes are hot!', 'My fingers are cold!'],
        a: ['Move your toes!', 'Clap your toes!', 'Open your toes!'] },
      { soz: 'Are you cold?', duy: ['Are you cold?', 'Are you hot?', 'Are you tired?'],
        a: ['No, I am not.', 'No, you are not.', 'No, he is not.'] },
      { soz: 'Are Ela and Zeynep tired?', duy: ['Are Ela and Zeynep tired?', 'Are Ela and Zeynep happy?', 'Are Ela and Defne tired?'],
        a: ['Yes, they are.', 'Yes, we are.', 'Yes, she is.'] },
      { soz: 'Are you sleepy?', duy: ['Are you sleepy?', 'Are you hungry?', 'Are you happy?'],
        a: ['Yes, I am.', 'Yes, you are.', 'Yes, she is.'] },
      { soz: 'Close your eyes! Good night, Efe!', duy: ['Close your eyes! Good night, Efe!', 'Open your eyes! Good night, Efe!', 'Close your eyes! Good morning, Efe!'],
        a: ['Good night, Selin!', 'Good morning, Selin!', 'Hello, Selin!'] }
    ]
  }
};
