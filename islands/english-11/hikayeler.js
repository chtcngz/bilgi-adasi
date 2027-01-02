// English, Ada 11: the stories (Hikâyeyi Tamamla, app/english/hikaye-sorusu.js; see app/islands/english-1/hikayeler.js for the fields).
// Progress is saved against a kare's position: only ever append.
(window.englishHikayeler ||= {})['english-11'] = {
  // Kumdan Dağ (Doğadaki Yerler etap 4): Efe builds a sand mountain; a forest and a river are added, the sea comes round it and it becomes an island, and at night it has its own moon and stars. Pictures kumdan-1 … kumdan-10
  kumdan: {
    ad: 'Kumdan Dağ',
    sahneler: [{ ad: 'Kumsal', simge: '🏖️' }, { ad: 'Gün Batımı', simge: '🌅' }, { ad: 'Gece', simge: '🌙' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      baba: { ad: 'Baba', avatar: 'avatar-baba', renk: '#d5e8d4' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e6dcff' }
    },
    kareler: [
      {"sahne": 0, "resim": "kumdan-1", "ust": {"kim": "baba", "soz": "What is that, Efe?"}, "alt": {"kim": "efe", "a": ["Look at my mountain! It is big!", "Look at my lake! It is big!", "Look at my forest! It is big!"]}, "b": "Efe kumdan yaptığı dağı gösteriyor: “Look at my mountain! It is big!” (Dağıma bak! Büyük!) Göl ya da orman değil."},
      {"sahne": 0, "resim": "kumdan-2", "ust": {"kim": "emir", "soz": "It is a small mountain, Efe!"}, "alt": {"kim": "efe", "a": ["It is small, but it is strong!", "It is small, but it is weak!", "It is big, but it is strong!"]}, "b": "Dağ küçük ama Efe vurunca dağılmıyor: “It is small, but it is strong!” (Küçük ama güçlü!) Zayıf değil; büyük de değil."},
      {"sahne": 0, "resim": "kumdan-3", "ust": {"kim": "efe", "soz": "Are those leaves, Nehir?"}, "alt": {"kim": "nehir", "a": ["Yes! This is our forest.", "Yes! This is our lake.", "Yes! This is our sea."]}, "b": "Nehir yaprakları dağa ağaç gibi dikiyor: “Yes! This is our forest.” (Evet! Bu bizim ormanımız.) Göl ya da deniz değil."},
      {"sahne": 0, "resim": "kumdan-4", "ust": {"kim": "baba", "soz": "Is this a lake, Efe?"}, "alt": {"kim": "efe", "a": ["No, it is long. It is a river!", "No, it is long. It is a mountain!", "No, it is long. It is a forest!"]}, "b": "Su, uzun bir kanalda akıyor: “No, it is long. It is a river!” (Hayır, o uzun. O bir nehir!) Dağ ya da orman değil."},
      {"sahne": 0, "resim": "kumdan-5", "ust": {"kim": "efe", "soz": "Can you help me, Emir? The sea is next to my mountain!"}, "alt": {"kim": "emir", "a": ["I am strong, but the sea is very strong!", "I am strong, but the sky is very strong!", "I am strong, but the moon is very strong!"]}, "b": "Dalga Emir’in kum duvarını yıkıyor: “I am strong, but the sea is very strong!” (Ben güçlüyüm ama deniz çok güçlü!) Gökyüzü ya da ay değil."},
      {"sahne": 0, "resim": "kumdan-6", "ust": {"kim": "efe", "soz": "Mother! My mountain is in the sea!"}, "alt": {"kim": "anne", "a": ["Look, Efe! It is an island!", "Look, Efe! It is a forest!", "Look, Efe! It is a lake!"]}, "b": "Dağın dört yanı artık su: “Look, Efe! It is an island!” (Bak Efe! O bir ada!) Orman ya da göl değil."},
      {"sahne": 0, "resim": "kumdan-7", "ust": {"kim": "nehir", "soz": "Can my dolphin swim here, Efe?"}, "alt": {"kim": "efe", "a": ["Yes! Put the dolphin next to the island.", "Yes! Put the turtle next to the island.", "Yes! Put the dolphin under the island."]}, "b": "Efe adanın yanındaki suyu gösteriyor: “Yes! Put the dolphin next to the island.” (Evet! Yunusu adanın yanına koy.) Nehir’in elinde kaplumbağa yok; yunus adanın altında da yüzemez."},
      {"sahne": 1, "resim": "kumdan-8", "ust": {"kim": "baba", "soz": "The sun is sleepy, Efe. Let’s go!"}, "alt": {"kim": "efe", "a": ["No, Father! Can we sleep on the beach?", "No, Father! Can we sleep on the grass?", "No, Father! Can we sleep on the sofa?"]}, "b": "Efe kumsaldaki havlusunu gösteriyor: “No, Father! Can we sleep on the beach?” (Hayır baba! Kumsalda uyuyabilir miyiz?) Çimen ya da koltuk yok."},
      {"sahne": 2, "resim": "kumdan-9", "ust": {"kim": "anne", "soz": "The sky is black, Efe. Are you sleeping?"}, "alt": {"kim": "efe", "a": ["No, Mother. I can hear the sea!", "No, Mother. I can hear the moon!", "No, Mother. I can hear the stars!"]}, "b": "Efe gözlerini kapatmış, dalgaları dinliyor: “No, Mother. I can hear the sea!” (Hayır anne. Denizi duyabiliyorum!) Ayın ve yıldızların sesi olmaz."},
      {"sahne": 2, "resim": "kumdan-10", "ust": {"kim": "emir", "soz": "It is a small island, Efe!"}, "alt": {"kim": "efe", "a": ["It is small, but it has a moon and stars!", "It is small, but it has a sun and stars!", "It is small, but it has a moon and flowers!"]}, "b": "Adanın üstünde ay ve yıldızlar parlıyor: “It is small, but it has a moon and stars!” (Küçük ama bir ayı ve yıldızları var!) Güneş ya da çiçek yok."}
    ]
  },
  // Efe Kar Bekliyor (Hava Durumu etap 4): Efe waits for snow in his coat every day, but it is sunny, rainy, windy and cloudy; he gives up on Friday, then it snows, and the snow in the garden has eyes: Pamuk. Pictures kar-1 … kar-10
  kar: {
    ad: 'Efe Kar Bekliyor',
    sahneler: [{ ad: 'Pzt', simge: '🏠' }, { ad: 'Sal', simge: '🦆' }, { ad: 'Çar', simge: '🧦' }, { ad: 'Per', simge: '🌳' }, { ad: 'Cum', simge: '🧥' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e6dcff' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      baba: { ad: 'Baba', avatar: 'avatar-baba', renk: '#d5e8d4' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' },
      dede: { ad: 'Dede', avatar: 'avatar-dede', renk: '#e4ecd6' }
    },
    kareler: [
      {"sahne": 0, "resim": "kar-1", "ust": {"kim": "anne", "soz": "It is sunny today, Efe. Why are you wearing a coat?"}, "alt": {"kim": "efe", "a": ["Because I want snow!", "Because I want rain!", "Because I want wind!"]}, "b": "Efe kardan adam resmini gösteriyor: “Because I want snow!” (Çünkü kar istiyorum!) Yağmur ya da rüzgâr değil."},
      {"sahne": 0, "resim": "kar-2", "ust": {"kim": "nehir", "soz": "Can we play in the snow, Efe?"}, "alt": {"kim": "efe", "a": ["No, we cannot. Look at the sun!", "No, we cannot. Look at the rain!", "No, we cannot. Look at the cloud!"]}, "b": "Efe gökyüzündeki güneşi gösteriyor: “No, we cannot. Look at the sun!” (Hayır, oynayamayız. Güneşe bak!) Yağmur ya da bulut yok."},
      {"sahne": 1, "resim": "kar-3", "ust": {"kim": "baba", "soz": "It is Tuesday, Efe. How is the weather today?"}, "alt": {"kim": "efe", "a": ["It is rainy. Our garden is a river!", "It is snowy. Our garden is a river!", "It is sunny. Our garden is a river!"]}, "b": "Bahçede sular akıyor: “It is rainy. Our garden is a river!” (Hava yağmurlu. Bahçemiz bir nehir!) Karlı ya da güneşli değil."},
      {"sahne": 1, "resim": "kar-4", "ust": {"kim": "efe", "soz": "Why are you happy, Nehir?"}, "alt": {"kim": "nehir", "a": ["Because my duck can swim in the rain!", "Because my duck can swim in the snow!", "Because my duck can swim in the sun!"]}, "b": "Nehir’in ördeği yağmurda yüzüyor: “Because my duck can swim in the rain!” (Çünkü ördeğim yağmurda yüzebiliyor!) Kar ya da güneş yok."},
      {"sahne": 2, "resim": "kar-5", "ust": {"kim": "emir", "soz": "Whose shirt is this, Efe?"}, "alt": {"kim": "efe", "a": ["It is Father’s shirt. The wind is strong!", "It is Father’s shirt. The rain is strong!", "It is Father’s shirt. The sun is strong!"]}, "b": "Rüzgâr gömleği ipten uçurmuş: “It is Father’s shirt. The wind is strong!” (O babamın gömleği. Rüzgâr güçlü!) Yağmur ya da güneş gömlek uçurmaz."},
      {"sahne": 2, "resim": "kar-6", "ust": {"kim": "anne", "soz": "Why are your socks flying, Efe?"}, "alt": {"kim": "efe", "a": ["Because it is very windy!", "Because it is very rainy!", "Because it is very snowy!"]}, "b": "Çoraplar rüzgârda uçuyor: “Because it is very windy!” (Çünkü hava çok rüzgârlı!) Yağmurlu ya da karlı değil."},
      {"sahne": 3, "resim": "kar-7", "ust": {"kim": "dede", "soz": "Look at that cloud, Efe! How is the weather?"}, "alt": {"kim": "efe", "a": ["It is cloudy, but it is not snowy.", "It is sunny, but it is not snowy.", "It is windy, but it is not snowy."]}, "b": "Gökyüzü bulutlarla kaplı ama kar yok: “It is cloudy, but it is not snowy.” (Hava bulutlu ama karlı değil.) Güneş yok, rüzgâr da esmiyor."},
      {"sahne": 4, "resim": "kar-8", "ust": {"kim": "nehir", "soz": "Where is your coat, Efe?"}, "alt": {"kim": "efe", "a": ["It is in the wardrobe. It is not snowy!", "It is on the bed. It is not snowy!", "It is under the chair. It is not snowy!"]}, "b": "Efe vazgeçmiş, montu dolapta asılı: “It is in the wardrobe. It is not snowy!” (Dolapta. Hava karlı değil!) Yatağın üstünde ya da sandalyenin altında değil."},
      {"sahne": 4, "resim": "kar-9", "ust": {"kim": "anne", "soz": "Look at the garden, Efe! It is snowy and cold."}, "alt": {"kim": "efe", "a": ["Can you give me my coat, please?", "Can you give me my shirt, please?", "Can you give me my ball, please?"]}, "b": "Dışarısı soğuk, Efe montunu gösteriyor: “Can you give me my coat, please?” (Montumu verir misin, lütfen?) Gömlek ya da top değil."},
      {"sahne": 4, "resim": "kar-10", "ust": {"kim": "efe", "soz": "Look at the snow, Nehir! It has eyes!"}, "alt": {"kim": "nehir", "a": ["It is not snow, Efe. It is Pamuk!", "It is not snow, Efe. It is a rabbit!", "It is not snow, Efe. It is a duck!"]}, "b": "Karın içinden beyaz kedi Pamuk bakıyor: “It is not snow, Efe. It is Pamuk!” (O kar değil Efe. O Pamuk!) Tavşan ya da ördek değil."}
    ]
  },
  // Efe'nin Ağacı (Mevsimler etap 3): Grandfather gives Efe a small tree in spring; he watches it all year: it drinks the rain, loses its leaves, sleeps under the snow, and next spring it is taller than Pamuk. Pictures agac-1 … agac-10
  agac: {
    ad: 'Efe’nin Ağacı',
    sahneler: [{ ad: 'İlkbahar', simge: '🌱' }, { ad: 'Yaz', simge: '☀️' }, { ad: 'Sonbahar', simge: '🍂' }, { ad: 'Kış', simge: '❄️' }, { ad: 'Yeni İlkbahar', simge: '🌸' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      dede: { ad: 'Dede', avatar: 'avatar-dede', renk: '#e4ecd6' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e6dcff' }
    },
    kareler: [
      {"sahne": 0, "resim": "agac-1", "ust": {"kim": "efe", "soz": "What is this, Grandfather?"}, "alt": {"kim": "dede", "a": ["It is your tree, Efe! It is very small.", "It is your flower, Efe! It is very small.", "It is your tree, Efe! It is very big."]}, "b": "Dede saksıdaki küçük fidanı Efe’ye uzatıyor: “It is your tree, Efe! It is very small.” (O senin ağacın Efe! Çok küçük.) Çiçek değil; büyük de değil."},
      {"sahne": 0, "resim": "agac-2", "ust": {"kim": "efe", "soz": "Does my tree grow, Grandfather?"}, "alt": {"kim": "dede", "a": ["Yes, it does. It is very slow!", "Yes, it does. It is very fast!", "Yes, it does. It is very big!"]}, "b": "Fidan hâlâ küçücük, Efe sabırsız: “Yes, it does. It is very slow!” (Evet, büyüyor. Çok yavaş!) Hızlı değil; büyük de değil."},
      {"sahne": 0, "resim": "agac-3", "ust": {"kim": "nehir", "soz": "It is raining, Efe! What is your tree doing?"}, "alt": {"kim": "efe", "a": ["It is drinking water, Nehir!", "It is drinking milk, Nehir!", "It is drinking tea, Nehir!"]}, "b": "Yağmur fidanın dibine yağıyor: “It is drinking water, Nehir!” (Su içiyor Nehir!) Süt ya da çay değil."},
      {"sahne": 1, "resim": "agac-4", "ust": {"kim": "emir", "soz": "It is hot today, Efe. Why are you carrying water?"}, "alt": {"kim": "efe", "a": ["Because the leaves are thirsty!", "Because the leaves are hungry!", "Because the leaves are sleepy!"]}, "b": "Hava sıcak, yapraklar sarkmış: “Because the leaves are thirsty!” (Çünkü yapraklar susamış!) Aç ya da uykulu değiller."},
      {"sahne": 1, "resim": "agac-5", "ust": {"kim": "nehir", "soz": "It is very tall, Efe!"}, "alt": {"kim": "efe", "a": ["It is tall, but Pamuk is taller!", "It is tall, but Pamuk is shorter!", "It is tall, but Pamuk is smaller!"]}, "b": "Pamuk’un başı ağaçtan yukarıda: “It is tall, but Pamuk is taller!” (Uzun ama Pamuk daha uzun!) Daha kısa ya da daha küçük değil."},
      {"sahne": 2, "resim": "agac-6", "ust": {"kim": "efe", "soz": "It has two leaves, Grandfather! Is it sick?"}, "alt": {"kim": "dede", "a": ["No, it is not. It is autumn, Efe.", "No, it is not. It is summer, Efe.", "No, it is not. It is spring, Efe."]}, "b": "Ağaçların yaprakları sararmış, dökülüyor: “No, it is not. It is autumn, Efe.” (Hayır, değil. Sonbahar Efe.) Yaz ya da ilkbahar değil."},
      {"sahne": 2, "resim": "agac-7", "ust": {"kim": "efe", "soz": "It is very windy, Grandfather! I am worried!"}, "alt": {"kim": "dede", "a": ["The wind blows, but your tree is strong!", "The wind blows, but your tree is weak!", "The sun shines, but your tree is strong!"]}, "b": "Rüzgâr esiyor ama fidan dimdik duruyor: “The wind blows, but your tree is strong!” (Rüzgâr esiyor ama ağacın güçlü!) Zayıf değil; güneş de yok."},
      {"sahne": 3, "resim": "agac-8", "ust": {"kim": "efe", "soz": "It is snowing, Grandfather! Where is my tree?"}, "alt": {"kim": "dede", "a": ["It is sleeping under the snow.", "It is sleeping on the snow.", "It is sleeping under the grass."]}, "b": "Dede kar tümseğini gösteriyor: “It is sleeping under the snow.” (Karın altında uyuyor.) Karın üstünde değil; çimen de görünmüyor."},
      {"sahne": 3, "resim": "agac-9", "ust": {"kim": "efe", "soz": "What month is it, Mother? Is it spring?"}, "alt": {"kim": "anne", "a": ["It is February, Efe. It is winter!", "It is July, Efe. It is winter!", "It is August, Efe. It is winter!"]}, "b": "Takvimde 2 numaralı ay var, dışarısı karlı: “It is February, Efe. It is winter!” (Şubat ayındayız Efe. Mevsim kış!) Temmuz ya da ağustos değil."},
      {"sahne": 4, "resim": "agac-10", "ust": {"kim": "nehir", "soz": "It is spring, Efe! Is Pamuk taller?"}, "alt": {"kim": "efe", "a": ["No! My tree is taller than Pamuk!", "No! My tree is shorter than Pamuk!", "No! My tree is taller than Grandfather!"]}, "b": "Ağaç artık Pamuk’tan çok yüksek: “No! My tree is taller than Pamuk!” (Hayır! Ağacım Pamuk’tan daha uzun!) Daha kısa değil; Dede’den uzun da değil."}
    ]
  }
};
