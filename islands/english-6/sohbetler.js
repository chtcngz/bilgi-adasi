// English, Ada 6: the chats (Canlı Sohbet, app/english/sohbet.js), in the format of islands/english-5/sohbetler.js. Progress is saved
// against 'english-6/sohbet-<id>:<n>' and ':<n>c': only ever append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-6'] = {
  // Evde ve Çiftlikte, 5. etap: Amcayla Bilmece (the owner, 23.12.2026). Uncle calls Efe in the evening and describes animals; the child
  // answers as Efe. In adım 7 and 8 it is Efe who describes one and Uncle who guesses. They do not see each other: no this / that. 10 adım.
  ciftlik: {
    ad: 'Amcayla Bilmece',
    giris: 'Amca akşam Efe’ye telefon ediyor ve ona hayvan bilmeceleri soruyor. Hayvanı bulunca yeni bilmeceye geçiyor, sonunda sıra Efe’ye geliyor. Efe’nin yerine sen cevap ver!',
    karsi: 'amca', ben: 'efe',
    kisiler: {
      amca: { ad: 'Amca', avatar: 'avatar-amca', renk: '#d9e6ef', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: "Good evening, Efe! Are you tired?", duy: ["Good evening, Efe! Are you tired?", "Good evening, Efe! Are you thirsty?", "Good morning, Efe! Are you tired?"],
        a: ["No, I am not. I am excited!", "Yes, I am. I am excited!", "No, I am not. I am tired!"] },
      { soz: "It has four legs and long ears.", duy: ["It has four legs and long ears.", "It has two legs and long ears.", "It has four legs and short ears."],
        a: ["Is it a donkey or a rabbit?", "Is it a fish or a bird?", "Is it a duck or a chicken?"] },
      { soz: "It is not a rabbit. It is big.", duy: ["It is not a rabbit. It is big.", "It is not a rabbit. It is small.", "It is not a donkey. It is big."],
        a: ["A donkey! My grandfather has a donkey!", "A rabbit! My grandfather has a rabbit!", "A chicken! My grandfather has a chicken!"] },
      { soz: "It has two legs. It is not a duck.", duy: ["It has two legs. It is not a duck.", "It has four legs. It is not a duck.", "It has two legs. It is not a dog."],
        a: ["It is a chicken!", "It is a sheep!", "It is a cow!"] },
      { soz: "It is green. It has four short legs.", duy: ["It is green. It has four short legs.", "It is green. It has four long legs.", "It is brown. It has four short legs."],
        a: ["It is a turtle!", "It is a bird!", "It is a fish!"] },
      { soz: "It has a black face and four legs.", duy: ["It has a black face and four legs.", "It has a brown face and four legs.", "It has a black face and two legs."],
        a: ["Is it a sheep, Uncle?", "Is it a fish, Uncle?", "Is it a chicken, Uncle?"] },
      { soz: "It is a sheep! And you, Efe?", duy: ["It is a sheep! And you, Efe?", "It is a horse! And you, Efe?", "It is a cow! And you, Efe?"],
        a: ["It is big. It has four legs.", "I am big. I have four legs.", "It is big. It has four apples."] },
      { soz: "Is it a horse or a cow?", duy: ["Is it a horse or a cow?", "Is it a horse or a cat?", "Is it a donkey or a cow?"],
        a: ["A cow! I like cows!", "A duck! I like ducks!", "A cat! I like cats!"] },
      { soz: "Do you want a bird or a fish, Efe?", duy: ["Do you want a bird or a fish, Efe?", "Do you want a dog or a fish, Efe?", "Do you want a bird or a turtle, Efe?"],
        a: ["No, thank you! I have a hungry cat!", "No, thank you! I am a hungry cat!", "No, thank you! I have a hungry carrot!"] },
      { soz: "You are very funny, Efe! Good night!", duy: ["You are very funny, Efe! Good night!", "You are very kind, Efe! Good night!", "You are very funny, Efe! Goodbye!"],
        a: ["Good night, Uncle!", "Good morning, Uncle!", "Good night, Aunt!"] }
    ]
  },
  // Vahşi Hayvanlar, 6. etap: Dayı Safaride (the owner, 23.12.2026). Uncle calls from a safari and the child, as Efe, asks about the animals;
  // one after another they take his apple, his water and his hat. They do not see each other: no this / that. 10 adım.
  vahsi: {
    ad: 'Dayı Safaride',
    giris: 'Dayı safaride. Efe’ye telefon ediyor ve gördüğü hayvanları anlatıyor. Efe’nin yerine sen konuş, merak ettiklerini Dayı’ya sor!',
    karsi: 'dayi', ben: 'efe',
    kisiler: {
      dayi: { ad: 'Dayı', avatar: 'avatar-dayi', renk: '#dde8d0', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Efe! How do you feel?", duy: ["Hello, Efe! How do you feel?", "Hello, Efe! How old are you?", "Goodbye, Efe! How do you feel?"],
        a: ["I feel excited, Uncle! And you?", "I feel excited, Aunt! And you?", "I am a fox, Uncle! And you?"] },
      { soz: "I am happy. I like giraffes!", duy: ["I am happy. I like giraffes!", "I am happy. I like elephants!", "I am sad. I like giraffes!"],
        a: ["Do giraffes like apples, Uncle?", "Do snakes like apples, Uncle?", "Do giraffes like hats, Uncle?"] },
      { soz: "Yes, they do! A giraffe has my apple!", duy: ["Yes, they do! A giraffe has my apple!", "Yes, they do! A giraffe has my banana!", "Yes, they do! An elephant has my apple!"],
        a: ["Are you hungry, Uncle?", "Am I hungry, Uncle?", "Are you an apple, Uncle?"] },
      { soz: "I am very hungry! I like elephants, too.", duy: ["I am very hungry! I like elephants, too.", "I am very thirsty! I like elephants, too.", "I am very hungry! I like lions, too."],
        a: ["How many elephants, Uncle?", "How many dolphins, Uncle?", "How many monkeys, Uncle?"] },
      { soz: "Five elephants! A small elephant has my water!", duy: ["Five elephants! A small elephant has my water!", "Four elephants! A small elephant has my water!", "Five elephants! A small elephant has my bag!"],
        a: ["Is it smaller than a lion?", "Am I smaller than a lion?", "Is it smaller than a banana?"] },
      { soz: "No, Efe. It is not smaller than a lion.", duy: ["No, Efe. It is not smaller than a lion.", "No, Efe. It is not bigger than a lion.", "No, Efe. It is not smaller than a bear."],
        a: ["Do you like lions, Uncle?", "Do I like lions, Uncle?", "Do you like lions, Efe?"] },
      { soz: "Yes, I do. And you, Efe?", duy: ["Yes, I do. And you, Efe?", "No, I do not. And you, Efe?", "Yes, I do. And you, Uncle?"],
        a: ["I like wolves. They are smaller than lions.", "I like wolves. They are bigger than lions.", "I like wolves. They are smaller than foxes."] },
      { soz: "Oh! My hat has a tail!", duy: ["Oh! My hat has a tail!", "Oh! My bag has a tail!", "Oh! My hat has a nose!"],
        a: ["Is it a snake or a fox?", "Is it a hat or a coat?", "Is it an apple or a banana?"] },
      { soz: "It is a fox! It is very funny.", duy: ["It is a fox! It is very funny.", "It is a wolf! It is very funny.", "It is a fox! It is very shy."],
        a: ["Is it smaller than your hat?", "Is it smaller than my hat?", "Are you smaller than your hat?"] },
      { soz: "It is bigger than my hat! Goodbye, Efe!", duy: ["It is bigger than my hat! Goodbye, Efe!", "It is smaller than my hat! Goodbye, Efe!", "It is bigger than my bag! Goodbye, Efe!"],
        a: ["Goodbye, Uncle! I like your fox!", "Goodbye, Uncle! I like your snake!", "Hello, Uncle! I like your fox!"] }
    ]
  },
  // Hareketler, 4. etap: Ela Hayvan Seçiyor (the owner, 24.12.2026). Ela calls Efe: she wants a pet but she is slow, and the horse, the rabbit,
  // the bird and the duck are all fast; Efe finds her the turtle, Zeytin (a Turkish name an English voice reads easily). No this / that. 10 adım.
  hareketler: {
    ad: 'Ela Hayvan Seçiyor',
    giris: 'Ela kendine bir hayvan istiyor ama karar veremiyor. Efe’ye telefon ediyor. Efe’nin yerine sen konuş, ona uygun hayvanı bul!',
    karsi: 'ela', ben: 'efe',
    kisiler: {
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Efe! I want a big horse!", duy: ["Hello, Efe! I want a big horse!", "Hello, Efe! I want a small horse!", "Hello, Efe! I want a big donkey!"],
        a: ["Hello, Ela! Are you faster than a horse?", "Hello, Ela! Am I faster than a horse?", "Goodbye, Ela! Are you faster than a horse?"] },
      { soz: "No, I am not! I am very slow!", duy: ["No, I am not! I am very slow!", "No, I am not! I am very old!", "No, I am not! I am very shy!"],
        a: ["Horses are very fast. Do you want a rabbit?", "Horses are very slow. Do you want a rabbit?", "Horses are very fast. Do you want a banana?"] },
      { soz: "Is a rabbit slow, Efe?", duy: ["Is a rabbit slow, Efe?", "Is a rabbit small, Efe?", "Is a donkey slow, Efe?"],
        a: ["No, it is not. Rabbits can run and jump!", "Yes, it is. Rabbits can run and jump!", "No, it is not. Rabbits can fly and jump!"] },
      { soz: "And a small bird?", duy: ["And a small bird?", "And a small bear?", "And a small dog?"],
        a: ["Birds can fly, Ela! They are very fast!", "Birds can fly, Ela! They are very slow!", "Birds cannot fly, Ela! They are very fast!"] },
      { soz: "I like ducks. Can they fly, too?", duy: ["I like ducks. Can they fly, too?", "I like dogs. Can they fly, too?", "I like ducks. Can they climb, too?"],
        a: ["Yes, they can. They can fly and swim!", "No, they cannot. They can fly and swim!", "Yes, they can. They can fly and climb!"] },
      { soz: "I am not fast, Efe. I want a slow friend!", duy: ["I am not fast, Efe. I want a slow friend!", "I am not fast, Efe. I want a small friend!", "I am not sad, Efe. I want a slow friend!"],
        a: ["Do you want a turtle, Ela?", "Do you want a fox, Ela?", "Do you want a monkey, Ela?"] },
      { soz: "A turtle? Can it swim, Efe?", duy: ["A turtle? Can it swim, Efe?", "A turtle? Can it climb, Efe?", "A tomato? Can it swim, Efe?"],
        a: ["Yes, it can. Turtles like water!", "No, it cannot. Turtles like water!", "Yes, it can. Turtles like tea!"] },
      { soz: "Can it run, Efe?", duy: ["Can it run, Efe?", "Can it jump, Efe?", "Can it fly, Efe?"],
        a: ["No, it cannot. It has short legs!", "No, it cannot. It has long legs!", "No, it cannot. It has short ears!"] },
      { soz: "I am slow, too! I want a turtle!", duy: ["I am slow, too! I want a turtle!", "I am old, too! I want a turtle!", "I am slow, too! I want a donkey!"],
        a: ["What is its name, Ela?", "What is your name, Ela?", "What is my name, Ela?"] },
      { soz: "Its name is Zeytin! Goodbye, Efe!", duy: ["Its name is Zeytin! Goodbye, Efe!", "My name is Zeytin! Goodbye, Efe!", "Its name is Zeytin! Good night, Efe!"],
        a: ["Goodbye, Ela! Goodbye, Zeytin!", "Good morning, Ela! Goodbye, Zeytin!", "Goodbye, Ela! Hello, Zeytin!"] }
    ]
  },
  // Bitkiler, 4. etap: Zeynep'le Telefon (the owner, 24.12.2026). Zeynep is bored at home and calls Efe, who is in the forest with his family; the child
  // tells what everyone is doing. The bear she hears is Baba snoring (the giris tells the child); "that" in adım 4 is the sound, nothing seen. 10 adım.
  bitkiler: {
    ad: 'Zeynep’le Telefon',
    giris: 'Zeynep evde sıkılıyor, Efe’ye telefon ediyor. Efe ailesiyle ormanda, babası da ağacın altında horluyor! Efe’nin yerine sen konuş.',
    karsi: 'zeynep', ben: 'efe',
    kisiler: {
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Efe! What are you doing?", duy: ["Hello, Efe! What are you doing?", "Hello, Efe! What are you eating?", "Hello, Efe! What are you wearing?"],
        a: ["Hello, Zeynep! I am eating bread and cheese.", "Goodbye, Zeynep! I am eating bread and cheese.", "Hello, Zeynep! I am eating bread and flowers."] },
      { soz: "Is Emir eating, too?", duy: ["Is Emir eating, too?", "Is Emir sleeping, too?", "Is Nehir eating, too?"],
        a: ["No, he is not. He is climbing a tree!", "No, he is not. He is climbing a flower!", "No, she is not. She is climbing a tree!"] },
      { soz: "Monkeys can climb, too! And Nehir?", duy: ["Monkeys can climb, too! And Nehir?", "Monkeys can jump, too! And Nehir?", "Bears can climb, too! And Nehir?"],
        a: ["Nehir is running. She is very fast!", "Nehir is running. She is very slow!", "Nehir is sleeping. She is very fast!"] },
      { soz: "What is that, Efe? Is it a bear?", duy: ["What is that, Efe? Is it a bear?", "What is that, Efe? Is it a wolf?", "What is that, Efe? Is it a bird?"],
        a: ["No, Zeynep! My father is sleeping!", "No, Zeynep! My father is climbing!", "Yes, Zeynep! My father is sleeping!"] },
      { soz: "Is your mother sleeping, too?", duy: ["Is your mother sleeping, too?", "Is your mother eating, too?", "Is your brother sleeping, too?"],
        a: ["No, she is not. She is eating a pear.", "Yes, she is. She is eating a pear.", "No, he is not. He is eating a pear."] },
      { soz: "What is Pamuk doing?", duy: ["What is Pamuk doing?", "What is Pamuk eating?", "What is Emir doing?"],
        a: ["Pamuk is eating grass! It is very funny!", "Pamuk is eating trees! It is very funny!", "Pamuk is eating grass! It is very old!"] },
      { soz: "Do cats like grass, Efe?", duy: ["Do cats like grass, Efe?", "Do cows like grass, Efe?", "Do cats like milk, Efe?"],
        a: ["Yes, they do. What are you doing, Zeynep?", "Yes, it is. What are you doing, Zeynep?", "Yes, they do. What are you doing, Pamuk?"] },
      { soz: "I am eating a cookie. I am very bored!", duy: ["I am eating a cookie. I am very bored!", "I am eating a cookie. I am very tired!", "I am eating a banana. I am very bored!"],
        a: ["Do you want a flower or a leaf?", "Do you want a flower or a bear?", "Do you want a tree or a leaf?"] },
      { soz: "A red leaf, please! Is your father sleeping?", duy: ["A red leaf, please! Is your father sleeping?", "A red flower, please! Is your father sleeping?", "A red leaf, please! Is your father eating?"],
        a: ["No, he is not. He is eating my bread!", "Yes, he is. He is eating my bread!", "No, he is not. He is eating my tree!"] },
      { soz: "Your father is very hungry! Goodbye, Efe!", duy: ["Your father is very hungry! Goodbye, Efe!", "Your father is very funny! Goodbye, Efe!", "Your mother is very hungry! Goodbye, Efe!"],
        a: ["Your leaf is very big, Zeynep! Goodbye!", "Your leaf is very big, Zeynep! Hello!", "Your tree is very big, Zeynep! Goodbye!"] }
    ]
  }
};
