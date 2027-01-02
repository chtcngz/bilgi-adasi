// English, Ada 8: the voice chats (Canlı Sohbet, app/english/sohbet.js; see app/islands/english-6/sohbetler.js for the fields).
// Progress is saved against the adım's position: only ever append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-8'] = {
  // Çantalar Karıştı (Okul Eşyaları etap 4): a phone call, the two do not see each other: Ela opens the bag at home and finds somebody else's things; the child answers for Efe, still in the classroom, who knows Zeynep by the star eraser (as in Kitap Kulesi)
  esyalar: {
    ad: 'Çantalar Karıştı',
    giris: 'Ela eve geldi ve çantasını açtı. Ama içindekiler onun değil! Efe hâlâ sınıfta. Ela onu arıyor. Efe’nin yerine sen konuş.',
    karsi: 'ela', ben: 'efe',
    kisiler: {
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Efe! I am very surprised!", duy: ["Hello, Efe! I am very surprised!", "Hello, Efe! I am very sleepy!", "Hello, Efe! I am very hungry!"],
        a: ["Hello, Ela! Are you okay?", "Hello, Selin! Are you okay?", "Hello, Zeynep! Are you okay?"] },
      { soz: "There is a ruler in my bag. It is not my ruler!", duy: ["There is a ruler in my bag. It is not my ruler!", "There is a ruler on my bag. It is not my ruler!", "There is a ruler in my bag. It is my ruler!"],
        a: ["Is the ruler long or short?", "Is the pencil long or short?", "Is the eraser long or short?"] },
      { soz: "It is very long. There are scissors, too!", duy: ["It is very long. There are scissors, too!", "It is very short. There are scissors, too!", "It is very long. There are pencils, too!"],
        a: ["Whose scissors are they, Ela?", "Whose pencils are they, Ela?", "Whose books are they, Ela?"] },
      { soz: "They are very big. My scissors are small.", duy: ["They are very big. My scissors are small.", "They are very old. My scissors are small.", "They are very big. My scissors are new."],
        a: ["Are there pencils, too?", "Are there scissors, too?", "Are there desks, too?"] },
      { soz: "Yes, there are. They are black.", duy: ["Yes, there are. They are black.", "Yes, there are. They are blue.", "Yes, there are. They are red."],
        a: ["Black pencils! My pencil is red.", "Black rulers! My pencil is red.", "Black scissors! My pencil is red."] },
      { soz: "There is a yellow jacket, too!", duy: ["There is a yellow jacket, too!", "There is a yellow skirt, too!", "There is a green jacket, too!"],
        a: ["Whose jacket is it, Ela?", "Whose skirt is it, Ela?", "Whose book is it, Ela?"] },
      { soz: "It is not my jacket! There are socks, too!", duy: ["It is not my jacket! There are socks, too!", "It is my jacket! There are socks, too!", "It is not my jacket! There are shoes, too!"],
        a: ["Is there an eraser, too?", "Is there a ruler, too?", "Is there a jacket, too?"] },
      { soz: "Yes, there is. It is a star!", duy: ["Yes, there is. It is a star!", "Yes, there is. It is a heart!", "Yes, there is. It is a circle!"],
        a: ["A star! It is Zeynep's bag, Ela!", "A star! It is my bag, Ela!", "A star! It is Zeynep's desk, Ela!"] },
      { soz: "It is not my bag! Where is my bag, Efe?", duy: ["It is not my bag! Where is my bag, Efe?", "It is not my bag! Where is my book, Efe?", "It is not my bag! Where is your bag, Efe?"],
        a: ["Your bag is here! It is next to the board.", "My bag is here! It is next to the board.", "Your ruler is here! It is next to the board."] },
      { soz: "Thank you, Efe! You are very clever!", duy: ["Thank you, Efe! You are very clever!", "Thank you, Efe! You are very funny!", "Thank you, Efe! You are very fast!"],
        a: ["You are welcome! See you tomorrow, Ela!", "You are hungry! See you tomorrow, Ela!", "You are welcome! See you tomorrow, Zeynep!"] }
    ]
  },
  // Neredesin? (Okulu Gezelim etap 4): a toy walkie-talkie at break time, the two do not see each other: Ela and Zeynep agree on the library, Ela gets thirsty and goes to the canteen, they miss each other and meet in the classroom; the child answers for Zeynep, who finds Elif in the library
  gezelim: {
    ad: 'Neredesin?',
    giris: 'Teneffüs başladı! Ela ile Zeynep oyuncak telsizle konuşuyor. Zeynep oyun alanında. Zeynep’in yerine sen konuş.',
    karsi: 'ela', ben: 'zeynep',
    kisiler: {
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Zeynep! Where are you?", duy: ["Hello, Zeynep! Where are you?", "Hello, Zeynep! How are you?", "Hello, Zeynep! Who are you?"],
        a: ["Hello, Ela! I am in the playground.", "Hello, Ela! I am in the canteen.", "Hello, Ela! I am in the classroom."] },
      { soz: "How many students are there, Zeynep?", duy: ["How many students are there, Zeynep?", "How many teachers are there, Zeynep?", "How many trees are there, Zeynep?"],
        a: ["There are ten students. They are running!", "There are ten teachers. They are running!", "There are ten books. They are running!"] },
      { soz: "Are you tired? Let's go to the library!", duy: ["Are you tired? Let's go to the library!", "Are you tired? Let's go to the garden!", "Are you sad? Let's go to the library!"],
        a: ["Good idea! The library is very quiet.", "Good idea! The library is very dirty.", "Good idea! The library is very hungry."] },
      { soz: "I am very thirsty, Zeynep!", duy: ["I am very thirsty, Zeynep!", "I am very hungry, Zeynep!", "I am very sleepy, Zeynep!"],
        a: ["There is lemonade in the canteen, Ela!", "There is bread in the canteen, Ela!", "There is cheese in the canteen, Ela!"] },
      { soz: "I am in the canteen! Are you in the library?", duy: ["I am in the canteen! Are you in the library?", "I am in the classroom! Are you in the library?", "I am in the canteen! Are you in the playground?"],
        a: ["Yes, I am! Our school is very big!", "Yes, I am! Our school is very small!", "Yes, I am! Our desk is very big!"] },
      { soz: "Where is Elif, Zeynep?", duy: ["Where is Elif, Zeynep?", "Where is Efe, Zeynep?", "How is Elif, Zeynep?"],
        a: ["She is here! She is very hardworking!", "He is here! He is very hardworking!", "They are here! They are very hardworking!"] },
      { soz: "There are four pears on the table! Are you hungry?", duy: ["There are four pears on the table! Are you hungry?", "There are five pears on the table! Are you hungry?", "There are four pears on the table! Are you thirsty?"],
        a: ["Yes, I am. Two pears, please!", "Yes, I am. Two plates, please!", "Yes, I am. Two pencils, please!"] },
      { soz: "Okay! Where is our teacher?", duy: ["Okay! Where is our teacher?", "Okay! Where is our canteen?", "Okay! Who is our teacher?"],
        a: ["She is in our classroom.", "She is in our kitchen.", "She is in our bedroom."] },
      { soz: "Let's go to the classroom, Zeynep!", duy: ["Let's go to the classroom, Zeynep!", "Let's go to the garden, Zeynep!", "Let's go to the library, Zeynep!"],
        a: ["Yes, let's go! I am very hungry!", "Yes, let's go! I am very sleepy!", "Yes, let's go! I am very sad!"] },
      { soz: "See you soon, Zeynep!", duy: ["See you soon, Zeynep!", "Good night, Zeynep!", "Thank you, Zeynep!"],
        a: ["See you soon, Ela!", "See you soon, Elif!", "See you soon, Selin!"] }
    ]
  },
  // Sınıfta Kedi Var! (Sınıfta etap 4): a phone call, the two do not see each other: Ela is sick at home, Efe calls from the classroom at break time and a cat comes in; the child answers for Ela
  sinifta: {
    ad: 'Sınıfta Kedi Var!',
    giris: 'Ela hasta, bugün evde. Efe teneffüste onu sınıftan arıyor. Ela’nın yerine sen konuş.',
    karsi: 'efe', ben: 'ela',
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' }
    },
    adimlar: [
      { soz: "Hello, Ela! How are you?", duy: ["Hello, Ela! How are you?", "Hello, Ela! Where are you?", "Hello, Ela! Who are you?"],
        a: ["I am sick, Efe. I am in my bed.", "I am sick, Efe. I am in my bag.", "I am sick, Efe. I am in my wardrobe."] },
      { soz: "Are you sleeping, Ela?", duy: ["Are you sleeping, Ela?", "Are you eating, Ela?", "Are you drawing, Ela?"],
        a: ["No, I am not. I am reading my book.", "No, I am not. I am reading my chair.", "No, I am not. I am reading my bed."] },
      { soz: "Zeynep is drawing a flower on the board!", duy: ["Zeynep is drawing a flower on the board!", "Zeynep is drawing a tree on the board!", "Zeynep is drawing a flower on the desk!"],
        a: ["What is Nehir doing, Efe?", "What is Zeynep doing, Efe?", "What is Ela doing, Efe?"] },
      { soz: "She is writing her name.", duy: ["She is writing her name.", "She is writing my name.", "She is writing your name."],
        a: ["What are you doing, Efe?", "What are you doing, Nehir?", "What are you doing, Zeynep?"] },
      { soz: "Listen, Ela! There is a cat in the classroom!", duy: ["Listen, Ela! There is a cat in the classroom!", "Listen, Ela! There is a cat in the library!", "Listen, Ela! There is a duck in the classroom!"],
        a: ["A cat! Where is the cat, Efe?", "A cat! Where is the ruler, Efe?", "A cat! Where is the teacher, Efe?"] },
      { soz: "It is under my chair!", duy: ["It is under my chair!", "It is on my chair!", "It is under my desk!"],
        a: ["Do not touch its tail, Efe!", "Do not touch its ruler, Efe!", "Do not touch its board, Efe!"] },
      { soz: "The cat is running! I am running, too!", duy: ["The cat is running! I am running, too!", "The cat is sleeping! I am running, too!", "The cat is running! I am jumping, too!"],
        a: ["Sit down, Efe! Do not run in the classroom!", "Sit down, Efe! Do not sleep in the classroom!", "Sit down, Efe! Do not read in the classroom!"] },
      { soz: "Okay! It is sleeping on my knees!", duy: ["Okay! It is sleeping on my knees!", "Okay! It is sleeping on my desk!", "Okay! It is eating on my knees!"],
        a: ["Do not stand up, Efe!", "Do not sit down, Efe!", "Do not listen, Efe!"] },
      { soz: "Our teacher is here, Ela!", duy: ["Our teacher is here, Ela!", "Our cat is here, Ela!", "Our student is here, Ela!"],
        a: ["Is she angry, Efe?", "Is she curly, Efe?", "Is she square, Efe?"] },
      { soz: "No, she is not. The cat is our new student!", duy: ["No, she is not. The cat is our new student!", "No, she is not. The cat is our new teacher!", "No, she is not. The cat is our old student!"],
        a: ["Listen and write, Efe! See you soon!", "Listen and run, Efe! See you soon!", "Listen and jump, Efe! See you soon!"] }
    ]
  },
  // Bizim Takım (Teneffüste etap 4): a phone call, the two do not see each other: Emir, in his garden, looks for players and asks his cousin Selin who can throw, catch and kick; his shoes fly off and Grandfather, who can walk and not run, catches them; the child answers for Selin
  teneffus: {
    ad: 'Bizim Takım',
    giris: 'Emir bahçede oyun kuruyor ama oyuncu eksik. Kuzeni Selin’i telefonla arıyor. Selin’in yerine sen konuş.',
    karsi: 'emir', ben: 'selin',
    kisiler: {
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc', ses: 'b' },
      selin: { ad: 'Selin', avatar: 'avatar-selin', renk: '#e6dcff', ses: 'a' }
    },
    adimlar: [
      { soz: "Hello, Selin! Let's play in our garden!", duy: ["Hello, Selin! Let's play in our garden!", "Hello, Selin! Let's play in our kitchen!", "Hello, Selin! Let's read in our garden!"],
        a: ["Hello, Emir! Can Efe play, too?", "Hello, Emir! Can Efe sleep, too?", "Hello, Emir! Can Efe fly, too?"] },
      { soz: "Yes, he can. Can you throw, Selin?", duy: ["Yes, he can. Can you throw, Selin?", "Yes, he can. Can you kick, Selin?", "Yes, he can. Can you walk, Selin?"],
        a: ["Yes, I can! My arms are very strong.", "Yes, I can! My cheeks are very strong.", "Yes, I can! My eyebrows are very strong."] },
      { soz: "Who can catch, Selin?", duy: ["Who can catch, Selin?", "Who can kick, Selin?", "Who can walk, Selin?"],
        a: ["Elif can catch! She is very fast.", "Elif can catch! She is very slow.", "Elif can catch! She is very sleepy."] },
      { soz: "Is Elif your friend?", duy: ["Is Elif your friend?", "Is Elif your teacher?", "Is Elif your sister?"],
        a: ["Yes, she is. She is in my school!", "Yes, she is. She is in my bag!", "Yes, she is. She is in my fridge!"] },
      { soz: "Can she kick, Selin?", duy: ["Can she kick, Selin?", "Can she throw, Selin?", "Can she walk, Selin?"],
        a: ["No, she cannot. Can you kick, Emir?", "No, she cannot. Can you sleep, Emir?", "No, she cannot. Can you swim, Emir?"] },
      { soz: "Yes, I can! Where are my shoes?", duy: ["Yes, I can! Where are my shoes?", "Yes, I can! Where are my trousers?", "Yes, I can! Where are my glasses?"],
        a: ["Are they under the tree, Emir?", "Are they under the fridge, Emir?", "Are they under the sofa, Emir?"] },
      { soz: "No, they are here! Our grandfather can catch!", duy: ["No, they are here! Our grandfather can catch!", "No, they are here! Our grandfather can kick!", "No, they are here! Our grandfather can walk!"],
        a: ["He is very funny! Can he run, too?", "He is very funny! Can he fly, too?", "He is very square! Can he run, too?"] },
      { soz: "No, he cannot. He can walk!", duy: ["No, he cannot. He can walk!", "No, he cannot. He can throw!", "No, he cannot. He can kick!"],
        a: ["Do not run, Emir! Let's walk!", "Do not run, Emir! Let's fly!", "Do not run, Emir! Let's swim!"] },
      { soz: "Good idea! There is watermelon on the table!", duy: ["Good idea! There is watermelon on the table!", "Good idea! There is salad on the table!", "Good idea! There is watermelon under the table!"],
        a: ["I like watermelon! I am very hungry.", "I like shoes! I am very hungry.", "I like onions! I am very hungry."] },
      { soz: "Are you walking, Selin?", duy: ["Are you walking, Selin?", "Are you sleeping, Selin?", "Are you reading, Selin?"],
        a: ["Yes, my mother and I are walking. See you soon!", "Yes, my mother and I are sleeping. See you soon!", "Yes, my mother and I are drawing. See you soon!"] }
    ]
  }
};
