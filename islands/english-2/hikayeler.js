// English, Ada 2: the stories (Hikâyeyi Tamamla, app/english/hikaye-sorusu.js; see app/islands/english-1/hikayeler.js for the fields).
// The owner's story; only the words of kelimeler.js (and Turkish names).
// A kare may also be a pick: alt (or ust) is { kim, secim: [right words], yanlis: [wrong words] }: the child taps every
// right word (colours, shapes) among them all (the words only, on plain cards); it counts as right when no wrong one was tapped.
// Progress is saved against 'english-2/hikaye-<id>:<n>': only ever append kareler, never reorder them.
(window.englishHikayeler ||= {})['english-2'] = {
  renk: {
    ad: 'Renkli Hediye Kutusu',
    sahneler: [{ ad: 'Bahçe', simge: '🌳' }, { ad: 'Sınıf', simge: '📚' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      anlatici: { ad: 'Anlatıcı', simge: '🐬', renk: '#d6f3f0' }
    },
    kareler: [
      { sahne: 0, resim: 'renk-1', ust: { kim: 'efe', soz: 'What colour is it?' }, alt: { kim: 'zeynep', a: ['It is purple.', 'It is black.', 'Yes, it is.'] },
        b: '“What colour is it?” (O ne renk?) diye sorana rengi “It is …” (O …) diye söyleriz. Kutu mor: “It is purple.” Kutu siyah değil; “What …?” sorusuna “Yes, it is.” diye cevap verilmez.' },
      { sahne: 0, resim: 'renk-2', ust: { kim: 'ela', soz: 'Is it blue?' }, alt: { kim: 'zeynep', a: ['No, it is not.', 'Yes, it is.', 'It is blue.'] },
        b: 'Kutu mavi değil, mor. “Is it blue?” (O mavi mi?) diye sorana “No, it is not.” (Hayır, değil.) deriz. “Yes, it is.” evet demektir.' },
      { sahne: 1, resim: 'renk-3', ust: { kim: 'anlatici', soz: 'Kutudan hangi renk kalemler çıktı? 5 rengi seç!' },
        alt: { kim: 'zeynep', secim: ['red', 'yellow', 'green', 'blue', 'pink'], yanlis: ['black', 'white', 'brown'] },
        b: 'Kutudan beş kalem çıktı: “red” (kırmızı), “yellow” (sarı), “green” (yeşil), “blue” (mavi) ve “pink” (pembe).' },
      { sahne: 1, resim: 'renk-4', ust: { kim: 'ela', a: ['What is your favourite colour?', 'Yes, it is.', 'No, it is not.'] }, alt: { kim: 'efe', soz: 'My favourite colour is blue.' },
        b: 'Efe en sevdiği rengi söylüyor; demek ki Ela “What is your favourite colour?” (En sevdiğin renk ne?) diye sormuş. “Yes, it is.” ve “No, it is not.” soru değil, cevaptır.' },
      { sahne: 1, resim: 'renk-5', ust: { kim: 'efe', soz: 'What is your favourite colour?' }, alt: { kim: 'ela', a: ['My favourite colour is pink.', 'Yes, it is.', 'No, it is not.'] },
        b: 'Ela pembe kalemi seçti. En sevdiği rengi “My favourite colour is …” (En sevdiğim renk …) diye söyler: “My favourite colour is pink.” “What …?” sorusuna “Yes, it is.” ya da “No, it is not.” diye cevap verilmez.' },
      { sahne: 1, resim: 'renk-6', ust: { kim: 'zeynep', soz: 'What colour is it?' }, alt: { kim: 'efe', a: ['It is black.', 'It is blue.', 'No, it is not.'] },
        b: 'Efe siyah bir kedi çizdi: “It is black.” (O siyah.) Kedi mavi değil; “What colour is it?” sorusuna “No, it is not.” diye cevap verilmez.' },
      { sahne: 1, resim: 'renk-6', ust: { kim: 'ela', soz: 'What colour is it?' }, alt: { kim: 'zeynep', a: ['It is white.', 'It is blue.', 'Yes, it is.'] },
        b: 'Zeynep beyaz bir tavşan çizdi: “It is white.” (O beyaz.) Tavşan mavi değil; “What colour is it?” sorusuna “Yes, it is.” diye cevap verilmez.' },
      { sahne: 1, resim: 'renk-6', ust: { kim: 'efe', soz: 'What colour is it?' }, alt: { kim: 'ela', a: ['It is brown.', 'It is blue.', 'No, it is not.'] },
        b: 'Ela kahverengi bir köpek çizdi: “It is brown.” (O kahverengi.) Köpek mavi değil; “What colour is it?” sorusuna “No, it is not.” diye cevap verilmez.' }
    ]
  },
  sekil: {
    ad: 'Şekil Kutusu',
    sahneler: [{ ad: 'Bahçe', simge: '🌳' }, { ad: 'Sınıf', simge: '📚' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      anlatici: { ad: 'Anlatıcı', simge: '🐬', renk: '#d6f3f0' }
    },
    kareler: [
      { sahne: 0, resim: 'sekil-1', ust: { kim: 'efe', soz: 'What colour is it?' }, alt: { kim: 'zeynep', a: ['It is yellow.', 'It is pink.', 'Yes, it is.'] },
        b: '“What colour is it?” (O ne renk?) diye sorana rengi “It is …” (O …) diye söyleriz. Kutu sarı: “It is yellow.” Kutu pembe değil; “What …?” sorusuna “Yes, it is.” diye cevap verilmez.' },
      { sahne: 1, resim: 'sekil-2', ust: { kim: 'anlatici', soz: 'Kutudan hangi şekiller çıktı? 4 şekli seç!' },
        alt: { kim: 'zeynep', secim: ['circle', 'triangle', 'star', 'heart'], yanlis: ['square', 'rectangle'] },
        b: 'Kutudan dört şekil çıktı: “circle” (daire), “triangle” (üçgen), “star” (yıldız) ve “heart” (kalp). Kutuda “square” (kare) ve “rectangle” (dikdörtgen) yok.' },
      { sahne: 1, resim: 'sekil-3', ust: { kim: 'efe', soz: 'What is this?' }, alt: { kim: 'ela', a: ['This is a heart.', 'This is a star.', 'Yes, it is.'] },
        b: '“What is this?” (Bu ne?) diye sorana “This is a …” (Bu bir …) deriz. Ela kalbi tutuyor: “This is a heart.” Yıldız kutuda; “What …?” sorusuna “Yes, it is.” diye cevap verilmez.' },
      { sahne: 1, resim: 'sekil-4', ust: { kim: 'zeynep', soz: 'Which one is a triangle?' }, alt: { kim: 'efe', a: ['This is a triangle.', 'This is a circle.', 'No, it is not.'] },
        b: '“Which one is a triangle?” (Hangisi bir üçgen?) diye sorana üçgeni gösterip “This is a triangle.” (Bu bir üçgen.) deriz. Efe daireyi değil üçgeni gösteriyor; “Which …?” sorusuna “No, it is not.” diye cevap verilmez.' },
      { sahne: 1, resim: 'sekil-5', ust: { kim: 'ela', soz: 'Is this a star?' }, alt: { kim: 'efe', a: ['Yes, it is.', 'No, it is not.', 'This is a heart.'] },
        b: 'Efe yıldızı tutuyor. “Is this a star?” (Bu bir yıldız mı?) diye sorana “Yes, it is.” (Evet, öyle.) deriz. “No, it is not.” hayır demektir; elindeki kalp değil.' },
      { sahne: 1, resim: 'sekil-6', ust: { kim: 'ela', soz: 'Is this a square?' }, alt: { kim: 'zeynep', a: ['No, it is not. This is a circle.', 'Yes, it is.', 'No, it is not. This is a star.'] },
        b: 'Ela’nın elindeki şekil kare değil, daire. “Is this a square?” (Bu bir kare mi?) diye sorana “No, it is not. This is a circle.” (Hayır, değil. Bu bir daire.) deriz. Yıldız değil; “Yes, it is.” evet demektir.' },
      { sahne: 1, resim: 'sekil-7', ust: { kim: 'zeynep', soz: 'This is a square.' }, alt: { kim: 'efe', a: ['This is a rectangle.', 'This is a square.', 'This is a circle.'] },
        b: 'Zeynep’in turuncu şekli kare: “This is a square.” Efe’nin mor şekli uzun, dikdörtgen: “This is a rectangle.” (Bu bir dikdörtgen.) Efe’ninki kare ya da daire değil.' }
    ]
  },
  dogum: {
    ad: 'Doğum Günü Partisi',
    sahneler: [{ ad: 'Salon', simge: '🛋️' }, { ad: 'Park', simge: '🌳' }, { ad: 'Mutfak', simge: '🍳' }, { ad: 'Pasta', simge: '🎂' }, { ad: 'Kapı', simge: '🚪' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' },
      anne: { ad: 'Anne', avatar: 'avatar-zeynep-annesi', renk: '#dff0e0' },
      anlatici: { ad: 'Anlatıcı', simge: '🐬', renk: '#d6f3f0' }
    },
    kareler: [
      { sahne: 0, resim: 'dogum-1', ust: { kim: 'ela', soz: 'Is it new?' }, alt: { kim: 'zeynep', a: ['Yes, it is. It is new!', 'No, it is not. It is old!', 'It is cold!'] },
        b: 'Masadaki süs kutusu yepyeni. “Is it new?” (O yeni mi?) diye sorana “Yes, it is. It is new!” (Evet, öyle. O yeni!) deriz. Kutu eski değil; “It is cold!” (O soğuk!) kutuya uymuyor.' },
      { sahne: 0, resim: 'dogum-2', ust: { kim: 'ela', soz: 'Is this new?' }, alt: { kim: 'zeynep', a: ['No, it is not. It is old!', 'Yes, it is. It is new!', 'It is hot!'] },
        b: 'Ela’nın dokunduğu karton kutu eski. “Is this new?” (Bu yeni mi?) diye sorana “No, it is not. It is old!” (Hayır, değil. O eski!) deriz. “It is hot!” (O sıcak!) kutuya uymuyor.' },
      { sahne: 0, resim: 'dogum-3', ust: { kim: 'ela', soz: 'What is this?' }, alt: { kim: 'zeynep', a: ['This is a circle. It is big!', 'This is a circle. It is small!', 'This is a square. It is big!'] },
        b: 'Ela kocaman kırmızı bir daire tutuyor: “This is a circle. It is big!” (Bu bir daire. O büyük!) Daire küçük değil, büyük; kare de değil.' },
      { sahne: 0, resim: 'dogum-4', ust: { kim: 'zeynep', soz: 'What is this?' }, alt: { kim: 'ela', a: ['This is a star. It is small!', 'This is a star. It is long!', 'This is a heart. It is small!'] },
        b: 'Zeynep minik mavi bir yıldız tutuyor: “This is a star. It is small!” (Bu bir yıldız. O küçük!) Yıldız uzun değil, küçük; kalp de değil.' },
      { sahne: 0, resim: 'dogum-5', ust: { kim: 'ela', soz: 'It is yellow. It is long!' }, alt: { kim: 'zeynep', a: ['It is green. It is short!', 'It is green. It is long!', 'It is red. It is short!'] },
        b: 'Ela’nın sarı kurdelesi uzun. Zeynep’in kurdelesi yeşil ve kısa: “It is green. It is short!” (O yeşil. O kısa!) Uzun değil, kırmızı da değil.' },
      { sahne: 0, resim: 'dogum-6', ust: { kim: 'efe', soz: 'Hi, friends! Are you bored?' }, alt: { kim: 'ela', a: ['Yes, I am!', 'Yes, it is!', 'It is old!'] },
        b: '“Are you …?” (… misin?) diye sorana “Yes, I am!” (Evet, öyleyim!) deriz. “Yes, it is!” ise “Is it …?” sorusunun cevabıdır.' },
      { sahne: 1, resim: 'dogum-7', ust: { kim: 'efe', soz: 'I am fast!' }, alt: { kim: 'zeynep', a: ['Yes, you are! I am slow.', 'This is a star. It is small!', 'It is cold!'] },
        b: 'Efe koşuyor, Zeynep yavaş yavaş yürüyor: “Yes, you are! I am slow.” (Evet, öylesin! Ben yavaşım.) Yıldız ya da soğuk bir şey yok; onlar buraya uymuyor.' },
      { sahne: 1, resim: 'dogum-8', ust: { kim: 'efe', soz: 'Is it dirty?' }, alt: { kim: 'zeynep', a: ['Yes, it is!', 'No, it is not. It is clean!', 'Yes, I am!'] },
        b: 'Efe’nin pantolonu çamurlu. “Is it dirty?” (O kirli mi?) diye sorana “Yes, it is!” (Evet, öyle!) deriz. “Yes, I am!” ise “Are you …?” sorusunun cevabıdır.' },
      { sahne: 1, resim: 'dogum-9', ust: { kim: 'ela', soz: 'Is it dirty?' }, alt: { kim: 'zeynep', a: ['No, it is not. It is clean!', 'Yes, it is!', 'No, I am not.'] },
        b: 'Ela’nın pantolonu tertemiz: “No, it is not. It is clean!” (Hayır, değil. O temiz!) “No, I am not.” ise “Are you …?” sorusunun cevabıdır.' },
      { sahne: 1, resim: 'dogum-10', ust: { kim: 'zeynep', soz: 'Are you thirsty?' }, alt: { kim: 'efe', a: ['Yes, I am!', 'Yes, it is!', 'No, it is not.'] },
        b: 'Efe çok koştu, susadı. “Are you thirsty?” (Susadın mı?) diye sorana “Yes, I am!” (Evet, susadım!) deriz. “Is it …?” sorusunun cevabı olan “Yes, it is!” buraya uymuyor.' },
      { sahne: 2, resim: 'dogum-11', ust: { kim: 'efe', soz: 'Is it hot?' }, alt: { kim: 'anne', a: ['No, it is not. It is cold!', 'It is yellow. It is long!', 'Yes, I am!'] },
        b: 'Zeynep’in annesi Efe’ye buz gibi su veriyor. “Is it hot?” (O sıcak mı?) diye sorana “No, it is not. It is cold!” (Hayır, değil. O soğuk!) deriz. Su sarı ve uzun değil; “Yes, I am!” ise “Are you …?” sorusunun cevabıdır.' },
      { sahne: 3, resim: 'dogum-12b', ust: { kim: 'efe', soz: 'Are you happy?' }, alt: { kim: 'zeynep', a: ['Yes, I am!', 'It is old!', 'Yes, it is!'] },
        b: 'Bugün Zeynep’in doğum günü, çok mutlu. “Are you happy?” (Mutlu musun?) diye sorana “Yes, I am!” (Evet, mutluyum!) deriz. “It is old!” buraya uymuyor; “Yes, it is!” ise “Is it …?” sorusunun cevabıdır.' },
      { sahne: 4, resim: 'dogum-13b', ust: { kim: 'zeynep', soz: 'Bye-bye!' }, alt: { kim: 'ela', a: ['Have a nice day!', 'Good morning!', 'Yes, I am!'] },
        b: 'Parti bitti, Efe ile Ela eve gidiyor. “Bye-bye!” (Hoşça kal!) diyene “Have a nice day!” (İyi günler!) diyebiliriz. Akşam oldu; “Good morning!” sabah söylenir. “Yes, I am!” bir soruya cevaptır.' }
    ]
  },
  // Konum ve Yönler, 4. etap: Hazine Avı. The friends find an old box with a map and a compass and follow the way to a treasure
  hazine: {
    ad: 'Hazine Avı',
    sahneler: [{ ad: 'Park', simge: '🌳' }, { ad: 'Patika', simge: '🥾' }, { ad: 'Yol ayrımı', simge: '🪧' }, { ad: 'Tepe', simge: '⛰️' }, { ad: 'Hazine', simge: '💎' }],
    kisiler: {
      efe: { ad: 'Efe', avatar: 'avatar-efe', renk: '#cfe8ff' },
      ela: { ad: 'Ela', avatar: 'avatar-ela', renk: '#ffe7a8' },
      zeynep: { ad: 'Zeynep', avatar: 'avatar-zeynep', renk: '#ffd9e4' }
    },
    kareler: [
      { sahne: 0, resim: 'hazine-1', ust: { kim: 'zeynep', soz: 'Good afternoon, Efe! How are you?' }, alt: { kim: 'efe', a: ['I am great! And you?', 'Good night!', 'Goodbye!'] },
        b: 'Öğleden sonra arkadaşlar parkta buluşuyor. “How are you?” (Nasılsın?) diye sorana “I am great! And you?” (Harikayım! Ya sen?) deriz. “Good night!” gece söylenir; “Goodbye!” ise vedalaşırken.' },
      { sahne: 0, resim: 'hazine-2', ust: { kim: 'zeynep', soz: 'I am good! What is this?' }, alt: { kim: 'ela', a: ['What is this? Is it old?', 'How old are you?', 'I am fine!'] },
        b: 'Çalıların yanında eski bir kutu var; Ela da merak ediyor: “What is this? Is it old?” (Bu ne? Eski mi?) “How old are you?” ise yaş sorar, kutuya sorulmaz.' },
      { sahne: 0, resim: 'hazine-3', ust: { kim: 'efe', soz: 'What is this?' }, alt: { kim: 'zeynep', a: ['This is a map!', 'This is a compass!', 'This is a star!'] },
        b: 'Zeynep kutudan çıkan kâğıdı açıyor: “This is a map!” (Bu bir harita!) Pusula ve yıldız değil, harita.' },
      { sahne: 0, resim: 'hazine-4', ust: { kim: 'zeynep', soz: 'What is this?' }, alt: { kim: 'ela', a: ['This is a compass!', 'This is a map!', 'This is a heart!'] },
        b: 'Ela’nın elindeki yuvarlak alet yönleri gösteriyor: “This is a compass!” (Bu bir pusula!) Harita Zeynep’in elinde; kalp de yok.' },
      { sahne: 1, resim: 'hazine-5', ust: { kim: 'efe', soz: 'Which way?' }, alt: { kim: 'zeynep', a: ['Go south!', 'Good morning!', 'I am hungry!'] },
        b: 'Haritadaki ok aşağıyı, yani güneyi gösteriyor. “Which way?” (Hangi yön?) diye sorana “Go south!” (Güneye git!) deriz.' },
      { sahne: 1, resim: 'hazine-6', ust: { kim: 'efe', soz: 'Is it north?' }, alt: { kim: 'ela', a: ['No, it is not. Go west!', 'Yes, it is. Go up!', 'Go down!'] },
        b: 'Ela pusulaya bakıp batıyı gösteriyor: “No, it is not. Go west!” (Hayır, değil. Batıya git!) Düz yolda yukarı ya da aşağı gidilmez.' },
      { sahne: 2, resim: 'hazine-7', ust: { kim: 'zeynep', soz: 'Which way? Left?' }, alt: { kim: 'efe', a: ['No! Turn right.', 'Yes! Turn left.', 'Go up!'] },
        b: 'Yol ikiye ayrılıyor; Efe sağdaki yolu gösteriyor: “No! Turn right.” (Hayır! Sağa dön.) Sola dönmüyorlar.' },
      { sahne: 3, resim: 'hazine-8', ust: { kim: 'ela', soz: 'Which way?' }, alt: { kim: 'zeynep', a: ['Go up!', 'Thank you!', 'Good night!'] },
        b: 'Zeynep tepedeki ağacı gösteriyor: “Go up!” (Yukarı çık!) “Thank you!” ve “Good night!” yön söylemez.' },
      { sahne: 3, resim: 'hazine-9', ust: { kim: 'efe', soz: 'Is it west?' }, alt: { kim: 'ela', a: ['No, it is not. Go east!', 'Go up!', 'Go down!'] },
        b: 'Ela pusulaya bakıp doğuyu gösteriyor: “No, it is not. Go east!” (Hayır, değil. Doğuya git!) Burada yukarı ya da aşağı gidilmez.' },
      { sahne: 4, resim: 'hazine-10', ust: { kim: 'zeynep', soz: 'Which way? Up?' }, alt: { kim: 'efe', a: ['No! Down.', 'Yes! Up.', 'Go east!'] },
        b: 'Ağaçtaki kovuk yukarıda ama sandık aşağıda, ağacın dibinde: “No! Down.” (Hayır! Aşağıda.)' },
      { sahne: 4, resim: 'hazine-11', ust: { kim: 'efe', soz: 'What is this?' }, alt: { kim: 'zeynep', a: ['This is a star! It is colourful!', 'This is a compass!', 'It is dirty!'] },
        b: 'Sandıktan rengârenk yıldızlar çıkıyor: “This is a star! It is colourful!” (Bu bir yıldız! Rengârenk!) Yıldızlar parlıyor, kirli değil.' },
      { sahne: 4, resim: 'hazine-12', ust: { kim: 'zeynep', soz: 'How do you feel, Ela?' }, alt: { kim: 'ela', a: ['I feel happy! Thank you, friends!', 'I feel sad!', 'Good night!'] },
        b: 'Hazineyi buldular, Ela çok mutlu: “I feel happy! Thank you, friends!” (Mutluyum! Teşekkürler, arkadaşlar!) Üzgün değil; “Good night!” gece söylenir.' }
    ]
  }
};
