// Genel Kültür Koyu · Paralar ve Ölçme Adası (Ada Çarşısı): 5 mikro-bölümün 4 aşamalı pedagojik modülleri (window.pazarDersler).
// Her mikro-bölüm motor.js üzerinden gkMotor.calistir(...) ile çalışır:
//   0 Keşfet      2–3 kısa, etkileşimli sahne
//   1 Örnekler    sınıfa uygun 3–4 günlük hayat örneği (sıfır emoji)
//   2 Birlikte    2–3 cezasız rehberli görev (seçenekli + elle etkileşimli; yanlışta sahnede görsel ipucu parlar)
//   3 Pekiştirme  pazar.js içindeki oyunlar (#kz-oyun içinde 4 aşamalı şeritle kesintisiz bağlanır).
const pazarDersler = (() => {
  const C = () => (typeof cizim !== 'undefined' ? cizim : (typeof window !== 'undefined' ? window.cizim : null));
  const S = () => (typeof gkSanat !== 'undefined' ? gkSanat : (typeof window !== 'undefined' ? window.gkSanat : null));
  const cue = (ad, o) => { try { if (typeof playCue === 'function') playCue(ad, o); } catch {} };
  const svg = fn => { const c = C(); return c ? fn(c) : ''; };
  const ikon = ad => { const s = S(); return s ? s.ikon(ad) : ''; };

  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };

  const paraYaz = k => {
    const l = Math.floor(k / 100), kr = k % 100;
    return (l ? l + ' lira' : '') + (l && kr ? ' ' : '') + (kr ? kr + ' kuruş' : '') || '0 lira';
  };

  const gramYaz = g => g >= 1000 && g % 1000 === 0
    ? (g / 1000) + ' kg'
    : g > 1000 ? Math.floor(g / 1000) + ' kg ' + (g % 1000) + ' g' : g + ' g';

  const ic = (s, x, y, w, h) => s.replace('<svg class=', '<svg x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" class=');

  // Ders sahneleri için sade, okunaklı pirinç terazi (animasyonlu kol + kefe)
  function miniTerazi({ solG = 1000, sagG = 0, solTur = 'elma', sagGrams = [], solEtiket = '1 kg elma', sagEtiket = 'Boş' } = {}) {
    const c = C();
    if (c?.temali?.('pazar')) return canliTerazi(c, { solG, sagG, solTur, sagGrams, solEtiket, sagEtiket });
    const kap = el('div', 'pz-terazi');
    const PIRINC = '#F0C252', KOYU = '#4A3222', ACIK = '#FFF0B0';
    const kefe = (taraf) => '<g class="kefe ' + taraf + '">' +
      '<line x1="0" y1="2" x2="-48" y2="66" stroke="#6E4A1E" stroke-width="2.2" stroke-linecap="round"/>' +
      '<line x1="0" y1="2" x2="48" y2="66" stroke="#6E4A1E" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle r="4.5" fill="' + ACIK + '" stroke="' + KOYU + '" stroke-width="2"/>' +
      '<ellipse cy="68" rx="56" ry="9" fill="#C99232" stroke="' + KOYU + '" stroke-width="2.2"/>' +
      '<g class="icerik"></g>' +
      '<path d="M-56 68A56 9 0 0 0 56 68Q48 88 0 91Q-48 88-56 68Z" fill="' + PIRINC + '" stroke="' + KOYU + '" stroke-width="2.2"/>' +
      '<path d="M-40 76Q0 85 40 76" stroke="' + ACIK + '" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>' +
      '<text class="kefe-etiket" y="109" text-anchor="middle" font-size="12.5" font-weight="900" fill="#4A3222" font-family="Nunito,sans-serif"></text>' +
      '</g>';

    kap.innerHTML = '<svg viewBox="-190 -56 380 236" aria-hidden="true">' +
      '<ellipse cy="164" rx="88" ry="9" fill="#3B2414" opacity=".16"/>' +
      '<path d="M-76 162H76L66 146H-66Z" fill="#8C582B" stroke="' + KOYU + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<rect x="-46" y="132" width="92" height="15" rx="5" fill="' + PIRINC + '" stroke="' + KOYU + '" stroke-width="2.2"/>' +
      '<path d="M-10 134L-6 12H6L10 134Z" fill="' + PIRINC + '" stroke="' + KOYU + '" stroke-width="2.2"/>' +
      '<path d="M-2 128L-1 20" stroke="' + ACIK + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M-20-42A48 48 0 0 1 20-42L12-24A28 28 0 0 0-12-24Z" fill="#FFFDF6" stroke="' + KOYU + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M-5-44A48 48 0 0 1 5-44L3-26A28 28 0 0 0-3-26Z" fill="#C8E6C9"/>' +
      '<path class="dil" d="M-2.8 0L0-41L2.8 0Z" fill="#D94536" stroke="' + KOYU + '" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<g class="kol"><path d="M-116-4L-8-7.5H8L116-4V4L8 7.5H-8L-116 4Z" fill="' + PIRINC + '" stroke="' + KOYU + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<circle cx="-112" r="5.5" fill="' + PIRINC + '" stroke="' + KOYU + '" stroke-width="1.8"/><circle cx="112" r="5.5" fill="' + PIRINC + '" stroke="' + KOYU + '" stroke-width="1.8"/></g>' +
      kefe('sol') + kefe('sag') +
      '<circle r="9" fill="' + PIRINC + '" stroke="' + KOYU + '" stroke-width="2.2"/><circle r="3.4" fill="' + KOYU + '"/>' +
      '<g class="denge-rozet"><rect x="-38" y="-56" width="76" height="19" rx="9.5" fill="#2F9359" stroke="#FFFDF6" stroke-width="2"/>' +
      '<text y="-43" text-anchor="middle" font-size="11" font-weight="950" fill="#FFFDF6" font-family="Nunito,sans-serif">DENGEDE</text></g>' +
      '</svg>';

    const svgEl = kap.querySelector('svg');
    const diz = items => {
      if (!items.length) return '';
      const k = items.length;
      const baseW = items[0].w, baseH = items[0].h;
      const scale = Math.min(1, 94 / Math.max(1, k * baseW * 0.88));
      const w = baseW * scale, h = baseH * scale, step = w * 0.86;
      return items.map((it, j) => ic(it.s, (j - (k - 1) / 2) * step - w / 2, 70 - h, w, h)).join('');
    };
    const solUrun = (gr, tur) => {
      if (!c) return [];
      if (tur === 'karpuz') return [{ s: c.meyve('karpuz'), w: 62, h: 48 }];
      if (gr <= 500) return [{ s: c.meyve('elma'), w: 30, h: 30 }, { s: c.meyve('elma'), w: 30, h: 30 }];
      if (gr <= 1000) return [{ s: c.elmaSepeti(), w: 50, h: 42 }];
      return [{ s: c.elmaSepeti(), w: 42, h: 36 }, { s: c.elmaSepeti(), w: 42, h: 36 }];
    };

    const api = {
      kap,
      ayarla(sG, gG, sGrams, sE, gE, tur = solTur) {
        const fark = sG - gG;
        const a = fark === 0 ? 0 : Math.max(-12, Math.min(12, (fark / Math.max(sG, gG, 1)) * 18));
        const r = a * Math.PI / 180;
        svgEl.querySelector('.kol').setAttribute('transform', 'rotate(' + (-a).toFixed(2) + ')');
        svgEl.querySelector('.dil').setAttribute('transform', 'rotate(' + (-a).toFixed(2) + ')');
        svgEl.querySelector('.kefe.sol').setAttribute('transform', 'translate(' + (-112 * Math.cos(r)).toFixed(1) + ' ' + (112 * Math.sin(r)).toFixed(1) + ')');
        svgEl.querySelector('.kefe.sag').setAttribute('transform', 'translate(' + (112 * Math.cos(r)).toFixed(1) + ' ' + (-112 * Math.sin(r)).toFixed(1) + ')');
        svgEl.querySelector('.kefe.sol .icerik').innerHTML = diz(solUrun(sG, tur));
        const sagItems = c ? sGrams.map(gr => ({ s: c.agirlik(gr), w: sGrams.length <= 2 ? 42 : 34, h: sGrams.length <= 2 ? 36 : 29 })) : [];
        svgEl.querySelector('.kefe.sag .icerik').innerHTML = diz(sagItems);
        svgEl.querySelector('.kefe.sol .kefe-etiket').textContent = sE;
        svgEl.querySelector('.kefe.sag .kefe-etiket').textContent = gE;
        kap.classList.toggle('denge', sG === gG && sG > 0);
      }
    };
    api.ayarla(solG, sagG, sagGrams, solEtiket, sagEtiket, solTur);
    return api;
  }

  // Bölüm 4's painted design: the same scale as the game's (cizim.teraziCanli), its beam turned with --tilt
  function canliTerazi(c, { solG, sagG, solTur, sagGrams, solEtiket, sagEtiket }) {
    const kap = el('div', 'pz-terazi ba-terazi', c.teraziCanli());
    const svgEl = kap.querySelector('svg');
    const diz = items => {
      if (!items.length) return '';
      const k = items.length;
      const baseW = items[0].w, baseH = items[0].h;
      const scale = Math.min(1, 104 / Math.max(1, k * baseW * 0.88));
      const w = baseW * scale, h = baseH * scale, step = w * 0.86;
      return '<g transform="scale(.68)">' + items.map((it, j) => ic(it.s, (j - (k - 1) / 2) * step - w / 2, -h, w, h)).join('') + '</g>';
    };
    const solUrun = (gr, tur) => {
      if (tur === 'karpuz') return [{ s: c.meyve('karpuz'), w: 62, h: 62 }];
      if (gr <= 500) return [{ s: c.meyve('elma'), w: 34, h: 38 }, { s: c.meyve('elma'), w: 34, h: 38 }];
      if (gr <= 1000) return [{ s: c.elmaSepeti(), w: 56, h: 58 }];
      return [{ s: c.elmaSepeti(), w: 48, h: 50 }, { s: c.elmaSepeti(), w: 48, h: 50 }];
    };
    const api = {
      kap,
      ayarla(sG, gG, sGrams, sE, gE, tur = solTur) {
        const fark = sG - gG;
        const a = fark === 0 ? 0 : Math.max(-12, Math.min(12, (fark / Math.max(sG, gG, 1)) * 18));
        c.teraziEgim(svgEl, a, sG === gG && sG > 0);
        svgEl.querySelector('.kefe.sol .icerik').innerHTML = diz(solUrun(sG, tur));
        svgEl.querySelector('.kefe.sag .icerik').innerHTML = diz(sGrams.map(gr => ({ s: c.agirlik(gr), w: sGrams.length <= 2 ? 42 : 34, h: sGrams.length <= 2 ? 52 : 44 })));
        svgEl.querySelector('.kefe.sol .kefe-etiket').textContent = sE;
        svgEl.querySelector('.kefe.sag .kefe-etiket').textContent = gE;
        kap.classList.toggle('denge', sG === gG && sG > 0);
      }
    };
    api.ayarla(solG, sagG, sagGrams, solEtiket, sagEtiket, solTur);
    return api;
  }

  // Ders sahneleri için sade cam ölçü kabı (limon dilimi SVG ile, sıfır emoji)
  function miniKap({ kapasite = 1000, cizgiler = [500, 1000], birim = 'L', baslangic = 0 } = {}) {
    const c = C();
    const kap = el('div', 'pz-kap',
      '<div class="pz-kap-ic"><i class="pz-dolum"><span class="pz-limon">' + (c ? c.limonDilim() : '') + '</span></i></div>');
    const yazi = ml => birim === 'mL' ? ml + ' mL' : ml === 250 ? '¼ L' : ml === 500 ? '½ L' : ml === 1500 ? '1½ L' : (ml / 1000) + ' L';
    for (const cz of cizgiler) {
      const e = el('span', 'pz-cizgi', '<i></i><b>' + yazi(cz) + '</b>');
      e.style.bottom = (cz / kapasite * 100) + '%';
      e.dataset.ml = cz;
      kap.append(e);
    }
    const dolum = kap.querySelector('.pz-dolum');
    let miktar = 0;
    const api = {
      kap,
      get miktar() { return miktar; },
      ayarla(ml) {
        miktar = Math.max(0, Math.min(kapasite, ml));
        dolum.style.height = (miktar / kapasite * 100) + '%';
        kap.classList.toggle('dolu', miktar >= kapasite * 0.15);
      },
      isaret(ml) {
        kap.querySelectorAll('.pz-cizgi').forEach(e => e.classList.toggle('isaret', Number(e.dataset.ml) === ml));
      }
    };
    api.ayarla(baslangic);
    return api;
  }

  // Ders sahneleri için cetvel + kalem ölçüm çizimi (bas = 0 doğru, bas = 1 yanlış)
  function olcumSvg(bas = 0) {
    const c = C();
    if (c?.temali?.('pazar')) return c.cetvel({ bas, boy: 6, renk: bas === 0 ? '#2F9359' : '#D94536', cls: 'pz-olcum-svg' });
    let s = '<svg class="pz-olcum-svg" viewBox="-8 -44 256 96" aria-hidden="true">' +
      '<rect x="0" y="0" width="240" height="42" rx="5" fill="#FFF39E" stroke="#4A3222" stroke-width="2.4"/>';
    for (let i = 0; i <= 10; i++) {
      const x = 10 + i * 22;
      s += '<path d="M' + x + ' 0V' + (i % 5 ? 13 : 19) + '" stroke="#4A3222" stroke-width="' + (i % 5 ? 1.8 : 2.5) + '"/>' +
        '<text x="' + x + '" y="34" text-anchor="middle" font-size="12.5" font-weight="900" fill="' + (i === 0 ? '#176D6B' : '#4A3222') + '" font-family="Nunito,sans-serif">' + i + '</text>';
    }
    const x0 = 10 + bas * 22, x1 = x0 + 6 * 22;
    s += '<g transform="translate(0 -23)">' +
      '<rect x="' + x0 + '" y="-8" width="' + (x1 - x0 - 15) + '" height="16" rx="2" fill="#FFD148" stroke="#4A3222" stroke-width="2.2"/>' +
      '<rect x="' + x0 + '" y="-8" width="9" height="16" rx="2" fill="#F28A8A" stroke="#4A3222" stroke-width="2.2"/>' +
      '<path d="M' + (x1 - 15) + ' -8L' + x1 + ' 0L' + (x1 - 15) + ' 8Z" fill="#FFE0B2" stroke="#4A3222" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M' + (x1 - 5) + ' -2.6L' + x1 + ' 0L' + (x1 - 5) + ' 2.6Z" fill="#4A3222"/>' +
      '<path d="M' + x0 + ' 8V23M' + x1 + ' 0V23" stroke="' + (bas === 0 ? '#2F9359' : '#D94536') + '" stroke-width="2" stroke-dasharray="3 2"/></g></svg>';
    return s;
  }

  // Yakın çekim milimetre cetveli (0..3 cm arası, 2 cm = 20 mm düğme)
  function mmSvg() {
    const x0 = 14, cmW = 72, x2 = x0 + 2 * cmW;
    let s = '<svg class="pz-olcum-svg" viewBox="-6 -60 256 112" aria-hidden="true">' +
      '<rect x="0" y="0" width="244" height="44" rx="5" fill="#FFF39E" stroke="#4A3222" stroke-width="2.4"/>';
    for (let i = 0; i <= 30; i++) {
      const x = (x0 + i * (cmW / 10)).toFixed(1);
      s += '<path d="M' + x + ' 0V' + (i % 10 ? (i % 5 ? 9 : 14) : 21) + '" stroke="#4A3222" stroke-width="' + (i % 10 ? 1.2 : 2.3) + '"/>';
    }
    for (let k = 0; k <= 3; k++) {
      s += '<text x="' + (x0 + k * cmW) + '" y="36" text-anchor="middle" font-size="13" font-weight="900" fill="#4A3222" font-family="Nunito,sans-serif">' + k + ' cm</text>';
    }
    s += '<path d="M' + x0 + ' -12V0M' + x2 + ' -12V0" stroke="#D94536" stroke-width="2" stroke-dasharray="3 2"/>' +
      '<rect x="' + x0 + '" y="-40" width="' + (2 * cmW) + '" height="28" rx="14" fill="#8C66CC" stroke="#4A3222" stroke-width="2.4"/>' +
      '<rect x="' + (x0 + 6) + '" y="-34" width="' + (2 * cmW - 12) + '" height="16" rx="8" fill="none" stroke="#DFD4F5" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<circle cx="' + (x0 + 52) + '" cy="-26" r="3.4" fill="#FFFDF6"/><circle cx="' + (x0 + 92) + '" cy="-26" r="3.4" fill="#FFFDF6"/>' +
      '<text x="' + (x0 + cmW) + '" y="-47" text-anchor="middle" font-size="12" font-weight="950" fill="#4A3222" font-family="Nunito,sans-serif">2 cm = 20 mm</text></svg>';
    return s;
  }

  // Ders sahneleri için temiz mezura + kurdele (0..150 cm)
  function miniMezura({ kesili = null, tiklanir = false, onSec = null } = {}) {
    const c = C();
    const wrap = el('div', 'pz-mezura-kutu');
    const kurdele = el('div', 'pz-kurdele');
    const mezura = el('div', 'pz-mezura' + (tiklanir ? ' tiklanir' : ''));
    const PAD = 5, SPAN = 100 - PAD * 2, BOY = 150;
    const xOf = cm => PAD + (cm / BOY) * SPAN;

    const tickMap = {};
    for (let cm = 0; cm <= BOY; cm += 10) {
      const m100 = cm === 100;
      const t = el('i', 'pz-tick' + (m100 ? ' yuz' : ''));
      t.style.left = xOf(cm) + '%';
      mezura.append(t);
      if (cm % 20 === 0 || m100 || cm === 150) {
        const sp = el('span', 'pz-sayi' + (m100 ? ' yuz' : ''), String(cm));
        sp.style.left = xOf(cm) + '%';
        mezura.append(sp);
        tickMap[cm] = sp;
      }
    }
    mezura.append(el('em', 'pz-birim', 'cm'));
    const makasEl = el('div', 'pz-makas', '<small></small><span class="pz-makas-ikon">' + (c ? c.makas() : '') + '</span>');
    makasEl.hidden = true;
    mezura.append(makasEl);

    const ayarla = (cm, kes = false) => {
      makasEl.hidden = false;
      makasEl.style.left = xOf(cm) + '%';
      makasEl.querySelector('small').textContent = cm + ' cm';
      if (kes) {
        kurdele.style.setProperty('--boy', (cm / BOY * 100) + '%');
        kurdele.classList.add('kesildi');
      } else {
        kurdele.classList.remove('kesildi');
      }
    };
    if (kesili != null) ayarla(kesili, true);

    if (tiklanir) {
      const secKonum = e => {
        const r = mezura.getBoundingClientRect();
        const pct = ((e.clientX - r.left) / r.width) * 100;
        const raw = Math.max(0, Math.min(BOY, ((pct - PAD) / SPAN) * BOY));
        const cm = Math.round(raw / 10) * 10;
        ayarla(cm, false);
        onSec?.(cm);
      };
      mezura.addEventListener('pointerdown', e => { mezura.setPointerCapture(e.pointerId); secKonum(e); cue('key', { gain: 0.35 }); });
      mezura.addEventListener('pointermove', e => { if (mezura.hasPointerCapture(e.pointerId)) secKonum(e); });
    }

    wrap.append(kurdele, mezura);
    return { wrap, kurdele, mezura, tickMap, ayarla };
  }

  /* =====================================================================
     1. PARALAR VE KASA (id: 'kasa')
     ===================================================================== */
  function kasaModulu(g) {
    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Paramız **Türk lirasıdır**! Bir kısmı **madeni (bozuk) para**, bir kısmı **kâğıt paradır**. Paraların üstüne dokun, türünü ve değerini gör!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          const vitrin = el('div', 'pz-vitrin');
          const bilgi = el('span', 'dz-rozet dz-rozet-altin', 'Bir paraya dokunup incele!');

          const satirEkle = (baslik, paralar, turAd, cls) => {
            const s = el('div', 'pz-vitrin-satir');
            s.append(el('span', 'pz-vitrin-baslik', baslik));
            const icRow = el('div', 'pz-vitrin-ic');
            for (const k of paralar) {
              const b = el('button', 'pz-para-sec ' + cls, c.para(k));
              b.type = 'button';
              b.setAttribute('aria-label', paraYaz(k));
              b.addEventListener('click', () => {
                vitrin.querySelectorAll('.pz-para-sec').forEach(x => x.classList.remove('gk-parla-hedef'));
                b.classList.add('gk-parla-hedef');
                bilgi.className = 'dz-rozet dz-rozet-turkuaz';
                bilgi.textContent = paraYaz(k) + ' · ' + turAd;
                cue('tap', { gain: 0.45 });
              });
              icRow.append(b);
            }
            s.append(icRow);
            vitrin.append(s);
          };

          satirEkle('Madeni (Bozuk) Paralar', [5, 10, 25, 50, 100], 'Madeni (bozuk) para', 'madeni');
          satirEkle('Kâğıt Paralar', [500, 1000, 2000, 5000], 'Kâğıt para', 'kagit');
          wrap.append(vitrin, bilgi);
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: '**1 lira**, tam **100 kuruştur**! 1 lirayı farklı bozuk paralarla bozdurabiliriz. Düğmeye dokunup üç farklı dizilimi gör!',
        ciz(icerik, ctx) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          const pano = el('div', 'pz-denklik-kart');
          const rozet = el('span', 'dz-rozet dz-rozet-turkuaz');
          const yollar = [
            { paralar: [50, 50], yazi: '1. yol: 50 kr + 50 kr = 100 kuruş (1 TL)' },
            { paralar: [25, 25, 25, 25], yazi: '2. yol: 4 tane 25 kr = 100 kuruş (1 TL)' },
            { paralar: [50, 25, 25], yazi: '3. yol: 50 kr + 25 kr + 25 kr = 100 kuruş (1 TL)' }
          ];
          let idx = 0;
          const cizYol = () => {
            const y = yollar[idx];
            const sol = y.paralar.map(k => '<span class="pz-para-m">' + c.para(k) + '</span>').join('<b>+</b>');
            pano.innerHTML = '<div class="pz-denk-satir">' + sol + '<b>=</b><span class="pz-para-m buyuk">' + c.para(100) + '</span></div>';
            rozet.textContent = y.yazi;
          };
          cizYol();
          const btn = ctx.kabuk.buton('Başka yol gör', {
            tur: 'ikincil', ikon: 'tekrar', sinif: 'dz-mini-btn',
            onClick: () => { idx = (idx + 1) % yollar.length; cue('star', { gain: 0.45 }); cizYol(); }
          });
          wrap.append(pano, rozet, btn);
          icerik.append(wrap);
        }
      }
    ];

    if (g >= 3) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Alışverişte fazla para verince **para üstü** alırız! Verdiğimiz paradan alışveriş tutarını çıkarırız: **10 lira eksi 7 lira, 3 lira** eder!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          const kart = el('div', 'pz-denklik-kart',
            '<div class="pz-ustu-satir">' +
              '<div class="pz-adim-kutu"><small>Verilen</small><span class="pz-para-k">' + c.para(1000) + '</span></div>' +
              '<b>−</b>' +
              '<div class="pz-adim-kutu"><small>Sepet</small><span class="pz-fis-kutu">' + c.fis() + '<strong>7 TL</strong></span></div>' +
              '<b>=</b>' +
              '<div class="pz-adim-kutu vurgu"><small>Para üstü</small><span class="pz-para-grup">' + c.para(100) + c.para(100) + c.para(100) + '</span></div>' +
            '</div>');
          wrap.append(kart, el('span', 'dz-rozet dz-rozet-yesil', '10 TL − 7 TL = 3 TL para üstü!'));
          icerik.append(wrap);
        }
      });
    } else {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Paraları yan yana ekleyerek toplam kaç lira ettiğini buluruz! **5 lira**, **5 lira** ve **1 lira** yan yana gelince **11 lira** eder!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          const kart = el('div', 'pz-denklik-kart',
            '<div class="pz-denk-satir">' +
              '<span class="pz-para-k">' + c.para(500) + '</span><b>+</b>' +
              '<span class="pz-para-k">' + c.para(500) + '</span><b>+</b>' +
              '<span class="pz-para-m">' + c.para(100) + '</span><b>=</b>' +
              '<span class="pz-fis-kutu">' + c.fis() + '<strong>11 TL</strong></span>' +
            '</div>');
          wrap.append(kart, el('span', 'dz-rozet dz-rozet-yesil', '5 + 5 + 1 = 11 Türk lirası!'));
          icerik.append(wrap);
        }
      });
    }

    const ornekListe = [
      {
        ad: '1 Lirayı Üç Yolla Kur',
        svg: svg(c => c.para(100)),
        sahne: { tema: 'atolye' },
        metin: '**1 lira** her zaman **100 kuruştur**! İki 50 kuruş, dört 25 kuruş ya da bir 50 kuruş ile iki 25 kuruş hep **1 lira** eder.',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'pz-uclu-denklik',
            '<div class="pz-denk-mini"><span>' + c.para(50) + c.para(50) + '</span><b>= 1 TL</b></div>' +
            '<div class="pz-denk-mini"><span>' + c.para(25) + c.para(25) + c.para(25) + c.para(25) + '</span><b>= 1 TL</b></div>' +
            '<div class="pz-denk-mini"><span>' + c.para(50) + c.para(25) + c.para(25) + '</span><b>= 1 TL</b></div>');
          icerik.append(kutu);
        }
      },
      {
        ad: 'Fırın ve Kırtasiye Hesabı',
        svg: svg(c => c.para(1000)),
        sahne: { tema: 'atolye' },
        metin: 'Fırından ekmek, kırtasiyeden defter aldık! **10 lira**, **5 lira** ve **1 lira** yan yana gelince toplam **16 lira** eder.',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          wrap.innerHTML = '<div class="pz-denklik-kart"><div class="pz-denk-satir">' +
            '<span class="pz-para-k">' + c.para(1000) + '</span><b>+</b>' +
            '<span class="pz-para-k">' + c.para(500) + '</span><b>+</b>' +
            '<span class="pz-para-m">' + c.para(100) + '</span><b>=</b>' +
            '<span class="pz-fis-kutu">' + c.fis() + '<strong>16 TL</strong></span>' +
            '</div></div><span class="dz-rozet dz-rozet-altin">Kâğıt ve madeni paraları toplayıp toplamı bulduk!</span>';
          icerik.append(wrap);
        }
      }
    ];

    if (g >= 3) {
      ornekListe.push({
        ad: 'Market Para Üstü',
        svg: svg(c => c.para(2000)),
        sahne: { tema: 'atolye' },
        metin: 'Market sepeti **14 lira** tuttu, kasaya **20 lira** verdik. **20 eksi 14 eşittir 6 lira** para üstü alırız!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          wrap.innerHTML = '<div class="pz-denklik-kart"><div class="pz-ustu-satir">' +
            '<div class="pz-adim-kutu"><small>Verilen</small><span class="pz-para-k">' + c.para(2000) + '</span></div>' +
            '<b>−</b>' +
            '<div class="pz-adim-kutu"><small>Sepet</small><span class="pz-fis-kutu">' + c.fis() + '<strong>14 TL</strong></span></div>' +
            '<b>=</b>' +
            '<div class="pz-adim-kutu vurgu"><small>Para üstü (6 TL)</small><span class="pz-para-grup kagitli">' + c.para(500) + c.para(100) + '</span></div>' +
            '</div></div><span class="dz-rozet dz-rozet-turkuaz">20 TL − 14 TL = 6 TL para üstü!</span>';
          icerik.append(wrap);
        }
      });
    }

    ornekListe.push({
      ad: 'Osmanlı’da Sadaka Taşı',
      svg: svg(c => c.sadakaTasi()),
      sahne: { tema: 'atolye' },
      metin: 'Osmanlı’da çarşı ve cami avlularında **sadaka taşı** vardı. İmkânı olan para bırakır, ihtiyacı olan yalnızca **ihtiyacı kadarını** alırdı!',
      ciz(icerik) {
        const c = C();
        const wrap = el('div', 'pz-sahne-satir');
        wrap.innerHTML = '<div class="pz-tas-kutu">' + c.sadakaTasi() + '</div>' +
          '<div class="pz-bilgi-not"><strong>Sadaka Taşı</strong><p>Kimse kimseyi incitmeden yardımlaşırdı. İhtiyacı olan yalnızca ihtiyacı kadarını alırdı.</p></div>';
        icerik.append(wrap);
      }
    });

    const rehberli = [
      {
        metin: 'Birlikte deneyelim! Aşağıdakilerden hangisi **kâğıt paradır**?',
        sahne: { tema: 'atolye' },
        secenekler: [
          { svg: svg(c => c.para(2000)), metin: '20 lira', dogru: true },
          { svg: svg(c => c.para(100)), metin: '1 lira' },
          { svg: svg(c => c.para(50)), metin: '50 kuruş' }
        ],
        ipucu: 'Madeni paralar yuvarlak metaldir. Dikdörtgen olan **20 lira** bir kâğıt paradır!',
        ovgu: 'Harika! 20 lira bir kâğıt paradır!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          const kasaEl = el('div', 'pz-kasa-orta', c.kasa());
          wrap.append(kasaEl, el('span', 'dz-rozet dz-rozet-altin', 'Kâğıt paralar dikdörtgen ve renklidir!'));
          icerik.append(wrap);
          return { ipucuGoster() { kasaEl.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: 'Sadece **50 kuruşluklarla** tepsiye tam **1 lira** koy ve Kontrol Et’e dokun!',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: '1 lira tam **100 kuruştur**! İki tane 50 kuruş koyunca tam 1 lira eder.',
        ovgu: 'Süper! İki tane 50 kuruş, tam 100 kuruş yani 1 lira eder!',
        kur(alan, icerik, ctx) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          const hedefRozet = el('span', 'dz-rozet dz-rozet-altin', 'Hedef: 1 lira (100 kuruş)');
          const tepsi = el('div', 'pz-mini-tepsi');
          const durum = el('span', 'dz-rozet dz-rozet-turkuaz', 'Tepside: 0 lira');
          wrap.append(hedefRozet, tepsi, durum);
          icerik.append(wrap);

          let konan = [], bitti = false;
          const cizTepsi = () => {
            tepsi.replaceChildren();
            if (!konan.length) tepsi.append(el('span', 'pz-tepsi-bos', '50 kuruş ekle!'));
            else konan.forEach(k => tepsi.append(el('span', 'pz-para-m', c.para(k))));
            durum.textContent = 'Tepside: ' + paraYaz(konan.reduce((a, b) => a + b, 0));
          };
          cizTepsi();

          const satir = el('div', 'dz-kontrol-satir');
          const ekleBtn = el('button', 'gk-btn gk-btn-ikincil pz-para-ekle', '<span class="pz-btn-para">' + c.para(50) + '</span><span>+ 50 kuruş</span>');
          ekleBtn.type = 'button';
          ekleBtn.addEventListener('click', () => {
            if (bitti || konan.length >= 6) return;
            konan.push(50); cue('key', { gain: 0.45 }); cizTepsi();
          });
          satir.append(
            ekleBtn,
            ctx.kabuk.buton('Geri al', { tur: 'ikincil', ikon: 'geri', onClick: () => { if (!bitti && konan.length) { konan.pop(); cue('erase', { gain: 0.35 }); cizTepsi(); } } }),
            ctx.kabuk.buton('Kontrol Et', {
              tur: 'birincil', ikonSag: 'tik',
              onClick: () => {
                if (bitti) return;
                const t = konan.reduce((a, b) => a + b, 0);
                if (t === 100) {
                  bitti = true;
                  durum.className = 'dz-rozet dz-rozet-yesil';
                  durum.textContent = '100 kuruş = 1 lira! Tam isabet!';
                  ctx.dogruYap('Süper! İki tane 50 kuruş, tam 100 kuruş yani 1 lira eder!');
                } else if (t < 100) {
                  hedefRozet.classList.add('gk-parla-hedef');
                  ctx.ipucuVer('Şu an tepside ' + paraYaz(t) + ' var! 1 lira için 100 kuruş gerekli, biraz daha 50 kuruş ekle.');
                } else {
                  hedefRozet.classList.add('gk-parla-hedef');
                  ctx.ipucuVer('Tepside ' + paraYaz(t) + ' oldu, biraz fazla! 1 lira iki tane 50 kuruştur; fazlasını geri al.');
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
        metin: 'Sepet **7 lira** tuttu, müşteri **10 lira** verdi! Tepsiye **para üstünü** koy ve Kontrol Et’e dokun.',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: '10 liradan 7 lirayı çıkarınca **3 lira** kalır! Tepsiye tam 3 lira koy.',
        ovgu: 'Aferin! 10 eksi 7 eşittir 3 lira para üstü!',
        kur(alan, icerik, ctx) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          const etiket = el('div', 'pz-fis-ikili',
            '<span>' + c.fis() + '<b>Sepet: 7 lira</b></span><i>→</i><span>' + c.para(1000) + '<b>Verilen: 10 lira</b></span>');
          const tepsi = el('div', 'pz-mini-tepsi');
          const durum = el('span', 'dz-rozet dz-rozet-turkuaz', 'Para üstü tepsisi: 0 lira');
          wrap.append(etiket, tepsi, durum);
          icerik.append(wrap);

          let konan = [], bitti = false;
          const cizTepsi = () => {
            tepsi.replaceChildren();
            if (!konan.length) tepsi.append(el('span', 'pz-tepsi-bos', 'Para üstünü buraya koy'));
            else konan.forEach(k => tepsi.append(el('span', k > 100 ? 'pz-para-k kucuk' : 'pz-para-m', c.para(k))));
            durum.textContent = 'Para üstü tepsisi: ' + paraYaz(konan.reduce((a, b) => a + b, 0));
          };
          cizTepsi();

          const satir = el('div', 'dz-kontrol-satir');
          for (const k of [100, 500]) {
            const b = el('button', 'gk-btn gk-btn-ikincil pz-para-ekle', '<span class="pz-btn-para' + (k > 100 ? ' kagit' : '') + '">' + c.para(k) + '</span><span>+ ' + paraYaz(k) + '</span>');
            b.type = 'button';
            b.addEventListener('click', () => {
              if (bitti || konan.length >= 6) return;
              konan.push(k); cue('key', { gain: 0.45 }); cizTepsi();
            });
            satir.append(b);
          }
          satir.append(
            ctx.kabuk.buton('Geri al', { tur: 'ikincil', ikon: 'geri', onClick: () => { if (!bitti && konan.length) { konan.pop(); cue('erase', { gain: 0.35 }); cizTepsi(); } } }),
            ctx.kabuk.buton('Kontrol Et', {
              tur: 'birincil', ikonSag: 'tik',
              onClick: () => {
                if (bitti) return;
                const t = konan.reduce((a, b) => a + b, 0);
                if (t === 300) {
                  bitti = true;
                  durum.className = 'dz-rozet dz-rozet-yesil';
                  durum.textContent = '3 lira para üstü! Tam isabet!';
                  ctx.dogruYap('Aferin! 10 eksi 7 eşittir 3 lira para üstü!');
                } else {
                  etiket.classList.add('gk-parla-hedef');
                  ctx.ipucuVer('Şu an tepside ' + paraYaz(t) + ' var! 10 liradan 7 lirayı çıkarınca **3 lira** kalır; tam 3 lira koy.');
                }
              }
            })
          );
          alan.append(satir);
        }
      });
    }

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['madeni-kagit', 'lira-kurus', 'para-say', 'para-ustu', 'sadaka-tasi'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  /* =====================================================================
     2. KÜTLE VE TERAZİ (id: 'terazi')
     ===================================================================== */
  function teraziModulu(g) {
    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Nesnelerin kütlesini **terazi** ile ölçeriz; birimi **kilogramdır**. İki kefe eşit olunca terazi **dengede** durur! Düğmeye dokunup **1 kilogramlık ağırlık** koy.',
        ciz(icerik, ctx) {
          const wrap = el('div', 'pz-sahne-kolon');
          const T = miniTerazi({ solG: 1000, sagG: 0, solEtiket: '1 kg elma', sagEtiket: 'Boş' });
          let kondu = false;
          const btn = ctx.kabuk.buton('1 kg ağırlık koy', {
            tur: 'birincil', ikon: 'ileri', sinif: 'dz-mini-btn',
            onClick: () => {
              kondu = !kondu;
              T.ayarla(1000, kondu ? 1000 : 0, kondu ? [1000] : [], '1 kg elma', kondu ? '1 kg ağırlık' : 'Boş');
              btn.querySelector('.gk-btn-yazi').textContent = kondu ? 'Ağırlığı kaldır' : '1 kg ağırlık koy';
              cue(kondu ? 'star' : 'tap', { gain: 0.45 });
            }
          });
          wrap.append(T.kap, btn);
          icerik.append(wrap);
        }
      }
    ];

    if (g >= 3) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: '**1 kilogram**, tam **1000 gramdır**! Yarım kilogram **500 gram**, çeyrek kilogram ise **250 gramdır**.',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'pz-uclu-denklik',
            '<div class="pz-denk-mini agirlik"><span>' + c.agirlik(1000) + '</span><b>= 1000 g</b></div>' +
            '<div class="pz-denk-mini agirlik"><span>' + c.agirlik(500) + c.agirlik(500) + '</span><b>= 1 kg (2 yarım)</b></div>' +
            '<div class="pz-denk-mini agirlik"><span>' + c.agirlik(250) + c.agirlik(250) + c.agirlik(250) + c.agirlik(250) + '</span><b>= 1 kg (4 çeyrek)</b></div>');
          icerik.append(kutu);
        }
      });
    }

    kesfet.push({
      sahne: { tema: 'atolye' },
      duygu: 'gosteren',
      metin: 'Kur’an-ı Kerim, ölçüyü ve tartıyı **tam yapmamızı**, kimseyi aldatmamamızı öğütler! Dürüst satıcı teraziyi her zaman dengede tutar.',
      ciz(icerik) {
        const wrap = el('div', 'pz-sahne-kolon');
        const T = miniTerazi({ solG: 1000, sagG: 1000, sagGrams: [1000], solEtiket: '1 kg elma', sagEtiket: '1 kg' });
        const levha = el('div', 'pz-levha', '“Ölçtüğünüz zaman tam ölçün, doğru terazi ile tartın.”<small>İsrâ Suresi, 35</small>');
        wrap.append(T.kap, levha);
        icerik.append(wrap);
      }
    });

    const ornekListe = [
      {
        ad: 'Manavda Dengeli Terazi',
        svg: svg(c => c.teraziIkon()),
        sahne: { tema: 'atolye' },
        metin: 'Sol kefede **1 kilogram elma**, sağ kefede **1 kilogram ağırlık** var. İki kefe eşit olduğu için terazi tam **dengede** duruyor!',
        ciz(icerik) {
          const wrap = el('div', 'pz-sahne-kolon');
          const T = miniTerazi({ solG: 1000, sagG: 1000, sagGrams: [1000], solEtiket: '1 kg elma', sagEtiket: '1 kg' });
          wrap.append(T.kap, el('span', 'dz-rozet dz-rozet-yesil', '1 kg elma = 1 kg ağırlık (Dengede!)'));
          icerik.append(wrap);
        }
      },
      {
        ad: 'Ağır Kefe Aşağı İner',
        svg: svg(c => c.meyve('karpuz')),
        sahne: { tema: 'atolye' },
        metin: 'Sol kefede **2 kilogram karpuz**, sağ kefede **1 kilogram ağırlık** var. Karpuz daha ağır olduğu için sol kefe **aşağı indi**!',
        ciz(icerik) {
          const wrap = el('div', 'pz-sahne-kolon');
          const T = miniTerazi({ solG: 2000, sagG: 1000, solTur: 'karpuz', sagGrams: [1000], solEtiket: '2 kg karpuz', sagEtiket: '1 kg' });
          wrap.append(T.kap, el('span', 'dz-rozet dz-rozet-altin', '2 kg > 1 kg · Ağır olan kefe aşağı iner!'));
          icerik.append(wrap);
        }
      },
      g >= 3 ? {
        ad: 'Yarım ve Çeyrek kg',
        svg: svg(c => c.agirlik(500)),
        sahne: { tema: 'atolye' },
        metin: 'Yarım kilogram elma **500 gram**, çeyrek kilogram elma **250 gramdır**. Küçük kütleleri **gram** ile ölçeriz!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          wrap.innerHTML = '<div class="dz-kart-ikili">' +
            '<div class="dz-kutu-ikon vurgu">' + c.agirlik(500) + '<span>Yarım kg = 500 g</span></div>' +
            '<div class="dz-kutu-ikon">' + c.agirlik(250) + '<span>Çeyrek kg = 250 g</span></div>' +
            '</div><span class="dz-rozet dz-rozet-turkuaz">1 kg = 1000 gramdır!</span>';
          icerik.append(wrap);
        }
      } : {
        ad: 'Dürüst Satıcı ve Tam Tartı',
        svg: svg(c => c.elmaSepeti()),
        sahne: { tema: 'atolye' },
        metin: 'Dürüst satıcı eksik tartmaz! Terazi ağırlık tarafına yatıksa, kefeye **elma ekleyip** teraziyi tam dengeye getirir.',
        ciz(icerik) {
          const wrap = el('div', 'pz-sahne-kolon');
          const T = miniTerazi({ solG: 1000, sagG: 1000, sagGrams: [1000], solEtiket: 'Tam 1 kg elma', sagEtiket: '1 kg' });
          wrap.append(T.kap, el('span', 'dz-rozet dz-rozet-yesil', 'Tam tartı = Dengeli terazi!'));
          icerik.append(wrap);
        }
      }
    ];

    const hedefG = g >= 3 ? 500 : 1000;
    const rehberli = [
      {
        metin: 'Teraziye dikkatlice bak! Sence terazi şu an nasıl duruyor?',
        sahne: { tema: 'atolye' },
        secenekler: ['Elma kefesi ağır', 'Terazi dengede', 'Ağırlık kefesi ağır'],
        ipucu: 'Aşağı inen kefe daha ağırdır! Sol kefedeki **elmalar** daha aşağıda duruyor.',
        ovgu: 'Harika! Aşağı inen kefe daha ağırdır, yani elma kefesi ağır!',
        ciz(icerik) {
          const T = miniTerazi({ solG: 2000, sagG: 1000, sagGrams: [1000], solEtiket: 'Elmalar', sagEtiket: '1 kg' });
          icerik.append(T.kap);
          return { ipucuGoster() { T.kap.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: g >= 3
          ? 'Sol kefede **yarım kilogram**, yani **500 gram** elma var! Sağ kefeye ağırlık koyup teraziyi dengele ve Kontrol Et’e dokun.'
          : 'Sol kefede **1 kilogram** elma var! Sağ kefeye ağırlık koyup teraziyi dengele ve Kontrol Et’e dokun.',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: g >= 3
          ? 'Yarım kilogram **500 gramdır**! İki tane 250 gramlık ağırlık koyunca terazi dengelenir.'
          : 'Sol kefede 1 kilogram elma var! Sağ kefeye **1 kilogramlık** ağırlık koyunca terazi dengelenir.',
        ovgu: g >= 3
          ? 'Süper! İki tane 250 gram eşittir 500 gram, yani yarım kilogram!'
          : 'Harika! İki kefe de 1 kilogram olunca terazi tam dengeye oturdu!',
        kur(alan, icerik, ctx) {
          const c = C();
          const T = miniTerazi({
            solG: hedefG, sagG: 0, sagGrams: [],
            solEtiket: g >= 3 ? 'Yarım kg (500 g)' : '1 kg elma',
            sagEtiket: 'Ağırlık koy'
          });
          icerik.append(T.kap);

          let konan = [], bitti = false;
          const guncelle = () => {
            const t = konan.reduce((a, b) => a + b, 0);
            T.ayarla(hedefG, t, konan, g >= 3 ? 'Yarım kg (500 g)' : '1 kg elma', t ? gramYaz(t) : 'Ağırlık koy');
          };

          const agirliklar = g >= 3 ? [250, 1000] : [1000, 2000];
          const satir = el('div', 'dz-kontrol-satir');
          for (const gr of agirliklar) {
            const b = el('button', 'gk-btn gk-btn-ikincil pz-agirlik-ekle', '<span class="pz-btn-ag">' + c.agirlik(gr) + '</span><span>+ ' + gramYaz(gr) + '</span>');
            b.type = 'button';
            b.addEventListener('click', () => {
              if (bitti || konan.length >= 4) return;
              konan.push(gr); cue('key', { gain: 0.45 }); guncelle();
            });
            satir.append(b);
          }
          satir.append(
            ctx.kabuk.buton('Geri al', { tur: 'ikincil', ikon: 'geri', onClick: () => { if (!bitti && konan.length) { konan.pop(); cue('erase', { gain: 0.35 }); guncelle(); } } }),
            ctx.kabuk.buton('Kontrol Et', {
              tur: 'birincil', ikonSag: 'tik',
              onClick: () => {
                if (bitti) return;
                const t = konan.reduce((a, b) => a + b, 0);
                if (t === hedefG) {
                  bitti = true;
                  ctx.dogruYap(g >= 3
                    ? 'Süper! İki tane 250 gram eşittir 500 gram, yani yarım kilogram!'
                    : 'Harika! İki kefe de 1 kilogram olunca terazi tam dengeye oturdu!');
                } else if (t < hedefG) {
                  ctx.ipucuVer('Kefe hâlâ hafif! Biraz daha ağırlık ekleyip teraziyi tam dengeye getir.');
                } else {
                  ctx.ipucuVer('Ağırlık kefesi fazla ağır oldu! Geri al düğmesine dokunup tam dengeye getir.');
                }
              }
            })
          );
          alan.append(satir);
        }
      }
    ];

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['kilogram', 'denge', 'dogru-tarti', 'kg-g', 'yarim-kg'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  /* =====================================================================
     3. SIVILAR VE LİTRE (id: 'limonata')
     ===================================================================== */
  function limonataModulu(g) {
    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Su, süt ve limonata gibi sıvıları **litre** ile ölçeriz! Düğmeye dokun, ölçü kabını tam **1 litre** çizgisine dolduralım.',
        ciz(icerik, ctx) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          const satir = el('div', 'pz-limon-sahne');
          const K = miniKap({ kapasite: 1000, cizgiler: [500, 1000], birim: 'L', baslangic: 0 });
          const sur = el('div', 'pz-surahi-mini', c.surahi());
          satir.append(K.kap, sur);
          let dolu = false;
          const btn = ctx.kabuk.buton('Limonata Doldur', {
            tur: 'birincil', ikon: 'ileri', sinif: 'dz-mini-btn',
            onClick: () => {
              dolu = !dolu;
              K.ayarla(dolu ? 1000 : 0);
              K.isaret(dolu ? 1000 : -1);
              sur.classList.toggle('dok', dolu);
              btn.querySelector('.gk-btn-yazi').textContent = dolu ? 'Boşalt' : 'Limonata Doldur';
              cue(dolu ? 'splash' : 'erase', { gain: 0.45 });
            }
          });
          wrap.append(satir, btn);
          icerik.append(wrap);
        }
      }
    ];

    if (g === 2) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Büyük kaplar daha çok **litre** alır! Şişe **1 litre**, sürahi **2 litre**, kova ise **3 litre** sıvı alabilir.',
        ciz(icerik) {
          const c = C();
          icerik.append(el('div', 'dz-uclu-kart',
            '<div class="dz-mini-kart">' + c.esya('sise') + '<strong>Süt Şişesi</strong><span>1 Litre</span></div>' +
            '<div class="dz-mini-kart">' + c.surahi() + '<strong>Sürahi</strong><span>2 Litre</span></div>' +
            '<div class="dz-mini-kart">' + c.esya('kova') + '<strong>Su Kovası</strong><span>3 Litre</span></div>'));
        }
      });
    }

    if (g >= 3) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'İki **yarım litre** birleşince **1 litre** eder! Dört **çeyrek litre** de tam **1 litre** eder.',
        ciz(icerik) {
          const wrap = el('div', 'pz-sahne-kolon');
          const satir = el('div', 'pz-kap-denk');
          const k1 = miniKap({ kapasite: 1000, cizgiler: [500], birim: 'L', baslangic: 500 });
          const k2 = miniKap({ kapasite: 1000, cizgiler: [500], birim: 'L', baslangic: 500 });
          const k3 = miniKap({ kapasite: 1000, cizgiler: [500, 1000], birim: 'L', baslangic: 1000 });
          k1.kap.classList.add('kucuk'); k2.kap.classList.add('kucuk'); k3.kap.classList.add('kucuk');
          satir.append(k1.kap, el('b', 'pz-isaret', '+'), k2.kap, el('b', 'pz-isaret', '='), k3.kap);
          wrap.append(satir, el('span', 'dz-rozet dz-rozet-turkuaz', '½ L + ½ L = 1 L · 4 çeyrek litre = 1 L'));
          icerik.append(wrap);
        }
      });
    }

    if (g === 4) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: '**1 litre**, tam **1000 mililitredir**! Yarım litre **500 mililitre**, çeyrek litre ise **250 mililitre** eder.',
        ciz(icerik) {
          const wrap = el('div', 'pz-sahne-satir');
          const K = miniKap({ kapasite: 1000, cizgiler: [250, 500, 750, 1000], birim: 'mL', baslangic: 1000 });
          K.isaret(1000);
          const not = el('div', 'pz-bilgi-not',
            '<strong>1 L = 1000 mL</strong>' +
            '<p>Yarım litre = <b>500 mL</b><br>Çeyrek litre = <b>250 mL</b></p>');
          wrap.append(K.kap, not);
          icerik.append(wrap);
        }
      });
    }

    const ornekListe = [
      {
        ad: '1 Litrelik Süt Şişesi',
        svg: svg(c => c.esya('sise')),
        sahne: { tema: 'atolye' },
        metin: 'Marketten aldığımız bir şişe süt çoğunlukla **1 litredir**! Süt, su ve meyve suyu litre ile ölçülür.',
        ciz(icerik) {
          const c = C();
          icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-kutu-ikon vurgu">' + c.esya('sise') + '<span>1 Litre Süt</span></div><span class="dz-rozet dz-rozet-turkuaz">Sıvıların temel birimi litredir (L)!</span>'));
        }
      },
      g >= 3 ? {
        ad: 'İki Yarım Litre = 1 L',
        svg: svg(c => c.surahi()),
        sahne: { tema: 'atolye' },
        metin: 'İki tane **yarım litrelik** ayran şişesini sürahiye dökünce tam **1 litre** ayran olur!',
        ciz(icerik) {
          const wrap = el('div', 'pz-sahne-kolon');
          const satir = el('div', 'pz-kap-denk');
          const k1 = miniKap({ kapasite: 1000, cizgiler: [500], birim: 'L', baslangic: 500 });
          const k2 = miniKap({ kapasite: 1000, cizgiler: [500], birim: 'L', baslangic: 500 });
          const k3 = miniKap({ kapasite: 1000, cizgiler: [1000], birim: 'L', baslangic: 1000 });
          k1.kap.classList.add('kucuk'); k2.kap.classList.add('kucuk'); k3.kap.classList.add('kucuk');
          satir.append(k1.kap, el('b', 'pz-isaret', '+'), k2.kap, el('b', 'pz-isaret', '='), k3.kap);
          wrap.append(satir, el('span', 'dz-rozet dz-rozet-altin', '2 yarım litre = 1 tam litre!'));
          icerik.append(wrap);
        }
      } : {
        ad: 'Sürahide 2 L Limonata',
        svg: svg(c => c.surahi()),
        sahne: { tema: 'atolye' },
        metin: 'Ailece içmek için hazırlanan büyük bir sürahi limonata **2 litre** alabilir!',
        ciz(icerik) {
          const c = C();
          icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-kart-ikili"><div class="dz-kutu-ikon vurgu">' + c.surahi() + '<span>2 Litre</span></div><div class="dz-kutu-ikon">' + c.esya('sise') + '<span>1 L + 1 L</span></div></div><span class="dz-rozet dz-rozet-altin">Büyük sürahiler birden fazla litre alır!</span>'));
        }
      },
      g === 4 ? {
        ad: 'Bardak ve Kaşık (mL)',
        svg: svg(c => c.esya('bardak')),
        sahne: { tema: 'atolye' },
        metin: 'Az miktardaki sıvıları **mililitre** ile ölçeriz! Bir su bardağı yaklaşık **250 mililitre**, dört bardak ise **1000 mililitre**, yani **1 litre** eder.',
        ciz(icerik) {
          const c = C();
          icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-kart-ikili"><div class="dz-kutu-ikon vurgu">' + c.esya('bardak') + '<span>250 mL</span></div><div class="dz-kutu-ikon">' + c.esya('kasik') + '<span>Şurup (mL)</span></div></div><span class="dz-rozet dz-rozet-turkuaz">4 × 250 mL = 1000 mL = 1 L</span>'));
        }
      } : {
        ad: 'Kovadaki 3 Litre Su',
        svg: svg(c => c.esya('kova')),
        sahne: { tema: 'atolye' },
        metin: 'Bahçeyi sulamak için doldurduğumuz su kovası **3 litre** su alır! Büyük kaplar daha çok litre taşır.',
        ciz(icerik) {
          const c = C();
          icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-kutu-ikon vurgu">' + c.esya('kova') + '<span>3 Litre Su</span></div><span class="dz-rozet dz-rozet-turkuaz">Kovadaki suyu litre (L) ile ölçeriz!</span>'));
        }
      }
    ];

    const kapHedef = g === 2 ? 1000 : 500;
    const kapAyar = g === 2
      ? { kapasite: 2000, cizgiler: [1000, 2000], birim: 'L', adim: 500, adimYazi: '+ ½ litre' }
      : g === 3
        ? { kapasite: 2000, cizgiler: [500, 1000, 1500, 2000], birim: 'L', adim: 500, adimYazi: '+ ½ litre' }
        : { kapasite: 1000, cizgiler: [250, 500, 750, 1000], birim: 'mL', adim: 250, adimYazi: '+ 250 mL' };

    const rehberli = [
      {
        metin: 'Su, süt ve meyve suyu gibi sıvıları hangi birimle ölçeriz?',
        sahne: { tema: 'atolye' },
        secenekler: ['Litre', 'Kilogram', 'Metre'],
        ipucu: 'Kilogram ağırlığı, metre uzunluğu ölçer. Sıvılar ise **litre** ile ölçülür!',
        ovgu: 'Harika! Sıvıları litre ile ölçeriz!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'dz-kart-ikili',
            '<div class="dz-kutu-ikon">' + c.surahi() + '<span>Limonata</span></div>' +
            '<div class="dz-kutu-ikon">' + c.esya('sise') + '<span>Süt</span></div>');
          icerik.append(wrap);
          return { ipucuGoster() { wrap.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: g === 2
          ? 'Ölçü kabını tam **1 litre** çizgisine doldur ve Kontrol Et’e dokun!'
          : g === 3
            ? 'Ölçü kabını tam **yarım litre** çizgisine doldur ve Kontrol Et’e dokun!'
            : 'Ölçü kabını tam **500 mililitre**, yani **yarım litre** çizgisine doldur ve Kontrol Et’e dokun!',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: 'Parlayan çizgiye dikkat et! Tam o çizgiye gelince Kontrol Et’e dokun.',
        ovgu: g === 2
          ? 'Süper! Kabı tam 1 litre çizgisine doldurdun!'
          : g === 3
            ? 'Süper! Kabı tam yarım litre çizgisine doldurdun!'
            : 'Süper! 500 mililitre tam yarım litredir!',
        kur(alan, icerik, ctx) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          const K = miniKap({ kapasite: kapAyar.kapasite, cizgiler: kapAyar.cizgiler, birim: kapAyar.birim, baslangic: 0 });
          wrap.append(K.kap);
          icerik.append(wrap);

          let bitti = false;
          const satir = el('div', 'dz-kontrol-satir');
          const dokBtn = el('button', 'gk-btn gk-btn-ikincil pz-damla-btn', '<span class="pz-btn-damla">' + c.damla() + '</span><span>' + kapAyar.adimYazi + '</span>');
          dokBtn.type = 'button';
          dokBtn.addEventListener('click', () => {
            if (bitti) return;
            K.ayarla(Math.min(kapAyar.kapasite, K.miktar + kapAyar.adim));
            cue('splash', { gain: 0.35 });
          });
          satir.append(
            dokBtn,
            ctx.kabuk.buton('Boşalt', { tur: 'ikincil', ikon: 'tekrar', onClick: () => { if (!bitti) { K.ayarla(0); cue('erase', { gain: 0.35 }); } } }),
            ctx.kabuk.buton('Kontrol Et', {
              tur: 'birincil', ikonSag: 'tik',
              onClick: () => {
                if (bitti) return;
                if (K.miktar === kapHedef) {
                  bitti = true;
                  K.isaret(kapHedef);
                  ctx.dogruYap(g === 2
                    ? 'Süper! Kabı tam 1 litre çizgisine doldurdun!'
                    : g === 3
                      ? 'Süper! Kabı tam yarım litre çizgisine doldurdun!'
                      : 'Süper! 500 mililitre tam yarım litredir!');
                } else {
                  K.isaret(kapHedef);
                  if (K.miktar < kapHedef) ctx.ipucuVer('Biraz daha limonata ekle! Parlayan çizgiye ulaşmalısın.');
                  else ctx.ipucuVer('Biraz fazla oldu! Boşalt düğmesine dokunup parlayan çizgide dur.');
                }
              }
            })
          );
          alan.append(satir);
        }
      }
    ];

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['litre', 'yarim-litre', 'l-ml'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  /* =====================================================================
     4. UZUNLUK VE CETVEL (id: 'kumas')
     ===================================================================== */
  function kumasModulu(g) {
    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Cetvelle ölçerken ölçtüğümüz şeyin ucunu her zaman **sıfıra (0)** koyarız! İki ölçümü karşılaştır.',
        ciz(icerik) {
          const wrap = el('div', 'pz-ikili-olcum',
            '<div class="pz-olcum-kart dogru">' + olcumSvg(0) + '<span class="dz-rozet dz-rozet-yesil">Doğru: 0’dan başlar (6 cm)</span></div>' +
            '<div class="pz-olcum-kart yanlis">' + olcumSvg(1) + '<span class="dz-rozet dz-rozet-altin">Yanlış: 1’den başlanmaz</span></div>');
          icerik.append(wrap);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: '**1 metre**, tam **100 santimetredir**! Düğmeye dokun, terzi makası tam **100 santimetre**, yani **1 metre** yerinden kurdeleyi kessin!',
        ciz(icerik, ctx) {
          const wrap = el('div', 'pz-sahne-kolon');
          const M = miniMezura({ kesili: null });
          let kesildi = false;
          const btn = ctx.kabuk.buton('1 metre (100 cm) kes', {
            tur: 'birincil', ikon: 'ileri', sinif: 'dz-mini-btn',
            onClick: () => {
              kesildi = !kesildi;
              if (kesildi) {
                M.ayarla(100, true);
                M.tickMap[100]?.classList.add('gk-parla-hedef');
                cue('star', { gain: 0.45 });
              } else {
                M.kurdele.classList.remove('kesildi');
                M.tickMap[100]?.classList.remove('gk-parla-hedef');
                cue('tap', { gain: 0.35 });
              }
              btn.querySelector('.gk-btn-yazi').textContent = kesildi ? 'Kurdeleyi aç' : '1 metre (100 cm) kes';
            }
          });
          wrap.append(M.wrap, btn);
          icerik.append(wrap);
        }
      }
    ];

    if (g === 4) {
      kesfet.push({
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: 'Çok küçük uzunluklar için **milimetre** kullanırız: **1 santimetre 10 milimetredir**! Uzun yolları ise **kilometre** ile ölçeriz: **1 kilometre 1000 metredir**!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'pz-ikili-olcum',
            '<div class="pz-olcum-kart">' + mmSvg() + '<span class="dz-rozet dz-rozet-turkuaz">1 cm = 10 mm · Düğme 20 mm</span></div>' +
            '<div class="pz-olcum-kart kucuk"><div class="pz-tabela-svg">' + c.esya('tabela') + '</div><span class="dz-rozet dz-rozet-altin">1 km = 1000 m · 3 km = 3000 m</span></div>');
          icerik.append(wrap);
        }
      });
    }

    const ornekListe = [
      {
        ad: 'Kalemi Sıfırdan Ölçmek',
        svg: svg(c => c.esya('kalem')),
        sahne: { tema: 'atolye' },
        metin: 'Kalemin ucunu cetvelin **0** çizgisine koyduk, diğer ucu **6**’yı gösterdi. Demek ki kalem tam **6 santimetre**!',
        ciz(icerik) {
          const wrap = el('div', 'pz-sahne-kolon');
          wrap.innerHTML = '<div class="pz-olcum-kart dogru tek">' + olcumSvg(0) + '</div><span class="dz-rozet dz-rozet-yesil">0’dan 6’ya = 6 santimetre!</span>';
          icerik.append(wrap);
        }
      },
      {
        ad: '1 Metre Kurdele (100 cm)',
        svg: svg(c => c.makas()),
        sahne: { tema: 'atolye' },
        metin: 'Terzi mezurada **100 santimetre** işaretinden kurdeleyi kesti. Çünkü **1 metre**, **100 santimetreye** eşittir!',
        ciz(icerik) {
          const wrap = el('div', 'pz-sahne-kolon');
          const M = miniMezura({ kesili: 100 });
          wrap.append(M.wrap, el('span', 'dz-rozet dz-rozet-turkuaz', '1 metre = 100 santimetre!'));
          icerik.append(wrap);
        }
      },
      g === 4 ? {
        ad: 'Düğme (mm) ve Yol (km)',
        svg: svg(c => c.esya('tabela')),
        sahne: { tema: 'atolye' },
        metin: '2 santimetrelik düğme **20 milimetre** eder! Köye giden **3 kilometrelik** yol ise tam **3000 metredir**!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'pz-ikili-olcum',
            '<div class="pz-olcum-kart">' + mmSvg() + '<span class="dz-rozet dz-rozet-turkuaz">2 cm = 20 mm</span></div>' +
            '<div class="pz-olcum-kart kucuk"><div class="pz-tabela-svg">' + c.esya('tabela') + '</div><span class="dz-rozet dz-rozet-altin">3 km = 3000 m</span></div>');
          icerik.append(wrap);
        }
      } : {
        ad: 'Kalem (cm) ve Halı (m)',
        svg: svg(c => c.esya('hali')),
        sahne: { tema: 'atolye' },
        metin: 'Kısa nesneleri, örneğin kalemi **santimetreyle**; uzun şeyleri, örneğin halıyı **metreyle** ölçeriz!',
        ciz(icerik) {
          const c = C();
          icerik.append(el('div', 'dz-ornek-sahne', '<div class="dz-kart-ikili"><div class="dz-kutu-ikon">' + c.esya('kalem') + '<span>Kalem (cm)</span></div><div class="dz-kutu-ikon vurgu">' + c.esya('hali') + '<span>Halı (m)</span></div></div><span class="dz-rozet dz-rozet-turkuaz">Kısa nesneler cm, uzun nesneler m ile ölçülür!</span>'));
        }
      }
    ];

    const rehberli = [
      {
        metin: 'İki çocuk kalemin boyunu ölçtü. Hangisi **doğru** ölçtü?',
        sahne: { tema: 'atolye' },
        secenekler: [
          { svg: olcumSvg(0), metin: '0’dan başlayan', dogru: true },
          { svg: olcumSvg(1), metin: '1’den başlayan' }
        ],
        ipucu: 'Cetvelle ölçerken ucunu her zaman **0 (sıfır)** çizgisine koyarız! 0’dan başlayan ölçümü seç.',
        ovgu: 'Harika! Cetvelle ölçerken her zaman sıfırdan başlarız!',
        ciz(icerik) {
          const c = C();
          const wrap = el('div', 'pz-sahne-kolon');
          wrap.innerHTML = '<div class="dz-kutu-ikon">' + c.esya('kalem') + '<span>Kalemin ucuna bak!</span></div><span class="dz-rozet dz-rozet-altin">Aşağıdan doğru ölçümü seç!</span>';
          icerik.append(wrap);
          return { ipucuGoster() { wrap.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: 'Mezura üstünde **1 metre**, yani **100 santimetre** yerini işaretle, sonra Kontrol Et’e dokun!',
        tur: 'ozel',
        sahne: { tema: 'atolye' },
        ipucu: '1 metre tam **100 santimetredir**! Mezura üstünde parlayan **100** çizgisine dokun.',
        ovgu: 'Süper! 1 metre tam 100 santimetredir!',
        kur(alan, icerik, ctx) {
          const wrap = el('div', 'pz-sahne-kolon');
          let secilen = null, bitti = false;
          const durum = el('span', 'dz-rozet dz-rozet-altin', 'Mezura üstüne dokunup 1 metreyi işaretle!');
          const M = miniMezura({
            tiklanir: true,
            onSec: cm => {
              if (bitti) return;
              secilen = cm;
              durum.className = 'dz-rozet dz-rozet-turkuaz';
              durum.textContent = 'İşaretlenen yer: ' + cm + ' cm';
            }
          });
          wrap.append(M.wrap, durum);
          icerik.append(wrap);

          const satir = el('div', 'dz-kontrol-satir');
          satir.append(
            ctx.kabuk.buton('Kontrol Et', {
              tur: 'birincil', ikonSag: 'tik',
              onClick: () => {
                if (bitti) return;
                if (secilen === 100) {
                  bitti = true;
                  M.ayarla(100, true);
                  durum.className = 'dz-rozet dz-rozet-yesil';
                  durum.textContent = '100 cm = 1 metre! Tam isabet!';
                  ctx.dogruYap('Süper! 1 metre tam 100 santimetredir!');
                } else {
                  M.tickMap[100]?.classList.add('gk-parla-hedef');
                  ctx.ipucuVer('1 metre tam **100 santimetredir**! Mezura üstünde parlayan **100** çizgisine dokun.');
                }
              }
            })
          );
          alan.append(satir);
        }
      }
    ];

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['metre-cm', 'cetvel', 'cm-mm', 'km'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  /* =====================================================================
     5. HANGİ BİRİM? (id: 'birim')
     ===================================================================== */
  function birimModulu(g) {
    const uzunlukYazi = g === 4 ? 'cm · m · km' : 'cm · m';
    const agirlikYazi = g >= 3 ? 'g · kg' : 'kg';
    const siviYazi = g === 4 ? 'mL · L' : 'L';

    const kesfet = [
      {
        sahne: { tema: 'atolye' },
        duygu: 'merakli',
        metin: 'Ölçtüğümüz şeye uygun birimi seçeriz! **Uzunluk**, **ağırlık** ve **sıvı** için ayrı ölçü birimleri vardır.',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'dz-uclu-kart',
            '<div class="dz-mini-kart">' + c.esya('kalem') + '<strong>Uzunluklar</strong><span>' + uzunlukYazi + '</span></div>' +
            '<div class="dz-mini-kart">' + c.teraziIkon() + '<strong>Ağırlıklar</strong><span>' + agirlikYazi + '</span></div>' +
            '<div class="dz-mini-kart">' + c.surahi() + '<strong>Sıvılar</strong><span>' + siviYazi + '</span></div>');
          icerik.append(kutu);
        }
      },
      {
        sahne: { tema: 'atolye' },
        duygu: 'gosteren',
        metin: g === 2
          ? 'Kısa şeylere **santimetre**, uzun şeylere **metre** seçeriz! Ağır şeyleri **kilogram**, sıvıları ise **litre** ile ölçeriz.'
          : g === 3
            ? 'Küçük şeylere küçük birim (**santimetre, gram**), büyük şeylere büyük birim (**metre, kilogram, litre**) seçeriz!'
            : 'Küçük şeylere küçük birim (**santimetre, gram, mililitre**), büyük şeylere büyük birim (**metre, kilometre, kilogram, litre**) seçeriz!',
        ciz(icerik) {
          const c = C();
          const kucukEtiket = g === 2 ? 'Kalem (cm)' : g === 3 ? 'Kalem (cm) · Elma (g)' : 'cm · g · mL';
          const buyukEtiket = g === 4 ? 'm · km · kg · L' : 'Halı (m) · Karpuz (kg) · Süt (L)';
          const wrap = el('div', 'dz-kart-ikili',
            '<div class="dz-kutu-ikon">' + c.esya('kalem') + '<strong>Küçük Birimler</strong><span>' + kucukEtiket + '</span></div>' +
            '<div class="dz-kutu-ikon vurgu">' + c.meyve('karpuz') + '<strong>Büyük Birimler</strong><span>' + buyukEtiket + '</span></div>');
          icerik.append(wrap);
        }
      }
    ];

    const ornekListe = [
      {
        ad: 'Uzunluklar',
        svg: svg(c => c.esya('kalem')),
        sahne: { tema: 'atolye' },
        metin: g === 4
          ? 'Kalemin boyunu **santimetre**, halıyı **metre**, köye giden yolu ise **kilometre** ile ölçeriz!'
          : 'Kalemin boyunu **santimetre** ile, halı ve kumaşın uzunluğunu ise **metre** ile ölçeriz!',
        ciz(icerik) {
          const c = C();
          icerik.append(el('div', 'dz-uclu-kart',
            '<div class="dz-mini-kart">' + c.esya('kalem') + '<strong>Kalem</strong><span>cm</span></div>' +
            '<div class="dz-mini-kart">' + c.esya('hali') + '<strong>Halı</strong><span>m</span></div>' +
            (g === 4 ? '<div class="dz-mini-kart">' + c.esya('tabela') + '<strong>Köy Yolu</strong><span>km</span></div>' : '')));
        }
      },
      {
        ad: 'Ağırlıklar',
        svg: svg(c => c.meyve('karpuz')),
        sahne: { tema: 'atolye' },
        metin: g >= 3
          ? 'Karpuz ve un çuvalını **kilogram** ile, tek bir elma gibi hafif şeyleri ise **gram** ile ölçeriz!'
          : 'Karpuz ve un çuvalı gibi ağır şeyleri teraziyle, yani **kilogram** ile ölçeriz!',
        ciz(icerik) {
          const c = C();
          icerik.append(el('div', 'dz-uclu-kart',
            '<div class="dz-mini-kart">' + c.meyve('karpuz') + '<strong>Karpuz</strong><span>kg</span></div>' +
            '<div class="dz-mini-kart">' + c.esya('cuval') + '<strong>Un Çuvalı</strong><span>kg</span></div>' +
            (g >= 3 ? '<div class="dz-mini-kart">' + c.meyve('elma') + '<strong>Tek Elma</strong><span>g</span></div>' : '')));
        }
      },
      {
        ad: 'Sıvılar',
        svg: svg(c => c.esya('sise')),
        sahne: { tema: 'atolye' },
        metin: g === 4
          ? 'Süt şişesi ve su kovasını **litre** ile, kaşıktaki şurup gibi az sıvıları ise **mililitre** ile ölçeriz!'
          : 'Şişedeki sütü ve kovadaki suyu **litre** ile ölçeriz!',
        ciz(icerik) {
          const c = C();
          icerik.append(el('div', 'dz-uclu-kart',
            '<div class="dz-mini-kart">' + c.esya('sise') + '<strong>Süt Şişesi</strong><span>L</span></div>' +
            '<div class="dz-mini-kart">' + c.esya('kova') + '<strong>Su Kovası</strong><span>L</span></div>' +
            (g === 4 ? '<div class="dz-mini-kart">' + c.esya('kasik') + '<strong>Şurup Kaşığı</strong><span>mL</span></div>' : '')));
        }
      }
    ];

    const rehberli = [
      {
        metin: 'Kalemin boyunu hangi birimle ölçeriz?',
        sahne: { tema: 'atolye' },
        secenekler: ['Santimetre (cm)', 'Kilogram (kg)', 'Litre (L)'],
        ipucu: 'Kalem kısadır ve uzunluğunu cetvelle ölçeriz! Uzunluk için **santimetre** seçilir.',
        ovgu: 'Harika! Kalemin boyunu santimetreyle ölçeriz!',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'dz-kutu-ikon vurgu', c.esya('kalem') + '<span>Kalemin boyu</span>');
          icerik.append(kutu);
          return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: 'Karpuzun ağırlığını hangi birimle ölçeriz?',
        sahne: { tema: 'atolye' },
        secenekler: ['Kilogram (kg)', 'Litre (L)', 'Metre (m)'],
        ipucu: 'Karpuz ağırdır, teraziyle tartılarak ölçülür! Ağırlık için **kilogram** seçilir.',
        ovgu: 'Aferin! Karpuzun ağırlığını kilogramla ölçeriz!',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'dz-kutu-ikon vurgu', c.meyve('karpuz') + '<span>Karpuzun ağırlığı</span>');
          icerik.append(kutu);
          return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
        }
      },
      {
        metin: 'Şişedeki sütü hangi birimle ölçeriz?',
        sahne: { tema: 'atolye' },
        secenekler: ['Litre (L)', 'Kilogram (kg)', 'Santimetre (cm)'],
        ipucu: 'Süt bir sıvıdır! Sıvıları **litre** ile ölçeriz.',
        ovgu: 'Süper! Şişedeki sütü litreyle ölçeriz!',
        ciz(icerik) {
          const c = C();
          const kutu = el('div', 'dz-kutu-ikon vurgu', c.esya('sise') + '<span>Şişedeki süt</span>');
          icerik.append(kutu);
          return { ipucuGoster() { kutu.classList.add('gk-parla-hedef'); } };
        }
      }
    ];

    return {
      sahne: { tema: 'atolye' },
      ogretilenBilgiler: ['birim-sec', 'sadaka-tasi'],
      kesfet,
      ornekler: { liste: ornekListe },
      rehberli
    };
  }

  function modul(adimId, g = 4) {
    if (adimId === 'kasa') return kasaModulu(g);
    if (adimId === 'terazi') return teraziModulu(g);
    if (adimId === 'limonata') return limonataModulu(g);
    if (adimId === 'kumas') return kumasModulu(g);
    if (adimId === 'birim') return birimModulu(g);
    return null;
  }

  // tools/turkce_metinler.js için bütün seslendirilen Türkçe metinleri döndürür (DOM gerektirmez).
  function metinler() {
    const out = new Set();
    const ekle = m => { if (m) out.add(m); };
    for (const g of [2, 3, 4]) {
      for (const id of ['kasa', 'terazi', 'limonata', 'kumas', 'birim']) {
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
    ekle('Kefe hâlâ hafif! Biraz daha ağırlık ekleyip teraziyi tam dengeye getir.');
    ekle('Ağırlık kefesi fazla ağır oldu! Geri al düğmesine dokunup tam dengeye getir.');
    ekle('Biraz daha limonata ekle! Parlayan çizgiye ulaşmalısın.');
    ekle('Biraz fazla oldu! Boşalt düğmesine dokunup parlayan çizgide dur.');
    for (const t of [0, 50]) ekle('Şu an tepside ' + paraYaz(t) + ' var! 1 lira için 100 kuruş gerekli, biraz daha 50 kuruş ekle.');
    for (const t of [150, 200, 250, 300]) ekle('Tepside ' + paraYaz(t) + ' oldu, biraz fazla! 1 lira iki tane 50 kuruştur; fazlasını geri al.');
    for (const t of [0, 100, 200, 400, 500, 600]) ekle('Şu an tepside ' + paraYaz(t) + ' var! 10 liradan 7 lirayı çıkarınca **3 lira** kalır; tam 3 lira koy.');
    return [...out];
  }

  return { modul, metinler };
})();
if (typeof window !== 'undefined') window.pazarDersler = pazarDersler;
if (typeof globalThis !== 'undefined') globalThis.pazarDersler = pazarDersler;
