// English, Ada 6: the stories (Hikâyeyi Tamamla, app/english/hikaye-sorusu.js; see app/islands/english-1/hikayeler.js for the fields).
// Kayıp Tavşan (the owner, 23.12.2026; Evde ve Çiftlikte etap 4): Nehir's white rabbit is lost on the farm of Anneanne and her husband
// (the mother's side: dede-anne); every white thing far away looks like it (a chicken, a sheep, ducks), then the donkey's long ears;
// it sits in Anneanne's carrot basket. In the English lines the children say Grandmother and Grandfather.
// The owner's pictures (assets/images/english/hikaye/tavsan-1 … tavsan-10, 1248 × 832).
// Only the words taught so far (and Turkish names). Progress is saved against 'english-6/hikaye-<id>:<n>': only ever append kareler, never reorder them.
(window.englishHikayeler ||= {})['english-6'] = {
  tavsan: {
    ad: 'Kayıp Tavşan',
    sahneler: [{ ad: 'Çiftlik', simge: '🏡' }, { ad: 'Arayış', simge: '🔍' }, { ad: 'Mutfak kapısı', simge: '🥕' }],
    kisiler: {
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      anneanne: { ad: 'Anneanne', avatar: 'avatar-anneanne', renk: '#f3d9e0' },
      dede: { ad: 'Dede', avatar: 'avatar-dede-anne', renk: '#e4e4e0' }
    },
    kareler: [
      {"sahne": 0, "resim": "tavsan-1", "ust": {"kim": "anneanne", "soz": "Good morning! Is this your rabbit, Nehir?"}, "alt": {"kim": "nehir", "a": ["Yes! I have a white rabbit.", "Yes! I have a white cat.", "Yes! I have a white duck."]}, "b": "Nehir’in kucağında beyaz bir tavşan var: “Yes! I have a white rabbit.” (Evet! Beyaz bir tavşanım var.) Kucağındaki kedi de ördek de değil."},
      {"sahne": 0, "resim": "tavsan-2", "ust": {"kim": "efe", "soz": "Are you okay, Nehir?"}, "alt": {"kim": "nehir", "a": ["No, I am not. I want my rabbit!", "No, I am not. I want my dog!", "No, I am not. I want my turtle!"]}, "b": "Sepet boş, tavşan kaybolmuş; Nehir üzgün: “No, I am not. I want my rabbit!” (Hayır, değilim. Tavşanımı istiyorum!) Kaybolan köpek ya da kaplumbağa değil."},
      {"sahne": 0, "resim": "tavsan-3", "ust": {"kim": "dede", "soz": "What colour is your rabbit, Nehir?"}, "alt": {"kim": "nehir", "a": ["It is white. It has long ears.", "It is brown. It has long ears.", "It is white. It has short ears."]}, "b": "Nehir elleriyle tavşanın uzun kulaklarını gösteriyor: “It is white. It has long ears.” (O beyaz. Uzun kulakları var.) Tavşan kahverengi değil, kulakları da kısa değil."},
      {"sahne": 1, "resim": "tavsan-4", "ust": {"kim": "nehir", "soz": "Look! Is that a rabbit or a chicken?"}, "alt": {"kim": "efe", "a": ["It is a chicken, Nehir.", "It is a rabbit, Nehir.", "It is a cow, Nehir."]}, "b": "Çitin arkasındaki beyaz hayvanın gagası ve kırmızı ibiği var: “It is a chicken, Nehir.” (O bir tavuk, Nehir.) Tavşan da inek de değil."},
      {"sahne": 1, "resim": "tavsan-5", "ust": {"kim": "efe", "soz": "Is that a rabbit, Grandfather?"}, "alt": {"kim": "dede", "a": ["That is not a rabbit. It is a sheep!", "That is not a rabbit. It is a horse!", "That is not a rabbit. It is a donkey!"]}, "b": "Çalının yanındaki beyaz, yünlü hayvan bir koyun: “That is not a rabbit. It is a sheep!” (Şu bir tavşan değil. O bir koyun!) At da eşek de yünlü olmaz."},
      {"sahne": 1, "resim": "tavsan-6", "ust": {"kim": "nehir", "soz": "Are those rabbits, Efe?"}, "alt": {"kim": "efe", "a": ["No, Nehir. Those ducks are white.", "No, Nehir. Those cows are white.", "No, Nehir. Those cats are white."]}, "b": "Gölette iki beyaz ördek yüzüyor: “No, Nehir. Those ducks are white.” (Hayır, Nehir. Şu ördekler beyaz.) Suda inek de kedi de yok."},
      {"sahne": 1, "resim": "tavsan-7", "ust": {"kim": "nehir", "soz": "Look! It has long ears!"}, "alt": {"kim": "dede", "a": ["No, Nehir. That is my donkey!", "No, Nehir. That is my cow!", "No, Nehir. That is my dog!"]}, "b": "Bölmenin üstünden bakan uzun kulaklı, gri hayvan bir eşek: “No, Nehir. That is my donkey!” (Hayır, Nehir. Şu benim eşeğim!) İnek de köpek de değil."},
      {"sahne": 1, "resim": "tavsan-8", "ust": {"kim": "efe", "soz": "Do you like this cow, Nehir?"}, "alt": {"kim": "nehir", "a": ["Yes, I do. It is very friendly.", "Yes, I do. It is very small.", "No, I do not. It is very friendly."]}, "b": "İnek Nehir’e sokuluyor, Nehir gülümsüyor: “Yes, I do. It is very friendly.” (Evet, seviyorum. O çok cana yakın.) İnek küçük değil, kocaman; ineği okşayan Nehir “No” demez."},
      {"sahne": 2, "resim": "tavsan-9", "ust": {"kim": "efe", "soz": "Are these carrots, Grandmother?"}, "alt": {"kim": "anneanne", "a": ["No! These are ears!", "No! These are eggs!", "No! These are apples!"]}, "b": "Havuçların arasından iki beyaz kulak çıkıyor: “No! These are ears!” (Hayır! Bunlar kulak!) Sepette yumurta da elma da yok."},
      {"sahne": 2, "resim": "tavsan-10", "ust": {"kim": "dede", "soz": "Is your rabbit hungry, Nehir?"}, "alt": {"kim": "nehir", "a": ["Yes! Rabbits like carrots!", "Yes! Cats like carrots!", "Yes! Ducks like carrots!"]}, "b": "Tavşan Nehir’in kucağında havuç yiyor: “Yes! Rabbits like carrots!” (Evet! Tavşanlar havuç sever!) Havucu yiyen kedi de ördek de değil."}
    ]
  },
  // Maymuna Arkadaş (the owner, 23.12.2026; Vahşi Hayvanlar etap 5): at the zoo Nehir looks for a friend for her small toy monkey; the animals are too big
  // or too scary, then a real monkey takes her banana: that is the friend. No child is compared with a child (the owner: no teasing).
  // The owner's pictures (hikaye/maymun-1 … maymun-10).
  maymun: {
    ad: 'Maymuna Arkadaş',
    sahneler: [{ ad: 'Giriş', simge: '🎟️' }, { ad: 'Hayvanlar', simge: '🦒' }, { ad: 'Maymun', simge: '🍌' }],
    kisiler: {
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      baba: { ad: 'Baba', avatar: 'avatar-baba', renk: '#d5e8d4' }
    },
    kareler: [
      {"sahne": 0, "resim": "maymun-1", "ust": {"kim": "efe", "soz": "Is that your monkey, Nehir?"}, "alt": {"kim": "nehir", "a": ["This is my monkey. It is very small.", "This is my lion. It is very small.", "This is my monkey. It is very big."]}, "b": "Nehir oyuncak maymununu gösteriyor: “This is my monkey. It is very small.” (Bu benim maymunum. O çok küçük.) Elindeki aslan değil, büyük de değil."},
      {"sahne": 1, "resim": "maymun-2", "ust": {"kim": "baba", "soz": "Is this giraffe tall, Nehir?"}, "alt": {"kim": "nehir", "a": ["Yes! You are shorter than this giraffe!", "Yes! You are taller than this giraffe!", "Yes! You are shorter than this lion!"]}, "b": "Nehir zürafanın başını gösterip gülüyor: “Yes! You are shorter than this giraffe!” (Evet! Sen bu zürafadan daha kısasın!) Baba zürafadan uzun değil; burada aslan yok."},
      {"sahne": 1, "resim": "maymun-3", "ust": {"kim": "nehir", "soz": "Is this elephant smaller than my monkey?"}, "alt": {"kim": "efe", "a": ["It is not smaller than your monkey!", "It is not bigger than your monkey!", "It is not smaller than your snake!"]}, "b": "Efe kollarını kocaman açıyor: “It is not smaller than your monkey!” (O senin maymunundan daha küçük değil!) Fil kocaman, oyuncak küçücük; yılan yok."},
      {"sahne": 1, "resim": "maymun-4", "ust": {"kim": "nehir", "soz": "Do bears like honey, Father?"}, "alt": {"kim": "baba", "a": ["Yes, they do. That bear is hungry!", "Yes, they do. That bear is thirsty!", "Yes, they do. That wolf is hungry!"]}, "b": "Baba ayıya bakıp gülümsüyor: “Yes, they do. That bear is hungry!” (Evet, severler. Şu ayı aç!) Ayı su içmiyor, bal yiyor; kurt da yok."},
      {"sahne": 1, "resim": "maymun-5", "ust": {"kim": "efe", "soz": "Is that a wolf or a fox?"}, "alt": {"kim": "nehir", "a": ["It is a fox. It has an orange tail.", "It is a wolf. It has an orange tail.", "It is a fox. It has a green tail."]}, "b": "Nehir kuyruğu tanıyor: “It is a fox. It has an orange tail.” (O bir tilki. Turuncu bir kuyruğu var.) Kuyruk yeşil değil; kurt da turuncu olmaz."},
      {"sahne": 1, "resim": "maymun-6", "ust": {"kim": "baba", "soz": "Are you scared, Efe?"}, "alt": {"kim": "efe", "a": ["That lion has a big mouth!", "That lion has a small mouth!", "That bear has a big mouth!"]}, "b": "Efe esneyen aslanı gösteriyor: “That lion has a big mouth!” (Şu aslanın kocaman bir ağzı var!) Ağzı küçük değil; o bir ayı da değil."},
      {"sahne": 2, "resim": "maymun-7", "ust": {"kim": "nehir", "soz": "Can I have a banana, please?"}, "alt": {"kim": "baba", "a": ["Yes, of course. Are you hungry, Nehir?", "Yes, of course. Are you thirsty, Nehir?", "Yes, of course. Are you scared, Nehir?"]}, "b": "Baba çantasını açıyor, Nehir’in eli karnında: “Yes, of course. Are you hungry, Nehir?” (Evet, tabii ki. Aç mısın, Nehir?) Nehir su istemiyor, korkmuş da değil; muz istiyor."},
      {"sahne": 2, "resim": "maymun-8", "ust": {"kim": "baba", "soz": "Who has your banana, Nehir?"}, "alt": {"kim": "nehir", "a": ["Look! That monkey has my banana!", "Look! That fox has my banana!", "Look! That monkey has my apple!"]}, "b": "Nehir duvarın üstündeki maymunu gösteriyor: “Look! That monkey has my banana!” (Bak! Muzum şu maymunda!) Muzu alan tilki değil; elindeki de elma değil."},
      {"sahne": 2, "resim": "maymun-9", "ust": {"kim": "efe", "soz": "Your monkey has a friend! Which one is smaller?"}, "alt": {"kim": "nehir", "a": ["My monkey is smaller!", "My monkey is bigger!", "My snake is smaller!"]}, "b": "Nehir oyuncağını maymunun yanına tutuyor: “My monkey is smaller!” (Benim maymunum daha küçük!) Oyuncak daha büyük değil; o bir yılan da değil."},
      {"sahne": 2, "resim": "maymun-10", "ust": {"kim": "baba", "soz": "Am I taller than you, Nehir?"}, "alt": {"kim": "nehir", "a": ["I am taller than you, Father!", "I am shorter than you, Father!", "I am taller than you, Mother!"]}, "b": "Nehir Baba’nın omzunda, en yukarıda: “I am taller than you, Father!” (Ben senden daha uzunum, baba!) Şimdi daha kısa değil; altındaki de annesi değil."}
    ]
  },
  // Şapka Ağaçta (the owner, 24.12.2026; Hareketler etap 3): the wind took Efe's hat up a tree by the lake; Amca's dog jumps, a bird sits in the hat,
  // Pamuk climbs and takes it in its mouth, opens it and the hat falls into the lake; the dog swims and brings it back, and wears it at the end.
  // The owner's pictures (hikaye/sapka-1 … sapka-10); in sapka-1 Claude Code moved the hat along the branch, to where Amca points.
  sapka: {
    ad: 'Şapka Ağaçta',
    sahneler: [{ ad: 'Ağacın altı', simge: '🌳' }, { ad: 'Dalda', simge: '🐦' }, { ad: 'Göl', simge: '🌊' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      amca: { ad: 'Amca', avatar: 'avatar-amca', renk: '#f3d6d6' }
    },
    kareler: [
      {"sahne": 0, "resim": "sapka-1", "ust": {"kim": "amca", "soz": "Is that your hat, Efe?"}, "alt": {"kim": "efe", "a": ["Yes, it is. I am very sad!", "No, it is not. I am very sad!", "Yes, it is. I am very hungry!"]}, "b": "Efe’nin şapkası dalda kalmış, yüzü asık: “Yes, it is. I am very sad!” (Evet, öyle. Çok üzgünüm!) Şapka onun; Efe aç değil, üzgün."},
      {"sahne": 0, "resim": "sapka-2", "ust": {"kim": "nehir", "soz": "Your dog is very fast, Uncle!"}, "alt": {"kim": "amca", "a": ["Yes! It can run and jump!", "Yes! It can run and fly!", "Yes! It can climb and jump!"]}, "b": "Köpek ağaca doğru koşuyor: “Yes! It can run and jump!” (Evet! Koşabilir ve zıplayabilir!) Köpekler uçamaz, tırmanamaz."},
      {"sahne": 0, "resim": "sapka-3", "ust": {"kim": "nehir", "soz": "Can it climb, Uncle?"}, "alt": {"kim": "amca", "a": ["No, Nehir. Dogs cannot climb.", "No, Nehir. Dogs cannot jump.", "No, Nehir. Cats cannot climb."]}, "b": "Köpek zıplıyor ama şapkaya yetişemiyor: “No, Nehir. Dogs cannot climb.” (Hayır, Nehir. Köpekler tırmanamaz.) Köpekler zıplayabilir, kediler de tırmanabilir."},
      {"sahne": 1, "resim": "sapka-4", "ust": {"kim": "efe", "soz": "Do birds like hats, Uncle?"}, "alt": {"kim": "amca", "a": ["Yes, they do! That bird is happy!", "Yes, they do! That bird is angry!", "Yes, they do! That duck is happy!"]}, "b": "Sarı kuş şapkanın içinde keyifle oturuyor: “Yes, they do! That bird is happy!” (Evet, severler! Şu kuş mutlu!) Kuş kızgın değil; ördek de yok."},
      {"sahne": 1, "resim": "sapka-5", "ust": {"kim": "efe", "soz": "That bird is very fast!"}, "alt": {"kim": "nehir", "a": ["Look, Efe! Pamuk can climb!", "Look, Efe! Pamuk can fly!", "Look, Efe! Pamuk cannot climb!"]}, "b": "Kuş uçup gidiyor, Nehir ağacı gösteriyor: “Look, Efe! Pamuk can climb!” (Bak, Efe! Pamuk tırmanabiliyor!) Pamuk ağacın gövdesinde, demek ki tırmanabiliyor; kediler uçamaz."},
      {"sahne": 1, "resim": "sapka-6", "ust": {"kim": "efe", "soz": "Look! Pamuk has my hat!"}, "alt": {"kim": "nehir", "a": ["Open your mouth, Pamuk!", "Close your mouth, Pamuk!", "Open your eyes, Pamuk!"]}, "b": "Şapka Pamuk’un ağzında, Nehir ellerini uzatmış: “Open your mouth, Pamuk!” (Ağzını aç, Pamuk!) Pamuk’un gözleri zaten açık; ağzını kapatırsa şapka düşmez."},
      {"sahne": 2, "resim": "sapka-7", "ust": {"kim": "efe", "soz": "Can your dog swim, Uncle?"}, "alt": {"kim": "amca", "a": ["Yes, of course. Dogs can swim.", "Yes, of course. Dogs can fly.", "Yes, of course. Dogs can climb."]}, "b": "Şapka göle düştü, Amca gülümsüyor: “Yes, of course. Dogs can swim.” (Evet, tabii ki. Köpekler yüzebilir.) Köpekler uçamaz, tırmanamaz."},
      {"sahne": 2, "resim": "sapka-8", "ust": {"kim": "nehir", "soz": "Is that duck faster than your dog?"}, "alt": {"kim": "amca", "a": ["No! My dog is faster than that duck!", "No! My dog is smaller than that duck!", "No! My cat is faster than that duck!"]}, "b": "Köpek önde, ördek geride: “No! My dog is faster than that duck!” (Hayır! Köpeğim şu ördekten daha hızlı!) Köpek ördekten küçük değil; yüzen de kedi değil."},
      {"sahne": 2, "resim": "sapka-9", "ust": {"kim": "amca", "soz": "Are you happy, Efe?"}, "alt": {"kim": "efe", "a": ["Yes, I am! Your dog is a good friend!", "No, I am not! Your dog is a good friend!", "Yes, I am! Your cat is a good friend!"]}, "b": "Köpek şapkayı getirdi: “Yes, I am! Your dog is a good friend!” (Evet, mutluyum! Köpeğin iyi bir arkadaş!) Efe seviniyor; şapkayı getiren kedi değil."},
      {"sahne": 2, "resim": "sapka-10", "ust": {"kim": "nehir", "soz": "Who is wearing your hat, Efe?"}, "alt": {"kim": "efe", "a": ["Uncle's dog! It is very funny!", "Uncle's cat! It is very funny!", "Uncle's dog! It is very angry!"]}, "b": "Şapka köpeğin başında, Efe kahkaha atıyor: “Uncle's dog! It is very funny!” (Amcamın köpeği! O çok komik!) Şapkayı takan kedi değil; köpek de kızgın değil."}
    ]
  },
  // Çiçekleri Kim Yiyor? (the owner, 24.12.2026; Bitkiler etap 3): Anneanne's red flowers disappear; Efe and Zeynep hide behind the big tree and watch: the
  // rabbit eats grass, the bird has a leaf, the white flower is Pamuk's tail and Pamuk sleeps; while they eat bread, Grandfather's donkey is caught with a
  // flower in its mouth, and gets grass. The owner's pictures (hikaye/cicek-1 … cicek-10).
  cicek: {
    ad: 'Çiçekleri Kim Yiyor?',
    sahneler: [{ ad: 'Bahçe', simge: '🌺' }, { ad: 'Nöbet', simge: '🌳' }, { ad: 'Suçlu', simge: '🔍' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#fff0b8' },
      anneanne: { ad: 'Anneanne', avatar: 'avatar-anneanne', renk: '#f3d9e0' }
    },
    kareler: [
      {"sahne": 0, "resim": "cicek-1", "ust": {"kim": "efe", "soz": "Are you okay, Grandmother?"}, "alt": {"kim": "anneanne", "a": ["No! Who is eating my flowers?", "No! Who is eating my trees?", "No! Who is eating my grapes?"]}, "b": "Anneanne çiçeklerin boş saplarını gösteriyor: “No! Who is eating my flowers?” (Hayır! Çiçeklerimi kim yiyor?) Ağaçlar yerinde duruyor; bahçede üzüm yok."},
      {"sahne": 0, "resim": "cicek-2", "ust": {"kim": "zeynep", "soz": "Which tree, Efe?"}, "alt": {"kim": "efe", "a": ["That tree is very big, Zeynep!", "That tree is very small, Zeynep!", "That flower is very big, Zeynep!"]}, "b": "Efe kalın gövdeli ağacı gösteriyor: “That tree is very big, Zeynep!” (Şu ağaç çok büyük, Zeynep!) Küçük ağacın arkasına saklanılmaz; Efe çiçeği göstermiyor."},
      {"sahne": 1, "resim": "cicek-3", "ust": {"kim": "zeynep", "soz": "What is that rabbit doing?"}, "alt": {"kim": "efe", "a": ["It is eating grass. It is not eating flowers.", "It is eating bread. It is not eating flowers.", "It is eating cheese. It is not eating flowers."]}, "b": "Efe tavşanın ağzına bakıyor: “It is eating grass. It is not eating flowers.” (Çimen yiyor. Çiçek yemiyor.) Tavşanın ağzında ekmek ya da peynir yok."},
      {"sahne": 1, "resim": "cicek-4", "ust": {"kim": "efe", "soz": "Is that bird eating a flower?"}, "alt": {"kim": "zeynep", "a": ["No, Efe. It has a small leaf.", "No, Efe. It has a small flower.", "No, Efe. It has a small tree."]}, "b": "Zeynep kuşun gagasını gösteriyor: “No, Efe. It has a small leaf.” (Hayır, Efe. Küçük bir yaprağı var.) Gagasında çiçek ya da ağaç yok, yeşil bir yaprak var."},
      {"sahne": 1, "resim": "cicek-5", "ust": {"kim": "zeynep", "soz": "Is that a white flower?"}, "alt": {"kim": "efe", "a": ["No! That is Pamuk's tail!", "No! That is Pamuk's nose!", "No! That is Pamuk's mouth!"]}, "b": "Efe beyaz kuyruğu tanıyor: “No! That is Pamuk's tail!” (Hayır! O, Pamuk’un kuyruğu!) Pamuk’un burnu ve ağzı çiçeklerin arasında, görünmüyor."},
      {"sahne": 1, "resim": "cicek-6", "ust": {"kim": "zeynep", "soz": "Is Pamuk eating flowers?"}, "alt": {"kim": "efe", "a": ["Pamuk is not eating. It is sleeping.", "Pamuk is not eating. It is climbing.", "Pamuk is eating. It is not sleeping."]}, "b": "Efe parmağını dudağına götürüyor: “Pamuk is not eating. It is sleeping.” (Pamuk yemiyor. Uyuyor.) Pamuk’un gözleri kapalı; tırmanmıyor, yemiyor."},
      {"sahne": 1, "resim": "cicek-7", "ust": {"kim": "anneanne", "soz": "Do you want bread or cookies, Zeynep?"}, "alt": {"kim": "zeynep", "a": ["Bread, please. I am very hungry!", "Milk, please. I am very hungry!", "Bread, please. I am very thirsty!"]}, "b": "Zeynep elini karnına koyuyor: “Bread, please. I am very hungry!” (Ekmek, lütfen. Çok açım!) Tepside süt yok; Zeynep susamış değil, acıkmış."},
      {"sahne": 2, "resim": "cicek-8", "ust": {"kim": "zeynep", "soz": "Look! Is that a horse?"}, "alt": {"kim": "efe", "a": ["No! It is smaller than a horse.", "No! It is bigger than a horse.", "No! It is smaller than a rabbit."]}, "b": "Efe eliyle hayvanın boyunu gösteriyor: “No! It is smaller than a horse.” (Hayır! O bir attan daha küçük.) Attan büyük değil; ama bir tavşandan çok daha büyük."},
      {"sahne": 2, "resim": "cicek-9", "ust": {"kim": "anneanne", "soz": "Is that donkey eating grass?"}, "alt": {"kim": "efe", "a": ["No, Grandmother! It is eating your flowers!", "No, Grandmother! It is eating your trees!", "No, Grandmother! It is eating your bread!"]}, "b": "Efe eşeğin ağzını gösteriyor: “No, Grandmother! It is eating your flowers!” (Hayır, anneanne! Senin çiçeklerini yiyor!) Eşeğin ağzında ekmek değil, kırmızı bir çiçek var."},
      {"sahne": 2, "resim": "cicek-10", "ust": {"kim": "efe", "soz": "Are you happy, Grandmother?"}, "alt": {"kim": "anneanne", "a": ["Yes, I am! Grandfather's donkey is eating grass!", "Yes, I am! Grandfather's donkey is eating flowers!", "Yes, I am! Grandfather's dog is eating grass!"]}, "b": "Anneanne ellerini birleştirip gülüyor: “Yes, I am! Grandfather's donkey is eating grass!” (Evet, mutluyum! Dedenin eşeği çimen yiyor!) Çiçekler çitin arkasında; çimeni yiyen köpek değil, eşek."}
    ]
  }
};
