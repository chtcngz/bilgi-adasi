// English, Ada 8: the trains of its etaps (app/english/istasyon-tren.js; see app/islands/english-5/tren.js for the fields).
// Progress: a question's first tries are saved against 'english-8/tren-<id>:<n>': only ever append to a train's list.
(window.englishTrenler ||= {})['english-8'] = {
  // Okul Treni (Okul Eşyaları etap 5): completes board, desk and notebook; the child builds one Whose question
  esyalar: { ad: 'Okul Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'hikaye/kule-2', en: 'The notebook is colourful.', tr: 'Defter rengârenk.', yanlis: ['black', 'ruler'] },
    { tip: 'diyalog', soru: 'Whose is this?', resim: 'soru/balonsuz/whose-ruler-ogretmen-efe', en: "This is Efe's ruler.", tr: 'Bu, Efe’nin cetveli.', yanlis: ['pencil', "Zeynep's"] },
    { tip: 'diyalog', soru: 'Is there a dog on the board?', resim: 'soru/balonsuz/what-is-on-the-board-zeynep-efe', en: 'No, there is a cat.', tr: 'Hayır, bir kedi var.', yanlis: ['dog', 'ruler'] },
    { tip: 'resim', resim: 'soru/balonsuz/whose-is-this-efe-zeynep', en: 'Whose notebook is this?', tr: 'Bu kimin defteri?', yanlis: ['ruler', 'eraser'] },
    { tip: 'diyalog', soru: 'Whose are these?', resim: 'tren/whose-are-these-pencils-ela', en: "They are Zeynep's pencils.", tr: 'Onlar Zeynep’in kurşun kalemleri.', yanlis: ['scissors', "Ela's"] },
    { tip: 'resim', resim: 'tren/scissors-on-the-desk-efe', en: 'The scissors are on the desk.', tr: 'Makas sıranın üstünde.', yanlis: ['board'] },
    { tip: 'diyalog', soru: 'Is the notebook on the chair?', resim: 'soru/balonsuz/where-are-the-scissors-zeynep-annesi', en: 'No, it is on the table.', tr: 'Hayır, masanın üstünde.', yanlis: ['chair'] },
    { tip: 'diyalog', soru: 'Is the board bigger than the desk?', resim: 'soru/balonsuz/what-is-on-the-board-zeynep-efe', en: 'Yes, the board is bigger.', tr: 'Evet, tahta daha büyük.', yanlis: ['smaller', 'no'] },
    { tip: 'diyalog', soru: 'What colour is the eraser?', resim: 'tren/what-colour-is-the-eraser-ela', en: 'The eraser is blue and white.', tr: 'Silgi mavi ve beyaz.', yanlis: ['pencil'] }
  ] },
  // Gezi Treni (Okulu Gezelim etap 5): completes classrooms, playground and friendly; the station's own pictures with new sentences
  gezelim: { ad: 'Gezi Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'diyalog', soru: 'Whose school is this?', resim: 'soru/balonsuz/is-this-your-school-dede-efe', en: "It is Efe's school.", tr: 'Efe’nin okulu.', yanlis: ["Zeynep's", 'house'] },
    { tip: 'resim', resim: 'hikaye/ogrenci-4', en: 'There are desks in the classroom.', tr: 'Sınıfta sıralar var.', yanlis: ['canteen'] },
    { tip: 'diyalog', soru: 'Is the teacher shorter?', resim: 'hikaye/ogrenci-2', en: 'No, the teacher is taller.', tr: 'Hayır, öğretmen daha uzun.', yanlis: ['shorter', 'yes'] },
    { tip: 'resim', resim: 'hikaye/ogrenci-8', en: 'The playground is colourful.', tr: 'Oyun alanı rengârenk.', yanlis: ['library', 'black'] },
    { tip: 'diyalog', soru: 'How many classrooms are there?', en: 'There are ten classrooms.', tr: 'On sınıf var.', yanlis: ['playgrounds', 'canteens'] },
    { tip: 'diyalog', soru: 'Is your teacher friendly?', resim: 'hikaye/ogrenci-3', en: 'Yes, our teacher is friendly.', tr: 'Evet, öğretmenimiz arkadaş canlısı.', yanlis: ['student', 'sad'] },
    { tip: 'resim', resim: 'hikaye/ogrenci-10', en: 'The students are in the canteen.', tr: 'Öğrenciler kantinde.', yanlis: ['playground'] },
    { tip: 'diyalog', soru: 'Where are they?', resim: 'hikaye/ogrenci-9', en: 'They are in the playground.', tr: 'Onlar oyun alanında.', yanlis: ['library', 'classroom'] },
    { tip: 'diyalog', soru: "Let's go to the library!", resim: 'soru/balonsuz/yes-lets-go-zeynep-efe', en: "No, let's go to the garden!", tr: 'Hayır, bahçeye gidelim!', yanlis: ['library'] }
  ] },
  // Sınıf Treni (Sınıfta etap 5): completes read, sit down and stand up, and Do not …! four times; the station's own pictures with new sentences
  sinifta: { ad: 'Sınıf Treni', selam: true, ekran: 'istasyon', sorular: [
    { tip: 'resim', resim: 'soru/balonsuz/write-your-name-ogretmen-zeynep', en: 'Zeynep is writing on the board.', tr: 'Zeynep tahtaya yazıyor.', yanlis: ['desk'] },
    { tip: 'diyalog', soru: 'Is Ela writing?', resim: 'soru/balonsuz/what-are-you-reading-efe-ela', en: 'No, she is reading.', tr: 'Hayır, o okuyor.', yanlis: ['writing', 'yes'] },
    { tip: 'diyalog', soru: 'I am reading your notebook!', en: 'Do not read my notebook!', tr: 'Defterimi okuma!', yanlis: ['ruler', 'listen'] },
    { tip: 'diyalog', soru: 'My sister is sleeping.', en: 'Do not clap your hands!', tr: 'Ellerini çırpma!', yanlis: ['eyes', 'notebook'] },
    { tip: 'diyalog', soru: 'Is this my chair?', resim: 'hikaye/ogretmencilik-2', en: 'No, stand up, please!', tr: 'Hayır, ayağa kalk lütfen!', yanlis: ['draw', 'yes'] },
    { tip: 'diyalog', soru: 'I like horses.', en: "Let's draw a horse!", tr: 'Hadi bir at çizelim!', yanlis: ['donkey', 'eraser'] },
    { tip: 'diyalog', soru: 'There is an egg on my chair!', en: 'Do not sit down, please!', tr: 'Oturma lütfen!', yanlis: ['read', 'write'] },
    { tip: 'diyalog', soru: 'There is a snake in the grass!', en: 'Do not touch the snake!', tr: 'Yılana dokunma!', yanlis: ['desk', 'book'] },
    { tip: 'diyalog', soru: 'Our teacher is reading a book.', resim: 'soru/balonsuz/what-are-the-students-doing-dede-efe', en: 'Sit down and listen, please!', tr: 'Otur ve dinle lütfen!', yanlis: ['board', 'pencil'], veya: ['Listen and sit down, please!'] }
  ] }
};
