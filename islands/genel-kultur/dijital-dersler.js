// Genel Kültür Koyu · Dijital Saat Adası: 6 mikro-bölümün 4 aşamalı pedagojik modülleri (window.dijitalDersler).
// Her bölüm gkMotor.calistir(...) ile çalışır:
//   0 Keşfet      1–3 kısa, canlı/etkileşimli sahne (en fazla 1–2 cümle)
//   1 Örnekler    3 farklı günlük hayat örneği (sıfır emoji, gkSanat.ikon + pencere manzarası)
//   2 Birlikte    2–3 cezasız rehberli görev (seçenekli + dijital tuş takımı / ibre kurma, görsel ipucu parlar)
//   3 Pekiştirme  game.js tarafından mevcut soru havuzuyla aynı gkMotor kabuğunda bağlanır.
const dijitalDersler = (() => {
  const V = saatVeri;
  const C = () => typeof saatCiz !== 'undefined' ? saatCiz : (typeof window !== 'undefined' ? window.saatCiz : null);
  const S = () => typeof gkSanat !== 'undefined' ? gkSanat : (typeof window !== 'undefined' ? window.gkSanat : null);
  const digSvg = (s, o) => C()?.dijital?.(s, o) || '';
  const cue = (ad, o) => { try { if (typeof playCue === 'function') playCue(ad, o); } catch {} };

  const IKON_GERI = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  const IKON_ILERI = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>';

  const saatNo = t => V.saat12(V.saatOf(t));
  const sonraki = t => V.saat12(V.saatOf(t) + 1);
  const rakam = (n, k) => V.rakam(n, k);

  function rehberKurIpucu(t, c) {
    const tm = V.dakikaOf(t), cm = V.dakikaOf(c);
    const th = V.mod(V.saatOf(t), 12), ch = V.mod(V.saatOf(c), 12);
    const h = saatNo(t), n = sonraki(t);
    const yelSayi = Math.floor(tm / 5) || 12;
    if (tm === cm) {
      if (!tm) return { metin: 'Yelkovan harika yerde! Şimdi akrebi tam ' + rakam(h, 3) + ' üstüne getir.', hedef: h };
      if (tm === 30) return { metin: 'Yelkovan doğru yerde! Şimdi akrebi ' + h + ' ile ' + rakam(n, 3) + ' tam ortasına getir.', hedef: h };
      if (tm < 30) return { metin: 'Yelkovan doğru yerde! Şimdi akrebi ' + rakam(h, 0) + ' biraz geçecek şekilde çevir.', hedef: h };
      return { metin: 'Yelkovan doğru yerde! Şimdi akrebi ' + rakam(n, 1) + ' çok yaklaşacak şekilde çevir.', hedef: n };
    }
    if (th === ch) {
      return { metin: 'Akrep doğru yerde! Şimdi uzun ibre olan yelkovanı ' + rakam(yelSayi, 1) + ' getir.', hedef: yelSayi };
    }
    return { metin: 'Önce uzun ibre olan yelkovanı ' + rakam(yelSayi, 1) + ' getir, sonra akrebe bak!', hedef: yelSayi };
  }

  /* ---------- Sahne yardımcıları ---------- */
  function tekDijital(saatStr, opts = {}, rozet = '') {
    return (icerik) => {
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      wrap.innerHTML = C().dijital(saatStr, opts) + (rozet ? '<span class="saat-etiket-kutu">' + rozet + '</span>' : '');
      icerik.append(wrap);
    };
  }

  function saatDakikaKesfet(saatStr) {
    return (icerik, ctx) => {
      let aktif = 'saat';
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      const saatKutu = document.createElement('div');
      const rozet = document.createElement('span');
      rozet.className = 'saat-etiket-kutu';
      const dugmeler = document.createElement('div');
      dugmeler.className = 'saat-sonuc-butonlar';

      function ciz() {
        saatKutu.innerHTML = C().dijital(saatStr, { vurgu: aktif, etiket: true });
        rozet.textContent = aktif === 'saat'
          ? 'Sol taraf (07): Saati gösterir!'
          : 'Sağ taraf (30): Dakikayı gösterir!';
        btnSaat.classList.toggle('gk-btn-birincil', aktif === 'saat');
        btnSaat.classList.toggle('gk-btn-ikincil', aktif !== 'saat');
        btnDk.classList.toggle('gk-btn-birincil', aktif === 'dakika');
        btnDk.classList.toggle('gk-btn-ikincil', aktif !== 'dakika');
      }

      const btnSaat = ctx.kabuk.buton('Saati göster', {
        tur: 'birincil', sinif: 'saat-mini-btn',
        onClick: () => { cue('tap', { gain: 0.45 }); aktif = 'saat'; ciz(); }
      });
      const btnDk = ctx.kabuk.buton('Dakikayı göster', {
        tur: 'ikincil', sinif: 'saat-mini-btn',
        onClick: () => { cue('tap', { gain: 0.45 }); aktif = 'dakika'; ciz(); }
      });
      dugmeler.append(btnSaat, btnDk);
      wrap.append(saatKutu, rozet, dugmeler);
      icerik.append(wrap);
      ciz();
    };
  }

  function dijitalVeAnalog(digStr, anaStr, { vurgu = '', etiket = false, hedefSayi = null, anaVurgu = '' } = {}, rozet = '') {
    return (icerik) => {
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      const t = V.zaman(anaStr);
      // an afternoon or evening hour (13–23) with the hour pointed at: the two hour digits, the akrep and the number it
      // shows on the face all wear the akrep's coral, so 15 − 12 = 3 can be seen
      const h = Number(String(digStr).slice(0, 2));
      const bag = vurgu === 'saat' && h >= 13 && h <= 23;
      wrap.innerHTML = '<div class="saat-ikili' + (bag ? ' ba-12-bag' : '') + '">' +
        C().dijital(digStr, { vurgu, etiket, kucuk: false }) +
        C().analog(t, { hedefSayi: hedefSayi ?? (bag ? h - 12 : null), vurgu: anaVurgu, etiket: V.kac(t) }) +
        '</div>' + (rozet ? '<span class="saat-etiket-kutu">' + rozet + '</span>' : '');
      icerik.append(wrap);
    };
  }

  function ikiliDijital(saatler, etiketler = []) {
    return (icerik) => {
      const box = document.createElement('div');
      box.className = 'saat-ikili';
      saatler.forEach((z, idx) => {
        const col = document.createElement('div');
        col.className = 'saat-ikili-etiket';
        col.innerHTML = C().dijital(z, { kucuk: true }) +
          (etiketler[idx] ? '<span class="saat-etiket-kutu">' + etiketler[idx] + '</span>' : '');
        box.append(col);
      });
      icerik.append(box);
    };
  }

  function gunDongusuAnim() {
    return (icerik, ctx) => {
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      const ikili = document.createElement('div');
      ikili.className = 'saat-ikili';
      const anaKutu = document.createElement('div');
      anaKutu.innerHTML = C().analog(0);
      const digKutu = document.createElement('div');
      digKutu.innerHTML = C().dijital('00:00', { kucuk: true });
      ikili.append(anaKutu, digKutu);

      const vakitRozet = document.createElement('span');
      vakitRozet.className = 'saat-etiket-kutu';
      vakitRozet.textContent = '00:00 · Gece yarısı';

      // the 24-hour panorama under the clocks, its pin walking along the day with them
      const seritKutu = document.createElement('div');
      seritKutu.className = 'saat-serit-wrap';
      seritKutu.innerHTML = C().serit({ pin: true, ince: true });
      C().seritKonum(seritKutu, 0);

      const svg = anaKutu.querySelector('.saat-analog');
      let sonDk = -1, bitti = false;

      function guncelle(t) {
        if (bitti || !digKutu.isConnected) return;
        const x = Math.min(1439, Math.max(0, Math.round(t)));
        C().seritKonum(seritKutu, t);
        // Akıcılık için her 5 dakikada (veya başta/sonda) dijital ekranı yenile
        const adim = x === 0 || x >= 1439 ? x : Math.floor(x / 5) * 5;
        if (adim !== sonDk) {
          sonDk = adim;
          const d = V.dijital(adim);
          digKutu.innerHTML = C().dijital(d, { kucuk: true });
          vakitRozet.textContent = d + ' · ' + V.buyuk(V.vakit(adim));
        }
      }

      const oynat = () => {
        sonDk = -1;
        guncelle(0);
        C().oynat(svg, 0, 1439, 7200, guncelle);
      };

      const btn = ctx.kabuk.buton('Tekrar izle', {
        tur: 'ikincil', ikon: 'tekrar', sinif: 'saat-mini-btn',
        onClick: () => { cue('tap', { gain: 0.4 }); oynat(); }
      });

      wrap.append(ikili, seritKutu, vakitRozet, btn);
      icerik.append(wrap);
      ctx.zamanla(oynat, 420);
      return () => { bitti = true; };
    };
  }

  function animAnalog(basStr, bitStr, opts = {}, rozet = '') {
    return (icerik, ctx) => {
      const a = V.zaman(basStr), b = V.zaman(bitStr);
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      wrap.innerHTML = C().analog(a, opts) + (rozet ? '<span class="saat-etiket-kutu">' + rozet + '</span>' : '');
      const svg = wrap.querySelector('.saat-analog');
      const btn = ctx.kabuk.buton('Tekrar izle', {
        tur: 'ikincil', ikon: 'tekrar', sinif: 'saat-mini-btn',
        onClick: () => { cue('tap', { gain: 0.4 }); C().oynat(svg, a, b, 2400); }
      });
      wrap.append(btn);
      icerik.append(wrap);
      ctx.zamanla(() => C().oynat(svg, a, b, 2400), 420);
    };
  }

  function cetvelSahne(adimlar, rozet = '') {
    return (icerik) => {
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon saat-cetvel-wrap';
      wrap.innerHTML = C().zamanCetveli(adimlar) + (rozet ? '<span class="saat-etiket-kutu">' + rozet + '</span>' : '');
      icerik.append(wrap);
    };
  }

  function secenekDijital(saatStr, { ipucuVurgu = '', ipucuRozet = '', cetvelIpucu = null, ikili = null, ikonAd = '', baslangicRozet = '' } = {}) {
    return (icerik) => {
      const wrap = document.createElement('div');
      wrap.className = 'saat-sahne-kolon';
      const ana = document.createElement('div');
      ana.className = 'saat-sahne-kolon';
      const rozet = document.createElement('span');
      rozet.className = 'saat-etiket-kutu';
      rozet.hidden = !baslangicRozet;
      rozet.textContent = baslangicRozet;
      const cetvelKutu = document.createElement('div');
      cetvelKutu.className = 'saat-cetvel-wrap';
      cetvelKutu.hidden = true;

      if (ikili) {
        ana.innerHTML = '<div class="saat-ikili">' + ikili.map(z => C().dijital(z, { kucuk: true })).join('') + '</div>';
      } else if (ikonAd) {
        ana.innerHTML = '<div class="saat-ikon-sahne">' + (S()?.ikon(ikonAd, { resim: true }) || '') + '</div>';
      } else if (saatStr) {
        ana.innerHTML = C().dijital(saatStr);
      }

      wrap.append(ana, rozet, cetvelKutu);
      icerik.append(wrap);

      return {
        ipucuGoster() {
          if (saatStr && ipucuVurgu) {
            ana.innerHTML = C().dijital(saatStr, { vurgu: ipucuVurgu, etiket: true });
          }
          if (ipucuRozet) {
            rozet.hidden = false;
            rozet.className = 'saat-etiket-kutu akrep';
            rozet.textContent = ipucuRozet;
          }
          if (cetvelIpucu) {
            cetvelKutu.hidden = false;
            cetvelKutu.innerHTML = C().zamanCetveli(cetvelIpucu);
            cetvelKutu.classList.add('gk-parla-hedef');
          }
        },
        dogruGoster() {
          if (cetvelIpucu) {
            cetvelKutu.hidden = false;
            cetvelKutu.innerHTML = C().zamanCetveli(cetvelIpucu);
            cetvelKutu.classList.remove('gk-parla-hedef');
          }
        }
      };
    };
  }

  // Cezasız, tuş takımlı etkileşimli "dijital saati kur" rehberli görevi
  function rehberDijitalKur({ hedef, kaynak = 'soz', analogGoster = '', rozet = '', vakit24 = false, metin, ipucu, ovgu, sahne, ozelIpucu }) {
    return {
      metin, tur: 'ozel', sahne, ipucu, ovgu,
      kur(alan, icerik, ctx) {
        const t = V.zaman(hedef);
        let entry = '', vurgu = '', bitti = false;

        const wrap = document.createElement('div');
        wrap.className = 'saat-sahne-kolon';
        const ust = document.createElement('div');
        ust.className = analogGoster ? 'saat-ikili' : 'saat-sahne-kolon';

        if (analogGoster) {
          const anaBox = document.createElement('div');
          anaBox.innerHTML = C().analog(V.zaman(analogGoster), { etiket: V.kac(V.zaman(analogGoster)) });
          ust.append(anaBox);
        }
        const ekran = document.createElement('div');
        ekran.className = 'saat-yaz-ekran';
        ust.append(ekran);
        wrap.append(ust);

        if (rozet) {
          const r = document.createElement('span');
          r.className = 'saat-etiket-kutu';
          r.textContent = rozet;
          wrap.append(r);
        }
        icerik.append(wrap);

        const host = document.createElement('div');
        host.className = 'saat-yaz';
        const notSatir = document.createElement('p');
        notSatir.className = 'saat-yaz-not';
        notSatir.setAttribute('role', 'status');

        const pad = document.createElement('div');
        pad.className = 'pad saat-pad';
        pad.innerHTML = C().tusTakimi();
        host.append(notSatir, pad);
        alan.append(host);

        // yeni: the digit just typed springs in
        function ciz(yeni = -1) {
          ekran.innerHTML = C().dijital(entry.padEnd(4, ' '), {
            imlec: !bitti && entry.length < 4 ? entry.length : -1,
            vurgu,
            etiket: true,
            yeni
          });
        }
        ciz();

        function kontrolEt() {
          if (bitti) return;
          if (entry.length < 4) {
            cue('oops', { gain: 0.5 });
            notSatir.textContent = 'Dört rakam yaz: önce saatin iki, sonra dakikanın iki rakamı.';
            return;
          }
          const h = Number(entry.slice(0, 2)), m = Number(entry.slice(2));
          if (h > 23 || m > 59) {
            cue('oops', { gain: 0.5 });
            notSatir.textContent = h > 23 ? 'Saat en çok 23 olur.' : 'Dakika en çok 59 olur.';
            return;
          }
          const c = h * 60 + m;
          const dogru = vakit24 ? c === t : V.mod(c, 720) === V.mod(t, 720);
          if (dogru) {
            bitti = true;
            vurgu = '';
            ekran.classList.add('dogru');
            ciz();
            host.remove();
            ctx.dogruYap(ovgu);
            return;
          }
          cue('oops', { gain: 0.5 });
          const tm = V.dakikaOf(t), th = V.saatOf(t);
          let mesaj = ozelIpucu ? ozelIpucu(h, m) : '';
          if (m === tm) {
            vurgu = 'saat';
            if (!mesaj) {
              mesaj = vakit24 && th >= 12 && V.mod(h, 12) === V.mod(th, 12)
                ? 'Dakika harika! Öğleden sonra olduğu için saate 12 ekle: ' + (th - 12) + ' + 12 = ' + th + '!'
                : 'Dakika doğru! Şimdi parlayan saat kısmına dikkat et ve yeniden dene.';
            }
          } else if ((vakit24 && h === th) || (!vakit24 && V.mod(h, 12) === V.mod(th, 12))) {
            vurgu = 'dakika';
            if (!mesaj) {
              mesaj = 'Saat doğru! Şimdi parlayan dakika kısmını kontrol edip yeniden yaz.';
            }
          } else {
            vurgu = 'saat';
            if (!mesaj) mesaj = ipucu;
          }
          entry = '';
          ciz();
          ctx.ipucuVer(mesaj);
        }

        function tusBas(k) {
          if (bitti) return;
          notSatir.textContent = '';
          if (k === 'Sil') {
            if (entry) { entry = entry.slice(0, -1); cue('erase'); ciz(); }
            return;
          }
          if (k === 'Tamam') return kontrolEt();
          if (entry.length >= 4) return;
          entry += String(k);
          cue('tap', { gain: 0.6 });
          ciz(entry.length - 1);
        }

        pad.addEventListener('click', e => {
          const btn = e.target.closest('button');
          if (!btn) return;
          const k = btn.dataset.k;
          tusBas(k === 'Sil' || k === 'Tamam' ? k : Number(k));
        });

        const klavye = e => {
          if (bitti || !pad.isConnected) return;
          if (e.target.closest?.('input, textarea')) return;
          if (/^\d$/.test(e.key)) { e.preventDefault(); tusBas(Number(e.key)); }
          else if (e.key === 'Backspace') { e.preventDefault(); tusBas('Sil'); }
          else if (e.key === 'Enter') { e.preventDefault(); tusBas('Tamam'); }
        };
        document.addEventListener('keydown', klavye);
        return () => document.removeEventListener('keydown', klavye);
      }
    };
  }

  // Cezasız, elle etkileşimli "analog saati kur" rehberli görevi
  function rehberAnalogKur({ hedef, baslangic, adim = 15, dijitalGoster = '', metin, ipucu, ovgu, sahne }) {
    return {
      metin, tur: 'ozel', sahne, ipucu, ovgu,
      kur(alan, icerik, ctx) {
        const t = V.zaman(hedef), start = V.zaman(baslangic);
        const wrap = document.createElement('div');
        wrap.className = dijitalGoster ? 'saat-ikili' : 'saat-sahne-kolon';
        wrap.innerHTML = (dijitalGoster ? C().dijital(dijitalGoster, { kucuk: true }) : '') + C().analog(start, { kur: true });
        icerik.append(wrap);
        const svg = wrap.querySelector('.saat-analog');
        const saat = C().kurulabilir(svg, { t: start, adim });

        const controls = document.createElement('div');
        controls.className = 'saat-kur-alt';
        controls.innerHTML = '<div class="saat-dugmeler">' +
          '<span class="saat-dg akrep"><i>Akrep</i><button type="button" data-dk="-60" aria-label="Akrebi geri çevir">' + IKON_GERI + '</button><button type="button" data-dk="60" aria-label="Akrebi ileri çevir">' + IKON_ILERI + '</button></span>' +
          '<span class="saat-dg yelkovan"><i>Yelkovan</i><button type="button" data-dk="' + -adim + '" aria-label="Yelkovanı geri çevir">' + IKON_GERI + '</button><button type="button" data-dk="' + adim + '" aria-label="Yelkovanı ileri çevir">' + IKON_ILERI + '</button></span>' +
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

  /* ---------- 6 Mikro-Bölümün Pedagojik Tanımları ---------- */
  const MODULLER = {
    dtanis: {
      baslik: 'Dijital Saat · Dijital Saati Tanı',
      sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
      kesfet: [
        {
          metin: 'Merhaba kâşif! Bu bir **dijital saat**. İbresi yoktur, saati parlayan rakamlarla gösterir!',
          sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
          duygu: 'dijital',
          ciz: tekDijital('07:30', {}, 'İbresiz, parlayan rakamlar!')
        },
        {
          metin: 'İki noktanın **solu saati**, **sağı dakikayı** gösterir! Düğmelere dokunup ikisini de yakından incele.',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          duygu: 'gosteren',
          ciz: saatDakikaKesfet('07:30')
        },
        {
          metin: 'Dakika 30’dan büyükse 60’tan çıkarıp **var** deriz! 10’dan küçük rakamların başına da hep **0** koyarız.',
          sahne: { tema: 'atolye' },
          duygu: 'gosteren',
          ciz: ikiliDijital(['08:50', '09:05'], ['60 − 50 = 10 → Dokuza on var', 'Baştaki 0 → Dokuzu beş geçiyor'])
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Sabah Kahvaltısı',
            ikon: 'kahvalti',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Günaydın, kahvaltı hazır! Sol taraf 07, sağ taraf 30: **Saat yedi buçuk!**',
            ciz: dijitalVeAnalog('07:30', '7:30', { etiket: true }, '07:30 → Saat yedi buçuk')
          },
          {
            ad: 'İlk Teneffüs',
            ikon: 'okul',
            sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
            metin: 'Bahçede zil çaldı! Dakika 15 ise çeyrek geçiyor demektir: **Saat sekizi çeyrek geçiyor!**',
            ciz: dijitalVeAnalog('08:15', '8:15', { etiket: true }, '08:15 → Sekizi çeyrek geçiyor')
          },
          {
            ad: 'Akşam Yemeği',
            ikon: 'ev',
            sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
            metin: 'Sofra kuruluyor! 60 − 50 = 10 dakika kaldı: **Saat dokuza on var!**',
            ciz: dijitalVeAnalog('08:50', '8:50', { etiket: true, anaVurgu: 'kalan' }, '08:50 → Dokuza on var')
          }
        ]
      },
      rehberli: [
        {
          metin: 'Haydi birlikte okuyalım! Bu dijital saat kaçı gösteriyor?',
          sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
          secenekler: ['Saat altı buçuk', 'Saat altı', 'Saat yedi buçuk'],
          ipucu: 'İki noktanın solu 06, sağı 30! Dakika 30 olunca hep buçuk deriz.',
          ovgu: 'Harika! Solu 06, sağı 30: Saat altı buçuk!',
          ciz: secenekDijital('06:30', { ipucuVurgu: 'dakika', ipucuRozet: '30 dakika = buçuk!' })
        },
        {
          metin: 'Çok güzel! Peki 09:15 nasıl okunur?',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          secenekler: ['Saat dokuzu çeyrek geçiyor', 'Saat dokuza çeyrek var', 'Saat dokuz buçuk'],
          ipucu: 'Dakika 15 olduğu için çeyrek geçiyor deriz! Saat 09’u çeyrek geçiyor.',
          ovgu: 'Süpersin! 15 dakika bir çeyrektir: Saat dokuzu çeyrek geçiyor!',
          ciz: secenekDijital('09:15', { ipucuVurgu: 'dakika', ipucuRozet: '15 dakika = çeyrek geçiyor!' })
        },
        {
          metin: 'Şimdi dikkatli bak! Dakika 30’dan büyük: 04:50 kaçı gösteriyor?',
          sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
          secenekler: ['Saat beşe on var', 'Saat dörde on var', 'Saat dördü elli geçiyor'],
          ipucu: '60 − 50 = 10 dakika kaldı! Saat dörtten sonra beşe yaklaşıyor: Saat beşe on var!',
          ovgu: 'Aferin! 60 − 50 = 10, yani Saat beşe on var!',
          ciz: secenekDijital('04:50', { ipucuVurgu: 'dakika', ipucuRozet: '60 − 50 = 10 → Beşe on var!' })
        }
      ]
    },

    dkur: {
      baslik: 'Dijital Saat · Dijital Saati Kur',
      sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
      kesfet: [
        {
          metin: 'Dijital saati kurarken önce **saatin iki rakamını**, sonra **dakikanın iki rakamını** yazarız! Tek basamaklıysa başına **0** gelir.',
          sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
          duygu: 'merakli',
          ciz: tekDijital('08:05', { etiket: true }, '0, 8, 0, 5 → Saat sekizi beş geçiyor')
        },
        {
          metin: 'Dikkat! “Dörde yirmi var” demek, saat **henüz üç** demektir! Akrep 3 ile 4 arasında, dijital saat **03:40** gösterir.',
          sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
          duygu: 'gosteren',
          ciz: dijitalVeAnalog('03:40', '3:40', { vurgu: 'saat', etiket: true, anaVurgu: 'kalan' }, 'Henüz 4 olmadı → 03:40')
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Sabah Servisi',
            ikon: 'sabah',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Sabah servisi sekizi beş geçe geliyor! Tek rakamların başına sıfır koyduk: **08:05!**',
            ciz: dijitalVeAnalog('08:05', '8:05', { etiket: true }, 'Baştaki sıfırları unutma: 08:05')
          },
          {
            ad: 'Öğle Yemeği',
            ikon: 'ogle',
            sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
            metin: 'Öğle yemeği on bir buçukta! Buçuk 30 dakikadır: **11:30!**',
            ciz: dijitalVeAnalog('11:30', '11:30', { etiket: true }, 'Buçuk = 30 dakika → 11:30')
          },
          {
            ad: 'İkindi Kursu',
            ikon: 'park',
            sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
            metin: 'Kurs dörde yirmi var başlıyor. Henüz dört olmadığı için saate 03, dakikaya 40 yazarız: **03:40!**',
            ciz: dijitalVeAnalog('03:40', '3:40', { vurgu: 'saat', etiket: true, anaVurgu: 'kalan' }, '60 − 20 = 40 → 03:40')
          }
        ]
      },
      rehberli: [
        rehberDijitalKur({
          hedef: '07:30',
          rozet: 'Saat yedi buçuk',
          sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
          metin: 'Sıra sende! Tuş takımına dokunup dijital saate **saat yedi buçuk** yazabilir misin?',
          ipucu: 'Yedi için 07, buçuk için 30 yazmalısın! Yani 0, 7, 3, 0.',
          ovgu: 'Harika! Dijital saate 07:30 yazdın, tam isabet!'
        }),
        rehberDijitalKur({
          hedef: '04:45',
          analogGoster: '4:45',
          rozet: 'Saat beşe çeyrek var',
          sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
          metin: 'Şimdi dikkatli ol! Dijital saate **saat beşe çeyrek var** yaz bakalım.',
          ipucu: 'Beşe çeyrek var demek henüz 5 olmadı demektir! Saat 04, dakika 45 yazmalısın.',
          ovgu: 'Süpersin! Beşe çeyrek var henüz dörttür: 04:45!',
          ozelIpucu: (h, m) => h === 5 && m === 45
            ? 'Henüz beş olmadı, akrep 4 ile 5 arasında! Saat 04, dakika 45 yazmalısın.'
            : ''
        }),
        rehberDijitalKur({
          hedef: '09:05',
          analogGoster: '9:05',
          rozet: 'Baştaki sıfırlara dikkat!',
          sahne: { tema: 'atolye' },
          metin: 'Analog saate bak! Aynı saati dijital tuş takımında yazar mısın?',
          ipucu: 'Saat dokuzu beş geçiyor! 9 için 09, 5 dakika için 05 yazmalısın: 09:05.',
          ovgu: 'Bravo! Baştaki sıfırları hiç unutmadın: 09:05!'
        })
      ]
    },

    ogleden: {
      baslik: 'Dijital Saat · Bir Gün ve 24 Saat',
      sahne: { tema: 'gunduz' },
      kesfet: [
        {
          metin: 'Bir günde tam **24 saat** vardır! İzle bakalım: akrep bir günde iki tur döner, dijital saat 00:00’dan 23:59’a kadar ilerler.',
          sahne: { tema: 'gunduz' },
          duygu: 'merakli',
          ciz: gunDongusuAnim()
        },
        {
          metin: 'Öğleden sonra dijital saat 13, 14, 15 diye devam eder! Kolay yol: 12’den büyük saatten **12 çıkar**! 15 − 12 = 3.',
          sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
          duygu: 'gosteren',
          ciz: dijitalVeAnalog('15:00', '3:00', { vurgu: 'saat', etiket: true }, '15 − 12 = 3 → Öğleden sonra saat üç')
        },
        {
          metin: 'İşte 24 saatlik gün panoraması! **00:00 gece yarısıdır**, yeni gün başlar. **12:00 ise öğle** vaktidir!',
          sahne: { tema: 'atolye' },
          duygu: 'gosteren',
          ciz: (icerik) => {
            const wrap = document.createElement('div');
            wrap.className = 'saat-sahne-kolon saat-serit-wrap';
            wrap.innerHTML = C().serit();
            icerik.append(wrap);
          }
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Öğleden Sonra Park',
            ikon: 'park',
            sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
            metin: 'Öğleden sonra parkta oynuyoruz! 15 − 12 = 3: **15:00**, öğleden sonra saat üçtür!',
            ciz: dijitalVeAnalog('15:00', '3:00', { vurgu: 'saat', etiket: true }, '15 − 12 = 3 → Öğleden sonra 3')
          },
          {
            ad: 'Akşam Yemeği',
            ikon: 'aksam',
            sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
            metin: 'Akşam yemeği vakti! 19 − 12 = 7: **19:45**, akşam saat sekize çeyrek var demektir!',
            ciz: dijitalVeAnalog('19:45', '7:45', { vurgu: 'saat', etiket: true, anaVurgu: 'kalan' }, '19 − 12 = 7 → Akşam sekize çeyrek var')
          },
          {
            ad: 'Öğle ve Gece Yarısı',
            ikon: 'gece',
            sahne: { tema: 'oda', secenek: { vakit: 'gece' } },
            metin: 'Bu ikisini hiç karıştırma! **12:00** güneşli öğle vakti, **00:00** ise yıldızlı gece yarısıdır!',
            ciz: ikiliDijital(['12:00', '00:00'], ['12:00 · Öğle vakti', '00:00 · Gece yarısı'])
          }
        ]
      },
      rehberli: [
        {
          metin: 'Dijital saat 16:00 gösteriyor! Bu hangi saat ve hangi vakittir?',
          sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
          secenekler: ['Öğleden sonra saat dört', 'Sabah saat dört', 'Öğleden sonra saat altı'],
          ipucu: '16, 12’den büyük olduğu için öğleden sonradır! 16 − 12 = 4, yani öğleden sonra saat dört.',
          ovgu: 'Harika! 16 − 12 = 4: Öğleden sonra saat dört!',
          ciz: secenekDijital('16:00', { ipucuVurgu: 'saat', ipucuRozet: '16 − 12 = 4!' })
        },
        {
          metin: 'Akşam saat sekiz, dijital saatte nasıl görünür?',
          sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
          secenekler: [
            { svg: digSvg('20:00', { kucuk: true }), metin: '20:00', dogru: true },
            { svg: digSvg('08:00', { kucuk: true }), metin: '08:00' },
            { svg: digSvg('18:00', { kucuk: true }), metin: '18:00' }
          ],
          ipucu: 'Akşam saatini bulmak için 12 ekle! 8 + 12 = 20, yani 20:00!',
          ovgu: 'Süpersin! 8 + 12 = 20: Akşam saat sekiz, 20:00 demektir!',
          ciz: secenekDijital('', { ikonAd: 'aksam', baslangicRozet: 'Akşam saat sekiz', ipucuRozet: '8 + 12 = 20!' })
        },
        rehberDijitalKur({
          hedef: '14:30',
          vakit24: true,
          rozet: 'Öğleden sonra saat iki buçuk',
          sahne: { tema: 'oda', secenek: { vakit: 'ogledenSonra' } },
          metin: 'Şimdi tuş takımına dokun! Dijital saate **öğleden sonra saat iki buçuk** yazalım.',
          ipucu: 'Öğleden sonra olduğu için 2’ye 12 ekle: 2 + 12 = 14! Buçuk da 30 dakika: 14:30.',
          ovgu: 'Muhteşem! 2 + 12 = 14, yani 14:30! Bunu harika kaptın!',
          ozelIpucu: (h, m) => h === 2 && m === 30
            ? '02:30 gece yarısından sonradır! Öğleden sonra için 2’ye 12 ekle: 2 + 12 = 14, yani 14:30!'
            : ''
        })
      ]
    },

    kacta: {
      baslik: 'Dijital Saat · Saat Kaçta?',
      sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
      kesfet: [
        {
          metin: '“Saat kaç?” sorusuna **geçiyor** ya da **var** deriz. “Saat kaçta?” diye sorulunca **geçe** ya da **kala** deriz!',
          sahne: { tema: 'atolye' },
          duygu: 'merakli',
          ciz: ikiliDijital(['08:15', '08:45'], ['geçiyor → geçe (çeyrek geçe)', 'var → kala (çeyrek kala)'])
        },
        {
          metin: 'Tam saatte ve buçukta işimiz çok kolay! Ders **saat dokuzda** başlar, **saat dokuz buçukta** biter.',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          duygu: 'gosteren',
          ciz: ikiliDijital(['09:00', '09:30'], ['Saat dokuzda', 'Saat dokuz buçukta'])
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Okul Zili',
            ikon: 'okul',
            sahne: { tema: 'oda', secenek: { vakit: 'sabah' } },
            metin: 'Okul zili çalıyor! Geçiyor yerine geçe deriz: zil **saat sekizi çeyrek geçe** çalar!',
            ciz: dijitalVeAnalog('08:15', '8:15', { etiket: true }, 'Sekizi çeyrek geçe')
          },
          {
            ad: 'Teneffüs Bitişi',
            ikon: 'park',
            sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
            metin: 'Teneffüs bitmek üzere! Var yerine kala deriz: teneffüs **saat dokuza çeyrek kala** biter!',
            ciz: dijitalVeAnalog('08:45', '8:45', { etiket: true, anaVurgu: 'kalan' }, 'Dokuza çeyrek kala')
          },
          {
            ad: 'Kitap Okuma',
            ikon: 'ev',
            sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
            metin: 'Akşam kitap okuma vakti! Kitap okumaya **saat yedi buçukta** başlıyoruz!',
            ciz: dijitalVeAnalog('07:30', '7:30', { etiket: true }, 'Yedi buçukta')
          }
        ]
      },
      rehberli: [
        {
          metin: 'Efe’nin yüzme dersi bu saatte başlıyor. Ders saat kaçta başlıyor?',
          sahne: { tema: 'oda', secenek: { vakit: 'gunduz' } },
          secenekler: ['Saat dokuzu çeyrek geçe', 'Saat dokuzu çeyrek geçiyor', 'Saat ona çeyrek kala'],
          ipucu: '“Saat kaçta?” sorusunda geçiyor yerine **geçe** deriz: Saat dokuzu çeyrek geçe!',
          ovgu: 'Harika! Ders saat dokuzu çeyrek geçe başlıyor!',
          ciz: secenekDijital('09:15', { ipucuVurgu: 'dakika', ipucuRozet: 'geçiyor → geçe!' })
        },
        {
          metin: 'Film bu saatte başlıyor. Film saat kaçta başlıyor?',
          sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
          secenekler: ['Saat beşe on kala', 'Saat beşe on var', 'Saat dördü on geçe'],
          ipucu: '60 − 50 = 10 dakika var! “Saat kaçta?” sorusunda var yerine **kala** deriz: Saat beşe on kala!',
          ovgu: 'Bravo! Film saat beşe on kala başlıyor!',
          ciz: secenekDijital('04:50', { ipucuVurgu: 'dakika', ipucuRozet: 'var → kala!' })
        },
        rehberAnalogKur({
          hedef: '7:45', baslangic: '4:00', adim: 15,
          sahne: { tema: 'atolye' },
          metin: 'Servis **saat sekize çeyrek kala** geliyor! Haydi, ibreleri çevirip saati kur!',
          ipucu: 'Sekize çeyrek kala demek henüz 8 olmadı demektir! Yelkovanı 9’a, akrebi 7 ile 8 arasına getir.',
          ovgu: 'Aferin! Servis saatini tam doğru kurdun: sekize çeyrek kala!'
        })
      ]
    },

    sure: {
      baslik: 'Dijital Saat · Ne Kadar Sürdü?',
      sahne: { tema: 'atolye' },
      kesfet: [
        {
          metin: 'Süre ölçerken yelkovanın gittiği yolu 5’er sayarız! Ders 9’da başladı, yelkovan 8’e geldi: tam **40 dakika** sürdü!',
          sahne: { tema: 'gunduz' },
          duygu: 'merakli',
          ciz: animAnalog('9:00', '9:40', { halka: true, vurgu: 'yay' }, '9:00 → 9:40 · Tam 40 dakika!')
        },
        {
          metin: 'İşte zamanın altın kuralları! **1 saat 60 dakika**, yarım saat 30, çeyrek saat 15 dakikadır. Bir günde tam **24 saat** vardır!',
          sahne: { tema: 'atolye' },
          duygu: 'gosteren',
          ciz: (icerik) => {
            const wrap = document.createElement('div');
            wrap.className = 'saat-sahne-kolon saat-tablo-wrap';
            wrap.innerHTML = C().tablo();
            icerik.append(wrap);
          }
        },
        {
          metin: 'Saat geçişinde önce tam saate zıpla! 08:45’e 15 dakika ekle **09:00**, 5 dakika daha ekle **09:05**! Bir saatte 60 dakika vardır, 65 dakika olmaz!',
          sahne: { tema: 'atolye' },
          duygu: 'gosteren',
          ciz: cetvelSahne([
            { saat: '08:45' },
            { ek: '+15 dk', saat: '09:00', vurgu: true },
            { ek: '+5 dk', saat: '09:05' }
          ], '1 saat = 60 dakika (08:65 olmaz!)')
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Ders Süresi',
            ikon: 'okul',
            sahne: { tema: 'atolye' },
            metin: 'Ders 09:00’da başladı, 09:40’ta bitti! 00’dan 40’a kadar tam **40 dakika** sürdü!',
            ciz: cetvelSahne([
              { saat: '09:00' },
              { ek: '+40 dk', saat: '09:40' }
            ], '09:00 → 09:40 · 40 dakika')
          },
          {
            ad: 'Film Keyfi',
            ikon: 'ev',
            sahne: { tema: 'atolye' },
            metin: 'Film 14:00’te başladı, 15:30’da bitti! 1 saat sonra 15:00, 30 dakika sonra 15:30: **1 saat 30 dakika**, yani **90 dakika!**',
            ciz: cetvelSahne([
              { saat: '14:00' },
              { ek: '+1 saat', saat: '15:00', vurgu: true },
              { ek: '+30 dk', saat: '15:30' }
            ], '60 + 30 = 90 dakika')
          },
          {
            ad: 'Saat Geçişi',
            ikon: 'sabah',
            sahne: { tema: 'atolye' },
            metin: 'Saat 08:45, 20 dakika sonra kaç olur? Önce 15 dakikayla 09:00’a zıpla, sonra 5 dakika daha ekle: **09:05!**',
            ciz: cetvelSahne([
              { saat: '08:45' },
              { ek: '+15 dk', saat: '09:00', vurgu: true },
              { ek: '+5 dk', saat: '09:05' }
            ], '15 + 5 = 20 dakika → 09:05')
          }
        ]
      },
      rehberli: [
        {
          metin: 'Oyun 10:00’da başladı, 10:30’da bitti. Oyun ne kadar sürdü?',
          sahne: { tema: 'atolye' },
          secenekler: ['Yarım saat (30 dakika)', 'Çeyrek saat (15 dakika)', '1 saat (60 dakika)'],
          ipucu: '10:00’dan 10:30’a tam 30 dakika geçer! 30 dakika yarım saattir.',
          ovgu: 'Harika! 30 dakika tam yarım saattir!',
          ciz: secenekDijital('', {
            ikili: ['10:00', '10:30'],
            cetvelIpucu: [{ saat: '10:00' }, { ek: '+30 dk', saat: '10:30' }]
          })
        },
        {
          metin: 'Yarım saat ile çeyrek saat toplam kaç dakikadır?',
          sahne: { tema: 'atolye' },
          secenekler: ['45 dakika', '30 dakika', '60 dakika'],
          ipucu: 'Yarım saat 30 dakika, çeyrek saat 15 dakikadır! 30 + 15 = 45 dakika.',
          ovgu: 'Süpersin! 30 + 15 = 45 dakika!',
          ciz: secenekDijital('', { ikonAd: 'ornek', baslangicRozet: 'Yarım saat + Çeyrek saat = ?', ipucuRozet: '30 dk + 15 dk = 45 dk!' })
        },
        {
          metin: '11:50’de yola çıktın, yolculuk 25 dakika sürdü! Saat kaçta vardın?',
          sahne: { tema: 'atolye' },
          secenekler: ['12:15', '11:75', '12:25'],
          ipucu: 'Zaman cetveline bak! 11:50’den 12:00’ye 10 dakika, üstüne 15 dakika daha ekle: 12:15!',
          ovgu: 'Muhteşem! 10 dakika sonra 12:00, 15 dakika daha: 12:15!',
          ciz: secenekDijital('11:50', {
            baslangicRozet: '11:50 + 25 dakika = ?',
            cetvelIpucu: [
              { saat: '11:50' },
              { ek: '+10 dk', saat: '12:00', vurgu: true },
              { ek: '+15 dk', saat: '12:15' }
            ]
          })
        }
      ]
    },

    dkarisik: {
      baslik: 'Dijital Saat · Usta Karışık',
      sahne: { tema: 'atolye' },
      kesfet: [
        {
          metin: 'Artık analog ve dijital saatler bir arada! Analogda önce **yelkovana**, dijitalde **iki noktanın sağına** bak; 12’den büyükse **12 çıkar**!',
          sahne: { tema: 'atolye' },
          duygu: 'merakli',
          ciz: dijitalVeAnalog('16:45', '4:45', { vurgu: 'saat', etiket: true, anaVurgu: 'kalan' }, '16 − 12 = 4 → Akşam beşe çeyrek var')
        }
      ],
      ornekler: {
        minIncele: 3,
        liste: [
          {
            ad: 'Analog ve Dijital',
            ikon: 'saatKulesi',
            sahne: { tema: 'atolye' },
            metin: 'İkisi de aynı saati gösteriyor! Dijitalde **04:45**, analogda akrep 5’e yakın: **Saat beşe çeyrek var!**',
            ciz: dijitalVeAnalog('04:45', '4:45', { etiket: true, anaVurgu: 'kalan' }, '04:45 = Saat beşe çeyrek var')
          },
          {
            ad: 'Akşam Saati',
            ikon: 'aksam',
            sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
            metin: 'Akşam oldu! 20 − 12 = 8. **20:15**, akşam saat **sekizi çeyrek geçiyor** demektir!',
            ciz: dijitalVeAnalog('20:15', '8:15', { vurgu: 'saat', etiket: true }, '20 − 12 = 8 → Akşam sekizi çeyrek geçiyor')
          },
          {
            ad: 'Süre ve Saat Kaçta',
            ikon: 'okul',
            sahne: { tema: 'atolye' },
            metin: 'Kurs 16:50’de başladı, 20 dakika sürdü! 10 dakikayla 17:00’ye, 10 dakikayla **17:10**’a vardık: **beşi on geçe** biter!',
            ciz: cetvelSahne([
              { saat: '16:50' },
              { ek: '+10 dk', saat: '17:00', vurgu: true },
              { ek: '+10 dk', saat: '17:10' }
            ], '16:50 + 20 dk = 17:10 (Beşi on geçe)')
          }
        ]
      },
      rehberli: [
        {
          metin: 'Usta gözüyle bakalım! 18:30 hangi saati ve hangi vakti gösteriyor?',
          sahne: { tema: 'oda', secenek: { vakit: 'aksam' } },
          secenekler: ['Akşam saat altı buçuk', 'Sabah saat altı buçuk', 'Akşam saat sekiz buçuk'],
          ipucu: '18, 12’den büyük olduğu için akşamdır! 18 − 12 = 6, dakika 30: Akşam saat altı buçuk!',
          ovgu: 'Harikasın usta kâşif! 18 − 12 = 6: Akşam saat altı buçuk!',
          ciz: secenekDijital('18:30', { ipucuVurgu: 'saat', ipucuRozet: '18 − 12 = 6 → Akşam altı buçuk!' })
        },
        rehberAnalogKur({
          hedef: '9:15', baslangic: '3:00', adim: 15,
          dijitalGoster: '09:15',
          sahne: { tema: 'atolye' },
          metin: 'Son prova! Dijital saat 09:15 gösteriyor. Analog saati aynı saate kur bakalım!',
          ipucu: '09:15, saat dokuzu çeyrek geçiyor demektir! Yelkovanı 3’e, akrebi 9’un biraz ilerisine getir.',
          ovgu: 'Şahane! Artık usta pekiştirmeye tamamen hazırsın!'
        })
      ]
    }
  };

  // the example cards of a daily-life moment (kahvaltı, okul, park, uyku/gece) show the island's painted pictures (Bölüm 2)
  function modul(durakId) {
    const m = MODULLER[durakId];
    if (!m) return null;
    for (const o of m.ornekler?.liste || []) {
      if (!o.svg && o.ikon) { const r = S()?.ikon(o.ikon, { resim: true }); if (r && r.startsWith('<img')) o.svg = r; }
    }
    return m;
  }

  // tools/turkce_metinler.js için bütün seslendirilen Türkçe metinleri düz liste olarak döndürür.
  function metinler() {
    const out = [
      'Henüz beş olmadı, akrep 4 ile 5 arasında! Saat 04, dakika 45 yazmalısın.',
      '02:30 gece yarısından sonradır! Öğleden sonra için 2’ye 12 ekle: 2 + 12 = 14, yani 14:30!',
      'Dakika doğru! Şimdi parlayan saat kısmına dikkat et ve yeniden dene.',
      'Saat doğru! Şimdi parlayan dakika kısmını kontrol edip yeniden yaz.'
    ];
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

  return { modul, hepsi: MODULLER, metinler };
})();
if (typeof window !== 'undefined') window.dijitalDersler = dijitalDersler;
