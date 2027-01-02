// Bugün, Şimdi, Saat Kaçta? (Ada 9 · Kural İstasyonu, 1. etap; the owner's plan, 28.12.2026: ingilizceoyunlar.md › OY-A9-KURAL): the rule of today, now, at (Kural Kartı 13 and 14).
// Zaman Odası's room (its wall clock, alarm clock, desk and sky: englishSaat.parca), and on the desk a week calendar of seven strips, 1–7 in Haftanın Günleri's colours.
// - asama 1, tanıtım: three buttons. today: the device's own day lights up in the calendar, its leaf rises and grows, "Today is Monday."; pressed again it is the same day.
//   now: the clock goes on by half an hour, then its second hand and pendulum run, "It is half past nine now." at: the clock stands still at the hour of a lesson, the hour's number lit (no picture of the lesson: the owner, 28.12.2026),
//   "Music is at ten." All three tried: Atla » is Next Stage ▶.
// - asama 2: the Kural Kartı, then 6 rounds of two questions. First "What day is it today?" (the leaf has a ?; three sentences), then "What time is music?" (It is at ten. ·
//   It is on ten. · another time) or, in two rounds, "What time is it now?" (It is ten o'clock now. · It is at ten o'clock now. · another time). Half of the times are half past.
//   Wrong: a day shows its own leaf, another time shows itself on the clocks, on / at in the wrong place shows the row of the rule. After two wrong the right button glows. None is asked again.
// The day's name is written only on the grown leaf: on the strips it would give the answer. Only "What time is the party?", never "When": the day would be right too.
// The 2. etap, Saat mi, Gün mü, Ay mı? (its words have on; the owner's yes, 28.12.2026): at a time, on a day, in a month, in the same room. tanıtım: at: the clock; on: a day of the calendar;
//   in: the leaf of a month, a year of twelve squares on its head. Each press the next one. sınama: its own Kural Kartı, 12 questions, four of each; the three sentences differ only in
//   at / on / in, so the leaf shows the name of its day or month from the start.
//   englishBugun.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc('today-monday' | 'at-music' | 'now-1' | 'on-1' | 'in-1' | 'at-1', right) }) → stop()
//   englishBugun.rozet(g): the etap's picture on the path (HTML)
const englishBugun = (() => {
  const { RESIM, ODA, SAAT_HTML, ORAN, SAYI, SAYI_TR, araya, yumusak, sikis, cizici, enBoy } = englishSaat.parca;
    const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  // the days: name, Turkish, the light and the full colour (gunler.js, GUN)
  const GUN = [['Monday', 'pazartesi', '#cbe2ee', '#5fa3c9'], ['Tuesday', 'salı', '#cdebdc', '#55b48c'], ['Wednesday', 'çarşamba', '#e2cfe4', '#a77fb5'], ['Thursday', 'perşembe', '#fdcfad', '#ee9a5c'],
    ['Friday', 'cuma', '#fbb7a4', '#e66f50'], ['Saturday', 'cumartesi', '#c3dfb1', '#7bb35f'], ['Sunday', 'pazar', '#fee08f', '#e5ad20']];
  const BENZER = { 1: 3, 3: 1 };      // Tuesday and Thursday: never the wrong choice of one another
  const DERS = { music: ['Music', 'Müzik'], maths: ['Maths', 'Matematik'], art: ['Art', 'Resim dersi'], english: ['English', 'İngilizce'], party: ['The party', 'Parti'] };
  const DERS_SORU = k => k === 'party' ? 'the party' : k === 'english' ? 'English' : k;
  const DE = ['on ikide', 'birde', 'ikide', 'üçte', 'dörtte', 'beşte', 'altıda', 'yedide', 'sekizde', 'dokuzda', 'onda', 'on birde'];
  // a time is [hour (0–24), half past?]
  const saat = ([h, b]) => (b ? 'half past ' : '') + SAYI[h % 12], simdi = z => z[1] ? saat(z) : saat(z) + " o'clock";
  const simdiTr = ([h, b]) => 'Şimdi saat ' + SAYI_TR[h % 12] + (b ? ' buçuk' : '') + '.', atTr = (k, [h, b]) => DERS[k][1] + ' saat ' + (b ? SAYI_TR[h % 12] + ' buçukta' : DE[h % 12]) + '.';
  const KURAL = {
    kural: 'Bugünün adını söylerken today, şu anki saati söylerken now, bir işin saatini söylerken at deriz.',
    html: 'Bugünün adı: <b lang="en">today</b> · Şu anki saat: <b lang="en">now</b> · Bir işin saati: <b lang="en">at</b>'
  };
  const ORNEK = [['today', 'Today is Monday.', '<b>Today</b> is Monday.'], ['now', "It is three o'clock now.", "It is three o'clock <b>now</b>."], ['at', 'Music is at ten.', 'Music is <b>at</b> ten.']];
  /* the 2. etap: at, on, in */
  // the months: name, Turkish, in it, the light and the full colour of its season
  const KIS = ['#cbe2ee', '#5fa3c9'], ILK = ['#c3dfb1', '#7bb35f'], YAZ = ['#fee08f', '#e5ad20'], SON = ['#fdcfad', '#ee9a5c'];
  const AY = [['January', 'ocakta', KIS], ['February', 'şubatta', KIS], ['March', 'martta', ILK], ['April', 'nisanda', ILK], ['May', 'mayısta', ILK], ['June', 'haziranda', YAZ],
    ['July', 'temmuzda', YAZ], ['August', 'ağustosta', YAZ], ['September', 'eylülde', SON], ['October', 'ekimde', SON], ['November', 'kasımda', SON], ['December', 'aralıkta', KIS]];
  const EDAT = ['at', 'on', 'in'], edatMi = k => (k || []).some(x => x[0] === 'on');
  const KURAL2 = { kural: 'Saati söylerken at, günü söylerken on, ayı söylerken in deriz.', html: 'Saat: <b lang="en">at</b> · Gün: <b lang="en">on</b> · Ay: <b lang="en">in</b>' };
  const ORNEK2 = [['at', 'Music is at ten.', 'Music is <b>at</b> ten.'], ['on', 'Music is on Friday.', 'Music is <b>on</b> Friday.'], ['in', 'My birthday is in May.', 'My birthday is <b>in</b> May.']];
  const TANIT_ON = [['music', 4], ['maths', 1], ['art', 2], ['party', 5]], TANIT_IN = [4, 8, 0, 6];
  const onTr = (k, g) => DERS[k][1] + ' ' + GUN[g][1] + ' günü.', inTr = (k, a) => (k === 'party' ? 'Parti ' : 'Doğum günüm ') + AY[a][1] + '.';
  // twelve questions, four of each, never the same one three times on end; two of the times half past; the party once on a day of the weekend and once in a month
  function secEdat() {
    let sira; do sira = mix([0, 1, 2].flatMap(e => [e, e, e, e])); while (sira.some((e, i) => i > 1 && e === sira[i - 1] && e === sira[i - 2]));
    const saatler = mix([8, 9, 10, 13, 14]), bucuk = mix([1, 1, 0, 0]), dersler = [mix(['music', 'maths', 'art', 'english']), mix(['music', 'maths', 'art', 'english']).slice(0, 3).concat('party')];
    const okul = mix([0, 1, 2, 3, 4]), aylar = mix(AY.map((_, i) => i)), kim = mix(['', '', '', 'party']), no = [0, 0, 0];
    return sira.map(e => {
      const n = no[e]++, q = { tur: EDAT[e], kayit: EDAT[e] + '-' + (n + 1) };
      if (e === 0) { q.ders = dersler[0][n]; q.z = [saatler[n], bucuk[n]]; q.ne = saat(q.z); q.soru = 'What time is ' + DERS_SORU(q.ders) + '?'; q.cevap = DERS[q.ders][0] + ' is <i>at</i> ' + q.ne + '.'; q.tr = atTr(q.ders, q.z); }
      if (e === 1) { const k = dersler[1][n]; q.gun = k === 'party' ? 5 + Math.floor(Math.random() * 2) : okul[n]; q.ne = GUN[q.gun][0]; q.soru = k === 'party' ? 'When is the party?' : 'What day is ' + DERS_SORU(k) + '?'; q.cevap = DERS[k][0] + ' is <i>on</i> ' + q.ne + '.'; q.tr = onTr(k, q.gun); }
      if (e === 2) { q.ay = aylar[n]; q.ne = AY[q.ay][0]; q.soru = kim[n] ? 'When is the party?' : 'When is your birthday?'; q.cevap = (kim[n] ? 'The party' : 'My birthday') + ' is <i>in</i> ' + q.ne + '.'; q.tr = inTr(kim[n], q.ay); }
      q.siklar = mix(EDAT.map((w, i) => ({ yazi: 'It is ' + w + ' ' + q.ne + '.', dogru: i === e, edat: true })));
      return q;
    });
  }

  const TANIT_AT = [['music', [10, 0]], ['english', [10, 1]], ['art', [14, 0]], ['maths', [9, 1]]];

  // the six rounds: five school days and one of the weekend; the party at the weekend, now in two rounds, a lesson in the other three; half of the times half past, no hour twice
  function sec() {
    let g; do g = mix([0, 1, 2, 3, 4, Math.random() < .5 ? 5 : 6]); while (g.some((d, i) => i && d === g[i - 1] + 1));      // never the days in their order
    const okul = mix(g.filter(d => d < 5)), simdiki = okul.slice(0, 2), ders = mix(['music', 'maths', 'art', 'english']), saatler = mix([8, 9, 10, 13, 14]), bucuk = mix([1, 1, 1, 0, 0, 0]);
    let no = 0;
    return g.map((d, i) => {
      const parti = d > 4, tur = simdiki.includes(d) ? 'now' : 'at', z = [parti ? 15 + Math.floor(Math.random() * 2) : saatler.pop(), bucuk[i]];
      // the other time: the same hour the other way (ten, half past ten) or another hour the same way
      const oteki = Math.random() < .5 ? [z[0], z[1] ? 0 : 1] : [(z[0] % 12 > 6 ? z[0] - 2 : z[0] + 2), z[1]];
      const yanGun = mix([0, 1, 2, 3, 4, 5, 6].filter(x => x !== d && x !== BENZER[d])), ikinci = yanGun.find(x => x !== yanGun[0] && x !== BENZER[yanGun[0]]);
      const dogru = tur === 'now' ? 'It is ' + simdi(z) + ' now.' : 'It is at ' + saat(z) + '.';
      return { gun: d, tur, z, ders: tur === 'now' ? '' : parti ? 'party' : ders.pop(), kayit: tur === 'now' ? 'now-' + ++no : '',
        gunler: mix([d, yanGun[0], ikinci]).map(x => ({ yazi: 'Today is ' + GUN[x][0] + '.', gun: x, dogru: x === d })),
        saatler: mix([{ yazi: dogru, dogru: true }, { yazi: tur === 'now' ? 'It is at ' + simdi(z) + ' now.' : 'It is on ' + saat(z) + '.', kural: true },
          { yazi: tur === 'now' ? 'It is ' + simdi(oteki) + ' now.' : 'It is at ' + saat(oteki) + '.', z: oteki }]) };
    });
  }

  const im = (src, s = '') => '<img' + (s ? ' class="' + s + '"' : '') + ' src="' + src + '" alt="" draggable="false">';
  const kucukSaat = (h = 3) => '<svg viewBox="-50 -50 100 100"><circle r="45" fill="#fff8e6" stroke="#a8683a" stroke-width="8"/>' + Array.from({ length: 12 }, (_, i) => '<path d="M0-37v5" stroke="#8a6148" stroke-width="' + (i % 3 ? 2 : 4) + '" transform="rotate(' + i * 30 + ')"/>').join('') +
    '<g fill="none" stroke-linecap="round" stroke-width="6"><path d="M0 0H18" stroke="#d9633f" transform="rotate(' + (h * 30 - 90) + ')"/><path d="M0 0V-26" stroke="#2e6f9e"/></g><circle r="4" fill="#e9b95b" stroke="#3d2e24" stroke-width="2"/></svg>';
  const TAKVIM = '<div class="bgn-takvim" data-esya role="img" aria-label="haftalık takvim"><i class="bgn-golge"></i><div class="bgn-tahta"><i class="bgn-halka"></i><i class="bgn-halka"></i>' +
    GUN.map((g, i) => '<div class="bgn-sutun" data-g="' + i + '" style="--a:' + g[2] + ';--k:' + g[3] + ';--i:' + i + '"><b>' + (i + 1) + '</b><i></i><i></i><i></i></div>').join('') + '</div></div>';

  function oyna(c) {
    const live = { on: true, timers: [], raf: 0 };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, edat = edatMi(c.kelimeler), kart = edat ? KURAL2 : KURAL, ornek = edat ? ORNEK2 : ORNEK, TUR = asama === 2 ? edat ? secEdat() : sec() : [], N = asama === 1 ? 3 : edat ? TUR.length : TUR.length * 2;
    const yaprakcik = (ad, [a, k]) => '<span class="bgn-mini" style="--a:' + a + ';--k:' + k + '">' + ad + '</span>';
    const mini = edat ? { at: kucukSaat(10), on: yaprakcik('Friday', GUN[4].slice(2)), in: yaprakcik('May', AY[4][2]) } : { today: yaprakcik('Monday', GUN[0].slice(2)), now: kucukSaat(), at: kucukSaat(10) };
    c.stage.innerHTML = '<div class="ev zo yk bgn asama-' + asama + (asama === 2 ? ' kartta' : '') + '" lang="tr"><div class="ev-sahne"><div class="zo-oda"></div><i class="zo-gece" aria-hidden="true"></i>' +
      SAAT_HTML.clock + im(RESIM('masa'), 'zo-masa') + TAKVIM + SAAT_HTML.alarm + '<div class="bgn-yaprak" aria-hidden="true"><i>' + '<u></u>'.repeat(12) + '</i><b lang="en"></b></div>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1"></h2><p>' + (asama === 1 ? 'Bir kelimeye dokun, cümlesini dinle.' : edat ? 'Saat mi, gün mü, ay mı? Doğru cevabı seç.' : 'Takvime ve saate bak, doğru cevabı seç.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler"></div>' + (asama === 2 ? '<button type="button" class="rk-ileri" hidden>Next Stage ▶</button>' : '') + '</div>' +
      (asama === 2 ? '<div class="yk-kart"><div><p class="yk-kart-bas">📐 Kural Kartı</p><div class="yk-kural"><p>' + kart.html + '</p><button type="button" class="ub-dugme yk-dinle" aria-label="Kuralı dinle">' + HOPARLOR + '</button></div>' +
        '<div class="yk-ornekler">' + ornek.map(([k, , h]) => '<button type="button" class="yk-ornek" data-o="' + k + '" lang="en"><span class="yk-resim" aria-hidden="true">' + mini[k] + '</span><span>' + h + '</span></button>').join('') +
        '</div><button type="button" class="rk-ileri yk-basla">Başla ▶</button></div></div>' : '') + '</div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)], { kutu } = englishSahne;
    $('#eng1-prompt').textContent = c.baslik;
    const alt = $('.ev-alt'), ad = $('.ev-ad'), oda = $('.zo-oda'), masa = $('.zo-masa'), takvim = $('.bgn-takvim'), yaprak = $('.bgn-yaprak'), dugmeler = $('.ev-dugmeler'), bar = englishUstBar.kur(root, N);
    const saatler = Object.fromEntries($$('.zo-esya').map(e => [e.dataset.k, e])), sutun = $$('.bgn-sutun');
    // the wall clock gets a second hand; the hour that is spoken of gets a light behind its number
    { const y = saatler.clock.querySelector('.zo-gobek'); y.insertAdjacentHTML('beforebegin', '<path class="zo-saniye" d="M0 20V-78"/>'); saatler.clock.querySelector('.zo-sayi').insertAdjacentHTML('afterbegin', '<circle class="bgn-sa" r="21"/>'); }
    const saIsik = $('.bgn-sa');
    bar.biten(0);

    /* ---------- the time ---------- */
    const zaman = { sa: 9, dk: 0 }, { ciz, dilim, odaKur } = cizici(root, zaman);
    dilim(0);
    let no = 0;
    function akit(ms, kare, bitince) {
      const bu = no; let bas = 0;
      const f = an => { if (!live.on || bu !== no) return; bas ||= an; const t = sikis((an - bas) / ms); kare(t); if (t < 1) live.raf = requestAnimationFrame(f); else bitince?.(); };
      live.raf = requestAnimationFrame(f);
    }
    // to a time; ileri: only forward (now never goes back), else the shorter way
    function git([h, b], ms, bitince, ileri) {
      const a = zaman.sa + zaman.dk / 60, hedef = h + b / 2; let v1 = hedef;
      if (ileri) { while (v1 <= a) v1 += 24; } else if (v1 - a > 12) v1 -= 24; else if (v1 - a < -12) v1 += 24;
      if (Math.abs(a - v1) < .001) { ciz(); bitince?.(); return; }
      akit(ms, t => { const v = (araya(a, v1, yumusak(t)) + 48) % 24; if (t < 1) { zaman.sa = Math.floor(v); zaman.dk = (v % 1) * 60; } else { zaman.sa = h % 24; zaman.dk = b * 30; } ciz(); }, bitince);
    }

    /* ---------- the places (the draft the owner saw, 28.12.2026) ---------- */
    let yer = null, boy = 28, genis = 0, tekSatir = false;
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, alcak = H < 480, sira = dik && asama === 2, gap = sira && H > 700 ? 12 : W < 420 ? 8 : 9, en = Math.min(W - 20, dik ? 560 : 1100), kol = sira ? 1 : 3, bw = Math.floor((en - (kol - 1) * gap) / kol);
      const bh = Math.round(alcak ? 44 : sira ? Math.max(44, Math.min(H * .06, 58)) : Math.max(48, Math.min(H * .07, 62))), kf = root.style;
      // the longest sentence of the game has room on its button, one size for all
      const yazi = asama === 2 ? Math.min(bh * .48, (bw - 18) / 13.6, 27) : Math.min(bh * .5, 28);
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: yazi.toFixed(1) + 'px' })) kf.setProperty('--ev-' + k, v);
      root.classList.toggle('yan', !dik); root.classList.toggle('alcak', alcak);
      const tur = dik ? 'dik' : 'yatay', M = ODA[tur], ub = $('.ub').offsetTop + 42, A = H - alt.offsetHeight, s = Math.max(W / M.w, dik ? H / M.h : alcak ? .42 : H / 1260);
      odaKur(oda, tur);
      kutu(oda, 0, dik ? Math.min(0, H - M.h * s) * .3 : -20, M.w * s, M.h * s);
      boy = alcak ? 28 : dik ? Math.max(32, Math.min(W * .072, 46)) : Math.min(W * .0435, H * .06, 46); tekSatir = !dik;
      kf.setProperty('--zo-ad', boy + 'px');
      const koy = (e, x, dip, w, h) => kutu(e, x - w / 2, dip - h, w, h);
      // the sentence's box: as wide as its words, its middle always at one place
      const kutucuk = (x, y, en) => { const pay = alcak ? 14 : dik && W < 500 ? 12 : 22; genis = en - 2 * pay - 5; kf.setProperty('--ad-pay', pay + 'px'); ad.style.left = x + 'px'; ad.style.top = y + 'px'; ad.style.setProperty('--ad-en', genis + 'px'); };
      const takvimKoy = (x, dip, w, h) => { koy(takvim, x, dip, w, h); takvim.style.setProperty('--t', w / 200); };
      if (dik) {
        const kisa = H < 700, mw = Math.min(W * .96, 660), my = A - mw * (kisa ? .17 : .215), yuz = my + mw * .062, ust = ub + boy * 1.95 + (kisa ? 20 : 22), ih = Math.min(H * .15, 190), tw = mw * .5, th = Math.min(tw * .62, ih);
        const yerBoy = yuz - ih * .62 - ust, ch = Math.min(yerBoy, enBoy(W, H, true)), cw = ch * ORAN.clock;
        kutu(masa, (W - mw) / 2, my, mw, mw / ORAN.masa);
        koy(saatler.clock, W - cw / 2 - W * .04, ust + ch + (yerBoy - ch) * .4, cw, ch);
        takvimKoy(W / 2 - mw * .2, yuz, tw, th);
        const aw = Math.min(mw * .36, ih * 1.2); koy(saatler.alarm, W / 2 + mw * .265, yuz, aw, aw / ORAN.alarm);
        const pw = Math.min(W - cw - W * .03 - 4, W * .4, 230); yer = [8 + pw / 2, yuz - th - Math.max(16, th * .16), pw];
        kutucuk(W / 2, ub + 8 + boy * .975 + 4, W - 12);
      } else {
        const mw = Math.min(W * (alcak ? .5 : .56), H * 1.1), mx = W - mw / 2 - W * .015, my = A - mw * (alcak ? .18 : .27), yuz = my + mw * .06, ust = ub + boy * 1.35 + (alcak ? 12 : 22), yerBoy = A - ust - (alcak ? 4 : 20), ch = Math.min(yerBoy, enBoy(W, H, false, alcak)), cw = ch * ORAN.clock;
        kutu(masa, mx - mw / 2, my, mw, mw / ORAN.masa);
        const sol = M.cam[2] * s, bos = mx - mw / 2; koy(saatler.clock, Math.max(cw / 2 + sol * .75, (sol + bos) / 2), ust + ch + (yerBoy - ch) * .4, cw, ch);
        const tw = mw * .5, th = Math.min(tw * .6, H * .27), aw = mw * .38, ah = aw / ORAN.alarm;
        takvimKoy(mx - mw * .21, yuz, tw, th); koy(saatler.alarm, mx + mw * .255, yuz, aw, ah);
        // a phone held sideways: over the calendar there is no room under the sentence, over the alarm clock there is
        const pw = alcak ? Math.min(118, aw * .8) : Math.min(mw * .38, (yuz - th - ust - 30) / .8);
        yer = alcak ? [mx + mw * .255, yuz - ah - 10, pw] : [mx - mw * .21, yuz - th - 26, pw];
        // sideways the sentence ends before the leaf's place
        const en_ = alcak ? yer[0] - pw / 2 - 20 : W - 16; kutucuk(8 + en_ / 2, ub + (alcak ? 7 : 11) + boy * .75, en_);
      }
      koy(yaprak, yer[0], yer[1], yer[2], yer[2] * .78); yaprak.style.setProperty('--w', yer[2] + 'px');
      kf.setProperty('--zo-sayi', Math.max(27, Math.min(36, (alcak ? 12.4 : 14.4) * 365 / saatler.clock.offsetWidth)).toFixed(1) + 'px');
      for (const e of Object.values(saatler)) e.style.setProperty('--b', e.offsetHeight + 'px');
      sigdir(); ciz();
    }

    /* ---------- the sentence, the leaf, the lesson, the lights ---------- */
    const oynat = (e, s) => { e.classList.remove(s); void e.offsetWidth; e.classList.add(s); };
    // one line each: a sentence too long for the window gets smaller letters (a question: two lines), never cut
    function sigdir() {
      ad.style.fontSize = ''; ad.classList.remove('iki'); ad.children[0].style.width = '';
      const [b, s] = ad.children, w = tekSatir ? b.offsetWidth + s.offsetWidth + (s.textContent ? 16 : 0) : Math.max(b.offsetWidth, s.offsetWidth);
      // upright a question has no Turkish under it: too long, it takes two lines
      if (w > genis && !tekSatir && !s.textContent) {
        ad.classList.add('iki');
        // the box closes on the two lines
        const r = document.createRange(); r.selectNodeContents(b); const satir = [...r.getClientRects()]; b.style.width = Math.ceil(Math.max(...satir.map(q => q.right)) - Math.min(...satir.map(q => q.left))) + 2 + 'px';
      } else if (w > genis) ad.style.fontSize = (boy * genis / w).toFixed(1) + 'px';
    }
    function yaz(en, tr = '') { ad.classList.remove('var'); ad.children[0].innerHTML = en; ad.children[1].textContent = tr; sigdir(); void ad.offsetWidth; ad.classList.add('var'); }
    const yazma = () => ad.classList.remove('var');
    const isik = g => { takvim.classList.toggle('isikli', g != null); sutun.forEach((e, i) => e.classList.toggle('on', i === g)); };
    const ismi = g => { yaprak.children[1].textContent = g == null ? '?' : GUN[g][0]; yaprak.classList.toggle('soru', g == null); };
    // the leaf grows out of its strip; a month's (ay) out of the whole calendar, its square lit on the year's strip
    function yaprakAc(g, soru, ay) {
      const r = (ay ? takvim : sutun[g]).getBoundingClientRect(), [a_, k_] = ay ? AY[g][2] : GUN[g].slice(2), k = root.getBoundingClientRect(), [x, dip, w] = yer;
      yaprak.style.setProperty('--a', a_); yaprak.style.setProperty('--k', k_); yaprak.classList.toggle('ay', !!ay);
      if (ay) { yaprak.classList.remove('soru'); yaprak.children[1].textContent = AY[g][0]; [...yaprak.children[0].children].forEach((u, i) => u.classList.toggle('on', i === g)); } else ismi(soru ? null : g);
      yaprak.classList.add('var');
      const dx = r.left - k.left + r.width / 2 - x, dy = r.top - k.top + r.height / 2 - (dip - w * .39);
      yaprak.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + r.width / w + ')' }, { transform: 'translate(0,-6px) scale(1.05)', offset: .8 }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.3,.7,.3,1)' });
      cue('whoosh', { gain: .3 });
    }
    const kapat = () => { yaprak.classList.remove('var'); };
    const saatIsik = z => { if (!z) return root.classList.remove('saatte'); const a = z[0] * Math.PI / 6; saIsik.setAttribute('cx', (Math.sin(a) * 88.5).toFixed(1)); saIsik.setAttribute('cy', (-Math.cos(a) * 88.5).toFixed(1)); root.classList.add('saatte'); };
    const dur = () => { no++; cancelAnimationFrame(live.raf); delete root.dataset.canli; saatIsik(null); };
    const sonra = (fn, ms) => { const bu = no; later(() => { if (bu === no) fn(); }, ms); };
    let dugme = [];
    function dugmele(liste, bas) {
      dugmeler.innerHTML = liste.map(d => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + d.yazi + '">' + d.yazi + '</button>').join('');
      dugme = [...dugmeler.children]; liste.forEach((d, i) => { dugme[i].onclick = () => bas(d, dugme[i]); });
    }
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, root.clientWidth / 2, root.clientHeight * .4, { colours: GUN.map(g => g[3]), symbols: ['▬', '★', '•'], count: 30, spread: Math.max(90, root.clientWidth * .35), fall: 10 });
    };
    const ro = new ResizeObserver(yerlestir);
    function stop() { live.on = false; no++; cancelAnimationFrame(live.raf); sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: today, now, at ---------- */
    if (asama === 1) {
      const denenen = new Set(), bugun = (new Date().getDay() + 6) % 7; let ders_ = 0, on_ = 0, in_ = 0;
      const YAP = {
        today() { yaprakAc(bugun); isik(bugun); const g = GUN[bugun]; sonra(() => { yaz('<i>Today</i> is ' + g[0] + '.', 'Bugün ' + g[1] + '.'); say('Today is ' + g[0] + '.'); }, 600); },
        now() {
          const v = zaman.sa + (zaman.dk >= 30 ? .5 : 0) + .5, z = [Math.floor(v) % 24, v % 1 ? 1 : 0]; cue('switch', { gain: .6 });
          git(z, 900, () => { root.dataset.canli = 'now'; yaz('It is ' + simdi(z) + ' <i>now</i>.', simdiTr(z)); say('It is ' + simdi(z) + ' now.'); }, true);
        },
        at() { const [k, z] = TANIT_AT[ders_++ % TANIT_AT.length]; git(z, 800, () => { root.dataset.canli = 'at'; saatIsik(z); yaz(DERS[k][0] + ' is <i>at</i> ' + saat(z) + '.', atTr(k, z)); say(DERS[k][0] + ' is at ' + saat(z) + '.'); }); },
        on() { const [k, g] = TANIT_ON[on_++ % TANIT_ON.length], s = DERS[k][0] + ' is on ' + GUN[g][0] + '.'; yaprakAc(g); isik(g); sonra(() => { yaz(s.replace(' on ', ' <i>on</i> '), onTr(k, g)); say(s); }, 600); },
        in() { const a = TANIT_IN[in_++ % TANIT_IN.length], s = 'My birthday is in ' + AY[a][0] + '.'; yaprakAc(a, false, true); sonra(() => { yaz(s.replace(' in ', ' <i>in</i> '), inTr('', a)); say(s); }, 600); }
      };
      dugmele((edat ? EDAT : ['today', 'now', 'at']).map(yazi => ({ yazi })), ({ yazi: k }, b) => {
        cue('tap'); sus(); dur(); yazma(); kapat(); isik(null);
        root.dataset.canli = k === 'today' || k === 'on' || k === 'in' ? k : '';
        for (const d of dugme) d.classList.toggle('secili', d === b);
        YAP[k]();
        if (denenen.has(k)) return;
        denenen.add(k); b.classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === 3) later(() => { kutla(); englishUstBar.gec(root); }, 2600);
      });
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      ro.observe(root); yerlestir(); englishUstBar.ucur(root);
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    const ileri = $('.ev-alt .rk-ileri');
    let tur = -1, adim = 1, yanlis = 0, kilit = true, soylenen = '';
    const secenek = () => edat ? TUR[tur].siklar : adim === 1 ? TUR[tur].gunler : TUR[tur].saatler;
    const ac = () => { kilit = false; root.dataset.soru = secenek().find(x => x.dogru).yazi; root.dataset.adim = adim; };
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(soylenen); } };
    const sorusu = () => { const q = TUR[tur]; return edat ? q.soru : adim === 1 ? 'What day is it today?' : q.tur === 'now' ? 'What time is it now?' : 'What time is ' + DERS_SORU(q.ders) + '?'; };
    // what the asked one looks like: again after a wrong one too
    function kurSahne(bitince) {
      const q = TUR[tur];
      if (edat && q.tur !== 'at') { if (!yaprak.classList.contains('var')) yaprakAc(q.tur === 'on' ? q.gun : q.ay, false, q.tur === 'in'); if (q.tur === 'on') isik(q.gun); root.dataset.canli = q.tur; sonra(bitince, 650); return; }
      if (!edat && adim === 1) { yaprakAc(q.gun, true); isik(q.gun); root.dataset.canli = 'today'; sonra(bitince, 650); return; }
      git(q.z, 800, () => { root.dataset.canli = q.tur; bitince(); });
    }
    function sor() { dur(); soylenen = sorusu(); yaz(soylenen); kurSahne(() => { say(soylenen); ac(); }); }
    function sonraki() { tur++; adim = 1; yanlis = 0; kapat(); isik(null); bar.soru(edat ? tur : tur * 2); dugmele(secenek(), bas); sor(); }
    function ikinci() { adim = 2; yanlis = 0; kapat(); isik(null); bar.soru(tur * 2 + 1); dugmele(TUR[tur].saatler, bas); sor(); }
    function bas(d, b) {
      if (kilit) return;
      if (edat) return basEdat(d, b);
      const q = TUR[tur], g = GUN[q.gun]; kilit = true; delete root.dataset.soru; sus();
      if (yanlis === 0) c.sonuc?.(adim === 1 ? 'today-' + g[0].toLowerCase() : q.kayit || 'at-' + q.ders, !!d.dogru);
      if (d.dogru) {
        for (const x of dugme) { x.classList.remove('ipucu', 'yanlis'); x.classList.toggle('sondu', x !== b); }
        b.classList.add('dogru'); cue('correct');
        if (adim === 1) {
          ismi(q.gun); oynat(yaprak, 'sevin'); yaz('<i>Today</i> is ' + g[0] + '.', 'Bugün ' + g[1] + '.'); later(() => say('Today is ' + g[0] + '.'), 350); later(ikinci, 2700); return;
        }
        saatIsik(q.z);
        if (q.tur === 'now') yaz('It is ' + simdi(q.z) + ' <i>now</i>.', simdiTr(q.z)); else yaz(DERS[q.ders][0] + ' is <i>at</i> ' + saat(q.z) + '.', atTr(q.ders, q.z));
        later(() => say(d.yazi), 350); later(tur === TUR.length - 1 ? bitir : sonraki, 3300);
        return;
      }
      cue('wrong'); yanlis++; b.classList.add('yanlis');
      let ms = 2300;
      if (adim === 1) { dur(); yaprakAc(d.gun); isik(d.gun); yaz('Today is ' + GUN[d.gun][0] + '.', 'Bugün ' + GUN[d.gun][1] + '.'); later(() => say(GUN[d.gun][0]), 450); }
      else if (d.kural) { ms = 2900; if (q.tur === 'now') yaz('It is <s>at</s> ' + simdi(q.z) + ' <i>now</i>.', 'Şu anki saati at olmadan söyleriz.'); else yaz('<i>on</i> Friday · <i>at</i> ten', 'Gün için on, saat için at.'); }
      else { dur(); git(d.z, 700, () => saatIsik(d.z)); yaz(d.yazi, q.tur === 'now' ? simdiTr(d.z) : atTr(q.ders, d.z)); later(() => say(d.yazi), 450); }
      later(() => { b.classList.remove('yanlis'); if (yanlis >= 2) dugme[secenek().findIndex(x => x.dogru)].classList.add('ipucu'); if (adim === 1) kapat(); sor(); }, ms);
    }
    // at / on / in: the wrong one shows the three of the rule, its own row of the three in the colour
    function basEdat(d, b) {
      const q = TUR[tur]; kilit = true; delete root.dataset.soru; sus();
      if (yanlis === 0) c.sonuc?.(q.kayit, !!d.dogru);
      if (d.dogru) {
        for (const x of dugme) { x.classList.remove('ipucu', 'yanlis'); x.classList.toggle('sondu', x !== b); }
        b.classList.add('dogru'); cue('correct'); if (q.tur === 'at') saatIsik(q.z); else oynat(yaprak, 'sevin');
        yaz(q.cevap, q.tr); later(() => say(d.yazi), 350); later(tur === TUR.length - 1 ? bitir : sonraki, 2900); return;
      }
      cue('wrong'); yanlis++; b.classList.add('yanlis');
      yaz('<i>at</i> ten · <i>on</i> Friday · <i>in</i> May', { at: 'Saat için at.', on: 'Gün için on.', in: 'Ay için in.' }[q.tur]);
      later(() => { b.classList.remove('yanlis'); if (yanlis >= 2) dugme[secenek().findIndex(x => x.dogru)].classList.add('ipucu'); sor(); }, 2700);
    }
    // the end: a day goes by, the seven strips light up one after the other
    function bitir() {
      dur(); yazma(); kapat(); isik(null); bar.biten(N); root.classList.add('bitti');
      const a = zaman.sa + zaman.dk / 60, b = 24 + 10;
      akit(2800, t => { const v = araya(a, b, yumusak(t)) % 24; zaman.sa = t === 1 ? 10 : Math.floor(v); zaman.dk = t === 1 ? 0 : (v % 1) * 60; ciz(); }, () => cue('gong', { gain: .5 }));
      kutla(); ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- the Kural Kartı, then the first question ---------- */
    $('.yk-dinle').onclick = () => { sus(); if ((typeof playCue !== 'function' || !playCue.isOn || playCue.isOn()) && typeof turkceSes !== 'undefined') turkceSes.say(kart.kural, { rate: .95 }); };
    for (const b of $$('.yk-ornek')) b.onclick = () => { cue('tap'); sus(); say(ornek.find(x => x[0] === b.dataset.o)[1]); };
    dugmele(edat ? TUR[0].siklar : TUR[0].gunler, () => {}); ro.observe(root); yerlestir();
    $('.yk-basla').onclick = () => { sus(); cue('start'); root.classList.remove('kartta'); englishUstBar.ucur(root); englishUstBar.hazir(root).then(() => later(sonraki, 450)); };
    return stop;
  }

  const rozet = g => '<span class="en-renk bgn-rozet">' + (edatMi(g?.kelimeler) ? '<em>May</em>' : kucukSaat()) + '<i>' + GUN.map(g => '<b style="background:' + g[3] + '"></b>').join('') + '</i></span>';
  return { oyna, rozet };
})();
