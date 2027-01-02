// Genel Kültür Koyu · Romen Rakamları Adası: 3 mikro-bölümün 4 aşamalı pedagojik modülleri (window.tapinakDersler).
// Her mikro-bölüm motor.js üzerinden gkMotor.calistir(...) ile çalışır:
//   0 Keşfet      2–3 kısa, etkileşimli sahne (medrese, oyma taşlar, kandiller, ciltler, kadran)
//   1 Örnekler    sınıfa uygun 3 kütüphane / günlük hayat örneği (sıfır emoji)
//   2 Birlikte    3 cezasız rehberli görev (seçenekli + taş kurma / kadran onarma; yanlışta sahnede ipucu parlar)
//   3 Pekiştirme  tapinak.js içindeki oyunlar (#kz-oyun içinde 4 aşamalı şeritle kesintisiz bağlanır).
// Seslendirilen metinlerde Romen rakamı az geçer: taşın değeri sözle söylenir ("beş artı bir, altı eder"), rakamın
// kendisi sahnede görünür; böylece hem kayıtlı ses hem cihaz sesi doğal okur.
const tapinakDersler = (() => {
  const C = () => (typeof cizim !== 'undefined' ? cizim : (typeof window !== 'undefined' ? window.cizim : null));
  const cue = (ad, o) => { try { if (typeof playCue === 'function') playCue(ad, o); } catch {} };
  const svg = fn => { const c = C(); return c ? fn(c) : ''; };
  const ikon = ad => (typeof window !== 'undefined' && window.gkSanat ? window.gkSanat.ikon(ad) : '');

  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  const romen = n => {
    let s = '';
    for (const [v, r] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += r; n -= v; }
    return s;
  };
  const DEGER = { I: 1, V: 5, X: 10 };
  const deger = s => {
    let t = 0;
    for (let i = 0; i < s.length; i++) {
      const a = DEGER[s[i]], b = DEGER[s[i + 1]] || 0;
      t += a < b ? -a : a;
    }
    return t;
  };
  const RENKLER = ['turkuaz', 'mercan', 'altin', 'mor', 'yesil'];

  const tas = (t, durum) => '<span class="rm-tas">' + svg(c => c.romenTas(t, durum)) + '</span>';
  const tasKucuk = (t, durum) => '<span class="rm-tas kucuk">' + svg(c => c.romenTas(t, durum)) + '</span>';
  const cilt = (t, renk) => '<span class="rm-cilt">' + svg(c => c.kitapCilt(t, renk)) + '</span>';
  const isaret = s => '<b class="rm-isaret">' + s + '</b>';

  /* ---------- Etkileşimli Taş Kurma (Birlikte, tur: 'ozel') ----------
     adimlar: [{ hedef: 'VII', sayi: 7, soru, ipucu, ucIpucu? }] — I, V, X taşlarına dokunarak sayıyı kur, "Kontrol Et". */
  function tasKurma({ adimlar, ovgu }) {
    return {
      metin: adimlar[0].soru,
      tur: 'ozel',
      sahne: { tema: 'atolye' },
      ipucu: adimlar[0].ipucu,
      ovgu,
      kur(alan, icerik, ctx) {
        const c = C();
        let step = 0, dizi = '', bitti = false, bekliyor = false;
        const wrap = el('div', 'rm-sahne-kolon');
        const hedefRozet = el('span', 'dz-rozet dz-rozet-altin');
        const sira = el('div', 'rm-kurma-sira');
        const durum = el('span', 'dz-rozet dz-rozet-krem');
        wrap.append(hedefRozet, sira, durum);
        icerik.append(wrap);

        const goster = () => {
          const a = adimlar[step];
          hedefRozet.textContent = (adimlar.length > 1 ? 'Adım ' + (step + 1) + ' / ' + adimlar.length + ' · ' : '') + 'Kurulacak sayı: ' + a.sayi;
          sira.innerHTML = dizi
            ? [...dizi].map(t => '<span class="rm-tas kucuk rm-gel">' + c.romenTas(t) + '</span>').join('')
            : '<span class="rm-tas kucuk">' + c.romenTas('', 'bos') + '</span>';
          durum.textContent = dizi ? 'Kurduğun: ' + dizi : 'Taşlara dokun, sayıyı kur!';
        };

        const tasBtn = {};
        const satir = el('div', 'dz-kontrol-satir rm-tas-tepsi');
        for (const t of ['I', 'V', 'X']) {
          const b = el('button', 'gk-btn gk-btn-ikincil rm-tas-btn', '<span class="rm-tas mini">' + c.romenTas(t) + '</span><span>' + DEGER[t] + '</span>');
          b.type = 'button';
          b.setAttribute('aria-label', t + ' taşı, ' + DEGER[t]);
          b.addEventListener('click', () => {
            if (bitti || bekliyor || dizi.length >= 6) return;
            dizi += t;
            cue('tap', { gain: 0.45 });
            goster();
          });
          tasBtn[t] = b;
          satir.append(b);
        }
        const parlat = (acik) => {
          const ilk = adimlar[step].hedef[0];
          Object.entries(tasBtn).forEach(([t, b]) => b.classList.toggle('gk-parla-hedef', acik && t === ilk));
        };
        satir.append(
          ctx.kabuk.buton('Geri al', {
            tur: 'ikincil', ikon: 'geri', sinif: 'dz-mini-btn',
            onClick: () => { if (!bitti && !bekliyor && dizi) { dizi = dizi.slice(0, -1); cue('erase', { gain: 0.35 }); goster(); } }
          }),
          ctx.kabuk.buton('Kontrol Et', {
            tur: 'birincil', ikon: 'tik', sinif: 'dz-mini-btn',
            onClick: () => {
              if (bitti || bekliyor || !dizi) return;
              const a = adimlar[step];
              if (dizi === a.hedef) {
                parlat(false);
                cue('star', { gain: 0.5 });
                durum.textContent = dizi + ' = ' + a.sayi;
                durum.className = 'dz-rozet dz-rozet-yesil';
                if (step < adimlar.length - 1) {
                  bekliyor = true;
                  ctx.kabuk.ipucu(null);
                  ctx.kabuk.zamanla(() => {
                    step++; dizi = ''; bekliyor = false;
                    durum.className = 'dz-rozet dz-rozet-krem';
                    goster();
                    ctx.kabuk.soyle(adimlar[step].soru, { duygu: 'merakli' });
                  }, 900);
                } else {
                  bitti = true;
                  ctx.dogruYap(ovgu);
                }
                return;
              }
              const ipucu = /IIII|XXXX/.test(dizi) ? (a.ucIpucu || UC_IPUCU) : /VV/.test(dizi) ? V_IPUCU : a.ipucu;
              sira.querySelectorAll('.rm-tas').forEach(x => x.classList.add('rm-soluk'));
              parlat(true);
              ctx.ipucuVer(ipucu);
              bekliyor = true;
              ctx.kabuk.zamanla(() => { dizi = ''; bekliyor = false; goster(); }, 1100);
            }
          })
        );
        goster();
        alan.append(satir);
      }
    };
  }
  const UC_IPUCU = 'Bir taş yan yana **en çok üç kez** yazılır! Dört için beş taşının **soluna** bir taşı koy.';
  const V_IPUCU = 'Beş taşı yan yana iki kez yazılmaz! On için **on taşını** kullan.';

  /* =====================================================================
     1. TAŞLARIN SIRRI: I, V, X VE EKLEME (id: 'taslar')
     ===================================================================== */
  function taslarModulu(g) {
    const kesfet = [
      {
        sahne: { tema: 'gunduz' },
        duygu: 'merakli',
        metin: 'Burası bir **medrese**! Eskiden Müslümanlar medresede ilim öğrenirdi. Medreselerin kitaplarla dolu **zengin kitaplıkları** vardı. Kapıya dokun, içeri bakalım!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'rm-sahne-kolon');
          const kutu = el('button', 'rm-medrese-kutu', c.medrese());
          kutu.type = 'button';
          kutu.setAttribute('aria-label', 'Medrese kapısı');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz', 'Kapıya dokun!');
          kutu.addEventListener('click', () => {
            kutu.classList.add('acik');
            rozet.className = 'dz-rozet dz-rozet-altin';
            rozet.textContent = 'Medrese: ilim öğrenilen okul · Kitaplarla dolu kitaplık';
            cue('star', { gain: 0.5 });
          });
          wrap.append(kutu, rozet);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Kitaplıktaki eski kitaplarda **Romen rakamları** var. Üç temel taşı tanı: dümdüz çizgi **bir**, açık ağızlı taş **beş**, çarpıya benzeyen taş **on** demektir. Her taşa dokun!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'rm-sahne-kolon');
          const satir = el('div', 'rm-tas-satir');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz', 'Bir taşa dokun, değerini gör!');
          const ad = { I: 'bir', V: 'beş', X: 'on' };
          for (const t of ['I', 'V', 'X']) {
            const b = el('button', 'rm-tas-kart', '<span class="rm-tas">' + c.romenTas(t) + '</span><strong class="rm-deger" hidden>' + DEGER[t] + '</strong>');
            b.type = 'button';
            b.setAttribute('aria-label', t + ' taşı');
            b.addEventListener('click', () => {
              b.querySelector('.rm-tas').innerHTML = c.romenTas(t, 'vurgu');
              b.querySelector('.rm-deger').hidden = false;
              b.classList.add('secili');
              rozet.className = 'dz-rozet dz-rozet-altin';
              rozet.textContent = t + ' taşı ' + ad[t] + ' demektir: ' + t + ' = ' + DEGER[t];
              cue('star', { gain: 0.45 });
            });
            satir.append(b);
          }
          wrap.append(satir, rozet);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Şimdi sihirli kural! Büyük taşın **sağına** küçük taş koyarsak onu **ekleriz**. Beşin sağına bir gelince beş artı bir, **altı** eder. Düğmeye dokun, taşlar birleşsin!',
        ciz(icerik, ctx) {
          const c = C();
          const ornekler = [['V', 'I', 6], ['V', 'II', 7], ['X', 'I', 11], ['X', 'II', 12]];
          let i = 0;
          const wrap = el('div', 'rm-sahne-kolon');
          const denklem = el('div', 'rm-denklem');
          const rozet = el('span', 'dz-rozet dz-rozet-altin');
          const goster = () => {
            const [b, k, n] = ornekler[i];
            denklem.innerHTML =
              '<span class="rm-tas">' + c.romenTas(b) + '</span>' + isaret('+') +
              '<span class="rm-tas rm-gel">' + c.romenTas(k, 'vurgu') + '</span>' + isaret('=') +
              '<span class="rm-tas rm-gel">' + c.romenTas(b + k) + '</span>';
            rozet.textContent = b + k + ' = ' + DEGER[b] + ' + ' + deger(k) + ' = ' + n;
          };
          goster();
          const btn = ctx.kabuk.buton('Sonraki örnek', {
            tur: 'birincil', ikon: 'ileri', sinif: 'dz-mini-btn',
            onClick: () => { i = (i + 1) % ornekler.length; cue('star', { gain: 0.45 }); goster(); }
          });
          wrap.append(denklem, rozet, btn);
          icerik.append(wrap);
        }
      }
    ];

    const ornekListe = [
      {
        ad: 'Üç Temel Taş: I, V, X',
        svg: svg(c => c.romenTas('V')),
        sahne: { tema: 'atolye' },
        metin: 'Romen rakamlarının üç temel taşı: çizgi taşı **bir**, beş taşı **beş**, on taşı **on** demektir. Saatlerdeki ve kitaplardaki sayıları bu taşlarla kurarız!',
        ciz(icerik) {
          const wrap = el('div', 'rm-sahne-satir');
          for (const t of ['I', 'V', 'X']) {
            wrap.append(el('div', 'rm-bilgi-tas', tas(t) + '<strong>' + t + ' = ' + DEGER[t] + '</strong>'));
          }
          icerik.append(wrap);
        }
      },
      {
        ad: 'Sağa Yaz, Topla: VI, VIII, XI',
        svg: svg(c => c.kitapCilt('VI', 'mercan')),
        sahne: { tema: 'atolye' },
        metin: 'Kitaplıktaki ciltlere bak! Beşin sağına bir gelince **altı**, beşin sağına üç bir gelince **sekiz**, onun sağına bir gelince **on bir** olur. Sağa yazılan hep eklenir!',
        ciz(icerik) {
          const wrap = el('div', 'rm-raf');
          [['VI', '5 + 1 = 6', 'mercan'], ['VIII', '5 + 3 = 8', 'turkuaz'], ['XI', '10 + 1 = 11', 'altin']].forEach(([t, d, r]) => {
            wrap.append(el('div', 'rm-raf-kitap', cilt(t, r) + '<small>' + t + '<br>' + d + '</small>'));
          });
          icerik.append(wrap);
        }
      },
      g >= 3 ? {
        ad: 'Harezmî ve Bugünkü Rakamlarımız',
        svg: svg(c => c.kitapCilt('', 'altin')),
        sahne: { tema: 'oda' },
        metin: 'Bugün kullandığımız **sıfırdan dokuza kadar** rakamlar Hindistan’da doğdu. Müslüman bilgin **Harezmî**’nin kitaplarıyla bütün dünyaya yayıldı!',
        ciz(icerik) {
          const wrap = el('div', 'rm-sahne-satir');
          wrap.innerHTML =
            '<div class="rm-harezmi">' + cilt('', 'altin') + '<strong>Harezmî’nin kitabı</strong></div>' +
            '<div class="rm-bilgi-kart"><strong>Bugünkü rakamlarımız</strong>' +
            '<div class="rm-rakamlar">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '<span>' + n + '</span>').join('') + '</div>' +
            '<p>Hindistan’da doğdu, Harezmî’nin kitaplarıyla dünyaya yayıldı.</p></div>';
          icerik.append(wrap);
        }
      } : {
        ad: 'Medrese Kitaplığındaki Ciltler',
        svg: svg(c => c.kitapCilt('III', 'yesil')),
        sahne: { tema: 'atolye' },
        metin: 'Medrese kitaplığında ciltler Romen rakamlarıyla sıralanır. Birinci cilde bir çizgi, ikinci cilde iki çizgi, üçüncü cilde üç çizgi yazılır!',
        ciz(icerik) {
          const wrap = el('div', 'rm-raf');
          ['I', 'II', 'III'].forEach((t, i) => {
            wrap.append(el('div', 'rm-raf-kitap', cilt(t, RENKLER[i]) + '<small>' + t + ' = ' + (i + 1) + '</small>'));
          });
          icerik.append(wrap);
        }
      }
    ];

    const rehberli = [
      {
        metin: 'Birlikte deneyelim! Parlayan taş hangi sayıyı gösteriyor?',
        sahne: { tema: 'atolye' },
        secenekler: ['5', '1', '10'],
        ipucu: 'Açık ağızlı bu taş **beş taşıdır**. Beş taşı **beş** demektir!',
        ovgu: 'Harika! Bu taş beş demektir.',
        ciz(icerik) {
          const kutu = el('div', 'rm-sahne-kolon', tas('V', 'vurgu'));
          const not = el('span', 'dz-rozet dz-rozet-krem', 'I = 1 · V = 5 · X = 10');
          not.hidden = true;
          kutu.append(not);
          icerik.append(kutu);
          return { ipucuGoster() { not.hidden = false; not.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: 'Şimdi bu taşa bak! Hangi sayıyı gösteriyor?',
        sahne: { tema: 'atolye' },
        secenekler: ['6', '4', '11'],
        ipucu: 'Büyük taş beş, sağındaki küçük taş bir. Sağa yazılan eklenir: beş artı bir, **altı** eder!',
        ovgu: 'Süper! Beşin sağına bir gelince altı olur.',
        ciz(icerik) {
          const wrap = el('div', 'rm-sahne-kolon', tas('VI'));
          const ac = el('div', 'rm-denklem kucuk', tasKucuk('V') + isaret('+') + tasKucuk('I', 'vurgu') + isaret('=') + '<b class="rm-isaret">5 + 1 = 6</b>');
          ac.hidden = true;
          wrap.append(ac);
          icerik.append(wrap);
          return { ipucuGoster() { ac.hidden = false; ac.classList.add('gk-parla-hedef'); } };
        }
      },
      tasKurma({
        adimlar: [
          {
            hedef: 'VII', sayi: 7,
            soru: 'Sıra sende! Taşlara dokunarak **yedi** sayısını kur. Önce büyük taşı koy, sonra küçükleri sağına ekle!',
            ipucu: 'Sağa eklediğinde toplanır! Önce beş taşını koy, sağına iki tane bir taşı ekle.'
          },
          {
            hedef: 'XI', sayi: 11,
            soru: 'Süper! Şimdi taşlarla **on bir** sayısını kur!',
            ipucu: 'Sağa eklediğinde toplanır! Önce on taşını koy, sağına bir taşı ekle.'
          }
        ],
        ovgu: 'Harika! Yediyi ve on biri taşlarla kurdun!'
      })
    ];

    return {
      sahne: { tema: 'gunduz' },
      ogretilenBilgiler: ['medrese', 'romen-ivx', 'romen-ekle', 'harezmi'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  /* =====================================================================
     2. KANDİL AVI: ÇIKARMA VE ALTIN KURALLAR (id: 'kandil')
     ===================================================================== */
  function kandilModulu(g) {
    const karsilastir = ciftler => ({
      ciz(icerik, ctx) {
        let i = 0;
        const wrap = el('div', 'rm-sahne-kolon');
        const kartlar = el('div', 'rm-karsilastir');
        const goster = () => {
          const [b, k] = ciftler[i], sol = k + b, sag = b + k;
          kartlar.innerHTML =
            '<div class="rm-kars-kart sol"><strong>Sola yaz: çıkar</strong>' +
            '<div class="rm-denklem kucuk">' + tasKucuk(k, 'vurgu') + tasKucuk(b) + '</div>' +
            '<span>' + sol + ' = ' + DEGER[b] + ' − ' + DEGER[k] + ' = ' + deger(sol) + '</span></div>' +
            '<div class="rm-kars-kart sag"><strong>Sağa yaz: ekle</strong>' +
            '<div class="rm-denklem kucuk">' + tasKucuk(b) + tasKucuk(k, 'vurgu') + '</div>' +
            '<span>' + sag + ' = ' + DEGER[b] + ' + ' + DEGER[k] + ' = ' + deger(sag) + '</span></div>';
        };
        goster();
        const btn = ctx.kabuk.buton('Başka örnek', {
          tur: 'birincil', ikon: 'tekrar', sinif: 'dz-mini-btn',
          onClick: () => { i = (i + 1) % ciftler.length; cue('tap', { gain: 0.45 }); goster(); }
        });
        wrap.append(kartlar, btn);
        icerik.append(wrap);
      }
    });

    const kesfet = [
      {
        sahne: { tema: 'aksam' },
        duygu: 'merakli',
        metin: 'Şimdi tersini görelim! Küçük taşı büyük taşın **soluna** koyarsak onu **çıkarırız**. Beşin soluna bir gelince beş eksi bir, **dört** eder. Onun soluna bir gelince on eksi bir, **dokuz** eder. Kandillere dokun!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'rm-sahne-kolon');
          const satir = el('div', 'rm-kandil-satir');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz', 'Bir kandile dokun, yansın!');
          [['IV', '5 − 1 = 4'], ['IX', '10 − 1 = 9']].forEach(([t, d]) => {
            const b = el('button', 'rm-kandil-btn', c.kandil(t, false));
            b.type = 'button';
            b.setAttribute('aria-label', t + ' kandili');
            b.addEventListener('click', () => {
              b.innerHTML = c.kandil(t, true);
              b.classList.add('yanik');
              rozet.className = 'dz-rozet dz-rozet-altin';
              rozet.textContent = t + ' = ' + d;
              cue('star', { gain: 0.5 });
            });
            satir.append(b);
          });
          wrap.append(satir, rozet);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Aynı taşlar, farklı yer! Küçük taş **solda** ise çıkarırız, **sağda** ise ekleriz. Düğmeye dokun, iki yazımı karşılaştır!',
        ...karsilastir([['V', 'I'], ['X', 'I']])
      }
    ];
    if (g >= 3) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'İki altın kural var! Bir taş yan yana **en çok üç kez** yazılır: dört için dört çizgi yazılmaz, beşin soluna bir koyarız. Beş taşı da yan yana **iki kez yazılmaz**: on için on taşını kullanırız.' +
          (g === 4 ? ' Bir de şunu bil: Romen rakamlarında **sıfır yoktur**!' : '') + ' Yasak taşlara dokun, doğrusunu gör!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'rm-sahne-kolon');
          const izgara = el('div', 'rm-kural-izgara');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz', 'Kırmızı çizgili taşlar yasak!');
          const kurallar = [
            ['IIII', 'IV', 'En çok 3 kez: IIII değil IV'],
            ['VV', 'X', 'V iki kez yazılmaz: VV değil X']
          ];
          kurallar.forEach(([yasak, dogru, not]) => {
            const b = el('button', 'rm-kural-kart', '<span class="rm-tas">' + c.romenTas(yasak, 'yasak') + '</span><small>Dokun!</small>');
            b.type = 'button';
            b.addEventListener('click', () => {
              b.innerHTML = '<span class="rm-tas rm-gel">' + c.romenTas(dogru, 'vurgu') + '</span><small>' + not + '</small>';
              b.classList.add('dogru');
              rozet.className = 'dz-rozet dz-rozet-altin';
              rozet.textContent = not;
              cue('star', { gain: 0.45 });
            });
            izgara.append(b);
          });
          if (g === 4) {
            izgara.append(el('div', 'rm-kural-kart sifir',
              '<span class="rm-tas">' + c.romenTas('', 'bos') + '</span><small>Sıfır taşı yoktur!</small>'));
          }
          wrap.append(el('div', 'rm-kural-ust', tasKucuk('III') + '<small>Üç: en çok üç kez</small>'), izgara, rozet);
          icerik.append(wrap);
        }
      });
    }

    const ornekListe = [
      {
        ad: 'Sola Çıkarma: IV ve IX',
        svg: svg(c => c.kandil('IV', true)),
        sahne: { tema: 'aksam' },
        metin: 'Bir taşını beşin soluna koyunca beş eksi bir, **dört** olur. Onun soluna koyunca on eksi bir, **dokuz** olur. Solda duran küçük taş hep çıkarılır!',
        ciz(icerik) {
          const wrap = el('div', 'rm-kandil-satir');
          [['IV', '5 − 1 = 4'], ['IX', '10 − 1 = 9']].forEach(([t, d]) => {
            wrap.append(el('div', 'rm-kandil-kart', '<span class="rm-kandil">' + svg(c => c.kandil(t, true)) + '</span><strong>' + d + '</strong>'));
          });
          icerik.append(wrap);
        }
      },
      {
        ad: 'Sağ mı Sol mu?',
        svg: svg(c => c.romenTas('VI')),
        sahne: { tema: 'atolye' },
        metin: 'Aynı taşlar, farklı yer! Dört ile altı, dokuz ile on bir aynı taşlarla yazılır. Küçük taş solda ise çıkar, sağda ise ekle!',
        ciz(icerik) {
          const izgara = el('div', 'rm-ikili-izgara');
          [['IV', 4], ['VI', 6], ['IX', 9], ['XI', 11]].forEach(([t, n]) => {
            izgara.append(el('div', 'rm-bilgi-tas', tasKucuk(t) + '<strong>' + t + ' = ' + n + '</strong>'));
          });
          icerik.append(izgara);
        }
      },
      g >= 3 ? {
        ad: 'Yasak Yazımlar',
        svg: svg(c => c.romenTas('VV', 'yasak')),
        sahne: { tema: 'atolye' },
        metin: 'Dört çizgi yan yana yazılmaz, dört için beşin soluna bir koyarız. İki beş yan yana yazılmaz, on taşını kullanırız.' +
          (g === 4 ? ' Romen rakamlarında sıfır da yoktur!' : ''),
        ciz(icerik) {
          const wrap = el('div', 'rm-sahne-kolon');
          [['IIII', 'IV'], ['VV', 'X']].forEach(([y, d]) => {
            wrap.append(el('div', 'rm-denklem kucuk', tasKucuk(y, 'yasak') + '<b class="rm-ok">' + ikon('ileri') + '</b>' + tasKucuk(d, 'vurgu')));
          });
          if (g === 4) wrap.append(el('span', 'dz-rozet dz-rozet-krem', 'Sıfır için taş yok!'));
          icerik.append(wrap);
        }
      } : {
        ad: 'Parlayan Kandiller: IV ve IX',
        svg: svg(c => c.kandil('IX', true)),
        sahne: { tema: 'gece' },
        metin: 'Medresenin kandillerine bak! Birinde dört, birinde dokuz yazıyor. İkisinde de küçük taş solda duruyor, yani çıkarıyoruz.',
        ciz(icerik) {
          const wrap = el('div', 'rm-kandil-satir');
          ['IV', 'IX'].forEach(t => wrap.append(el('span', 'rm-kandil', svg(c => c.kandil(t, true)))));
          icerik.append(wrap);
        }
      }
    ];

    const kandilSoru = (t, secenekler, ipucu, ovgu, d) => ({
      metin: t === 'IV' ? 'Birlikte deneyelim! Bu kandilde hangi sayı yazıyor?' : 'Peki bu kandildeki sayı kaç?',
      sahne: { tema: 'aksam' },
      secenekler, ipucu, ovgu,
      ciz(icerik) {
        const wrap = el('div', 'rm-sahne-satir');
        wrap.append(el('span', 'rm-kandil buyuk', svg(c => c.kandil(t, true))));
        const kart = el('div', 'rm-bilgi-kart', '<strong>' + t + ' = ' + d + '</strong>');
        kart.hidden = true;
        wrap.append(kart);
        icerik.append(wrap);
        return { ipucuGoster() { kart.hidden = false; kart.classList.add('gk-parla-hedef'); } };
      }
    });

    const rehberli = [
      kandilSoru('IV', ['4', '6', '5'], 'Bir taşı beşin **soluna** yazılmış. Sola yazılan çıkarılır: beş eksi bir, **dört** eder!', 'Harika! Beşin soluna bir gelince dört olur.', '5 − 1 = 4'),
      kandilSoru('IX', ['9', '11', '10'], 'Bir taşı onun **soluna** yazılmış. Sola yazılan çıkarılır: on eksi bir, **dokuz** eder!', 'Süper! Onun soluna bir gelince dokuz olur.', '10 − 1 = 9'),
      tasKurma({
        adimlar: [
          {
            hedef: 'IV', sayi: 4,
            soru: 'Sıra sende! Taşlarla **dört** sayısını yaz. Hangi taş solda duracak?',
            ipucu: 'Sola yazılan çıkarılır! Önce bir taşını, sonra beş taşını koy.',
            ucIpucu: 'Bir taş yan yana **en çok üç kez** yazılır! Beşin **soluna** bir koy.'
          },
          {
            hedef: 'IX', sayi: 9,
            soru: 'Süper! Şimdi taşlarla **dokuz** sayısını yaz!',
            ipucu: 'Sola yazılan çıkarılır! Önce bir taşını, sonra on taşını koy.',
            ucIpucu: 'Bir taş yan yana **en çok üç kez** yazılır! Onun **soluna** bir koy.'
          }
        ],
        ovgu: 'Harika! Dördü ve dokuzu çıkarma kuralıyla yazdın!'
      })
    ];

    return {
      sahne: { tema: 'aksam' },
      ogretilenBilgiler: ['romen-cikar', 'romen-uc', 'romen-v', 'romen-sifir'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  /* =====================================================================
     3. KIRIK KADRAN: SAAT, 1–20 VE YÜZYILLAR (id: 'kadran')
     ===================================================================== */
  function kadranModulu(g) {
    const kadranKutu = (eksik, vurgu, cls = '') => el('div', 'rm-kadran-kutu ' + cls, svg(c => c.romenKadran(eksik, vurgu)));

    const kesfet = [
      {
        sahne: { tema: 'gunduz' },
        duygu: 'merakli',
        metin: 'Eski saatlerin kadranında **Romen rakamları** vardır! Birden on ikiye kadar bütün saatler burada. Bir rakama dokun, hangi sayı olduğunu gör!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'rm-sahne-kolon');
          const kutu = el('div', 'rm-kadran-kutu dokun', c.romenKadran());
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz', 'Kadrandaki bir rakama dokun!');
          kutu.addEventListener('click', e => {
            const s = e.target.closest?.('[data-saat]');
            if (!s) return;
            const h = Number(s.dataset.saat);
            kutu.innerHTML = c.romenKadran([], h);
            rozet.className = 'dz-rozet dz-rozet-altin';
            rozet.textContent = romen(h) + ' = ' + h;
            cue('tap', { gain: 0.45 });
          });
          wrap.append(kutu, rozet);
          icerik.append(wrap);
        }
      }
    ];
    if (g < 3) {
      kesfet.push({
        sahne: { tema: 'gunduz' },
        duygu: 'gosteren',
        metin: 'Kadranda iki rakam **çıkarma** ile yazılır: **dört** ve **dokuz**! Düğmeye dokun, ikisini sırayla gör.',
        ciz(icerik, ctx) {
          const c = C();
          const ornekler = [[4, 'IV = 5 − 1 = 4'], [9, 'IX = 10 − 1 = 9']];
          let i = 0;
          const wrap = el('div', 'rm-sahne-kolon');
          const kutu = el('div', 'rm-kadran-kutu');
          const rozet = el('span', 'dz-rozet dz-rozet-altin');
          const goster = () => { kutu.innerHTML = c.romenKadran([], ornekler[i][0]); rozet.textContent = ornekler[i][1]; };
          goster();
          const btn = ctx.kabuk.buton('Öbürünü göster', {
            tur: 'birincil', ikon: 'tekrar', sinif: 'dz-mini-btn',
            onClick: () => { i = (i + 1) % ornekler.length; cue('star', { gain: 0.45 }); goster(); }
          });
          wrap.append(kutu, rozet, btn);
          icerik.append(wrap);
        }
      });
    }
    if (g >= 3) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Kitaplıkta on üçten yirmiye kadar ciltler var! Hepsinde önce on taşı durur, sağına eklenen taşlar toplanır. Yirmi ise yan yana **iki on taşıdır**. Bir cilde dokun!',
        ciz(icerik) {
          const wrap = el('div', 'rm-sahne-kolon');
          const raf = el('div', 'rm-raf genis');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz', 'Bir cilde dokun, sayısını gör!');
          for (let n = 13; n <= 20; n++) {
            const t = romen(n);
            const b = el('button', 'rm-raf-kitap', cilt(t, RENKLER[n % 5]) + '<small hidden>' + n + '</small>');
            b.type = 'button';
            b.setAttribute('aria-label', t + ' cildi');
            b.addEventListener('click', () => {
              b.querySelector('small').hidden = false;
              b.classList.add('secili');
              rozet.className = 'dz-rozet dz-rozet-altin';
              rozet.textContent = t + ' = ' + n;
              cue('tap', { gain: 0.45 });
            });
            raf.append(b);
          }
          wrap.append(raf, rozet);
          icerik.append(wrap);
        }
      });
    }
    if (g === 4) {
      kesfet.push({
        sahne: { tema: 'oda' },
        duygu: 'gosteren',
        metin: 'Yüzyılları da Romen rakamıyla yazarız! İki on taşı ve bir taşı yan yana: on artı on artı bir, **yirmi bir** eder. Şu an **yirmi birinci yüzyıldayız**! Düğmeye dokun, taşları topla.',
        ciz(icerik, ctx) {
          const wrap = el('div', 'rm-sahne-kolon');
          const denklem = el('div', 'rm-denklem');
          const rozet = el('span', 'dz-rozet dz-rozet-altin', 'XXI. yüzyıl = 21. yüzyıl');
          const parcalar = ['X', 'X', 'I'];
          let n = 0;
          const goster = () => {
            denklem.innerHTML = parcalar.map((t, i) => i < n ? tas(t, i === n - 1 ? 'vurgu' : 'normal') : tas('', 'bos')).join(isaret('+'));
            const top = parcalar.slice(0, n).reduce((a, t) => a + DEGER[t], 0);
            rozet.textContent = n < 3 ? 'Toplam: ' + top : 'XXI = 10 + 10 + 1 = 21 · XXI. yüzyıl';
          };
          goster();
          const btn = ctx.kabuk.buton('Taş ekle', {
            tur: 'birincil', ikon: 'ileri', sinif: 'dz-mini-btn',
            onClick: () => { n = n >= 3 ? 0 : n + 1; cue('star', { gain: 0.45 }); goster(); }
          });
          wrap.append(denklem, rozet, btn);
          icerik.append(wrap);
        }
      });
    }

    const ornekListe = [
      {
        ad: 'Saat Kadranındaki 12 Rakam',
        svg: svg(c => c.romenKadran()),
        sahne: { tema: 'gunduz' },
        metin: 'Saat kadranında birden on ikiye kadar **on iki** Romen rakamı vardır. Dört ve dokuz çıkarma kuralıyla yazılır, ötekiler ekleyerek!',
        ciz(icerik) {
          const wrap = el('div', 'rm-sahne-satir');
          wrap.append(kadranKutu([], [4, 9], 'kucuk'));
          const tablo = el('div', 'rm-saat-tablo');
          for (let h = 1; h <= 12; h++) tablo.append(el('span', h === 4 || h === 9 ? 'vurgu' : '', '<b>' + romen(h) + '</b>' + h));
          wrap.append(tablo);
          icerik.append(wrap);
        }
      },
      g >= 3 ? {
        ad: '13’ten 20’ye Kitap Ciltleri',
        svg: svg(c => c.kitapCilt('XV', 'mor')),
        sahne: { tema: 'atolye' },
        metin: 'Kitaplıktaki ciltler on üçten yirmiye kadar sıralanmış. Hepsinde önce on taşı var, sağına eklenen taşlar toplanır. Yirmi, iki tane on taşıdır!',
        ciz(icerik) {
          const raf = el('div', 'rm-raf genis');
          for (let n = 13; n <= 20; n++) raf.append(el('div', 'rm-raf-kitap', cilt(romen(n), RENKLER[n % 5]) + '<small>' + n + '</small>'));
          icerik.append(raf);
        }
      } : {
        ad: 'Kadranın Dört Ana Saati',
        svg: svg(c => c.romenKadran([], [12, 3, 6, 9])),
        sahne: { tema: 'gunduz' },
        metin: 'Kadranın tepesinde **on iki**, sağında **üç**, altında **altı**, solunda **dokuz** yazar. Bu dört saati bilen, kadranı kolayca okur!',
        ciz(icerik) {
          const wrap = el('div', 'rm-sahne-satir');
          wrap.append(kadranKutu([], [12, 3, 6, 9]));
          const tablo = el('div', 'rm-saat-tablo dort');
          [12, 3, 6, 9].forEach(h => tablo.append(el('span', 'vurgu', '<b>' + romen(h) + '</b>' + h)));
          wrap.append(tablo);
          icerik.append(wrap);
        }
      },
      g >= 3 ? {
        ad: g === 4 ? 'XXI. Yüzyıl ve Kullanım Alanları' : 'Romen Rakamları Nerede Kullanılır?',
        svg: svg(c => c.romenTas('XXI')),
        sahne: { tema: 'oda' },
        metin: 'Romen rakamlarını saat kadranlarında, kitapların cilt ve bölüm numaralarında ve yüzyılları yazarken kullanırız.' +
          (g === 4 ? ' Şu an yirmi birinci yüzyıldayız!' : ''),
        ciz(icerik) {
          const wrap = el('div', 'rm-kullanim');
          wrap.append(
            el('div', 'rm-kullanim-kart', '<span class="rm-kadran-mini">' + svg(c => c.romenKadran()) + '</span><strong>Saat kadranı</strong>'),
            el('div', 'rm-kullanim-kart', cilt('III', 'mercan') + '<strong>Cilt ve bölüm</strong>'),
            el('div', 'rm-kullanim-kart', tasKucuk('XXI.', g === 4 ? 'vurgu' : 'normal') + '<strong>Yüzyıl' + (g === 4 ? ': 21.' : '') + '</strong>')
          );
          icerik.append(wrap);
        }
      } : {
        ad: 'Saatte IV ve IX',
        svg: svg(c => c.romenTas('IV')),
        sahne: { tema: 'gunduz' },
        metin: 'Kadranda dört ve dokuz çıkarma ile yazılır: dört için beşin soluna bir, dokuz için onun soluna bir konur.',
        ciz(icerik) {
          const wrap = el('div', 'rm-sahne-satir');
          wrap.append(kadranKutu([], [4, 9]));
          wrap.append(el('div', 'rm-sahne-kolon', '<span class="dz-rozet dz-rozet-altin">IV = 5 − 1 = 4</span><span class="dz-rozet dz-rozet-altin">IX = 10 − 1 = 9</span>'));
          icerik.append(wrap);
        }
      }
    ];

    const kirikKadran = {
      metin: 'Saat kadranı kırılmış! Dört ile dokuzun taşları düşmüş. Önce **dördün** yerine gelecek taşı seç!',
      tur: 'ozel',
      sahne: { tema: 'gunduz' },
      ipucu: 'Dört, beşin **soluna** bir yazılarak yapılır. Altın halkalı boş yuvaya bak!',
      ovgu: 'Harika! Kadranı onardın, bütün saatler yerinde!',
      kur(alan, icerik, ctx) {
        const c = C();
        const adimlar = [
          { saat: 4, ipucu: 'Dört, beşin **soluna** bir yazılarak yapılır. Altın halkalı boş yuvaya bak!' },
          { saat: 9, soru: 'Süper! Şimdi **dokuzun** yerine gelecek taşı seç!', ipucu: 'Dokuz, onun **soluna** bir yazılarak yapılır. Altın halkalı boş yuvaya bak!' }
        ];
        let step = 0, bitti = false;
        const eksik = [4, 9];
        const wrap = el('div', 'rm-sahne-kolon');
        const kutu = el('div', 'rm-kadran-kutu', c.romenKadran(eksik));
        const rozet = el('span', 'dz-rozet dz-rozet-altin', 'Adım 1 / 2 · Dördün taşı');
        wrap.append(kutu, rozet);
        icerik.append(wrap);
        const satir = el('div', 'dz-kontrol-satir rm-tas-tepsi');
        for (const t of ['VI', 'IV', 'XI', 'IX']) {
          const b = el('button', 'gk-btn gk-btn-ikincil rm-tas-btn', '<span class="rm-tas mini">' + c.romenTas(t) + '</span>');
          b.type = 'button';
          b.setAttribute('aria-label', t + ' taşı');
          b.addEventListener('click', () => {
            if (bitti) return;
            const a = adimlar[step];
            if (t === romen(a.saat)) {
              eksik.splice(eksik.indexOf(a.saat), 1);
              kutu.innerHTML = c.romenKadran(eksik, a.saat);
              b.disabled = true;
              b.classList.add('gk-dogru');
              cue('star', { gain: 0.5 });
              ctx.kabuk.ipucu(null);
              if (step === 0) {
                step = 1;
                rozet.textContent = 'Adım 2 / 2 · Dokuzun taşı';
                ctx.kabuk.soyle(adimlar[1].soru, { duygu: 'merakli' });
              } else {
                bitti = true;
                rozet.textContent = 'IV = 4 · IX = 9 · Kadran tamam!';
                ctx.dogruYap('Harika! Kadranı onardın, bütün saatler yerinde!');
              }
            } else {
              kutu.innerHTML = c.romenKadran(eksik, a.saat);
              kutu.classList.add('gk-parla-hedef');
              ctx.ipucuVer(a.ipucu);
            }
          });
          satir.append(b);
        }
        alan.append(satir);
      }
    };

    const ikinci = g >= 3 ? {
      metin: 'Kitaplıktan bir cilt aldık. Bu cildin numarası kaç?',
      sahne: { tema: 'atolye' },
      secenekler: ['14', '16', '9'],
      ipucu: 'Önce on taşı var, sonra bir taşı beşin solunda: beş eksi bir, dört eder. On artı dört, **on dört**!',
      ovgu: 'Aferin! Bu, on dördüncü cilt.',
      ciz(icerik) {
        const wrap = el('div', 'rm-sahne-satir', cilt('XIV', 'mor'));
        const ac = el('div', 'rm-denklem kucuk', tasKucuk('X') + isaret('+') + tasKucuk('IV', 'vurgu') + '<b class="rm-isaret">10 + 4 = 14</b>');
        ac.hidden = true;
        wrap.append(ac);
        icerik.append(wrap);
        return { ipucuGoster() { ac.hidden = false; ac.classList.add('gk-parla-hedef'); } };
      }
    } : {
      metin: 'Kadranın en tepesindeki parlayan rakam kaçtır?',
      sahne: { tema: 'gunduz' },
      secenekler: ['12', '11', '10'],
      ipucu: 'On taşının sağında iki tane bir taşı var. On artı iki, **on iki** eder!',
      ovgu: 'Aferin! Kadranın tepesinde on iki yazar.',
      ciz(icerik) {
        const kutu = kadranKutu([], 12);
        icerik.append(kutu);
        return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
      }
    };

    const ucuncu = g === 4 ? {
      metin: 'Takvimde 2026 yılı yazıyor. Şu an hangi yüzyıldayız?',
      sahne: { tema: 'oda' },
      secenekler: ['XXI. yüzyıl', 'XX. yüzyıl', 'XIX. yüzyıl'],
      ipucu: 'İki on taşı ve bir taşı: on artı on artı bir, **yirmi bir**. Şu an **yirmi birinci** yüzyıldayız!',
      ovgu: 'Harika! Şu an yirmi birinci yüzyıldayız.',
      ciz(icerik) {
        const wrap = el('div', 'rm-sahne-satir', '<div class="rm-takvim"><small>Takvim</small><strong>2026</strong></div>');
        const ac = el('div', 'rm-denklem kucuk', tasKucuk('X') + isaret('+') + tasKucuk('X') + isaret('+') + tasKucuk('I') + '<b class="rm-isaret">= 21</b>');
        ac.hidden = true;
        wrap.append(ac);
        icerik.append(wrap);
        return { ipucuGoster() { ac.hidden = false; ac.classList.add('gk-parla-hedef'); } };
      }
    } : g === 3 ? {
      metin: 'Romen rakamlarını nerede kullanırız?',
      sahne: { tema: 'oda' },
      secenekler: ['Saat kadranlarında, kitap ciltlerinde', 'Telefon numaralarını yazarken', 'Market fişindeki fiyatlarda'],
      ipucu: 'Eski saatlerin kadranına ve kitaplıktaki ciltlere bak! Romen rakamları **saat kadranlarında** ve **kitap ciltlerinde** yazar.',
      ovgu: 'Süper! Romen rakamlarını kadranlarda, ciltlerde ve yüzyıllarda kullanırız.',
      ciz(icerik) {
        const wrap = el('div', 'rm-kullanim');
        const k1 = el('div', 'rm-kullanim-kart', '<span class="rm-kadran-mini">' + svg(c => c.romenKadran()) + '</span>');
        const k2 = el('div', 'rm-kullanim-kart', cilt('VII', 'yesil'));
        wrap.append(k1, k2);
        icerik.append(wrap);
        return { ipucuGoster() { k1.classList.add('gk-parla-hedef'); k2.classList.add('gk-parla-hedef'); } };
      }
    } : {
      metin: 'Kadranın en altında parlayan rakam kaçtır?',
      sahne: { tema: 'gunduz' },
      secenekler: ['6', '4', '9'],
      ipucu: 'Beş taşının sağına bir taşı gelmiş. Beş artı bir, **altı** eder!',
      ovgu: 'Harika! Kadranın en altında altı yazar.',
      ciz(icerik) {
        const kutu = kadranKutu([], 6);
        icerik.append(kutu);
        return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
      }
    };

    return {
      sahne: { tema: 'gunduz' },
      ogretilenBilgiler: ['romen-12', 'romen-20', 'romen-nerede', 'yuzyil'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli: [kirikKadran, ikinci, ucuncu]
    };
  }

  function modul(adimId, g = 4) {
    if (adimId === 'taslar') return taslarModulu(g);
    if (adimId === 'kandil') return kandilModulu(g);
    if (adimId === 'kadran') return kadranModulu(g);
    return null;
  }

  // tools/turkce_metinler.js için bütün seslendirilen Türkçe metinleri döndürür (DOM gerektirmez).
  function metinler() {
    const out = new Set();
    const ekle = m => { if (m) out.add(m); };
    for (const g of [2, 3, 4]) {
      for (const id of ['taslar', 'kandil', 'kadran']) {
        const m = modul(id, g);
        if (!m) continue;
        for (const k of m.kesfet || []) ekle(k.metin);
        for (const o of m.ornekler?.liste || []) ekle(o.metin);
        for (const r of m.rehberli || []) {
          ekle(r.metin);
          ekle(r.ipucu);
          ekle(r.ovgu);
        }
      }
    }
    // Özel rehberli görevlerdeki adım soruları ve ipuçları
    ekle(UC_IPUCU);
    ekle(V_IPUCU);
    ekle('Sağa eklediğinde toplanır! Önce on taşını koy, sağına bir taşı ekle.');
    ekle('Süper! Şimdi taşlarla **on bir** sayısını kur!');
    ekle('Süper! Şimdi taşlarla **dokuz** sayısını yaz!');
    ekle('Sola yazılan çıkarılır! Önce bir taşını, sonra on taşını koy.');
    ekle('Bir taş yan yana **en çok üç kez** yazılır! Beşin **soluna** bir koy.');
    ekle('Bir taş yan yana **en çok üç kez** yazılır! Onun **soluna** bir koy.');
    ekle('Süper! Şimdi **dokuzun** yerine gelecek taşı seç!');
    ekle('Dokuz, onun **soluna** bir yazılarak yapılır. Altın halkalı boş yuvaya bak!');
    return [...out];
  }

  return { modul, metinler, romen, deger };
})();
if (typeof window !== 'undefined') window.tapinakDersler = tapinakDersler;
if (typeof globalThis !== 'undefined') globalThis.tapinakDersler = tapinakDersler;
