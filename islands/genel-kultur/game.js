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
  let progress = null, run = null;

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
  const durakAcik = (ada, n) => devAll() || n === 0 || durakBitti(ada.duraklar[n - 1]) || oynandi(ada.duraklar[n]);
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
            ogrenilen: list.filter(q => ogrenildi(q, p)).length, durak: ada.duraklar.length, biten: ada.duraklar.filter(d => durakBitti(d, p)).length,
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
  const rich = text => esc(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const plain = text => String(text).replace(/\*\*/g, '').replace(/<[^>]+>/g, '');
  const el = (tag, className, html) => { const node = document.createElement(tag); if (className) node.className = className; if (html !== undefined) node.innerHTML = html; return node; };
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const praise = ['Harika!', 'Süper!', 'Aferin!', 'Bravo!', 'Tam isabet!', 'Şahane!'];
  const letters = ['A', 'B', 'C', 'D'];
  const starRow = n => '<span class="soru-stars" aria-label="' + n + ' / 3 yıldız">' + [0, 1, 2].map(i => '<i class="' + (i < n ? 'won' : '') + '">★</i>').join('') + '</span>';
  const ikon = d => C.ikon(d.ornek, !!d.dijital);
  // The device's Turkish voice, for the 🔊 buttons
  const speech = window.speechSynthesis || null;
  function konus(text) {
    if (!speech) return;
    speech.cancel();
    const line = new SpeechSynthesisUtterance(plain(text));
    line.lang = 'tr-TR';
    const voice = speech.getVoices().find(v => v.lang.replace('_', '-').toLowerCase().startsWith('tr'));
    if (voice) line.voice = voice;
    line.rate = 0.9;
    speech.speak(line);
  }
  const sesDugmesi = '<button type="button" class="saat-ses" data-ses aria-label="Sesli dinle" title="Dinle">🔊</button>';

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
    if (tm === cm) return 'Yelkovan doğru yerde! 👍 Şimdi akrebe bak: ' + akrepIpucu(t);
    if (th === ch) return 'Akrep doğru! 👍 Şimdi yelkovanı ' + yelkovanHedef(tm) + '.';
    return 'Önce yelkovanı ' + yelkovanHedef(tm) + '. Sonra akrebe bak: ' + akrepIpucu(t);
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
        const biten = ada.duraklar.filter(d => durakBitti(d)).length;
        return { ad: adaAdi(ada), kisa: ada.kisa, simge: ada.simge, not: adaBitti(ada) ? '✓ Bitti' : biten + ' / ' + ada.duraklar.length + ' durak',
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
          const b = dugme(d.ad, () => startDers(d));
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

  /* ---------- Lessons ---------- */
  // The cards of a station's lesson, one by one; then `sonra` (its round), or back to the map.
  function startDers(durak, sonra) {
    const cards = durak.ders, mine = run = { kind: 'ders' };
    let i = 0, stopTimer = null;
    if (!dialog.open) dialog.showModal();
    dialog.dataset.mood = '';
    const bitir = () => {
      if (run !== mine) return;
      progress.ders[durak.id] = 1;
      save();
      if (sonra) sonra(); else dialog.close();
    };
    function gorsel(c) {
      if (c.saatler) return '<div class="saat-ikili">' + c.saatler.map(z => C.analog(V.zaman(z), { etiket: V.kac(V.zaman(z)) })).join('') + '</div>';
      if (c.serit) return C.serit();
      if (c.tablo) return C.tablo();
      const t = V.zaman(c.anim ? c.anim[0] : c.saat || '0:00');
      const analog = c.saat || c.anim ? C.analog(t, { halka: c.halka || c.vurgu === 'halka', vurgu: c.vurgu && !['saat', 'dakika'].includes(c.vurgu) ? c.vurgu : '', saniye: c.saniye }) : '';
      const dig = c.dijital ? C.dijital(c.dijital, { vurgu: ['saat', 'dakika'].includes(c.vurgu) ? c.vurgu : '', etiket: !!c.vurgu && !c.saat }) :
        c.gun ? C.dijital(V.dijital(t)) : '';
      return analog && dig ? '<div class="saat-ikili">' + analog + dig + '</div>' : analog || dig;
    }
    function show() {
      stopTimer?.();
      stopTimer = null;
      const c = cards[i];
      stage.innerHTML = '<div class="soru-top"><span class="soru-where">📖 ' + esc(durak.ad) + ' · Ders</span></div>' +
        '<ol class="dots soru-dots" aria-hidden="true">' + cards.map((_, n) => '<li class="' + (n < i ? 'done' : n === i ? 'now' : '') + '"></li>').join('') + '</ol>' +
        '<div class="saat-ders"><div class="saat-sahne">' + gorsel(c) + '</div><p class="saat-ders-metin" id="genel-prompt" tabindex="-1">' + rich(c.metin) + ' ' + sesDugmesi + '</p></div>' +
        '<div class="saat-ders-alt">' + (i ? '<button type="button" class="soru-action quiet" data-geri>‹ Geri</button>' : '') +
        (c.anim ? '<button type="button" class="soru-action quiet" data-yine>↻ Yine göster</button>' : '') +
        '<button type="button" class="primary" data-ileri>' + (i < cards.length - 1 ? 'İleri ›' : sonra ? 'Başla 🚀' : '✓ Tamam') + '</button></div>' +
        (sonra && i < cards.length - 1 ? '<button type="button" class="saat-atla" data-atla>Atla ⏭</button>' : '');
      const svg = stage.querySelector('.saat-analog');
      if (c.anim && svg) {
        // the hands turn from the first time to the second; through a whole day the digital clock keeps up
        const [a, b] = c.anim.map(V.zaman);
        let shown = -1;
        const swap = c.gun ? t => {
          const x = Math.min(1439, Math.round(t)), dig = stage.querySelector('.saat-dijital');
          if (x !== shown && dig) { shown = x; dig.outerHTML = C.dijital(V.dijital(x)); }
        } : null;
        const play = () => C.oynat(svg, a, b, c.gun ? 9000 : 2600, swap);
        const timer = setTimeout(play, 500);
        stage.querySelector('[data-yine]').onclick = () => { clearTimeout(timer); play(); };
      }
      if (c.saniye && svg) stopTimer = C.saniyeYurut(svg);
      stage.querySelector('[data-ses]').onclick = () => konus(c.metin);
      stage.querySelector('[data-geri]')?.addEventListener('click', () => { i--; playCue('tap', { gain: 0.5 }); show(); });
      stage.querySelector('[data-ileri]').onclick = () => { playCue('tap', { gain: 0.5 }); if (i < cards.length - 1) { i++; show(); } else { stopTimer?.(); bitir(); } };
      stage.querySelector('[data-atla]')?.addEventListener('click', () => { stopTimer?.(); bitir(); });
      $('genel-prompt').focus({ preventScroll: true });
    }
    show();
  }

  /* ---------- Rounds ---------- */
  function startDurak(k, n) {
    const ada = ADALAR[k], durak = ada.duraklar[n];
    if (!adaAcik(k) || !durakAcik(ada, n)) return;
    const play = () => {
      // the first round in the order the questions are written (the easy ones first), then shuffled
      const list = durak.sorular.some(q => sorulmus(q)) ? V.shuffle([...durak.sorular]) : [...durak.sorular];
      begin('durak', ada, durak, list);
    };
    if (!progress.ders[durak.id]) return startDers(durak, play);
    play();
  }
  // 🏁 Son Tekrar: the island's questions still answered wrong, twelve at a time.
  function startSon(k) {
    const ada = ADALAR[k];
    if (!adaAcik(k) || (!sonVakti(ada) && !devAll())) return;
    // the admin may open it any time: with nothing answered wrong yet, it asks a round of the island's questions
    const list = tekrarlar(ada).length ? tekrarlar(ada) : ada.duraklar.flatMap(d => d.sorular);
    begin('son', ada, null, V.shuffle(list).slice(0, SON_TUR));
  }
  function begin(kind, ada, durak, list) {
    run = { kind, ada, durak, items: list.map(q => ({ q, sonuc: null })), turn: 0, right: 0, streak: 0,
      kapali: kapali(), durakOnce: durak ? durakBitti(durak) : false };
    if (!dialog.open) dialog.showModal();
    dialog.dataset.mood = '';
    playCue('start');
    ask();
  }
  const where = () => run.kind === 'son' ? '🏁 ' + run.ada.ad + ' · Son Tekrar' : run.ada.simge + ' ' + run.ada.ad + ' · ' + run.durak.ad;
  const dots = () => '<ol class="dots soru-dots" aria-hidden="true">' + run.items.map((item, n) =>
    '<li class="' + (item.sonuc === null ? (n === run.turn ? 'now' : '') : item.sonuc ? 'done' : 'miss') + '"></li>').join('') + '</ol>';

  // The question: its words, its clock(s) and how it is answered.
  function ask() {
    const item = run.items[run.turn], q = item.q, d = q.durak, t = q.zaman;
    dialog.dataset.mood = '';
    const mine = run;
    let prompt = '', sahne = '', cevap = null;   // cevap: draws the answer part and wires it
    const analogHtml = (x, more) => C.analog(x, Object.assign({ halka: !!q.y }, more));
    const kutu = text => '<p class="saat-ifade">' + text + '</p>';
    // multiple choice: options [{ html, label, right }]
    const secenekler = (options, resimli) => () => {
      const grid = el('div', 'soru-options' + (resimli ? ' saat-resimli' : ''));
      grid.setAttribute('role', 'group');
      grid.setAttribute('aria-labelledby', 'genel-prompt');
      V.shuffle(options).forEach((o, n) => {
        const b = el('button', 'soru-option' + (resimli ? ' saat-resim-secenek' : ''), '<b aria-hidden="true">' + letters[n] + '</b><span>' + o.html + '</span>');
        b.type = 'button';
        b.dataset.cue = '';
        b.dataset.right = o.right ? '1' : '';
        b.setAttribute('aria-label', letters[n] + ') ' + o.label);
        b.onclick = () => secildi(b, grid);
        grid.append(b);
      });
      return grid;
    };
    const metinSecenek = (dogru, yanlislar, metin) => [dogru, ...yanlislar].map((x, n) => ({ html: esc(metin(x)), label: metin(x), right: n === 0 }));
    switch (q.t) {
      case 'el':
        prompt = q.el === 'akrep' ? 'Akrebe dokun.' : 'Yelkovana dokun.';
        sahne = C.analog(t, { tut: true });
        cevap = () => { elSecimi(); return null; };
        break;
      case 'oku':
        prompt = 'Saat kaç?';
        sahne = analogHtml(t);
        cevap = secenekler(metinSecenek(t, V.yanlislar(t, { kume: d.kume }), V.kac));
        break;
      case 'dk':
        prompt = q.yon === 'kaldi' ? 'Saat başına kaç dakika var?' : 'Saat başından bu yana kaç dakika geçti?';
        sahne = analogHtml(t);
        { const m = V.dakikaOf(t), dogru = q.yon === 'kaldi' ? 60 - m : m;
          cevap = secenekler([dogru, ...V.yanlisSayilar(dogru, m)].map((x, n) => ({ html: x + ' dakika', label: x + ' dakika', right: n === 0 }))); }
        break;
      case 'doku':
        prompt = 'Bu dijital saat kaçı gösteriyor?';
        sahne = C.dijital(V.dijital(t));
        cevap = secenekler(metinSecenek(t, V.yanlislar(t, { kume: d.kume, gun: !!q.v, metin: q.v ? V.vakitli : V.kac }), q.v ? V.vakitli : V.kac));
        break;
      case 'kacta':
        prompt = esc(q.m);
        sahne = q.d ? C.dijital(V.dijital(t)) : analogHtml(t);
        cevap = secenekler(metinSecenek(t, V.yanlislar(t, { kume: d.kume, metin: V.kacta }), V.kacta));
        break;
      case 'dsec': {
        const metin = q.v ? V.dijital : V.dijital12;
        prompt = q.v ? 'Dijital saat bunu nasıl gösterir?' : 'Aynı saati gösteren dijital saat hangisi?';
        sahne = q.v ? kutu(esc(V.vakitli(t))) : analogHtml(t);
        cevap = secenekler([t, ...V.yanlislar(t, { kume: d.kume, gun: !!q.v, ters: true, metin })].map((x, n) =>
          ({ html: C.dijital(metin(x), { kucuk: true }), label: metin(x), right: n === 0 })), true);
        break;
      }
      case 'asec':
        prompt = 'Aynı saati gösteren analog saat hangisi?';
        sahne = C.dijital(V.dijital(t));
        cevap = secenekler([t, ...V.yanlislar(t, { kume: d.kume, metin: V.dijital12 })].map((x, n) =>
          ({ html: C.analog(x), label: V.kac(x), right: n === 0 })), true);
        break;
      case 'kur':
        prompt = q.m ? esc(q.m) : q.kaynak === 'dijital' ? 'Dijital saat bunu gösteriyor. Analog saati kur.' : 'Saati kur: <b>' + esc(V.kac(t)) + '</b>';
        sahne = (q.kaynak === 'dijital' ? C.dijital(V.dijital(t), { kucuk: true }) : '') + C.analog(0, { kur: true, halka: !!q.y });
        cevap = () => { kurSecimi(); return null; };
        break;
      case 'dkur':
        prompt = q.m ? esc(q.m) : q.kaynak === 'analog' ? (q.v ? '<b>' + esc(V.buyuk(V.vakit(t))) + '</b> oldu. Analog saatin gösterdiği saati dijital saate yaz.' :
          'Analog saatin gösterdiği saati dijital saate yaz.') : 'Dijital saate yaz:';
        sahne = q.kaynak === 'analog' ? analogHtml(t) : q.m ? '' : kutu(esc(q.v ? V.vakitli(t) : V.kac(t)));
        cevap = () => { dijitalSecimi(); return null; };
        break;
      default: {
        prompt = esc(q.s);
        if (q.saatler) sahne = '<div class="saat-ikili">' + q.saatler.map(z => C.analog(V.zaman(z))).join('') + '</div>';
        else if (q.dijitaller) sahne = '<div class="saat-ikili">' + q.dijitaller.map(z => C.dijital(z, { kucuk: true })).join('') + '</div>';
        else if (t !== null) sahne = analogHtml(t);
        cevap = secenekler(q.a.map((a, n) => ({ html: esc(a), label: a, right: n === 0 })));
      }
    }
    stage.innerHTML = '<div class="soru-top"><span class="soru-where">' + esc(where()) + '</span></div>' + dots() +
      '<p class="soru-step">Soru ' + (run.turn + 1) + ' / ' + run.items.length + (run.kind === 'son' ? ' · <span>' + esc(d.ad) + '</span>' : '') +
      (run.streak >= 3 ? '<span class="soru-streak" title="Üst üste doğru">🔥 ' + run.streak + '</span>' : '') + '</p>' +
      '<h2 id="genel-prompt" class="soru-prompt saat-soru" tabindex="-1">' + prompt + '</h2>' +
      (sahne ? '<div class="saat-sahne" data-tur="' + q.t + '">' + sahne + '</div>' : '') +
      '<div class="saat-cevap"></div><div class="soru-feedback" id="genel-feedback" role="status"></div>' +
      '<button class="primary soru-next-q" id="genel-continue" hidden></button>';
    const node = cevap?.();
    if (node) stage.querySelector('.saat-cevap').append(node);
    if (run === mine) $('genel-prompt').focus({ preventScroll: true });
  }

  // after any answer: the feedback, the right answer shown, and the way on
  function sonuc(right, html, { ikinci = false } = {}) {
    const item = run.items[run.turn];
    item.sonuc = right && !ikinci;
    if (right && !ikinci) { run.right++; run.streak++; } else run.streak = 0;
    const box = $('genel-feedback');
    box.className = 'soru-feedback ' + (right ? 'good' : 'bad');
    box.innerHTML = '<strong>' + (right ? (ikinci ? '✓ Buldun! İkinci denemede doğru.' : '✓ Doğru! ' + pick(praise) + (run.streak >= 3 ? ' <span class="soru-fire">🔥 ' + run.streak + ' doğru üst üste!</span>' : '')) :
      '✗ Doğrusu bu.') + '</strong><p><span aria-hidden="true">💡</span> ' + html + ' ' + sesDugmesi + '</p>';
    box.querySelector('[data-ses]').onclick = () => konus(html);
    dialog.dataset.mood = right ? 'good' : 'bad';
    playCue(right ? 'correct' : 'retry');
    stage.querySelector('.soru-dots').outerHTML = dots();
    const next = $('genel-continue'), last = run.turn === run.items.length - 1;
    next.hidden = false;
    next.textContent = last ? 'Sonucu gör' : 'Sıradaki soru ›';
    next.onclick = () => { speech?.cancel(); if (last) finish(); else { run.turn++; ask(); } };
    next.focus({ preventScroll: true });
    box.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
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
  function secildi(button, grid) {
    const item = run.items[run.turn];
    if (item.sonuc !== null) return;
    const right = button.dataset.right === '1';
    for (const b of grid.querySelectorAll('button')) b.disabled = true;
    grid.querySelector('[data-right="1"]').classList.add('right');
    if (!right) { button.classList.add('wrong'); fx.bump(button, 'missed'); } else fx.burst(button, { symbols: ['⏰', '★', '✦'], count: 8 });
    note(item.q, right);
    // the clock shows what to look at
    const svg = stage.querySelector('.saat-sahne .saat-analog');
    if (svg && item.q.zaman !== null && !item.q.saatler && ['oku', 'dk', 'kacta', 'dsec', 'bilgi'].includes(item.q.t)) {
      svg.dataset.vurgu = V.dakikaOf(item.q.zaman) > 30 ? 'kalan' : 'yay';
      C.ibreler(svg, item.q.zaman);
      svg.classList.add('vurgulu');
    }
    sonuc(right, aciklama(item.q));
  }
  // el: tap the akrep or the yelkovan
  function elSecimi() {
    const item = run.items[run.turn], svg = stage.querySelector('.saat-analog'), t = item.q.zaman;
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
      const want = item.q.el === 'akrep' ? 'h' : 'm', right = hand === want;
      svg.querySelector(want === 'h' ? '.saat-akrep' : '.saat-yelkovan').classList.add('dogru-el');
      if (!right) svg.querySelector(hand === 'h' ? '.saat-akrep' : '.saat-yelkovan').classList.add('yanlis-el');
      svg.classList.remove('dokunulur');
      note(item.q, right);
      sonuc(right, aciklama(item.q));
    };
  }
  // kur: turn the hands, then check; a wrong first try gets a hint and a second try
  function kurDugmeleri(saat, adim) {
    const controls = el('div', 'saat-kur-alt');
    controls.innerHTML = '<div class="saat-dugmeler">' +
      '<span class="saat-dg akrep"><i>Akrep</i><button type="button" data-dk="-60" aria-label="Akrebi geri çevir">↺</button><button type="button" data-dk="60" aria-label="Akrebi ileri çevir">↻</button></span>' +
      (adim < 60 ? '<span class="saat-dg yelkovan"><i>Yelkovan</i><button type="button" data-dk="' + -adim + '" aria-label="Yelkovanı geri çevir">↺</button><button type="button" data-dk="' + adim +
        '" aria-label="Yelkovanı ileri çevir">↻</button></span>' : '') + '</div>' +
      '<p class="saat-kur-ipucu">' + (adim < 60 ? 'İbreleri parmağınla çevir. Yelkovanı çevirince akrep de yürür.' : 'Akrebi parmağınla doğru sayıya çevir.') + '</p>' +
      '<button type="button" class="primary saat-kontrol">✓ Kontrol et</button>';
    stage.querySelector('.saat-cevap').append(controls);
    controls.querySelectorAll('[data-dk]').forEach(b => { b.onclick = () => saat.bas(Number(b.dataset.dk)); });
    return controls;
  }

  function startKule() {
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

    function sor() {
      speech?.cancel();
      const tur = sira.shift();
      const deste = havuz[tur], kart = deste.shift();
      deste.push(kart);
      const t = V.zaman(kart), ek = 60 - V.dakikaOf(t) + pick([5, 10, 15]);
      const hedef = tur === 'sure' ? t + ek : t;
      const gorev = tur === 'oku' ? 'Şenlik provasının saatini kadrandan oku. Saat ve dakikayı yaz.' :
        tur === 'kur' ? 'Gösterinin başlama saati ' + kart + '. Kuleyi bu saate kur ve günün doğru vaktini seç.' :
        'Şenlik yürüyüşünün başlama saati ' + kart + '. Yürüyüş ' + ek + ' dakika sürüyor. Bitiş saatini 24 saat biçiminde yaz.';
      stage.innerHTML = '<div class="soru-top"><span class="soru-where">🕰️ Saat Kulesi</span><span class="kule-sayac">' + basari + ' / 6 görev</span></div>' +
        '<h2 id="genel-prompt" class="soru-prompt saat-soru" tabindex="-1">' + gorev + ' ' + sesDugmesi + '</h2>' +
        (tur === 'sure' ? '' : '<div class="saat-kule">' + C.analog(tur === 'kur' ? 0 : t, { kur: tur === 'kur' }) + '</div>') +
        (tur === 'kur' ? '<fieldset class="kule-vakit"><legend>Günün hangi vakti?</legend><label><input type="radio" name="kule-vakit" value="0"><span>🌅 Öğleden önce</span></label><label><input type="radio" name="kule-vakit" value="1"><span>🌇 Öğleden sonra</span></label></fieldset><div class="saat-cevap"></div>' :
          '<form class="kule-saat-form"><label><span>Saat</span><input required type="number" min="' + (tur === 'oku' ? 1 : 0) + '" max="' + (tur === 'oku' ? 12 : 23) + '" inputmode="numeric" placeholder="00"></label><b class="kule-iki">:</b><label><span>Dakika</span><input required type="number" min="0" max="59" inputmode="numeric" placeholder="00"></label><button class="primary">✓ Kontrol et</button></form>') +
        '<p aria-live="polite" class="kule-ipucu"></p>';
      $('genel-prompt').focus();
      stage.querySelector('[data-ses]').onclick = () => konus(gorev);
      const mesaj = stage.querySelector('.kule-ipucu');
      let destek = false, bitti = false;
      function kontrol(dogru, ipucu) {
        if (bitti) return;
        if (!dogru) {
          destek = true;
          mesaj.innerHTML = ipucu;
          playCue('retry');
          return;
        }
        bitti = true;
        if (destek) sira.push(tur);
        else basari++;
        if (!sira.length) {
          if (gezi) gezi.dispatchEvent(new Event('kule-bitti'));
          else { progress.kule = true; save(); }
          stage.innerHTML = '<h2 id="genel-prompt">Saat Kulesi çalışıyor!</h2><div class="saat-kule">' + C.analog(hedef) +
            '</div><p>🕰️ Şenlik başladı! İki farklı saati okudun, iki kez kuleyi kurdun ve iki etkinliğin bitiş saatini buldun.</p>';
          if (storageNote) stage.append(el('p', 'soru-small', storageNote));
          dialog.dataset.mood = 'win';
          playCue('victory');
          fx.confetti(dialog, { count: 90 });
          buttons([gezi ? 'Rotaya dön' : '🗺️ Haritaya dön', () => dialog.close()], ['↻ Yeniden oyna', startKule, true]);
          return;
        }
        mesaj.textContent = destek ? 'Şimdi doğru! Bu beceriyi yeni bir görevde tek başına deneyeceksin.' : 'Doğru! ' + basari + ' / 6 görev tamam.';
        playCue('correct');
        stage.querySelectorAll('input, button:not([data-ses])').forEach(b => { b.disabled = true; });
        buttons(['Sonraki görev ›', sor]);
      }
      if (tur === 'kur') {
        const saat = C.kurulabilir(stage.querySelector('.saat-analog'), { t: 0, adim: 5 });
        kurDugmeleri(saat, 5).querySelector('.saat-kontrol').onclick = () => {
          const secim = stage.querySelector('input[name="kule-vakit"]:checked');
          if (!secim) { mesaj.textContent = 'Günün vaktini de seç.'; return; }
          const uygun = saat.deger() === hedef % 720;
          const dogru = uygun && Number(secim.value) === Math.floor(hedef / 720);
          if (dogru) saat.kilitle();
          kontrol(dogru, uygun ? 'İbreler doğru. Dijital saatte 12.00 öğledir. Verilen saat öğleden önce mi, sonra mı?' : kurIpucu(hedef, saat.deger()));
        };
      } else {
        const form = stage.querySelector('form');
        form.onsubmit = e => {
          e.preventDefault();
          const [h, m] = form.querySelectorAll('input');
          kontrol(Number(h.value) * 60 + Number(m.value) === hedef, tur === 'oku' ? anlat(t) :
            'Önce bir sonraki tam saate ilerle. Bunun için ' + (60 - V.dakikaOf(t)) + ' dakika geçer. Sonra yürüyüşün kalan dakikalarını ekle.');
        };
      }
    }
    sor();
  }

  function kurSecimi() {
    const item = run.items[run.turn], q = item.q, d = q.durak, t = q.zaman;
    const svg = stage.querySelector('.saat-analog.kurulur');
    const adim = d.adim;
    const mins = d.kume.filter(m => m % adim === 0);
    let start;
    do start = Math.floor(Math.random() * 12) * 60 + pick(mins); while (V.mod(start, 720) === V.mod(t, 720));
    const saat = C.kurulabilir(svg, { t: start, adim });
    const controls = kurDugmeleri(saat, adim);
    let tries = 0;
    controls.querySelector('.saat-kontrol').onclick = () => {
      if (item.sonuc !== null) return;
      const c = saat.deger();
      if (V.mod(c, 720) === V.mod(t, 720)) {
        if (!tries) note(q, true);
        saat.kilitle();
        controls.querySelector('.saat-dugmeler').remove();
        controls.querySelector('.saat-kontrol').remove();
        fx.burst(svg.parentNode, { symbols: ['⏰', '★', '✦'], count: 10 });
        sonuc(true, aciklama(q), { ikinci: tries > 0 });
        return;
      }
      tries++;
      fx.bump(svg, 'missed');
      if (tries === 1) {
        note(q, false);
        playCue('retry');
        dialog.dataset.mood = 'bad';
        const box = $('genel-feedback');
        box.className = 'soru-feedback bad';
        box.innerHTML = '<strong>🤔 Olmadı, bir daha dene!</strong><p>' + kurIpucu(t, c) + '</p>';
        box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        return;
      }
      // the second miss: the hands go to the right time
      saat.kilitle();
      controls.querySelector('.saat-dugmeler').remove();
      controls.querySelector('.saat-kontrol').remove();
      saat.ayarla(t, 1200);
      sonuc(false, aciklama(q));
    };
  }
  // dkur: type the time on the digital clock (keypad), then check; a wrong first try gets a hint
  function dijitalSecimi() {
    const item = run.items[run.turn], q = item.q, t = q.zaman;
    let entry = '';
    const host = el('div', 'saat-yaz');
    host.innerHTML = '<div class="saat-yaz-ekran"></div><p class="saat-yaz-not" role="status"></p><p class="saat-yaz-ipucu" role="status" hidden></p><div class="pad saat-pad">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 'Sil', 0, 'Tamam'].map(n => '<button type="button" data-k="' + n + '"' + (n === 'Sil' ? ' aria-label="Sil" class="erase"' : n === 'Tamam' ? ' class="ok"' : '') + '>' +
        (n === 'Sil' ? '<span aria-hidden="true">⌫</span>' : n === 'Tamam' ? '<span aria-hidden="true">✓</span> Kontrol' : n) + '</button>').join('') + '</div>';
    stage.querySelector('.saat-cevap').append(host);
    const screen = host.querySelector('.saat-yaz-ekran'), noteLine = host.querySelector('.saat-yaz-not'), hintLine = host.querySelector('.saat-yaz-ipucu');
    const draw = () => { screen.innerHTML = C.dijital(entry.padEnd(4, ' '), { imlec: entry.length < 4 ? entry.length : -1 }); };
    draw();
    let tries = 0, done = false;
    function key(k) {
      if (done) return;
      noteLine.textContent = '';
      if (k === 'Sil') { if (entry) { entry = entry.slice(0, -1); playCue('erase'); draw(); } return; }
      if (k === 'Tamam') return check();
      if (entry.length >= 4) { fx.bump(screen, 'nudge'); return; }
      entry += k;
      playCue('key');
      draw();
    }
    function check() {
      if (entry.length < 4) { playCue('oops'); noteLine.textContent = 'Dört rakam yaz: önce saatin iki, sonra dakikanın iki rakamı.'; fx.bump(screen, 'nudge'); return; }
      const h = Number(entry.slice(0, 2)), m = Number(entry.slice(2));
      if (h > 23 || m > 59) { playCue('oops'); noteLine.textContent = h > 23 ? 'Saat en çok 23 olur.' : 'Dakika en çok 59 olur.'; fx.bump(screen, 'nudge'); return; }
      const c = h * 60 + m, right = q.v ? c === t : V.mod(c, 720) === V.mod(t, 720);
      if (right) {
        done = true;
        if (!tries) note(q, true);
        host.querySelector('.saat-pad').remove();
        hintLine.hidden = true;
        fx.burst(screen, { symbols: ['⏰', '★', '✦'], count: 10 });
        sonuc(true, aciklama(q), { ikinci: tries > 0 });
        return;
      }
      tries++;
      fx.bump(screen, 'missed');
      if (tries === 1) {
        note(q, false);
        playCue('retry');
        dialog.dataset.mood = 'bad';
        // the hint stands right above the keypad, where the child is looking
        const tm = V.dakikaOf(t), th = V.saatOf(t);
        hintLine.hidden = false;
        hintLine.innerHTML = '<strong>🤔 Olmadı, bir daha dene!</strong> ' + (m === tm ? 'Dakika doğru! 👍 Saati kontrol et' + (q.kaynak === 'analog' ? ': akrep ' + (tm ? saatNo(t) + ' ile ' + rakam(sonraki(t), 3) + ' arasında; geçtiği sayı saattir.' :
          rakam(saatNo(t), 2) + '.') : '.') + (tm > 30 ? ' Dikkat: “' + esc(V.kac(t)) + '” demek, saat henüz ' + sayi(saatNo(t)) + ' demek.' : '') +
          (q.v && th >= 12 && V.mod(h, 12) === V.mod(th, 12) ? ' Öğleden sonra ve akşam saatlerinde saate 12 eklenir.' : '') :
          V.mod(h, 12) === V.mod(th, 12) && (!q.v || h === th) ? 'Saat doğru! 👍 Dakikayı kontrol et: ' + (tm > 30 ? 'saat başına ' + (60 - tm) + ' dakika var, yani 60 − ' + (60 - tm) + ' = ' + tm + ' dakika geçti.' :
            tm + ' dakika geçti.') : 'İki noktanın solu saat, sağı dakika. Önce saati, sonra dakikayı yaz.');
        hintLine.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        entry = '';
        draw();
        return;
      }
      done = true;
      host.querySelector('.saat-pad').remove();
      hintLine.hidden = true;
      entry = (q.v ? V.dijital(t) : V.dijital12(t)).replace(':', '');
      screen.innerHTML = C.dijital(entry);
      screen.classList.add('dogru');
      sonuc(false, aciklama(q));
    }
    host.querySelector('.saat-pad').onclick = e => { const b = e.target.closest('button'); if (b) key(b.dataset.k === 'Sil' || b.dataset.k === 'Tamam' ? b.dataset.k : Number(b.dataset.k)); };
    run.tus = e => {
      if (/^\d$/.test(e.key)) key(Number(e.key)); else if (e.key === 'Backspace') key('Sil'); else if (e.key === 'Enter') key('Tamam'); else return;
      e.preventDefault();
    };
  }

  /* ---------- Results ---------- */
  function buttons(...list) {
    const row = el('div', 'soru-result-actions');
    for (const [label, action, quiet] of list) {
      const b = el('button', quiet ? 'soru-action quiet' : 'primary', label);
      b.type = 'button';
      b.onclick = action;
      row.append(b);
    }
    stage.append(row);
    row.querySelector('button').focus({ preventScroll: true });
  }
  function finish() {
    const done = yeniBitenler(), prizes = done.map(x => x.prize).filter(Boolean);
    const total = run.items.length, ada = run.ada, k = ADALAR.indexOf(ada);
    const opened = run.kapali.filter(name => !kapali().includes(name));
    const finishedHere = done.some(x => x.ada === ada);
    let extra = '';
    if (opened.length) extra += '<p class="soru-unlock">🔓 Sıradaki ada açıldı: <b>' + opened.join(', ') + '</b></p>';
    const reward = prizes.length ? akvaryum.kart(prizes) : akvaryum.ipucu('Bir adanın bütün duraklarını ve 🏁 Son Tekrar’ını bitirince akvaryumuna yeni bir balık ya da süs gelir.');
    const store = storageNote ? '<p class="soru-small">' + storageNote + '</p>' : '';
    const adim = sonrakiAdim();
    const sonrakiDugme = finishedHere && k === ADALAR.length - 1 ? ['🕰️ Saat Kulesi', startKule] : adim && !(adim.k === k && !adim.son && run.durak && adim.n === ada.duraklar.indexOf(run.durak)) ? ['Sıradaki: ' + adim.label + ' ›', () => git(adim)] : null;
    if (run.kind === 'son') {
      const left = tekrarlar(ada).length;
      stage.innerHTML = '<div class="soru-prize" aria-hidden="true">' + (finishedHere ? '🏁' : '🔁') + '</div>' +
        '<h2 id="genel-result" tabindex="-1">' + (finishedHere ? adaAdi(ada) + ' bitti!' : 'Güzel tekrar!') + '</h2>' +
        '<p class="soru-score-big"><b>' + run.right + '</b> / ' + total + ' doğru</p><p>' +
        (finishedHere ? 'Yanlış yaptığın bütün soruları doğru bildin. ' + (k === ADALAR.length - 1 ? 'Artık saat ustasısın! 🎉' : 'Adayı bitirdin! 🎉') :
          'Son Tekrar’da ' + left + ' soru kaldı. Hepsini doğru bilince ada biter.') + '</p>' + extra + reward + store;
      dialog.dataset.mood = 'win';
      playCue(finishedHere ? 'victory' : 'correct');
      fx.confetti(dialog, { count: finishedHere ? 220 : 90, duration: finishedHere ? 4200 : undefined });
      buttons(...(finishedHere ? (sonrakiDugme ? [sonrakiDugme] : []) : [['🏁 Bir tur daha', () => startSon(k)]]), ['🗺️ Harita', () => dialog.close(), true]);
      $('genel-result').focus({ preventScroll: true });
      return;
    }
    const durak = run.durak, n = ada.duraklar.indexOf(durak);
    const stars = run.right === total ? 3 : run.right >= total - 2 ? 2 : 1;
    const before = progress.yildiz[durak.id] || 0;
    if (stars > before) { progress.yildiz[durak.id] = stars; save(); }
    const wrongs = run.items.filter(x => !x.sonuc).length;
    if (!run.durakOnce && durakBitti(durak)) {
      extra = '<p class="soru-unlock">✅ ' + esc(durak.ad) + ' durağı bitti!' + (n < ada.duraklar.length - 1 ? ' Sıradaki durak açıldı: <b>' + esc(ada.duraklar[n + 1].ad) + '</b>' : '') + '</p>' + extra;
    }
    if (wrongs) extra += '<p>Yanlış yaptığın ' + wrongs + ' soru, adanın sonunda 🏁 Son Tekrar’da yeniden gelecek.</p>';
    if (sonVakti(ada)) extra += '<p class="soru-unlock">🏁 Bütün durakları bitirdin! Şimdi <b>Son Tekrar</b>: yanlış yaptığın ' + tekrarlar(ada).length + ' soru seni bekliyor.</p>';
    stage.innerHTML = '<div class="soru-prize" aria-hidden="true">' + (finishedHere ? '🏁' : stars === 3 ? '🏆' : '⏰') + '</div>' +
      '<h2 id="genel-result" tabindex="-1">' + (finishedHere ? adaAdi(ada) + ' bitti!' : stars === 3 ? 'Mükemmel!' : 'Durak tamamlandı!') + '</h2>' +
      '<div class="soru-won">' + starRow(stars) + '</div><p class="soru-score-big"><b>' + run.right + '</b> / ' + total + ' doğru</p>' + extra + reward + store;
    dialog.dataset.mood = 'win';
    playCue(finishedHere ? 'victory' : 'island');
    fx.confetti(dialog, { count: stars === 3 || finishedHere ? 180 : 110 });
    fx.burst(stage.querySelector('.soru-won'), { count: 12, spread: 100 });
    const first = sonVakti(ada) ? ['🏁 Son Tekrar ›', () => startSon(k)] : sonrakiDugme;
    buttons(...(first ? [first] : []), ['↻ Tekrar oyna', () => startDurak(k, n), !!first],
      ...(wrongs ? [['📖 Dersi gör ve tekrar oyna', () => startDers(durak, () => startDurak(k, n)), true]] : []), ['🗺️ Harita', () => dialog.close(), true]);
    $('genel-result').focus({ preventScroll: true });
  }

  /* ---------- Keyboard: 1-4 or A-D, digits on the keypad ---------- */
  document.addEventListener('keydown', e => {
    if (!dialog.open || !run || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.('.soru-close, .saat-analog')) return;
    if (run.tus && stage.querySelector('.saat-pad')) return run.tus(e);
    const key = e.key.toLocaleUpperCase('tr');
    const n = ['1', '2', '3', '4'].indexOf(key) >= 0 ? Number(key) - 1 : letters.indexOf(key);
    if (n < 0) return;
    const b = stage.querySelectorAll('.soru-option')[n];
    if (b && !b.disabled) { e.preventDefault(); b.click(); }
  });

  /* ---------- Leaving ---------- */
  $('genel-close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    // a round left before its end may still have finished an island (every answer is saved at once)
    if (run && progress && activeProfile) yeniBitenler();
    run = null;
    speech?.cancel();
    dialog.dataset.mood = '';
    for (const canvas of dialog.querySelectorAll('.fx-confetti')) canvas.remove();
    if (!gezi) kesifHaritasi.yenile();
  });
})();
