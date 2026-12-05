// Genel Kültür Koyu · Saat: the clocks of the game. The analog clock (SVG: the face, the akrep in red, the yelkovan in
// blue, and the helpers a lesson or a question may switch on), the digital clock (seven segments), the hands a child
// turns with a finger (kurulabilir), the lessons' animations, the day strip and the stations' little clock icons.
// A time is minutes from midnight (core of islands/genel-kultur/saat-veri.js).
const saatCiz = (() => {
  const V = saatVeri;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const r1 = n => Math.round(n * 100) / 100;
  const AKREP = '#e4572e', YELKOVAN = '#2a6fdb';
  const AKREP_EL = 'M-4 13L-7-8C-9-24-6-38 0-53C6-38 9-24 7-8L4 13Z';
  const YELKOVAN_EL = 'M-3 18L-4.6-6L-2.4-76L0-84L2.4-76L4.6-6L3 18Z';
  const polar = (deg, r) => [r1(Math.sin(deg * Math.PI / 180) * r), r1(-Math.cos(deg * Math.PI / 180) * r)];
  // a slice of the face from angle a to angle b (degrees clockwise from 12)
  function dilim(a, b, r = 92) {
    if (b - a >= 359.9) return 'M0 ' + -r + 'A' + r + ' ' + r + ' 0 1 1 0 ' + r + 'A' + r + ' ' + r + ' 0 1 1 0 ' + -r + 'Z';
    if (b - a <= 0.05) return '';
    const [x1, y1] = polar(a, r), [x2, y2] = polar(b, r);
    return 'M0 0L' + x1 + ' ' + y1 + 'A' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + x2 + ' ' + y2 + 'Z';
  }
  const dakikaAcisi = t => V.mod(t, 60) * 6;
  const saatAcisi = t => V.mod(t, 720) / 2;

  /* ---------- The analog clock ---------- */
  // t: the time; halka: the minutes' ring outside the face; vurgu: what a lesson points at (akrep, yelkovan,
  // sayilar, ceyrek, yay: the minutes gone since the hour, kalan: the minutes left to the next hour, sag, sol,
  // cizgiler); saniye: a second hand; kur: the hands can be turned; tut: wide invisible handles on the hands (kur has
  // them too) so a finger finds a hand easily; sade: no numbers
  function analog(t, { halka = false, vurgu = '', saniye = false, kur = false, tut = kur, sade = false, etiket = '' } = {}) {
    const box = halka ? 130 : 106;
    let s = '<svg class="saat-analog' + (kur ? ' kurulur' : '') + '" data-t="' + t + '" viewBox="' + -box + ' ' + -box + ' ' + box * 2 + ' ' + box * 2 + '"' +
      (vurgu ? ' data-vurgu="' + vurgu + '"' : '') + (etiket ? ' role="img" aria-label="' + etiket + '"' : ' aria-hidden="true"') + '>';
    if (halka) {
      s += '<circle class="saat-halka" r="117" fill="none" stroke="#e3eefc" stroke-width="22"/>';
      for (let n = 0; n < 12; n++) {
        const [x, y] = polar(n * 30, 117);
        s += '<text class="saat-halka-sayi" data-n="' + n + '" x="' + x + '" y="' + y + '" style="--n:' + n + '">' + n * 5 + '</text>';
      }
    }
    s += '<circle class="saat-cerceve" r="105"/><circle class="saat-yuz" r="100"/><circle r="94.5" fill="none" stroke="#e3ece7" stroke-width="2"/>';
    // the helpers under the hands
    s += '<g class="saat-kat">';
    if (vurgu === 'ceyrek') s += [0, 90, 180, 270].map((a, n) => '<path class="saat-ceyrek" style="--n:' + n + '" d="' + dilim(a, a + 90) + '"/>').join('') +
      [0, 90, 180, 270].map(a => { const [x, y] = polar(a, 92); return '<path d="M0 0L' + x + ' ' + y + '" stroke="#f2a93b" stroke-width="2.5" stroke-dasharray="5 4"/>'; }).join('');
    if (vurgu === 'sag' || vurgu === 'sol') s += '<path class="saat-yari" d="' + dilim(vurgu === 'sag' ? 0 : 180, vurgu === 'sag' ? 180 : 360) + '"/>' +
      '<path d="M0-92V92" stroke="#7a8f8a" stroke-width="2" stroke-dasharray="5 4"/>';
    const a = dakikaAcisi(t);
    s += '<path class="saat-yay" d="' + (vurgu === 'yay' ? dilim(0, a) : '') + '"/><path class="saat-kalan" d="' + (vurgu === 'kalan' && a > 0 ? dilim(a, 360) : '') + '"/></g>';
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0, [x1, y1] = polar(i * 6, 92), [x2, y2] = polar(i * 6, big ? 80 : 86);
      s += '<line class="saat-cizgi' + (big ? ' buyuk' : '') + '" style="--n:' + i + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
    }
    if (!sade) for (let n = 1; n <= 12; n++) {
      const [x, y] = polar(n * 30, 65);
      s += '<text class="saat-sayi" data-n="' + n + '" x="' + x + '" y="' + y + '" style="--n:' + n + '">' + n + '</text>';
    }
    // the hands: the akrep short and wide like a leaf, the yelkovan long and slender with a pointed tip
    s += '<g class="saat-akrep" transform="rotate(' + r1(saatAcisi(t)) + ')"><path class="el" d="' + AKREP_EL + '"/>' + (tut ? '<line class="saat-tut" data-el="h" x1="0" y1="-8" x2="0" y2="-56"/>' : '') + '</g>' +
      '<g class="saat-yelkovan" transform="rotate(' + r1(a) + ')"><path class="el" d="' + YELKOVAN_EL + '"/>' + (tut ? '<line class="saat-tut" data-el="m" x1="0" y1="-30" x2="0" y2="-92"/>' : '') + '</g>' +
      (saniye ? '<g class="saat-saniye"><line x1="0" y1="20" x2="0" y2="-86"/><circle cy="-62" r="3.5"/></g>' : '') +
      '<circle r="9" fill="#f2c14e" stroke="#8a5d16" stroke-width="2"/><circle r="3" fill="#8a5d16"/></svg>';
    return s;
  }
  // Moves the hands of an analog clock (and its yay / kalan helpers) to t; sn: the second hand's seconds.
  function ibreler(svg, t, sn) {
    if (!svg) return;
    svg.querySelector('.saat-akrep')?.setAttribute('transform', 'rotate(' + r1(saatAcisi(t)) + ')');
    svg.querySelector('.saat-yelkovan')?.setAttribute('transform', 'rotate(' + r1(dakikaAcisi(t)) + ')');
    if (sn !== undefined) svg.querySelector('.saat-saniye')?.setAttribute('transform', 'rotate(' + r1(sn * 6) + ')');
    const v = svg.dataset.vurgu, a = dakikaAcisi(t);
    svg.querySelector('.saat-yay')?.setAttribute('d', v === 'yay' ? dilim(0, a) : '');
    svg.querySelector('.saat-kalan')?.setAttribute('d', v === 'kalan' && a > 0 ? dilim(a, 360) : '');
    svg.dataset.t = t;
  }
  // Turns the hands from one time to another, as a real clock would (the akrep follows the yelkovan).
  // A newer turn of the same clock stops an older one.
  function oynat(svg, from, to, ms = 2400, her) {
    return new Promise(resolve => {
      if (!svg) return resolve();
      const id = String(Math.random());
      svg.dataset.oynat = id;
      if (calm.matches) { ibreler(svg, to); her?.(to); return resolve(); }
      const start = performance.now();
      const step = now => {
        if (!svg.isConnected || svg.dataset.oynat !== id) return resolve();
        const k = Math.min(1, (now - start) / ms), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const t = from + (to - from) * e;
        ibreler(svg, t);
        her?.(t);
        if (k < 1) requestAnimationFrame(step); else resolve();
      };
      requestAnimationFrame(step);
    });
  }
  // A second hand ticking round, for the lesson about seconds.
  function saniyeYurut(svg) {
    let sn = 0;
    ibreler(svg, Number(svg.dataset.t) || 0, 0);
    const timer = setInterval(() => {
      if (!svg.isConnected) return clearInterval(timer);
      sn = (sn + 1) % 60;
      ibreler(svg, Number(svg.dataset.t) || 0, sn);
    }, calm.matches ? 1000 : 250);
    return () => clearInterval(timer);
  }

  /* ---------- Turning the hands ---------- */
  // svg: an analog clock drawn with kur. Drag a hand (or tap where it should point: the nearer hand goes there).
  // Turning the yelkovan moves the akrep too, as on a real clock; turning the akrep changes the hour and keeps the
  // minutes. On release the time snaps to the station's step (adim minutes). Arrow keys: ← → the yelkovan, ↑ ↓ the akrep.
  function kurulabilir(svg, { t, adim = 1, degisti } = {}) {
    let now = V.mod(t, 720), drag = null, locked = false, lastStep = null;
    ibreler(svg, now);
    svg.tabIndex = 0;
    svg.setAttribute('role', 'slider');
    svg.setAttribute('aria-label', 'Saat: ok tuşlarıyla yelkovanı ve akrebi çevir');
    const snap = x => V.mod(Math.round(x / adim) * adim, 720);
    const say = () => { svg.setAttribute('aria-valuetext', V.dijital12(snap(now))); };
    say();
    const point = e => {
      const box = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      const x = (e.clientX - box.left) / box.width * vb.width + vb.x, y = (e.clientY - box.top) / box.height * vb.height + vb.y;
      return { a: V.mod(Math.atan2(x, -y) * 180 / Math.PI, 360), d: Math.hypot(x, y) };
    };
    const fark = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
    function move(p) {
      if (drag.el === 'm') {
        const delta = ((p.a - drag.last + 540) % 360) - 180;
        drag.last = p.a;
        now += delta / 6;
      } else {
        const m = V.mod(now, 60);
        now = V.mod(Math.round(p.a / 30 - m / 60), 12) * 60 + m;
      }
      ibreler(svg, now);
      const s = snap(now);
      if (s !== lastStep) { lastStep = s; if (adim >= 5 || drag.el === 'h') playCue('key', { gain: 0.25 }); }
    }
    svg.addEventListener('pointerdown', e => {
      if (locked || e.button > 0) return;
      e.preventDefault();
      const p = point(e), handle = e.target.closest?.('.saat-tut')?.dataset.el;
      const am = dakikaAcisi(now), ah = saatAcisi(now);
      const el = handle || (fark(p.a, am) <= fark(p.a, ah) ? 'm' : 'h');
      drag = { el, last: am, id: e.pointerId };
      svg.setPointerCapture?.(e.pointerId);
      svg.classList.add('tutuluyor', el === 'm' ? 'tut-m' : 'tut-h');
      lastStep = snap(now);
      move(p);
    });
    svg.addEventListener('pointermove', e => { if (drag && e.pointerId === drag.id) { e.preventDefault(); move(point(e)); } });
    const end = e => {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      drag = null;
      svg.classList.remove('tutuluyor', 'tut-m', 'tut-h');
      const from = now;
      now = snap(now);
      // settle on the step the shortest way round
      const to = from + (((now - from) % 720) + 1080) % 720 - 360;
      oynat(svg, from, Math.abs(to - from) < 30 ? to : now, 160);
      say();
      degisti?.(now);
    };
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);
    svg.addEventListener('lostpointercapture', end);
    function bas(dk) {
      if (locked) return;
      const from = now;
      now = snap(now + dk);
      oynat(svg, from, from + dk, 180);
      playCue('key', { gain: 0.3 });
      say();
      degisti?.(now);
    }
    svg.addEventListener('keydown', e => {
      const dk = { ArrowRight: adim < 60 ? adim : 60, ArrowLeft: adim < 60 ? -adim : -60, ArrowUp: 60, ArrowDown: -60 }[e.key];
      if (!dk) return;
      e.preventDefault();
      bas(dk);
    });
    return {
      deger: () => snap(now),
      bas,
      ayarla(x, ms = 700) { const from = now; now = V.mod(x, 720); const to = from + (((now - from) % 720) + 1080) % 720 - 360; say(); return oynat(svg, from, to, ms); },
      kilitle() { locked = true; drag = null; svg.classList.add('kilitli'); svg.removeAttribute('tabindex'); }
    };
  }

  /* ---------- The digital clock ---------- */
  const SEG = { a: [6, 0, 24, 6], b: [30, 5, 6, 25], c: [30, 34, 6, 25], d: [6, 58, 24, 6], e: [0, 34, 6, 25], f: [0, 5, 6, 25], g: [6, 29, 24, 6] };
  const LIT = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g' };
  const XS = [14, 62, 128, 176];
  // text: 'HH:MM', '--:--' or four characters with blanks (' ') while a child types; vurgu: 'saat' | 'dakika';
  // imlec: the digit being typed (0-3); etiket: the labels SAAT and DAKİKA under the pairs
  function dijital(text, { vurgu = '', imlec = -1, etiket = false, kucuk = false } = {}) {
    const chars = String(text).replace(':', '').padEnd(4, ' ').slice(0, 4).split('');
    const h = etiket ? 112 : 94;
    let s = '<svg class="saat-dijital' + (kucuk ? ' kucuk' : '') + '" viewBox="0 0 232 ' + h + '"' + (vurgu ? ' data-vurgu="' + vurgu + '"' : '') +
      (chars.every(c => c !== ' ') && /\d/.test(text) ? ' role="img" aria-label="' + chars.slice(0, 2).join('') + ':' + chars.slice(2).join('') + '"' : ' aria-hidden="true"') + '>' +
      '<rect class="dj-kasa" width="232" height="94" rx="16"/><rect class="dj-ekran" x="6" y="6" width="220" height="82" rx="11"/>';
    if (vurgu) s += '<rect class="dj-vurgu" x="' + (vurgu === 'saat' ? 9 : 123) + '" y="9" width="100" height="76" rx="9"/>';
    chars.forEach((c, i) => {
      s += '<g transform="translate(' + XS[i] + ' 15)" class="dj-rakam' + (i === imlec ? ' imlec' : '') + '">';
      for (const [name, [x, y, w, hh]] of Object.entries(SEG)) {
        s += '<rect class="' + ((LIT[c] || '').includes(name) ? 'yan' : 'son') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="3" transform="skewX(-5)"/>';
      }
      if (i === imlec) s += '<rect class="dj-imlec" x="-2" y="68" width="40" height="5" rx="2.5"/>';
      s += '</g>';
    });
    s += '<g class="dj-iki"><circle cx="114" cy="36" r="5"/><circle cx="114" cy="58" r="5"/></g>';
    if (etiket) s += '<text class="dj-etiket" x="60" y="106">SAAT</text><text class="dj-etiket" x="174" y="106">DAKİKA</text>';
    return s + '</svg>';
  }

  /* ---------- The day strip and the units ---------- */
  function serit() {
    const parts = [[0, 6, 'gece', '🌙', '#3b4f86'], [6, 12, 'sabah', '🌅', '#ffd45c'], [12, 18, 'öğleden sonra', '☀️', '#ffa64d'],
      [18, 22, 'akşam', '🌇', '#b86bc2'], [22, 24, 'gece', '🌙', '#3b4f86']];
    return '<div class="saat-serit" aria-label="Bir gün: 00:00’dan 24 saat">' + parts.map(([a, b, ad, emo, renk]) =>
      '<span style="flex:' + (b - a) + ';--renk:' + renk + '"><i aria-hidden="true">' + emo + '</i><b>' + ad + '</b></span>').join('') +
      '</div><div class="saat-serit-sayi" aria-hidden="true">' + [0, 6, 12, 18, 24].map(h => '<span>' + h + '</span>').join('') +
      '</div><p class="saat-serit-ogle">☀️ 12:00 öğle · 🌙 00:00 gece yarısı</p>';
  }
  const tablo = () => '<ul class="saat-tablo">' + [['1 saat', '60 dakika'], ['yarım saat', '30 dakika'], ['çeyrek saat', '15 dakika'], ['1 dakika', '60 saniye'],
    ['1 gün', '24 saat']].map(([a, b]) => '<li><b>' + a + '</b><span>=</span><b>' + b + '</b></li>').join('') + '</ul>';

  /* ---------- Station icons ---------- */
  // A little picture of the station's typical time, for its round button on the map (an <img>, so no page fonts).
  function ikon(ornek, isDijital) {
    const t = V.zaman(ornek);
    let svg;
    if (isDijital) {
      svg = dijital(ornek).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace('viewBox="0 0 232 94"', 'viewBox="-14 -70 260 234"');
      svg = svg.replace(/class="dj-kasa"/, 'fill="#18303a"').replace(/class="dj-ekran"/, 'fill="#0f2229"').replace(/class="yan"/g, 'fill="#7dffb0"')
        .replace(/class="son"/g, 'fill="#ffffff14"').replace(/<g class="dj-iki">/, '<g fill="#7dffb0">');
      svg = svg.replace('<rect fill="#18303a"', '<rect x="-14" y="-70" width="260" height="234" fill="#fff6d8"/><rect fill="#18303a"');
    } else {
      const ticks = Array.from({ length: 12 }, (_, i) => { const [x1, y1] = polar(i * 30, 84), [x2, y2] = polar(i * 30, i % 3 ? 74 : 66); return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#345a56" stroke-width="' + (i % 3 ? 5 : 8) + '" stroke-linecap="round"/>'; }).join('');
      svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -110 220 220"><circle r="110" fill="#fff6d8"/><circle r="94" fill="#fffdf6" stroke="#1d6f6c" stroke-width="12"/>' + ticks +
        '<line x2="0" y2="-46" stroke="' + AKREP + '" stroke-width="15" stroke-linecap="round" transform="rotate(' + saatAcisi(t) + ')"/>' +
        '<line x2="0" y2="-72" stroke="' + YELKOVAN + '" stroke-width="10" stroke-linecap="round" transform="rotate(' + dakikaAcisi(t) + ')"/><circle r="10" fill="#183e41"/></svg>';
    }
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  return { analog, ibreler, oynat, saniyeYurut, kurulabilir, dijital, serit, tablo, ikon, AKREP, YELKOVAN };
})();
