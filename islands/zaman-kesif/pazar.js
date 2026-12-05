// ⚖️ Paralar ve Ölçme (Ada Çarşısı): money and measuring (facts: bilgiler.js › pazar).
//   🔍 Çarşı Turu        guided tour across the stalls (Kasa → Terazi → Limonata → Kumaş → Sadaka Taşı)
//   💰 Kasa              pay exact amounts, give change, build 1 lira with kuruş, sort coins and notes
//   ⚖️ Terazi            balance the brass scale with weights, compare pans, honest weighing
//   🥛 Limonata Standı   pour lemonade from the pitcher into a graduated glass beaker
//   📏 Kumaş Tezgâhı     aim & cut ribbon on a metre tape, read rulers from 0, mm and km
//   🧺 Hangi Birim?      drag or tap the matching unit basket for each object
//   🔐 Sandığın Kilitleri every fact as a question
//   ⭐ Usta              Pazar Alışverişi: walk stall-to-stall through a 5-item shopping list
(() => {
  const rnd = n => Math.floor(Math.random() * n);
  const sec = list => list[rnd(list.length)];
  const ilkKez = new WeakSet();
  const ilk = ctx => !ilkKez.has(ctx) && !!ilkKez.add(ctx);
  const karistir = list => zamanKesif.karistir(list);
  const ic = (s, x, y, w, h) => s.replace('<svg class=', '<svg x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" class=');

  const turRozeti = (ctx, metin) => {
    const e = ctx.el('div', 'kz-tur-rozet', ctx.alan);
    e.textContent = metin;
    return e;
  };

  /* ---------- Money ---------- */
  const yaz = k => {
    const l = Math.floor(k / 100), kr = k % 100;
    return (l ? l + ' lira' : '') + (l && kr ? ' ' : '') + (kr ? kr + ' kuruş' : '') || '0 lira';
  };
  const PARALAR = {
    2: [50, 100, 500, 1000, 2000],
    3: [25, 50, 100, 500, 1000, 2000, 5000],
    4: [10, 25, 50, 100, 500, 1000, 2000, 5000, 10000]
  };
  // Exact minimum-piece coin/note change solver (guaranteed never to fail when a valid combination exists).
  function parcala(k, liste) {
    if (k === 0) return [];
    const sorted = [...liste].sort((a, b) => b - a);
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    const step = sorted.reduce((a, b) => gcd(a, b));
    if (k % step !== 0) return null;
    const n = k / step, coins = sorted.map(v => v / step);
    const dp = new Array(n + 1).fill(Infinity), prev = new Array(n + 1).fill(-1);
    dp[0] = 0;
    for (let i = 1; i <= n; i++) {
      for (let j = 0; j < coins.length; j++) {
        const c = coins[j];
        if (c <= i && dp[i - c] + 1 < dp[i]) { dp[i] = dp[i - c] + 1; prev[i] = j; }
      }
    }
    if (!Number.isFinite(dp[n])) return null;
    const out = [];
    for (let cur = n; cur > 0;) { const j = prev[cur]; out.push(sorted[j]); cur -= coins[j]; }
    return out.sort((a, b) => b - a);
  }
  // Every kuruş value chosen here has a 100-kr complement also solvable with that grade's coins!
  const kurusKismi = g => g === 2 ? sec([0, 50]) : g === 3 ? sec([0, 25, 50, 75]) : sec([0, 10, 20, 25, 50, 75]);

  // The till: tap coins/notes into the velvet-lined tray; tap any piece on the tray to remove it.
  function kasaKur(ctx, hedefK, liste, { soz, toplam = false, sonra } = {}) {
    const tepsi = ctx.yer(ctx.el('div', 'cs-tepsi'), 50, 66);
    const etiket = toplam ? ctx.yer(ctx.el('div', 'cs-toplam'), 50, 91) : null;
    let konan = [];
    const ciz = () => {
      tepsi.replaceChildren();
      if (!konan.length) {
        ctx.el('span', 'cs-bos', tepsi).textContent = 'Paraları buraya koy';
      } else {
        const kagitlar = konan.map((k, idx) => ({ k, idx })).filter(x => x.k > 100);
        const madeniler = konan.map((k, idx) => ({ k, idx })).filter(x => x.k <= 100);
        const ekle = (arr, cls) => {
          if (!arr.length) return;
          const row = ctx.el('div', 'cs-tepsi-satir ' + cls, tepsi);
          for (const { k, idx } of arr) {
            const b = ctx.btn(row, '', () => { konan.splice(idx, 1); ciz(); playCue('erase', { gain: .45 }); }, 'cs-para-sil cs-para ' + (k > 100 ? 'kagit' : 'madeni'));
            b.innerHTML = cizim.para(k);
            b.title = yaz(k) + ' · kaldırmak için dokun';
            b.setAttribute('aria-label', yaz(k) + ' kaldır');
          }
        };
        ekle(kagitlar, 'kagitlar');
        ekle(madeniler, 'madeniler');
      }
      if (etiket) etiket.textContent = 'Tepside: ' + yaz(konan.reduce((a, b) => a + b, 0));
    };
    ciz();
    const pal = ctx.el('div', 'cs-palet', ctx.tepsi);
    const madeniler = liste.filter(k => k <= 100), kagitlar = liste.filter(k => k > 100);
    const grupEkle = (arr, cls) => {
      if (!arr.length) return;
      const g = ctx.el('div', 'cs-palet-grup ' + cls, pal);
      for (const k of arr) {
        const b = ctx.btn(g, '', () => { if (konan.length < 18) { konan.push(k); ciz(); playCue('key', { gain: .5 }); } }, 'cs-para-btn ' + (k > 100 ? 'kagit' : 'madeni'));
        b.innerHTML = cizim.para(k); b.setAttribute('aria-label', yaz(k));
      }
    };
    grupEkle(madeniler, 'madeni-grup');
    grupEkle(kagitlar, 'kagit-grup');
    const islemler = ctx.el('div', 'cs-islemler', ctx.tepsi);
    ctx.btn(islemler, '↶ Geri al', () => { if (konan.length) { konan.pop(); ciz(); playCue('erase', { gain: .4 }); } });
    ctx.btn(islemler, '🗑 Temizle', () => { if (konan.length) { konan = []; ciz(); playCue('erase', { gain: .4 }); } });
    const tamam = ctx.btn(islemler, '✓ Tamam', () => {
      const t = konan.reduce((a, b) => a + b, 0);
      if (t === hedefK) { ctx.cevap(true, { mesaj: yaz(t) + ', tam!' }); sonra?.(true); return; }
      ctx.cevap(false, {
        aciklama: 'Tepside ' + yaz(t) + ' var; ' + yaz(hedefK) + ' olmalıydı. ' + ctx.bilgi(ctx.simdiki),
        duzelt: () => { konan = parcala(hedefK, liste) || []; ciz(); }
      });
      sonra?.(false);
    }, 'primary-action');
    ctx.coz = d => { konan = parcala(d ? hedefK : hedefK + liste[0], liste) || [liste[0]]; ciz(); tamam.click(); };
    ctx.soyle(soz);
  }

  /* ---------- The Brass Balance Scale ---------- */
  // Wide, sculpted brass market scale standing cleanly on the wooden counter.
  // Items sit neatly inside wide flat-bottomed bowls and never overflow or collide with the chains.
  const PIRINC = '#eab949', PIRINC_KOYU = '#825512', PIRINC_ACIK = '#fce49d';
  const kefeCiz = k => '<g class="kefe ' + k + '">' +
    '<line x1="0" y1="2" x2="-58" y2="86" stroke="#855a1c" stroke-width="2.4" stroke-linecap="round"/>' +
    '<line x1="0" y1="2" x2="58" y2="86" stroke="#855a1c" stroke-width="2.4" stroke-linecap="round"/>' +
    '<line x1="0" y1="2" x2="0" y2="82" stroke="#855a1c" stroke-width="1.6" stroke-dasharray="3 3" opacity=".6"/>' +
    '<circle r="5.5" fill="' + PIRINC_ACIK + '" stroke="' + PIRINC_KOYU + '" stroke-width="2.4"/>' +
    '<ellipse cy="88" rx="68" ry="11" fill="#c79230" stroke="' + PIRINC_KOYU + '" stroke-width="2.4"/>' +
    '<g class="icerik"></g>' +
    '<path d="M-68 88A68 11 0 0 0 68 88Q60 112 0 115Q-60 112-68 88Z" fill="' + PIRINC + '" stroke="' + PIRINC_KOYU + '" stroke-width="2.4"/>' +
    '<path d="M-50 97Q0 109 50 97" stroke="' + PIRINC_ACIK + '" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".82"/>' +
    '<text class="kefe-etiket" y="133" text-anchor="middle" font-size="13" font-weight="900" fill="#5b3a16" font-family="Nunito,sans-serif"></text>' +
    '</g>';

  // Produce visuals for the left pan: neat apples for <= 1 kg, tidy 1 kg apple baskets for multi-kg so pans stay crisp!
  function elmaIcerik(gram) {
    if (gram <= 1000) {
      const adet = Math.max(1, Math.round(gram / 250));
      return Array.from({ length: adet }, () => ({ s: cizim.meyve('elma'), w: 31, h: 31 }));
    }
    const sepet = Math.floor(gram / 1000), kalan = Math.round((gram % 1000) / 250);
    const out = [];
    for (let i = 0; i < sepet; i++) out.push({ s: cizim.elmaSepeti(), w: sepet >= 3 ? 42 : 48, h: sepet >= 3 ? 36 : 42 });
    for (let i = 0; i < kalan; i++) out.push({ s: cizim.meyve('elma'), w: 28, h: 28 });
    return out;
  }

  // Adaptive non-overflowing row layout strictly inside the pan width (-58..+58) and below the chains.
  function panDiz(items) {
    if (!items.length) return '';
    const n = items.length;
    // Split into at most 2 tidy rows: bottom row holds up to 3 (or 4 small), top row holds remainder
    const maxRow = n <= 3 ? n : n === 4 ? 4 : Math.ceil(n / 2);
    const rows = [items.slice(0, maxRow)];
    if (n > maxRow) rows.push(items.slice(maxRow));
    const out = [];
    let tabanY = 91;
    rows.forEach((row, rIdx) => {
      const k = row.length;
      const baseW = row[0].w, baseH = row[0].h;
      const maxSpan = rIdx === 0 ? 116 : 86;
      const scale = Math.min(1, maxSpan / Math.max(1, k * baseW * .88));
      const w = baseW * scale, h = baseH * scale, step = w * .86;
      for (let j = 0; j < k; j++) {
        const x = (j - (k - 1) / 2) * step - w / 2;
        const y = tabanY - h;
        out.push(ic(row[j].s, x, y, w, h));
      }
      tabanY -= h * .68;
    });
    return out.join('');
  }

  function teraziKur(ctx, x = 50, y = 52) {
    const isaretler = [-18, -9, 0, 9, 18].map(a => {
      const r = a * Math.PI / 180, r1 = 38, r2 = a ? 49 : 55;
      return '<path d="M' + (Math.sin(r) * r1).toFixed(1) + ' ' + (-Math.cos(r) * r1).toFixed(1) + 'L' + (Math.sin(r) * r2).toFixed(1) + ' ' + (-Math.cos(r) * r2).toFixed(1) +
        '" stroke="' + (a ? '#8d7a5a' : '#2e9d4f') + '" stroke-width="' + (a ? 2.2 : 4.5) + '" stroke-linecap="round"/>';
    }).join('');
    const kap = ctx.yer(ctx.el('div', 'cs-terazi', null,
      '<svg viewBox="-215 -74 430 296" aria-hidden="true">' +
      '<ellipse cy="206" rx="108" ry="11" fill="#3a210c" opacity=".2"/>' +
      '<path d="M-92 204H92L80 184H-80Z" fill="#7c4e28" stroke="#472a12" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="-58" y="168" width="116" height="18" rx="6" fill="' + PIRINC + '" stroke="' + PIRINC_KOYU + '" stroke-width="2.5"/>' +
      '<path d="M-12 170L-7 14H7L12 170Z" fill="' + PIRINC + '" stroke="' + PIRINC_KOYU + '" stroke-width="2.5"/>' +
      '<path d="M-2.5 164L-1 22" stroke="' + PIRINC_ACIK + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<rect x="-17" y="118" width="34" height="10" rx="5" fill="' + PIRINC + '" stroke="' + PIRINC_KOYU + '" stroke-width="2"/>' +
      '<rect x="-14" y="60" width="28" height="9" rx="4.5" fill="' + PIRINC + '" stroke="' + PIRINC_KOYU + '" stroke-width="2"/>' +
      // Balance dial
      '<path d="M-24-54A60 60 0 0 1 24-54L14-32A36 36 0 0 0-14-32Z" fill="#fffdf6" stroke="' + PIRINC_KOYU + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-6-57A60 60 0 0 1 6-57L3.5-35A36 36 0 0 0-3.5-35Z" fill="#c8e6c9" opacity=".85"/>' +
      isaretler +
      '<path class="dil" d="M-3.4 0L0-53L3.4 0Z" fill="#d32f2f" stroke="#7f1d1d" stroke-width="1.2" stroke-linejoin="round"/>' +
      // Beam
      '<g class="kol"><path d="M-144-4.5L-10-9H10L144-4.5V4.5L10 9H-10L-144 4.5Z" fill="' + PIRINC + '" stroke="' + PIRINC_KOYU + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-134-1H134" stroke="' + PIRINC_ACIK + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="-138" r="6.5" fill="' + PIRINC + '" stroke="' + PIRINC_KOYU + '" stroke-width="2"/><circle cx="138" r="6.5" fill="' + PIRINC + '" stroke="' + PIRINC_KOYU + '" stroke-width="2"/></g>' +
      kefeCiz('sol') + kefeCiz('sag') +
      '<circle r="11" fill="' + PIRINC + '" stroke="' + PIRINC_KOYU + '" stroke-width="2.5"/><circle r="4" fill="' + PIRINC_KOYU + '"/>' +
      '<g class="denge-rozet"><rect x="-38" y="-73" width="76" height="20" rx="10" fill="#2e7d32" stroke="#fff" stroke-width="2"/>' +
      '<text y="-59" text-anchor="middle" font-size="11.5" font-weight="950" fill="#fff" font-family="Nunito,sans-serif">✓ DENGEDE</text></g>' +
      '</svg>'), x, y);
    const svgEl = kap.querySelector('svg');
    const api = {
      kap,
      ayarla(solG, sagG, solItems = [], sagGrams = [], { solEtiket = 'Elmalar', sagEtiket = 'Ağırlıklar' } = {}) {
        const fark = solG - sagG;
        const a = fark === 0 ? 0 : Math.max(-13, Math.min(13, (fark / Math.max(solG, sagG, 1)) * 20));
        const r = a * Math.PI / 180;
        svgEl.querySelector('.kol').setAttribute('transform', 'rotate(' + (-a).toFixed(2) + ')');
        svgEl.querySelector('.dil').setAttribute('transform', 'rotate(' + (-a).toFixed(2) + ')');
        svgEl.querySelector('.kefe.sol').setAttribute('transform', 'translate(' + (-138 * Math.cos(r)).toFixed(1) + ' ' + (138 * Math.sin(r)).toFixed(1) + ')');
        svgEl.querySelector('.kefe.sag').setAttribute('transform', 'translate(' + (138 * Math.cos(r)).toFixed(1) + ' ' + (-138 * Math.sin(r)).toFixed(1) + ')');
        svgEl.querySelector('.kefe.sol .icerik').innerHTML = panDiz(solItems);
        const sagItems = sagGrams.map(gr => ({ s: cizim.agirlik(gr), w: sagGrams.length <= 2 ? 46 : sagGrams.length <= 4 ? 38 : 34, h: sagGrams.length <= 2 ? 39 : sagGrams.length <= 4 ? 32 : 29 }));
        svgEl.querySelector('.kefe.sag .icerik').innerHTML = panDiz(sagItems);
        svgEl.querySelector('.kefe.sol .kefe-etiket').textContent = solEtiket;
        svgEl.querySelector('.kefe.sag .kefe-etiket').textContent = sagEtiket;
        kap.classList.toggle('denge', solG === sagG && solG > 0);
      }
    };
    return api;
  }
  const agirlikYaz = g => g >= 1000 && g % 1000 === 0 ? g / 1000 + ' kilogram' : g > 1000 ? Math.floor(g / 1000) + ' kilogram ' + g % 1000 + ' gram' : g + ' gram';

  /* ---------- 🔍 Çarşı Turu ---------- */
  async function kesfet(ctx) {
    const g = ctx.g;
    ctx.yeni();

    // 1. Kasa (Money)
    ctx.arka('carsi', { bolum: 'kasa' });
    turRozeti(ctx, '1 / 5 · Kasa');
    const kasa = ctx.yer(ctx.el('button', 'cs-kasa parla', null, cizim.kasa()), 50, 58);
    kasa.setAttribute('aria-label', 'Kasa');
    await ctx.soyle('Ada Çarşısı’na hoş geldin! Önce kasaya dokun.');
    await ctx.tikla(kasa);
    kasa.remove();
    const siraKutu = ctx.yer(ctx.el('div', 'cs-vitrin'), 50, 54);
    const s1 = ctx.el('div', 'cs-vitrin-satir', siraKutu);
    ctx.el('span', 'cs-vitrin-ad', s1).textContent = 'Madeni paralar';
    const mRow = ctx.el('div', 'cs-vitrin-ic', s1);
    for (const k of [5, 10, 25, 50, 100]) ctx.el('span', 'cs-para madeni', mRow, cizim.para(k));
    const s2 = ctx.el('div', 'cs-vitrin-satir', siraKutu);
    ctx.el('span', 'cs-vitrin-ad', s2).textContent = 'Kâğıt paralar';
    const kRow = ctx.el('div', 'cs-vitrin-ic', s2);
    for (const k of [500, 1000, 2000, 5000]) ctx.el('span', 'cs-para kagit', kRow, cizim.para(k));
    await ctx.ogren('madeni-kagit');

    siraKutu.remove();
    const denk = ctx.yer(ctx.el('div', 'cs-denklik'), 50, 54);
    denk.innerHTML = '<span class="cs-para madeni">' + cizim.para(50) + '</span><b>+</b><span class="cs-para madeni">' + cizim.para(50) + '</span><b>=</b><span class="cs-para madeni cs-buyu">' + cizim.para(100) + '</span>';
    ctx.soyle('İki tane 50 kuruş, 100 kuruş yani 1 lira eder!', { sessiz: true });
    await ctx.ogren('lira-kurus');

    if (ctx.sinifta('para-ustu')) {
      denk.remove();
      const ustuKart = ctx.yer(ctx.el('div', 'cs-denklik cs-ustu-kart'), 50, 54);
      ustuKart.innerHTML = '<div class="cs-ustu-adim"><small>Verilen</small><span class="cs-para kagit">' + cizim.para(1000) + '</span></div><b>−</b>' +
        '<div class="cs-ustu-adim"><small>Sepet</small><strong>7 lira</strong></div><b>=</b>' +
        '<div class="cs-ustu-adim"><small>Para üstü</small><strong>3 lira</strong></div>';
      await ctx.ogren('para-ustu');
      ustuKart.remove();
    } else denk.remove();

    // 2. Terazi (Mass)
    ctx.alan.replaceChildren();
    ctx.arka('carsi', { bolum: 'terazi' });
    turRozeti(ctx, '2 / 5 · Terazi');
    const T = teraziKur(ctx, 50, 55);
    T.ayarla(1000, 0, elmaIcerik(1000), [], { solEtiket: '1 kg elma', sagEtiket: 'Boş' });
    T.kap.classList.add('parla');
    ctx.soyle('Terazinin bir kefesinde 1 kilogram elma var. Teraziye dokun, öbür kefeye ağırlık koyalım.');
    await ctx.tikla(T.kap);
    T.kap.classList.remove('parla');
    T.ayarla(1000, 1000, elmaIcerik(1000), [1000], { solEtiket: '1 kg elma', sagEtiket: '1 kg' });
    playCue('pop');
    await ctx.ogren('kilogram');
    await ctx.ogren('denge');
    if (ctx.sinifta('kg-g')) {
      T.ayarla(1000, 1000, elmaIcerik(1000), [250, 250, 250, 250], { solEtiket: '1 kg (1000 g)', sagEtiket: '4 × 250 g = 1000 g' });
      await ctx.ogren('kg-g');
      T.ayarla(500, 500, elmaIcerik(500), [500], { solEtiket: 'Yarım kg', sagEtiket: '500 g' });
      await ctx.ogren('yarim-kg');
    }
    const levha = ctx.yer(ctx.el('div', 'cs-levha', null, '“Ölçtüğünüz zaman tam ölçün, doğru terazi ile tartın.”<small>İsrâ Suresi, 35</small>'), 50, 86);
    await ctx.ogren('dogru-tarti');
    levha.remove();

    // 3. Limonata Standı (Liquids)
    ctx.alan.replaceChildren();
    ctx.arka('carsi', { bolum: 'limonata' });
    turRozeti(ctx, '3 / 5 · Limonata Standı');
    const K = kapKur(ctx, KAPLAR[g], 44, 52);
    ctx.yer(ctx.el('div', 'cs-surahi', null, cizim.surahi()), 66, 26);
    K.kap.classList.add('parla');
    ctx.soyle('Ölçü kabına dokun, limonata dökelim.');
    await ctx.tikla(K.kap);
    K.kap.classList.remove('parla');
    ctx.sahne.classList.add('dokuyor');
    await K.dok(1000, 1500);
    ctx.sahne.classList.remove('dokuyor');
    await ctx.ogren('litre');
    if (ctx.sinifta('yarim-litre')) {
      K.isaret(500);
      const bilgiKart = ctx.yer(ctx.el('div', 'cs-bilgi-kart', null, '<strong>½ L + ½ L = 1 L</strong><small>4 çeyrek litre = 1 litre</small>'), 76, 62);
      await ctx.ogren('yarim-litre');
      bilgiKart.remove();
    }
    if (ctx.sinifta('l-ml')) {
      K.isaret(1000);
      const mlKart = ctx.yer(ctx.el('div', 'cs-bilgi-kart', null, '<strong>1 L = 1000 mL</strong><small>Yarım L = 500 mL</small>'), 76, 62);
      await ctx.ogren('l-ml');
      mlKart.remove();
    }

    // 4. Kumaş Tezgâhı (Length)
    ctx.alan.replaceChildren();
    ctx.arka('carsi', { bolum: 'kumas' });
    turRozeti(ctx, '4 / 5 · Kumaş Tezgâhı');
    const M = metreKur(ctx, 150, 10);
    M.kes(100);
    ctx.soyle('Kumaşçı 1 metre (100 santimetre) kurdele kesti.', { sessiz: true });
    await ctx.ogren('metre-cm');
    ctx.alan.replaceChildren();
    turRozeti(ctx, '4 / 5 · Cetvel');
    ctx.yer(ctx.el('div', 'cs-olcum', null, olcumCiz(0)), 50, 50);
    await ctx.ogren('cetvel');
    if (ctx.sinifta('cm-mm')) {
      ctx.alan.replaceChildren();
      turRozeti(ctx, '4 / 5 · Milimetre');
      ctx.yer(ctx.el('div', 'cs-olcum buyuk', null, mmCiz()), 50, 50);
      await ctx.ogren('cm-mm');
      ctx.alan.replaceChildren();
      turRozeti(ctx, '4 / 5 · Kilometre');
      ctx.yer(ctx.el('div', 'cs-esya buyuk cs-kart-cerceve', null, cizim.esya('tabela')), 50, 50);
      await ctx.ogren('km');
    }

    // 5. Sadaka Taşı
    ctx.alan.replaceChildren();
    ctx.arka('carsi', { bolum: 'sadaka' });
    turRozeti(ctx, '5 / 5 · Sadaka Taşı');
    const tas = ctx.yer(ctx.el('button', 'cs-tas parla', null, cizim.sadakaTasi()), 50, 56);
    tas.setAttribute('aria-label', 'Sadaka taşı');
    ctx.soyle('Çarşının çıkışında bir taş var. Ona dokun.');
    await ctx.tikla(tas);
    tas.classList.remove('parla');
    await ctx.ogren('sadaka-tasi');
    ctx.bitir();
  }

  /* ---------- 💰 Kasa ---------- */
  function kasaGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('carsi', { bolum: 'kasa' });
    const g = ctx.g, liste = PARALAR[g];
    if (id === 'madeni-kagit') {
      ctx.soyle(on + 'Paraları kasanın gözlerine ayır: bozuk paralar bir göze, kâğıt paralar öbür göze.');
      const gozler = [['madeni', '🪙 Bozuk para'], ['kagit', '💵 Kâğıt para']].map(([tur, ad], i) => {
        const h = ctx.yer(ctx.btn(ctx.alan, '', () => {}, 'cs-goz'), 28 + i * 44, 58);
        h.innerHTML = '<b>' + ad + '</b><span></span>'; h.dataset.tur = tur;
        ctx.hedef(h, deger => koy(h, deger));
        return h;
      });
      const paralar = karistir([...karistir(liste.filter(k => k <= 100)).slice(0, 3), ...karistir(liste.filter(k => k > 100)).slice(0, 3)]);
      const parcalar = paralar.map(k => {
        const p = ctx.parca(ctx.btn(ctx.tepsi, '', () => {}, 'cs-para-btn ' + (k > 100 ? 'kagit' : 'madeni')), k);
        p.innerHTML = cizim.para(k); p.setAttribute('aria-label', yaz(k));
        return p;
      });
      let kalan = paralar.length;
      function koy(h, deger) {
        const k = Number(deger), tur = k > 100 ? 'kagit' : 'madeni';
        if (h.dataset.tur !== tur) {
          ctx.cevap(false, {
            duzelt: () => {
              for (const p of parcalar) if (p.isConnected) {
                const v = Number(p.dataset.parca);
                gozler.find(x => x.dataset.tur === (v > 100 ? 'kagit' : 'madeni')).querySelector('span')
                  .insertAdjacentHTML('beforeend', '<i class="cs-para ' + (v > 100 ? 'kagit' : 'madeni') + '">' + cizim.para(v) + '</i>');
              }
              ctx.tepsi.replaceChildren();
            }
          });
          return;
        }
        h.querySelector('span').insertAdjacentHTML('beforeend', '<i class="cs-para ' + tur + '">' + cizim.para(k) + '</i>');
        parcalar.find(p => p.isConnected && p.dataset.parca === String(k))?.remove();
        playCue('pop');
        if (--kalan === 0) ctx.cevap(true);
      }
      ctx.coz = d => {
        if (!d) { const p = parcalar[0]; return koy(gozler.find(x => x.dataset.tur !== (Number(p.dataset.parca) > 100 ? 'kagit' : 'madeni')), p.dataset.parca); }
        for (const p of [...parcalar]) if (p.isConnected) koy(gozler.find(x => x.dataset.tur === (Number(p.dataset.parca) > 100 ? 'kagit' : 'madeni')), p.dataset.parca);
      };
      return;
    }
    if (id === 'lira-kurus') {
      const [hedef, kullan] = g === 2 ? sec([[100, [50]], [200, [50]]]) : sec([[150, [50]], [100, [25]], [250, [50]], [150, [25, 50]]]);
      ctx.yer(ctx.el('div', 'cs-etiket', null, '<small>Ödenecek</small><strong>🧾 ' + yaz(hedef) + '</strong>'), 50, 22);
      kasaKur(ctx, hedef, kullan, { soz: on + 'Müşteri ' + yaz(hedef) + ' ödeyecek ama elinde yalnızca ' + kullan.map(k => k + ' kuruşluk').join(' ve ') + ' paralar var. Tepsiye tam ' + yaz(hedef) + ' koy.' });
      return;
    }
    if (id === 'para-ustu') {
      const fiyat = 100 * (g === 3 ? 2 + rnd(14) : 3 + rnd(36)) + kurusKismi(g);
      const verilen = [500, 1000, 2000, 5000, 10000].find(n => n > fiyat) || 10000;
      ctx.yer(ctx.el('div', 'cs-etiket cs-etiket-ikili', null,
        '<div><small>Sepet</small><strong>🧾 ' + yaz(fiyat) + '</strong></div>' +
        '<i>→</i><div><small>Verilen</small><strong>💵 ' + yaz(verilen) + '</strong></div>'), 50, 22);
      kasaKur(ctx, verilen - fiyat, liste, { soz: on + 'Sepet ' + yaz(fiyat) + '. Müşteri ' + yaz(verilen) + ' verdi. Para üstünü tepsiye koy.' });
      return;
    }
    // para-say
    const fiyat = 100 * (g === 2 ? 2 + rnd(24) : g === 3 ? 3 + rnd(42) : 5 + rnd(70)) + kurusKismi(g);
    ctx.yer(ctx.el('div', 'cs-etiket', null, '<small>Sepet tutarı</small><strong>🧾 ' + yaz(fiyat) + '</strong>'), 50, 22);
    kasaKur(ctx, fiyat, liste, { soz: on + 'Sepetin tutarı ' + yaz(fiyat) + '. Tepsiye tam ' + yaz(fiyat) + ' koy.' + (ilk(ctx) ? ' Paralara dokunarak tepsiye koy, kaldırmak için üstüne dokun.' : ''), toplam: g === 2 });
  }

  /* ---------- ⚖️ Terazi ---------- */
  function teraziGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('carsi', { bolum: 'terazi' });
    const g = ctx.g;
    const T = teraziKur(ctx, 50, 54);
    if (id === 'denge') {
      const elma = sec([1000, 2000, 1500].filter(x => g > 2 || x % 1000 === 0));
      const kg = sec([elma, elma + 1000, elma - (g > 2 ? 500 : 1000)].filter(x => x > 0));
      T.ayarla(elma, kg, elmaIcerik(elma), parcala(kg, [1000, 500]), { solEtiket: 'Elmalar', sagEtiket: 'Ağırlıklar' });
      const dogru = elma === kg ? 'Terazi dengede' : elma > kg ? 'Elma kefesi ağır' : 'Ağırlık kefesi ağır';
      ctx.soyle(on + 'Teraziye bak. Ne görüyorsun?');
      ctx.secenek(dogru, ['Terazi dengede', 'Elma kefesi ağır', 'Ağırlık kefesi ağır'].filter(x => x !== dogru));
      return;
    }
    if (id === 'dogru-tarti') {
      T.ayarla(750, 1000, elmaIcerik(750), [1000], { solEtiket: 'Elmalar', sagEtiket: '1 kg' });
      ctx.soyle(on + 'Satıcı “1 kilogram elma” diyor ama terazi ağırlık tarafına yatık. Satıcı ne yapmalı?');
      ctx.secenek('Elma ekleyip tam tartmalı', ['Böyle vermeli', 'Ağırlığı saklamalı']);
      return;
    }
    const [hedef, liste, soz] = {
      kilogram: g === 2 ? (n => [n, [1000], n / 1000 + ' kilogram elmayı tart: öbür kefeye ağırlık koy.'])(1000 * (1 + rnd(3)))
        : (n => [n, [1000, 500], agirlikYaz(n) + ' elmayı tart: öbür kefeye ağırlık koy.'])(500 * (2 + rnd(5))),
      'kg-g': (n => [n, [250], agirlikYaz(n) + ' elmayı yalnızca 250 gramlık ağırlıklarla tart.'])(sec([1000, 1500, 750])),
      'yarim-kg': [500, [1000, 250], 'Yarım kilogram elma tart: 1 kilogramlık ve 250 gramlık ağırlıklar var.']
    }[id];
    let konan = [];
    const ciz = () => {
      const toplamSag = konan.reduce((a, b) => a + b, 0);
      const sagYazi = !konan.length ? 'Ağırlık koy' : g === 2 ? agirlikYaz(toplamSag) : konan.length + ' ağırlık';
      T.ayarla(hedef, toplamSag, elmaIcerik(hedef), konan, { solEtiket: agirlikYaz(hedef) + ' elma', sagEtiket: sagYazi });
    };
    ciz();
    ctx.soyle(on + soz + (ilk(ctx) ? ' Ağırlıklara dokunarak sağ kefeye koy.' : ''));
    const pal = ctx.el('div', 'cs-palet', ctx.tepsi);
    for (const gr of liste) {
      const b = ctx.btn(pal, '', () => { if (konan.length < 8) { konan.push(gr); ciz(); playCue('key', { gain: .5 }); } }, 'cs-agirlik-btn');
      b.innerHTML = cizim.agirlik(gr); b.setAttribute('aria-label', agirlikYaz(gr));
    }
    const islemler = ctx.el('div', 'cs-islemler', ctx.tepsi);
    ctx.btn(islemler, '↶ Geri al', () => { if (konan.length) { konan.pop(); ciz(); playCue('erase', { gain: .4 }); } });
    ctx.btn(islemler, '🗑 Boşalt', () => { if (konan.length) { konan = []; ciz(); playCue('erase', { gain: .4 }); } });
    const tart = ctx.btn(islemler, '⚖️ Tart', () => {
      const t = konan.reduce((a, b) => a + b, 0);
      if (t === hedef) { ctx.cevap(true, { mesaj: 'Terazi dengede!' }); return; }
      ctx.cevap(false, {
        aciklama: 'Kefede ' + agirlikYaz(t) + ' var; ' + agirlikYaz(hedef) + ' olmalıydı. ' + ctx.bilgi(id),
        duzelt: () => { konan = parcala(hedef, liste) || []; ciz(); }
      });
    }, 'primary-action');
    ctx.coz = d => { konan = parcala(d ? hedef : hedef + liste[liste.length - 1], liste) || []; ciz(); tart.click(); };
  }

  /* ---------- 🥛 Limonata Standı ---------- */
  function kapKur(ctx, { kapasite, cizgiler, birim }, x = 44, y = 52) {
    const kap = ctx.yer(ctx.el('button', 'cs-kap', null,
      '<div class="cs-kap-ic"><i class="cs-dolum"><span class="cs-limon" aria-hidden="true">🍋</span></i></div>' +
      '<i class="cs-akis" aria-hidden="true"></i>'), x, y);
    kap.setAttribute('aria-label', 'Ölçü kabı');
    const yazi = ml => birim === 'mL' ? ml + ' mL' : ml === 500 ? '½ L' : ml === 1500 ? '1½ L' : (ml / 1000) + ' L';
    for (const c of cizgiler) {
      const e = ctx.el('span', 'cs-cizgi', kap);
      e.style.bottom = (c / kapasite * 100) + '%';
      e.innerHTML = '<i></i><b>' + yazi(c) + '</b>';
      e.dataset.ml = c;
    }
    let miktar = 0;
    const dolum = kap.querySelector('.cs-dolum');
    const api = {
      kap, get miktar() { return miktar; },
      ayarla(ml) {
        miktar = Math.max(0, Math.min(kapasite * 1.04, ml));
        dolum.style.height = Math.min(100, miktar / kapasite * 100) + '%';
        kap.classList.toggle('tasti', miktar > kapasite);
        kap.classList.toggle('dolu', miktar > kapasite * .08);
      },
      dok(ml, ms = 1200) {
        return new Promise(r => {
          const bas = miktar, t0 = performance.now();
          (function adim(t) {
            const k = Math.min(1, (t - t0) / ms);
            api.ayarla(bas + (ml - bas) * k);
            if (k < 1 && kap.isConnected) requestAnimationFrame(adim); else r();
          })(t0);
        });
      },
      isaret(ml) { kap.querySelectorAll('.cs-cizgi').forEach(e => e.classList.toggle('isaret', Number(e.dataset.ml) === ml)); }
    };
    return api;
  }
  const KAPLAR = {
    2: { kapasite: 3000, cizgiler: [1000, 2000, 3000], birim: 'L' },
    3: { kapasite: 2000, cizgiler: [500, 1000, 1500, 2000], birim: 'L' },
    4: { kapasite: 1000, cizgiler: [250, 500, 750, 1000], birim: 'mL' }
  };
  function limonataGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('carsi', { bolum: 'limonata' });
    const g = ctx.g, kapTur = KAPLAR[g];
    const [hedef, soz] = {
      litre: g === 2 ? (n => [n * 1000, n + ' litre limonata doldur.'])(1 + rnd(3)) : g === 3 ? [1000, '1 litre limonata doldur.'] : [1000, '1 litre limonata doldur. 1 litre kaç mililitre, çizgilere bak.'],
      'yarim-litre': g === 3 ? sec([[500, 'Yarım litre ayran doldur.'], [1500, '1 buçuk litre limonata doldur.']]) : [500, 'Yarım litre ayran doldur.'],
      'l-ml': (n => [n, n + ' mililitre su doldur.'])(sec([250, 750]))
    }[id];
    const K = kapKur(ctx, kapTur, 44, 52);
    ctx.yer(ctx.el('div', 'cs-surahi', null, cizim.surahi()), 66, 24);
    ctx.soyle(on + soz + (ilk(ctx) ? ' Dök düğmesini basılı tut, çizgiye gelince bırak.' : ''));
    const adim = kapTur.kapasite / 4000;
    let zaman = null;
    const dur = () => { if (zaman) { cancelAnimationFrame(zaman); zaman = null; ctx.sahne.classList.remove('dokuyor'); } };
    const dok = ctx.btn(ctx.tepsi, '🫗 Dök (basılı tut)', () => {}, 'cs-dok');
    dok.addEventListener('pointerdown', e => {
      e.preventDefault(); dur(); ctx.sahne.classList.add('dokuyor');
      let son = performance.now();
      const akit = t => { K.ayarla(K.miktar + (t - son) * adim); son = t; zaman = requestAnimationFrame(akit); };
      zaman = requestAnimationFrame(akit);
    });
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) dok.addEventListener(ev, dur);
    ctx.btn(ctx.tepsi, '+ Biraz', () => { K.ayarla(K.miktar + kapTur.kapasite / 40); playCue('splash', { gain: .25 }); });
    ctx.btn(ctx.tepsi, '↶ Boşalt', () => { K.ayarla(0); playCue('erase', { gain: .35 }); });
    const tolerans = kapTur.kapasite * .04;
    const tamam = ctx.btn(ctx.tepsi, '✓ Tamam', () => {
      dur();
      if (Math.abs(K.miktar - hedef) <= tolerans) { K.ayarla(hedef); K.isaret(hedef); ctx.cevap(true, { mesaj: 'Tam çizgisinde!' }); return; }
      ctx.cevap(false, { aciklama: (K.miktar > hedef ? 'Fazla oldu. ' : 'Az oldu. ') + ctx.bilgi(id), duzelt: () => { K.isaret(hedef); K.dok(hedef, 900); } });
    }, 'primary-action');
    ctx.coz = d => { K.ayarla(d ? hedef : hedef + kapTur.kapasite / 4); tamam.click(); };
  }

  /* ---------- 📏 Kumaş Tezgâhı ---------- */
  // A clear tailor's measuring tape with inner margins (3%..97%) so 0 and 150 sit cleanly inside the frame.
  function metreKur(ctx, boy, adim) {
    const PAD = 3.5, SPAN = 100 - PAD * 2;
    const xOf = cm => PAD + (cm / boy) * SPAN;
    const kurdele = ctx.yer(ctx.el('div', 'cs-kurdele'), 50, 38);
    const m = ctx.yer(ctx.el('div', 'cs-metre'), 50, 62);
    for (let c = 0; c <= boy; c += adim / 2) {
      const ana = c % adim === 0, metre = c === 100;
      const t = ctx.el('i', (ana ? '' : 'kisa') + (metre ? ' metre-isaret' : ''), m);
      t.style.left = xOf(c) + '%';
      if (ana) {
        const s = ctx.el('span', metre ? 'metre-yazi' : '', m);
        s.style.left = xOf(c) + '%';
        s.textContent = c;
      }
    }
    const birimEtiket = ctx.el('em', 'cs-metre-birim', m);
    birimEtiket.textContent = 'cm';
    const isaret = ctx.el('div', 'cs-makas', m, '<small></small><span>✂</span>');
    isaret.hidden = true;
    return {
      m,
      hedefle(cm) {
        isaret.hidden = false;
        isaret.style.left = xOf(cm) + '%';
        isaret.querySelector('small').textContent = cm + ' cm';
      },
      kes(cm) {
        isaret.hidden = false;
        isaret.style.left = xOf(cm) + '%';
        isaret.querySelector('small').textContent = cm + ' cm';
        kurdele.style.setProperty('--boy', (cm / boy * 100) + '%');
        kurdele.classList.add('kesildi');
      },
      konum: e => {
        const r = m.getBoundingClientRect();
        const pct = ((e.clientX - r.left) / r.width) * 100;
        return Math.max(0, Math.min(boy, ((pct - PAD) / SPAN) * boy));
      }
    };
  }

  // A crisp pencil measured with a ruler whose 0 (or 1, 2) is at the pencil's end.
  function olcumCiz(bas) {
    let s = '<svg viewBox="-8 -44 256 96" aria-hidden="true">' +
      '<rect x="0" y="0" width="240" height="42" rx="4" fill="#fff59d" stroke="#8a6a12" stroke-width="2.2"/>';
    for (let i = 0; i <= 10; i++) {
      const x = 10 + i * 22;
      s += '<path d="M' + x + ' 0V' + (i % 5 ? 13 : 19) + '" stroke="#5d4037" stroke-width="' + (i % 5 ? 1.8 : 2.4) + '"/>' +
        '<text x="' + x + '" y="34" text-anchor="middle" font-size="12.5" font-weight="900" fill="' + (i === 0 ? '#176d6b' : '#5d4037') + '" font-family="Nunito,sans-serif">' + i + '</text>';
    }
    const x0 = 10 + bas * 22, x1 = x0 + 6 * 22;
    s += '<g transform="translate(0 -23)">' +
      '<rect x="' + x0 + '" y="-8" width="' + (x1 - x0 - 15) + '" height="16" rx="2" fill="#ffca28" stroke="#8a6a12" stroke-width="2"/>' +
      '<rect x="' + x0 + '" y="-8" width="9" height="16" rx="2" fill="#ef7a7a" stroke="#8a6a12" stroke-width="2"/>' +
      '<path d="M' + (x1 - 15) + ' -8L' + x1 + ' 0L' + (x1 - 15) + ' 8Z" fill="#ffe0b2" stroke="#8a6a12" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M' + (x1 - 5) + ' -2.6L' + x1 + ' 0L' + (x1 - 5) + ' 2.6Z" fill="#263238"/>' +
      '<path d="M' + x0 + ' 8V23M' + x1 + ' 0V23" stroke="#d32f2f" stroke-width="1.8" stroke-dasharray="3 2"/></g></svg>';
    return s;
  }

  // Close-up ruler: millimetres between centimetres, with a button spanning EXACTLY 0 cm to 2 cm (20 mm)!
  function mmCiz() {
    const x0 = 14, cmW = 72; // 0 cm -> 14, 1 cm -> 86, 2 cm -> 158, 3 cm -> 230
    let s = '<svg viewBox="-6 -62 256 116" aria-hidden="true">' +
      '<rect x="0" y="0" width="244" height="46" rx="4" fill="#fff59d" stroke="#8a6a12" stroke-width="2.2"/>';
    for (let i = 0; i <= 30; i++) {
      const x = (x0 + i * (cmW / 10)).toFixed(1);
      s += '<path d="M' + x + ' 0V' + (i % 10 ? (i % 5 ? 9 : 14) : 22) + '" stroke="#5d4037" stroke-width="' + (i % 10 ? 1.2 : 2.2) + '"/>';
    }
    for (let c = 0; c <= 3; c++) {
      s += '<text x="' + (x0 + c * cmW) + '" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="#5d4037" font-family="Nunito,sans-serif">' + c + ' cm</text>';
    }
    // A crisp wooden/purple bar-button starting at exactly 0 cm (x0) and ending at exactly 2 cm (x0 + 2 * cmW)
    const x2 = x0 + 2 * cmW;
    s += '<path d="M' + x0 + ' -12V0M' + x2 + ' -12V0" stroke="#c62828" stroke-width="2" stroke-dasharray="3 2"/>' +
      '<rect x="' + x0 + '" y="-42" width="' + (2 * cmW) + '" height="30" rx="15" fill="#7e57c2" stroke="#4527a0" stroke-width="2.4"/>' +
      '<rect x="' + (x0 + 6) + '" y="-36" width="' + (2 * cmW - 12) + '" height="18" rx="9" fill="none" stroke="#d1c4e9" stroke-width="1.6" stroke-dasharray="4 3"/>' +
      '<circle cx="' + (x0 + 52) + '" cy="-27" r="3.5" fill="#ede7f6"/><circle cx="' + (x0 + 92) + '" cy="-27" r="3.5" fill="#ede7f6"/>' +
      '<text x="' + (x0 + cmW) + '" y="-49" text-anchor="middle" font-size="12" font-weight="950" fill="#4527a0" font-family="Nunito,sans-serif">← 2 cm →</text></svg>';
    return s;
  }

  function kumasGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('carsi', { bolum: 'kumas' });
    const g = ctx.g;
    if (id === 'cetvel') {
      const dogruSol = Math.random() < .5;
      ctx.soyle(on + 'İki çocuk kalemin boyunu ölçtü. Hangisi doğru ölçtü?');
      const paneller = [0, 1].map(i => {
        const bas = (i === 0) === dogruSol ? 0 : 1 + rnd(2);
        const b = ctx.yer(ctx.btn(ctx.alan, '', () => sec2(bas === 0, b), 'cs-panel'), 27 + i * 46, 48);
        b.innerHTML = olcumCiz(bas) + '<span>' + (i ? 'İkinci' : 'Birinci') + ' çocuk</span>';
        b.dataset.dogru = bas === 0 ? '1' : '';
        return b;
      });
      function sec2(dogru, b) {
        if (dogru) { b.classList.add('dogru'); ctx.cevap(true, { mesaj: 'Evet, cetvelin sıfırından başladı.' }); return; }
        b.classList.add('yanlis');
        ctx.cevap(false, { duzelt: () => paneller.find(p => p.dataset.dogru)?.classList.add('dogru') });
      }
      ctx.coz = d => paneller.find(p => !!p.dataset.dogru === d)?.click();
      return;
    }
    if (id === 'cm-mm') {
      ctx.yer(ctx.el('div', 'cs-olcum buyuk', null, mmCiz()), 50, 48);
      ctx.soyle(on + 'Düğme 2 santimetre. Kaç milimetre eder?');
      ctx.secenek('20 milimetre', ['2 milimetre', '200 milimetre']);
      return;
    }
    if (id === 'km') {
      const n = 2 + rnd(4);
      ctx.yer(ctx.el('div', 'cs-esya buyuk cs-kart-cerceve', null, cizim.esya('tabela').replace('KÖY 3 km', 'KÖY ' + n + ' km')), 50, 48);
      ctx.soyle(on + 'Tabelaya bak: köye ' + n + ' kilometre var. Kaç metre eder?');
      ctx.secenek(n * 1000 + ' metre', [n * 100 + ' metre', n * 10 + ' metre']);
      return;
    }
    // metre-cm: aim scissors along the tape, then cut!
    const boy = 150, adim = g === 4 ? 5 : 10;
    const hedef = g === 2 ? 100 : sec([100, 120, 130, 150]);
    const M = metreKur(ctx, boy, 10);
    const soz = hedef === 100 ? '1 metre' : '1 metre ' + (hedef - 100) + ' santimetre';
    let secilen = null;
    ctx.soyle(on + 'Müşteri ' + soz + ' kurdele istiyor. Metrenin üstünde yeri işaretle, sonra ✂ Kes’e bas.');
    const isaretle = cm => {
      secilen = Math.round(cm / adim) * adim;
      M.hedefle(secilen);
      kesBtn.disabled = false;
      kesBtn.textContent = '✂ ' + secilen + ' cm’den kes';
    };
    M.m.addEventListener('pointerdown', e => { M.m.setPointerCapture(e.pointerId); isaretle(M.konum(e)); playCue('key', { gain: .35 }); });
    M.m.addEventListener('pointermove', e => { if (M.m.hasPointerCapture(e.pointerId)) isaretle(M.konum(e)); });
    const kes = cm => {
      M.kes(cm);
      playCue('pop');
      if (cm === hedef) { ctx.cevap(true, { mesaj: soz + ' = ' + hedef + ' santimetre!' }); return; }
      ctx.cevap(false, { aciklama: soz + ', ' + hedef + ' santimetredir. ' + ctx.bilgi(id), duzelt: () => setTimeout(() => M.kes(hedef), 700) });
    };
    const kesBtn = ctx.btn(ctx.tepsi, '✂ Kes', () => { if (secilen != null) kes(secilen); }, 'primary-action');
    kesBtn.disabled = true;
    ctx.coz = d => { isaretle(d ? hedef : hedef - 20); kesBtn.click(); };
  }

  /* ---------- 🧺 Hangi Birim? ---------- */
  const BIRIMLER = { 2: ['cm', 'm', 'kg', 'L'], 3: ['cm', 'm', 'g', 'kg', 'L'], 4: ['cm', 'm', 'km', 'g', 'kg', 'mL', 'L'] };
  const BIRIM_AD = { cm: 'santimetre', m: 'metre', km: 'kilometre', g: 'gram', kg: 'kilogram', mL: 'mililitre', L: 'litre' };
  const ESYALAR = [
    ['kalem', 'Kalemin boyu', 'cm', 2], ['kumas', 'Kumaşın uzunluğu', 'm', 2], ['hali', 'Halının uzunluğu', 'm', 2], ['karpuz', 'Karpuzun ağırlığı', 'kg', 2],
    ['cuval', 'Un çuvalının ağırlığı', 'kg', 2], ['kova', 'Kovadaki su', 'L', 2], ['sise', 'Şişedeki süt', 'L', 2], ['elma', 'Bir elmanın ağırlığı', 'g', 3],
    ['tabela', 'Köye giden yolun uzunluğu', 'km', 4], ['bardak', 'Bardaktaki su', 'mL', 4], ['kasik', 'Kaşıktaki şurup', 'mL', 4]
  ];
  const birimSirasi = new WeakMap();
  function birimGorev(ctx, id, on = '') {
    ctx.yeni();
    ctx.arka('carsi', { bolum: 'birim' });
    const g = ctx.g, birimler = BIRIMLER[g];
    let liste = birimSirasi.get(ctx);
    if (!liste?.length) { liste = karistir(ESYALAR.filter(e => e[3] <= g)); birimSirasi.set(ctx, liste); }
    const [tur, ne, birim] = liste.shift();

    // One crisp draggable item card in the upper center — drag into a basket OR tap the right basket directly!
    const kart = ctx.parca(ctx.yer(ctx.el('button', 'cs-esya-kart', null, cizim.esya(tur) + '<strong>' + ne + '</strong>'), 50, 31), tur);
    kart.type = 'button';
    ctx.soyle(on + ne + ' hangi birimle ölçülür? Doğru sepete sürükle ya da sepete dokun.');

    const sepetKutu = ctx.el('div', 'cs-sepet-sira', ctx.alan);
    const sepetler = birimler.map(b => {
      const h = ctx.btn(sepetKutu, '', () => {}, 'cs-sepet');
      h.innerHTML = '<b>' + b + '</b><small>' + BIRIM_AD[b] + '</small>';
      h.dataset.birim = b;
      h.dataset.hedef = '';
      h.addEventListener('click', () => at(b));
      return h;
    });
    let bitti = false;
    function at(b) {
      if (bitti) return;
      bitti = true;
      kart.classList.add('cs-gitti');
      const h = sepetler.find(x => x.dataset.birim === b);
      if (b === birim) { h.classList.add('dogru'); ctx.cevap(true, { mesaj: ne + ': ' + BIRIM_AD[birim] + '!' }); return; }
      h.classList.add('yanlis');
      ctx.cevap(false, {
        aciklama: ne + ' ' + BIRIM_AD[birim] + ' ile ölçülür. ' + ctx.bilgi(id),
        duzelt: () => sepetler.find(x => x.dataset.birim === birim).classList.add('dogru')
      });
    }
    ctx.coz = d => at(d ? birim : birimler.find(x => x !== birim));
  }

  /* ---------- ⭐ Usta görevi: Pazar Alışverişi ---------- */
  const LISTE = ['kilogram', 'litre', 'metre-cm', 'para', 'sadaka-tasi'];
  function ustaGorev(ctx, id) {
    const n = LISTE.indexOf(id === 'para-say' || id === 'para-ustu' ? 'para' : id) + 1;
    const on = '🛒 Alışveriş listesi ' + n + '/5: ';
    if (id === 'kilogram') return teraziGorev(ctx, id, on);
    if (id === 'litre') return limonataGorev(ctx, id, on);
    if (id === 'metre-cm') return kumasGorev(ctx, id, on);
    if (id === 'para-say' || id === 'para-ustu') return kasaGorev(ctx, id, on);
    ctx.yeni();
    ctx.arka('carsi', { bolum: 'sadaka' });
    ctx.yer(ctx.el('div', 'cs-tas', null, cizim.sadakaTasi()), 50, 54);
    ctx.soyle(on + 'Alışveriş bitti, cebinde bozuk para kaldı. Osmanlı’da sadaka taşına ne yapılırdı?');
    ctx.secenek('İhtiyacı olan için para bırakılırdı', ['Üstüne yazı yazılırdı', 'Çocuklar üstüne çıkardı']);
  }

  const KILIT_SORU = {
    'lira-kurus': ['1 lira kaç kuruştur?', ['100', '10', '50']],
    'madeni-kagit': ['Hangisi kâğıt paradır?', ['20 lira', '1 lira', '50 kuruş']],
    'para-say': ['2 tane 5 lira ve 1 tane 10 lira kaç lira eder?', ['20 lira', '15 lira', '25 lira']],
    kilogram: ['Kütleyi hangi birimle ölçeriz?', ['Kilogram', 'Litre', 'Metre']],
    denge: ['Terazinin iki kefesi eşit ağırlıkta olunca ne olur?', ['Terazi dengede durur', 'Bir kefe yere değer', 'Terazi kırılır']],
    'dogru-tarti': ['Kur’an-ı Kerim ölçü ve tartı için ne öğütler?', ['Tam ve doğru tartmayı', 'Hızlı tartmayı', 'Hiç tartmamayı']],
    litre: ['Sıvıları hangi birimle ölçeriz?', ['Litre', 'Kilogram', 'Metre']],
    'metre-cm': ['1 metre kaç santimetredir?', ['100', '10', '1000']],
    cetvel: ['Cetvelle ölçerken ölçtüğümüz şeyin ucunu nereye koyarız?', ['Sıfıra', 'Bire', 'Ona']],
    'birim-sec': ['Bir kalemin boyunu hangi birimle ölçeriz?', ['Santimetre', 'Kilometre', 'Litre']],
    'sadaka-tasi': ['Osmanlı’da sadaka taşına ne yapılırdı?', ['İhtiyacı olan için para bırakılırdı', 'Üstüne yazı yazılırdı', 'Çocuklar üstüne çıkardı']],
    'para-ustu': ['Sepet 7 lira. 10 lira verdin. Kaç lira para üstü alırsın?', ['3 lira', '17 lira', '7 lira']],
    'kg-g': ['1 kilogram kaç gramdır?', ['1000', '100', '10']],
    'yarim-kg': ['Yarım kilogram kaç gramdır?', ['500', '250', '50']],
    'yarim-litre': ['Kaç tane yarım litre 1 litre eder?', ['2', '4', '5']],
    'l-ml': ['1 litre kaç mililitredir?', ['1000', '100', '10']],
    km: ['1 kilometre kaç metredir?', ['1000', '100', '10']],
    'cm-mm': ['1 santimetre kaç milimetredir?', ['10', '100', '1000']]
  };

  zamanKesif.kaydet('pazar', {
    arka: 'carsi',
    adimlar: g => [
      { id: 'kesfet', ad: 'Çarşı Turu', simge: '🔍', arka: 'carsi', arkaSecenek: { bolum: 'kasa' }, oyna: kesfet },
      { id: 'kasa', ad: 'Kasa', simge: '💰', arka: 'carsi', arkaSecenek: { bolum: 'kasa' }, gorev: kasaGorev, bilgiler: () => ['madeni-kagit', ...karistir(['para-say', 'lira-kurus', 'para-ustu', 'para-say'])] },
      { id: 'terazi', ad: 'Terazi', simge: '⚖️', arka: 'carsi', arkaSecenek: { bolum: 'terazi' }, gorev: teraziGorev, bilgiler: () => karistir(['kilogram', 'denge', 'kg-g', 'yarim-kg', 'dogru-tarti', 'kilogram']) },
      { id: 'limonata', ad: 'Limonata Standı', simge: '🥛', arka: 'carsi', arkaSecenek: { bolum: 'limonata' }, gorev: limonataGorev, bilgiler: () => karistir(['litre', 'yarim-litre', 'l-ml', 'litre']) },
      { id: 'kumas', ad: 'Kumaş Tezgâhı', simge: '📏', arka: 'carsi', arkaSecenek: { bolum: 'kumas' }, gorev: kumasGorev, bilgiler: () => karistir(['metre-cm', 'cetvel', 'cm-mm', 'km', 'metre-cm']) },
      { id: 'birim', ad: 'Hangi Birim?', simge: '🧺', arka: 'carsi', arkaSecenek: { bolum: 'birim' }, gorev: birimGorev, bilgiler: () => ['birim-sec', 'birim-sec', 'birim-sec', 'birim-sec', 'birim-sec'] },
      zamanKesif.kilitAdimi(KILIT_SORU),
      { id: 'usta', ad: 'Pazar Alışverişi', simge: '⭐', tur: 'usta', arka: 'carsi', arkaSecenek: { bolum: 'terazi' }, tekrarYok: true, gorev: ustaGorev,
        bilgiler: gg => ['kilogram', 'litre', 'metre-cm', gg === 2 ? 'para-say' : 'para-ustu', 'sadaka-tasi'] }
    ]
  });
})();
