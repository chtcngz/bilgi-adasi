// Genel Kültür Koyu's topic islands after the clock: Yönler ve Harita, Paralar ve Ölçme, Takvim, Mevsimler and Romen
// Rakamları (bilgiler.js holds what each one teaches). islands/genel-kultur/game.js puts them on the map after Dijital
// Saat, keeps their progress in the bay's record (as `kesif`) and gives their rewards. They open one after another,
// the first once Dijital Saat is finished; an island still being made shows "Yakında" on the map.
// An island's stations are its steps, opening one after another: 🔍 Keşfet (the scene is a toy that shows the facts
// one by one, each said aloud and stuck into the 📖 Keşif Defteri), games, 🔐 Sandığın Kilitleri (every fact asked as a
// question) and ⭐ the Usta görevi. A step asks each of its facts; a wrong answer is played right by the game, the fact
// is said aloud and asked again two tasks later. A fact is learned once it has been answered right twice and its last
// answer was right. When every step of an island is done, its 🏁 Son Tekrar asks every fact not learned yet until it
// is; only then is the island finished, and one reward comes to the aquarium.
// Progress (genel-kultur-<player>.kesif): { bilgi: { id: { g, d, y, h, k } } (asked, right, wrong, last answer wrong,
// seen in a Keşfet), durak: { island: { adim: { step: 1 }, bitti: 1 (every step done), son: 1 (finished) } } }.
// An island registers itself with zamanKesif.kaydet(id, { adimlar(grade) }): a step is { id, ad, simge } and either
// oyna(ctx) (a Keşfet, which ends with ctx.bitir()) or bilgiler(grade) + gorev(ctx, factId) (one task for one fact,
// answered with ctx.cevap), maybe with hazirla(ctx) (a scene kept for the whole step) and giris(ctx) (async, before the
// first task). tur: 'usta' and tekrarYok (a wrong answer is not asked again within the step) for a story that must go on.
const zamanKesif = (() => {
  const dialog = document.getElementById('kesif-game');
  if (!dialog) return null;
  const q = id => document.getElementById('kz-' + id);
  // the islands in the order they open (the ones already made first)
  const SIRA = ['deniz', 'pazar', 'takvim', 'agac', 'tapinak'];
  const OGREN = 2;
  const OVGU = ['Harika!', 'Aferin!', 'Çok güzel!', 'Bravo!', 'Tam isabet!', 'Maşallah!', 'Süpersin!'];
  const games = new Map();
  const BILGI = new Map();
  for (const [durak, def] of Object.entries(kesifBilgileri)) for (const [id, s, m] of def.bilgiler) BILGI.set(id, { id, s, m, durak });
  const ad = id => kesifBilgileri[id].ad;
  const adaAdi = id => ad(id) + ' Adası';
  const sinif = () => { const n = parseInt(activeProfile?.grade, 10); return [2, 3, 4].includes(n) ? n : 4; };
  const sinifta = (id, g = sinif()) => !!BILGI.get(id)?.s.includes(String(g));
  const karistir = list => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  let host = null, token = 0, baskaKayit = null, aktif = null, aktifAda = SIRA[0];

  /* ---------- Progress ---------- */
  const kayit = () => { const r = baskaKayit || host.kayit(); r.bilgi ??= {}; r.durak ??= {}; return r; };
  const kaydet = () => host.kaydet();
  const satir = id => kayit().bilgi[id] ??= { g: 0, d: 0, y: 0, h: 0 };
  const ogrenildi = id => { const r = kayit().bilgi[id]; return !!r && r.d >= OGREN && !r.h; };
  function not(id, dogru) {
    const r = satir(id);
    r.g++;
    if (dogru) { r.d++; r.h = 0; } else { r.y++; r.h = 1; }
    kaydet();
  }
  const durakKaydi = id => { const k = kayit().durak[id] ??= {}; k.adim ??= {}; return k; };
  const yapilan = id => kayit().durak[id]?.adim || {};
  const adimlari = (id, g = sinif()) => games.get(id).adimlar(g);
  const oynandi = id => Object.keys(yapilan(id)).length > 0;
  const hazir = id => games.has(id);
  const bilgileri = (did, g = sinif()) => kesifBilgileri[did].bilgiler.filter(([id]) => sinifta(id, g)).map(([id]) => id);
  const eksikler = did => bilgileri(did).filter(id => !ogrenildi(id));
  // every step of the island played; then its Son Tekrar, until nothing is left to learn
  const adimlarBitti = id => !!kayit().durak[id]?.bitti;
  const adaBitti = id => !!kayit().durak[id]?.son;
  const sonVakti = id => adimlarBitti(id) && !adaBitti(id);
  // an island opens when the one before it is finished (the first: when Dijital Saat is), and stays open once played in
  const acik = i => hazir(SIRA[i]) && (devAll() || oynandi(SIRA[i]) || (i ? adaBitti(SIRA[i - 1]) : !!host?.ilkAcik?.()));
  const adimAcik = (did, n, list = adimlari(did)) => devAll() || n === 0 || !!yapilan(did)[list[n - 1].id] || !!yapilan(did)[list[n].id];
  // what to do next: the first open island not finished, and its first step not done (or its Son Tekrar)
  function siradaki() {
    const i = SIRA.findIndex((did, x) => acik(x) && !adaBitti(did));
    if (i < 0) return null;
    const did = SIRA[i];
    if (sonVakti(did)) return { i, son: true };
    const n = adimlari(did).findIndex(a => !yapilan(did)[a.id]);
    return n < 0 ? null : { i, n };
  }

  /* ---------- Voice: the device's Turkish voice says every instruction and fact ---------- */
  const ses = (() => {
    let voice = null;
    const pick = () => { voice = speechSynthesis.getVoices().find(v => /^tr([-_]|$)/i.test(v.lang)) || null; };
    if (window.speechSynthesis) { pick(); speechSynthesis.addEventListener?.('voiceschanged', pick); }
    const okunus = t => t.replace(/[’']/g, '').replace(/→/g, ', ').replace(/\*/g, '');
    function soyle(text) {
      return new Promise(resolve => {
        if (!window.speechSynthesis || !playCue.isOn() || !text) return resolve();
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(okunus(text));
        u.lang = 'tr-TR'; u.rate = .95;
        if (voice) u.voice = voice;
        let tamam = false;
        const son = () => { if (!tamam) { tamam = true; resolve(); } };
        u.onend = son; u.onerror = son;
        setTimeout(son, 1500 + text.length * 80);
        speechSynthesis.speak(u);
      });
    }
    return { soyle, sus: () => window.speechSynthesis?.cancel() };
  })();
  // Promises that end only while the same run is on the screen (leaving a step stops its timers and voice).
  const sesli = (text, benim) => new Promise(r => ses.soyle(text).then(() => { if (token === benim) r(); }));
  const bekle = (ms, benim) => new Promise(r => setTimeout(() => { if (token === benim) r(); }, ms));

  /* ---------- DOM helpers ---------- */
  function el(tag, cls, parent, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    parent?.append(e);
    return e;
  }
  function btn(parent, label, fn, cls = '') {
    const b = el('button', cls, parent);
    b.type = 'button'; b.textContent = label; b.addEventListener('click', fn);
    return b;
  }
  function yer(e, x, y) {
    e.classList.add('spot'); e.style.left = x + '%'; e.style.top = y + '%';
    if (!e.parentNode) q('alan').append(e);
    return e;
  }
  const mesaj = (text, cls = '') => { q('mesaj').textContent = text; q('mesaj').className = 'kz-mesaj ' + cls; };
  const gorev = text => { q('gorev').textContent = text; fx.bump(q('rehber'), 'konus'); };

  // The scene's background, drawn for the scene's own shape again whenever it changes size.
  let arkaTur = null, arkaSecenek = {};
  function arkaCiz() {
    const s = q('sahne'), w = s.clientWidth || 1000, h = s.clientHeight || 500;
    q('arka').innerHTML = arkaTur ? cizim.sahne(arkaTur, 1000, 1000 * h / w, arkaSecenek) : '';
  }
  function arka(tur, secenek = {}) {
    arkaTur = tur; arkaSecenek = secenek;
    arkaCiz();
    return secenek;
  }
  new ResizeObserver(() => { if (dialog.open && arkaTur) arkaCiz(); }).observe(q('sahne'));

  /* ---------- Pieces: drag one onto a target, or tap it and then the target ---------- */
  let secili = null, surukle = null;
  function secimiBirak() { secili?.classList.remove('selected'); secili = null; }
  function parca(e, deger) {
    e.dataset.parca = deger; e.classList.add('parca');
    e.addEventListener('click', () => {
      if (e.dataset.suruklendi) { delete e.dataset.suruklendi; return; }
      if (secili === e) return secimiBirak();
      secimiBirak(); secili = e; e.classList.add('selected');
    });
    e.addEventListener('pointerdown', ev => {
      if (ev.button !== 0) return;
      e.setPointerCapture(ev.pointerId);
      surukle = { e, id: ev.pointerId, x: ev.clientX, y: ev.clientY, hayalet: null };
    });
    e.addEventListener('pointermove', ev => {
      if (surukle?.e !== e || surukle.id !== ev.pointerId) return;
      if (!surukle.hayalet && Math.hypot(ev.clientX - surukle.x, ev.clientY - surukle.y) < 8) return;
      if (!surukle.hayalet) {
        surukle.hayalet = e.cloneNode(true);
        surukle.hayalet.classList.add('kz-hayalet'); surukle.hayalet.classList.remove('selected', 'spot');
        surukle.hayalet.style.width = e.offsetWidth + 'px';
        dialog.append(surukle.hayalet); e.classList.add('tasiniyor');
      }
      surukle.hayalet.style.left = ev.clientX + 'px'; surukle.hayalet.style.top = ev.clientY + 'px';
    });
    const birak = ev => {
      if (surukle?.e !== e) return;
      const tasindi = !!surukle.hayalet;
      surukle.hayalet?.remove(); e.classList.remove('tasiniyor'); surukle = null;
      if (!tasindi) return;
      e.dataset.suruklendi = '1';
      setTimeout(() => delete e.dataset.suruklendi, 400);
      if (ev.type !== 'pointerup') return;
      const h = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-hedef]');
      if (h) { secimiBirak(); secili = e; h.click(); }
    };
    e.addEventListener('pointerup', birak); e.addEventListener('pointercancel', birak);
    return e;
  }
  function hedef(e, kabul) {
    e.dataset.hedef = '';
    e.addEventListener('click', () => {
      if (!secili) { mesaj('Önce bir parçaya dokun ya da parçayı buraya sürükle.'); return; }
      const p = secili; secimiBirak(); kabul(p.dataset.parca, p, e);
    });
    return e;
  }

  // Clears the game area and stops whatever the last run was doing.
  function temizle() {
    token++; secimiBirak(); surukle?.hayalet?.remove(); surukle = null; ses.sus();
    q('alan').replaceChildren(); q('alan').inert = false; q('aletler').replaceChildren(); q('aletler').inert = false; mesaj('');
    q('sahne').className = 'kz-world'; q('seri').textContent = ''; q('ilerleme').textContent = '';
    q('oyun').hidden = false; q('defter').hidden = true;
    dialog.querySelectorAll('.kz-cikartma, .fx-confetti').forEach(c => c.remove());
  }
  function ac0() {
    if (!dialog.open) dialog.showModal();
    q('rehber').textContent = activeProfile?.icon || '🧭';
  }

  /* ---------- An island's station: one of its steps ---------- */
  // n: the step; past the last step, the island's 🏁 Son Tekrar (or its final once it is finished).
  function ac(i, n = 0) {
    const did = SIRA[i];
    aktifAda = did;
    if (!hazir(did)) { if (devAll()) onizleme(did); return; }
    const adimlar = adimlari(did);
    if (n < adimlar.length) { ac0(); adimOyna(did, adimlar[n]); return; }
    if (adaBitti(did)) final(did); else sonTekrar(did);
  }
  // An island still being made, for the admin: what will be played there, and its facts in the Defter.
  function onizleme(did) {
    ac0(); temizle();
    const def = kesifBilgileri[did];
    q('ad').textContent = def.simge + ' ' + adaAdi(did);
    arka('masa');
    const kart = el('div', 'kz-onizleme', null, '<strong>🚧 Bu ada yapılıyor</strong><span>' + def.konu + ' · ' + bilgileri(did).length + ' bilgi</span>');
    const ul = el('ul', '', kart);
    for (const satir of def.plan || []) el('li', '', ul).textContent = satir;
    yer(kart, 50, 50);
    gorev(adaAdi(did) + ' adasında oynanacak oyunlar. Hazır olunca herkese açılacak.');
    btn(q('aletler'), '📖 Bilgilerini gör', () => defter(did), 'primary');
    btn(q('aletler'), '🗺️ Haritaya dön', () => dialog.close());
  }

  // Plays one step. opts.ids: the facts to ask (Son Tekrar); opts.sonTekrar: a fact comes back until it is learned;
  // opts.sonra: called instead of the step's end.
  function adimOyna(did, adim, opts = {}) {
    temizle();
    const benim = token, g = sinif();
    if (!opts.sonTekrar) q('ad').textContent = kesifBilgileri[did].simge + ' ' + ad(did) + ' · ' + adim.ad;
    q('sahne').classList.add(did);
    arka(adim.arka || games.get(did).arka || 'deniz', { ...(adim.arkaSecenek || {}) });
    const ids = opts.ids || (adim.bilgiler ? adim.bilgiler(g).filter(id => sinifta(id, g)) : []);
    const kuyruk = [...ids], tekrar = new Set();
    let simdiki = null, cozuldu = false, ilkte = 0, sorulan = 0, seri = 0;
    const ctx = {
      g, did, alan: q('alan'), tepsi: q('aletler'), sahne: q('sahne'),
      el, btn, yer, parca, hedef, karistir, mesaj, arka,
      bilgi: id => BILGI.get(id)?.m || '',
      sinifta: id => sinifta(id, g),
      bekle: ms => bekle(ms, benim),
      soyle(text, { sessiz } = {}) { gorev(text); return sessiz ? Promise.resolve() : sesli(text, benim); },
      de: text => sesli(text, benim),
      yeni() { secimiBirak(); q('alan').replaceChildren(); q('aletler').replaceChildren(); mesaj(''); q('alan').inert = false; q('aletler').inert = false; },
      ogren: id => ogren(id, benim),
      bitir: () => { if (token === benim) adimSonu(); },
      get sonTekrar() { return !!opts.sonTekrar; },
      get simdiki() { return simdiki; },
      // Option buttons in the tray (shuffled): the first text is the right one. o.aciklama: said after a wrong answer.
      secenek(dogru, yanlislar, o = {}) {
        const tum = karistir([dogru, ...yanlislar]);
        const dugmeler = tum.map(yazi => btn(q('aletler'), yazi, e => {
          if (yazi === dogru) { e.currentTarget.classList.add('dogru'); o.dogru?.(); ctx.cevap(true, o); return; }
          e.currentTarget.classList.add('yanlis');
          ctx.cevap(false, { ...o, duzelt: () => { dugmeler.find(b => b.textContent === dogru)?.classList.add('dogru'); o.duzelt?.(); } });
        }, 'secenek'));
        ctx.coz = d => dugmeler.find(b => (b.textContent === dogru) === d)?.click();
        return dugmeler;
      },
      // A promise that ends when the element is tapped (a Keşfet waits on it)
      tikla(e) { return new Promise(r => { e.addEventListener('click', r, { once: true }); ctx.coz = () => e.dispatchEvent(new MouseEvent('click', { bubbles: true })); }); },
      coz: null,
      cevap(dogru, o = {}) {
        if (cozuldu || token !== benim) return;
        cozuldu = true; q('alan').inert = true; q('aletler').inert = true; secimiBirak();
        not(simdiki, dogru);
        if (dogru) {
          if (!tekrar.has(simdiki)) ilkte++;
          if (opts.sonTekrar && !ogrenildi(simdiki)) kuyruk.splice(Math.min(3, kuyruk.length), 0, simdiki);
          seri++; q('seri').textContent = seri >= 3 ? '🌟 ×' + seri : '';
          playCue('correct'); fx.burst(q('sahne'), { count: 12 });
          mesaj('✓ ' + (o.mesaj || OVGU[Math.floor(Math.random() * OVGU.length)]), 'iyi');
          bekle(o.bekle ?? 1500, benim).then(sonraki);
        } else {
          seri = 0; q('seri').textContent = '';
          playCue('oops');
          if (opts.sonTekrar || (!adim.tekrarYok && !tekrar.has(simdiki))) { tekrar.add(simdiki); kuyruk.splice(Math.min(2, kuyruk.length), 0, simdiki); }
          o.duzelt?.();
          const aciklama = o.aciklama || BILGI.get(simdiki)?.m || '';
          mesaj('↺ ' + aciklama, 'duzelt');
          Promise.all([sesli(aciklama, benim), bekle(o.bekle ?? 2400, benim)]).then(() => bekle(700, benim)).then(sonraki);
        }
      }
    };
    function ilerleme() {
      const toplam = sorulan + kuyruk.length + 1;
      q('ilerleme').textContent = adim.simge + ' ' + Math.min(sorulan + 1, toplam) + ' / ' + toplam;
    }
    function sonraki() {
      if (token !== benim) return;
      cozuldu = false; q('alan').inert = false; q('aletler').inert = false; mesaj('');
      if (simdiki) sorulan++;
      if (!kuyruk.length) return adimSonu();
      simdiki = kuyruk.shift(); ilerleme(); ctx.coz = null;
      adim.gorev(ctx, simdiki);
    }
    function adimSonu() {
      if (opts.sonra) return opts.sonra();
      const k = durakKaydi(did);
      k.adim[adim.id] = 1;
      const adimlar = adimlari(did, g);
      if (adimlar.every(a => k.adim[a.id])) k.bitti = 1;
      kaydet();
      // the last step, and nothing left to learn: the island is finished
      if (k.bitti && !k.son && !eksikler(did).length) return final(did);
      temizle();
      q('sahne').classList.add(did);
      const kart = el('div', 'kz-sonuc', null, '<b>' + adim.simge + '</b><strong>' + adim.ad + ' bitti!</strong>' +
        (sorulan ? '<span>' + sorulan + ' görevin ' + ilkte + ' tanesini ilk denemede bildin.</span>' : '<span>Keşif Defterine yeni çıkartmalar eklendi.</span>'));
      yer(kart, 50, 50);
      playCue('island'); fx.burst(kart, { count: 16 });
      const sira = adimlar.find(a => !k.adim[a.id]);
      if (sira) {
        gorev('Sıradaki durak açıldı: ' + sira.ad + '.');
        btn(q('aletler'), '▶ ' + sira.simge + ' ' + sira.ad, () => adimOyna(did, sira), 'primary').focus({ preventScroll: true });
      } else if (!k.son) {
        gorev('Bütün durakları bitirdin! 🏁 Son Tekrar’da henüz öğrenilmemiş ' + eksikler(did).length + ' bilgi seni bekliyor.');
        btn(q('aletler'), '🏁 Son Tekrar', () => sonTekrar(did), 'primary').focus({ preventScroll: true });
      } else gorev('Bu durağı yeniden bitirdin.');
      btn(q('aletler'), '↻ Yeniden', () => adimOyna(did, adim));
      btn(q('aletler'), '🗺️ Harita', () => dialog.close());
    }
    aktif = ctx;
    (async () => {
      if (adim.oyna) { adim.oyna(ctx); return; }
      adim.hazirla?.(ctx);
      if (adim.giris && !opts.sonTekrar) await adim.giris(ctx);
      if (token === benim) sonraki();
    })();
  }

  // A Keşfet (or a step's opening) shows a fact: a sticker card with the text, said aloud, that flies into the Defter.
  async function ogren(id, benim) {
    const b = BILGI.get(id);
    if (!b || token !== benim) return;
    const benimki = sinifta(id);
    if (benimki && !satir(id).k) { satir(id).k = 1; kaydet(); }
    dialog.querySelectorAll('.kz-cikartma').forEach(c => c.remove());
    const kart = el('div', 'kz-cikartma', q('sahne'), '<b>' + (benimki ? '📌' : '💡') + '</b>');
    kart.append(b.m);
    playCue('star');
    await sesli(b.m, benim);
    await bekle(500, benim);
    kart.classList.add('uc');
    setTimeout(() => kart.remove(), 700);
    if (benimki) fx.bump(q('defter-ac'), 'konus');
  }

  /* ---------- 🏁 Son Tekrar and the final ---------- */
  // The island's facts not learned yet, each in a game that asks it, until every one is learned. With nothing left
  // to learn (the admin, before the steps are done) it asks a round of all the island's facts.
  function sonTekrar(did) {
    aktifAda = did;
    const g = sinif(), gruplar = [], eksik = eksikler(did);
    for (const id of eksik.length ? eksik : bilgileri(did)) {
      const adimlar = adimlari(did, g).filter(a => a.gorev && a.bilgiler(g).includes(id));
      // a game where the fact is asked on its own (not the story of the Usta görevi), the quiz last
      const adim = adimlar.find(a => a.tur !== 'usta' && a.tur !== 'kilit') || adimlar.find(a => a.tur !== 'usta') || adimlar[0];
      if (!adim) continue;
      let gr = gruplar.find(x => x.adim.id === adim.id);
      if (!gr) gruplar.push(gr = { adim, ids: [] });
      gr.ids.push(id);
    }
    let i = 0;
    ac0();
    const oyna = () => {
      if (i >= gruplar.length) {
        if (eksik.length && eksikler(did).length) return sonTekrar(did);
        return adimlarBitti(did) ? final(did) : dialog.close();
      }
      const gr = gruplar[i++];
      q('ad').textContent = '🏁 Son Tekrar · ' + ad(did);
      adimOyna(did, gr.adim, { ids: karistir(gr.ids), sonTekrar: true, sonra: oyna });
    };
    oyna();
  }
  // The island is finished: its sign on a card, confetti, the reward, and the way on to the next island.
  function final(did) {
    aktifAda = did;
    const ilk = !adaBitti(did);
    durakKaydi(did).son = 1; kaydet();
    const odul = ilk ? host.bitti?.(did, adaAdi(did)) : null;
    ac0(); temizle();
    const def = kesifBilgileri[did];
    q('ad').textContent = def.simge + ' ' + adaAdi(did);
    arka(games.get(did).arka || 'deniz');
    q('sahne').classList.add(did);
    yer(el('div', 'kz-sonuc', null, '<b>' + def.simge + '</b><strong>' + adaAdi(did) + ' bitti!</strong><span>' +
      def.konu + ': ' + bilgileri(did).length + ' bilginin hepsini öğrendin.</span>'), 50, 50);
    playCue('victory'); fx.confetti(dialog, { count: 140 });
    gorev(adaAdi(did) + ' bitti! Bütün bilgileri öğrendin. 🎉');
    ses.soyle(q('gorev').textContent);
    if (odul) el('div', 'kz-odul', q('aletler'), akvaryum.kart([odul]));
    const j = SIRA.indexOf(did) + 1;
    if (j < SIRA.length && acik(j)) btn(q('aletler'), '▶ ' + kesifBilgileri[SIRA[j]].simge + ' ' + adaAdi(SIRA[j]), () => {
      const n = adimlari(SIRA[j]).findIndex(a => !yapilan(SIRA[j])[a.id]);
      ac(j, n < 0 ? 0 : n);
    }, 'primary').focus({ preventScroll: true });
    btn(q('aletler'), '🗺️ Haritaya dön', () => dialog.close(), j < SIRA.length && acik(j) ? '' : 'primary');
    btn(q('aletler'), '📖 Keşif Defteri', () => defter(did));
  }

  /* ---------- 📖 Keşif Defteri: the island's facts, and how well each is known ---------- */
  function defter(did = aktifAda) {
    ac0(); temizle();
    q('oyun').hidden = true; q('defter').hidden = false;
    q('ad').textContent = '📖 Keşif Defteri · ' + ad(did);
    const g = sinif(), kutu = q('defter-icerik');
    kutu.replaceChildren();
    const def = kesifBilgileri[did], liste = bilgileri(did, g);
    const bolum = el('section', 'kz-defter-durak' + (hazir(did) ? '' : ' yakinda'), kutu);
    const baslik = el('h3', '', bolum);
    const ul = el('ul', '', bolum);
    let bilinen = 0;
    for (const id of liste) {
      const r = kayit().bilgi[id], m = BILGI.get(id).m;
      const durum = ogrenildi(id) ? 'bildi' : r?.h ? 'tekrar' : r?.d ? 'yarim' : r?.k ? 'gordu' : 'yok';
      if (durum === 'bildi') bilinen++;
      const b = btn(el('li', durum, ul), '', () => ses.soyle(m));
      b.innerHTML = '<i>' + { bildi: '★★', yarim: '★☆', tekrar: '↺', gordu: '•', yok: '○' }[durum] + '</i>';
      b.append(m);
      b.title = { bildi: 'Öğrenildi', yarim: 'Bir kez doğru bilindi', tekrar: 'Tekrar edilecek', gordu: 'Keşfedildi, daha sorulmadı', yok: 'Henüz keşfedilmedi' }[durum];
    }
    baslik.textContent = def.simge + ' ' + adaAdi(did) + ' · ' + def.konu + (hazir(did) ? '' : ' · Yakında');
    q('defter-ozet').textContent = bilinen + ' / ' + liste.length + ' bilgi öğrenildi. ★★ öğrenildi (iki kez doğru), ★☆ bir kez doğru, ↺ tekrar edilecek. Bir bilgiye dokunursan sesli okunur.';
  }

  q('kapat').onclick = () => dialog.close();
  q('defter-ac').onclick = () => defter();
  q('dinle').onclick = () => ses.soyle(q('gorev').textContent);
  dialog.addEventListener('close', () => {
    temizle(); arkaTur = null;
    host?.kapandi?.();
  });

  /* ---------- 🔐 Sandığın Kilitleri: every fact of a station as a question (any station can add this step) ---------- */
  // sorular: { factId: [question, [right, wrong, wrong]] } or a function of the grade giving that pair.
  function kilitAdimi(sorular) {
    const durumlar = new WeakMap();
    return {
      id: 'kilit', ad: 'Sandığın Kilitleri', simge: '🔐', tur: 'kilit', arka: 'masa',
      bilgiler: () => karistir(Object.keys(sorular)),
      hazirla(ctx) {
        ctx.yeni();
        const n = ctx.sonTekrar ? 0 : Object.keys(sorular).filter(id => ctx.sinifta(id)).length;
        const sandik = yer(el('div', 'kilit-sandik', null, cizim.sandik()), 50, 58);
        const sira = yer(el('div', 'kilit-sira', null), 50, 18);
        durumlar.set(ctx, { sandik, kilitler: Array.from({ length: n }, () => el('span', 'kilit-tek', sira, cizim.kilit())) });
      },
      gorev(ctx, id) {
        const k = durumlar.get(ctx), s = sorular[id], [soru, [dogru, ...yanlis]] = typeof s === 'function' ? s(ctx.g) : s;
        ctx.tepsi.replaceChildren(); ctx.mesaj('');
        ctx.soyle(soru.replace(/\*/g, ''));
        ctx.secenek(dogru, yanlis, {
          dogru() {
            const kil = k.kilitler.find(x => !x.classList.contains('acik'));
            if (kil) { kil.classList.add('acik'); kil.innerHTML = cizim.kilit(true); fx.burst(kil, { count: 8 }); }
            if (k.kilitler.length && k.kilitler.every(x => x.classList.contains('acik'))) k.sandik.innerHTML = cizim.sandik(true);
          },
          duzelt: () => fx.bump(k.sandik, 'kz-salla')
        });
      }
    };
  }

  // For the browser tests (only under automation): the task on the screen, and a way to answer it right or wrong.
  if (navigator.webdriver) window.kesifTest = {
    durum: () => ({ ad: q('ad').textContent, gorev: q('gorev').textContent, cozulur: !!aktif?.coz && !q('alan').inert && dialog.open }),
    coz: dogru => aktif?.coz?.(dogru)
  };

  /* ---------- For Genel Kültür Koyu ---------- */
  // An island's progress (r: another player's record; by default the active one)
  function ozet(did, r) {
    baskaKayit = r || null;
    try {
      const liste = bilgileri(did), adimlar = hazir(did) ? adimlari(did) : [];
      return { ad: adaAdi(did), kisa: ad(did), simge: kesifBilgileri[did].simge, konu: kesifBilgileri[did].konu, hazir: hazir(did), bilgi: liste.length,
        ogrenilen: liste.filter(ogrenildi).length, sorulan: liste.filter(id => kayit().bilgi[id]?.g).length,
        adim: adimlar.length, biten: adimlar.filter(a => yapilan(did)[a.id]).length, eksik: sonVakti(did) ? eksikler(did).length : 0,
        sonVakti: sonVakti(did), bitti: adaBitti(did), oynandi: oynandi(did) };
    } finally { baskaKayit = null; }
  }
  // An island whose steps were all done before its Son Tekrar existed, with every fact already learned, is finished
  // the next time the map shows: it is marked and its reward comes then.
  function eskiBitenler() {
    for (const did of SIRA) if (hazir(did) && adimlarBitti(did) && !adaBitti(did) && !eksikler(did).length) {
      durakKaydi(did).son = 1; kaydet();
      host.bitti?.(did, adaAdi(did));
    }
  }
  return {
    kaydet: (id, game) => games.set(id, game),
    kilitAdimi, karistir,
    bagla(h) { host = h; },
    sayi: SIRA.length,
    // the islands for the map: [{ ad, kisa, simge, durum: done | open | locked, not }] ('now' is the bay's to say)
    adalar() {
      eskiBitenler();
      return SIRA.map((did, i) => {
        const o = ozet(did);
        return { ad: o.ad, kisa: o.kisa, simge: o.simge,
          durum: !o.hazir ? (devAll() ? 'open' : 'locked') : !acik(i) ? 'locked' : o.bitti ? 'done' : 'open',
          not: !o.hazir ? 'Yakında' : o.bitti ? '✓ Bitti' : o.biten + ' / ' + o.adim + ' durak' };
      });
    },
    // what to say when a locked island is tapped
    kilit: i => !hazir(SIRA[i]) ? adaAdi(SIRA[i]) + ' yakında açılacak' :
      'Önce ' + (i ? adaAdi(SIRA[i - 1]) : 'Dijital Saat Adası') + ' bitmeli: bütün durakları ve 🏁 Son Tekrar',
    // the stations of island i: its steps, then 🏁 Son Tekrar
    duraklar(i) {
      const did = SIRA[i], g = sinif();
      if (!hazir(did)) return [{ simge: '🚧', ad: 'Yakında', etiket: adaAdi(did) + ', yakında', not: 'Yapılıyor',
        durum: devAll() ? 'open' : 'locked', kilit: adaAdi(did) + ' yakında açılacak' }];
      const adimlar = adimlari(did), yap = yapilan(did), o = ozet(did), sira = siradaki();
      const list = adimlar.map((a, n) => ({ simge: a.simge, ad: a.ad, etiket: adaAdi(did) + ', ' + a.ad,
        not: yap[a.id] ? '✓ Bitti' : a.oyna ? '' : a.tur === 'usta' ? 'Usta görevi' : a.bilgiler(g).filter(id => sinifta(id, g)).length + ' görev',
        durum: yap[a.id] ? 'done' : !acik(i) || !adimAcik(did, n, adimlar) ? 'locked' : sira?.i === i && sira.n === n ? 'now' : 'open',
        kilit: n ? 'Önce ' + adimlar[n - 1].ad + ' durağı bitmeli' : '' }));
      list.push({ simge: '🏁', ad: 'Son Tekrar', etiket: adaAdi(did) + ', Son Tekrar',
        not: o.bitti ? '✓ Bitti' : o.sonVakti ? o.eksik + ' bilgi' : 'En sonda',
        durum: o.bitti ? 'done' : o.sonVakti && acik(i) ? 'now' : devAll() ? 'open' : 'locked', kilit: 'Son Tekrar, bütün duraklar bitince açılır' });
      return list;
    },
    ozet: (i, r) => ozet(SIRA[i], r),
    siradaki,
    ac, defter: i => defter(SIRA[i]), final: i => final(SIRA[i]),
    adimAdi: (i, n) => adimlari(SIRA[i])[n]?.ad || 'Son Tekrar'
  };
})();
