// English, Ada 5: the stories (Hikâyeyi Tamamla, app/english/hikaye-sorusu.js; see app/islands/english-1/hikayeler.js for the fields).
// Babaannenin Mutfağında (the owner, 20.12.2026; Meyveler etap 3): Efe, Ela and Zeynep come to Grandmother hungry; she fills a fruit
// plate from her basket (Efe bites a lemon, Pamuk takes the banana), they get full and say goodbye. In the English lines the children
// call her Grandmother (the owner, 20.12.2026: no Turkish Babaanne / Dede inside English sentences); her name row stays Babaanne.
// The owner's pictures (assets/images/english/hikaye/meyve-1 … meyve-10, 1248 × 832).
// Only the words taught so far (and Turkish names). Progress is saved against 'english-5/hikaye-<id>:<n>': only ever append kareler, never reorder them.
(window.englishHikayeler ||= {})['english-5'] = {
  meyve: {
    ad: 'Babaannenin Mutfağında',
    sahneler: [{ ad: 'Kapı önü', simge: '🚪' }, { ad: 'Mutfak', simge: '🍉' }, { ad: 'Veda', simge: '👋' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      babaanne: { ad: 'Babaanne', avatar: 'avatar-babaanne', renk: '#efe2f7' }
    },
    kareler: [
      {"sahne": 0, "resim": "meyve-1", "ust": {"kim": "babaanne", "soz": "Hello! Welcome!"}, "alt": {"kim": "efe", "a": ["Hello, Grandmother! We are hungry!", "Goodbye, Grandmother! We are hungry!", "Hello, Grandmother! We are full!"]}, "b": "Babaanne kapıda “Welcome!” diyor; Efe selam veriyor ve karnını tutuyor: “Hello, Grandmother! We are hungry!” (Merhaba Babaanne! Açız!) Yeni gelen “Goodbye” demez; karnını tutan çocuklar tok (full) değil, aç."},
      {"sahne": 1, "resim": "meyve-2", "ust": {"kim": "babaanne", "soz": "Do you like oranges?"}, "alt": {"kim": "zeynep", "a": ["Yes! We like oranges!", "Yes! We like lemons!", "No! We like oranges!"]}, "b": "Babaanne sepetten bir portakal kaldırıyor; çocuklar sevinçle uzanıyor: “Yes! We like oranges!” (Evet! Portakal severiz!) Babaanne’nin elindeki limon değil, portakal; portakalı seven “No!” demez."},
      {"sahne": 1, "resim": "meyve-3", "ust": {"kim": "efe", "soz": "Is it an orange?"}, "alt": {"kim": "babaanne", "a": ["No, it is not. It is a lemon.", "Yes, it is. It is a lemon.", "No, it is not. It is a pear."]}, "b": "Efe’nin elindeki sarı, yuvarlak meyve portakal değil: “No, it is not. It is a lemon.” (Hayır, değil. Bu bir limon.) Limon olduğu için “Yes, it is” olmaz; armut (pear) da değil."},
      {"sahne": 1, "resim": "meyve-4", "ust": {"kim": "zeynep", "soz": "Are you okay, Efe?"}, "alt": {"kim": "efe", "a": ["No! I do not like lemons!", "Yes! I do not like lemons!", "No! I do not like oranges!"]}, "b": "Efe limonu ısırmış, yüzü buruşmuş: “No! I do not like lemons!” (Hayır! Limon sevmem!) Yüzü buruşmuşken “Yes!” olmaz; ısırdığı portakal değil, limon."},
      {"sahne": 1, "resim": "meyve-5", "ust": {"kim": "babaanne", "soz": "Do you like watermelon, Efe?"}, "alt": {"kim": "efe", "a": ["Yes, I do! I am thirsty.", "Yes, I am! I am thirsty.", "No, I do not! I am thirsty."]}, "b": "Babaanne karpuzu kesiyor; Efe hevesle tabağını uzatıyor: “Yes, I do! I am thirsty.” (Evet, severim! Susadım.) “Do you like …?” sorusuna “I do” ile cevap verilir, “I am” ile değil; tabağını uzatan Efe “No” demez."},
      {"sahne": 1, "resim": "meyve-6", "ust": {"kim": "ela", "soz": "Who has a banana?"}, "alt": {"kim": "zeynep", "a": ["Pamuk has a banana!", "Pamuk has a lemon!", "Efe has a banana!"]}, "b": "Kedi Pamuk masanın altında patileriyle bir muz tutuyor: “Pamuk has a banana!” (Muz Pamuk’ta!) Pamuk’un tuttuğu limon değil, muz; Efe’nin elleri boş."},
      {"sahne": 1, "resim": "meyve-7", "ust": {"kim": "babaanne", "soz": "What colour are my grapes?"}, "alt": {"kim": "ela", "a": ["Your grapes are green.", "My grapes are green.", "Your lemons are green."]}, "b": "Babaanne elinde yeşil bir üzüm salkımı tutuyor: “Your grapes are green.” (Üzümlerin yeşil.) Ela Babaanne’nin üzümlerinden söz ediyor, o yüzden “Your”, “My” değil; Babaanne’nin elindeki limon değil, üzüm."},
      {"sahne": 1, "resim": "meyve-8", "ust": {"kim": "ela", "soz": "Is it a cherry?"}, "alt": {"kim": "babaanne", "a": ["Yes, it is.", "No, it is not.", "Yes, they are."]}, "b": "Meyve tabağının en üstünde tek bir kiraz var: “Yes, it is.” (Evet.) Ela kirazı gösteriyor, o yüzden “No” olmaz; tek bir kiraz için “it is” denir, “they are” değil."},
      {"sahne": 1, "resim": "meyve-9", "ust": {"kim": "babaanne", "soz": "Are you full?"}, "alt": {"kim": "efe", "a": ["Yes, we are.", "No, we are not.", "Yes, we do."]}, "b": "Tabak boşalmış, çocuklar karınlarını tutup gülümsüyor: “Yes, we are.” (Evet, doyduk.) Tok oldukları için “No” olmaz; “Are you …?” sorusuna “we are” ile cevap verilir, “we do” ile değil."},
      {"sahne": 2, "resim": "meyve-10", "ust": {"kim": "babaanne", "soz": "Goodbye! See you soon!"}, "alt": {"kim": "zeynep", "a": ["Thank you, Grandmother! Goodbye!", "Good morning, Grandmother! Goodbye!", "You are welcome, Grandmother! Goodbye!"]}, "b": "Akşamüstü kapıda vedalaşıyorlar: “Thank you, Grandmother! Goodbye!” (Teşekkürler Babaanne! Hoşça kal!) Akşamüstü “Good morning” denmez; Babaanne teşekkür etmedi, o yüzden “You are welcome” olmaz."}
    ]
  },
  // Dedenin Bahçesinde (the owner, 21.12.2026; Sebzeler etap 3): Grandfather opens the garden gate in the morning; Efe, Ela and Zeynep
  // pick vegetables with him (one apple on the tree, a big corn, cucumbers under the leaves, Pamuk runs off with one, a big pepper, a small
  // mushroom), Grandmother asks at the door if they are hungry, and they eat boiled corn at the garden table. Plenty of corn and cucumber,
  // no tomato in the questions (the owner). In the English lines the children call him Grandfather; his name row stays Dede.
  // The owner's pictures (assets/images/english/hikaye/sebze-1 … sebze-10, 1248 × 832, as Meyveler's).
  sebze: {
    ad: 'Dedenin Bahçesinde',
    sahneler: [{ ad: 'Bahçe kapısı', simge: '🚪' }, { ad: 'Bahçe', simge: '🌽' }, { ad: 'Ev kapısı', simge: '🏡' }, { ad: 'Sofra', simge: '🍽️' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      dede: { ad: 'Dede', avatar: 'avatar-dede', renk: '#e4ecd6' },
      babaanne: { ad: 'Babaanne', avatar: 'avatar-babaanne', renk: '#efe2f7' }
    },
    kareler: [
      {"sahne": 0, "resim": "sebze-1", "ust": {"kim": "dede", "soz": "Good morning! Are you happy?"}, "alt": {"kim": "efe", "a": ["Good morning, Grandfather! Yes, we are!", "Good night, Grandfather! Yes, we are!", "Good morning, Grandfather! No, we are not!"]}, "b": "Dede bahçe kapısını açmış, el sallıyor; çocuklar da mutlu mutlu el sallıyor: “Good morning, Grandfather! Yes, we are!” (Günaydın Dede! Evet, mutluyuz!) Sabah “Good night” denmez; gülümseyen çocuklar “No” demez."},
      {"sahne": 1, "resim": "sebze-2", "ust": {"kim": "dede", "soz": "How many apples, Ela?"}, "alt": {"kim": "ela", "a": ["One apple! It is red.", "One apple! It is blue.", "Two apples! They are red."]}, "b": "Dede elma ağacının dalındaki tek elmayı gösteriyor: “One apple! It is red.” (Bir elma! Kırmızı.) Elma mavi değil, kırmızı; dalda iki değil, tek elma var."},
      {"sahne": 1, "resim": "sebze-3", "ust": {"kim": "zeynep", "soz": "Is your corn big, Efe?"}, "alt": {"kim": "efe", "a": ["Yes, it is! I like corn.", "No, it is not! I like corn.", "Yes, I am! I like corn."]}, "b": "Efe iki eliyle kocaman bir mısır tutuyor: “Yes, it is! I like corn.” (Evet, büyük! Mısır severim.) Mısır kocaman, o yüzden “No” olmaz; “Is your corn …?” sorusuna “it is” ile cevap verilir, “I am” ile değil."},
      {"sahne": 1, "resim": "sebze-4", "ust": {"kim": "ela", "soz": "Is it a cucumber?"}, "alt": {"kim": "dede", "a": ["Yes, it is. It is green.", "No, it is not. It is green.", "Yes, it is. It is orange."]}, "b": "Ela yaprağı kaldırınca altında uzun yeşil bir salatalık çıkıyor: “Yes, it is. It is green.” (Evet, salatalık. Yeşil.) Yaprağın altındaki salatalık, o yüzden “No” olmaz; salatalık turuncu değil, yeşil."},
      {"sahne": 1, "resim": "sebze-5", "ust": {"kim": "dede", "soz": "How many cucumbers?"}, "alt": {"kim": "zeynep", "a": ["Two cucumbers. They are long.", "Two cucumbers. They are short.", "Three cucumbers. They are long."]}, "b": "Zeynep iki elinde birer salatalık tutuyor: “Two cucumbers. They are long.” (İki salatalık. Uzunlar.) Salatalıklar kısa değil, uzun; Zeynep’in elinde üç değil, iki salatalık var."},
      {"sahne": 1, "resim": "sebze-6", "ust": {"kim": "efe", "soz": "Who has a cucumber?"}, "alt": {"kim": "ela", "a": ["Pamuk has a cucumber!", "Pamuk has a pepper!", "Efe has a cucumber!"]}, "b": "Kedi Pamuk ağzında bir salatalıkla sepetten kaçıyor: “Pamuk has a cucumber!” (Salatalık Pamuk’ta!) Pamuk’un kaptığı biber değil, salatalık; Efe şaşkın şaşkın bakıyor, salatalık onda değil."},
      {"sahne": 1, "resim": "sebze-7", "ust": {"kim": "ela", "soz": "How many peppers, Efe?"}, "alt": {"kim": "efe", "a": ["One pepper! It is very big!", "Two peppers! It is very big!", "One cucumber! It is very big!"]}, "b": "Efe elinde kocaman bir yeşil biber tutuyor: “One pepper! It is very big!” (Bir biber! Çok büyük!) Efe’nin elinde iki değil, tek biber var; tuttuğu salatalık değil, biber."},
      {"sahne": 1, "resim": "sebze-8", "ust": {"kim": "ela", "soz": "What is this?"}, "alt": {"kim": "zeynep", "a": ["It is a mushroom. It is small.", "It is a pepper. It is small.", "It is a mushroom. It is big."]}, "b": "Ağacın dibinde küçük kahverengi bir mantar var: “It is a mushroom. It is small.” (Bu bir mantar. Küçük.) Yerdeki biber değil, mantar; mantar büyük değil, küçük."},
      {"sahne": 2, "resim": "sebze-9", "ust": {"kim": "babaanne", "soz": "Are you hungry?"}, "alt": {"kim": "efe", "a": ["Yes, we are!", "Yes, we do!", "No, we are not!"]}, "b": "Sepetler dolu, çocuklar yorulmuş, Efe karnını tutuyor: “Yes, we are!” (Evet, açız!) “Are you …?” sorusuna “we are” ile cevap verilir, “we do” ile değil; karnını tutan çocuklar “No” demez."},
      {"sahne": 3, "resim": "sebze-10", "ust": {"kim": "zeynep", "soz": "I like corn. And you?"}, "alt": {"kim": "ela", "a": ["I like corn, too.", "I like cucumbers, too.", "I like onions, too."]}, "b": "Bahçedeki masada haşlanmış mısır yeniyor; Ela da mısırını keyifle yiyor: “I like corn, too.” (Ben de mısır severim.) Ela’nın elindeki salatalık ya da soğan değil, mısır."}
    ]
  },
  // Babanın Restoranında (the owner, 22.12.2026; Yemekler etap 4): Efe, Ela and Zeynep come hungry to the restaurant where Efe's father is
  // the cook; Zeynep meets him, he takes the orders (no waiter), the soup goes to the wrong child, a cake comes, and Zeynep goes home in
  // his white hat. On 3, 4 and 5 the dish on the menu stands large in a lens (tools/buyutec.py). Pictures: yemek-1 … yemek-10, 1248 × 832.
  yemek: {
    ad: 'Babanın Restoranında',
    sahneler: [{ ad: 'Kapı önü', simge: '🚪' }, { ad: 'Restoran', simge: '🍽️' }, { ad: 'Veda', simge: '👋' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      baba: { ad: 'Baba', avatar: 'avatar-baba-asci', renk: '#d8f0d2' }
    },
    kareler: [
      {"sahne": 0, "resim": "yemek-1", "ust": {"kim": "zeynep", "soz": "Is he your father, Efe?"}, "alt": {"kim": "efe", "a": ["Yes, he is. He is wearing a white hat.", "No, he is not. He is wearing a white hat.", "Yes, he is. He is wearing a black hat."]}, "b": "Zeynep kapıdaki aşçıyı gösteriyor; Efe babasını tanıtıyor: “Yes, he is. He is wearing a white hat.” (Evet. Beyaz bir şapka takıyor.) O Efe’nin babası, “No” olmaz; şapkası siyah değil, beyaz."},
      {"sahne": 1, "resim": "yemek-2", "ust": {"kim": "baba", "soz": "Nice to meet you, Zeynep!"}, "alt": {"kim": "zeynep", "a": ["Nice to meet you, too!", "You are welcome!", "See you soon!"]}, "b": "Zeynep, Efe’nin babasıyla tokalaşıyor: “Nice to meet you, too!” (Ben de memnun oldum!) “You are welcome” teşekküre cevaptır; yeni tanışırken “See you soon” (Görüşürüz) denmez."},
      {"sahne": 1, "resim": "yemek-3", "ust": {"kim": "baba", "soz": "What do you want, Zeynep?"}, "alt": {"kim": "zeynep", "a": ["I want meat and rice, please.", "I want meat and salad, please.", "I want soup and rice, please."]}, "b": "Zeynep menüde et ve pilav tabağını gösteriyor: “I want meat and rice, please.” (Et ve pilav istiyorum, lütfen.) Gösterdiği tabakta salata da çorba da yok."},
      {"sahne": 1, "resim": "yemek-4", "ust": {"kim": "baba", "soz": "How many salads?"}, "alt": {"kim": "ela", "a": ["Two salads, please.", "Three salads, please.", "Two cakes, please."]}, "b": "Ela iki parmağını kaldırıyor, menüde salatayı gösteriyor: “Two salads, please.” (İki salata, lütfen.) Üç değil, iki parmak; gösterdiği pasta değil, salata."},
      {"sahne": 1, "resim": "yemek-5", "ust": {"kim": "baba", "soz": "And you, Efe?"}, "alt": {"kim": "efe", "a": ["Soup, please. I am very hungry!", "Cake, please. I am very hungry!", "Soup, please. I am very full!"]}, "b": "Efe bir eliyle karnını tutuyor, öbürüyle çorbayı gösteriyor: “Soup, please. I am very hungry!” (Çorba, lütfen. Çok açım!) Gösterdiği pasta değil; çok aç olan “I am very full” (Çok tokum) demez."},
      {"sahne": 1, "resim": "yemek-6", "ust": {"kim": "baba", "soz": "Is this your soup, Ela?"}, "alt": {"kim": "ela", "a": ["No, it is not. It is Efe’s soup.", "Yes, it is. It is Efe’s soup.", "No, it is not. It is Zeynep’s soup."]}, "b": "Baba çorbayı Ela’ya uzatıyor, Ela Efe’yi gösteriyor: “No, it is not. It is Efe’s soup.” (Hayır, değil. O Efe’nin çorbası.) Çorbayı Efe istedi; Zeynep’in önünde et ve pilav var."},
      {"sahne": 1, "resim": "yemek-7", "ust": {"kim": "efe", "soz": "Is my nose dirty, Ela?"}, "alt": {"kim": "ela", "a": ["Yes, it is!", "No, it is not!", "Yes, I am!"]}, "b": "Efe’nin burnuna çorba bulaşmış; Ela gülerek gösteriyor: “Yes, it is!” (Evet, kirli!) Burnu kirli, “No” olmaz; “Is my nose …?” sorusuna “it is” ile cevap verilir, “I am” ile değil."},
      {"sahne": 1, "resim": "yemek-8", "ust": {"kim": "baba", "soz": "Do you want cake, Efe?"}, "alt": {"kim": "efe", "a": ["Yes, please! We like cake!", "No, thank you! We like cake!", "Yes, please! We like rice!"]}, "b": "Efe kocaman pastayı görünce ellerini havaya kaldırıyor: “Yes, please! We like cake!” (Evet, lütfen! Biz pasta severiz!) Sevinen Efe “No, thank you” demez; gelen pilav değil, pasta."},
      {"sahne": 1, "resim": "yemek-9", "ust": {"kim": "baba", "soz": "Do you want my hat, Zeynep?"}, "alt": {"kim": "zeynep", "a": ["Yes, please! Thank you!", "No, thank you!", "Yes, I am! Thank you!"]}, "b": "Zeynep şapkayı almak için iki elini uzatıyor: “Yes, please! Thank you!” (Evet, lütfen! Teşekkür ederim!) Şapkayı istiyor, “No” demez; “Do you want …?” sorusuna “I am” ile cevap verilmez."},
      {"sahne": 2, "resim": "yemek-10", "ust": {"kim": "baba", "soz": "Goodbye, Zeynep!"}, "alt": {"kim": "zeynep", "a": ["Goodbye! You are very kind.", "Good morning! You are very kind.", "Goodbye! You are very lazy."]}, "b": "Zeynep başında yeni şapkasıyla el sallıyor: “Goodbye! You are very kind.” (Hoşça kalın! Çok naziksiniz.) Giderken “Good morning” denmez; şapkasını veren Baba tembel (lazy) değil, nazik."}
    ]
  },
  // Okul Kermesi (the owner, 22.12.2026; İçecekler etap 3): Efe, Ela and Zeynep sell the lemonade they made at the school fair; they serve
  // Grandfather and Grandmother at the tea and coffee table (Grandfather burns his mouth), the lemonade runs out, Grandmother takes five
  // lemons out of her basket and they all drink the new one. No milk (the balon questions have it). Pictures: kermes-1 … kermes-10, 1248 × 832.
  kermes: {
    ad: 'Okul Kermesi',
    sahneler: [{ ad: 'Limonata', simge: '🍋' }, { ad: 'Çay ve kahve', simge: '☕' }, { ad: 'Öğlen', simge: '☀️' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      ogretmen: { ad: 'Öğretmen', avatar: 'avatar-ogretmen', renk: '#d8f0d2' },
      dede: { ad: 'Dede', avatar: 'avatar-dede', renk: '#e4ecd6' },
      babaanne: { ad: 'Babaanne', avatar: 'avatar-babaanne', renk: '#efe2f7' }
    },
    kareler: [
      {"sahne": 0, "resim": "kermes-1", "ust": {"kim": "ogretmen", "soz": "Good morning! Is it juice?"}, "alt": {"kim": "efe", "a": ["No, it is not. It is our lemonade!", "No, it is not. It is our milk!", "No, it is not. It is our coffee!"]}, "b": "Öğretmen limon dilimli sürahiyi gösteriyor: “No, it is not. It is our lemonade!” (Hayır, değil. Bu bizim limonatamız!) Sürahideki süt de kahve de değil, limonata."},
      {"sahne": 0, "resim": "kermes-2", "ust": {"kim": "ogretmen", "soz": "Can I have lemonade, please?"}, "alt": {"kim": "ela", "a": ["Yes! Big or small?", "Yes! Tea or coffee?", "Yes! Red or green?"]}, "b": "Ela’nın elinde biri büyük, biri küçük iki bardak var: “Yes! Big or small?” (Evet! Büyük mü, küçük mü?) Öğretmen limonata istedi, çay ya da kahve değil; bardaklar kırmızı da yeşil de değil."},
      {"sahne": 1, "resim": "kermes-3", "ust": {"kim": "zeynep", "soz": "Tea or coffee, Grandfather?"}, "alt": {"kim": "dede", "a": ["I want tea, please.", "I want milk, please.", "I want juice, please."]}, "b": "Dede çay demliğini gösteriyor: “I want tea, please.” (Çay istiyorum, lütfen.) Bu masada süt de meyve suyu da yok."},
      {"sahne": 1, "resim": "kermes-4", "ust": {"kim": "efe", "soz": "And you, Grandmother?"}, "alt": {"kim": "babaanne", "a": ["Can I have coffee, please?", "Can I have milk, please?", "Can I have water, please?"]}, "b": "Babaanne kahve cezvesini gösteriyor: “Can I have coffee, please?” (Kahve alabilir miyim, lütfen?) Bu masada süt de su da yok."},
      {"sahne": 1, "resim": "kermes-5", "ust": {"kim": "ela", "soz": "Is your tea hot, Grandfather?"}, "alt": {"kim": "dede", "a": ["Yes! I want cold water, please!", "Yes! I want hot water, please!", "Yes! I want hot tea, please!"]}, "b": "Dede’nin ağzı yanmış: “Yes! I want cold water, please!” (Evet! Soğuk su istiyorum, lütfen!) Çayın dumanı tütüyor; ağzı yanan sıcak bir şey istemez."},
      {"sahne": 2, "resim": "kermes-6", "ust": {"kim": "ogretmen", "soz": "Are you tired, Ela?"}, "alt": {"kim": "ela", "a": ["No! I feel thirsty.", "No! I feel cold.", "No! I feel happy."]}, "b": "Ela boş bardağını gösteriyor: “No! I feel thirsty.” (Hayır! Susadım.) Güneş tepede, Ela terliyor, üşümüyor; yüzü de mutlu değil."},
      {"sahne": 2, "resim": "kermes-7", "ust": {"kim": "babaanne", "soz": "Are you sad, Zeynep?"}, "alt": {"kim": "zeynep", "a": ["Yes, I am. We want lemonade, too!", "Yes, I am. We want tea, too!", "No, I am not. We want lemonade, too!"]}, "b": "Zeynep boş sürahiyi gösteriyor: “Yes, I am. We want lemonade, too!” (Evet, üzgünüm. Biz de limonata istiyoruz!) Biten çay değil, limonata; yüzü üzgün olan “No” demez."},
      {"sahne": 2, "resim": "kermes-8", "ust": {"kim": "efe", "soz": "How many lemons, Grandmother?"}, "alt": {"kim": "babaanne", "a": ["Five lemons! They are big.", "Two lemons! They are big.", "Five bananas! They are big."]}, "b": "Babaanne sepetinden limon çıkarmış: “Five lemons! They are big.” (Beş limon! Büyükler.) Masada iki değil, beş limon var; muz (banana) yok."},
      {"sahne": 2, "resim": "kermes-9", "ust": {"kim": "babaanne", "soz": "Do you want water, Efe?"}, "alt": {"kim": "efe", "a": ["No, thank you. I want our lemonade!", "No, thank you. I want our milk!", "No, thank you. I want our coffee!"]}, "b": "Yeni limonata hazır, Efe suyu istemiyor: “No, thank you. I want our lemonade!” (Hayır, teşekkür ederim. Bizim limonatamızı istiyorum!) Sürahide süt de kahve de değil, limonata var."},
      {"sahne": 2, "resim": "kermes-10", "ust": {"kim": "efe", "soz": "Do you like our lemonade, Grandfather?"}, "alt": {"kim": "dede", "a": ["Yes, I do! I do not want tea!", "No, I do not! I do not want tea!", "Yes, I do! I do not want lemonade!"]}, "b": "Dede çayını bırakmış, limonata içiyor: “Yes, I do! I do not want tea!” (Evet, severim! Çay istemiyorum!) Keyifle içen “No” demez; elindeki de limonata."}
    ]
  }
};
