// Ebeveyn Paneli (ebeveyn/index.html): a parent signs in with Google or e-mail and password (Firebase Authentication),
// adds their children and sees and manages only them.
//
// - A child is linked by their player code (Ayarlar → Oyuncu in the game, whose 🔐 Ebeveyn Paneli button opens this page
//   with #ekle=<code>): the first parent creates kontrol/{code} with themselves in `ebeveynler`. A second parent joins
//   with an invite code (davetler/{6 letters}, good for a day) made here by a parent of the child. The Firestore rules
//   (README) let only the child's parents write kontrol/{code} and list their own children.
// - Süre: the child's play time comes from the player's cloud copy (oyuncular/{code}, key carpim-adasi-sure-<id>, counted
//   by core/js/ebeveyn.js in the game); the daily limit (sinir, minutes) and today's change (ek) are written to kontrol.
// - İlerleme: the player's keys in the cloud copy, summed up island by island (the question banks load when needed).
// - Sıfırlama: a reset is a command in kontrol.sifirla; the child's devices apply it and note it in
//   carpim-adasi-sifirlanan-<id>, so the page shows it waiting or done.
// It speaks to Firebase's REST endpoints with fetch, like the game, without the Firebase SDK.
(() => {
  const $ = id => document.getElementById(id);
  const KEY = bulutAyar.apiKey;
  const DOCS = 'https://firestore.googleapis.com/v1/projects/' + bulutAyar.projectId + '/databases/(default)/documents';
  const OTURUM = 'bilgi-adasi-ebeveyn-oturum';
  const sureKey = id => 'carpim-adasi-sure-' + id;
  const sifirKey = id => 'carpim-adasi-sifirlanan-' + id;
  const KOD_HARF = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const normalize = text => String(text || '').toLocaleUpperCase('tr-TR').replace(/İ/g, 'I').replace(/[^A-Z0-9]/g, '');
  const kodYazi = kod => kod.length === 8 ? kod.slice(0, 4) + '-' + kod.slice(4) : kod;
  const parse = text => { try { return JSON.parse(text); } catch { return null; } };
  const num = n => Number.isFinite(Number(n)) ? Number(n) : 0;
  const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
  // Children play on this browser too: no sign-in by itself, and the session is not kept unless asked for.
  const OYUN_VAR = (parse(localStorage.getItem('carpim-adasi-profiller')) || []).length > 0;

  /* ---------- Small helpers ---------- */
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el[k] = v;
      else if (k === 'style') el.style.cssText = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(3)) if (kid !== null && kid !== undefined && kid !== false) el.append(kid instanceof Node ? kid : String(kid));
    return el;
  }
  const gunOf = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const bugun = () => gunOf(new Date());
  function sureYazi(saniye, kisa) {
    const dk = Math.max(0, Math.round(saniye / 60));
    if (dk < 1) return saniye > 0 ? '1 dk’dan az' : '0 dk';
    const sa = Math.floor(dk / 60), kalan = dk % 60;
    return (sa ? sa + (kisa ? ' sa' : ' saat') : '') + (sa && kalan ? ' ' : '') + (kalan ? kalan + ' dk' : '');
  }
  const dkYazi = dk => sureYazi(dk * 60);
  function once(ms) {
    const m = Math.round((Date.now() - ms) / 60000);
    return m < 1 ? 'az önce' : m < 60 ? m + ' dk önce' : m < 1440 ? Math.round(m / 60) + ' saat önce' : Math.round(m / 1440) + ' gün önce';
  }
  const tarihYazi = ms => new Date(ms).toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  let bildirimTimer;
  function bildir(text, tur) {
    const box = $('bildirim');
    box.textContent = text;
    box.className = 'bildirim' + (tur ? ' ' + tur : '');
    box.hidden = false;
    clearTimeout(bildirimTimer);
    bildirimTimer = setTimeout(() => { box.hidden = true; }, 3500);
  }
  // A question asked once more; resolves true for yes.
  function onayla({ baslik, metin, evet, tehlike = true }) {
    const d = $('onay');
    $('onay-baslik').textContent = baslik;
    $('onay-metin').textContent = metin;
    $('onay-evet').textContent = evet;
    $('onay-evet').className = 'dugme ' + (tehlike ? 'tehlike' : 'ana');
    d.showModal();
    return new Promise(resolve => {
      const bitir = sonuc => { d.close(); resolve(sonuc); };
      $('onay-evet').onclick = () => bitir(true);
      $('onay-hayir').onclick = () => bitir(false);
      d.oncancel = () => resolve(false);
    });
  }
  for (const d of document.querySelectorAll('dialog')) {
    for (const b of d.querySelectorAll('[data-kapat]')) b.onclick = () => d.close();
    // a tap on the dim background closes it
    d.addEventListener('click', e => { if (e.target === d && d.id !== 'onay') d.close(); });
  }

  /* ---------- Back to the game ---------- */
  // The panel is a page of the app: ‹ Oyun goes back to the page it was opened from (core/js/ebeveyn.js keeps it), and the
  // game does not send a parent's phone straight back here for the rest of the visit.
  function oyunaDon() {
    try { sessionStorage.setItem('bilgi-adasi-oyuna', '1'); } catch {}
    let donus = '';
    try { donus = sessionStorage.getItem('bilgi-adasi-ebeveyn-donus') || ''; } catch {}
    location.href = donus && new URL(donus).origin === location.origin ? donus : new URL('./', document.baseURI).href;
  }
  for (const id of ['oyuna', 'menu-oyun', 'giris-oyun']) $(id).onclick = oyunaDon;

  /* ---------- Signing in ---------- */
  let oturum = parse(localStorage.getItem(OTURUM)) || parse(sessionStorage.getItem(OTURUM));
  let hatirla = oturum ? !!localStorage.getItem(OTURUM) : !OYUN_VAR;
  function sakla() {
    const text = JSON.stringify(oturum);
    try {
      if (hatirla) { localStorage.setItem(OTURUM, text); sessionStorage.removeItem(OTURUM); }
      else { sessionStorage.setItem(OTURUM, text); localStorage.removeItem(OTURUM); }
    } catch {}
  }
  const HATALAR = {
    INVALID_LOGIN_CREDENTIALS: 'E-posta ya da şifre yanlış.', INVALID_PASSWORD: 'E-posta ya da şifre yanlış.',
    EMAIL_NOT_FOUND: 'Bu e-postayla bir hesap yok. “Hesap oluştur” ile yeni hesap açabilirsiniz.', INVALID_EMAIL: 'E-posta adresi geçersiz.',
    EMAIL_EXISTS: 'Bu e-postayla zaten bir hesap var. “Giriş yap” ile girin.', WEAK_PASSWORD: 'Şifre en az 6 karakter olmalı.',
    MISSING_PASSWORD: 'Şifreyi yazın.', MISSING_EMAIL: 'E-postayı yazın.',
    USER_DISABLED: 'Bu hesap kapatılmış.', OPERATION_NOT_ALLOWED: 'Bu giriş yolu şu an açık değil.',
    INVALID_IDP_RESPONSE: 'Google girişi doğrulanamadı, yeniden deneyin.',
    TOO_MANY_ATTEMPTS_TRY_LATER: 'Çok fazla deneme yapıldı, biraz sonra yeniden deneyin.',
    ADMIN_ONLY_OPERATION: 'Yeni hesap açma şu an kapalı.'
  };
  async function hesap(method, body) {
    const reply = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:' + method + '?key=' + KEY, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await reply.json().catch(() => ({}));
    if (!reply.ok) {
      const code = String(data.error?.message || reply.status).split(' ')[0];
      throw new Error(HATALAR[code] || 'İşlem yapılamadı (' + code + ').');
    }
    return data;
  }
  function oturumAc(data, ad) {
    const isim = String(ad || data.displayName || data.fullName || data.firstName || (data.email || '').split('@')[0] || 'Ebeveyn').trim().slice(0, 40);
    oturum = { uid: data.localId, eposta: data.email || '', ad: isim, idToken: data.idToken, refreshToken: data.refreshToken,
      bitis: Date.now() + Number(data.expiresIn || 3600) * 1000 };
    sakla();
  }
  async function token() {
    if (oturum.bitis > Date.now() + 60000) return oturum.idToken;
    const reply = await fetch('https://securetoken.googleapis.com/v1/token?key=' + KEY, {
      method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(oturum.refreshToken) });
    if (!reply.ok) { cikis(); throw new Error('Oturumun süresi doldu, yeniden giriş yapın.'); }
    const data = await reply.json();
    Object.assign(oturum, { idToken: data.id_token, refreshToken: data.refresh_token, bitis: Date.now() + Number(data.expires_in) * 1000 });
    sakla();
    return oturum.idToken;
  }
  function cikis() {
    oturum = null;
    try { localStorage.removeItem(OTURUM); sessionStorage.removeItem(OTURUM); } catch {}
    try { google.accounts.id.disableAutoSelect(); } catch {}
    location.replace(location.pathname);
  }

  let kayitModu = false;
  function sekme(kayit) {
    kayitModu = kayit;
    $('sekme-gir').setAttribute('aria-selected', String(!kayit));
    $('sekme-kayit').setAttribute('aria-selected', String(kayit));
    $('ad-alan').hidden = !kayit;
    $('giris-dugme').textContent = kayit ? 'Hesap oluştur' : 'Giriş yap';
    $('sifre-unuttum').hidden = kayit;
    $('giris-sifre').autocomplete = kayit ? 'new-password' : 'current-password';
    $('giris-not').textContent = '';
  }
  function girisGoster() {
    sayfa('giris');
    $('hatirla').checked = hatirla;
    $('hatirla-not').hidden = !OYUN_VAR;
    $('hatirla').onchange = () => { hatirla = $('hatirla').checked; $('hatirla-not').hidden = !OYUN_VAR || !hatirla; };
    $('hatirla-not').hidden = !OYUN_VAR || !hatirla;
    $('sekme-gir').onclick = () => sekme(false);
    $('sekme-kayit').onclick = () => sekme(true);
    const hata = error => { $('giris-not').textContent = '✗ ' + (navigator.onLine === false ? 'İnternet bağlantısı yok.' : error.message); };
    $('giris-form').onsubmit = async e => {
      e.preventDefault();
      const eposta = $('giris-eposta').value.trim(), sifre = $('giris-sifre').value, ad = $('giris-ad').value.trim();
      if (kayitModu && !ad) { $('giris-not').textContent = '✗ Adınızı yazın: çocuğunuzun ekranında ebeveyn olarak bu ad görünür.'; $('giris-ad').focus(); return; }
      if (!eposta || !sifre) { $('giris-not').textContent = '✗ E-posta ve şifreyi yazın.'; return; }
      const button = $('giris-dugme');
      button.disabled = true;
      $('giris-not').textContent = '';
      try {
        if (kayitModu) {
          const data = await hesap('signUp', { email: eposta, password: sifre, returnSecureToken: true });
          try { await hesap('update', { idToken: data.idToken, displayName: ad, returnSecureToken: false }); } catch {}
          oturumAc(data, ad);
        } else oturumAc(await hesap('signInWithPassword', { email: eposta, password: sifre, returnSecureToken: true }));
        basla();
      } catch (error) { hata(error); }
      button.disabled = false;
    };
    $('sifre-unuttum').onclick = async () => {
      const eposta = $('giris-eposta').value.trim();
      if (!eposta) { $('giris-not').textContent = 'Önce e-posta adresinizi yazın, sonra “Şifremi unuttum”a dokunun.'; $('giris-eposta').focus(); return; }
      try {
        await hesap('sendOobCode', { requestType: 'PASSWORD_RESET', email: eposta });
        $('giris-not').textContent = '✓ Şifre yenileme bağlantısı ' + eposta + ' adresine gönderildi (gelmezse istenmeyen e-postalara bakın).';
      } catch (error) { hata(error); }
    };
    googleSun(hata);
  }
  function googleYukle() {
    if (window.google?.accounts?.id) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }
  async function googleSun(hata) {
    if (!bulutAyar.googleClientId || /^(localhost|127\.)/.test(location.hostname)) return;
    try { await googleYukle(); } catch { return; }
    google.accounts.id.initialize({
      client_id: bulutAyar.googleClientId, auto_select: !OYUN_VAR, cancel_on_tap_outside: false, use_fedcm_for_prompt: true,
      callback: async reply => {
        $('giris-not').textContent = 'Google ile giriliyor…';
        try {
          const data = await hesap('signInWithIdp', { postBody: 'id_token=' + encodeURIComponent(reply.credential) + '&providerId=google.com',
            requestUri: location.origin, returnIdpCredential: true, returnSecureToken: true });
          if (!data.idToken) throw new Error('Bu Google hesabıyla girilemedi.');
          hatirla = $('hatirla').checked;
          oturumAc(data);
          $('giris-not').textContent = '';
          basla();
        } catch (error) { hata(error); }
      }
    });
    google.accounts.id.renderButton($('google'), { theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', locale: 'tr',
      width: Math.min(340, $('giris-form').clientWidth || 300) });
    $('google-kutu').hidden = false;
    // On a device where children play, Google does not sign in by itself.
    if (!OYUN_VAR) google.accounts.id.prompt();
  }

  /* ---------- Firestore ---------- */
  const enc = v => v === null || v === undefined ? { nullValue: null } : v instanceof Date ? { timestampValue: v.toISOString() }
    : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v })
    : typeof v === 'string' ? { stringValue: v } : Array.isArray(v) ? { arrayValue: { values: v.map(enc) } }
    : { mapValue: { fields: alanlarOf(v) } };
  const alanlarOf = o => Object.fromEntries(Object.entries(o).map(([k, x]) => [k, enc(x)]));
  const dec = v => !v || typeof v !== 'object' ? null
    : 'stringValue' in v ? v.stringValue : 'integerValue' in v ? Number(v.integerValue) : 'doubleValue' in v ? v.doubleValue
    : 'booleanValue' in v ? v.booleanValue : 'timestampValue' in v ? Date.parse(v.timestampValue) : 'nullValue' in v ? null
    : 'mapValue' in v ? decAll(v.mapValue.fields) : 'arrayValue' in v ? (v.arrayValue.values || []).map(dec) : null;
  const decAll = f => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, dec(v)]));
  // A field name in a field path: always quoted (a uid may start with a digit, a key has hyphens).
  const alan = name => '`' + String(name).replace(/\\/g, '\\\\').replace(/`/g, '\\`') + '`';
  class BulutHatasi extends Error {}
  async function istek(method, path, { body, params = [] } = {}) {
    if (navigator.onLine === false) throw new BulutHatasi('İnternet bağlantısı yok.');
    const q = params.length ? '?' + params.map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&') : '';
    const reply = await fetch(DOCS + path + q, { method,
      headers: { Authorization: 'Bearer ' + await token(), ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body ? JSON.stringify(body) : undefined });
    if (reply.status === 404 && method === 'GET') return null;
    if (!reply.ok) {
      const data = await reply.json().catch(() => ({}));
      const error = new BulutHatasi(reply.status === 403 ? 'Bulut buna izin vermedi.' : data.error?.status === 'FAILED_PRECONDITION'
        ? 'Bu sırada başka bir değişiklik oldu; yeniden deneyin.' : 'Bulutla konuşulamadı (' + reply.status + ').');
      error.status = reply.status;
      error.durum = data.error?.status;
      throw error;
    }
    return reply.status === 204 ? {} : reply.json().catch(() => ({}));
  }
  async function oku(path, mask) {
    const d = await istek('GET', '/' + path, { params: (mask || []).map(m => ['mask.fieldPaths', m]) });
    return d && { veri: decAll(d.fields), zaman: d.updateTime };
  }
  // The rules check what changes (a parent joining adds exactly themselves), so no precondition but existence is needed.
  const yaz = (path, veri, { mask, varMi } = {}) => istek('PATCH', '/' + path, { body: { fields: alanlarOf(veri) }, params: [
    ...(mask || []).map(m => ['updateMask.fieldPaths', m]),
    ...(varMi === undefined ? [] : [['currentDocument.exists', String(varMi)]])] });
  const sil = path => istek('DELETE', '/' + path);
  async function benimKontroller() {
    const reply = await istek('POST', ':runQuery', { body: { structuredQuery: { from: [{ collectionId: 'kontrol' }],
      where: { fieldFilter: { field: { fieldPath: 'ebeveynler' }, op: 'ARRAY_CONTAINS', value: { stringValue: oturum.uid } } } } } });
    return (Array.isArray(reply) ? reply : []).filter(r => r.document).map(r => ({ kod: r.document.name.split('/').pop(), veri: decAll(r.document.fields), zaman: r.document.updateTime }));
  }

  /* ---------- The children ---------- */
  // kod → { kod, k: kontrol, kZaman, profil, degisti, silindi, yok, sure, sifirlanan, kayitlar (the whole copy, for İlerleme), tamZaman }
  const cocuklar = new Map();
  function kontrolCoz(d) {
    const ek = d.ek && typeof d.ek === 'object' && typeof d.ek.gun === 'string'
      ? { gun: d.ek.gun, dk: Math.round(num(d.ek.dk)), tum: d.ek.tum === true, dur: d.ek.dur === true } : null;
    return {
      ebeveynler: (Array.isArray(d.ebeveynler) ? d.ebeveynler : []).filter(u => typeof u === 'string'),
      adlar: d.adlar && typeof d.adlar === 'object' ? d.adlar : {},
      sinir: Math.max(0, Math.round(num(d.sinir))), ek,
      sifirla: (Array.isArray(d.sifirla) ? d.sifirla : []).filter(s => s && typeof s.n === 'string' && typeof s.b === 'string')
    };
  }
  function oyuncuCoz(c, veri, tam) {
    if (veri.silindi) { c.silindi = true; return; }
    const profil = parse(veri.profil);
    if (profil && profil.id) c.profil = profil;
    c.degisti = num(veri.degisti) || c.degisti || 0;
    const kayitlar = veri.kayitlar && typeof veri.kayitlar === 'object' ? veri.kayitlar : {};
    if (c.profil) {
      if (sureKey(c.profil.id) in kayitlar || tam) c.sure = parse(kayitlar[sureKey(c.profil.id)]) || {};
      if (sifirKey(c.profil.id) in kayitlar || tam) c.sifirlanan = parse(kayitlar[sifirKey(c.profil.id)]) || [];
    }
    if (tam) { c.kayitlar = kayitlar; c.tamZaman = Date.now(); }
  }
  // The player's copy: only what the lists need, or all of it (tam) for İlerleme.
  async function oyuncuGetir(c, tam) {
    const ozel = id => ['kayitlar.' + alan(sureKey(id)), 'kayitlar.' + alan(sifirKey(id))];
    const d = await oku('oyuncular/' + c.kod, tam ? null : ['profil', 'degisti', 'silindi', ...(c.profil ? ozel(c.profil.id) : [])]);
    if (!d) { c.yok = true; return; }
    c.yok = false;
    const vardi = !!c.profil;
    oyuncuCoz(c, d.veri, tam);
    if (!tam && !vardi && c.profil) {
      const ek = await oku('oyuncular/' + c.kod, ozel(c.profil.id));
      if (ek) oyuncuCoz(c, ek.veri, false);
    }
  }
  let yukleniyor = null;
  async function hepsiniGetir() {
    if (yukleniyor) return yukleniyor;
    yukleniyor = (async () => {
      const list = await benimKontroller();
      const kodlar = new Set(list.map(x => x.kod));
      for (const kod of [...cocuklar.keys()]) if (!kodlar.has(kod)) cocuklar.delete(kod);
      for (const x of list) {
        const c = cocuklar.get(x.kod) || { kod: x.kod };
        c.k = kontrolCoz(x.veri);
        c.kZaman = x.zaman;
        cocuklar.set(x.kod, c);
      }
      await Promise.all([...cocuklar.values()].map(c => oyuncuGetir(c, false).catch(() => {})));
    })();
    try { await yukleniyor; } finally { yukleniyor = null; }
  }
  const ad = c => c.profil?.name || 'Oyuncu ' + kodYazi(c.kod);
  const gunToplam = (sure, gun) => Object.values(sure?.[gun] || {}).reduce((s, n) => s + num(n), 0);
  const bugunSaniye = c => gunToplam(c.sure, bugun());
  const oynuyor = c => c.degisti && Date.now() - c.degisti < 150000;
  const ekBugun = c => c.k?.ek && c.k.ek.gun === bugun() ? c.k.ek : null;
  // Seconds the child may play today; Infinity: no limit. As in core/js/ebeveyn.js.
  function hak(c) {
    const ek = ekBugun(c);
    if (ek?.dur) return 0;
    if (ek?.tum || !c.k?.sinir) return Infinity;
    return Math.max(0, c.k.sinir + (ek?.dk || 0)) * 60;
  }

  /* ---------- Changes to kontrol ---------- */
  async function taze(c) {
    const d = await oku('kontrol/' + c.kod);
    if (!d) throw new BulutHatasi('Bu çocuğun bağlantısı kaldırılmış.');
    c.k = kontrolCoz(d.veri);
    c.kZaman = d.zaman;
    return c.k;
  }
  async function degistir(c, veri, mask) {
    await yaz('kontrol/' + c.kod, { ...veri, degisti: new Date() }, { mask: [...mask, 'degisti'], varMi: true });
    Object.assign(c.k, veri);
  }
  async function sinirKoy(c, dk) {
    await degistir(c, { sinir: dk }, ['sinir']);
  }
  // Today's change: more minutes (counted from what is played or allowed, whichever is more), no limit today ('tum'),
  // no more today ('dur'), or back to the plain limit ('geri').
  async function sureDegistir(c, ne) {
    const k = await taze(c);
    const gun = bugun();
    let ek = k.ek && k.ek.gun === gun ? { ...k.ek } : { gun, dk: 0, tum: false, dur: false };
    if (ne === 'tum') ek = { ...ek, tum: true, dur: false };
    else if (ne === 'dur') ek = { ...ek, tum: false, dur: true };
    else if (ne === 'geri') ek = null;
    else {
      const oynanan = Math.ceil(bugunSaniye(c) / 60), izin = ek.dur ? oynanan : k.sinir + ek.dk;
      ek = { gun, dk: Math.max(izin, oynanan) - k.sinir + ne, tum: false, dur: false };
    }
    await degistir(c, { ek }, ['ek']);
  }
  async function sifirlaGonder(c, b) {
    const k = await taze(c);
    const yeni = { n: 'r' + Date.now().toString(36) + Array.from(crypto.getRandomValues(new Uint8Array(3)), n => KOD_HARF[n % 31]).join(''), b, z: Date.now() };
    const list = [...k.sifirla, yeni].slice(-20).map(s => ({ n: s.n, b: s.b, z: new Date(num(s.z) || Date.now()) }));
    await degistir(c, { sifirla: list }, ['sifirla']);
    c.k.sifirla = list.map(s => ({ ...s, z: s.z.getTime() }));
  }

  /* ---------- Views ---------- */
  let acik = null;   // the child shown, by code
  let sekmeAdi = 'sure';
  function sayfa(ad) {
    for (const id of ['giris', 'ana', 'cocuk']) $(id).hidden = id !== ad;
    $('hesap').hidden = ad === 'giris';
    window.scrollTo(0, 0);
  }
  // A ring: how much of the day's time is used.
  function halka(oran, boyut, renk) {
    const r = 42, cevre = 2 * Math.PI * r;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('class', 'halka ' + (renk || ''));
    svg.setAttribute('width', boyut);
    svg.setAttribute('height', boyut);
    svg.setAttribute('aria-hidden', 'true');
    // nothing played yet: no arc at all (a round line cap would leave a dot)
    svg.innerHTML = '<circle cx="50" cy="50" r="' + r + '" class="halka-zemin"/>' + (oran > 0 ? '<circle cx="50" cy="50" r="' + r + '" class="halka-dolu" ' +
      'stroke-dasharray="' + (cevre * Math.min(1, oran)).toFixed(1) + ' ' + cevre.toFixed(1) + '" transform="rotate(-90 50 50)"/>' : '');
    return svg;
  }
  const renkOf = (oynanan, izin) => !Number.isFinite(izin) ? 'serbest' : oynanan >= izin ? 'bitti' : oynanan >= izin * 0.85 ? 'az' : '';
  function durumYazi(c) {
    if (c.silindi) return h('span', { class: 'durum silik', text: 'Oyuncu silinmiş' });
    if (c.yok) return h('span', { class: 'durum silik', text: 'Henüz buluta kaydedilmedi' });
    if (oynuyor(c)) return h('span', { class: 'durum canli', text: 'Şu an oynuyor' });
    return h('span', { class: 'durum', text: c.degisti ? 'Son oynama ' + once(c.degisti) : 'Henüz oynamadı' });
  }
  // One line about today: "35 dk oynadı · 25 dk kaldı".
  function bugunYazi(c) {
    const oynanan = bugunSaniye(c), izin = hak(c), ek = ekBugun(c);
    if (ek?.dur) return 'Bugünlük bitirildi · ' + sureYazi(oynanan) + ' oynadı';
    if (!Number.isFinite(izin)) return 'Bugün ' + sureYazi(oynanan) + ' oynadı · ' + (ek?.tum ? 'bugün serbest' : 'sınır yok');
    const kalan = izin - oynanan;
    return sureYazi(oynanan) + ' / ' + sureYazi(izin, true) + ' · ' + (kalan > 0 ? sureYazi(kalan) + ' kaldı' : 'süre doldu');
  }

  function anaCiz() {
    $('selam-baslik').textContent = 'Merhaba ' + (oturum.ad || '').split(' ')[0] + ' 👋';
    const list = [...cocuklar.values()].sort((a, b) => ad(a).localeCompare(ad(b), 'tr'));
    $('selam-alt').textContent = list.length ? 'Çocuklarınızın bugünkü durumu' : 'Başlamak için çocuğunuzu ekleyin';
    const kartlar = list.map(c => {
      const oynanan = bugunSaniye(c), izin = hak(c);
      const ac = () => cocukAc(c.kod);
      const kart = h('article', { class: 'kart cocuk-kart', tabindex: '0', role: 'button', 'aria-label': ad(c) + ' · ayrıntılar', onclick: ac,
        onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ac(); } } },
        h('div', { class: 'kart-ust' },
          h('span', { class: 'yuz', 'aria-hidden': 'true', text: c.profil?.icon || '🙂' }),
          h('div', { class: 'kart-ad' }, h('h2', { text: ad(c) }), h('p', {}, (c.profil?.grade || '') + (c.profil?.grade ? ' · ' : ''), durumYazi(c))),
          h('span', { class: 'ok', 'aria-hidden': 'true', text: '›' })),
        h('div', { class: 'kart-bugun' },
          h('div', { class: 'halka-kutu' }, halka(Number.isFinite(izin) ? (izin ? oynanan / izin : 1) : 0, 58, renkOf(oynanan, izin)),
            h('b', { text: Math.round(oynanan / 60) }), h('small', { text: 'dk' })),
          h('div', {}, h('b', { text: 'Bugün' }), h('p', { text: bugunYazi(c) }))));
      // Quick: more time when the limit is close or reached.
      if (Number.isFinite(izin) && izin - oynanan <= 600) {
        const hizli = h('div', { class: 'hizli' });
        for (const [dk, yazi] of [[30, '+30 dk'], [60, '+1 saat']]) {
          hizli.append(h('button', { type: 'button', class: 'cip', text: yazi, onclick: e => { e.stopPropagation(); sureIslem(c, dk, e.currentTarget); } }));
        }
        kart.append(hizli);
      }
      return kart;
    });
    kartlar.push(h('button', { type: 'button', class: 'kart ekle-kart', onclick: () => ekleAc('') },
      h('span', { class: 'arti', 'aria-hidden': 'true', text: '＋' }), h('b', { text: 'Çocuk ekle' }),
      h('small', { text: 'Oyuncu koduyla ya da diğer ebeveynin davet koduyla' })));
    if (!list.length) {
      kartlar.unshift(h('section', { class: 'kart bos' }, h('span', { class: 'bos-resim', 'aria-hidden': 'true', text: '🧒' }),
        h('h2', { text: 'Henüz çocuk eklemediniz' }),
        h('ol', {}, h('li', {}, 'Çocuğunuzun oynadığı cihazda Bilgi Adası’nı açın.'),
          h('li', {}, 'Çocuğunuzu seçip ', h('b', { text: '⚙ Ayarlar → Oyuncu' }), ' bölümüne girin.'),
          h('li', {}, h('b', { text: '🔐 Ebeveyn Paneli' }), ' düğmesine dokunun ya da oradaki ', h('b', { text: '🔑 Oyuncu kodu' }), '’nu aşağıdaki “Çocuk ekle”ye yazın.'))));
    }
    $('cocuklar').replaceChildren(...kartlar);
  }

  async function sureIslem(c, ne, button) {
    if (button) button.disabled = true;
    try {
      await sureDegistir(c, ne);
      bildir(ne === 'tum' ? '✓ ' + ad(c) + ' bugün sınırsız oynayabilir.' : ne === 'dur' ? '✓ ' + ad(c) + ' için bugünlük oyun bitirildi.'
        : ne === 'geri' ? '✓ Bugünkü değişiklik geri alındı.' : '✓ ' + ad(c) + '’ya ' + dkYazi(ne) + ' eklendi.', 'iyi');
    } catch (error) { bildir('✗ ' + error.message, 'kotu'); }
    if (button) button.disabled = false;
    ciz();
  }
  function ciz() {
    if (!oturum) return;
    if (acik && cocuklar.has(acik)) cocukCiz();
    else anaCiz();
  }

  /* ---------- A child: Süre ---------- */
  function sureCiz(c) {
    const oynanan = bugunSaniye(c), izin = hak(c), ek = ekBugun(c), sinir = c.k.sinir;
    const kalan = izin - oynanan;
    const merkez = h('div', { class: 'halka-merkez' }, h('b', { text: sureYazi(oynanan, true) }),
      h('small', { text: Number.isFinite(izin) ? '/ ' + sureYazi(izin, true) : ek?.tum ? 'bugün serbest' : 'sınır yok' }));
    const hero = h('section', { class: 'kart hero' },
      h('div', { class: 'halka-kutu buyuk' }, halka(Number.isFinite(izin) ? (izin ? oynanan / izin : 1) : 0, 168, renkOf(oynanan, izin)), merkez),
      h('div', { class: 'hero-yazi' },
        h('p', { class: 'ust-yazi', text: 'Bugün' }),
        h('h2', { text: ek?.dur ? 'Bugünlük bitirildi' : !Number.isFinite(izin) ? (ek?.tum ? 'Bugün sınırsız' : 'Süre sınırı yok')
          : kalan > 0 ? sureYazi(kalan) + ' kaldı' : 'Süre doldu' }),
        h('p', { text: oynuyor(c) ? '🟢 Şu an oynuyor.' : c.degisti ? 'Son oynama ' + once(c.degisti) + '.' : 'Henüz oynamadı.' }),
        ek && (ek.tum || ek.dur || ek.dk) ? h('p', { class: 'etiket' }, ek.tum ? '☀️ Bugün sınırsız' : ek.dur ? '⏸️ Bugünlük durduruldu' :
          (ek.dk > 0 ? '＋' + dkYazi(ek.dk) + ' ek süre' : 'Ek süre verildi')) : null));
    const blok = [hero];

    // Quick changes for today
    const bugunKart = h('section', { class: 'kart' }, h('h3', { text: 'Bugün için' }));
    if (sinir || ek?.dur) {
      const ekle = h('div', { class: 'secenekler' });
      for (const [dk, yazi] of [[30, '+30 dk'], [60, '+1 saat'], [120, '+2 saat'], [240, '+4 saat']]) {
        if (!sinir) continue;
        ekle.append(h('button', { type: 'button', class: 'secenek', onclick: e => sureIslem(c, dk, e.currentTarget) }, h('b', { text: yazi })));
      }
      if (sinir) ekle.append(h('button', { type: 'button', class: 'secenek gun' + (ek?.tum ? ' secili' : ''), onclick: e => sureIslem(c, 'tum', e.currentTarget) },
        h('b', { text: '☀️ Tüm gün' })));
      if (ekle.children.length) bugunKart.append(h('p', { class: 'ipucu', text: 'Süre ekleyince çocuğun ekranı bir dakika içinde açılır.' }), ekle);
    } else {
      bugunKart.append(h('p', { class: 'ipucu', text: 'Günlük sınır kapalı: ' + ad(c) + ' istediği kadar oynayabilir. Aşağıdan sınır koyabilirsiniz.' }));
    }
    const alt = h('div', { class: 'dugmeler' });
    if (ek?.dur || ek?.tum || ek?.dk) alt.append(h('button', { type: 'button', class: 'dugme', onclick: e => sureIslem(c, 'geri', e.currentTarget) },
      ek?.dur ? '▶ Kilidi aç' : '↩️ Bugünkü değişikliği geri al'));
    if (!ek?.dur) alt.append(h('button', { type: 'button', class: 'dugme tehlike-cizgi', onclick: async e => {
      const button = e.currentTarget;
      if (await onayla({ baslik: 'Bugünlük bitirilsin mi?', metin: ad(c) + ' bu gün oynayamaz; ekranında “Bugünlük bu kadar!” çıkar. İsterseniz sonra süre ekleyebilirsiniz.', evet: '🌙 Bitir' })) sureIslem(c, 'dur', button);
    } }, '🌙 Bugünlük bitir'));
    bugunKart.append(alt);
    blok.push(bugunKart);

    // The daily limit
    const sinirKart = h('section', { class: 'kart' });
    const anahtar = h('input', { type: 'checkbox', role: 'switch', id: 'sinir-acik' });
    anahtar.checked = sinir > 0;
    sinirKart.append(h('label', { class: 'anahtar-satir', for: 'sinir-acik' },
      h('span', {}, h('h3', { text: 'Günlük oyun süresi' }), h('small', { text: sinir ? 'Her gün en çok ' + dkYazi(sinir) + ' oynayabilir.' : 'Kapalı: sınır yok.' })),
      anahtar, h('i', { 'aria-hidden': 'true' })));
    const kaydetSinir = async (dk, el) => {
      if (el) el.disabled = true;
      try { await sinirKoy(c, dk); bildir(dk ? '✓ Günlük süre ' + dkYazi(dk) + ' oldu.' : '✓ Günlük sınır kaldırıldı.', 'iyi'); }
      catch (error) { bildir('✗ ' + error.message, 'kotu'); }
      if (el) el.disabled = false;
      ciz();
    };
    anahtar.onchange = () => kaydetSinir(anahtar.checked ? 60 : 0, anahtar);
    if (sinir) {
      const secim = h('div', { class: 'secenekler sinirlar' });
      for (const [dk, yazi] of [[30, '30 dk'], [45, '45 dk'], [60, '1 saat'], [90, '1,5 saat'], [120, '2 saat'], [180, '3 saat']]) {
        secim.append(h('button', { type: 'button', class: 'secenek' + (dk === sinir ? ' secili' : ''), 'aria-pressed': String(dk === sinir),
          onclick: e => kaydetSinir(dk, e.currentTarget) }, h('b', { text: yazi })));
      }
      const adim = h('div', { class: 'adimci' },
        h('button', { type: 'button', class: 'yuvarlak', 'aria-label': '15 dakika azalt', text: '−', onclick: e => kaydetSinir(Math.max(15, sinir - 15), e.currentTarget) }),
        h('output', { text: dkYazi(sinir) }),
        h('button', { type: 'button', class: 'yuvarlak', 'aria-label': '15 dakika artır', text: '+', onclick: e => kaydetSinir(Math.min(720, sinir + 15), e.currentTarget) }));
      sinirKart.append(secim, adim);
    }
    blok.push(sinirKart);
    blok.push(haftaCiz(c));
    return blok;
  }
  // The last seven days, a bar a day, with the limit as a line.
  function haftaCiz(c) {
    const gunler = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      gunler.push({ d, gun: gunOf(d), s: gunToplam(c.sure, gunOf(d)) });
    }
    const sinir = c.k.sinir * 60;
    // headroom above the tallest bar or the limit, so the value over a bar stays inside the chart
    const tavan = Math.max(sinir, ...gunler.map(g => g.s), 1800) * 1.18;
    const toplam = gunler.reduce((s, g) => s + g.s, 0);
    const oynanan = gunler.filter(g => g.s >= 60).length;
    const alan = h('div', { class: 'grafik-alan' });
    if (sinir) alan.append(h('span', { class: 'cizgi', style: 'bottom:' + (sinir / tavan * 100).toFixed(1) + '%' }, h('small', { text: 'sınır ' + dkYazi(c.k.sinir) })));
    const etiketler = h('div', { class: 'grafik-gunler', 'aria-hidden': 'true' });
    for (const g of gunler) {
      const bugunMu = g.gun === bugun();
      const gunAdi = bugunMu ? 'Bugün' : g.d.toLocaleDateString('tr-TR', { weekday: 'short' });
      alan.append(h('div', { class: 'sutun' + (bugunMu ? ' bugun' : ''), tabindex: '0',
        'aria-label': g.d.toLocaleDateString('tr-TR', { weekday: 'long' }) + ': ' + sureYazi(g.s) },
        h('i', { 'data-ipucu': sureYazi(g.s, true), style: 'height:' + (g.s ? Math.max(2, g.s / tavan * 100) : 0).toFixed(1) + '%' + (sinir && g.s > sinir ? ';--renk:var(--uyari)' : '') })));
      etiketler.append(h('small', { class: bugunMu ? 'bugun' : '', text: gunAdi }));
    }
    const grafik = h('div', { class: 'grafik', role: 'group', 'aria-label': 'Son 7 günün oyun süreleri' }, alan, etiketler);
    return h('section', { class: 'kart' }, h('h3', { text: 'Son 7 gün' }),
      h('p', { class: 'ipucu', text: 'Toplam ' + sureYazi(toplam) + (oynanan ? ' · oynadığı günlerde ortalama ' + sureYazi(toplam / oynanan) : '') }), grafik);
  }

  /* ---------- A child: İlerleme ---------- */
  const yuklenen = new Map();
  const yukle = src => {
    if (!yuklenen.has(src)) yuklenen.set(src, new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;   // in the order asked for: elif-ba/data.js needs okuma.js first
      s.onload = resolve;
      s.onerror = reject;
      document.head.append(s);
    }));
    return yuklenen.get(src);
  };
  // A question bank is a top-level const of its script (not a window property): read it from the global scope.
  const bank = name => { try { return Function('return typeof ' + name + ' !== "undefined" ? ' + name + ' : null')(); } catch { return null; } };
  // The islands, as in the game (index.html: which grades see each bay). b: the part's name for resets (core/js/ebeveyn.js).
  const ADALAR = [
    { b: 'elif', ad: 'Elif Ba Adası', simge: '🐢', siniflar: ['Okul öncesi'], kayit: ['elif-ba-v2-', 'elif-ba-'], tur: 'elif',
      dosya: ['islands/elif-ba/okuma.js?v=1', 'islands/elif-ba/data.js?v=14'] },
    { b: 'carpim', ad: 'Çarpım Koyu', simge: '✖️', siniflar: ['2. sınıf', '3. sınıf', '4. sınıf'], kayit: ['carpim-adasi-oyuncu-'], tur: 'carpim' },
    { b: 'mat', ad: 'Matematik Koyu', simge: '📐', siniflar: ['4. sınıf'], kayit: ['matematik-'], tur: 'soru', banka: 'matSorular', dosya: ['islands/matematik/sorular.js?v=3'] },
    { b: 'turkce', ad: 'Türkçe Koyu', simge: '📖', siniflar: ['4. sınıf'], kayit: ['turkce-'], tur: 'soru', banka: 'turkceSorular', dosya: ['islands/turkce/sorular.js?v=3'] },
    { b: 'din', ad: 'Din Bilgisi Koyu', simge: '🕌', siniflar: ['4. sınıf'], kayit: ['din-bilgisi-'], tur: 'soru', banka: 'dinSorular', dosya: ['islands/din-bilgisi/sorular.js?v=10'] },
    { b: 'fen', ad: 'Fen Bilimleri Koyu', simge: '🔬', siniflar: ['4. sınıf'], kayit: ['fen-bilimleri-'], tur: 'soru', banka: 'fenSorular', dosya: ['islands/fen-bilimleri/sorular.js?v=5'] },
    { b: 'sosyal', ad: 'Sosyal Bilgiler Koyu', simge: '🧭', siniflar: ['4. sınıf'], kayit: ['sosyal-bilgiler-'], tur: 'soru', banka: 'sosyalSorular', dosya: ['islands/sosyal-bilgiler/sorular.js?v=5'] },
    { b: 'genel', ad: 'Genel Kültür Koyu', simge: '🌍', siniflar: ['2. sınıf', '3. sınıf', '4. sınıf'], kayit: ['genel-kultur-'], tur: 'genel',
      dosya: ['islands/genel-kultur/saat-veri.js?v=2', 'islands/zaman-kesif/bilgiler.js?v=8'] },
    { b: 'duello', ad: 'Düello Adası', simge: '⚔️', siniflar: ['Okul öncesi', '1. sınıf', '2. sınıf', '3. sınıf', '4. sınıf'], kayit: ['duello-ilerleme-'], tur: 'duello',
      dosya: ['islands/duello/veri.js?v=5'] },
    { b: 'english', ad: 'English Koyu', simge: '🦊', siniflar: [], kayit: ['ingilizce-english-'], tur: 'english',
      dosya: ['islands/english-1/kelimeler.js?v=7a27d97882', 'islands/english-1/sorular.js?v=e9bd777710', 'islands/english-2/kelimeler.js?v=5d3df6959d',
        'islands/english-2/sorular.js?v=b1f30b4294', 'islands/english-3/kelimeler.js?v=2697debae2', 'islands/english-3/sorular.js?v=67967ed699', 'islands/english-4/kelimeler.js?v=ca96c9a24c', 'islands/english-4/sohbetler.js?v=b6bd7f3350', 'islands/english-4/sorular.js?v=efeb935be7', 'islands/english-5/kelimeler.js?v=5ce8fa3aef', 'islands/english-5/sorular.js?v=39f86a2e50', 'islands/english-5/sohbetler.js?v=e402b91cba', 'islands/english-6/kelimeler.js?v=84e0e89517', 'islands/english-6/sohbetler.js?v=69be6f3163', 'islands/english-6/sorular.js?v=2d54b18648', 'islands/english-7/kelimeler.js?v=15bc93fce1', 'islands/english-7/sohbetler.js?v=147d74d595', 'islands/english-7/tren.js?v=6f3cf10c02', 'islands/english-7/sorular.js?v=22470d9fc7', 'islands/english-8/kelimeler.js?v=f8153cce93', 'islands/english-8/sorular.js?v=a3c682167e', 'islands/english-9/kelimeler.js?v=f4a4dfdbd1', 'islands/english-9/sorular.js?v=30184b1c41', 'islands/english-10/kelimeler.js?v=b44625db8c', 'islands/english-10/sorular.js?v=543af3eae7', 'islands/english-11/kelimeler.js?v=996e9e3bba', 'islands/english-11/sorular.js?v=95e8312df4', 'islands/english-12/kelimeler.js?v=fe4a8fd063'] }
  ];
  const kayitOf = (c, ada) => {
    for (const k of ada.kayit) { const r = parse(c.kayitlar?.[k + c.profil.id]); if (r && typeof r === 'object') return r; }
    return null;
  };
  const kutu = (deger, etiket) => h('div', { class: 'kutucuk' }, h('b', { text: deger }), h('small', { text: etiket }));
  const cubuk = (a, b) => h('span', { class: 'cubuk', 'aria-hidden': 'true' }, h('i', { style: 'width:' + pct(a, b) + '%' }));
  const temiz = t => String(t || '').replace(/\{(?:(\d+) )?(\d+)\/(\d+)\}/g, (_, w, p, q) => (w ? w + ' ' : '') + p + '/' + q).replace(/\*/g, '').replace(/\[\[[a-z0-9-]+\]\] ?/g, '').trim();

  function soruOzeti(stops, record, sinavsiz) {
    const rows = record?.soru || {};
    const learned = row => !!row && num(row.d) >= 2 && !row.h;
    const all = stops.flatMap(stop => stop.sorular.map((q, n) => ({ q, id: stop.id + ':' + n, stop })));
    const seen = all.filter(x => rows[x.id]);
    const t = seen.reduce((s, x) => { s.g += num(rows[x.id].g); s.d += num(rows[x.id].d); return s; }, { g: 0, d: 0 });
    const ogrenilen = all.filter(x => learned(rows[x.id])).length;
    const tekrar = all.filter(x => rows[x.id]?.h).length;
    const deneme = record?.deneme || {};
    const duraklar = stops.map(stop => {
      const list = all.filter(x => x.stop === stop);
      return { stop, ogrenilen: list.filter(x => learned(rows[x.id])).length, toplam: list.length, gorulen: list.filter(x => rows[x.id]).length };
    });
    const zor = seen.filter(x => num(rows[x.id].y) > 0)
      .sort((a, b) => (num(rows[b.id].h) - num(rows[a.id].h)) || (num(rows[b.id].y) - num(rows[a.id].y))).slice(0, 5);
    const simdi = duraklar.find(d => d.gorulen && d.ogrenilen < d.toplam) || duraklar.find(d => d.ogrenilen < d.toplam);
    return {
      yuzde: pct(ogrenilen, all.length), baslik: ogrenilen + ' / ' + all.length + ' soru öğrenildi',
      alt: !seen.length ? 'Henüz başlamadı' : simdi ? 'Şu an: ' + simdi.stop.simge + ' ' + (simdi.stop.unite || simdi.stop.ad) : 'Hepsi öğrenildi 🎉',
      kutular: [kutu(ogrenilen + ' / ' + all.length, 'öğrenilen soru'), kutu(t.g ? pct(t.d, t.g) + '%' : '–', 'doğru cevap'),
        kutu(String(tekrar), sinavsiz ? 'tekrar edilecek' : '🔁 tekrar kutusunda'),
        ...(sinavsiz ? [] : [kutu(deneme.sayi ? num(deneme.en) + ' / 20' : '–', '🏆 deneme sınavı')])],
      detay: [
        h('h4', { text: 'Ünite ünite' }),
        h('ul', { class: 'uniteler' }, duraklar.map(d => h('li', { class: d.toplam && d.ogrenilen === d.toplam ? 'tamam' : '' },
          h('span', { class: 'u-simge', 'aria-hidden': 'true', text: d.stop.simge || '•' }),
          h('span', { class: 'u-ad' }, h('b', { text: d.stop.unite || d.stop.ad }), d.stop.unite && d.stop.ad !== d.stop.unite ? h('small', { text: d.stop.ad }) : null),
          cubuk(d.ogrenilen, d.toplam), h('em', { text: d.ogrenilen === d.toplam && d.toplam ? '✅' : d.ogrenilen + ' / ' + d.toplam })))),
        zor.length ? [h('h4', { text: 'En çok zorlandığı sorular' }), h('ul', { class: 'zorlar' }, zor.map(x => h('li', {},
          h('b', { text: temiz(x.q.s) + (x.q.k ? ' · ' + x.q.k[0] : '') }),
          h('small', { text: 'Doğrusu: ' + temiz(x.q.a[0]) + ' · ' + num(rows[x.id].y) + ' kez yanlış' + (rows[x.id].h ? ' · son cevabı yanlış' : '') }))))] : null
      ],
      oynadi: !!seen.length || !!deneme.sayi
    };
  }
  function carpimOzeti(record) {
    const per = 9, sn = [15, 10, 5, 4], karma = [5, 4], adlar = ['Kaplumbağa', 'Tavşan', 'Ceylan', 'Çita', 'Girdap', 'Şimşek'];
    const tablolar = per * sn.length, toplam = tablolar + karma.length;
    const asama = i => i >= tablolar ? adlar[sn.length + i - tablolar] + ' Adası · karma' : adlar[Math.floor(i / per)] + ' Adası · ' + (i % per + 2) + ' tablosu';
    const done = Math.max(0, Math.min(toplam, num(record?.completed)));
    const all = Object.values(record?.stats || {}).reduce((s, x) => { for (const k of ['correct', 'wrong', 'timeout', 'seconds']) s[k] += num(x?.[k]); return s; },
      { correct: 0, wrong: 0, timeout: 0, seconds: 0 });
    const cevap = all.correct + all.wrong + all.timeout;
    const kacan = new Map();
    for (const s of Object.values(record?.stats || {})) for (const row of s?.latest || []) {
      if (row.answer === row.a * row.b) continue;
      const k = Math.min(row.a, row.b) + ' × ' + Math.max(row.a, row.b);
      kacan.set(k, (kacan.get(k) || 0) + 1);
    }
    const zor = [...kacan].sort((a, b) => b[1] - a[1]).slice(0, 10);
    return {
      yuzde: pct(done, toplam), baslik: done + ' / ' + toplam + ' ⭐ yıldız',
      alt: done >= toplam ? 'Hepsi bitti 🎉' : done || Object.keys(record?.stats || {}).length ? 'Şu an: ' + asama(done) : 'Henüz başlamadı',
      kutular: [kutu(done + ' / ' + toplam, 'yıldız'), kutu(cevap ? pct(all.correct, cevap) + '%' : '–', 'doğru cevap'),
        kutu(String(all.timeout), 'süre doldu'), kutu(sureYazi(all.seconds), 'çözme süresi')],
      detay: zor.length ? [h('h4', { text: 'En çok zorlandığı işlemler' }), h('p', { class: 'cipler' }, zor.map(([k, n]) => h('span', { class: 'cip kotu', text: k + (n > 1 ? ' (' + n + ')' : '') })))] : [],
      oynadi: done > 0 || Object.keys(record?.stats || {}).length > 0
    };
  }
  function elifOzeti(record) {
    const E = window.elifData || bank('elifData');
    if (!E) return null;
    const arr = part => Array.from({ length: 28 }, (_, i) => num(record?.[part]?.[i]));
    const parts = { harf: arr('harf'), hareke: arr('hareke'), bitisik: arr('bitisik'), cezm: arr('cezm'), tenvin: arr('tenvin'), sedde: arr('sedde'), med: arr('med') };
    const count = part => parts[part].filter(n => n >= E.mastery).length;
    const game = name => record?.[name] && typeof record[name] === 'object' ? record[name] : {};
    const coveDone = (part, k) => E.coveLetters(k).every(i => parts[part][i] >= E.mastery);
    const lesson = (part, n) => num(record?.[part]?.[n]) >= E.mastery;
    const konu = { bitisik: ['Bitişik yazılış', 'sekil'], cezm: ['Cezm', 'cezmbalon'], med: ['Uzatma', 'medbalon'], sedde: ['Şedde', 'seddebalon'], tenvin: ['Tenvin', 'tenvinbalon'] };
    const steps = E.coves.flatMap((name, k) => {
      const t = E.coveTopic(k);
      const list = t === 'okuma' ? [['Kelimeler', () => lesson('kelime', k % 7)], ...E.okumaIslets[k % 7].sure.map(n => [E.sureName(n), () => lesson('sure', n)])]
        : konu[t] ? [[konu[t][0], () => coveDone(t, k)], [konu[t][0] + ' oyunları', () => game(konu[t][1]).koylar?.[k]], ['Cam Köprü', () => game('kopru').koylar?.[k]]]
        : [['Harfler', () => coveDone('harf', k)], ['Harf oyunları', () => game('yagmur').koylar?.[k]], ...(k === 0 ? [['Harekelerle tanış', () => record?.tanisma === true]] : []),
          ['Harekeler', () => coveDone('hareke', k)], ['Hece oyunları', () => game('balon').koylar?.[k]], ['Cam Köprü', () => game('kopru').koylar?.[k]]];
      return list.map(([label, done]) => ({ label: name + ' · ' + label, done }));
    });
    const next = steps.find(s => !s.done());
    const doneN = steps.filter(s => s.done()).length;
    const sureN = E.sureler.map((_, n) => n).filter(n => lesson('sure', n)).length;
    return {
      yuzde: pct(doneN, steps.length), baslik: doneN + ' / ' + steps.length + ' adım', alt: !record ? 'Henüz başlamadı' : next ? 'Şu an: ' + next.label : 'Hepsi bitti 🎉',
      kutular: [kutu(count('harf') + ' / 28', '🐚 harf'), kutu(count('hareke') + ' / 28', '🐚 hareke'), kutu(count('bitisik') + ' / 28', '🐚 bitişik'),
        kutu(count('cezm') + ' / 28', '⭐ cezm'), kutu(count('tenvin') + ' / 28', '🐬 tenvin'), kutu(count('sedde') + ' / 28', '🐙 şedde'),
        kutu(count('med') + ' / 28', '🐋 uzatma'), kutu(sureN + ' / ' + E.sureler.length, '🌙 sûre')],
      detay: [], oynadi: !!record
    };
  }
  function genelOzeti(record, grade) {
    const sv = bank('saatVeri');
    if (!sv) return null;
    const o = soruOzeti(sv.adminDuraklari(), record, true);
    const zb = bank('kesifBilgileri');
    if (zb) {
      // the topic islands after the clock (islands/zaman-kesif/): learned facts, one row per island already made
      const sinif = String([2, 3, 4].includes(parseInt(grade, 10)) ? parseInt(grade, 10) : 4);
      const r = record?.kesif?.bilgi || {}, son = record?.kesif?.durak || {};
      const satirlar = Object.entries(zb).filter(([, d]) => !d.plan).map(([id, d]) => {
        const ids = d.bilgiler.filter(b => String(b[1]).includes(sinif)).map(b => b[0]);
        const ogrenilen = ids.filter(b => num(r[b]?.d) >= 2 && !r[b]?.h).length;
        return h('li', { class: son[id]?.son ? 'tamam' : '' }, h('span', { class: 'u-simge', 'aria-hidden': 'true', text: d.simge }),
          h('span', { class: 'u-ad' }, h('b', { text: d.ad + ' Adası' }), h('small', { text: 'öğrenilen bilgiler' })),
          cubuk(ogrenilen, ids.length), h('em', { text: son[id]?.son ? '✅' : ogrenilen + ' / ' + ids.length }));
      });
      o.detay.push(h('h4', { text: 'Konu adaları' }), h('ul', { class: 'uniteler' }, satirlar));
      if (Object.keys(r).length) o.oynadi = true;
    }
    return o;
  }
  // a station's etaps that can be played, as English Koyu counts them (app/english/koy.js etaplar): up to the first one that
  // cannot be played yet (a word etap still without its pictures and its questions)
  // (the older games; the newer ones: core/js/english-oyunlar.js)
  const ENGLISH_OYUN = ['harfler', 'sayilar', 'renkler', 'sekiller', 'zit', 'yon', 'pusula', 'baykus', 'maskot', 'agac', 'degnek', 'bebek', 'koala', 'yuz', 'govde', 'kol', 'eylem', 'zamir', 'iyelik', 'mikser', 'hasat', 'sofra', 'icecek', 'miknatis', 'evde', 'kuyruk', 'hareketler', 'doga', 'yakin', 'daha', 'simdi', 'odalar', 'mutfak', 'oturma', 'yatak', 'okul', 'sinifta', 'teneffus', 'nerede', 'bircok', 'kimde', 'gunler', 'saat', 'aylar', 'parti', 'bugun', 'hikaye', 'sohbet', 'tren', 'macera'];
  function englishEtapSayisi(ada, st) {
    const bare = t => String(t || '').toLocaleLowerCase('en').replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
    const sorular = (window.englishSorular?.[ada.id] || []).flatMap(stop => stop.sorular || []).filter(q => q.balon).map(q => bare(q.etap || q.k?.[0]));
    const oynanir = g => window.englishOyunlar?.bul(g) || ENGLISH_OYUN.some(k => g[k] !== undefined) ||
      (g.kelimeler || []).some(([en, tr, k]) => (k?.kartlar || [{ resim: k?.resim }]).some(c => c.resim) || sorular.includes(bare(en)));
    const gruplar = st.gruplar || [], n = gruplar.findIndex(g => !oynanir(g));
    return n < 0 ? gruplar.length : n;
  }
  function englishOzeti(record) {
    const adalar = window.englishAdalari || [];
    const etap = record?.etap || {};
    const satirlar = [];
    let got = 0, all = 0;
    for (const ada of adalar) for (const st of ada.istasyonlar || []) {
      const n = englishEtapSayisi(ada, st);
      // the Test station (serbest) is not progress
      if (!n || st.serbest) continue;
      const d = Math.min(num(etap[ada.id + '/' + st.id]), n);
      got += d; all += n;
      satirlar.push(h('li', { class: d === n ? 'tamam' : '' }, h('span', { class: 'u-simge', 'aria-hidden': 'true', text: st.simge || ada.simge || '•' }),
        h('span', { class: 'u-ad' }, h('b', { text: st.ad }), h('small', { text: ada.ad })), cubuk(d, n), h('em', { text: d === n ? '✅' : d + ' / ' + n })));
    }
    const soru = Object.values(record?.soru || {});
    const dogru = soru.reduce((s, r) => s + num(r?.d), 0), yanlis = soru.reduce((s, r) => s + num(r?.y), 0);
    return {
      yuzde: pct(got, all), baslik: got + ' / ' + all + ' etap', alt: record ? (got >= all ? 'Hepsi bitti 🎉' : 'İstasyon istasyon ilerliyor') : 'Henüz başlamadı',
      kutular: [kutu(got + ' / ' + all, 'etap'), kutu(dogru + yanlis ? pct(dogru, dogru + yanlis) + '%' : '–', 'ilk denemede doğru')],
      detay: [h('h4', { text: 'İstasyonlar' }), h('ul', { class: 'uniteler' }, satirlar)], oynadi: !!record
    };
  }
  function duelloOzeti(record, grade) {
    const adalar = window.duelloVeri?.sinifAdalari?.(grade) || [];
    const durak = record?.durak || {};
    const bitti = record?.bitti || {};
    const gal = record?.galibiyet || {};
    let bitenDurak = 0, bitenAda = 0;
    const satirlar = adalar.map(a => {
      const arr = Array.isArray(durak[a.id]) ? durak[a.id] : [];
      const b = arr.filter(Boolean).length;
      bitenDurak += b;
      if (bitti[a.id]) bitenAda++;
      return h('li', { class: bitti[a.id] ? 'tamam' : '' },
        h('span', { class: 'u-simge', 'aria-hidden': 'true', text: a.simge || '⚔️' }),
        h('span', { class: 'u-ad' }, h('b', { text: a.ad }), h('small', { text: bitti[a.id] ? 'Tamamlandı' : b + ' / 3 durak' })),
        cubuk(b, 3), h('em', { text: bitti[a.id] ? '✅' : b + ' / 3' }));
    });
    const topDurak = adalar.length * 3;
    return {
      yuzde: pct(bitenDurak, topDurak),
      baslik: bitenAda + ' / ' + adalar.length + ' ada',
      alt: record ? (bitenDurak + ' / ' + topDurak + ' durak') : 'Henüz başlamadı',
      kutular: [kutu(String(num(gal.bilge)), 'Bilge galibiyeti'), kutu(String(num(gal.online)), 'online galibiyet'), kutu(String(num(record?.mac)), 'toplam maç')],
      detay: [h('h4', { text: 'Düello adaları' }), h('ul', { class: 'uniteler' }, satirlar)],
      oynadi: !!record && (num(record.mac) > 0 || bitenDurak > 0)
    };
  }
  function akvaryumOzeti(c) {
    const r = parse(c.kayitlar?.['akvaryum-' + c.profil.id]);
    const items = Array.isArray(r?.esya) ? r.esya.filter(e => e && typeof e.k === 'string') : [];
    return { balik: items.filter(e => e.t === 'b').length, sus: items.filter(e => e.t !== 'b').length };
  }
  const kapali = new Set();   // islands whose details were closed by hand: they stay closed on redraw
  const acikAda = new Set();
  async function ilerlemeCiz(c, hedef) {
    if (!c.profil) { hedef.replaceChildren(h('section', { class: 'kart' }, h('p', { class: 'ipucu', text: 'Bu oyuncunun ilerlemesi henüz buluta gelmedi. Çocuk internete bağlıyken oynayınca burada görünür.' }))); return; }
    if (!c.kayitlar) {
      hedef.replaceChildren(h('p', { class: 'yukleniyor', text: 'İlerleme getiriliyor…' }));
      try { await oyuncuGetir(c, true); } catch (error) { hedef.replaceChildren(h('p', { class: 'not', text: '✗ ' + error.message })); return; }
      if (acik !== c.kod || sekmeAdi !== 'ilerleme') return;
    }
    const grade = c.profil.grade;
    const goster = ADALAR.filter(ada => ada.siniflar.includes(grade) || kayitOf(c, ada));
    await Promise.all(goster.flatMap(ada => (ada.dosya || []).map(src => yukle(src).catch(() => {}))));
    if (acik !== c.kod || sekmeAdi !== 'ilerleme') return;
    const kartlar = [];
    let toplamOgrenilen = 0;
    for (const ada of goster) {
      const record = kayitOf(c, ada);
      const o = ada.tur === 'soru' ? (bank(ada.banka)?.length ? soruOzeti(bank(ada.banka), record) : null)
        : ada.tur === 'carpim' ? carpimOzeti(record) : ada.tur === 'elif' ? elifOzeti(record)
        : ada.tur === 'genel' ? genelOzeti(record, grade) : ada.tur === 'duello' ? duelloOzeti(record, grade)
        : ada.tur === 'english' ? englishOzeti(record) : null;
      if (!o || (!ada.siniflar.includes(grade) && !o.oynadi)) continue;
      if (ada.tur === 'soru' || ada.tur === 'genel') toplamOgrenilen += parseInt(o.baslik, 10) || 0;
      // The last reset of this island: waiting for the child's device, or done.
      const son = c.k.sifirla.filter(s => s.b === ada.b).pop();
      const sifirDurum = son ? (c.sifirlanan?.includes(son.n)
        ? h('p', { class: 'etiket iyi', text: '✓ ' + (son.z ? tarihYazi(son.z) + ' tarihinde ' : '') + 'sıfırlandı' })
        : h('p', { class: 'etiket bekliyor', text: '⏳ Sıfırlama, çocuğun cihazı internete bağlanıp oyun açılınca uygulanacak.' })) : null;
      const id = c.kod + ':' + ada.b;
      const detay = h('details', { class: 'kart ada', ontoggle: e => { if (e.currentTarget.open) { acikAda.add(id); kapali.delete(id); } else { acikAda.delete(id); kapali.add(id); } } },
        h('summary', {},
          h('span', { class: 'ada-simge', 'aria-hidden': 'true', text: ada.simge }),
          h('span', { class: 'ada-yazi' }, h('b', { text: ada.ad }), h('small', { text: o.baslik + ' · ' + o.alt }), cubuk(o.yuzde, 100)),
          h('em', { class: 'yuzde', text: o.yuzde + '%' })),
        h('div', { class: 'kutucuklar' }, o.kutular),
        o.detay,
        sifirDurum,
        h('div', { class: 'dugmeler sag' }, h('button', { type: 'button', class: 'dugme tehlike-cizgi kucuk', disabled: !record || !o.oynadi, onclick: async e => {
          const button = e.currentTarget;
          if (!await onayla({ baslik: ada.ad + ' sıfırlansın mı?', metin: ad(c) + '’nın ' + ada.ad + ' ilerlemesi (yıldızlar, öğrendiği sorular, sonuçlar) bütün cihazlarında silinir ve ada baştan başlar. Akvaryumdaki ödülleri kalır. Bu geri alınamaz.', evet: 'Sıfırla' })) return;
          button.disabled = true;
          try { await sifirlaGonder(c, ada.b); bildir('✓ Sıfırlama gönderildi. Çocuğun cihazı açılınca uygulanır.', 'iyi'); }
          catch (error) { bildir('✗ ' + error.message, 'kotu'); button.disabled = false; }
          ilerlemeCiz(c, hedef);
        } }, '🔄 Sıfırla')));
      detay.open = acikAda.has(id);
      kartlar.push(detay);
    }
    const akv = akvaryumOzeti(c);
    const ozet = h('section', { class: 'kart ozet' },
      kutu(String(toplamOgrenilen), 'öğrenilen soru'), kutu('🐠 ' + akv.balik, 'balık'), kutu('🐚 ' + akv.sus, 'süs'),
      kutu(c.degisti ? once(c.degisti) : '–', 'son oynama'));
    hedef.replaceChildren(ozet, ...(kartlar.length ? kartlar : [h('section', { class: 'kart' }, h('p', { class: 'ipucu', text: 'Bu sınıf için henüz ada yok.' }))]),
      h('p', { class: 'ipucu orta', text: 'İlerleme, çocuğun cihazı internete bağlıyken birkaç saniyede bir buluta kaydedilir. ' +
        (c.tamZaman ? 'Son getirilme: ' + new Date(c.tamZaman).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) + '.' : '') }));
  }

  /* ---------- A child: Aile ---------- */
  let sonDavet = null;   // { kod, cocuk, bitis }
  function aileCiz(c) {
    const ebeveynler = h('ul', { class: 'liste' }, c.k.ebeveynler.map(uid => h('li', {},
      h('span', { class: 'yuz kucuk', 'aria-hidden': 'true', text: (c.k.adlar[uid] || '?').trim().charAt(0).toLocaleUpperCase('tr-TR') || '?' }),
      h('b', { text: c.k.adlar[uid] || 'Ebeveyn' }), uid === oturum.uid ? h('small', { text: ' (siz)' }) : null)));
    const davetKutu = h('div', { class: 'davet' });
    if (sonDavet && sonDavet.cocuk === c.kod && sonDavet.bitis > Date.now()) {
      const metin = 'Bilgi Adası Ebeveyn Paneli’nde ' + ad(c) + '’yı eklemek için davet kodu: ' + sonDavet.kod;
      const link = new URL('ebeveyn/#ekle=' + sonDavet.kod, document.baseURI).href;
      davetKutu.append(h('p', { class: 'ipucu', text: 'Bu kodu diğer ebeveyne verin. O, Ebeveyn Paneli’nde “Çocuk ekle”ye yazar. Kod bir kez kullanılır ve ' + tarihYazi(sonDavet.bitis) + ' tarihine kadar geçerlidir.' }),
        h('code', { class: 'buyuk-kod', text: sonDavet.kod }),
        h('div', { class: 'dugmeler' },
          h('button', { type: 'button', class: 'dugme', onclick: async () => { try { await navigator.clipboard.writeText(sonDavet.kod); bildir('✓ Kopyalandı', 'iyi'); } catch { bildir('Kopyalanamadı; kodu elle yazın.'); } } }, '📋 Kopyala'),
          navigator.share ? h('button', { type: 'button', class: 'dugme ana', onclick: () => navigator.share({ title: 'Bilgi Adası · Ebeveyn daveti', text: metin, url: link }).catch(() => {}) }, '↗️ Paylaş') : null));
    } else {
      davetKutu.append(h('p', { class: 'ipucu', text: 'Anne ve baba ikisi de kendi hesabıyla izleyebilir. Davet kodu alıp diğer ebeveyne verin.' }),
        h('button', { type: 'button', class: 'dugme ana', onclick: async e => {
          const button = e.currentTarget;
          button.disabled = true;
          try {
            let kod = '';
            for (let deneme = 0; deneme < 4 && !kod; deneme++) {
              const aday = Array.from(crypto.getRandomValues(new Uint8Array(6)), n => KOD_HARF[n % 31]).join('');
              const bitis = Date.now() + 86400000;
              try {
                await yaz('davetler/' + aday, { kod: c.kod, ebeveyn: oturum.uid, ad: ad(c), bitis: new Date(bitis) }, { varMi: false });
                kod = aday;
                sonDavet = { kod, cocuk: c.kod, bitis };
              } catch (error) { if (error.status !== 409 && error.durum !== 'ALREADY_EXISTS' && error.durum !== 'FAILED_PRECONDITION') throw error; }
            }
            if (!kod) throw new Error('Davet kodu oluşturulamadı.');
          } catch (error) { bildir('✗ ' + error.message, 'kotu'); }
          button.disabled = false;
          aileCiz(c);
        } }, '＋ Diğer ebeveyni ekle'));
    }
    $('p-aile').replaceChildren(
      h('section', { class: 'kart' }, h('h3', { text: 'Ebeveynler' }), ebeveynler, davetKutu),
      h('section', { class: 'kart' }, h('h3', { text: '🔑 Oyuncu kodu' }),
        h('p', { class: 'ipucu', text: ad(c) + ' başka bir cihazda da oynayacaksa, o cihazda “Kim keşfe çıkıyor? → Oyuncu kodum var” deyip bu kodu yazın: bütün ilerlemesi ve süre sınırı oraya da gelir.' }),
        h('code', { class: 'buyuk-kod', text: kodYazi(c.kod) })),
      h('section', { class: 'kart tehlike-kart' }, h('h3', { text: 'Bağlantıyı kaldır' }),
        h('p', { class: 'ipucu', text: ad(c) + ' bu hesaptan çıkar. ' + (c.k.ebeveynler.length > 1 ? 'Diğer ebeveyn izlemeye devam eder.' : 'Süre sınırı da kalkar; çocuk sınırsız oynayabilir.') + ' Oyundaki ilerlemesi silinmez.' }),
        h('button', { type: 'button', class: 'dugme tehlike', onclick: async e => {
          if (!await onayla({ baslik: ad(c) + ' hesabınızdan çıkarılsın mı?', metin: c.k.ebeveynler.length > 1 ? 'Artık ' + ad(c) + '’yı göremez ve yönetemezsiniz.' : 'Süre sınırı kalkar ve ' + ad(c) + '’yı göremez, yönetemezsiniz. İsterseniz oyuncu koduyla yeniden ekleyebilirsiniz.', evet: 'Çıkar' })) return;
          const button = e.target;
          button.disabled = true;
          try {
            const k = await taze(c);
            const kalan = k.ebeveynler.filter(u => u !== oturum.uid);
            if (kalan.length) await yaz('kontrol/' + c.kod, { ebeveynler: kalan, degisti: new Date() }, { mask: ['ebeveynler', 'degisti'], varMi: true });
            else await sil('kontrol/' + c.kod);
            cocuklar.delete(c.kod);
            bildir('✓ ' + ad(c) + ' hesabınızdan çıkarıldı.', 'iyi');
            anaya();
          } catch (error) { bildir('✗ ' + error.message, 'kotu'); button.disabled = false; }
        } }, 'Bağlantıyı kaldır')));
  }

  /* ---------- A child: the page ---------- */
  function cocukCiz() {
    const c = cocuklar.get(acik);
    if (!c) { anaya(); return; }
    $('c-yuz').textContent = c.profil?.icon || '🙂';
    $('c-ad').textContent = ad(c);
    $('c-alt').replaceChildren((c.profil?.grade ? c.profil.grade + ' · ' : ''), durumYazi(c));
    for (const b of document.querySelectorAll('.segment [role=tab]')) b.setAttribute('aria-selected', String(b.dataset.sekme === sekmeAdi));
    for (const ad of ['sure', 'ilerleme', 'aile']) $('p-' + ad).hidden = ad !== sekmeAdi;
    if (sekmeAdi === 'sure') $('p-sure').replaceChildren(...sureCiz(c));
    else if (sekmeAdi === 'ilerleme') ilerlemeCiz(c, $('p-ilerleme'));
    else aileCiz(c);
  }
  for (const b of document.querySelectorAll('.segment [role=tab]')) {
    b.onclick = () => {
      sekmeAdi = b.dataset.sekme;
      history.replaceState({ kod: acik }, '', location.pathname + '#c=' + acik + '/' + sekmeAdi);
      cocukCiz();
    };
  }
  function cocukAc(kod, gecmis = true) {
    acik = kod;
    if (gecmis) history.pushState({ kod }, '', location.pathname + '#c=' + kod + '/' + sekmeAdi);
    sayfa('cocuk');
    cocukCiz();
  }
  function anaya(gecmis = true) {
    acik = null;
    if (gecmis) history.pushState({}, '', location.pathname);
    sayfa('ana');
    anaCiz();
  }
  $('geri').onclick = () => history.state?.kod ? history.back() : anaya();
  addEventListener('popstate', e => {
    if (!oturum) return;
    if (e.state?.kod && cocuklar.has(e.state.kod)) cocukAc(e.state.kod, false); else anaya(false);
  });

  /* ---------- Adding a child ---------- */
  let bulunan = null;
  function ekleAc(kod) {
    bulunan = null;
    $('ekle-kod').value = kod ? kodYazi(kod) : '';
    $('ekle-bulunan').hidden = true;
    $('ekle-not').textContent = '';
    $('ekle').showModal();
    if (kod) bul(); else $('ekle-kod').focus();
  }
  $('ekle-kod').oninput = () => { $('ekle-not').textContent = ''; $('ekle-bulunan').hidden = true; bulunan = null; };
  $('ekle-form').onsubmit = e => { e.preventDefault(); bul(); };
  async function bul() {
    const kod = normalize($('ekle-kod').value);
    const not = $('ekle-not');
    $('ekle-bulunan').hidden = true;
    if (kod.length !== 8 && kod.length !== 6) { not.textContent = '✗ Oyuncu kodu 8, davet kodu 6 harf ve rakamdan oluşur (örneğin ABCD-EFGH).'; return; }
    $('ekle-bul').disabled = true;
    not.textContent = 'Aranıyor…';
    try {
      let davet = null, oyuncuKod = kod;
      if (kod.length === 6) {
        const d = await oku('davetler/' + kod);
        if (!d) throw new Error('Bu davet kodu bulunamadı. Kodu kontrol edin ya da diğer ebeveynden yenisini isteyin.');
        if (num(d.veri.bitis) < Date.now()) throw new Error('Bu davet kodunun süresi dolmuş. Diğer ebeveynden yenisini isteyin.');
        davet = kod;
        oyuncuKod = d.veri.kod;
      }
      if (cocuklar.has(oyuncuKod)) { not.textContent = '✓ ' + ad(cocuklar.get(oyuncuKod)) + ' zaten hesabınızda.'; $('ekle-bul').disabled = false; return; }
      const o = await oku('oyuncular/' + oyuncuKod, ['profil', 'silindi']);
      if (!o) throw new Error('Bu kodla bir oyuncu bulunamadı. Kodu kontrol edin. (Oyuncu en az bir kez internete bağlıyken oynamış olmalı.)');
      if (o.veri.silindi) throw new Error('Bu kodun oyuncusu silinmiş.');
      const profil = parse(o.veri.profil) || {};
      bulunan = { kod: oyuncuKod, davet, profil };
      not.textContent = '';
      $('ekle-bulunan').replaceChildren(
        h('div', { class: 'kart-ust' }, h('span', { class: 'yuz', 'aria-hidden': 'true', text: profil.icon || '🙂' }),
          h('div', { class: 'kart-ad' }, h('h2', { text: profil.name || 'Oyuncu' }), h('p', { text: (profil.grade || '') + ' · ' + kodYazi(oyuncuKod) }))),
        h('button', { type: 'button', class: 'dugme ana genis', onclick: ekleOnayla }, davet ? '✓ Davetle ekle' : '✓ Hesabıma ekle'));
      $('ekle-bulunan').hidden = false;
    } catch (error) { not.textContent = '✗ ' + (error.status === 403 ? 'Bulut izin vermedi. Kodu kontrol edin.' : error.message); }
    $('ekle-bul').disabled = false;
  }
  async function ekleOnayla(e) {
    const button = e.currentTarget, not = $('ekle-not');
    const { kod, davet, profil } = bulunan;
    button.disabled = true;
    not.textContent = 'Ekleniyor…';
    try {
      const k = await oku('kontrol/' + kod);
      if (!k) {
        await yaz('kontrol/' + kod, { ebeveynler: [oturum.uid], adlar: { [oturum.uid]: oturum.ad }, sinir: 0, degisti: new Date() }, { varMi: false });
      } else {
        const list = kontrolCoz(k.veri).ebeveynler;
        if (!list.includes(oturum.uid)) {
          if (!davet) throw new Error((profil.name || 'Bu çocuğun') + ' zaten başka bir ebeveynin hesabında. Diğer ebeveyn, panelde Aile → “Diğer ebeveyni ekle” ile size bir davet kodu verebilir.');
          await yaz('kontrol/' + kod, { ebeveynler: [...list, oturum.uid], adlar: { [oturum.uid]: oturum.ad }, davet, degisti: new Date() },
            { mask: ['ebeveynler', 'adlar.' + alan(oturum.uid), 'davet', 'degisti'], varMi: true });
          sil('davetler/' + davet).catch(() => {});
        }
      }
      $('ekle').close();
      bildir('✓ ' + (profil.name || 'Çocuk') + ' hesabınıza eklendi.', 'iyi');
      await yenile();
      cocukAc(kod);
    } catch (error) {
      not.textContent = '✗ ' + (error.status === 403 ? (davet ? 'Davet kodu geçersiz ya da süresi dolmuş.' : 'Bu çocuk başka bir ebeveynin hesabında. Diğer ebeveynden davet kodu isteyin.') : error.message);
      button.disabled = false;
    }
  }

  /* ---------- Running ---------- */
  async function yenile(sessiz) {
    if (!oturum) return;
    if (!sessiz) $('ana-not').textContent = cocuklar.size ? '' : 'Yükleniyor…';
    try {
      await hepsiniGetir();
      $('ana-not').textContent = '';
    } catch (error) {
      $('ana-not').textContent = '✗ ' + (error.status === 403 ? 'Bulut, çocuk listesini okumaya izin vermedi. (Firestore kuralları güncel mi? README → Ebeveyn Paneli)' : error.message);
    }
    ciz();
  }
  for (const id of ['yenile', 'c-yenile']) $(id).onclick = async () => {
    const c = cocuklar.get(acik);
    if (c && sekmeAdi === 'ilerleme') c.kayitlar = null;
    $(id).classList.add('donuyor');
    await yenile();
    $(id).classList.remove('donuyor');
  };
  // Hesap menüsü
  $('hesap').onclick = e => {
    e.stopPropagation();
    const open = $('hesap-menu').hidden;
    $('hesap-menu').hidden = !open;
    $('hesap').setAttribute('aria-expanded', String(open));
  };
  document.addEventListener('click', e => { if (!$('hesap-menu').hidden && !$('hesap-menu').contains(e.target)) { $('hesap-menu').hidden = true; $('hesap').setAttribute('aria-expanded', 'false'); } });
  $('cikis').onclick = cikis;

  let zamanlayici = null;
  function basla() {
    $('hesap').textContent = (oturum.ad || '?').trim().charAt(0).toLocaleUpperCase('tr-TR');
    $('hesap').setAttribute('aria-label', oturum.ad + ' · hesap');
    $('hesap-ad').textContent = oturum.ad;
    $('hesap-eposta').textContent = oturum.eposta;
    $('selam-baslik').textContent = 'Merhaba ' + (oturum.ad || '').split(' ')[0] + ' 👋';
    const hash = decodeURIComponent(location.hash.slice(1));
    const ekle = /^ekle=([A-Za-z0-9-]+)/.exec(hash)?.[1];
    const goster = /^c=([A-Z0-9]{8})(?:\/(sure|ilerleme|aile))?/.exec(hash);
    sayfa('ana');
    history.replaceState({}, '', location.pathname);
    yenile().then(() => {
      if (goster && cocuklar.has(goster[1])) { sekmeAdi = goster[2] || 'sure'; cocukAc(goster[1]); }
      else if (ekle) ekleAc(normalize(ekle));
    });
    clearInterval(zamanlayici);
    // Every 30 seconds while the page is in view: the children's time and limits (only the small fields).
    zamanlayici = setInterval(() => { if (document.visibilityState === 'visible' && !document.querySelector('dialog[open]')) yenile(true); }, 30000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') yenile(true); });
  }
  if (oturum?.refreshToken) basla(); else girisGoster();
})();
