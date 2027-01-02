// English, Ada 9: the voice chats (Canlı Sohbet, app/english/sohbet.js; see app/islands/english-6/sohbetler.js for the fields).
// Progress is saved against the adım's position: only ever append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-9'] = {
  // Hangi Gün? (Günler etap 4): Dede calls Efe on Tuesday to find a day to play: a lesson comes up on each school day, they agree on Sunday
  hangigun: {
    ad: 'Hangi Gün?',
    giris: 'Bugün salı. Dede telefon ediyor: Efe’yle oynamak için bir gün arıyor. Efe’nin yerine sen konuş.',
    karsi: 'dede', ben: 'efe',
    kisiler: {
      dede: { ad: 'Dede', avatar: 'avatar-dede', renk: '#e4ecd6', ses: 'a' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Efe! Is it Friday today?", duy: ["Hello, Efe! Is it Friday today?", "Hello, Efe! Is it Sunday today?", "Hello, Efe! Is it Monday today?"],
        a: ["Hello, Grandfather! It is not Friday.", "Hello, Grandfather! It is not Tuesday.", "Hello, Grandmother! It is not Friday."] },
      { soz: "What day is it, Efe?", duy: ["What day is it, Efe?", "What day is art, Efe?", "What day is music, Efe?"],
        a: ["Tuesday, Grandfather!", "Friday, Grandfather!", "Saturday, Grandfather!"] },
      { soz: "Can you play on Thursday?", duy: ["Can you play on Thursday?", "Can you play on Monday?", "Can you play on Friday?"],
        a: ["No, I cannot. I have maths on Thursday.", "No, I cannot. I have maths on Sunday.", "No, I cannot. I have maths on Saturday."] },
      { soz: "Is maths on Wednesday, too?", duy: ["Is maths on Wednesday, too?", "Is maths on Friday, too?", "Is English on Wednesday, too?"],
        a: ["Maths is not on Wednesday. I have art!", "Maths is not on Thursday. I have art!", "Maths is not on Tuesday. I have art!"] },
      { soz: "Can you draw your teacher?", duy: ["Can you draw your teacher?", "Can you draw your house?", "Can you draw your school?"],
        a: ["Yes, I can! My brown pencil is here.", "Yes, I can! My brown towel is here.", "Yes, I can! My brown soap is here."] },
      { soz: "What day is English, Efe?", duy: ["What day is English, Efe?", "What day is music, Efe?", "What day is maths, Efe?"],
        a: ["On Friday! We can read in the library.", "On Friday! We can swim in the library.", "On Friday! We can fly in the library."] },
      { soz: "There are seven days in a week! What is your favourite day?", duy: ["There are seven days in a week! What is your favourite day?", "There are seven days in a week! What is your favourite book?", "There are seven days in a week! What is your favourite toy?"],
        a: ["Saturday and Sunday are my favourite days!", "Saturday and Sunday are my favourite books!", "Saturday and Sunday are my favourite toys!"] },
      { soz: "Let's play on Sunday! I am very old, Efe.", duy: ["Let's play on Sunday! I am very old, Efe.", "Let's play on Sunday! I am very sad, Efe.", "Let's play on Wednesday! I am very old, Efe."],
        a: ["You are not old! You are very strong, Grandfather.", "You are not old! You are very weak, Grandfather.", "You are not old! You are very old, Grandfather."] },
      { soz: "Thank you! Do you want juice or milk?", duy: ["Thank you! Do you want juice or milk?", "Thank you! Do you want juice or tea?", "Thank you! Do you want soup or milk?"],
        a: ["Juice, please! Can our family play, too?", "Rice, please! Can our family play, too?", "Bread, please! Can our family play, too?"] },
      { soz: "Yes, we can! See you on Sunday, Efe!", duy: ["Yes, we can! See you on Sunday, Efe!", "Yes, we can! See you on Monday, Efe!", "Yes, we can! See you on Friday, Efe!"],
        a: ["Goodbye, Grandfather! See you on Sunday!", "Goodbye, Grandfather! See you on Monday!", "Goodbye, Grandfather! See you on Wednesday!"] }
    ]
  },
  // Orada Saat Kaç? (Saat etap 4): a phone call between two far places: it is Saturday morning in Nehir's house and night in Uncle's; they tell each other the time and the day, and Efe's alarm ends the call; the child answers for Nehir
  saat: {
    ad: 'Orada Saat Kaç?',
    giris: 'Dayı çok uzak bir ülkeden arıyor. Nehir’in evinde cumartesi sabahı, saat dokuz buçuk. Nehir’in yerine sen konuş.',
    karsi: 'dayi', ben: 'nehir',
    kisiler: {
      dayi: { ad: 'Dayı', avatar: 'avatar-dayi', renk: '#dde8d0', ses: 'a' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Nehir! What are you doing now?", duy: ["Hello, Nehir! What are you doing now?", "Hello, Nehir! What are you reading now?", "Hello, Nehir! What are you drawing now?"],
        a: ["Good morning, Uncle! I am eating my bread.", "Good evening, Uncle! I am eating my bread.", "Good afternoon, Uncle! I am eating my bread."] },
      { soz: "It is not morning, Nehir! It is night now.", duy: ["It is not morning, Nehir! It is night now.", "It is not evening, Nehir! It is night now.", "It is not afternoon, Nehir! It is night now."],
        a: ["Night? Are you sleeping, Uncle?", "Night? Are you swimming, Uncle?", "Night? Are you climbing, Uncle?"] },
      { soz: "No, I am reading. My clock is next to the lamp!", duy: ["No, I am reading. My clock is next to the lamp!", "No, I am reading. My watch is next to the lamp!", "No, I am reading. My clock is next to the door!"],
        a: ["What time is it now, Uncle?", "What time is it now, Aunt?", "What time is it now, Grandfather?"] },
      { soz: "It is half past ten. And your clock?", duy: ["It is half past ten. And your clock?", "It is half past two. And your clock?", "It is half past ten. And your watch?"],
        a: ["It is half past nine in the morning!", "It is half past nine in the evening!", "It is half past nine in the afternoon!"] },
      { soz: "What day is it, Nehir?", duy: ["What day is it, Nehir?", "What day is art, Nehir?", "What day is music, Nehir?"],
        a: ["It is Saturday, Uncle! I am not in my classroom.", "It is Monday, Uncle! I am not in my classroom.", "It is Wednesday, Uncle! I am not in my classroom."] },
      { soz: "My watch is very old. Is your watch new?", duy: ["My watch is very old. Is your watch new?", "My clock is very old. Is your watch new?", "My watch is very small. Is your watch new?"],
        a: ["Yes, it is. I like my pink watch!", "Yes, it is. I like my pink clock!", "Yes, it is. I like my pink alarm!"] },
      { soz: "Where is Efe? Is he sleeping?", duy: ["Where is Efe? Is he sleeping?", "Where is Efe? Is he reading?", "Where is Efe? Is he eating?"],
        a: ["Yes, he is! His alarm is at ten.", "Yes, he is! Her alarm is at ten.", "Yes, he is! His alarm is on ten."] },
      { soz: "Two minutes, please! My tea is in the kitchen.", duy: ["Two minutes, please! My tea is in the kitchen.", "Two hours, please! My tea is in the kitchen.", "Two minutes, please! My soup is in the kitchen."],
        a: ["Tea, Uncle? You cannot sleep!", "Coffee, Uncle? You cannot sleep!", "Milk, Uncle? You cannot sleep!"] },
      { soz: "Yes, I can! My alarm is at seven.", duy: ["Yes, I can! My alarm is at seven.", "Yes, I can! My alarm is at six.", "Yes, I can! My alarm is at eight."],
        a: ["Okay! You have eight hours, Uncle.", "Okay! You have eight minutes, Uncle.", "Okay! You have eight days, Uncle."] },
      { soz: "Listen, Nehir! Is it my alarm?", duy: ["Listen, Nehir! Is it my alarm?", "Listen, Nehir! Is it my clock?", "Listen, Nehir! Is it my watch?"],
        a: ["No, it is Efe's alarm! Good night, Uncle!", "No, it is Efe's alarm! Good morning, Uncle!", "No, it is Efe's alarm! Good afternoon, Uncle!"] }
    ]
  },
  // Favori Ayım (Aylar etap 5): an evening call: Ela hides her favourite month and gives hints, Zeynep guesses; it is October, Zeynep's birthday month; they agree to play on that day; the child answers for Zeynep
  favoriay: {
    ad: 'Favori Ayım',
    giris: 'Akşam saat sekiz buçuk. Ela telefon ediyor: favori ayını saklıyor, ipuçları veriyor. Zeynep’in yerine sen konuş, ayı bul!',
    karsi: 'ela', ben: 'zeynep',
    kisiler: {
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8', ses: 'a' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'b' }
    },
    adimlar: [
      { soz: "Good evening, Zeynep! What time is it?", duy: ["Good evening, Zeynep! What time is it?", "Good evening, Zeynep! What day is it?", "Good evening, Zeynep! What month is it?"],
        a: ["It is half past eight, Ela! I am not tired.", "It is half past two, Ela! I am not tired.", "It is half past four, Ela! I am not tired."] },
      { soz: "Let's play! I have a favourite month.", duy: ["Let's play! I have a favourite month.", "Let's play! I have a favourite day.", "Let's play! I have a favourite book."],
        a: ["Good idea! What month is it, Ela?", "Good idea! What day is it, Ela?", "Good idea! What time is it, Ela?"] },
      { soz: "It is not August, Zeynep.", duy: ["It is not August, Zeynep.", "It is not April, Zeynep.", "It is not November, Zeynep."],
        a: ["Is it June? You can swim in June!", "Is it August? You can swim in August!", "Is it December? You can swim in December!"] },
      { soz: "No! We cannot swim in my favourite month.", duy: ["No! We cannot swim in my favourite month.", "No! We cannot play in my favourite month.", "No! We cannot draw in my favourite month."],
        a: ["Is it February? It is a short month!", "Is it July? It is a short month!", "Is it August? It is a short month!"] },
      { soz: "No, it is not. There is a birthday in my month!", duy: ["No, it is not. There is a birthday in my month!", "No, it is not. There is a birthday in my family!", "No, it is not. There is a birthday in my house!"],
        a: ["Whose birthday is it, Ela?", "Whose watch is it, Ela?", "Whose clock is it, Ela?"] },
      { soz: "She is my friend! Her birthday is not in September.", duy: ["She is my friend! Her birthday is not in September.", "She is my friend! Her birthday is not in December.", "She is my cousin! Her birthday is not in September."],
        a: ["Is it Selin's birthday?", "Is it Efe's birthday?", "Is it Emir's birthday?"] },
      { soz: "No, it is not. My friend has curly hair!", duy: ["No, it is not. My friend has curly hair!", "No, it is not. My friend has blonde hair!", "No, it is not. My friend has straight hair!"],
        a: ["I have curly hair, too! Is it my birthday?", "I have blonde hair, too! Is it my birthday?", "I have straight hair, too! Is it my birthday?"] },
      { soz: "Yes, it is! I like October, Zeynep!", duy: ["Yes, it is! I like October, Zeynep!", "Yes, it is! I like November, Zeynep!", "Yes, it is! I like September, Zeynep!"],
        a: ["October? I am very surprised!", "November? I am very surprised!", "January? I am very surprised!"] },
      { soz: "Let's eat cake on your birthday! I am very excited!", duy: ["Let's eat cake on your birthday! I am very excited!", "Let's eat salad on your birthday! I am very excited!", "Let's eat soup on your birthday! I am very excited!"],
        a: ["Thank you, Ela! What day is my birthday?", "Thank you, Ela! What day is your birthday?", "Thank you, Ela! What day is his birthday?"] },
      { soz: "It is on Saturday! Let's play at two o'clock.", duy: ["It is on Saturday! Let's play at two o'clock.", "It is on Sunday! Let's play at two o'clock.", "It is on Saturday! Let's play at ten o'clock."],
        a: ["Good night, Ela! See you on Saturday!", "Good night, Ela! See you on Monday!", "Good night, Ela! See you on Friday!"] }
    ]
  },
  // Parti Telefonu (Özel Günler etap 4): a phone call: Emir invites his grandmother (Anneanne) to his birthday party; she cannot read the card, asks the day, the time and the place, and he guesses his gift; the child answers for Emir
  partitelefonu: {
    ad: 'Parti Telefonu',
    giris: 'Bugün Emir’in doğum günü. Partisi pazar günü, saat iki buçukta, bahçede. Emir, anneannesini partiye çağırıyor. Emir’in yerine sen konuş.',
    karsi: 'anneanne', ben: 'emir',
    kisiler: {
      anneanne: { ad: 'Anneanne', avatar: 'avatar-anneanne', renk: '#f3d9e0', ses: 'a' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Emir! Happy birthday!", duy: ["Hello, Emir! Happy birthday!", "Hello, Emir! Happy Children's Day!", "Hello, Emir! Happy new year!"],
        a: ["Thank you, Grandmother! I am very excited!", "Thank you, Grandmother! I am very sad!", "Thank you, Grandmother! I am very bored!"] },
      { soz: "I cannot read your card, Emir! When is the party?", duy: ["I cannot read your card, Emir! When is the party?", "I cannot read your card, Emir! Where is the party?", "I cannot read your book, Emir! When is the party?"],
        a: ["My party is on Sunday, Grandmother!", "My party is on Friday, Grandmother!", "My party is on Thursday, Grandmother!"] },
      { soz: "Okay! Is your party at two o'clock?", duy: ["Okay! Is your party at two o'clock?", "Okay! Is your party at ten o'clock?", "Okay! Is your party at five o'clock?"],
        a: ["No, it is not! It is at half past two.", "No, it is not! It is at half past four.", "No, it is not! It is at half past six."] },
      { soz: "Are there balloons in the living room?", duy: ["Are there balloons in the living room?", "Are there balloons in the bedroom?", "Are there candles in the living room?"],
        a: ["No, my party is in the garden! Nehir has a flag.", "No, my party is in the kitchen! Nehir has a flag.", "No, my party is in the classroom! Nehir has a flag."] },
      { soz: "A flag? Is it Children's Day, too?", duy: ["A flag? Is it Children's Day, too?", "A candle? Is it Children's Day, too?", "A balloon? Is it Children's Day, too?"],
        a: ["No, it is not! Children's Day is in April.", "No, it is not! Children's Day is in May.", "No, it is not! Children's Day is in June."] },
      { soz: "You are twelve years old! How many candles are there?", duy: ["You are twelve years old! How many candles are there?", "You are twelve years old! How many balloons are there?", "You are twelve years old! How many flags are there?"],
        a: ["There are twelve candles on my cake!", "There are ten candles on my cake!", "There are eleven candles on my cake!"] },
      { soz: "I have a gift, Emir! It is on my bed.", duy: ["I have a gift, Emir! It is on my bed.", "I have a balloon, Emir! It is on my bed.", "I have a gift, Emir! It is on my table."],
        a: ["A gift? Is it a book, Grandmother?", "A candle? Is it a book, Grandmother?", "A flag? Is it a book, Grandmother?"] },
      { soz: "No, it is not! You cannot read my gift.", duy: ["No, it is not! You cannot read my gift.", "No, it is not! You cannot open my gift.", "No, it is not! You cannot throw my gift."],
        a: ["Can I eat my gift? Is it a cookie?", "Can I eat my gift? Is it a candle?", "Can I eat my gift? Is it a clock?"] },
      { soz: "No, it is not a cookie! It has two arms.", duy: ["No, it is not a cookie! It has two arms.", "No, it is not a cookie! It has two legs.", "No, it is not a cake! It has two arms."],
        a: ["Is it a shirt, Grandmother?", "Is it a skirt, Grandmother?", "Is it a towel, Grandmother?"] },
      { soz: "Yes, it is! Happy birthday, Emir!", duy: ["Yes, it is! Happy birthday, Emir!", "Yes, it is! Happy birthday, Efe!", "No, it is not! Happy birthday, Emir!"],
        a: ["Thank you! See you on Sunday, Grandmother!", "Thank you! See you on Monday, Grandmother!", "Thank you! See you on Friday, Grandmother!"] }
    ]
  }
};
