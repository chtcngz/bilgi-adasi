// Genel Kültür Koyu (2nd to 4th grade, one bay for all three): its first topic is the clock, on two islands, Analog
// Saat and then Dijital Saat (islands/genel-kultur/saat-veri.js holds their stations and questions, saat.js draws the
// clocks). The bay follows the rule of every island of Keşif Haritası (CLAUDE.md): its stations open one after
// another, a station is done once every question of it has been asked (a station's round asks all of them, the first
// time in the order they are written: the easy ones first), and when every station of an island is done its
// 🏁 Son Tekrar asks the questions still answered wrong until each one is answered right. Then the island is finished,
// brings one reward to the aquarium and the next island opens.
// The first time a station is opened its lesson comes before the round: cards with a clock that moves (Ders); the
// island's panel and a round's result screen show it again.
// After the clock come the topic islands (Yönler ve Harita, Paralar ve Ölçme, Takvim, Mevsimler, Romen Rakamları:
// islands/zaman-kesif/), which have an engine of their own; this file puts them on the map after Dijital Saat, keeps
// their progress (`kesif`) and gives their rewards.
// Saved as genel-kultur-<player id>: { soru: { 'tam:0': { g, d, y, h } } (asked, right, wrong, last answer wrong),
// ders: { tam: 1 } (lessons seen), bitti: { analog: 1 } (the clock's islands finished), yildiz: { tam: 3 } (a
// station's best round), kesif: the topic islands' progress (see islands/zaman-kesif/motor.js) }.
(() => {
  const V = saatVeri, C = saatCiz;
  const dialog = $('genel-game'), stage = $('genel-stage');
  if (!dialog) return;
  const AD = 'Genel Kültür', KAYIT = 'genel-kultur-', SON_TUR = 12;
  const ADALAR = V.adalar;
  const sorular = ADALAR.flatMap(ada => ada.duraklar.flatMap(d => d.sorular));
  const records = new Map();
  let progress = null, run = null, activeMotor = null;
  function stopActive() {
    if (activeMotor) { activeMotor.durdur(); activeMotor = null; }
  }
  const dersModulu = durak => {
    if (durak?.ada?.id === 'analog' && typeof analogDersler !== 'undefined') return analogDersler.modul(durak.id);
    if (durak?.ada?.id === 'dijital' && typeof dijitalDersler !== 'undefined') return dijitalDersler.modul(durak.id);
    return null;
  };
  const stripEmoji = s => String(s || '').replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').replace(/\s+/g, ' ').trim();

  /* ---------- Progress ---------- */
  const blank = () => ({ soru: {}, ders: {}, bitti: {}, yildiz: {} });
  function load(id) {
    if (records.has(id)) return records.get(id);
    const saved = readRecord(KAYIT + id), record = blank();
    if (saved && typeof saved === 'object') {
      record.kule = saved.kule === true;
      if (saved.kesif && typeof saved.kesif === 'object') record.kesif = saved.kesif;
      for (const q of sorular) { const row = saved.soru?.[q.id]; if (row && typeof row === 'object') record.soru[q.id] = row; }
      for (const ada of ADALAR) {
        if (saved.bitti?.[ada.id]) record.bitti[ada.id] = 1;
        for (const d of ada.duraklar) {
          if (saved.ders?.[d.id]) record.ders[d.id] = 1;
          const n = saved.yildiz?.[d.id];
          if (Number.isInteger(n) && n > 0) record.yildiz[d.id] = Math.min(3, n);
        }
      }
    }
    records.set(id, record);
    return record;
  }
  let storageNote = '';
  function save() {
    try { localStorage.setItem(KAYIT + activeProfile.id, JSON.stringify(progress)); storageNote = ''; }
    catch { storageNote = 'İlerlemen yalnızca bu oturumda saklanabildi.'; }
  }
  function note(q, right) {
    const row = progress.soru[q.id] ??= { g: 0, d: 0, y: 0, h: 0 };
    row.g++;
    if (right) { row.d++; row.h = 0; } else { row.y++; row.h = 1; }
    save();
  }
  const sorulmus = (q, p = progress) => !!p.soru[q.id]?.g;
  const yanlis = (q, p = progress) => !!p.soru[q.id]?.h;
  const ogrenildi = (q, p = progress) => { const r = p.soru[q.id]; return !!r && r.d >= 2 && !r.h; };
  const durakBitti = (d, p = progress) => d.sorular.every(q => sorulmus(q, p));
  const sorulan = d => d.sorular.filter(q => sorulmus(q)).length;
  const tekrarlar = (ada, p = progress) => ada.duraklar.flatMap(d => d.sorular.filter(q => yanlis(q, p)));
  const hepsiBitti = (ada, p = progress) => ada.duraklar.every(d => durakBitti(d, p));
  const adaBitti = (ada, p = progress) => !!p.bitti[ada.id] || (hepsiBitti(ada, p) && !tekrarlar(ada, p).length);
  const oynandi = d => d.sorular.some(q => progress.soru[q.id]);
  const adaAcik = k => devAll() || k === 0 || adaBitti(ADALAR[k - 1]) || ADALAR[k].duraklar.some(oynandi);
  const durakAcik = (ada, n) => devAll() || n === 0 || durakBitti(ada.duraklar[n - 1]) ||
    ada.duraklar.slice(n).some(d => oynandi(d) || !!progress.ders[d.id]);
  const sonVakti = ada => hepsiBitti(ada) && !adaBitti(ada);
  const ilkDurak = ada => { const n = ada.duraklar.findIndex(d => !durakBitti(d)); return n; };
  const adaAdi = ada => ada.ad + ' Adası';
  // The islands that have just been finished: kept in bitti, and each brings one reward to the tank.
  function yeniBitenler() {
    const got = [];
    for (const ada of ADALAR) {
      if (progress.bitti[ada.id] || !adaBitti(ada)) continue;
      progress.bitti[ada.id] = 1;
      got.push({ ada, prize: akvaryum.odul({ anahtar: 'genel:' + ada.id + ':tamam', neden: AD + ' · ' + ada.ad + ' bitti' }) });
    }
    if (got.length) save();
    return got;
  }
  const kapali = () => ADALAR.filter((_, k) => !adaAcik(k)).map(adaAdi);

  /* ---------- The topic islands after the clock, with their own engine (islands/zaman-kesif/) ---------- */
  // Island k of the bay is ADALAR[k] (the clock) for k < KESIF, else the engine's island k − KESIF.
  const Z = typeof zamanKesif !== 'undefined' ? zamanKesif : null, KESIF = ADALAR.length;
  const konular = () => Z ? Array.from({ length: Z.sayi }, (_, i) => Z.ozet(i)) : [];
  if (Z) Z.bagla({
    kayit: () => progress.kesif ??= {},
    kaydet: save,
    // the first of them opens once the clock's islands are finished
    ilkAcik: () => ADALAR.every(ada => adaBitti(ada)),
    // an island has just been finished (its Son Tekrar passed): one reward to the tank
    bitti: (id, ad) => akvaryum.odul({ anahtar: 'genel:' + id + ':tamam', neden: AD + ' · ' + ad + ' bitti' }),
    kapandi: () => kesifHaritasi.yenile()
  });

  /* ---------- Settings → İlerleme ---------- */
  window.genelKultur = {
    summary(id) {
      const p = load(id);
      return {
        adalar: ADALAR.map(ada => {
          const list = ada.duraklar.flatMap(d => d.sorular);
          return { ad: adaAdi(ada), simge: ada.simge, soru: list.length, sorulan: list.filter(q => sorulmus(q, p)).length,
            ogrenilen: list.filter(q => ogrenildi(q, p)).length, durak: ada.duraklar.length + 1, biten: ada.duraklar.filter(d => durakBitti(d, p)).length + (adaBitti(ada, p) ? 1 : 0),
            tekrar: tekrarlar(ada, p).length, bitti: adaBitti(ada, p) };
        }).concat(Z ? Array.from({ length: Z.sayi }, (_, i) => Z.ozet(i, p.kesif ??= {})).filter(o => o.hazir).map(o => ({ ad: o.ad, simge: o.simge,
          soru: o.bilgi, sorulan: o.sorulan, ogrenilen: o.ogrenilen, durak: o.adim, biten: o.biten, tekrar: o.eksik, bitti: o.bitti })) : []),
        any: Object.keys(p.soru).length > 0 || Object.keys(p.ders).length > 0 || Object.keys(p.kesif?.bilgi || {}).length > 0
      };
    },
    reset(id) {
      records.set(id, blank());
      try { localStorage.removeItem(KAYIT + id); } catch {}
      if (activeProfile?.id === id) { progress = records.get(id); kesifHaritasi.yenile(); }
    }
  };

  /* ---------- Helpers ---------- */
  const esc = text => String(text ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const plain = text => String(text).replace(/\*\*/g, '').replace(/<[^>]+>/g, '');
  const el = (tag, className, html) => { const node = document.createElement(tag); if (className) node.className = className; if (html !== undefined) node.innerHTML = html; return node; };
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const letters = ['A', 'B', 'C', 'D'];
  const ikon = d => C.ikon(d.ornek, !!d.dijital, d.id);
  const IKON_GERI = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:block" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  const IKON_ILERI = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="display:block" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>';

  /* ---------- Explaining a time ---------- */
  const { rakam, sayi } = V;
  const saatNo = t => V.saat12(V.saatOf(t)), sonraki = t => V.saat12(V.saatOf(t) + 1);
  // how the analog clock at t is read
  function anlat(t) {
    const m = V.dakikaOf(t), h = saatNo(t), n = sonraki(t);
    if (!m) return 'Yelkovan 12’de: saat başı. Akrep ' + rakam(h, 2) + ': <b>' + V.kac(t) + '</b>.';
    if (m === 30) return 'Yelkovan 6’da: buçuk, 30 dakika geçti. Akrep ' + h + ' ile ' + rakam(n, 3) + ' ortasında: <b>' + V.kac(t) + '</b>.';
    if (m < 30) return 'Yelkovan ' + V.yelkovanYeri(m) + ': saat başından bu yana ' + (m === 15 ? 'çeyrek saat (15 dakika)' : m + ' dakika') + ' geçti. Akrep ' +
      rakam(h, 0) + ' geçti: <b>' + V.kac(t) + '</b>.';
    return 'Yelkovan ' + V.yelkovanYeri(m) + ': saat başına ' + (m === 45 ? 'çeyrek saat (15 dakika)' : 60 - m + ' dakika') + ' var. Akrep ' + rakam(n, 1) +
      ' yaklaştı ama daha varmadı: <b>' + V.kac(t) + '</b>.';
  }
  // how a digital clock at t is read (gun: 24-hour, with the part of the day)
  function dijitalAnlat(t, gun) {
    const h = V.saatOf(t), m = V.dakikaOf(t), d = V.dijital(t);
    let s = 'İki noktanın solu saat: <b>' + d.slice(0, 2) + '</b>, sağı dakika: <b>' + d.slice(3) + '</b>. ';
    if (h > 12) s += h + ' − 12 = ' + (h - 12) + ': ' + V.vakit(t) + ' saat ' + sayi(h - 12) + '. ';
    s += !m ? 'Dakika 00: saat başı. ' : m === 30 ? 'Dakika 30: buçuk. ' : m < 30 ? 'Saat başından bu yana ' + (m === 15 ? 'çeyrek saat' : m + ' dakika') + ' geçti. ' :
      'Saat başına 60 − ' + m + ' = ' + (60 - m) + ' dakika var. ';
    return s + '→ <b>' + (gun ? V.vakitli(t) : V.kac(t)) + '</b>.';
  }
  // 5’er sayarak: "5, 10, 15, 16, 17"
  function say(n) {
    const list = [];
    for (let x = 5; x <= n; x += 5) list.push(x);
    for (let x = Math.floor(n / 5) * 5 + 1; x <= n && n % 5; x++) list.push(x);
    return list.join(', ');
  }
  function akrepIpucu(t) {
    const m = V.dakikaOf(t), h = saatNo(t), n = sonraki(t);
    if (!m) return 'akrep tam ' + rakam(h, 3) + ' üstünde olmalı.';
    if (m === 30) return 'akrep ' + h + ' ile ' + rakam(n, 3) + ' tam ortasında olmalı.';
    if (m < 30) return 'akrep ' + rakam(h, 0) + ' biraz geçmiş olmalı (' + h + ' ile ' + rakam(n, 3) + ' arasında).';
    return 'akrep ' + rakam(n, 1) + ' yaklaşmış ama daha varmamış olmalı (' + h + ' ile ' + rakam(n, 3) + ' arasında).';
  }
  const yelkovanHedef = m => m % 5 === 0 ? rakam(m / 5 || 12, 1) + ' getir (' + m + ' dakika)' :
    rakam(Math.floor(m / 5) || 12, 4) + ' ' + (m % 5) + ' çizgi öteye getir (' + m + ' dakika)';
  // what to look at again after a wrong setting of the hands: t the right time, c the child's
  function kurIpucu(t, c) {
    const tm = V.dakikaOf(t), cm = V.dakikaOf(c), th = V.mod(V.saatOf(t), 12), ch = V.mod(V.saatOf(c), 12);
    if (tm === cm) return 'Yelkovan doğru yerde! Şimdi akrebe bak: ' + akrepIpucu(t);
    if (th === ch) return 'Akrep doğru! Şimdi yelkovanı ' + yelkovanHedef(tm) + '.';
    return 'Önce yelkovanı ' + yelkovanHedef(tm) + '. Sonra akrebe bak: ' + akrepIpucu(t);
  }
  function kurHedefSayi(t, c) {
    const tm = V.dakikaOf(t), cm = V.dakikaOf(c);
    if (tm === cm) return tm > 30 ? sonraki(t) : saatNo(t);
    return Math.floor(tm / 5) || 12;
  }

  /* ---------- The bay on Keşif Haritası ---------- */
  function sonrakiAdim() {
    const k = ADALAR.findIndex(ada => !adaBitti(ada));
    if (k < 0) {
      const s = Z?.siradaki();
      if (!s) return null;
      const o = Z.ozet(s.i);
      return { k: KESIF + s.i, n: s.n, son: !!s.son, label: o.simge + ' ' + o.kisa + ' · ' + (s.son ? '🏁 Son Tekrar' : Z.adimAdi(s.i, s.n)) };
    }
    const ada = ADALAR[k];
    if (sonVakti(ada)) return { k, son: true, label: ada.simge + ' ' + ada.ad + ' · 🏁 Son Tekrar' };
    const n = ilkDurak(ada);
    return { k, n, label: ada.simge + ' ' + ada.ad + ' · ' + ada.duraklar[n].ad };
  }
  const git = adim => adim.k >= KESIF ? Z.ac(adim.k - KESIF, adim.son ? Infinity : adim.n) : adim.son ? startSon(adim.k) : startDurak(adim.k, adim.n);
  const gezi = document.getElementById('kesif-rotasi');
  if (gezi) gezi.addEventListener('kule-ac', startKule);
  else kesifHaritasi.koy({
    id: 'genel', kart: 'genel-card', ad: 'Genel Kültür Koyu', lead: 'Saat, yönler, paralar, takvim ve daha fazlası', simge: '🌍', tema: 'genel',
    hazirla() { progress = load(activeProfile.id); },
    adalar() {
      const adim = sonrakiAdim();
      return ADALAR.map((ada, k) => {
        const biten = ada.duraklar.filter(d => durakBitti(d)).length + (adaBitti(ada) ? 1 : 0);
        return { ad: adaAdi(ada), kisa: ada.kisa, simge: ada.simge, resim: HARITA_RESMI[ada.id], not: adaBitti(ada) ? '✓ Bitti' : biten + ' / ' + (ada.duraklar.length + 1) + ' durak',
          durum: !adaAcik(k) ? 'locked' : adaBitti(ada) ? 'done' : adim?.k === k ? 'now' : 'open' };
      }).concat(Z ? Z.adalar().map((ada, i) => ({ ...ada, durum: ada.durum === 'open' && adim?.k === KESIF + i ? 'now' : ada.durum })) : []);
    },
    duraklar(k) {
      if (k >= KESIF) return Z.duraklar(k - KESIF);
      const ada = ADALAR[k], now = ilkDurak(ada), son = sonVakti(ada);
      const list = ada.duraklar.map((d, n) => {
        const done = durakBitti(d);
        return { simge: d.simge, resim: ikon(d), ad: d.ad, etiket: adaAdi(ada) + ', ' + d.ad,
          not: done ? '📗 ' + d.sorular.filter(q => ogrenildi(q)).length + ' / ' + d.sorular.length : sorulan(d) + ' / ' + d.sorular.length,
          durum: !durakAcik(ada, n) ? 'locked' : done ? 'done' : n === now ? 'now' : 'open',
          kilit: n ? 'Önce ' + ada.duraklar[n - 1].ad + ' durağı bitmeli' : '' };
      });
      list.push({ simge: '🏁', ad: 'Son Tekrar', etiket: adaAdi(ada) + ', Son Tekrar', not: adaBitti(ada) ? '✓ Bitti' : son ? tekrarlar(ada).length + ' soru' : 'En sonda',
        durum: adaBitti(ada) ? 'done' : son ? 'now' : devAll() ? 'open' : 'locked', kilit: 'Son Tekrar, bütün duraklar bitince açılır' });
      return list;
    },
    ac: (k, n) => k >= KESIF ? Z.ac(k - KESIF, n) : n === ADALAR[k].duraklar.length ? startSon(k) : startDurak(k, n),
    kilit: k => k >= KESIF ? Z.kilit(k - KESIF) : 'Önce ' + adaAdi(ADALAR[k - 1]) + ' bitmeli: bütün durakları ve 🏁 Son Tekrar',
    panel(level, k) {
      const { sonraki, kutu, dugme, olcer } = kesifHaritasi.parca;
      const parts = [];
      if (level === 'ada' && k >= KESIF) {
        const i = k - KESIF, o = Z.ozet(i), adim = sonrakiAdim();
        if (!o.hazir) {
          parts.push(kutu('<strong>' + o.simge + ' ' + o.ad + ' · Yakında</strong><small>' + o.konu + '. Bu ada yapılıyor; hazır olunca açılacak.</small>'));
          return parts;
        }
        if (adim?.k === k) parts.push(sonraki(adim.son ? '🏁' : '▶', adim.son ? 'Son Tekrar' : 'Sıradaki', adim.label, () => git(adim)));
        else if (o.bitti) parts.push(sonraki('🎉', o.ad + ' bitti', 'Kutlamayı yeniden gör', () => Z.final(i)));
        parts.push(kutu('<strong>' + o.simge + ' ' + o.ad + '</strong><small>' + o.konu + '.</small>' +
          olcer(o.bilgi ? o.ogrenilen / o.bilgi : 0) + '<small>📗 ' + o.ogrenilen + ' / ' + o.bilgi + ' bilgi öğrenildi.</small>' +
          '<small>Önce 🔍 Keşfet, sonra oyunlar, 🔐 Sandığın Kilitleri ve ⭐ Usta görevi gelir. Bir bilgi iki kez doğru bilinince öğrenilmiş sayılır. ' +
          'Bütün duraklar bitince 🏁 Son Tekrar, öğrenilmemiş her bilgiyi öğrenilene kadar sorar; sonra ada biter ve akvaryumuna bir ödül gelir.</small>'));
        parts.push(kutu('<strong>📖 Keşif Defteri</strong><small>Bu adada öğrendiğin bütün bilgiler; dokununca sesli okunur.</small>'));
        parts.at(-1).append(dugme('📖 Defteri aç', () => Z.defter(i)));
        return parts;
      }
      if (level === 'ada') {
        const ada = ADALAR[k], list = ada.duraklar.flatMap(d => d.sorular), learned = list.filter(q => ogrenildi(q)).length;
        const son = sonVakti(ada), bitti = adaBitti(ada), n = ilkDurak(ada);
        parts.push(son ? sonraki('🏁', 'Son Tekrar', ada.ad + ' · ' + tekrarlar(ada).length + ' soru', () => startSon(k)) :
          sonraki('▶', bitti ? 'Yeniden oyna' : 'Sıradaki', ada.ad + ' · ' + ada.duraklar[Math.max(0, n)].ad, () => startDurak(k, Math.max(0, n))));
        parts.push(kutu('<strong>' + ada.simge + ' ' + adaAdi(ada) + '</strong><small>' + ada.lead + '</small>' + olcer(list.filter(q => sorulmus(q)).length / list.length) +
          '<small>' + (bitti ? '🏁 Adayı bitirdin! ' : son ? '🏁 Bütün durakları bitirdin; Son Tekrar’da ' + tekrarlar(ada).length + ' soru seni bekliyor. ' : '') +
          '📗 ' + learned + ' / ' + list.length + ' soru öğrenildi.</small>' +
          '<small>Her durak önce kısa bir dersle başlar. Bir durağın bütün soruları sorulunca sıradaki durak açılır. Bütün duraklar bitince 🏁 Son Tekrar’da ' +
          'yanlış yaptığın sorular, hepsini doğru bilene kadar yeniden gelir. Son Tekrar bitince ada biter ve akvaryumuna bir ödül gelir.</small>'));
        const ders = kutu('<strong>📖 Dersler</strong><small>Bir durağın dersini yeniden gör.</small><div class="kh-row saat-dersler"></div>');
        const row = ders.querySelector('.saat-dersler');
        ada.duraklar.forEach((d, i) => {
          if (!durakAcik(ada, i)) return;
          const b = dugme(d.ad, () => startSaatDurak(d, { baslangicAsama: 0, atlaIzni: true }));
          const img = el('img'); img.src = ikon(d); img.alt = ''; b.prepend(img);
          row.append(b);
        });
        parts.push(ders);
        return parts;
      }
      const adim = sonrakiAdim(), all = sorular.length, learned = sorular.filter(q => ogrenildi(q)).length;
      if (adim) parts.push(sonraki('▶', 'Sıradaki', adim.label, () => git(adim)));
      else parts.push(kutu('<strong>🏅 Saat ustası!</strong><small>İki adayı da bitirdin. Artık analog ve dijital saati okuyup kurabilir, süreleri hesaplayabilirsin.</small>'));
      parts.push(sonraki('🕰️', 'Saat Kulesi', progress.kule ? '✓ Kule çalışıyor · Yeniden oyna' : '23 Nisan şenliği için kuleyi çalıştır.', startKule));
      parts.push(kutu('<strong>⏰ Saat · 📗 ' + learned + ' / ' + all + ' soru öğrenildi</strong>' + olcer(sorular.filter(q => sorulmus(q)).length / all) +
        '<small>Önce 🕰️ Analog Saat Adası: akrep ve yelkovan, tam saat, buçuk, çeyrek, beşer ve birer dakika. O bitince 📟 Dijital Saat Adası açılır: ' +
        'dijital saat, öğleden sonra ve akşam saatleri, “saat kaçta?”, ne kadar sürdü. Sonra her konu kendi adasında: ' +
        konular().map(o => o.simge + ' ' + o.kisa).join(', ') + '.</small>' +
        '<small>🐠 Bir adanın bütün duraklarını ve 🏁 Son Tekrar’ını bitirince akvaryumuna yeni bir balık ya da süs gelir.</small>'));
      return parts;
    }
  });

  /* ---------- Analog & Dijital Saat Adaları · 4 Aşamalı gkMotor Kabuğu (Sıfır Emoji) ---------- */
  const SAAT_OVGU = ['Harika, doğru bildin!', 'Süper, tam isabet!', 'Aferin, çok güzel!', 'Bravo, işte bu!'];

  // a clock island's painted design: the Analog Saat island (Bölüm 1) and the Dijital Saat island (Bölüm 2)
  const resimliOf = ada => ada?.id === 'analog' ? true : ada?.id === 'dijital' ? 'dijital' : false;
  const HARITA_RESMI = {
    analog: 'assets/images/genel-kultur/analog-saat/harita-analog-saat.webp',
    dijital: 'assets/images/genel-kultur/dijital-saat/harita-dijital-saat.webp'
  };

  function saatKabukId(kabuk) {
    const baslik = kabuk.ust.querySelector('.gk-ust-baslik');
    if (baslik) baslik.id = 'genel-prompt';
  }

  function aciklama(q) {
    const t = q.zaman;
    switch (q.t) {
      case 'el': return q.el === 'akrep' ? '<b>Akrep</b> kısa ve kalın ibredir; saati gösterir.' : '<b>Yelkovan</b> uzun ve ince ibredir; dakikayı gösterir.';
      case 'oku': case 'kur': return anlat(t) + (q.kaynak === 'dijital' ? ' Dijital saatte: <b>' + V.dijital(t) + '</b>.' : '');
      case 'dk': {
        const m = V.dakikaOf(t);
        return q.yon === 'kaldi' ? 'Yelkovan ' + V.yelkovanYeri(m) + '. Yelkovandan 12’ye kadar say: ' + say(60 - m) + ' → saat başına <b>' + (60 - m) + ' dakika</b> var.' :
          'Yelkovan ' + V.yelkovanYeri(m) + '. 12’den yelkovana kadar say: ' + say(m) + ' → <b>' + m + ' dakika</b> geçti.';
      }
      case 'doku': return dijitalAnlat(t, !!q.v);
      case 'dsec': return (q.v ? dijitalAnlat(t, true) : anlat(t)) + ' Dijital saatte: <b>' + (q.v ? V.dijital(t) : V.dijital12(t)) + '</b>.';
      case 'asec': return dijitalAnlat(t, false) + ' Analog saatte yelkovan ' + V.yelkovanYeri(V.dakikaOf(t)) + '.';
      case 'dkur': {
        const h = V.saatOf(t);
        return (q.kaynak === 'analog' ? anlat(t) : esc(V.kac(t)) + '.') + (q.v && h > 12 ? ' ' + V.buyuk(V.vakit(t)) + ' olduğu için saate 12 ekleriz: ' + (h - 12) + ' + 12 = ' + h + '.' : '') +
          ' Dijital saatte: <b>' + (q.v ? V.dijital(t) : V.dijital12(t)) + '</b>' + (!q.v && h < 12 ? ' (öğleden sonraysa ' + V.dijital(t + 720) + ')' : '') + '.';
      }
      case 'kacta': return (q.d ? dijitalAnlat(t, false) : anlat(t)) + ' “Saat kaçta?” sorusuna: <b>' + V.kacta(t) + '</b>. (geçiyor → geçe, var → kala)';
      default: return esc(q.b);
    }
  }

  function startSaatDurak(durak, { baslangicAsama = 0, atlaIzni = false } = {}) {
    stopActive();
    run = null;
    if (!dialog.open) dialog.showModal();
    dialog.dataset.mood = '';
    const dersDef = dersModulu(durak);
    const list = durak.sorular.some(q => sorulmus(q)) ? V.shuffle([...durak.sorular]) : [...durak.sorular];
    if (!dersDef) {
      const kabuk = gkMotor.kabuk(stage, { ustBaslik: durak.ada.ad + ' · ' + durak.ad, asama: 3, tema: 'atolye', otoSes: true, resimli: resimliOf(durak.ada) });
      saatKabukId(kabuk);
      activeMotor = kabuk;
      return saatPekistir(kabuk, 'durak', durak.ada, durak, list);
    }
    const modul = {
      ...dersDef,
      pekistir(kabukApi) {
        progress.ders[durak.id] = 1;
        save();
        const sorularSirali = durak.sorular.some(q => sorulmus(q)) ? V.shuffle([...durak.sorular]) : [...durak.sorular];
        saatPekistir(kabukApi, 'durak', durak.ada, durak, sorularSirali);
      }
    };
    activeMotor = gkMotor.calistir(stage, modul, {
      baslangicAsama,
      atlaIzni,
      ustBaslik: durak.ada.ad + ' · ' + durak.ad,
      resimli: resimliOf(durak.ada), // the clock island's painted design (Bölüm 1 analog, Bölüm 2 dijital)
      onAsamaDegis(asama) {
        if (asama === 3 && !progress.ders[durak.id]) {
          progress.ders[durak.id] = 1;
          save();
        }
      },
      onKapat: () => dialog.close()
    });
    saatKabukId(activeMotor.kabuk);
  }

  function startSaatSon(ada) {
    stopActive();
    if (!dialog.open) dialog.showModal();
    dialog.dataset.mood = '';
    const list = tekrarlar(ada).length ? tekrarlar(ada) : ada.duraklar.flatMap(d => d.sorular);
    const kabuk = gkMotor.kabuk(stage, { ustBaslik: ada.ad + ' · Son Tekrar', asama: 3, tema: 'atolye', otoSes: true, resimli: resimliOf(ada) });
    saatKabukId(kabuk);
    activeMotor = kabuk;
    saatPekistir(kabuk, 'son', ada, null, V.shuffle(list).slice(0, SON_TUR));
  }

  function startDurak(k, n) {
    const ada = ADALAR[k], durak = ada.duraklar[n];
    if (!adaAcik(k) || !durakAcik(ada, n)) return;
    const baslangicAsama = progress.ders[durak.id] ? 3 : 0;
    startSaatDurak(durak, { baslangicAsama, atlaIzni: !!progress.ders[durak.id] });
  }

  function startSon(k) {
    const ada = ADALAR[k];
    if (!adaAcik(k) || (!sonVakti(ada) && !devAll())) return;
    startSaatSon(ada);
  }

  function saatPekistir(kabuk, kind, ada, durak, list) {
    run = {
      kind, ada, durak, items: list.map(q => ({ q, sonuc: null })), turn: 0, right: 0, streak: 0,
      kapali: kapali(), durakOnce: durak ? durakBitti(durak) : false, gk: true, tus: null
    };
    const mine = run;
    playCue('start');

    function noktalar() {
      const d = el('div', 'gk-noktalar');
      d.setAttribute('aria-label', (run.turn + 1) + ' / ' + run.items.length);
      run.items.forEach((it, n) => {
        const cls = it.sonuc === null ? (n === run.turn ? ' aktif' : '') : (it.sonuc ? ' bitti' : '');
        d.append(el('i', 'gk-nokta' + cls));
      });
      return d;
    }

    function sor() {
      if (run !== mine || kabuk.durdu) return;
      run.tus = null;
      const item = run.items[run.turn], q = item.q, d = q.durak, t = q.zaman;
      dialog.dataset.mood = '';
      kabuk.adimSifirla();
      kabuk.asamaGoster(3);
      kabuk.arkaPlan('atolye');
      kabuk.gecis();

      // Soru sayacı ve seri rozeti (sıfır emoji)
      const ustSatir = el('div', 'saat-ust-satir');
      const hap = el('span', 'saat-durum-hap', 'Soru ' + (run.turn + 1) + ' / ' + run.items.length + (kind === 'son' ? ' · ' + esc(d.ad) : ''));
      ustSatir.append(hap);
      // the island's painted design: a star that fills when this question is answered right
      const yildiz = kabuk.resimli ? el('span', 'saat-soru-yildiz', gkSanat.ikon('yildizBos')) : null;
      if (yildiz) { yildiz.setAttribute('aria-hidden', 'true'); ustSatir.append(yildiz); }
      if (run.streak >= 3) {
        ustSatir.append(el('span', 'saat-seri-hap', gkSanat.ikon('yildiz') + '<span>' + run.streak + ' üst üste!</span>'));
      }
      kabuk.alan.append(ustSatir);

      let prompt = '';
      const analogHtml = (x, more) => C.analog(x, Object.assign({ halka: !!q.y }, more));
      const metinSecenek = (dogru, yanlisList, metinFn) => [dogru, ...yanlisList].map((x, n) => ({ html: esc(metinFn(x)), label: metinFn(x), right: n === 0 }));

      function sonucGoster(right, aciklamaHtml, { ikinci = false } = {}) {
        if (run !== mine || kabuk.durdu) return;
        run.tus = null;
        item.sonuc = right && !ikinci;
        if (right && !ikinci) { run.right++; run.streak++; } else run.streak = 0;
        if (yildiz && right) { yildiz.innerHTML = gkSanat.ikon('yildiz'); yildiz.classList.add('dolu'); }
        kabuk.ipucu(null);
        const mesaj = right ? (ikinci ? 'Buldun! İkinci denemede doğru!' : pick(SAAT_OVGU)) : 'Sorun değil, doğrusuna birlikte bakalım!';
        kabuk.soyle(mesaj, { duygu: right ? 'sevinen' : 'tesvik', oku: true });
        playCue(right ? 'correct' : 'retry');

        const kart = el('div', 'saat-aciklama-kart' + (right ? ' dogru' : ''),
          '<span class="saat-aciklama-ikon">' + gkSanat.ikon(right ? 'tik' : 'ipucu') + '</span>' +
          '<p>' + aciklamaHtml + '</p>' +
          '<button type="button" class="saat-aciklama-ses" aria-label="Açıklamayı sesli dinle" title="Açıklamayı dinle">' + gkSanat.ikon('ses') + '</button>');
        kart.setAttribute('role', 'status');
        kart.querySelector('.saat-aciklama-ses').onclick = () => kabuk.oku(plain(aciklamaHtml));
        kabuk.alan.append(kart);

        const last = run.turn === run.items.length - 1;
        kabuk.altBar.innerHTML = '';
        const ileri = kabuk.buton(last ? 'Sonucu gör ›' : 'Sıradaki soru ›', {
          sinif: 'gk-ileri gk-parla',
          onClick: () => {
            if (last) saatFinish(kabuk);
            else { run.turn++; sor(); }
          }
        });
        kabuk.altBar.append(noktalar(), ileri);
        kabuk.zamanla(() => ileri.focus({ preventScroll: true }), 60);
      }

      function secenekKur(options, resimli = false) {
        const grid = el('div', 'gk-secenekler' + (resimli ? ' saat-resimli' : ''));
        grid.dataset.n = options.length;
        V.shuffle(options).forEach((o, n) => {
          const b = el('button', 'gk-btn gk-secenek ' + (resimli ? 'saat-resim-secenek' : 'saat-harfli') + (kabuk.resimli ? ' ba-btn-choice' : ''),
            '<span class="saat-harf-rozet" aria-hidden="true">' + letters[n] + '</span>' +
            (resimli ? '<span class="saat-resim-kutu">' + o.html + '</span>' : '<span class="gk-btn-yazi">' + o.html + '</span>'));
          if (kabuk.resimli === 'dijital') b.append(gkMotor.dogruIsaret());
          b.type = 'button';
          b.dataset.right = o.right ? '1' : '';
          b.setAttribute('aria-label', letters[n] + ') ' + o.label);
          b.onclick = () => {
            if (item.sonuc !== null) return;
            const right = b.dataset.right === '1';
            grid.querySelectorAll('button').forEach(x => { x.disabled = true; });
            grid.querySelector('[data-right="1"]')?.classList.add('gk-dogru', 'is-correct');
            if (!right) { b.classList.add('gk-yanlis', kabuk.resimli ? 'is-wrong' : 'gk-sars'); }
            else { try { fx.burst(b, { symbols: ['◆', '•', '●'], count: 10 }); } catch {} }
            note(q, right);
            const svg = kabuk.icerik.querySelector('.saat-analog');
            if (svg && q.zaman !== null && !q.saatler && ['oku', 'dk', 'kacta', 'dsec', 'bilgi'].includes(q.t)) {
              const m = V.dakikaOf(q.zaman);
              if (m > 0) { svg.dataset.vurgu = m > 30 ? 'kalan' : 'yay'; C.ibreler(svg, q.zaman); }
            }
            sonucGoster(right, aciklama(q));
          };
          grid.append(b);
        });
        kabuk.alan.append(grid);
      }

      switch (q.t) {
        case 'el': {
          prompt = q.el === 'akrep' ? 'Akrebe dokun!' : 'Yelkovana dokun!';
          const wrap = el('div', 'saat-sahne-kolon', C.analog(t, { tut: true }) + '<span class="saat-etiket-kutu">Doğru ibreye dokun!</span>');
          kabuk.icerik.append(wrap);
          const svg = wrap.querySelector('.saat-analog');
          svg.classList.add('dokunulur');
          svg.onclick = e => {
            if (item.sonuc !== null) return;
            let hand = e.target.closest?.('.saat-tut')?.dataset.el;
            if (!hand) {
              const box = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
              const x = (e.clientX - box.left) / box.width * vb.width + vb.x, y = (e.clientY - box.top) / box.height * vb.height + vb.y;
              const a = V.mod(Math.atan2(x, -y) * 180 / Math.PI, 360), diff = b => Math.abs(((a - b + 540) % 360) - 180);
              hand = diff(V.dakikaOf(t) * 6) <= diff(V.mod(t, 720) / 2) ? 'm' : 'h';
            }
            const want = q.el === 'akrep' ? 'h' : 'm', right = hand === want;
            svg.querySelector(want === 'h' ? '.saat-akrep' : '.saat-yelkovan')?.classList.add('dogru-el');
            if (!right) svg.querySelector(hand === 'h' ? '.saat-akrep' : '.saat-yelkovan')?.classList.add('yanlis-el');
            else { try { fx.burst(wrap, { symbols: ['◆', '•', '●'], count: 10 }); } catch {} }
            svg.classList.remove('dokunulur');
            note(q, right);
            sonucGoster(right, aciklama(q));
          };
          break;
        }
        case 'oku':
          prompt = 'Saat kaç?';
          kabuk.icerik.innerHTML = analogHtml(t);
          secenekKur(metinSecenek(t, V.yanlislar(t, { kume: d.kume }), V.kac));
          break;
        case 'dk': {
          prompt = q.yon === 'kaldi' ? 'Saat başına kaç dakika var?' : 'Saat başından bu yana kaç dakika geçti?';
          kabuk.icerik.innerHTML = analogHtml(t);
          const m = V.dakikaOf(t), dogru = q.yon === 'kaldi' ? 60 - m : m;
          secenekKur([dogru, ...V.yanlisSayilar(dogru, m)].map((x, n) => ({ html: x + ' dakika', label: x + ' dakika', right: n === 0 })));
          break;
        }
        case 'doku':
          prompt = 'Bu dijital saat kaçı gösteriyor?';
          kabuk.icerik.innerHTML = C.dijital(V.dijital(t));
          secenekKur(metinSecenek(t, V.yanlislar(t, { kume: d.kume, gun: !!q.v, metin: q.v ? V.vakitli : V.kac }), q.v ? V.vakitli : V.kac));
          break;
        case 'kacta':
          prompt = q.m;
          kabuk.icerik.innerHTML = q.d ? C.dijital(V.dijital(t)) : analogHtml(t);
          secenekKur(metinSecenek(t, V.yanlislar(t, { kume: d.kume, metin: V.kacta }), V.kacta));
          break;
        case 'dsec': {
          const metin = q.v ? V.dijital : V.dijital12;
          prompt = q.v ? 'Dijital saat bunu nasıl gösterir?' : 'Aynı saati gösteren dijital saat hangisi?';
          kabuk.icerik.innerHTML = q.v
            ? '<div class="saat-sahne-kolon"><div class="saat-ikon-sahne">' + gkSanat.ikon(V.saatOf(t) >= 18 ? 'aksam' : V.saatOf(t) >= 12 ? 'ogledenSonra' : 'sabah') + '</div><span class="saat-etiket-kutu">' + esc(V.vakitli(t)) + '</span></div>'
            : analogHtml(t);
          secenekKur([t, ...V.yanlislar(t, { kume: d.kume, gun: !!q.v, ters: true, metin })].map((x, n) =>
            ({ html: C.dijital(metin(x), { kucuk: true }), label: metin(x), right: n === 0 })), true);
          break;
        }
        case 'asec':
          prompt = 'Aynı saati gösteren analog saat hangisi?';
          kabuk.icerik.innerHTML = C.dijital(V.dijital(t));
          secenekKur([t, ...V.yanlislar(t, { kume: d.kume, metin: V.dijital12 })].map((x, n) =>
            ({ html: C.analog(x), label: V.kac(x), right: n === 0 })), true);
          break;
        case 'kur': {
          prompt = q.m ? q.m : q.kaynak === 'dijital' ? 'Dijital saat bunu gösteriyor. Analog saati aynı saate kur!' : 'Saati kur: **' + V.kac(t) + '**';
          const adim = d.adim;
          const mins = d.kume.filter(m => m % adim === 0);
          let start;
          do start = Math.floor(Math.random() * 12) * 60 + pick(mins); while (V.mod(start, 720) === V.mod(t, 720));
          kabuk.icerik.innerHTML = q.kaynak === 'dijital'
            ? '<div class="saat-ikili">' + C.dijital(V.dijital(t), { kucuk: true }) + C.analog(start, { kur: true, halka: !!q.y }) + '</div>'
            : C.analog(start, { kur: true, halka: !!q.y });
          const svg = kabuk.icerik.querySelector('.saat-analog.kurulur');
          const saat = C.kurulabilir(svg, { t: start, adim });
          const controls = el('div', 'saat-kur-alt');
          controls.innerHTML = '<div class="saat-dugmeler">' +
            '<span class="saat-dg akrep"><i>Akrep</i><button type="button" data-dk="-60" aria-label="Akrebi geri çevir">' + IKON_GERI + '</button><button type="button" data-dk="60" aria-label="Akrebi ileri çevir">' + IKON_ILERI + '</button></span>' +
            (adim < 60 ? '<span class="saat-dg yelkovan"><i>Yelkovan</i><button type="button" data-dk="' + -adim + '" aria-label="Yelkovanı geri çevir">' + IKON_GERI + '</button><button type="button" data-dk="' + adim + '" aria-label="Yelkovanı ileri çevir">' + IKON_ILERI + '</button></span>' : '') + '</div>' +
            '<p class="saat-kur-ipucu">' + (adim < 60 ? 'İbreleri parmağınla çevir. Yelkovanı çevirince akrep de yürür.' : 'Akrebi parmağınla doğru sayıya çevir.') + '</p>';
          controls.querySelectorAll('[data-dk]').forEach(b => { b.onclick = () => saat.bas(Number(b.dataset.dk)); });
          let tries = 0;
          const kontrolBtn = kabuk.buton('Kontrol et', {
            ikon: 'tik',
            onClick() {
              if (item.sonuc !== null) return;
              const c = saat.deger();
              if (V.mod(c, 720) === V.mod(t, 720)) {
                if (!tries) note(q, true);
                saat.kilitle();
                C.sayiVurgula(svg, null);
                controls.remove();
                try { fx.burst(svg.parentNode, { symbols: ['◆', '•', '●'], count: 10 }); } catch {}
                sonucGoster(true, aciklama(q), { ikinci: tries > 0 });
                return;
              }
              tries++;
              fx.bump(svg, 'missed');
              if (tries === 1) {
                note(q, false);
                playCue('retry');
                kabuk.duygu('tesvik');
                C.sayiVurgula(svg, kurHedefSayi(t, c));
                const hint = kurIpucu(t, c);
                kabuk.ipucu(hint);
                kabuk.oku(hint);
                return;
              }
              saat.kilitle();
              C.sayiVurgula(svg, null);
              controls.remove();
              saat.ayarla(t, 1200);
              sonucGoster(false, aciklama(q));
            }
          });
          controls.append(kontrolBtn);
          kabuk.alan.append(controls);
          break;
        }
        case 'dkur': {
          prompt = q.m ? q.m : q.kaynak === 'analog'
            ? (q.v ? '**' + V.buyuk(V.vakit(t)) + '** oldu. Analog saatin gösterdiği saati dijital saate yaz!' : 'Analog saatin gösterdiği saati dijital saate yaz!')
            : 'Dijital saate yaz: **' + (q.v ? V.vakitli(t) : V.kac(t)) + '**';
          const wrap = el('div', 'saat-sahne-kolon');
          const ust = el('div', q.kaynak === 'analog' ? 'saat-ikili' : 'saat-sahne-kolon');
          if (q.kaynak === 'analog') ust.append(el('div', '', analogHtml(t)));
          const screen = el('div', 'saat-yaz-ekran');
          ust.append(screen);
          wrap.append(ust);
          if (q.kaynak !== 'analog' && !q.m) {
            wrap.append(el('span', 'saat-etiket-kutu', esc(q.v ? V.vakitli(t) : V.kac(t))));
          } else if (q.kaynak === 'analog' && q.v) {
            wrap.append(el('span', 'saat-etiket-kutu', esc(V.buyuk(V.vakit(t)))));
          }
          kabuk.icerik.append(wrap);

          const host = el('div', 'saat-yaz');
          const noteLine = el('p', 'saat-yaz-not');
          noteLine.setAttribute('role', 'status');
          const pad = el('div', 'pad saat-pad', C.tusTakimi());
          host.append(noteLine, pad);
          kabuk.alan.append(host);

          let entry = '', vurgu = '', tries = 0, done = false;
          // yeni: the digit just typed springs in
          const draw = (yeni = -1) => {
            screen.innerHTML = C.dijital(entry.padEnd(4, ' '), {
              imlec: !done && entry.length < 4 ? entry.length : -1,
              vurgu,
              etiket: true,
              yeni
            });
          };
          draw();

          function check() {
            if (done) return;
            if (entry.length < 4) { playCue('oops'); noteLine.textContent = 'Dört rakam yaz: önce saatin iki, sonra dakikanın iki rakamı.'; fx.bump(screen, 'nudge'); return; }
            const h = Number(entry.slice(0, 2)), m = Number(entry.slice(2));
            if (h > 23 || m > 59) { playCue('oops'); noteLine.textContent = h > 23 ? 'Saat en çok 23 olur.' : 'Dakika en çok 59 olur.'; fx.bump(screen, 'nudge'); return; }
            const c = h * 60 + m, right = q.v ? c === t : V.mod(c, 720) === V.mod(t, 720);
            if (right) {
              done = true;
              vurgu = '';
              if (!tries) note(q, true);
              screen.classList.add('dogru');
              draw();
              host.remove();
              try { fx.burst(screen, { symbols: ['◆', '•', '●'], count: 10 }); } catch {}
              sonucGoster(true, aciklama(q), { ikinci: tries > 0 });
              return;
            }
            tries++;
            fx.bump(screen, 'missed');
            if (tries === 1) {
              note(q, false);
              playCue('retry');
              kabuk.duygu('tesvik');
              const tm = V.dakikaOf(t), th = V.saatOf(t);
              let hint = '';
              if (m === tm) {
                vurgu = 'saat';
                hint = 'Dakika doğru! Saati kontrol et' +
                  (q.kaynak === 'analog' ? ': akrep ' + (tm ? saatNo(t) + ' ile ' + rakam(sonraki(t), 3) + ' arasında, geçtiği sayı saattir.' : rakam(saatNo(t), 2) + '.') : '.') +
                  (tm > 30 ? ' Dikkat: “' + V.kac(t) + '” demek, saat henüz ' + sayi(saatNo(t)) + ' demek.' : '') +
                  (q.v && th >= 12 && V.mod(h, 12) === V.mod(th, 12) ? ' Öğleden sonra ve akşam saatlerinde saate 12 eklenir.' : '');
              } else if (V.mod(h, 12) === V.mod(th, 12) && (!q.v || h === th)) {
                vurgu = 'dakika';
                hint = 'Saat doğru! Dakikayı kontrol et: ' +
                  (tm > 30 ? 'saat başına ' + (60 - tm) + ' dakika var, yani 60 − ' + (60 - tm) + ' = ' + tm + ' dakika geçti.' : tm + ' dakika geçti.');
              } else {
                vurgu = 'saat';
                hint = 'İki noktanın solu saat, sağı dakika. Önce saati, sonra dakikayı yaz!';
              }
              kabuk.ipucu(hint);
              kabuk.oku(hint);
              entry = '';
              draw();
              return;
            }
            done = true;
            vurgu = '';
            host.remove();
            entry = (q.v ? V.dijital(t) : V.dijital12(t)).replace(':', '');
            screen.innerHTML = C.dijital(entry, { etiket: true });
            screen.classList.add('dogru');
            sonucGoster(false, aciklama(q));
          }

          function key(k) {
            if (done) return;
            noteLine.textContent = '';
            if (k === 'Sil') { if (entry) { entry = entry.slice(0, -1); playCue('erase'); draw(); } return; }
            if (k === 'Tamam') return check();
            if (entry.length >= 4) { fx.bump(screen, 'nudge'); return; }
            entry += String(k);
            playCue('tap', { gain: 0.6 });
            draw(entry.length - 1);
          }

          pad.onclick = e => {
            const b = e.target.closest('button');
            if (b) key(b.dataset.k === 'Sil' || b.dataset.k === 'Tamam' ? b.dataset.k : Number(b.dataset.k));
          };
          run.tus = e => {
            if (/^\d$/.test(e.key)) key(Number(e.key));
            else if (e.key === 'Backspace') key('Sil');
            else if (e.key === 'Enter') key('Tamam');
            else return;
            e.preventDefault();
          };
          break;
        }
        default:
          prompt = q.s;
          if (q.saatler) kabuk.icerik.innerHTML = '<div class="saat-ikili">' + q.saatler.map(z => C.analog(V.zaman(z))).join('') + '</div>';
          else if (q.dijitaller) kabuk.icerik.innerHTML = '<div class="saat-ikili">' + q.dijitaller.map(z => C.dijital(z, { kucuk: true })).join('') + '</div>';
          else if (t !== null) kabuk.icerik.innerHTML = analogHtml(t);
          secenekKur(q.a.map((a, n) => ({ html: esc(a), label: a, right: n === 0 })));
      }

      kabuk.soyle(prompt, { duygu: 'merakli', oku: true });
      kabuk.altBar.append(noktalar());
    }

    sor();
  }

  function saatFinish(kabuk) {
    const done = yeniBitenler(), prizes = done.map(x => x.prize).filter(Boolean);
    const total = run.items.length, ada = run.ada, k = ADALAR.indexOf(ada);
    const opened = run.kapali.filter(name => !kapali().includes(name));
    const finishedHere = done.some(x => x.ada === ada);
    const adim = sonrakiAdim();
    const sonrakiEtiket = adim ? stripEmoji(adim.label) : '';
    const sonrakiDugme = finishedHere && k === ADALAR.length - 1 ? { etiket: 'Saat Kulesi', ikon: 'saatKulesi', action: startKule } :
      adim && !(adim.k === k && !adim.son && run.durak && adim.n === ada.duraklar.indexOf(run.durak)) ? { etiket: 'Sıradaki: ' + sonrakiEtiket, ikonSag: 'ileri', action: () => git(adim) } : null;

    kabuk.adimSifirla();
    kabuk.hepsiBitti();
    kabuk.arkaPlan('gunduz');
    kabuk.gecis();

    const isSon = run.kind === 'son';
    const durak = run.durak, n = durak ? ada.duraklar.indexOf(durak) : -1;
    const stars = isSon ? (finishedHere ? 3 : run.right >= Math.ceil(total * 0.7) ? 2 : 1) : (run.right === total ? 3 : run.right >= total - 2 ? 2 : 1);
    if (!isSon && durak) {
      const before = progress.yildiz[durak.id] || 0;
      if (stars > before) { progress.yildiz[durak.id] = stars; save(); }
    }
    const wrongs = run.items.filter(x => !x.sonuc).length;

    const kart = el('div', 'gk-kutlama',
      '<div class="gk-kutlama-kupa">' + gkSanat.ikon(finishedHere ? 'bayrak' : 'kupa') + '</div>' +
      '<div class="gk-kutlama-yildizlar">' + [0, 1, 2].map(i => '<span style="--i:' + i + '">' + gkSanat.ikon(i < stars ? 'yildiz' : 'yildizBos') + '</span>').join('') + '</div>' +
      '<p class="gk-kutlama-sonuc"><b>' + run.right + '</b> / ' + total + ' doğru</p>');
    kabuk.icerik.append(kart);

    let kutlamaMesaj = '';
    if (isSon) {
      const left = tekrarlar(ada).length;
      kutlamaMesaj = finishedHere
        ? 'Tebrikler! ' + adaAdi(ada) + '’nı tamamen bitirdin!' + (k === ADALAR.length - 1 ? ' Artık saat ustasısın!' : '')
        : 'Güzel tekrar! Son Tekrar’da ' + left + ' soru kaldı, hepsini doğru bilince ada biter!';
    } else {
      kutlamaMesaj = finishedHere ? 'Muhteşem! ' + adaAdi(ada) + '’nı bitirdin!' :
        stars === 3 ? 'Mükemmel! Bütün soruları doğru bildin!' : 'Harika! Bu durağı tamamladın!';
    }
    kabuk.soyle(kutlamaMesaj, { duygu: finishedHere && ada.id === 'dijital' ? 'dijital' : 'kutlayan', oku: true });
    playCue(finishedHere ? 'victory' : isSon ? 'correct' : 'island');
    try { fx.confetti(dialog, { count: stars === 3 || finishedHere ? 180 : 100 }); } catch {}

    const ek = el('div', 'saat-sonuc-ek');
    if (!isSon && durak && !run.durakOnce && durakBitti(durak)) {
      ek.append(el('p', 'saat-sonuc-bilgi', esc(durak.ad) + ' durağı bitti!' + (n < ada.duraklar.length - 1 ? ' Sıradaki durak açıldı: <b>' + esc(ada.duraklar[n + 1].ad) + '</b>.' : '')));
    }
    if (!isSon && wrongs) {
      ek.append(el('p', 'saat-sonuc-bilgi', 'Yanlış yaptığın ' + wrongs + ' soru, adanın sonunda <b>Son Tekrar</b>’da yeniden gelecek.'));
    }
    if (!isSon && sonVakti(ada)) {
      ek.append(el('p', 'saat-sonuc-bilgi', 'Bütün durakları bitirdin! Şimdi <b>Son Tekrar</b>: ' + tekrarlar(ada).length + ' soru seni bekliyor.'));
    }
    if (opened.length) {
      ek.append(el('p', 'saat-sonuc-bilgi', 'Sıradaki ada açıldı: <b>' + esc(opened.join(', ')) + '</b>!'));
    }
    const rewardHtml = prizes.length ? akvaryum.kart(prizes) :
      '<p class="saat-sonuc-bilgi">Bir adanın bütün duraklarını ve Son Tekrar’ını bitirince akvaryumuna yeni bir balık ya da süs gelir.</p>';
    ek.append(el('div', '', rewardHtml));
    if (storageNote) ek.append(el('p', 'soru-small', storageNote));
    kabuk.alan.append(ek);

    const btnRow = el('div', 'saat-sonuc-butonlar');
    if (isSon) {
      if (finishedHere && sonrakiDugme) btnRow.append(kabuk.buton(sonrakiDugme.etiket, { ikon: sonrakiDugme.ikon, ikonSag: sonrakiDugme.ikonSag, onClick: sonrakiDugme.action }));
      else if (!finishedHere) btnRow.append(kabuk.buton('Bir tur daha', { ikon: 'tekrar', onClick: () => startSon(k) }));
      btnRow.append(kabuk.buton('Harita', { tur: 'ikincil', ikon: 'geri', onClick: () => dialog.close() }));
    } else {
      const first = sonVakti(ada) ? { etiket: 'Son Tekrar', ikonSag: 'ileri', action: () => startSon(k) } : sonrakiDugme;
      if (first) btnRow.append(kabuk.buton(first.etiket, { ikon: first.ikon, ikonSag: first.ikonSag, onClick: first.action }));
      btnRow.append(kabuk.buton('Tekrar oyna', { tur: first ? 'ikincil' : 'birincil', ikon: 'tekrar', onClick: () => startDurak(k, n) }));
      if (wrongs) btnRow.append(kabuk.buton('Dersi gör ve tekrar oyna', { tur: 'ikincil', ikon: 'defter', onClick: () => startSaatDurak(durak, { baslangicAsama: 0, atlaIzni: true }) }));
      btnRow.append(kabuk.buton('Harita', { tur: 'ikincil', ikon: 'geri', onClick: () => dialog.close() }));
    }
    kabuk.altBar.append(btnRow);
    kabuk.zamanla(() => btnRow.querySelector('button')?.focus({ preventScroll: true }), 60);
  }

  function startKule() {
    stopActive();
    run = null;
    dialog.dataset.mood = '';
    const turler = ['oku', 'kur', 'sure'];
    const havuz = {
      oku: V.shuffle(['08:30', '11:45', '03:15', '09:55', '07:20', '10:35']),
      kur: V.shuffle(['08:20', '14:30', '16:45', '09:15', '17:10', '07:50']),
      sure: V.shuffle(['08:45', '13:50', '10:55', '15:40', '09:35', '14:45'])
    };
    const sira = [...turler, ...turler];
    let basari = 0;
    if (!dialog.open) dialog.showModal();

    const kabuk = gkMotor.kabuk(stage, { ustBaslik: 'Saat Kulesi', asama: 3, tema: 'gunduz', otoSes: true });
    saatKabukId(kabuk);
    activeMotor = kabuk;

    function kuleNoktalar() {
      const d = el('div', 'gk-noktalar');
      d.setAttribute('aria-label', basari + ' / 6 görev');
      for (let i = 0; i < 6; i++) d.append(el('i', 'gk-nokta' + (i < basari ? ' bitti' : i === basari ? ' aktif' : '')));
      return d;
    }

    function sor() {
      if (kabuk.durdu) return;
      const tur = sira.shift();
      const deste = havuz[tur], kart = deste.shift();
      deste.push(kart);
      const t = V.zaman(kart), ek = 60 - V.dakikaOf(t) + pick([5, 10, 15]);
      const hedef = tur === 'sure' ? t + ek : t;
      const gorev = tur === 'oku' ? 'Şenlik provasının saatini kadrandan oku. Saat ve dakikayı yaz.' :
        tur === 'kur' ? 'Gösterinin başlama saati ' + kart + '. Kuleyi bu saate kur ve günün doğru vaktini seç.' :
        'Şenlik yürüyüşünün başlama saati ' + kart + '. Yürüyüş ' + ek + ' dakika sürüyor. Bitiş saatini 24 saat biçiminde yaz.';

      kabuk.adimSifirla();
      kabuk.asamaGoster(3);
      kabuk.arkaPlan('gunduz');
      kabuk.gecis();
      kabuk.soyle(gorev, { duygu: 'merakli', oku: true });

      const ustSatir = el('div', 'saat-ust-satir');
      ustSatir.append(el('span', 'saat-durum-hap', basari + ' / 6 görev'));
      kabuk.alan.append(ustSatir);

      if (tur === 'sure') {
        const kol = el('div', 'saat-sahne-kolon', C.kule(C.analog(t), { kucuk: true }) + '<span class="kule-dijital-rozet">' + kart + ' + ' + ek + ' dk</span>');
        kabuk.icerik.append(kol);
      } else {
        kabuk.icerik.innerHTML = C.kule(C.analog(tur === 'kur' ? 0 : t, { kur: tur === 'kur' }), { kucuk: tur === 'kur' });
      }
      kabuk.altBar.append(kuleNoktalar());

      let destek = false, bitti = false;
      function kontrol(dogru, ipucu) {
        if (bitti) return;
        if (!dogru) {
          destek = true;
          kabuk.duygu('tesvik');
          kabuk.ipucu(ipucu);
          kabuk.oku(plain(ipucu));
          playCue('retry');
          return;
        }
        bitti = true;
        if (destek) sira.push(tur);
        else basari++;
        if (!sira.length) {
          if (gezi) gezi.dispatchEvent(new Event('kule-bitti'));
          else { progress.kule = true; save(); }
          kabuk.adimSifirla();
          kabuk.hepsiBitti();
          kabuk.arkaPlan('gunduz');
          kabuk.gecis();
          const kutla = el('div', 'saat-sahne-kolon', C.kule(C.analog(hedef), { kucuk: true }));
          kabuk.icerik.append(kutla);
          kabuk.soyle('Saat Kulesi çalışıyor! Şenlik başladı! İki saati okudun, iki kez kuleyi kurdun ve iki bitiş saatini buldun!', { duygu: 'kutlayan', oku: true });
          if (storageNote) kabuk.alan.append(el('p', 'soru-small', storageNote));
          playCue('victory');
          try { fx.confetti(dialog, { count: 120 }); } catch {}
          const btnRow = el('div', 'saat-sonuc-butonlar');
          btnRow.append(
            kabuk.buton(gezi ? 'Rotaya dön' : 'Haritaya dön', { ikon: 'geri', onClick: () => dialog.close() }),
            kabuk.buton('Yeniden oyna', { tur: 'ikincil', ikon: 'tekrar', onClick: startKule })
          );
          kabuk.altBar.append(btnRow);
          kabuk.zamanla(() => btnRow.querySelector('button')?.focus({ preventScroll: true }), 60);
          return;
        }
        kabuk.ipucu(null);
        kabuk.soyle(destek ? 'Şimdi doğru! Bu beceriyi yeni bir görevde tek başına deneyeceksin!' : 'Harika! ' + basari + '. görev tamam!', { duygu: 'sevinen', oku: true });
        playCue('correct');
        try { fx.burst(kabuk.maskotEl, { count: 10, symbols: ['◆', '•', '●'] }); } catch {}
        kabuk.alan.querySelectorAll('input, button').forEach(b => { b.disabled = true; });
        kabuk.altBar.innerHTML = '';
        const ileri = kabuk.buton('Sonraki görev ›', { sinif: 'gk-ileri gk-parla', onClick: sor });
        kabuk.altBar.append(kuleNoktalar(), ileri);
        kabuk.zamanla(() => ileri.focus({ preventScroll: true }), 60);
      }

      if (tur === 'kur') {
        const vakitSet = el('fieldset', 'kule-vakit',
          '<legend>Günün hangi vakti?</legend>' +
          '<label><input type="radio" name="kule-vakit" value="0"><span>' + gkSanat.ikon('sabah') + 'Öğleden önce</span></label>' +
          '<label><input type="radio" name="kule-vakit" value="1"><span>' + gkSanat.ikon('aksam') + 'Öğleden sonra</span></label>');
        kabuk.alan.append(vakitSet);

        const svg = kabuk.icerik.querySelector('.saat-analog');
        const saat = C.kurulabilir(svg, { t: 0, adim: 5 });
        const controls = el('div', 'saat-kur-alt');
        controls.innerHTML = '<div class="saat-dugmeler">' +
          '<span class="saat-dg akrep"><i>Akrep</i><button type="button" data-dk="-60" aria-label="Akrebi geri çevir">' + IKON_GERI + '</button><button type="button" data-dk="60" aria-label="Akrebi ileri çevir">' + IKON_ILERI + '</button></span>' +
          '<span class="saat-dg yelkovan"><i>Yelkovan</i><button type="button" data-dk="-5" aria-label="Yelkovanı geri çevir">' + IKON_GERI + '</button><button type="button" data-dk="5" aria-label="Yelkovanı ileri çevir">' + IKON_ILERI + '</button></span></div>';
        controls.querySelectorAll('[data-dk]').forEach(b => { b.onclick = () => saat.bas(Number(b.dataset.dk)); });
        const kontrolBtn = kabuk.buton('Kontrol et', {
          ikon: 'tik',
          onClick() {
            const secim = kabuk.alan.querySelector('input[name="kule-vakit"]:checked');
            if (!secim) { kabuk.ipucu('Günün vaktini de seç!'); kabuk.duygu('tesvik'); return; }
            const uygun = saat.deger() === hedef % 720;
            const dogru = uygun && Number(secim.value) === Math.floor(hedef / 720);
            if (dogru) { saat.kilitle(); C.sayiVurgula(svg, null); }
            else if (!uygun) { C.sayiVurgula(svg, kurHedefSayi(hedef, saat.deger())); }
            kontrol(dogru, uygun ? 'İbreler doğru! Dijital saatte 12:00 öğledir. Verilen saat öğleden önce mi, sonra mı?' : kurIpucu(hedef, saat.deger()));
          }
        });
        controls.append(kontrolBtn);
        kabuk.alan.append(controls);
      } else {
        const form = el('form', 'kule-saat-form',
          '<label><span>Saat</span><input required type="number" min="' + (tur === 'oku' ? 1 : 0) + '" max="' + (tur === 'oku' ? 12 : 23) + '" inputmode="numeric" placeholder="00"></label>' +
          '<b class="kule-iki">:</b>' +
          '<label><span>Dakika</span><input required type="number" min="0" max="59" inputmode="numeric" placeholder="00"></label>');
        const submitBtn = kabuk.buton('Kontrol et', { ikon: 'tik' });
        submitBtn.type = 'submit';
        form.append(submitBtn);
        kabuk.alan.append(form);
        form.onsubmit = e => {
          e.preventDefault();
          const [h, m] = form.querySelectorAll('input');
          kontrol(Number(h.value) * 60 + Number(m.value) === hedef, tur === 'oku' ? anlat(t).replace(/<\/?b>/g, '**') :
            'Önce bir sonraki tam saate ilerle. Bunun için ' + (60 - V.dakikaOf(t)) + ' dakika geçer. Sonra yürüyüşün kalan dakikalarını ekle.');
        };
      }
    }
    sor();
  }

  /* ---------- Keyboard: 1-4 or A-D, digits on the keypad ---------- */
  document.addEventListener('keydown', e => {
    if (!dialog.open || !run || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.('.soru-close, .saat-analog, input, textarea')) return;
    if (run.tus && stage.querySelector('.saat-pad')) return run.tus(e);
    const key = e.key.toLocaleUpperCase('tr');
    const n = ['1', '2', '3', '4'].indexOf(key) >= 0 ? Number(key) - 1 : letters.indexOf(key);
    if (n < 0) return;
    const b = stage.querySelectorAll('.gk-secenek')[n];
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  });

  /* ---------- Leaving ---------- */
  $('genel-close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    // the close event comes a moment after close(): if a station was opened again in that moment, it must not stop the new one
    if (dialog.open) return;
    // a round left before its end may still have finished an island (every answer is saved at once)
    if (run && progress && activeProfile) yeniBitenler();
    stopActive();
    run = null;
    try { window.speechSynthesis?.cancel(); } catch {}
    dialog.dataset.mood = '';
    for (const canvas of dialog.querySelectorAll('.fx-confetti')) canvas.remove();
    if (!gezi) kesifHaritasi.yenile();
  });
})();
