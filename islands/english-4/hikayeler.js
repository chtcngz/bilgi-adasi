// English, Ada 4: the stories (Hikâyeyi Tamamla, app/english/hikaye-sorusu.js; see app/islands/english-1/hikayeler.js for the fields).
// The owner's story Boya Günü (14.12.2026): Efe, Ela and Zeynep paint their faces and use all seven possessives (my, your, his, her, our, their, its).
// The owner's story Emir ile Isınma (15.12.2026, Baş ve Gövde): Emir warms Efe, Ela and Zeynep up in the school gym; the station's seven words.
// The owner's story Halayla Kumsalda (15.12.2026, Kollar ve Bacaklar): a day at the beach with Efe's aunt, from hello to goodbye; the station's eight words, one a kare.
// The owner's story Defne’nin İlk Alkışı (18.12.2026, Hareket Et! etap 3): peekaboo at Babaanne’s, then Defne claps for the first time; the six verbs.
// Only the words taught so far (and Turkish names). Progress is saved against 'english-4/hikaye-<id>:<n>': only ever append kareler, never reorder them.
(window.englishHikayeler ||= {})['english-4'] = {
  boya: {
    ad: 'Boya Günü',
    sahneler: [{ ad: 'Oturma odası', simge: '🎨' }, { ad: 'Arka bahçe', simge: '🌳' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      anne: { ad: 'Anne', avatar: 'avatar-anne', renk: '#e8dcff' }
    },
    kareler: [
      {"sahne": 0, "resim": "boya-1", "ilk": {"kim": "ela", "soz": "Hello, Efe!"}, "ust": {"kim": "zeynep", "soz": "Hi! How are you?"}, "alt": {"kim": "efe", "a": ["I am great! Welcome!", "I am nine! Welcome!", "Good night!"]}, "b": "Ela ile Zeynep Efe’nin evine geldi, masada boya kapları hazır. Zeynep “Hi! How are you?” (Merhaba! Nasılsın?) diye soruyor; Efe “I am great! Welcome!” (Harikayım! Hoş geldiniz!) diyor. “How are you?” (Nasılsın?) sorusuna yaşla cevap verilmez (“I am nine!”); gündüz gelen misafire “Good night!” (İyi geceler!) de denmez."},
      {"sahne": 0, "resim": "boya-2", "ust": {"kim": "efe", "soz": "What colour is my nose?"}, "alt": {"kim": "ela", "a": ["Your nose is yellow!", "My nose is yellow!", "Your ears are yellow!"]}, "b": "Ela, Efe’nin burnunu sarıya boyamış; Efe aynaya bakmadan soruyor. Ela ona bakıp “Your nose is yellow!” (Burnun sarı!) diyor. Ela kendi burnundan söz etmiyor (“My …”); sarı olan kulakları da değil, burnu."},
      {"sahne": 0, "resim": "boya-3", "ust": {"kim": "ela", "soz": "Are her cheeks blue?"}, "alt": {"kim": "efe", "a": ["No! Her cheeks are pink.", "No! His cheeks are pink.", "No! Her teeth are pink."]}, "b": "Zeynep yanaklarına pembe boya sürmüş ve gülüyor. Ela “Are her cheeks blue?” (Onun yanakları mavi mi?) diye soruyor; Efe “No! Her cheeks are pink.” (Hayır! Onun yanakları pembe.) diyor. Zeynep kız, o yüzden “Her”; “His” bir erkeğe ait olurdu. Pembe olan dişleri değil, yanakları."},
      {"sahne": 0, "resim": "boya-4", "ust": {"kim": "zeynep", "soz": "Pamuk is white! What colour are its ears?"}, "alt": {"kim": "ela", "a": ["Its ears are pink.", "His ears are pink.", "Its eyes are pink."]}, "b": "Kedi Pamuk masanın yanına zıpladı; kulaklarının içi pembe. Zeynep rengi soruyor; Ela “Its ears are pink.” (Onun kulakları pembe.) diyor. Pamuk bir kedi, o yüzden “Its”; “His” bir erkek çocuk için kullanılır. Pembe olan gözleri değil, kulakları."},
      {"sahne": 1, "resim": "boya-5", "ilk": {"kim": "efe", "soz": "He is my brother, Emir."}, "ust": {"kim": "zeynep", "soz": "Are his eyes brown?"}, "alt": {"kim": "efe", "a": ["No! His eyes are green.", "No! Her eyes are green.", "No! His ears are green."]}, "b": "Boyalı yüzlerle bahçeye çıktılar; abisi Emir orada ve el sallıyor. Zeynep Emir’in gözlerini soruyor; Efe “No! His eyes are green.” (Hayır! Onun gözleri yeşil.) diyor. Emir erkek, o yüzden “His”, “Her” değil. Yeşil olan kulakları değil, gözleri."},
      {"sahne": 1, "resim": "boya-6", "ust": {"kim": "ela", "soz": "Emir and Nehir are surprised!"}, "alt": {"kim": "zeynep", "a": ["Yes! Their eyes are big!", "Yes! Our eyes are big!", "Yes! Their ears are big!"]}, "b": "Emir ile Nehir boyalı yüzleri görünce şaşırdı, gözleri kocaman açıldı. Bu sırada anneleri bahçe kapısından çıkıp çocukların yanına geliyor. Zeynep onlardan söz ediyor: “Yes! Their eyes are big!” (Evet! Onların gözleri kocaman!) “Our” biz demek; kocaman olan kulakları değil, gözleri."},
      {"sahne": 1, "resim": "boya-7", "ust": {"kim": "anne", "soz": "What colour is her mouth?"}, "alt": {"kim": "ela", "a": ["Her mouth is red!", "His mouth is red!", "Her nose is red!"]}, "b": "Nehir’in ağzı kırmızı boyalı; komik bir palyaço gülüşü gibi! Anne rengi soruyor; Ela “Her mouth is red!” (Onun ağzı kırmızı!) diyor. Nehir kız, o yüzden “Her”; “His” bir erkeğe ait olurdu. Kırmızı olan burnu değil, ağzı."},
      {"sahne": 1, "resim": "boya-8", "ust": {"kim": "anne", "soz": "Is your face clean, Efe?"}, "alt": {"kim": "efe", "a": ["Yes! My face is clean.", "Yes! Her face is clean.", "Yes! My teeth are clean."]}, "b": "Çocuklar yüzlerini yıkayıp tertemiz döndü; Efe yüzünü gösteriyor. Anne soruyor; Efe kendi yüzünden söz ediyor: “Yes! My face is clean.” (Evet! Yüzüm temiz.) “Her” bir kıza ait olurdu; anne dişlerini (teeth) değil, yüzünü soruyor."},
      {"sahne": 1, "resim": "boya-9", "ust": {"kim": "anne", "soz": "Are your teeth clean?"}, "alt": {"kim": "zeynep", "a": ["Yes! Our teeth are white!", "Yes! Their teeth are white!", "Yes! Our eyes are white!"]}, "b": "Efe, Ela ve Zeynep yan yana, bembeyaz dişleriyle kocaman gülümsüyor. Anne üçüne birden soruyor; Zeynep hepsi adına konuşuyor: “Yes! Our teeth are white!” (Evet! Dişlerimiz beyaz!) “Their” başkalarını anlatırdı; beyaz olan gözler değil, dişler."}
    ]
  },
  isinma: {
    ad: 'Emir ile Isınma',
    sahneler: [{ ad: 'Spor salonu', simge: '🏀' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      emir: { ad: 'Emir', avatar: 'avatar-emir', renk: '#ffd6cc' }
    },
    kareler: [
      {"sahne": 0, "resim": "isinma-1", "ust": {"kim": "emir", "soz": "Hello! How are you?"}, "alt": {"kim": "efe", "a": ["I am great!", "I am nine!", "Good night!"]}, "b": "Emir spor salonunun girişinde onları el sallayarak karşılıyor. “How are you?” (Nasılsın?) sorusuna Efe “I am great!” (Harikayım!) diyor. Bu soruya yaşla cevap verilmez (“I am nine!”); gündüz “Good night!” (İyi geceler!) de denmez."},
      {"sahne": 0, "resim": "isinma-2", "ust": {"kim": "emir", "soz": "Is your head up?"}, "alt": {"kim": "efe", "a": ["Yes, it is. My head is up.", "Yes, it is. Your head is up.", "Yes, it is. My back is up."]}, "b": "Isınma başladı; Efe başını kaldırıp tavana bakıyor. Emir soruyor, Efe “Yes, it is. My head is up.” (Evet. Başım yukarıda.) diyor. Kendi başından söz ettiği için “My”, “Your” değil; yukarıda olan sırtı değil, başı."},
      {"sahne": 0, "resim": "isinma-3", "ust": {"kim": "zeynep", "soz": "Which way?"}, "alt": {"kim": "ela", "a": ["Turn left.", "Turn right.", "Go up."]}, "b": "Emir ile Efe sola dönüp esniyor. Zeynep hangi yöne döneceklerini soruyor; Ela sol tarafı gösteriyor: “Turn left.” (Sola dön.) Sağa (right) ya da yukarı (up) değil."},
      {"sahne": 0, "resim": "isinma-4", "ust": {"kim": "efe", "soz": "Are your shoulders up?"}, "alt": {"kim": "zeynep", "a": ["No, they are not. Our shoulders are down.", "No, they are not. Their shoulders are down.", "No, they are not. My shoulders are down."]}, "b": "Ela ile Zeynep omuzlarını aşağı indirip gevşetiyor. Efe soruyor; Zeynep ikisi adına cevap veriyor: “No, they are not. Our shoulders are down.” (Hayır. Omuzlarımız aşağıda.) Kendisi de içinde olduğu için “Our”; “Their” başkalarını, “My” yalnız kendisini anlatırdı."},
      {"sahne": 0, "resim": "isinma-5", "ust": {"kim": "zeynep", "soz": "What is this?"}, "alt": {"kim": "emir", "a": ["This is my chest.", "This is my stomach.", "This is my back."]}, "b": "Emir derin nefes alıp iki elini göğsüne koyuyor. Zeynep soruyor; Emir “This is my chest.” (Bu benim göğsüm.) diyor. Elleri karnında (stomach) ya da sırtında (back) değil, göğsünde."},
      {"sahne": 0, "resim": "isinma-6", "ust": {"kim": "emir", "soz": "Is his back straight?"}, "alt": {"kim": "ela", "a": ["Yes, it is. His back is straight.", "Yes, it is. Her back is straight.", "Yes, it is. His chest is straight."]}, "b": "Efe sırtını cetvel gibi dimdik tutuyor. Emir soruyor; Ela onaylıyor: “Yes, it is. His back is straight.” (Evet. Onun sırtı dik.) Efe erkek, o yüzden “His”, “Her” değil; dik olan göğsü değil, sırtı."},
      {"sahne": 0, "resim": "isinma-7", "ust": {"kim": "ela", "soz": "Is your neck okay?"}, "alt": {"kim": "efe", "a": ["Yes, it is. My neck is okay.", "Yes, it is. Your neck is okay.", "Yes, it is. My head is okay."]}, "b": "Efe boynunu esnetti; eli boynunda, başparmağı havada. Ela soruyor; Efe “Yes, it is. My neck is okay.” (Evet. Boynum iyi.) diyor. Kendi boynundan söz ettiği için “My”, “Your” değil; sorulan başı değil, boynu."},
      {"sahne": 0, "resim": "isinma-8", "ust": {"kim": "ela", "soz": "Is your stomach full?"}, "alt": {"kim": "efe", "a": ["No, it is not. I am hungry.", "Yes, it is. I am full.", "No, it is not. I am thirsty."]}, "b": "Efe durup karnını tutuyor; karnı guruldadı! Ela karnının tok olup olmadığını soruyor; Efe “No, it is not. I am hungry.” (Hayır. Acıktım.) diyor. Karnı tok değil (“full”); susamış (“thirsty”) da değil, acıkmış."},
      {"sahne": 0, "resim": "isinma-9", "ust": {"kim": "emir", "soz": "Are you tired?"}, "alt": {"kim": "efe", "a": ["Yes, I am. My body is tired.", "No, I am not. My body is tired.", "Yes, I am. My head is tired."]}, "b": "Antrenman bitti; çocuklar bankta oturuyor, Efe’nin alnında ter var. Emir soruyor; Efe “Yes, I am. My body is tired.” (Evet. Vücudum yoruldu.) diyor. “No, I am not” deyip sonra yorgunum demek çelişir; yorulan yalnız başı değil, bütün vücudu."},
      {"sahne": 0, "resim": "isinma-10", "ust": {"kim": "efe", "soz": "Thank you!"}, "alt": {"kim": "emir", "a": ["You’re welcome! Bye!", "I am sorry! Bye!", "Excuse me! Bye!"]}, "b": "Çocuklar el sallayarak çıkıyor; Efe abisine teşekkür ediyor. Emir “You’re welcome! Bye!” (Rica ederim! Hoşça kalın!) diyor. Teşekküre “I am sorry” (Özür dilerim) ya da “Excuse me” (Affedersin) ile cevap verilmez."}
    ]
  },
  kumsal: {
    ad: 'Halayla Kumsalda',
    sahneler: [{ ad: 'Kumsal', simge: '🏖️' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      hala: { ad: 'Hala', avatar: 'avatar-hala', renk: '#ffd6cc' }
    },
    kareler: [
      {"sahne": 0, "resim": "kumsal-1", "ust": {"kim": "hala", "soz": "Hello! How are you?"}, "alt": {"kim": "efe", "a": ["We are great, thank you!", "We are tired.", "We are sad."]}, "b": "Efe üçü adına cevap veriyor: “We are great, thank you!” (Harikayız, teşekkürler!) Hepsi gülümseyip el sallıyor; yorgun (tired) ya da üzgün (sad) değiller."},
      {"sahne": 0, "resim": "kumsal-2", "ust": {"kim": "hala", "soz": "Are your arms tired?"}, "alt": {"kim": "efe", "a": ["Yes, they are.", "No, they are not.", "Yes, it is."]}, "b": "Efe top oynamaktan terlemiş: “Yes, they are.” (Evet, yorgunlar.) Kollar (arms) çoğul, o yüzden “they are”; “it is” tek bir şey için söylenir."},
      {"sahne": 0, "resim": "kumsal-3", "ust": {"kim": "zeynep", "soz": "Is Ela slow?"}, "alt": {"kim": "hala", "a": ["No, she is not. She has fast legs.", "No, she is not. She has slow legs.", "No, she is not. She has fast arms."]}, "b": "Ela kumda koşuyor: “No, she is not. She has fast legs.” (Hayır, değil. Onun hızlı bacakları var.) Yavaş değilse bacakları da yavaş (slow) olamaz; koşan kolları değil, bacakları."},
      {"sahne": 0, "resim": "kumsal-4", "ust": {"kim": "efe", "soz": "Are your feet hot?"}, "alt": {"kim": "zeynep", "a": ["Yes, they are.", "No, they are not.", "Yes, it is."]}, "b": "Kum sıcacık, Zeynep zıplıyor: “Yes, they are.” (Evet, sıcaklar.) Ayaklar (feet) çoğul, o yüzden “they are”, “it is” değil."},
      {"sahne": 0, "resim": "kumsal-5", "ust": {"kim": "hala", "soz": "Are his elbows clean?"}, "alt": {"kim": "ela", "a": ["No, they are not. His elbows are dirty.", "No, they are not. His knees are dirty.", "No, they are not. His elbows are clean."]}, "b": "Efe’nin kolları kum olmuş: “No, they are not. His elbows are dirty.” (Hayır, değil. Onun dirsekleri kirli.) Dizleri (knees) temiz; dirsekleri temiz değilse “clean” da denmez."},
      {"sahne": 0, "resim": "kumsal-6", "ust": {"kim": "zeynep", "soz": "Are their fingers cold?"}, "alt": {"kim": "hala", "a": ["Yes, they are.", "No, they are not.", "Yes, he is."]}, "b": "Efe ile Ela parmaklarını deniz suyuna sokuyor: “Yes, they are.” (Evet, soğuklar.) Parmaklar (fingers) çoğul, o yüzden “they are”; “he is” tek bir erkek için söylenir."},
      {"sahne": 0, "resim": "kumsal-7", "ust": {"kim": "hala", "soz": "Are your hands clean?"}, "alt": {"kim": "zeynep", "a": ["Our hands are clean.", "Our feet are clean.", "Their hands are clean."]}, "b": "Efe ile Zeynep yıkanmış ellerini gösteriyor: “Our hands are clean.” (Ellerimiz temiz.) Gösterdikleri ayakları (feet) değil, elleri; Zeynep kendi ve Efe’nin ellerinden söz ediyor, o yüzden “Their” değil, “Our”."},
      {"sahne": 0, "resim": "kumsal-8", "ust": {"kim": "zeynep", "soz": "Are your knees red?"}, "alt": {"kim": "efe", "a": ["Yes, they are.", "No, they are not.", "Yes, it is."]}, "b": "Efe’nin dizleri güneşten kızarmış: “Yes, they are.” (Evet, kırmızılar.) Dizler (knees) çoğul, o yüzden “they are”, “it is” değil."},
      {"sahne": 0, "resim": "kumsal-9", "ust": {"kim": "ela", "soz": "Are your toes clean?"}, "alt": {"kim": "zeynep", "a": ["No, they are not. They are dirty!", "Yes, they are. They are clean!", "No, they are not. It is dirty!"]}, "b": "Zeynep’in ayak parmakları kum içinde: “No, they are not. They are dirty!” (Hayır, değil. Kirliler!) Temiz (clean) değiller; ayak parmakları (toes) çoğul, o yüzden “It is” değil."},
      {"sahne": 0, "resim": "kumsal-10", "ust": {"kim": "hala", "soz": "Goodbye, Efe! See you soon!"}, "alt": {"kim": "efe", "a": ["Thank you! See you soon!", "Good morning!", "Hello! How are you?"]}, "b": "Güneş batıyor, Hala vedalaşıyor; Efe “Thank you! See you soon!” (Teşekkürler! Yakında görüşürüz!) diyor. Akşam “Good morning!” (Günaydın!) denmez; vedalaşırken “Hello!” da denmez."}
    ]
  },
  alkis: {
    ad: 'Defne’nin İlk Alkışı',
    sahneler: [{ ad: 'Babaannenin kapısı', simge: '🏡' }, { ad: 'Babaannenin salonu', simge: '🛋️' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      babaanne: { ad: 'Babaanne', avatar: 'avatar-babaanne', renk: '#e6dcff' }
    },
    kareler: [
      {"sahne": 0, "resim": "alkis-1", "ust": {"kim": "babaanne", "soz": "Welcome! How are you?"}, "alt": {"kim": "efe", "a": ["We are fine, thank you!", "We are sad, thank you!", "We are angry, thank you!"]}, "b": "Babaanne kapıda onları karşılıyor. Efe üçü adına cevap veriyor: “We are fine, thank you!” (İyiyiz, teşekkürler!) Hepsi gülümsüyor; üzgün (sad) ya da kızgın (angry) değiller."},
      {"sahne": 1, "resim": "alkis-2", "ust": {"kim": "zeynep", "soz": "Your eyes are open, Efe!"}, "alt": {"kim": "ela", "a": ["Close your eyes, Efe!", "Open your eyes, Efe!", "Clap your eyes, Efe!"]}, "b": "Ce-e oyunu başlıyor. Efe’nin gözleri açık; Ela söylüyor: “Close your eyes, Efe!” (Gözlerini kapat, Efe!) Gözleri zaten açık, o yüzden “Open” olmaz; gözlerle alkış da yapılmaz."},
      {"sahne": 1, "resim": "alkis-3", "ust": {"kim": "babaanne", "soz": "Efe! Your eyes are not open!"}, "alt": {"kim": "zeynep", "a": ["Open your eyes, Efe!", "Close your eyes, Efe!", "Open your nose, Efe!"]}, "b": "Efe elleriyle gözlerini kapatmış. Zeynep söylüyor: “Open your eyes, Efe!” (Gözlerini aç, Efe!) Gözleri zaten kapalı, o yüzden “Close” olmaz; burun da açılmaz: ce-e!"},
      {"sahne": 1, "resim": "alkis-4", "ust": {"kim": "efe", "soz": "Her nose is very small!"}, "alt": {"kim": "ela", "a": ["Touch her nose!", "Close her nose!", "Clap her nose!"]}, "b": "Efe, Defne’nin minik burnuna bakıyor. Ela söylüyor: “Touch her nose!” (Onun burnuna dokun!) Burun kapatılmaz, burunla alkış da yapılmaz."},
      {"sahne": 1, "resim": "alkis-5", "ust": {"kim": "zeynep", "soz": "Your fingers are long, Ela!"}, "alt": {"kim": "efe", "a": ["Move your fingers, Ela!", "Move your teeth, Ela!", "Clap your toes, Ela!"]}, "b": "Defne, Ela’nın ellerine bakıyor. Efe söylüyor: “Move your fingers, Ela!” (Parmaklarını oynat, Ela!) Dişler oynatılmaz; ayak parmaklarıyla da alkış yapılmaz."},
      {"sahne": 1, "resim": "alkis-6", "ust": {"kim": "ela", "soz": "Her arms are short!"}, "alt": {"kim": "babaanne", "a": ["Raise her arms!", "Raise her ears!", "Clap her arms!"]}, "b": "Şarkı zamanı: Babaanne, Ela’ya söylüyor: “Raise her arms!” (Onun kollarını kaldır!) Kulaklar kaldırılamaz; kollarla alkış da yapılmaz."},
      {"sahne": 1, "resim": "alkis-7", "ust": {"kim": "babaanne", "soz": "She is very excited! Her hands are small!"}, "alt": {"kim": "efe", "a": ["Clap your hands, Defne!", "Clap your ears, Defne!", "Clap your teeth, Defne!"]}, "b": "Efe alkışlıyor ve Defne’ye söylüyor: “Clap your hands, Defne!” (Ellerini çırp, Defne!) Defne ilk kez ellerini çırpıyor! Alkış kulakla ya da dişle yapılmaz, elle yapılır."},
      {"sahne": 1, "resim": "alkis-8", "ust": {"kim": "babaanne", "soz": "Is she clever?"}, "alt": {"kim": "ela", "a": ["Yes, she is. She is very clever!", "No, she is not. She is very clever!", "Yes, he is. He is very clever!"]}, "b": "Defne alkışlamayı öğrendi: “Yes, she is. She is very clever!” (Evet. O çok akıllı!) “No” deyip sonra “çok akıllı” demek çelişir; Defne bir kız, ona “he” denmez."},
      {"sahne": 1, "resim": "alkis-9", "ust": {"kim": "zeynep", "soz": "Is she tired?"}, "alt": {"kim": "babaanne", "a": ["Yes, she is. She is sleepy.", "Yes, he is. He is sleepy.", "Yes, she is. She is angry."]}, "b": "Defne esniyor, gözlerini ovuşturuyor: “Yes, she is. She is sleepy.” (Evet, yorgun. Uykusu var.) Defne bir kız, ona “he” denmez; esneyen bebek kızgın (angry) değil, uykulu."},
      {"sahne": 0, "resim": "alkis-10", "ust": {"kim": "ela", "soz": "Thank you! Goodbye!"}, "alt": {"kim": "babaanne", "a": ["You are welcome! Goodbye!", "You are welcome! Hello!", "You are welcome! Good morning!"]}, "b": "Veda zamanı; Defne Babaanne’nin kucağında uyuyor. Babaanne söylüyor: “You are welcome! Goodbye!” (Rica ederim! Hoşça kalın!) Giderken “Hello!” ya da “Good morning!” denmez."}
    ]
  }
};
