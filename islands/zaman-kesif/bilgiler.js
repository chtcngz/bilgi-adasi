// Genel Kültür Koyu's topic islands after the clock (islands/zaman-kesif/): what a child who finishes each one knows.
// One entry is one island, in the order they open (motor.js › SIRA); the map shows its steps as its stations.
// Every fact is [id, grades, text]: grades "234" means 2nd, 3rd and 4th grade. The ids are unique across the islands
// and progress is saved against them, so never rename or reuse one (an island's key, deniz, pazar …, is saved too).
// A fact is learned once it has been answered right twice and its last answer was right; an island ends only when
// every fact of the child's grade is learned. Every fact of a grade must be asked by at least two steps of its island
// (games, Sandığın Kilitleri, the Usta görevi; a Keşfet only shows facts): `node tools/zaman-kesif-kapsam.js` checks it
// and writes kapsam.md from this file. The Keşif Defteri shows these texts. An island still being made has `plan`:
// its games, shown to the admin.
const kesifBilgileri = {
  deniz: {
    ad: 'Yönler ve Harita', simge: '🧭', konu: 'Yönler, pusula, kıble ve harita',
    bilgiler: [
      ['gunes-dogu', '234', 'Güneş doğudan doğar.'],
      ['gunes-bati', '234', 'Güneş batıdan batar.'],
      ['ana-yonler', '234', 'Dört ana yön vardır: kuzey, güney, doğu ve batı.'],
      ['kuzey', '234', 'Haritada kuzey yukarıdadır.'],
      ['guney', '234', 'Güney, kuzeyin tam karşısıdır; haritada aşağıdadır.'],
      ['dogu', '234', 'Kuzey yukarıdayken doğu sağdadır.'],
      ['bati', '234', 'Kuzey yukarıdayken batı soldadır.'],
      ['pusula', '234', 'Pusulanın ibresi her zaman kuzeyi gösterir.'],
      ['kible', '234', 'Kıble, Kâbe’nin olduğu yöndür; camideki mihrap kıbleyi gösterir.'],
      ['kible-guney', '23', 'Türkiye’den bakınca Kâbe güneyde kalır.'],
      ['piri-reis', '234', 'Pîrî Reis, 1513’te ünlü dünya haritasını çizen Osmanlı denizcisidir.'],
      ['kutup', '34', 'Geceleri Kutup Yıldızı kuzeyi gösterir.'],
      ['golge', '34', 'Öğle vakti gölgeler kuzeye düşer.'],
      ['sag-sol', '34', 'Yüzümüzü kuzeye dönünce sağımız doğu, solumuz batı olur.'],
      ['ara-yonler', '4', 'Ana yönlerin arasında dört ara yön vardır: kuzeydoğu, güneydoğu, güneybatı ve kuzeybatı.'],
      ['kd', '4', 'Kuzeydoğu, kuzey ile doğunun arasıdır.'],
      ['gd', '4', 'Güneydoğu, güney ile doğunun arasıdır.'],
      ['gb', '4', 'Güneybatı, güney ile batının arasıdır.'],
      ['kb', '4', 'Kuzeybatı, kuzey ile batının arasıdır.'],
      ['kible-gd', '4', 'İstanbul’dan bakınca kıble güneydoğu yönündedir.'],
      ['kroki', '4', 'Kroki, bir yerin kuşbakışı çizilmiş basit planıdır.'],
      ['gunes-ogle', '34', 'Öğle vakti güneş güney yönündedir.'],
      ['yosun', '34', 'Ağaçların ve taşların yosunlu yüzü çoğunlukla kuzeye bakar.'],
      ['karinca', '34', 'Karıncalar yuvalarının kapısını çoğunlukla güneye açar.'],
      ['kar-kuzey', '34', 'Çatıların ve tepelerin kuzeye bakan yüzündeki kar daha geç erir.']
    ]
  },
  pazar: {
    ad: 'Paralar ve Ölçme', simge: '⚖️', konu: 'Paralar, tartma, sıvılar ve uzunluk',
    bilgiler: [
      ['lira-kurus', '234', 'Paramız Türk lirasıdır; 1 lira 100 kuruştur.'],
      ['madeni-kagit', '234', 'Paralarımızın bir kısmı madeni (bozuk) para, bir kısmı kâğıt paradır.'],
      ['para-say', '234', 'Paraları toplayarak ne kadar ettiğini buluruz.'],
      ['kilogram', '234', 'Kütleyi terazi ile ölçeriz; birimi kilogramdır.'],
      ['denge', '234', 'Terazinin iki kefesi eşit ağırlıkta olunca terazi dengede durur.'],
      ['dogru-tarti', '234', 'Kur’an-ı Kerim, ölçüyü ve tartıyı tam yapmamızı, kimseyi aldatmamamızı öğütler.'],
      ['litre', '234', 'Sıvıları litre ile ölçeriz.'],
      ['metre-cm', '234', '1 metre 100 santimetredir.'],
      ['cetvel', '234', 'Cetvelle ölçerken ölçtüğümüz şeyin ucunu sıfıra koyarız.'],
      ['birim-sec', '234', 'Ölçtüğümüz şeye uygun birimi seçeriz: kalemi santimetreyle, yolu metre ya da kilometreyle, karpuzu kilogramla.'],
      ['sadaka-tasi', '234', 'Osmanlı’da sadaka taşına para bırakılır, ihtiyacı olan yalnızca ihtiyacı kadarını alırdı.'],
      ['para-ustu', '34', 'Verdiğimiz paradan alışverişin tutarını çıkarınca para üstünü buluruz.'],
      ['kg-g', '34', '1 kilogram 1000 gramdır.'],
      ['yarim-kg', '34', 'Yarım kilogram 500 gram, çeyrek kilogram 250 gramdır.'],
      ['yarim-litre', '34', 'İki yarım litre 1 litre, dört çeyrek litre 1 litre eder.'],
      ['l-ml', '4', '1 litre 1000 mililitredir.'],
      ['km', '4', '1 kilometre 1000 metredir; şehirler arası yolları kilometreyle ölçeriz.'],
      ['cm-mm', '4', '1 santimetre 10 milimetredir.']
    ]
  },
  takvim: {
    ad: 'Takvim', simge: '📅', konu: 'Günler, haftalar, aylar, yıl ve takvim okuma',
    plan: ['🔍 Takvim Sayfası: günler, haftalar ve aylar', '🚂 Gün Treni ve Ay Treni: günleri ve ayları sıraya diz', '🎲 Takvim Yolculuğu: takvimde ileri ve geri say', '🔎 Tarih Dedektifi: tarihi oku ve yaz', '🔐 Sandığın Kilitleri', '⭐ Usta görevi: takvim bilmeceleri'],
    bilgiler: [
      ['takiyuddin', '234', 'Takiyüddin, İstanbul’da gökyüzünü incelemek için rasathane (gözlemevi) kuran Osmanlı bilginidir.'],
      ['hafta-gun', '234', 'Bir hafta 7 gündür.'],
      ['gun-sira', '234', 'Haftanın günleri sırayla: pazartesi, salı, çarşamba, perşembe, cuma, cumartesi, pazar.'],
      ['hafta-sonu', '234', 'Cumartesi ve pazar hafta sonudur.'],
      ['dun-yarin', '234', 'Bugünden bir önceki gün dün, bir sonraki gün yarındır.'],
      ['cuma', '234', 'Cuma, Müslümanların haftalık bayramıdır; cuma namazı öğle vaktinde camide kılınır.'],
      ['yil-ay', '234', 'Bir yıl 12 aydır.'],
      ['ay-sira', '234', 'Ayların sırası: ocak, şubat, mart, nisan, mayıs, haziran, temmuz, ağustos, eylül, ekim, kasım, aralık.'],
      ['ay-ilk-son', '234', 'Yılın ilk ayı ocak, son ayı aralıktır.'],
      ['ay-gun', '34', 'Aylar 30 ya da 31 gün çeker; şubat 28 gün, bazı yıllar 29 gün çeker.'],
      ['yil-gun', '34', 'Bir yıl 365 gündür; şubatın 29 gün çektiği yıl 366 gündür.'],
      ['yil-hafta', '4', 'Bir yıl yaklaşık 52 haftadır.'],
      ['takvim-satir', '234', 'Takvimde her satır bir haftadır; bir sütunda haftanın hep aynı günü vardır.'],
      ['tarih-yaz', '234', 'Tarihi gün, ay, yıl sırasıyla yazarız: 29.11.2026.'],
      ['yedi-gun', '234', 'Bir günden 7 gün sonrası, haftanın yine aynı günüdür.'],
      ['gun-say', '234', 'Takvimde ileri ve geri sayarak kaç gün sonra ya da önce olduğunu buluruz.'],
      ['ay-hafta', '234', 'Bir ay 4 haftadan biraz fazladır.'],
      ['hafta-gune', '34', 'Haftayı güne çevirmek için 7 ile çarparız: 3 hafta 21 gündür.']
    ]
  },
  agac: {
    ad: 'Mevsimler', simge: '🌳', konu: 'Mevsimler, mevsimlerin ayları, hava ve giyim',
    plan: ['🔍 Yıl Çarkı: çark çevrilince çınar mevsimden mevsime geçer', '🍂 Yaprak Fırtınası: ay yapraklarını mevsimin dalına yetiştir', '🎒 Kaşifin Çantası: havaya göre giyin', '🔐 Sandığın Kilitleri', '⭐ Usta görevi: mevsim bilmeceleri'],
    bilgiler: [
      ['mevsim-dort', '234', 'Bir yılda dört mevsim vardır: ilkbahar, yaz, sonbahar ve kış.'],
      ['mevsim-sira', '234', 'Mevsimler hep aynı sırayla gelir: ilkbahar, yaz, sonbahar, kış; sonra yine ilkbahar.'],
      ['mevsim-ay', '234', 'Her mevsim 3 aydır.'],
      ['ay-ilkbahar', '234', 'Mart, nisan ve mayıs ilkbahar aylarıdır.'],
      ['ay-yaz', '234', 'Haziran, temmuz ve ağustos yaz aylarıdır.'],
      ['ay-sonbahar', '234', 'Eylül, ekim ve kasım sonbahar aylarıdır.'],
      ['ay-kis', '234', 'Aralık, ocak ve şubat kış aylarıdır.'],
      ['ilkbahar', '234', 'İlkbaharda havalar ısınır, ağaçlar çiçek açar.'],
      ['yaz', '234', 'Yazın havalar sıcaktır, günler uzundur; ince giyinir, şapka takarız.'],
      ['sonbahar', '234', 'Sonbaharda yapraklar sararıp dökülür, yağmurlar başlar; yağmurluk giyer, şemsiye alırız.'],
      ['kis', '234', 'Kışın hava soğuktur, kar yağar, günler kısadır; mont, atkı, bere ve eldiven giyeriz.']
    ]
  },
  tapinak: {
    ad: 'Romen Rakamları', simge: '🏛️', konu: 'Romen rakamları',
    plan: ['🔍 Taşların Sırrı: I, V ve X ile sayılar kur', '🚪 Mühür Dolapları', '🪔 Kandil Avı', '🕰️ Kırık Kadran', '🔐 Sandığın Kilitleri', '⭐ Usta görevi: ciltleri sıraya diz'],
    bilgiler: [
      ['medrese', '234', 'Medrese, eskiden Müslümanların ilim öğrendiği okuldur; zengin kitaplıkları vardır.'],
      ['romen-ivx', '234', 'Romen rakamlarında I bir, V beş, X on demektir.'],
      ['romen-ekle', '234', 'Büyük rakamın sağına yazılan küçük rakam eklenir: VI altı, XI on birdir.'],
      ['romen-cikar', '234', 'Büyük rakamın soluna yazılan küçük rakam çıkarılır: IV dört, IX dokuzdur.'],
      ['romen-12', '234', 'Saat kadranındaki Romen rakamları: I, II, III, IV, V, VI, VII, VIII, IX, X, XI, XII.'],
      ['romen-uc', '34', 'Bir rakam yan yana en çok üç kez yazılır: üç III’tür, dört IIII değil IV’tür.'],
      ['romen-v', '34', 'V yan yana iki kez yazılmaz: on, VV değil X’tir.'],
      ['romen-20', '34', '13’ten 20’ye: XIII, XIV, XV, XVI, XVII, XVIII, XIX, XX.'],
      ['romen-nerede', '34', 'Romen rakamlarını saat kadranlarında, kitapların cilt ve bölüm numaralarında ve yüzyılları yazarken kullanırız.'],
      ['harezmi', '34', 'Bugün kullandığımız rakamlar (0-9) Hindistan’da doğdu; Müslüman bilgin Harezmî’nin kitaplarıyla dünyaya yayıldı.'],
      ['romen-sifir', '4', 'Romen rakamlarında sıfır yoktur.'],
      ['yuzyil', '4', 'Yüzyılları Romen rakamıyla da yazarız: şu an XXI. (21.) yüzyıldayız.']
    ]
  }
};
