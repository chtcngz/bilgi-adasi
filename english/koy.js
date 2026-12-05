// English Koyu (app/english/): the bay of the English for Kids site on Keşif Haritası (core/js/harita.js).
// Its islands and stations come from the islands' kelimeler.js (window.englishAdalari): an island per bölüm of the topic map,
// a station per topic. A station is cut into etaps (its gruplar). Tapping a station opens its etaps as small round pictures on a
// path (the station's dialog, #eng1-game); tapping an etap shows its tanıtım kartları one by one (ingilizceOyunlari.kesif:
// a big picture, the English said, the Turkish meaning). An etap is done once its last card is reached; the next one opens then.
// When the etap has questions (the island's sorular.js, window.englishSorular: those whose k[0] is one of the etap's words),
// they come after the cards (englishBalon, app/english/balon-sorusu.js) and the etap is done once they are all answered.
// An etap with hikaye: '<id>' plays that story of the island's hikayeler.js instead (englishHikaye, app/english/hikaye-sorusu.js).
// An etap with sohbet: '<id>' plays that chat of the island's sohbetler.js (englishSohbet, app/english/sohbet.js).
// An etap with harfler: 'ABCDE' (the Alfabe station) plays its letters on the piano and with the slingshot (englishAlfabe,
// app/english/alfabe.js); with final: true it is only the slingshot round of all 26 letters. An etap with sayilar: [1, …] (the
// Sayılar station) plays its numbers on the piano and in the frog game (englishSayilar, app/english/sayilar.js). An etap with
// renkler: ['red', …] (the Renkler station of Ada 2) plays the chameleon's cherries (englishRenkler, app/english/renkler.js), then Bukalemunu Sakla! (englishSakla, app/english/sakla.js). An
// etap with sekiller: ['circle', …] plays Kunduzun Atölyesi (englishAtolye, app/english/atolye.js), then
// Köprüyü Tamamla (englishKopru, app/english/kopru.js). An etap with zit: ['big', …] (Zıt Kavramlar) plays Sihirli Bardak
// (englishBardak, app/english/bardak.js): the wizard's potions change a cup; with yol: n, then İksir Yolu (englishIksir,
// app/english/iksir.js): the potions open the obstacles on the path to the tower. An etap with yon: true (Konum ve Yönler)
// plays the mole's Köstebeğin Bahçesi, then Karanlık Tünel (englishKostebek, app/english/kostebek.js); one with pusula: true
// the ship's Pusula Gemisi, then Dalgalardan Kaçış (englishGemi, app/english/gemi.js). An etap with
// tren: n (the Final Treni station, open once the stations of its sonra are done) plays sefer n of the island's tren.js
// (englishFinalTren, app/english/final-tren.js); an etap with cards and tren: '<id>' (Ada 2's Renk Treni) plays it after its cards and their questions.
// A station without words yet stays locked ("Yakında"). Questions are written only when the owner asks.
// The island's game (its oyun.js, window.englishOyun; app/english/kosu.js): a world per station, open once every etap of its
// station is done. It is the last round picture of the station's etaps and the last stop of the island on the map.
// Progress: localStorage 'ingilizce-english-' + player id → { etap: { 'english-1/selam': 2 } (etaps done, in order),
// soru: { 'english-1/ilk:0': { d, y } } (first tries right and wrong),
// oyun: { 'english-1': { bolum: { 'selam/sabah': { yildiz, kez, yaprak } }, kelime: { 'good morning': { d, y } } } } (the game;
// yaprak: the most golden leaves taken in one run) }.
(() => {
  const adalar = window.englishAdalari || [];
  const $ = id => document.getElementById(id);
  const dialog = $('eng1-game'), stage = $('eng1-stage');
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/' + name + '.webp?v=4';
  const KEY = id => 'ingilizce-english-' + id;
  let progress = { etap: {}, soru: {}, oyun: {}, macera: {} };
  let cancel = null;

  /* ---------- progress ---------- */
  function load() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY(activeProfile.id))); } catch {}
    progress = { etap: {}, soru: {}, oyun: {}, macera: saved?.macera || {} };
    for (const [k, n] of Object.entries(saved?.etap || {})) if (Number.isInteger(n) && n > 0) progress.etap[k] = n;
    for (const [k, row] of Object.entries(saved?.soru || {})) if (row && typeof row === 'object') progress.soru[k] = { d: Number(row.d) || 0, y: Number(row.y) || 0 };
    for (const [ada, o] of Object.entries(saved?.oyun || {})) {
      if (!o || typeof o !== 'object') continue;
      const k = progress.oyun[ada] = { bolum: {}, kelime: {} };
      for (const [b, row] of Object.entries(o.bolum || {})) if (row && typeof row === 'object') k.bolum[b] = { yildiz: clamp3(row.yildiz), kez: Number(row.kez) || 0, yaprak: clamp3(row.yaprak) };
      for (const [w, row] of Object.entries(o.kelime || {})) if (row && typeof row === 'object') k.kelime[w] = { d: Number(row.d) || 0, y: Number(row.y) || 0 };
    }
  }
  function save() {
    try { localStorage.setItem(KEY(activeProfile.id), JSON.stringify(progress)); } catch { storageFailed = true; }
  }
  const clamp3 = n => Math.max(0, Math.min(3, Math.round(Number(n) || 0)));
  const stKey = (ada, st) => ada.id + '/' + st.id;
  const etaplar = st => st.gruplar;
  const done = (ada, st) => Math.min(progress.etap[stKey(ada, st)] || 0, etaplar(st).length);
  const ready = st => etaplar(st).length > 0;
  const finished = (ada, st) => ready(st) && done(ada, st) >= etaplar(st).length;
  const etapOpen = (ada, st, n) => devAll() || n <= done(ada, st);
  // a station with sonra: [ids] (the Final Treni) opens once those stations are done
  const stAcik = (ada, st) => devAll() || !st.sonra || st.sonra.every(id => { const o = ada.istasyonlar.find(s => s.id === id); return !o || finished(ada, o); });
  const stKilit = (ada, st) => st.sonra ? st.sonra.map(id => ada.istasyonlar.find(s => s.id === id)?.ad).filter(Boolean).join(', ') + ' istasyonlarını bitirince açılır.' : st.ad + ' istasyonu hazırlanıyor. Yakında!';
  // the cards of an etap: a word's own cards, or one card of the word with its picture
  const kartlar = g => g.kelimeler.flatMap(([en, tr, k]) => (k?.kartlar || [{ en, tr, resim: k?.resim }]).filter(c => c.resim));
  const kapak = g => g.kapak || kartlar(g)[0]?.resim;
  const HARF_RENK = ['#4dabf7', '#ffa94d', '#9775fa', '#f783ac', '#3bc9db', '#ffd43b'];
  // "Good morning!" answers the word "good morning": capitals and punctuation do not count
  const bare = t => String(t || '').toLocaleLowerCase('en').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
  // the questions of an etap: the island's questions whose word (k[0]) is one of the etap's words, each with its id (ilk:0)
  function sorulari(ada, g) {
    const words = new Set(g.kelimeler.map(w => bare(w[0])));
    return (window.englishSorular?.[ada.id] || []).flatMap(stop => stop.sorular.map((q, n) => ({ ...q, id: ada.id + '/' + stop.id + ':' + n })))
      .filter(q => q.balon && words.has(bare(q.k?.[0])));
  }

  /* ---------- the island's game ---------- */
  const oyunOf = ada => window.englishOyun?.[ada.id];
  const dunyaAcik = (ada, d) => { const st = ada.istasyonlar.find(s => s.id === d.istasyon); return devAll() || !!(st && finished(ada, st)); };
  const oyunAcik = ada => !!oyunOf(ada)?.dunyalar.some(d => dunyaAcik(ada, d));
  const oyunOynandi = ada => Object.values(progress.oyun[ada.id]?.bolum || {}).some(row => row.yildiz > 0);
  const oyunKayit = ada => (progress.oyun[ada.id] ||= { bolum: {}, kelime: {} });
  // what opens the game: the stations of its worlds
  const oyunKilit = ada => (oyunOf(ada)?.dunyalar || []).map(d => ada.istasyonlar.find(s => s.id === d.istasyon)?.ad).filter(Boolean).join(', ') +
    ' istasyonunun bütün etaplarını bitirince açılır.';

  /* ---------- the bay ---------- */
  const stationNow = ada => ada.istasyonlar.findIndex(st => ready(st) && stAcik(ada, st) && !finished(ada, st));
  kesifHaritasi.koy({
    id: 'eng1', kart: 'eng1-card', ad: 'English Koyu', lead: 'İngilizce · 8-12 yaş', simge: '🇬🇧', tema: 'ingilizce',
    hazirla: load,
    yakinda: () => !adalar.some(ada => ada.istasyonlar.some(ready)),
    adalar: () => adalar.map(ada => {
      const list = ada.istasyonlar.filter(ready);
      const all = list.reduce((sum, st) => sum + etaplar(st).length, 0), got = list.reduce((sum, st) => sum + done(ada, st), 0);
      return { ad: ada.ad, simge: ada.simge, not: got + ' / ' + all + ' etap', durum: list.length && list.every(st => finished(ada, st)) ? 'done' : list.length ? 'now' : 'locked' };
    }),
    duraklar: k => {
      const ada = adalar[k], now = stationNow(ada);
      const list = ada.istasyonlar.map((st, n) => ({
        simge: st.simge, ad: st.ad, etiket: ada.ad + ', ' + st.ad,
        not: !ready(st) ? 'Yakında' : !stAcik(ada, st) ? '🔒 ' + etaplar(st).length + ' etap' : done(ada, st) + ' / ' + etaplar(st).length + ' etap',
        durum: !ready(st) || !stAcik(ada, st) ? 'locked' : finished(ada, st) ? 'done' : n === now ? 'now' : 'open',
        kilit: stKilit(ada, st)
      }));
      // the island's game, its last stop
      const oyun = oyunOf(ada);
      if (oyun) {
        const open = oyunAcik(ada);
        list.push({ simge: oyun.simge || '🎮', ad: oyun.ad, etiket: ada.ad + ', ' + oyun.ad, not: open ? '🎮 Oyun' : '🔒 Oyun',
          durum: !open ? 'locked' : oyunOynandi(ada) ? 'done' : 'open', kilit: oyunKilit(ada) });
      }
      return list;
    },
    ac: (k, n) => {
      const ada = adalar[k];
      if (n === ada.istasyonlar.length) { if (oyunAcik(ada)) openOyun(ada); return; }
      if (ready(ada.istasyonlar[n]) && stAcik(ada, ada.istasyonlar[n])) openStation(ada, ada.istasyonlar[n]);
    },
    kilit: () => 'Bu ada hazırlanıyor. Yakında!',
    panel(level, k) {
      const { sonraki, kutu } = kesifHaritasi.parca;
      const ada = adalar[level === 'ada' ? k : 0];
      if (!ada) return null;
      const n = stationNow(ada), st = ada.istasyonlar[n >= 0 ? n : 0];
      const parts = [];
      if (ready(st)) {
        const e = Math.min(done(ada, st), etaplar(st).length - 1);
        parts.push(sonraki('▶', finished(ada, st) ? 'Yeniden bak' : 'Sıradaki', st.simge + ' ' + st.ad + ' · ' + (e + 1) + '. Etap', () => openStation(ada, st)));
      }
      if (oyunAcik(ada)) parts.push(sonraki(oyunOf(ada).simge || '🎮', 'Oyun', oyunOf(ada).ad, () => openOyun(ada)));
      const all = ada.istasyonlar.filter(ready);
      parts.push(kutu('<strong>' + esc(ada.simge + ' ' + ada.ad) + '</strong><small>' + esc(ada.bolum || '') + '</small>' +
        all.map(s => '<small>' + esc(s.simge + ' ' + s.ad) + ': ' + done(ada, s) + ' / ' + etaplar(s).length + ' etap</small>').join('') +
        '<small>Bir istasyona dokununca etapları açılır. Her etap kelimelerini resim ve sesle tanıtır; bir etap bitince sıradaki açılır. ' +
        'Öteki istasyonlar yakında geliyor.</small>'));
      return parts;
    }
  });

  /* ---------- a station: its etaps ---------- */
  function openStation(ada, st, justDone = -1) {
    cancel?.();
    cancel = null;
    if (!dialog.open) dialog.showModal();
    dialog.dataset.mode = 'oyun';
    const list = etaplar(st), got = done(ada, st);
    const now = Math.min(got, list.length - 1);
    // the etaps' round pictures and the first card of each etap are fetched now, while the child looks at the path
    ingilizceOyunlari.resimHazir(list.flatMap(g => [g.kapak || kartlar(g)[0]?.resim, kartlar(g)[0]?.resim]).filter(Boolean).map(RESIM));
    stage.innerHTML = '<div class="en-etaplar"><p class="en-ust">' + esc(ada.simge + ' ' + ada.ad) + '</p><h2 id="eng1-prompt" tabindex="-1">' + esc(st.simge + ' ' + st.ad) + '</h2>' +
      '<p class="en-alt">' + got + ' / ' + list.length + ' etap' + (got >= list.length ? ' · 🎉 Bütün etapları bitirdin!' : '') + '</p>' +
      '<div class="en-yol"><svg class="en-cizgi" viewBox="0 0 100 ' + (list.length * 100) + '" preserveAspectRatio="none" aria-hidden="true"><path d="' +
      list.map((_, n) => (n ? 'L' : 'M') + (n % 2 ? 70 : 30) + ' ' + (n * 100 + 50)).join(' ') + '"/></svg></div></div>';
    const path = stage.querySelector('.en-yol');
    list.forEach((g, n) => {
      const open = etapOpen(ada, st, n), isDone = n < got;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'en-etap ' + (n % 2 ? 'sag' : 'sol') + (isDone ? ' done' : n === now ? ' now' : '') + (open ? '' : ' locked') + (n === justDone ? ' pop' : '');
      b.style.setProperty('--n', n);
      b.dataset.cue = '';
      b.setAttribute('aria-label', (n + 1) + '. Etap, ' + g.ad + (isDone ? ', bitti' : open ? '' : ', kilitli'));
      // a letter etap's round picture is its first letter (the final's a flag)
      const resim = g.harfler ? '<b class="en-harf" style="--c:' + HARF_RENK[n % HARF_RENK.length] + '" lang="en">' + esc(g.final ? '🏁' : g.harfler[0]) + '</b>'
        : g.sayilar ? '<b class="en-harf" style="--c:' + HARF_RENK[n % HARF_RENK.length] + '" lang="en">' + esc(g.final ? '🏁' : g.sayilar[0]) + '</b>'
        : g.renkler && typeof englishRenkler !== 'undefined' ? '<span class="en-renk">' + englishRenkler.rozet(g.renkler) + '</span>'
        : g.sekiller && typeof englishAtolye !== 'undefined' ? '<span class="en-renk">' + englishAtolye.rozet(g.sekiller) + '</span>'
        : g.yon && typeof englishKostebek !== 'undefined' ? englishKostebek.rozet()
        : g.pusula && typeof englishGemi !== 'undefined' ? englishGemi.rozet()
        : '<img src="' + esc(RESIM(kapak(g))) + '" alt="" draggable="false">';
      b.innerHTML = '<span class="en-daire">' + resim + '<i class="en-durum" aria-hidden="true">' +
        (isDone ? '✓' : open ? n + 1 : '🔒') + '</i>' + (n === now && !isDone ? '<b class="en-ben" aria-hidden="true">' + esc(activeProfile?.icon || '🦊') + '</b>' : '') + '</span>' +
        '<span class="en-ad"><strong>' + (n + 1) + '. Etap</strong><small>' + esc(g.ad) + '</small></span>';
      b.onclick = () => {
        if (!open) { playCue('retry', { gain: 0.5 }); fx.bump(b, 'denied'); return; }
        playCue('tap');
        openEtap(ada, st, n);
      };
      path.append(b);
      const oyun = etapMacerasi(ada, st, n);
      if (oyun) {
        const kayit = progress.macera[oyun.id];
        const acik = !!(isDone || kayit?.acik || kayit?.tur || kayit?.kez || devAll());
        const yildiz = kayit?.yildiz || 0;
        const durak = document.createElement('button');
        durak.type = 'button';
        durak.className = 'ma-yol';
        durak.disabled = !acik;
        durak.innerHTML = (acik ? esc(oyun.simge) + ' ' : '🔒 ') + '<span>' + esc(oyun.ad) + '</span>' +
          (yildiz ? ' <span class="ma-yol-yildiz" aria-label="' + yildiz + ' yıldız">' + '★'.repeat(yildiz) + '☆'.repeat(3 - yildiz) + '</span>'
            : acik ? ' <small>🎮 Oyna</small>' : '');
        durak.onclick = () => { playCue('tap'); openMacera(ada, st, n); };
        path.append(durak);
      }
    });
    // the island's game, after the last etap of a station that has a world in it
    const dunya = oyunOf(ada)?.dunyalar.find(d => d.istasyon === st.id);
    if (dunya && typeof englishKosu !== 'undefined') {
      const open = dunyaAcik(ada, dunya), yeni = open && justDone === list.length - 1;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'en-oyun' + (open ? '' : ' locked') + (yeni ? ' yeni' : '');
      b.setAttribute('aria-label', oyunOf(ada).ad + (open ? '' : ', kilitli'));
      b.innerHTML = '<span class="en-daire en-oyun-daire"><canvas width="184" height="184" aria-hidden="true"></canvas><i class="en-durum" aria-hidden="true">' + (open ? '🎮' : '🔒') + '</i></span>' +
        '<span class="en-ad"><strong>' + esc(oyunOf(ada).ad) + '</strong><small>' + (yeni ? '🎉 Oyun açıldı!' : open ? 'Öğrendiklerinle oyna!' : 'Bütün etapları bitirince açılır') + '</small></span>';
      englishKosu.rozet(b.querySelector('canvas'));
      b.onclick = () => {
        if (!open) { playCue('retry', { gain: 0.5 }); fx.bump(b, 'denied'); return; }
        playCue('tap');
        openOyun(ada);
      };
      stage.querySelector('.en-etaplar').append(b);
    }
    if (justDone >= 0) {
      playCue(got >= list.length ? 'island' : 'correct');
      if (typeof fx.confetti === 'function') fx.confetti(dialog);
    }
    requestAnimationFrame(() => stage.querySelector('.en-oyun.yeni, .en-etap.now, .en-etap.pop')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
  }

  function etapMacerasi(ada, st, n) {
    return ada.id === 'english-1' && st.id === 'selam' ? englishMacera.bolumler[n] : null;
  }
  function openMacera(ada, st, n) {
    cancel?.();
    dialog.dataset.mode = 'macera';
    const oyun = etapMacerasi(ada, st, n);
    const kayit = progress.macera[oyun.id] ||= { gecmis: {} };
    cancel = englishMacera.oyna(stage, oyun, kayit, save, () => {
      if (done(ada, st) === n) progress.etap[stKey(ada, st)] = n + 1;
      save();
    }, () => openStation(ada, st, n));
  }

  /* ---------- an etap: its tanıtım kartları ---------- */
  function openEtap(ada, st, n) {
    const macera = etapMacerasi(ada, st, n);
    if (macera && progress.macera[macera.id]?.tur && done(ada, st) === n) { openMacera(ada, st, n); return; }
    const g = etaplar(st)[n], questions = sorulari(ada, g);
    const finish = () => {
      cancel = null;
      if (etapMacerasi(ada, st, n)) { openMacera(ada, st, n); return; }
      const first = done(ada, st) === n;
      if (first) { progress.etap[stKey(ada, st)] = n + 1; save(); }
      openStation(ada, st, first ? n : -1);
    };
    // a letter etap (Alfabe): the piano, then the slingshot; a letter's tries are saved against 'english-1/alfabe:A'
    if (g.harfler) {
      cancel = englishAlfabe.oyna({
        stage, harfler: g.harfler, final: !!g.final, baslik: (n + 1) + '. Etap',
        sonuc: (h, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + h] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
        bitti: finish
      });
      return;
    }
    // a number etap (Sayılar): the piano, then the frog; a number's first tries are saved against 'english-1/sayilar:14'
    if (g.sayilar) {
      cancel = englishSayilar.oyna({
        stage, sayilar: g.sayilar, final: !!g.final, baslik: (n + 1) + '. Etap',
        sonuc: (x, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + x] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
        bitti: finish,
        // the final lost (the frog fell into the water): back to the etaps, the etap not done
        vazgec: () => { cancel = null; openStation(ada, st); }
      });
      return;
    }
    // a shape etap (Şekiller): Kunduzun Atölyesi (app/english/atolye.js), then Kunduzun Köprüsü (app/english/kopru.js), whose
    // Next Stage ▶ ends the etap
    if (g.sekiller && typeof englishAtolye !== 'undefined') {
      const baslik = (n + 1) + '. Etap';
      // then Kunduzun Köprüsü with the same shapes; a shape's first try is saved against 'english-2/sekiller:triangle'
      const kopru = () => {
        if (typeof englishKopru === 'undefined') return finish();
        cancel = englishKopru.oyna({ stage, sekiller: g.sekiller, baslik: baslik + ' · Kunduzun Köprüsü', bitti: finish,
          sonuc: (sekil, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + sekil] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishAtolye.oyna({ stage, sekiller: g.sekiller, baslik: baslik + ' · Kunduzun Atölyesi', bitti: kopru });
      return;
    }
    // an opposites etap (Zıt Kavramlar): Büyücünün İksirleri (app/english/bardak.js), the potions change the cup; its Next Stage ▶
    // ends the etap
    if (g.zit && typeof englishBardak !== 'undefined') {
      // then İksir Yolu (app/english/iksir.js) when the etap has a path (yol: n); an obstacle's first try is saved against
      // 'english-2/zit:big'
      const yol = () => {
        if (!g.yol || typeof englishIksir === 'undefined') return finish();
        cancel = englishIksir.oyna({ stage, yol: g.yol, kelimeler: g.kelimeler, baslik: (n + 1) + '. Etap · İksir Yolu', bitti: finish,
          sonuc: (z, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + z] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishBardak.oyna({ stage, zitler: g.zit, kelimeler: g.kelimeler, baslik: (n + 1) + '. Etap · Büyücünün İksirleri', bitti: yol });
      return;
    }
    // a direction etap (Konum ve Yönler, yon: true): Köstebeğin Bahçesi (app/english/kostebek.js), the mole goes where the child
    // presses; its Next Stage ▶ opens Karanlık Tünel, whose Next Stage ▶ ends the etap. A step's first try in the maze is saved
    // against 'english-2/konum:up'
    if (g.yon && typeof englishKostebek !== 'undefined') {
      const baslik = (n + 1) + '. Etap';
      const tunel = () => {
        cancel = englishKostebek.oyna({ stage, yon: 2, baslik: baslik + ' · Karanlık Tünel', bitti: finish,
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishKostebek.oyna({ stage, yon: 1, baslik: baslik + ' · Köstebeğin Bahçesi', bitti: tunel });
      return;
    }
    // a compass etap (Konum ve Yönler, pusula: true): Pusula Gemisi (app/english/gemi.js), the ship sails where the child presses;
    // its Next Stage ▶ opens Dalgalardan Kaçış, whose Next Stage ▶ ends the etap. A round's first try is saved against
    // 'english-2/konum:north'
    if (g.pusula && typeof englishGemi !== 'undefined') {
      const baslik = (n + 1) + '. Etap';
      const kacis = () => {
        cancel = englishGemi.oyna({ stage, yon: 2, baslik: baslik + ' · Dalgalardan Kaçış', bitti: finish,
          sonuc: (w, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishGemi.oyna({ stage, yon: 1, baslik: baslik + ' · Pusula Gemisi', bitti: kacis });
      return;
    }
    // a colour etap (Renkler): the chameleon eats the colours' cherries; their Next Stage ▶ opens Bukalemunu Sakla! (app/english/sakla.js),
    // whose Next Stage ▶ ends the etap
    if (g.renkler && typeof englishRenkler !== 'undefined') {
      const baslik = (n + 1) + '. Etap';
      // then Bukalemunu Sakla! with the same colours; a colour's first try is saved against 'english-2/renkler:red'
      const sakla = () => {
        if (typeof englishSakla === 'undefined') return finish();
        cancel = englishSakla.oyna({ stage, renkler: g.renkler, baslik: baslik + ' · Bukalemunu Sakla!', bitti: finish,
          sonuc: (renk, right) => { const row = progress.soru[ada.id + '/' + st.id + ':' + renk] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); } });
      };
      cancel = englishRenkler.oyna({ stage, renkler: g.renkler, baslik: baslik + ' · Renkli Bukalemun', bitti: sakla });
      return;
    }
    // a train (tren: n): sefer n of the island's tren.js (app/english/final-tren.js); a question's first tries are saved against
    // 'english-1/tren-<n>:<i>'. A Final Treni etap (no cards) plays it at once; an etap with cards (Ada 2) plays it after them.
    const sefer = g.tren && typeof englishFinalTren !== 'undefined' && window.englishTrenler?.[ada.id]?.[g.tren];
    const tren = () => {
      cancel = englishFinalTren.oyna({
        stage, sefer, baslik: (n + 1) + '. Etap · ' + sefer.ad,
        id: i => ada.id + '/tren-' + g.tren + ':' + i,
        sonuc: (id, right) => { const row = progress.soru[id] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
        bitti: finish
      });
    };
    if (sefer && !kartlar(g).length) { tren(); return; }
    // a chat etap (sohbet): its adımlar in order, saved against 'english-1/sohbet-<id>:<n>' (the hearing) and ':<n>c' (the answer)
    const sohbet = g.sohbet && window.englishSohbetler?.[ada.id]?.[g.sohbet];
    if (sohbet && typeof englishSohbet !== 'undefined') {
      cancel = englishSohbet.oyna({
        stage, sohbet, baslik: (n + 1) + '. Etap · Canlı Sohbet',
        adimlar: sohbet.adimlar.map((q, i) => ({ ...q, id: ada.id + '/sohbet-' + g.sohbet + ':' + i })),
        sonuc: (id, right) => { const row = progress.soru[id] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
        bitti: finish
      });
      return;
    }
    // a story etap (hikaye): its kareler in the story's order, saved against 'english-1/hikaye-<id>:<n>'
    const hikaye = g.hikaye && window.englishHikayeler?.[ada.id]?.[g.hikaye];
    if (hikaye) {
      cancel = englishHikaye.oyna({
        stage, hikaye, maskot: activeProfile?.icon, baslik: (n + 1) + '. Etap · Hikâyeyi Tamamla',
        kareler: hikaye.kareler.map((k, i) => ({ ...k, id: ada.id + '/hikaye-' + g.hikaye + ':' + i })),
        sonuc: (q, right) => { const row = progress.soru[q.id] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
        bitti: finish
      });
      return;
    }
    // after the cards (or at once, for an etap whose cards have no pictures yet): its questions, then its train
    const sonra = skipped => {
        cancel = null;
        // an etap with a train: the train after the cards and their questions (⏭ too)
        if (sefer && !questions.length) { tren(); return; }
        // skipping the cards (⏭) goes to the questions when there are any, else back to the etaps without finishing it
        if (!questions.length) { if (skipped) openStation(ada, st); else finish(); return; }
        // a round asks every question of the etap (as many as the owner wrote): one of every word first, then the others, all in
        // a new order every time
        const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
        const byWord = new Map();
        for (const q of mix(questions)) { const w = bare(q.k?.[0]); if (!byWord.has(w)) byWord.set(w, []); byWord.get(w).push(q); }
        const firsts = [...byWord.values()].map(list => list[0]);
        const rest = mix(questions.filter(q => !firsts.includes(q)));
        const mixed = [...mix(firsts), ...rest];
        cancel = englishBalon.oyna({
          stage, sorular: mixed, maskot: activeProfile?.icon, baslik: (n + 1) + '. Etap · Konuşan Balonlar',
          sonuc: (q, right) => { const row = progress.soru[q.id] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
          bitti: sefer ? tren : finish
        });
    };
    if (!kartlar(g).length && questions.length) { sonra(false); return; }
    cancel = ingilizceOyunlari.kesif({
      stage, maskot: activeProfile?.icon, baslik: (n + 1) + '. Etap · ' + g.ad,
      kelimeler: kartlar(g).map(c => ({ en: c.en, tr: c.tr, foto: RESIM(c.resim) })),
      son: questions.length ? 'Sorulara geç ❓' : sefer ? 'Trene geç 🚂' : n < etaplar(st).length - 1 ? '✓ Etabı bitir' : '🏁 Bitir',
      bitti: sonra
    });
  }

  /* ---------- the island's game: its menu, its bölümler (app/english/kosu.js) ---------- */
  function openOyun(ada) {
    const oyun = oyunOf(ada);
    if (!oyun || typeof englishKosu === 'undefined') return;
    cancel?.();
    cancel = null;
    if (!dialog.open) dialog.showModal();
    dialog.dataset.mode = 'kosu';
    const sorular = (window.englishSorular?.[ada.id] || []).flatMap(stop => stop.sorular.map((q, n) => ({ ...q, id: ada.id + '/' + stop.id + ':' + n })));
    // the words the child got wrong in the etaps' questions
    const yanlis = new Map();
    for (const q of sorular) { const row = progress.soru[q.id]; if (row?.y) { const w = bare(q.k?.[0]); yanlis.set(w, (yanlis.get(w) || 0) + row.y); } }
    cancel = englishKosu.ac({
      stage, dialog, oyun, ada, sorular, hikayeler: window.englishHikayeler?.[ada.id],
      acik: d => dunyaAcik(ada, d),
      kayit: () => progress.oyun[ada.id] || { bolum: {}, kelime: {} },
      bitir: (d, b, yildiz, yaprak = 0) => {
        const row = oyunKayit(ada).bolum[d + '/' + b] ||= { yildiz: 0, kez: 0, yaprak: 0 };
        row.yildiz = Math.max(row.yildiz, yildiz); row.yaprak = Math.max(row.yaprak || 0, yaprak); row.kez++;
        save();
      },
      kelimeSonuc: (w, right) => { const row = oyunKayit(ada).kelime[w] ||= { d: 0, y: 0 }; row[right ? 'd' : 'y']++; save(); },
      zor: w => { const g = progress.oyun[ada.id]?.kelime[w]; return (yanlis.get(w) || 0) + (g?.y || 0) - (g?.d || 0) * 0.5 > 0; }
    });
  }

  /* ---------- the dialog ---------- */
  $('eng1-close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    cancel?.();
    cancel = null;
    stage.innerHTML = '';   // nothing of the question or the cards stays behind the closed window
    if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop();
    for (const canvas of dialog.querySelectorAll('.fx-confetti')) canvas.remove();
    kesifHaritasi.yenile();
  });
})();
