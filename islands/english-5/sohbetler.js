// English, Ada 5: the chats (Canlı Sohbet, app/english/sohbet.js), in the format of islands/english-4/sohbetler.js. Progress is saved
// against 'english-5/sohbet-<id>:<n>' and ':<n>c': only ever append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-5'] = {
  // Meyveler, 4. etap: Dedeyle Sohbet (the owner, 21.12.2026). Grandfather calls Efe in the evening; tomorrow he comes with Grandmother
  // and asks which fruits Efe and his brother and sister like; the child answers as Efe. In the English lines Efe calls him Grandfather
  // (the owner, 20.12.2026: no Turkish Dede / Babaanne inside English sentences); his name row stays Dede. 9 adım.
  meyveler: {
    ad: 'Dedeyle Sohbet',
    karsi: 'dede', ben: 'efe',
    kisiler: {
      dede: { ad: 'Dede', avatar: 'avatar-dede', renk: '#e4ecd6', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: 'Good evening, Efe!', duy: ["Good evening, Efe!", "Good morning, Efe!", "Goodbye, Efe!"],
        a: ["Good evening, Grandfather! How are you?", "Good morning, Grandfather! How are you?", "Goodbye, Grandfather! How are you?"] },
      { soz: 'I am good, thank you. Your grandmother has a big watermelon!', duy: ["I am good, thank you. Your grandmother has a big watermelon!", "I am good, thank you. Your grandmother has a big lemon!", "I am good, thank you. Your grandmother has a small watermelon!"],
        a: ["Yes! I like watermelon!", "No! I like watermelon!", "Yes! I like lemons!"] },
      { soz: 'Do you like grapes?', duy: ["Do you like grapes?", "Do you like pears?", "Do you like oranges?"],
        a: ["Yes, I do. And you?", "Yes, it is. And you?", "Yes, I am. And you?"] },
      { soz: 'I like green grapes.', duy: ["I like green grapes.", "I like red grapes.", "I like green pears."],
        a: ["Do you like apples, Grandfather?", "Do you like apples, Grandmother?", "Yes, I do, Grandfather."] },
      { soz: 'No, I do not. Do Emir and Nehir like pears?', duy: ["No, I do not. Do Emir and Nehir like pears?", "No, I do not. Do Emir and Nehir like apples?", "No, I do not. Do Emir and Defne like pears?"],
        a: ["No, they do not.", "No, we do not.", "No, they are not."] },
      { soz: 'Do you like lemons, Efe?', duy: ["Do you like lemons, Efe?", "Do you like lemons, Emir?", "Do you like oranges, Efe?"],
        a: ["No, I do not. I like oranges.", "No, I do not. I like lemons.", "No, I am not. I like oranges."] },
      { soz: 'Is Pamuk okay?', duy: ["Is Pamuk okay?", "Is Pamuk hungry?", "Is Nehir okay?"],
        a: ["Yes, it is. It is happy.", "Yes, I am. It is happy.", "Yes, they are. It is happy."] },
      { soz: 'See you tomorrow, Efe!', duy: ["See you tomorrow, Efe!", "See you soon, Efe!", "Have a nice day, Efe!"],
        a: ["Thank you, Grandfather! See you tomorrow!", "Good morning, Grandfather! See you tomorrow!", "You are welcome, Grandfather! See you tomorrow!"] },
      { soz: 'Good night!', duy: ["Good night!", "Good morning!", "Good afternoon!"],
        a: ["Good night, Grandfather!", "Good morning, Grandfather!", "Good afternoon, Grandfather!"] }
    ]
  },
  // Sebzeler, 4. etap: Anneyle Telefon (the owner, 21.12.2026). Efe is in Grandmother’s garden (after the story); Mother phones him
  // and asks about Grandfather and the vegetables; the child answers as Efe. There is no picture: avatar-anne and avatar-efe. 9 adım.
  sebzeler: {
    ad: 'Anneyle Telefon',
    karsi: 'anne', ben: 'efe',
    kisiler: {
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#ffe1d6', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: 'Good morning, Efe! Are you okay?', duy: ["Good morning, Efe! Are you okay?", "Good night, Efe! Are you okay?", "Goodbye, Efe! Are you okay?"],
        a: ["Good morning! Yes, I am.", "Good night! Yes, I am.", "Good morning! Yes, it is."] },
      { soz: 'Is your grandfather okay?', duy: ["Is your grandfather okay?", "Is your grandmother okay?", "Is Zeynep okay?"],
        a: ["Yes, he is. He has green peppers!", "Yes, she is. He has green peppers!", "No, he is not. He has green peppers!"] },
      { soz: 'How many peppers?', duy: ["How many peppers?", "How many potatoes?", "How many carrots?"],
        a: ["Two peppers. They are green.", "Two peppers. It is green.", "Two peppers. They are blue."] },
      { soz: 'Do you like peppers, Efe?', duy: ["Do you like peppers, Efe?", "Do you like onions, Efe?", "Do you like peppers, Ela?"],
        a: ["No, I do not. I like carrots.", "No, I am not. I like carrots.", "No, I do not. I like peppers."] },
      { soz: 'I like carrots, too.', duy: ["I like carrots, too.", "I like onions, too.", "I like peppers, too."],
        a: ["Do you like mushrooms?", "Do you like mushrooms, Efe?", "Yes, I do."] },
      { soz: 'Yes, I do. Who has a mushroom?', duy: ["Yes, I do. Who has a mushroom?", "Yes, I do. Who has a pepper?", "No, I do not. Who has a mushroom?"],
        a: ["Zeynep has a mushroom. It is small.", "Zeynep has a mushroom. They are small.", "Zeynep has a pepper. It is small."] },
      { soz: 'How many onions?', duy: ["How many onions?", "How many mushrooms?", "How many peppers?"],
        a: ["One onion.", "One pepper.", "Yes, I do."] },
      { soz: 'Thank you, Efe! See you soon!', duy: ["Thank you, Efe! See you soon!", "Thank you, Efe! See you tomorrow!", "Thank you, Efe! Good night!"],
        a: ["You are welcome! See you soon!", "Good morning! See you soon!", "Thank you! Good morning!"] },
      { soz: 'Goodbye!', duy: ["Goodbye!", "Good night!", "Hello!"],
        a: ["Goodbye!", "Hello!", "Good evening!"] }
    ]
  },
  // Yemekler, 5. etap: Teyzeyle Telefon (the owner, 22.12.2026). Aunt (Mother's sister) is coming to breakfast and phones Efe from the market
  // to ask what they want; the child answers as Efe. giris: the Turkish ön bilgi before the first adım. It says the breakfast foods
  // the story left out. 9 adım.
  yemekler: {
    ad: 'Teyzeyle Telefon',
    giris: 'Teyze kahvaltıya geliyor. Marketten Efe’yi arıyor. Efe’nin yerine sen cevap ver!',
    karsi: 'teyze', ben: 'efe',
    kisiler: {
      teyze: { ad: 'Teyze', avatar: 'avatar-teyze', renk: '#cdeeea', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: "Good morning, Efe! Are you hungry?", duy: ["Good morning, Efe! Are you hungry?", "Good night, Efe! Are you hungry?", "Good morning, Efe! Are you happy?"],
        a: ["Good morning, Aunt! Yes, I am.", "Good night, Aunt! Yes, I am.", "Good morning, Aunt! Yes, it is."] },
      { soz: "What do you want?", duy: ["What do you want?", "What do you like?", "How do you feel?"],
        a: ["We want bread and cheese, please.", "We are bread and cheese, please.", "Yes, we do!"] },
      { soz: "Do you want butter?", duy: ["Do you want butter?", "Do you want salad?", "Do you want honey?"],
        a: ["No, thank you. We do not want butter.", "Yes, please. We do not want butter.", "No, thank you. We do not want honey."] },
      { soz: "Do you want honey, Efe?", duy: ["Do you want honey, Efe?", "Do you want olives, Efe?", "Do you want honey, Nehir?"],
        a: ["Yes, please! We like honey!", "No, thank you! We like honey!", "Yes, please! We do not like honey!"] },
      { soz: "How many eggs?", duy: ["How many eggs?", "How many olives?", "How many cookies?"],
        a: ["Six eggs, please.", "Six olives, please.", "Six cookies, please."] },
      { soz: "Do you like green olives?", duy: ["Do you like green olives?", "Do you like black olives?", "Do you like green peppers?"],
        a: ["No, I do not. I like black olives.", "No, I am not. I like black olives.", "No, I do not. I like green olives."] },
      { soz: "Do you like cookies?", duy: ["Do you like cookies?", "Do you like olives?", "Do you want cookies?"],
        a: ["Yes, I do! Ten cookies, please!", "No, I do not! Ten cookies, please!", "Yes, I am! Ten cookies, please!"] },
      { soz: "Ten cookies! You are very hungry!", duy: ["Ten cookies! You are very hungry!", "Two cookies! You are very hungry!", "Ten cookies! You are very happy!"],
        a: ["Yes, I am!", "Yes, I do!", "Yes, it is!"] },
      { soz: "See you soon, Efe!", duy: ["See you soon, Efe!", "See you tomorrow, Efe!", "Good night, Efe!"],
        a: ["Thank you, Aunt! See you soon!", "Hello, Aunt! See you soon!", "Thank you, Aunt! Good morning!"] }
    ]
  },

  // İçecekler, 4. etap: Selin'le Telefon (the owner, 22.12.2026). Tomorrow Efe goes to his cousin's; Selin asks what he and his brother
  // want to drink, then asks for Grandfather's apples (he is her grandfather, too). The child answers as Efe. 10 adım.
  icecekler: {
    ad: 'Selin’le Telefon',
    giris: 'Efe yarın kuzeni Selin’e gidiyor. Selin ona telefon ediyor. Efe’nin yerine sen cevap ver!',
    karsi: 'selin', ben: 'efe',
    kisiler: {
      selin: { ad: 'Selin', avatar: 'avatar-selin', renk: '#e3f0d0', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Efe! How are you?", duy: ["Hello, Efe! How are you?", "Hello, Efe! How old are you?", "Goodbye, Efe! How are you?"],
        a: ["I am good, thank you! And you?", "I am nine years old! And you?", "It is good, thank you! And you?"] },
      { soz: "I am very excited!", duy: ["I am very excited!", "I am very tired!", "I am very hungry!"],
        a: ["I am excited, too!", "I am tired, too!", "I am hungry, too!"] },
      { soz: "Do you want milk or juice?", duy: ["Do you want milk or juice?", "Do you want tea or juice?", "Do you want milk or coffee?"],
        a: ["I want juice, please.", "I want tea, please.", "I want coffee, please."] },
      { soz: "And your brother?", duy: ["And your brother?", "And your sister?", "And your father?"],
        a: ["Water, please.", "Red, please.", "Green, please."] },
      { soz: "My mother has lemonade, too!", duy: ["My mother has lemonade, too!", "My mother has coffee, too!", "My father has lemonade, too!"],
        a: ["I like lemonade! Can I have lemonade, please?", "I like lemonade! Can I have coffee, please?", "I do not like lemonade! Can I have lemonade, please?"] },
      { soz: "Yes, Efe! Can we have Grandfather's apples?", duy: ["Yes, Efe! Can we have Grandfather's apples?", "Yes, Efe! Can we have Grandfather's lemons?", "Yes, Efe! Can we have Grandmother's apples?"],
        a: ["Yes, of course! Red or green?", "No, thank you! Red or green?", "Yes, of course! Pink or blue?"] },
      { soz: "Red apples, please!", duy: ["Red apples, please!", "Green apples, please!", "Red grapes, please!"],
        a: ["How many apples, Selin?", "How many pears, Selin?", "How many lemons, Selin?"] },
      { soz: "Three apples, please!", duy: ["Three apples, please!", "Two apples, please!", "Three pears, please!"],
        a: ["I like red apples, too!", "I like red peppers, too!", "I am red apples, too!"] },
      { soz: "Thank you, Efe! You are very kind!", duy: ["Thank you, Efe! You are very kind!", "Thank you, Efe! You are very funny!", "Thank you, Efe! You are very tall!"],
        a: ["You are very kind, too!", "You are very funny, too!", "You are very tall, too!"] },
      { soz: "See you tomorrow, Efe!", duy: ["See you tomorrow, Efe!", "See you soon, Efe!", "Good night, Efe!"],
        a: ["See you tomorrow! Goodbye, Selin!", "See you tomorrow! Hello, Selin!", "See you tomorrow! Goodbye, Efe!"] }
    ]
  }
};
