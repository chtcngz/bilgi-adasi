/* Düello Adası ("Bil Bakalım Hangisi!") · Ana Oyun Motoru ve Keşif Haritası Kaydı
   - Tüm 5 sınıf (Okul öncesi, 1–4. sınıf) × 3 ada = 15 Türkçe deste
   - Tek oyunculu (🦉 Bilge ile Oyna): 3 durak (Dostluk → Dedektif → 🏁 Şampiyonluk), ada bitince Akvaryum ödülü
   - Çok oyunculu (👯 Online Düello): 4 haneli Oda Kodu, Hızlı Rakip Bul, 8 haneli Oyuncu Kodu ile Canlı Davet */

(() => {
  'use strict';

  /* Sabit konuşma metinleri: kayıtlı Türkçe sesler (tools/turkce_metinler.js → tr-boy-1606 MP3) bu metinlerle eşleşir.
     Kart adı/sayı içeren dinamik satırlarda ekranda dinamik metin, seste buradaki genel metin kullanılır. */
  const DUELLO_SESLER = {
    secim: 'Gözlerimi kapattım! Tahtadan gizli kartını seç.',
    basla: 'Gizli kartın kilitlendi! Ben de bir kart tuttum. İlk soruyu sen sor!',
    yanlisTahmin: 'Hayır, benim kartım bu değildi! Şimdi soru sırası bende.',
    bilgeTahmin: 'Buldum! Senin gizli kartın bu mu?',
    bilgeYanildi: 'Haklısın, yanılmışım! Şimdi sıra sende.',
    ipucuEvet: 'Bir daha bakalım! Bu soru için doğru cevap evet.',
    ipucuHayir: 'Bir daha bakalım! Bu soru için doğru cevap hayır.',
    ipucuKart: 'Bir daha bakalım! Gizli kartına iyice bak.',
    bilgeEledi: 'Anlaşıldı! Uymayan kartları eledim. Sıra sende!',
    kartKalmali: 'Bu kart kalmalı! Cevaba bir daha bak.',
    elKazandin: 'Bu eli sen kazandın!',
    elBilge: 'Bu eli Bilge aldı! Sıradaki elde kazanabilirsin.',
    kazandinDurak: 'Tebrikler, bildin! Harika dedektiflik yaptın!',
    kazandinAda: 'Tebrikler! Bu adanın üç durağını da bitirdin! Yeni ada açıldı.',
    bilgeKazandi: 'Bu sefer Bilge kazandı! Bir sonraki elde sen kazanabilirsin!',
    elemeBitti: 'Harika, tam da böyle!', // the last card that does not fit is turned down
    siraSende: 'Sıra sende! Bir soru sor ya da tahmin et.'
  };

  const V = window.duelloVeri;
  const G = window.duelloGorsel;
  const O = window.duelloOnline;
  const KEY_PREFIX = 'duello-ilerleme-';
  const CODE_ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const LOCK_IMG = '<img src="assets/images/genel-kultur/harita-ortak/kilit-pirinc.webp" width="14" height="14" alt="" draggable="false">';

  const OWL_FACES = {
    neutral: 'assets/images/genel-kultur/analog-saat/bilge-merakli.webp',
    happy: 'assets/images/genel-kultur/analog-saat/bilge-tesvik.webp',
    surprised: 'assets/images/genel-kultur/analog-saat/bilge-gosteren.webp',
    excited: 'assets/images/genel-kultur/analog-saat/bilge-sevinen.webp',
    nervous: 'assets/images/genel-kultur/harita-ortak/bilge-yaya.webp'
  };

  /* ---------- İlerleme Kaydı (localStorage + Cloud Sync) ---------- */
  const readJson = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const writeJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  function bosKayit() {
    return { durak: {}, bitti: {}, galibiyet: { bilge: 0, online: 0 }, mac: 0 };
  }
  function kayitOku(playerId) {
    if (!playerId) return bosKayit();
    const r = readJson(KEY_PREFIX + playerId);
    if (!r || typeof r !== 'object') return bosKayit();
    return {
      durak: r.durak && typeof r.durak === 'object' ? r.durak : {},
      bitti: r.bitti && typeof r.bitti === 'object' ? r.bitti : {},
      galibiyet: r.galibiyet && typeof r.galibiyet === 'object' ? { bilge: Number(r.galibiyet.bilge) || 0, online: Number(r.galibiyet.online) || 0 } : { bilge: 0, online: 0 },
      mac: Number(r.mac) || 0
    };
  }
  function kayitYaz(playerId, data) {
    if (!playerId) return;
    writeJson(KEY_PREFIX + playerId, data);
  }
  function adaDurakSayisi(kayit, adaId) {
    const arr = kayit.durak[adaId];
    return Array.isArray(arr) ? arr.filter(Boolean).length : 0;
  }
  // Every deck and every difficulty is open (the owner's choice): nothing is locked.
  function adaAcikMi() { return true; }

  /* ---------- Ses Yardımcıları ---------- */
  let sonMetin = '';
  function sesDurdur() {
    try {
      if (typeof turkceSes !== 'undefined') turkceSes.stop();
      window.speechSynthesis?.cancel();
    } catch {}
  }
  function seslendir(metin) {
    if (!metin) return;
    sonMetin = metin;
    try { if (localStorage.getItem('carpim-ses') === 'off') return; } catch {}
    sesDurdur();
    if (typeof turkceSes !== 'undefined') {
      // Kayıtlıysa tr-boy-1606 MP3 çalar; değilse cihaz sesine düşer. Sessize alma ayarına uyar.
      turkceSes.say(metin, { respectMute: true });
      return;
    }
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(metin);
    u.lang = 'tr-TR';
    u.rate = 0.96;
    window.speechSynthesis.speak(u);
  }
  function efekt(ad, ayar) {
    if (typeof playCue === 'function') playCue(ad, ayar);
  }

  /* ---------- Dialog İskeleti ---------- */
  const dialog = $('duello-game');
  let built = false;
  let el = {};

  function buildDialog() {
    if (built || !dialog) return;
    built = true;
    dialog.innerHTML = `
      <header class="du-header">
        <button type="button" id="du-close" class="du-close-btn btn-round" aria-label="Geri dön"></button>
        <div class="du-title-box">
          <strong id="du-title">Düello Adası</strong>
          <small id="du-sub">Bilge ile Düello</small>
        </div>
        <span id="du-code-badge" class="du-code-badge" hidden></span>
        <div class="du-head-actions">
          <span id="du-skor" class="du-skor" hidden></span>
          <button type="button" id="du-sound-btn" class="du-icon-btn" aria-label="Sesi aç/kapat"></button>
        </div>
      </header>
      <div id="du-hub" class="du-hub" hidden></div>
      <div class="du-body" id="du-body">
        <section class="du-parchment du-rival-box" id="du-rival-box">
          <button type="button" id="du-replay-voice" class="du-owl-frame" aria-label="Tekrar dinle">
            <img id="du-owl-img" src="${OWL_FACES.neutral}" alt="">
            <span id="du-rival-avatar" class="du-rival-avatar" hidden></span>
            <span id="du-blindfold" class="du-blindfold" hidden></span>
            <span class="du-owl-voice" aria-hidden="true">🔊</span>
          </button>
          <div class="du-speech" aria-live="polite">
            <div class="du-speech-head">
              <strong id="du-rival-name">Bilge</strong>
              <span id="du-timer" class="du-timer-chip" hidden>45 sn</span>
            </div>
            <p id="du-speech-text" class="du-speech-text"></p>
            <p id="du-speech-sub" class="du-speech-sub" hidden></p>
          </div>
          <div id="du-secret-slot" class="du-secret-slot"></div>
          <ol id="du-steps" class="du-steps"></ol>
        </section>
        <section class="du-board-panel" id="du-board-panel">
          <div class="du-board-head">
            <h2 id="du-board-heading">Gizli Kartını Seç</h2>
            <span id="du-open-chip" class="du-open-chip">12 kart açık</span>
          </div>
          <div id="du-grid" class="du-grid"></div>
        </section>
        <section class="du-parchment du-tray" id="du-tray"></section>
      </div>
      <div id="du-overlay" class="du-overlay" hidden></div>
    `;
    el = {
      close: $('du-close'), title: $('du-title'), sub: $('du-sub'),
      skor: $('du-skor'), soundBtn: $('du-sound-btn'),
      rivalBox: $('du-rival-box'), owlFrame: $('du-replay-voice'), owlImg: $('du-owl-img'),
      rivalAvatar: $('du-rival-avatar'), blindfold: $('du-blindfold'), rivalName: $('du-rival-name'),
      timer: $('du-timer'), speechText: $('du-speech-text'), speechSub: $('du-speech-sub'),
      replayVoice: $('du-replay-voice'), secretSlot: $('du-secret-slot'), steps: $('du-steps'), tray: $('du-tray'),
      boardPanel: $('du-board-panel'), boardHeading: $('du-board-heading'),
      openChip: $('du-open-chip'), grid: $('du-grid'), overlay: $('du-overlay'),
      hub: $('du-hub'), body: $('du-body'), codeBadge: $('du-code-badge')
    };

    sesIkonGuncelle();
    el.soundBtn.onclick = () => {
      if (typeof playCue?.setEnabled === 'function') playCue.setEnabled(!playCue.isOn());
      sesIkonGuncelle();
    };
    el.replayVoice.onclick = () => { efekt('tap'); seslendir(sonMetin); };
    el.close.onclick = geriGit;
    dialog.addEventListener('cancel', e => { e.preventDefault(); geriGit(); });
    // The question list has as many buttons as fit: turning the phone draws it again.
    window.addEventListener('resize', () => {
      if (!st || gorunum !== 'mac' || soruSayfaBoyu() === st.sayfaBoyu) return;
      st.soruSayfa = 0;
      cizTepsi();
    });
    dialog.addEventListener('keydown', e => {
      if (e.key >= '1' && e.key <= '4' && el.overlay.hidden) {
        const idx = Number(e.key) - 1;
        const buttons = el.tray.querySelectorAll('.du-q-btn:not(:disabled), .du-yn-row button:not(:disabled)');
        if (buttons[idx]) { e.preventDefault(); buttons[idx].click(); }
      }
    });
  }

  function sesIkonGuncelle() {
    if (!el.soundBtn) return;
    const acik = typeof playCue?.isOn === 'function' ? playCue.isOn() : true;
    el.soundBtn.innerHTML = `<img src="assets/images/liman/ui/${acik ? 'ikon-ses-acik' : 'ikon-ses-kapali'}.webp" width="24" height="24" alt="" draggable="false">`;
  }

  /* ---------- Oyun Durumu ---------- */
  let st = null;
  let overlayMod = null; // null | 'online-menu' | 'oda-kur' | 'oda-gir' | 'hizli' | 'kod-davet' | 'ayrildi' | 'sonuc'
  let keypadDeger = '';
  let timerId = null;
  let sonBilgiAnahtar = '';
  let gorunum = 'hub'; // 'hub' (Düello Seçim Ekranı) | 'mac'
  let hubSinif = null;
  let seciliAdaId = null;

  // ‹ / Escape: an open menu closes first; from a match back to the selection screen; from there back to the harbour.
  function geriGit() {
    sesDurdur();
    if (overlayMod && overlayMod !== 'sonuc') {
      O.aramaIptal();
      overlayKapat();
      return;
    }
    if (gorunum === 'mac') {
      if (macSuruyor()) cikisSor();
      else secimEkraniAc(st?.ada?.id);
      return;
    }
    overlayKapat();
    O.odaAyril();
    clearInterval(timerId); timerId = null;
    st = null;
    if (dialog.open) dialog.close();
    if (typeof kesifHaritasi !== 'undefined') kesifHaritasi.yenile(true);
  }

  // A match with something to lose: leaving it is asked first.
  function macSuruyor() {
    if (!st || overlayMod === 'sonuc') return false;
    if (st.mod === 'online') return st.onlineDurum === 'oyunda' || st.eller.length > 0;
    return st.asama !== 'bitti' && (st.asama !== 'secim' || st.eller.length > 0);
  }
  function cikisSor() {
    onaySor('Düellodan çıkmak istiyor musun?', '', 'Bu düello yarım kalır.', 'Oyuna dön', 'Çık', () => secimEkraniAc(st?.ada?.id));
  }
  // A question with two buttons: the first closes it, the second does the work.
  function onaySor(baslik, resim, not, hayir, evet, yap) {
    overlayAc('onay', `
      <h3>${baslik}</h3>
      ${resim ? `<div class="du-onay-resim">${resim}</div>` : ''}
      <p>${not}</p>
      <div class="du-iki">
        <button type="button" class="du-btn-cream" id="du-onay-hayir">${hayir}</button>
        <button type="button" class="du-btn-green" id="du-onay-evet">${evet}</button>
      </div>`, modal => {
      modal.querySelector('#du-onay-hayir').onclick = () => { efekt('tap'); overlayKapat(); };
      modal.querySelector('#du-onay-evet').onclick = () => { overlayKapat(); yap(); };
    });
  }

  // "Geri" / "Vazgeç" in an online menu: to the selection screen when it was opened there.
  function onlineGeri(adaId) {
    if (gorunum === 'hub') { O.aramaIptal(); overlayKapat(); return; }
    onlineMenuAc(adaId);
  }

  function overlayAc(mod, html, bagla) {
    overlayMod = mod;
    el.overlay.innerHTML = `<div class="du-modal">${html}</div>`;
    el.overlay.hidden = false;
    bagla?.(el.overlay.querySelector('.du-modal'));
  }
  function overlayKapat() {
    overlayMod = null;
    if (el.overlay) { el.overlay.hidden = true; el.overlay.innerHTML = ''; }
  }

  function ifadePatlat(emoji) {
    const p = document.createElement('span');
    p.className = 'du-emote-pop';
    p.textContent = emoji;
    el.rivalBox.append(p);
    setTimeout(() => p.remove(), 1150);
  }

  function bilgePoz(mood, gozKapali = false) {
    el.owlImg.hidden = false;
    el.rivalAvatar.hidden = true;
    el.owlImg.src = OWL_FACES[mood] || OWL_FACES.neutral;
    el.blindfold.hidden = !gozKapali;
    el.owlFrame.classList.remove('pop');
    void el.owlFrame.offsetWidth;
    el.owlFrame.classList.add('pop');
  }
  function rakipPoz(ikon) {
    el.owlImg.hidden = true;
    el.blindfold.hidden = true;
    el.rivalAvatar.hidden = false;
    if (typeof avatarImg === 'function') {
      el.rivalAvatar.replaceChildren(avatarImg(ikon || '🦊', 64, true));
    } else {
      el.rivalAvatar.textContent = ikon || '🦊';
    }
  }
  function konus(metin, alt = '', otoSes = false, sesMetni = '') {
    el.speechText.textContent = metin;
    if (alt) { el.speechSub.textContent = alt; el.speechSub.hidden = false; }
    else el.speechSub.hidden = true;
    sonMetin = sesMetni || metin;
    if (otoSes) seslendir(sonMetin);
  }

  /* ---------- Tek Oyunculu (Bilge AI) ----------
     A match is one hand (Dostluk) or won by the first with two hands (V.DURAKLAR[].hedef). A hand: the child asks, turns
     down the cards that do not fit, then answers Bilge's question. */
  function soloBaslat(adaId, durakIdx = 0) {
    buildDialog();
    O.odaAyril();
    clearInterval(timerId); timerId = null;
    const durak = V.DURAKLAR[durakIdx] || V.DURAKLAR[0];
    const ada = V.desteKes(V.adaBul(adaId) || V.ADALAR[0], durak); // 12, 16 or 20 cards
    elBaslat(ada, durakIdx, durak, []);
  }

  // eller: the hands played in this match, 'oyuncu' | 'bilge'
  function elBaslat(ada, durakIdx, durak, eller) {
    overlayKapat();
    st = {
      mod: 'solo',
      ada, durakIdx, durak, eller,
      asama: 'secim', // secim | oyuncu-soru | oyuncu-eleme | bilge-soru | bitti
      tahminModu: false,
      oyuncuGizli: null,
      bilgeGizli: null,
      kapali: new Set(),
      bilgeAdaylar: ada.kartlar.map(k => k.id),
      sorulanlar: new Map(), // soru id → cevap
      bilgeSorulanlar: new Set(),
      soruSayfa: 0,
      aktifSoru: null,
      bilgeAktifSoru: null,
      kazanan: null
    };
    el.title.textContent = ada.kisa;
    el.sub.textContent = `${durak.kisa} · ${ada.kartlar.length} kart`;
    el.rivalName.textContent = 'Bilge';
    el.timer.hidden = true;
    macGorunumu();
    if (!dialog.open) dialog.showModal();
    bilgePoz('neutral', true);
    konus(DUELLO_SESLER.secim, '', ada.nazikBilge);
    ciz();
  }

  function soloKartTikla(kart, btn) {
    if (st.asama === 'secim') {
      efekt('correct', { gain: 0.45 });
      st.oyuncuGizli = kart;
      st.bilgeGizli = st.ada.kartlar[Math.floor(Math.random() * st.ada.kartlar.length)];
      st.asama = 'oyuncu-soru';
      bilgePoz('happy', false);
      konus(DUELLO_SESLER.basla, '', st.ada.nazikBilge);
      ciz();
      return;
    }
    if (st.tahminModu && st.asama === 'oyuncu-soru') {
      if (!st.kapali.has(kart.id)) tahminOnayla(kart, () => soloTahmin(kart));
      return;
    }
    if (st.asama === 'oyuncu-eleme') elemeTikla(kart, btn);
  }

  function tahminOnayla(kart, yap) {
    efekt('tap');
    const kimin = st.mod === 'solo' ? 'Bilge’nin' : 'Rakibinin';
    onaySor(`${kimin} kartı bu mu?<br>${kart.ad}`, G.ciz(kart.gorsel[0], kart.gorsel[1]),
      `Yanlışsa sıra ${st.mod === 'solo' ? 'Bilge’ye' : 'rakibine'} geçer.`, 'Vazgeç', 'Evet, eminim', yap);
  }

  function soloTahmin(kart) {
    st.tahminModu = false;
    if (kart.id === st.bilgeGizli.id) { soloBitir('oyuncu'); return; }
    efekt('retry');
    st.kapali.add(kart.id);
    st.asama = 'bilge-soru';
    bilgeSoruSec(`Hayır, benim kartım ${kart.ad} değildi!`);
    ciz();
  }

  function soloSoruSor(soru) {
    efekt('tap');
    const cevap = Boolean(st.bilgeGizli.oz[soru.id]);
    st.sorulanlar.set(soru.id, cevap);
    st.aktifSoru = { soru, cevap };
    st.asama = 'oyuncu-eleme';
    bilgePoz(cevap ? 'happy' : 'neutral', false);
    konus(cevap ? soru.evet : soru.hayir, elemeNotu(), true);
    ciz();
  }

  /* Turning the cards down (Bilge and online): only the cards that do not fit the answer turn; one that fits shakes. */
  function elemeBilgi() {
    if (!st) return null;
    if (st.mod === 'solo') return st.asama === 'oyuncu-eleme' ? st.aktifSoru : null;
    if (!st.onlineEleme || st.sonBilgi?.tur !== 'soru') return null;
    const soru = st.ada.sorular.find(s => s.id === st.sonBilgi.soruId);
    return soru ? { soru, cevap: st.sonBilgi.cevap } : null;
  }
  function uymayanlar(bilgi = elemeBilgi()) {
    if (!bilgi) return [];
    return st.ada.kartlar.filter(k => !st.kapali.has(k.id) && Boolean(k.oz[bilgi.soru.id]) !== bilgi.cevap);
  }
  function elemeNotu() {
    const n = uymayanlar().length;
    return n ? `Uymayan ${n} kart kaldı.` : 'Uymayan kart kalmadı.';
  }
  function elemeTikla(kart, btn) {
    if (st.kapali.has(kart.id)) return;
    const { soru } = elemeBilgi();
    if (!uymayanlar().some(k => k.id === kart.id)) {
      efekt('retry', { gain: 0.45 });
      titret(btn);
      konus(DUELLO_SESLER.kartKalmali, soru.ipucu || '', st.ada.nazikBilge);
      return;
    }
    kapat(kart);
  }
  function kapat(kart) {
    st.kapali.add(kart.id);
    efekt('pop', { gain: 0.45 });
    const { soru, cevap } = elemeBilgi();
    st.elenenSoru = soru.id;
    if (uymayanlar().length) konus(cevap ? soru.evet : soru.hayir, elemeNotu());
    else {
      efekt('correct');
      konus(DUELLO_SESLER.elemeBitti, 'Hepsini kapattın.', true);
      if (st.mod === 'solo') bilgePoz('excited', false);
      ifadePatlat('🎉');
    }
    if (st.mod === 'online') O.odaGonder({ tur: 'acikSayi', sayi: st.ada.kartlar.length - st.kapali.size });
    cizTahta();
    cizTepsi();
  }
  function titret(btn) {
    btn.classList.remove('is-shake');
    void btn.offsetWidth;
    btn.classList.add('is-shake');
  }

  // once: what is said before the question (a wrong guess of the child)
  function bilgeSoruSec(once = '') {
    const kalanlar = st.ada.kartlar.filter(k => st.bilgeAdaylar.includes(k.id));
    // Şampiyonluk: with two cards left Bilge takes the chance.
    if (kalanlar.length <= 1 || (kalanlar.length === 2 && st.durak.zorluk === 'usta')) {
      const secilen = kalanlar[Math.floor(Math.random() * kalanlar.length)] || st.oyuncuGizli;
      st.bilgeAktifSoru = { tip: 'tahmin', kart: secilen };
      bilgePoz('excited', false);
      konus(`Buldum! Senin gizli kartın bu mu: ${secilen.ad}?`, once, true, DUELLO_SESLER.bilgeTahmin);
      return;
    }
    // Bilge asks what splits the cards left; Dostluk often asks in vain, Dedektif now and then, Şampiyonluk never.
    const yeni = st.ada.sorular.filter(s => !st.bilgeSorulanlar.has(s.id));
    const fark = s => Math.abs(2 * kalanlar.filter(k => k.oz[s.id]).length - kalanlar.length);
    const bolen = yeni.filter(s => fark(s) < kalanlar.length).sort((a, b) => fark(a) - fark(b));
    const bos = yeni.filter(s => fark(s) === kalanlar.length);
    const rast = liste => liste[Math.floor(Math.random() * liste.length)];
    const z = st.durak.zorluk;
    const secilen = !bolen.length ? rast(yeni.length ? yeni : st.ada.sorular)
      : z === 'usta' ? bolen[0]
      : bos.length && Math.random() < (z === 'nazik' ? 0.4 : 0.1) ? rast(bos)
      : z === 'akilli' && Math.random() < 0.6 ? bolen[0] : rast(bolen);
    st.bilgeSorulanlar.add(secilen.id);
    st.bilgeAktifSoru = { tip: 'soru', soru: secilen };
    bilgePoz('neutral', false);
    konus(secilen.bilgeSoru, once || `Kartına bak: ${st.oyuncuGizli.ad}`, true);
  }

  const kalanNotu = () => st.mod === 'solo' ? `Bilge’nin ${st.bilgeAdaylar.length} kartı kaldı.` : `Rakibinin ${st.rakipKalan} kartı kaldı.`;

  function bilgeCevapla(oyuncuEvet) {
    if (!st.bilgeAktifSoru) return;
    if (st.bilgeAktifSoru.tip === 'tahmin') {
      const dogru = st.bilgeAktifSoru.kart.id === st.oyuncuGizli.id;
      if (dogru && oyuncuEvet) { soloBitir('bilge'); return; }
      if (!dogru && !oyuncuEvet) {
        efekt('correct');
        st.bilgeAdaylar = st.bilgeAdaylar.filter(id => id !== st.bilgeAktifSoru.kart.id);
        st.asama = 'oyuncu-soru';
        konus(DUELLO_SESLER.bilgeYanildi, kalanNotu(), true);
        ciz();
        return;
      }
      efekt('retry');
      konus(`Bir daha bakalım! Senin kartın: ${st.oyuncuGizli.ad}.`, '', true, DUELLO_SESLER.ipucuKart);
      return;
    }
    const { soru } = st.bilgeAktifSoru;
    const gercek = Boolean(st.oyuncuGizli.oz[soru.id]);
    if (oyuncuEvet !== gercek) {
      efekt('retry');
      konus(gercek ? `Bir daha bakalım! ${st.oyuncuGizli.ad} için cevap "Evet".` : `Bir daha bakalım! ${st.oyuncuGizli.ad} için cevap "Hayır".`, '', true,
        gercek ? DUELLO_SESLER.ipucuEvet : DUELLO_SESLER.ipucuHayir);
      return;
    }
    efekt('correct', { gain: 0.45 });
    st.bilgeAdaylar = st.bilgeAdaylar.filter(id => Boolean(st.ada.kartlar.find(k => k.id === id)?.oz[soru.id]) === gercek);
    st.asama = 'oyuncu-soru';
    st.bilgeAktifSoru = null;
    bilgePoz('happy', false);
    konus('Anlaşıldı! Sıra sende!', kalanNotu(), st.ada.nazikBilge, DUELLO_SESLER.bilgeEledi);
    ciz();
  }

  const elSay = kim => st.eller.filter(e => e === kim).length;

  // The end of a hand; the record and the fish only at the end of the match.
  function soloBitir(kazanan) {
    st.asama = 'bitti';
    st.kazanan = kazanan;
    st.eller.push(kazanan);
    const macBitti = elSay(kazanan) >= st.durak.hedef;
    bilgePoz(kazanan === 'oyuncu' ? 'excited' : 'happy', false);
    if (!macBitti) {
      efekt(kazanan === 'oyuncu' ? 'victory' : 'retry');
      ciz();
      elSonuGoster(kazanan === 'oyuncu');
      return;
    }
    const pid = window.activeProfile?.id;
    let yeniOdul = null;
    let adaYeniBitti = false;

    if (kazanan === 'oyuncu' && pid) {
      efekt('victory');
      const k = kayitOku(pid);
      k.mac++;
      k.galibiyet.bilge++;
      if (!Array.isArray(k.durak[st.ada.id])) k.durak[st.ada.id] = [false, false, false];
      k.durak[st.ada.id][st.durakIdx] = true;
      if (k.durak[st.ada.id].every(Boolean) && !k.bitti[st.ada.id]) {
        k.bitti[st.ada.id] = true;
        adaYeniBitti = true;
        if (typeof akvaryum !== 'undefined' && typeof akvaryum.odul === 'function') {
          yeniOdul = akvaryum.odul({ anahtar: 'duello:' + st.ada.id + ':tamam', neden: 'Düello Adası · ' + st.ada.ad });
        }
      }
      kayitYaz(pid, k);
    } else if (pid) {
      efekt('retry');
      const k = kayitOku(pid);
      k.mac++;
      kayitYaz(pid, k);
    }
    sonucGoster(kazanan === 'oyuncu', st.oyuncuGizli, st.bilgeGizli, 'Bilge', yeniOdul, adaYeniBitti);
    ciz();
  }

  /* ---------- Online Çok Oyunculu ----------
     Always the whole deck (20 cards, 12 questions); the match goes to the first with d.hedef hands. */
  const onlineAda = adaId => V.desteKes(V.adaBul(adaId) || V.ADALAR[0], V.DURAKLAR[V.DURAKLAR.length - 1]);
  const AYRILDI_BEKLE = 6000; // ms: a phone that loses its connection for a moment is not a player who left
  let ayrildiId = null;

  function onlineBaslat(odaKodu, adaId) {
    buildDialog();
    clearInterval(timerId); timerId = null;
    clearTimeout(ayrildiId); ayrildiId = null;
    overlayKapat();
    const ada = onlineAda(adaId);
    st = {
      mod: 'online',
      baglandi: false, // the first state message has come
      hedef: 1,
      macBitti: true,
      rakipAyrildi: false,
      odaKodu,
      ada,
      onlineDurum: 'bekliyor',
      onlineEleme: false,
      sira: null,
      tahminModu: false,
      oyuncuGizli: null,
      rakipGizli: null,
      rakipAd: 'Rakip',
      rakipIkon: '🦉',
      rakipKalan: ada.kartlar.length,
      kapali: new Set(),
      sorulanlar: new Map(),
      eller: [],
      soruSayfa: 0,
      sonBilgi: null,
      siraBitis: 0,
      saatFark: 0,
      rovansBen: false,
      rovansRakip: false,
      hamle: 0,
      kazanan: null,
      sonucGosterildi: false
    };
    sonBilgiAnahtar = '';
    el.title.textContent = ada.kisa;
    el.sub.textContent = '🌐 Oda ' + odaKodu;
    macGorunumu();
    if (!dialog.open) dialog.showModal();
    rakipPoz('🦉');
    konus('Odaya bağlanılıyor…');
    ciz();

    O.baglanOda(odaKodu, adaId, {
      onDurum: onlineDurumIsle,
      onIfade: msg => { if (msg.kim === 'rakip') ifadePatlat(msg.emoji); else efekt('pop', { gain: 0.25 }); },
      onHata: m => konus(m || 'Bağlantı sorunu oluştu.'),
      onKoptu: () => { if (st?.mod === 'online') konus('Bağlantı koptu, yeniden bağlanılıyor…'); }
    });
    timerId = setInterval(zamanlayiciGuncelle, 500);
  }

  function zamanlayiciGuncelle() {
    if (!st || st.mod !== 'online' || st.onlineDurum !== 'oyunda' || !st.siraBitis) {
      el.timer.hidden = true; return;
    }
    const kalan = Math.max(0, Math.ceil((st.siraBitis - (Date.now() + st.saatFark)) / 1000));
    el.timer.textContent = kalan + ' sn';
    el.timer.classList.toggle('urgent', kalan <= 10);
    el.timer.hidden = false;
  }

  function onlineDurumIsle(d) {
    if (!st || st.mod !== 'online') return;
    if (d.simdi) st.saatFark = d.simdi - Date.now();
    if (!st.baglandi) {
      st.baglandi = true;
      st.ada = onlineAda(d.adaId || st.ada.id); // the room's own deck: a quick match may bring another of the same grade
      el.title.textContent = st.ada.kisa;
    }
    st.hedef = d.hedef || 1;
    st.macBitti = d.macBitti !== false;
    st.eller = (d.eller || []).map(e => (e === 'ben' ? 'oyuncu' : 'rakip'));
    const oncekiDurum = st.onlineDurum;
    st.onlineDurum = d.durum;
    st.sira = d.sira;
    st.hamle = d.hamle || 0;
    st.siraBitis = d.siraBitis || 0;
    if (st.sira !== 'ben') st.tahminModu = false;
    st.rakipAd = d.rakipAd || 'Rakip bekleniyor';
    st.rakipIkon = d.rakipIkon || '🦉';
    st.rakipKalan = d.rakipKalan ?? st.ada.kartlar.length;
    st.rovansBen = Boolean(d.benimRovans);
    st.rovansRakip = Boolean(d.rakipRovans);
    if (d.benimGizli) st.oyuncuGizli = st.ada.kartlar.find(k => k.id === d.benimGizli) || null;
    if (d.rakipGizli) st.rakipGizli = st.ada.kartlar.find(k => k.id === d.rakipGizli) || null;

    if (oncekiDurum === 'bitti' && d.durum === 'secim') {
      st.kapali.clear();
      st.sorulanlar.clear();
      st.oyuncuGizli = null;
      st.rakipGizli = null;
      st.onlineEleme = false;
      st.tahminModu = false;
      st.sonucGosterildi = false;
      overlayKapat();
    }

    el.rivalName.textContent = d.rakipVar ? st.rakipAd : 'Rakip bekleniyor';
    rakipPoz(d.rakipVar ? st.rakipIkon : '⏳');

    let haber = ''; // said once, in place of "Sıra sende"
    const yeniAnahtar = d.sonBilgi ? JSON.stringify(d.sonBilgi) + ':' + d.sira : '';
    if (d.sonBilgi && yeniAnahtar !== sonBilgiAnahtar) {
      sonBilgiAnahtar = yeniAnahtar;
      const sonEleme = elemeBilgi();
      st.sonBilgi = d.sonBilgi;
      // The time ran out while the cards were being turned down: the rest turn by themselves, the board stays true.
      const kalanEleme = st.onlineEleme && d.sonBilgi.tur === 'sureDoldu' ? uymayanlar(sonEleme) : [];
      kalanEleme.forEach(k => st.kapali.add(k.id));
      // The same sonBilgi comes again when the turn passes (the key holds sira): the elimination is only for the asker,
      // while the turn is still theirs (after "Sırayı Ver" or a timeout it must not come back).
      st.onlineEleme = false;
      if (d.sonBilgi.tur === 'soru') {
        const benSordum = d.sonBilgi.kim === d.ben;
        if (benSordum && d.sira === 'ben') {
          st.onlineEleme = true;
          st.sorulanlar.set(d.sonBilgi.soruId, d.sonBilgi.cevap);
          efekt(d.sonBilgi.cevap ? 'correct' : 'pop', { gain: 0.45 });
          konus(d.sonBilgi.cevapYazi, elemeNotu());
        } else if (!benSordum) {
          konus(`${st.rakipAd} sordu: "${d.sonBilgi.soru}" → ${d.sonBilgi.cevap ? 'Evet' : 'Hayır'}`);
        }
      } else if (d.sonBilgi.tur === 'tahmin' && !d.sonBilgi.dogru) {
        const kart = st.ada.kartlar.find(k => k.id === d.sonBilgi.kartId);
        const benYaptim = d.sonBilgi.kim === d.ben;
        if (benYaptim && kart) st.kapali.add(kart.id);
        haber = benYaptim ? `Yanlış tahmin! ${kart?.ad || ''} değildi. Sıra rakipte.` : `${st.rakipAd} yanlış tahmin yaptı! Sıra sende.`;
      } else if (d.sonBilgi.tur === 'sureDoldu') {
        haber = d.sira === 'ben' ? 'Rakibinin süresi doldu! Sıra sende.' : 'Süren doldu! Sıra rakibinde.';
      }
    }

    if (d.durum === 'bekliyor') {
      konus(`Oda kodun: ${st.odaKodu}`, 'Arkadaşın bu kodu girince düello başlar!');
    } else if (d.durum === 'secim') {
      if (!st.oyuncuGizli) konus(st.eller.length ? 'Yeni el! Tahtadan gizli kartını seç.' : 'Rakip hazır! Tahtadan gizli kartını seç.');
      else konus('Gizli kartın kilitlendi! Rakibin kartını seçmesi bekleniyor…');
    } else if (d.durum === 'oyunda' && haber) {
      konus(haber, kalanNotu());
    } else if (d.durum === 'oyunda' && !st.onlineEleme && st.sira === 'ben') {
      // What the opponent asked stays to be read under it.
      const soru = d.sonBilgi?.tur === 'soru' && d.sonBilgi.kim !== d.ben ? d.sonBilgi : null;
      konus(DUELLO_SESLER.siraSende, soru ? `${st.rakipAd} sordu: ${soru.soru} ${soru.cevap ? 'Evet' : 'Hayır'}.` : kalanNotu());
    } else if (d.durum === 'oyunda' && !st.onlineEleme && (!d.sonBilgi?.soru || d.sonBilgi.kim === d.ben)) {
      konus(`${st.rakipAd} soru düşünüyor…`);
    }

    if (d.durum === 'bitti' && !st.sonucGosterildi) {
      st.sonucGosterildi = true;
      st.kazanan = d.kazanan;
      const kazandim = d.kazanan === 'ben';
      efekt(kazandim ? (st.macBitti ? 'victory' : 'correct') : 'retry');
      if (kazandim && st.macBitti && window.activeProfile?.id) {
        const k = kayitOku(window.activeProfile.id);
        k.mac++; k.galibiyet.online++;
        kayitYaz(window.activeProfile.id, k);
      }
      if (st.macBitti) sonucGoster(kazandim, st.oyuncuGizli, st.rakipGizli, st.rakipAd, null, false);
      else elSonuGoster(kazandim);
    }
    rovansDugmesi();
    ayrilmaIzle(Boolean(d.rakipVar && d.rakipBagli === false));

    ciz();
    zamanlayiciGuncelle();
  }

  // The button both players press after a hand: the next hand, or after the match a new one
  function rovansDugmesi() {
    const btn = st.onlineDurum === 'bitti' && overlayMod === 'sonuc' ? el.overlay.querySelector('#du-rematch-btn') : null;
    if (!btn) return;
    btn.textContent = st.rakipAyrildi ? 'Rakibin ayrıldı' : st.rovansBen ? '⏳ Rakip bekleniyor…'
      : !st.macBitti ? 'Sonraki ele geç ▶' : st.rovansRakip ? '🔁 Rakip rövanş istiyor!' : '🔁 Rövanş';
    btn.disabled = st.rakipAyrildi || st.rovansBen;
  }

  // The opponent's connection is gone: said after a few seconds, taken back when they return.
  function ayrilmaIzle(yok) {
    if (yok && !ayrildiId && !st.rakipAyrildi) {
      ayrildiId = setTimeout(() => {
        ayrildiId = null;
        if (!st || st.mod !== 'online') return;
        st.rakipAyrildi = true;
        el.rivalName.textContent = st.rakipAd + ' ayrıldı';
        if (st.onlineDurum === 'bitti') { rovansDugmesi(); return; }
        efekt('retry');
        overlayAc('ayrildi', `
          <h3>${st.rakipAd} oyundan ayrıldı</h3>
          <p>Geri dönerse düello kaldığı yerden sürer.</p>
          <div class="du-iki">
            <button type="button" class="du-btn-cream" id="du-wait">Biraz bekle</button>
            <button type="button" class="du-btn-honey" id="du-leave">Seçim ekranı</button>
          </div>`, modal => {
          modal.querySelector('#du-wait').onclick = () => { efekt('tap'); overlayKapat(); konus('Rakibinin geri dönmesi bekleniyor…'); };
          modal.querySelector('#du-leave').onclick = () => { efekt('tap'); secimEkraniAc(st?.ada?.id); };
        });
      }, AYRILDI_BEKLE);
    } else if (!yok) {
      clearTimeout(ayrildiId); ayrildiId = null;
      if (!st.rakipAyrildi) return;
      st.rakipAyrildi = false;
      if (overlayMod === 'ayrildi') overlayKapat();
      rovansDugmesi();
      if (st.onlineDurum !== 'bitti') konus(`${st.rakipAd} geri döndü!`, 'Düello kaldığı yerden sürüyor.');
    } else if (st.rakipAyrildi) el.rivalName.textContent = st.rakipAd + ' ayrıldı';
  }

  function onlineKartTikla(kart, btn) {
    if (!st.baglandi) return; // the server has not answered yet: a card chosen now would be lost
    if (st.onlineDurum === 'secim' || st.onlineDurum === 'bekliyor') {
      if (st.oyuncuGizli) return;
      efekt('correct', { gain: 0.45 });
      st.oyuncuGizli = kart;
      O.odaGonder({ tur: 'gizliSec', kartId: kart.id });
      ciz();
      return;
    }
    if (st.tahminModu && st.onlineDurum === 'oyunda' && st.sira === 'ben') {
      if (st.kapali.has(kart.id)) return;
      tahminOnayla(kart, () => {
        st.tahminModu = false;
        O.odaGonder({ tur: 'tahminEt', kartId: kart.id });
        ciz();
      });
      return;
    }
    if (st.onlineEleme) elemeTikla(kart, btn);
  }

  /* ---------- Çizim ---------- */
  // Choosing the secret card: before the first question of a hand.
  const secimde = () => (st.mod === 'solo' ? st.asama === 'secim'
    : !st.oyuncuGizli && (st.onlineDurum === 'bekliyor' || st.onlineDurum === 'secim'));
  const ADIMLAR = ['Soru sor', 'Kartları kapat', 'Cevap ver'];

  function ciz() {
    if (!st) return;
    const g = st.oyuncuGizli;
    el.secretSlot.innerHTML = g
      ? `<span class="du-secret-mini-art">${G.ciz(g.gorsel[0], g.gorsel[1])}</span><span class="du-secret-label">Senin kartın</span>`
      : '';
    el.secretSlot.hidden = !g;

    const hedef = st.mod === 'solo' ? st.durak.hedef : st.hedef;
    el.skor.hidden = hedef < 2;
    if (hedef > 1) {
      const [rakip, rakipAd] = st.mod === 'solo' ? ['bilge', 'Bilge'] : ['rakip', 'Rakip'];
      const nokta = (kim, sinif) => Array.from({ length: hedef }, (_, i) => `<i class="${i < elSay(kim) ? sinif : ''}"></i>`).join('');
      el.skor.innerHTML = `Sen <span>${nokta('oyuncu', 'is-ben')}</span><span>${nokta(rakip, 'is-rakip')}</span> ${rakipAd}`;
      el.skor.setAttribute('aria-label', `Sen ${elSay('oyuncu')}, ${rakipAd} ${elSay(rakip)}`);
    }

    const online = st.mod === 'online';
    const adim = secimde() || (online ? st.onlineDurum !== 'oyunda' : st.asama === 'bitti') ? -1
      : elemeBilgi() ? 1 : (online ? st.sira !== 'ben' : st.asama === 'bilge-soru') ? 2 : 0;
    el.steps.hidden = adim < 0;
    el.steps.innerHTML = ADIMLAR.map((ad, i) => `<li class="${i === adim ? 'is-now' : i < adim ? 'is-done' : ''}">${i < adim ? '✓' : i + 1} ${online && i === 2 ? 'Rakipte' : ad}</li>`).join('');

    cizTahta();
    cizTepsi();
  }

  // The cards are made once for a deck and only change after that, so they turn with their animation and keep the focus.
  let tahtaAda = null;
  function cizTahta() {
    const kartlar = st.ada.kartlar;
    if (tahtaAda !== st.ada || el.grid.children.length !== kartlar.length) {
      tahtaAda = st.ada;
      el.grid.dataset.kart = kartlar.length;
      el.grid.replaceChildren(...kartlar.map(k => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isimHtml = st.ada.etiketGizle ? '' : `<span class="du-card-name${/\S{10}/.test(k.ad) ? ' is-uzun' : ''}">${k.ad}</span>`;
        btn.innerHTML = `<span class="du-card-inner">
          <span class="du-card-face du-card-front"><span class="du-card-art">${G.ciz(k.gorsel[0], k.gorsel[1])}</span>${isimHtml}<span class="du-secret-pin">✓</span></span>
          <span class="du-card-face du-card-back"><img src="islands/duello/gorseller/kepenk.webp?v=1" alt="" draggable="false"></span>
        </span>`;
        btn.onclick = () => st.mod === 'solo' ? soloKartTikla(k, btn) : onlineKartTikla(k, btn);
        return btn;
      }));
    }
    const kimin = st.mod === 'solo' ? 'Bilge’nin' : 'Rakibinin';
    el.openChip.textContent = `${kartlar.length - st.kapali.size} kart açık`;
    el.boardHeading.textContent = secimde() ? 'Gizli kartını seç' : st.tahminModu ? `${kimin} kartına dokun` : `${kimin} kartı hangisi?`;
    el.boardPanel.classList.toggle('is-guess-mode', Boolean(st.tahminModu));
    // Dostluk shows which cards do not fit; in the others the child finds them.
    const parlayan = st.mod === 'solo' && st.durak.parlar ? new Set(uymayanlar().map(k => k.id)) : new Set();
    kartlar.forEach((k, i) => {
      const btn = el.grid.children[i];
      const kapali = st.kapali.has(k.id);
      const gizli = st.oyuncuGizli?.id === k.id;
      btn.className = 'du-card' + (kapali ? ' is-down' : '') + (gizli ? ' is-secret' : '') + (parlayan.has(k.id) ? ' is-suggest' : '');
      btn.setAttribute('aria-label', k.ad + (kapali ? ' (kapalı)' : '') + (gizli ? ' (senin kartın)' : ''));
    });
  }

  // How many questions the panel holds: a phone 4, a phone on its side 6, a larger screen all of them.
  function soruSayfaBoyu() {
    if (window.matchMedia('(orientation: landscape)').matches) return window.innerHeight < 520 ? 6 : 12;
    return window.innerWidth < 640 ? 4 : 6;
  }

  function ifadeSatiri() {
    const satir = document.createElement('div');
    satir.className = 'du-emote-row';
    satir.innerHTML = ['👍', '👏', '😮', '🦉'].map(e => `<button type="button" class="du-emote-btn" data-em="${e}">${e}</button>`).join('');
    satir.querySelectorAll('button').forEach(b => {
      b.onclick = () => { efekt('pop', { gain: 0.35 }); O.odaGonder({ tur: 'ifade', emoji: b.dataset.em }); };
    });
    return satir;
  }

  function cizTepsi() {
    const online = st.mod === 'online';
    const yaz = (html, sinif = '') => { el.tray.innerHTML = html; el.tray.className = 'du-parchment du-tray ' + sinif; };
    el.tray.hidden = false;

    if (secimde()) {
      yaz(`<p class="du-tray-note">Rakibinin bulmaya çalışacağı kartı tahtadan seç.</p>${online ? `<div class="du-big-code is-small">Oda ${st.odaKodu}</div>` : ''}`);
      return;
    }
    if (online && (st.onlineDurum === 'bekliyor' || st.onlineDurum === 'secim')) {
      yaz(`<div class="du-big-code">${st.odaKodu}</div>
        <p class="du-tray-note">${st.onlineDurum === 'bekliyor' ? 'Arkadaşının oda kodunu girmesi bekleniyor…' : 'Rakibin gizli kartını seçiyor…'}</p>`);
      return;
    }
    if (online ? st.onlineDurum === 'bitti' : st.asama === 'bitti') { yaz(''); el.tray.hidden = true; return; }

    // Bilge asks
    if (!online && st.asama === 'bilge-soru') {
      const tahmin = st.bilgeAktifSoru?.tip === 'tahmin';
      yaz(`<div class="du-tray-head"><strong>${tahmin ? 'Bilge doğru mu bildi?' : 'Bilge’ye cevap ver'}</strong></div>
        <div class="du-iki du-yn-row">
          <button type="button" class="du-btn-green" id="du-ans-yes">✓ Evet</button>
          <button type="button" class="du-btn-coral" id="du-ans-no">✕ Hayır</button>
        </div>`);
      el.tray.querySelector('#du-ans-yes').onclick = () => bilgeCevapla(true);
      el.tray.querySelector('#du-ans-no').onclick = () => bilgeCevapla(false);
      return;
    }

    // The cards are being turned down
    const eleme = elemeBilgi();
    if (eleme) {
      const kalan = uymayanlar(eleme).length;
      // The counter: how many cards are still to be turned down; it drops with every card.
      const kapanan = st.elenenSoru === eleme.soru.id; // the child has turned a card for this question
      yaz(`<div class="du-cevap ${eleme.cevap ? 'is-evet' : 'is-hayir'}${kapanan ? '' : ' is-yeni'}">
          <div><strong>${eleme.cevap ? '✓ EVET' : '✕ HAYIR'}</strong><span>${eleme.soru.soru}</span></div>
          <div class="du-sayac${kalan ? '' : ' is-bitti'}" aria-live="polite"><b>${kalan || '✓'}</b><small>${kalan ? 'kart kapat' : kapanan ? 'Harika!' : 'Kapanacak kart yok'}</small></div>
        </div>
        <button type="button" class="du-btn-honey" id="du-turn-done" ${kalan ? 'disabled' : ''}>Devam ▶</button>`);
      el.tray.querySelector('#du-turn-done').onclick = () => {
        efekt('tap');
        if (online) {
          st.onlineEleme = false;
          O.odaGonder({ tur: 'elemeTamam' });
        } else {
          st.asama = 'bilge-soru';
          bilgeSoruSec();
        }
        ciz();
      };
      return;
    }

    if (online && st.sira !== 'ben') {
      yaz(`<p class="du-tray-note">⏳ ${st.rakipAd} oynuyor. Sen de sıradaki sorunu düşün.</p>`);
      el.tray.append(ifadeSatiri());
      return;
    }

    if (st.tahminModu) {
      yaz(`<p class="du-tray-note">${st.mod === 'solo' ? 'Bilge’nin' : 'Rakibinin'} kartı sence hangisi? Ona dokun.</p>
        <button type="button" class="du-btn-cream" id="du-guess-cancel">Vazgeç, soru sor</button>`);
      el.tray.querySelector('#du-guess-cancel').onclick = () => { efekt('tap'); st.tahminModu = false; ciz(); };
      return;
    }

    // The questions, a page at a time; one already asked shows its answer
    const sorular = st.ada.sorular;
    st.sayfaBoyu = soruSayfaBoyu();
    const sayfa = Math.max(1, Math.ceil(sorular.length / st.sayfaBoyu));
    st.soruSayfa = Math.min(st.soruSayfa, sayfa - 1);
    const dilim = sorular.slice(st.soruSayfa * st.sayfaBoyu, (st.soruSayfa + 1) * st.sayfaBoyu);
    yaz(`<div class="du-tray-head"><strong>Bir soru seç</strong>${sayfa > 1 ? `<span class="du-pager">
          <button type="button" class="du-page-btn" id="du-prev" aria-label="Önceki sorular" ${st.soruSayfa ? '' : 'disabled'}>◀</button>
          <span>${st.soruSayfa + 1} / ${sayfa}</span>
          <button type="button" class="du-page-btn" id="du-next" aria-label="Sonraki sorular" ${st.soruSayfa < sayfa - 1 ? '' : 'disabled'}>▶</button></span>` : ''}</div>
      <div class="du-q-grid">${dilim.map(s => {
        const cevap = st.sorulanlar.get(s.id);
        return `<button type="button" class="du-q-btn${cevap === undefined ? '' : ' is-asked'}" data-soru="${s.id}" ${cevap === undefined ? '' : 'disabled'}>
          <span class="du-q-ico">${s.ikonSvg ? G.ikon(s.ikonSvg) : (s.ikon || '❓')}</span><span class="du-q-body">${s.soru}</span>
          ${cevap === undefined ? '' : `<span class="du-q-ans ${cevap ? 'is-evet' : 'is-hayir'}">${cevap ? 'Evet' : 'Hayır'}</span>`}</button>`;
      }).join('')}</div>
      <button type="button" class="du-btn-coral" id="du-guess">Kartı buldum! Tahmin et</button>`, 'is-soru');
    el.tray.querySelectorAll('[data-soru]').forEach(b => {
      b.onclick = () => {
        const s = sorular.find(x => x.id === b.dataset.soru);
        if (!online) { soloSoruSor(s); return; }
        efekt('tap');
        O.odaGonder({ tur: 'soruSor', soruId: s.id });
      };
    });
    const cevir = yon => { efekt('tap'); st.soruSayfa += yon; cizTepsi(); };
    if (sayfa > 1) {
      el.tray.querySelector('#du-prev').onclick = () => cevir(-1);
      el.tray.querySelector('#du-next').onclick = () => cevir(1);
    }
    el.tray.querySelector('#du-guess').onclick = () => { efekt('tap'); st.tahminModu = true; ciz(); };
  }

  /* ---------- Sonuç Penceresi + Akvaryum Ödülü ---------- */
  const kartHtml = (k, label) => k
    ? `<div class="du-reveal-card">${G.ciz(k.gorsel[0], k.gorsel[1])}<small>${label}</small><strong>${k.ad}</strong></div>`
    : '';
  const kartlarHtml = (benim, rakip, rakipAd) =>
    `<div class="du-reveal-row">${kartHtml(benim, 'Senin kartın')}${kartHtml(rakip, rakipAd + ' kartı')}</div>`;

  // Fewer questions, more stars: 3 for as few as halving the cards takes (12 and 16 cards: 4, 20 cards: 5), 2 for two more.
  function yildizHtml() {
    const n = st.sorulanlar.size;
    const enAz = Math.ceil(Math.log2(st.ada.kartlar.length));
    const y = n <= enAz ? 3 : n <= enAz + 2 ? 2 : 1;
    return `<div class="du-yildiz" aria-label="${y} yıldız">${[1, 2, 3].map(i => `<span class="${i <= y ? 'is-on' : ''}">★</span>`).join('')}</div>
      <p>Kartı ${n} soruyla buldun.${y < 3 ? ` ${enAz} soruda bulursan 3 yıldız!` : ''}</p>`;
  }
  const ellerHtml = () => (st.durak?.hedef || st.hedef) > 1
    ? `<div class="du-eller">${st.eller.map((e, i) => `<span class="${e === 'oyuncu' ? 'is-ben' : 'is-rakip'}">${i + 1}. el: ${e === 'oyuncu' ? 'Sen' : e === 'bilge' ? 'Bilge' : 'Rakip'}</span>`).join('')}</div>`
    : '';

  // Between two hands of a match
  function elSonuGoster(kazandim) {
    const { ada, durakIdx, durak, eller } = st;
    const solo = st.mod === 'solo';
    if (kazandim || solo) seslendir(kazandim ? DUELLO_SESLER.elKazandin : DUELLO_SESLER.elBilge);
    overlayAc('sonuc', `
      <h3>${kazandim ? 'Bu eli sen kazandın!' : `Bu eli ${solo ? 'Bilge' : st.rakipAd} aldı!`}</h3>
      ${kazandim ? yildizHtml() : '<p>İki el alan düelloyu kazanır.</p>'}
      ${kartlarHtml(st.oyuncuGizli, solo ? st.bilgeGizli : st.rakipGizli, solo ? 'Bilge’nin' : 'Rakibinin')}
      ${ellerHtml()}
      <button type="button" class="du-btn-honey" id="${solo ? 'du-next-hand' : 'du-rematch-btn'}">${eller.length === 2 ? 'Son ele geç' : 'Sonraki ele geç'} ▶</button>`, modal => {
      if (solo) modal.querySelector('#du-next-hand').onclick = () => { efekt('start'); elBaslat(ada, durakIdx, durak, eller); };
      else rovansBagla(modal);
    });
  }

  function rovansBagla(modal) {
    const btn = modal.querySelector('#du-rematch-btn');
    if (btn) btn.onclick = () => {
      btn.disabled = true; btn.textContent = '⏳ Rakip bekleniyor…';
      O.odaGonder({ tur: 'tekrarOyna' });
    };
  }

  function sonucGoster(kazandim, benim, rakip, rakipAd, odul, adaBitti) {
    const solo = st.mod === 'solo';
    const html = `
      <h3>${kazandim ? 'Düelloyu kazandın!' : `Bu düelloyu ${rakipAd} kazandı!`}</h3>
      ${kazandim && solo ? yildizHtml() : ''}
      ${adaBitti ? '<p>🏁 Bu destenin 3 zorluğunu da bitirdin!</p>' : kazandim ? '' : '<p>Bir sonraki düelloda sen kazanabilirsin!</p>'}
      ${kartlarHtml(benim, rakip, solo ? 'Bilge’nin' : 'Rakibinin')}
      ${ellerHtml()}
      <div id="du-reward-slot"></div>
      <div class="du-iki">
        <button type="button" class="du-btn-cream" id="du-back-map">Seçim ekranı</button>
        ${solo
          ? `<button type="button" class="du-btn-honey" id="du-again-btn">${kazandim && st.durakIdx < 2 ? 'Sonraki zorluk ▶' : 'Tekrar oyna'}</button>`
          : `<button type="button" class="du-btn-honey" id="du-rematch-btn">🔁 Rövanş</button>`}
      </div>`;
    if (kazandim) seslendir(adaBitti ? DUELLO_SESLER.kazandinAda : DUELLO_SESLER.kazandinDurak);
    else if (st.mod === 'solo') seslendir(DUELLO_SESLER.bilgeKazandi);
    overlayAc('sonuc', html, modal => {
      if (odul && typeof akvaryum !== 'undefined' && typeof akvaryum.kart === 'function') {
        modal.querySelector('#du-reward-slot').innerHTML = akvaryum.kart([odul]); // kart() returns HTML text
      }
      modal.querySelector('#du-back-map').onclick = () => { efekt('tap'); secimEkraniAc(st?.ada?.id); };
      const again = modal.querySelector('#du-again-btn');
      if (again) again.onclick = () => {
        const nextDurak = kazandim && st.durakIdx < 2 ? st.durakIdx + 1 : st.durakIdx;
        soloBaslat(st.ada.id, nextDurak);
      };
      rovansBagla(modal);
    });
  }

  /* ---------- Düello Seçim Ekranı (#du-hub): 5 sınıf × 3 deste, 3 zorluk, online; hepsi açık ---------- */
  const SINIFLAR = [
    { deger: 'Okul öncesi', ad: 'Okul Öncesi' },
    { deger: '1. sınıf', ad: '1. sınıf' },
    { deger: '2. sınıf', ad: '2. sınıf' },
    { deger: '3. sınıf', ad: '3. sınıf' },
    { deger: '4. sınıf', ad: '4. sınıf' }
  ];
  const ZORLUK_SIMGE = ['🦉', '🔎', '🏆'];

  function macGorunumu() {
    gorunum = 'mac';
    dialog.classList.remove('is-hub');
    el.hub.hidden = true;
    el.body.hidden = false;
    el.codeBadge.hidden = true;
  }

  function secimEkraniAc(adaId) {
    buildDialog();
    sesDurdur();
    O.aramaIptal();
    O.odaAyril();
    clearInterval(timerId); timerId = null;
    overlayKapat();
    st = null;
    const ada = adaId && V.adaBul(adaId);
    if (ada) { hubSinif = ada.sinif; seciliAdaId = ada.id; }
    if (!hubSinif || !SINIFLAR.some(s => s.deger === hubSinif)) {
      const g = window.activeProfile?.grade;
      hubSinif = SINIFLAR.some(s => s.deger === g) ? g : 'Okul öncesi';
    }
    gorunum = 'hub';
    dialog.classList.add('is-hub');
    el.hub.hidden = false;
    el.body.hidden = true;
    el.title.textContent = '⚔️ Düello Adası';
    el.sub.textContent = 'Konunu ve rakibini seç · Tüm bölümler açık';
    el.skor.hidden = true;
    el.timer.hidden = true;
    const kod = O.kodYazi(window.activeProfile?.kod || '');
    el.codeBadge.textContent = kod ? '🔑 ' + kod : '';
    el.codeBadge.hidden = !kod;
    if (!dialog.open) dialog.showModal();
    cizHub();
  }

  function cizHub(odakSec) {
    const kayit = kayitOku(window.activeProfile?.id);
    const desteler = V.sinifAdalari(hubSinif);
    if (!desteler.some(a => a.id === seciliAdaId)) seciliAdaId = desteler[0]?.id || V.ADALAR[0].id;
    const secili = V.adaBul(seciliAdaId);
    const durakArr = id => (Array.isArray(kayit.durak[id]) ? kayit.durak[id] : [false, false, false]);
    const sArr = durakArr(secili.id);

    const sekmeler = SINIFLAR.map(s => `<button type="button" class="du-tab${s.deger === hubSinif ? ' is-on' : ''}" role="tab" aria-selected="${s.deger === hubSinif}" data-sinif="${s.deger}">${s.ad}</button>`).join('');
    const kartlar = desteler.map(a => {
      const arr = durakArr(a.id);
      const k0 = a.kartlar[0];
      const noktalar = V.DURAKLAR.map((d, n) => `<span class="du-dot${arr[n] ? ' is-done' : ''}" title="${d.kisa}">${arr[n] ? '✓' : ''}</span>`).join('');
      return `<button type="button" class="du-deck${a.id === seciliAdaId ? ' is-on' : ''}" data-deck="${a.id}" aria-pressed="${a.id === seciliAdaId}">
        <span class="du-deck-art">${k0 ? G.ciz(k0.gorsel[0], k0.gorsel[1]) : a.simge}</span>
        <span class="du-deck-info">
          <strong class="du-deck-name">${a.ad}</strong>
          <span class="du-deck-dots" aria-label="${arr.filter(Boolean).length} / 3 zorluk">${noktalar}</span>
          ${kayit.bitti[a.id] ? '<span class="du-deck-done">🏆 Tamamlandı</span>' : ''}
        </span>
      </button>`;
    }).join('');
    const zorluklar = V.DURAKLAR.map((d, n) => `<button type="button" class="du-diff${sArr[n] ? ' is-done' : ''}" data-zorluk="${n}">
        <span class="du-diff-ico">${ZORLUK_SIMGE[n] || d.simge}</span>
        <span class="du-diff-txt"><strong>${d.kisa}</strong><small>${V.desteKes(secili, d).kartlar.length} kart · ${d.hedef > 1 ? '2 el alan kazanır' : 'tek el'}</small></span>
        <span class="du-diff-tick">${sArr[n] ? '✓' : ''}</span>
      </button>`).join('');

    el.hub.innerHTML = `<div class="du-hub-in">
      <nav class="du-hub-tabs" role="tablist" aria-label="Sınıf">${sekmeler}</nav>
      <section class="du-deck-row" aria-label="Desteler">${kartlar}</section>
      <div class="du-play-row">
        <section class="du-parchment du-play-card">
          <h3 class="du-play-head">🦉 Bilge ile Oyna <small>${secili.ad}</small></h3>
          <div class="du-diff-row">${zorluklar}</div>
        </section>
        <section class="du-parchment du-play-card">
          <h3 class="du-play-head">👯 Arkadaşla Online Oyna <small>${secili.ad}</small></h3>
          <div class="du-online-grid">
            <button type="button" class="du-mode-card" id="du-h-create"><span class="du-mc-ico">🏠</span><span><strong>Oda Kur</strong><small>4 haneli kod al</small></span></button>
            <button type="button" class="du-mode-card" id="du-h-join"><span class="du-mc-ico">🔢</span><span><strong>Koda Katıl</strong><small>Arkadaşının kodunu tuşla</small></span></button>
            <button type="button" class="du-mode-card" id="du-h-quick"><span class="du-mc-ico">⚡</span><span><strong>Hızlı Rakip Bul</strong><small>${secili.sinif} kaptanlarıyla</small></span></button>
            <button type="button" class="du-mode-card" id="du-h-friend"><span class="du-mc-ico">🔑</span><span><strong>Oyuncu Kodu ile Çağır</strong><small>8 haneli kodla davet</small></span></button>
          </div>
          <p id="du-h-err" class="du-err du-hub-err" hidden></p>
        </section>
      </div>
    </div>`;

    const h = el.hub;
    h.querySelectorAll('[data-sinif]').forEach(b => {
      b.onclick = () => {
        if (b.dataset.sinif === hubSinif) return;
        efekt('tap');
        hubSinif = b.dataset.sinif;
        seciliAdaId = null;
        cizHub('[data-sinif="' + hubSinif + '"]');
      };
    });
    h.querySelectorAll('[data-deck]').forEach(b => {
      b.onclick = () => {
        efekt('tap');
        seciliAdaId = b.dataset.deck;
        cizHub('[data-deck="' + seciliAdaId + '"]');
      };
    });
    h.querySelectorAll('[data-zorluk]').forEach(b => {
      b.onclick = () => { efekt('start'); soloBaslat(seciliAdaId, Number(b.dataset.zorluk)); };
    });
    const hata = m => { const p = h.querySelector('#du-h-err'); p.textContent = m; p.hidden = false; };
    h.querySelector('#du-h-create').onclick = async () => {
      efekt('tap');
      try {
        const data = await O.odaKur(seciliAdaId);
        onlineBaslat(data.odaKodu, data.adaId);
      } catch (e) { hata(e.message || 'Oda kurulamadı.'); }
    };
    h.querySelector('#du-h-join').onclick = () => { efekt('tap'); odaKoduTusTakimiAc(); };
    h.querySelector('#du-h-quick').onclick = () => { efekt('tap'); hizliEslesAc(V.adaBul(seciliAdaId)); };
    h.querySelector('#du-h-friend').onclick = () => { efekt('tap'); oyuncuKoduTusTakimiAc(V.adaBul(seciliAdaId)); };
    if (odakSec) h.querySelector(odakSec)?.focus({ preventScroll: true });
  }

  /* ---------- Online Lobi ve TV Dostu Tuş Takımları ---------- */
  function varsayilanAdaId() {
    if (st?.ada?.id) return st.ada.id;
    if (seciliAdaId) return seciliAdaId;
    const liste = V.sinifAdalari(window.activeProfile?.grade || 'Okul öncesi');
    return liste[0]?.id || V.ADALAR[0].id;
  }

  function onlineMenuAc(adaId) {
    buildDialog();
    const seciliAda = V.adaBul(adaId || varsayilanAdaId()) || V.ADALAR[0];
    // With no match running, the selection screen stays underneath.
    if (!st || gorunum === 'hub') secimEkraniAc(seciliAda.id);
    const sinifAdalar = V.sinifAdalari(window.activeProfile?.grade || seciliAda.sinif);
    const kendiKod = O.kodYazi(window.activeProfile?.kod || '');
    overlayAc('online-menu', `
      <h3>👯 Online Düello</h3>
      <p>${kendiKod ? 'Senin Oyuncu Kodun: <b>' + kendiKod + '</b>' : 'Arkadaşınla gerçek zamanlı oyna!'}</p>
      <div class="du-row-center" id="du-deck-pills">
        ${sinifAdalar.map(a => `<button type="button" class="${a.id === seciliAda.id ? 'du-btn-honey' : 'du-btn-wood'}" data-ada="${a.id}" style="min-height:36px;font-size:12.5px;padding:4px 10px">${a.simge} ${a.kisa}</button>`).join('')}
      </div>
      <div class="du-mode-grid">
        <button type="button" class="du-mode-card" id="du-m-create"><span class="du-mc-ico">🏠</span><span><strong>Oda Kur (4 Haneli Kod)</strong><small>Kod al, yanındaki ya da uzaktaki arkadaşınla oyna</small></span></button>
        <button type="button" class="du-mode-card" id="du-m-join"><span class="du-mc-ico">🔢</span><span><strong>Oda Koduna Katıl</strong><small>Arkadaşının verdiği 4 haneli kodu tuşla</small></span></button>
        <button type="button" class="du-mode-card" id="du-m-quick"><span class="du-mc-ico">⚡</span><span><strong>Hızlı Rakip Bul</strong><small>${seciliAda.sinif} seviyesinden çevrimiçi kaptanla eşleş</small></span></button>
        <button type="button" class="du-mode-card" id="du-m-friend"><span class="du-mc-ico">🔑</span><span><strong>Oyuncu Kodu ile Çağır</strong><small>8 haneli oyuncu koduyla arkadaşını canlı davet et</small></span></button>
      </div>
      <p id="du-menu-err" class="du-err" hidden></p>
      <div class="du-row-center"><button type="button" class="du-btn-wood" id="du-menu-cancel">Vazgeç</button></div>
    `, modal => {
      let aktifAda = seciliAda;
      modal.querySelectorAll('[data-ada]').forEach(b => {
        b.onclick = () => { efekt('tap'); onlineMenuAc(b.dataset.ada); };
      });
      const hata = m => { const p = modal.querySelector('#du-menu-err'); p.textContent = m; p.hidden = false; };
      modal.querySelector('#du-m-create').onclick = async () => {
        efekt('tap');
        try {
          const data = await O.odaKur(aktifAda.id);
          onlineBaslat(data.odaKodu, data.adaId);
        } catch (e) { hata(e.message || 'Oda kurulamadı.'); }
      };
      modal.querySelector('#du-m-join').onclick = () => { efekt('tap'); odaKoduTusTakimiAc(); };
      modal.querySelector('#du-m-quick').onclick = () => { efekt('tap'); hizliEslesAc(aktifAda); };
      modal.querySelector('#du-m-friend').onclick = () => { efekt('tap'); oyuncuKoduTusTakimiAc(aktifAda); };
      modal.querySelector('#du-menu-cancel').onclick = () => { efekt('tap'); overlayKapat(); };
    });
  }

  function odaKoduTusTakimiAc() {
    keypadDeger = '';
    overlayAc('oda-gir', `
      <h3>🔢 Oda Kodunu Gir</h3>
      <p>Arkadaşının ekranındaki 4 haneli sayıyı tuşla:</p>
      <div class="du-big-code" id="du-code-show">----</div>
      <div class="du-keypad is-num">
        ${['1','2','3','4','5','6','7','8','9','⌫','0','✓'].map(k =>
          `<button type="button" class="du-key ${k==='⌫'?'is-del':k==='✓'?'is-ok':''}" data-k="${k}">${k}</button>`).join('')}
      </div>
      <p id="du-kp-err" class="du-err" hidden></p>
      <div class="du-row-center"><button type="button" class="du-btn-wood" id="du-kp-back">‹ Geri</button></div>
    `, modal => {
      const show = modal.querySelector('#du-code-show');
      const err = modal.querySelector('#du-kp-err');
      const guncelle = () => { show.textContent = (keypadDeger + '----').slice(0, 4); };
      const katil = async () => {
        if (keypadDeger.length !== 4) { err.textContent = '4 rakam girin.'; err.hidden = false; return; }
        err.hidden = true;
        try {
          const info = await O.odaBilgi(keypadDeger);
          onlineBaslat(info.odaKodu, info.adaId);
        } catch (e) { err.textContent = e.message || 'Oda bulunamadı.'; err.hidden = false; }
      };
      modal.querySelectorAll('.du-key').forEach(b => {
        b.onclick = () => {
          efekt('tap', { gain: 0.35 });
          const k = b.dataset.k;
          if (k === '⌫') keypadDeger = keypadDeger.slice(0, -1);
          else if (k === '✓') { katil(); return; }
          else if (keypadDeger.length < 4) keypadDeger += k;
          guncelle();
        };
      });
      modal.querySelector('#du-kp-back').onclick = () => onlineGeri();
    });
  }

  function hizliEslesAc(ada) {
    overlayAc('hizli', `
      <h3>⚡ Rakip Aranıyor…</h3>
      <p>${ada.sinif} · ${ada.ad}</p>
      <p style="font-size:38px">🧭</p>
      <p id="du-q-status">Çevrimiçi kaptanlarla eşleştiriliyorsun…</p>
      <div class="du-row-center"><button type="button" class="du-btn-wood" id="du-q-cancel">Aramayı İptal Et</button></div>
    `, modal => {
      const status = modal.querySelector('#du-q-status');
      O.lobiDinle({
        onMesaj: msg => {
          if (msg.tur === 'eslesti') {
            efekt('star');
            onlineBaslat(msg.odaKodu, msg.adaId);
          } else if (msg.tur === 'hata') {
            status.textContent = msg.mesaj || 'Hata oluştu';
          }
        }
      });
      O.hizliAra(ada.id, ada.sinif).catch(e => { status.textContent = e.message || 'Bağlantı hatası'; });
      modal.querySelector('#du-q-cancel').onclick = () => { O.aramaIptal(); onlineGeri(ada.id); };
    });
  }

  function oyuncuKoduTusTakimiAc(ada) {
    keypadDeger = '';
    const pid = window.activeProfile?.id;
    const arkadaslar = O.arkadaslar(pid);
    overlayAc('kod-davet', `
      <h3>🔑 Oyuncu Kodu ile Çağır</h3>
      <p>${ada.ad} için arkadaşının 8 haneli kodunu tuşla:</p>
      <div class="du-big-code is-player" id="du-pcode-show">---- ----</div>
      ${arkadaslar.length ? `<div class="du-friends">${arkadaslar.map(a =>
        `<button type="button" class="du-friend-chip" data-fk="${a.kod}">${a.ikon || '🦊'} ${a.ad} · ${O.kodYazi(a.kod)}</button>`).join('')}</div>` : ''}
      <div class="du-keypad is-alpha">
        ${CODE_ALPHA.split('').map(ch => `<button type="button" class="du-key" data-k="${ch}">${ch}</button>`).join('')}
        <button type="button" class="du-key is-del" data-k="⌫">⌫</button>
        <button type="button" class="du-key is-ok" data-k="✓">Davet</button>
      </div>
      <p id="du-pk-err" class="du-err" hidden></p>
      <div class="du-row-center"><button type="button" class="du-btn-wood" id="du-pk-back">‹ Geri</button></div>
    `, modal => {
      const show = modal.querySelector('#du-pcode-show');
      const err = modal.querySelector('#du-pk-err');
      const guncelle = () => {
        const s = (keypadDeger + '--------').slice(0, 8);
        show.textContent = s.slice(0, 4) + '-' + s.slice(4);
      };
      const gonder = async (kodOverride) => {
        const hedef = kodOverride || keypadDeger;
        if (O.kodTemiz(hedef).length !== 8) { err.textContent = '8 haneli oyuncu kodunu tamamla.'; err.hidden = false; return; }
        err.hidden = true;
        O.lobiDinle({
          onMesaj: msg => {
            if (msg.tur === 'davetIletildi') {
              if (pid) O.arkadasKaydet(pid, msg.hedefKod, 'Arkadaş', '🦊');
              onlineBaslat(msg.odaKodu, msg.adaId);
              if (!msg.cevrimici) {
                konus(`Oda kodun: ${msg.odaKodu}`, 'Arkadaşın şu an çevrimdışı; bu 4 haneli kodu paylaşabilirsin.');
              }
            } else if (msg.tur === 'hata') {
              err.textContent = msg.mesaj; err.hidden = false;
            }
          }
        });
        try { await O.davetGonder(hedef, ada.id); }
        catch (e) { err.textContent = e.message || 'Davet gönderilemedi.'; err.hidden = false; }
      };
      modal.querySelectorAll('.du-friend-chip').forEach(b => {
        b.onclick = () => { efekt('tap'); keypadDeger = O.kodTemiz(b.dataset.fk); guncelle(); gonder(keypadDeger); };
      });
      modal.querySelectorAll('.du-key').forEach(b => {
        b.onclick = () => {
          efekt('tap', { gain: 0.3 });
          const k = b.dataset.k;
          if (k === '⌫') keypadDeger = keypadDeger.slice(0, -1);
          else if (k === '✓') { gonder(); return; }
          else if (keypadDeger.length < 8) keypadDeger += k;
          guncelle();
        };
      });
      modal.querySelector('#du-pk-back').onclick = () => onlineGeri(ada.id);
    });
  }

  /* ---------- Keşif Haritası Kaydı ---------- */
  let aktifKayit = bosKayit();
  let aktifAdalar = [];

  if (typeof kesifHaritasi !== 'undefined') {
    kesifHaritasi.koy({
      id: 'duello',
      kart: 'duello-card',
      ad: 'Düello Adası',
      lead: 'Gizli kartı sorularla bul · Bilge ya da arkadaşla oyna',
      simge: '⚔️',
      tema: 'duello',
      hazirla() {
        aktifKayit = kayitOku(window.activeProfile?.id);
        aktifAdalar = V.sinifAdalari(window.activeProfile?.grade || 'Okul öncesi');
      },
      adalar() {
        return aktifAdalar.map((ada, idx) => {
          const biten = adaDurakSayisi(aktifKayit, ada.id);
          const ilkBitmeyen = aktifAdalar.findIndex(a => !aktifKayit.bitti[a.id]);
          const durum = aktifKayit.bitti[ada.id] ? 'done' : idx === ilkBitmeyen ? 'now' : 'open';
          return {
            ad: ada.ad,
            kisa: ada.kisa,
            simge: ada.simge,
            resim: ada.haritaResim,
            durum,
            not: aktifKayit.bitti[ada.id] ? 'Tamamlandı ✓' : biten + ' / 3 durak'
          };
        });
      },
      duraklar(k) {
        const ada = aktifAdalar[k];
        if (!ada) return [];
        const arr = Array.isArray(aktifKayit.durak[ada.id]) ? aktifKayit.durak[ada.id] : [false, false, false];
        const ilkBitmeyen = V.DURAKLAR.findIndex((_, n) => !arr[n]);
        return V.DURAKLAR.map((d, n) => {
          const durum = arr[n] ? 'done' : n === ilkBitmeyen ? 'now' : 'open';
          return { simge: d.simge, ad: d.kisa, etiket: d.ad, durum, not: d.not };
        });
      },
      koyAc() { secimEkraniAc(); },
      ac(k, n) {
        const ada = aktifAdalar[k];
        if (!ada) return;
        soloBaslat(ada.id, n);
      },
      kilit(k) {
        const prev = aktifAdalar[k - 1];
        return prev ? 'Önce "' + prev.ad + '" adasını bitir.' : 'Bu ada henüz kilitli.';
      },
      ustDugme(_seviye, k) {
        const ada = aktifAdalar[k] || aktifAdalar[0];
        return {
          etiket: '👯 Online Düello',
          tikla: () => onlineMenuAc(ada?.id)
        };
      }
    });
  }

  /* ---------- Dış Arayüz (Ayarlar, Davet Barı, Ebeveyn) ---------- */
  window.duelloAdasi = {
    summary(playerId) {
      const pid = playerId || window.activeProfile?.id;
      const grade = window.activeProfile?.grade || 'Okul öncesi';
      const k = kayitOku(pid);
      const adalar = V.sinifAdalari(grade);
      const satirlar = adalar.map(a => ({
        id: a.id, ad: a.ad, simge: a.simge,
        biten: adaDurakSayisi(k, a.id), toplam: 3, bitti: Boolean(k.bitti[a.id])
      }));
      const bitenDurak = satirlar.reduce((s, r) => s + r.biten, 0);
      return {
        adalar: satirlar,
        bitenDurak,
        toplamDurak: satirlar.length * 3,
        bitenAda: satirlar.filter(r => r.bitti).length,
        galibiyet: k.galibiyet,
        any: k.mac > 0 || bitenDurak > 0 || Object.keys(k.durak).length > 0
      };
    },
    reset(playerId) {
      if (!playerId) return;
      try { localStorage.removeItem(KEY_PREFIX + playerId); } catch {}
      if (typeof kesifHaritasi !== 'undefined') kesifHaritasi.yenile(true);
    },
    acSolo: soloBaslat,
    acOnline: onlineMenuAc,
    secimAc: secimEkraniAc,
    davetKabul: onlineBaslat
  };
})();
