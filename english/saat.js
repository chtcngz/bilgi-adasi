// Zaman Odası (Ada 9 · Saat, 1. etap; the owner, 27.12.2026: ingilizceoyunlar.md › OY-A9-SAAT): clock, watch, alarm, time, hour, minute, o'clock, half past.
// A room with a wall clock, a wrist watch and a digital alarm clock that always show the same time, and a window whose sky follows it. The pictures give only the cases:
// the dials, the hands, the pendulum, the digits and the sky are drawn here (svg). Nothing comes to the front: each word is shown in its place, one emphasis at a time.
//   clock   its pendulum swings, tick tock           watch   its second hand runs             alarm   the three ring one after the other: trill, bip bip, one gong
//   time    the hands run, day and night go by       hour    the short hand one hour on, +1   minute  the long hand one step on, +1 (both on the wall clock and the digits)
//   o'clock the next full hour, the whole dial is painted, 12 and :00 light up   half past  the long hand to 6, half the dial is painted, :30 lights up
// Easily mixed up, so (the owner): :00 is seen only at o'clock, :30 only at half past; hour and minute start from ten past.
// - asama 1 (tanıtım): eight word buttons, or a press on one of the three clocks; the names come up, the word is said. All tried: Atla » is Next Stage ▶.
// - asama 2 (sınama): a card and Başla ▶, then 8 questions in a mixed order: a move is seen, the child finds its written word (o'clock, half past: the phrase with a gap, three ____); the word is not said by itself, 🔊 says it.
//   Right: the move once more, the names, the word. Wrong: the button shakes, ITS move and name, then the asked one again; after two wrong the right button glows.
//   A word missed at its first try is asked once more at the end (not saved).
//   englishSaat.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
//   englishSaat.rozet(): the etap's picture on the path (HTML)
const englishSaat = (() => {
  const RESIM = n => 'assets/images/english/saat/' + n + '.webp?v=1';
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Saate bak, doğru kelimeyi bul.', soyle: 'Saate bak, doğru kelimeyi bul.' };
  const SAYI = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
  const SAYI_TR = ['on iki', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on', 'on bir'];
  // when the word is said after its move began, and when the move is over (ms)
  const SOZ = { clock: 900, watch: 900, alarm: 2700, time: 900, hour: 1700, minute: 1500, "o'clock": 2000, 'half past': 2000 };
  const SURE = { clock: 2700, watch: 2500, alarm: 3900, time: 4200, hour: 3100, minute: 2900, "o'clock": 3700, 'half past': 3700 };
  const SAATLER = ['clock', 'watch', 'alarm'];
  const sikis = t => Math.max(0, Math.min(1, t)), araya = (a, b, t) => a + (b - a) * t, yumusak = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;

  /* ---------- the sky: its two colours by the hour, how much of the night lies on the room ---------- */
  const GOK = [[0, '#1f2f5c', '#4d5f96', 1], [5, '#26376a', '#5f6ea6', 1], [6.5, '#a9cfe6', '#ffd3a6', .2], [9, '#8fcdee', '#dff3fb', 0], [16, '#8fcdee', '#dff3fb', 0], [18, '#b79bd0', '#f6a58c', .3], [20, '#1f2f5c', '#4d5f96', 1], [24, '#1f2f5c', '#4d5f96', 1]];
  const ayir = r => [1, 3, 5].map(i => parseInt(r.slice(i, i + 2), 16)), renk = (a, b, t) => { const p = ayir(a), q = ayir(b); return 'rgb(' + p.map((v, i) => Math.round(araya(v, q[i], t))).join() + ')'; };
  function gokHali(sa) {
    const i = Math.max(0, GOK.findIndex(g => g[0] > sa) - 1), a = GOK[i], b = GOK[i + 1], t = (sa - a[0]) / (b[0] - a[0]);
    return { ust: renk(a[1], b[1], t), alt: renk(a[2], b[2], t), gece: araya(a[3], b[3], t) };
  }
  // the two rooms, in the picture's pixels: the window's panes, the box round them
  const ODA = {
    dik: { w: 1125, h: 2000, cam: [0, 312, 248, 769], panes: [[0, 312, 80, 487], [99, 312, 248, 487], [0, 505, 80, 676], [99, 505, 248, 676], [0, 712, 75, 888], [94, 712, 247, 888], [0, 906, 75, 1081], [94, 906, 247, 1081]] },
    yatay: { w: 2900, h: 1333, cam: [0, 208, 167, 512], panes: [[0, 208, 54, 325], [66, 208, 167, 325], [0, 336, 54, 450], [66, 336, 167, 450], [0, 473, 51, 592], [62, 473, 166, 592], [0, 603, 51, 720], [62, 603, 166, 720]] }
  };
  function gokCiz(tur) {
    const M = ODA[tur], [x, y, w, h] = M.cam, r = w * .14, id = 'zo-' + tur;
    return '<svg class="zo-gok" viewBox="0 0 ' + M.w + ' ' + M.h + '" aria-hidden="true"><defs><linearGradient id="' + id + '-g" x2="0" y2="1"><stop class="zo-g1"/><stop class="zo-g2" offset="1"/></linearGradient>' +
      '<clipPath id="' + id + '-c">' + M.panes.map(([a, b, c, d]) => '<rect x="' + a + '" y="' + b + '" width="' + (c - a) + '" height="' + (d - b) + '"/>').join('') + '</clipPath></defs><g clip-path="url(#' + id + '-c)">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#' + id + '-g)"/><g class="zo-yildiz" fill="#fff8d8">' +
      Array.from({ length: 10 }, (_, i) => '<circle cx="' + (x + w * ((i * .37 + .12) % 1)).toFixed(1) + '" cy="' + (y + h * ((i * .23 + .05) % .6)).toFixed(1) + '" r="' + (w * .012).toFixed(1) + '"/>').join('') + '</g>' +
      '<circle class="zo-gunes" r="' + r + '" fill="#ffd35c" stroke="#e9a93a" stroke-width="' + w * .012 + '"/>' +
      '<path class="zo-ay" d="M' + r * .35 + ' ' + -r + 'A' + r + ' ' + r + ' 0 1 0 ' + r + ' ' + r * .45 + 'A' + r * .85 + ' ' + r * .85 + ' 0 0 1 ' + r * .35 + ' ' + -r + 'z" fill="#fbf3d0" stroke="#d9cf9f" stroke-width="' + w * .008 + '"/>' +
      '<path class="zo-tepe1" d="M' + x + ' ' + (y + h * .84) + 'q' + w * .3 + ' ' + -h * .09 + ' ' + w * .6 + ' 0t' + w * .6 + ' ' + -h * .02 + 'V' + (y + h) + 'H' + x + 'z"/>' +
      '<path class="zo-tepe2" d="M' + x + ' ' + (y + h * .93) + 'q' + w * .5 + ' ' + -h * .08 + ' ' + w + ' ' + h * .01 + 'V' + (y + h) + 'H' + x + 'z"/></g></svg>';
  }

  /* ---------- the clocks ---------- */
  const R = 112;      // a dial's radius in its picture's pixels
  const kolu = (sinif, boy, en) => '<g class="zo-kol ' + sinif + '"><path class="zo-kenar" d="M0 13V' + -boy + '" stroke-width="' + (en + 5) + '"/><path class="zo-dolgu" d="M0 13V' + -boy + '" stroke-width="' + en + '"/></g>';
  function kadran(sayili) {
    let t = '';
    for (let i = 1; i <= 12; i++) {
      const a = i * Math.PI / 6, x = Math.sin(a), y = -Math.cos(a), n = v => (v * R).toFixed(1);
      t += sayili ? '<text data-n="' + i + '" x="' + n(x * .79) + '" y="' + n(y * .79) + '">' + i + '</text>' : '<path d="M' + n(x * .78) + ' ' + n(y * .78) + 'L' + n(x * .92) + ' ' + n(y * .92) + '" stroke-width="' + (i % 3 ? 4 : 7) + '"/>';
    }
    return '<circle r="' + R + '" fill="#fff8e6"/><path class="zo-dilim"/><g class="' + (sayili ? 'zo-sayi' : 'zo-cizgi') + '">' + (sayili ? '<circle class="zo-on2" cy="-88" r="21"/><circle class="zo-alti" cy="88" r="19"/>' : '') + t + '</g>' +
      kolu('zo-akrep', R * .42, 11) + kolu('zo-yelkovan', R * .61, 7) + (sayili ? '' : '<path class="zo-saniye" d="M0 20V-92"/>') + '<circle class="zo-gobek" r="8.500"/>';
  }
  const PARCA = { a: 'M5 0H35', b: 'M40 5V35', c: 'M40 45V75', d: 'M5 80H35', e: 'M0 45V75', f: 'M0 5V35', g: 'M5 40H35' }, YANAN = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'];
  const hane = (n, x) => '<g class="zo-hane" data-h="' + n + '" transform="translate(' + x + ' 0)">' + Object.entries(PARCA).map(([k, d]) => '<path data-p="' + k + '" d="' + d + '"/>').join('') + '</g>';
  const DALGA = '<i class="zo-dalga" aria-hidden="true"><b></b><b></b></i>', HALE = '<i class="zo-hale" aria-hidden="true"></i>';
  const ARTI = '<span class="zo-arti" aria-hidden="true">+1</span>';
  const img = n => '<img src="' + RESIM(n) + '" alt="" draggable="false">';
  const SAAT_HTML = {
    clock: '<div class="zo-esya" data-k="clock" data-esya role="img" aria-label="duvar saati">' + HALE + '<div class="zo-ic">' + img('clock') + '<svg viewBox="0 0 365 560" aria-hidden="true"><g transform="translate(181.500 183)">' + kadran(true) + '</g>' +
      '<path d="M118 369H245V468L181.500 502L118 468z" fill="#6d5147"/><g class="zo-sarkac"><path d="M181.500 370V432" stroke="#d9ab58" stroke-width="6"/><circle cx="181.500" cy="440" r="24" fill="#efc366" stroke="#5a3626" stroke-width="3.500"/><path d="M168 434q3-9 12-11" fill="none" stroke="#fff3cf" stroke-width="4" stroke-linecap="round"/></g></svg></div>' + DALGA + ARTI + '</div>',
    watch: '<div class="zo-esya" data-k="watch" data-esya role="img" aria-label="kol saati">' + HALE + '<i class="zo-golge"></i><div class="zo-ic">' + img('watch') + '<svg viewBox="0 0 350 535" aria-hidden="true"><g transform="translate(163.500 264)">' + kadran(false) + '</g></svg></div><i class="zo-ayak"></i>' + DALGA + '</div>',
    alarm: '<div class="zo-esya" data-k="alarm" data-esya role="img" aria-label="dijital çalar saat">' + HALE + '<i class="zo-golge"></i><div class="zo-ic">' + img('alarm') + '<svg viewBox="0 0 500 320" aria-hidden="true"><rect x="36" y="80" width="428" height="184" rx="18" fill="#51453f"/><g class="zo-rakam" transform="translate(62 132)">' +
      hane(0, 0) + hane(1, 82) + '<path class="zo-nokta" d="M163 24v.1M163 58v.1"/>' + hane(2, 204) + hane(3, 286) + '</g><path class="zo-zil" d="M430 96c-9 0-13 7-13 16l-4 9h34l-4-9c0-9-4-16-13-16zM425 126a5 5 0 0 0 10 0"/></svg></div>' + DALGA + ARTI + '</div>'
  };
  const ORAN = { clock: 365 / 560, watch: 350 / 535, alarm: 500 / 320, masa: 550 / 403 };

  // the wall clock's greatest height (the owner, 28.12.2026: it was too big); a phone held sideways has a small one already
  const enBoy = (W, H, dik, alcak) => alcak ? H : dik ? Math.min(W * .78, H * .4) : H * .56;

  // what draws one time (zaman: { sa, dk }) on every clock in the root and in its window; the rule game of today, now, at uses it too (bugun.js)
  function cizici(root, zaman) {
    const bul = s => [...root.querySelectorAll(s)];
    const hepsi = { akrep: bul('.zo-akrep'), yelkovan: bul('.zo-yelkovan'), dilim: bul('.zo-dilim'), hane: bul('.zo-hane').map(h => [...h.children]) };
    let gok = null, eskiRakam = '', tur = '';
    const rakamYaz = (sa, dk) => {
      const s = String(Math.floor(sa) % 12 || 12).padStart(2, ' ') + String(Math.floor(dk)).padStart(2, '0');
      if (s === eskiRakam) return;
      eskiRakam = s;
      hepsi.hane.forEach((h, i) => { const y = YANAN[s[i]] || ''; for (const p of h) p.classList.toggle('yan', y.includes(p.dataset.p)); });
    };
    function ciz(rakam = true) {
      const { sa, dk } = zaman, ts = (sa + dk / 60) % 24;
      for (const e of hepsi.akrep) e.setAttribute('transform', 'rotate(' + ((sa % 12) * 30 + dk / 2).toFixed(2) + ')');
      for (const e of hepsi.yelkovan) e.setAttribute('transform', 'rotate(' + (dk * 6).toFixed(2) + ')');
      if (rakam) rakamYaz(sa, dk);
      if (!gok) return;
      const { ust, alt: a, gece } = gokHali(ts), [x, y, w, h] = gok.M.cam, el = gok.el;
      el.g1.setAttribute('stop-color', ust); el.g2.setAttribute('stop-color', a);
      el.yildiz.setAttribute('opacity', sikis(gece * 1.6 - .6)); el.tepe1.setAttribute('fill', renk('#a9c886', '#4c6a5c', gece)); el.tepe2.setAttribute('fill', renk('#8fb56f', '#3c584c', gece));
      const yol = (e, i) => { e.setAttribute('transform', 'translate(' + (x + w * araya(.06, .94, i)).toFixed(1) + ' ' + (y + h * (1.02 - .86 * Math.sin(Math.PI * i))).toFixed(1) + ')'); e.setAttribute('opacity', i > 0 && i < 1 ? 1 : 0); };
      yol(el.gunes, (ts - 6) / 13); yol(el.ay, ((ts - 18.5 + 24) % 24) / 12);
      root.style.setProperty('--zo-gece', gece.toFixed(3));
    }
    // the painted part of the dials: from 12 to the long hand
    const dilim = dk => { const a = dk * Math.PI / 30, d = dk >= 60 ? 'M0 ' + -R + 'A' + R + ' ' + R + ' 0 1 1 0 ' + R + 'A' + R + ' ' + R + ' 0 1 1 0 ' + -R + 'z' : dk ? 'M0 0V' + -R + 'A' + R + ' ' + R + ' 0 ' + (dk > 30 ? 1 : 0) + ' 1 ' + (Math.sin(a) * R).toFixed(1) + ' ' + (-Math.cos(a) * R).toFixed(1) + 'z' : ''; for (const e of hepsi.dilim) e.setAttribute('d', d); };
    // the room upright or wide, its sky in it
    function odaKur(oda, yeni) {
      if (tur === yeni) return;
      tur = yeni;
      oda.style.backgroundImage = 'url("' + RESIM('oda-' + tur) + '")'; oda.innerHTML = gokCiz(tur);
      gok = { M: ODA[tur], el: Object.fromEntries(['g1', 'g2', 'yildiz', 'gunes', 'ay', 'tepe1', 'tepe2'].map(k => [k, oda.querySelector('.zo-' + k)])) };
    }
    return { hepsi, rakamYaz, ciz, dilim, odaKur };
  }

  function oyna(c) {
    const live = { on: true, timers: [], raf: 0 };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]), N = KELIME.length;
    c.stage.innerHTML = '<div class="ev zo asama-' + asama + '" lang="tr"><div class="ev-sahne"><div class="zo-oda"></div><i class="zo-gece" aria-hidden="true"></i><i class="zo-los" aria-hidden="true"></i>' +
      SAAT_HTML.clock + '<img class="zo-masa" src="' + RESIM('masa') + '" alt="" draggable="false">' + SAAT_HTML.watch + SAAT_HTML.alarm + '<p class="ev-ad" aria-live="polite"><b lang="en"></b><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye ya da saate dokun.' : GOREV.yazi) + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)], { kutu } = englishSahne;
    const alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla'), ad = $('.ev-ad'), oda = $('.zo-oda'), masa = $('.zo-masa'), bar = englishUstBar.kur(root, N);
    const dugme = {}, esya = {};
    for (const b of $$('.ev-dugme')) dugme[b.dataset.k] = b;
    for (const e of $$('.zo-esya')) esya[e.dataset.k] = e;
    bar.biten(0);

    /* ---------- the time: one value, every clock and the sky drawn from it ---------- */
    // sa: hours (0–24, a fraction only while the short hand moves by itself), dk: minutes
    const zaman = { sa: 9, dk: 10 };
    const { hepsi, rakamYaz, ciz, dilim, odaKur } = cizici(root, zaman);

    let no = 0;
    function akit(ms, kare, bitince) {
      const bu = no; let bas = 0;
      const f = an => { if (!live.on || bu !== no) return; bas ||= an; const t = sikis((an - bas) / ms); kare(t); if (t < 1) live.raf = requestAnimationFrame(f); else bitince?.(); };
      live.raf = requestAnimationFrame(f);
    }
    // to another time by the shorter way: a place to start from, in a moment
    function git(sa, dk, ms, bitince) {
      const a = zaman.sa + zaman.dk / 60, b0 = sa + dk / 60, b = b0 + (b0 - a > 12 ? -24 : b0 - a < -12 ? 24 : 0);
      if (Math.abs(a - b) < .001) { zaman.sa = sa; zaman.dk = dk; ciz(); bitince(); return; }
      akit(ms, t => { const v = (araya(a, b, yumusak(t)) + 48) % 24; if (t < 1) { zaman.sa = Math.floor(v); zaman.dk = (v % 1) * 60; } else { zaman.sa = sa; zaman.dk = dk; } ciz(); }, bitince);
    }

    /* ---------- the places ---------- */
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, alcak = H < 480, kol = dik ? (W < 600 ? 3 : 4) : 8, gap = W < 420 ? 8 : 9;
      const bw = Math.floor(Math.min((Math.min(W, 1240) - 20 - (kol - 1) * gap) / kol, 170)), bh = Math.round(alcak ? 44 : Math.max(44, Math.min(H * .06, 62)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.min(bh * .47, bw * .198, 27).toFixed(1) + 'px' })) root.style.setProperty('--ev-' + k, v);
      root.classList.toggle('yan', !dik);
      const tur = dik ? 'dik' : 'yatay';
      odaKur(oda, tur);
      const M = ODA[tur], ub = $('.ub').offsetTop + 42, A = H - alt.offsetHeight;
      // the room fills the window; its floor is under the buttons, the desk stands before it
      const s = Math.max(W / M.w, dik ? H / M.h : alcak ? .42 : H / 1260);
      kutu(oda, 0, dik ? Math.min(0, H - M.h * s) * .3 : -20, M.w * s, M.h * s);
      const koy = (k, x, dip, en) => kutu(esya[k], x - en / 2, dip - en / ORAN[k], en, en / ORAN[k]);
      const boy = alcak ? 28 : Math.max(32, Math.min(W * (dik ? .083 : .046), H * .06, 50)), kf = root.style;
      kf.setProperty('--zo-ad', boy + 'px');
      const adKoy = (x, y) => { ad.style.left = x + 'px'; ad.style.top = y + 'px'; };   // the middle of the word's box
      if (dik) {
        const kisa = H < 700, mw = Math.min(W * .96, 660), my = A - mw * (kisa ? .16 : .215), yuz = my + mw * .062, ih = Math.min(H * .15, 190), ust = ub + boy * 2.05 + (kisa ? 16 : 24);      // a short phone: the desk lower, the clock's foot behind the alarm
        kutu(masa, (W - mw) / 2, my, mw, mw / ORAN.masa);
        const yerBoy = yuz - ih * (kisa ? .45 : .7) - ust, ch = Math.min(yerBoy, enBoy(W, H, true));
        koy('clock', W * .62, ust + ch + (yerBoy - ch) * .4, ch * ORAN.clock);
        koy('watch', W / 2 - mw * .27, yuz, ih * 1.08 * ORAN.watch); koy('alarm', W / 2 + mw * .19, yuz, Math.min(mw * .42, ih * 1.25));
        adKoy(W / 2, ub + 9 + boy * 1.13);
      } else {
        const mw = Math.min(W * (alcak ? .5 : .56), H * 1.1), mx = W - mw / 2 - W * .015, my = A - mw * (alcak ? .18 : .27), yuz = my + mw * .06, ust = alcak ? ub + 2 : ub + 24;
        kutu(masa, mx - mw / 2, my, mw, mw / ORAN.masa);
        const yerBoy = A - ust - (alcak ? 8 : 24), ch = Math.min(yerBoy, enBoy(W, H, false, alcak), (mx - mw / 2 - M.cam[2] * s) * 1.25 / ORAN.clock), sol = M.cam[2] * s * 1.3;
        koy('clock', Math.max(sol * .9 + ch * ORAN.clock / 2, (sol + mx - mw / 2) / 2), ust + ch + (alcak ? 0 : (yerBoy - ch) * .4), ch * ORAN.clock);
        const ih = Math.min(H * (alcak ? .36 : .31), mw * .5);
        koy('watch', mx - mw * .29, yuz, ih * ORAN.watch); koy('alarm', mx + mw * .17, yuz, mw * .42);
        const yer = yuz - ih - ub; adKoy(mx, ub + (alcak ? Math.max(yer / 2, boy * 1.15 + 6) : yer * .22 + boy * 1.03));
      }
      // the dial's numbers: 14 px at least, 12 on a phone held sideways (M4)
      kf.setProperty('--zo-sayi', Math.max(27, Math.min(36, (alcak ? 12.4 : 14.4) * 365 / esya.clock.offsetWidth)).toFixed(1) + 'px');
      for (const k of SAATLER) esya[k].style.setProperty('--b', esya[k].offsetHeight + 'px');
    }

    /* ---------- the words ---------- */
    const yazma = () => ad.classList.remove('var');
    // o'clock and half past are named with their hour
    const adlari = k => k === "o'clock" ? [SAYI[hedefSaat % 12] + " o'clock", 'saat ' + SAYI_TR[hedefSaat % 12]] : k === 'half past' ? ['half past ' + SAYI[hedefSaat % 12], hedefSaat % 12 ? SAYI_TR[hedefSaat % 12] + ' buçuk' : 'on iki buçuk'] : [k, TR[k]];
    function yaz(k) { const [en, tr] = adlari(k); yazma(); ad.querySelector('b').textContent = en; ad.querySelector('span').textContent = tr; void ad.offsetWidth; ad.classList.add('var'); }
    // a question of o'clock or half past writes the phrase with a gap: "three ____", "____ three" (the owner, 27.12.2026: they are no things, the picture alone did not say which word is asked)
    const boslukYaz = k => { const s = SAYI[hedefSaat % 12], b = '<i class="zo-bosluk"></i>'; yazma(); ad.querySelector('b').innerHTML = k === "o'clock" ? s + ' ' + b : b + ' ' + s; ad.querySelector('span').textContent = ''; void ad.offsetWidth; ad.classList.add('var'); };
    const oynat = (e, s) => { e.classList.remove(s); void e.offsetWidth; e.classList.add(s); };
    const dur = () => {
      no++; cancelAnimationFrame(live.raf); delete root.dataset.canli; dilim(0);
      for (const k of SAATLER) esya[k].classList.remove('calar', 'arti');
      root.classList.remove('vurgu');
    };
    let hedefSaat = 3;
    const GUNDUZ = [8, 9, 10, 13, 14, 15, 16];      // the hours asked: in daylight, and never the two hands one over the other
    const basDk = () => (zaman.dk >= 10 && zaman.dk < 25 && zaman.dk % 1 === 0 ? zaman.dk : 10);
    const sonra = (fn, ms) => { const bu = no; later(() => { if (bu === no) fn(); }, ms); };
    const calar = (k, ses, ms) => sonra(() => { oynat(esya[k], 'calar'); if (ses) cue(ses, { gain: .8 }); }, ms);
    // hour and minute go on by themselves until another word is pressed (the owner, 27.12.2026): a step, a rest, a step, each with its +1; only the first one sounds.
    // time flows without a rest, so the three are told apart. kare: makes the step, true when it was one more
    const ADIM = { hour: 3000, minute: 4000 };
    function adimla(ara, sessiz, kare) {
      const bir = kare();
      for (const e of ['clock', 'alarm']) if (bir) oynat(esya[e], 'arti'); else esya[e].classList.remove('arti');
      if (bir && !sessiz) cue('switch', { gain: .8 });
      sonra(() => { for (const e of ['clock', 'alarm']) esya[e].classList.remove('arti'); }, ara - 600);      // gone before the next one: it is seen anew
      sonra(() => adimla(ara, true, kare), ara);
    }
    // a word's move from its start. sessiz: again while the child thinks, without its sound; ayni: the same hour as before (a right answer shows what was asked)
    function goster(k, { sessiz = false, ayni = false } = {}) {
      dur();
      root.dataset.canli = k;
      // the hand that is spoken of lies over the other: at ten past two the short one was hidden under the long one
      hepsi.akrep.forEach((e, i) => { const y = hepsi.yelkovan[i]; if (k === 'hour') y.after(e); else e.after(y); });
      const ses = n => { if (!sessiz) cue(n, { gain: .8 }); }, sa = Math.floor(zaman.sa) % 24;
      // a quiet time under the words that are not about the hour, and to start from
      const hazir = (s, ms, fn) => git(s, basDk(), ms, fn);      // the hour it stands at: no jump from one word to the next (the owner, 27.12.2026)
      if (k === 'clock' || k === 'watch') { hazir(sa, 250, () => {}); sonra(() => ses(k === 'clock' ? 'tiktak' : 'saniye'), 120); }
      else if (k === 'alarm') { hazir(sa, 250, () => {}); calar('alarm', sessiz ? '' : 'zirr', 150); calar('watch', sessiz ? '' : 'bip', 1150); calar('clock', sessiz ? '' : 'gong', 1650); }
      else if (k === 'time') {
        const bas = zaman.sa + zaman.dk / 60; ses('whoosh');
        const don = () => akit(8000, t => { const v = (bas + t * 24) % 24; zaman.sa = Math.floor(v); zaman.dk = (v % 1) * 60; ciz(false); rakamYaz(zaman.sa, Math.floor(zaman.dk / 5) * 5); }, don);
        don();
      } else if (k === 'hour') hazir(sa >= 17 || sa < 7 ? 8 : sa, 300, () => sonra(() => adimla(ADIM.hour, sessiz, () => {
        const a = zaman.sa;
        if (a < 17) { akit(1000, t => { zaman.sa = a + yumusak(t); ciz(t >= .5); if (t === 1) { zaman.sa = a + 1; ciz(); } }); return true; }
        // the evening: on to a new morning, without a +1 (the night is time's)
        const v0 = a + zaman.dk / 60, dk = zaman.dk;
        akit(1400, t => { const v = (v0 + yumusak(t) * 15) % 24; zaman.sa = t === 1 ? 8 : Math.floor(v); zaman.dk = t === 1 ? dk : (v % 1) * 60; ciz(t === 1); });
      }), 350));
      else if (k === 'minute') hazir(sa, 300, () => sonra(() => adimla(ADIM.minute, sessiz, () => {
        const a = zaman.dk;
        if (a < 29) { akit(450, t => { zaman.dk = a + yumusak(t); ciz(false); if (t === 1) { zaman.dk = a + 1; ciz(); } }); return true; }
        if (asama === 2) git(zaman.sa, 10, 700, () => {});      // :30 is half past's: it stops at 29; a question starts anew from ten past
      }), 350));
      else {
        if (!ayni) { let s; do s = GUNDUZ[Math.floor(Math.random() * GUNDUZ.length)]; while (s === hedefSaat); hedefSaat = s; }
        const tam = k === "o'clock", h = hedefSaat;
        // it comes from ten past and paints its way: o'clock (from the hour before) up to 12, the whole dial; half past down to 6, half of it
        git(tam ? h - 1 : h, 10, 350, () => {
          const a = zaman.sa + zaman.dk / 60, b = tam ? h : h + .5; ses('whoosh');
          akit(tam ? 1500 : 1150, t => {
            const v = araya(a, b, yumusak(t));
            zaman.sa = t === 1 ? h : Math.floor(v); zaman.dk = t === 1 ? (tam ? 0 : 30) : (v % 1) * 60; ciz();
            dilim(tam && t === 1 ? 60 : zaman.dk);
            if (t === 1) { root.classList.add('vurgu'); ses('pop'); }
          });
        });
      }
    }
    const ro = new ResizeObserver(() => { yerlestir(); ciz(); });
    ro.observe(root);
    yerlestir(); ciz();
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, root.clientWidth / 2, root.clientHeight * .4, { colours: ['#F4C465', '#2E6F9E', '#D9633F', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, root.clientWidth * .35), fall: 10 });
    };
    function stop() { live.on = false; no++; cancelAnimationFrame(live.raf); sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      englishUstBar.ucur(root);
      const denenen = new Set();
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = k => {
        cue('tap'); sus();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        goster(k); yaz(k);
        const bu = no;
        later(() => { if (bu === no) say(adlari(k)[0]); }, SOZ[k]);
        // its own light goes out when it is done; time runs on until the next press
        if (k !== 'time') sonra(() => { if (k === 'clock' || k === 'watch' || k === 'alarm') delete root.dataset.canli; }, SURE[k]);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, SURE[k]);
      };
      for (const k of KELIME) dugme[k].onclick = () => sec(k);
      for (const k of SAATLER) esya[k].onclick = () => { if (dugme[k]) sec(k); };
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(KELIME);
    let soru = -1, yanlis = 0, kilit = true;
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    // the move that is asked; alarm comes again without its sound until the child answers; hour, minute and time go on by themselves
    const tekrar = k => { if (k === 'alarm') sonra(() => { goster(k, { sessiz: true }); tekrar(k); }, SURE[k] + 1500); };
    const sor = ayni => { const k = sorular[soru]; goster(k, { ayni }); if (k === "o'clock" || k === 'half past') boslukYaz(k); tekrar(k); later(() => { kilit = false; root.dataset.soru = k; }, 400); };
    function sonraki() {
      soru++;
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu');
      bar.soru(Math.min(soru, N - 1));
      yanlis = 0;
      dur(); yazma();
      later(() => sor(false), 450);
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
        later(() => { goster(k, { ayni: true }); yaz(k); }, 300);
        later(() => say(adlari(k)[0]), 300 + SOZ[k]);
        later(soru === sorular.length - 1 ? bitir : sonraki, 700 + SURE[k]);
      } else {
        cue('wrong');
        yanlis++;
        oynat(b, 'yanlis');
        const asil = hedefSaat;
        later(() => { goster(k); yaz(k); }, 300);
        later(() => say(adlari(k)[0]), 300 + SOZ[k]);
        later(() => {
          b.classList.remove('yanlis'); dur(); yazma(); hedefSaat = asil;
          if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
          later(() => sor(true), 350);
        }, 300 + SURE[k]);
      }
    };
    // the end: one more day goes by, then the three shine together
    function bitir() {
      dur(); yazma();
      for (const d in dugme) dugme[d].classList.remove('dogru', 'ipucu');
      bar.biten(N);
      root.classList.add('bitti');
      const a = zaman.sa + zaman.dk / 60, b = 24 + 10 + 10 / 60;
      akit(2800, t => { const v = araya(a, b, yumusak(t)) % 24; zaman.sa = t === 1 ? 10 : Math.floor(v); zaman.dk = t === 1 ? 10 : (v % 1) * 60; ciz(false); rakamYaz(zaman.sa, t === 1 ? 10 : Math.floor(zaman.dk / 5) * 5); }, () => {
        for (const k of SAATLER) oynat(esya[k], 'calar');
        cue('gong', { gain: .5 });
      });
      kutla();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); later(sonraki, 400); } });
    return stop;
  }

  const rozet = () => '<span class="en-renk zo-rozet"><img src="' + RESIM('clock') + '" alt="" draggable="false"></span>';
  return { oyna, rozet, parca: { RESIM, ODA, SAAT_HTML, ORAN, SAYI, SAYI_TR, araya, yumusak, sikis, cizici, enBoy } };
})();
