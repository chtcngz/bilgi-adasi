// English, Ada 7: the voice chats (Canlı Sohbet, app/english/sohbet.js; see app/islands/english-6/sohbetler.js for the fields).
// Teyzenin Yeni Evi (the owner, 25.12.2026; Odalar etap 4): a phone call, the two do not see each other (no this, no look). Teyze has moved
// house; the child speaks as Emir and asks about it, then helps to find her dog. giris tells the situation before the first adım.
// Progress is saved against the adım's position: only ever append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-7'] = {
  odalar: {
    ad: 'Teyzenin Yeni Evi',
    giris: 'Teyze yeni evine taşındı. Emir onu arıyor, evi çok merak ediyor! Emir’in yerine sen konuş.',
    karsi: 'teyze', ben: 'emir',
    kisiler: {
      teyze: { ad: 'Teyze', avatar: 'avatar-teyze', renk: '#cdeeea', ses: 'a' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Emir! How are you?", duy: ["Hello, Emir! How are you?", "Hello, Emir! Who are you?", "Hello, Efe! How are you?"],
        a: ["I am fine, thank you! Is your house big?", "You are fine, thank you! Is your house big?", "I am fine, thank you! Is your house hungry?"] },
      { soz: "Yes, it is! I am very happy!", duy: ["Yes, it is! I am very happy!", "Yes, it is! I am very hungry!", "No, it is not! I am very happy!"],
        a: ["How many rooms, Aunt?", "How many rooms, Uncle?", "How many noses, Aunt?"] },
      { soz: "Five rooms and two bathrooms!", duy: ["Five rooms and two bathrooms!", "Five rooms and four bathrooms!", "Nine rooms and two bathrooms!"],
        a: ["What colour is your bedroom?", "What colour is my bedroom?", "What colour is your milk?"] },
      { soz: "It is purple. My garden is big, too!", duy: ["It is purple. My garden is big, too!", "It is purple. My garden is small, too!", "It is yellow. My garden is big, too!"],
        a: ["I like gardens! How many trees?", "I like gardens! How many tails?", "I like gardens! How many bathrooms?"] },
      { soz: "Three trees! I have a dog, too!", duy: ["Three trees! I have a dog, too!", "Three trees! I have a cat, too!", "Two trees! I have a dog, too!"],
        a: ["A dog! What is it doing?", "A cat! What is it doing?", "A tree! What is it doing?"] },
      { soz: "Where is my dog? I am worried!", duy: ["Where is my dog? I am worried!", "Where is my bag? I am worried!", "Where is my dog? I am angry!"],
        a: ["Is it in the kitchen?", "Is it in my kitchen?", "Are you in the kitchen?"] },
      { soz: "No, it is not. My shoes are not in the living room!", duy: ["No, it is not. My shoes are not in the living room!", "No, it is not. My shoes are not in the bedroom!", "No, it is not. My bags are not in the living room!"],
        a: ["Is your dog eating your shoes?", "Is your dog eating my shoes?", "Is your dog eating your house?"] },
      { soz: "Yes! It is in the bathroom!", duy: ["Yes! It is in the bathroom!", "Yes! It is in the bedroom!", "No! It is in the bathroom!"],
        a: ["Your dog is very funny, Aunt!", "My dog is very funny, Aunt!", "Your tree is very funny, Aunt!"] },
      { soz: "Are you hungry, Emir?", duy: ["Are you hungry, Emir?", "Are you angry, Emir?", "Are you hungry, Efe?"],
        a: ["Yes, I am! I want a big cookie!", "No, I am not! I want a big cookie!", "Yes, I am! I want a big tree!"] },
      { soz: "Two cookies, Emir! See you!", duy: ["Two cookies, Emir! See you!", "Two cookies, Emir! Goodbye!", "Two bananas, Emir! See you!"],
        a: ["Thank you, Aunt! See you!", "Thank you, Aunt! Hello!", "No, thank you, Aunt! See you!"] }
    ]
  },
  // Zeynep'in Çay Partisi (the owner, 25.12.2026; Mutfak etap 4): Ela calls before she comes to Zeynep's tea party; Emir and Nehir come too, so the
  // table for two becomes one for four. The child speaks as Zeynep
  mutfak: {
    ad: 'Zeynep’in Çay Partisi',
    giris: 'Zeynep evinde çay partisi hazırlıyor. Ela onu telefonla arıyor. Zeynep’in yerine sen konuş.',
    karsi: 'ela', ben: 'zeynep',
    kisiler: {
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Zeynep! Where are you?", duy: ["Hello, Zeynep! Where are you?", "Hello, Zeynep! Who are you?", "Hello, Zeynep! How are you?"],
        a: ["Hi, Ela! I am in the kitchen.", "Hi, Ela! You are in the kitchen.", "Hi, Ela! I am in the fridge."] },
      { soz: "Is the cake in the fridge?", duy: ["Is the cake in the fridge?", "Is the cake on the fridge?", "Is the cat in the fridge?"],
        a: ["Yes, it is! It is next to the milk.", "No, it is not! It is next to the milk.", "Yes, it is! It is next to the lions."] },
      { soz: "I like cake! How many cups?", duy: ["I like cake! How many cups?", "I like cake! How many cats?", "I like tea! How many cups?"],
        a: ["Two cups and two plates.", "Two cups and two bathrooms.", "Two dogs and two plates."] },
      { soz: "Emir and Nehir are in my house. They are hungry!", duy: ["Emir and Nehir are in my house. They are hungry!", "Emir and Nehir are in my garden. They are hungry!", "Emir and Nehir are in my house. They are angry!"],
        a: ["Okay! Four plates and four forks!", "Okay! One plate and four forks!", "Okay! Four plates and four noses!"] },
      { soz: "How many chairs, Zeynep?", duy: ["How many chairs, Zeynep?", "How many carrots, Zeynep?", "How many plates, Zeynep?"],
        a: ["Three chairs. My chair is in the garden!", "Three chairs. My chair is in the milk!", "Three elephants. My chair is in the garden!"] },
      { soz: "Nehir is six years old. No tea, please!", duy: ["Nehir is six years old. No tea, please!", "Nehir is five years old. No tea, please!", "Nehir is six years old. No milk, please!"],
        a: ["Okay! Her milk is in the small glass.", "Okay! His milk is in the small glass.", "Okay! Her milk is in the small bag."] },
      { soz: "Are the spoons next to the forks?", duy: ["Are the spoons next to the forks?", "Are the spoons under the forks?", "Are the spoons next to the cups?"],
        a: ["No, they are not. They are on the plates.", "Yes, they are. They are on the plates.", "No, they are not. They are on the horses."] },
      { soz: "What is your mother doing?", duy: ["What is your mother doing?", "What is your father doing?", "What is your brother doing?"],
        a: ["She is eating my cookies!", "She is eating my spoons!", "He is eating my cookies!"] },
      { soz: "That is very funny! I have six cookies.", duy: ["That is very funny! I have six cookies.", "That is very funny! I have two cookies.", "That is very funny! I have six eggs."],
        a: ["Thank you, Ela! I like your cookies!", "Thank you, Ela! I like your spoons!", "Thank you, Emir! I like your cookies!"] },
      { soz: "We are hungry! See you, Zeynep!", duy: ["We are hungry! See you, Zeynep!", "We are happy! See you, Zeynep!", "We are hungry! See you, Nehir!"],
        a: ["See you! Your cup is on the table!", "See you! Your cup is on the tree!", "See you! Your house is on the table!"] }
    ]
  },
  // Komik Oda (the owner, 25.12.2026; Oturma Odası etap 4): Selin makes up a funny living room and tells it on the telephone, Ela draws it; the child answers for Ela.
  // The room is absurd, so an absurd wrong answer shows nothing: a wrong one goes against what Selin has just said
  oturma: {
    ad: 'Komik Oda',
    giris: 'Selin çok komik bir oturma odası hayal ediyor. Ela’yı telefonla arayıp anlatıyor, Ela da odayı çiziyor. Ela’nın yerine sen konuş.',
    karsi: 'selin', ben: 'ela',
    kisiler: {
      selin: { ad: 'Selin', avatar: 'avatar-selin', renk: '#e6dcff', ses: 'a' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'b' }
    },
    adimlar: [
      { soz: "Hi, Ela! My living room is very funny!", duy: ["Hi, Ela! My living room is very funny!", "Hi, Ela! My bedroom is very funny!", "Hi, Ela! My living room is very small!"],
        a: ["Hi, Selin! Is it big or small?", "Hi, Selin! Is she big or small?", "Hi, Ela! Is it big or small?"] },
      { soz: "It is very big! There are four doors!", duy: ["It is very big! There are four doors!", "It is very big! There are five doors!", "It is very big! There are four dogs!"],
        a: ["Four doors! How many sofas are there?", "Two doors! How many sofas are there?", "Four windows! How many sofas are there?"] },
      { soz: "There are two sofas. They are orange!", duy: ["There are two sofas. They are orange!", "There are ten sofas. They are orange!", "There are two sofas. They are green!"],
        a: ["I like orange sofas! Is there a TV?", "I like orange lamps! Is there a TV?", "I like green sofas! Is there a TV?"] },
      { soz: "Yes, there is. It is under the table!", duy: ["Yes, there is. It is under the table!", "Yes, there is. It is on the table!", "Yes, there is. It is under the chair!"],
        a: ["The TV is under the table! Are there lamps, too?", "The TV is on the table! Are there lamps, too?", "The key is under the table! Are there lamps, too?"] },
      { soz: "Yes, there are. The lamps are bananas!", duy: ["Yes, there are. The lamps are bananas!", "Yes, there are. The lamps are pears!", "Yes, there are. The doors are bananas!"],
        a: ["I like bananas! Who is on the sofa?", "I like tomatoes! Who is on the sofa?", "I like carrots! Who is on the sofa?"] },
      { soz: "An elephant! It is wearing my father's shoes!", duy: ["An elephant! It is wearing my father's shoes!", "An elephant! It is wearing my mother's shoes!", "An elephant! It is wearing my father's hat!"],
        a: ["An elephant! Is it bigger than the door?", "A monkey! Is it bigger than the door?", "A rabbit! Is it bigger than the door?"] },
      { soz: "Yes, it is! The doors are very small!", duy: ["Yes, it is! The doors are very small!", "Yes, it is! The windows are very small!", "Yes, it is! The doors are very tall!"],
        a: ["Open the window, please! Is there a key?", "Open the sofa, please! Is there a key?", "Open the chair, please! Is there a key?"] },
      { soz: "No, there is not. The monkey has my keys!", duy: ["No, there is not. The monkey has my keys!", "No, there is not. The donkey has my keys!", "No, there is not. The monkey has my shoes!"],
        a: ["Are there monkeys in the kitchen, too?", "Are there monkeys in the key, too?", "Are there monkeys in the lamp, too?"] },
      { soz: "No, there are not. My mother is in the kitchen!", duy: ["No, there are not. My mother is in the kitchen!", "No, there are not. My brother is in the kitchen!", "No, there are not. My mother is in the garden!"],
        a: ["Your house is very funny, Selin!", "My house is very funny, Selin!", "Your house is very funny, Ela!"] },
      { soz: "Thank you, Ela! See you!", duy: ["Thank you, Ela! See you!", "Thank you, Ela! Good night!", "Thank you, Emir! See you!"],
        a: ["See you, Selin! I like your elephant!", "See you, Selin! I like your shark!", "See you, Selin! I like my elephant!"] }
    ]
  },
  // Selin'in Çantası (Yatak Odası ve Banyo etap 4): a phone call, the two do not see each other (the owner, 25.12.2026). Selin slept at Nehir's and left her things there; the child answers for Nehir, whose toy monkey turns out to be in Selin's bag
  yatak: {
    ad: 'Selin’in Çantası',
    giris: 'Selin dün gece Nehir’de kaldı. Şimdi evinde çantasını açıyor ama eşyaları eksik! Nehir’i telefonla arıyor. Nehir’in yerine sen konuş.',
    karsi: 'selin', ben: 'nehir',
    kisiler: {
      selin: { ad: 'Selin', avatar: 'avatar-selin', renk: '#e6dcff', ses: 'a' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Nehir! My toothbrush is not here!", duy: ["Hello, Nehir! My toothbrush is not here!", "Hello, Nehir! My towel is not here!", "Hello, Emir! My toothbrush is not here!"],
        a: ["Hello, Selin! Your toothbrush is here!", "Hello, Selin! Your towel is here!", "Hello, Selin! My toothbrush is here!"] },
      { soz: "Thank you! Where is my towel?", duy: ["Thank you! Where is my towel?", "Thank you! Where is my soap?", "Thank you! Where is my bed?"],
        a: ["Here it is! Your towel is next to my bed.", "Here it is! Your soap is next to my bed.", "Here they are! Your towel is next to my bed."] },
      { soz: "And my toys, Nehir? Where are they?", duy: ["And my toys, Nehir? Where are they?", "And my keys, Nehir? Where are they?", "And my shoes, Nehir? Where are they?"],
        a: ["Here they are! They are in the wardrobe.", "Here it is! They are in the wardrobe.", "Here they are! They are in the fridge."] },
      { soz: "How many toys are there?", duy: ["How many toys are there?", "How many towels are there?", "How many beds are there?"],
        a: ["Two toys! A ball and a rabbit!", "Two toys! A ball and a window!", "Two toys! A fridge and a rabbit!"] },
      { soz: "I like my rabbit! My brush is not in my bag.", duy: ["I like my rabbit! My brush is not in my bag.", "I like my ball! My brush is not in my bag.", "I like my rabbit! My towel is not in my bag."],
        a: ["What colour is your brush, Selin?", "What colour is your towel, Selin?", "What colour is my brush, Selin?"] },
      { soz: "It is purple. It is small.", duy: ["It is purple. It is small.", "It is purple. It is big.", "It is orange. It is small."],
        a: ["Here it is! The purple brush is on the plate!", "Here it is! The green brush is on the plate!", "Here they are! The purple brush is on the plate!"] },
      { soz: "That is funny! Is my brush a cake?", duy: ["That is funny! Is my brush a cake?", "That is funny! Is my brush a cookie?", "That is funny! Is my soap a cake?"],
        a: ["No, it is not! Is your soap in your bag?", "Yes, it is! Is your soap in your bag?", "No, she is not! Is your soap in your bag?"] },
      { soz: "Yes, my soap is here. Here is a monkey, too!", duy: ["Yes, my soap is here. Here is a monkey, too!", "Yes, my towel is here. Here is a monkey, too!", "Yes, my soap is here. Here is a donkey, too!"],
        a: ["Is it a small monkey? It is my favourite toy!", "Is it a small donkey? It is my favourite toy!", "Is it a small monkey? It is my favourite soap!"] },
      { soz: "Yes, it is! Your monkey is sleeping in my bag!", duy: ["Yes, it is! Your monkey is sleeping in my bag!", "Yes, it is! Your monkey is sleeping in my bed!", "Yes, it is! Your monkey is eating in my bag!"],
        a: ["I feel very happy! Can I have my monkey, please?", "I feel very happy! Can I have my donkey, please?", "I feel very happy! Can I have my wardrobe, please?"] },
      { soz: "Yes, of course! Thank you, Nehir!", duy: ["Yes, of course! Thank you, Nehir!", "Yes, of course! Thank you, Ela!", "Yes, please! Thank you, Nehir!"],
        a: ["Your toys are in my bag. See you, Selin!", "Your beds are in my bag. See you, Selin!", "Your toys are in my bag. See you, Nehir!"] }
    ]
  }
};
