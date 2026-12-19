// Takvim Adası: günler, haftalar, aylar, yıl, Takiyüddin ve takvim okuma (bilgiler.js › takvim).
// Her konu bağımsız 4 aşamalı mikro-bölümdür (takvim-dersler.js: Keşfet → Örnekler → Birlikte → Pekiştirme):
//   1. Günler ve Hafta         (gunler)  — Gün Treni, hafta sonu vagonları, dün-bugün-yarın, Cuma, haftayı güne çevirme
//   2. Aylar ve Bir Yıl        (aylar)   — Ay Treni, 12 ay tablosu, Takiyüddin’in rasathanesi, Şubat 28/29 ve yıl gün/haftası
//   3. Takvim Okuma            (sayfa)   — Canlı tıklanabilir takvim sayfası, 7 gün sonrası, ileri-geri sayma, tarih yazma
//   4. Sandığın Kilitleri      (kilit)   — 18 bilginin tamamı soru olarak
//   5. Takiyüddin’in Gözlemevi (usta)    — 5 adımlı hikâyeli usta görevi
(() => {
  const rnd = n => Math.floor(Math.random() * n);
  const sec = list => list[rnd(list.length)];
  const karistir = list => zamanKesif.karistir(list);
  const dersAl = (id, g) => (typeof takvimDersler !== 'undefined' ? takvimDersler.modul(id, g) : null);

  const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  const GUN_KISA = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const TAKVIMLER = [
    { ad: 'Mayıs 2026', kisa: 'Mayıs', gunSayisi: 31, baslangic: 4 },
    { ad: 'Kasım 2025', kisa: 'Kasım', gunSayisi: 30, baslangic: 5 },
    { ad: 'Nisan 2026', kisa: 'Nisan', gunSayisi: 30, baslangic: 2 }
  ];
  const TARIHLER = [
    [29, 11, 'Kasım', 2026],
    [23, 4, 'Nisan', 2026],
    [19, 5, 'Mayıs', 2026],
    [15, 1, 'Ocak', 2026],
    [18, 3, 'Mart', 2026]
  ];
  const pad2 = n => String(n).padStart(2, '0');

  const gozlemRozeti = (ctx, metin) => {
    const e = ctx.el('div', 'kz-tur-rozet tk-gozlem-rozet', ctx.alan);
    e.innerHTML = '<span class="tk-rozet-svg">' + (window.gkSanat?.ikon('yildiz') || '') + '</span><span>' + metin + '</span>';
    return e;
  };

  // Sahne içi canlı duvar takvimi oluşturucu (Bölüm 5: tam ön cephe iri spiral masa takvimi)
  function sahneTakvimKur(ctx, ay, { satir = -1, sutun = -1, isaretli = null, tiklanir = false, onSec = null } = {}) {
    if (cizim.temali?.('takvim')) {
      const kart = ctx.yer(ctx.el('div', 'tk-oyun-takvim ba-takvim-sahne', null, cizim.takvimSayfa(ay)), 50, 50);
      const grid = kart.querySelector('.ba-calendar-grid-slot');
      const satirSayisi = Math.ceil((ay.baslangic + ay.gunSayisi) / 7);
      grid.style.setProperty('--cal-rows', String(satirSayisi));
      GUN_KISA.forEach((gAd, i) => {
        ctx.el('span', 'ba-cal-weekday tk-gun-bas' + (i >= 5 ? ' is-weekend sonu' : '') + (sutun === i ? ' sutun' : ''), grid, gAd);
      });
      const hucreler = new Map();
      for (let i = 0; i < ay.baslangic; i++) ctx.el('span', 'tk-bos', grid);
      for (let d = 1; d <= ay.gunSayisi; d++) {
        const idx = ay.baslangic + d - 1;
        const sat = Math.floor(idx / 7);
        const sut = idx % 7;
        const cls = 'ba-cal-day tk-hucre' + (sut >= 5 ? ' is-weekend sonu' : '') + (sat === satir ? ' satir' : '') + (sut === sutun ? ' sutun' : '') + (isaretli === d ? ' is-start secili' : '');
        const cell = tiklanir
          ? ctx.btn(grid, String(d), () => onSec?.(d, cell), cls)
          : ctx.el('span', cls, grid, String(d));
        cell.dataset.gun = d;
        hucreler.set(d, cell);
      }
      return { kart, grid, hucreler };
    }
    const kart = ctx.yer(ctx.el('div', 'tk-oyun-takvim'), 50, 50);
    ctx.el('div', 'tk-takvim-ust', kart, '<span>' + ay.ad + '</span>');
    const grid = ctx.el('div', 'tk-takvim-grid', kart);
    GUN_KISA.forEach((gAd, i) => {
      ctx.el('span', 'tk-gun-bas' + (i >= 5 ? ' sonu' : '') + (sutun === i ? ' sutun' : ''), grid, gAd);
    });
    const hucreler = new Map();
    for (let i = 0; i < ay.baslangic; i++) ctx.el('span', 'tk-bos', grid);
    for (let d = 1; d <= ay.gunSayisi; d++) {
      const idx = ay.baslangic + d - 1;
      const sat = Math.floor(idx / 7);
      const sut = idx % 7;
      const cls = 'tk-hucre' + (sut >= 5 ? ' sonu' : '') + (sat === satir ? ' satir' : '') + (sut === sutun ? ' sutun' : '') + (isaretli === d ? ' secili' : '');
      const cell = tiklanir
        ? ctx.btn(grid, String(d), () => onSec?.(d, cell), cls)
        : ctx.el('span', cls, grid, String(d));
      cell.dataset.gun = d;
      hucreler.set(d, cell);
    }
    return { kart, grid, hucreler };
  }

  /* ---------- 1. Günler ve Hafta (Gün Treni) ---------- */
  function gunlerGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('rasathane');

    if (id === 'hafta-gun') {
      const tren = ctx.yer(ctx.el('div', 'tk-oyun-tren yedi'), 50, 50);
      ctx.el('span', 'tk-loko', tren, cizim.trenLokomotif());
      GUNLER.forEach((ad, i) => {
        ctx.el('span', 'tk-vagon-statik', tren, cizim.trenVagon(ad, i >= 5 ? 'altin' : 'turkuaz'));
      });
      ctx.soyle(on + 'Gün Treni’ne bak! Bir haftada kaç gün vardır?');
      ctx.secenek('7 gün', ['5 gün', '10 gün']);
      return;
    }

    if (id === 'gun-sira') {
      const bas = rnd(4); // 0..3 -> 4 ardışık gün
      const pencere = GUNLER.slice(bas, bas + 4);
      const eksikIdx = 1 + rnd(2); // 1 veya 2 (ortada boş vagon)
      const dogruGun = pencere[eksikIdx];
      const tren = ctx.yer(ctx.el('div', 'tk-oyun-tren'), 50, 50);
      ctx.el('span', 'tk-loko', tren, cizim.trenLokomotif());
      let bosEl = null;
      pencere.forEach((ad, i) => {
        if (i === eksikIdx) {
          bosEl = ctx.el('span', 'tk-vagon-statik tk-bos-vagon', tren, cizim.trenVagon('?', 'bos'));
        } else {
          ctx.el('span', 'tk-vagon-statik', tren, cizim.trenVagon(ad, 'turkuaz'));
        }
      });
      const yanlislar = karistir(GUNLER.filter(gAd => !pencere.includes(gAd))).slice(0, 2);
      ctx.soyle(on + 'Gün Treni’ndeki boş vagona hangi gün gelmelidir?');
      ctx.secenek(dogruGun, yanlislar, {
        dogru: () => { if (bosEl) bosEl.innerHTML = cizim.trenVagon(dogruGun, 'altin', true); },
        duzelt: () => { if (bosEl) bosEl.innerHTML = cizim.trenVagon(dogruGun, 'altin', true); }
      });
      return;
    }

    if (id === 'hafta-sonu') {
      const tren = ctx.yer(ctx.el('div', 'tk-oyun-tren yedi'), 50, 52);
      ctx.el('span', 'tk-loko', tren, cizim.trenLokomotif());
      const secilenler = new Set();
      const butonlar = new Map();
      let bitti = false;

      const secGun = ad => {
        if (bitti) return;
        const b = butonlar.get(ad);
        if (ad === 'Cumartesi' || ad === 'Pazar') {
          if (secilenler.has(ad)) return;
          secilenler.add(ad);
          b.innerHTML = cizim.trenVagon(ad, 'altin', true);
          playCue('pop');
          if (secilenler.size === 2) {
            bitti = true;
            ctx.cevap(true, { mesaj: 'Harika! Cumartesi ve Pazar hafta sonudur!' });
          } else {
            ctx.mesaj('Bir hafta sonu günü daha var! Onu da seç.', 'iyi', 'yildiz');
          }
        } else {
          bitti = true;
          b.innerHTML = cizim.trenVagon(ad, 'mercan', false);
          ctx.cevap(false, {
            duzelt: () => {
              butonlar.get('Cumartesi').innerHTML = cizim.trenVagon('Cumartesi', 'altin', true);
              butonlar.get('Pazar').innerHTML = cizim.trenVagon('Pazar', 'altin', true);
            }
          });
        }
      };

      GUNLER.forEach(ad => {
        const b = ctx.btn(tren, '', () => secGun(ad), 'tk-vagon-btn');
        b.innerHTML = cizim.trenVagon(ad, 'krem');
        b.setAttribute('aria-label', ad);
        butonlar.set(ad, b);
      });
      ctx.soyle(on + 'Hafta sonu günleri hangileridir? İki hafta sonu vagonuna da dokun!');
      ctx.coz = d => {
        if (d) { secGun('Cumartesi'); secGun('Pazar'); }
        else secGun('Salı');
      };
      return;
    }

    if (id === 'dun-yarin') {
      const bugunIdx = rnd(7);
      const sorYarin = Math.random() < 0.5;
      const dunIdx = (bugunIdx + 6) % 7;
      const yarinIdx = (bugunIdx + 1) % 7;
      const dogruGun = sorYarin ? GUNLER[yarinIdx] : GUNLER[dunIdx];
      const uclu = ctx.yer(ctx.el('div', 'tk-oyun-yapraklar'), 50, 50);
      const dunKutu = ctx.el('div', 'tk-oyun-yaprak', uclu, cizim.takvimYaprak(sorYarin ? GUNLER[dunIdx] : '?', 'DÜN', sorYarin ? 'Önceki gün' : '?'));
      ctx.el('div', 'tk-oyun-yaprak vurgu', uclu, cizim.takvimYaprak(GUNLER[bugunIdx], 'BUGÜN', 'Şimdi'));
      const yarinKutu = ctx.el('div', 'tk-oyun-yaprak', uclu, cizim.takvimYaprak(sorYarin ? '?' : GUNLER[yarinIdx], 'YARIN', sorYarin ? '?' : 'Sonraki gün'));
      const hedefKutu = sorYarin ? yarinKutu : dunKutu;
      const yanlislar = karistir(GUNLER.filter(gAd => gAd !== dogruGun && gAd !== GUNLER[bugunIdx])).slice(0, 2);
      ctx.soyle(on + 'Bugün ' + GUNLER[bugunIdx] + ' ise ' + (sorYarin ? 'yarın' : 'dün') + ' hangi gündür?');
      ctx.secenek(dogruGun, yanlislar, {
        dogru: () => { hedefKutu.innerHTML = cizim.takvimYaprak(dogruGun, sorYarin ? 'YARIN' : 'DÜN', 'Doğru!'); },
        duzelt: () => { hedefKutu.innerHTML = cizim.takvimYaprak(dogruGun, sorYarin ? 'YARIN' : 'DÜN', 'Doğrusu'); }
      });
      return;
    }

    if (id === 'cuma') {
      const satir = ctx.yer(ctx.el('div', 'tk-oyun-ikili'), 50, 50);
      ctx.el('div', 'tk-oyun-cami', satir, cizim.cami());
      ctx.el('div', 'tk-oyun-yaprak', satir, cizim.takvimYaprak('?', 'BAYRAM', 'Öğle namazı'));
      ctx.soyle(on + 'Müslümanların haftalık bayramı olan ve öğle vaktinde camide namazı kılınan gün hangisidir?');
      ctx.secenek('Cuma', ['Pazartesi', 'Perşembe'], {
        dogru: () => { satir.lastChild.innerHTML = cizim.takvimYaprak('Cuma', 'BAYRAM', 'Öğle namazı'); },
        duzelt: () => { satir.lastChild.innerHTML = cizim.takvimYaprak('Cuma', 'BAYRAM', 'Öğle namazı'); }
      });
      return;
    }

    // hafta-gune (3-4. sınıf)
    const hafta = sec([2, 3, 4]);
    const gunSayi = hafta * 7;
    const kart = ctx.yer(ctx.el('div', 'tk-oyun-kart'), 50, 48);
    ctx.el('div', 'tk-oyun-kart-baslik', kart, hafta + ' Hafta = ? Gün');
    const serit = ctx.el('div', 'tk-carpim-serit', kart);
    for (let i = 1; i <= hafta; i++) {
      ctx.el('span', 'tk-hafta-hap', serit, i + '. hafta · 7 gün');
    }
    ctx.soyle(on + hafta + ' hafta toplam kaç gündür?');
    ctx.secenek(gunSayi + ' gün', [(hafta * 5) + ' gün', (gunSayi + 7) + ' gün']);
  }

  /* ---------- 2. Aylar ve Bir Yıl (Ay Treni ve Rasathane) ---------- */
  function aylarGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('rasathane');

    if (id === 'yil-ay') {
      const pano = ctx.yer(ctx.el('div', 'tk-oyun-ay-tablo'), 50, 50);
      AYLAR.forEach((ad, i) => {
        ctx.el('span', 'tk-ay-kart' + (i === 0 || i === 11 ? ' altin' : ''), pano, '<small>' + (i + 1) + '.</small><b>' + ad + '</b>');
      });
      ctx.soyle(on + 'Bir yılda toplam kaç ay vardır?');
      ctx.secenek('12 ay', ['7 ay', '10 ay']);
      return;
    }

    if (id === 'ay-sira') {
      const bas = rnd(9); // 0..8 -> 4 ardışık ay
      const pencere = AYLAR.slice(bas, bas + 4);
      const eksikIdx = 1 + rnd(2);
      const dogruAy = pencere[eksikIdx];
      const tren = ctx.yer(ctx.el('div', 'tk-oyun-tren'), 50, 50);
      ctx.el('span', 'tk-loko', tren, cizim.trenLokomotif());
      let bosEl = null;
      pencere.forEach((ad, i) => {
        if (i === eksikIdx) {
          bosEl = ctx.el('span', 'tk-vagon-statik tk-bos-vagon', tren, cizim.trenVagon('?', 'bos'));
        } else {
          ctx.el('span', 'tk-vagon-statik', tren, cizim.trenVagon(ad, 'turkuaz'));
        }
      });
      const yanlislar = karistir(AYLAR.filter(a => !pencere.includes(a))).slice(0, 2);
      ctx.soyle(on + 'Ay Treni’ndeki boş vagona hangi ay gelmelidir?');
      ctx.secenek(dogruAy, yanlislar, {
        dogru: () => { if (bosEl) bosEl.innerHTML = cizim.trenVagon(dogruAy, 'altin', true); },
        duzelt: () => { if (bosEl) bosEl.innerHTML = cizim.trenVagon(dogruAy, 'altin', true); }
      });
      return;
    }

    if (id === 'ay-ilk-son') {
      const ilkSor = Math.random() < 0.5;
      const dogru = ilkSor ? 'Ocak' : 'Aralık';
      const yanlis = ilkSor ? ['Şubat', 'Mart'] : ['Kasım', 'Ocak'];
      const satir = ctx.yer(ctx.el('div', 'tk-oyun-ikili'), 50, 50);
      const ilkYaprak = ctx.el('div', 'tk-oyun-yaprak', satir, cizim.takvimYaprak(ilkSor ? '?' : '1. Ay', ilkSor ? 'İLK AY' : 'OCAK', ilkSor ? '?' : 'İlk ay'));
      const sonYaprak = ctx.el('div', 'tk-oyun-yaprak', satir, cizim.takvimYaprak(ilkSor ? '12. Ay' : '?', ilkSor ? 'ARALIK' : 'SON AY', ilkSor ? 'Son ay' : '?'));
      const hedef = ilkSor ? ilkYaprak : sonYaprak;
      ctx.soyle(on + (ilkSor ? 'Yılın ilk ayı hangisidir?' : 'Yılın son ayı hangisidir?'));
      ctx.secenek(dogru, yanlis, {
        dogru: () => { hedef.innerHTML = cizim.takvimYaprak(ilkSor ? '1. Ay' : '12. Ay', dogru.toLocaleUpperCase('tr-TR'), ilkSor ? 'İlk ay' : 'Son ay'); },
        duzelt: () => { hedef.innerHTML = cizim.takvimYaprak(ilkSor ? '1. Ay' : '12. Ay', dogru.toLocaleUpperCase('tr-TR'), ilkSor ? 'İlk ay' : 'Son ay'); }
      });
      return;
    }

    if (id === 'ay-hafta') {
      sahneTakvimKur(ctx, TAKVIMLER[2], { satir: 1 });
      ctx.soyle(on + 'Bir ayda ne kadar hafta vardır?');
      ctx.secenek('4 haftadan biraz fazla', ['Tam 2 hafta', 'Tam 12 hafta']);
      return;
    }

    if (id === 'takiyuddin') {
      const r = ctx.yer(ctx.el('div', 'tk-oyun-rasathane', null, cizim.rasathane()), 50, 50);
      ctx.soyle(on + 'İstanbul’da gökyüzünü incelemek için rasathane kuran Osmanlı bilgini kimdir?');
      ctx.secenek('Takiyüddin', ['Pîrî Reis', 'Mimar Sinan'], {
        dogru: () => r.classList.add('parlak')
      });
      return;
    }

    if (id === 'ay-gun') {
      const satir = ctx.yer(ctx.el('div', 'tk-oyun-ikili'), 50, 50);
      ctx.el('div', 'tk-oyun-yaprak', satir, cizim.takvimYaprak('30-31', 'AYLAR', 'Çoğu ay'));
      const subat = ctx.el('div', 'tk-oyun-yaprak vurgu', satir, cizim.takvimYaprak('?', 'ŞUBAT', 'En kısa ay'));
      ctx.soyle(on + 'Aylar 30 ya da 31 gün çeker. Peki en kısa ay olan Şubat kaç gün çeker?');
      ctx.secenek('28 gün, bazı yıllar 29 gün', ['Her zaman 30 gün', 'Her zaman 31 gün'], {
        dogru: () => { subat.innerHTML = cizim.takvimYaprak('28 / 29', 'ŞUBAT', 'Doğru!'); },
        duzelt: () => { subat.innerHTML = cizim.takvimYaprak('28 / 29', 'ŞUBAT', '28 veya 29'); }
      });
      return;
    }

    if (id === 'yil-gun') {
      const satir = ctx.yer(ctx.el('div', 'tk-oyun-ikili'), 50, 50);
      ctx.el('div', 'tk-oyun-rasathane kucuk', satir, cizim.rasathane());
      const kart = ctx.el('div', 'tk-oyun-yaprak vurgu', satir, cizim.takvimYaprak('?', '1 YIL', '12 ay'));
      ctx.soyle(on + 'Bir yıl kaç gündür?');
      ctx.secenek('365 gün (Şubat 29 olunca 366)', ['300 gün', '120 gün'], {
        dogru: () => { kart.innerHTML = cizim.takvimYaprak('365', '1 YIL', 'Artık: 366'); },
        duzelt: () => { kart.innerHTML = cizim.takvimYaprak('365', '1 YIL', 'Artık: 366'); }
      });
      return;
    }

    // yil-hafta (4. sınıf)
    const kart = ctx.yer(ctx.el('div', 'tk-oyun-kart'), 50, 48);
    ctx.el('div', 'tk-oyun-kart-baslik', kart, '1 Yıl ≈ ? Hafta');
    ctx.el('div', 'tk-oyun-kart-alt', kart, '12 Ay · 365 Gün');
    ctx.soyle(on + 'Bir yıl yaklaşık kaç haftadır?');
    ctx.secenek('52 hafta', ['12 hafta', '30 hafta']);
  }

  /* ---------- 3. Takvim Okuma ve Tarih Yazma ---------- */
  function sayfaGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('rasathane');

    if (id === 'takvim-satir') {
      const satirSor = Math.random() < 0.5;
      const ay = sec(TAKVIMLER);
      if (satirSor) {
        sahneTakvimKur(ctx, ay, { satir: 2 });
        ctx.soyle(on + 'Takvimde renkli işaretlenen bu satır neyi gösterir?');
        ctx.secenek('Bir haftayı (7 günü)', ['Bir yılı', 'Bir ayı']);
      } else {
        sahneTakvimKur(ctx, ay, { sutun: 2 });
        ctx.soyle(on + 'Takvimde işaretli bu sütunda ne vardır?');
        ctx.secenek('Haftanın hep aynı günü', ['Bütün aylar', 'Farklı yıllar']);
      }
      return;
    }

    if (id === 'yedi-gun') {
      const ay = sec(TAKVIMLER);
      const bas = 3 + rnd(15); // 3..17 -> bas + 7 <= 24
      const hedef = bas + 7;
      let bitti = false;
      const T = sahneTakvimKur(ctx, ay, {
        isaretli: bas, tiklanir: true,
        onSec(d, cell) {
          if (bitti) return;
          bitti = true;
          if (d === hedef) {
            cell.classList.add('dogru');
            ctx.cevap(true, { mesaj: bas + ' + 7 = ' + hedef + ' ' + ay.kisa + ', yine aynı gün!' });
          } else {
            cell.classList.add('yanlis');
            ctx.cevap(false, {
              aciklama: bas + ' ' + ay.kisa + ' tarihinden 7 gün sonrası, tam altındaki ' + hedef + ' ' + ay.kisa + ' günüdür. ' + ctx.bilgi(id),
              duzelt: () => { T.hucreler.get(hedef)?.classList.add('dogru'); }
            });
          }
        }
      });
      ctx.soyle(on + 'Takvimde ' + bas + ' ' + ay.kisa + ' işaretli. 7 gün sonrası hangi gündür? Takvimden dokun!');
      ctx.coz = d => T.hucreler.get(d ? hedef : bas + 1)?.click();
      return;
    }

    if (id === 'gun-say') {
      const ay = sec(TAKVIMLER);
      const ileri = Math.random() < 0.6;
      const fark = 2 + rnd(4); // 2..5
      const bas = ileri ? (4 + rnd(16)) : (10 + rnd(15));
      const hedef = ileri ? bas + fark : bas - fark;
      let bitti = false;
      const T = sahneTakvimKur(ctx, ay, {
        isaretli: bas, tiklanir: true,
        onSec(d, cell) {
          if (bitti) return;
          bitti = true;
          if (d === hedef) {
            cell.classList.add('dogru');
            ctx.cevap(true, { mesaj: hedef + ' ' + ay.kisa + ', tam isabet!' });
          } else {
            cell.classList.add('yanlis');
            ctx.cevap(false, {
              aciklama: bas + ' ' + ay.kisa + ' tarihinden ' + fark + ' gün ' + (ileri ? 'sonrası ' : 'öncesi ') + hedef + ' ' + ay.kisa + ' günüdür. ' + ctx.bilgi(id),
              duzelt: () => {
                const adim = ileri ? 1 : -1;
                for (let x = bas + adim; ileri ? x < hedef : x > hedef; x += adim) {
                  T.hucreler.get(x)?.classList.add('ipucu-halka');
                }
                T.hucreler.get(hedef)?.classList.add('dogru');
              }
            });
          }
        }
      });
      ctx.soyle(on + 'Takvimde ' + bas + ' ' + ay.kisa + ' işaretli. ' + fark + ' gün ' + (ileri ? 'sonrasına' : 'öncesine') + ' dokun!');
      ctx.coz = d => T.hucreler.get(d ? hedef : bas + (ileri ? 1 : -1))?.click();
      return;
    }

    // tarih-yaz
    const [gun, ayNo, ayAd, yil] = sec(TARIHLER);
    const g2 = pad2(gun), a2 = pad2(ayNo);
    const dogru = g2 + '.' + a2 + '.' + yil;
    const yanlis1 = a2 + '.' + g2 + '.' + yil;
    const yanlis2 = yil + '.' + g2 + '.' + a2;
    const satir = ctx.yer(ctx.el('div', 'tk-oyun-ikili'), 50, 48);
    ctx.el('div', 'tk-oyun-yaprak', satir, cizim.takvimYaprak(String(gun), ayAd.toLocaleUpperCase('tr-TR'), String(yil)));
    ctx.el('div', 'tk-oyun-tarih-kutu', satir,
      '<small>Gün · Ay · Yıl</small><strong>' + gun + ' ' + ayAd + ' ' + yil + '</strong>');
    ctx.soyle(on + gun + ' ' + ayAd + ' ' + yil + ' tarihi gün, ay, yıl sırasıyla nasıl yazılır?');
    ctx.secenek(dogru, [yanlis1, yanlis2]);
  }

  /* ---------- Usta görevi: Takiyüddin’in Gözlemevi (5 adım) ---------- */
  function ustaGorev(ctx, id) {
    const adimlar = ['gun-say', 'tarih-yaz', 'cuma', 'takiyuddin', ctx.g === 2 ? 'yil-ay' : ctx.g === 3 ? 'ay-gun' : 'yil-gun'];
    const n = Math.max(1, adimlar.indexOf(id) + 1);
    const on = 'Gözlem Defteri ' + n + '/5: ';
    if (id === 'gun-say' || id === 'tarih-yaz') {
      sayfaGorev(ctx, id, on);
      gozlemRozeti(ctx, 'Gözlem Defteri ' + n + ' / 5');
      return;
    }
    if (id === 'cuma') {
      gunlerGorev(ctx, id, on);
      gozlemRozeti(ctx, 'Gözlem Defteri ' + n + ' / 5');
      return;
    }
    aylarGorev(ctx, id, on);
    gozlemRozeti(ctx, 'Gözlem Defteri ' + n + ' / 5');
  }

  /* ---------- Sandığın Kilitleri (18 bilginin tamamı) ---------- */
  const KILIT_SORU = {
    takiyuddin: ['İstanbul’da gökyüzünü incelemek için rasathane kuran Osmanlı bilgini kimdir?', ['Takiyüddin', 'Pîrî Reis', 'Mimar Sinan']],
    'hafta-gun': ['Bir hafta kaç gündür?', ['7', '5', '10']],
    'gun-sira': ['Çarşambadan hemen sonra hangi gün gelir?', ['Perşembe', 'Salı', 'Cuma']],
    'hafta-sonu': ['Hangi iki gün hafta sonudur?', ['Cumartesi ve pazar', 'Pazartesi ve salı', 'Perşembe ve cuma']],
    'dun-yarin': ['Bugünden bir önceki güne ne denir?', ['Dün', 'Yarın', 'Hafta']],
    cuma: ['Müslümanların haftalık bayramı olan ve öğle vaktinde camide namazı kılınan gün hangisidir?', ['Cuma', 'Pazartesi', 'Salı']],
    'yil-ay': ['Bir yılda kaç ay vardır?', ['12', '7', '10']],
    'ay-sira': ['Marttan hemen sonra hangi ay gelir?', ['Nisan', 'Şubat', 'Mayıs']],
    'ay-ilk-son': ['Yılın ilk ayı ve son ayı sırasıyla hangileridir?', ['Ocak ve Aralık', 'Şubat ve Kasım', 'Ocak ve Ekim']],
    'ay-gun': ['Şubat ayı kaç gün çeker?', ['28 gün, bazı yıllar 29 gün', 'Her zaman 30 gün', 'Her zaman 31 gün']],
    'yil-gun': ['Bir yıl kaç gündür?', ['365 gün (artık yılda 366)', '300 gün', '100 gün']],
    'yil-hafta': ['Bir yıl yaklaşık kaç haftadır?', ['52', '12', '30']],
    'takvim-satir': ['Takvimde her satır neyi gösterir?', ['Bir haftayı', 'Bir ayı', 'Bir yılı']],
    'tarih-yaz': ['Tarihi hangi sırayla yazarız?', ['Gün, ay, yıl', 'Yıl, gün, ay', 'Ay, yıl, gün']],
    'yedi-gun': ['Bir günden 7 gün sonrası haftanın hangi günüdür?', ['Yine aynı günü', 'Bir önceki günü', 'İki gün sonrası']],
    'gun-say': ['Takvimde 12’den 4 gün ileri sayarsak hangi güne ulaşırız?', ['16', '8', '15']],
    'ay-hafta': ['Bir ay yaklaşık kaç haftadır?', ['4 haftadan biraz fazla', '2 hafta', '10 hafta']],
    'hafta-gune': ['3 hafta kaç gündür?', ['21 gün', '14 gün', '30 gün']]
  };

  // Bölüm 5 painted badges: map island + 5 stations (assets/images/genel-kultur/takvim/)
  const RESIM = 'assets/images/genel-kultur/takvim/';
  const ROZET = id => RESIM + 'duraklar/' + {
    gunler: '01-gunler-ve-hafta',
    aylar: '02-aylar-ve-bir-yil',
    sayfa: '03-takvim-okuma',
    kilit: '04-kilitler',
    usta: '05-takiyuddin-gozlemevi'
  }[id] + '.svg';
  const rozetli = adim => ({ ...adim, resim: ROZET(adim.id) });

  zamanKesif.kaydet('takvim', {
    arka: 'rasathane', resim: RESIM + 'harita-takvim.webp',
    adimlar: g => [
      {
        id: 'gunler', ad: 'Günler ve Hafta', simge: '🚂', arka: 'rasathane',
        ders: gg => dersAl('gunler', gg),
        gorev: gunlerGorev,
        bilgiler: () => karistir(['hafta-gun', 'gun-sira', 'hafta-sonu', 'dun-yarin', 'cuma', 'hafta-gune'])
      },
      {
        id: 'aylar', ad: 'Aylar ve Bir Yıl', simge: '🔭', arka: 'rasathane',
        ders: gg => dersAl('aylar', gg),
        gorev: aylarGorev,
        bilgiler: () => karistir(['yil-ay', 'ay-sira', 'ay-ilk-son', 'ay-hafta', 'takiyuddin', 'ay-gun', 'yil-gun', 'yil-hafta'])
      },
      {
        id: 'sayfa', ad: 'Takvim Okuma', simge: '📅', arka: 'rasathane',
        ders: gg => dersAl('sayfa', gg),
        gorev: sayfaGorev,
        bilgiler: () => ['takvim-satir', ...karistir(['yedi-gun', 'gun-say', 'tarih-yaz', 'gun-say'])]
      },
      zamanKesif.kilitAdimi(KILIT_SORU),
      {
        id: 'usta', ad: 'Takiyüddin’in Gözlemevi', simge: '⭐', tur: 'usta', arka: 'rasathane', tekrarYok: true,
        gorev: ustaGorev,
        bilgiler: gg => ['gun-say', 'tarih-yaz', 'cuma', 'takiyuddin', gg === 2 ? 'yil-ay' : gg === 3 ? 'ay-gun' : 'yil-gun']
      }
    ].map(rozetli)
  });
})();
