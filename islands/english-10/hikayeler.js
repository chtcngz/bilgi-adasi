// English, Ada 10: the stories (Hikâyeyi Tamamla, app/english/hikaye-sorusu.js; see app/islands/english-1/hikayeler.js for the fields).
// Progress is saved against a kare's position: only ever append.
(window.englishHikayeler ||= {})['english-10'] = {
  // Banyo Sırası (Günlük Yaşam etap 3): the bathroom is always busy in the morning, so Efe sets the alarm to six; the next day everybody is up at six, and the queue follows Efe to the kitchen, which leaves the bathroom empty. Pictures banyo-1 … banyo-10
  banyo: {
    ad: 'Banyo Sırası',
    sahneler: [{ ad: 'Efe’nin Odası', simge: '🛏️' }, { ad: 'Banyo', simge: '🛁' }, { ad: 'Mutfak', simge: '☕' }, { ad: 'Gece', simge: '🌙' }, { ad: 'Ertesi Sabah', simge: '🌅' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e6dcff' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      baba: { ad: 'Baba', avatar: 'avatar-baba', renk: '#d5e8d4' }
    },
    kareler: [
      {"sahne": 0, "resim": "banyo-1", "ust": {"kim": "efe", "soz": "What time is it?"}, "alt": {"kim": "anne", "a": ["Good morning, Efe! It is half past seven.", "Good morning, Efe! It is half past eight.", "Good morning, Efe! It is half past nine."]}, "b": "Saat yedi buçuğu gösteriyor: “Good morning, Efe! It is half past seven.” (Günaydın Efe! Saat yedi buçuk.) Sekiz buçuk ya da dokuz buçuk değil."},
      {"sahne": 1, "resim": "banyo-2", "ust": {"kim": "efe", "soz": "Can I wash my face, Emir?"}, "alt": {"kim": "emir", "a": ["One minute, please. My teeth are dirty.", "One minute, please. My hands are dirty.", "One minute, please. My feet are dirty."]}, "b": "Emir dişlerini fırçalıyor: “One minute, please. My teeth are dirty.” (Bir dakika lütfen. Dişlerim kirli.) Elleri temiz, ayağında da terlik var."},
      {"sahne": 1, "resim": "banyo-3", "ust": {"kim": "efe", "soz": "Do you get dressed in the bathroom, Nehir?"}, "alt": {"kim": "nehir", "a": ["Yes, I do. I brush my hair, too.", "Yes, I do. I brush my teeth, too.", "Yes, I do. I wash my hands, too."]}, "b": "Nehir üniformasını giymiş, saçını tarıyor: “Yes, I do. I brush my hair, too.” (Evet, giyinirim. Saçımı da tararım.) Dişlerini fırçalamıyor, ellerini de yıkamıyor."},
      {"sahne": 1, "resim": "banyo-4", "ust": {"kim": "efe", "soz": "Your face is white!"}, "alt": {"kim": "baba", "a": ["It is soap, Efe.", "It is milk, Efe.", "It is butter, Efe."]}, "b": "Baba’nın yüzü köpük içinde, elinde de sabun var: “It is soap, Efe.” (O sabun, Efe.) Süt ya da tereyağı değil."},
      {"sahne": 2, "resim": "banyo-5", "ust": {"kim": "efe", "soz": "Do you wake up at seven?"}, "alt": {"kim": "anne", "a": ["No, I wake up at six. I drink my coffee.", "No, I wake up at six. I drink my milk.", "No, I wake up at six. I drink my lemonade."]}, "b": "Anne’nin fincanında kahve var: “No, I wake up at six. I drink my coffee.” (Hayır, altıda kalkarım. Kahvemi içerim.) Masada süt ya da limonata yok."},
      {"sahne": 3, "resim": "banyo-6", "ust": {"kim": "baba", "soz": "What time is your alarm, Efe?"}, "alt": {"kim": "efe", "a": ["It is at six.", "It is at seven.", "It is at eight."]}, "b": "Efe altıda çalan bir alarm düşünüyor: “It is at six.” (Saat altıda.) Yedi ya da sekiz değil."},
      {"sahne": 4, "resim": "banyo-7", "ust": {"kim": "efe", "soz": "Good morning! It is six o’clock!"}, "alt": {"kim": "emir", "a": ["We wake up at six, too!", "We wake up at seven, too!", "We wake up at ten, too!"]}, "b": "Saat altı ve herkes ayakta: “We wake up at six, too!” (Biz de altıda kalkarız!) Yedi ya da on değil."},
      {"sahne": 4, "resim": "banyo-8", "ust": {"kim": "efe", "soz": "Can I wash my face in the kitchen?"}, "alt": {"kim": "anne", "a": ["Yes! Here is the soap.", "Yes! Here is the spoon.", "Yes! Here is the plate."]}, "b": "Anne sabunu uzatıyor: “Yes! Here is the soap.” (Evet! İşte sabun.) Elinde kaşık ya da tabak yok."},
      {"sahne": 4, "resim": "banyo-9", "ust": {"kim": "emir", "soz": "Can we wash our hands here, too?"}, "alt": {"kim": "efe", "a": ["Okay! Here is your towel.", "Okay! Here is your cup.", "Okay! Here is your jacket."]}, "b": "Efe havluyu uzatıyor: “Okay! Here is your towel.” (Tamam! İşte havlun.) Elinde fincan ya da ceket yok."},
      {"sahne": 4, "resim": "banyo-10", "ust": {"kim": "nehir", "soz": "Are you in the bathroom, Efe?"}, "alt": {"kim": "efe", "a": ["Yes, I am. I love our bathroom!", "Yes, I am. I love our garden!", "Yes, I am. I love our living room!"]}, "b": "Banyo sonunda Efe’ye kaldı: “Yes, I am. I love our bathroom!” (Evet, buradayım. Banyomuzu çok seviyorum!) Bahçede ya da oturma odasında değil."}
    ]
  },
  // Bahçede Gösteri (Hareket ve Beceriler etap 3): the children put on a show in the garden; Efe helps everyone but never dances, until even Pamuk the cat dances and Efe asks Nehir for help. Pictures gosteri-1 … gosteri-10
  gosteri: {
    ad: 'Bahçede Gösteri',
    sahneler: [{ ad: 'Bahçe', simge: '🌳' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#fff0b8' },
      dede: { ad: 'Dede', avatar: 'avatar-dede', renk: '#e4ecd6' },
      babaanne: { ad: 'Babaanne', avatar: 'avatar-babaanne', renk: '#efe2f7' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e6dcff' }
    },
    kareler: [
      {"sahne": 0, "resim": "gosteri-1", "ust": {"kim": "nehir", "soz": "It is our party, Efe! Can you dance?"}, "alt": {"kim": "efe", "a": ["No, Nehir! I never dance.", "No, Nehir! I never sing.", "No, Nehir! I never swim."]}, "b": "Efe kollarını kavuşturmuş, dans etmek istemiyor: “No, Nehir! I never dance.” (Hayır Nehir! Ben hiç dans etmem.) Nehir şarkıyı ya da yüzmeyi değil, dansı soruyor."},
      {"sahne": 0, "resim": "gosteri-2", "ust": {"kim": "ela", "soz": "I cannot find my hat, Efe!"}, "alt": {"kim": "efe", "a": ["It is on Pamuk’s head.", "It is on Pamuk’s back.", "It is on Pamuk’s tail."]}, "b": "Şapka Pamuk’un başında: “It is on Pamuk’s head.” (Pamuk’un başında.) Sırtında ya da kuyruğunda değil."},
      {"sahne": 0, "resim": "gosteri-3", "ust": {"kim": "zeynep", "soz": "I cannot sing, Efe. I feel nervous."}, "alt": {"kim": "efe", "a": ["You can sing, Zeynep! You are brave.", "You can dance, Zeynep! You are brave.", "You can swim, Zeynep! You are brave."]}, "b": "Zeynep şarkı söyleyemem diyor, Efe ona cesaret veriyor: “You can sing, Zeynep! You are brave.” (Şarkı söyleyebilirsin Zeynep! Sen cesursun.) Konu dans ya da yüzmek değil."},
      {"sahne": 0, "resim": "gosteri-4", "ust": {"kim": "dede", "soz": "Where is my chair, Efe?"}, "alt": {"kim": "efe", "a": ["Find the yellow chair, Grandfather!", "Find the purple chair, Grandfather!", "Find the black chair, Grandfather!"]}, "b": "Dede’nin bileti sarı: “Find the yellow chair, Grandfather!” (Sarı sandalyeyi bul dede!) Bilet mor ya da siyah değil."},
      {"sahne": 0, "resim": "gosteri-5", "ust": {"kim": "babaanne", "soz": "Do you always sing in the garden, Zeynep?"}, "alt": {"kim": "zeynep", "a": ["No, never! I sing in my bedroom.", "No, never! I sing in my kitchen.", "No, never! I sing in my bathroom."]}, "b": "Zeynep odasında, yatağının yanında şarkı söylediğini düşünüyor: “No, never! I sing in my bedroom.” (Hayır, hiç! Yatak odamda şarkı söylerim.) Mutfakta ya da banyoda değil."},
      {"sahne": 0, "resim": "gosteri-6", "ust": {"kim": "emir", "soz": "I can ride my horse, Grandfather!"}, "alt": {"kim": "dede", "a": ["Stop, Emir! This is my chair.", "Dance, Emir! This is my chair.", "Sing, Emir! This is my chair."]}, "b": "Dede avucunu açmış, “dur” diyor: “Stop, Emir! This is my chair.” (Dur Emir! Bu benim sandalyem.) Dans etmesini ya da şarkı söylemesini istemiyor."},
      {"sahne": 0, "resim": "gosteri-7", "ust": {"kim": "anne", "soz": "Is Pamuk sleeping?"}, "alt": {"kim": "efe", "a": ["No, it is here. It can dance!", "No, it is here. It can sing!", "No, it is here. It can fly!"]}, "b": "Pamuk uyumuyor, sahnede dans ediyor: “No, it is here. It can dance!” (Hayır, burada. Dans edebiliyor!) Şarkı söylemiyor, uçmuyor da."},
      {"sahne": 0, "resim": "gosteri-8", "ust": {"kim": "nehir", "soz": "Come here, Efe! Pamuk is here, too."}, "alt": {"kim": "efe", "a": ["I am shy, Nehir. Can you help me?", "I am angry, Nehir. Can you help me?", "I am sleepy, Nehir. Can you help me?"]}, "b": "Efe’nin yanakları kızarmış, eli ensesinde: “I am shy, Nehir. Can you help me?” (Utanıyorum Nehir. Bana yardım eder misin?) Kızgın ya da uykulu değil."},
      {"sahne": 0, "resim": "gosteri-9", "ust": {"kim": "efe", "soz": "Is this okay, Nehir?"}, "alt": {"kim": "nehir", "a": ["Yes! Move your feet, Efe!", "Yes! Move your fingers, Efe!", "Yes! Move your head, Efe!"]}, "b": "Nehir ayağını öne atmış, onu gösteriyor: “Yes! Move your feet, Efe!” (Evet! Ayaklarını oynat Efe!) Parmaklarını ya da başını değil."},
      {"sahne": 0, "resim": "gosteri-10", "ust": {"kim": "babaanne", "soz": "You never dance, Efe!"}, "alt": {"kim": "efe", "a": ["I sometimes dance, Grandmother!", "I never dance, Grandmother!", "I sometimes sing, Grandmother!"]}, "b": "Efe artık sahnede dans ediyor: “I sometimes dance, Grandmother!” (Bazen dans ederim babaanne!) Hiç dans etmem diyemez; şarkı da söylemiyor."}
    ]
  },
  // Koltuk Nereye? (El ile Yapılanlar etap 3): Mother looks for a new place for the sofa: too hot next to the window, the door does not open, the TV is too close; it goes back under the clock and Pamuk falls asleep on it. Pictures koltuk-1 … koltuk-10
  koltuk: {
    ad: 'Koltuk Nereye?',
    sahneler: [{ ad: 'Oturma Odası', simge: '🛋️' }],
    kisiler: {
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e6dcff' },
      baba: { ad: 'Baba', avatar: 'avatar-baba', renk: '#d5e8d4' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0cc' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' },
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' }
    },
    kareler: [
      {"sahne": 0, "resim": "koltuk-1", "ust": {"kim": "anne", "soz": "Can you help me? Let’s put the sofa next to the window."}, "alt": {"kim": "baba", "a": ["Yes, of course. Let’s push!", "Yes, of course. Let’s pull!", "Yes, of course. Let’s sleep!"]}, "b": "Baba koltuğu itiyor: “Yes, of course. Let’s push!” (Evet, tabii. Hadi itelim!) Çekmiyor, uyumuyor da."},
      {"sahne": 0, "resim": "koltuk-2", "ust": {"kim": "nehir", "soz": "Mother, I am very hot!"}, "alt": {"kim": "anne", "a": ["OK. Next to the door!", "OK. Next to the window!", "OK. Under the clock!"]}, "b": "Pencerenin yanı çok sıcak, Anne sağdaki kapıyı gösteriyor: “OK. Next to the door!” (Tamam. Kapının yanına!) Pencereyi ya da saati göstermiyor."},
      {"sahne": 0, "resim": "koltuk-3", "ust": {"kim": "baba", "soz": "Can you hold the sofa, Emir?"}, "alt": {"kim": "emir", "a": ["Yes, Father. I am holding the sofa.", "Yes, Father. I am holding the table.", "Yes, Father. I am holding the lamp."]}, "b": "Emir koltuğun bir ucunu tutuyor: “Yes, Father. I am holding the sofa.” (Evet baba. Koltuğu tutuyorum.) Masayı ya da lambayı tutmuyor."},
      {"sahne": 0, "resim": "koltuk-4", "ust": {"kim": "efe", "soz": "I cannot push the door, Mother!"}, "alt": {"kim": "anne", "a": ["Pull, Emir!", "Push, Emir!", "Sit down, Emir!"]}, "b": "Koltuk kapıya dayanmış, Emir onu geri çekmeli: “Pull, Emir!” (Çek, Emir!) İterse koltuk kapıya daha çok yaklaşır."},
      {"sahne": 0, "resim": "koltuk-5", "ust": {"kim": "anne", "soz": "Where do I put the sofa?"}, "alt": {"kim": "emir", "a": ["Next to the TV!", "Next to the window!", "Under the clock!"]}, "b": "Emir televizyonun yanını gösteriyor: “Next to the TV!” (Televizyonun yanına!) Pencereyi ya da saatin altını göstermiyor."},
      {"sahne": 0, "resim": "koltuk-6", "ust": {"kim": "anne", "soz": "Can you give me the lamp, Efe?"}, "alt": {"kim": "efe", "a": ["Yes, Mother. Take the lamp.", "Yes, Mother. Take the book.", "Yes, Mother. Take the cup."]}, "b": "Efe lambayı uzatıyor: “Yes, Mother. Take the lamp.” (Evet anne. Lambayı al.) Elinde kitap ya da bardak yok."},
      {"sahne": 0, "resim": "koltuk-7", "ust": {"kim": "nehir", "soz": "The TV is very big!"}, "alt": {"kim": "anne", "a": ["Do not put the sofa next to the TV.", "Do not put the sofa under the clock.", "Put the sofa next to the TV."]}, "b": "Televizyon Nehir’e çok yakın, Anne istemiyor: “Do not put the sofa next to the TV.” (Koltuğu televizyonun yanına koyma.)"},
      {"sahne": 0, "resim": "koltuk-8", "ust": {"kim": "baba", "soz": "I am very tired!"}, "alt": {"kim": "anne", "a": ["Put the sofa under the clock, please.", "Put the sofa next to the door, please.", "Put the sofa next to the window, please."]}, "b": "Anne saati gösteriyor: “Put the sofa under the clock, please.” (Koltuğu saatin altına koy lütfen.) Kapıyı ya da pencereyi göstermiyor."},
      {"sahne": 0, "resim": "koltuk-9", "ust": {"kim": "baba", "soz": "Help me, Efe! Push!"}, "alt": {"kim": "efe", "a": ["OK, Father. I am pushing!", "OK, Father. I am pulling!", "OK, Father. I am washing!"]}, "b": "Efe arkadan itiyor: “OK, Father. I am pushing!” (Tamam baba. İtiyorum!) Çekenler Baba ile Emir."},
      {"sahne": 0, "resim": "koltuk-10", "ust": {"kim": "anne", "soz": "Can we put the sofa next to the window?"}, "alt": {"kim": "efe", "a": ["No, Mother! Pamuk is sleeping.", "No, Mother! Pamuk is eating.", "No, Mother! Nehir is sleeping."]}, "b": "Pamuk koltukta uyuyor: “No, Mother! Pamuk is sleeping.” (Hayır anne! Pamuk uyuyor.) Yemek yemiyor; Nehir de ayakta, uyanık."}
    ]
  },
  // Gözler Kapalı (Duyular ve İletişim etap 3): Blindfolded Efe guesses farm animals and smells and is always comically wrong; then Grandfather wears the towel and takes the donkey for Efe.. Pictures gozler-1 … gozler-10
  gozler: {
    ad: 'Gözler Kapalı',
    sahneler: [{ ad: 'Sesler', simge: '👂' }, { ad: 'Kokular', simge: '🌼' }, { ad: 'Sıra Dedede', simge: '🍯' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      dede: { ad: 'Dede', avatar: 'avatar-dede-anne', renk: '#e4e4e0' }
    },
    kareler: [
      {"sahne": 0, "resim": "gozler-1", "ust": {"kim": "dede", "soz": "Answer the question, Efe. Can you see me?"}, "alt": {"kim": "efe", "a": ["No, I cannot. I can hear you!", "Yes, I can. I can hear you!", "No, I do not. I can hear you!"]}, "b": "Efe’nin gözleri bağlı: “No, I cannot. I can hear you!” (Hayır, göremiyorum. Seni duyabiliyorum!)"},
      {"sahne": 0, "resim": "gozler-2", "ust": {"kim": "efe", "soz": "I know, Grandfather! It is a lion!"}, "alt": {"kim": "dede", "a": ["It is not a lion. It is our cow!", "It is not a lion. It is our sheep!", "It is not a lion. It is our donkey!"]}, "b": "Çitin arkasında bir inek var: “It is not a lion. It is our cow!” (O aslan değil. Bizim ineğimiz!)"},
      {"sahne": 0, "resim": "gozler-3", "ust": {"kim": "efe", "soz": "I can hear my grandmother. She is talking!"}, "alt": {"kim": "dede", "a": ["That is our sheep, Efe. Say hello!", "That is our cow, Efe. Say hello!", "That is our chicken, Efe. Say hello!"]}, "b": "Meleyen bir koyun: “That is our sheep, Efe. Say hello!” (O bizim koyunumuz, Efe. Merhaba de!)"},
      {"sahne": 0, "resim": "gozler-4", "ust": {"kim": "efe", "soz": "Do you understand the sheep, Grandfather?"}, "alt": {"kim": "dede", "a": ["Yes, I do. It is hungry!", "Yes, I do. It is sleepy!", "Yes, I do. It is thirsty!"]}, "b": "Koyun ot yiyor: “Yes, I do. It is hungry!” (Evet, anlıyorum. Acıkmış!)"},
      {"sahne": 1, "resim": "gozler-5", "ust": {"kim": "efe", "soz": "I can smell soup! Give me the soup, please!"}, "alt": {"kim": "dede", "a": ["It is not soup. It is a flower!", "It is not soup. It is a carrot!", "It is not soup. It is cheese!"]}, "b": "Dede’nin elinde bir çiçek var: “It is not soup. It is a flower!” (O çorba değil. Bir çiçek!)"},
      {"sahne": 1, "resim": "gozler-6", "ust": {"kim": "efe", "soz": "I can smell flowers. Can you give me a flower, please?"}, "alt": {"kim": "dede", "a": ["It is not a flower. Take the honey!", "It is not a flower. Take the milk!", "It is not a flower. Take the cheese!"]}, "b": "Kavanozda bal var: “It is not a flower. Take the honey!” (O çiçek değil. Balı al!)"},
      {"sahne": 1, "resim": "gozler-7", "ust": {"kim": "efe", "soz": "Stop, Grandfather! That is my honey!"}, "alt": {"kim": "dede", "a": ["I am here, Efe. That is our donkey!", "I am here, Efe. That is our chicken!", "I am here, Efe. That is our cow!"]}, "b": "Balı yalayan eşek: “I am here, Efe. That is our donkey!” (Ben buradayım, Efe. O bizim eşeğimiz!)"},
      {"sahne": 2, "resim": "gozler-8", "ust": {"kim": "efe", "soz": "Sit down, Grandfather. Put the towel on your eyes!"}, "alt": {"kim": "dede", "a": ["Okay. I cannot see you.", "Okay. I can see you.", "Okay. You cannot see me."]}, "b": "Dede’nin gözleri bağlı: “Okay. I cannot see you.” (Peki. Seni göremiyorum.)"},
      {"sahne": 2, "resim": "gozler-9", "ust": {"kim": "efe", "soz": "What can you hear, Grandfather? Answer the question!"}, "alt": {"kim": "dede", "a": ["I can hear our chicken!", "I can hear our sheep!", "I can hear our cow!"]}, "b": "Bir tavuk gıdaklıyor: “I can hear our chicken!” (Tavuğumuzu duyabiliyorum!)"},
      {"sahne": 2, "resim": "gozler-10", "ust": {"kim": "efe", "soz": "What can you smell, Grandfather? Do you know?"}, "alt": {"kim": "dede", "a": ["I can smell honey. You are Efe!", "I can smell soup. You are Efe!", "I can smell fish. You are Efe!"]}, "b": "Ballı burnuyla eşek dedenin yanında: “I can smell honey. You are Efe!” (Bal kokusu alıyorum. Sen Efe’sin!)"}
    ]
  }
};
