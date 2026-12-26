// English, Ada 3: the stories (Hikâyeyi Tamamla, app/english/hikaye-sorusu.js; see app/islands/english-1/hikayeler.js for the fields).
// The owner's story; only the words taught so far (and Turkish names). A kare may have ilk: a third row that speaks first.
// Progress is saved against 'english-3/hikaye-<id>:<n>': only ever append kareler, never reorder them.
(window.englishHikayeler ||= {})['english-3'] = {
  album: {
    ad: 'Aile Albümü',
    sahneler: [{ ad: 'Kapı önü', simge: '🚪' }, { ad: 'Oturma odası', simge: '🛋️' }, { ad: 'Mutfak', simge: '🍪' }, { ad: 'Veda', simge: '👋' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e8dcff' }
    },
    kareler: [
      { sahne: 0, resim: 'album-1', ilk: { kim: 'ela', soz: 'Hello, Efe!' }, ust: { kim: 'zeynep', soz: 'Hi!' },
        alt: { kim: 'efe', a: ['Hello! Welcome!', 'I am fine, thank you.', 'Good night! Welcome!'] },
        b: 'Öğleden sonra Ela ile Zeynep kapıya geldi. Efe onları “Hello! Welcome!” (Merhaba! Hoş geldiniz!) diye karşılıyor. Kimse “How are you?” diye sormadı, “I am fine, thank you.” (İyiyim, teşekkür ederim.) olmaz; öğleden sonra “Good night!” (İyi geceler!) de denmez.' },
      { sahne: 1, resim: 'album-2', ilk: { kim: 'efe', soz: 'This is my mother.' }, ust: { kim: 'anne', soz: 'Hello! How are you?' },
        alt: { kim: 'ela', a: ['I am fine, thank you.', 'Goodbye!', 'She is my mother.'] },
        b: 'Efe’nin annesi “How are you?” (Nasılsın?) diye soruyor; Ela “I am fine, thank you.” (İyiyim, teşekkür ederim.) diyor. Yeni gelen biri “Goodbye!” (Hoşça kal!) demez; “She is my mother.” (O benim annem.) ise Efe’nin söyleyeceği bir cümle.' },
      { sahne: 1, resim: 'album-3', ust: { kim: 'zeynep', soz: 'Is it hot?' }, alt: { kim: 'anne', a: ['Yes, it is.', 'No, it is not.', 'It is cold.'] },
        b: 'Fincanlardan buhar çıkıyor, içecekler sıcak. “Is it hot?” (O sıcak mı?) sorusuna “Yes, it is.” (Evet, öyle.) denir. “No, it is not.” (Hayır, değil.) ve “It is cold.” (O soğuk.) buharı tüten fincana uymaz.' },
      { sahne: 1, resim: 'album-4', ust: { kim: 'ela', soz: 'Who is he?' }, alt: { kim: 'efe', a: ['He is my grandfather.', 'She is my grandmother.', 'He is my brother.'] },
        b: 'Albümdeki fotoğrafta yaşlı bir adam var: Efe’nin dedesi. “Who is he?” (O kim?) sorusuna “He is my grandfather.” (O benim büyükbabam.) denir. O bir erkek, ona “she” denmez; Emir gibi genç bir çocuk da değil.' },
      { sahne: 1, resim: 'album-5', ust: { kim: 'zeynep', soz: 'Who is she?' }, alt: { kim: 'efe', a: ['She is my aunt.', 'He is my uncle.', 'She is my grandmother.'] },
        b: 'Fotoğrafta genç bir kadın var: Efe’nin halası. “Who is she?” (O kim?) sorusuna “She is my aunt.” (O benim halam.) denir. Bir kadına “he” denmez; saçları ağarmamış, büyükanne de değil.' },
      { sahne: 1, resim: 'album-6', ust: { kim: 'ela', soz: 'Who is she?' }, alt: { kim: 'efe', a: ['She is Defne. She is a baby!', 'He is my brother.', 'She is my aunt.'] },
        b: 'Son fotoğrafta minicik bir bebek var: Efe’nin kardeşi Defne. “She is Defne. She is a baby!” (O Defne. O bir bebek!) Defne bir kız, ona “he” denmez; hala ya da teyze de değil, bir bebek.' },
      { sahne: 1, resim: 'album-7', ust: { kim: 'efe', soz: 'Are you hungry?' }, alt: { kim: 'ela', a: ['Yes, I am.', 'Yes, it is.', 'Goodbye!'] },
        b: 'Efe arkadaşlarına “Are you hungry?” (Acıktınız mı?) diye soruyor. “Are you …?” sorusuna “Yes, I am.” (Evet, öyleyim.) diye cevap verilir; “Yes, it is.” (Evet, öyle.) “Is it …?” sorusunun cevabıdır. Kimse gitmiyor, “Goodbye!” (Hoşça kal!) da denmez.' },
      { sahne: 2, resim: 'album-8', ust: { kim: 'anne', soz: 'Are you full?' }, alt: { kim: 'zeynep', a: ['Yes, I am.', 'Yes, it is.', 'I am hungry!'] },
        b: 'Mutfakta tabaklar boşaldı; Efe’nin annesi “Are you full?” (Doydunuz mu?) diye soruyor. Zeynep “Yes, I am.” (Evet, öyleyim.) diyor. “Yes, it is.” (Evet, öyle.) “Is it …?” sorusunun cevabıdır; tabaklar boş, “I am hungry!” (Açım!) olmaz.' },
      { sahne: 3, resim: 'album-9', ust: { kim: 'ela', soz: 'Goodbye! See you tomorrow!' }, alt: { kim: 'efe', a: ['Bye-bye! Take care!', 'Good morning! Welcome!', 'Hello! How are you?'] },
        b: 'Akşamüstü Ela ile Zeynep eve dönüyor; Ela “Goodbye! See you tomorrow!” (Hoşça kal! Yarın görüşürüz!) diyor. Efe de vedalaşıyor: “Bye-bye! Take care!” (Güle güle! Kendine iyi bak!) Giden birine “Good morning! Welcome!” ya da “Hello! How are you?” denmez.' }
    ]
  },
  park: {
    ad: 'Parkta Aile Günü',
    sahneler: [{ ad: 'Park girişi', simge: '🌳' }, { ad: 'Park', simge: '🧺' }, { ad: 'Akşamüstü', simge: '🌇' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' }
    },
    // the owner's story (11.12.2026, Dış Görünüş): Efe's family in the park; Efe answers every kare
    kareler: [
      {"sahne": 0, "resim": "park-1", "ust": {"kim": "ela", "soz": "Hello, Efe!"}, "alt": {"kim": "efe", "a": ["Hello, friends!", "Good night, friends!", "I am fine, thank you."]}, "b": "Gündüz Ela ile Zeynep parkta Efe’yi görüyor; Ela “Hello, Efe!” (Merhaba Efe!) diyor. Efe de onları selamlıyor: “Hello, friends!” (Merhaba arkadaşlar!) Gündüz “Good night” (İyi geceler) denmez; kimse “How are you?” diye sormadı, “I am fine, thank you.” (İyiyim, teşekkür ederim.) de olmaz."},
      {"sahne": 1, "resim": "park-2", "ust": {"kim": "zeynep", "soz": "How are you?"}, "alt": {"kim": "efe", "a": ["I am great!", "Goodbye!", "She is my aunt."]}, "b": "Zeynep “How are you?” (Nasılsın?) diye soruyor; Efe çok neşeli: “I am great!” (Harikayım!) Arkadaşlar yeni buluştu, “Goodbye!” (Hoşça kal!) denmez; “She is my aunt.” (O benim teyzem.) de bu soruya cevap değil."},
      {"sahne": 1, "resim": "park-3", "ust": {"kim": "ela", "soz": "Who is she?"}, "alt": {"kim": "efe", "a": ["She is my sister.", "He is my brother.", "She is my grandmother."]}, "b": "Ela, annenin kucağındaki bebeği gösterip “Who is she?” (O kim?) diye soruyor. O, Efe’nin bebek kardeşi Defne: “She is my sister.” (O benim kız kardeşim.) Defne bir kız, ona “he” denmez; büyükanne de değil, minicik bir bebek."},
      {"sahne": 1, "resim": "park-4", "ust": {"kim": "zeynep", "soz": "Is she old?"}, "alt": {"kim": "efe", "a": ["No, she is not.", "Yes, she is.", "No, he is not."]}, "b": "Zeynep “Is she old?” (O yaşlı mı?) diye soruyor; Efe gülüyor, çünkü Defne minicik bir bebek: “No, she is not.” (Hayır, değil.) Defne bir kız, cevapta “he” denmez."},
      {"sahne": 1, "resim": "park-5", "ust": {"kim": "ela", "soz": "Is she short?"}, "alt": {"kim": "efe", "a": ["Yes, she is.", "No, she is not.", "Yes, he is."]}, "b": "Efe’nin küçük kız kardeşi Nehir geliyor. Ela “Is she short?” (O kısa boylu mu?) diye soruyor. Nehir hepsinden kısa: “Yes, she is.” (Evet, öyle.) Nehir bir kız, cevapta “he” denmez."},
      {"sahne": 1, "resim": "park-6", "ust": {"kim": "zeynep", "soz": "Who is she?"}, "alt": {"kim": "efe", "a": ["She is my aunt.", "He is my uncle.", "She is my sister."]}, "b": "Kıvırcık saçlı bir kadın el sallıyor; Zeynep “Who is she?” (O kim?) diye soruyor. O, Efe’nin teyzesi: “She is my aunt.” (O benim teyzem.) Teyze bir kadın, “He is my uncle.” (O benim dayım.) olmaz; Nehir gibi küçük bir kız kardeş de değil."},
      {"sahne": 1, "resim": "park-7", "ust": {"kim": "zeynep", "soz": "She has curly hair!"}, "alt": {"kim": "efe", "a": ["She has blue eyes.", "He has blue eyes.", "He has green eyes."]}, "b": "Zeynep teyzenin saçına bakıyor: “She has curly hair!” (Onun kıvırcık saçları var!) Efe de gözlerini söylüyor: “She has blue eyes.” (Onun mavi gözleri var.) Teyze bir kadın, ona “he” denmez."},
      {"sahne": 1, "resim": "park-8", "ust": {"kim": "zeynep", "soz": "Who is he?"}, "alt": {"kim": "efe", "a": ["He is my uncle.", "She is my aunt.", "He is my grandfather."]}, "b": "Gözlüklü bir adam geliyor; Zeynep “Who is he?” (O kim?) diye soruyor. O, Efe’nin dayısı: “He is my uncle.” (O benim dayım.) Dayı bir erkek, “She is my aunt.” olmaz; genç olduğu için dede de değil."},
      {"sahne": 1, "resim": "park-9", "ust": {"kim": "ela", "soz": "He has glasses!"}, "alt": {"kim": "efe", "a": ["He has green eyes.", "She has green eyes.", "She has blue eyes."]}, "b": "Ela dayıyı gösteriyor: “He has glasses!” (Onun gözlüğü var!) Efe de gözlerini söylüyor: “He has green eyes.” (Onun yeşil gözleri var.) Dayı bir erkek, ona “she” denmez."},
      {"sahne": 1, "resim": "park-10", "ust": {"kim": "zeynep", "soz": "Is he tall?"}, "alt": {"kim": "efe", "a": ["Yes, he is.", "No, he is not.", "Yes, she is."]}, "b": "Efe’nin abisi Emir hepsinden uzun. Zeynep “Is he tall?” (O uzun boylu mu?) diye soruyor: “Yes, he is.” (Evet, öyle.) Emir bir erkek, cevapta “she” denmez."},
      {"sahne": 1, "resim": "park-11", "ust": {"kim": "ela", "soz": "Is he weak?"}, "alt": {"kim": "efe", "a": ["No, he is not. He is strong!", "Yes, he is. He is weak!", "No, she is not. She is strong!"]}, "b": "Amca kocaman piknik sepetini tek eliyle taşıyor. Ela “Is he weak?” (O güçsüz mü?) diye soruyor: “No, he is not. He is strong!” (Hayır, değil. O güçlü!) Amca bir erkek, cevapta “she” denmez."},
      {"sahne": 1, "resim": "park-12", "ust": {"kim": "zeynep", "soz": "Are you happy?"}, "alt": {"kim": "efe", "a": ["Yes, I am!", "Yes, it is.", "Yes, she is."]}, "b": "Bütün aile piknikte bir arada. Zeynep Efe’ye “Are you happy?” (Mutlu musun?) diye soruyor: “Yes, I am!” (Evet, mutluyum!) “Are you …?” sorusuna “Yes, I am.” denir; “Yes, it is.” ve “Yes, she is.” başka soruların cevabıdır."},
      {"sahne": 2, "resim": "park-13", "ust": {"kim": "zeynep", "soz": "See you tomorrow, Efe!"}, "alt": {"kim": "efe", "a": ["Goodbye, friends!", "Good morning, friends!", "Hello! How are you?"]}, "b": "Akşamüstü güneş batıyor, eve dönme vakti. Zeynep “See you tomorrow, Efe!” (Yarın görüşürüz Efe!) diyor. Efe de vedalaşıyor: “Goodbye, friends!” (Hoşça kalın arkadaşlar!) Akşamüstü “Good morning” (Günaydın) denmez; giden birine “Hello! How are you?” da denmez."}
    ]
  },
  selin: {
    ad: 'Selin ve Pamuk',
    sahneler: [{ ad: 'Bahçe', simge: '🌳' }, { ad: 'Pamuk', simge: '🐱' }, { ad: 'Oyun', simge: '🧩' }, { ad: 'Duvar', simge: '🧱' }, { ad: 'Mutlu son', simge: '🌸' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      selin: { ad: 'Selin', avatar: 'avatar-selin', renk: '#e6dcff' }
    },
    // the owner's story (12.12.2026, Kişilik): shy cousin Selin and the family's cat Pamuk in the back garden; every trait and
    // What is he/she like? (Ela asks about Emir in kare 5: she and Zeynep are just outside the picture)
    kareler: [
      {"sahne": 0, "resim": "selin-1", "ust": {"kim": "ela", "soz": "Who is she?"}, "alt": {"kim": "efe", "a": ["She is my cousin.", "He is my cousin.", "She is my aunt."]}, "b": "Ela bahçede utangaç bir kız görüyor ve “Who is she?” (O kim?) diye soruyor. O, Efe’nin halasının kızı Selin: “She is my cousin.” (O benim kuzenim.) Selin bir kız, ona “he” denmez; Efe’yle aynı yaşta, hala gibi bir yetişkin de değil."},
      {"sahne": 0, "resim": "selin-2", "ust": {"kim": "zeynep", "soz": "What is she like?"}, "alt": {"kim": "efe", "a": ["She is shy. She is very quiet.", "She is funny. She is very lazy.", "He is shy. He is very quiet."]}, "b": "Zeynep de bahçeye geliyor ve Selin’i soruyor: “What is she like?” (O nasıl biri?) Selin yere bakıyor, yanakları kızarmış, hiç konuşmuyor: “She is shy. She is very quiet.” (O utangaç. O çok sessiz.) Selin bir kız, “he” denmez; şimdilik ne şaka yapıyor ne de tembel."},
      {"sahne": 1, "resim": "selin-3", "ust": {"kim": "ela", "soz": "Is it lazy?"}, "alt": {"kim": "efe", "a": ["Yes, it is!", "Yes, she is!", "No, it is not!"]}, "b": "Kedi Pamuk çimenlere uzanmış, kocaman esniyor. Ela “Is it lazy?” (O tembel mi?) diye soruyor: “Yes, it is!” (Evet, öyle!) “Is it …?” sorusuna “it” ile cevap verilir, “Yes, she is!” olmaz; uzanıp esneyen Pamuk gerçekten tembel."},
      {"sahne": 1, "resim": "selin-4", "ust": {"kim": "zeynep", "soz": "She is very kind!"}, "alt": {"kim": "ela", "a": ["Yes! She is friendly.", "Yes! She is lazy.", "Yes! He is friendly."]}, "b": "Selin diz çöküp Pamuk’u okşuyor, ona su veriyor ve arkadaşlarına gülümsüyor. Zeynep “She is very kind!” (O çok nazik!) diyor; Ela da katılıyor: “Yes! She is friendly.” (Evet! O arkadaş canlısı.) Pamuk’a su veren biri tembel değil; Selin bir kız, “he” denmez."},
      {"sahne": 2, "resim": "selin-5", "ust": {"kim": "ela", "soz": "What is he like?"}, "alt": {"kim": "selin", "a": ["He is very funny!", "He is very shy!", "She is very funny!"]}, "b": "Abi Emir burnuna bir elma koymuş, komik komik yürüyor; Selin kahkahalarla gülüyor. Ela “What is he like?” (O nasıl biri?) diye soruyor ve Selin ilk kez konuşuyor: “He is very funny!” (O çok komik!) Emir bir erkek, “she” denmez; böyle şaka yapan biri utangaç da değil."},
      {"sahne": 2, "resim": "selin-6", "ust": {"kim": "zeynep", "soz": "She is very clever!"}, "alt": {"kim": "efe", "a": ["Yes! She is hardworking.", "No! She is lazy.", "Yes! He is hardworking."]}, "b": "Selin bahçe masasında kocaman bir yapbozu tamamlıyor; terini siliyor ama durmuyor. Zeynep “She is very clever!” (O çok zeki!) diyor; Efe de ekliyor: “Yes! She is hardworking.” (Evet! O çalışkan.) Durmadan çalışan biri tembel değil; Selin bir kız, “he” denmez."},
      {"sahne": 3, "resim": "selin-7", "ust": {"kim": "ela", "soz": "She is very brave!"}, "alt": {"kim": "efe", "a": ["Yes! She is helpful.", "No! She is shy.", "Yes! He is helpful."]}, "b": "Pamuk yüksek taş duvara çıkmış, inemiyor. Selin hiç korkmadan uzanıp onu kucağına alıyor. Ela “She is very brave!” (O çok cesur!) diyor; Efe de katılıyor: “Yes! She is helpful.” (Evet! O yardımsever.) Pamuk’a yardım eden Selin artık utangaç değil; Selin bir kız, “he” denmez."},
      {"sahne": 4, "resim": "selin-8", "ust": {"kim": "selin", "soz": "Thank you, friends! I am happy!"}, "alt": {"kim": "ela", "a": ["You’re welcome!", "I am fine, thank you.", "Good night!"]}, "b": "Arkadaşları Selin’e çiçek veriyor ve onu alkışlıyor; Selin kucağında Pamuk’la gülümsüyor: “Thank you, friends! I am happy!” (Teşekkürler arkadaşlar! Mutluyum!) Ela da “You’re welcome!” (Rica ederim!) diyor. Teşekküre “I am fine, thank you.” (İyiyim, teşekkür ederim.) denmez; gündüz “Good night!” (İyi geceler!) da denmez."}
    ]
  },
  magaza: {
    ad: 'Mağazada Bir Gün',
    sahneler: [{ ad: 'Mağaza', simge: '🏬' }, { ad: 'Kazak', simge: '🧶' }, { ad: 'Ayna', simge: '🪞' }, { ad: 'Şapka', simge: '👒' }, { ad: 'Çantalar', simge: '👜' }, { ad: 'Kasa', simge: '🛍️' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      nehir: { ad: 'Nehir', avatar: 'avatar-nehir', renk: '#ffe0c2' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e8dcff' }
    },
    // the owner's story (12.12.2026, Kıyafetler): Efe, Nehir and their mother at the clothes shop, then Ela and her father; the
    // owner's dialogue with the changes agreed (kare 1 How are you?, kare 4 anne asks, kare 6 Efe asks, kare 9 only You’re welcome!).
    // Colours come before the clothes here (one adjective a sentence); a only with one thing (brown shoes)
    kareler: [
      {"sahne": 0, "resim": "magaza-1", "ust": {"kim": "anne", "soz": "How are you, Efe?"}, "alt": {"kim": "efe", "a": ["I am very excited!", "I am very sad!", "She is very excited!"]}, "b": "Efe, annesi ve kız kardeşi Nehir’le kıyafet mağazasına geldi. Annesi “How are you, Efe?” (Nasılsın, Efe?) diye soruyor. Efe gülümsüyor: “I am very excited!” (Çok heyecanlıyım!) Efe üzgün değil; kendinden söz ederken “she” denmez, “I” denir."},
      {"sahne": 1, "resim": "magaza-2", "ust": {"kim": "anne", "soz": "What is this, Efe?"}, "alt": {"kim": "efe", "a": ["It is a red sweater. It is new!", "It is a red hat. It is new!", "It is a blue sweater. It is old!"]}, "b": "Efe rafta kırmızı bir kazak buluyor. Annesi “What is this, Efe?” (Bu ne, Efe?) diye soruyor: “It is a red sweater. It is new!” (O kırmızı bir kazak. O yeni!) Elindeki şapka değil; kazak mavi değil, eski de değil."},
      {"sahne": 2, "resim": "magaza-3", "ust": {"kim": "nehir", "soz": "What are you wearing?"}, "alt": {"kim": "efe", "a": ["I am wearing a red sweater!", "I am wearing a red dress!", "He is wearing a red sweater!"]}, "b": "Efe kırmızı kazağı giyip aynanın önüne geçiyor. Nehir “What are you wearing?” (Ne giyiyorsun?) diye soruyor: “I am wearing a red sweater!” (Kırmızı bir kazak giyiyorum!) Efe elbise giymiyor; kendinden söz ederken “he” denmez, “I” denir."},
      {"sahne": 2, "resim": "magaza-4", "ust": {"kim": "anne", "soz": "What are you wearing?"}, "alt": {"kim": "efe", "a": ["I am wearing brown shoes.", "I am wearing brown socks.", "She is wearing brown shoes."]}, "b": "Efe şimdi de ayakkabı deniyor ve ayağını kaldırıp gösteriyor. Annesi “What are you wearing?” (Ne giyiyorsun?) diye soruyor: “I am wearing brown shoes.” (Kahverengi ayakkabılar giyiyorum.) Gösterdiği çorap değil, ayakkabı; kendinden söz ederken “she” denmez."},
      {"sahne": 2, "resim": "magaza-5", "ust": {"kim": "anne", "soz": "What is she wearing?"}, "alt": {"kim": "efe", "a": ["She is wearing a yellow dress!", "She is wearing a yellow coat!", "He is wearing a yellow dress!"]}, "b": "Nehir sarı bir elbise denemiş, eteklerini tutup dönüyor. Annesi “What is she wearing?” (O ne giyiyor?) diye soruyor: “She is wearing a yellow dress!” (O sarı bir elbise giyiyor!) Nehir palto giymiyor; bir kız olduğu için ona “he” denmez."},
      {"sahne": 3, "resim": "magaza-6", "ust": {"kim": "efe", "soz": "What is this?"}, "alt": {"kim": "nehir", "a": ["It is a pink hat. It is big!", "It is a pink bag. It is big!", "It is a pink hat. It is small!"]}, "b": "Nehir kocaman pembe bir şapka takıyor, annesi kahkahalarla gülüyor. Efe şapkayı gösterip “What is this?” (Bu ne?) diye soruyor: “It is a pink hat. It is big!” (O pembe bir şapka. O büyük!) Başındaki çanta değil; şapka küçük de değil, kocaman."},
      {"sahne": 4, "resim": "magaza-7", "ust": {"kim": "efe", "soz": "Hello, Ela! What is he wearing?"}, "alt": {"kim": "ela", "a": ["He is wearing a green shirt.", "He is wearing a green dress.", "She is wearing a green shirt."]}, "b": "Çanta reyonunda Ela ile babasına rastlıyorlar. Efe “Hello, Ela! What is he wearing?” (Merhaba Ela! O ne giyiyor?) diye soruyor: “He is wearing a green shirt.” (O yeşil bir gömlek giyiyor.) Ela’nın babası elbise giymiyor; bir erkek olduğu için ona “she” denmez."},
      {"sahne": 4, "resim": "magaza-8", "ust": {"kim": "nehir", "soz": "What is this?"}, "alt": {"kim": "ela", "a": ["It is a purple bag. It is small!", "It is a purple hat. It is small!", "It is a purple bag. It is big!"]}, "b": "Ela elinde küçük mor bir çanta tutuyor. Nehir çantayı gösterip “What is this?” (Bu ne?) diye soruyor: “It is a purple bag. It is small!” (O mor bir çanta. O küçük!) Elindeki şapka değil; çanta büyük de değil, küçücük."},
      {"sahne": 5, "resim": "magaza-9", "ust": {"kim": "efe", "soz": "Thank you very much!"}, "alt": {"kim": "anne", "a": ["You’re welcome!", "Good night!", "I am fine, thank you."]}, "b": "Alışveriş bitti; Efe ile Nehir’in ellerinde yeni kıyafetlerinin poşetleri var. Efe annesine “Thank you very much!” (Çok teşekkür ederim!) diyor. Annesi “You’re welcome!” (Rica ederim!) diye cevap veriyor. Gündüz olduğu için “Good night!” (İyi geceler!) denmez; kimse “How are you?” diye sormadı, “I am fine, thank you.” (İyiyim, teşekkür ederim.) olmaz."}
    ]
  }
};
