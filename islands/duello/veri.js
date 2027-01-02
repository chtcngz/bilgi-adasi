/* Düello Adası ("Bil Bakalım Hangisi!") · the 15 Turkish decks (3 for each grade)
   This file does not touch the DOM: the game, the Ebeveyn Paneli and the Cloudflare Worker use the same data.

   A deck has up to 20 cards and 12 questions, and their ORDER matters: a match uses the first DURAKLAR[].kart cards and the
   first DURAKLAR[].soru questions (desteKes). So the first 12 cards must be told apart by the first 8 questions, the first 16
   by the first 10, all 20 by the 12; the check at the end of the file says when they are not.
   A question asks ONE thing, and its answer is true of the thing itself and of its picture. */

(function (global) {
  'use strict';

  // hedef: hands to win the match; parlar: the cards that do not fit the answer glow; the child turns every card down
  const DURAKLAR = [
    { id: 'dostluk', ad: '1. Dostluk Düellosu', kisa: 'Dostluk', simge: '🦉', zorluk: 'nazik', kart: 12, soru: 8, hedef: 1, parlar: true, not: 'Bilge nazikçe oynar' },
    { id: 'dedektif', ad: '2. Dedektif Düellosu', kisa: 'Dedektif', simge: '🔎', zorluk: 'akilli', kart: 16, soru: 10, hedef: 2, not: 'İki el alan kazanır' },
    { id: 'sampiyon', ad: '3. Şampiyonluk Düellosu', kisa: 'Şampiyonluk', simge: '🏁', zorluk: 'usta', kart: 20, soru: 12, hedef: 2, not: 'Adayı bitir, ödül kazan!' }
  ];

  // evet: the questions this card answers with "yes", by id; resim: the picture's name when it is not the card's id
  const kart = (id, ad, evet, resim = id) => ({ id, ad, gorsel: ['resim', resim], evet });

  const ADALAR = [
    /* ===================== OKUL ÖNCESİ ===================== */
    {
      id: 'oo-deniz',
      sinif: 'Okul öncesi',
      sira: 0,
      ad: 'Kıyı ve Deniz Dostları',
      kisa: 'Deniz Dostları',
      simge: '🐬',
      haritaResim: 'assets/images/liman/koyler/koy-elif-ba.webp',
      tahtaBaslik: 'Deniz ve Kıyı Tahtası',
      nazikBilge: true,
      kartlar: [
        kart('yunus', 'Yunus', 'su buyuk sut'),
        kart('ahtapot', 'Ahtapot', 'su'),
        kart('yengec', 'Yengeç', 'su kabuk turuncu'),
        kart('kaplumbaga', 'Kaplumbağa', 'su bacak4 kabuk yesil'),
        kart('balik', 'Palyaço Balığı', 'su turuncu balik'),
        kart('papagan', 'Papağan', 'ucar kanat turuncu kus'),
        kart('baykus', 'Baykuş', 'ucar kanat kus'),
        kart('ari', 'Arı', 'ucar kanat'),
        kart('penguen', 'Penguen', 'su kanat kus'),
        kart('tilki', 'Tilki', 'bacak4 turuncu sut'),
        kart('kurbaga', 'Kurbağa', 'su bacak4 yesil'),
        kart('fil', 'Fil', 'bacak4 buyuk sut'),
        kart('ordek', 'Ördek', 'su ucar kanat kus evcil'),
        kart('kopekBaligi', 'Köpek Balığı', 'su buyuk balik'),
        kart('timsah', 'Timsah', 'su bacak4 buyuk yesil'),
        kart('kedi', 'Kedi', 'bacak4 turuncu sut evcil'),
        kart('at', 'At', 'bacak4 buyuk sut evcil'),
        kart('muhabbetKusu', 'Muhabbet Kuşu', 'ucar kanat kus evcil'),
        kart('tavuk', 'Tavuk', 'turuncu kanat kus evcil'),
        kart('maymun', 'Maymun', 'sut')
      ],
      sorular: [
        { id: 'su', ikonSvg: 'su', soru: 'Suda yüzer mi?', bilgeSoru: 'Senin hayvanın suda yüzer mi?', evet: 'Evet, suda yüzer!', hayir: 'Hayır, suda yüzmez!' },
        { id: 'ucar', ikonSvg: 'ucar', soru: 'Havada uçar mı?', bilgeSoru: 'Senin hayvanın uçabilir mi?', evet: 'Evet, uçabilir!', hayir: 'Hayır, uçamaz!' },
        { id: 'bacak4', ikonSvg: 'bacak4', soru: 'Dört bacağı var mı?', bilgeSoru: 'Senin hayvanının dört bacağı var mı?', evet: 'Evet, dört bacağı var!', hayir: 'Hayır, dört bacağı yok!' },
        { id: 'turuncu', ikonSvg: 'kirmizi', soru: 'Rengi kırmızı ya da turuncu mu?', bilgeSoru: 'Senin seçtiğinin rengi kırmızı ya da turuncu mu?', evet: 'Evet, kırmızı ya da turuncu!', hayir: 'Hayır, kırmızı ya da turuncu değil!' },
        { id: 'kabuk', ikonSvg: 'kabuk', soru: 'Sert kabuğu var mı?', bilgeSoru: 'Senin hayvanının sert kabuğu var mı?', evet: 'Evet, sert kabuğu var!', hayir: 'Hayır, kabuğu yok!' },
        { id: 'kanat', ikonSvg: 'kanat', soru: 'Kanatları var mı?', ipucu: 'Uçamasa da kanadı olabilir', bilgeSoru: 'Senin hayvanının kanatları var mı?', evet: 'Evet, kanatları var!', hayir: 'Hayır, kanadı yok!' },
        { id: 'buyuk', ikonSvg: 'buyuk', soru: 'Büyük bir hayvan mı?', ipucu: 'İnsandan büyük olanlar', bilgeSoru: 'Senin hayvanın büyük mü?', evet: 'Evet, büyük!', hayir: 'Hayır, küçük ya da orta boylu!' },
        { id: 'kus', ikon: '🐦', soru: 'Bir kuş mu?', ipucu: 'Tüyü ve gagası olanlar', bilgeSoru: 'Senin hayvanın bir kuş mu?', evet: 'Evet, bir kuş!', hayir: 'Hayır, kuş değil!' },
        { id: 'balik', ikon: '🐟', soru: 'Bir balık mı?', ipucu: 'Yunus balık değildir', bilgeSoru: 'Senin hayvanın bir balık mı?', evet: 'Evet, bir balık!', hayir: 'Hayır, balık değil!' },
        { id: 'evcil', ikon: '🏡', soru: 'İnsanlarla birlikte yaşar mı?', ipucu: 'Evde ya da çiftlikte bakılanlar', bilgeSoru: 'Senin hayvanın insanlarla birlikte yaşar mı?', evet: 'Evet, insanlarla yaşar!', hayir: 'Hayır, doğada yaşar!' },
        { id: 'yesil', ikon: '🟢', soru: 'Rengi yeşil mi?', bilgeSoru: 'Senin hayvanın yeşil renkli mi?', evet: 'Evet, yeşil!', hayir: 'Hayır, yeşil değil!' },
        { id: 'sut', ikon: '🍼', soru: 'Yavrusunu sütle besler mi?', ipucu: 'Yunus da yavrusunu sütle besler', bilgeSoru: 'Senin hayvanın yavrusunu sütle besler mi?', evet: 'Evet, sütle besler!', hayir: 'Hayır, sütle beslemez!' }
      ]
    },
    {
      id: 'oo-orman',
      sinif: 'Okul öncesi',
      sira: 1,
      ad: 'Orman ve Çiftlik Dostları',
      kisa: 'Orman Dostları',
      simge: '🦊',
      haritaResim: 'assets/images/genel-kultur/mevsimler/harita-mevsimler.webp',
      tahtaBaslik: 'Orman ve Çiftlik Tahtası',
      nazikBilge: true,
      kartlar: [
        kart('aslan', 'Aslan', 'bacak4 buyuk sari yele'),
        kart('fil', 'Fil', 'bacak4 buyuk ot'),
        kart('timsah', 'Timsah', 'su bacak4 buyuk yesil'),
        kart('kurbaga', 'Kurbağa', 'su bacak4 yesil'),
        kart('kaplumbaga', 'Kaplumbağa', 'su bacak4 yesil ot'),
        kart('tilki', 'Tilki', 'bacak4 sari'),
        kart('tavsan', 'Tavşan', 'bacak4 ot'),
        kart('kedi', 'Kedi', 'bacak4 evcil sari'),
        kart('papaganYesil', 'Yeşil Papağan', 'ucar yesil kus kanat'),
        kart('ordek', 'Ördek', 'su ucar sari kus evcil kanat'),
        kart('baykus', 'Baykuş', 'ucar kus kanat'),
        kart('ari', 'Arı', 'ucar sari kanat'),
        kart('inek', 'İnek', 'bacak4 buyuk ot evcil benek'),
        kart('koyun', 'Koyun', 'bacak4 ot evcil'),
        kart('ayi', 'Ayı', 'bacak4 buyuk'),
        kart('tavuk', 'Tavuk', 'sari kus evcil kanat'),
        kart('maymun', 'Maymun', ''),
        kart('at', 'At', 'bacak4 buyuk ot evcil yele'),
        kart('yilan', 'Yılan', 'yesil'),
        kart('zurafa', 'Zürafa', 'bacak4 buyuk sari ot benek')
      ],
      sorular: [
        { id: 'su', ikonSvg: 'su', soru: 'Suda yüzer mi?', bilgeSoru: 'Senin hayvanın suda yüzer mi?', evet: 'Evet, suda yüzer!', hayir: 'Hayır, suda yüzmez!' },
        { id: 'ucar', ikonSvg: 'ucar', soru: 'Havada uçar mı?', bilgeSoru: 'Senin hayvanın uçabilir mi?', evet: 'Evet, uçabilir!', hayir: 'Hayır, uçamaz!' },
        { id: 'bacak4', ikonSvg: 'bacak4', soru: 'Dört bacağı var mı?', bilgeSoru: 'Senin hayvanının dört bacağı var mı?', evet: 'Evet, dört bacağı var!', hayir: 'Hayır, dört bacağı yok!' },
        { id: 'buyuk', ikonSvg: 'buyuk', soru: 'Büyük bir hayvan mı?', ipucu: 'İnsandan büyük olanlar', bilgeSoru: 'Senin hayvanın büyük mü?', evet: 'Evet, büyük!', hayir: 'Hayır, küçük ya da orta boylu!' },
        { id: 'yesil', ikon: '🟢', soru: 'Rengi yeşil mi?', bilgeSoru: 'Senin hayvanın yeşil renkli mi?', evet: 'Evet, yeşil!', hayir: 'Hayır, yeşil değil!' },
        { id: 'sari', ikon: '🟡', soru: 'Rengi sarı ya da turuncu mu?', bilgeSoru: 'Senin seçtiğinin rengi sarı ya da turuncu mu?', evet: 'Evet, sarı ya da turuncu!', hayir: 'Hayır, sarı ya da turuncu değil!' },
        { id: 'ot', ikon: '🌱', soru: 'Ot yer mi?', bilgeSoru: 'Senin hayvanın ot yer mi?', evet: 'Evet, ot yer!', hayir: 'Hayır, ot yemez!' },
        { id: 'evcil', ikon: '🏡', soru: 'İnsanlarla birlikte yaşar mı?', ipucu: 'Evde ya da çiftlikte bakılanlar', bilgeSoru: 'Senin hayvanın insanlarla birlikte yaşar mı?', evet: 'Evet, insanlarla yaşar!', hayir: 'Hayır, doğada yaşar!' },
        { id: 'kus', ikon: '🐦', soru: 'Bir kuş mu?', ipucu: 'Tüyü ve gagası olanlar', bilgeSoru: 'Senin hayvanın bir kuş mu?', evet: 'Evet, bir kuş!', hayir: 'Hayır, kuş değil!' },
        { id: 'kanat', ikonSvg: 'kanat', soru: 'Kanatları var mı?', ipucu: 'Uçamasa da kanadı olabilir', bilgeSoru: 'Senin hayvanının kanatları var mı?', evet: 'Evet, kanatları var!', hayir: 'Hayır, kanadı yok!' },
        { id: 'yele', ikon: '🐴', soru: 'Yelesi var mı?', ipucu: 'Boynundaki uzun kıllar', bilgeSoru: 'Senin hayvanının yelesi var mı?', evet: 'Evet, yelesi var!', hayir: 'Hayır, yelesi yok!' },
        { id: 'benek', ikon: '⚫', soru: 'Üstünde benekler var mı?', ipucu: 'Koyu lekeler', bilgeSoru: 'Senin hayvanının üstünde benekler var mı?', evet: 'Evet, benekleri var!', hayir: 'Hayır, beneği yok!' }
      ]
    },
    {
      id: 'oo-renk',
      sinif: 'Okul öncesi',
      sira: 2,
      ad: 'Meyveler ve Renkli Dünya',
      kisa: 'Meyve & Renk',
      simge: '🍎',
      haritaResim: 'assets/images/liman/adalar/fen-besin.webp',
      tahtaBaslik: 'Meyveler ve Renkler Tahtası',
      nazikBilge: true,
      kartlar: [
        kart('elma', 'Elma', 'yenir kirmizi yuvarlak agacta'),
        kart('cilek', 'Çilek', 'yenir kirmizi'),
        kart('muz', 'Muz', 'yenir sari agacta uzun'),
        kart('portakal', 'Portakal', 'yenir sari yuvarlak agacta'),
        kart('karpuz', 'Karpuz', 'yenir yesil yuvarlak'),
        kart('uzum', 'Üzüm', 'yenir yuvarlak mor'),
        kart('gunes', 'Güneş', 'sari yuvarlak gokyuzu buyuk'),
        kart('yildiz', 'Yıldız', 'sari gokyuzu buyuk'),
        kart('top', 'Mavi Top', 'yuvarlak oyun'),
        kart('balon', 'Kırmızı Balon', 'kirmizi yuvarlak oyun'),
        kart('agac', 'Ağaç', 'yesil buyuk'),
        kart('cicek', 'Çiçek', 'renkli'),
        kart('limon', 'Limon', 'yenir sari agacta'),
        kart('domates', 'Domates', 'yenir kirmizi yuvarlak'),
        kart('havuc', 'Havuç', 'yenir sari uzun'),
        kart('armut', 'Armut', 'yenir yesil agacta'),
        kart('incir', 'İncir', 'yenir agacta mor'),
        kart('salatalik', 'Salatalık', 'yenir yesil uzun'),
        kart('bulut', 'Bulut', 'gokyuzu buyuk'),
        kart('gokkusagi', 'Gökkuşağı', 'gokyuzu buyuk renkli')
      ],
      sorular: [
        { id: 'yenir', ikon: '🍽️', soru: 'Yiyebilir miyiz?', bilgeSoru: 'Senin seçtiğini yiyebilir miyiz?', evet: 'Evet, yenebilir!', hayir: 'Hayır, yenmez!' },
        { id: 'kirmizi', ikon: '🔴', soru: 'Rengi kırmızı mı?', bilgeSoru: 'Senin seçtiğinin rengi kırmızı mı?', evet: 'Evet, kırmızı!', hayir: 'Hayır, kırmızı değil!' },
        { id: 'sari', ikon: '🟡', soru: 'Rengi sarı ya da turuncu mu?', bilgeSoru: 'Senin seçtiğinin rengi sarı ya da turuncu mu?', evet: 'Evet, sarı ya da turuncu!', hayir: 'Hayır, sarı ya da turuncu değil!' },
        { id: 'yesil', ikon: '🟢', soru: 'Rengi yeşil mi?', bilgeSoru: 'Senin seçtiğinin rengi yeşil mi?', evet: 'Evet, yeşil!', hayir: 'Hayır, yeşil değil!' },
        { id: 'yuvarlak', ikon: '⭕', soru: 'Yuvarlak mı?', bilgeSoru: 'Şekli yuvarlak mı?', evet: 'Evet, yuvarlak!', hayir: 'Hayır, yuvarlak değil!' },
        { id: 'gokyuzu', ikonSvg: 'ucar', soru: 'Gökyüzünde mi görürüz?', bilgeSoru: 'Onu gökyüzünde mi görürüz?', evet: 'Evet, gökyüzünde!', hayir: 'Hayır, gökyüzünde değil!' },
        { id: 'buyuk', ikonSvg: 'buyuk', soru: 'Senden büyük mü?', bilgeSoru: 'Senin seçtiğin insandan büyük mü?', evet: 'Evet, insandan büyük!', hayir: 'Hayır, insandan küçük!' },
        { id: 'oyun', ikon: '🧸', soru: 'Onunla oynar mıyız?', bilgeSoru: 'Senin seçtiğinle oynar mıyız?', evet: 'Evet, onunla oynarız!', hayir: 'Hayır, oyuncak değil!' },
        { id: 'agacta', ikon: '🌳', soru: 'Ağaçta mı yetişir?', bilgeSoru: 'Senin seçtiğin ağaçta mı yetişir?', evet: 'Evet, ağaçta yetişir!', hayir: 'Hayır, ağaçta yetişmez!' },
        { id: 'uzun', ikon: '📏', soru: 'İnce ve uzun mu?', bilgeSoru: 'Şekli ince ve uzun mu?', evet: 'Evet, ince ve uzun!', hayir: 'Hayır, ince uzun değil!' },
        { id: 'mor', ikon: '🟣', soru: 'Rengi mor mu?', bilgeSoru: 'Senin seçtiğinin rengi mor mu?', evet: 'Evet, mor!', hayir: 'Hayır, mor değil!' },
        { id: 'renkli', ikon: '🌈', soru: 'Bir sürü rengi var mı?', ipucu: 'Üç ya da daha çok rengi olanlar', bilgeSoru: 'Senin seçtiğinin bir sürü rengi var mı?', evet: 'Evet, rengârenk!', hayir: 'Hayır, öyle değil!' }
      ]
    },
    /* ===================== 1. SINIF ===================== */
    {
      id: 's1-hayvan',
      sinif: '1. sınıf',
      sira: 0,
      ad: 'Hayvanlar Dünyası',
      kisa: 'Hayvanlar',
      simge: '🦁',
      haritaResim: 'assets/images/genel-kultur/mevsimler/harita-mevsimler.webp',
      tahtaBaslik: 'Hayvanlar Tahtası',
      nazikBilge: true,
      kartlar: [
        kart('aslan', 'Aslan', 'bacak4 buyuk sari sut yele'),
        kart('fil', 'Fil', 'bacak4 buyuk sut'),
        kart('timsah', 'Timsah', 'yuzer bacak4 buyuk yesil yumurta'),
        kart('kurbaga', 'Kurbağa', 'yuzer bacak4 yesil yumurta'),
        kart('tilki', 'Tilki', 'bacak4 sari sut'),
        kart('tavsan', 'Tavşan', 'bacak4 sut'),
        kart('yunus', 'Yunus', 'yuzer buyuk sut'),
        kart('balik', 'Balık', 'yuzer sari yumurta'),
        kart('penguen', 'Penguen', 'yuzer kanat yumurta'),
        kart('papaganYesil', 'Yeşil Papağan', 'ucar kanat yesil yumurta'),
        kart('ordek', 'Ördek', 'yuzer ucar kanat sari yumurta evcil'),
        kart('baykus', 'Baykuş', 'ucar kanat yumurta'),
        kart('inek', 'İnek', 'bacak4 buyuk evcil sut benek'),
        kart('koyun', 'Koyun', 'bacak4 evcil sut'),
        kart('kopek', 'Köpek', 'bacak4 sari evcil sut'),
        kart('ari', 'Arı', 'ucar kanat sari yumurta'),
        kart('at', 'At', 'bacak4 buyuk evcil sut yele'),
        kart('maymun', 'Maymun', 'sut'),
        kart('tavuk', 'Tavuk', 'sari kanat yumurta evcil'),
        kart('zurafa', 'Zürafa', 'bacak4 buyuk sari sut benek')
      ],
      sorular: [
        { id: 'yuzer', ikonSvg: 'su', soru: 'Suda yüzebilir mi?', ipucu: 'Yaşamının çoğunu suda geçirenler', bilgeSoru: 'Senin hayvanın suda yüzebilir mi?', evet: 'Evet, yüzebilir!', hayir: 'Hayır, yüzemez!' },
        { id: 'ucar', ikonSvg: 'ucar', soru: 'Havada uçar mı?', bilgeSoru: 'Senin hayvanın uçabilir mi?', evet: 'Evet, uçabilir!', hayir: 'Hayır, uçamaz!' },
        { id: 'bacak4', ikonSvg: 'bacak4', soru: 'Dört bacağı var mı?', bilgeSoru: 'Senin hayvanının dört bacağı var mı?', evet: 'Evet, dört bacağı var!', hayir: 'Hayır, dört bacağı yok!' },
        { id: 'kanat', ikonSvg: 'kanat', soru: 'Kanatları var mı?', ipucu: 'Uçamasa da kanadı olabilir', bilgeSoru: 'Senin hayvanının kanatları var mı?', evet: 'Evet, kanatları var!', hayir: 'Hayır, kanadı yok!' },
        { id: 'buyuk', ikonSvg: 'buyuk', soru: 'Büyük bir hayvan mı?', ipucu: 'İnsandan büyük olanlar', bilgeSoru: 'Senin hayvanın büyük mü?', evet: 'Evet, büyük!', hayir: 'Hayır, küçük ya da orta boylu!' },
        { id: 'yesil', ikon: '🟢', soru: 'Rengi yeşil mi?', bilgeSoru: 'Senin hayvanın yeşil renkli mi?', evet: 'Evet, yeşil!', hayir: 'Hayır, yeşil değil!' },
        { id: 'sari', ikon: '🟡', soru: 'Rengi sarı ya da turuncu mu?', bilgeSoru: 'Senin seçtiğinin rengi sarı ya da turuncu mu?', evet: 'Evet, sarı ya da turuncu!', hayir: 'Hayır, sarı ya da turuncu değil!' },
        { id: 'yumurta', ikon: '🥚', soru: 'Yumurtlar mı?', ipucu: 'Kuşlar, balıklar ve kurbağalar yumurtlar', bilgeSoru: 'Senin hayvanın yumurtlar mı?', evet: 'Evet, yumurtlar!', hayir: 'Hayır, yumurtlamaz!' },
        { id: 'evcil', ikon: '🏡', soru: 'İnsanlarla birlikte yaşar mı?', ipucu: 'Evde ya da çiftlikte bakılanlar', bilgeSoru: 'Senin hayvanın insanlarla birlikte yaşar mı?', evet: 'Evet, insanlarla yaşar!', hayir: 'Hayır, doğada yaşar!' },
        { id: 'sut', ikon: '🍼', soru: 'Yavrusunu sütle besler mi?', ipucu: 'Yunus da yavrusunu sütle besler', bilgeSoru: 'Senin hayvanın yavrusunu sütle besler mi?', evet: 'Evet, sütle besler!', hayir: 'Hayır, sütle beslemez!' },
        { id: 'yele', ikon: '🐴', soru: 'Yelesi var mı?', ipucu: 'Boynundaki uzun kıllar', bilgeSoru: 'Senin hayvanının yelesi var mı?', evet: 'Evet, yelesi var!', hayir: 'Hayır, yelesi yok!' },
        { id: 'benek', ikon: '⚫', soru: 'Üstünde benekler var mı?', ipucu: 'Koyu lekeler', bilgeSoru: 'Senin hayvanının üstünde benekler var mı?', evet: 'Evet, benekleri var!', hayir: 'Hayır, beneği yok!' }
      ]
    },
    {
      id: 's1-sayi',
      sinif: '1. sınıf',
      sira: 1,
      ad: 'Sayı Dedektifi (1–20)',
      kisa: 'Sayı Dedektifi',
      simge: '🔢',
      haritaResim: 'assets/images/liman/adalar/mat-sayilar.webp',
      tahtaBaslik: '1–20 Gizli Sayı Tahtası',
      etiketGizle: true,
      sayilar: [3, 4, 5, 7, 8, 10, 11, 12, 14, 15, 18, 20, 2, 6, 9, 16, 1, 13, 17, 19],
      sorular: [
        { id: 'cift', ikon: '⚖️', soru: 'Çift sayı mı?', ipucu: 'Sonu 0, 2, 4, 6, 8 olanlar', bilgeSoru: 'Senin sayın çift sayı mı?', evet: 'Evet, çift sayı!', hayir: 'Hayır, tek sayı!', kural: n => n % 2 === 0 },
        { id: 'ikiBasamak', ikon: '🔟', soru: 'İki basamaklı mı?', ipucu: 'İki rakamla yazılanlar', bilgeSoru: 'Senin sayın iki basamaklı mı?', evet: 'Evet, iki basamaklı!', hayir: 'Hayır, tek basamaklı!', kural: n => n > 9 },
        { id: 'buyuk15', ikon: '🔼', soru: '15’ten büyük mü?', bilgeSoru: 'Senin sayın 15’ten büyük mü?', evet: 'Evet, 15’ten büyük!', hayir: 'Hayır, 15 ya da daha küçük!', kural: n => n > 15 },
        { id: 'kucuk5', ikon: '🔽', soru: '5’ten küçük mü?', bilgeSoru: 'Senin sayın 5’ten küçük mü?', evet: 'Evet, 5’ten küçük!', hayir: 'Hayır, 5 ya da daha büyük!', kural: n => n < 5 },
        { id: 'kat5', ikon: '5️⃣', soru: 'Beşer sayarken gelir mi?', ipucu: '5, 10, 15, 20, 25…', bilgeSoru: 'Beşer sayarken senin sayın gelir mi?', evet: 'Evet, 5’in katı!', hayir: 'Hayır, gelmez!', kural: n => n % 5 === 0 },
        { id: 'kat3', ikon: '3️⃣', soru: 'Üçer sayarken gelir mi?', ipucu: '3, 6, 9, 12, 15…', bilgeSoru: 'Üçer sayarken senin sayın gelir mi?', evet: 'Evet, 3’ün katı!', hayir: 'Hayır, gelmez!', kural: n => n % 3 === 0 },
        { id: 'kat4', ikon: '4️⃣', soru: 'Dörder sayarken gelir mi?', ipucu: '4, 8, 12, 16, 20…', bilgeSoru: 'Dörder sayarken senin sayın gelir mi?', evet: 'Evet, 4’ün katı!', hayir: 'Hayır, gelmez!', kural: n => n % 4 === 0 },
        { id: 'son1', ikon: '🎯', soru: 'Birler basamağı 1 mi?', bilgeSoru: 'Senin sayının birler basamağı 1 mi?', evet: 'Evet, birler basamağı 1!', hayir: 'Hayır, birler basamağı 1 değil!', kural: n => n % 10 === 1 },
        { id: 'ara', ikon: '↔️', soru: '5 ile 13 arasında mı?', ipucu: '5’ten büyük, 13’ten küçük olanlar', bilgeSoru: 'Senin sayın 5 ile 13 arasında mı?', evet: 'Evet, arada!', hayir: 'Hayır, arada değil!', kural: n => n > 5 && n < 13 },
        { id: 'son7', ikon: '🎯', soru: 'Birler basamağı 7 mi?', bilgeSoru: 'Senin sayının birler basamağı 7 mi?', evet: 'Evet, birler basamağı 7!', hayir: 'Hayır, birler basamağı 7 değil!', kural: n => n % 10 === 7 },
        { id: 'son3', ikon: '🎯', soru: 'Birler basamağı 3 mü?', bilgeSoru: 'Senin sayının birler basamağı 3 mü?', evet: 'Evet, birler basamağı 3!', hayir: 'Hayır, birler basamağı 3 değil!', kural: n => n % 10 === 3 },
        { id: 'son8', ikon: '🎯', soru: 'Birler basamağı 8 mi?', bilgeSoru: 'Senin sayının birler basamağı 8 mi?', evet: 'Evet, birler basamağı 8!', hayir: 'Hayır, birler basamağı 8 değil!', kural: n => n % 10 === 8 }
      ]
    },
    {
      id: 's1-esya',
      sinif: '1. sınıf',
      sira: 2,
      ad: 'Doğa ve Günlük Eşyalar',
      kisa: 'Doğa ve Eşya',
      simge: '🎒',
      haritaResim: 'assets/images/liman/adalar/ada-sosyal-1.webp',
      tahtaBaslik: 'Doğa ve Eşyalar Tahtası',
      kartlar: [
        kart('gunes', 'Güneş', 'dogal yuvarlak'),
        kart('su', 'Su', 'dogal mutfak yenir sivi'),
        kart('agac', 'Ağaç', 'dogal'),
        kart('elma', 'Elma', 'dogal mutfak yenir yuvarlak'),
        kart('sut', 'Süt', 'mutfak yenir sivi'),
        kart('bardak', 'Bardak', 'mutfak icine'),
        kart('kasik', 'Kaşık', 'mutfak'),
        kart('havlu', 'Havlu', 'kumas'),
        kart('top', 'Top', 'yuvarlak oyun'),
        kart('kitap', 'Kitap', 'okul'),
        kart('saat', 'Saat', 'yuvarlak metal'),
        kart('semsiye', 'Şemsiye', 'sokak kumas'),
        kart('canta', 'Sırt Çantası', 'okul icine sokak kumas'),
        kart('sandalye', 'Sandalye', 'tahta'),
        kart('ekmek', 'Ekmek', 'mutfak yenir'),
        kart('anahtar', 'Anahtar', 'sokak metal'),
        kart('kalem', 'Kalem', 'okul tahta'),
        kart('makas', 'Makas', 'okul metal'),
        kart('kova', 'Tahta Kova', 'icine tahta'),
        kart('muz', 'Muz', 'dogal mutfak yenir')
      ],
      sorular: [
        { id: 'dogal', ikon: '🌿', soru: 'Doğada kendiliğinden bulunur mu?', ipucu: 'İnsanların yapmadığı şeyler', bilgeSoru: 'Doğada bulunan bir şey mi?', evet: 'Evet, doğal!', hayir: 'Hayır, insan yapımı!' },
        { id: 'mutfak', ikon: '🍽️', soru: 'Mutfakta mı bulunur?', bilgeSoru: 'Senin seçtiğin mutfakta mı bulunur?', evet: 'Evet, mutfakta bulunur!', hayir: 'Hayır, mutfakta bulunmaz!' },
        { id: 'yenir', ikon: '😋', soru: 'Yer ya da içer miyiz?', bilgeSoru: 'Senin seçtiğini yer ya da içer miyiz?', evet: 'Evet!', hayir: 'Hayır!' },
        { id: 'yuvarlak', ikon: '⭕', soru: 'Yuvarlak bir şekli var mı?', bilgeSoru: 'Yuvarlak şekilli mi?', evet: 'Evet, yuvarlak!', hayir: 'Hayır, değil!' },
        { id: 'okul', ikon: '🏫', soru: 'Derste kullanır mıyız?', bilgeSoru: 'Senin seçtiğini derste kullanır mıyız?', evet: 'Evet, derste kullanırız!', hayir: 'Hayır, derste kullanmayız!' },
        { id: 'icine', ikon: '📦', soru: 'İçine bir şey koyar mıyız?', bilgeSoru: 'Senin seçtiğinin içine bir şey koyar mıyız?', evet: 'Evet, içine koyarız!', hayir: 'Hayır, koymayız!' },
        { id: 'oyun', ikon: '🧸', soru: 'Onunla oynar mıyız?', bilgeSoru: 'Senin seçtiğinle oynar mıyız?', evet: 'Evet, onunla oynarız!', hayir: 'Hayır, oyuncak değil!' },
        { id: 'sokak', ikon: '🚪', soru: 'Sokağa çıkarken yanımıza alır mıyız?', bilgeSoru: 'Sokağa çıkarken onu yanımıza alır mıyız?', evet: 'Evet, yanımıza alırız!', hayir: 'Hayır, almayız!' },
        { id: 'kumas', ikon: '🧵', soru: 'Kumaştan mı yapılmış?', bilgeSoru: 'Senin seçtiğin kumaştan mı yapılmış?', evet: 'Evet, kumaştan!', hayir: 'Hayır, kumaştan değil!' },
        { id: 'sivi', ikonSvg: 'sivi', soru: 'Sıvı mı?', ipucu: 'Döküldüğünde akanlar', bilgeSoru: 'Sıvı hâlde mi?', evet: 'Evet, sıvı!', hayir: 'Hayır, sıvı değil!' },
        { id: 'tahta', ikon: '🪵', soru: 'Tahtadan mı yapılmış?', bilgeSoru: 'Senin seçtiğin tahtadan mı yapılmış?', evet: 'Evet, tahtadan!', hayir: 'Hayır, tahtadan değil!' },
        { id: 'metal', ikon: '🔩', soru: 'Metalden mi yapılmış?', ipucu: 'Demir gibi sert ve parlak', bilgeSoru: 'Senin seçtiğin metalden mi yapılmış?', evet: 'Evet, metalden!', hayir: 'Hayır, metalden değil!' }
      ]
    },
    /* ===================== 2. SINIF ===================== */
    {
      id: 's2-ritmik',
      sinif: '2. sınıf',
      sira: 0,
      ad: 'Ritmik Sayılar Adası',
      kisa: 'Ritmik Sayılar',
      simge: '✖️',
      haritaResim: 'assets/images/liman/koyler/koy-carpim.webp',
      tahtaBaslik: 'Ritmik Sayılar Tahtası',
      etiketGizle: true,
      sayilar: [6, 8, 10, 12, 15, 16, 18, 20, 24, 25, 30, 35, 9, 14, 21, 40, 28, 32, 36, 45],
      sorular: [
        { id: 'cift', ikon: '⚖️', soru: 'Çift sayı mı?', ipucu: 'Sonu 0, 2, 4, 6, 8 olanlar', bilgeSoru: 'Senin sayın çift sayı mı?', evet: 'Evet, çift sayı!', hayir: 'Hayır, tek sayı!', kural: n => n % 2 === 0 },
        { id: 'kat3', ikon: '3️⃣', soru: 'Üçer sayarken gelir mi?', ipucu: '3, 6, 9, 12, 15…', bilgeSoru: 'Üçer sayarken senin sayın gelir mi?', evet: 'Evet, 3’ün katı!', hayir: 'Hayır, gelmez!', kural: n => n % 3 === 0 },
        { id: 'kat4', ikon: '4️⃣', soru: 'Dörder sayarken gelir mi?', ipucu: '4, 8, 12, 16, 20…', bilgeSoru: 'Dörder sayarken senin sayın gelir mi?', evet: 'Evet, 4’ün katı!', hayir: 'Hayır, gelmez!', kural: n => n % 4 === 0 },
        { id: 'kat5', ikon: '5️⃣', soru: 'Beşer sayarken gelir mi?', ipucu: '5, 10, 15, 20, 25…', bilgeSoru: 'Beşer sayarken senin sayın gelir mi?', evet: 'Evet, 5’in katı!', hayir: 'Hayır, gelmez!', kural: n => n % 5 === 0 },
        { id: 'kat10', ikon: '🔟', soru: 'Onar sayarken gelir mi?', ipucu: '10, 20, 30, 40, 50…', bilgeSoru: 'Onar sayarken senin sayın gelir mi?', evet: 'Evet, 10’un katı!', hayir: 'Hayır, gelmez!', kural: n => n % 10 === 0 },
        { id: 'kucuk20', ikon: '🔽', soru: '20’den küçük mü?', bilgeSoru: 'Senin sayın 20’den küçük mü?', evet: 'Evet, 20’den küçük!', hayir: 'Hayır, 20 ya da daha büyük!', kural: n => n < 20 },
        { id: 'onluk1', ikon: '🔢', soru: 'Onlar basamağı 1 mi?', bilgeSoru: 'Senin sayının onlar basamağı 1 mi?', evet: 'Evet, onlar basamağı 1!', hayir: 'Hayır, onlar basamağı 1 değil!', kural: n => Math.floor(n / 10) === 1 },
        { id: 'onluk2', ikon: '🔢', soru: 'Onlar basamağı 2 mi?', bilgeSoru: 'Senin sayının onlar basamağı 2 mi?', evet: 'Evet, onlar basamağı 2!', hayir: 'Hayır, onlar basamağı 2 değil!', kural: n => Math.floor(n / 10) === 2 },
        { id: 'buyuk30', ikon: '🔼', soru: '30’dan büyük mü?', bilgeSoru: 'Senin sayın 30’dan büyük mü?', evet: 'Evet, 30’dan büyük!', hayir: 'Hayır, 30 ya da daha küçük!', kural: n => n > 30 },
        { id: 'kucuk10', ikon: '🔽', soru: '10’dan küçük mü?', bilgeSoru: 'Senin sayın 10’dan küçük mü?', evet: 'Evet, 10’dan küçük!', hayir: 'Hayır, 10 ya da daha büyük!', kural: n => n < 10 },
        { id: 'onluk3', ikon: '🔢', soru: 'Onlar basamağı 3 mü?', bilgeSoru: 'Senin sayının onlar basamağı 3 mü?', evet: 'Evet, onlar basamağı 3!', hayir: 'Hayır, onlar basamağı 3 değil!', kural: n => Math.floor(n / 10) === 3 },
        { id: 'son6', ikon: '🎯', soru: 'Birler basamağı 6 mı?', bilgeSoru: 'Senin sayının birler basamağı 6 mı?', evet: 'Evet, birler basamağı 6!', hayir: 'Hayır, birler basamağı 6 değil!', kural: n => n % 10 === 6 }
      ]
    },
    {
      id: 's2-doga',
      sinif: '2. sınıf',
      sira: 1,
      ad: 'Canlılar ve Doğa Adası',
      kisa: 'Canlılar ve Doğa',
      simge: '🌱',
      haritaResim: 'assets/images/liman/adalar/fen-besin.webp',
      tahtaBaslik: 'Canlı ve Cansız Doğa Tahtası',
      kartlar: [
        kart('agac', 'Ağaç', 'canli bitki yesil'),
        kart('cicek', 'Çiçek', 'canli bitki'),
        kart('ari', 'Arı', 'canli ucar'),
        kart('baykus', 'Baykuş', 'canli ucar kus'),
        kart('kurbaga', 'Kurbağa', 'canli su yesil'),
        kart('kaplumbaga', 'Kaplumbağa', 'canli su yesil ot kabuk'),
        kart('yunus', 'Yunus', 'canli su sut'),
        kart('penguen', 'Penguen', 'canli su kus'),
        kart('tilki', 'Tilki', 'canli sut'),
        kart('tavsan', 'Tavşan', 'canli ot sut'),
        kart('gunes', 'Güneş', 'gokyuzu isik'),
        kart('kaya', 'Kaya', ''),
        kart('bulut', 'Bulut', 'gokyuzu'),
        kart('ates', 'Ateş', 'isik'),
        kart('balik', 'Balık', 'canli su'),
        kart('tavuk', 'Tavuk', 'canli kus ciftlik'),
        kart('inek', 'İnek', 'canli ot sut ciftlik'),
        kart('yengec', 'Yengeç', 'canli su kabuk'),
        kart('papaganYesil', 'Yeşil Papağan', 'canli ucar kus yesil'),
        kart('yilan', 'Yılan', 'canli yesil')
      ],
      sorular: [
        { id: 'canli', ikon: '💚', soru: 'Canlı bir varlık mı?', ipucu: 'Canlılar beslenir, büyür ve çoğalır', bilgeSoru: 'Senin seçtiğin canlı bir varlık mı?', evet: 'Evet, canlı!', hayir: 'Hayır, cansız!' },
        { id: 'bitki', ikon: '🌿', soru: 'Bir bitki mi?', bilgeSoru: 'Senin seçtiğin bir bitki mi?', evet: 'Evet, bir bitki!', hayir: 'Hayır, bitki değil!' },
        { id: 'ucar', ikonSvg: 'ucar', soru: 'Uçabilir mi?', bilgeSoru: 'Havada uçabilir mi?', evet: 'Evet, uçabilir!', hayir: 'Hayır, uçamaz!' },
        { id: 'su', ikonSvg: 'su', soru: 'Suda yaşar mı?', ipucu: 'Karaya çıkanlar da olabilir', bilgeSoru: 'Senin seçtiğin suda yaşar mı?', evet: 'Evet, suda yaşar!', hayir: 'Hayır, suda yaşamaz!' },
        { id: 'yesil', ikon: '🟢', soru: 'Rengi yeşil mi?', bilgeSoru: 'Senin seçtiğinin rengi yeşil mi?', evet: 'Evet, yeşil!', hayir: 'Hayır, yeşil değil!' },
        { id: 'ot', ikon: '🌱', soru: 'Otla mı beslenir?', bilgeSoru: 'Senin seçtiğin otla mı beslenir?', evet: 'Evet, otla beslenir!', hayir: 'Hayır, otla beslenmez!' },
        { id: 'gokyuzu', ikon: '☁️', soru: 'Gökyüzünde mi görürüz?', ipucu: 'Uçan hayvanları sayma', bilgeSoru: 'Onu gökyüzünde mi görürüz?', evet: 'Evet, gökyüzünde!', hayir: 'Hayır, gökyüzünde değil!' },
        { id: 'kus', ikon: '🐦', soru: 'Bir kuş mu?', ipucu: 'Tüyü ve gagası olanlar', bilgeSoru: 'Senin hayvanın bir kuş mu?', evet: 'Evet, bir kuş!', hayir: 'Hayır, kuş değil!' },
        { id: 'sut', ikon: '🍼', soru: 'Yavrusunu sütle besler mi?', ipucu: 'Yunus da yavrusunu sütle besler', bilgeSoru: 'Senin hayvanın yavrusunu sütle besler mi?', evet: 'Evet, sütle besler!', hayir: 'Hayır, sütle beslemez!' },
        { id: 'isik', ikon: '🔆', soru: 'Işık ve ısı verir mi?', bilgeSoru: 'Senin seçtiğin ışık ve ısı verir mi?', evet: 'Evet, ışık ve ısı verir!', hayir: 'Hayır, vermez!' },
        { id: 'ciftlik', ikon: '🏡', soru: 'Çiftlikte mi yaşar?', bilgeSoru: 'Senin seçtiğin çiftlikte mi yaşar?', evet: 'Evet, çiftlikte yaşar!', hayir: 'Hayır, çiftlikte yaşamaz!' },
        { id: 'kabuk', ikonSvg: 'kabuk', soru: 'Sert kabuğu var mı?', bilgeSoru: 'Senin hayvanının sert kabuğu var mı?', evet: 'Evet, sert kabuğu var!', hayir: 'Hayır, kabuğu yok!' }
      ]
    },
    {
      id: 's2-olcme',
      sinif: '2. sınıf',
      sira: 2,
      ad: 'Zaman, Paralar ve Ölçme',
      kisa: 'Ölçme & Para',
      simge: '⚖️',
      haritaResim: 'assets/images/genel-kultur/paralar-ve-olcme/harita-paralar-ve-olcme.webp',
      tahtaBaslik: 'Zaman, Para ve Ölçme Tahtası',
      kartlar: [
        kart('saat', 'Saat', 'zaman olcer metal cam sayi'),
        kart('takvim', 'Takvim', 'zaman kagit sayi'),
        kart('kumSaati', 'Kum Saati', 'zaman olcer cam'),
        kart('cetvel', 'Cetvel', 'olcer sayi'),
        kart('terazi', 'Terazi', 'olcer metal agirlik'),
        kart('termometre', 'Termometre', 'olcer cam sayi'),
        kart('pusula', 'Pusula', 'metal cam'),
        kart('madeni1tl', '1 Lira', 'para metal sayi'),
        kart('kagit5tl', '5 Lira', 'para kagit sayi'),
        kart('kagit20tl', '20 Lira', 'para kagit sayi onlira'),
        kart('bardak', 'Cam Bardak', 'cam sivi'),
        kart('makas', 'Makas', 'metal'),
        kart('kurus50', '50 Kuruş', 'para metal sayi azlira'),
        kart('agirlik1kg', '1 Kilo Ağırlık', 'olcer metal sayi agirlik'),
        kart('kitap', 'Kitap', 'kagit'),
        kart('kalem', 'Kalem', ''),
        kart('surahi', 'Ölçü Kabı', 'olcer cam sayi sivi'),
        kart('kova', 'Tahta Kova', 'sivi'),
        kart('kagit200tl', '200 Lira', 'para kagit sayi onlira yuzlira'),
        kart('fis', 'Alışveriş Fişi', 'kagit sayi')
      ],
      sorular: [
        { id: 'zaman', ikon: '⏰', soru: 'Zamanla mı ilgili?', bilgeSoru: 'Senin seçtiğin zamanla mı ilgili?', evet: 'Evet, zamanla ilgili!', hayir: 'Hayır, zamanla ilgili değil!' },
        { id: 'para', ikon: '🪙', soru: 'Bir para mı?', bilgeSoru: 'Bir para mı?', evet: 'Evet, para!', hayir: 'Hayır, para değil!' },
        { id: 'olcer', ikon: '📏', soru: 'Ölçmeye yarar mı?', ipucu: 'Uzunluk, ağırlık, sıcaklık, sıvı ya da süre', bilgeSoru: 'Senin seçtiğin ölçmeye yarar mı?', evet: 'Evet, ölçmeye yarar!', hayir: 'Hayır, ölçmeye yaramaz!' },
        { id: 'metal', ikon: '🧲', soru: 'Metalden mi yapılmış?', bilgeSoru: 'Metalden yapılmış mı?', evet: 'Evet, metal!', hayir: 'Hayır, metal değil!' },
        { id: 'kagit', ikon: '📄', soru: 'Kâğıttan mı yapılmış?', bilgeSoru: 'Kâğıttan mı yapılmış?', evet: 'Evet, kâğıttan!', hayir: 'Hayır, kâğıttan değil!' },
        { id: 'cam', ikon: '🥛', soru: 'Camı var mı?', bilgeSoru: 'Senin seçtiğinin camı var mı?', evet: 'Evet, camı var!', hayir: 'Hayır, camı yok!' },
        { id: 'sayi', ikon: '🔢', soru: 'Üstünde sayı yazar mı?', bilgeSoru: 'Senin seçtiğinin üstünde sayı yazar mı?', evet: 'Evet, sayı yazar!', hayir: 'Hayır, sayı yazmaz!' },
        { id: 'onlira', ikon: '💵', soru: '10 liradan çok eden bir para mı?', bilgeSoru: 'Senin seçtiğin 10 liradan çok eden bir para mı?', evet: 'Evet, 10 liradan çok!', hayir: 'Hayır, değil!' },
        { id: 'agirlik', ikon: '⚖️', soru: 'Tartmaya yarar mı?', bilgeSoru: 'Senin seçtiğin tartmaya yarar mı?', evet: 'Evet, tartarken kullanılır!', hayir: 'Hayır, tartarken kullanılmaz!' },
        { id: 'azlira', ikon: '🔽', soru: '1 liradan az eden bir para mı?', bilgeSoru: '1 liradan az eden bir para mı?', evet: 'Evet, 1 liradan az!', hayir: 'Hayır, değil!' },
        { id: 'sivi', ikonSvg: 'sivi', soru: 'İçine su koyar mıyız?', bilgeSoru: 'Senin seçtiğinin içine su koyar mıyız?', evet: 'Evet, içine su koyarız!', hayir: 'Hayır, su koymayız!' },
        { id: 'yuzlira', ikon: '🔼', soru: '100 liradan çok eden bir para mı?', bilgeSoru: 'Senin seçtiğin 100 liradan çok eden bir para mı?', evet: 'Evet, 100 liradan çok!', hayir: 'Hayır, değil!' }
      ]
    },
    /* ===================== 3. SINIF ===================== */
    {
      id: 's3-carpim',
      sinif: '3. sınıf',
      sira: 0,
      ad: 'Çarpım Ustası Sayılar',
      kisa: 'Çarpım Ustası',
      simge: '🎯',
      haritaResim: 'assets/images/liman/adalar/ada-carpim-2.webp',
      tahtaBaslik: 'Gizli Çarpım Sayıları Tahtası',
      etiketGizle: true,
      sayilar: [12, 15, 18, 20, 24, 25, 27, 30, 32, 35, 36, 45, 16, 21, 28, 40, 42, 48, 49, 54],
      sorular: [
        { id: 'cift', ikon: '⚖️', soru: 'Çift sayı mı?', ipucu: 'Sonu 0, 2, 4, 6, 8 olanlar', bilgeSoru: 'Senin sayın çift sayı mı?', evet: 'Evet, çift sayı!', hayir: 'Hayır, tek sayı!', kural: n => n % 2 === 0 },
        { id: 'kat3', ikon: '3️⃣', soru: '3’ün katı mı?', ipucu: 'Rakamları toplamı 3’ün katı olanlar', bilgeSoru: 'Senin sayın 3’ün katı mı?', evet: 'Evet, 3’ün katı!', hayir: 'Hayır, değil!', kural: n => n % 3 === 0 },
        { id: 'kat4', ikon: '4️⃣', soru: '4’ün katı mı?', ipucu: '4, 8, 12, 16, 20…', bilgeSoru: 'Senin sayın 4’ün katı mı?', evet: 'Evet, 4’ün katı!', hayir: 'Hayır, değil!', kural: n => n % 4 === 0 },
        { id: 'kat5', ikon: '5️⃣', soru: '5’in katı mı?', ipucu: 'Sonu 0 ya da 5 olanlar', bilgeSoru: 'Senin sayın 5’in katı mı?', evet: 'Evet, 5’in katı!', hayir: 'Hayır, değil!', kural: n => n % 5 === 0 },
        { id: 'kat6', ikon: '6️⃣', soru: '6’nın katı mı?', ipucu: 'Hem çift hem 3’ün katı olanlar', bilgeSoru: 'Senin sayın 6’nın katı mı?', evet: 'Evet, 6’nın katı!', hayir: 'Hayır, değil!', kural: n => n % 6 === 0 },
        { id: 'kucuk20', ikon: '🔽', soru: '20’den küçük mü?', bilgeSoru: 'Senin sayın 20’den küçük mü?', evet: 'Evet, 20’den küçük!', hayir: 'Hayır, 20 ya da daha büyük!', kural: n => n < 20 },
        { id: 'buyuk30', ikon: '🔼', soru: '30’dan büyük mü?', bilgeSoru: 'Senin sayın 30’dan büyük mü?', evet: 'Evet, 30’dan büyük!', hayir: 'Hayır, 30 ya da daha küçük!', kural: n => n > 30 },
        { id: 'rakam9', ikon: '➕', soru: 'Rakamları toplamı 9 mu?', ipucu: '18: 1 + 8 = 9', bilgeSoru: 'Rakamları toplamı 9 mu?', evet: 'Evet, 9!', hayir: 'Hayır, değil!', kural: n => Math.floor(n / 10) + n % 10 === 9 },
        { id: 'kat8', ikon: '8️⃣', soru: '8’in katı mı?', ipucu: '8, 16, 24, 32, 40…', bilgeSoru: 'Senin sayın 8’in katı mı?', evet: 'Evet, 8’in katı!', hayir: 'Hayır, değil!', kural: n => n % 8 === 0 },
        { id: 'kat7', ikon: '7️⃣', soru: '7’nin katı mı?', ipucu: '7, 14, 21, 28, 35…', bilgeSoru: 'Senin sayın 7’nin katı mı?', evet: 'Evet, 7’nin katı!', hayir: 'Hayır, değil!', kural: n => n % 7 === 0 },
        { id: 'kare', ikon: '🔲', soru: 'Aynı iki sayının çarpımı mı?', ipucu: '5 × 5 = 25 gibi', bilgeSoru: 'Senin sayın aynı iki sayının çarpımı mı?', evet: 'Evet, öyle!', hayir: 'Hayır, değil!', kural: n => Number.isInteger(Math.sqrt(n)) },
        { id: 'buyuk40', ikon: '🔼', soru: '40’tan büyük mü?', bilgeSoru: 'Senin sayın 40’tan büyük mü?', evet: 'Evet, 40’tan büyük!', hayir: 'Hayır, 40 ya da daha küçük!', kural: n => n > 40 }
      ]
    },
    {
      id: 's3-madde',
      sinif: '3. sınıf',
      sira: 1,
      ad: 'Madde ve Özellikleri',
      kisa: 'Madde Özellikleri',
      simge: '🔬',
      haritaResim: 'assets/images/liman/adalar/fen-madde.webp',
      tahtaBaslik: 'Maddenin Özellikleri Tahtası',
      kartlar: [
        kart('civi', 'Demir Çivi', 'miknatis metal'),
        kart('yay', 'Çelik Yay', 'miknatis esnek metal'),
        kart('bardak', 'Cam Bardak', 'saydam kirilir'),
        kart('su', 'Kaynak Suyu', 'saydam dogal sivi yenir'),
        kart('sut', 'Süt', 'dogal sivi yenir'),
        kart('sabun', 'Sıvı Sabun', 'sivi'),
        kart('havlu', 'Kumaş Havlu', 'emer yumusak'),
        kart('pamuk', 'Pamuk', 'emer dogal yumusak'),
        kart('sunger', 'Sünger', 'emer esnek yumusak'),
        kart('lastik', 'Paket Lastiği', 'esnek yumusak'),
        kart('kaya', 'Kaya', 'dogal'),
        kart('kasik', 'Plastik Kaşık', ''),
        kart('buz', 'Buz', 'saydam dogal kirilir erir'),
        kart('altinYuzuk', 'Altın Yüzük', 'metal'),
        kart('defter', 'Kâğıt Defter', 'emer agac'),
        kart('zeytinyagi', 'Zeytinyağı', 'saydam sivi yenir'),
        kart('sandalye', 'Tahta Sandalye', 'agac'),
        kart('tereyagi', 'Tereyağı', 'yumusak yenir erir'),
        kart('yaprak', 'Yaprak', 'dogal yumusak'),
        kart('ekmek', 'Ekmek', 'emer yumusak yenir')
      ],
      sorular: [
        { id: 'miknatis', ikon: '🧲', soru: 'Mıknatıs çeker mi?', ipucu: 'Demir ve çelik içerenler; altını çekmez', bilgeSoru: 'Senin seçtiğin maddeyi mıknatıs çeker mi?', evet: 'Evet, mıknatıs çeker!', hayir: 'Hayır, çekmez!' },
        { id: 'emer', ikon: '💧', soru: 'Suyu emer mi?', ipucu: 'Su dökünce içine çekenler', bilgeSoru: 'Senin madden suyu emer mi?', evet: 'Evet, suyu emer!', hayir: 'Hayır, emmez!' },
        { id: 'saydam', ikon: '🔍', soru: 'Arkasını gösterir mi?', ipucu: 'Işığı geçiren, saydam maddeler', bilgeSoru: 'Senin maddenin arkası görünür mü?', evet: 'Evet, saydam!', hayir: 'Hayır, arkası görünmez!' },
        { id: 'esnek', ikon: '〰️', soru: 'Esnek bir madde mi?', ipucu: 'Kuvvet kalkınca eski şekline dönenler', bilgeSoru: 'Senin madden esnek mi?', evet: 'Evet, esnek!', hayir: 'Hayır, esnek değil!' },
        { id: 'dogal', ikon: '🌿', soru: 'Doğal madde mi?', ipucu: 'Fabrikada işlenmeden bulunanlar', bilgeSoru: 'Senin madden doğal bir madde mi?', evet: 'Evet, doğal!', hayir: 'Hayır, işlenmiş ya da yapay!' },
        { id: 'sivi', ikonSvg: 'sivi', soru: 'Sıvı mı?', ipucu: 'Konduğu kabın şeklini alanlar', bilgeSoru: 'Senin madden sıvı hâlde mi?', evet: 'Evet, sıvı!', hayir: 'Hayır, katı!' },
        { id: 'yumusak', ikon: '☁️', soru: 'Yumuşak mı?', ipucu: 'Sıvıları sayma', bilgeSoru: 'Senin madden yumuşak mı?', evet: 'Evet, yumuşak!', hayir: 'Hayır, yumuşak değil!' },
        { id: 'kirilir', ikon: '💥', soru: 'Düşünce kırılır mı?', bilgeSoru: 'Senin madden düşünce kırılır mı?', evet: 'Evet, kırılır!', hayir: 'Hayır, kırılmaz!' },
        { id: 'metal', ikon: '🔩', soru: 'Metal mi?', ipucu: 'Altın, demir ve çelik', bilgeSoru: 'Metal bir madde mi?', evet: 'Evet, metal!', hayir: 'Hayır, metal değil!' },
        { id: 'agac', ikon: '🪵', soru: 'Odundan mı yapılmış?', ipucu: 'Kâğıt da odundan yapılır', bilgeSoru: 'Senin seçtiğin odundan mı yapılmış?', evet: 'Evet, odundan!', hayir: 'Hayır, odundan değil!' },
        { id: 'yenir', ikon: '😋', soru: 'Yer ya da içer miyiz?', bilgeSoru: 'Senin seçtiğini yer ya da içer miyiz?', evet: 'Evet!', hayir: 'Hayır!' },
        { id: 'erir', ikon: '🫠', soru: 'Sıcak odada erir mi?', bilgeSoru: 'Senin madden sıcak odada erir mi?', evet: 'Evet, erir!', hayir: 'Hayır, erimez!' }
      ]
    },
    {
      id: 's3-gokyuzu',
      sinif: '3. sınıf',
      sira: 2,
      ad: 'Dünya ve Gökyüzü Adası',
      kisa: 'Dünya & Gökyüzü',
      simge: '🪐',
      haritaResim: 'assets/images/genel-kultur/takvim/harita-takvim.webp',
      tahtaBaslik: 'Dünya ve Gökyüzü Tahtası',
      kartlar: [
        kart('gunes', 'Güneş', 'uzay isik buyuk isitir'),
        kart('dunya', 'Dünya', 'uzay gezegen yasam'),
        kart('ay', 'Ay', 'uzay cevre'),
        kart('saturn', 'Satürn', 'uzay gezegen buyuk halka serit'),
        kart('mars', 'Mars', 'uzay gezegen'),
        kart('kuyrukluYildiz', 'Kuyruklu Yıldız', 'uzay'),
        kart('bulut', 'Bulut', 'hava'),
        kart('simsek', 'Şimşek', 'hava isik'),
        kart('teleskop', 'Teleskop', 'insan'),
        kart('denizFeneri', 'Deniz Feneri', 'insan isik yon'),
        kart('uydu', 'Yapay Uydu', 'uzay insan cevre'),
        kart('roket', 'Roket', 'uzay insan'),
        kart('yildiz', 'Yıldız', 'uzay isik buyuk'),
        kart('jupiter', 'Jüpiter', 'uzay gezegen buyuk serit'),
        kart('dag', 'Dağ', 'yasam', 'uludag'),
        kart('termometre', 'Termometre', 'hava insan'),
        kart('pusula', 'Pusula', 'insan yon'),
        kart('gokkusagi', 'Gökkuşağı', 'hava serit'),
        kart('gazLambasi', 'Gaz Lambası', 'insan isik'),
        kart('neptun', 'Neptün', 'uzay gezegen buyuk')
      ],
      sorular: [
        { id: 'uzay', ikon: '🚀', soru: 'Uzayda mı bulunur?', bilgeSoru: 'Senin seçtiğin uzayda mı bulunur?', evet: 'Evet, uzayda!', hayir: 'Hayır, Dünya’da!' },
        { id: 'gezegen', ikon: '🪐', soru: 'Bir gezegen mi?', bilgeSoru: 'Güneş’in çevresinde dönen bir gezegen mi?', evet: 'Evet, gezegen!', hayir: 'Hayır, gezegen değil!' },
        { id: 'isik', ikon: '💡', soru: 'Kendi ışığını yayar mı?', ipucu: 'Ay, Güneş’in ışığını yansıtır', bilgeSoru: 'Senin seçtiğin kendi ışığını yayar mı?', evet: 'Evet, ışık yayar!', hayir: 'Hayır, ışık yaymaz!' },
        { id: 'hava', ikon: '☁️', soru: 'Hava olaylarıyla ilgili mi?', bilgeSoru: 'Senin seçtiğin hava olaylarıyla ilgili mi?', evet: 'Evet, hava olaylarıyla ilgili!', hayir: 'Hayır, ilgili değil!' },
        { id: 'insan', ikon: '🔧', soru: 'İnsan yapımı mı?', bilgeSoru: 'İnsan yapımı bir araç mı?', evet: 'Evet, insan yapımı!', hayir: 'Hayır, doğal!' },
        { id: 'buyuk', ikonSvg: 'buyuk', soru: 'Dünya’dan büyük mü?', ipucu: 'Yıldızlar da çok büyüktür, uzak oldukları için küçük görünür', bilgeSoru: 'Senin seçtiğin Dünya’dan büyük mü?', evet: 'Evet, Dünya’dan büyük!', hayir: 'Hayır, Dünya’dan büyük değil!' },
        { id: 'yasam', ikon: '🌱', soru: 'Üstünde canlılar yaşar mı?', bilgeSoru: 'Senin seçtiğinin üstünde canlılar yaşar mı?', evet: 'Evet, canlılar yaşar!', hayir: 'Hayır, canlı yaşamaz!' },
        { id: 'cevre', ikon: '🔄', soru: 'Dünya’nın çevresinde döner mi?', bilgeSoru: 'Senin seçtiğin Dünya’nın çevresinde döner mi?', evet: 'Evet, Dünya’nın çevresinde döner!', hayir: 'Hayır, dönmez!' },
        { id: 'halka', ikon: '💍', soru: 'Belirgin halkaları var mı?', bilgeSoru: 'Senin seçtiğinin belirgin halkaları var mı?', evet: 'Evet, halkaları var!', hayir: 'Hayır, belirgin halkası yok!' },
        { id: 'isitir', ikon: '☀️', soru: 'Dünya’yı ısıtır mı?', bilgeSoru: 'Senin seçtiğin Dünya’yı ısıtır mı?', evet: 'Evet, Dünya’yı ısıtır!', hayir: 'Hayır, Dünya’yı ısıtmaz!' },
        { id: 'yon', ikon: '🧭', soru: 'Yol bulmaya yarar mı?', bilgeSoru: 'Senin seçtiğin yol bulmaya yarar mı?', evet: 'Evet, yol bulmaya yarar!', hayir: 'Hayır, yol göstermez!' },
        { id: 'serit', ikon: '🌈', soru: 'Renkli şeritleri var mı?', bilgeSoru: 'Senin seçtiğinin renkli şeritleri var mı?', evet: 'Evet, renkli şeritleri var!', hayir: 'Hayır, renkli şeridi yok!' }
      ]
    },
    /* ===================== 4. SINIF ===================== */
    {
      id: 's4-carpan',
      sinif: '4. sınıf',
      sira: 0,
      ad: 'Çarpanlar ve Büyük Sayılar',
      kisa: 'Çarpanlar',
      simge: '📐',
      haritaResim: 'assets/images/liman/koyler/koy-matematik.webp',
      tahtaBaslik: 'Çarpanlar ve Sayılar Tahtası',
      etiketGizle: true,
      sayilar: [24, 36, 40, 45, 48, 54, 60, 64, 72, 75, 81, 90, 30, 56, 63, 100, 42, 49, 80, 96],
      sorular: [
        { id: 'cift', ikon: '⚖️', soru: 'Çift sayı mı?', ipucu: 'Sonu 0, 2, 4, 6, 8 olanlar', bilgeSoru: 'Senin sayın çift sayı mı?', evet: 'Evet, çift sayı!', hayir: 'Hayır, tek sayı!', kural: n => n % 2 === 0 },
        { id: 'kat3', ikon: '3️⃣', soru: '3’ün katı mı?', ipucu: 'Rakamları toplamı 3’ün katı olanlar', bilgeSoru: 'Senin sayın 3’ün katı mı?', evet: 'Evet, 3’ün katı!', hayir: 'Hayır, değil!', kural: n => n % 3 === 0 },
        { id: 'kat4', ikon: '4️⃣', soru: '4’ün katı mı?', ipucu: '4, 8, 12, 16, 20…', bilgeSoru: 'Senin sayın 4’ün katı mı?', evet: 'Evet, 4’ün katı!', hayir: 'Hayır, değil!', kural: n => n % 4 === 0 },
        { id: 'kat5', ikon: '5️⃣', soru: '5’in katı mı?', ipucu: 'Sonu 0 ya da 5 olanlar', bilgeSoru: 'Senin sayın 5’in katı mı?', evet: 'Evet, 5’in katı!', hayir: 'Hayır, değil!', kural: n => n % 5 === 0 },
        { id: 'kat9', ikon: '9️⃣', soru: '9’un katı mı?', ipucu: 'Rakamları toplamı 9’un katı olanlar', bilgeSoru: 'Senin sayın 9’un katı mı?', evet: 'Evet, 9’un katı!', hayir: 'Hayır, değil!', kural: n => n % 9 === 0 },
        { id: 'kucuk40', ikon: '🔽', soru: '40’tan küçük mü?', bilgeSoru: 'Senin sayın 40’tan küçük mü?', evet: 'Evet, 40’tan küçük!', hayir: 'Hayır, 40 ya da daha büyük!', kural: n => n < 40 },
        { id: 'buyuk60', ikon: '🔼', soru: '60’tan büyük mü?', bilgeSoru: 'Senin sayın 60’tan büyük mü?', evet: 'Evet, 60’tan büyük!', hayir: 'Hayır, 60 ya da daha küçük!', kural: n => n > 60 },
        { id: 'kare', ikon: '🔲', soru: 'Aynı iki sayının çarpımı mı?', ipucu: '5 × 5 = 25 gibi', bilgeSoru: 'Senin sayın aynı iki sayının çarpımı mı?', evet: 'Evet, öyle!', hayir: 'Hayır, değil!', kural: n => Number.isInteger(Math.sqrt(n)) },
        { id: 'kat8', ikon: '8️⃣', soru: '8’in katı mı?', ipucu: '8, 16, 24, 32, 40…', bilgeSoru: 'Senin sayın 8’in katı mı?', evet: 'Evet, 8’in katı!', hayir: 'Hayır, değil!', kural: n => n % 8 === 0 },
        { id: 'kat7', ikon: '7️⃣', soru: '7’nin katı mı?', ipucu: '7, 14, 21, 28, 35…', bilgeSoru: 'Senin sayın 7’nin katı mı?', evet: 'Evet, 7’nin katı!', hayir: 'Hayır, değil!', kural: n => n % 7 === 0 },
        { id: 'kat10', ikon: '🔟', soru: '10’un katı mı?', ipucu: 'Sonu 0 olanlar', bilgeSoru: 'Senin sayın 10’un katı mı?', evet: 'Evet, 10’un katı!', hayir: 'Hayır, değil!', kural: n => n % 10 === 0 },
        { id: 'buyuk80', ikon: '🔼', soru: '80’den büyük mü?', bilgeSoru: 'Senin sayın 80’den büyük mü?', evet: 'Evet, 80’den büyük!', hayir: 'Hayır, 80 ya da daha küçük!', kural: n => n > 80 }
      ]
    },
    {
      id: 's4-fen',
      sinif: '4. sınıf',
      sira: 1,
      ad: 'Madde, Mıknatıs ve Kuvvet',
      kisa: 'Madde & Mıknatıs',
      simge: '🧲',
      haritaResim: 'assets/images/liman/adalar/fen-miknatis.webp',
      tahtaBaslik: 'Madde, Mıknatıs ve Kuvvet Tahtası',
      kartlar: [
        kart('civi', 'Demir Çivi', 'miknatis metal'),
        kart('yay', 'Çelik Yay', 'miknatis metal esnek'),
        kart('altinYuzuk', 'Altın Yüzük', 'metal'),
        kart('bardak', 'Cam Bardak', 'saydam kirilir'),
        kart('su', 'Kaynak Suyu', 'saydam sivi dogal yenir'),
        kart('sut', 'Süt', 'sivi dogal yenir'),
        kart('zeytinyagi', 'Zeytinyağı', 'saydam sivi yenir'),
        kart('havlu', 'Kumaş Havlu', 'emer'),
        kart('pamuk', 'Pamuk', 'emer dogal'),
        kart('sunger', 'Sünger', 'emer esnek'),
        kart('lastik', 'Paket Lastiği', 'esnek'),
        kart('kaya', 'Kaya', 'dogal'),
        kart('buz', 'Buz', 'saydam dogal kirilir erir'),
        kart('sandalye', 'Tahta Sandalye', 'agac'),
        kart('defter', 'Kâğıt Defter', 'emer agac'),
        kart('tereyagi', 'Tereyağı', 'yenir erir'),
        kart('makas', 'Çelik Makas', 'miknatis metal keser'),
        kart('ekmek', 'Ekmek', 'emer yenir'),
        kart('elma', 'Elma', 'dogal yenir'),
        kart('kasik', 'Plastik Kaşık', '')
      ],
      sorular: [
        { id: 'miknatis', ikon: '🧲', soru: 'Mıknatıs çeker mi?', ipucu: 'Demir ve çelik içerenler; altını çekmez', bilgeSoru: 'Senin seçtiğin maddeyi mıknatıs çeker mi?', evet: 'Evet, mıknatıs çeker!', hayir: 'Hayır, çekmez!' },
        { id: 'metal', ikon: '🔩', soru: 'Metal mi?', ipucu: 'Altın, demir ve çelik', bilgeSoru: 'Metal bir madde mi?', evet: 'Evet, metal!', hayir: 'Hayır, metal değil!' },
        { id: 'emer', ikon: '💧', soru: 'Suyu emer mi?', ipucu: 'Su dökünce içine çekenler', bilgeSoru: 'Senin madden suyu emer mi?', evet: 'Evet, suyu emer!', hayir: 'Hayır, emmez!' },
        { id: 'saydam', ikon: '🔍', soru: 'Arkasını gösterir mi?', ipucu: 'Işığı geçiren, saydam maddeler', bilgeSoru: 'Senin maddenin arkası görünür mü?', evet: 'Evet, saydam!', hayir: 'Hayır, arkası görünmez!' },
        { id: 'esnek', ikon: '〰️', soru: 'Esnek bir madde mi?', ipucu: 'Kuvvet kalkınca eski şekline dönenler', bilgeSoru: 'Senin madden esnek mi?', evet: 'Evet, esnek!', hayir: 'Hayır, esnek değil!' },
        { id: 'sivi', ikonSvg: 'sivi', soru: 'Sıvı mı?', ipucu: 'Konduğu kabın şeklini alanlar', bilgeSoru: 'Senin madden sıvı hâlde mi?', evet: 'Evet, sıvı!', hayir: 'Hayır, katı!' },
        { id: 'dogal', ikon: '🌿', soru: 'Doğal madde mi?', ipucu: 'Fabrikada işlenmeden bulunanlar', bilgeSoru: 'Senin madden doğal bir madde mi?', evet: 'Evet, doğal!', hayir: 'Hayır, işlenmiş ya da yapay!' },
        { id: 'kirilir', ikon: '💥', soru: 'Düşünce kırılır mı?', bilgeSoru: 'Senin madden düşünce kırılır mı?', evet: 'Evet, kırılır!', hayir: 'Hayır, kırılmaz!' },
        { id: 'agac', ikon: '🪵', soru: 'Odundan mı yapılmış?', ipucu: 'Kâğıt da odundan yapılır', bilgeSoru: 'Senin seçtiğin odundan mı yapılmış?', evet: 'Evet, odundan!', hayir: 'Hayır, odundan değil!' },
        { id: 'erir', ikon: '🫠', soru: 'Sıcak odada erir mi?', bilgeSoru: 'Senin madden sıcak odada erir mi?', evet: 'Evet, erir!', hayir: 'Hayır, erimez!' },
        { id: 'yenir', ikon: '😋', soru: 'Yer ya da içer miyiz?', bilgeSoru: 'Senin seçtiğini yer ya da içer miyiz?', evet: 'Evet!', hayir: 'Hayır!' },
        { id: 'keser', ikon: '✂️', soru: 'Kesmeye yarar mı?', bilgeSoru: 'Senin seçtiğin kesmeye yarar mı?', evet: 'Evet, kesmeye yarar!', hayir: 'Hayır, kesmeye yaramaz!' }
      ]
    },
    {
      id: 's4-turkiye',
      sinif: '4. sınıf',
      sira: 2,
      ad: 'Türkiye ve Kültür Mirası',
      kisa: 'Türkiye & Kültür',
      simge: '🧭',
      haritaResim: 'assets/images/genel-kultur/yonler-ve-harita/harita-yonler-ve-harita.webp',
      tahtaBaslik: 'Türkiye ve Kültür Mirası Tahtası',
      kartlar: [
        kart('ankara', 'Anıtkabir', 'tarihi ankara icanadolu'),
        kart('istanbul', 'Boğaz Köprüsü', 'su bati istanbul'),
        kart('kapadokya', 'Kapadokya', 'tarihi doga icanadolu'),
        kart('pamukkale', 'Pamukkale', 'doga su bati'),
        kart('uludag', 'Uludağ', 'doga bati dag'),
        kart('vanGolu', 'Van Gölü', 'doga su'),
        kart('gobeklitepe', 'Göbeklitepe', 'tarihi'),
        kart('mevlana', 'Mevlana Müzesi', 'tarihi icanadolu'),
        kart('saatKulesi', 'İzmir Saat Kulesi', 'tarihi su bati kule'),
        kart('denizFeneri', 'Deniz Feneri', 'su kule arac'),
        kart('pusula', 'Pusula', 'arac'),
        kart('haritaPiri', 'Pîrî Reis Haritası', 'tarihi arac'),
        kart('kizKulesi', 'Kız Kulesi', 'tarihi su bati kule istanbul'),
        kart('galataKulesi', 'Galata Kulesi', 'tarihi bati kule istanbul'),
        kart('ayasofya', 'Ayasofya', 'tarihi bati istanbul'),
        kart('tuzGolu', 'Tuz Gölü', 'doga su icanadolu'),
        kart('efes', 'Efes', 'tarihi bati'),
        kart('nemrut', 'Nemrut Dağı', 'tarihi doga dag'),
        kart('sumela', 'Sümela Manastırı', 'tarihi karadeniz'),
        kart('truva', 'Truva Atı', 'tarihi bati destan')
      ],
      sorular: [
        { id: 'tarihi', ikon: '🏛️', soru: 'Tarihî bir yer ya da eser mi?', bilgeSoru: 'Tarihî bir yer ya da eser mi?', evet: 'Evet, tarihî!', hayir: 'Hayır, değil!' },
        { id: 'doga', ikon: '⛰️', soru: 'Doğal bir güzellik mi?', bilgeSoru: 'Doğal bir oluşum ya da yer mi?', evet: 'Evet, doğal!', hayir: 'Hayır, insan yapımı!' },
        { id: 'su', ikonSvg: 'su', soru: 'Suyun içinde ya da kıyısında mı?', bilgeSoru: 'Senin seçtiğin suyun içinde ya da kıyısında mı?', evet: 'Evet, suyla iç içe!', hayir: 'Hayır, su kıyısında değil!' },
        { id: 'bati', ikon: '🧭', soru: 'Türkiye’nin batısında mı?', ipucu: 'Marmara ya da Ege bölgesi', bilgeSoru: 'Marmara ya da Ege bölgesinde mi?', evet: 'Evet, batıda!', hayir: 'Hayır, batıda değil!' },
        { id: 'kule', ikon: '🗼', soru: 'Bir kule mi?', bilgeSoru: 'Senin seçtiğin bir kule mi?', evet: 'Evet, bir kule!', hayir: 'Hayır, kule değil!' },
        { id: 'arac', ikon: '🗺️', soru: 'Yol bulmaya yarar mı?', bilgeSoru: 'Senin seçtiğin yol bulmaya yarar mı?', evet: 'Evet, yol bulmaya yarar!', hayir: 'Hayır, yol göstermez!' },
        { id: 'ankara', ikon: '🇹🇷', soru: 'Başkent Ankara’da mı?', bilgeSoru: 'Başkent Ankara’da mı?', evet: 'Evet, Ankara’da!', hayir: 'Hayır, Ankara’da değil!' },
        { id: 'icanadolu', ikon: '🌾', soru: 'İç Anadolu Bölgesi’nde mi?', ipucu: 'Ankara, Konya, Nevşehir ve Tuz Gölü', bilgeSoru: 'Senin seçtiğin İç Anadolu Bölgesi’nde mi?', evet: 'Evet, İç Anadolu’da!', hayir: 'Hayır, orada değil!' },
        { id: 'istanbul', ikon: '🌉', soru: 'İstanbul’da mı?', bilgeSoru: 'Senin seçtiğin İstanbul’da mı?', evet: 'Evet, İstanbul’da!', hayir: 'Hayır, İstanbul’da değil!' },
        { id: 'dag', ikon: '🏔️', soru: 'Bir dağ mı?', bilgeSoru: 'Senin seçtiğin bir dağ mı?', evet: 'Evet, bir dağ!', hayir: 'Hayır, dağ değil!' },
        { id: 'karadeniz', ikon: '🌲', soru: 'Karadeniz Bölgesi’nde mi?', bilgeSoru: 'Senin seçtiğin Karadeniz Bölgesi’nde mi?', evet: 'Evet, Karadeniz’de!', hayir: 'Hayır, orada değil!' },
        { id: 'destan', ikon: '📜', soru: 'Eski bir destanda anlatılır mı?', bilgeSoru: 'Senin seçtiğin eski bir destanda anlatılır mı?', evet: 'Evet, destanda geçer!', hayir: 'Hayır, destanda geçmez!' }
      ]
    }
  ];

  /* Every card gets oz: { questionId: true | false }. A number card's answers come from the questions' own rule. */
  for (const ada of ADALAR) {
    if (ada.sayilar) {
      ada.kartlar = ada.sayilar.map(n => ({ id: 's' + n, ad: String(n), gorsel: ['sayi', n], evet: ada.sorular.filter(s => s.kural(n)).map(s => s.id).join(' ') }));
    }
    for (const k of ada.kartlar) {
      const evet = new Set(k.evet.split(' ').filter(Boolean));
      k.oz = Object.fromEntries(ada.sorular.map(s => [s.id, evet.has(s.id)]));
      for (const id of evet) if (!(id in k.oz)) console.warn('Düello: kartta olmayan soru:', ada.id, k.id, id);
      delete k.evet;
    }
  }

  // The deck as one match uses it. A deck that has fewer cards or questions than the match asks for gives all it has.
  function desteKes(ada, durak) {
    if (!ada || !durak) return ada;
    return { ...ada, kartlar: ada.kartlar.slice(0, durak.kart), sorular: ada.sorular.slice(0, durak.soru) };
  }

  /* The check at the start: in every match's cut, no two cards give the same answers to all the questions */
  for (const ada of ADALAR) for (const durak of DURAKLAR) {
    const kesik = desteKes(ada, durak), gorulen = new Map();
    for (const k of kesik.kartlar) {
      const imza = kesik.sorular.map(s => (k.oz[s.id] ? '1' : '0')).join('');
      if (gorulen.has(imza)) console.warn('Düello destesinde ayırt edilemeyen kartlar:', ada.id, durak.id, k.id, gorulen.get(imza));
      gorulen.set(imza, k.id);
    }
  }

  const sinifAdalari = sinif => ADALAR.filter(a => a.sinif === sinif).sort((a, b) => a.sira - b.sira);
  const adaBul = id => ADALAR.find(a => a.id === id) || null;

  const api = { DURAKLAR, ADALAR, sinifAdalari, adaBul, desteKes };
  if (typeof window !== 'undefined') window.duelloVeri = api;
  if (typeof global !== 'undefined') global.duelloVeri = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
