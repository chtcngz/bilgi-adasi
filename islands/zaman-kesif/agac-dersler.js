// Genel Kültür Koyu · Mevsimler Adası: 3 mikro-bölümün 4 aşamalı pedagojik modülleri (window.agacDersler).
// Her mikro-bölüm motor.js üzerinden gkMotor.calistir(...) ile çalışır:
//   0 Keşfet      2-3 kısa, etkileşimli sahne
//   1 Örnekler    4 günlük hayat / doğa örneği (sıfır emoji)
//   2 Birlikte    3 cezasız rehberli görev (seçenekli + etkileşimli; yanlışta sahnede görsel ipucu parlar)
//   3 Pekiştirme  agac.js içindeki oyunlar (#kz-oyun içinde 4 aşamalı şeritle kesintisiz bağlanır).
const agacDersler = (() => {
  const C = () => (typeof cizim !== 'undefined' ? cizim : (typeof window !== 'undefined' ? window.cizim : null));
  const cue = (ad, o) => { try { if (typeof playCue === 'function') playCue(ad, o); } catch {} };
  const svg = fn => { const c = C(); return c ? fn(c) : ''; };

  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const carkGoster = (kutu, mId) => {
    const w = kutu.querySelector('.ba-season-wheel-wrap');
    if (w) w.dataset.mevsim = mId || 'ilkbahar';
    else kutu.innerHTML = C().mevsimCarki(mId);
  };

  const MEVSIMLER = [
    {
      id: 'ilkbahar', ad: 'İlkbahar', aylar: ['Mart', 'Nisan', 'Mayıs'],
      kisa: 'Çiçeklenen Çınar · 3 ay',
      ozet: 'Havalar ısınır, ağaçlar çiçek açar!',
      giysiler: [['hirka', 'Hırka']],
      tema: 'gunduz'
    },
    {
      id: 'yaz', ad: 'Yaz', aylar: ['Haziran', 'Temmuz', 'Ağustos'],
      kisa: 'Güneşli Sıcak Günler · 3 ay',
      ozet: 'Hava sıcaktır, günler uzundur; ince giyinir, şapka takarız!',
      giysiler: [['tisort', 'Tişört'], ['sapka', 'Şapka']],
      tema: 'gunduz'
    },
    {
      id: 'sonbahar', ad: 'Sonbahar', aylar: ['Eylül', 'Ekim', 'Kasım'],
      kisa: 'Dökülen Yapraklar · 3 ay',
      ozet: 'Yapraklar sararıp dökülür, yağmur başlar; yağmurluk ve şemsiye alırız!',
      giysiler: [['yagmurluk', 'Yağmurluk'], ['semsiye', 'Şemsiye']],
      tema: 'sabah'
    },
    {
      id: 'kis', ad: 'Kış', aylar: ['Aralık', 'Ocak', 'Şubat'],
      kisa: 'Karlı Soğuk Günler · 3 ay',
      ozet: 'Hava soğuktur, kar yağar, günler kısadır; mont, atkı, bere ve eldiven giyeriz!',
      giysiler: [['mont', 'Mont'], ['atki', 'Atkı'], ['bere', 'Bere'], ['eldiven', 'Eldiven']],
      tema: 'atolye'
    }
  ];
  const M_BY_ID = Object.fromEntries(MEVSIMLER.map(m => [m.id, m]));

  const GIYSI_AD = {
    sapka: 'Şapka', tisort: 'Tişört', yagmurluk: 'Yağmurluk', semsiye: 'Şemsiye',
    mont: 'Mont', atki: 'Atkı', bere: 'Bere', eldiven: 'Eldiven', hirka: 'Hırka'
  };

  /* =====================================================================
     1. DÖRT MEVSİM DÖNGÜSÜ (id: 'cark')
     ===================================================================== */
  function carkModulu() {
    const kesfet = [
      {
        sahne: { tema: 'gunduz' },
        duygu: 'merakli',
        metin: 'Bir yılda **dört mevsim** vardır: **ilkbahar, yaz, sonbahar ve kış**! Büyük Çınar her mevsimde değişir. Düğmeye dokunup dört mevsimi izle!',
        ciz(icerik, ctx) {
          const c = C();
          const wrap = el('div', 'mv-sahne-kolon');
          const agacKutu = el('div', 'mv-agac-kutu');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz');
          let idx = 0;

          const goster = () => {
            const m = MEVSIMLER[idx];
            agacKutu.innerHTML = c.cinarAgaci(m.id);
            rozet.className = 'dz-rozet mv-rozet-' + m.id;
            rozet.textContent = (idx + 1) + '. Mevsim: ' + m.ad + ' · ' + m.ozet;
          };
          goster();

          const btn = ctx.kabuk.buton('Mevsimi değiştir!', {
            tur: 'birincil', ikon: 'ileri', sinif: 'dz-mini-btn',
            onClick: () => { idx = (idx + 1) % 4; cue('star', { gain: 0.45 }); goster(); }
          });
          wrap.append(agacKutu, rozet, btn);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Mevsimler hep **aynı sırayla** gelir: **İlkbahar, Yaz, Sonbahar, Kış**; sonra yine **İlkbahar**! Düğmeye dokun, Yıl Çarkı sırayla dönsün.',
        ciz(icerik, ctx) {
          const c = C();
          const wrap = el('div', 'mv-sahne-kolon');
          const satir = el('div', 'mv-sahne-satir');
          const carkKutu = el('div', 'mv-cark-kutu');
          const siraKutu = el('div', 'mv-sira-kolon');
          let idx = 0;

          const goster = () => {
            const aktif = MEVSIMLER[idx];
            const sonraki = MEVSIMLER[(idx + 1) % 4];
            carkGoster(carkKutu, aktif.id);
            siraKutu.innerHTML =
              '<div class="mv-sira-haplar">' +
              MEVSIMLER.map((m, i) =>
                '<span class="mv-sira-hap ' + m.id + (i === idx ? ' aktif' : '') + '">' + m.ad + '</span>'
              ).join('<b class="mv-ok">→</b>') +
              '</div>' +
              '<span class="dz-rozet mv-rozet-' + aktif.id + '">' + aktif.ad + ' mevsiminden sonra ' + sonraki.ad + ' gelir!</span>';
          };
          goster();

          const btn = ctx.kabuk.buton('Sonraki mevsim', {
            tur: 'birincil', ikon: 'tekrar', sinif: 'dz-mini-btn',
            onClick: () => { idx = (idx + 1) % 4; cue('tap', { gain: 0.48 }); goster(); }
          });
          satir.append(carkKutu, siraKutu);
          wrap.append(satir, btn);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: '**Her mevsim tam 3 aydır!** Dört mevsimin 3’er ayı birleşince **3 artı 3 artı 3 artı 3 eşittir 12 ay**, yani **1 yıl** eder! Bir mevsime dokunup 3 boncuğunu gör.',
        ciz(icerik) {
          const wrap = el('div', 'mv-sahne-kolon');
          const tablo = el('div', 'mv-boncuk-tablo');
          const rozet = el('span', 'dz-rozet dz-rozet-altin', '3 + 3 + 3 + 3 = 12 ay = 1 yıl!');

          const satirlar = MEVSIMLER.map(m => {
            const b = el('button', 'mv-boncuk-satir ' + m.id,
              '<strong>' + m.ad + '</strong>' +
              '<span class="mv-boncuklar">' +
              m.aylar.map(ay => '<i class="mv-boncuk">' + ay + '</i>').join('') +
              '</span><small>3 ay</small>');
            b.type = 'button';
            b.addEventListener('click', () => {
              satirlar.forEach(x => x.classList.remove('secili'));
              b.classList.add('secili');
              rozet.className = 'dz-rozet mv-rozet-' + m.id;
              rozet.textContent = m.ad + ': tam 3 ay (' + m.aylar.join(', ') + ')!';
              cue('tap', { gain: 0.45 });
            });
            tablo.append(b);
            return b;
          });
          wrap.append(tablo, rozet);
          icerik.append(wrap);
        }
      }
    ];

    const ornekListe = MEVSIMLER.map(m => ({
      ad: m.ad + ' (' + m.kisa + ')',
      svg: svg(c => c.yaprak(m.id)),
      sahne: { tema: m.tema },
      metin: '**' + m.ad + '** tam **3 ay** sürer! ' + m.ozet,
      ciz(icerik) {
        const c = C();
        const wrap = el('div', 'mv-sahne-satir');
        wrap.innerHTML =
          '<div class="mv-agac-kutu">' + c.cinarAgaci(m.id) + '</div>' +
          '<div class="mv-bilgi-kart ' + m.id + '">' +
          '<strong>' + m.ad + ' · 3 Ay</strong>' +
          '<p>' + m.ozet + '</p>' +
          '<div class="mv-mini-boncuklar">' +
          m.aylar.map(ay => '<span>' + ay + '</span>').join('') +
          '</div></div>';
        icerik.append(wrap);
      }
    }));

    const rehberli = [
      {
        metin: 'Birlikte deneyelim! Bir yılda kaç **mevsim** vardır?',
        sahne: { tema: 'atolye' },
        secenekler: ['4 mevsim', '3 mevsim', '6 mevsim'],
        ipucu: 'Yıl Çarkı’ndaki renkli dilimleri say! **İlkbahar, Yaz, Sonbahar ve Kış** olmak üzere **4 mevsim** vardır.',
        ovgu: 'Harika! Bir yılda dört mevsim vardır!',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'mv-cark-kutu', c.mevsimCarki());
          icerik.append(kutu);
          return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: 'Her mevsim tam kaç **aydır**?',
        sahne: { tema: 'atolye' },
        secenekler: ['3 ay', '4 ay', '6 ay'],
        ipucu: 'Her mevsimin boncuklarını say! **Her mevsim 3 aydır** (4 × 3 = 12 ay).',
        ovgu: 'Aferin! Her mevsim tam 3 aydır!',
        ciz(icerik) {
          const tablo = el('div', 'mv-boncuk-tablo statik');
          MEVSIMLER.forEach(m => {
            tablo.append(el('div', 'mv-boncuk-satir ' + m.id,
              '<strong>' + m.ad + '</strong><span class="mv-boncuklar">' +
              '<i class="mv-boncuk nokta">1</i><i class="mv-boncuk nokta">2</i><i class="mv-boncuk nokta">3</i>' +
              '</span>'));
          });
          icerik.append(tablo);
          return {
            ipucuGoster() {
              tablo.querySelectorAll('.mv-boncuk').forEach(x => x.classList.add('gk-parla-hedef'));
            }
          };
        }
      },
      {
        metin: 'Yıl Çarkı’na bak! **Yazdan** hemen sonra hangi mevsim gelir? Doğru mevsime dokun!',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: 'Çarktaki altın oku takip et! Yazdan hemen sonra **Sonbahar** gelir.',
        ovgu: 'Harika! Mevsimlerin sırasını tam çözdün: İlkbahar, Yaz, Sonbahar, Kış ve yine İlkbahar!',
        kur(alan, icerik, ctx) {
          const c = C();
          const adimlar = [
            {
              aktif: 'yaz', hedef: 'sonbahar',
              soru: 'Yıl Çarkı’na bak! **Yazdan** hemen sonra hangi mevsim gelir? Doğru mevsime dokun!',
              ipucu: 'Çarktaki altın oku takip et! Yazdan hemen sonra **Sonbahar** gelir. Sonbahara dokun!'
            },
            {
              aktif: 'kis', hedef: 'ilkbahar',
              soru: 'Süper! Peki **kıştan** sonra hangi mevsim başlar? Doğru mevsime dokun!',
              ipucu: 'Kış bitince döngü yeniden başlar! Kıştan sonra **İlkbahar** gelir. İlkbahara dokun!'
            }
          ];
          let step = 0, bitti = false;
          const wrap = el('div', 'mv-sahne-kolon');
          const carkKutu = el('div', 'mv-cark-kutu', c.mevsimCarki(adimlar[0].aktif));
          const rozet = el('span', 'dz-rozet dz-rozet-altin', 'Adım 1 / 2 · Yaz → ?');
          wrap.append(carkKutu, rozet);
          icerik.append(wrap);

          const satir = el('div', 'dz-kontrol-satir');
          MEVSIMLER.forEach(m => {
            const b = el('button', 'gk-btn gk-btn-ikincil mv-mevsim-btn ' + m.id,
              '<span class="mv-btn-svg">' + c.yaprak(m.id) + '</span><span>' + m.ad + '</span>');
            b.type = 'button';
            b.addEventListener('click', () => {
              if (bitti) return;
              const cur = adimlar[step];
              if (m.id === cur.hedef) {
                carkKutu.classList.remove('gk-parla-hedef');
                carkGoster(carkKutu, cur.hedef);
                cue('star', { gain: 0.5 });
                if (step === 0) {
                  step = 1;
                  rozet.textContent = 'Adım 2 / 2 · Kış → ?';
                  ctx.kabuk.ipucu(null);
                  setTimeout(() => {
                    if (ctx.kabuk.durdu) return;
                    carkGoster(carkKutu, adimlar[1].aktif);
                    ctx.kabuk.soyle(adimlar[1].soru, { duygu: 'merakli' });
                  }, 650);
                } else {
                  bitti = true;
                  rozet.textContent = 'İlkbahar → Yaz → Sonbahar → Kış → İlkbahar!';
                  ctx.dogruYap('Harika! Mevsimlerin sırasını tam çözdün: İlkbahar, Yaz, Sonbahar, Kış ve yine İlkbahar!');
                }
              } else {
                carkGoster(carkKutu, cur.hedef);
                carkKutu.classList.add('gk-parla-hedef');
                ctx.ipucuVer(cur.ipucu);
              }
            });
            satir.append(b);
          });
          alan.append(satir);
        }
      }
    ];

    return {
      sahne: { tema: 'gunduz' },
      ogretilenBilgiler: ['mevsim-dort', 'mevsim-sira', 'mevsim-ay'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  /* =====================================================================
     2. AYLAR VE MEVSİMLER (id: 'yaprak')
     ===================================================================== */
  function yaprakModulu() {
    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Her mevsimin kendine ait **3 ayı** vardır! Bir mevsime dokun, o mevsimin **3 ay yaprağı** parlasın!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'mv-sahne-kolon');
          const grid = el('div', 'mv-dal-izgara');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz', 'Bir mevsime dokunup 3 ayını gör!');

          const kartlar = MEVSIMLER.map(m => {
            const b = el('button', 'mv-dal-kart ' + m.id,
              '<strong>' + m.ad + '</strong>' +
              '<div class="mv-dal-yapraklar">' +
              m.aylar.map(ay => '<span class="mv-yaprak-mini">' + c.yaprak(m.id, ay) + '</span>').join('') +
              '</div>');
            b.type = 'button';
            b.addEventListener('click', () => {
              kartlar.forEach(x => x.classList.remove('secili'));
              b.classList.add('secili');
              rozet.className = 'dz-rozet mv-rozet-' + m.id;
              rozet.textContent = m.ad + ' ayları: ' + m.aylar.join(', ') + '!';
              cue('tap', { gain: 0.48 });
            });
            grid.append(b);
            return b;
          });
          wrap.append(grid, rozet);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Özel bir ipucu! **Aralık** yılın son ayı, **Ocak ve Şubat** yeni yılın ilk aylarıdır; üçü birlikte **kış aylarıdır**!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'mv-sahne-kolon');
          const satir = el('div', 'mv-kis-serit');
          const aylar = [
            ['Aralık', '12. Ay · Yılın son ayı'],
            ['Ocak', '1. Ay · Yeni yıl'],
            ['Şubat', '2. Ay · Kış ayı']
          ];
          aylar.forEach(([ay, alt]) => {
            satir.append(el('div', 'mv-kis-kart',
              '<div class="mv-yaprak-orta">' + c.yaprak('kis', ay) + '</div><small>' + alt + '</small>'));
          });
          wrap.append(satir, el('span', 'dz-rozet mv-rozet-kis', 'Aralık, Ocak ve Şubat = Kış Ayları!'));
          icerik.append(wrap);
        }
      }
    ];

    const ornekListe = MEVSIMLER.map(m => ({
      ad: m.ad + ': ' + m.aylar.join(', '),
      svg: svg(c => c.yaprak(m.id)),
      sahne: { tema: m.tema },
      metin: '**' + m.aylar[0] + ', ' + m.aylar[1] + ' ve ' + m.aylar[2] + '** ayı birlikte **' + m.ad.toLocaleLowerCase('tr-TR') + ' aylarıdır**!',
      ciz(icerik) {
        const c = C();
        const wrap = el('div', 'mv-sahne-satir');
        wrap.innerHTML =
          '<div class="mv-agac-kutu kucuk">' + c.cinarAgaci(m.id) + '</div>' +
          '<div class="mv-ornek-dal ' + m.id + '">' +
          '<strong>' + m.ad + ' Ayları</strong>' +
          '<div class="mv-ornek-yapraklar">' +
          m.aylar.map(ay => '<span class="mv-yaprak-orta">' + c.yaprak(m.id, ay) + '</span>').join('') +
          '</div></div>';
        icerik.append(wrap);
      }
    }));

    function yaprakRehberli(ayAd, hedefId, soru, ipucu, ovgu) {
      return {
        metin: soru,
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu,
        ovgu,
        kur(alan, icerik, ctx) {
          const c = C();
          let bitti = false;
          const wrap = el('div', 'mv-sahne-kolon');
          const yaprakKutu = el('div', 'mv-yaprak-buyuk', c.yaprak('belirsiz', ayAd));
          const dalSatir = el('div', 'mv-dal-hedefler');
          const hedefMap = new Map();

          MEVSIMLER.forEach(m => {
            const kart = el('button', 'mv-dal-hedef ' + m.id,
              '<strong>' + m.ad + '</strong><small class="mv-dal-ipucu" hidden>' + m.aylar.join(' · ') + '</small>');
            kart.type = 'button';
            kart.addEventListener('click', () => {
              if (bitti) return;
              if (m.id === hedefId) {
                bitti = true;
                yaprakKutu.innerHTML = c.yaprak(hedefId, ayAd);
                kart.classList.remove('gk-parla-hedef');
                kart.classList.add('dogru');
                kart.querySelector('.mv-dal-ipucu').hidden = false;
                cue('star', { gain: 0.5 });
                ctx.dogruYap(ovgu);
              } else {
                const dogruKart = hedefMap.get(hedefId);
                if (dogruKart) {
                  dogruKart.classList.add('gk-parla-hedef');
                  dogruKart.querySelector('.mv-dal-ipucu').hidden = false;
                }
                ctx.ipucuVer(ipucu);
              }
            });
            dalSatir.append(kart);
            hedefMap.set(m.id, kart);
          });

          wrap.append(yaprakKutu, dalSatir);
          icerik.append(wrap);
        }
      };
    }

    const rehberli = [
      yaprakRehberli(
        'Nisan', 'ilkbahar',
        '**Nisan** yaprağı hangi mevsimin dalına konar? Doğru dala dokun!',
        'Parlayan dala bak! **Mart, Nisan ve Mayıs** ilkbahar aylarıdır. İlkbahar dalına dokun!',
        'Harika! Nisan, ilkbahar mevsiminin ayıdır!'
      ),
      yaprakRehberli(
        'Ağustos', 'yaz',
        '**Ağustos** yaprağı hangi mevsimin dalına konar? Doğru dala dokun!',
        'Parlayan dala bak! **Haziran, Temmuz ve Ağustos** yaz aylarıdır. Yaz dalına dokun!',
        'Süper! Ağustos, sıcak yaz mevsiminin ayıdır!'
      ),
      yaprakRehberli(
        'Aralık', 'kis',
        '**Aralık** yaprağı hangi mevsimin dalına konar? Doğru dala dokun!',
        'Unutma! **Aralık, Ocak ve Şubat** kış aylarıdır. Parlayan Kış dalına dokun!',
        'Aferin! Aralık, yılın son ayı ve bir kış ayıdır!'
      )
    ];

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['ay-ilkbahar', 'ay-yaz', 'ay-sonbahar', 'ay-kis', 'mevsim-ay'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  /* =====================================================================
     3. HAVA DURUMU VE GİYİM (id: 'canta')
     ===================================================================== */
  function cantaModulu() {
    const kesfet = [
      {
        sahne: { tema: 'gunduz' },
        duygu: 'merakli',
        metin: 'Mevsimler değiştikçe hava ve gün uzunluğu da değişir! **Yazın** hava sıcak ve günler **uzundur**; **Kışın** hava soğuk, karlı ve günler **kısadır**!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'mv-karsilastir');
          wrap.innerHTML =
            '<div class="mv-kars-kart yaz">' +
            '<div class="mv-agac-kutu mini">' + c.cinarAgaci('yaz') + '</div>' +
            '<strong>Yaz · Sıcak</strong>' +
            '<div class="mv-gun-cubuk"><i style="width:82%">Gündüz UZUN</i></div>' +
            '</div>' +
            '<div class="mv-kars-kart kis">' +
            '<div class="mv-agac-kutu mini">' + c.cinarAgaci('kis') + '</div>' +
            '<strong>Kış · Soğuk ve Karlı</strong>' +
            '<div class="mv-gun-cubuk kis"><i style="width:42%">Gündüz KISA</i></div>' +
            '</div>';
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Havaya göre giyiniriz! Aşağıdaki mevsim düğmelerine dokun, her mevsimde hangi kıyafetleri giydiğimizi gör!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'mv-sahne-kolon');
          const orta = el('div', 'mv-giyim-sahne');
          const dugmeler = el('div', 'dz-kontrol-satir');
          let aktif = 'yaz';

          const goster = () => {
            const m = M_BY_ID[aktif];
            orta.innerHTML =
              '<div class="mv-agac-kutu kucuk">' + c.cinarAgaci(m.id) + '</div>' +
              '<div class="mv-giysi-panel ' + m.id + '">' +
              '<strong>' + m.ad + '</strong>' +
              '<div class="mv-giysi-liste">' +
              m.giysiler.map(([tur, ad]) =>
                '<span class="mv-giysi-kart">' + c.giysi(tur) + '<small>' + ad + '</small></span>'
              ).join('') +
              '</div><p>' + m.ozet + '</p></div>';
            dugmeler.querySelectorAll('button').forEach(b => b.classList.toggle('secili', b.dataset.m === aktif));
          };

          MEVSIMLER.forEach(m => {
            const b = el('button', 'gk-btn gk-btn-ikincil mv-mevsim-btn ' + m.id,
              '<span class="mv-btn-svg">' + c.yaprak(m.id) + '</span><span>' + m.ad + '</span>');
            b.type = 'button';
            b.dataset.m = m.id;
            b.addEventListener('click', () => { aktif = m.id; cue('tap', { gain: 0.45 }); goster(); });
            dugmeler.append(b);
          });
          goster();
          wrap.append(orta, dugmeler);
          icerik.append(wrap);
        }
      }
    ];

    const ornekListe = [
      {
        ad: 'İlkbahar Yürüyüşü',
        svg: svg(c => c.giysi('hirka')),
        sahne: { tema: 'gunduz' },
        metin: '**İlkbaharda** havalar ısınır, ağaçlar çiçek açar! Serin esintide hafif bir hırka yeterlidir.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'mv-sahne-satir');
          wrap.innerHTML =
            '<div class="mv-agac-kutu kucuk">' + c.cinarAgaci('ilkbahar') + '</div>' +
            '<div class="mv-giysi-panel ilkbahar"><strong>İlkbahar Yürüyüşü</strong>' +
            '<div class="mv-giysi-liste"><span class="mv-giysi-kart">' + c.giysi('hirka') + '<small>Hırka</small></span></div>' +
            '<p>Havalar ısınır, ağaçlar çiçek açar!</p></div>';
          icerik.append(wrap);
        }
      },
      {
        ad: 'Yaz Tatili',
        svg: svg(c => c.giysi('sapka')),
        sahne: { tema: 'gunduz' },
        metin: '**Yazın** havalar sıcaktır, günler uzundur! İnce giyinir, güneşten korunmak için şapka takarız.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'mv-sahne-satir');
          wrap.innerHTML =
            '<div class="mv-agac-kutu kucuk">' + c.cinarAgaci('yaz') + '</div>' +
            '<div class="mv-giysi-panel yaz"><strong>Yaz Tatili</strong>' +
            '<div class="mv-giysi-liste"><span class="mv-giysi-kart">' + c.giysi('tisort') + '<small>Tişört</small></span>' +
            '<span class="mv-giysi-kart">' + c.giysi('sapka') + '<small>Şapka</small></span></div>' +
            '<p>Hava sıcak, günler uzun; ince giysi ve şapka!</p></div>';
          icerik.append(wrap);
        }
      },
      {
        ad: 'Sonbahar Yağmuru',
        svg: svg(c => c.giysi('semsiye')),
        sahne: { tema: 'sabah' },
        metin: '**Sonbaharda** yapraklar sararıp dökülür, yağmurlar başlar! Yağmurluk giyer, şemsiye alırız.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'mv-sahne-satir');
          wrap.innerHTML =
            '<div class="mv-agac-kutu kucuk">' + c.cinarAgaci('sonbahar') + '</div>' +
            '<div class="mv-giysi-panel sonbahar"><strong>Sonbahar Yağmuru</strong>' +
            '<div class="mv-giysi-liste"><span class="mv-giysi-kart">' + c.giysi('yagmurluk') + '<small>Yağmurluk</small></span>' +
            '<span class="mv-giysi-kart">' + c.giysi('semsiye') + '<small>Şemsiye</small></span></div>' +
            '<p>Yapraklar sararır, yağmur başlar; yağmurluk ve şemsiye!</p></div>';
          icerik.append(wrap);
        }
      },
      {
        ad: 'Kış Kar Oyunu',
        svg: svg(c => c.giysi('mont')),
        sahne: { tema: 'atolye' },
        metin: '**Kışın** hava soğuktur, kar yağar ve günler kısadır! Üşümemek için mont, atkı, bere ve eldiven giyeriz.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'mv-sahne-satir');
          wrap.innerHTML =
            '<div class="mv-agac-kutu kucuk">' + c.cinarAgaci('kis') + '</div>' +
            '<div class="mv-giysi-panel kis"><strong>Kış Kar Oyunu</strong>' +
            '<div class="mv-giysi-liste">' +
            ['mont', 'atki', 'bere', 'eldiven'].map(t => '<span class="mv-giysi-kart kucuk">' + c.giysi(t) + '<small>' + GIYSI_AD[t] + '</small></span>').join('') +
            '</div><p>Hava soğuk, kar yağar, günler kısadır!</p></div>';
          icerik.append(wrap);
        }
      }
    ];

    function cantaRehberli({ mevsim, soru, secenekler, dogrular, ipucu, ovgu }) {
      return {
        metin: soru,
        tur: 'ozel',
        sahne: { tema: mevsim === 'sonbahar' ? 'sabah' : 'atolye' },
        ipucu,
        ovgu,
        kur(alan, icerik, ctx) {
          const c = C();
          let bitti = false;
          const konan = new Set();
          const wrap = el('div', 'mv-sahne-kolon');
          const ust = el('div', 'mv-sahne-satir');
          ust.append(el('div', 'mv-agac-kutu mini', c.cinarAgaci(mevsim)));
          const cantaKutu = el('div', 'mv-canta-kutu',
            '<div class="mv-canta-svg">' + c.canta() + '</div>' +
            '<div class="mv-canta-ici"><span class="mv-canta-bos">0 / 2 eşya seçildi</span></div>');
          ust.append(cantaKutu);
          wrap.append(ust);
          icerik.append(wrap);

          const iciEl = cantaKutu.querySelector('.mv-canta-ici');
          const guncelleCanta = () => {
            if (!konan.size) {
              iciEl.innerHTML = '<span class="mv-canta-bos">0 / 2 eşya seçildi</span>';
              return;
            }
            iciEl.innerHTML = [...konan].map(t => '<span class="mv-canta-parca">' + c.giysi(t) + '</span>').join('');
          };

          const satir = el('div', 'dz-kontrol-satir');
          const btnMap = new Map();
          secenekler.forEach(tur => {
            const b = el('button', 'gk-btn gk-btn-ikincil mv-giysi-sec',
              '<span class="mv-giysi-btn-svg">' + c.giysi(tur) + '</span><span>' + GIYSI_AD[tur] + '</span>');
            b.type = 'button';
            b.addEventListener('click', () => {
              if (bitti || konan.has(tur)) return;
              if (dogrular.includes(tur)) {
                konan.add(tur);
                b.classList.add('gk-dogru');
                b.disabled = true;
                guncelleCanta();
                cue('star', { gain: 0.5 });
                if (konan.size >= 2) {
                  bitti = true;
                  ctx.dogruYap(ovgu);
                } else {
                  ctx.kabuk.ipucu('Harika seçim! Bir eşya daha koyabilirsin.');
                }
              } else {
                dogrular.forEach(d => { if (!konan.has(d)) btnMap.get(d)?.classList.add('gk-parla-hedef'); });
                ctx.ipucuVer(ipucu);
              }
            });
            satir.append(b);
            btnMap.set(tur, b);
          });
          alan.append(satir);
        }
      };
    }

    const rehberli = [
      {
        metin: 'Birlikte deneyelim! Hangi mevsimde ağaçlar çiçek açar ve havalar ısınır?',
        sahne: { tema: 'gunduz' },
        secenekler: ['İlkbahar', 'Sonbahar', 'Kış'],
        ipucu: 'Çiçek açmış Büyük Çınar’a bak! Ağaçların çiçek açtığı ve havaların ısındığı mevsim **İlkbahardır**.',
        ovgu: 'Harika! İlkbaharda havalar ısınır ve ağaçlar çiçek açar!',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'mv-agac-kutu', c.cinarAgaci('ilkbahar'));
          icerik.append(kutu);
          return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
        }
      },
      cantaRehberli({
        mevsim: 'sonbahar',
        soru: 'Sonbaharda yağmur başladı! Çantana uygun **2 eşyayı** koy.',
        secenekler: ['yagmurluk', 'semsiye', 'tisort', 'bere'],
        dogrular: ['yagmurluk', 'semsiye'],
        ipucu: 'Yağmurda ıslanmamak için **yağmurluk** giyer, **şemsiye** alırız! İkisine de dokun.',
        ovgu: 'Süper! Yağmurluk ve şemsiye ile sonbahar yağmuruna hazırsın!'
      }),
      cantaRehberli({
        mevsim: 'kis',
        soru: 'Kışın kar yağıyor! Üşümemek için çantana uygun **2 eşyayı** koy.',
        secenekler: ['mont', 'atki', 'bere', 'tisort', 'sapka'],
        dogrular: ['mont', 'atki', 'bere'],
        ipucu: 'Kışın hava çok soğuktur! Üşümemek için **mont, atkı, bere** gibi kalın giysilerden ikisini seç!',
        ovgu: 'Aferin! Kışın karlı soğuğuna karşı sımsıcak hazırsın!'
      })
    ];

    return {
      sahne: { tema: 'gunduz' },
      ogretilenBilgiler: ['ilkbahar', 'yaz', 'sonbahar', 'kis'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  function modul(adimId) {
    if (adimId === 'cark') return carkModulu();
    if (adimId === 'yaprak') return yaprakModulu();
    if (adimId === 'canta') return cantaModulu();
    return null;
  }

  // tools/turkce_metinler.js için bütün seslendirilen Türkçe metinleri döndürür (DOM gerektirmez).
  function metinler() {
    const out = new Set();
    const ekle = m => { if (m) out.add(m); };
    for (const id of ['cark', 'yaprak', 'canta']) {
      const m = modul(id);
      if (!m) continue;
      for (const k of m.kesfet || []) ekle(k.metin);
      for (const o of m.ornekler?.liste || []) ekle(o.metin);
      for (const r of m.rehberli || []) {
        ekle(r.metin);
        ekle(r.ipucu);
        ekle(r.ovgu);
      }
    }
    // Özel rehberli görevlerdeki dinamik sorular ve ipuçları
    ekle('Çarktaki altın oku takip et! Yazdan hemen sonra **Sonbahar** gelir. Sonbahara dokun!');
    ekle('Süper! Peki **kıştan** sonra hangi mevsim başlar? Doğru mevsime dokun!');
    ekle('Kış bitince döngü yeniden başlar! Kıştan sonra **İlkbahar** gelir. İlkbahara dokun!');
    return [...out];
  }

  return { modul, metinler };
})();
if (typeof window !== 'undefined') window.agacDersler = agacDersler;
if (typeof globalThis !== 'undefined') globalThis.agacDersler = agacDersler;
