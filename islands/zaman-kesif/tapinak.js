// Romen Rakamları Adası: I, V, X; ekleme ve çıkarma; saat kadranı, 1–20 ve yüzyıllar (bilgiler.js › tapinak).
// Her konu bağımsız 4 aşamalı mikro-bölümdür (tapinak-dersler.js: Keşfet → Örnekler → Birlikte → Pekiştirme):
//   1. Taşların Sırrı      (taslar) — Mühür Dolapları: medrese, I-V-X, sağa ekleme (oku ya da taşlarla kur), Harezmî
//   2. Kandil Avı          (kandil) — doğru yazılmış kandili yak: sola çıkarma, en çok üç kez, V iki kez yazılmaz, sıfır yok
//   3. Kırık Kadran        (kadran) — kadrana düşen taşı tak, 13–20 ciltleri, nerede kullanılır, XXI. yüzyıl
//   4. Sandığın Kilitleri  (kilit)  — 12 bilginin tamamı soru olarak
//   5. Medrese Kütüphanesi (usta)   — ciltleri sıraya dizen, kayıp cildi bulan 5 adımlı kütüphane hikâyesi
// Seslendirilen cümlelerde sayılar sözle söylenir ("dört yazan kandile dokun"); Romen rakamı sahnede görünür.
(() => {
  const rnd = n => Math.floor(Math.random() * n);
  const sec = list => list[rnd(list.length)];
  const karistir = list => zamanKesif.karistir(list);
  const dersAl = (id, g) => (typeof tapinakDersler !== 'undefined' ? tapinakDersler.modul(id, g) : null);

  const romen = n => {
    let s = '';
    for (const [v, r] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; }
    return s;
  };
  const DEGER = { I: 1, V: 5, X: 10 };
  const SAYI_AD = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on', 'on bir', 'on iki', 'on üç',
    'on dört', 'on beş', 'on altı', 'on yedi', 'on sekiz', 'on dokuz', 'yirmi', 'yirmi bir', 'yirmi iki'];
  const RENKLER = ['turkuaz', 'mercan', 'altin', 'mor', 'yesil'];

  // a bag per kind of task, so a round does not ask the same number twice in a row
  const torba = {};
  const cek = (ad, list) => { if (!torba[ad]?.length) torba[ad] = karistir(list); return torba[ad].pop(); };
  // two wrong numbers near n (and the "read it backwards" mistake first, when there is one)
  function yakinYanlis(n, ozel = []) {
    const out = [];
    for (const x of [...ozel, n + 1, n - 1, n + 2, n - 2]) if (x > 0 && x !== n && !out.includes(x)) out.push(x);
    return out.slice(0, 2);
  }

  const rozet = (ctx, metin) => {
    const e = ctx.el('div', 'kz-tur-rozet rm-oyun-rozet', ctx.alan);
    e.innerHTML = '<span class="rm-rozet-svg">' + (window.gkSanat?.ikon('defter') || '') + '</span><span>' + metin + '</span>';
    return e;
  };

  /* ---------- Taşlarla sayı kurma (Pekiştirme) ---------- */
  function tasKur(ctx, hedef, sayi, soru, aciklama) {
    let dizi = '', bitti = false;
    const kart = ctx.yer(ctx.el('div', 'rm-oyun-kurma'), 50, 52);
    const ust = ctx.el('span', 'dz-rozet dz-rozet-altin', kart, 'Kurulacak sayı: ' + sayi);
    const sira = ctx.el('div', 'rm-kurma-sira', kart);
    const ciz = () => {
      sira.innerHTML = dizi
        ? [...dizi].map(t => '<span class="rm-tas kucuk rm-gel">' + cizim.romenTas(t, bitti && dizi === hedef ? 'vurgu' : 'normal') + '</span>').join('')
        : '<span class="rm-tas kucuk">' + cizim.romenTas('', 'bos') + '</span>';
    };
    ciz();
    for (const t of ['I', 'V', 'X']) {
      const b = ctx.btn(ctx.tepsi, '', () => { if (bitti || dizi.length >= 6) return; dizi += t; playCue('tap'); ciz(); }, 'rm-oyun-tas-btn');
      b.innerHTML = '<span class="rm-tas mini">' + cizim.romenTas(t) + '</span><span>' + DEGER[t] + '</span>';
      b.setAttribute('aria-label', t + ' taşı, ' + DEGER[t]);
    }
    ctx.btnIkon(ctx.tepsi, 'Geri al', () => { if (!bitti && dizi) { dizi = dizi.slice(0, -1); ciz(); } }, { ikonAd: 'geri' });
    const kontrol = () => {
      if (bitti) return;
      if (!dizi) { ctx.mesaj('Önce taşlara dokun, sayıyı kur.'); return; }
      bitti = true;
      if (dizi === hedef) {
        ciz();
        ust.textContent = hedef + ' = ' + sayi;
        ctx.cevap(true, { mesaj: 'Harika! ' + hedef + ' = ' + sayi });
        return;
      }
      const neden = /IIII|XXXX/.test(dizi) ? 'Bir taş yan yana en çok üç kez yazılır. ' : /VV/.test(dizi) ? 'Beş taşı yan yana iki kez yazılmaz. ' : '';
      ctx.cevap(false, { aciklama: neden + aciklama, duzelt: () => { dizi = hedef; ciz(); ust.textContent = hedef + ' = ' + sayi; } });
    };
    ctx.btnIkon(ctx.tepsi, 'Kontrol Et', kontrol, { cls: 'primary', ikonAd: 'tik' });
    ctx.soyle(soru);
    ctx.coz = d => { dizi = d ? hedef : (hedef === 'I' ? 'V' : 'I'); kontrol(); };
  }

  /* ---------- 1. Taşların Sırrı: Mühür Dolapları ---------- */
  // A sealed cabinet of the medrese library: its stone tablet is the lock; answering opens it onto a row of books.
  function dolap(ctx, t, durum = 'normal') {
    const d = ctx.yer(ctx.el('div', 'rm-dolap'), 50, 48);
    d.innerHTML = '<div class="rm-dolap-kapak"><span class="rm-tas">' + cizim.romenTas(t, durum) + '</span></div>' +
      '<div class="rm-dolap-ic">' + RENKLER.slice(0, 4).map((r, i) => '<span class="rm-cilt">' + cizim.kitapCilt(romen(i + 1), r) + '</span>').join('') + '</div>';
    return () => { d.classList.add('acik'); d.querySelector('.rm-tas').innerHTML = cizim.romenTas(t, 'vurgu'); };
  }

  function taslarGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('medrese');

    if (id === 'medrese') {
      const kutu = ctx.yer(ctx.el('div', 'rm-oyun-medrese', null, cizim.medrese()), 50, 50);
      const ac = () => kutu.classList.add('acik');
      ctx.soyle(on + 'Medresenin kapısına geldik! Medrese nedir?');
      ctx.secenek('İlim öğrenilen eski okul', ['Sebze satılan büyük pazar', 'Gemilerin yanaştığı liman'], { dogru: ac, duzelt: ac });
      return;
    }

    if (id === 'romen-ivx') {
      const t = cek('ivx', ['I', 'V', 'X']);
      const ac = dolap(ctx, t);
      ctx.soyle(on + 'Mühür dolabının taşına bak! Bu taş hangi sayıyı gösteriyor?');
      ctx.secenek(String(DEGER[t]), ['1', '5', '10'].filter(x => x !== String(DEGER[t])), {
        dogru: ac, duzelt: ac, aciklama: 'Çizgi taşı bir, beş taşı beş, on taşı on demektir.'
      });
      return;
    }

    if (id === 'romen-ekle') {
      const n = cek('ekle', [6, 7, 8, 11, 12, 13].filter(x => ctx.g >= 3 || x <= 12));
      const t = romen(n);
      const aciklama = 'Büyük taşın sağına yazılan küçük taş eklenir: ' + SAYI_AD[DEGER[t[0]]] + ' artı ' + SAYI_AD[n - DEGER[t[0]]] + ', ' + SAYI_AD[n] + ' eder.';
      if (rnd(2)) {
        const ac = dolap(ctx, t);
        ctx.soyle(on + 'Mühür dolabını açmak için taştaki sayıyı bul! Bu taş hangi sayıyı gösteriyor?');
        ctx.secenek(String(n), yakinYanlis(n, [n === 6 ? 4 : n === 11 ? 9 : 0]).map(String), { dogru: ac, duzelt: ac, aciklama });
      } else {
        tasKur(ctx, t, n, on + 'Mühür dolabının şifresi ' + SAYI_AD[n] + '! Taşlara dokunarak bu sayıyı kur, sonra Kontrol Et düğmesine bas.', aciklama);
      }
      return;
    }

    // harezmi
    const kart = ctx.yer(ctx.el('div', 'rm-oyun-kart'), 50, 48);
    kart.innerHTML = '<span class="rm-cilt">' + cizim.kitapCilt('', 'altin') + '</span>' +
      '<div class="rm-bilgi-kart"><strong>Bugünkü rakamlarımız</strong><div class="rm-rakamlar">' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '<span>' + n + '</span>').join('') + '</div></div>';
    ctx.soyle(on + 'Bugün kullandığımız sıfırdan dokuza rakamlar hangi Müslüman bilginin kitaplarıyla dünyaya yayıldı?');
    ctx.secenek('Harezmî', ['Pîrî Reis', 'Takiyüddin']);
  }

  /* ---------- 2. Kandil Avı ---------- */
  // Hanging lamps with numerals: tap the right one and it lights up (bul: the one to find is a wrong spelling).
  function kandilAvi(ctx, dogruT, yanlisT, soru, aciklama, { bul = false } = {}) {
    const sira = ctx.yer(ctx.el('div', 'rm-oyun-kandiller'), 50, 47);
    const btnler = new Map();
    let bitti = false;
    const yak = t => {
      const b = btnler.get(t);
      if (bul) { b.classList.add('bulundu'); b.innerHTML = cizim.kandil(t, false); }
      else b.innerHTML = cizim.kandil(t, true);
      b.classList.add('dogru');
    };
    const secim = t => {
      if (bitti) return;
      bitti = true;
      if (t === dogruT) { yak(t); ctx.cevap(true); return; }
      btnler.get(t).classList.add('yanlis');
      ctx.cevap(false, { aciklama, duzelt: () => yak(dogruT) });
    };
    for (const t of karistir([dogruT, ...yanlisT])) {
      const b = ctx.btn(sira, '', () => secim(t), 'rm-oyun-kandil');
      b.innerHTML = cizim.kandil(t, false);
      b.setAttribute('aria-label', t + ' kandili');
      btnler.set(t, b);
    }
    ctx.soyle(soru);
    ctx.coz = d => secim(d ? dogruT : yanlisT[0]);
  }

  const CIKAR = {
    4: [['VI', 'V'], 'Dört için beş taşının soluna bir taşı yazılır: beş eksi bir, dört eder.'],
    9: [['XI', 'X'], 'Dokuz için on taşının soluna bir taşı yazılır: on eksi bir, dokuz eder.'],
    14: [['XVI', 'XV'], 'On dört için on taşının yanına dört yazılır, dört de beşin soluna bir koyarak yazılır.'],
    19: [['XXI', 'XVIII'], 'On dokuz için on taşının yanına dokuz yazılır, dokuz da onun soluna bir koyarak yazılır.']
  };

  function kandilGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('medrese');

    if (id === 'romen-cikar') {
      const n = cek('cikar', ctx.g >= 3 ? [4, 9, 14, 19] : [4, 9]);
      const [yanlis, aciklama] = CIKAR[n];
      kandilAvi(ctx, romen(n), yanlis, on + 'Kandil Avı başladı! Üzerinde ' + SAYI_AD[n] + ' yazan kandile dokun, yansın!', aciklama);
      return;
    }

    if (id === 'romen-uc') {
      const tur = cek('uc', ['dort', 'dokuz', 'yasak']);
      if (tur === 'dort') kandilAvi(ctx, 'IV', ['IIII', 'VI'], on + 'Dört sayısının doğru yazıldığı kandile dokun!', 'Bir taş yan yana en çok üç kez yazılır. Dört, dört çizgiyle değil, beşin soluna bir koyarak yazılır.');
      else if (tur === 'dokuz') kandilAvi(ctx, 'IX', ['VIIII', 'XI'], on + 'Dokuz sayısının doğru yazıldığı kandile dokun!', 'Bir taş yan yana en çok üç kez yazılır. Dokuz, onun soluna bir koyarak yazılır.');
      else kandilAvi(ctx, 'IIII', ['III', 'IV'], on + 'Bir kandilde yasak bir yazım var. Onu bul ve dokun!', 'Bir taş yan yana en çok üç kez yazılır; dört çizgi yan yana yazılmaz.', { bul: true });
      return;
    }

    if (id === 'romen-v') {
      if (rnd(2)) kandilAvi(ctx, 'X', ['VV', 'IX'], on + 'On sayısının doğru yazıldığı kandile dokun!', 'Beş taşı yan yana iki kez yazılmaz. On, iki beşle değil, on taşıyla yazılır.');
      else kandilAvi(ctx, 'VV', ['X', 'XV'], on + 'Bir kandilde yasak bir yazım var. Onu bul ve dokun!', 'Beş taşı yan yana iki kez yazılmaz; on için on taşını kullanırız.', { bul: true });
      return;
    }

    // romen-sifir
    const sira = ctx.yer(ctx.el('div', 'rm-oyun-kandiller'), 50, 47);
    for (const t of ['I', 'V', 'X', '?']) ctx.el('span', 'rm-oyun-kandil sabit', sira, cizim.kandil(t, t !== '?'));
    ctx.soyle(on + 'Kandillerde sıfırı arıyoruz! Romen rakamlarında sıfır nasıl yazılır?');
    ctx.secenek('Romen rakamlarında sıfır yoktur', ['Sıfır, X taşıyla yazılır', 'Sıfır, V taşıyla yazılır']);
  }

  /* ---------- 3. Kırık Kadran ---------- */
  const TERS = { 4: 6, 6: 4, 9: 11, 11: 9 };
  function kadranGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('medrese');

    if (id === 'romen-12') {
      const h = cek('saat', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      const kutu = ctx.yer(ctx.el('div', 'rm-oyun-kadran', null, cizim.romenKadran([h], h)), 50, 50);
      const tak = () => { kutu.innerHTML = cizim.romenKadran([], h); };
      const yanlis = [];
      for (const x of [TERS[h], h + 1, h - 1, h + 2]) if (x >= 1 && x <= 13 && x !== h && !yanlis.includes(x)) yanlis.push(x);
      ctx.soyle(on + 'Kadrandan bir taş düşmüş! Altın halkalı boş yuvaya hangi taş gelir?');
      ctx.secenek(romen(h), yanlis.slice(0, 2).map(romen), {
        dogru: tak, duzelt: tak, aciklama: 'Kadranda bu yuvaya ' + SAYI_AD[h] + ' gelir. Saat kadranında birden on ikiye kadar bütün rakamlar sırayla dizilir.'
      });
      return;
    }

    if (id === 'romen-20') {
      const n = cek('yirmi', [13, 14, 15, 16, 17, 18, 19, 20]);
      if (rnd(2)) {
        const kart = ctx.yer(ctx.el('div', 'rm-oyun-cilt', null, '<span class="rm-cilt buyuk">' + cizim.kitapCilt(romen(n), RENKLER[n % 5]) + '</span>'), 50, 48);
        ctx.soyle(on + 'Kitaplıktan bir cilt düştü! Bu cildin numarası kaç?');
        ctx.secenek(String(n), yakinYanlis(n, [n === 14 ? 16 : n === 19 ? 21 : 0]).map(String), {
          dogru: () => kart.classList.add('dogru'),
          aciklama: 'Bu cilt ' + SAYI_AD[n] + '. On taşının sağına eklenen taşlar toplanır.'
        });
      } else {
        const m = Math.min(Math.max(n, 14), 19);
        const raf = ctx.yer(ctx.el('div', 'rm-oyun-raf'), 50, 48);
        const bos = [m - 1, m, m + 1].map((x, i) => {
          const s = ctx.el('span', 'rm-raf-kitap', raf, i === 1 ? '<span class="rm-cilt bos">' + cizim.kitapCilt('?', 'altin') + '</span>' : '<span class="rm-cilt">' + cizim.kitapCilt(romen(x), RENKLER[x % 5]) + '</span>');
          return s;
        })[1];
        const koy = () => { bos.innerHTML = '<span class="rm-cilt rm-gel">' + cizim.kitapCilt(romen(m), RENKLER[m % 5]) + '</span>'; };
        ctx.soyle(on + 'Raftaki ciltler sırayla dizilmiş. Boş yere hangi cilt gelir?');
        ctx.secenek(romen(m), [romen(m + 2), romen(m - 2)], {
          dogru: koy, duzelt: koy, aciklama: 'Ciltler sırayla dizilir: boş yere ' + SAYI_AD[m] + ' gelir.'
        });
      }
      return;
    }

    if (id === 'romen-nerede') {
      const kart = ctx.yer(ctx.el('div', 'rm-oyun-kart'), 50, 48);
      kart.innerHTML = '<span class="rm-tas">' + cizim.romenTas('', 'bos') + '</span><span class="rm-kandil">' + cizim.kandil('', true) + '</span>';
      ctx.soyle(on + 'Romen rakamlarını nerede kullanırız?');
      ctx.secenek('Saat kadranlarında, kitap ciltlerinde', ['Telefon numaralarını yazarken', 'Market fişindeki fiyatlarda']);
      return;
    }

    // yuzyil
    const kart = ctx.yer(ctx.el('div', 'rm-oyun-kart'), 50, 48);
    kart.innerHTML = '<div class="rm-takvim"><small>Takvim</small><strong>2026</strong></div><span class="rm-tas">' + cizim.romenTas('', 'bos') + '</span>';
    const yaz = () => { kart.querySelector('.rm-tas').innerHTML = cizim.romenTas('XXI.', 'vurgu'); };
    ctx.soyle(on + 'Takvimde 2026 yılı yazıyor. Şu an hangi yüzyıldayız?');
    ctx.secenek('XXI. yüzyıl', ['XX. yüzyıl', 'XIX. yüzyıl'], { dogru: yaz, duzelt: yaz });
  }

  /* ---------- Usta görevi: Medrese Kütüphanesi (5 adım) ---------- */
  // Tap the volumes from the smallest number to the largest; they line up on the shelf below.
  function ciltSirala(ctx, sayilar, soru) {
    const sira = [...sayilar].sort((a, b) => a - b);
    let karisik = karistir(sayilar);
    if (karisik.every((x, i) => x === sira[i])) karisik = [...karisik.slice(1), karisik[0]];
    const kutu = ctx.yer(ctx.el('div', 'rm-oyun-sirala'), 50, 50);
    const ust = ctx.el('div', 'rm-oyun-raf', kutu);
    const alt = ctx.el('div', 'rm-oyun-raf hedef', kutu);
    const yuvalar = sira.map(() => ctx.el('span', 'rm-raf-kitap', alt, '<span class="rm-cilt bos">' + cizim.kitapCilt('', 'altin') + '</span>'));
    const btnler = new Map();
    let k = 0, bitti = false;
    const yerlestir = (n, i) => { yuvalar[i].innerHTML = '<span class="rm-cilt rm-gel">' + cizim.kitapCilt(romen(n), RENKLER[n % 5]) + '</span><small>' + n + '</small>'; };
    const dokun = n => {
      if (bitti) return;
      const b = btnler.get(n);
      if (b.disabled) return;
      if (n === sira[k]) {
        b.disabled = true; b.classList.add('yerlesti');
        yerlestir(n, k++);
        playCue('pop');
        if (k === sira.length) { bitti = true; ctx.cevap(true, { mesaj: 'Ciltler sıraya dizildi: ' + sira.map(romen).join(', ') + '!' }); }
        return;
      }
      bitti = true;
      b.classList.add('yanlis');
      ctx.cevap(false, {
        aciklama: 'Ciltleri küçükten büyüğe dizeriz: ' + sira.map(x => SAYI_AD[x]).join(', ') + '.',
        duzelt: () => { sira.forEach((x, i) => { yerlestir(x, i); btnler.get(x).disabled = true; btnler.get(x).classList.add('yerlesti'); }); }
      });
    };
    for (const n of karisik) {
      const b = ctx.btn(ust, '', () => dokun(n), 'rm-raf-kitap rm-cilt-btn');
      b.innerHTML = '<span class="rm-cilt">' + cizim.kitapCilt(romen(n), RENKLER[n % 5]) + '</span>';
      b.setAttribute('aria-label', romen(n) + ' cildi');
      btnler.set(n, b);
    }
    ctx.soyle(soru);
    ctx.coz = d => { if (d) sira.forEach(n => dokun(n)); else dokun(sira[sira.length - 1]); };
  }

  const USTA = {
    2: ['medrese', 'romen-ivx', 'romen-ekle', 'romen-cikar', 'romen-12'],
    3: ['medrese', 'romen-ekle', 'romen-cikar', 'romen-20', 'romen-nerede'],
    4: ['medrese', 'romen-ekle', 'romen-cikar', 'romen-20', 'yuzyil']
  };
  const ustaListe = g => USTA[g] || USTA[4];

  function ustaGorev(ctx, id) {
    const n = Math.max(1, ustaListe(ctx.g).indexOf(id) + 1);
    const on = 'Medrese Kütüphanesi ' + n + '/5: ';
    if (id === 'medrese') taslarGorev(ctx, id, on);
    else if (id === 'romen-ivx') {
      ctx.yeni(); ctx.arka('medrese');
      ciltSirala(ctx, [1, 5, 10], on + 'Kütüphanede ciltler karışmış! Ciltlere küçükten büyüğe sırayla dokun.');
    } else if (id === 'romen-ekle') {
      ctx.yeni(); ctx.arka('medrese');
      ciltSirala(ctx, ctx.g >= 3 ? [6, 8, 11, 12] : [6, 7, 8], on + 'Yeni gelen ciltleri rafa dizelim! Ciltlere küçükten büyüğe sırayla dokun.');
    } else if (id === 'romen-20') {
      ctx.yeni(); ctx.arka('medrese');
      ciltSirala(ctx, karistir([13, 14, 15, 16, 17, 18, 19, 20]).slice(0, 4), on + 'En üst raftaki büyük ciltler karışmış! Ciltlere küçükten büyüğe sırayla dokun.');
    } else if (id === 'romen-cikar') {
      ctx.yeni(); ctx.arka('medrese');
      const raf = ctx.yer(ctx.el('div', 'rm-oyun-raf'), 50, 48);
      const bos = [3, 4, 5].map(x => ctx.el('span', 'rm-raf-kitap', raf, x === 4
        ? '<span class="rm-cilt bos">' + cizim.kitapCilt('?', 'altin') + '</span>'
        : '<span class="rm-cilt">' + cizim.kitapCilt(romen(x), RENKLER[x % 5]) + '</span>'))[1];
      const koy = () => { bos.innerHTML = '<span class="rm-cilt rm-gel">' + cizim.kitapCilt('IV', 'altin') + '</span>'; };
      ctx.soyle(on + 'Raftan bir cilt kaybolmuş! Üç ile beşin arasına hangi cilt gelir?');
      ctx.secenek('IV', ctx.g >= 3 ? ['VI', 'IIII'] : ['VI', 'II'], {
        dogru: koy, duzelt: koy, aciklama: 'Üç ile beşin arasında dört vardır. Dört, beşin soluna bir koyarak yazılır.'
      });
    } else kadranGorev(ctx, id, on);
    rozet(ctx, 'Medrese Kütüphanesi · ' + n + ' / 5');
  }

  /* ---------- Sandığın Kilitleri (12 bilginin tamamı) ---------- */
  // The questions name the number in words and ask for its Roman spelling, so they read naturally aloud.
  const KILIT_SORU = {
    medrese: ['Eskiden Müslümanların ilim öğrendiği, zengin kitaplıkları olan okula ne denir?', ['Medrese', 'Rasathane', 'Kervansaray']],
    'romen-ivx': ['Romen rakamlarında beş hangi taşla yazılır?', ['V', 'X', 'I']],
    'romen-ekle': ['Altı sayısı Romen rakamıyla nasıl yazılır?', ['VI', 'IV', 'XI']],
    'romen-cikar': ['Dört sayısı Romen rakamıyla nasıl yazılır?', ['IV', 'VI', 'IX']],
    'romen-12': ['Saat kadranında on iki nasıl yazılır?', ['XII', 'XI', 'IX']],
    'romen-uc': ['Bir Romen rakamı yan yana en çok kaç kez yazılabilir?', ['3 kez', '4 kez', '2 kez']],
    'romen-v': ['On sayısı Romen rakamıyla nasıl yazılır?', ['X', 'VV', 'IX']],
    'romen-20': ['On beş sayısı Romen rakamıyla nasıl yazılır?', ['XV', 'VX', 'XIV']],
    'romen-nerede': ['Romen rakamlarını nerede kullanırız?', ['Saat kadranlarında, kitap ciltlerinde', 'Telefon numaralarını yazarken', 'Market fişindeki fiyatlarda']],
    harezmi: ['Bugün kullandığımız rakamlar hangi Müslüman bilginin kitaplarıyla dünyaya yayıldı?', ['Harezmî', 'Pîrî Reis', 'Takiyüddin']],
    'romen-sifir': ['Romen rakamlarında sıfır nasıl yazılır?', ['Romen rakamlarında sıfır yoktur', 'Sıfır, X taşıyla yazılır', 'Sıfır, V taşıyla yazılır']],
    yuzyil: ['Şu an hangi yüzyıldayız?', ['XXI. yüzyıl', 'XX. yüzyıl', 'XIX. yüzyıl']]
  };

  // Bölüm 7 painted badges: map island + 5 stations (assets/images/genel-kultur/romen-rakamlari/)
  const RESIM = 'assets/images/genel-kultur/romen-rakamlari/';
  const ROZET = id => RESIM + 'duraklar/' + {
    taslar: '01-taslarin-sirri',
    kandil: '02-kandil-avi',
    kadran: '03-kirik-kadran',
    kilit: '04-kilitler',
    usta: '05-medrese-kutuphanesi'
  }[id] + '.svg';
  const rozetli = adim => ({ ...adim, resim: ROZET(adim.id) });

  zamanKesif.kaydet('tapinak', {
    arka: 'medrese', resim: RESIM + 'harita-romen-rakamlari.webp',
    adimlar: () => [
      {
        id: 'taslar', ad: 'Taşların Sırrı', simge: '🏛️', arka: 'medrese',
        ders: gg => dersAl('taslar', gg),
        gorev: taslarGorev,
        bilgiler: () => karistir(['medrese', 'romen-ivx', 'romen-ekle', 'romen-ekle', 'harezmi'])
      },
      {
        id: 'kandil', ad: 'Kandil Avı', simge: '🕯️', arka: 'medrese',
        ders: gg => dersAl('kandil', gg),
        gorev: kandilGorev,
        bilgiler: gg => gg === 2 ? ['romen-cikar', 'romen-cikar', 'romen-cikar'] : karistir(['romen-cikar', 'romen-cikar', 'romen-uc', 'romen-v', 'romen-sifir'])
      },
      {
        id: 'kadran', ad: 'Kırık Kadran', simge: '🕰️', arka: 'medrese',
        ders: gg => dersAl('kadran', gg),
        gorev: kadranGorev,
        bilgiler: gg => gg === 2 ? ['romen-12', 'romen-12', 'romen-12'] : karistir(['romen-12', 'romen-12', 'romen-20', 'romen-20', 'romen-nerede', 'yuzyil'])
      },
      zamanKesif.kilitAdimi(KILIT_SORU),
      {
        id: 'usta', ad: 'Medrese Kütüphanesi', simge: '⭐', tur: 'usta', arka: 'medrese', tekrarYok: true,
        gorev: ustaGorev,
        bilgiler: gg => [...ustaListe(gg)]
      }
    ].map(rozetli)
  });
})();
