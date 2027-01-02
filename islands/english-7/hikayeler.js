// English, Ada 7: the stories (Hikâyeyi Tamamla, app/english/hikaye-sorusu.js; see app/islands/english-1/hikayeler.js for the fields).
// Nehir'in Karton Evi (the owner, 25.12.2026; Odalar etap 3): Nehir sits in the cardboard house she made in the garden and says "I am in my
// house!"; Efe takes it for the real house and looks for her room by room with Ela, until they see the little house from a window.
// The owner's pictures (assets/images/english/hikaye/karton-1 … karton-10, 1248 × 832).
// Nehir is in the garden all along: garden is never a wrong option about her. Only the words taught so far (and Turkish names).
// Progress is saved against 'english-7/hikaye-<id>:<n>': only ever append kareler, never reorder them.
(window.englishHikayeler ||= {})['english-7'] = {
  karton: {
    ad: 'Nehir’in Karton Evi',
    sahneler: [{ ad: 'Evin içi', simge: '🏠' }, { ad: 'Üst kat', simge: '🚪' }, { ad: 'Bahçe', simge: '🌳' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e6dcff' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' }
    },
    kareler: [
      {"sahne": 0, "resim": "karton-1", "ust": {"kim": "efe", "soz": "Nehir! Where are you?"}, "alt": {"kim": "nehir", "a": ["I am in my house, Efe!", "I am in my bag, Efe!", "I am in my tree, Efe!"]}, "b": "Nehir neşeyle sesleniyor: “I am in my house, Efe!” (Evimdeyim, Efe!) Nehir’in çevresinde duvarlar ve bir çatı var; çantada ya da ağaçta değil."},
      {"sahne": 0, "resim": "karton-2", "ust": {"kim": "efe", "soz": "Is Nehir in the kitchen?"}, "alt": {"kim": "anne", "a": ["No, Efe. She is not in the kitchen.", "Yes, Efe. She is in the kitchen.", "No, Efe. He is not in the kitchen."]}, "b": "Anne elini açıp mutfağı gösteriyor: “No, Efe. She is not in the kitchen.” (Hayır, Efe. Mutfakta değil.) Mutfakta Nehir yok. Nehir bir kız, bu yüzden he değil, she."},
      {"sahne": 0, "resim": "karton-3", "ust": {"kim": "ela", "soz": "Who is sleeping in the living room?"}, "alt": {"kim": "efe", "a": ["My father is sleeping in the living room.", "My mother is sleeping in the living room.", "My father is eating in the living room."]}, "b": "Efe parmağını dudağına götürüp koltuğu gösteriyor: “My father is sleeping in the living room.” (Babam oturma odasında uyuyor.) Koltuktaki anne değil; Baba yemek yemiyor, gözleri kapalı."},
      {"sahne": 1, "resim": "karton-4", "ust": {"kim": "ela", "soz": "Is this your room, Efe?"}, "alt": {"kim": "efe", "a": ["No, this is Nehir's room. Her room is orange.", "No, this is Nehir's room. Her room is blue.", "No, this is Nehir's room. Her room is green."]}, "b": "Efe açık kapıyı gösteriyor: “No, this is Nehir's room. Her room is orange.” (Hayır, burası Nehir’in odası. Odası turuncu.) Duvarlar mavi ya da yeşil değil, turuncu."},
      {"sahne": 1, "resim": "karton-5", "ust": {"kim": "efe", "soz": "Nehir is not in her bedroom!"}, "alt": {"kim": "ela", "a": ["Look! Pamuk is sleeping in her bedroom!", "Look! Emir is sleeping in her bedroom!", "Look! Pamuk is eating in her bedroom!"]}, "b": "Ela gülerek yatağı gösteriyor: “Look! Pamuk is sleeping in her bedroom!” (Bak! Pamuk onun yatak odasında uyuyor!) Yataktaki Emir değil; Pamuk yemek yemiyor, gözleri kapalı."},
      {"sahne": 1, "resim": "karton-6", "ust": {"kim": "efe", "soz": "Nehir! Are you in the bathroom?"}, "alt": {"kim": "emir", "a": ["No! I am Emir!", "Yes! I am Emir!", "No! I am Nehir!"]}, "b": "Emir köpüklü saçlarıyla kapıdan bakıyor: “No! I am Emir!” (Hayır! Ben Emir’im!) Efe banyoda Nehir’i arıyordu; kapıdan bakan Nehir değil, Emir."},
      {"sahne": 2, "resim": "karton-7", "ust": {"kim": "efe", "soz": "What is that, Ela?"}, "alt": {"kim": "ela", "a": ["That is a very small house!", "That is a very big house!", "That is a very small tree!"]}, "b": "Ela pencereden bahçeyi gösteriyor: “That is a very small house!” (Şu, çok küçük bir ev!) Ev büyük değil, ağaçtan bile küçük; ağaç da küçük değil, kocaman."},
      {"sahne": 2, "resim": "karton-8", "ust": {"kim": "ela", "soz": "Are these your shoes, Efe?"}, "alt": {"kim": "efe", "a": ["No! These are Nehir's shoes!", "No! These are Pamuk's shoes!", "No! These are Nehir's hats!"]}, "b": "Efe turuncu ayakkabıları tanıyor: “No! These are Nehir's shoes!” (Hayır! Bunlar Nehir’in ayakkabıları!) Kediler ayakkabı giymez; bunlar şapka da değil."},
      {"sahne": 2, "resim": "karton-9", "ust": {"kim": "efe", "soz": "Is this your house, Nehir?"}, "alt": {"kim": "nehir", "a": ["Yes! My house has one room.", "Yes! My house has two rooms.", "Yes! My house has four rooms."]}, "b": "Nehir bir parmağını kaldırıyor: “Yes! My house has one room.” (Evet! Evimin bir odası var.) Küçük evin içinde iki ya da dört oda yok, tek bir oda var."},
      {"sahne": 2, "resim": "karton-10", "ust": {"kim": "anne", "soz": "What are you doing, Nehir?"}, "alt": {"kim": "nehir", "a": ["We are eating grapes in my house!", "We are eating apples in my house!", "We are eating bananas in my house!"]}, "b": "Nehir arkadaşlarıyla küçük evinde oturuyor: “We are eating grapes in my house!” (Evimde üzüm yiyoruz!) Kâsede elma ya da muz yok, mor üzümler var."}
    ]
  },
  // Sürpriz Kahvaltı (the owner, 25.12.2026; Mutfak etap 3): Mother is asleep; Efe, Emir and Nehir make her a surprise breakfast, Nehir puts things in funny
  // places. A 10th kare (Mother's purple cup is in the fridge; ISTASYON-PLANI.md) comes when the owner's picture is ready: appended at the end
  kahvalti: {
    ad: 'Sürpriz Kahvaltı',
    sahneler: [{ ad: 'Üst kat', simge: '🚪' }, { ad: 'Mutfak', simge: '🥄' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e6dcff' }
    },
    kareler: [
      {"sahne": 0, "resim": "kahvalti-1", "ust": {"kim": "nehir", "soz": "Good morning, Mother!"}, "alt": {"kim": "efe", "a": ["She is sleeping, Nehir!", "She is eating, Nehir!", "She is running, Nehir!"]}, "b": "Efe parmağını dudağına götürüp yatağı gösteriyor: “She is sleeping, Nehir!” (O uyuyor, Nehir!) Anne bir şey yemiyor, koşmuyor da; gözleri kapalı."},
      {"sahne": 1, "resim": "kahvalti-2", "ust": {"kim": "emir", "soz": "What is in the fridge, Efe?"}, "alt": {"kim": "efe", "a": ["Cheese and tomatoes!", "Cheese and potatoes!", "Honey and tomatoes!"]}, "b": "Efe buzdolabının rafını gösteriyor: “Cheese and tomatoes!” (Peynir ve domatesler!) Rafta patates ya da bal yok."},
      {"sahne": 1, "resim": "kahvalti-3", "ust": {"kim": "emir", "soz": "Is this your cup, Nehir?"}, "alt": {"kim": "nehir", "a": ["No, this is Mother's cup. It is purple.", "No, this is Mother's plate. It is purple.", "No, this is Mother's cup. It is yellow."]}, "b": "Nehir fincanı iki eliyle tutuyor: “No, this is Mother's cup. It is purple.” (Hayır, bu annemin fincanı. Mor.) Elindeki tabak değil; fincan sarı da değil."},
      {"sahne": 1, "resim": "kahvalti-4", "ust": {"kim": "efe", "soz": "Where are the forks, Nehir?"}, "alt": {"kim": "nehir", "a": ["They are in the big glass!", "They are in the small glass!", "They are in the big fridge!"]}, "b": "Nehir gururla büyük bardağı gösteriyor: “They are in the big glass!” (Büyük bardağın içindeler!) Küçük bardak boş; çatallar buzdolabında da değil."},
      {"sahne": 1, "resim": "kahvalti-5", "ust": {"kim": "emir", "soz": "Is my plate on the table, Nehir?"}, "alt": {"kim": "nehir", "a": ["No, it is not. It is on your chair!", "No, it is not. It is under your chair!", "No, it is not. It is on the fridge!"]}, "b": "Nehir sandalyeyi gösteriyor: “No, it is not. It is on your chair!” (Hayır, değil. Senin sandalyenin üstünde!) Tabak sandalyenin altında ya da buzdolabının üstünde değil."},
      {"sahne": 1, "resim": "kahvalti-6", "ust": {"kim": "efe", "soz": "The spoons are not on the table!"}, "alt": {"kim": "nehir", "a": ["Look! I have four spoons!", "Look! I have two spoons!", "Look! I have four forks!"]}, "b": "Nehir kaşıkları çiçek gibi uzatıyor: “Look! I have four spoons!” (Bak! Bende dört kaşık var!) Kaşıklar iki tane değil, dört tane; elindekiler çatal da değil."},
      {"sahne": 1, "resim": "kahvalti-7", "ust": {"kim": "nehir", "soz": "And the forks, Efe?"}, "alt": {"kim": "efe", "a": ["They are next to the plates.", "They are under the plates.", "They are next to the cups."]}, "b": "Efe masayı gösteriyor: “They are next to the plates.” (Tabakların yanındalar.) Çatallar tabakların altında değil; masada fincan da yok."},
      {"sahne": 1, "resim": "kahvalti-8", "ust": {"kim": "nehir", "soz": "Good morning, Mother! Do you want juice?"}, "alt": {"kim": "anne", "a": ["Yes, please. I feel very happy!", "Yes, please. I feel very sad!", "Yes, please. I feel very angry!"]}, "b": "Anne ellerini yanaklarına koymuş, gülüyor: “Yes, please. I feel very happy!” (Evet, lütfen. Çok mutluyum!) Anne üzgün ya da kızgın değil."},
      {"sahne": 1, "resim": "kahvalti-9", "ust": {"kim": "anne", "soz": "Who is on my chair?"}, "alt": {"kim": "emir", "a": ["Pamuk is sleeping on your chair!", "Pamuk is eating on your chair!", "Nehir is sleeping on your chair!"]}, "b": "Emir gülerek sandalyeyi gösteriyor: “Pamuk is sleeping on your chair!” (Pamuk senin sandalyende uyuyor!) Pamuk bir şey yemiyor; Nehir de ayakta, masanın arkasında."},
      {"sahne": 1, "resim": "kahvalti-10", "ust": {"kim": "anne", "soz": "Can I have my cup, please?"}, "alt": {"kim": "nehir", "a": ["Yes! It is in the fridge, Mother!", "Yes! It is on the fridge, Mother!", "Yes! It is in the garden, Mother!"]}, "b": "Nehir açık buzdolabını gösteriyor: “Yes! It is in the fridge, Mother!” (Evet! Buzdolabının içinde, anne!) Mor fincan buzdolabının üstünde ya da bahçede değil."}
    ]
  },
  // Penceredeki Gölge (the owner, 25.12.2026; Oturma Odası etap 3): a big shadow on the curtain, the children take it for a bear; it is Father in his cook's hat,
  // who left his key at home. The owner's pictures golge-1 … golge-10
  golge: {
    ad: 'Penceredeki Gölge',
    sahneler: [{ ad: 'Oturma odası', simge: '🛋️' }, { ad: 'Evin önü', simge: '🚪' }, { ad: 'Oturma odası', simge: '🔑' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e6dcff' },
      baba: { ad: 'Baba', avatar: 'avatar-baba-asci', renk: '#d5efd8' }
    },
    kareler: [
      {"sahne": 0, "resim": "golge-1", "ust": {"kim": "nehir", "soz": "What is it doing, Emir?"}, "alt": {"kim": "emir", "a": ["It is eating fish.", "It is eating honey.", "It is eating grass."]}, "b": "Emir televizyondaki ayıyı gösteriyor: “It is eating fish.” (Balık yiyor.) Ayının ağzında bal ya da ot yok, gri bir balık var."},
      {"sahne": 0, "resim": "golge-2", "ust": {"kim": "emir", "soz": "What is that, Nehir?"}, "alt": {"kim": "nehir", "a": ["There is a bear next to the window!", "There is a bear next to the door!", "There is a key next to the window!"]}, "b": "Nehir gölgeyi gösteriyor: “There is a bear next to the window!” (Pencerenin yanında bir ayı var!) Gölge kapıda değil; anahtar da değil."},
      {"sahne": 0, "resim": "golge-3", "ust": {"kim": "emir", "soz": "Is it a small bear, Efe?"}, "alt": {"kim": "efe", "a": ["No! It is taller than my father!", "No! It is shorter than my father!", "Yes! It is taller than my father!"]}, "b": "Efe kolunu yukarı kaldırıyor: “No! It is taller than my father!” (Hayır! Babamdan uzun!) Gölge küçük değil, kocaman."},
      {"sahne": 0, "resim": "golge-4", "ust": {"kim": "efe", "soz": "Where is Pamuk?"}, "alt": {"kim": "nehir", "a": ["Pamuk is under the sofa!", "Pamuk is on the sofa!", "Pamuk is under the TV!"]}, "b": "Nehir eğilmiş, beyaz kuyruğu gösteriyor: “Pamuk is under the sofa!” (Pamuk koltuğun altında!) Pamuk koltuğun üstünde ya da televizyonun altında değil."},
      {"sahne": 0, "resim": "golge-5", "ust": {"kim": "nehir", "soz": "Is it next to the window, Emir?"}, "alt": {"kim": "emir", "a": ["No! It is next to the door!", "No! It is next to the TV!", "Yes! It is next to the door!"]}, "b": "Emir kapının yanındaki camı gösteriyor: “No! It is next to the door!” (Hayır! Kapının yanında!) Perdede artık gölge yok; televizyonun yanında da değil."},
      {"sahne": 0, "resim": "golge-6", "ust": {"kim": "nehir", "soz": "What is in the garden, Mother?"}, "alt": {"kim": "anne", "a": ["There is not a bear in the garden, Nehir.", "There is a bear in the garden, Nehir.", "There is not a tree in the garden, Nehir."]}, "b": "Anne bahçeye bakıyor: “There is not a bear in the garden, Nehir.” (Bahçede ayı yok, Nehir.) Bahçede ayı yok ama ağaç var."},
      {"sahne": 0, "resim": "golge-7", "ust": {"kim": "emir", "soz": "What is it wearing?"}, "alt": {"kim": "efe", "a": ["It is wearing a white hat!", "It is wearing a black hat!", "It is wearing a yellow hat!"]}, "b": "Efe camda bir şapka görüyor, elini başına koyuyor: “It is wearing a white hat!” (Beyaz bir şapka takıyor!) Şapka siyah ya da sarı değil."},
      {"sahne": 1, "resim": "golge-8", "ust": {"kim": "efe", "soz": "Who are you?"}, "alt": {"kim": "baba", "a": ["I am not a bear! I am your father!", "I am not a bear! I am your mother!", "I am not a bear! I am your grandfather!"]}, "b": "Baba elini göğsüne koymuş, gülüyor: “I am not a bear! I am your father!” (Ben ayı değilim! Ben senin babanım!) Kapıdaki anne ya da dede değil, aşçı şapkasıyla Baba."},
      {"sahne": 2, "resim": "golge-9", "ust": {"kim": "efe", "soz": "Is your key in your bag, Father?"}, "alt": {"kim": "baba", "a": ["No, it is not. It is next to the lamp!", "No, it is not. It is next to the TV!", "No, it is not. It is next to the window!"]}, "b": "Baba anahtarı gösteriyor: “No, it is not. It is next to the lamp!” (Hayır, değil. Lambanın yanında!) Televizyon da pencere de uzakta."},
      {"sahne": 2, "resim": "golge-10", "ust": {"kim": "anne", "soz": "How many bears are there, Nehir?"}, "alt": {"kim": "nehir", "a": ["There is one bear. It is on the sofa!", "There is one bear. It is under the sofa!", "There is one bear. It is in the garden!"]}, "b": "Nehir gülüyor: “There is one bear. It is on the sofa!” (Bir ayı var. Koltuğun üstünde!) Koltuğun altında ya da bahçede değil."}
    ]
  },
  // Pamuk'un Banyosu (Yatak Odası ve Banyo etap 3): Pamuk the cat comes home covered in mud and runs from its bath, over the bed and the wardrobe, until Nehir brings its ball; at the end Pamuk is white and the children have cat ears of foam (the owner, 25.12.2026). Pictures kopuk-1 … kopuk-10
  kopuk: {
    ad: 'Pamuk’un Banyosu',
    sahneler: [{ ad: 'Oturma odası', simge: '🛋️' }, { ad: 'Banyo', simge: '🛁' }, { ad: 'Efe’nin odası', simge: '🛏️' }, { ad: 'Banyo', simge: '🧼' }, { ad: 'Oturma odası', simge: '🐱' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e6dcff' }
    },
    kareler: [
      {"sahne": 0, "resim": "kopuk-1", "ust": {"kim": "nehir", "soz": "Who is here, Emir?"}, "alt": {"kim": "emir", "a": ["Pamuk is here! It is brown!", "Pamuk is here! It is black!", "Pamuk is here! It is orange!"]}, "b": "Emir kapıdan giren çamurlu Pamuk’u gösteriyor: “Pamuk is here! It is brown!” (Pamuk burada! Kahverengi!) Pamuk siyah ya da turuncu değil."},
      {"sahne": 1, "resim": "kopuk-2", "ust": {"kim": "anne", "soz": "Where is the soap, Nehir?"}, "alt": {"kim": "nehir", "a": ["Here is the soap, Mother!", "Here is the towel, Mother!", "Here is the brush, Mother!"]}, "b": "Nehir sabunu uzatıyor: “Here is the soap, Mother!” (İşte sabun, anne!) Elinde havlu ya da fırça yok."},
      {"sahne": 1, "resim": "kopuk-3", "ust": {"kim": "anne", "soz": "Is Pamuk in the water, Efe?"}, "alt": {"kim": "efe", "a": ["No, Pamuk is not here! It is in the bedroom!", "No, Pamuk is not here! It is in the kitchen!", "No, Pamuk is not here! It is in the garden!"]}, "b": "Efe kapıdan Pamuk’u gösteriyor: “No, Pamuk is not here! It is in the bedroom!” (Hayır, Pamuk burada değil! Yatak odasında!) Pamuk mutfakta ya da bahçede değil."},
      {"sahne": 2, "resim": "kopuk-4", "ust": {"kim": "nehir", "soz": "What is it doing, Emir?"}, "alt": {"kim": "emir", "a": ["It is jumping on Efe’s bed!", "It is sleeping on Efe’s bed!", "It is jumping on Efe’s wardrobe!"]}, "b": "Emir yatağı gösterip gülüyor: “It is jumping on Efe’s bed!” (Efe’nin yatağında zıplıyor!) Pamuk uyumuyor; gardırobun üstü de boş."},
      {"sahne": 2, "resim": "kopuk-5", "ust": {"kim": "anne", "soz": "What is on your wardrobe, Efe?"}, "alt": {"kim": "efe", "a": ["There is a brown cat on my wardrobe!", "There is a brown cat in my wardrobe!", "There is a brown dog on my wardrobe!"]}, "b": "Efe gardırobun tepesini gösteriyor: “There is a brown cat on my wardrobe!” (Gardırobumun üstünde kahverengi bir kedi var!) Pamuk gardırobun içinde değil; köpek de değil."},
      {"sahne": 2, "resim": "kopuk-6", "ust": {"kim": "nehir", "soz": "Look! Can Pamuk fly?"}, "alt": {"kim": "efe", "a": ["No! Cats cannot fly!", "No! Cats cannot jump!", "No! Birds cannot fly!"]}, "b": "Efe ellerini iki yana açmış, gülüyor: “No! Cats cannot fly!” (Hayır! Kediler uçamaz!) Kediler zıplayabilir, Pamuk da şimdi zıplıyor; kuşlar da uçabilir."},
      {"sahne": 2, "resim": "kopuk-7", "ust": {"kim": "emir", "soz": "What is that, Nehir?"}, "alt": {"kim": "nehir", "a": ["This is Pamuk’s favourite ball!", "This is Pamuk’s favourite towel!", "This is Pamuk’s favourite brush!"]}, "b": "Nehir topu havaya kaldırıyor: “This is Pamuk’s favourite ball!” (Bu, Pamuk’un en sevdiği top!) Elinde havlu ya da fırça yok."},
      {"sahne": 3, "resim": "kopuk-8", "ust": {"kim": "anne", "soz": "Is this Pamuk’s brush, Emir?"}, "alt": {"kim": "emir", "a": ["No, it is not. It is my toothbrush!", "No, it is not. It is my towel!", "No, it is not. It is my ball!"]}, "b": "Emir elindeki fırçayı kaldırmış, utangaç gülüyor: “No, it is not. It is my toothbrush!” (Hayır, değil. O benim diş fırçam!) Elinde havlu ya da top yok."},
      {"sahne": 3, "resim": "kopuk-9", "ust": {"kim": "anne", "soz": "How many cats are there, Nehir?"}, "alt": {"kim": "nehir", "a": ["There are four white cats!", "There are two white cats!", "There are four black cats!"]}, "b": "Nehir dört parmağını kaldırıyor: “There are four white cats!” (Dört beyaz kedi var!) Pamuk bir, köpük kulaklı çocuklar üç; hepsi dört eder, kulaklar da siyah değil."},
      {"sahne": 4, "resim": "kopuk-10", "ust": {"kim": "nehir", "soz": "Where is my towel, Efe?"}, "alt": {"kim": "efe", "a": ["Look! Pamuk is on your towel!", "Look! Pamuk is on your bed!", "Look! Pamuk is next to your towel!"]}, "b": "Efe Pamuk’u gösteriyor: “Look! Pamuk is on your towel!” (Bak! Pamuk senin havlunun üstünde!) Pamuk yatakta ya da havlunun yanında değil."}
    ]
  }
};
