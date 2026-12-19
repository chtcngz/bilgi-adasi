// Genel Kültür Koyu · Analog Saat Adası: 9 mikro-bölümün 4 aşamalı pedagojik modülleri (window.analogDersler).
// Her bölüm gkMotor.calistir(...) ile çalışır:
//   0 Keşfet      2–3 kısa, canlı/etkileşimli sahne (en fazla 1–2 cümle)
//   1 Örnekler    en az 3 farklı günlük hayat örneği (sıfır emoji, gkSanat.ikon + pencere manzarası)
//   2 Birlikte    2–3 cezasız rehberli görev (seçenekli + elle dokunma/kurma, sahnede görsel ipucu parlar)
//   3 Pekiştirme  game.js tarafından mevcut soru havuzuyla aynı gkMotor kabuğunda bağlanır.
const analogDersler = (() => {
  const V = saatVeri;
  const C = () => typeof saatCiz !== 'undefined' ? saatCiz : window.saatCiz;
  const cue = (ad, o) => { try { if (typeof playCue === 'function') playCue(ad, o); } catch {} };

  const IKON_GERI = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  const IKON_ILERI = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>';

  const saatNo = t => V.saat12(V.saatOf(t));
  const sonraki = t => V.saat12(V.saatOf(t) + 1);
  const rakam = (n, k) => V.rakam(n, k);

  // Rehberli kurma görevinde yumuşak, emojisiz ve doğal tonlamalı yönlendirme + parlayacak hedef sayı
  function rehberKurIpucu(t, c) {
    const tm = V.dakikaOf(t), cm = V.dakikaOf(c);
    const th = V.mod(V.saatOf(t), 12), ch = V.mod(V.saatOf(c), 12);
    const h = saatNo(t), n = sonraki(t);
    const yelSayi = Math.floor(tm / 5) || 12;
    if (tm === cm) {
      if (!tm) return { metin: 'Yelkovan harika yerde! Şimdi kısa ibre olan akrebi tam ' + rakam(h, 3) + ' üstüne getir.', hedef: h };
      if (tm === 30) return { metin: 'Yelkovan doğru yerde! Şimdi akrebi ' + h + ' ile ' + rakam(n, 3) + ' tam ortasına getir.', hedef: h };
      if (tm < 30) return { metin: 'Yelkovan doğru yerde! Şimdi akrebi ' + rakam(h, 0) + ' biraz geçecek şekilde çevir.', hedef: h };
      return { metin: 'Yelkovan doğru yerde! Şimdi akrebi ' + rakam(n, 1) + ' çok yaklaşacak şekilde çevir.', hedef: n };
    }
    if (th === ch) {
      if (tm % 5 === 0) return { metin: 'Akrep doğru yerde! Şimdi uzun ibre olan yelkovanı ' + rakam(yelSayi, 1) + ' getir.', hedef: yelSayi };
      return { metin: 'Akrep doğru yerde! Şimdi yelkovanı ' + rakam(yelSayi, 4) + ' ' + (tm % 5) + ' küçük çizgi öteye getir.', hedef: yelSayi };
    }
    if (tm % 5 === 0) return { metin: 'Önce uzun ibre olan yelkovanı ' + rakam(yelSayi, 1) + ' getir, sonra akrebe bak!', hedef: yelSayi };
    return { metin: 'Önce yelkovanı ' + rakam(yelSayi, 4) + ' ' + (tm % 5) + ' çizgi öteye getir, sonra akrebi ayarla!', hedef: yelSayi };
  }

  /* ---------- Sahne yardımcıları ---------- */
  function tekSaat(saatStr, opts = {}, rozet = '') {
    return (icerik) => {
      const t = V.zaman(saatStr);
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      wrap.innerHTML = C().analog(t, opts) + (rozet ? '<span class="saat-etiket-kutu">' + rozet + '</span>' : '');
      icerik.append(wrap);
    };
  }

  function ikiliSaat(saatler, etiketler = []) {
    return (icerik) => {
      const box = document.createElement('div');
      box.className = 'saat-ikili';
      saatler.forEach((z, idx) => {
        const col = document.createElement('div');
        col.className = 'saat-ikili-etiket';
        const t = V.zaman(z);
        col.innerHTML = C().analog(t, { etiket: V.kac(t) }) +
          (etiketler[idx] ? '<span class="saat-etiket-kutu">' + etiketler[idx] + '</span>' : '');
        box.append(col);
      });
      icerik.append(box);
    };
  }

  function animSaat(basStr, bitStr, opts = {}, rozet = '') {
    return (icerik, ctx) => {
      const a = V.zaman(basStr), b = V.zaman(bitStr);
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      wrap.innerHTML = C().analog(a, opts) + (rozet ? '<span class="saat-etiket-kutu">' + rozet + '</span>' : '');
      const svg = wrap.querySelector('.saat-analog');
      const btn = ctx.kabuk.buton('Tekrar izle', { tur: 'ikincil', ikon: 'tekrar', sinif: 'saat-mini-btn', onClick: () => { cue('tap', { gain: 0.4 }); C().oynat(svg, a, b, 2400); } });
      wrap.append(btn);
      icerik.append(wrap);
      ctx.zamanla(() => C().oynat(svg, a, b, 2400), 420);
    };
  }

  // Keşfet sahnesinde dokunulan ibrenin sesli anlatımı (Bilge "gosteren" pozunda okur)
  const IBRE_SOZ = {
    h: 'Bu kısa ve kalın ibre akrep. Akrep bize saati gösterir!',
    m: 'Bu uzun ve ince ibre yelkovan. Yelkovan bize dakikayı gösterir!'
  };

  // Keşfet sahnesinde tıklanabilir akrep ve yelkovan (dokununca ibre parlar, Bilge gösterir ve anlatır)
  function dokunulurKesfet(saatStr, ipucuMetin) {
    return (icerik, ctx) => {
      const t = V.zaman(saatStr);
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      wrap.innerHTML = C().analog(t, { tut: true }) +
        '<span class="saat-etiket-kutu" data-bilgi>' + (ipucuMetin || 'İbrelere dokunup tanı!') + '</span>';
      icerik.append(wrap);
      const svg = wrap.querySelector('.saat-analog');
      const rozet = wrap.querySelector('[data-bilgi]');
      svg.classList.add('dokunulur');
      const secIbre = hand => {
        cue('tap', { gain: 0.55 });
        svg.dataset.vurgu = hand === 'h' ? 'akrep' : 'yelkovan';
        rozet.className = 'saat-etiket-kutu ' + (hand === 'h' ? 'akrep' : 'yelkovan');
        rozet.textContent = hand === 'h' ? 'Akrep (kısa ibre): Saati gösterir!' : 'Yelkovan (uzun ibre): Dakikayı gösterir!';
        ctx?.kabuk?.duygu('gosteren');
        ctx?.kabuk?.oku(IBRE_SOZ[hand]);
      };
      svg.addEventListener('click', e => {
        let hand = e.target.closest?.('.saat-tut')?.dataset.el;
        if (!hand) {
          const box = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
          const x = (e.clientX - box.left) / box.width * vb.width + vb.x, y = (e.clientY - box.top) / box.height * vb.height + vb.y;
          const ang = V.mod(Math.atan2(x, -y) * 180 / Math.PI, 360);
          const diff = b => Math.abs(((ang - b + 540) % 360) - 180);
          hand = diff(V.dakikaOf(t) * 6) <= diff(V.mod(t, 720) / 2) ? 'm' : 'h';
        }
        secIbre(hand);
      });
      svg.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const g = e.target.closest?.('.saat-el[data-el]');
        if (!g) return;
        e.preventDefault();
        secIbre(g.dataset.el === 'akrep' ? 'h' : 'm');
      });
    };
  }

  function saniyeSaat(saatStr) {
    return (icerik) => {
      const t = V.zaman(saatStr);
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      wrap.innerHTML = C().analog(t, { saniye: true }) + '<span class="saat-etiket-kutu">1 dakika = 60 saniye</span>';
      icerik.append(wrap);
      const svg = wrap.querySelector('.saat-analog');
      return C().saniyeYurut(svg);
    };
  }

  // Seçenekli rehberli görev için sahne çizici (yanılınca hedef sayı + yay/kalan parlar)
  function secenekSaat(saatStr, { halka = false, hedefSayi = null, ipucuVurgu = '' } = {}) {
    return (icerik, ctx) => {
      const t = V.zaman(saatStr);
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      wrap.innerHTML = C().analog(t, { halka });
      icerik.append(wrap);
      const svg = wrap.querySelector('.saat-analog');
      return {
        ipucuGoster() {
          if (hedefSayi) C().sayiVurgula(svg, hedefSayi);
          if (ipucuVurgu) {
            svg.dataset.vurgu = ipucuVurgu;
            C().ibreler(svg, t);
            if (ipucuVurgu === 'akrep') ctx.parla(svg.querySelector('.saat-akrep'), true);
            if (ipucuVurgu === 'yelkovan') ctx.parla(svg.querySelector('.saat-yelkovan'), true);
          }
        },
        dogruGoster() {
          if (hedefSayi) C().sayiVurgula(svg, hedefSayi);
          const m = V.dakikaOf(t);
          if (m > 0) {
            svg.dataset.vurgu = m > 30 ? 'kalan' : 'yay';
            C().ibreler(svg, t);
          }
        }
      };
    };
  }

  // Elle etkileşimli "akrebe / yelkovana dokun" rehberli görevi
  function rehberDokun({ saat, el, metin, ipucu, ovgu, sahne }) {
    return {
      metin, tur: 'ozel', sahne, ipucu, ovgu,
      kur(alan, icerik, ctx) {
        const t = V.zaman(saat);
        const wrap = document.createElement('div');
        wrap.className = 'saat-sahne-kolon';
        wrap.innerHTML = C().analog(t, { tut: true }) + '<span class="saat-etiket-kutu">Doğru ibreye dokun!</span>';
        icerik.append(wrap);
        const svg = wrap.querySelector('.saat-analog');
        const etiket = wrap.querySelector('.saat-etiket-kutu');
        svg.classList.add('dokunulur');
        let bitti = false;
        const dene = hand => {
          if (bitti) return;
          const want = el === 'akrep' ? 'h' : 'm';
          if (hand === want) {
            bitti = true;
            svg.classList.remove('dokunulur');
            const hedefEl = svg.querySelector(want === 'h' ? '.saat-akrep' : '.saat-yelkovan');
            hedefEl?.classList.add('dogru-el');
            ctx.kabuk.parla(hedefEl, false);
            etiket.className = 'saat-etiket-kutu ' + el;
            etiket.textContent = el === 'akrep' ? 'Akrep bulundu!' : 'Yelkovan bulundu!';
            ctx.dogruYap(ovgu);
          } else {
            cue('oops', { gain: 0.5 });
            const hedefEl = svg.querySelector(want === 'h' ? '.saat-akrep' : '.saat-yelkovan');
            svg.dataset.vurgu = el;
            ctx.kabuk.parla(hedefEl, true);
            ctx.ipucuVer(ipucu);
          }
        };
        svg.addEventListener('click', e => {
          if (bitti) return;
          let hand = e.target.closest?.('.saat-tut')?.dataset.el;
          if (!hand) {
            const box = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
            const x = (e.clientX - box.left) / box.width * vb.width + vb.x, y = (e.clientY - box.top) / box.height * vb.height + vb.y;
            const ang = V.mod(Math.atan2(x, -y) * 180 / Math.PI, 360);
            const diff = b => Math.abs(((ang - b + 540) % 360) - 180);
            hand = diff(V.dakikaOf(t) * 6) <= diff(V.mod(t, 720) / 2) ? 'm' : 'h';
          }
          dene(hand);
        });
        svg.addEventListener('keydown', e => {
          if (bitti || (e.key !== 'Enter' && e.key !== ' ')) return;
          const g = e.target.closest?.('.saat-el[data-el]');
          if (!g) return;
          e.preventDefault();
          dene(g.dataset.el === 'akrep' ? 'h' : 'm');
        });
      }
    };
  }

  // Elle etkileşimli "saati kur" rehberli görevi (cezasız, yanılınca hedef sayı altın halkayla parlar)
  function rehberKur({ hedef, baslangic, adim, halka = false, metin, ipucu, ovgu, sahne }) {
    return {
      metin, tur: 'ozel', sahne, ipucu, ovgu,
      kur(alan, icerik, ctx) {
        const t = V.zaman(hedef), start = V.zaman(baslangic);
        const wrap = document.createElement('div');
        wrap.className = 'saat-sahne-kolon';
        wrap.innerHTML = C().analog(start, { kur: true, halka });
        icerik.append(wrap);
        const svg = wrap.querySelector('.saat-analog');
        const saat = C().kurulabilir(svg, { t: start, adim });

        const controls = document.createElement('div');
        controls.className = 'saat-kur-alt';
        controls.innerHTML = '<div class="saat-dugmeler">' +
          '<span class="saat-dg akrep"><i>Akrep</i><button type="button" data-dk="-60" aria-label="Akrebi geri çevir">' + IKON_GERI + '</button><button type="button" data-dk="60" aria-label="Akrebi ileri çevir">' + IKON_ILERI + '</button></span>' +
          (adim < 60 ? '<span class="saat-dg yelkovan"><i>Yelkovan</i><button type="button" data-dk="' + -adim + '" aria-label="Yelkovanı geri çevir">' + IKON_GERI + '</button><button type="button" data-dk="' + adim + '" aria-label="Yelkovanı ileri çevir">' + IKON_ILERI + '</button></span>' : '') +
          '</div>';
        controls.querySelectorAll('[data-dk]').forEach(b => { b.onclick = () => saat.bas(Number(b.dataset.dk)); });

        let bitti = false;
        const kontrolBtn = ctx.kabuk.buton('Kontrol et', {
          ikon: 'tik',
          onClick() {
            if (bitti) return;
            const c = saat.deger();
            if (V.mod(c, 720) === V.mod(t, 720)) {
              bitti = true;
              saat.kilitle();
              C().sayiVurgula(svg, null);
              controls.remove();
              const m = V.dakikaOf(t);
              if (m > 0) { svg.dataset.vurgu = m > 30 ? 'kalan' : 'yay'; C().ibreler(svg, t); }
              ctx.dogruYap(ovgu);
            } else {
              cue('oops', { gain: 0.5 });
              const yon = rehberKurIpucu(t, c);
              C().sayiVurgula(svg, yon.hedef);
              ctx.ipucuVer(yon.metin);
            }
          }
        });
        controls.append(kontrolBtn);
        alan.append(controls);
      }
    };
  }

  /* ---------- 9 Mikro-Bölümün Pedagojik Tanımları ---------- */
  const MODULLER = {
    ibre: {
      baslik: 'Analog Saat · Saat Yüzü ve İbreler',
      sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
      kesfet: [
        {
          metin: 'Merhaba kâşif! Bu bir **analog saat**. Yüzünde 1’den 12’ye kadar sayılar, hep sağa doğru sıralanır.',
          sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
          duygu: 'merakli',
          ciz: tekSaat('3:00', { vurgu: 'sayilar' }, '1’den 12’ye saat yönü')
        },
        {
          metin: 'Saatin iki ibresi vardır! Kısa ibre **akrep**, uzun ibre **yelkovan**. Haydi, ikisine de dokunup tanı!',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          duygu: 'gosteren',
          ciz: dokunulurKesfet('3:00', 'Akrebe ya da yelkovana dokun!')
        },
        {
          metin: 'İzle bakalım! Yelkovan bir tam tur döndüğünde **1 saat**, yani **60 dakika** geçer.',
          sahne: { tema: 'gunduz' },
          duygu: 'gosteren',
          ciz: animSaat('3:00', '4:00', {}, '1 tam tur = 1 saat = 60 dakika')
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Kısa İbre: Akrep',
            ikon: 'sabah',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Kırmızı, kısa ve kalın ibre **akreptir**. Akrep bize hep **saati** gösterir!',
            ciz: tekSaat('3:00', { vurgu: 'akrep', hedefSayi: 3 }, 'Akrep 3’ü gösteriyor')
          },
          {
            ad: 'Uzun İbre: Yelkovan',
            ikon: 'ogle',
            sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
            metin: 'Mavi, uzun ve ince ibre **yelkovandır**. Yelkovan bize **dakikayı** gösterir!',
            ciz: tekSaat('8:00', { vurgu: 'yelkovan', hedefSayi: 12 }, 'Yelkovan 12’nin üstünde')
          },
          {
            ad: 'Bir Tam Tur = 1 Saat',
            ikon: 'saat',
            sahne: { tema: 'gunduz' },
            metin: 'Yelkovan 12’den başlayıp bir tam tur dönünce akrep 10’dan 11’e geçer. Tam **1 saat** geçti!',
            ciz: animSaat('10:00', '11:00', {}, '10:00 → 11:00 (60 dakika)')
          }
        ]
      },
      rehberli: [
        rehberDokun({
          saat: '4:00', el: 'akrep',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          metin: 'Haydi birlikte deneyelim! Bu saatte **akrebe** dokunabilir misin?',
          ipucu: 'Akrep kısa, kalın ve kırmızı olan ibredir. Parlayan kısa ibreye dokun!',
          ovgu: 'Harika! Kısa ve kalın ibre akreptir, saati gösterir!'
        }),
        rehberDokun({
          saat: '9:00', el: 'yelkovan',
          sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
          metin: 'Çok güzel! Şimdi de **yelkovana** dokun bakalım!',
          ipucu: 'Yelkovan uzun, ince ve mavi olan ibredir. Parlayan uzun ibreye dokun!',
          ovgu: 'Süpersin! Uzun ve ince ibre yelkovandır, dakikayı gösterir!'
        }),
        {
          metin: 'Yelkovan bir tam tur döndüğünde kaç dakika geçer?',
          sahne: { tema: 'atolye' },
          secenekler: ['60 dakika', '12 dakika', '30 dakika'],
          ipucu: 'Yelkovanın bir tam turu 1 saattir. 1 saatte tam 60 dakika vardır!',
          ovgu: 'Aferin! Yelkovanın bir tam turu 1 saat, yani 60 dakikadır!',
          ciz: secenekSaat('4:00', { hedefSayi: 12, ipucuVurgu: 'yelkovan' })
        }
      ]
    },

    tam: {
      baslik: 'Analog Saat · Tam Saat',
      sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
      kesfet: [
        {
          metin: 'Yelkovan 12’nin tam üstündeyse **saat başıdır**! O zaman sadece akrebin gösterdiği sayıyı okuruz: **Saat üç!**',
          sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
          duygu: 'merakli',
          ciz: tekSaat('3:00', { hedefSayi: 12, vurgu: 'akrep' }, 'Yelkovan 12’de → Tam saat')
        },
        {
          metin: 'Bak, yelkovan iki tam tur dönünce saat üçten **saat beşe** geçti! Akrep hep tam sayının üstünde durur.',
          sahne: { tema: 'gunduz' },
          duygu: 'gosteren',
          ciz: animSaat('3:00', '5:00', {}, 'Saat 3 → Saat 5')
        },
        {
          metin: 'İki ibre de 12’de üst üste gelirse **saat on iki** olur! Güneş tepedeyse öğle vakti, ay çıktıysa gece yarısıdır.',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          duygu: 'gosteren',
          ciz: tekSaat('12:00', { hedefSayi: 12 }, 'İki ibre de 12’de!')
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Sabah Kahvaltısı',
            ikon: 'kahvalti',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Güneş doğdu, kahvaltı hazır! Yelkovan 12’de, akrep 8’de: **Saat sekiz!**',
            ciz: tekSaat('8:00', { hedefSayi: 8 }, 'Saat sekiz')
          },
          {
            ad: 'Öğle Vakti',
            ikon: 'ogle',
            sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
            metin: 'İki ibre de 12’nin üstünde kucaklaşmış! Güneşli bir öğle vakti: **Saat on iki!**',
            ciz: tekSaat('12:00', { hedefSayi: 12 }, 'Saat on iki')
          },
          {
            ad: 'Uyku Zamanı',
            ikon: 'uyku',
            sahne: { tema: 'oda', secenek: { vakit: 'gece' } },
            metin: 'Yıldızlar parlıyor, uyku vakti geldi! Yelkovan 12’de, akrep 9’da: **Saat dokuz!**',
            ciz: tekSaat('9:00', { hedefSayi: 9 }, 'Saat dokuz')
          }
        ]
      },
      rehberli: [
        {
          metin: 'Yelkovan 12’de, akrep 6’yı gösteriyor. Bu saat kaç?',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          secenekler: ['Saat altı', 'Saat on iki', 'Saat beş'],
          ipucu: 'Yelkovan 12’de olduğu için saat başıdır. Altın halkayla parlayan sayıya bak: akrep 6’da!',
          ovgu: 'Harika! Akrep 6’da, yelkovan 12’de: Saat altı!',
          ciz: secenekSaat('6:00', { hedefSayi: 6, ipucuVurgu: 'akrep' })
        },
        rehberKur({
          hedef: '4:00', baslangic: '1:00', adim: 60,
          sahne: { tema: 'atolye' },
          metin: 'Şimdi sıra sende! Akrebi çevirip saati **saat dört** yapar mısın?',
          ipucu: 'Yelkovan 12’de kalsın. Kısa ibre olan akrebi parlayan 4 sayısının üstüne getir!',
          ovgu: 'Aferin! Tam da saat dördü kurdun!'
        })
      ]
    },

    bucuk: {
      baslik: 'Analog Saat · Buçuk',
      sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
      kesfet: [
        {
          metin: 'Yelkovan 12’den 6’ya kadar yarım tur döndüğünde **30 dakika**, yani **yarım saat** geçer!',
          sahne: { tema: 'gunduz' },
          duygu: 'merakli',
          ciz: animSaat('3:00', '3:30', { vurgu: 'yay' }, 'Yarım tur = 30 dakika')
        },
        {
          metin: 'Buçukta akrep iki sayının tam ortasında durur. Biz hep **geçtiği sayıyı** okuruz: **Saat üç buçuk!**',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          duygu: 'gosteren',
          ciz: tekSaat('3:30', { vurgu: 'akrep', hedefSayi: 3 }, 'Akrep 3 ile 4’ün tam ortasında')
        },
        {
          metin: 'Akrep 12 ile 1’in ortasında, yelkovan 6’daysa **saat on iki buçuk** olur. Buna **saat yarım** da denir!',
          sahne: { tema: 'oda', secenek: { vakit: 'gece' } },
          duygu: 'gosteren',
          ciz: tekSaat('12:30', { hedefSayi: 12 }, 'On iki buçuk = Saat yarım')
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Okula Gidiş',
            ikon: 'okul',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Çantalar hazır, okula gidiyoruz! Akrep 8 ile 9’un ortasında, yelkovan 6’da: **Saat sekiz buçuk!**',
            ciz: tekSaat('8:30', { hedefSayi: 8 }, 'Saat sekiz buçuk')
          },
          {
            ad: 'Parkta Oyun',
            ikon: 'park',
            sahne: { tema: 'gunduz' },
            metin: 'Parkta neşeli oyun vakti! Akrep 4 ile 5’in ortasında, yelkovan 6’da: **Saat dört buçuk!**',
            ciz: tekSaat('4:30', { hedefSayi: 4 }, 'Saat dört buçuk')
          },
          {
            ad: 'Saat Yarım',
            ikon: 'gece',
            sahne: { tema: 'oda', secenek: { vakit: 'gece' } },
            metin: 'Akrep 12 ile 1’in tam ortasında, yelkovan 6’da! **Saat on iki buçuk**, yani **saat yarım!**',
            ciz: tekSaat('12:30', { hedefSayi: 12 }, 'Saat on iki buçuk (yarım)')
          }
        ]
      },
      rehberli: [
        {
          metin: 'Yelkovan 6’da, akrep 7 ile 8’in tam ortasında. Saat kaç?',
          sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
          secenekler: ['Saat yedi buçuk', 'Saat sekiz buçuk', 'Saat altı'],
          ipucu: 'Akrep 7’yi geçti ama 8’e daha varmadı. Geçtiği sayıyı oku: yedi buçuk!',
          ovgu: 'Süper! Akrep 7’yi geçti, yelkovan 6’da: Saat yedi buçuk!',
          ciz: secenekSaat('7:30', { hedefSayi: 7, ipucuVurgu: 'yay' })
        },
        rehberKur({
          hedef: '5:30', baslangic: '2:00', adim: 30,
          sahne: { tema: 'atolye' },
          metin: 'Haydi, ibreleri çevirip saati **saat beş buçuk** yapalım!',
          ipucu: 'Yelkovanı 6’ya, akrebi de 5 ile 6’nın tam ortasına getir!',
          ovgu: 'Harika iş çıkardın! Saat tam beş buçuk oldu!'
        })
      ]
    },

    ceyrek: {
      baslik: 'Analog Saat · Çeyrek Geçiyor',
      sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
      kesfet: [
        {
          metin: 'Saatin yüzünü dört eşit parçaya bölelim! Her bir parçaya **çeyrek** denir ve tam **15 dakikadır**.',
          sahne: { tema: 'atolye' },
          duygu: 'merakli',
          ciz: tekSaat('3:00', { vurgu: 'ceyrek' }, '4 eşit parça · 1 çeyrek = 15 dakika')
        },
        {
          metin: 'Yelkovan 12’den 3’e geldi! Saat başından beri **bir çeyrek**, yani **15 dakika** geçti.',
          sahne: { tema: 'gunduz' },
          duygu: 'gosteren',
          ciz: animSaat('3:00', '3:15', { vurgu: 'yay' }, 'Yelkovan 3’te → Çeyrek geçiyor')
        },
        {
          metin: 'Akrep 3’ü birazcık geçti, yelkovan da 3’te! Geçtiği sayıyı söyleriz: **Saat üçü çeyrek geçiyor!**',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          duygu: 'gosteren',
          ciz: tekSaat('3:15', { vurgu: 'akrep', hedefSayi: 3 }, 'Saat üçü çeyrek geçiyor')
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'İlk Teneffüs',
            ikon: 'okul',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Zil çaldı, ilk teneffüs başladı! Akrep 9’u geçti, yelkovan 3’te: **Saat dokuzu çeyrek geçiyor!**',
            ciz: tekSaat('9:15', { hedefSayi: 9 }, 'Saat dokuzu çeyrek geçiyor')
          },
          {
            ad: 'Öğle Yemeği',
            ikon: 'ogle',
            sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
            metin: 'Yemek masası kuruldu! Akrep 12’yi biraz geçti, yelkovan 3’te: **Saat on ikiyi çeyrek geçiyor!**',
            ciz: tekSaat('12:15', { hedefSayi: 12 }, 'Saat on ikiyi çeyrek geçiyor')
          },
          {
            ad: 'Akşam Masalı',
            ikon: 'ev',
            sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
            metin: 'Akşam masalı başlıyor! Akrep 7’yi biraz geçti, yelkovan 3’te: **Saat yediyi çeyrek geçiyor!**',
            ciz: tekSaat('7:15', { hedefSayi: 7 }, 'Saat yediyi çeyrek geçiyor')
          }
        ]
      },
      rehberli: [
        {
          metin: 'Yelkovan 3’te, akrep 4’ü biraz geçmiş. Bu saat kaç?',
          sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
          secenekler: ['Saat dördü çeyrek geçiyor', 'Saat üçü çeyrek geçiyor', 'Saat dört buçuk'],
          ipucu: 'Yelkovan 3’teyse çeyrek geçiyor deriz. Parlayan 4 sayısına bak: akrep 4’ü biraz geçti!',
          ovgu: 'Bravo! Yelkovan 3’te, akrep 4’ü geçti: Saat dördü çeyrek geçiyor!',
          ciz: secenekSaat('4:15', { hedefSayi: 4, ipucuVurgu: 'yay' })
        },
        rehberKur({
          hedef: '2:15', baslangic: '5:00', adim: 15,
          sahne: { tema: 'atolye' },
          metin: 'Şimdi sen kur! Saati **saat ikiyi çeyrek geçiyor** yapabilir misin?',
          ipucu: 'Yelkovanı 3’e getir, akrep de 2’yi biraz geçmiş olsun!',
          ovgu: 'Harika! Saat ikiyi çeyrek geçiyor, tam isabet!'
        })
      ]
    },

    var: {
      baslik: 'Analog Saat · Çeyrek Var',
      sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
      kesfet: [
        {
          metin: 'Yelkovan 9’a geldi! 12’ye varmasına sadece **15 dakika**, yani **bir çeyrek** kaldı.',
          sahne: { tema: 'gunduz' },
          duygu: 'merakli',
          ciz: animSaat('3:00', '3:45', { vurgu: 'kalan' }, '12’ye 15 dakika kaldı!')
        },
        {
          metin: 'Dikkat! Akrep 4’e çok yaklaştı ama henüz dört olmadı! Yaklaştığı sayıyı söyleriz: **Saat dörde çeyrek var!**',
          sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
          duygu: 'gosteren',
          ciz: tekSaat('3:45', { vurgu: 'akrep', hedefSayi: 4 }, 'Akrep 4’e yaklaşıyor!')
        },
        {
          metin: 'İki saati yan yana gör! Yelkovan 3’teyse **geçiyor**, 9’daysa **var** deriz.',
          sahne: { tema: 'atolye' },
          duygu: 'gosteren',
          ciz: ikiliSaat(['3:15', '3:45'], ['Üçü çeyrek geçiyor', 'Dörde çeyrek var'])
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Okul Ziline Az Kaldı',
            ikon: 'okul',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Ders ziline 15 dakika kaldı! Yelkovan 9’da, akrep 9’a yaklaşıyor: **Saat dokuza çeyrek var!**',
            ciz: tekSaat('8:45', { vurgu: 'kalan', hedefSayi: 9 }, 'Saat dokuza çeyrek var')
          },
          {
            ad: 'İkindi Parkı',
            ikon: 'park',
            sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
            metin: 'İkindi vakti eve dönüş yaklaştı! Yelkovan 9’da, akrep 4’e yaklaşıyor: **Saat dörde çeyrek var!**',
            ciz: tekSaat('3:45', { vurgu: 'kalan', hedefSayi: 4 }, 'Saat dörde çeyrek var')
          },
          {
            ad: 'Geçiyor ve Var Farkı',
            ikon: 'birlikte',
            sahne: { tema: 'atolye' },
            metin: 'Solda yelkovan 3’te: **üçü çeyrek geçiyor**. Sağda yelkovan 9’da: **dörde çeyrek var!**',
            ciz: ikiliSaat(['3:15', '3:45'], ['3:15 · Geçiyor', '3:45 · Var'])
          }
        ]
      },
      rehberli: [
        {
          metin: 'Yelkovan 9’da, akrep 6’ya çok yaklaştı. Bu saat kaç?',
          sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
          secenekler: ['Saat altıya çeyrek var', 'Saat beşe çeyrek var', 'Saat beşi çeyrek geçiyor'],
          ipucu: 'Yelkovan 9’daysa çeyrek var deriz ve yaklaştığı sayıyı söyleriz. Akrep parlayan 6’ya yaklaşıyor!',
          ovgu: 'Aferin! Akrep 6’ya yaklaşıyor, yelkovan 9’da: Saat altıya çeyrek var!',
          ciz: secenekSaat('5:45', { hedefSayi: 6, ipucuVurgu: 'kalan' })
        },
        rehberKur({
          hedef: '2:45', baslangic: '6:00', adim: 15,
          sahne: { tema: 'atolye' },
          metin: 'Haydi, saati **saat üçe çeyrek var** yapalım! Akrebin 3’e yaklaşmasına dikkat et.',
          ipucu: 'Üçe çeyrek var demek henüz 3 olmadı demektir! Yelkovanı 9’a, akrebi 2 ile 3 arasına getir.',
          ovgu: 'Muhteşem! Saat üçe çeyrek var, harika kurdun!'
        })
      ]
    },

    bes: {
      baslik: 'Analog Saat · Beşer Geçiyor',
      sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
      kesfet: [
        {
          metin: 'Yelkovan bir sayıdan ötekine tam **5 dakikada** gider! Dıştaki sayıları 5’er sayalım: 5, 10, 15, 20…',
          sahne: { tema: 'atolye' },
          duygu: 'merakli',
          ciz: tekSaat('2:00', { halka: true, vurgu: 'halka' }, 'Her sayı arası 5 dakika!')
        },
        {
          metin: 'Birlikte 5’er sayalım: 5, 10, 15, 20! Yelkovan 4’e geldi: **Saat ikiyi yirmi geçiyor!**',
          sahne: { tema: 'gunduz' },
          duygu: 'gosteren',
          ciz: animSaat('2:00', '2:20', { halka: true, vurgu: 'yay' }, '5, 10, 15, 20 dakika!')
        },
        {
          metin: 'Unutma! Yelkovan saatin **sağ yarısında**, yani 12 ile 6 arasındaysa hep **geçiyor** deriz.',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          duygu: 'gosteren',
          ciz: tekSaat('2:20', { vurgu: 'sag' }, 'Sağ yarı = Geçiyor')
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Sabah Servisi',
            ikon: 'sabah',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Sabah servisi geldi! 5, 10! Yelkovan 2’de, akrep 7’yi geçti: **Saat yediyi on geçiyor!**',
            ciz: tekSaat('7:10', { halka: true, hedefSayi: 2 }, '5, 10 → Yediyi on geçiyor')
          },
          {
            ad: 'Bahçe Oyunu',
            ikon: 'park',
            sahne: { tema: 'gunduz' },
            metin: 'Bahçede oyun başladı! 5, 10, 15, 20! Yelkovan 4’te: **Saat ikiyi yirmi geçiyor!**',
            ciz: tekSaat('2:20', { halka: true, hedefSayi: 4 }, '5, 10, 15, 20 → İkiyi yirmi geçiyor')
          },
          {
            ad: 'Akşam Okuması',
            ikon: 'ev',
            sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
            metin: 'Kitap okuma vakti! 5, 10, 15, 20, 25! Yelkovan 5’te: **Saat sekizi yirmi beş geçiyor!**',
            ciz: tekSaat('8:25', { halka: true, hedefSayi: 5 }, 'Sekizi yirmi beş geçiyor')
          }
        ]
      },
      rehberli: [
        {
          metin: 'Yelkovan 4’te! 12’den başlayıp 5’er sayalım. Bu saat kaç?',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          secenekler: ['Saat üçü yirmi geçiyor', 'Saat üçü dört geçiyor', 'Saat dörde yirmi var'],
          ipucu: '12’den 4’e kadar 5’er say: 5, 10, 15, 20! Akrep 3’ü geçtiği için saat üçü yirmi geçiyor.',
          ovgu: 'Süpersin! 5, 10, 15, 20: Saat üçü yirmi geçiyor!',
          ciz: secenekSaat('3:20', { halka: true, hedefSayi: 4, ipucuVurgu: 'yay' })
        },
        rehberKur({
          hedef: '5:10', baslangic: '1:00', adim: 5, halka: true,
          sahne: { tema: 'atolye' },
          metin: 'Şimdi sen kur! Saati **saat beşi on geçiyor** yapabilir misin?',
          ipucu: 'On dakika için 5’er say: 5, 10! Yelkovanı 2’ye, akrebi de 5’in biraz ilerisine getir.',
          ovgu: 'Harika! Saat beşi on geçiyor, tam doğru!'
        })
      ]
    },

    besvar: {
      baslik: 'Analog Saat · Beşer Var',
      sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
      kesfet: [
        {
          metin: 'Yelkovan saatin **sol yarısında**, yani 6 ile 12 arasındaysa saat başına kalan dakikayı sayarız ve **var** deriz!',
          sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
          duygu: 'merakli',
          ciz: tekSaat('2:40', { vurgu: 'sol' }, 'Sol yarı = Var')
        },
        {
          metin: 'Yelkovandan 12’ye kadar 5’er say: 5, 10, 15, 20! Akrep 3’e yaklaşıyor: **Saat üçe yirmi var!**',
          sahne: { tema: 'atolye' },
          duygu: 'gosteren',
          ciz: tekSaat('2:40', { halka: true, vurgu: 'kalan', hedefSayi: 3 }, '12’ye 20 dakika kaldı!')
        },
        {
          metin: 'İkisini yan yana karşılaştır! Sağda **geçiyor**, solda **var** deriz.',
          sahne: { tema: 'atolye' },
          duygu: 'gosteren',
          ciz: ikiliSaat(['2:20', '2:40'], ['İkiyi yirmi geçiyor', 'Üçe yirmi var'])
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Teneffüs Bitiyor',
            ikon: 'okul',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Zile sadece 5 dakika kaldı! Yelkovan 11’de, akrep 10’a dayanmış: **Saat ona beş var!**',
            ciz: tekSaat('9:55', { halka: true, vurgu: 'kalan', hedefSayi: 10 }, 'Saat ona beş var')
          },
          {
            ad: 'Akşam Yemeği',
            ikon: 'aksam',
            sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
            metin: 'Sofra hazırlanıyor! Yelkovan 8’de, 12’ye 20 dakika var: **Saat yediye yirmi var!**',
            ciz: tekSaat('6:40', { halka: true, vurgu: 'kalan', hedefSayi: 7 }, 'Saat yediye yirmi var')
          },
          {
            ad: 'Sağda Geçiyor, Solda Var',
            ikon: 'ornek',
            sahne: { tema: 'atolye' },
            metin: 'Soldaki saatte yelkovan 4’te: **ikiyi yirmi geçiyor**. Sağdakinde 8’de: **üçe yirmi var!**',
            ciz: ikiliSaat(['2:20', '2:40'], ['Sağda · Geçiyor', 'Solda · Var'])
          }
        ]
      },
      rehberli: [
        {
          metin: 'Yelkovan 10’da, akrep 5’e yaklaşıyor. Bu saat kaç?',
          sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
          secenekler: ['Saat beşe on var', 'Saat dördü on geçiyor', 'Saat dörde on var'],
          ipucu: '10’dan 12’ye 5’er say: 5, 10 dakika kaldı! Akrep parlayan 5’e yaklaşıyor.',
          ovgu: 'Bravo! 12’ye 10 dakika kaldı: Saat beşe on var!',
          ciz: secenekSaat('4:50', { halka: true, hedefSayi: 5, ipucuVurgu: 'kalan' })
        },
        rehberKur({
          hedef: '7:55', baslangic: '4:00', adim: 5, halka: true,
          sahne: { tema: 'atolye' },
          metin: 'Şimdi sen kur! Saati **saat sekize beş var** yapabilir misin?',
          ipucu: 'Beş var için yelkovanı 11’e getir; akrep 8’e çok yaklaşsın ama daha 8 olmasın!',
          ovgu: 'Aferin! Saat sekize beş var, tam isabet!'
        })
      ]
    },

    dakika: {
      baslik: 'Analog Saat · Dakika Dakika',
      sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
      kesfet: [
        {
          metin: 'Saatin kenarındaki her küçük çizgi **1 dakikadır**! İki sayı arasında 5 aralık, tam turda 60 dakika vardır.',
          sahne: { tema: 'atolye' },
          duygu: 'merakli',
          ciz: tekSaat('3:00', { vurgu: 'cizgiler' }, 'Her küçük çizgi = 1 dakika')
        },
        {
          metin: 'Önce 5’er, sonra 1’er sayalım! 5, 10, 15, 16, 17! **Saat üçü on yedi geçiyor!**',
          sahne: { tema: 'gunduz' },
          duygu: 'gosteren',
          ciz: animSaat('3:00', '3:17', { vurgu: 'yay' }, '5, 10, 15 + 16, 17 dakika')
        },
        {
          metin: 'İnce **saniye ibresini** görüyor musun? Tık, tık! Bir tam turu 60 saniyedir: **1 dakika, 60 saniyedir!**',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          duygu: 'gosteren',
          ciz: saniyeSaat('3:48')
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Okul Yolu',
            ikon: 'sabah',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Yelkovan 12’yi sadece 3 küçük çizgi geçmiş! **Saat sekizi üç geçiyor!**',
            ciz: tekSaat('8:03', { vurgu: 'yay', hedefSayi: 12 }, '1, 2, 3 → Sekizi üç geçiyor')
          },
          {
            ad: 'Resim Dersi',
            ikon: 'okul',
            sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
            metin: 'Önce 5’er, sonra 1’er say: 5, 10, 15, 16, 17! **Saat üçü on yedi geçiyor!**',
            ciz: tekSaat('3:17', { vurgu: 'yay', hedefSayi: 3 }, '15 + 2 = 17 dakika')
          },
          {
            ad: 'Günün Sonu',
            ikon: 'aksam',
            sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
            metin: '12’ye kadar kalan çizgileri sayalım: 2 küçük çizgi ve 10 dakika daha, 12 dakika! **Saat beşe on iki var!**',
            ciz: tekSaat('4:48', { vurgu: 'kalan', hedefSayi: 5 }, 'Beşe on iki var')
          }
        ]
      },
      rehberli: [
        {
          metin: 'Önce 5’er, sonra 1’er say! Yelkovan 2’yi iki çizgi geçmiş. Saat kaç?',
          sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
          secenekler: ['Saat dördü on iki geçiyor', 'Saat dördü iki geçiyor', 'Saat beşe on iki var'],
          ipucu: '2’ye kadar 5, 10 dakika. İki küçük çizgi daha ekle: 11, 12! Akrep 4’ü geçti.',
          ovgu: 'Harika saydın! 10, 11, 12: Saat dördü on iki geçiyor!',
          ciz: secenekSaat('4:12', { hedefSayi: 2, ipucuVurgu: 'yay' })
        },
        rehberKur({
          hedef: '6:07', baslangic: '6:00', adim: 1,
          sahne: { tema: 'atolye' },
          metin: 'Haydi, yelkovanı 1’er çizgi yürütüp saati **saat altıyı yedi geçiyor** yapalım!',
          ipucu: '1’e kadar 5 dakika. Oradan 2 küçük çizgi daha ilerle: 6, 7!',
          ovgu: 'Süpersin! Tam 7 küçük çizgi sayıp doğru saati kurdun!'
        })
      ]
    },

    karisik: {
      baslik: 'Analog Saat · Usta Karışık',
      sahne: { tema: 'atolye' },
      kesfet: [
        {
          metin: 'Usta kâşif oldun! İki adımlı kuralı hatırla: önce **yelkovana** bak, geçiyor mu var mı? Sonra **akrebe** bak!',
          sahne: { tema: 'atolye' },
          duygu: 'merakli',
          ciz: dokunulurKesfet('10:10', 'Önce yelkovana, sonra akrebe dokun!')
        },
        {
          metin: 'Tam saat, buçuk, çeyrek, beşer ve birer dakika… Artık bütün analog saatleri okumaya hazırsın!',
          sahne: { tema: 'gunduz' },
          duygu: 'sevinen',
          ciz: ikiliSaat(['4:15', '4:45'], ['Dördü çeyrek geçiyor', 'Beşe çeyrek var'])
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Tam ve Buçuk',
            ikon: 'sabah',
            sahne: { tema: 'atolye' },
            metin: 'Yelkovan 12’deyse **saat altı**, 6’daysa **saat altı buçuk**! İki temel saatimiz hep aklında olsun.',
            ciz: ikiliSaat(['6:00', '6:30'], ['Saat altı', 'Saat altı buçuk'])
          },
          {
            ad: 'Çeyrekler',
            ikon: 'ogledenSonra',
            sahne: { tema: 'atolye' },
            metin: 'Yelkovan 3’teyken **ikiyi çeyrek geçiyor**, 9’dayken **üçe çeyrek var!**',
            ciz: ikiliSaat(['2:15', '2:45'], ['İkiyi çeyrek geçiyor', 'Üçe çeyrek var'])
          },
          {
            ad: 'Beşer ve Dakikalar',
            ikon: 'saatKulesi',
            sahne: { tema: 'atolye' },
            metin: '5’er ve 1’er sayarak her saati bulabilirsin: **onu yirmi geçiyor** ve **on bire on iki var!**',
            ciz: ikiliSaat(['10:20', '10:48'], ['Onu yirmi geçiyor', 'On bire on iki var'])
          }
        ]
      },
      rehberli: [
        {
          metin: 'Usta gözüyle bakalım! Yelkovan 9’da, akrep 11’e yaklaşıyor. Saat kaç?',
          sahne: { tema: 'atolye' },
          secenekler: ['Saat on bire çeyrek var', 'Saat onu çeyrek geçiyor', 'Saat ona çeyrek var'],
          ipucu: 'Yelkovan 9’da olduğu için çeyrek var! Akrep parlayan 11’e yaklaşıyor.',
          ovgu: 'Harikasın usta kâşif! Saat on bire çeyrek var!',
          ciz: secenekSaat('10:45', { hedefSayi: 11, ipucuVurgu: 'kalan' })
        },
        rehberKur({
          hedef: '7:20', baslangic: '3:00', adim: 5,
          sahne: { tema: 'atolye' },
          metin: 'Son prova! Saati **saat yediyi yirmi geçiyor** yapalım, sonra pekiştirmeye geçelim!',
          ipucu: 'Yirmi dakika için yelkovanı 4’e (5, 10, 15, 20), akrebi de 7’yi biraz geçecek şekilde getir!',
          ovgu: 'Şahane! Artık usta pekiştirmeye hazırsın!'
        })
      ]
    }
  };

  // Bölüm 1: her durağın ilk Keşfet sahnesinde (yeni kavramın açılışı) tek saat Saat Kulesi'nin penceresinde durur.
  for (const m of Object.values(MODULLER)) {
    const ilk = m.kesfet?.[0];
    if (!ilk || typeof ilk.ciz !== 'function') continue;
    const ciz = ilk.ciz;
    ilk.ciz = (icerik, ctx) => {
      const r = ciz(icerik, ctx);
      const saatler = icerik.querySelectorAll('.saat-analog');
      if (saatler.length === 1) {
        const kule = C().kuleyeKoy(saatler[0]);
        kule?.closest('.saat-sahne-kolon')?.classList.add('saat-kuleli');
      }
      return r;
    };
  }

  function modul(durakId) {
    return MODULLER[durakId] || null;
  }

  // tools/turkce_metinler.js için bütün seslendirilen Türkçe metinleri düz liste olarak döndürür.
  function metinler() {
    const out = Object.values(IBRE_SOZ);
    for (const m of Object.values(MODULLER)) {
      for (const k of m.kesfet || []) if (k.metin) out.push(k.metin);
      for (const o of m.ornekler?.liste || []) if (o.metin) out.push(o.metin);
      for (const r of m.rehberli || []) {
        if (r.metin) out.push(r.metin);
        if (r.ipucu) out.push(r.ipucu);
        if (r.ovgu) out.push(r.ovgu);
      }
    }
    return out;
  }

  return { modul, hepsi: MODULLER, metinler, rehberKurIpucu };
})();
if (typeof window !== 'undefined') window.analogDersler = analogDersler;
