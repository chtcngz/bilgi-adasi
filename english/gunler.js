// Haftanın Günleri (Ada 9 · Günler, 1. etap; the owner, 27.12.2026: ingilizceoyunlar.md › OY-A9-GUNLER): the seven days on a week board.
// The board has a row a day (1–7, each its own colour), beside it a wall calendar. Both are drawn here (css, svg); only the wall is a picture.
// - asama 1 (tanıtım): a day's button or its row pressed: the row glows, the calendar's page peels off, grows in the middle with the day's two names, the word is
//   said, then the page flies on, stretches into the row and is held there by a magnet. The board fills; all seven tried: Atla » is Next Stage ▶.
// - asama 2 (sınama): the buttons are mixed once (in the week's order the 5th row would be the 5th button) and then stay. 7 questions, the board empty at each: a row
//   glows, the child finds its name; the word is not said by itself, 🔊 says it. Right: the page flies there. Wrong: the button shakes, ITS row shows and says its own
//   name, then back; after two wrong the right button glows. Missed at the first try: asked once more at the end (not saved). Then the whole week, one after the other.
// - Week (on the board) and Today (on the calendar) answer a press: "week" and a wave over the rows; "today" and the real day of today (in the sınama only the word).
// The flying page is drawn on one canvas (kagit): its face is bent in 40 slices, so it curls and flutters; at rest it is flat and gives way to the real element.
//   englishGunler.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
//   englishGunler.rozet(): the etap's picture on the path (HTML)
const englishGunler = (() => {
  const RESIM = n => 'assets/images/english/gunler/' + n + '.webp?v=1';
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Sırada hangi gün var? Adını bul.', soyle: 'Sırada hangi gün var? Adını bul.' };
  // the week in its order; a day's pale and full colour
  const GUN = { Monday: ['#cbe2ee', '#5fa3c9'], Tuesday: ['#cdebdc', '#55b48c'], Wednesday: ['#e2cfe4', '#a77fb5'], Thursday: ['#fdcfad', '#ee9a5c'], Friday: ['#fbb7a4', '#e66f50'], Saturday: ['#c3dfb1', '#7bb35f'], Sunday: ['#fee08f', '#e5ad20'] };
  const SIRA = Object.keys(GUN);
  const HOP = '<svg class="hft-hop" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z" fill="currentColor"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>';
  const TAKVIM = '<svg viewBox="0 0 100 116" aria-hidden="true"><g stroke="#7b5a3c" stroke-width="1.8" stroke-linejoin="round"><path d="M9 40h84q3 0 3 3v64q0 6-6 6H15q-6 0-6-6z" fill="#e4c99e"/><path d="M6.500 38h84q3 0 3 3v62q0 6-6 6H12.500q-6 0-6-6z" fill="#f3e1c1"/>' +
    '<path d="M4 34h87v65q0 6-6 6H10q-6 0-6-6z" fill="#fffdf4"/><path d="M4 38V17q0-8 8-8h71q8 0 8 8v21z" fill="#8fc3c3"/></g><path d="M12 13.500h71" stroke="#ffffff66" stroke-width="2.400" stroke-linecap="round"/>' +
    '<g fill="none" stroke-linecap="round"><path d="M24 14V5M71 14V5" stroke="#7b5a3c" stroke-width="6.500"/><path d="M24 14V5M71 14V5" stroke="#f1e2c8" stroke-width="3.500"/></g></svg>';
  const YAPRAK = { x: 4 / 100, y: 38 / 116, w: 87 / 100, h: 67 / 116 };       // the page on the calendar
  const DON = -.045;                                                           // the page's slant in the middle, radians
  const araya = (a, b, t) => a + (b - a) * t, sikis = t => Math.max(0, Math.min(1, t)), yumusak = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;

  /* ---------- the paper: every flying page, on one canvas ---------- */
  function kagit(tuval) {
    const c = tuval.getContext('2d'), yuz = document.createElement('canvas'), y = yuz.getContext('2d'), ucanlar = new Set();
    let oran = 1, W = 0, H = 0, istek = 0;
    const boy = (w, h) => { oran = Math.min(2, window.devicePixelRatio || 1); W = w; H = h; tuval.width = Math.round(w * oran); tuval.height = Math.round(h * oran); };
    // one page: its middle, size, turn; aci(u): how much it leans away at u (0–1 along its bend), dikey: bent from top to bottom, else from left to right
    function ciz({ x, y: yy, w, h, don, aci, dikey, tepe, yazi, boyut, tr, trGor, yaziGor, yukari }) {
      const N = 40, kw = Math.max(1, Math.ceil(w * oran)), kh = Math.max(1, Math.ceil(h * oran)), r = Math.min(9, h * .12);
      if (yuz.width < kw) yuz.width = kw; if (yuz.height < kh) yuz.height = kh;
      y.setTransform(1, 0, 0, 1, 0, 0); y.clearRect(0, 0, yuz.width, yuz.height); y.scale(oran, oran);
      y.beginPath(); y.roundRect(.8, .8, w - 1.6, h - 1.6, r); y.fillStyle = '#fffdf4'; y.fill();
      if (yaziGor > 0) {
        y.textAlign = 'center'; y.textBaseline = 'alphabetic';
        const kay = trGor * -.41 * boyut;                                      // alone in the middle, or over its Turkish
        y.globalAlpha = yaziGor; y.fillStyle = '#4a3222'; y.font = '900 ' + boyut + 'px Nunito, sans-serif'; y.fillText(yazi, w / 2, h / 2 + kay + .329 * boyut);
        if (trGor > 0) { y.globalAlpha = yaziGor * trGor; y.fillStyle = '#276e7e'; y.font = '900 ' + boyut * .7 + 'px Nunito, sans-serif'; y.fillText(tr, w / 2, h / 2 + .56 * boyut + .329 * boyut * .7); }
        y.globalAlpha = 1;
      }
      // the light on the bend: laid on the face once, so the slices leave no lines
      const g = dikey ? y.createLinearGradient(0, 0, 0, h) : y.createLinearGradient(0, 0, w, 0);
      for (let i = 0; i <= 12; i++) { const s = Math.sin(aci(i / 12)); g.addColorStop(i / 12, s > 0 ? 'rgba(120,78,40,' + (s * .34).toFixed(3) + ')' : 'rgba(255,255,255,' + (-s * .5).toFixed(3) + ')'); }
      y.globalCompositeOperation = 'source-atop'; y.fillStyle = g; y.fillRect(0, 0, w, h); y.globalCompositeOperation = 'source-over';
      y.beginPath(); y.roundRect(.8, .8, w - 1.6, h - 1.6, r); y.strokeStyle = '#b9936a'; y.lineWidth = 1.5; y.stroke();
      // the bent surface: how far along and how near each slice is
      const boyu = dikey ? h : w, en = dikey ? w : h, yol = [0], derin = [0];
      for (let i = 0; i < N; i++) { const a = aci((i + .5) / N); yol.push(yol[i] + Math.cos(a) * boyu / N); derin.push(derin[i] + Math.sin(a) * boyu / N); }
      const orta = araya(yol[N] / 2, boyu / 2, tepe), dz = derin[N >> 1], buyu = i => 1 / (1 - Math.max(-.45, Math.min(.45, (derin[i] - dz * (1 - tepe)) / 900)));
      const kon = i => [yol[i] - orta, -(derin[i] - dz * (1 - tepe)) * (dikey ? .1 : .38), en * buyu(i)];
      c.save(); c.setTransform(oran, 0, 0, oran, x * oran, yy * oran); c.rotate(don);
      // its shadow falls farther the higher it is
      c.save(); c.shadowColor = 'rgba(80,48,20,' + (.36 - yukari * .12).toFixed(2) + ')'; c.shadowBlur = (4 + yukari * 20) * oran; c.shadowOffsetX = yukari * 7 * oran; c.shadowOffsetY = (2 + yukari * 18) * oran;
      c.beginPath();
      for (let i = 0; i <= N; i++) { const [p, k, e] = kon(i); dikey ? c.lineTo(k - e / 2 + 2, p) : c.lineTo(p, k - e / 2 + 2); }
      for (let i = N; i >= 0; i--) { const [p, k, e] = kon(i); dikey ? c.lineTo(k + e / 2 - 2, p) : c.lineTo(p, k + e / 2 - 2); }
      c.closePath(); c.fillStyle = '#f3e6cd'; c.fill(); c.restore();
      for (let i = 0; i < N; i++) {
        const [p, k, e] = kon(i), son = kon(i + 1)[0], boyc = Math.max(.4, son - p) + (i < N - 1 ? .8 : 0);
        if (dikey) c.drawImage(yuz, 0, i * h / N * oran, w * oran, h / N * oran, k - e / 2, p, e, boyc);
        else c.drawImage(yuz, i * w / N * oran, 0, w / N * oran, h * oran, p, k - e / 2, boyc, e);
      }
      c.restore();
    }
    const kare = an => {
      istek = 0;
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, tuval.width, tuval.height);
      for (const u of [...ucanlar]) {
        const t = sikis((an - (u.bas ??= an)) / u.sure);
        if (t >= 1) { ucanlar.delete(u); if (u.kal) { ucanlar.add(u); ciz(u.hal(1)); if (!u.oldu) { u.oldu = true; u.bitince(); } } else u.bitince(); continue; }
        ciz(u.hal(t));
      }
      if ([...ucanlar].some(u => !u.oldu)) istek ||= requestAnimationFrame(kare);
    };
    const basla = () => { istek ||= requestAnimationFrame(kare); };
    return { boy, uc: u => { ucanlar.add(u); basla(); return u; }, birak: u => ucanlar.delete(u), sil: () => { ucanlar.clear(); basla(); }, dur: () => { ucanlar.clear(); cancelAnimationFrame(istek); } };
  }

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = SIRA.filter(k => TR[k]), N = KELIME.length;
    let dizi = KELIME;
    if (asama === 2) do dizi = mix(KELIME); while (dizi.filter((k, i) => k === KELIME[i]).length > 1);
    const dug = k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + esc(k) + '</button>';
    c.stage.innerHTML = '<div class="ev hft asama-' + asama + '" lang="tr"><div class="ev-sahne"><i class="hft-duvar" aria-hidden="true"></i>' +
      '<div class="hft-pano"><div class="hft-ic">' + KELIME.map((k, i) => '<div class="hft-satir" data-k="' + k + '" style="--a:' + GUN[k][0] + ';--k:' + GUN[k][1] + ';--i:' + i + '"><b class="hft-no">' + (i + 1) + '</b><span class="hft-yer">' +
        '<span class="hft-kagit" lang="en"><i class="hft-mik" aria-hidden="true"></i>' + esc(k) + '</span></span><i class="hft-isilti" aria-hidden="true">' + '<b></b>'.repeat(8) + '</i></div>').join('') + '</div>' +
      '<button type="button" class="hft-hafta" aria-label="week"><span lang="en">Week</span><small>· hafta</small>' + HOP + '</button></div>' +
      '<div class="hft-takvim"><div class="hft-sallan">' + TAKVIM + '<p class="hft-sayfa" aria-live="polite"></p><button type="button" class="hft-bugun" aria-label="today"><span lang="en">Today</span>' + HOP + '</button></div></div>' +
      '<canvas class="hft-tuval" aria-hidden="true"></canvas><p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir güne dokun.' : GOREV.yazi) + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler"><div class="hft-sira">' + dizi.slice(0, 4).map(dug).join('') + '</div><div class="hft-sira">' + dizi.slice(4).map(dug).join('') + '</div></div>' +
      '<button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla'), ad = $('.ev-ad'), pano = $('.hft-pano'), takvim = $('.hft-takvim'), sayfa = $('.hft-sayfa'), bar = englishUstBar.kur(root, N);
    const dugme = {}, satir = {};
    for (const b of root.querySelectorAll('.ev-dugme')) dugme[b.dataset.k] = b;
    for (const e of root.querySelectorAll('.hft-satir')) satir[e.dataset.k] = e;
    const K = kagit($('.hft-tuval'));
    bar.biten(0);

    /* ---------- the places ---------- */
    let geo = null;
    const olcek = document.createElement('canvas').getContext('2d'), genis = (t, px) => { olcek.font = '900 ' + px + 'px Nunito, sans-serif'; return olcek.measureText(t).width; };
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, alcak = H < 480, ayar = (o) => { for (const [k, v] of Object.entries(o)) root.style.setProperty('--' + k, v); };
      root.classList.toggle('yan', !dik);
      // the buttons: 4 + 3 upright (the owner), each as wide as its word needs, one size of letters; one row on its side
      const bosluk = W < 420 ? 6 : 10, eni = Math.min(W - 16, dik ? 640 : 1100), sira = dik ? [dizi.slice(0, 4), dizi.slice(4)] : [dizi];
      const yazi = Math.min(alcak ? 20 : 26, ...sira.map(s => (eni - (s.length - 1) * bosluk - s.length * (W < 420 ? 13 : 22)) / s.reduce((t, k) => t + genis(k, 100), 0) * 100));
      const bh = Math.round(alcak ? 44 : Math.max(44, Math.min(H * .062, 62)));
      ayar({ 'ev-bh': bh + 'px', 'ev-yazi': yazi.toFixed(1) + 'px', 'hft-bosluk': bosluk + 'px', 'hft-eni': eni + 'px' });
      const G = alt.offsetHeight, ub = $('.ub').offsetTop + 42, ust = ub + (alcak ? 6 : 10), yer = H - G - ust - (alcak ? 2 : 8);
      let pw, ph, px, py, tw;
      const TB = 1.16, tag = alcak ? 33 : dik && H < 700 ? 34 : 38;           // the calendar's shape; the Week sign, half over the frame
      if (dik) {
        tw = Math.min(W * .36, (yer - tag / 2) * .27 / TB, 230);
        ph = Math.min(yer - tag / 2 - tw * TB - 14, W * 1.25); pw = Math.min(W - 24, ph * 1.12);
        const artan = yer - tag / 2 - ph - tw * TB;
        px = (W - pw) / 2; py = ust + tag / 2 + artan * .2;
        kutu(takvim, (W - tw) / 2, py + ph + artan * .4, tw, tw * TB);
      } else {
        ph = yer - tag / 2; pw = Math.min(W * .56, ph * (alcak ? 1.75 : 1.15)); py = ust + tag / 2;
        const sag = W - pw; tw = Math.min(sag * .55, ph * .72 / TB, 330);
        px = Math.max(14, (sag - tw) * .28);
        kutu(takvim, px + pw + (W - px - pw - tw) / 2, py + (ph - tw * TB) * .5, tw, tw * TB);
      }
      kutu(pano, px, py, pw, ph);
      const cer = Math.max(9, Math.min(pw * .028, 18)), ara = Math.max(3, ph * .011), rh = (ph - 2 * cer - tag * .5 - ara * 8 + ara) / 7;
      ayar({ 'hft-cer': cer + 'px', 'hft-tag': tag + 'px', 'hft-ara': ara + 'px', 'hft-rh': rh + 'px', 'hft-no': Math.min(rh * 1.2, pw * .17) + 'px', 'hft-tw': tw + 'px' });
      const slot = pw - 2 * cer - 3 * ara - Math.min(rh * 1.2, pw * .17), rf = Math.min(rh * .64, slot / (genis('Wednesday', 100) / 100) * .72);
      ayar({ 'hft-yazi': rf.toFixed(1) + 'px' });
      // the page in the middle: the word at least 32 px on a phone, 28 sideways, 44 on a tablet (OY-GORSEL)
      const bf = alcak ? 32 : Math.max(36, Math.min(W * .095, H * .062, 58)), ow = genis('Wednesday', bf) + bf * 1.5, oh = Math.min(ow * .74, bf * 3.7);
      const ox = W / 2, oy = dik ? py + ph * .52 : alcak ? py + ph * .5 : H * .45;
      ayar({ 'ev-ad': bf / .72 + 'px' });
      Object.assign(ad.style, { fontSize: bf + 'px', width: ow + 'px', height: oh + 'px', left: ox - ow / 2 + 'px', top: oy - oh / 2 + 'px', rotate: DON + 'rad' });
      geo = { W, H, rf, orta: { x: ox, y: oy, w: ow, h: oh, don: DON, boyut: bf } };
      K.boy(W, H);
      bitirUcus();
    }
    const bul = (e, don = 0, boyut = geo.rf) => { const r = e.getBoundingClientRect(), a = root.getBoundingClientRect(); return { x: r.left - a.left + r.width / 2, y: r.top - a.top + r.height / 2, w: r.width, h: r.height, don, boyut }; };
    const yaprak = () => { const t = bul(takvim), w = t.w * YAPRAK.w; return { x: t.x + t.w * (YAPRAK.x + YAPRAK.w / 2 - .5), y: t.y + t.h * (YAPRAK.y + YAPRAK.h / 2 - .5), w, h: t.h * YAPRAK.h, don: 0, boyut: w * .17 }; };

    /* ---------- a page's way ---------- */
    let no = 0, yolda = null;
    const isikSil = () => { for (const k of KELIME) satir[k].classList.remove('yanan', 'soru'); };
    const isik = (k, sinif = 'yanan') => { isikSil(); satir[k].classList.add(sinif); };
    const oynat = (e, sinif) => { e.classList.remove(sinif); void e.offsetWidth; e.classList.add(sinif); };
    const kon = (k, canli) => { const s = satir[k]; s.classList.add('dolu'); if (canli) { oynat(s, 'kondu'); cue('pop', { gain: .5 }); } };
    const bosalt = () => { for (const k of KELIME) satir[k].classList.remove('dolu', 'kondu', 'goz'); };
    // the page on its way is at its row at once (another press, the window turned)
    function bitirUcus() { ad.classList.remove('var'); K.sil(); if (yolda) { const y = yolda; yolda = null; kon(y.k, false); y.sonra?.(); } }
    const egri = (a, m, b, t) => (1 - t) ** 2 * a + 2 * t * (1 - t) * m + t * t * b;
    // off the calendar: the lower edge curls up, the page tears away and floats up to B, growing
    function kopar(k, B, sure, bitince, kal) {
      const A = yaprak(), yan = B.x < A.x - 40 ? -1 : 1, mx = (A.x + B.x) / 2 + yan * Math.min(70, geo.W * .1), my = Math.min(A.y, B.y) - 24;
      oynat($('.hft-sallan'), 'koptu'); cue('whoosh', { gain: .45 });
      return K.uc({ sure, bitince, kal, hal: t => {
        const q = yumusak(sikis((t - .2) / .8)), kivrim = Math.sin(Math.PI * Math.min(1, t * 1.12)) ** .8 * (t < 1 / 1.12 ? 1 : 0), dal = Math.sin(Math.PI * t) * .62;
        return { x: egri(A.x, mx, B.x, q), y: egri(A.y, my, B.y, q), w: araya(A.w, B.w, q), h: araya(A.h, B.h, q), don: B.don * q + Math.sin(q * Math.PI * 2) * .16 * yan,
          aci: u => kivrim * 1.15 * u * u * (1 - q * .55) - dal * Math.sin(u * 5.2 - t * 9) * q, dikey: true, tepe: 1 - q, yazi: k, tr: TR[k], boyut: araya(A.boyut, B.boyut, q), trGor: kal ? 1 : sikis(1 - q * 1.8), yaziGor: kal && t === 1 ? 0 : sikis(t * 4), yukari: Math.sin(q * Math.PI / 2) };
      } });
    }
    // on to its row: up a little, then down in a bow, the page stretches into a strip and ripples like a ribbon
    function kondur(k, A, sure, bitince) {
      const B = bul(satir[k].querySelector('.hft-kagit')), yan = B.x < A.x ? -1 : 1, mx = (A.x + B.x) / 2 - yan * Math.min(90, geo.W * .14), my = Math.min(A.y, B.y) - Math.min(70, geo.H * .09);
      return K.uc({ sure, bitince, hal: t => {
        const q = yumusak(t), s = yumusak(sikis((t - .08) / .8)), dal = Math.sin(Math.PI * t) ** .9;
        return { x: egri(A.x, mx, B.x, q), y: egri(A.y, my, B.y, q), w: araya(A.w, B.w, s), h: araya(A.h, B.h, s), don: A.don * (1 - q) + Math.sin(t * Math.PI * 2) * .1 * yan,
          aci: u => dal * .85 * Math.sin(u * 6.3 - t * 10), dikey: false, tepe: 0, yazi: k, tr: TR[k], boyut: araya(A.boyut, B.boyut, s), trGor: sikis(1 - s * 1.8), yaziGor: 1, yukari: 1 - q ** 3 };
      } });
    }
    // the whole of it: row, page, word, row. sonra: it is in its place
    function gonder(k, sonra) {
      bitirUcus();
      const bu = ++no;
      isik(k); satir[k].classList.remove('dolu', 'kondu', 'goz');
      yolda = { k, sonra };
      const ucan = kopar(k, geo.orta, 780, () => {
        if (bu !== no) return;
        ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k]; ad.classList.add('var');
      }, true);
      later(() => { if (bu === no) say(k); }, 640);
      later(() => {
        if (bu !== no || !yolda) return;
        ad.classList.remove('var'); K.birak(ucan); cue('whoosh', { gain: .3 });
        kondur(k, geo.orta, 700, () => { if (bu !== no || !yolda) return; yolda = null; kon(k, true); sonra?.(); });
      }, 1950);
    }

    /* ---------- Week and Today ---------- */
    let bugunNo = 0;
    const sayfaYaz = (en, tr) => { sayfa.innerHTML = en || tr ? (en ? '<b lang="en">' + en + '</b>' : '') + (tr ? '<span>' + tr + '</span>' : '') : ''; if (en || tr) oynat(sayfa, 'yeni'); };
    const soruIsareti = () => { sayfa.innerHTML = '<em>?</em>'; };
    const dalga = () => { oynat(pano, 'dalga'); later(() => pano.classList.remove('dalga'), 1500); };
    $('.hft-hafta').onclick = () => {
      if (asama === 2 && kilit && !root.classList.contains('bitti')) return;
      cue('tap'); sus(); if (asama === 1) { bitirUcus(); no++; isikSil(); dalga(); }
      const e = $('.hft-hafta'); oynat(e, 'basildi'); say('week');
      later(() => e.classList.remove('basildi'), 2400);
    };
    $('.hft-bugun').onclick = () => {
      if (asama === 2 && kilit && !root.classList.contains('bitti')) return;
      cue('tap'); sus(); oynat($('.hft-bugun'), 'basildi'); say('today');
      if (asama === 2) return;
      bitirUcus(); isikSil();
      const bu = ++no, b = ++bugunNo, k = SIRA[(new Date().getDay() + 6) % 7];
      for (const d in dugme) dugme[d].classList.remove('secili');
      sayfaYaz('', 'bugün');
      later(() => { if (bu !== no) return; sayfaYaz(k, TR[k]); isik(k); say(k); }, 1100);
      later(() => { if (b === bugunNo) { sayfaYaz(); if (bu === no) isikSil(); } }, 4200);
    };
    let kilit = true;

    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    document.fonts?.load('900 30px Nunito').then(() => { if (live.on) yerlestir(); });
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4, { colours: SIRA.map(k => GUN[k][1]), symbols: ['▬', '■', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    function stop() { live.on = false; sus(); ro.disconnect(); K.dur(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      englishUstBar.ucur(root);
      const denenen = new Set();
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = k => {
        cue('tap'); sus(); sayfaYaz(); bugunNo++;
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        const yeni = !denenen.has(k);
        if (yeni) { denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size); }
        const hepsi = yeni && denenen.size === N;
        gonder(k, hepsi ? () => later(() => { kutla(); englishUstBar.gec(root); if (!yolda) { dugme[k].classList.remove('secili'); isikSil(); dalga(); } }, 700) : null);
      };
      for (const k of KELIME) { dugme[k].onclick = () => sec(k); satir[k].onclick = () => sec(k); }
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(KELIME);
    let soru = -1, yanlis = 0;
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    const sor = () => { isik(sorular[soru], 'soru'); soruIsareti(); later(() => { kilit = false; root.dataset.soru = sorular[soru]; }, 300); };
    function sonraki() {
      soru++;
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu');
      bar.soru(Math.min(soru, N - 1));
      yanlis = 0;
      isikSil(); bosalt();
      later(sor, 450);
    }
    for (const k of KELIME) dugme[k].onclick = () => {
      if (kilit) return;
      const b = dugme[k], dogru = sorular[soru];
      kilit = true;
      delete root.dataset.soru;
      sus();
      if (yanlis === 0 && soru < N) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        cue('correct');
        b.classList.remove('ipucu'); b.classList.add('dogru');
        sayfaYaz();
        gonder(k, () => later(soru === sorular.length - 1 ? bitir : sonraki, 1000));
      } else {
        cue('wrong');
        yanlis++;
        oynat(b, 'yanlis');
        later(() => { isik(k); satir[k].classList.add('goz'); say(k); }, 350);
        later(() => {
          b.classList.remove('yanlis'); satir[k].classList.remove('goz');
          if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
          sor();
        }, 2100);
      }
    };
    // the end: the week once more, a page after the other, each day said as it comes to its place
    function bitir() {
      for (const d in dugme) dugme[d].classList.remove('dogru', 'ipucu');
      isikSil(); bosalt(); sayfaYaz();
      bar.biten(N);
      root.classList.add('bitti');
      const adim = 880;
      KELIME.forEach((k, i) => later(() => {
        const B = bul(satir[k].querySelector('.hft-kagit'));
        kopar(k, B, 720, () => { isik(k); kon(k, true); say(k); });
      }, 350 + i * adim));
      later(() => { isikSil(); dalga(); kutla(); }, 350 + N * adim + 700);
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 400); } });
    return stop;
  }

  const rozet = () => '<span class="en-renk hft-rozet">' + TAKVIM + '<i>' + SIRA.map(k => '<b style="background:' + GUN[k][1] + '"></b>').join('') + '</i></span>';
  return { oyna, rozet };
})();
