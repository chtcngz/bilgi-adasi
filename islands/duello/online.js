/* Düello Adası · Cloudflare Workers + Durable Objects Online İstemcisi
   - 4 haneli Oda Kodu (Oda Kur / Koda Katıl)
   - Hızlı Rakip Bul (sınıf / ada kuyruğu)
   - 8 haneli Oyuncu Kodu ile Canlı Davet + Kayıtlı Arkadaşlar listesi (duello-arkadaslar-<id>) */

/* core/js/app.js declares the player with `let activeProfile`, which is a global binding but not a property of window.
   The Düello files read window.activeProfile; this read-only bridge makes it return the real player (this file loads
   after app.js and before game.js). */
if (!Object.getOwnPropertyDescriptor(window, 'activeProfile')) {
  Object.defineProperty(window, 'activeProfile', {
    configurable: true,
    get: () => (typeof activeProfile !== 'undefined' ? activeProfile : null)
  });
}

window.duelloOnline = (() => {
  'use strict';

  // Canlı Cloudflare Worker adresi (deploy sonrası güncellenir).
  // Yerel test için localStorage.setItem('duello-sunucu-gecici', 'http://127.0.0.1:8787') kullanılabilir.
  let VARSAYILAN_SUNUCU = 'https://bilgi-adasi-duello.bilgi-adasi.workers.dev';

  const sunucuAdresi = () => {
    try {
      const ozel = localStorage.getItem('duello-sunucu-gecici');
      if (ozel && /^https?:\/\//.test(ozel)) return ozel.replace(/\/+$/, '');
    } catch {}
    return VARSAYILAN_SUNUCU.replace(/\/+$/, '');
  };

  const wsTabani = () => sunucuAdresi().replace(/^http/i, 'ws');
  const kodTemiz = k => String(k || '').toLocaleUpperCase('tr-TR').replace(/İ/g, 'I').replace(/[^A-Z0-9]/g, '');
  const kodYazi = k => {
    const t = kodTemiz(k);
    return t.length === 8 ? t.slice(0, 4) + '-' + t.slice(4) : t;
  };
  const rastgeleToken = () => {
    const a = new Uint8Array(12);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(a);
    else for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
    return Array.from(a, n => n.toString(16).padStart(2, '0')).join('');
  };

  const arkKey = id => 'duello-arkadaslar-' + id;
  function arkadaslar(playerId) {
    if (!playerId) return [];
    try {
      const d = JSON.parse(localStorage.getItem(arkKey(playerId)));
      return Array.isArray(d) ? d.filter(x => x && typeof x.kod === 'string') : [];
    } catch { return []; }
  }
  function arkadasKaydet(playerId, kod, ad, ikon) {
    if (!playerId) return;
    const temiz = kodTemiz(kod);
    if (temiz.length !== 8) return;
    const liste = arkadaslar(playerId).filter(x => kodTemiz(x.kod) !== temiz);
    liste.unshift({ kod: temiz, ad: String(ad || 'Arkadaş').slice(0, 24), ikon: ikon || '🦊', zaman: Date.now() });
    try { localStorage.setItem(arkKey(playerId), JSON.stringify(liste.slice(0, 12))); } catch {}
  }
  function arkadasSil(playerId, kod) {
    if (!playerId) return;
    const temiz = kodTemiz(kod);
    const liste = arkadaslar(playerId).filter(x => kodTemiz(x.kod) !== temiz);
    try { localStorage.setItem(arkKey(playerId), JSON.stringify(liste)); } catch {}
  }

  let lobiWs = null;
  let lobiTimer = null;
  let lobiPing = null;
  let lobiCallbacks = {};
  let odaWs = null;
  let odaPing = null;
  let odaTimer = null;
  let odaTokenCache = new Map();
  let davetBar = null;
  let sonDavet = null;
  let aktifOdaKodu = null;
  let aktifAdaId = null;

  const otomasyonMu = () => (navigator.webdriver === true || /HeadlessChrome/.test(navigator.userAgent)) && !window.__duelloTestOnline;
  const ayarliMi = () => /^https?:\/\//.test(sunucuAdresi()) && !sunucuAdresi().includes('__PLACEHOLDER__');

  function profilBilgi() {
    const p = window.activeProfile;
    if (!p) return { kod: '', ad: 'Kaptan', ikon: '🦊', sinif: 'Okul öncesi' };
    return { kod: kodTemiz(p.kod), ad: p.name || 'Kaptan', ikon: p.icon || '🦊', sinif: p.grade || 'Okul öncesi' };
  }

  function davetBariHazirla() {
    if (davetBar) return davetBar;
    davetBar = document.createElement('div');
    davetBar.id = 'duello-davet-bar';
    davetBar.className = 'du-davet-bar';
    davetBar.hidden = true;
    davetBar.setAttribute('role', 'status');
    document.body.append(davetBar);
    return davetBar;
  }

  function davetKapat() {
    if (davetBar) davetBar.hidden = true;
    sonDavet = null;
  }

  function davetGoster(msg) {
    sonDavet = msg;
    const ada = window.duelloVeri?.adaBul(msg.adaId);
    const bar = davetBariHazirla();
    const avatar = typeof avatarHtml === 'function' ? avatarHtml(msg.kimdenIkon, 48) : (msg.kimdenIkon || '🦊');
    bar.innerHTML =
      `<div class="du-davet-ic">` +
      `<span class="du-davet-avatar">${avatar}</span>` +
      `<div class="du-davet-metin"><strong>⚔️ Düello Daveti!</strong><small></small></div>` +
      `<div class="du-davet-dugmeler">` +
      `<button type="button" class="du-btn-honey du-davet-kabul">⚔️ Kabul Et</button>` +
      `<button type="button" class="du-btn-wood du-davet-sonra">Sonra</button>` +
      `</div></div>`;
    bar.querySelector('small').textContent = (msg.kimdenAd || 'Bir arkadaşın') + ' seni "' + (ada?.ad || 'Düello') + '" adasına çağırıyor!';
    bar.querySelector('.du-davet-kabul').onclick = () => {
      const davet = sonDavet;
      davetKapat();
      if (window.activeProfile?.id && davet.kimdenKod) {
        arkadasKaydet(window.activeProfile.id, davet.kimdenKod, davet.kimdenAd, davet.kimdenIkon);
      }
      if (typeof window.duelloAdasi?.davetKabul === 'function') {
        window.duelloAdasi.davetKabul(davet.odaKodu, davet.adaId);
      }
    };
    bar.querySelector('.du-davet-sonra').onclick = () => {
      const davet = sonDavet;
      davetKapat();
      lobiGonder({ tur: 'davetReddet', odaKodu: davet?.odaKodu, kimdenKod: davet?.kimdenKod });
    };
    // An open modal dialog (the Düello window, a quiz) makes the rest of the page inert: the bar goes inside it.
    const kap = [...document.querySelectorAll('dialog[open]')].pop() || document.body;
    if (bar.parentNode !== kap) kap.append(bar);
    bar.hidden = false;
    if (typeof playCue === 'function') playCue('star', { gain: 0.55 });
  }

  function lobiBaglan(zorla = false) {
    if (!ayarliMi()) return;
    if (!zorla && otomasyonMu()) return;
    if (!window.activeProfile) return;
    if (lobiWs && (lobiWs.readyState === WebSocket.OPEN || lobiWs.readyState === WebSocket.CONNECTING)) {
      const p = profilBilgi();
      if (lobiWs.readyState === WebSocket.OPEN) lobiGonder({ tur: 'kimlik', ...p });
      return;
    }
    clearTimeout(lobiTimer);
    const p = profilBilgi();
    const qs = new URLSearchParams({ kod: p.kod, ad: p.ad, ikon: p.ikon, sinif: p.sinif });
    try {
      const ws = new WebSocket(wsTabani() + '/lobi?' + qs.toString());
      lobiWs = ws;
      ws.onopen = () => {
        clearInterval(lobiPing);
        lobiPing = setInterval(() => { if (lobiWs?.readyState === WebSocket.OPEN) lobiGonder({ tur: 'ping' }); }, 25000);
        lobiCallbacks.onDurum?.('bagli');
      };
      ws.onmessage = ev => {
        let msg;
        try { msg = JSON.parse(ev.data); } catch { return; }
        if (msg.tur === 'pong') return;
        if (msg.tur === 'davetGeldi') {
          davetGoster(msg);
          lobiCallbacks.onDavet?.(msg);
          return;
        }
        lobiCallbacks.onMesaj?.(msg);
      };
      ws.onclose = () => {
        clearInterval(lobiPing);
        if (lobiWs === ws) lobiWs = null;
        lobiCallbacks.onDurum?.('koptu');
        if (window.activeProfile && (!otomasyonMu() || zorla)) {
          lobiTimer = setTimeout(() => lobiBaglan(zorla), 4500);
        }
      };
      ws.onerror = () => {
        lobiCallbacks.onDurum?.('hata');
      };
    } catch {
      lobiCallbacks.onDurum?.('hata');
    }
  }

  function lobiGonder(payload) {
    if (lobiWs && lobiWs.readyState === WebSocket.OPEN) {
      lobiWs.send(JSON.stringify(payload));
      return true;
    }
    return false;
  }

  function lobiDinle(cbs) {
    lobiCallbacks = cbs || {};
  }

  async function lobiHazirOl(timeoutMs = 6000) {
    lobiBaglan(true);
    const bitis = Date.now() + timeoutMs;
    while (Date.now() < bitis) {
      if (lobiWs && lobiWs.readyState === WebSocket.OPEN) return true;
      await new Promise(r => setTimeout(r, 120));
    }
    return false;
  }

  async function odaKur(adaId) {
    const p = profilBilgi();
    const res = await fetch(sunucuAdresi() + '/oda-kur', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ adaId, ad: p.ad })
    });
    const data = await res.json();
    if (!res.ok || !data.tamam) throw new Error(data.hata || 'Oda kurulamadı');
    return data;
  }

  async function odaBilgi(odaKodu) {
    const kod = String(odaKodu || '').replace(/\D/g, '').slice(0, 4);
    if (kod.length !== 4) throw new Error('4 haneli oda kodu girin');
    const res = await fetch(sunucuAdresi() + '/oda-bilgi?kod=' + encodeURIComponent(kod));
    const data = await res.json();
    if (!res.ok || !data.tamam) throw new Error(data.hata || 'Oda bulunamadı');
    return data;
  }

  async function hizliAra(adaId, sinif) {
    const ok = await lobiHazirOl();
    if (!ok) throw new Error('Sunucuya bağlanılamadı');
    lobiGonder({ tur: 'hizliAra', adaId, sinif });
  }

  function aramaIptal() {
    lobiGonder({ tur: 'aramaIptal' });
  }

  async function davetGonder(hedefKod, adaId) {
    const temiz = kodTemiz(hedefKod);
    if (temiz.length !== 8) throw new Error('8 haneli oyuncu kodu girin');
    const ok = await lobiHazirOl();
    if (!ok) throw new Error('Sunucuya bağlanılamadı');
    lobiGonder({ tur: 'davetGonder', hedefKod: temiz, adaId });
  }

  function odaToken(odaKodu) {
    const pid = window.activeProfile?.id || 'misafir';
    const key = pid + ':' + odaKodu;
    if (!odaTokenCache.has(key)) {
      let saved = '';
      try { saved = sessionStorage.getItem('duello-tok-' + key) || ''; } catch {}
      if (!saved) {
        saved = rastgeleToken();
        try { sessionStorage.setItem('duello-tok-' + key, saved); } catch {}
      }
      odaTokenCache.set(key, saved);
    }
    return odaTokenCache.get(key);
  }

  // deneme: how many times in a row the room's lost connection has been tried again (the server keeps the match)
  function baglanOda(odaKodu, adaId, callbacks = {}, deneme = 0) {
    odaAyril();
    let acildi = false;
    aktifOdaKodu = String(odaKodu);
    aktifAdaId = adaId;
    const p = profilBilgi();
    const token = odaToken(aktifOdaKodu);
    const qs = new URLSearchParams({ ada: adaId, token, ad: p.ad, ikon: p.ikon });
    const ws = new WebSocket(wsTabani() + '/oda/' + encodeURIComponent(aktifOdaKodu) + '?' + qs.toString());
    odaWs = ws;
    ws.onopen = () => {
      acildi = true;
      clearInterval(odaPing);
      odaPing = setInterval(() => { if (odaWs?.readyState === WebSocket.OPEN) odaGonder({ tur: 'ping' }); }, 20000);
      callbacks.onBaglandi?.();
    };
    ws.onmessage = ev => {
      let msg;
      try { msg = JSON.parse(ev.data); } catch { return; }
      if (msg.tur === 'pong') return;
      if (msg.tur === 'ifade') callbacks.onIfade?.(msg);
      else callbacks.onDurum?.(msg);
    };
    ws.onclose = ev => {
      if (odaWs !== ws) return; // left on purpose, or another room is open
      clearInterval(odaPing);
      odaWs = null;
      if (!acildi && !deneme) return; // never got in: onerror has said so
      callbacks.onKoptu?.(ev);
      const kacinci = acildi ? 1 : deneme + 1;
      if (kacinci > 8) { callbacks.onHata?.('Bağlantı kurulamadı. Seçim ekranına dönüp yeniden dene.'); return; }
      odaTimer = setTimeout(() => baglanOda(odaKodu, adaId, callbacks, kacinci), Math.min(1500 * kacinci, 6000));
    };
    ws.onerror = () => {
      if (!acildi && !deneme) callbacks.onHata?.('Bağlantı hatası oluştu');
    };
  }

  function odaGonder(payload) {
    if (odaWs && odaWs.readyState === WebSocket.OPEN) {
      odaWs.send(JSON.stringify(payload));
      return true;
    }
    return false;
  }

  function odaAyril() {
    clearTimeout(odaTimer);
    clearInterval(odaPing);
    odaPing = null;
    if (odaWs) {
      try { odaWs.close(); } catch {}
      odaWs = null;
    }
    aktifOdaKodu = null;
    aktifAdaId = null;
  }

  function sunucuAyarla(url) {
    VARSAYILAN_SUNUCU = String(url || '').replace(/\/+$/, '');
  }

  // Aktif oyuncu seçildiğinde lobiye sessizce bağlan (canlı oyuncu kodu davetleri için)
  document.addEventListener('oyuncusecildi', () => {
    setTimeout(() => lobiBaglan(false), 600);
  });

  return {
    sunucuAdresi,
    sunucuAyarla,
    kodTemiz,
    kodYazi,
    arkadaslar,
    arkadasKaydet,
    arkadasSil,
    lobiBaglan,
    lobiDinle,
    odaKur,
    odaBilgi,
    hizliAra,
    aramaIptal,
    davetGonder,
    baglanOda,
    odaGonder,
    odaAyril,
    davetKapat,
    aktifOda: () => ({ odaKodu: aktifOdaKodu, adaId: aktifAdaId }),
    bagliMi: () => Boolean(odaWs && odaWs.readyState === WebSocket.OPEN)
  };
})();
