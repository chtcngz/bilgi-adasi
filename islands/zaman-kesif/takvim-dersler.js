// Genel Kültür Koyu · Takvim Adası: 3 mikro-bölümün 4 aşamalı pedagojik modülleri (window.takvimDersler).
// Her mikro-bölüm motor.js üzerinden gkMotor.calistir(...) ile çalışır:
//   0 Keşfet      3 kısa, etkileşimli sahne
//   1 Örnekler    sınıfa uygun 3 günlük hayat örneği (sıfır emoji)
//   2 Birlikte    3 cezasız rehberli görev (seçenekli + etkileşimli; yanlışta sahnede görsel ipucu parlar)
//   3 Pekiştirme  takvim.js içindeki oyunlar (#kz-oyun içinde 4 aşamalı şeritle kesintisiz bağlanır).
const takvimDersler = (() => {
  const C = () => (typeof cizim !== 'undefined' ? cizim : (typeof window !== 'undefined' ? window.cizim : null));
  const cue = (ad, o) => { try { if (typeof playCue === 'function') playCue(ad, o); } catch {} };
  const svg = fn => { const c = C(); return c ? fn(c) : ''; };

  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  const GUN_KISA = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

  // Temiz mini duvar takvimi oluşturucu (baslangic: 0=Pzt .. 6=Paz; Bölüm 5 temalıyken tam ön cephe spiral masa takvimi)
  function miniTakvim({ baslik = 'Kasım', gunSayisi = 30, baslangic = 5, artik = false, secili = [], hedef = null, satirVurgu = -1, sutunVurgu = -1, tiklanir = false, onSec = null } = {}) {
    const c = C();
    const temali = !!c?.temali?.('takvim') && typeof c.takvimSayfa === 'function';
    let kart, grid;
    if (temali) {
      const tmp = el('div', '', c.takvimSayfa({ ad: baslik, artik }, { cls: 'tk-takvim-kart ba-takvim-ders' }));
      kart = tmp.firstElementChild;
      grid = kart.querySelector('.ba-calendar-grid-slot');
      grid.style.setProperty('--cal-rows', String(Math.ceil((baslangic + gunSayisi) / 7)));
    } else {
      kart = el('div', 'tk-takvim-kart');
      kart.append(el('div', 'tk-takvim-ust', '<span>' + baslik + '</span>'));
      grid = el('div', 'tk-takvim-grid');
    }
    GUN_KISA.forEach((gAd, i) => {
      const h = el('span', (temali ? 'ba-cal-weekday ' : '') + 'tk-gun-bas' + (i >= 5 ? ' is-weekend sonu' : '') + (sutunVurgu === i ? ' sutun' : ''), gAd);
      grid.append(h);
    });
    const hucreler = new Map();
    for (let i = 0; i < baslangic; i++) grid.append(el('span', 'tk-bos'));
    for (let d = 1; d <= gunSayisi; d++) {
      const idx = baslangic + d - 1;
      const sat = Math.floor(idx / 7);
      const sut = idx % 7;
      const tag = tiklanir ? 'button' : 'span';
      const cell = el(tag, (temali ? 'ba-cal-day ' : '') + 'tk-hucre' + (sut >= 5 ? ' is-weekend sonu' : '') + (sat === satirVurgu ? ' satir' : '') + (sut === sutunVurgu ? ' sutun' : '') + (secili.includes(d) ? ' is-start secili' : '') + (hedef === d ? ' is-selected hedef' : ''), String(d));
      if (tiklanir) {
        cell.type = 'button';
        cell.setAttribute('aria-label', d + ' ' + baslik);
        cell.addEventListener('click', () => onSec?.(d, cell));
      }
      cell.dataset.gun = d;
      cell.dataset.sat = sat;
      cell.dataset.sut = sut;
      grid.append(cell);
      hucreler.set(d, cell);
    }
    if (!temali) kart.append(grid);
    return {
      kart, grid, hucreler,
      satirSec(s) {
        grid.querySelectorAll('.tk-hucre').forEach(x => x.classList.toggle('satir', Number(x.dataset.sat) === s));
      },
      sutunSec(cIdx) {
        grid.querySelectorAll('.tk-hucre').forEach(x => x.classList.toggle('sutun', Number(x.dataset.sut) === cIdx));
        grid.querySelectorAll('.tk-gun-bas').forEach((x, i) => x.classList.toggle('sutun', i === cIdx));
      },
      temizleVurgu() {
        grid.querySelectorAll('.tk-hucre, .tk-gun-bas').forEach(x => x.classList.remove('satir', 'sutun', 'secili', 'is-start', 'hedef', 'is-selected', 'ipucu-halka', 'dogru', 'is-correct', 'yanlis'));
      }
    };
  }

  /* =====================================================================
     1. GÜNLER VE HAFTA (id: 'gunler')
     ===================================================================== */
  function gunlerModulu(g) {
    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Bir hafta tam **7 gündür**! Pazartesi, Salı, Çarşamba, Perşembe, Cuma, Cumartesi ve Pazar. Altın renkli **Cumartesi ve Pazar** hafta sonudur! Vagonlara dokunup günleri incele.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          const tren = el('div', 'tk-tren-serit');
          const rozet = el('span', 'dz-rozet dz-rozet-altin', 'Bir vagona dokunup kaçıncı gün olduğunu gör!');

          const loko = el('span', 'tk-loko', c.trenLokomotif());
          tren.append(loko);
          const vagonlar = GUNLER.map((ad, i) => {
            const sonu = i >= 5;
            const b = el('button', 'tk-vagon-btn', c.trenVagon(ad, sonu ? 'altin' : 'turkuaz', false));
            b.type = 'button';
            b.setAttribute('aria-label', (i + 1) + '. gün: ' + ad);
            b.addEventListener('click', () => {
              vagonlar.forEach((x, j) => {
                x.innerHTML = c.trenVagon(GUNLER[j], j >= 5 ? 'altin' : 'turkuaz', j === i);
              });
              rozet.className = 'dz-rozet ' + (sonu ? 'dz-rozet-altin' : 'dz-rozet-turkuaz');
              rozet.textContent = (i + 1) + '. gün: ' + ad + (sonu ? ' · Hafta sonu!' : ' · Hafta içi okul günü');
              cue('tap', { gain: 0.45 });
            });
            tren.append(b);
            return b;
          });
          wrap.append(tren, rozet);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Bugünden bir önceki gün **dün**, bir sonraki gün **yarındır**! Düğmeye dokunup bugünü değiştir, dün ve yarın nasıl değişiyor gör!',
        ciz(icerik, ctx) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          const uclu = el('div', 'tk-yaprak-uclu');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz');
          let bugunIdx = 2; // Çarşamba

          const cizYapraklar = () => {
            const dunIdx = (bugunIdx + 6) % 7;
            const yarinIdx = (bugunIdx + 1) % 7;
            uclu.innerHTML =
              '<div class="tk-yaprak-kutu"><span class="tk-yaprak-etiket">Dün</span>' + c.takvimYaprak(GUNLER[dunIdx], 'DÜN', '1 gün önce') + '</div>' +
              '<div class="tk-yaprak-kutu vurgu"><span class="tk-yaprak-etiket bugun">Bugün</span>' + c.takvimYaprak(GUNLER[bugunIdx], 'BUGÜN', 'Şimdi') + '</div>' +
              '<div class="tk-yaprak-kutu"><span class="tk-yaprak-etiket">Yarın</span>' + c.takvimYaprak(GUNLER[yarinIdx], 'YARIN', '1 gün sonra') + '</div>';
            rozet.textContent = 'Bugün ' + GUNLER[bugunIdx] + ' → Dün ' + GUNLER[dunIdx] + ', Yarın ' + GUNLER[yarinIdx] + '!';
          };
          cizYapraklar();

          const btn = ctx.kabuk.buton('Günü değiştir', {
            tur: 'birincil', ikon: 'ileri', sinif: 'dz-mini-btn',
            onClick: () => { bugunIdx = (bugunIdx + 1) % 7; cue('star', { gain: 0.45 }); cizYapraklar(); }
          });
          wrap.append(uclu, rozet, btn);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: g >= 3
          ? '**Cuma**, Müslümanların haftalık bayramıdır; cuma namazı öğle vaktinde camide kılınır! Bir de pratik kural: haftayı güne çevirmek için **7 ile çarparız**. **3 hafta**, **3 çarpı 7 eşittir 21 gündür**!'
          : '**Cuma**, Müslümanların haftalık bayramıdır! Cuma namazı **öğle vaktinde** camide hep birlikte kılınır.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          const ust = el('div', 'tk-sahne-satir',
            '<div class="tk-cami-kutu">' + c.cami() + '</div>' +
            '<div class="tk-yaprak-tek">' + c.takvimYaprak('Cuma', 'BAYRAM', 'Öğle namazı') + '</div>');
          wrap.append(ust);
          if (g >= 3) {
            wrap.append(el('div', 'tk-carpim-serit',
              '<span class="tk-hafta-hap">1. hafta: 7 gün</span><b>+</b>' +
              '<span class="tk-hafta-hap">2. hafta: 7 gün</span><b>+</b>' +
              '<span class="tk-hafta-hap">3. hafta: 7 gün</span><b>=</b>' +
              '<span class="dz-rozet dz-rozet-yesil">3 × 7 = 21 gün!</span>'));
          } else {
            wrap.append(el('span', 'dz-rozet dz-rozet-yesil', 'Cuma: Müslümanların haftalık bayramı!'));
          }
          icerik.append(wrap);
        }
      }
    ];

    const ornekListe = [
      {
        ad: 'Okul Günleri ve Hafta Sonu',
        svg: svg(c => c.trenLokomotif()),
        sahne: { tema: 'atolye' },
        metin: 'Hafta içi **5 okul günü** vardır: Pazartesi, Salı, Çarşamba, Perşembe ve Cuma. **Cumartesi ve Pazar** ise **2 gün hafta sonudur**. Toplam **5 artı 2 eşittir 7 gün**!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          const blok = el('div', 'tk-iki-grup',
            '<div class="tk-grup-kart"><small>5 Okul Günü (Hafta İçi)</small><div class="tk-mini-vagonlar">' +
            GUNLER.slice(0, 5).map(d => '<span class="tk-mini-v">' + c.trenVagon(d, 'turkuaz') + '</span>').join('') +
            '</div></div>' +
            '<div class="tk-grup-kart altin"><small>2 Gün (Hafta Sonu)</small><div class="tk-mini-vagonlar">' +
            GUNLER.slice(5).map(d => '<span class="tk-mini-v">' + c.trenVagon(d, 'altin', true) + '</span>').join('') +
            '</div></div>');
          wrap.append(blok, el('span', 'dz-rozet dz-rozet-turkuaz', '5 okul günü + 2 hafta sonu = 7 gün!'));
          icerik.append(wrap);
        }
      },
      {
        ad: 'Dün – Bugün – Yarın',
        svg: svg(c => c.takvimYaprak('Çarşamba', 'BUGÜN')),
        sahne: { tema: 'atolye' },
        metin: 'Bugün **Çarşamba** ise bir gün öncesi olan **dün Salı**, bir gün sonrası olan **yarın Perşembedir**!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          wrap.innerHTML = '<div class="tk-yaprak-uclu">' +
            '<div class="tk-yaprak-kutu"><span class="tk-yaprak-etiket">Dün</span>' + c.takvimYaprak('Salı', 'DÜN', 'Önceki gün') + '</div>' +
            '<div class="tk-yaprak-kutu vurgu"><span class="tk-yaprak-etiket bugun">Bugün</span>' + c.takvimYaprak('Çarşamba', 'BUGÜN', 'Şimdi') + '</div>' +
            '<div class="tk-yaprak-kutu"><span class="tk-yaprak-etiket">Yarın</span>' + c.takvimYaprak('Perşembe', 'YARIN', 'Sonraki gün') + '</div>' +
            '</div><span class="dz-rozet dz-rozet-altin">Salı ← Çarşamba → Perşembe</span>';
          icerik.append(wrap);
        }
      },
      g >= 3 ? {
        ad: 'Cuma Bayramı ve 3 Hafta = 21 Gün',
        svg: svg(c => c.cami()),
        sahne: { tema: 'atolye' },
        metin: 'Her Cuma camide öğle vaktinde cuma namazı kılınır! **3 hafta** içinde **3 çarpı 7 eşittir 21 gün** geçer.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          wrap.innerHTML = '<div class="tk-sahne-satir">' +
            '<div class="tk-cami-kutu kucuk">' + c.cami() + '</div>' +
            '<div class="tk-bilgi-kart"><strong>Haftayı Güne Çevirme</strong><p>1 hafta = 7 gün<br>2 hafta = 2 × 7 = 14 gün<br>3 hafta = 3 × 7 = 21 gün</p></div>' +
            '</div><span class="dz-rozet dz-rozet-yesil">Hafta sayısını 7 ile çarparız!</span>';
          icerik.append(wrap);
        }
      } : {
        ad: 'Cuma Günü ve Bayram Sevinci',
        svg: svg(c => c.cami()),
        sahne: { tema: 'atolye' },
        metin: 'Cuma günü temiz giyinir, birbirimize hayırlı cumalar dileriz! Cuma namazı **öğle vaktinde** camide kılınır.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-satir');
          wrap.innerHTML = '<div class="tk-cami-kutu">' + c.cami() + '</div>' +
            '<div class="tk-bilgi-kart"><strong>Cuma Günü</strong><p>Müslümanların haftalık bayramıdır. Cuma namazı öğle vaktinde camide kılınır.</p></div>';
          icerik.append(wrap);
        }
      }
    ];

    const rehberli = [
      {
        metin: 'Birlikte deneyelim! Aşağıdakilerden hangisi **hafta sonu** günüdür?',
        sahne: { tema: 'atolye' },
        secenekler: ['Cumartesi', 'Salı', 'Perşembe'],
        ipucu: 'Altın renkli vagonlara bak! **Cumartesi ve Pazar** hafta sonu günleridir.',
        ovgu: 'Harika! Cumartesi bir hafta sonu günüdür!',
        ciz(icerik) {
          const c = C();
          const tren = el('div', 'tk-tren-serit');
          tren.append(el('span', 'tk-loko', c.trenLokomotif()));
          const sonuEl = [];
          GUNLER.forEach((ad, i) => {
            const v = el('span', 'tk-vagon-statik', c.trenVagon(ad, i >= 5 ? 'altin' : 'krem'));
            if (i >= 5) sonuEl.push(v);
            tren.append(v);
          });
          icerik.append(tren);
          return { ipucuGoster() { sonuEl.forEach(x => x.classList.add('gk-parla-hedef')); } };
        }
      },
      {
        metin: 'Bugün **Perşembe** ise **yarın** hangi gündür?',
        sahne: { tema: 'atolye' },
        secenekler: ['Cuma', 'Çarşamba', 'Cumartesi'],
        ipucu: 'Gün Treni’nde **Perşembe** vagonunun hemen sonrasına bak! Yarın, bir sonraki gün olan **Cumadır**.',
        ovgu: 'Aferin! Bugün Perşembe ise yarın Cumadır!',
        ciz(icerik) {
          const c = C();
          const tren = el('div', 'tk-tren-serit');
          tren.append(el('span', 'tk-loko', c.trenLokomotif()));
          let cumaEl = null;
          ['Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'].forEach((ad) => {
            const v = el('span', 'tk-vagon-statik', c.trenVagon(ad, ad === 'Perşembe' ? 'turkuaz' : 'krem', ad === 'Perşembe'));
            if (ad === 'Cuma') cumaEl = v;
            tren.append(v);
          });
          icerik.append(tren);
          return {
            ipucuGoster() {
              if (cumaEl) {
                cumaEl.innerHTML = c.trenVagon('Cuma', 'altin', true);
                cumaEl.classList.add('gk-parla-hedef');
              }
            }
          };
        }
      },
      {
        metin: 'Gün Treni’nde bir vagon eksik! **Pazartesi, Salı, boş vagon, Perşembe.** Boş vagona hangi gün gelmeli? Dokun!',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: 'Salı’dan sonra, Perşembe’den önce hangi gün gelir? **Çarşamba** vagonuna dokun!',
        ovgu: 'Süper! Pazartesi, Salı, Çarşamba, Perşembe! Tren tamamlandı!',
        kur(alan, icerik, ctx) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          const tren = el('div', 'tk-tren-serit');
          tren.append(el('span', 'tk-loko', c.trenLokomotif()));
          tren.append(el('span', 'tk-vagon-statik', c.trenVagon('Pazartesi', 'turkuaz')));
          tren.append(el('span', 'tk-vagon-statik', c.trenVagon('Salı', 'turkuaz')));
          const bos = el('span', 'tk-vagon-statik', c.trenVagon('?', 'bos'));
          tren.append(bos);
          tren.append(el('span', 'tk-vagon-statik', c.trenVagon('Perşembe', 'turkuaz')));
          wrap.append(tren);
          icerik.append(wrap);

          let bitti = false;
          const satir = el('div', 'dz-kontrol-satir');
          ['Çarşamba', 'Cuma', 'Pazar'].forEach(gun => {
            const b = el('button', 'gk-btn gk-btn-ikincil tk-vagon-sec', c.trenVagon(gun, 'krem'));
            b.type = 'button';
            b.setAttribute('aria-label', gun);
            b.addEventListener('click', () => {
              if (bitti) return;
              if (gun === 'Çarşamba') {
                bitti = true;
                bos.classList.remove('gk-parla-hedef');
                bos.innerHTML = c.trenVagon('Çarşamba', 'altin', true);
                cue('star', { gain: 0.5 });
                ctx.dogruYap('Süper! Pazartesi, Salı, Çarşamba, Perşembe! Tren tamamlandı!');
              } else {
                bos.classList.add('gk-parla-hedef');
                ctx.ipucuVer('Tekrar sayalım: Pazartesi, Salı, sonra **Çarşamba** gelir! Çarşamba vagonuna dokun.');
              }
            });
            satir.append(b);
          });
          alan.append(satir);
        }
      }
    ];

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['hafta-gun', 'gun-sira', 'hafta-sonu', 'dun-yarin', 'cuma', 'hafta-gune'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  /* =====================================================================
     2. AYLAR, YIL VE TAKİYÜDDİN (id: 'aylar')
     ===================================================================== */
  function aylarModulu(g) {
    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Bir yıl tam **12 aydır**! Yılın ilk ayı **Ocak**, son ayı **Aralıktır**. Bir ay **4 haftadan biraz fazladır**. Aylara dokunup sıralarını gör!',
        ciz(icerik) {
          const wrap = el('div', 'tk-sahne-kolon');
          const pano = el('div', 'tk-ay-tablo');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz', '1 yıl = 12 ay · Bir aya dokunup sırasını gör!');

          const dugmeler = AYLAR.map((ad, i) => {
            const ozel = i === 0 || i === 11;
            const b = el('button', 'tk-ay-kart' + (ozel ? ' altin' : ''), '<small>' + (i + 1) + '.</small><b>' + ad + '</b>');
            b.type = 'button';
            b.addEventListener('click', () => {
              dugmeler.forEach(x => x.classList.remove('secili'));
              b.classList.add('secili');
              const not = i === 0 ? ' · Yılın ilk ayı!' : i === 11 ? ' · Yılın son ayı!' : ' · 4 haftadan biraz fazla!';
              rozet.className = 'dz-rozet ' + (ozel ? 'dz-rozet-altin' : 'dz-rozet-turkuaz');
              rozet.textContent = (i + 1) + '. ay: ' + ad + not;
              cue('tap', { gain: 0.45 });
            });
            pano.append(b);
            return b;
          });
          wrap.append(pano, rozet);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'gece' },
        duygu: 'gosteren',
        metin: '**Takiyüddin**, İstanbul’da gökyüzünü incelemek için **rasathane (gözlemevi)** kuran Osmanlı bilginidir! Rasathaneye dokun, yıldızlar parlasın!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          const b = el('button', 'tk-rasathane-btn', c.rasathane());
          b.type = 'button';
          b.setAttribute('aria-label', 'Takiyüddin’in İstanbul Rasathanesi');
          const rozet = el('span', 'dz-rozet dz-rozet-altin', 'Rasathaneye dokunup gökyüzünü izle!');
          b.addEventListener('click', () => {
            b.classList.toggle('parlak');
            rozet.textContent = 'Takiyüddin · İstanbul Rasathanesi (Gözlemevi)';
            cue('star', { gain: 0.5 });
          });
          wrap.append(b, rozet);
          icerik.append(wrap);
        }
      },
      g >= 3 ? {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: g === 4
          ? 'Aylar **30 ya da 31** gün çeker; **Şubat 28**, bazı yıllar **29** gün çeker! Bir yıl **365 gündür**, Şubat 29 çekince **366 gün** olur. Bir yıl yaklaşık **52 haftadır**!'
          : 'Aylar **30 ya da 31** gün çeker; **Şubat 28**, bazı yıllar **29** gün çeker! Bir yıl **365 gündür**; Şubatın 29 gün çektiği yıl **366 gündür**!',
        ciz(icerik, ctx) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          const satir = el('div', 'tk-sahne-satir');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz');
          let artik = false;

          const cizDurum = () => {
            satir.innerHTML =
              '<div class="tk-yaprak-tek">' + c.takvimYaprak(artik ? '29' : '28', 'ŞUBAT', artik ? 'Artık yıl' : 'Normal yıl') + '</div>' +
              '<div class="tk-bilgi-kart"><strong>' + (artik ? '1 Yıl = 366 Gün' : '1 Yıl = 365 Gün') + '</strong>' +
              '<p>Diğer aylar 30 veya 31 gün çeker.' + (g === 4 ? '<br><b>1 yıl ≈ 52 haftadır!</b>' : '') + '</p></div>';
            rozet.className = 'dz-rozet ' + (artik ? 'dz-rozet-altin' : 'dz-rozet-turkuaz');
            rozet.textContent = artik ? 'Şubat 29 gün → 1 yıl 366 gün!' : 'Şubat 28 gün → 1 yıl 365 gün!';
          };
          cizDurum();

          const btn = ctx.kabuk.buton('Artık yılı gör (Şubat 29)', {
            tur: 'ikincil', ikon: 'tekrar', sinif: 'dz-mini-btn',
            onClick: () => {
              artik = !artik;
              btn.querySelector('.gk-btn-yazi').textContent = artik ? 'Normal yılı gör (Şubat 28)' : 'Artık yılı gör (Şubat 29)';
              cue('star', { gain: 0.45 });
              cizDurum();
            }
          });
          wrap.append(satir, rozet, btn);
          icerik.append(wrap);
        }
      } : {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Bir ay **4 haftadan biraz fazladır**! Takvimde 4 tam hafta satırı ve altında fazladan birkaç gün bulunur.',
        ciz(icerik) {
          const wrap = el('div', 'tk-sahne-kolon');
          const t = miniTakvim({ baslik: 'Nisan', gunSayisi: 30, baslangic: 0, secili: [29, 30] });
          wrap.append(t.kart, el('span', 'dz-rozet dz-rozet-yesil', '4 tam hafta (28 gün) + 2 gün = 4 haftadan biraz fazla!'));
          icerik.append(wrap);
        }
      }
    ];

    const ornekListe = [
      {
        ad: 'Yılın İlk ve Son Ayı',
        svg: svg(c => c.takvimYaprak('1', 'OCAK')),
        sahne: { tema: 'atolye' },
        metin: 'Bir yıl **Ocak** ayı ile başlar, tam **12 ay** sürer ve **Aralık** ayı ile biter!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          wrap.innerHTML = '<div class="tk-sahne-satir">' +
            '<div class="tk-yaprak-tek">' + c.takvimYaprak('1. Ay', 'OCAK', 'İlk ay') + '</div>' +
            '<span class="dz-rozet dz-rozet-turkuaz">12 Ay Boyunca →</span>' +
            '<div class="tk-yaprak-tek">' + c.takvimYaprak('12. Ay', 'ARALIK', 'Son ay') + '</div>' +
            '</div><span class="dz-rozet dz-rozet-altin">İlk ay: Ocak · Son ay: Aralık</span>';
          icerik.append(wrap);
        }
      },
      g >= 3 ? {
        ad: 'Şubat Sürprizi (28 / 29 Gün)',
        svg: svg(c => c.takvimYaprak('28', 'ŞUBAT')),
        sahne: { tema: 'atolye' },
        metin: g === 4
          ? 'Şubat en kısa aydır: genelde **28**, bazı yıllar **29 gün** çeker! Normal yıl **365**, artık yıl **366 gündür**. Bir yıl yaklaşık **52 haftadır**!'
          : 'Şubat en kısa aydır: genelde **28 gün**, dört yılda bir **29 gün** çeker! Bu yüzden bir yıl **365**, bazı yıllar **366 gündür**.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          wrap.innerHTML = '<div class="tk-sahne-satir">' +
            '<div class="tk-yaprak-tek">' + c.takvimYaprak('28', 'ŞUBAT', '365 gün') + '</div>' +
            '<div class="tk-yaprak-tek">' + c.takvimYaprak('29', 'ŞUBAT', '366 gün') + '</div>' +
            '</div><span class="dz-rozet dz-rozet-turkuaz">' + (g === 4 ? '365 / 366 gün · Yaklaşık 52 hafta!' : 'Normal yıl: 365 gün · Artık yıl: 366 gün!') + '</span>';
          icerik.append(wrap);
        }
      } : {
        ad: 'Bir Ayda 4 Haftadan Biraz Fazla',
        svg: svg(c => c.takvimYaprak('30', 'NİSAN')),
        sahne: { tema: 'atolye' },
        metin: 'Bir haftada 7 gün vardır. 4 hafta tam **28 gün** eder; aylar çoğunlukla 30 ya da 31 gün olduğu için **bir ay 4 haftadan biraz fazladır**!',
        ciz(icerik) {
          const wrap = el('div', 'tk-sahne-kolon');
          wrap.innerHTML = '<div class="tk-carpim-serit">' +
            '<span class="tk-hafta-hap">1. Hafta</span>' +
            '<span class="tk-hafta-hap">2. Hafta</span>' +
            '<span class="tk-hafta-hap">3. Hafta</span>' +
            '<span class="tk-hafta-hap">4. Hafta</span>' +
            '<span class="dz-rozet dz-rozet-altin">+ birkaç gün</span>' +
            '</div><span class="dz-rozet dz-rozet-yesil">Bir ay 4 haftadan biraz fazladır!</span>';
          icerik.append(wrap);
        }
      },
      {
        ad: 'Takiyüddin ve İstanbul Rasathanesi',
        svg: svg(c => c.rasathane()),
        sahne: { tema: 'gece' },
        metin: 'Osmanlı bilgini **Takiyüddin**, İstanbul’da büyük bir **rasathane (gözlemevi)** kurdu! Yıldızları ve Güneş’i gözlemleyip takvim ve saat hesapları yaptı.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-satir');
          wrap.innerHTML = '<div class="tk-rasathane-kutu">' + c.rasathane() + '</div>' +
            '<div class="tk-bilgi-kart gece"><strong>Takiyüddin</strong><p>İstanbul’da gökyüzünü incelemek için rasathane (gözlemevi) kuran ünlü Osmanlı bilginidir.</p></div>';
          icerik.append(wrap);
        }
      }
    ];

    const rehberli = [
      {
        metin: 'Birlikte deneyelim! Yılın **son ayı** hangisidir?',
        sahne: { tema: 'atolye' },
        secenekler: ['Aralık', 'Ocak', 'Kasım'],
        ipucu: '12 aylık şeridin en sonuna bak! **12. ay olan Aralık** yılın son ayıdır.',
        ovgu: 'Harika! Yılın son ayı Aralıktır!',
        ciz(icerik) {
          const pano = el('div', 'tk-ay-tablo');
          let aralikEl = null;
          AYLAR.forEach((ad, i) => {
            const k = el('span', 'tk-ay-kart' + (i === 0 ? ' altin' : ''), '<small>' + (i + 1) + '.</small><b>' + ad + '</b>');
            if (i === 11) aralikEl = k;
            pano.append(k);
          });
          icerik.append(pano);
          return {
            ipucuGoster() {
              aralikEl?.classList.add('altin', 'gk-parla-hedef');
            }
          };
        }
      },
      {
        metin: 'İstanbul’da gökyüzünü incelemek için **rasathane** kuran Osmanlı bilgini kimdir?',
        sahne: { tema: 'gece' },
        secenekler: ['Takiyüddin', 'Pîrî Reis', 'Mimar Sinan'],
        ipucu: 'Pîrî Reis deniz haritası çizdi. İstanbul’da gökyüzü için rasathane kuran bilgin **Takiyüddindir**!',
        ovgu: 'Aferin! İstanbul’da rasathane kuran Osmanlı bilgini Takiyüddindir!',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'tk-rasathane-kutu', c.rasathane());
          icerik.append(kutu);
          return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: g >= 3
          ? 'Ay Treni’nde bir vagon eksik! **Ocak, Şubat, boş vagon, Nisan.** Boş vagona hangi ay gelmeli? Dokun!'
          : 'Ay Treni’nde bir vagon eksik! **Ocak, Şubat, boş vagon, Nisan.** Eksik ay vagonuna dokun!',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: 'Ayları sırayla sayalım: Ocak, Şubat, **Mart**, Nisan! Mart vagonuna dokun.',
        ovgu: 'Süper! Ocak, Şubat, Mart, Nisan! Ay Treni yola çıkmaya hazır!',
        kur(alan, icerik, ctx) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          const tren = el('div', 'tk-tren-serit');
          tren.append(el('span', 'tk-loko', c.trenLokomotif()));
          tren.append(el('span', 'tk-vagon-statik', c.trenVagon('Ocak', 'altin')));
          tren.append(el('span', 'tk-vagon-statik', c.trenVagon('Şubat', 'turkuaz')));
          const bos = el('span', 'tk-vagon-statik', c.trenVagon('?', 'bos'));
          tren.append(bos);
          tren.append(el('span', 'tk-vagon-statik', c.trenVagon('Nisan', 'turkuaz')));
          wrap.append(tren);
          if (g >= 3) {
            wrap.append(el('span', 'dz-rozet dz-rozet-altin', 'Hatırlatma: Şubat 28 veya 29 gün çeker; 1 yıl 365 ya da 366 gündür!'));
          }
          icerik.append(wrap);

          let bitti = false;
          const satir = el('div', 'dz-kontrol-satir');
          ['Mart', 'Mayıs', 'Haziran'].forEach(ay => {
            const b = el('button', 'gk-btn gk-btn-ikincil tk-vagon-sec', c.trenVagon(ay, 'krem'));
            b.type = 'button';
            b.setAttribute('aria-label', ay);
            b.addEventListener('click', () => {
              if (bitti) return;
              if (ay === 'Mart') {
                bitti = true;
                bos.classList.remove('gk-parla-hedef');
                bos.innerHTML = c.trenVagon('Mart', 'altin', true);
                cue('star', { gain: 0.5 });
                ctx.dogruYap('Süper! Ocak, Şubat, Mart, Nisan! Ay Treni yola çıkmaya hazır!');
              } else {
                bos.classList.add('gk-parla-hedef');
                ctx.ipucuVer('Şubat’tan hemen sonra **Mart** ayı gelir! Mart vagonuna dokun.');
              }
            });
            satir.append(b);
          });
          alan.append(satir);
        }
      }
    ];

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['yil-ay', 'ay-sira', 'ay-ilk-son', 'ay-hafta', 'takiyuddin', 'ay-gun', 'yil-gun', 'yil-hafta'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  /* =====================================================================
     3. TAKVİM OKUMA VE TARİH YAZMA (id: 'sayfa')
     ===================================================================== */
  function sayfaModulu() {
    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Takvim sayfasına bakalım! Her **satır** tam **1 haftadır**. Bir **sütunda** ise haftanın **hep aynı günü** vardır! Düğmelere dokunup satırı ve sütunu gör.',
        ciz(icerik, ctx) {
          const wrap = el('div', 'tk-sahne-kolon');
          const t = miniTakvim({ baslik: 'Kasım', gunSayisi: 30, baslangic: 5, satirVurgu: 1 });
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz', 'İşaretli satır = 1 tam hafta (7 gün)!');
          const butonlar = el('div', 'dz-kontrol-satir');
          butonlar.append(
            ctx.kabuk.buton('Bir satırı göster', {
              tur: 'birincil', ikon: 'ileri', sinif: 'dz-mini-btn',
              onClick: () => {
                t.temizleVurgu();
                t.satirSec(1);
                rozet.className = 'dz-rozet dz-rozet-turkuaz';
                rozet.textContent = 'Her satır 1 haftadır (Pzt’den Pazar’a 7 gün)!';
                cue('tap', { gain: 0.45 });
              }
            }),
            ctx.kabuk.buton('Bir sütunu göster', {
              tur: 'ikincil', ikon: 'kesfet', sinif: 'dz-mini-btn',
              onClick: () => {
                t.temizleVurgu();
                t.sutunSec(2);
                rozet.className = 'dz-rozet dz-rozet-altin';
                rozet.textContent = 'Bu sütundaki bütün günler Çarşambadır!';
                cue('tap', { gain: 0.45 });
              }
            })
          );
          wrap.append(t.kart, rozet, butonlar);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Takvimde bir günün **tam altındaki** kutu tam **7 gün sonrasıdır** ve haftanın yine **aynı günüdür**! Örneğin **5 Kasım Çarşamba**, 7 gün sonra yine **12 Kasım Çarşamba** olur!',
        ciz(icerik, ctx) {
          const wrap = el('div', 'tk-sahne-kolon');
          const t = miniTakvim({ baslik: 'Kasım', gunSayisi: 30, baslangic: 5 });
          const ciftler = [
            [5, 12, 'Çarşamba'],
            [8, 15, 'Cumartesi'],
            [11, 18, 'Salı']
          ];
          let idx = 0;
          const rozet = el('span', 'dz-rozet dz-rozet-yesil');
          const goster = () => {
            const [a, b, gunAd] = ciftler[idx];
            t.temizleVurgu();
            t.hucreler.get(a)?.classList.add('secili');
            t.hucreler.get(b)?.classList.add('hedef');
            rozet.textContent = a + ' Kasım ' + gunAd + ' + 7 gün = ' + b + ' Kasım ' + gunAd + ' (tam altında!)';
          };
          goster();
          const btn = ctx.kabuk.buton('Başka gün dene', {
            tur: 'ikincil', ikon: 'tekrar', sinif: 'dz-mini-btn',
            onClick: () => { idx = (idx + 1) % ciftler.length; cue('star', { gain: 0.45 }); goster(); }
          });
          wrap.append(t.kart, rozet, btn);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Tarihi her zaman **gün, ay, yıl** sırasıyla yazarız: **29.11.2026**! Kutulara dokun, her sayının neyi gösterdiğini incele.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          const satir = el('div', 'tk-sahne-satir');
          const kutular = el('div', 'tk-tarih-kutular');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz', 'Sıra: Gün . Ay . Yıl');
          const parcalar = [
            { val: '29', ad: 'Gün', cls: 'mercan', acik: '29 → Ayın 29. günü!' },
            { val: '11', ad: 'Ay', cls: 'turkuaz', acik: '11 → Yılın 11. ayı (Kasım)!' },
            { val: '2026', ad: 'Yıl', cls: 'altin', acik: '2026 → İçinde bulunduğumuz yıl!' }
          ];
          parcalar.forEach((p, i) => {
            if (i > 0) kutular.append(el('b', 'tk-nokta', '.'));
            const b = el('button', 'tk-tarih-kutu ' + p.cls, '<strong>' + p.val + '</strong><small>' + p.ad + '</small>');
            b.type = 'button';
            b.addEventListener('click', () => {
              kutular.querySelectorAll('.tk-tarih-kutu').forEach(x => x.classList.remove('gk-parla-hedef'));
              b.classList.add('gk-parla-hedef');
              rozet.textContent = p.acik;
              cue('tap', { gain: 0.45 });
            });
            kutular.append(b);
          });
          satir.append(el('div', 'tk-yaprak-tek', c.takvimYaprak('29', 'KASIM', '2026')), kutular);
          wrap.append(satir, rozet);
          icerik.append(wrap);
        }
      }
    ];

    const ornekListe = [
      {
        ad: 'Satır = Hafta, Sütun = Aynı Gün',
        svg: svg(c => c.takvimYaprak('7', 'HAFTA')),
        sahne: { tema: 'atolye' },
        metin: 'Turkuaz **satır** tam bir haftayı, altın **sütun** ise o aydaki bütün **Cuma** günlerini gösterir!',
        ciz(icerik) {
          const wrap = el('div', 'tk-sahne-kolon');
          const t = miniTakvim({ baslik: 'Mayıs 2026', gunSayisi: 31, baslangic: 4, satirVurgu: 1, sutunVurgu: 4 });
          wrap.append(t.kart, el('span', 'dz-rozet dz-rozet-turkuaz', 'Satır: 1 hafta (7 gün) · Sütun: Hep Cuma!'));
          icerik.append(wrap);
        }
      },
      {
        ad: '7 Gün Sonra Yine Aynı Gün',
        svg: svg(c => c.takvimYaprak('11', 'MAYIS', 'Pazartesi')),
        sahne: { tema: 'atolye' },
        metin: '**4 Mayıs Pazartesi** gününden **7 gün sonrası**, tam altındaki **11 Mayıs Pazartesidir**!',
        ciz(icerik) {
          const wrap = el('div', 'tk-sahne-kolon');
          const t = miniTakvim({ baslik: 'Mayıs 2026', gunSayisi: 31, baslangic: 4, secili: [4], hedef: 11 });
          wrap.append(t.kart, el('span', 'dz-rozet dz-rozet-yesil', '4 Mayıs Pazartesi + 7 gün = 11 Mayıs Pazartesi!'));
          icerik.append(wrap);
        }
      },
      {
        ad: 'Tarih Okuma: 23.04.2026',
        svg: svg(c => c.takvimYaprak('23', 'NİSAN', '2026')),
        sahne: { tema: 'atolye' },
        metin: '**23.04.2026** tarihi nasıl okunur? **23** gün, **04** yılın 4. ayı yani **Nisan**, **2026** ise yıldır: **23 Nisan 2026 Çocuk Bayramı**!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          wrap.innerHTML = '<div class="tk-sahne-satir">' +
            '<div class="tk-yaprak-tek">' + c.takvimYaprak('23', 'NİSAN', '2026') + '</div>' +
            '<div class="tk-tarih-kutular">' +
            '<span class="tk-tarih-kutu mercan"><strong>23</strong><small>Gün</small></span><b class="tk-nokta">.</b>' +
            '<span class="tk-tarih-kutu turkuaz"><strong>04</strong><small>Ay (Nisan)</small></span><b class="tk-nokta">.</b>' +
            '<span class="tk-tarih-kutu altin"><strong>2026</strong><small>Yıl</small></span>' +
            '</div></div><span class="dz-rozet dz-rozet-altin">23 Nisan 2026 · Gün . Ay . Yıl</span>';
          icerik.append(wrap);
        }
      }
    ];

    const rehberli = [
      {
        metin: 'Takvimde **10** işaretli! İleri doğru sayarak **3 gün sonrasına** dokun!',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: '10’dan ileri doğru 3 gün sayalım: 11, 12 ve **13**! Altın halkalı 13 kutusuna dokun.',
        ovgu: 'Harika! 10’dan 3 gün sonrası 13’tür!',
        kur(alan, icerik, ctx) {
          let bitti = false;
          const wrap = el('div', 'tk-sahne-kolon');
          const t = miniTakvim({
            baslik: 'Mayıs 2026', gunSayisi: 31, baslangic: 4, secili: [10], tiklanir: true,
            onSec(d, cell) {
              if (bitti) return;
              if (d === 13) {
                bitti = true;
                cell.classList.add('dogru');
                cue('star', { gain: 0.5 });
                ctx.dogruYap('Harika! 10’dan 3 gün sonrası 13’tür!');
              } else {
                [11, 12, 13].forEach(n => t.hucreler.get(n)?.classList.add('ipucu-halka'));
                t.hucreler.get(13)?.classList.add('gk-parla-hedef');
                ctx.ipucuVer('10’dan ileri 3 adım sayalım: 11, 12, **13**! Parlayan 13 kutusuna dokun.');
              }
            }
          });
          wrap.append(t.kart, el('span', 'dz-rozet dz-rozet-altin', '10 + 3 gün = ? Takvimde doğru güne dokun!'));
          icerik.append(wrap);
        }
      },
      {
        metin: 'Takvimde **6** işaretli! **7 gün sonrası** hangi kutudur? Hemen altına bak ve dokun!',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: 'Bir günden 7 gün sonrası takvimde **tam altındaki** kutudur! 6’nın tam altındaki **13** kutusuna dokun.',
        ovgu: 'Süper! 6’nın tam altındaki 13, tam 7 gün sonrasıdır ve haftanın yine aynı günüdür!',
        kur(alan, icerik, ctx) {
          let bitti = false;
          const wrap = el('div', 'tk-sahne-kolon');
          const t = miniTakvim({
            baslik: 'Mayıs 2026', gunSayisi: 31, baslangic: 4, secili: [6], tiklanir: true,
            onSec(d, cell) {
              if (bitti) return;
              if (d === 13) {
                bitti = true;
                cell.classList.add('dogru');
                cue('star', { gain: 0.5 });
                ctx.dogruYap('Süper! 6’nın tam altındaki 13, tam 7 gün sonrasıdır ve haftanın yine aynı günüdür!');
              } else {
                t.hucreler.get(13)?.classList.add('hedef', 'gk-parla-hedef');
                ctx.ipucuVer('Takvimde 7 gün sonrası tam bir satır aşağıdadır! 6’nın tam altındaki **13** kutusuna dokun.');
              }
            }
          });
          wrap.append(t.kart, el('span', 'dz-rozet dz-rozet-turkuaz', '6’dan tam 7 gün sonrası hangi kutu?'));
          icerik.append(wrap);
        }
      },
      {
        metin: '**29 Kasım 2026** tarihi **gün, ay, yıl** sırasıyla nasıl yazılır?',
        sahne: { tema: 'atolye' },
        secenekler: ['29.11.2026', '11.29.2026', '2026.29.11'],
        ipucu: 'Önce **gün (29)**, sonra **ay (11)**, en sonda **yıl (2026)** yazılır: **29.11.2026**!',
        ovgu: 'Aferin! 29 Kasım 2026, gün-ay-yıl sırasıyla 29.11.2026 olarak yazılır!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'tk-sahne-kolon');
          const serit = el('div', 'tk-tarih-kutular',
            '<span class="tk-tarih-kutu mercan"><strong>Gün</strong><small>29</small></span><b class="tk-nokta">.</b>' +
            '<span class="tk-tarih-kutu turkuaz"><strong>Ay</strong><small>Kasım = 11</small></span><b class="tk-nokta">.</b>' +
            '<span class="tk-tarih-kutu altin"><strong>Yıl</strong><small>2026</small></span>');
          wrap.append(el('div', 'tk-yaprak-tek', c.takvimYaprak('29', 'KASIM', '2026')), serit);
          icerik.append(wrap);
          return { ipucuGoster() { serit.classList.add('gk-parla-hedef'); } };
        }
      }
    ];

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['takvim-satir', 'yedi-gun', 'gun-say', 'tarih-yaz'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  function modul(adimId, g = 4) {
    if (adimId === 'gunler') return gunlerModulu(g);
    if (adimId === 'aylar') return aylarModulu(g);
    if (adimId === 'sayfa') return sayfaModulu(g);
    return null;
  }

  // tools/turkce_metinler.js için bütün seslendirilen Türkçe metinleri döndürür (DOM gerektirmez).
  function metinler() {
    const out = new Set();
    const ekle = m => { if (m) out.add(m); };
    for (const g of [2, 3, 4]) {
      for (const id of ['gunler', 'aylar', 'sayfa']) {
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
    // Özel rehberli görevlerdeki dinamik ipuçları
    ekle('Tekrar sayalım: Pazartesi, Salı, sonra **Çarşamba** gelir! Çarşamba vagonuna dokun.');
    ekle('Şubat’tan hemen sonra **Mart** ayı gelir! Mart vagonuna dokun.');
    ekle('10’dan ileri 3 adım sayalım: 11, 12, **13**! Parlayan 13 kutusuna dokun.');
    ekle('Takvimde 7 gün sonrası tam bir satır aşağıdadır! 6’nın tam altındaki **13** kutusuna dokun.');
    return [...out];
  }

  return { modul, metinler };
})();
if (typeof window !== 'undefined') window.takvimDersler = takvimDersler;
if (typeof globalThis !== 'undefined') globalThis.takvimDersler = takvimDersler;
