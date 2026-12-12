// Genel Kültür Koyu · Yönler ve Harita Adası: 5 mikro-bölümün 4 aşamalı pedagojik modülleri (window.denizDersler).
// Her mikro-bölüm motor.js üzerinden gkMotor.calistir(...) ile çalışır:
//   0 Keşfet      2–3 kısa, etkileşimli sahne
//   1 Örnekler    sınıfa uygun 3–4 günlük hayat / doğa / harita örneği (sıfır emoji)
//   2 Birlikte    2–3 cezasız rehberli görev (seçenekli + elle etkileşimli; yanlışta sahnede görsel ipucu parlar)
//   3 Pekiştirme  deniz.js içindeki oyunlar (#kz-oyun içinde 4 aşamalı şeritle kesintisiz bağlanır).
const denizDersler = (() => {
  const C = () => (typeof cizim !== 'undefined' ? cizim : (typeof window !== 'undefined' ? window.cizim : null));
  const S = () => (typeof gkSanat !== 'undefined' ? gkSanat : (typeof window !== 'undefined' ? window.gkSanat : null));
  const cue = (ad, o) => { try { if (typeof playCue === 'function') playCue(ad, o); } catch {} };
  const svg = fn => { const c = C(); return c ? fn(c) : ''; };
  const ikon = ad => { const s = S(); return s ? s.ikon(ad) : ''; };

  const YON = ['kuzey', 'kuzeydoğu', 'doğu', 'güneydoğu', 'güney', 'güneybatı', 'batı', 'kuzeybatı'];
  const KISA = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
  const dx = [0, 1, 1, 1, 0, -1, -1, -1];
  const dy = [-1, -1, 0, 1, 1, 1, 0, -1];
  const buyuk = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);

  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  // Küçük, temiz pusula gülü (isteğe bağlı harfler, tıklanabilir düğmeler ve dönen ibre)
  function miniGul({ harfler = [0, 2, 4, 6], ibre = false, baslangic = 0, vurgu = null, eller = false } = {}) {
    const kutu = el('div', 'dz-gul-kutu');
    const c = C();
    kutu.innerHTML = c ? c.gul() : '';
    // the rose's centre and radius in its drawing (the painted compass's dial sits below its ring)
    const M = c?.gulMerkez ? c.gulMerkez() : { cx: 50, cy: 50, r: 40 };
    const konum = (node, d, r = 42) => {
      const f = d % 2 ? 0.72 : 1, k = r / 40 * M.r;
      node.style.left = (M.cx + k * f * dx[d]) + '%';
      node.style.top = (M.cy + k * f * dy[d]) + '%';
    };
    const harfEls = {};
    for (const d of harfler) {
      const sp = el('span', 'dz-gul-harf' + (d % 2 ? ' ara' : '') + (d === 0 ? ' kuzey' : ''), KISA[d]);
      konum(sp, d, 43);
      if (vurgu === d) sp.classList.add('gk-parla-hedef');
      kutu.append(sp);
      harfEls[d] = sp;
    }
    let ibreEl = null, yon = baslangic, derece = baslangic * 45;
    if (ibre) {
      kutu.classList.add('ibreli');
      ibreEl = el('div', 'dz-gul-ibre', c?.temali?.() ? '<img class="ba-compass-needle-img" src="' + c.ibreResmi() + '" alt="" draggable="false">' :
        '<svg viewBox="-12 -50 24 100" aria-hidden="true">' +
        '<path d="M0-48L10 0H-10Z" fill="#E04F3E" stroke="#4A3222" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<path d="M0 46L10 0H-10Z" fill="#46636E" stroke="#4A3222" stroke-width="2.4" stroke-linejoin="round"/>' +
        '<circle r="5.5" fill="#F4B942" stroke="#4A3222" stroke-width="1.8"/></svg>');
      ibreEl.style.rotate = derece + 'deg';
      kutu.append(ibreEl);
    }
    const ayarla = d => {
      d = ((d % 8) + 8) % 8;
      const fark = ((((d - yon) * 45) % 360) + 540) % 360 - 180;
      derece += fark;
      yon = d;
      if (ibreEl) ibreEl.style.rotate = derece + 'deg';
    };
    let sarmal = kutu;
    if (eller) {
      sarmal = el('div', 'dz-eller-duzen');
      const orta = el('div', 'dz-eller-orta');
      orta.append(
        el('span', 'dz-rozet dz-rozet-altin', 'Sol el: Batı'),
        kutu,
        el('span', 'dz-rozet dz-rozet-altin', 'Sağ el: Doğu')
      );
      sarmal.append(
        el('span', 'dz-rozet dz-rozet-turkuaz', 'Yüzün: Kuzey'),
        orta,
        el('span', 'dz-rozet dz-rozet-krem', 'Arkan: Güney')
      );
    }
    return { kutu, sarmal, harfEls, konum, ayarla, yon: () => yon };
  }

  // Küçük 4x3 veya 3x3 deniz haritası (örnekler ve rehberli rota için)
  function miniRotaSahne({ sut = 4, sat = 3, bas = [0, 2], hedef = [2, 1], kayalar = [], izler = [], animAdimlar = null, etiket = '' } = {}) {
    return (icerik, ctx) => {
      const c = C();
      const wrap = el('div', 'dz-sahne-kolon');
      const tahta = el('div', 'dz-rota-tahta');
      tahta.style.setProperty('--sut', sut);
      tahta.style.setProperty('--sat', sat);
      for (let i = 0; i < sut * sat; i++) tahta.append(el('i', 'dz-rota-hucre'));
      const koy = (node, x, y) => {
        node.style.left = ((x + 0.5) / sut * 100) + '%';
        node.style.top = ((y + 0.5) / sat * 100) + '%';
      };
      const kuzey = el('span', 'dz-kuzey-mini', c.yonOk(0, '#D94536') + '<b>K</b>');
      tahta.append(kuzey);
      for (const [kx, ky] of kayalar) {
        const k = el('span', 'dz-rota-nesne', c.kaya());
        koy(k, kx, ky);
        tahta.append(k);
      }
      const sandik = el('span', 'dz-rota-nesne', c.sandik(!animAdimlar));
      koy(sandik, hedef[0], hedef[1]);
      tahta.append(sandik);
      for (const [ix, iy, d] of izler) {
        const ok = el('span', 'dz-rota-iz', c.yonOk(d, '#F4B942'));
        koy(ok, ix, iy);
        tahta.append(ok);
      }
      const gemi = el('span', 'dz-rota-gemi', c.gemi());
      koy(gemi, bas[0], bas[1]);
      if (animAdimlar?.length) cizim.yonla(gemi, animAdimlar[0]);
      else if (izler.length) cizim.yonla(gemi, izler[izler.length - 1][2]);
      tahta.append(gemi);
      wrap.append(tahta);
      if (etiket) wrap.append(el('span', 'dz-rozet dz-rozet-turkuaz', etiket));

      if (animAdimlar?.length) {
        let calisiyor = false;
        const oynat = () => {
          if (calisiyor) return;
          calisiyor = true;
          tahta.querySelectorAll('.dz-rota-iz').forEach(n => n.remove());
          sandik.innerHTML = c.sandik(false);
          let x = bas[0], y = bas[1];
          koy(gemi, x, y);
          cizim.yonla(gemi, animAdimlar[0]);
          animAdimlar.forEach((d, idx) => {
            ctx.zamanla(() => {
              const iz = el('span', 'dz-rota-iz', c.yonOk(d, '#F4B942'));
              koy(iz, x, y);
              tahta.append(iz);
              x += dx[d]; y += dy[d];
              cizim.yonla(gemi, d);
              koy(gemi, x, y);
              cue('splash', { gain: 0.35 });
              if (idx === animAdimlar.length - 1) {
                ctx.zamanla(() => {
                  sandik.innerHTML = c.sandik(true);
                  cue('star', { gain: 0.45 });
                  calisiyor = false;
                }, 420);
              }
            }, 420 + idx * 580);
          });
        };
        const btn = ctx.kabuk.buton('Rotayı izle', { tur: 'ikincil', ikon: 'ileri', sinif: 'dz-mini-btn', onClick: oynat });
        wrap.append(btn);
        ctx.zamanla(oynat, 500);
      }
      icerik.append(wrap);
    };
  }

  /* =====================================================================
     1. GÜNEŞ VE ANA YÖNLER (id: 'pusula')
     ===================================================================== */
  function pusulaModulu(g) {
    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Güneş her sabah **doğudan** doğar, gökyüzünden geçer ve akşam **batıdan** batar! Güneşe dokunup yolculuğunu izle.',
        ciz(icerik, ctx) {
          const c = C();
          const wrap = el('div', 'dz-sahne-kolon');
          const pano = el('div', 'dz-gunes-pano');
          const yay = el('div', 'dz-gunes-yay');
          const denizSerit = el('div', 'dz-gunes-deniz');
          const gunesEl = el('button', 'dz-gunes-btn gk-dokun-ipucu', c.gunes());
          gunesEl.type = 'button';
          gunesEl.setAttribute('aria-label', 'Güneşi ilerlet');
          const ufukD = el('span', 'dz-rozet dz-rozet-altin dz-ufuk-d', c.yonOk(2, '#B35C1E') + ' Doğu (Doğar)');
          const ufukB = el('span', 'dz-rozet dz-rozet-krem dz-ufuk-b', c.yonOk(6, '#4A3222') + ' Batı (Batar)');
          const durum = el('span', 'dz-rozet dz-rozet-turkuaz', 'Sabah · Güneş doğudan doğuyor!');
          pano.append(yay, denizSerit, ufukB, ufukD, gunesEl);
          wrap.append(pano, durum);

          const noktalar = [
            { x: 82, y: 44, vakit: 'sabah', yazi: 'Sabah · Güneş doğudan doğuyor!' },
            { x: 50, y: 24, vakit: 'ogle', yazi: 'Öğle · Güneş gökyüzünde en yüksekte!' },
            { x: 18, y: 44, vakit: 'aksam', yazi: 'Akşam · Güneş batıdan batıyor!' }
          ];
          let idx = 0;
          const uygula = () => {
            const p = noktalar[idx];
            gunesEl.style.left = p.x + '%';
            gunesEl.style.top = p.y + '%';
            durum.textContent = p.yazi;
            pano.dataset.vakit = p.vakit;
            ufukD.classList.toggle('gk-parla-hedef', idx === 0);
            ufukB.classList.toggle('gk-parla-hedef', idx === 2);
          };
          uygula();
          const ilerle = () => {
            idx = (idx + 1) % noktalar.length;
            gunesEl.classList.remove('gk-dokun-ipucu');
            cue('star', { gain: 0.45 });
            uygula();
          };
          gunesEl.addEventListener('click', ilerle);
          wrap.append(ctx.kabuk.buton('Güneşi yürüt', { tur: 'ikincil', ikon: 'ileri', sinif: 'dz-mini-btn', onClick: ilerle }));
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Dört ana yön vardır: **kuzey**, **güney**, **doğu** ve **batı**. Pusulanın kırmızı ibresi her zaman **kuzeyi** gösterir! Pusulaya dokun, bak nasıl kuzeye dönüyor.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'dz-sahne-satir');
          const G = miniGul({ harfler: [0, 2, 4, 6] });
          const pusBtn = el('button', 'dz-pusula-btn gk-dokun-ipucu', c.pusula() + '<span class="dz-rozet dz-rozet-altin">Pusulaya dokun!</span>');
          pusBtn.type = 'button';
          pusBtn.setAttribute('aria-label', 'Pusulayı salla');
          pusBtn.addEventListener('click', () => {
            pusBtn.classList.remove('gk-dokun-ipucu', 'sallan');
            void pusBtn.offsetWidth;
            pusBtn.classList.add('sallan');
            G.harfEls[0].classList.add('gk-parla-hedef');
            pusBtn.querySelector('.dz-rozet').textContent = 'Kırmızı ibre hep Kuzeyi (K) gösterir!';
            cue('star', { gain: 0.5 });
          });
          wrap.append(G.kutu, pusBtn);
          icerik.append(wrap);
        }
      }
    ];

    if (g >= 3) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Yüzünü **kuzeye** dönünce **sağ elin doğuyu**, **sol elin batıyı** gösterir! **Güney** ise tam arkandadır.',
        ciz(icerik) {
          const wrap = el('div', 'dz-sahne-kolon');
          const G = miniGul({ harfler: [0, 2, 4, 6], eller: true });
          G.harfEls[0].classList.add('gk-parla-hedef');
          wrap.append(G.sarmal);
          icerik.append(wrap);
        }
      });
    }

    const ornekler = {
      liste: [
        {
          ad: 'Sabah Okula Giderken',
          ikon: 'sabah',
          sahne: { tema: 'atolye' },
          metin: 'Sabah okula giderken güneş **doğudan** doğar! Doğuyu bulmak için sabah güneşine bakman yeter.',
          ciz(icerik) {
            const c = C();
            const wrap = el('div', 'dz-ornek-sahne');
            wrap.innerHTML = '<div class="dz-kart-ikili">' +
              '<div class="dz-kutu-ikon">' + ikon('okul') + '<span>Okul yolu</span></div>' +
              '<div class="dz-ok-bag">' + c.yonOk(2, '#F0933C') + '</div>' +
              '<div class="dz-kutu-ikon vurgu">' + c.gunes() + '<span>Doğu</span></div>' +
              '</div><span class="dz-rozet dz-rozet-altin">Sabah güneşi her zaman doğudan doğar!</span>';
            icerik.append(wrap);
          }
        },
        {
          ad: 'Akşam Parktan Dönerken',
          ikon: 'aksam',
          sahne: { tema: 'atolye' },
          metin: 'Akşam parktan dönerken güneş **batıdan** batar! Gökyüzü turuncuya boyanır, batı yönü kolayca seçilir.',
          ciz(icerik) {
            const c = C();
            const wrap = el('div', 'dz-ornek-sahne');
            wrap.innerHTML = '<div class="dz-kart-ikili">' +
              '<div class="dz-kutu-ikon vurgu">' + c.gunes() + '<span>Batı</span></div>' +
              '<div class="dz-ok-bag">' + c.yonOk(6, '#E86A4A') + '</div>' +
              '<div class="dz-kutu-ikon">' + ikon('park') + '<span>Akşam park</span></div>' +
              '</div><span class="dz-rozet dz-rozet-altin">Akşam güneşi her zaman batıdan batar!</span>';
            icerik.append(wrap);
          }
        },
        {
          ad: 'Kuzeye Dönünce Ellerimiz',
          ikon: 'birlikte',
          sahne: { tema: 'atolye' },
          metin: 'Yüzünü **kuzeye** dönünce **güney** arkanda kalır! **Sağ elin doğu**, **sol elin batı** olur.',
          ciz(icerik) {
            const wrap = el('div', 'dz-sahne-kolon');
            const G = miniGul({ harfler: [0, 2, 4, 6], eller: true });
            wrap.append(G.sarmal);
            icerik.append(wrap);
          }
        }
      ]
    };

    const rehberli = [
      {
        metin: 'Birlikte deneyelim! Güneş her sabah hangi yönden doğar?',
        sahne: { tema: 'atolye' },
        secenekler: ['Doğudan', 'Batıdan', 'Kuzeyden', 'Güneyden'],
        ipucu: 'Parlayan tarafa bak! Sabah güneşi sağdaki **doğu** ufkundan yükseliyor.',
        ovgu: 'Harika! Güneş her sabah doğudan doğar!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'dz-sahne-kolon');
          const pano = el('div', 'dz-gunes-pano kisa');
          pano.dataset.vakit = 'sabah';
          const denizSerit = el('div', 'dz-gunes-deniz');
          const gEl = el('div', 'dz-gunes-statik', c.gunes());
          gEl.style.left = '80%'; gEl.style.top = '40%';
          const ufuk = el('span', 'dz-rozet dz-rozet-altin dz-ufuk-d', c.yonOk(2, '#B35C1E') + ' Sabah güneşi');
          pano.append(denizSerit, gEl, ufuk);
          wrap.append(pano);
          icerik.append(wrap);
          return {
            ipucuGoster() { gEl.classList.add('gk-parla-hedef'); ufuk.classList.add('gk-parla-hedef'); },
            dogruGoster() { ufuk.innerHTML = c.yonOk(2, '#1E5E3C') + ' Doğu!'; ufuk.classList.add('gk-parla-hedef'); }
          };
        }
      },
      {
        metin: 'Şimdi pusulayı sen çevir! Pusula ibresini **kuzeye (K)** getir ve Kontrol Et’e dokun.',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: 'Kırmızı ok, yukarıdaki parlayan **K** harfine yani **kuzeye** bakmalı! Haydi bir daha çevir.',
        ovgu: 'Süper! Pusulanın kırmızı ibresi her zaman kuzeyi gösterir!',
        kur(alan, icerik, ctx) {
          const G = miniGul({ harfler: [0, 2, 4, 6], ibre: true, baslangic: 6 });
          const wrap = el('div', 'dz-sahne-kolon');
          const durum = el('span', 'dz-rozet dz-rozet-krem', 'İbre şu an: Batı');
          wrap.append(G.kutu, durum);
          icerik.append(wrap);

          const guncelle = () => {
            durum.textContent = 'İbre şu an: ' + buyuk(YON[G.yon()]);
            cue('key', { gain: 0.45 });
          };
          const satir = el('div', 'dz-kontrol-satir');
          satir.append(
            ctx.kabuk.buton('Sola çevir', { tur: 'ikincil', ikon: 'geri', onClick: () => { G.ayarla(G.yon() - 2); guncelle(); } }),
            ctx.kabuk.buton('Sağa çevir', { tur: 'ikincil', ikonSag: 'ileri', onClick: () => { G.ayarla(G.yon() + 2); guncelle(); } }),
            ctx.kabuk.buton('Kontrol Et', {
              tur: 'birincil', ikonSag: 'tik',
              onClick: () => {
                if (G.yon() === 0) {
                  G.harfEls[0].classList.add('gk-parla-hedef');
                  durum.className = 'dz-rozet dz-rozet-yesil';
                  durum.textContent = 'Kuzey (K) · Tam isabet!';
                  ctx.dogruYap('Süper! Pusulanın kırmızı ibresi her zaman kuzeyi gösterir!');
                } else {
                  G.harfEls[0].classList.add('gk-parla-hedef');
                  ctx.ipucuVer('Kırmızı ok, yukarıdaki parlayan **K** harfine yani **kuzeye** bakmalı! Haydi bir daha çevir.');
                }
              }
            })
          );
          alan.append(satir);
        }
      }
    ];

    if (g >= 3) {
      rehberli.push({
        metin: 'Yüzün kuzeye dönük duruyorsun. Sağ elin hangi yönü gösterir?',
        sahne: { tema: 'atolye' },
        secenekler: ['Doğuyu', 'Batıyı', 'Güneyi'],
        ipucu: 'Kuzeye bakarken parlayan sağ tarafa göz at: sağ elin **doğuyu** gösterir!',
        ovgu: 'Aferin! Yüzümüz kuzeye dönükken sağımız doğu, solumuz batıdır!',
        ciz(icerik) {
          const G = miniGul({ harfler: [0, 2, 4, 6] });
          icerik.append(G.kutu);
          return {
            ipucuGoster() { G.harfEls[2].classList.add('gk-parla-hedef'); },
            dogruGoster() { G.harfEls[2].classList.add('gk-parla-hedef'); }
          };
        }
      });
    }

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['gunes-dogu', 'gunes-bati', 'ana-yonler', 'guney', 'pusula', 'sag-sol', 'kutup', 'golge', 'kible-guney', 'kible-gd'],
      kesfet,
      ornekler,
      rehberli
    };
  }

  /* =====================================================================
     2. HARİTA VE PÎRÎ REİS (id: 'papagan')
     ===================================================================== */
  function papaganModulu(g) {
    const harfList = g === 4 ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 2, 4, 6];
    const yerYazi = ['Kuzey · Yukarıda', 'Kuzeydoğu · Sağ üstte', 'Doğu · Sağda', 'Güneydoğu · Sağ altta',
      'Güney · Aşağıda', 'Güneybatı · Sol altta', 'Batı · Solda', 'Kuzeybatı · Sol üstte'];

    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Haritada **kuzey** hep **yukarıdadır**! Güney aşağıda, doğu sağda, batı soldadır. Harflere dokunup yerlerini keşfet!',
        ciz(icerik) {
          const wrap = el('div', 'dz-sahne-kolon');
          const G = miniGul({ harfler: [] });
          const bilgi = el('span', 'dz-rozet dz-rozet-turkuaz', 'Bir yön harfine dokun!');
          for (const d of harfList) {
            const b = el('button', 'dz-gul-harf tiklanir' + (d % 2 ? ' ara' : '') + (d === 0 ? ' kuzey gk-parla-hedef' : ''), KISA[d]);
            b.type = 'button';
            G.konum(b, d, 43);
            b.addEventListener('click', () => {
              G.kutu.querySelectorAll('.dz-gul-harf').forEach(x => x.classList.remove('gk-parla-hedef'));
              b.classList.add('gk-parla-hedef');
              bilgi.textContent = yerYazi[d];
              cue('tap', { gain: 0.5 });
            });
            G.kutu.append(b);
          }
          wrap.append(G.kutu, bilgi);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: '**Pîrî Reis**, 1513 yılında ünlü dünya haritasını çizen Osmanlı denizcisidir! Eski parşömene dokunup haritayı açalım.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'dz-sahne-kolon');
          const parBtn = el('button', 'dz-parsomen-btn gk-dokun-ipucu', c.parsomen(false));
          parBtn.type = 'button';
          parBtn.setAttribute('aria-label', 'Pîrî Reis haritasını aç');
          const etiket = el('span', 'dz-rozet dz-rozet-altin', 'Haritayı açmak için dokun!');
          let acik = false;
          parBtn.addEventListener('click', () => {
            if (acik) return;
            acik = true;
            parBtn.classList.remove('gk-dokun-ipucu');
            parBtn.classList.add('acik');
            parBtn.innerHTML = c.parsomen(true);
            etiket.className = 'dz-rozet dz-rozet-turkuaz';
            etiket.textContent = '1513 · Pîrî Reis’in Dünya Haritası';
            cue('star', { gain: 0.55 });
          });
          wrap.append(parBtn, etiket);
          icerik.append(wrap);
        }
      }
    ];

    const ornekler = {
      liste: [
        {
          ad: 'Adanın Kuzeyi ve Güneyi',
          svg: svg(c => c.adacik('fener')),
          sahne: { tema: 'atolye' },
          metin: 'Haritada yukarı bakınca **kuzeyi**, aşağı bakınca **güneyi** görürüz! Fener kuzeyde, camili koy güneydedir.',
          ciz(icerik) {
            const c = C();
            const kutu = el('div', 'dz-ada-ornek dikey',
              '<div class="dz-ada-parca vurgu">' + c.adacik('fener') + '<span class="dz-rozet dz-rozet-altin">' + c.yonOk(0, '#B35C1E') + ' Kuzey (Yukarı)</span></div>' +
              '<div class="dz-ada-orta">' + c.gemi() + '</div>' +
              '<div class="dz-ada-parca">' + c.adacik('cami') + '<span class="dz-rozet dz-rozet-turkuaz">' + c.yonOk(4, '#FFFFFF') + ' Güney (Aşağı)</span></div>');
            icerik.append(kutu);
          }
        },
        {
          ad: 'Adanın Doğusu ve Batısı',
          svg: svg(c => c.adacik('palmiye')),
          sahne: { tema: 'atolye' },
          metin: 'Kuzey yukarıdayken sağ taraf **doğu**, sol taraf **batı** olur! Palmiye doğuda, kırmızı çatılı ev batıdadır.',
          ciz(icerik) {
            const c = C();
            const kutu = el('div', 'dz-ada-ornek yatay',
              '<div class="dz-ada-parca">' + c.adacik('ev') + '<span class="dz-rozet dz-rozet-turkuaz">' + c.yonOk(6, '#FFFFFF') + ' Batı (Sol)</span></div>' +
              '<div class="dz-ada-orta">' + c.gemi() + '</div>' +
              '<div class="dz-ada-parca vurgu">' + c.adacik('palmiye') + '<span class="dz-rozet dz-rozet-altin">' + c.yonOk(2, '#B35C1E') + ' Doğu (Sağ)</span></div>');
            icerik.append(kutu);
          }
        },
        {
          ad: 'Pîrî Reis’in 1513 Haritası',
          svg: svg(c => c.parsomen(true)),
          sahne: { tema: 'atolye' },
          metin: 'Pîrî Reis, denizcilerin yolunu bulması için **1513’te** haritasını çizdi. Üstünde pusula gülleri ve kıyılar vardı!',
          ciz(icerik) {
            const c = C();
            const wrap = el('div', 'dz-sahne-kolon');
            wrap.innerHTML = '<div class="dz-parsomen-buyuk">' + c.parsomen(true) + '</div>' +
              '<span class="dz-rozet dz-rozet-turkuaz">1513 · Osmanlı Denizcisi Pîrî Reis</span>';
            icerik.append(wrap);
          }
        }
      ]
    };

    const rehberli = [
      {
        metin: 'Haritada kuzey yukarıdayken **güney** hangi taraftadır?',
        sahne: { tema: 'atolye' },
        secenekler: ['Aşağıda', 'Sağda', 'Solda', 'Yukarıda'],
        ipucu: 'Güney, kuzeyin tam karşısındadır! Parlayan **G** harfine bak, haritada aşağıdadır.',
        ovgu: 'Harika! Haritada güney hep aşağıdadır!',
        ciz(icerik) {
          const G = miniGul({ harfler: [0, 2, 4, 6] });
          icerik.append(G.kutu);
          return {
            ipucuGoster() { G.harfEls[4].classList.add('gk-parla-hedef'); },
            dogruGoster() { G.harfEls[4].classList.add('gk-parla-hedef'); }
          };
        }
      },
      {
        metin: 'Papağan gemiden **doğuya** uçacak! Hangi adacığa konar? Adacığa dokun.',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: 'Kuzey yukarıdayken doğu sağ taraftadır! Parlayan sağdaki palmiyeli adacığa dokun.',
        ovgu: 'Süper! Papağan doğudaki palmiyeli adacığa kondu!',
        kur(alan, icerik, ctx) {
          const c = C();
          const deniz = el('div', 'dz-papagan-sahne');
          deniz.append(el('span', 'dz-kuzey-mini', c.yonOk(0, '#D94536') + '<b>K</b>'));
          const adalar = [
            [0, 'fener', 50, 17],
            [2, 'palmiye', 83, 50],
            [4, 'cami', 50, 83],
            [6, 'ev', 17, 50]
          ];
          const gemi = el('div', 'dz-pap-gemi', c.gemi());
          const kus = el('div', 'dz-pap-kus', c.papagan());
          deniz.append(gemi, kus);
          let bitti = false;
          const btnMap = {};
          for (const [d, tur, x, y] of adalar) {
            const b = el('button', 'dz-pap-ada', c.adacik(tur));
            b.type = 'button';
            b.style.left = x + '%'; b.style.top = y + '%';
            b.setAttribute('aria-label', buyuk(YON[d]) + ' adacığı');
            b.addEventListener('click', () => {
              if (bitti) return;
              if (d === 2) {
                bitti = true;
                kus.style.left = x + '%';
                kus.style.top = (y - 10) + '%';
                b.classList.add('gk-parla-hedef');
                cue('star', { gain: 0.55 });
                ctx.dogruYap('Süper! Papağan doğudaki palmiyeli adacığa kondu!');
              } else {
                b.classList.add('gk-sars');
                setTimeout(() => b.classList.remove('gk-sars'), 450);
                btnMap[2].classList.add('gk-parla-hedef');
                ctx.ipucuVer('Kuzey yukarıdayken doğu sağ taraftadır! Parlayan sağdaki palmiyeli adacığa dokun.');
              }
            });
            deniz.append(b);
            btnMap[d] = b;
          }
          icerik.append(deniz);
        }
      },
      {
        metin: '1513 yılında ünlü dünya haritasını çizen Osmanlı denizcisi kimdir?',
        sahne: { tema: 'atolye' },
        secenekler: ['Pîrî Reis', 'Takiyüddin', 'Cezerî'],
        ipucu: 'Az önce açtığımız 1513 tarihli haritayı çizen büyük denizci **Pîrî Reis**’tir!',
        ovgu: 'Aferin! Ünlü dünya haritasını Pîrî Reis çizmiştir!',
        ciz(icerik) {
          const c = C();
          const box = el('div', 'dz-parsomen-buyuk', c.parsomen(true));
          icerik.append(box);
          return { ipucuGoster() { box.classList.add('gk-parla-hedef'); } };
        }
      }
    ];

    return {
      sahne: { tema: 'gunduz' },
      ogretilenBilgiler: ['kuzey', 'dogu', 'guney', 'bati', 'piri-reis', 'kd', 'gd', 'gb', 'kb'],
      kesfet,
      ornekler,
      rehberli
    };
  }

  /* =====================================================================
     3. DOĞA İPUÇLARI VE KIBLE (id: 'doga')
     ===================================================================== */
  function dogaModulu(g) {
    const kesfet = [];
    if (g === 2) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Pusulamız yoksa doğa bize yönü fısıldar! Sabah güneşi **doğuyu**, akşam güneşi **batıyı** gösterir.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'dz-kart-ikili');
          wrap.innerHTML = '<div class="dz-kutu-ikon">' + c.gunes() + '<span>Sabah · Doğu</span></div>' +
            '<div class="dz-kutu-ikon">' + ikon('aksam') + '<span>Akşam · Batı</span></div>';
          icerik.append(wrap);
        }
      });
    } else {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Pusulamız yoksa doğa bize fısıldar! Öğle vakti güneş **güneyde**, gölgeler **kuzeydedir**. Gece ise **Kutup Yıldızı** kuzeyi gösterir! Düğmeye dokunup geceye geç.',
        ciz(icerik, ctx) {
          const c = C();
          const wrap = el('div', 'dz-sahne-kolon');
          const kutu = el('div', 'dz-doga-goster');
          const etiket = el('span', 'dz-rozet dz-rozet-turkuaz');
          let gece = false;
          const goster = () => {
            ctx.kabuk.arkaPlan(gece ? 'gece' : 'atolye');
            if (!gece) {
              kutu.innerHTML = '<div class="dz-zemin-kart"><div class="dz-doga-svg">' + c.direkGolge(0) + '</div></div>';
              etiket.textContent = 'Öğle vakti · Güneş güneyde, gölge kuzeye düşer!';
            } else {
              kutu.innerHTML = '<div class="dz-doga-svg parlak">' + c.yildiz('#FFE882') + '</div>';
              etiket.textContent = 'Gece · Parlak Kutup Yıldızı her zaman kuzeyi gösterir!';
            }
          };
          goster();
          const btn = ctx.kabuk.buton('Geceye geç', {
            tur: 'ikincil', ikon: 'gece', sinif: 'dz-mini-btn',
            onClick: () => {
              gece = !gece;
              btn.querySelector('.gk-btn-yazi').textContent = gece ? 'Gündüze geç' : 'Geceye geç';
              cue('star', { gain: 0.45 });
              goster();
            }
          });
          wrap.append(kutu, etiket, btn);
          icerik.append(wrap);
        }
      });
    }

    kesfet.push({
      sahne: { tema: 'gunduz' },
      duygu: 'gosteren',
      metin: g === 4
        ? '**Kıble**, Kâbe’nin olduğu yöndür ve camideki **mihrap** kıbleyi gösterir! İstanbul’dan bakınca kıble **güneydoğu** yönündedir. Camiye dokun, kıble hattını gör!'
        : '**Kıble**, Kâbe’nin olduğu yöndür ve camideki **mihrap** kıbleyi gösterir! Türkiye’den bakınca Kâbe **güneyde** kalır. Camiye dokun, kıble hattını gör!',
      ciz(icerik) {
        const c = C();
        const wrap = el('div', 'dz-sahne-kolon');
        const sahne = el('div', 'dz-kible-sahne');
        const camiBtn = el('button', 'dz-kible-cami gk-dokun-ipucu', c.cami());
        camiBtn.type = 'button';
        camiBtn.setAttribute('aria-label', 'Camiye dokun');
        const hat = el('div', 'dz-kible-hat', c.yonOk(g === 4 ? 3 : 4, '#F4B942'));
        const kabeKut = el('div', 'dz-kible-kabe', c.kabe() + '<span>Kâbe</span>');
        const etiket = el('span', 'dz-rozet dz-rozet-altin', 'Camiye dokunup kıble yönünü gör!');
        sahne.append(camiBtn, hat, kabeKut);
        wrap.append(sahne, etiket);
        camiBtn.addEventListener('click', () => {
          camiBtn.classList.remove('gk-dokun-ipucu');
          sahne.classList.add('acik');
          etiket.className = 'dz-rozet dz-rozet-turkuaz';
          etiket.textContent = g === 4 ? 'Mihrap → Kıble (İstanbul’dan Güneydoğu)' : 'Mihrap → Kıble (Türkiye’den Güney)';
          cue('star', { gain: 0.55 });
        });
        icerik.append(wrap);
      }
    });

    if (g >= 3) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Doğada başka ipuçları da var: **yosun** ve **geç eriyen kar** kuzeyi, **karınca yuvası kapısı** ise güneyi gösterir!',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'dz-uclu-kart',
            '<div class="dz-mini-kart dz-mini-zemin">' + c.yosunluTas(0) + '<strong>Yosun</strong><span>Kuzey</span></div>' +
            '<div class="dz-mini-kart dz-mini-zemin">' + c.karincaYuvasi(2) + '<strong>Karınca Kapısı</strong><span>Güney</span></div>' +
            '<div class="dz-mini-kart dz-mini-zemin">' + c.karliCati(0) + '<strong>Geç Eriyen Kar</strong><span>Kuzey</span></div>');
          icerik.append(kutu);
        }
      });
    }

    const ornekler = g === 2 ? {
      liste: [
        {
          ad: 'Sabah Güneşi (Doğu)',
          ikon: 'sabah',
          sahne: { tema: 'atolye' },
          metin: 'Sabah güneşi **doğudan** doğar! Yüzünü sabah güneşine dönünce doğuya bakarsın.',
          ciz(icerik) {
            const c = C();
            icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-doga-svg">' + c.gunes() + '</div><span class="dz-rozet dz-rozet-altin">' + c.yonOk(2, '#B35C1E') + ' Sabah güneşi · Doğu</span>'));
          }
        },
        {
          ad: 'Akşam Güneşi (Batı)',
          ikon: 'aksam',
          sahne: { tema: 'atolye' },
          metin: 'Akşam güneşi **batıdan** batar! Böylece batı yönünü hemen anlarsın.',
          ciz(icerik) {
            const c = C();
            icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-doga-svg">' + c.gunes() + '</div><span class="dz-rozet dz-rozet-altin">' + c.yonOk(6, '#B35C1E') + ' Akşam güneşi · Batı</span>'));
          }
        },
        {
          ad: 'Mihrap ve Kıble (Güney)',
          svg: svg(c => c.camiUstten(2)),
          sahne: { tema: 'atolye' },
          metin: 'Camideki altın **mihrap** Kâbe’ye, yani Türkiye’den **güneye** bakar!',
          ciz(icerik) {
            const c = C();
            icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-kart-ikili"><div class="dz-zemin-kart"><div class="dz-doga-svg">' + c.camiUstten(2) + '</div></div><div class="dz-ok-bag">' + c.yonOk(4, '#F4B942') + '</div><div class="dz-kible-kabe acik">' + c.kabe() + '<span>Kâbe</span></div></div><span class="dz-rozet dz-rozet-turkuaz">Mihrap kıbleyi, yani güneyi gösterir!</span>'));
          }
        }
      ]
    } : {
      liste: [
        {
          ad: 'Yosunlu Taş (Kuzey)',
          svg: svg(c => c.yosunluTas(0)),
          sahne: { tema: 'atolye' },
          metin: 'Ağaçların ve taşların **yosunlu yüzü** güneş az aldığı için çoğunlukla **kuzeye** bakar!',
          ciz(icerik) {
            const c = C();
            icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-zemin-kart buyuk"><div class="dz-doga-svg buyuk">' + c.yosunluTas(0) + '</div></div><span class="dz-rozet dz-rozet-yesil">' + c.yonOk(0, '#FFFFFF') + ' Kuzey · Yosunlu yüz</span>'));
          }
        },
        {
          ad: 'Karınca Yuvası (Güney)',
          svg: svg(c => c.karincaYuvasi(2)),
          sahne: { tema: 'atolye' },
          metin: 'Karıncalar sıcak olsun diye yuvalarının kapısını çoğunlukla **güneye** açar!',
          ciz(icerik) {
            const c = C();
            icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-zemin-kart buyuk"><div class="dz-doga-svg buyuk">' + c.karincaYuvasi(2) + '</div></div><span class="dz-rozet dz-rozet-altin">' + c.yonOk(4, '#B35C1E') + ' Güney · Yuva kapısı</span>'));
          }
        },
        {
          ad: 'Kar ve Öğle Gölgesi',
          svg: svg(c => c.karliCati(0)),
          sahne: { tema: 'atolye' },
          metin: 'Çatının **kuzeye bakan** yüzündeki kar geç erir. Öğle vakti direğin **gölgesi** de hep **kuzeye** düşer!',
          ciz(icerik) {
            const c = C();
            icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-kart-ikili"><div class="dz-zemin-kart"><div class="dz-doga-svg">' + c.karliCati(0) + '</div></div><div class="dz-zemin-kart"><div class="dz-doga-svg">' + c.direkGolge(0) + '</div></div></div><span class="dz-rozet dz-rozet-turkuaz">' + c.yonOk(0, '#FFFFFF') + ' İkisi de kuzeyi gösterir!</span>'));
          }
        },
        {
          ad: 'Kutup Yıldızı ve Kıble',
          ikon: 'gece',
          sahne: { tema: 'gece' },
          metin: g === 4
            ? 'Geceleri **Kutup Yıldızı** kuzeyi gösterir. Camideki **mihrap** ise İstanbul’dan **güneydoğuya**, Kâbe’ye bakar!'
            : 'Geceleri **Kutup Yıldızı** kuzeyi gösterir. Camideki **mihrap** ise Türkiye’den **güneye**, Kâbe’ye bakar!',
          ciz(icerik) {
            const c = C();
            icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-kart-ikili"><div class="dz-kutu-ikon gece">' + c.yildiz('#FFE882') + '<span>Kuzey</span></div><div class="dz-kutu-ikon gece">' + c.camiUstten(2) + '<span>Kıble</span></div></div><span class="dz-rozet dz-rozet-altin">Kutup Yıldızı: Kuzey · Mihrap: Kıble</span>'));
          }
        }
      ]
    };

    const rehberli = g === 2 ? [
      {
        metin: 'Camide kıble yönünü gösteren bölüm hangisidir?',
        sahne: { tema: 'atolye' },
        secenekler: ['Mihrap', 'Pencere', 'Kapı'],
        ipucu: 'Camide Kâbe’ye doğru bakan altın nişin adı **mihrap**tır!',
        ovgu: 'Harika! Camideki mihrap her zaman kıbleyi gösterir!',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'dz-zemin-kart buyuk', '<div class="dz-doga-svg buyuk">' + c.camiUstten(2) + '</div>');
          icerik.append(kutu);
          return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: 'Sabah güneşi sağ kenardan doğuyor! **Kuzey** hangi kenardadır? K bayrağını koymak için doğru kenara dokun.',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: 'Sabah güneşi sağda yani **doğuda**! Doğu sağdayken **kuzey** yukarıdadır; parlayan üst kenara dokun.',
        ovgu: 'Süper! Doğu sağdayken kuzey hep yukarıdadır!',
        kur(alan, icerik, ctx) {
          const c = C();
          const pano = el('div', 'dz-bayrak-sahne');
          const gunes = el('div', 'dz-bayrak-ipucu sag', c.gunes());
          pano.append(gunes);
          const kenarlar = [[0, 50, 14, 'Üst kenar'], [1, 86, 50, 'Sağ kenar'], [2, 50, 86, 'Alt kenar'], [3, 14, 50, 'Sol kenar']];
          let bitti = false;
          const btns = {};
          for (const [k, x, y, aria] of kenarlar) {
            const b = el('button', 'dz-kenar-yuva', '?');
            b.type = 'button';
            b.style.left = x + '%'; b.style.top = y + '%';
            b.setAttribute('aria-label', aria);
            b.addEventListener('click', () => {
              if (bitti) return;
              if (k === 0) {
                bitti = true;
                b.classList.add('dogru');
                b.innerHTML = c.kuzeyBayragi();
                cue('star', { gain: 0.55 });
                ctx.dogruYap('Süper! Doğu sağdayken kuzey hep yukarıdadır!');
              } else {
                b.classList.add('gk-sars');
                setTimeout(() => b.classList.remove('gk-sars'), 450);
                btns[0].classList.add('gk-parla-hedef');
                ctx.ipucuVer('Sabah güneşi sağda yani **doğuda**! Doğu sağdayken **kuzey** yukarıdadır; parlayan üst kenara dokun.');
              }
            });
            pano.append(b);
            btns[k] = b;
          }
          icerik.append(pano);
        }
      }
    ] : [
      {
        metin: 'Taşların ve ağaçların yosunlu yüzü çoğunlukla hangi yöne bakar?',
        sahne: { tema: 'atolye' },
        secenekler: ['Kuzeye', 'Güneye', 'Doğuya'],
        ipucu: 'Yosun serin ve gölge tarafı sever! Parlayan taşta yosun **kuzeye** bakıyor.',
        ovgu: 'Harika! Yosunlu yüz çoğunlukla kuzeye bakar!',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'dz-zemin-kart buyuk', '<div class="dz-doga-svg buyuk">' + c.yosunluTas(0) + '</div>');
          icerik.append(kutu);
          return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: 'Çatının sağ yüzündeki kar hâlâ erimemiş! **Kuzey** hangi kenardadır? Doğru kenara dokun.',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: 'Karın daha geç eridiği yüz **kuzeye** bakar! Parlayan sağ kenara dokun.',
        ovgu: 'Aferin! Karlı yüz kuzeyi gösterdi, K bayrağını tam yerine koydun!',
        kur(alan, icerik, ctx) {
          const c = C();
          const pano = el('div', 'dz-bayrak-sahne');
          pano.append(el('div', 'dz-bayrak-orta', c.karliCati(1)));
          const kenarlar = [[0, 50, 14, 'Üst kenar'], [1, 86, 50, 'Sağ kenar'], [2, 50, 86, 'Alt kenar'], [3, 14, 50, 'Sol kenar']];
          let bitti = false;
          const btns = {};
          for (const [k, x, y, aria] of kenarlar) {
            const b = el('button', 'dz-kenar-yuva', '?');
            b.type = 'button';
            b.style.left = x + '%'; b.style.top = y + '%';
            b.setAttribute('aria-label', aria);
            b.addEventListener('click', () => {
              if (bitti) return;
              if (k === 1) {
                bitti = true;
                b.classList.add('dogru');
                b.innerHTML = c.kuzeyBayragi();
                cue('star', { gain: 0.55 });
                ctx.dogruYap('Aferin! Karlı yüz kuzeyi gösterdi, K bayrağını tam yerine koydun!');
              } else {
                b.classList.add('gk-sars');
                setTimeout(() => b.classList.remove('gk-sars'), 450);
                btns[1].classList.add('gk-parla-hedef');
                ctx.ipucuVer('Karın daha geç eridiği yüz **kuzeye** bakar! Parlayan sağ kenara dokun.');
              }
            });
            pano.append(b);
            btns[k] = b;
          }
          icerik.append(pano);
        }
      },
      {
        metin: 'Öğle vakti güneş hangi yönde olur?',
        sahne: { tema: 'atolye' },
        secenekler: ['Güneyde', 'Kuzeyde', 'Batıda'],
        ipucu: 'Öğle vakti gölgeler kuzeye düşer, çünkü güneş tam karşıda yani **güneyde** olur!',
        ovgu: 'Süper! Öğle vakti güneş güney yönündedir!',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'dz-zemin-kart buyuk', '<div class="dz-doga-svg buyuk">' + c.direkGolge(0) + '</div>');
          icerik.append(kutu);
          return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
        }
      }
    ];

    return {
      sahne: { tema: 'gunduz' },
      ogretilenBilgiler: ['gunes-dogu', 'gunes-bati', 'kible', 'kible-guney', 'kible-gd', 'golge', 'kutup', 'gunes-ogle', 'yosun', 'karinca', 'kar-kuzey'],
      kesfet,
      ornekler,
      rehberli
    };
  }

  /* =====================================================================
     4. ARA YÖNLER VE HAZİNE ROTASI (id: 'rota')
     ===================================================================== */
  function rotaModulu(g) {
    if (g < 4) {
      return {
        sahne: { tema: 'atolye' },
        ogretilenBilgiler: ['kuzey', 'dogu', 'guney', 'bati'],
        kesfet: [
          {
            sahne: { tema: 'atolye' },
            duygu: 'merakli',
            metin: 'Haritada gemiyi yön kartlarıyla adım adım süreriz! Her kart gemiyi **bir kare** götürür. Geminin sandığa gidişini izle!',
            ciz: miniRotaSahne({ sut: 4, sat: 3, bas: [0, 2], hedef: [2, 1], animAdimlar: [2, 2, 0], etiket: 'Doğu → Doğu → Kuzey' })
          },
          {
            sahne: { tema: 'atolye' },
            duygu: 'gosteren',
            metin: 'Önümüzde **kaya** varsa yön değiştiririz! Kuzey okuna bakıp kayanın etrafından güvenli bir rota çizeriz.',
            ciz: miniRotaSahne({ sut: 4, sat: 3, bas: [0, 1], hedef: [2, 1], kayalar: [[1, 1]], animAdimlar: [0, 2, 2, 4], etiket: 'Kayadan kaçan güvenli rota!' })
          }
        ],
        ornekler: {
          liste: [
            {
              ad: 'Doğu ve Kuzey',
              svg: svg(c => c.gemi()),
              sahne: { tema: 'atolye' },
              metin: 'Gemi önce iki kare **doğuya**, sonra bir kare **kuzeye** gidip hazineye ulaştı!',
              ciz: miniRotaSahne({ sut: 4, sat: 3, bas: [0, 2], hedef: [2, 1], izler: [[0, 2, 2], [1, 2, 2], [2, 2, 0]], etiket: '2 Doğu + 1 Kuzey' })
            },
            {
              ad: 'Batı ve Güney',
              svg: svg(c => c.sandik(true)),
              sahne: { tema: 'atolye' },
              metin: 'Sandık sol alttaysa önce **batıya**, sonra **güneye** ilerleriz!',
              ciz: miniRotaSahne({ sut: 4, sat: 3, bas: [3, 0], hedef: [1, 1], izler: [[3, 0, 6], [2, 0, 6], [1, 0, 4]], etiket: '2 Batı + 1 Güney' })
            },
            {
              ad: 'Kayadan Kaçan L-Rotası',
              svg: svg(c => c.kaya()),
              sahne: { tema: 'atolye' },
              metin: 'Önümüzde kaya olunca önce **kuzeye** dönüp sonra **doğuya** ilerledik!',
              ciz: miniRotaSahne({ sut: 4, sat: 3, bas: [0, 2], hedef: [2, 1], kayalar: [[1, 2]], izler: [[0, 2, 0], [0, 1, 2], [1, 1, 2]], etiket: '1 Kuzey + 2 Doğu' })
            }
          ]
        },
        rehberli: [
          {
            metin: 'Hazine geminin hemen sağında! Gemi hangi yöne gitmeli?',
            sahne: { tema: 'atolye' },
            secenekler: ['Doğuya', 'Batıya', 'Kuzeye', 'Güneye'],
            ipucu: 'Kuzey yukarıdayken sağ taraf **doğu**dur! Geminin sağındaki sandığa doğru **doğuya** gitmeliyiz.',
            ovgu: 'Harika! Sağ tarafa, yani doğuya gidince sandığa ulaştık!',
            ciz(icerik) {
              const wrap = el('div', 'dz-sahne-kolon');
              miniRotaSahne({ sut: 3, sat: 3, bas: [0, 1], hedef: [1, 1] })(wrap);
              icerik.append(wrap);
              return { ipucuGoster() { wrap.querySelector('.dz-rota-nesne')?.classList.add('gk-parla-hedef'); } };
            }
          },
          {
            metin: 'Mini rota kuralım! Gemi önce **1 kare doğuya**, sonra **1 kare kuzeye** gidip sandığa ulaşsın. Yön kartlarına dokun ve Yola çık!',
            tur: 'ozel',
            sahne: { tema: 'atolye' },
            ipucu: 'Önce sağa (**Doğu**), sonra yukarı (**Kuzey**) kartını ekle, sonra Yola çık’a dokun!',
            ovgu: 'Harikasın! Gemiyi tam hazine sandığına ulaştırdın!',
            kur(alan, icerik, ctx) {
              const c = C();
              const tahta = el('div', 'dz-rota-tahta');
              tahta.style.setProperty('--sut', 3); tahta.style.setProperty('--sat', 2);
              for (let i = 0; i < 6; i++) tahta.append(el('i', 'dz-rota-hucre'));
              const koy = (node, x, y) => { node.style.left = ((x + 0.5) / 3 * 100) + '%'; node.style.top = ((y + 0.5) / 2 * 100) + '%'; };
              tahta.append(el('span', 'dz-kuzey-mini', c.yonOk(0, '#D94536') + '<b>K</b>'));
              const kaya = el('span', 'dz-rota-nesne', c.kaya()); koy(kaya, 0, 0); tahta.append(kaya);
              const sandik = el('span', 'dz-rota-nesne', c.sandik(false)); koy(sandik, 1, 0); tahta.append(sandik);
              const gemi = el('span', 'dz-rota-gemi', c.gemi()); koy(gemi, 0, 1); cizim.yonla(gemi, 2); tahta.append(gemi);
              icerik.append(tahta);

              const program = [];
              const serit = el('div', 'dz-prog-serit', 'Rota: yön kartlarına dokun');
              const cizSerit = () => {
                serit.replaceChildren();
                if (!program.length) { serit.textContent = 'Rota: yön kartlarına dokun'; return; }
                for (const d of program) serit.append(el('span', 'dz-prog-adim', c.yonOk(d, '#FFFFFF') + ' ' + buyuk(YON[d])));
              };
              const kartlar = el('div', 'dz-kontrol-satir');
              let bitti = false;
              for (const d of [0, 2, 4, 6]) {
                const b = el('button', 'gk-btn gk-btn-ikincil dz-yon-btn', c.yonOk(d, '#4A3222') + '<span>' + buyuk(YON[d]) + '</span>');
                b.type = 'button';
                b.addEventListener('click', () => {
                  if (bitti || program.length >= 4) return;
                  program.push(d);
                  cue('tap', { gain: 0.45 });
                  cizSerit();
                });
                kartlar.append(b);
              }
              const alt = el('div', 'dz-kontrol-satir');
              alt.append(
                ctx.kabuk.buton('Sil', { tur: 'ikincil', ikon: 'tekrar', onClick: () => { if (!bitti) { program.pop(); cizSerit(); } } }),
                ctx.kabuk.buton('Yola çık', {
                  tur: 'birincil', ikonSag: 'ileri',
                  onClick: () => {
                    if (bitti) return;
                    let x = 0, y = 1, ok = true;
                    for (const d of program) {
                      x += dx[d]; y += dy[d];
                      if (x < 0 || y < 0 || x >= 3 || y >= 2 || (x === 0 && y === 0)) { ok = false; break; }
                    }
                    if (ok && x === 1 && y === 0) {
                      bitti = true;
                      koy(gemi, 1, 0); cizim.yonla(gemi, 0);
                      sandik.innerHTML = c.sandik(true);
                      cue('star', { gain: 0.6 });
                      ctx.dogruYap('Harikasın! Gemiyi tam hazine sandığına ulaştırdın!');
                    } else {
                      program.length = 0; cizSerit();
                      sandik.classList.add('gk-parla-hedef');
                      ctx.ipucuVer('Önce sağa (**Doğu**), sonra yukarı (**Kuzey**) kartını ekle, sonra Yola çık’a dokun!');
                    }
                  }
                })
              );
              alan.append(serit, kartlar, alt);
            }
          }
        ]
      };
    }

    // 4. sınıf: Ara Yönler ve Çapraz Hazine Rotası
    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['ara-yonler', 'kd', 'gd', 'gb', 'kb'],
      kesfet: [
        {
          sahne: { tema: 'atolye' },
          duygu: 'merakli',
          metin: 'Ana yönlerin arasında **dört ara yön** vardır: **kuzeydoğu**, **güneydoğu**, **güneybatı** ve **kuzeybatı**! Aradaki düğmelere dokunup tanı.',
          ciz(icerik) {
            const wrap = el('div', 'dz-sahne-kolon');
            const G = miniGul({ harfler: [0, 2, 4, 6] });
            const bilgi = el('span', 'dz-rozet dz-rozet-altin', 'Ara yön düğmelerine dokun!');
            const aciklama = {
              1: 'KD · Kuzeydoğu (Kuzey ile Doğu arası)',
              3: 'GD · Güneydoğu (Güney ile Doğu arası)',
              5: 'GB · Güneybatı (Güney ile Batı arası)',
              7: 'KB · Kuzeybatı (Kuzey ile Batı arası)'
            };
            for (const d of [1, 3, 5, 7]) {
              const b = el('button', 'dz-gul-harf ara tiklanir gk-dokun-ipucu', KISA[d]);
              b.type = 'button';
              G.konum(b, d, 44);
              b.addEventListener('click', () => {
                b.classList.remove('gk-dokun-ipucu');
                b.classList.add('acildi');
                G.kutu.querySelectorAll('.ara').forEach(x => x.classList.remove('gk-parla-hedef'));
                b.classList.add('gk-parla-hedef');
                bilgi.className = 'dz-rozet dz-rozet-turkuaz';
                bilgi.textContent = aciklama[d];
                cue('star', { gain: 0.45 });
              });
              G.kutu.append(b);
            }
            wrap.append(G.kutu, bilgi);
            icerik.append(wrap);
          }
        },
        {
          sahne: { tema: 'atolye' },
          duygu: 'gosteren',
          metin: 'Ara yönlerle haritada **çapraz** gidebiliriz! Örneğin **kuzeydoğu**, hem kuzeye hem doğuya doğru çapraz ilerler.',
          ciz: miniRotaSahne({ sut: 4, sat: 3, bas: [0, 2], hedef: [2, 0], animAdimlar: [1, 1], etiket: 'Kuzeydoğu → Kuzeydoğu (Çapraz!)' })
        }
      ],
      ornekler: {
        liste: [
          {
            ad: 'Kuzeydoğu ve Güneydoğu',
            svg: svg(c => c.yonOk(1, '#289693')),
            sahne: { tema: 'atolye' },
            metin: '**Kuzeydoğu** (KD) kuzey ile doğunun, **güneydoğu** (GD) güney ile doğunun arasındadır!',
            ciz(icerik) {
              const G = miniGul({ harfler: [0, 1, 2, 3, 4, 6] });
              G.harfEls[1].classList.add('gk-parla-hedef');
              G.harfEls[3].classList.add('gk-parla-hedef');
              icerik.append(G.kutu);
            }
          },
          {
            ad: 'Güneybatı ve Kuzeybatı',
            svg: svg(c => c.yonOk(5, '#E86A4A')),
            sahne: { tema: 'atolye' },
            metin: '**Güneybatı** (GB) güney ile batının, **kuzeybatı** (KB) kuzey ile batının arasındadır!',
            ciz(icerik) {
              const G = miniGul({ harfler: [0, 2, 4, 5, 6, 7] });
              G.harfEls[5].classList.add('gk-parla-hedef');
              G.harfEls[7].classList.add('gk-parla-hedef');
              icerik.append(G.kutu);
            }
          },
          {
            ad: 'Çapraz Hazine Rotası',
            svg: svg(c => c.gemi()),
            sahne: { tema: 'atolye' },
            metin: 'Gemimiz önce **kuzeydoğuya**, sonra **güneydoğuya** çapraz süzülerek sandığı buldu!',
            ciz: miniRotaSahne({ sut: 4, sat: 3, bas: [0, 2], hedef: [3, 1], kayalar: [[1, 2], [2, 2]], izler: [[0, 2, 1], [1, 1, 1], [2, 0, 3]], etiket: 'KD → KD → GD' })
          }
        ]
      },
      rehberli: [
        {
          metin: 'Kuzey ile doğunun arasındaki ara yön hangisidir?',
          sahne: { tema: 'atolye' },
          secenekler: ['Kuzeydoğu', 'Kuzeybatı', 'Güneydoğu', 'Güneybatı'],
          ipucu: 'Kuzey (K) yukarıda, Doğu (D) sağda! Parlayan **KD** ikisinin tam ortasındadır.',
          ovgu: 'Harika! Kuzey ile doğunun arası kuzeydoğudur!',
          ciz(icerik) {
            const G = miniGul({ harfler: [0, 1, 2, 4, 6] });
            icerik.append(G.kutu);
            return {
              ipucuGoster() { G.harfEls[1].classList.add('gk-parla-hedef'); },
              dogruGoster() { G.harfEls[1].classList.add('gk-parla-hedef'); }
            };
          }
        },
        {
          metin: 'Pusula gülünde önce **KD (Kuzeydoğu)**, sonra **GB (Güneybatı)** yuvasına dokun!',
          tur: 'ozel',
          sahne: { tema: 'atolye' },
          ipucu: 'Önce K ile D arasındaki sağ üst yuvaya (**KD**), sonra G ile B arasındaki sol alt yuvaya (**GB**) dokun!',
          ovgu: 'Muhteşem! İki ara yönün yerini de tam buldun!',
          kur(alan, icerik, ctx) {
            const wrap = el('div', 'dz-sahne-kolon');
            const G = miniGul({ harfler: [0, 2, 4, 6] });
            const hedefler = [1, 5];
            let sira = 0;
            const durum = el('span', 'dz-rozet dz-rozet-altin', 'Sıradaki: KD (Kuzeydoğu) yuvasına dokun!');
            const yuvalar = {};
            for (const d of [1, 3, 5, 7]) {
              const b = el('button', 'dz-gul-yuva', '?');
              b.type = 'button';
              G.konum(b, d, 44);
              b.setAttribute('aria-label', buyuk(YON[d]) + ' yuvası');
              b.addEventListener('click', () => {
                if (sira >= hedefler.length) return;
                const beklenen = hedefler[sira];
                if (d === beklenen) {
                  b.textContent = KISA[d];
                  b.classList.add('dolu');
                  b.classList.remove('gk-parla-hedef');
                  cue('star', { gain: 0.5 });
                  sira++;
                  if (sira === 1) {
                    durum.textContent = 'Harika! Şimdi GB (Güneybatı) yuvasına dokun!';
                  } else {
                    durum.className = 'dz-rozet dz-rozet-yesil';
                    durum.textContent = 'KD ve GB tamam!';
                    ctx.dogruYap('Muhteşem! İki ara yönün yerini de tam buldun!');
                  }
                } else {
                  b.classList.add('gk-sars');
                  setTimeout(() => b.classList.remove('gk-sars'), 450);
                  yuvalar[beklenen].classList.add('gk-parla-hedef');
                  ctx.ipucuVer(beklenen === 1
                    ? 'KD, kuzey (K) ile doğunun (D) arasındadır! Parlayan sağ üst yuvaya dokun.'
                    : 'GB, güney (G) ile batının (B) arasındadır! Parlayan sol alt yuvaya dokun.');
                }
              });
              G.kutu.append(b);
              yuvalar[d] = b;
            }
            wrap.append(G.kutu, durum);
            icerik.append(wrap);
          }
        }
      ]
    };
  }

  /* =====================================================================
     5. KROKİ (4. Sınıf, id: 'kroki')
     ===================================================================== */
  function krokiModulu() {
    const miniKroki = (yerlesim, vurguHucre = null) => (icerik) => {
      const c = C();
      const wrap = el('div', 'dz-sahne-kolon');
      const grid = el('div', 'dz-kroki-grid');
      grid.append(el('span', 'dz-kuzey-mini', c.yonOk(0, '#D94536') + '<b>K</b>'));
      for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
          const cell = el('div', 'dz-kroki-cell');
          const item = yerlesim.find(([ix, iy]) => ix === x && iy === y);
          if (item) {
            cell.innerHTML = c.krokiSimge(item[2]) + '<small>' + item[3] + '</small>';
            if (item[2] === 'okul') cell.classList.add('okul');
          }
          if (vurguHucre && vurguHucre[0] === x && vurguHucre[1] === y) cell.classList.add('gk-parla-hedef');
          grid.append(cell);
        }
      }
      wrap.append(grid);
      icerik.append(wrap);
    };

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['kroki', 'kd', 'gd', 'gb', 'kb'],
      kesfet: [
        {
          sahne: { tema: 'atolye' },
          duygu: 'merakli',
          metin: '**Kroki**, bir yerin **kuşbakışı**, yani tam yukarıdan çizilmiş basit planıdır! Ölçeksiz ve sadedir; yolları ve binaları kolayca gösterir.',
          ciz(icerik) {
            const c = C();
            const wrap = el('div', 'dz-kart-ikili');
            wrap.innerHTML = '<div class="dz-kroki-ornek-kutu">' + c.krokiOrnek('on') + '<span class="dz-rozet dz-rozet-krem">Önden görünüm</span></div>' +
              '<div class="dz-ok-bag">' + c.yonOk(2, '#289693') + '</div>' +
              '<div class="dz-kroki-ornek-kutu vurgu">' + c.krokiOrnek('kroki') + '<span class="dz-rozet dz-rozet-yesil">Kroki (Kuşbakışı)</span></div>';
            icerik.append(wrap);
          }
        },
        {
          sahne: { tema: 'atolye' },
          duygu: 'gosteren',
          metin: 'Krokideki **kuzey okuna** bakarak yerleri söyleriz! Örneğin bu krokide park, okulun **kuzeydoğusundadır**.',
          ciz: miniKroki([[1, 1, 'okul', 'Okul'], [2, 0, 'park', 'Park (KD)']], [2, 0])
        }
      ],
      ornekler: {
        liste: [
          {
            ad: 'Mahalle Krokisi',
            svg: svg(c => c.krokiOrnek('kroki')),
            sahne: { tema: 'atolye' },
            metin: 'Bu bir **krokidir**! Sokaklar, okul, park ve evler tam yukarıdan basit şekillerle çizilmiş.',
            ciz(icerik) {
              const c = C();
              icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-kroki-ornek-kutu buyuk vurgu">' + c.krokiOrnek('kroki') + '</div><span class="dz-rozet dz-rozet-yesil">Kuşbakışı basit plan = Kroki!</span>'));
            }
          },
          {
            ad: 'Önden Ev (Kroki Değil)',
            svg: svg(c => c.krokiOrnek('on')),
            sahne: { tema: 'gunduz' },
            metin: 'Bu resim bir **kroki değildir**! Çünkü eve yukarıdan değil, önden bakılarak çizilmiş.',
            ciz(icerik) {
              const c = C();
              icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-kroki-ornek-kutu buyuk">' + c.krokiOrnek('on') + '</div><span class="dz-rozet dz-rozet-altin">Önden çizim kroki değildir!</span>'));
            }
          },
          {
            ad: 'Okulun Kuzeydoğusu',
            svg: svg(c => c.krokiSimge('park')),
            sahne: { tema: 'atolye' },
            metin: 'Ortada okul var. Park sağ üstte, yani okulun **kuzeydoğusunda**! Ev ise sol altta, **güneybatısında**.',
            ciz: miniKroki([[1, 1, 'okul', 'Okul'], [2, 0, 'park', 'Park (KD)'], [0, 2, 'ev', 'Ev (GB)']])
          }
        ]
      },
      rehberli: [
        {
          metin: 'Bu üç çizimden hangisi bir **krokidir**? Dokunup seç!',
          sahne: { tema: 'atolye' },
          secenekler: [
            { svg: svg(c => c.krokiOrnek('kroki')), metin: 'Kuşbakışı plan', dogru: true },
            { svg: svg(c => c.krokiOrnek('on')), metin: 'Önden ev' },
            { svg: svg(c => c.krokiOrnek('manzara')), metin: 'Dağ manzarası' }
          ],
          ipucu: 'Kroki tam yukarıdan, yani kuşbakışı çizilir! Yolların ve çatıların yukarıdan göründüğü çizimi seç.',
          ovgu: 'Harika! İşte kuşbakışı çizilmiş mahalle krokisi!',
          ciz(icerik) {
            const c = C();
            const kutu = el('div', 'dz-sahne-kolon');
            kutu.innerHTML = '<div class="dz-kart-ikili">' +
              '<div class="dz-kutu-ikon">' + c.krokiSimge('okul') + '<span>Okul</span></div>' +
              '<div class="dz-kutu-ikon">' + c.krokiSimge('park') + '<span>Park</span></div>' +
              '<div class="dz-kutu-ikon">' + c.krokiSimge('cami') + '<span>Cami</span></div>' +
              '</div><span class="dz-rozet dz-rozet-turkuaz">Aşağıdan kuşbakışı çizilmiş olanı seç!</span>';
            icerik.append(kutu);
            return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
          }
        },
        {
          metin: 'Şimdi birlikte yerleştirelim! **Camiyi** okulun **güneydoğusuna (GD)** koymak için doğru kareye dokun.',
          tur: 'ozel',
          sahne: { tema: 'atolye' },
          ipucu: 'Güneydoğu, güney (aşağı) ile doğunun (sağ) arasıdır! Parlayan sağ alt kareye dokun.',
          ovgu: 'Süper! Camiyi okulun güneydoğusuna tam yerleştirdin!',
          kur(alan, icerik, ctx) {
            const c = C();
            const grid = el('div', 'dz-kroki-grid');
            grid.append(el('span', 'dz-kuzey-mini', c.yonOk(0, '#D94536') + '<b>K</b>'));
            let bitti = false, hedefBtn = null;
            for (let y = 0; y < 3; y++) {
              for (let x = 0; x < 3; x++) {
                if (x === 1 && y === 1) {
                  const ok = el('div', 'dz-kroki-cell okul', c.krokiSimge('okul') + '<small>Okul</small>');
                  grid.append(ok);
                  continue;
                }
                const b = el('button', 'dz-kroki-cell btn');
                b.type = 'button';
                b.setAttribute('aria-label', (y + 1) + '. sıra, ' + (x + 1) + '. kare');
                if (x === 2 && y === 2) hedefBtn = b;
                b.addEventListener('click', () => {
                  if (bitti) return;
                  if (x === 2 && y === 2) {
                    bitti = true;
                    b.innerHTML = c.krokiSimge('cami') + '<small>Cami</small>';
                    b.classList.add('dogru');
                    b.classList.remove('gk-parla-hedef');
                    cue('star', { gain: 0.55 });
                    ctx.dogruYap('Süper! Camiyi okulun güneydoğusuna tam yerleştirdin!');
                  } else {
                    b.classList.add('gk-sars');
                    setTimeout(() => b.classList.remove('gk-sars'), 450);
                    hedefBtn?.classList.add('gk-parla-hedef');
                    ctx.ipucuVer('Güneydoğu, güney (aşağı) ile doğunun (sağ) arasıdır! Parlayan sağ alt kareye dokun.');
                  }
                });
                grid.append(b);
              }
            }
            icerik.append(grid);
          }
        }
      ]
    };
  }

  function modul(adimId, g = 4) {
    if (adimId === 'pusula') return pusulaModulu(g);
    if (adimId === 'papagan') return papaganModulu(g);
    if (adimId === 'doga') return dogaModulu(g);
    if (adimId === 'rota') return rotaModulu(g);
    if (adimId === 'kroki' && g === 4) return krokiModulu();
    return null;
  }

  // tools/turkce_metinler.js için bütün seslendirilen Türkçe metinleri döndürür (DOM gerektirmez).
  function metinler() {
    const out = new Set();
    const ekle = m => { if (m) out.add(m); };
    for (const g of [2, 3, 4]) {
      for (const id of ['pusula', 'papagan', 'doga', 'rota', 'kroki']) {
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
    // 4. sınıf ara yön özel rehberli görevindeki dinamik ipuçları
    ekle('KD, kuzey (K) ile doğunun (D) arasındadır! Parlayan sağ üst yuvaya dokun.');
    ekle('GB, güney (G) ile batının (B) arasındadır! Parlayan sol alt yuvaya dokun.');
    return [...out];
  }

  return { modul, metinler };
})();
if (typeof window !== 'undefined') window.denizDersler = denizDersler;
if (typeof globalThis !== 'undefined') globalThis.denizDersler = denizDersler;
