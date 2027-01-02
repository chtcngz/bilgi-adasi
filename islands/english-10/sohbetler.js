// English, Ada 10: the voice chats (Canlı Sohbet, app/english/sohbet.js; see app/islands/english-6/sohbetler.js for the fields).
// Progress is saved against the adım's position: only ever append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-10'] = {
  // Amcanın Günü (Günlük Yaşam etap 4): Ela phones Efe's uncle and asks about his day; his dog eats the soup in the end; the child speaks as Ela
  amca: {
    ad: 'Amcanın Günü',
    giris: 'Ela, Efe’nin amcasının gününü merak ediyor ve onu arıyor. Ela’nın yerine sen konuş.',
    karsi: 'amca', ben: 'ela',
    kisiler: {
      amca: { ad: 'Amca', avatar: 'avatar-amca', renk: '#d9e6ef', ses: 'a' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'b' }
    },
    adimlar: [
      { soz: "Good morning, Ela!", duy: ["Good morning, Ela!", "Good evening, Ela!", "Good night, Ela!"],
        a: ["Good morning, Uncle! Do you wake up at eight?", "Good evening, Uncle! Do you wake up at eight?", "Good night, Uncle! Do you wake up at eight?"] },
      { soz: "No, I do not. I wake up at five!", duy: ["No, I do not. I wake up at five!", "No, I do not. I wake up at nine!", "No, I do not. I get dressed at five!"],
        a: ["At five? Do you get dressed, too?", "At nine? Do you get dressed, too?", "At four? Do you get dressed, too?"] },
      { soz: "No, I do not. I drink my coffee!", duy: ["No, I do not. I drink my coffee!", "No, I do not. I drink my tea!", "No, I do not. I drink my juice!"],
        a: ["Coffee? I drink water, Uncle!", "Tea? I drink water, Uncle!", "Juice? I drink water, Uncle!"] },
      { soz: "Okay! Do you cook, Ela?", duy: ["Okay! Do you cook, Ela?", "Okay! Do you read, Ela?", "Okay! Do you swim, Ela?"],
        a: ["No, I do not cook. Do you cook, Uncle?", "No, I do not read. Do you cook, Uncle?", "No, I do not swim. Do you cook, Uncle?"] },
      { soz: "Yes, I do. My friends and I cook soup.", duy: ["Yes, I do. My friends and I cook soup.", "Yes, I do. My friends and I cook rice.", "Yes, I do. My friends and I eat soup."],
        a: ["Soup? Do they clean the kitchen, too?", "Rice? Do they clean the kitchen, too?", "Salad? Do they clean the kitchen, too?"] },
      { soz: "No, they do not. I clean the kitchen every day!", duy: ["No, they do not. I clean the kitchen every day!", "No, they do not. I clean the bathroom every day!", "No, they do not. I clean the garden every day!"],
        a: ["You are hardworking, Uncle! I clean my room on Sunday.", "You are lazy, Uncle! I clean my room on Sunday.", "You are sick, Uncle! I clean my room on Sunday."] },
      { soz: "My room is dirty! My lazy dog is on my bed!", duy: ["My room is dirty! My lazy dog is on my bed!", "My room is dirty! My lazy cat is on my bed!", "My room is dirty! My lazy dog is under my bed!"],
        a: ["On your bed? Do you brush your dog?", "On your table? Do you brush your dog?", "On your desk? Do you brush your dog?"] },
      { soz: "Yes, I do. I love my dog!", duy: ["Yes, I do. I love my dog!", "Yes, I do. I love my cat!", "Yes, I do. I love my horse!"],
        a: ["Your dog is funny! Is it sleeping now?", "Your cat is funny! Is it sleeping now?", "Your horse is funny! Is it sleeping now?"] },
      { soz: "No, it is not! It is eating our soup!", duy: ["No, it is not! It is eating our soup!", "No, it is not! It is eating our fish!", "No, it is not! It is eating our bread!"],
        a: ["Your soup? Your dog is very hungry!", "Your soup? Your dog is very sad!", "Your soup? Your dog is very tired!"] },
      { soz: "The kitchen is dirty! Goodbye, Ela!", duy: ["The kitchen is dirty! Goodbye, Ela!", "The garden is dirty! Goodbye, Ela!", "The bathroom is dirty! Goodbye, Ela!"],
        a: ["Clean the kitchen, Uncle! Goodbye!", "Clean the garden, Uncle! Goodbye!", "Clean the bathroom, Uncle! Goodbye!"] }
    ]
  },
  // İnatçı Eşek (Hareket ve Beceriler etap 4): Selin phones Nehir from the farm: her donkey has stopped and does not walk; Nehir gives advice, and it walks when Grandfather sings and dances; the child speaks as Nehir
  esek: {
    ad: 'İnatçı Eşek',
    giris: 'Selin çiftlikte, dedesinin yanında bir eşeğe biniyor. Eşek durdu, yürümüyor! Selin, Nehir’i arıyor. Nehir’in yerine sen konuş.',
    karsi: 'selin', ben: 'nehir',
    kisiler: {
      selin: { ad: 'Selin', avatar: 'avatar-selin', renk: '#e6dcff', ses: 'a' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Nehir! Help me, please!", duy: ["Hello, Nehir! Help me, please!", "Hello, Nehir! Find me, please!", "Hello, Nehir! Help Emir, please!"],
        a: ["I can help you, Selin! Where are you?", "I can find you, Selin! Where are you?", "You can help me, Selin! Where are you?"] },
      { soz: "I am on my donkey! Our grandfather is here, too.", duy: ["I am on my donkey! Our grandfather is here, too.", "I am on my horse! Our grandfather is here, too.", "I am on my donkey! Our grandmother is here, too."],
        a: ["A donkey? Do you always ride donkeys?", "A horse? Do you always ride donkeys?", "A cow? Do you always ride donkeys?"] },
      { soz: "No, I sometimes ride donkeys.", duy: ["No, I sometimes ride donkeys.", "No, I sometimes brush donkeys.", "No, I sometimes ride horses."],
        a: ["Okay! Is your donkey fast?", "Okay! Is your horse fast?", "Okay! Is your dog fast?"] },
      { soz: "No, it is slow. It is not walking now!", duy: ["No, it is slow. It is not walking now!", "No, it is slow. It is not eating now!", "No, it is small. It is not walking now!"],
        a: ["It is not walking? Is it tired?", "It is not eating? Is it tired?", "It is not sleeping? Is it tired?"] },
      { soz: "No, it is not. It is eating grass!", duy: ["No, it is not. It is eating grass!", "No, it is not. It is eating flowers!", "No, it is not. It is eating bread!"],
        a: ["Grass? Can you find a carrot, Selin?", "Flowers? Can you find a carrot, Selin?", "Bread? Can you find a carrot, Selin?"] },
      { soz: "Yes, I can. It is eating my carrot!", duy: ["Yes, I can. It is eating my carrot!", "Yes, I can. It is eating my apple!", "Yes, I can. It is eating my hat!"],
        a: ["Your carrot? Is it walking now?", "Your apple? Is it walking now?", "Your hat? Is it walking now?"] },
      { soz: "No, it is not. Our grandfather is singing now!", duy: ["No, it is not. Our grandfather is singing now!", "No, it is not. Our grandfather is sleeping now!", "No, it is not. Our grandfather is eating now!"],
        a: ["He is singing? Can he dance, too?", "He is sleeping? Can he dance, too?", "He is eating? Can he dance, too?"] },
      { soz: "Yes, he can! It is walking now, Nehir!", duy: ["Yes, he can! It is walking now, Nehir!", "Yes, he can! It is sleeping now, Nehir!", "Yes, he can! It is jumping now, Nehir!"],
        a: ["It is walking! Do not stop, Grandfather!", "It is sleeping! Do not stop, Grandfather!", "It is jumping! Do not stop, Grandfather!"] },
      { soz: "You are helpful, Nehir! You can come on Sunday!", duy: ["You are helpful, Nehir! You can come on Sunday!", "You are helpful, Nehir! You can come on Monday!", "You are helpful, Nehir! You can sing on Sunday!"],
        a: ["On Sunday? What time do you ride your donkey?", "On Monday? What time do you ride your donkey?", "On Friday? What time do you ride your donkey?"] },
      { soz: "At ten o'clock. Goodbye, Nehir!", duy: ["At ten o'clock. Goodbye, Nehir!", "At two o'clock. Goodbye, Nehir!", "At six o'clock. Goodbye, Nehir!"],
        a: ["I can come at ten! Goodbye, Selin!", "I can come at two! Goodbye, Selin!", "I can come at six! Goodbye, Selin!"] }
    ]
  },
  // Bir Tabak Fazla (El ile Yapılanlar etap 4): Mother phones on her way home while Emir sets the table with Father; she asks for one plate too many, and it is for Uncle, who comes at the end; the child speaks as Emir
  tabak: {
    ad: 'Bir Tabak Fazla',
    giris: 'Anne eve geliyor. Emir, babasıyla akşam sofrasını kuruyor. Anne onu telefonla arıyor. Emir’in yerine sen konuş.',
    karsi: 'anne', ben: 'emir',
    kisiler: {
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#ffe1d6', ses: 'a' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Emir! Are you hungry?", duy: ["Hello, Emir! Are you hungry?", "Hello, Emir! Are you angry?", "Hello, Emir! Are you thirsty?"],
        a: ["Yes, Mother! I am very hungry!", "Yes, Mother! I am very angry!", "Yes, Mother! I am very thirsty!"] },
      { soz: "Okay! Can you carry six plates, please?", duy: ["Okay! Can you carry six plates, please?", "Okay! Can you carry five plates, please?", "Okay! Can you carry six spoons, please?"],
        a: ["Six plates? Defne is a baby, Mother!", "Five plates? Defne is a baby, Mother!", "Six spoons? Defne is a baby, Mother!"] },
      { soz: "Yes, she is. Take six forks, too!", duy: ["Yes, she is. Take six forks, too!", "Yes, she is. Take six spoons, too!", "Yes, she is. Take six cups, too!"],
        a: ["Six forks? Can Nehir help me?", "Six spoons? Can Nehir help me?", "Six cups? Can Nehir help me?"] },
      { soz: "Yes, of course! She can carry the salad.", duy: ["Yes, of course! She can carry the salad.", "Yes, of course! She can carry the cheese.", "Yes, of course! She can carry the rice."],
        a: ["The salad? She is carrying the bread now!", "The cheese? She is carrying the bread now!", "The rice? She is carrying the bread now!"] },
      { soz: "Good! Is Defne sleeping?", duy: ["Good! Is Defne sleeping?", "Good! Is Defne eating?", "Good! Is Defne walking?"],
        a: ["No, she is not. She is pulling my T-shirt!", "No, he is not. He is pulling my T-shirt!", "No, they are not. They are pulling my T-shirt!"] },
      { soz: "She is bored! Hold her hand, Emir.", duy: ["She is bored! Hold her hand, Emir.", "She is bored! Hold her cup, Emir.", "She is tired! Hold her hand, Emir."],
        a: ["I am holding her hand. Where are you, Mother?", "I am holding her cup. Where are you, Mother?", "I am holding her hat. Where are you, Mother?"] },
      { soz: "I am walking. Give me ten minutes, please!", duy: ["I am walking. Give me ten minutes, please!", "I am walking. Give me two minutes, please!", "I am walking. Give me five minutes, please!"],
        a: ["Ten minutes? Can we put the cake on the table?", "Two minutes? Can we put the cake on the table?", "Five minutes? Can we put the cake on the table?"] },
      { soz: "No, Emir! Put the cake in the fridge, please.", duy: ["No, Emir! Put the cake in the fridge, please.", "No, Emir! Put the cake on the fridge, please.", "No, Emir! Put the cake next to the fridge, please."],
        a: ["In the fridge? Mother, my uncle is here!", "On the fridge? Mother, my uncle is here!", "Next to the fridge? Mother, my uncle is here!"] },
      { soz: "Okay! Put his plate next to my plate, please.", duy: ["Okay! Put his plate next to my plate, please.", "Okay! Put his plate next to your plate, please.", "Okay! Put his fork next to my plate, please."],
        a: ["Next to your plate? He is hungry, too!", "Next to your cup? He is hungry, too!", "Next to your fork? He is hungry, too!"] },
      { soz: "Take his jacket, please. Goodbye, Emir!", duy: ["Take his jacket, please. Goodbye, Emir!", "Take his hat, please. Goodbye, Emir!", "Take his bag, please. Goodbye, Emir!"],
        a: ["Give me your jacket, Uncle! Goodbye, Mother!", "Give me your hat, Uncle! Goodbye, Mother!", "Give me your bag, Uncle! Goodbye, Mother!"] }
    ]
  },
  // Beni Duyuyor musun? (Duyular ve İletişim etap 4): Aunt phones Efe from a windy place and mishears everything (soup is soap, cat is hat); he spells the words; she turns out to be in the garden; the child speaks as Efe
  duyuyor: {
    ad: 'Beni Duyuyor musun?',
    giris: 'Efe çorba içiyor. Halası rüzgârlı bir yerden arıyor ve her şeyi yanlış duyuyor. Efe’nin yerine sen konuş.',
    karsi: 'hala', ben: 'efe',
    kisiler: {
      hala: { ad: 'Hala', avatar: 'avatar-hala', renk: '#ffd6cc', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Efe! Can you hear me?", duy: ["Hello, Efe! Can you hear me?", "Hello, Efe! Can you see me?", "Hello, Efe! Can you help me?"],
        a: ["Yes, I can hear you, Aunt!", "Yes, I can see you, Aunt!", "Yes, I can help you, Aunt!"] },
      { soz: "Okay! What are you eating, Efe?", duy: ["Okay! What are you eating, Efe?", "Okay! What are you washing, Efe?", "Okay! What are you carrying, Efe?"],
        a: ["I am eating soup, Aunt!", "I am washing soup, Aunt!", "I am carrying soup, Aunt!"] },
      { soz: "Soap? Are you eating soap, Efe?", duy: ["Soap? Are you eating soap, Efe?", "Soap? Are you washing soap, Efe?", "Soap? Are you carrying soap, Efe?"],
        a: ["No, I am not! How do you spell soap, Aunt?", "No, I am not! How do you spell bread, Aunt?", "No, I am not! How do you spell fish, Aunt?"] },
      { soz: "S-O-A-P. I do not understand, Efe!", duy: ["S-O-A-P. I do not understand, Efe!", "F-I-S-H. I do not understand, Efe!", "C-A-K-E. I do not understand, Efe!"],
        a: ["S-O-U-P, Aunt! Do you understand?", "C-A-K-E, Aunt! Do you understand?", "F-I-S-H, Aunt! Do you understand?"] },
      { soz: "Yes, I do! Is Defne talking, too?", duy: ["Yes, I do! Is Defne talking, too?", "Yes, I do! Is Nehir talking, too?", "Yes, I do! Is Defne eating, too?"],
        a: ["No, Defne is sleeping. Our cat is talking!", "No, Nehir is sleeping. Our cat is talking!", "No, Emir is sleeping. Our cat is talking!"] },
      { soz: "Your hat? Hats cannot say hello!", duy: ["Your hat? Hats cannot say hello!", "Your hat? Hats cannot say goodbye!", "Your dog? Dogs cannot say hello!"],
        a: ["C-A-T, Aunt! Where are you?", "H-A-T, Aunt! Where are you?", "D-O-G, Aunt! Where are you?"] },
      { soz: "Ask a question, Efe! I can see two birds.", duy: ["Ask a question, Efe! I can see two birds.", "Ask a question, Efe! I can see two ducks.", "Ask a question, Efe! I can hear two birds."],
        a: ["Two birds? What can you smell, Aunt?", "Two ducks? What can you smell, Aunt?", "Two dogs? What can you smell, Aunt?"] },
      { soz: "I can smell your soup! Do you know the answer?", duy: ["I can smell your soup! Do you know the answer?", "I can smell your cake! Do you know the answer?", "I can see your soup! Do you know the answer?"],
        a: ["My soup? You are in our garden, Aunt!", "My cake? You are in our garden, Aunt!", "My fish? You are in our garden, Aunt!"] },
      { soz: "Yes, I am! I am very hungry, Efe.", duy: ["Yes, I am! I am very hungry, Efe.", "Yes, I am! I am very thirsty, Efe.", "Yes, I am! I am very tired, Efe."],
        a: ["You are hungry? Do you want soup, Aunt?", "You are thirsty? Do you want soup, Aunt?", "You are tired? Do you want soup, Aunt?"] },
      { soz: "Yes, please! S-O-U-P!", duy: ["Yes, please! S-O-U-P!", "Yes, please! C-A-K-E!", "Yes, please! F-I-S-H!"],
        a: ["You understand, Aunt! Goodbye!", "You do not understand, Aunt! Goodbye!", "You understand, Aunt! Hello!"] }
    ]
  }
};
