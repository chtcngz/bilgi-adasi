// Mevsimler Adası: dört mevsim döngüsü, mevsimlerin ayları, hava durumu ve giyim (bilgiler.js › agac).
// Her konu bağımsız 4 aşamalı mikro-bölümdür (agac-dersler.js: Keşfet → Örnekler → Birlikte → Pekiştirme):
//   1. Dört Mevsim        (cark)   — Büyük Çınar, Yıl Çarkı sırası, 4 mevsim ve her mevsim 3 ay
//   2. Yaprak Fırtınası   (yaprak) — Ay yapraklarını 4 mevsim dalına sürükle veya dokunarak yerleştir
//   3. Kaşifin Çantası    (canta)  — 4 mevsim sahnesine göre hava durumu ve kıyafet çantası hazırlama
//   4. Sandığın Kilitleri (kilit)  — 11 bilginin tamamı soru olarak
//   5. Büyük Çınar’ın Yılı (usta)  — 4 mevsim boyunca çınarın değişimini takip eden 5 adımlı hikâye yolculuğu
(() => {
  const rnd = n => Math.floor(Math.random() * n);
  const sec = list => list[rnd(list.length)];
  const karistir = list => zamanKesif.karistir(list);
  const dersAl = (id, g) => (typeof agacDersler !== 'undefined' ? agacDersler.modul(id, g) : null);

  const MEVSIMLER = [
    { id: 'ilkbahar', ad: 'İlkbahar', den: 'İlkbahardan', aylar: ['Mart', 'Nisan', 'Mayıs'] },
    { id: 'yaz', ad: 'Yaz', den: 'Yazdan', aylar: ['Haziran', 'Temmuz', 'Ağustos'] },
    { id: 'sonbahar', ad: 'Sonbahar', den: 'Sonbahardan', aylar: ['Eylül', 'Ekim', 'Kasım'] },
    { id: 'kis', ad: 'Kış', den: 'Kıştan', aylar: ['Aralık', 'Ocak', 'Şubat'] }
  ];
  const M_BY_ID = Object.fromEntries(MEVSIMLER.map(m => [m.id, m]));
  const GIYSI_AD = {
    sapka: 'Şapka', tisort: 'Tişört', yagmurluk: 'Yağmurluk', semsiye: 'Şemsiye',
    mont: 'Mont', atki: 'Atkı', bere: 'Bere', eldiven: 'Eldiven', hirka: 'Hırka'
  };

  const yilRozeti = (ctx, metin) => {
    const e = ctx.el('div', 'kz-tur-rozet mv-yil-rozet', ctx.alan);
    e.innerHTML = '<span class="mv-rozet-svg">' + (window.gkSanat?.ikon('yildiz') || '') + '</span><span>' + metin + '</span>';
    return e;
  };

  /* ---------- 1. Dört Mevsim (Yıl Çarkı ve Büyük Çınar) ---------- */
  function carkGorev(ctx, id, on = '') {
    ctx.yeni();

    if (id === 'mevsim-dort') {
      ctx.arka('mevsim', { mevsim: 'ilkbahar' });
      const satir = ctx.yer(ctx.el('div', 'mv-oyun-ikili'), 50, 50);
      ctx.el('div', 'mv-oyun-agac', satir, cizim.cinarAgaci('ilkbahar'));
      ctx.el('div', 'mv-oyun-cark', satir, cizim.mevsimCarki());
      ctx.soyle(on + 'Yıl Çarkı’na bak! Bir yılda toplam kaç mevsim vardır?');
      ctx.secenek('4 mevsim', ['3 mevsim', '6 mevsim']);
      return;
    }

    if (id === 'mevsim-sira') {
      const idx = on ? 3 : rnd(4);
      const aktif = MEVSIMLER[idx];
      const sonraki = MEVSIMLER[(idx + 1) % 4];
      ctx.arka('mevsim', { mevsim: aktif.id });
      const satir = ctx.yer(ctx.el('div', 'mv-oyun-ikili'), 50, 50);
      const agacEl = ctx.el('div', 'mv-oyun-agac', satir, cizim.cinarAgaci(aktif.id));
      const carkEl = ctx.el('div', 'mv-oyun-cark', satir, cizim.mevsimCarki(aktif.id));
      const donustur = () => {
        ctx.arka('mevsim', { mevsim: sonraki.id });
        agacEl.innerHTML = cizim.cinarAgaci(sonraki.id);
        const w = carkEl.querySelector('.ba-season-wheel-wrap');
        if (w) w.dataset.mevsim = sonraki.id;
        else carkEl.innerHTML = cizim.mevsimCarki(sonraki.id);
      };
      const yanlislar = karistir(MEVSIMLER.filter(m => m.id !== sonraki.id && m.id !== aktif.id).map(m => m.ad));
      ctx.soyle(on + aktif.den + ' hemen sonra hangi mevsim gelir?');
      ctx.secenek(sonraki.ad, yanlislar, { dogru: donustur, duzelt: donustur });
      return;
    }

    // mevsim-ay
    ctx.arka('mevsim', { mevsim: 'yaz' });
    const satir = ctx.yer(ctx.el('div', 'mv-oyun-ikili'), 50, 50);
    ctx.el('div', 'mv-oyun-cark', satir, cizim.mevsimCarki());
    const tablo = ctx.el('div', 'mv-oyun-boncuk-kart', satir);
    MEVSIMLER.forEach(m => {
      ctx.el('div', 'mv-boncuk-satir ' + m.id, tablo,
        '<strong>' + m.ad + '</strong><span class="mv-boncuklar">' +
        '<i class="mv-boncuk nokta">1</i><i class="mv-boncuk nokta">2</i><i class="mv-boncuk nokta">3</i>' +
        '</span>');
    });
    ctx.soyle(on + 'Her mevsim kaç aydır?');
    ctx.secenek('3 ay', ['4 ay', '6 ay']);
  }

  /* ---------- 2. Yaprak Fırtınası (Aylar ve Mevsimler) ---------- */
  function yaprakGorev(ctx, id, on = '') {
    ctx.yeni();

    if (id === 'mevsim-ay') {
      const m = sec(MEVSIMLER);
      ctx.arka('mevsim', { mevsim: m.id });
      const kart = ctx.yer(ctx.el('div', 'mv-oyun-yaprak-kart ' + m.id), 50, 50);
      ctx.el('strong', '', kart, m.ad + ' Dalı');
      const sira = ctx.el('div', 'mv-ornek-yapraklar', kart);
      m.aylar.forEach(ay => ctx.el('span', 'mv-yaprak-orta', sira, cizim.yaprak(m.id, ay)));
      ctx.soyle(on + m.ad + ' dalındaki ay yapraklarına bak! Her mevsimde kaç ay vardır?');
      ctx.secenek('3 ay', ['2 ay', '4 ay']);
      return;
    }

    const hedefId = id.replace('ay-', '');
    const hedefM = M_BY_ID[hedefId] || MEVSIMLER[0];
    const ayAd = sec(hedefM.aylar);
    ctx.arka('mevsim', { mevsim: 'sonbahar' });

    const yaprakBtn = ctx.parca(
      ctx.yer(ctx.el('button', 'mv-ucan-yaprak', null, cizim.yaprak('belirsiz', ayAd)), 50, 26),
      ayAd
    );
    yaprakBtn.type = 'button';
    yaprakBtn.setAttribute('aria-label', ayAd + ' yaprağı');

    const dalKutu = ctx.el('div', 'mv-oyun-dallar', ctx.alan);
    const dallar = new Map();
    let bitti = false;

    const yerlestir = mId => {
      if (bitti) return;
      bitti = true;
      yaprakBtn.classList.add('gitti');
      const dal = dallar.get(mId);
      const dogruDal = dallar.get(hedefId);
      if (mId === hedefId) {
        dal.classList.add('dogru');
        dal.querySelector('.mv-oyun-dal-aylar').textContent = hedefM.aylar.join(' · ');
        dal.querySelector('.mv-oyun-dal-aylar').hidden = false;
        ctx.cevap(true, { mesaj: ayAd + ' ayı ' + hedefM.ad.toLocaleLowerCase('tr-TR') + ' mevsimindedir!' });
      } else {
        dal.classList.add('yanlis');
        ctx.cevap(false, {
          aciklama: ayAd + ', ' + hedefM.ad.toLocaleLowerCase('tr-TR') + ' ayıdır. ' + ctx.bilgi(id),
          duzelt: () => {
            dogruDal.classList.add('dogru');
            dogruDal.querySelector('.mv-oyun-dal-aylar').textContent = hedefM.aylar.join(' · ');
            dogruDal.querySelector('.mv-oyun-dal-aylar').hidden = false;
          }
        });
      }
    };

    MEVSIMLER.forEach(m => {
      const h = ctx.btn(dalKutu, '', () => yerlestir(m.id), 'mv-oyun-dal ' + m.id);
      h.innerHTML =
        '<span class="mv-oyun-dal-svg">' + cizim.cinarAgaci(m.id) + '</span>' +
        '<strong>' + m.ad + '</strong>' +
        '<small class="mv-oyun-dal-aylar" hidden></small>';
      h.dataset.hedef = '';
      dallar.set(m.id, h);
    });

    ctx.soyle(on + ayAd + ' yaprağı hangi mevsimin dalına konar? Yaprağı doğru dala sürükle ya da dala dokun!');
    ctx.coz = d => yerlestir(d ? hedefId : MEVSIMLER.find(m => m.id !== hedefId).id);
  }

  /* ---------- 3. Kaşifin Çantası (Hava Durumu ve Giyim) ---------- */
  function cantaGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('mevsim', { mevsim: id });

    if (id === 'ilkbahar') {
      const satir = ctx.yer(ctx.el('div', 'mv-oyun-ikili'), 50, 50);
      ctx.el('div', 'mv-oyun-agac', satir, cizim.cinarAgaci('ilkbahar'));
      ctx.el('div', 'mv-oyun-hirka-kart', satir,
        '<span class="mv-oyun-giysi-tek">' + cizim.giysi('hirka') + '</span>' +
        '<strong>İlkbahar</strong>');
      ctx.soyle(on + 'Çiçeklenen Büyük Çınar’a bak! İlkbaharda doğada neler olur?');
      ctx.secenek(
        'Havalar ısınır, ağaçlar çiçek açar',
        ['Kar yağar, günler kısalır', 'Yapraklar sararıp dökülür']
      );
      return;
    }

    // Yaz, Sonbahar ve Kış için etkileşimli Kaşifin Çantası (sürükle ya da dokun, 2 uygun eşyayı yerleştir!)
    const ayar = {
      yaz: {
        soru: 'Yazın hava sıcaktır ve günler uzundur! Çantaya uygun 2 eşyayı koy.',
        dogrular: ['tisort', 'sapka'],
        yanlislar: ['mont', 'semsiye'],
        mesaj: 'Harika! Yazın ince tişört giyer, güneşten korunmak için şapka takarız!'
      },
      sonbahar: {
        soru: 'Sonbaharda yapraklar sararıp dökülür, yağmur başlar! Çantaya uygun 2 eşyayı koy.',
        dogrular: ['yagmurluk', 'semsiye'],
        yanlislar: ['tisort', 'eldiven'],
        mesaj: 'Süper! Sonbahar yağmurunda yağmurluk giyer, şemsiye alırız!'
      },
      kis: {
        soru: 'Kışın hava soğuktur, kar yağar ve günler kısadır! Çantaya uygun 2 eşyayı koy.',
        dogrular: karistir(['mont', 'atki', 'bere', 'eldiven']).slice(0, 2),
        yanlislar: ['tisort', 'sapka'],
        mesaj: 'Aferin! Kışın soğukta kalın giyinip sıcacık kalırız!'
      }
    }[id];

    const satir = ctx.yer(ctx.el('div', 'mv-oyun-ikili'), 50, 52);
    ctx.el('div', 'mv-oyun-agac', satir, cizim.cinarAgaci(id));
    const cantaKart = ctx.el('div', 'mv-oyun-canta', satir,
      '<div class="mv-oyun-canta-svg">' + cizim.canta() + '</div>' +
      '<div class="mv-oyun-canta-ici"><span class="mv-canta-bos">0 / 2 eşya</span></div>');

    const iciEl = cantaKart.querySelector('.mv-oyun-canta-ici');
    const konan = new Set();
    let bitti = false;

    const guncelle = () => {
      if (!konan.size) {
        iciEl.innerHTML = '<span class="mv-canta-bos">0 / 2 eşya</span>';
        return;
      }
      iciEl.innerHTML = [...konan].map(t => '<span class="mv-canta-parca">' + cizim.giysi(t) + '</span>').join('');
    };

    const secenekler = karistir([...ayar.dogrular, ...ayar.yanlislar]);
    const butonMap = new Map();

    const secEsya = tur => {
      if (bitti || konan.has(tur)) return;
      const b = butonMap.get(tur);
      if (ayar.dogrular.includes(tur)) {
        konan.add(tur);
        b.classList.add('dogru');
        b.disabled = true;
        guncelle();
        playCue('pop');
        if (konan.size >= 2) {
          bitti = true;
          ctx.cevap(true, { mesaj: ayar.mesaj });
        } else {
          ctx.mesaj('Harika! Bir uygun eşya daha seç.', 'iyi', 'yildiz');
        }
      } else {
        bitti = true;
        b.classList.add('yanlis');
        ctx.cevap(false, {
          aciklama: GIYSI_AD[tur] + ' bu mevsime uygun değil. ' + ctx.bilgi(id),
          duzelt: () => {
            konan.clear();
            ayar.dogrular.forEach(d => {
              konan.add(d);
              butonMap.get(d)?.classList.add('dogru');
            });
            guncelle();
          }
        });
      }
    };

    secenekler.forEach(tur => {
      const b = ctx.btn(ctx.tepsi, '', () => secEsya(tur), 'mv-giysi-btn');
      b.innerHTML = '<span class="mv-giysi-btn-svg">' + cizim.giysi(tur) + '</span><span>' + GIYSI_AD[tur] + '</span>';
      butonMap.set(tur, b);
    });

    ctx.soyle(on + ayar.soru);
    ctx.coz = d => {
      if (d) { ayar.dogrular.forEach(t => secEsya(t)); }
      else secEsya(ayar.yanlislar[0]);
    };
  }

  /* ---------- Usta görevi: Büyük Çınar’ın Yılı (5 adım) ---------- */
  const USTA_ADIMLAR = ['ilkbahar', 'ay-yaz', 'sonbahar', 'ay-kis', 'mevsim-sira'];
  function ustaGorev(ctx, id) {
    const n = Math.max(1, USTA_ADIMLAR.indexOf(id) + 1);
    const on = 'Büyük Çınar’ın Yılı ' + n + '/5: ';
    if (id === 'ilkbahar' || id === 'sonbahar') {
      cantaGorev(ctx, id, on);
      yilRozeti(ctx, 'Büyük Çınar’ın Yılı · ' + n + ' / 5');
      return;
    }
    if (id === 'ay-yaz' || id === 'ay-kis') {
      yaprakGorev(ctx, id, on);
      yilRozeti(ctx, 'Büyük Çınar’ın Yılı · ' + n + ' / 5');
      return;
    }
    carkGorev(ctx, id, on);
    yilRozeti(ctx, 'Büyük Çınar’ın Yılı · ' + n + ' / 5');
  }

  /* ---------- Sandığın Kilitleri (11 bilginin tamamı) ---------- */
  const KILIT_SORU = {
    'mevsim-dort': ['Bir yılda kaç mevsim vardır?', ['4 mevsim', '3 mevsim', '6 mevsim']],
    'mevsim-sira': ['Mevsimlerin doğru sırası hangisidir?', ['İlkbahar, yaz, sonbahar, kış', 'Yaz, kış, ilkbahar, sonbahar', 'Kış, sonbahar, yaz, ilkbahar']],
    'mevsim-ay': ['Her mevsim kaç aydır?', ['3 ay', '4 ay', '6 ay']],
    'ay-ilkbahar': ['Hangileri ilkbahar aylarıdır?', ['Mart, nisan ve mayıs', 'Haziran, temmuz ve ağustos', 'Eylül, ekim ve kasım']],
    'ay-yaz': ['Hangileri yaz aylarıdır?', ['Haziran, temmuz ve ağustos', 'Mart, nisan ve mayıs', 'Aralık, ocak ve şubat']],
    'ay-sonbahar': ['Hangileri sonbahar aylarıdır?', ['Eylül, ekim ve kasım', 'Aralık, ocak ve şubat', 'Mart, nisan ve mayıs']],
    'ay-kis': ['Hangileri kış aylarıdır?', ['Aralık, ocak ve şubat', 'Eylül, ekim ve kasım', 'Haziran, temmuz ve ağustos']],
    ilkbahar: ['İlkbaharda doğada neler olur?', ['Havalar ısınır, ağaçlar çiçek açar', 'Kar yağar, günler kısalır', 'Yapraklar sararıp dökülür']],
    yaz: ['Yazın hava ve günler nasıldır?', ['Hava sıcak, günler uzundur', 'Hava soğuk, kar yağar', 'Yapraklar dökülür, yağmur yağar']],
    sonbahar: ['Sonbaharda yapraklar sararıp yağmurlar başlayınca ne giyeriz?', ['Yağmurluk giyer, şemsiye alırız', 'Kısa kollu tişört ve şapka', 'Kar botu ve kalın eldiven']],
    kis: ['Kışın hava soğuk ve karlıyken neler giyeriz?', ['Mont, atkı, bere ve eldiven', 'Tişört ve hasır şapka', 'İnce yazlık giysiler']]
  };

  // Bölüm 6 painted badges: map island + 5 stations (assets/images/genel-kultur/mevsimler/)
  const RESIM = 'assets/images/genel-kultur/mevsimler/';
  const ROZET = id => RESIM + 'duraklar/' + {
    cark: '01-dort-mevsim',
    yaprak: '02-yaprak-firtinasi',
    canta: '03-kasifin-cantasi',
    kilit: '04-kilitler',
    usta: '05-buyuk-cinarin-yili'
  }[id] + '.svg';
  const rozetli = adim => ({ ...adim, resim: ROZET(adim.id) });

  zamanKesif.kaydet('agac', {
    arka: 'mevsim', resim: RESIM + 'harita-mevsimler.webp',
    adimlar: () => [
      {
        id: 'cark', ad: 'Dört Mevsim', simge: '🌳', arka: 'mevsim', arkaSecenek: { mevsim: 'ilkbahar' },
        ders: gg => dersAl('cark', gg),
        gorev: carkGorev,
        bilgiler: () => karistir(['mevsim-dort', 'mevsim-sira', 'mevsim-ay'])
      },
      {
        id: 'yaprak', ad: 'Yaprak Fırtınası', simge: '🍂', arka: 'mevsim', arkaSecenek: { mevsim: 'sonbahar' },
        ders: gg => dersAl('yaprak', gg),
        gorev: yaprakGorev,
        bilgiler: () => karistir(['ay-ilkbahar', 'ay-yaz', 'ay-sonbahar', 'ay-kis', 'mevsim-ay'])
      },
      {
        id: 'canta', ad: 'Kaşifin Çantası', simge: '🎒', arka: 'mevsim', arkaSecenek: { mevsim: 'yaz' },
        ders: gg => dersAl('canta', gg),
        gorev: cantaGorev,
        bilgiler: () => karistir(['ilkbahar', 'yaz', 'sonbahar', 'kis'])
      },
      zamanKesif.kilitAdimi(KILIT_SORU),
      {
        id: 'usta', ad: 'Büyük Çınar’ın Yılı', simge: '⭐', tur: 'usta', arka: 'mevsim', arkaSecenek: { mevsim: 'ilkbahar' }, tekrarYok: true,
        gorev: ustaGorev,
        bilgiler: () => [...USTA_ADIMLAR]
      }
    ].map(rozetli)
  });
})();
