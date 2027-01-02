// Ebeveyn: what a parent set for a child in the Ebeveyn Paneli (app/ebeveyn/), kept and applied on the child's device.
//
// - Oyun süresi: the time a player plays is counted here (the page visible, a player chosen, a touch or key in the last
//   two minutes) and saved in carpim-adasi-sure-<id> → { '2026-12-02': { <device>: seconds } }, a game key, so it goes to
//   the cloud with the player's other keys (core/js/sync.js) and the parent sees it. Each device counts in its own slot
//   and takes the other devices' slots from the cloud, so a day's time is the sum on all of the child's devices.
// - Günlük sınır: kontrol/{player code}, written only by the child's parents (Firestore rules, README), holds the daily
//   limit in minutes (sinir; 0 or none: no limit) and today's change (ek: { gun, dk: extra minutes, tum: no limit today,
//   dur: no more today }). When the day's time is used up, a lock covers the game until the next day or until a parent
//   gives more time (it is read again every 15 seconds while the lock is up); 5 and 1 minutes before, a note says so.
//   While a player of the device is locked, no new player can be added on it.
// - Sıfırlama: kontrol/{code}.sifirla lists the parts a parent reset ({ n: id, b: part, z: when }). A device applies
//   each one once, when no game window is open, and notes it in carpim-adasi-sifirlanan-<id>: that goes to the cloud,
//   so the parent sees it done, and a device that takes this copy of the player from the cloud does not reset it again.
//   (A device with its own older copy of the player still has the old progress, and it resets it too.)
// The last kontrol document read stays on the device (bilgi-adasi-ebeveyn), so the limit holds offline too.
// Loaded before core/js/profiles.js, which tells it when a player is chosen (oyuncusecildi) and when the players have been
// brought up to date from the cloud (bulut-tazelendi).
const ebeveyn = (() => {
  // The Ebeveyn Paneli is a page of the app (ebeveyn/), reached from "Ebeveyn girişi" on the first screen or from Settings
  // → Oyuncu, with no link of its own to give out. The page to come back to is kept for the panel's ‹ Oyun button.
  const PANEL = kod => new URL('ebeveyn/' + (kod ? '#ekle=' + kod : ''), document.baseURI).href;
  function panele(kod) {
    try { sessionStorage.setItem('bilgi-adasi-ebeveyn-donus', location.href.split('#')[0]); } catch {}
    location.href = PANEL(kod);
  }
  // A parent's own phone (no players on it, the parent's session kept): the app opens on the panel. Coming back to the
  // game from the panel (bilgi-adasi-oyuna, for the rest of the visit) stays in the game.
  try {
    const oyuncuYok = !(JSON.parse(localStorage.getItem('carpim-adasi-profiller')) || []).length;
    if (oyuncuYok && localStorage.getItem('bilgi-adasi-ebeveyn-oturum') && !sessionStorage.getItem('bilgi-adasi-oyuna')) {
      document.documentElement.style.visibility = 'hidden';
      location.replace(PANEL());
    }
  } catch {}
  $('ebeveyn-giris')?.addEventListener('click', () => panele());
  $('ebeveyn-ac')?.addEventListener('click', () => panele(activeProfile?.kod));
  const DURUM = 'bilgi-adasi-ebeveyn';
  const sureKey = id => 'carpim-adasi-sure-' + id;
  const sifirKey = id => 'carpim-adasi-sifirlanan-' + id;
  // The parts a parent can reset, and the player's keys (+ id) that hold each one. The Ebeveyn Paneli uses the same names.
  const BOLUMLER = {
    elif: { ad: 'Elif Ba Adası', kayit: ['elif-ba-v2-', 'elif-ba-'] },
    carpim: { ad: 'Çarpım Koyu', kayit: ['carpim-adasi-oyuncu-'] },
    mat: { ad: 'Matematik Koyu', kayit: ['matematik-'] },
    turkce: { ad: 'Türkçe Koyu', kayit: ['turkce-'] },
    din: { ad: 'Din Bilgisi Koyu', kayit: ['din-bilgisi-'] },
    fen: { ad: 'Fen Bilimleri Koyu', kayit: ['fen-bilimleri-'] },
    sosyal: { ad: 'Sosyal Bilgiler Koyu', kayit: ['sosyal-bilgiler-'] },
    genel: { ad: 'Genel Kültür Koyu', kayit: ['genel-kultur-'] },
    duello: { ad: 'Düello Adası', kayit: ['duello-ilerleme-', 'duello-arkadaslar-'] },
    english: { ad: 'English Koyu', kayit: ['ingilizce-english-', 'ingilizce-en1-'] }
  };
  const BOSTA = 120000;          // no touch for two minutes: not playing
  const GUN_SAKLA = 35;          // days of play time kept
  const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };

  let durum = read(DURUM);
  if (!durum || typeof durum !== 'object') durum = {};
  if (!durum.kontrol || typeof durum.kontrol !== 'object') durum.kontrol = {};
  durum.cihaz ||= Array.from(crypto.getRandomValues(new Uint8Array(6)), n => 'abcdefghjkmnpqrstuvwxyz23456789'[n % 31]).join('');
  const sakla = () => write(DURUM, durum);
  sakla();

  const gunOf = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const bugun = () => gunOf(new Date());
  // "1 saat 5 dk", "25 dk"
  function sureYazi(saniye) {
    const dk = Math.max(0, Math.round(saniye / 60));
    if (dk < 1) return '1 dakikadan az';
    const sa = Math.floor(dk / 60), kalan = dk % 60;
    return (sa ? sa + ' saat' : '') + (sa && kalan ? ' ' : '') + (kalan ? kalan + ' dk' : '');
  }

  /* ---------- The kontrol document ---------- */
  // Firestore's REST values → plain values.
  const deger = v => !v || typeof v !== 'object' ? null
    : 'stringValue' in v ? v.stringValue : 'integerValue' in v ? Number(v.integerValue) : 'doubleValue' in v ? v.doubleValue
    : 'booleanValue' in v ? v.booleanValue : 'timestampValue' in v ? Date.parse(v.timestampValue) : 'nullValue' in v ? null
    : 'mapValue' in v ? alanlar(v.mapValue.fields || {}) : 'arrayValue' in v ? (v.arrayValue.values || []).map(deger) : null;
  const alanlar = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, deger(v)]));
  function coz(fields) {
    const d = alanlar(fields);
    const uids = Array.isArray(d.ebeveynler) ? d.ebeveynler.filter(u => typeof u === 'string') : [];
    const ek = d.ek && typeof d.ek === 'object' && typeof d.ek.gun === 'string'
      ? { gun: d.ek.gun, dk: Math.round(Number(d.ek.dk) || 0), tum: d.ek.tum === true, dur: d.ek.dur === true } : null;
    return {
      ebeveyn: uids.length,
      adlar: uids.map(u => d.adlar?.[u]).filter(a => typeof a === 'string' && a.trim()).map(a => a.trim().slice(0, 40)),
      sinir: Math.max(0, Math.round(Number(d.sinir) || 0)),
      ek,
      sifirla: (Array.isArray(d.sifirla) ? d.sifirla : []).filter(s => s && typeof s.n === 'string' && BOLUMLER[s.b]).map(s => ({ n: s.n, b: s.b }))
    };
  }
  const kontrolOf = p => p?.kod ? durum.kontrol[p.kod] || null : null;
  // The seconds the player may play today; Infinity: no limit.
  function hak(p) {
    const k = kontrolOf(p);
    if (!k || !k.ebeveyn) return Infinity;
    const ek = k.ek && k.ek.gun === bugun() ? k.ek : null;
    if (ek?.dur) return 0;
    if (ek?.tum || !k.sinir) return Infinity;
    // dk may be below zero: time given after "Bugünlük bitir" counts from what was played, not from the limit
    return Math.max(0, k.sinir + (ek?.dk || 0)) * 60;
  }

  /* ---------- Play time ---------- */
  let bekleyen = 0, bekleyenId = null;   // seconds counted for a player and not saved yet
  let sonDokunma = Date.now(), sonTik = Date.now();
  for (const name of ['pointerdown', 'keydown', 'touchstart', 'wheel']) addEventListener(name, () => { sonDokunma = Date.now(); }, { capture: true, passive: true });
  function sureKaydi(id) {
    const r = read(sureKey(id));
    return r && typeof r === 'object' && !Array.isArray(r) ? r : {};
  }
  function budan(r) {
    const sinir = gunOf(new Date(Date.now() - GUN_SAKLA * 86400000));
    for (const gun of Object.keys(r)) if (!/^\d{4}-\d\d-\d\d$/.test(gun) || gun < sinir || !r[gun] || typeof r[gun] !== 'object') delete r[gun];
  }
  function kaydet() {
    const tam = Math.floor(bekleyen);
    if (!bekleyenId || tam < 1) return;
    const r = sureKaydi(bekleyenId), gun = bugun();
    const g = r[gun] && typeof r[gun] === 'object' ? r[gun] : (r[gun] = {});
    g[durum.cihaz] = (Number(g[durum.cihaz]) || 0) + tam;
    budan(r);
    bekleyen -= tam;
    write(sureKey(bekleyenId), r);
  }
  const gunToplami = (r, gun) => Object.values(r[gun] || {}).reduce((s, n) => s + (Number(n) || 0), 0);
  const bugunSaniye = id => gunToplami(sureKaydi(id), bugun()) + (bekleyenId === id ? bekleyen : 0);
  // The other devices' time, from the player's cloud copy: each slot keeps the larger count.
  async function birlestir(p) {
    if (!p?.kod) return;
    const f = await bulut.oku('oyuncular/' + p.kod, ['kayitlar.`' + sureKey(p.id) + '`']);
    let bulutta = null;
    try { bulutta = JSON.parse(f?.kayitlar?.mapValue?.fields?.[sureKey(p.id)]?.stringValue); } catch {}
    if (!bulutta || typeof bulutta !== 'object') return;
    const r = sureKaydi(p.id);
    let degisti = false;
    for (const [gun, slots] of Object.entries(bulutta)) {
      if (!slots || typeof slots !== 'object') continue;
      for (const [cihaz, n] of Object.entries(slots)) {
        const v = Math.round(Number(n) || 0);
        if (v > (Number(r[gun]?.[cihaz]) || 0)) { (r[gun] ||= {})[cihaz] = v; degisti = true; }
      }
    }
    if (!degisti) return;
    budan(r);
    write(sureKey(p.id), r);
  }

  /* ---------- What the child sees ---------- */
  const kilit = document.createElement('dialog');
  kilit.id = 'ebeveyn-kilit';
  kilit.className = 'eb-kilit';
  kilit.setAttribute('aria-labelledby', 'eb-kilit-baslik');
  kilit.innerHTML = '<div class="eb-gece" aria-hidden="true"><span class="eb-ay">🌙</span><i></i><i></i><i></i><i></i><i></i>' +
    '<img class="eb-baykus" src="assets/images/genel-kultur/harita-ortak/bilge-yaya.webp" width="128" height="128" alt="" decoding="async">' +
    '<span class="eb-uyku">✨</span></div><h2 id="eb-kilit-baslik">Bugünlük bu kadar!</h2><p id="eb-kilit-metin" class="eb-kilit-metin"></p>' +
    '<p class="eb-kilit-not">Ebeveynin süre eklerse oyun kendiliğinden açılır.</p>' +
    '<div class="eb-kilit-dugmeler"><button type="button" class="secondary" id="eb-kilit-oyuncu"><span aria-hidden="true">👥</span> Oyuncu değiştir</button>' +
    '<button type="button" class="primary" id="eb-kilit-bak"><span aria-hidden="true">🔄</span> Yeniden bak</button></div>';
  document.body.append(kilit);
  kilit.addEventListener('cancel', e => e.preventDefault());
  // A chip by the player's name in the last ten minutes, and a short note.
  const rozet = document.createElement('span');
  rozet.className = 'eb-rozet';
  rozet.hidden = true;
  rozet.setAttribute('role', 'timer');
  document.querySelector('.head-right')?.prepend(rozet);
  const not = document.createElement('div');
  not.className = 'eb-not';
  not.setAttribute('role', 'status');
  not.hidden = true;
  document.body.append(not);
  let notTimer;
  function goster(text) {
    not.textContent = text;
    not.hidden = false;
    not.classList.remove('gel');
    void not.offsetWidth;
    not.classList.add('gel');
    clearTimeout(notTimer);
    notTimer = setTimeout(() => { not.hidden = true; }, 6000);
  }

  const uyarilan = new Set();
  function kilitle(p, durdu) {
    $('eb-kilit-metin').textContent = durdu
      ? p.name + ', ebeveynin bugünlük oyunu bitirdi. Yarın yine bekleriz! 👋'
      : p.name + ', bugünkü oyun süren doldu. Bugün ' + sureYazi(bugunSaniye(p.id)) + ' oynadın. Yarın yine bekleriz! 👋';
    $('eb-kilit-oyuncu').hidden = profiles.length < 2;
    if (kilit.open) return;
    kaydet();
    // The game in progress ends, as when the player is changed.
    try { if ($('game')?.open && typeof leaveGame === 'function') leaveGame(); } catch {}
    for (const d of document.querySelectorAll('dialog[open]')) if (d !== kilit) d.close();
    window.speechSynthesis?.cancel();
    try { if (typeof elifVoice !== 'undefined') elifVoice.stop?.(); } catch {}
    kilit.showModal();
    try { playCue('oops'); } catch {}
    planla(15000);
  }
  function kilitAc() {
    if (!kilit.open) return;
    kilit.close();
    try { playCue('start'); } catch {}
    planla();
  }
  function denetle() {
    const p = activeProfile;
    if (!p) { rozet.hidden = true; kilitAc(); return; }
    const izin = hak(p), kalan = izin - bugunSaniye(p.id);
    rozet.hidden = !(Number.isFinite(izin) && kalan > 0 && kalan <= 600);
    if (!rozet.hidden) rozet.textContent = '⏳ ' + Math.max(1, Math.ceil(kalan / 60)) + ' dk';
    if (Number.isFinite(izin) && kalan > 0) {
      for (const dk of [5, 1]) {
        const key = p.id + ':' + bugun() + ':' + dk;
        if (kalan <= dk * 60 && izin > dk * 60 && !uyarilan.has(key)) {
          uyarilan.add(key);
          if (kalan > (dk - 1) * 60 + 30) goster('⏳ ' + p.name + ', bugünkü oyun süren ' + dk + ' dakika sonra bitiyor.');
        }
      }
    }
    // Choosing another player is not interrupted: the lock comes back if the chooser is closed.
    const ek = kontrolOf(p)?.ek;
    if (kalan <= 0) { if (!$('profiles')?.open) kilitle(p, !!(ek?.dur && ek.gun === bugun())); }
    else kilitAc();
  }
  $('eb-kilit-oyuncu').onclick = () => {
    kilit.close();
    openProfiles();
  };
  $('eb-kilit-bak').onclick = async () => {
    const button = $('eb-kilit-bak');
    button.disabled = true;
    await getir(activeProfile, true);
    button.disabled = false;
    if (kilit.open) goster('Henüz süre eklenmedi.');
  };
  $('profiles')?.addEventListener('close', () => setTimeout(denetle, 0));

  /* ---------- Reading what the parents set ---------- */
  async function getir(p, sureyle) {
    if (!p?.kod) return;
    try {
      const f = await bulut.oku('kontrol/' + p.kod);
      durum.kontrol[p.kod] = { ...(f ? coz(f) : { ebeveyn: 0 }), alindi: Date.now() };
      sakla();
    } catch { return; }   // offline, or the cloud is off: the last one read holds
    if (sureyle && p === activeProfile) await birlestir(p).catch(() => {});
    sifirlamalar();
    denetle();
  }
  let planTimer = null, okuma = 0;
  // The active player's kontrol is read again every minute (every 15 seconds under the lock, every 3 minutes while the
  // player has no parent or it could not be read); the other devices' time every fifth time.
  function planla(ms) {
    clearTimeout(planTimer);
    const k = kontrolOf(activeProfile);
    planTimer = setTimeout(async () => {
      if (activeProfile && document.visibilityState === 'visible') await getir(activeProfile, ++okuma % 5 === 0);
      planla();
    }, ms ?? (kilit.open ? 15000 : k?.ebeveyn ? 60000 : 180000));
  }

  /* ---------- Resets ---------- */
  let tazelendi = false;
  function sifirla(b, p) {
    const id = p.id;
    try {
      if (window.soruAdalari?.[b]) window.soruAdalari[b].reset(id);
      else if (b === 'elif' && window.resetElifBa) window.resetElifBa(id);
      else if (b === 'genel' && window.genelKultur) window.genelKultur.reset(id);
    } catch {}
    if (b === 'carpim') sessionProgress.delete(id);
    for (const k of BOLUMLER[b].kayit) { try { localStorage.removeItem(k + id); } catch {} }
    if (activeProfile?.id === id) {
      // Çarpım Koyu keeps the active player's progress in memory: the player is chosen again, from the empty record.
      if (b === 'carpim') choosePlayer(activeProfile);
      else { try { kesifHaritasi.yenile(); } catch {} }
      goster('🔄 Ebeveynin ' + BOLUMLER[b].ad + ' ilerlemesini sıfırladı.');
    }
  }
  function sifirlamalar() {
    if (!tazelendi) return;
    const acik = !!document.querySelector('dialog[open]');
    for (const p of profiles) {
      const k = kontrolOf(p);
      if (!k?.sifirla?.length || (p === activeProfile && acik)) continue;
      const yapilan = read(sifirKey(p.id));
      const list = Array.isArray(yapilan) ? yapilan.filter(n => typeof n === 'string') : [];
      const yeni = k.sifirla.filter(s => !list.includes(s.n));
      if (!yeni.length) continue;
      for (const s of yeni) { sifirla(s.b, p); list.push(s.n); }
      write(sifirKey(p.id), list.slice(-50));
    }
  }

  /* ---------- Running ---------- */
  function tik() {
    if (document.hidden) return;
    const simdi = Date.now(), dt = Math.min(simdi - sonTik, 15000) / 1000;
    sonTik = simdi;
    const p = activeProfile;
    if (p?.id !== bekleyenId && p) { kaydet(); bekleyen = 0; bekleyenId = p.id; }
    if (p && document.visibilityState === 'visible' && !kilit.open && simdi - sonDokunma < BOSTA) bekleyen += dt;
    if (bekleyen >= 60) kaydet();
    sifirlamalar();
    denetle();
  }
  setInterval(tik, 5000);
  document.addEventListener('visibilitychange', () => {
    sonTik = Date.now();
    if (document.visibilityState === 'hidden') { kaydet(); return; }
    if (activeProfile) getir(activeProfile, true);
  });
  addEventListener('pagehide', kaydet);
  document.addEventListener('oyuncusecildi', () => {
    if (bekleyenId !== activeProfile.id) { kaydet(); bekleyen = 0; bekleyenId = activeProfile.id; }
    sonDokunma = Date.now();
    denetle();
    getir(activeProfile, true);
    planla();
  });
  // Once the players are up to date from the cloud: every player's kontrol, then their resets.
  document.addEventListener('bulut-tazelendi', async () => {
    for (const p of profiles.slice()) if (p !== activeProfile) await getir(p, false);
    tazelendi = true;
    sifirlamalar();
    denetle();
  }, { once: true });

  /* ---------- Settings → Oyuncu ---------- */
  function ayarlar(p) {
    const box = $('ebeveyn-durum');
    if (!box || !p) return;
    const k = kontrolOf(p), izin = hak(p), oynadi = bugunSaniye(p.id);
    if (!k?.ebeveyn) {
      box.textContent = 'Henüz bir ebeveyne bağlı değil. Ebeveyn, Ebeveyn Paneli’nde bu oyuncunun kodunu yazarak oyuncuyu kendi hesabına ekler; günlük oyun süresini ve ilerlemeyi oradan izler.' +
        (oynadi >= 60 ? ' Bugün ' + sureYazi(oynadi) + ' oynandı.' : '');
      return;
    }
    const adlar = k.adlar.length ? k.adlar.join(', ') : 'Bir ebeveyn';
    box.textContent = adlar + ' bu oyuncunun ebeveyni. ' +
      (k.ek?.dur && k.ek.gun === bugun() ? 'Bugünlük oyun bitirildi.' : Number.isFinite(izin) ? 'Bugün oynama süresi: ' + sureYazi(izin) + '.'
        : k.sinir ? 'Bugün sınırsız (ebeveyn izin verdi).' : 'Günlük süre sınırı yok.') +
      ' Bugün ' + (oynadi >= 60 ? sureYazi(oynadi) : '1 dakikadan az') + ' oynandı.';
  }
  // A player of this device is locked for today: no new player may be added on it (that would be a way around the lock).
  const yeniOyuncuEngeli = () => profiles.some(p => hak(p) - bugunSaniye(p.id) <= 0);

  return { ayarlar, yeniOyuncuEngeli, bolumler: BOLUMLER, sureYazi, denetle };
})();
