// English, Ada 11: the voice chats (Canlı Sohbet, app/english/sohbet.js; see app/islands/english-6/sohbetler.js for the fields).
// Progress is saved against the adım's position: only ever append adimlar, never reorder them.
(window.englishSohbetler ||= {})['english-11'] = {
  // Aynı Ay (Doğadaki Yerler etap 5): Selin phones Zeynep at night: one is on the beach, the other on the mountain; they tell each other what they see and find out that they see the same moon; the child speaks as Zeynep
  ayniay: {
    ad: 'Aynı Ay',
    giris: 'Gece oldu. Zeynep, ailesiyle dağda. Selin telefon ediyor, o başka bir yerde. Zeynep’in yerine sen konuş.',
    karsi: 'selin', ben: 'zeynep',
    kisiler: {
      selin: { ad: 'Selin', avatar: 'avatar-selin', renk: '#e6dcff', ses: 'a' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4', ses: 'b' }
    },
    adimlar: [
      { soz: "Good evening, Zeynep! Where are you?", duy: ["Good evening, Zeynep! Where are you?", "Good evening, Zeynep! How are you?", "Good evening, Zeynep! Who are you?"],
        a: ["Good evening! I am on the mountain, Selin!", "Good evening! I am on the beach, Selin!", "Good evening! I am on the island, Selin!"] },
      { soz: "On the mountain? My mother and I are on the beach!", duy: ["On the mountain? My mother and I are on the beach!", "On the mountain? My mother and I are on the island!", "On the mountain? My mother and I are in the forest!"],
        a: ["On the beach? Are you swimming, Selin?", "On the island? Are you swimming, Selin?", "In the forest? Are you swimming, Selin?"] },
      { soz: "No, I am not. What can you see, Zeynep?", duy: ["No, I am not. What can you see, Zeynep?", "No, I am not. What can you hear, Zeynep?", "No, I am not. What can you smell, Zeynep?"],
        a: ["I can see a forest, but the sky is black!", "I can hear a forest, but the sky is black!", "I can smell a forest, but the sky is black!"] },
      { soz: "Is there a bear in the forest?", duy: ["Is there a bear in the forest?", "Is there a fox in the forest?", "Is there a wolf in the forest?"],
        a: ["I can hear a bear, but it is my father!", "I can hear a fox, but it is my father!", "I can hear a wolf, but it is my father!"] },
      { soz: "Your father? Is he sleeping?", duy: ["Your father? Is he sleeping?", "Your father? Is he eating?", "Your father? Is he singing?"],
        a: ["Yes, he is sleeping next to the river!", "Yes, he is eating next to the river!", "Yes, he is singing next to the river!"] },
      { soz: "I love the beach! There is an island in the sea.", duy: ["I love the beach! There is an island in the sea.", "I love the beach! There is a dolphin in the sea.", "I love the beach! There is a turtle in the sea."],
        a: ["An island? Is it big?", "A dolphin? Is it big?", "A turtle? Is it big?"] },
      { soz: "It is not big, but it has a tail!", duy: ["It is not big, but it has a tail!", "It is not big, but it has a nose!", "It is not big, but it has a mouth!"],
        a: ["A tail? Your island is a shark!", "A nose? Your island is a shark!", "A mouth? Your island is a shark!"] },
      { soz: "I am drawing, Zeynep! How do you spell shark?", duy: ["I am drawing, Zeynep! How do you spell shark?", "I am drawing, Zeynep! How do you spell turtle?", "I am drawing, Zeynep! How do you spell island?"],
        a: ["S-H-A-R-K! Is your sky black, too?", "T-U-R-T-L-E! Is your sky black, too?", "I-S-L-A-N-D! Is your sky black, too?"] },
      { soz: "It is black, but the moon is white!", duy: ["It is black, but the moon is white!", "It is black, but the moon is yellow!", "It is black, but the moon is orange!"],
        a: ["White? My moon is white, too!", "Yellow? My moon is yellow, too!", "Orange? My moon is orange, too!"] },
      { soz: "It is our moon, Zeynep! Good night!", duy: ["It is our moon, Zeynep! Good night!", "It is our star, Zeynep! Good night!", "It is our sky, Zeynep! Good night!"],
        a: ["Good night, Selin! Good night, Moon!", "Good night, Selin! Good night, Star!", "Good night, Selin! Good night, Sky!"] }
    ]
  },
  // Anneannenin Çantası (Hava Durumu etap 5): Nehir's grandmother packs her bag for a visit and asks about the weather on the phone; it keeps changing, so in the end she jokes about putting the whole wardrobe in the bag
  canta: {
    ad: 'Anneannenin Çantası',
    giris: 'Anneanne bugün Nehirlere gelecek. Çantasını hazırlarken telefon ediyor. Nehir’in penceresinden güneş görünüyor. Nehir’in yerine sen konuş.',
    karsi: 'anneanne', ben: 'nehir',
    kisiler: {
      anneanne: { ad: 'Anneanne', avatar: 'avatar-anneanne', renk: '#f3d9e0', ses: 'a' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc', ses: 'b' }
    },
    adimlar: [
      { soz: "Good morning, Nehir! How is the weather?", duy: ["Good morning, Nehir! How is the weather?", "Good morning, Nehir! How is the baby?", "Good morning, Nehir! How is the cat?"],
        a: ["Good morning, Grandmother! It is sunny today!", "Good morning, Grandmother! It is rainy today!", "Good morning, Grandmother! It is snowy today!"] },
      { soz: "I love the sun! My dress is in my bag.", duy: ["I love the sun! My dress is in my bag.", "I love the sun! My skirt is in my bag.", "I love the sun! My shirt is in my bag."],
        a: ["I love your dress, Grandmother!", "I love your skirt, Grandmother!", "I love your shirt, Grandmother!"] },
      { soz: "Thank you! Are there clouds in the sky?", duy: ["Thank you! Are there clouds in the sky?", "Thank you! Are there birds in the sky?", "Thank you! Are there balloons in the sky?"],
        a: ["There is a cloud, but it is small!", "There is a bird, but it is small!", "There is a balloon, but it is small!"] },
      { soz: "Is it windy, Nehir?", duy: ["Is it windy, Nehir?", "Is it snowy, Nehir?", "Is it hot, Nehir?"],
        a: ["Yes, it is very windy! Efe’s hat is flying!", "Yes, it is very snowy! Efe’s hat is flying!", "Yes, it is very hot! Efe’s hat is flying!"] },
      { soz: "I do not like the wind! My trousers are in my bag, too.", duy: ["I do not like the wind! My trousers are in my bag, too.", "I do not like the wind! My socks are in my bag, too.", "I do not like the wind! My shoes are in my bag, too."],
        a: ["Your dress and your trousers? Is your bag big?", "Your dress and your socks? Is your bag big?", "Your dress and your shoes? Is your bag big?"] },
      { soz: "Yes, it is! Where is Efe, Nehir?", duy: ["Yes, it is! Where is Efe, Nehir?", "Yes, it is! How is Efe, Nehir?", "Yes, it is! Who is Efe, Nehir?"],
        a: ["He is jumping in the garden, but it is rainy!", "He is jumping in the kitchen, but it is rainy!", "He is jumping in the bedroom, but it is rainy!"] },
      { soz: "The rain is cold! Why is he jumping?", duy: ["The rain is cold! Why is he jumping?", "The rain is cold! Why is he singing?", "The rain is cold! Why is he running?"],
        a: ["Because his hat is in the tree!", "Because his hat is in the fridge!", "Because his hat is in the wardrobe!"] },
      { soz: "My coat is in my bag, too! Can you see the sun, Nehir?", duy: ["My coat is in my bag, too! Can you see the sun, Nehir?", "My coat is in my bag, too! Can you see the tree, Nehir?", "My coat is in my bag, too! Can you see the cat, Nehir?"],
        a: ["I cannot see the sun because it is cloudy!", "I cannot see the tree because it is cloudy!", "I cannot see the cat because it is cloudy!"] },
      { soz: "Can I put my wardrobe in my bag, Nehir?", duy: ["Can I put my wardrobe in my bag, Nehir?", "Can I put my bed in my bag, Nehir?", "Can I put my sofa in my bag, Nehir?"],
        a: ["No, Grandmother! Your wardrobe is very big!", "No, Grandmother! Your wardrobe is very small!", "No, Grandmother! Your wardrobe is very new!"] },
      { soz: "Your weather is very funny! See you, Nehir!", duy: ["Your weather is very funny! See you, Nehir!", "Your house is very funny! See you, Nehir!", "Your garden is very funny! See you, Nehir!"],
        a: ["I love our funny weather! See you, Grandmother!", "I love our funny house! See you, Grandmother!", "I love our funny garden! See you, Grandmother!"] }
    ]
  },
  // Ters Mevsimler (Mevsimler etap 4): Emir's uncle phones from a far country where it is summer while it is winter at home; Emir is surprised, they compare their gardens and at the end swap the sun and the snow as a joke; the child speaks as Emir
  ters: {
    ad: 'Ters Mevsimler',
    giris: 'Emir’in dayısı çok uzak bir ülkede. Bugün telefon ediyor. Emir’in evinde kış, dışarıda kar var. Emir’in yerine sen konuş.',
    karsi: 'dayi', ben: 'emir',
    kisiler: {
      dayi: { ad: 'Dayı', avatar: 'avatar-dayi', renk: '#dde8d0', ses: 'a' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc', ses: 'b' }
    },
    adimlar: [
      { soz: "Hello, Emir! I can hear the wind.", duy: ["Hello, Emir! I can hear the wind.", "Hello, Emir! I can hear the rain.", "Hello, Emir! I can hear the cat."],
        a: ["Hello, Uncle! The wind blows in winter!", "Hello, Uncle! The wind blows in summer!", "Hello, Uncle! The wind blows in spring!"] },
      { soz: "It is not cold today. I can swim in the lake!", duy: ["It is not cold today. I can swim in the lake!", "It is not windy today. I can swim in the lake!", "It is not rainy today. I can swim in the lake!"],
        a: ["In the lake? Are you a fish, Uncle?", "In the lake? Are you a rabbit, Uncle?", "In the lake? Are you a cat, Uncle?"] },
      { soz: "No, I am not! It is summer now.", duy: ["No, I am not! It is summer now.", "No, I am not! It is spring now.", "No, I am not! It is autumn now."],
        a: ["Summer? What month is it, Uncle?", "Spring? What month is it, Uncle?", "Autumn? What month is it, Uncle?"] },
      { soz: "It is January, Emir. It is hot in January!", duy: ["It is January, Emir. It is hot in January!", "It is January, Emir. It is cold in January!", "It is January, Emir. It is windy in January!"],
        a: ["It is not hot in January, Uncle! My garden is white.", "It is not cold in January, Uncle! My garden is white.", "It is not snowy in January, Uncle! My garden is white."] },
      { soz: "White? There are red flowers in my garden!", duy: ["White? There are red flowers in my garden!", "White? There are red birds in my garden!", "White? There are red apples in my garden!"],
        a: ["Flowers do not grow in winter, Uncle!", "Flowers do not grow in spring, Uncle!", "Flowers do not grow in summer, Uncle!"] },
      { soz: "It is not winter, Emir! The sun always shines.", duy: ["It is not winter, Emir! The sun always shines.", "It is not winter, Emir! The sun never shines.", "It is not winter, Emir! The sun sometimes shines."],
        a: ["Always? Does it rain, Uncle?", "Never? Does it rain, Uncle?", "Sometimes? Does it rain, Uncle?"] },
      { soz: "Yes, it sometimes rains. It does not snow!", duy: ["Yes, it sometimes rains. It does not snow!", "Yes, it always rains. It does not snow!", "Yes, it sometimes rains. It never snows!"],
        a: ["When does it snow, Uncle?", "When does it rain, Uncle?", "Why does it snow, Uncle?"] },
      { soz: "In winter, Emir! It is cold in July.", duy: ["In winter, Emir! It is cold in July.", "In winter, Emir! It is cold in August.", "In winter, Emir! It is hot in July."],
        a: ["In July? I can swim in July!", "In August? I can swim in August!", "In January? I can swim in January!"] },
      { soz: "I love the snow! Can you give me your snow, please?", duy: ["I love the snow! Can you give me your snow, please?", "I love the rain! Can you give me your rain, please?", "I love the wind! Can you give me your wind, please?"],
        a: ["Yes! Can you give me your sun, please?", "Yes! Can you give me your snow, please?", "Yes! Can you give me your winter, please?"] },
      { soz: "Here is the sun, Emir! Goodbye!", duy: ["Here is the sun, Emir! Goodbye!", "Here is the moon, Emir! Goodbye!", "Here is the rain, Emir! Goodbye!"],
        a: ["Here is the snow, Uncle! Goodbye!", "Here is the sun, Uncle! Goodbye!", "Here is the summer, Uncle! Goodbye!"] }
    ]
  }
};
