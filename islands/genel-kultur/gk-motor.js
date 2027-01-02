// Genel Kültür Koyu · the shared four-stage learning engine (window.gkMotor).
// Every island of the bay teaches a lesson in the same four stages, inside the same picture-book shell:
//   0 Keşfet      short single-idea steps, each with an interactive scene
//   1 Örnekler    2–4 everyday examples the child opens one by one
//   2 Birlikte    guided tasks with no penalty: a wrong try only brings a hint
//   3 Pekiştirme  the island's own game (a function) or the built-in graded question flow
// A module:
//   { baslik, sahne: { tema, secenek },
//     kesfet:   [{ metin, ciz(icerik, ctx) → cleanup?, sahne?, duygu? }],
//     ornekler: { liste: [{ ad, ikon | svg, metin, ciz, sahne? }], minIncele? },
//     rehberli: [{ metin, tur: 'secenek' | 'ozel', secenekler, dogru?, karistir?, ipucu, ovgu, ciz → { ipucuGoster, dogruGoster, temizle }?, kur }],
//     pekistir: function (kabukApi) | [{ metin, secenekler, dogru?, zorluk?, ipucu, aciklama, ciz, tur, kur }] }
// A choice is a string or { metin, ikon | svg, dogru }; without `dogru` the first choice (or `dogru: index`) is right,
// as everywhere in the game; the choices are shuffled unless `karistir: false`.
// gkMotor.kabuk(host, opts) builds only the shell (stage strip, Bilge, speech bubble, listen button, scene), so the
// existing games (Saat, Zaman & Keşif) can run their Pekiştirme inside it.
// Uses turkceSes, playCue and fx when the page has them; works quietly without them.
const gkMotor = (() => {
  const sanat = () => window.gkSanat || null;
  const ses = () => (typeof turkceSes !== 'undefined' ? turkceSes : window.turkceSes) || null;
  const cueFn = () => (typeof playCue !== 'undefined' ? playCue : window.playCue) || null;
  const efekt = () => (typeof fx !== 'undefined' ? fx : window.fx) || null;
  const cue = (ad, o) => { try { cueFn()?.(ad, o); } catch {} };
  const calm = () => false;

  const ASAMALAR = [
    { ad: 'Keşfet', ikon: 'kesfet' },
    { ad: 'Örnekler', ikon: 'ornek' },
    { ad: 'Birlikte', ikon: 'birlikte' },
    { ad: 'Pekiştirme', ikon: 'pekistir' }
  ];
  const OVGU = ['Harika, tam da böyle!', 'Aferin, doğru buldun!', 'Süper! Bunu öğrendin.', 'Çok güzel, işte bu!'];
  const TESVIK = 'Sorun değil, birlikte bakalım. İpucuna bir göz at!';

  // ---------------------------------------------------------------- text helpers
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // XSS-safe: escape everything, then **bold** → <b>bold</b>, new lines → <br>
  const rich = metin => esc(metin).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  const plain = metin => String(metin ?? '').replace(/<[^>]*>/g, ' ').replace(/\*+/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const ikonHtml = (ad, o) => sanat()?.ikon(ad, o) || '';
  const sec = list => list[Math.floor(Math.random() * list.length)];
  const karistir = list => {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // Fit to the screen (the clock islands): on a phone the lesson must never need scrolling. When the shell is taller
  // than the dialog, it is zoomed down (never below 0.7); its auto width still fills the dialog, so no empty strip
  // is left on the right. Runs again whenever the stage's content or the window changes.
  const sigdirilen = new WeakSet();
  function ekranaSigdir(dialog, host) {
    if (!dialog || sigdirilen.has(dialog) || typeof CSS === 'undefined' || !CSS.supports?.('zoom', '0.9')) return;
    sigdirilen.add(dialog);
    let bekliyor = false;
    const sigdir = () => {
      bekliyor = false;
      const k = host.querySelector(':scope > .gk-kabuk');
      if (!k || !dialog.open) return;
      const cs = getComputedStyle(dialog);
      // the height the dialog may grow to (it is only as tall as its content on a wide screen)
      const ekran = window.visualViewport?.height || window.innerHeight;
      const enFazla = parseFloat(cs.maxHeight);
      const kutu = Math.min(ekran, Number.isFinite(enFazla) ? enFazla : ekran);
      const bos = kutu - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - parseFloat(cs.borderTopWidth) - parseFloat(cs.borderBottomWidth) - 2;
      let z = 1;
      for (let i = 0; i < 3; i++) {
        k.style.zoom = z === 1 ? '' : String(z);
        const h = k.getBoundingClientRect().height;
        if (h <= bos + 1) break;
        const yeni = Math.max(0.7, Math.floor(z * (bos / h) * 1000) / 1000);
        if (yeni >= z) break;
        z = yeni;
      }
      if (!k.classList.contains('gk-sigdi') && z < 1) k.classList.add('gk-sigdi');
      else if (z === 1) k.classList.remove('gk-sigdi');
    };
    const iste = () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(sigdir); } };
    new MutationObserver(iste).observe(host, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    window.addEventListener('resize', iste);
    window.visualViewport?.addEventListener('resize', iste);
    host.addEventListener('load', iste, true); // a picture that arrives later changes the height
    if ('ResizeObserver' in window) new ResizeObserver(iste).observe(dialog);
  }

  // The islands' own drawings (a calendar, a lantern, a clock) have their own size: each is scaled down as one piece to
  // its card's icon box. Measured again when a picture arrives or the box changes; returns what stops it.
  function ikonlariSigdir(kartlar) {
    const kutular = [...kartlar.querySelectorAll('.gk-ornek-ikon')];
    const olc = () => {
      for (const kutu of kutular) {
        const cizim = kutu.firstElementChild;
        if (!cizim || cizim.matches('svg') || !kutu.clientWidth) continue;
        cizim.style.flex = 'none';
        cizim.style.zoom = '';
        const r = cizim.getBoundingClientRect(), k = kutu.getBoundingClientRect();
        const oran = Math.min(k.width / r.width, k.height / r.height);
        if (r.width && r.height && oran < 1) cizim.style.zoom = oran.toFixed(3);
      }
    };
    olc();
    kartlar.addEventListener('load', olc, true);
    if (!('ResizeObserver' in window)) return () => {};
    const gozcu = new ResizeObserver(olc);
    kutular.forEach(k => gozcu.observe(k));
    return () => gozcu.disconnect();
  }

  const el = (tag, sinif, html) => {
    const e = document.createElement(tag);
    if (sinif) e.className = sinif;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const yeniden = (e, sinif) => { if (!e) return; e.classList.remove(sinif); void e.offsetWidth; e.classList.add(sinif); };

  // ---------------------------------------------------------------- speech
  let konusmaNo = 0;
  const konusanlar = new Set();
  const sesAcik = () => cueFn()?.isOn?.() !== false;

  function konusanTemizle() {
    for (const e of konusanlar) e.classList.remove('konusuyor');
    konusanlar.clear();
  }
  function sus() {
    konusmaNo++;
    konusanTemizle();
    const s = ses();
    if (s?.stop) { try { s.stop(); } catch {} }
    else { try { window.speechSynthesis?.cancel(); } catch {} }
  }
  function cihazSesi(metin) {
    return new Promise(resolve => {
      if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined' || !sesAcik()) return resolve(false);
      const u = new SpeechSynthesisUtterance(metin);
      u.lang = 'tr-TR';
      u.rate = 0.92;
      const tr = (speechSynthesis.getVoices() || []).find(v => /^tr([-_]|$)/i.test(v.lang));
      if (tr) u.voice = tr;
      let bitti = false;
      const son = ok => { if (!bitti) { bitti = true; clearTimeout(nobet); resolve(ok); } };
      const nobet = setTimeout(() => son(true), 2500 + metin.length * 110);
      u.onend = () => son(true);
      u.onerror = () => son(false);
      try { speechSynthesis.cancel(); speechSynthesis.speak(u); } catch { son(false); }
    });
  }
  // Reads `metin` (markup and **…** cleaned); a newer call or sus() cancels it at once.
  function konus(metin, { sesBtn, maskotEl, sessiz = false } = {}) {
    sus();
    const temiz = plain(metin);
    if (!temiz || sessiz) return Promise.resolve(false);
    const no = konusmaNo;
    for (const e of [sesBtn, maskotEl]) if (e) { e.classList.add('konusuyor'); konusanlar.add(e); }
    const s = ses();
    let is;
    try { is = s?.say ? s.say(temiz, { rate: 0.92, respectMute: true }) : cihazSesi(temiz); } catch { is = Promise.resolve(false); }
    return Promise.resolve(is).catch(() => false).then(r => {
      if (no === konusmaNo) konusanTemizle();
      return r;
    });
  }

  // ---------------------------------------------------------------- the shell
  function kabuk(host, opts = {}) {
    // resimli: a clock island's painted design (WebP scenes, tactile choice buttons): true for the Analog Saat island
    // (.ba-analog, analog-saat-tema.css), 'dijital' for the Dijital Saat island (.ba-dijital, dijital-saat-tema.css)
    const { ustBaslik = '', asama = 3, otoSes = true, genis = true, resimli = false } = opts;
    try { sanat()?.onYukle?.(); } catch {}
    const otomatikOku = () => otoSes && (opts.sesAcik != null ? !!opts.sesAcik : sesAcik());
    const dialog = host.closest?.('dialog');
    const genisEklendi = genis && dialog && !dialog.classList.contains('gk-genis');
    if (genisEklendi) dialog.classList.add('gk-genis');

    host.innerHTML = '';
    const kok = el('div', 'gk-kabuk' + (resimli ? (resimli === 'dijital' ? ' ba-dijital' : ' ba-analog') : ''));
    if (resimli) ekranaSigdir(dialog, host);
    const ust = el('div', 'gk-ust');
    if (ustBaslik) ust.append(el('h2', 'gk-ust-baslik', rich(ustBaslik)));
    const serit = el('ol', 'gk-asama-serit');
    serit.setAttribute('aria-label', 'Ders aşamaları');
    ASAMALAR.forEach((a, i) => {
      const li = el('li', 'gk-asama', `<span class="gk-asama-ikon">${ikonHtml(a.ikon)}<span class="gk-asama-tik">${ikonHtml('tik')}</span></span><span class="gk-asama-ad"><span class="gk-asama-no">${i + 1}.</span> ${esc(a.ad)}</span>`);
      li.dataset.durum = 'bekliyor';
      serit.append(li);
    });
    ust.append(serit);

    const bar = el('div', 'gk-rehber-bar');
    const maskotEl = el('div', 'gk-maskot');
    const balonEl = el('div', 'gk-balon');
    balonEl.setAttribute('aria-live', 'polite');
    const sesBtn = el('button', 'gk-ses-btn', sanat()?.kit?.('ses') || ikonHtml('ses'));
    sesBtn.type = 'button';
    sesBtn.setAttribute('aria-label', 'Sesli dinle');
    bar.append(maskotEl, balonEl, sesBtn);

    const sahne = el('div', 'gk-sahne');
    const arka = el('div', 'gk-sahne-arka');
    const icerik = el('div', 'gk-sahne-icerik');
    sahne.append(arka, icerik);
    const alan = el('div', 'gk-alan');
    const altBar = el('div', 'gk-alt-bar');
    kok.append(ust, bar, sahne, alan, altBar);
    host.append(kok);

    let metin = '', duygu = '', arkaAnahtar = '', durdu = false;
    const adimZaman = new Set(), adimTemizlik = [], kalici = [];

    const api = {
      el: kok, host, ust, serit, maskotEl, balonEl, sesBtn, sahne, arka, icerik, alan, altBar, sanat: sanat(), resimli,
      rich, plain,
      asamaGoster(i) {
        [...serit.children].forEach((li, j) => {
          li.dataset.durum = j < i ? 'bitti' : j === i ? 'aktif' : 'bekliyor';
          if (j === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
        });
        if (i >= 0 && i < ASAMALAR.length) kok.dataset.asama = i;
      },
      hepsiBitti() { [...serit.children].forEach(li => { li.dataset.durum = 'bitti'; li.removeAttribute('aria-current'); }); },
      duygu(d = 'merakli') {
        if (d === duygu) {
          yeniden(maskotEl, 'gk-canlan');
          if (d === 'sevinen' || d === 'kutlayan') yeniden(maskotEl.querySelector('.ba-bilge'), 'is-celebrating');
          return;
        }
        duygu = d;
        maskotEl.dataset.duygu = d;
        maskotEl.innerHTML = sanat()?.maskot(d) || '';
        yeniden(maskotEl, 'gk-canlan');
      },
      // shows a line in the bubble; reads it when auto-voice is on (oku: true/false overrides)
      soyle(yeni, { duygu: d, oku } = {}) {
        metin = yeni || '';
        balonEl.innerHTML = `<span class="gk-balon-yazi">${rich(metin)}</span>`;
        yeniden(balonEl, 'gk-balon-yeni');
        if (d) api.duygu(d);
        const okunsun = oku != null ? oku : otomatikOku();
        if (okunsun && metin) return api.oku();
        sus();
        return Promise.resolve(false);
      },
      oku(m) { return konus(m ?? metin, { sesBtn, maskotEl }); },
      metin: () => metin,
      arkaPlan(tema = 'gunduz', secenek = {}) {
        const k = tema + '|' + JSON.stringify(secenek || {});
        if (k === arkaAnahtar) return;
        arkaAnahtar = k;
        // the new scene fades in over the old one (350 ms, opacity only), then the old one goes
        const katman = el('div', 'gk-arka-katman', sanat()?.sahneArka(tema, resimli ? { ...(secenek || {}), resim: resimli } : secenek) || '');
        const eskiler = [...arka.children];
        arka.append(katman);
        if (!eskiler.length || calm()) { eskiler.forEach(e => e.remove()); return; }
        katman.classList.add('gk-arka-gir');
        setTimeout(() => { eskiler.forEach(e => e.remove()); katman.classList.remove('gk-arka-gir'); }, 380);
      },
      gecis() { yeniden(sahne, 'gk-sahne-gecis'); },
      ipucu(yeni) {
        alan.querySelector('.gk-ipucu-kart')?.remove();
        if (!yeni) return null;
        const kart = el('div', 'gk-ipucu-kart', `<span class="gk-ipucu-ikon">${ikonHtml('ipucu')}</span><p>${rich(yeni)}</p>`);
        kart.setAttribute('role', 'status');
        alan.prepend(kart);
        return kart;
      },
      // a big button: tur 'birincil' | 'ikincil' | 'hafif'; ikon (gkSanat name) at the left or ikonSag at the right
      buton(etiket, { tur = 'birincil', ikon, ikonSag, onClick, sinif = '', aria } = {}) {
        const b = el('button', `gk-btn gk-btn-${tur} ${sinif}`.trim(),
          (ikon ? `<span class="gk-btn-ikon">${ikonHtml(ikon)}</span>` : '') + `<span class="gk-btn-yazi">${rich(etiket)}</span>` +
          (ikonSag ? `<span class="gk-btn-ikon">${ikonHtml(ikonSag)}</span>` : ''));
        b.type = 'button';
        if (aria) b.setAttribute('aria-label', aria);
        if (onClick) b.addEventListener('click', onClick);
        return b;
      },
      parla(hedef, acik = true) { hedef?.classList.toggle('gk-parla-hedef', acik); },
      // step-scoped timers and cleanups (cleared on every step change); kalici ones live until durdur()
      zamanla(fn, ms) {
        const t = setTimeout(() => { adimZaman.delete(t); if (!durdu) fn(); }, ms);
        adimZaman.add(t);
        return t;
      },
      temizlikEkle(fn) { if (typeof fn === 'function') adimTemizlik.push(fn); },
      kaliciTemizlik(fn) { if (typeof fn === 'function') kalici.push(fn); },
      adimSifirla() {
        for (const t of adimZaman) clearTimeout(t);
        adimZaman.clear();
        while (adimTemizlik.length) { try { adimTemizlik.pop()(); } catch (e) { console.error(e); } }
        sus();
        icerik.innerHTML = '';
        icerik.className = 'gk-sahne-icerik';
        alan.innerHTML = '';
        altBar.innerHTML = '';
      },
      durdur() {
        if (durdu) return;
        api.adimSifirla();
        durdu = true;
        while (kalici.length) { try { kalici.pop()(); } catch (e) { console.error(e); } }
        if (genisEklendi) dialog.classList.remove('gk-genis');
        sus();
      },
      get durdu() { return durdu; }
    };

    sesBtn.addEventListener('click', () => { if (metin) api.oku(); });
    api.asamaGoster(asama);
    api.duygu(opts.duygu || 'merakli');
    if (opts.tema) api.arkaPlan(opts.tema, opts.secenek);
    return api;
  }

  // ---------------------------------------------------------------- choices
  function secenekler(item) {
    const ham = item.secenekler || [];
    const dogruNo = typeof item.dogru === 'number' ? item.dogru : 0;
    const nesneDogru = ham.some(s => s && typeof s === 'object' && 'dogru' in s);
    const list = ham.map((s, i) => {
      const o = s && typeof s === 'object' ? { ...s } : { metin: String(s) };
      o.dogru = nesneDogru ? !!o.dogru : i === dogruNo;
      return o;
    });
    return item.karistir === false ? list : karistir(list);
  }
  // the Dijital Saat island's mark on a right answer: a little gold star and a green tick (shown by .is-correct)
  function dogruIsaret() {
    const span = el('span', 'ba-dogru-isaret', ikonHtml('yildiz') + ikonHtml('tik'));
    span.setAttribute('aria-hidden', 'true');
    return span;
  }
  function secenekButonu(s) {
    const b = el('button', 'gk-btn gk-secenek',
      (s.svg ? `<span class="gk-secenek-resim">${s.svg}</span>` : s.ikon ? `<span class="gk-secenek-resim">${ikonHtml(s.ikon)}</span>` : '') +
      (s.metin ? `<span class="gk-btn-yazi">${rich(s.metin)}</span>` : ''));
    b.type = 'button';
    if (!s.metin && s.etiket) b.setAttribute('aria-label', plain(s.etiket));
    return b;
  }

  // ---------------------------------------------------------------- the engine
  function calistir(host, modul = {}, opts = {}) {
    const { baslangicAsama = 0, atlaIzni = false, ustBaslik = '', onAsamaDegis, onPuan: onPuanDis, onBitir, onKapat, otoSes = true } = opts;
    // the built-in Pekiştirme flow counts the answers itself (sayici) before passing them on
    let sayici = null;
    const onPuan = (item, dogru) => (sayici ? sayici(item, dogru) : onPuanDis?.(item, dogru));
    const k = kabuk(host, { ustBaslik: ustBaslik || modul.baslik || '', asama: 0, otoSes, sesAcik: opts.sesAcik, resimli: opts.resimli || false });
    const varsayilanSahne = modul.sahne || { tema: 'gunduz' };
    const sahneKur = s => { const x = s || varsayilanSahne; k.arkaPlan(x.tema || 'gunduz', x.secenek || {}); };
    const ctx = (asama, index, extra = {}) => ({
      kabuk: k, sanat: sanat(), asama, index, zamanla: k.zamanla, temizlikEkle: k.temizlikEkle, soyle: k.soyle,
      parla: k.parla, rich, plain, ...extra
    });
    const temizlikAl = r => {
      if (typeof r === 'function') { k.temizlikEkle(r); return null; }
      if (r && typeof r === 'object') { if (typeof r.temizle === 'function') k.temizlikEkle(() => r.temizle()); return r; }
      return null;
    };
    const ciz = (fn, c) => { if (typeof fn !== 'function') return null; try { return temizlikAl(fn(k.icerik, c)); } catch (e) { console.error(e); return null; } };

    const VAR = [
      () => Array.isArray(modul.kesfet) && modul.kesfet.length > 0,
      () => Array.isArray(modul.ornekler?.liste) && modul.ornekler.liste.length > 0,
      () => Array.isArray(modul.rehberli) && modul.rehberli.length > 0,
      () => typeof modul.pekistir === 'function' || (Array.isArray(modul.pekistir) && modul.pekistir.length > 0)
    ];
    const sonraki = i => { for (let j = i; j < 4; j++) if (VAR[j]()) return j; return -1; };
    const onceki = i => { for (let j = i; j >= 0; j--) if (VAR[j]()) return j; return -1; };
    let asama = -1;

    function asamayaGec(i, adim = 0) {
      const j = sonraki(Math.max(0, i));
      if (j < 0) return kutlama({ dogru: 0, yanlis: 0, toplam: 0 });
      k.adimSifirla();
      sayici = null;
      if (j !== asama) { asama = j; try { onAsamaDegis?.(j); } catch (e) { console.error(e); } }
      k.asamaGoster(j);
      [kesfet, ornekler, rehberli, pekistir][j](adim);
    }
    const geriAsama = i => { const j = onceki(i); if (j >= 0) asamayaGec(j, 'son'); };

    const noktalar = (n, toplam) => {
      const d = el('div', 'gk-noktalar');
      d.setAttribute('aria-label', `${n + 1} / ${toplam}`);
      for (let i = 0; i < toplam; i++) d.append(el('i', 'gk-nokta' + (i < n ? ' bitti' : i === n ? ' aktif' : '')));
      return d;
    };

    // ---- 0 Keşfet
    function kesfet(n = 0) {
      const list = modul.kesfet;
      if (n === 'son') n = list.length - 1;
      k.adimSifirla();
      const adim = list[n];
      sahneKur(adim.sahne);
      k.gecis();
      ciz(adim.ciz, ctx(0, n));
      k.soyle(adim.metin, { duygu: adim.duygu || (n === 0 ? 'merakli' : 'gosteren') });
      const son = n === list.length - 1;
      const geri = k.buton('‹ Geri', { tur: 'ikincil', sinif: 'gk-geri', onClick: () => kesfet(n - 1) });
      if (n === 0) geri.disabled = true;
      const ileri = k.buton(son ? 'Örneklerle Gör ›' : 'İleri ›', {
        sinif: 'gk-ileri', onClick: () => son ? asamayaGec(1) : kesfet(n + 1)
      });
      k.altBar.append(geri, noktalar(n, list.length), ileri);
    }

    // ---- 1 Örnekler
    function ornekler() {
      const o = modul.ornekler, liste = o.liste;
      const gereken = Math.min(liste.length, o.minIncele ?? Math.min(liste.length, Math.max(2, liste.length)));
      const incelenen = new Set();
      let ornekTemizlik = [], acik = -1;
      k.adimSifirla();
      k.temizlikEkle(() => ornekTemizlik.forEach(f => { try { f(); } catch {} }));

      const secici = el('div', 'gk-ornek-secici');
      const kartlar = el('div', 'gk-ornek-kartlar');
      kartlar.style.setProperty('--n', liste.length);
      kartlar.dataset.n = liste.length;
      const sayac = el('p', 'gk-ornek-sayac');
      sayac.setAttribute('aria-live', 'polite');
      const kartEls = liste.map((item, i) => {
        const b = el('button', 'gk-ornek-kart',
          `<span class="gk-ornek-ikon">${item.svg || ikonHtml(item.ikon || 'yildiz')}</span><span class="gk-ornek-ad">${rich(item.ad || '')}</span>` +
          `<span class="gk-ornek-tik">${ikonHtml('tik')}</span>`);
        b.type = 'button';
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => goster(i));
        kartlar.append(b);
        return b;
      });
      secici.append(kartlar, sayac);
      k.alan.append(secici);
      k.temizlikEkle(ikonlariSigdir(kartlar));
      if (atlaIzni && VAR[3]()) {
        const atla = k.buton('Pekiştirmeye geç »', { tur: 'hafif', sinif: 'gk-atla', onClick: () => asamayaGec(3) });
        k.alan.append(atla);
      }

      const geri = k.buton('‹ Geri', { tur: 'ikincil', sinif: 'gk-geri', onClick: () => geriAsama(0) });
      if (onceki(0) < 0) geri.disabled = true;
      const ileri = k.buton('', { sinif: 'gk-ileri', onClick: () => { if (incelenen.size >= gereken) asamayaGec(2); } });
      k.altBar.append(geri, ileri);

      function guncelle(yeniTamam) {
        const tamam = incelenen.size >= gereken;
        sayac.textContent = `${incelenen.size} / ${liste.length} örnek incelendi`;
        ileri.querySelector('.gk-btn-yazi').innerHTML = tamam ? (VAR[2]() ? 'Birlikte Deneyelim ›' : 'Devam ›') : `Örnekleri incele (${incelenen.size}/${gereken})`;
        ileri.classList.toggle('gk-pasif', !tamam);
        ileri.setAttribute('aria-disabled', String(!tamam));
        if (yeniTamam) { yeniden(ileri, 'gk-parla'); cue('star', { gain: 0.4 }); }
      }
      function goster(i) {
        if (i === acik) { k.oku(); return; }
        ornekTemizlik.forEach(f => { try { f(); } catch {} });
        ornekTemizlik = [];
        acik = i;
        const item = liste[i];
        k.icerik.innerHTML = '';
        sahneKur(item.sahne);
        k.gecis();
        if (typeof item.ciz === 'function') {
          try {
            const r = item.ciz(k.icerik, ctx(1, i));
            if (typeof r === 'function') ornekTemizlik.push(r);
            else if (r?.temizle) ornekTemizlik.push(() => r.temizle());
          } catch (e) { console.error(e); }
        }
        kartEls.forEach((b, j) => { b.classList.toggle('secili', j === i); b.setAttribute('aria-pressed', String(j === i)); });
        const onceTamam = incelenen.size >= gereken;
        incelenen.add(i);
        kartEls[i].classList.add('incelendi');
        k.soyle(item.metin, { duygu: 'gosteren' });
        guncelle(!onceTamam && incelenen.size >= gereken && liste.length > 1);
      }
      goster(0);
    }

    // a guided or reinforcing task; `sayar` true = the first answer counts (Pekiştirme)
    function gorevKur(gorev, asamaNo, n, { sayar, sonra, sonEtiket }) {
      k.adimSifirla();
      sahneKur(gorev.sahne);
      k.gecis();
      let kontrol = null, cozuldu = false, sayildi = false;
      const gorevAlan = el('div', 'gk-gorev');
      const devamYeri = el('div', 'gk-devam-yeri');

      const devamGoster = () => {
        const b = k.buton(sonEtiket || 'Devam ›', { sinif: 'gk-ileri gk-parla', onClick: sonra });
        devamYeri.replaceChildren(b);
        k.zamanla(() => b.focus({ preventScroll: true }), 60);
      };
      const ipucuVer = (metin) => {
        if (cozuldu) return;
        const m = metin || gorev.ipucu || TESVIK;
        k.duygu('tesvik');
        try { kontrol?.ipucuGoster?.(); } catch (e) { console.error(e); }
        k.ipucu(m);
        k.oku(m);
      };
      const dogruYap = (ovgu) => {
        if (cozuldu) return;
        cozuldu = true;
        if (sayar && !sayildi) { sayildi = true; try { onPuan?.(gorev, true); } catch (e) { console.error(e); } }
        cue('correct');
        try { efekt()?.burst?.(k.maskotEl, { count: 12, symbols: ['◆', '•', '●'] }); } catch {}
        try { kontrol?.dogruGoster?.(); } catch (e) { console.error(e); }
        k.ipucu(null);
        k.soyle(ovgu || gorev.ovgu || sec(OVGU), { duygu: 'sevinen' });
        gorevAlan.classList.add('cozuldu');
        devamGoster();
      };
      // Pekiştirme only: a wrong first answer counts once, then the right one is shown
      const yanlisYap = (aciklama) => {
        if (cozuldu) return;
        if (!sayar) return ipucuVer(aciklama);
        cozuldu = true;
        if (!sayildi) { sayildi = true; try { onPuan?.(gorev, false); } catch (e) { console.error(e); } }
        cue('retry');
        try { kontrol?.dogruGoster?.(); } catch (e) { console.error(e); }
        gorevAlan.querySelectorAll('.gk-secenek').forEach(b => { b.disabled = true; if (b.dataset.dogru === '1') b.classList.add('gk-dogru', 'is-correct'); });
        const m = aciklama || gorev.aciklama || gorev.ipucu || 'Doğrusu bu. Bir sonrakinde sen bulacaksın!';
        k.ipucu(null);
        k.soyle(m, { duygu: 'tesvik' });
        gorevAlan.classList.add('cozuldu');
        devamGoster();
      };

      kontrol = ciz(gorev.ciz, ctx(asamaNo, n, { dogruYap, ipucuVer, yanlisYap }));
      k.soyle(gorev.metin, { duygu: 'merakli' });

      if (gorev.tur === 'ozel' && typeof gorev.kur === 'function') {
        try {
          temizlikAl(gorev.kur(gorevAlan, k.icerik, { dogruYap, ipucuVer, yanlisYap: sayar ? yanlisYap : ipucuVer, kabuk: k }));
        } catch (e) { console.error(e); }
      } else {
        const izgara = el('div', 'gk-secenekler');
        const list = secenekler(gorev);
        izgara.dataset.n = list.length;
        if (list.some(s => s.svg || s.ikon)) izgara.classList.add('resimli');
        list.forEach(s => {
          const b = secenekButonu(s);
          if (k.resimli) b.classList.add('ba-btn-choice');
          if (k.resimli === 'dijital') b.append(dogruIsaret());
          if (s.dogru) b.dataset.dogru = '1';
          b.addEventListener('click', () => {
            if (cozuldu || b.disabled) return;
            if (s.dogru) {
              b.classList.add('gk-dogru', 'is-correct');
              izgara.querySelectorAll('.gk-secenek').forEach(x => { x.disabled = true; });
              dogruYap(s.ovgu);
            } else {
              // Pekiştirme: is-wrong (soft pink, a 6 px shake); Birlikte: only the shake, never a red mistake
              yeniden(b, !k.resimli ? 'gk-sars' : sayar ? 'is-wrong' : 'ba-salla');
              if (sayar) { b.classList.add('gk-yanlis'); yanlisYap(s.aciklama || s.ipucu); }
              else {
                cue('oops', { gain: 0.5 });
                b.classList.add('gk-soluk');
                b.disabled = true;
                ipucuVer(s.ipucu);
              }
            }
          });
          izgara.append(b);
        });
        gorevAlan.append(izgara);
      }
      k.alan.append(gorevAlan);
      k.altBar.append(devamYeri);
      return { gorevAlan };
    }

    // ---- 2 Birlikte (no penalty)
    function rehberli(n = 0) {
      const list = modul.rehberli;
      if (n === 'son') n = list.length - 1;
      const son = n === list.length - 1;
      gorevKur(list[n], 2, n, {
        sayar: false,
        sonEtiket: son ? (VAR[3]() ? 'Pekiştirmeye Geç ›' : 'Bitir ›') : 'Devam ›',
        sonra: () => son ? asamayaGec(3) : rehberli(n + 1)
      });
      const geri = k.buton('‹ Geri', { tur: 'ikincil', sinif: 'gk-geri', onClick: () => n > 0 ? rehberli(n - 1) : geriAsama(1) });
      if (n === 0 && onceki(1) < 0) geri.disabled = true;
      k.altBar.append(geri, noktalar(n, list.length));
    }

    // ---- 3 Pekiştirme
    function pekistir() {
      k.adimSifirla();
      sahneKur();
      if (typeof modul.pekistir === 'function') {
        const kabukApi = Object.assign(Object.create(k), {
          puan: (item, dogru) => { try { onPuanDis?.(item, dogru); } catch (e) { console.error(e); } },
          bitir: ozet => kutlama(ozet || {})
        });
        try { temizlikAl(modul.pekistir(kabukApi)); } catch (e) { console.error(e); }
        return;
      }
      // the built-in graded flow: easier items first (stable order inside a grade)
      const list = modul.pekistir.map((x, i) => [x, i]).sort((a, b) => ((a[0].zorluk || 0) - (b[0].zorluk || 0)) || a[1] - b[1]).map(x => x[0]);
      const ozet = { dogru: 0, yanlis: 0, toplam: list.length, cevaplar: [] };
      const sor = n => {
        gorevKur(list[n], 3, n, {
          sayar: true,
          sonEtiket: n === list.length - 1 ? 'Bitir ›' : 'Devam ›',
          sonra: () => n === list.length - 1 ? kutlama(ozet) : sor(n + 1)
        });
        k.altBar.append(noktalar(n, list.length));
      };
      const say = (item, dogru) => { ozet[dogru ? 'dogru' : 'yanlis']++; ozet.cevaplar.push({ item, dogru }); onPuanDis?.(item, dogru); };
      sayici = say;
      sor(0);
    }

    function kutlama(ozet = {}) {
      k.adimSifirla();
      k.hepsiBitti();
      sahneKur({ tema: (modul.sahne?.tema === 'gece' ? 'gece' : 'gunduz') });
      const toplam = ozet.toplam || 0, dogru = ozet.dogru || 0;
      const oran = toplam ? dogru / toplam : 1;
      const yildiz = oran >= 0.9 ? 3 : oran >= 0.6 ? 2 : 1;
      const kart = el('div', 'gk-kutlama',
        `<div class="gk-kutlama-kupa">${ikonHtml('kupa')}</div>` +
        `<div class="gk-kutlama-yildizlar">${[0, 1, 2].map(i => `<span style="--i:${i}">${ikonHtml(i < yildiz ? 'yildiz' : 'yildizBos')}</span>`).join('')}</div>` +
        (toplam ? `<p class="gk-kutlama-sonuc"><b>${dogru}</b> / ${toplam} doğru</p>` : ''));
      k.icerik.append(kart);
      const m = modul.kutlama || (yildiz === 3 ? 'Muhteşem! Bu dersi tamamladın.' : 'Tebrikler! Dersi bitirdin, her tekrar seni güçlendirir.');
      k.soyle(m, { duygu: 'kutlayan' });
      cue('victory');
      try { efekt()?.confetti?.(host.closest('dialog') || document.body, { count: 90 }); } catch {}
      const tekrar = k.buton('Tekrar', { tur: 'ikincil', ikon: 'tekrar', onClick: () => asamayaGec(VAR[3]() ? 3 : 0) });
      k.altBar.append(tekrar);
      if (onKapat) k.altBar.append(k.buton('Bitir', { ikonSag: 'tik', sinif: 'gk-ileri', onClick: () => onKapat(ozet) }));
      try { onBitir?.(ozet); } catch (e) { console.error(e); }
    }

    asamayaGec(Math.min(3, Math.max(0, baslangicAsama | 0)));
    return { durdur: () => k.durdur(), kabuk: k, asamayaGec, get asama() { return asama; } };
  }

  return { calistir, kabuk, konus, sus, rich, plain, dogruIsaret, asamalar: ASAMALAR.map(a => ({ ...a })) };
})();
window.gkMotor = gkMotor;
