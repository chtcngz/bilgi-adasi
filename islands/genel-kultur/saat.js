// Genel Kültür Koyu · Saat: the clocks of the game. The analog clock (layered picture-book SVG: warm turquoise-brass
// bezel, dark brown #4A3222 outlines, glass shine, coral akrep, island-blue yelkovan, target-number highlight, and
// helpers a lesson or question may switch on), the layered stone Clock Tower frame, the digital clock (the painted case
// of Bölüm 2 with a live seven-segment screen and no ghost segments),
// the hands a child turns with a finger (kurulabilir), the lessons' animations, the day strip and the map icons.
// A time is minutes from midnight (core of islands/genel-kultur/saat-veri.js).
const saatCiz = (() => {
  const V = saatVeri;
  const calm = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const r1 = n => Math.round(n * 100) / 100;
  // Bölüm 1 colours (never changed): akrep coral, yelkovan turquoise, honey for hints, cocoa brown lines (no black)
  const OUT = '#4A3728', KESTANE = '#7A5C43';
  const AKREP = '#FF6B6B', YELKOVAN = '#2EC4B6', BAL = '#FFB703';
  const AKREP_EL = 'M-4.5 11L-7.5-8C-9-22-6-36 0-52C6-36 9-22 7.5-8L4.5 11Z';
  const YELKOVAN_EL = 'M-3.5 14L-5-8L-2.5-73L0-82L2.5-73L5-8L3.5 14Z';
  let uid = 0;
  const yeniId = () => 'sc' + (++uid).toString(36) + Math.random().toString(36).slice(2, 5);
  const polar = (deg, r) => [r1(Math.sin(deg * Math.PI / 180) * r), r1(-Math.cos(deg * Math.PI / 180) * r)];
  // a slice of the face from angle a to angle b (degrees clockwise from 12)
  function dilim(a, b, r = 88) {
    if (b - a >= 359.9) return 'M0 ' + -r + 'A' + r + ' ' + r + ' 0 1 1 0 ' + r + 'A' + r + ' ' + r + ' 0 1 1 0 ' + -r + 'Z';
    if (b - a <= 0.05) return '';
    const [x1, y1] = polar(a, r), [x2, y2] = polar(b, r);
    return 'M0 0L' + x1 + ' ' + y1 + 'A' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 1 ' + x2 + ' ' + y2 + 'Z';
  }
  const dakikaAcisi = t => V.mod(t, 60) * 6;
  const saatAcisi = t => V.mod(t, 720) / 2;

  function hedefHalkaSvg(n) {
    const num = Number(n);
    if (!Number.isInteger(num) || num < 1 || num > 12) return '';
    const [x, y] = polar(num * 30, 63);
    return '<g class="saat-hedef-halka" data-hedef="' + num + '">' +
      '<circle cx="' + x + '" cy="' + y + '" r="18" fill="#FFE79A" fill-opacity="0.6" stroke="' + BAL + '" stroke-width="3"/>' +
      '</g>';
  }

  /* ---------- The analog clock ---------- */
  // Bölüm 1 design ("Bilge'nin Masalsı Kaşif Atölyesi", assets/images/genel-kultur/analog-saat/: the wooden bezel,
  // the cream dial, big 12 3 6 9, coral akrep #FF6B6B, turquoise yelkovan #2EC4B6, the minutes as cream pills on the rim).
  // t: the time; halka: the minutes' pills (5 … 60) on the rim; vurgu: what a lesson points at (akrep, yelkovan,
  // sayilar, ceyrek, yay: the minutes gone since the hour, kalan: the minutes left to the next hour, sag, sol,
  // cizgiler, halka); saniye: a second hand; kur: the hands can be turned; tut: wide invisible handles on the hands (kur
  // has them too) so a finger finds a hand easily; sade: no numbers; hedefSayi: 1..12 glows a honey ring on a number.
  // The hands turn round (0, 0) and are moved by their transform attribute (ibreler, oynat): no CSS transition on them.
  function analog(t, { halka = false, vurgu = '', saniye = false, kur = false, tut = kur, sade = false, etiket = '', hedefSayi = null } = {}) {
    const pre = yeniId();
    const id = k => pre + '-' + k;
    const box = halka ? 116 : 112;
    const defs =
      '<linearGradient id="' + id('ahsap') + '" x1="-100" y1="-100" x2="100" y2="100" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#FFD166"/><stop offset="50%" stop-color="#E5A24C"/><stop offset="100%" stop-color="#B87630"/>' +
      '</linearGradient>' +
      '<radialGradient id="' + id('yuz') + '" cx="0.4" cy="0.35" r="0.65">' +
        '<stop offset="0%" stop-color="#FFFDF8"/><stop offset="85%" stop-color="#FAF2E3"/><stop offset="100%" stop-color="#F0E2CA"/>' +
      '</radialGradient>';

    let s = '<svg class="saat-analog' + (kur ? ' kurulur' : '') + '" data-t="' + t + '" viewBox="' + -box + ' ' + -box + ' ' + box * 2 + ' ' + box * 2 + '"' +
      (vurgu ? ' data-vurgu="' + vurgu + '"' : '') + (etiket ? ' role="img" aria-label="' + etiket + '"' : ' aria-hidden="true"') + '><defs>' + defs + '</defs>';

    // the wooden bezel (a soft shadow under it), its light inner rim, the cream dial
    s += '<circle cx="0" cy="4" r="106" fill="' + OUT + '" opacity="0.14"/>' +
      '<circle class="saat-cerceve" r="106" fill="url(#' + id('ahsap') + ')" stroke="' + OUT + '" stroke-width="4"/>' +
      '<circle r="97" fill="none" stroke="#FFF4D9" stroke-width="2" opacity="0.55"/>' +
      '<circle class="saat-yuz" r="90" fill="url(#' + id('yuz') + ')" stroke="' + OUT + '" stroke-width="3"/>';

    // the helpers under the hands
    s += '<g class="saat-kat">';
    if (vurgu === 'ceyrek') s += [0, 90, 180, 270].map((a, n) => '<path class="saat-ceyrek" style="--n:' + n + '" d="' + dilim(a, a + 90, 88) + '"/>').join('') +
      [0, 90, 180, 270].map(a => { const [x, y] = polar(a, 88); return '<path d="M0 0L' + x + ' ' + y + '" stroke="#E09422" stroke-width="2.5" stroke-dasharray="5 4"/>'; }).join('');
    if (vurgu === 'sag' || vurgu === 'sol') s += '<path class="saat-yari" d="' + dilim(vurgu === 'sag' ? 0 : 180, vurgu === 'sag' ? 180 : 360, 88) + '"/>' +
      '<path d="M0-88V88" stroke="' + KESTANE + '" stroke-width="2" stroke-dasharray="5 4"/>';
    const a = dakikaAcisi(t);
    s += '<path class="saat-yay saat-dilim-gecen" d="' + (vurgu === 'yay' ? dilim(0, a, 88) : '') + '"/>' +
      '<path class="saat-kalan saat-dilim-kalan" d="' + (vurgu === 'kalan' && a > 0 ? dilim(a, 360, 88) : '') + '"/></g>';

    // the honey ring behind a number a lesson points at
    s += '<g class="saat-hedef-kat" aria-hidden="true">' + (hedefSayi ? hedefHalkaSvg(hedefSayi) : '') + '</g>';

    // 60 minute ticks; the 5-minute ones strong
    for (let i = 0; i < 60; i++) {
      const big = i % 5 === 0, ana = i % 15 === 0;
      const [x1, y1] = polar(i * 6, big ? 79 : 82.4), [x2, y2] = polar(i * 6, 86);
      s += '<line class="saat-cizgi' + (big ? ' buyuk' : '') + (ana ? ' ana' : '') + '" style="--n:' + i + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
    }

    if (!sade) for (let n = 1; n <= 12; n++) {
      const [x, y] = polar(n * 30, 63);
      const isHedef = Number(hedefSayi) === n;
      s += '<text class="saat-sayi' + (n % 3 ? '' : ' ana') + (isHedef ? ' hedef' : '') + '" data-n="' + n + '" data-saat-sayi="' + n + '" x="' + x + '" y="' + y + '" style="--n:' + n + '">' + n + '</text>';
    }

    // the minutes as cream pills on the rim: 15, 30, 45 coral, the others turquoise
    if (halka) {
      s += '<g class="saat-dakika-halkasi">';
      for (let n = 1; n <= 12; n++) {
        const [x, y] = polar(n * 30, 97);
        s += '<g class="saat-halka-rozet" data-dakika-etiket="' + n * 5 + '">' +
          '<circle cx="' + x + '" cy="' + y + '" r="9.5" fill="#FFFDF7" stroke="' + (n % 3 ? YELKOVAN : AKREP) + '" stroke-width="1.8"/>' +
          '<text class="saat-halka-sayi" data-n="' + n % 12 + '" x="' + x + '" y="' + y + '" style="--n:' + n % 12 + '">' + n * 5 + '</text></g>';
      }
      s += '</g>';
    }

    // the hands: yelkovan long and pointed, akrep short and thick; each with a wide invisible handle (saat-tutamac)
    s += '<g class="saat-ibreler">' +
      '<g class="saat-el saat-yelkovan" data-el="yelkovan" transform="rotate(' + r1(a) + ')">' +
        '<path class="el-hale" d="' + YELKOVAN_EL + '"/>' +
        '<path class="el" d="' + YELKOVAN_EL + '" fill="' + YELKOVAN + '" stroke="' + OUT + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<circle cx="0" cy="-73" r="3.2" fill="#FFFDF8"/>' +
        (tut ? '<line class="saat-tut" data-el="m" x1="0" y1="-26" x2="0" y2="-92"/>' : '') +
        '<circle class="saat-tut saat-tutamac" data-el="m" cx="0" cy="-66" r="20" fill="transparent"/>' +
      '</g>' +
      '<g class="saat-el saat-akrep" data-el="akrep" transform="rotate(' + r1(saatAcisi(t)) + ')">' +
        '<path class="el-hale" d="' + AKREP_EL + '"/>' +
        '<path class="el" d="' + AKREP_EL + '" fill="' + AKREP + '" stroke="' + OUT + '" stroke-width="2.8" stroke-linejoin="round"/>' +
        '<circle cx="0" cy="-36" r="2.8" fill="#FFFDF8"/>' +
        (tut ? '<line class="saat-tut" data-el="h" x1="0" y1="-6" x2="0" y2="-58"/>' : '') +
        '<circle class="saat-tut saat-tutamac" data-el="h" cx="0" cy="-42" r="20" fill="transparent"/>' +
      '</g>' +
      (saniye ? '<g class="saat-el saat-saniye" data-el="saniye"><line x1="0" y1="16" x2="0" y2="-78"/><circle cy="-78" r="3"/></g>' : '') +
      '</g>';

    // the brass button in the middle
    s += '<circle r="9.5" fill="' + BAL + '" stroke="' + OUT + '" stroke-width="3"/><circle r="3.5" fill="#FFFDF8"/></svg>';
    return s;
  }

  // Highlights (or clears with null/0) a target number 1..12 with a pulsing golden ring.
  function sayiVurgula(svg, n) {
    if (!svg) return;
    const kat = svg.querySelector('.saat-hedef-kat');
    if (kat) kat.innerHTML = n ? hedefHalkaSvg(n) : '';
    svg.querySelectorAll('.saat-sayi.hedef').forEach(e => e.classList.remove('hedef'));
    if (n) svg.querySelector('.saat-sayi[data-n="' + n + '"]')?.classList.add('hedef');
  }

  // Moves the hands of an analog clock (and its yay / kalan helpers) to t; sn: the second hand's seconds.
  function ibreler(svg, t, sn) {
    if (!svg) return;
    svg.querySelector('.saat-akrep')?.setAttribute('transform', 'rotate(' + r1(saatAcisi(t)) + ')');
    svg.querySelector('.saat-yelkovan')?.setAttribute('transform', 'rotate(' + r1(dakikaAcisi(t)) + ')');
    if (sn !== undefined) svg.querySelector('.saat-saniye')?.setAttribute('transform', 'rotate(' + r1(sn * 6) + ')');
    const v = svg.dataset.vurgu, a = dakikaAcisi(t);
    svg.querySelector('.saat-yay')?.setAttribute('d', v === 'yay' ? dilim(0, a, 88) : '');
    svg.querySelector('.saat-kalan')?.setAttribute('d', v === 'kalan' && a > 0 ? dilim(a, 360, 88) : '');
    svg.dataset.t = t;
  }
  // Turns the hands from one time to another, as a real clock would (the akrep follows the yelkovan).
  // A newer turn of the same clock stops an older one. yay: the magnetic spring of a released hand
  // (cubic-bezier(0.34, 1.56, 0.64, 1): a little past the step, then back onto it).
  const yayEgri = k => { const c1 = 1.70158 * 1.15, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  function oynat(svg, from, to, ms = 2400, her, { yay = false } = {}) {
    return new Promise(resolve => {
      if (!svg) return resolve();
      const id = String(Math.random());
      svg.dataset.oynat = id;
      if (calm.matches) { ibreler(svg, to); her?.(to); return resolve(); }
      const start = performance.now();
      const step = now => {
        if (!svg.isConnected || svg.dataset.oynat !== id) return resolve();
        const k = Math.min(1, (now - start) / ms), e = yay ? yayEgri(k) : k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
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

  /* ---------- The Clock Tower ---------- */
  // The painted tower (assets/images/genel-kultur/analog-saat/saat-kulesi-cerceve.webp) with a live clock in its
  // empty round window (.ba-clock-tower-dial-slot, islands/genel-kultur/analog-saat-tema.css).
  const KULE_RESIM = 'assets/images/genel-kultur/analog-saat/saat-kulesi-cerceve.webp';
  function kule(saatHtml, { kucuk = false } = {}) {
    return '<div class="ba-clock-tower-wrap' + (kucuk ? ' kucuk' : '') + '">' +
      '<img class="ba-clock-tower-bg" src="' + KULE_RESIM + '" alt="" aria-hidden="true" width="768" height="1024" decoding="async" draggable="false">' +
      '<div class="ba-clock-tower-dial-slot">' + saatHtml + '</div></div>';
  }
  // Puts a clock that is already on the page into the tower, in its place (the node moves, so what holds it keeps it).
  function kuleyeKoy(svg, opts) {
    if (!svg?.parentNode || svg.closest('.ba-clock-tower-wrap')) return null;
    const tmp = document.createElement('div');
    tmp.innerHTML = kule('', opts);
    const wrap = tmp.firstChild;
    svg.replaceWith(wrap);
    wrap.querySelector('.ba-clock-tower-dial-slot').append(svg);
    return wrap;
  }

  /* ---------- Turning the hands ---------- */
  // svg: an analog clock drawn with kur. Drag a hand (or tap where it should point: the nearer hand goes there).
  // Turning the yelkovan moves the akrep too, as on a real clock; turning the akrep changes the hour and keeps the
  // minutes. On release the time snaps to the station's step (adim minutes). Arrow keys: ← → the yelkovan, ↑ ↓ the akrep.
  function kurulabilir(svg, { t, adim = 1, degisti } = {}) {
    let now = V.mod(t, 720), drag = null, locked = false, lastStep = null, lastTik = 0;
    // a light wooden tick on every step (at most one each 45 ms, so the minutes' steps do not rattle)
    const tik = () => { const n = performance.now(); if (n - lastTik < 45) return; lastTik = n; try { playCue('tap', { gain: 0.35 }); } catch {} };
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
      if (s !== lastStep) { lastStep = s; tik(); }
    }
    svg.addEventListener('pointerdown', e => {
      if (locked || e.button > 0) return;
      e.preventDefault();
      const p = point(e), handle = e.target.closest?.('.saat-tut')?.dataset.el;
      const am = dakikaAcisi(now), ah = saatAcisi(now);
      const el = handle || (fark(p.a, am) <= fark(p.a, ah) ? 'm' : 'h');
      drag = { el, last: am, id: e.pointerId };
      try { svg.setPointerCapture?.(e.pointerId); } catch {}
      svg.classList.add('tutuluyor', 'is-dragging', el === 'm' ? 'tut-m' : 'tut-h');
      lastStep = snap(now);
      move(p);
    });
    svg.addEventListener('pointermove', e => { if (drag && e.pointerId === drag.id) { e.preventDefault(); move(point(e)); } });
    const end = e => {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      drag = null;
      svg.classList.remove('tutuluyor', 'is-dragging', 'tut-m', 'tut-h');
      const from = now;
      now = snap(now);
      // settle on the step the shortest way round, with a magnetic spring
      const to = from + (((now - from) % 720) + 1080) % 720 - 360;
      oynat(svg, from, Math.abs(to - from) < 30 ? to : now, 420, null, { yay: true });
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
      oynat(svg, from, from + dk, 320, null, { yay: true });
      tik();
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

  /* ---------- The digital clock (Bölüm 2: the painted case and a live screen with no ghost segments) ---------- */
  // The case is assets/images/genel-kultur/dijital-saat/dijital-saat-kasa.webp (768 × 576); its empty screen was measured
  // at left 13.74 %, top 29.39 %, width 72.47 %, height 45.32 % (.ba-digital-screen-slot in dijital-saat-tema.css).
  // Only the lit segments are drawn: a dim "8" behind the digits would let a child mix up 1 and 8, or 4 and 8.
  const DIJITAL = 'assets/images/genel-kultur/dijital-saat/';
  const SEG = {
    a: [4, 0, 24, 5.4],
    b: [27, 4.5, 5.4, 21],
    c: [27, 29.5, 5.4, 21],
    d: [4, 50, 24, 5.4],
    e: [0, 29.5, 5.4, 21],
    f: [0, 4.5, 5.4, 21],
    g: [4, 25, 24, 5.4]
  };
  const LIT = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g' };
  // the four digits in the screen's 232 × 100 frame (the colon sits at x 116)
  const XS = [22, 66, 134, 178];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // imlec: the empty digit being typed gets a glowing underline; yeni: the digit just typed springs in;
  // vurgu: the pair a hint points at takes the colour of its hand (saat: the akrep's coral, dakika: the yelkovan's turquoise)
  function dijitalRakamlar(chars, { imlec = -1, yeni = -1, vurgu = '', dolgu = '' } = {}) {
    let out = '';
    chars.forEach((c, i) => {
      const cift = i < 2 ? 'saat' : 'dakika';
      out += '<g class="dj-rakam' + (vurgu === cift ? ' dj-' + cift : '') + '" transform="translate(' + XS[i] + ' 22)">' +
        '<g class="dj-hane' + (i === yeni ? ' dj-yeni' : '') + '">';
      for (const [name, [x, y, w, hh]] of Object.entries(SEG)) {
        if ((LIT[c] || '').includes(name)) {
          out += '<rect class="yan"' + (dolgu ? ' fill="' + dolgu + '"' : '') + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="2.7"/>';
        }
      }
      out += '</g>';
      if (i === imlec) out += '<rect class="dj-imlec" x="0" y="59" width="32" height="5" rx="2.5"/>';
      out += '</g>';
    });
    return out;
  }

  // text: 'HH:MM', '--:--' or four characters with blanks (' ') while a child types; vurgu: 'saat' | 'dakika';
  // imlec: the digit being typed (0-3); yeni: the digit just typed; etiket: the pills SAAT and DAKİKA under the clock
  function dijital(text, { vurgu = '', imlec = -1, etiket = false, kucuk = false, yeni = -1 } = {}) {
    const chars = String(text).replace(':', '').padEnd(4, ' ').slice(0, 4).split('');
    const tam = chars.every(c => c !== ' ') && /\d/.test(text);
    const ekran = '<svg class="ba-digital-screen-svg" viewBox="0 0 232 100" aria-hidden="true" focusable="false">' +
      (vurgu === 'saat' || vurgu === 'dakika'
        ? '<rect class="dj-vurgu dj-vurgu-' + vurgu + '" x="' + (vurgu === 'saat' ? 12 : 124) + '" y="10" width="96" height="80" rx="12"/>' : '') +
      '<g class="dj-rakamlar">' + dijitalRakamlar(chars, { imlec, yeni, vurgu }) + '</g>' +
      '<g class="dj-iki"><circle cx="116" cy="38" r="4.8"/><circle cx="116" cy="62" r="4.8"/></g>' +
      '</svg>';
    return '<span class="saat-dijital ba-dijital-saat' + (kucuk ? ' kucuk' : '') + '"' + (vurgu ? ' data-vurgu="' + vurgu + '"' : '') +
      (tam ? ' role="img" aria-label="' + chars.slice(0, 2).join('') + ':' + chars.slice(2).join('') + '"' : ' aria-hidden="true"') + '>' +
      '<span class="ba-digital-clock-wrap">' +
        '<img class="ba-digital-clock-shell" src="' + DIJITAL + 'dijital-saat-kasa.webp" alt="" aria-hidden="true" width="768" height="576" decoding="async" draggable="false">' +
        '<span class="ba-digital-screen-slot">' + ekran + '</span>' +
      '</span>' +
      (etiket
        ? '<span class="ba-digital-pills" aria-hidden="true">' +
            '<span class="ba-pill-saat' + (vurgu === 'saat' ? ' is-active' : '') + '">SAAT</span>' +
            '<span class="ba-pill-dakika' + (vurgu === 'dakika' ? ' is-active' : '') + '">DAKİKA</span>' +
          '</span>'
        : '') +
      '</span>';
  }

  // The wooden keypad's twelve keys (Bölüm 2: 1–9, the coral erase key, 0, the green tick that checks); the .saat-pad holds them
  function tusTakimi() {
    const UI = 'assets/images/genel-kultur/ui/';
    return [1, 2, 3, 4, 5, 6, 7, 8, 9, 'Sil', 0, 'Tamam'].map(n =>
      n === 'Sil' ? '<button type="button" data-k="Sil" class="erase sil" aria-label="Sil"><img src="' + UI + 'sil-tusu.svg" alt="" width="32" height="32" draggable="false"></button>'
        : n === 'Tamam' ? '<button type="button" data-k="Tamam" class="ok onay" aria-label="Kontrol et"><img src="' + UI + 'onay-tik.svg" alt="" width="32" height="32" draggable="false"></button>'
          : '<button type="button" data-k="' + n + '">' + n + '</button>').join('');
  }

  /* ---------- The 24-hour day panorama (Bölüm 2: assets/images/genel-kultur/dijital-saat/gun-dongusu-panorama.webp) ---------- */
  // night at the left edge, sunrise near a quarter, the noon sun in the middle, sunset near three quarters, night again.
  // pin: a glowing marker that a lesson moves along the day with seritKonum (transform only, so it runs at 60 fps).
  function serit({ pin = false, ince = false } = {}) {
    const vakitler = [['00:00', 'Gece'], ['06:00', 'Sabah'], ['12:00', 'Öğle'], ['18:00', 'Akşam'], ['24:00', 'Gece']];
    return '<div class="ba-day-strip-wrap' + (ince ? ' ince' : '') + '">' +
      '<div class="ba-day-strip-resim">' +
        '<img class="ba-day-strip-img" src="' + DIJITAL + 'gun-dongusu-panorama.webp" alt="24 saatlik gün döngüsü: 00:00 gece yarısı, 06:00 sabah, 12:00 öğle, 18:00 akşam, 24:00 gece" width="1400" height="600" decoding="async" draggable="false">' +
        (pin ? '<span class="ba-day-pin-ray" aria-hidden="true"><span class="ba-day-pin"></span></span>' : '') +
      '</div>' +
      '<div class="ba-day-strip-labels" aria-hidden="true">' + vakitler.map(([s, ad]) => '<span><b>' + s + '</b>' + ad + '</span>').join('') + '</div>' +
      '</div>';
  }
  // moves the pin of a strip to the time t (minutes from midnight)
  function seritKonum(wrap, t) {
    const ray = wrap?.querySelector?.('.ba-day-pin-ray');
    if (ray) ray.style.transform = 'translateX(' + r1(Math.min(1440, Math.max(0, t)) / 1440 * 100) + '%)';
  }

  /* ---------- The time-unit cards (Bölüm 2 icons: assets/images/genel-kultur/dijital-saat/zaman-birimleri/) ---------- */
  const BIRIM = { saat: 'saat', yarim: 'yarim-saat', ceyrek: 'ceyrek-saat', dakika: 'dakika', gun: 'gun' };
  function birimIkon(tur) {
    return '<img class="saat-birim-ikon" src="' + DIJITAL + 'zaman-birimleri/' + (BIRIM[tur] || 'saat') + '.svg" alt="" aria-hidden="true" width="48" height="48" decoding="async" draggable="false">';
  }

  function tablo() {
    const rows = [
      ['saat', '1 saat', '60 dakika'],
      ['yarim', 'Yarım saat', '30 dakika'],
      ['ceyrek', 'Çeyrek saat', '15 dakika'],
      ['dakika', '1 dakika', '60 saniye'],
      ['gun', '1 gün', '24 saat']
    ];
    return '<ul class="saat-tablo" aria-label="Zaman birimleri">' + rows.map(([tur, a, b]) =>
      '<li class="saat-birim-kart">' + birimIkon(tur) +
      '<span class="saat-birim-metin"><b>' + a + '</b><i aria-hidden="true">=</i><strong>' + b + '</strong></span></li>').join('') + '</ul>';
  }

  /* ---------- The time-jump ruler (Bölüm 2: zaman-cetveli-sablon.svg) ---------- */
  // adimlar: [{ saat: '08:45' }, { ek: '+15 dk', saat: '09:00', vurgu: true }, { ek: '+5 dk', saat: '09:05' }]
  // A wooden bar, dashed jumps (honey and turquoise in turn) that draw themselves from left to right (0.7 s each),
  // round points (start coral, the whole hour honey, end green) and the times in cream, honey and green pills.
  function zamanCetveli(adimlar = []) {
    if (!Array.isArray(adimlar) || !adimlar.length) return '';
    const n = adimlar.length;
    const W = n <= 2 ? 300 : n === 3 ? 400 : 100 + n * 95;
    const H = 144;
    const pad = 46;
    const xs = adimlar.map((_, i) => n === 1 ? W / 2 : r1(pad + i * ((W - 2 * pad) / (n - 1))));
    const aria = adimlar.map((a, i) => (i && a.ek ? a.ek + ', ' : '') + a.saat).join(' → ');
    const pre = yeniId();
    const FONT = 'font-family="Fredoka, Nunito, Trebuchet MS, sans-serif" font-weight="800"';

    let s = '<svg class="saat-cetvel-svg ba-cetvel" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(aria) + '" fill="none">';
    // the wooden bar
    s += '<rect x="' + r1(xs[0] - 40) + '" y="88" width="' + r1(xs[n - 1] - xs[0] + 80) + '" height="12" rx="6" fill="#E8D5B7" stroke="' + OUT + '" stroke-width="2.6"/>';

    // the jumps and their badges
    for (let i = 1; i < n; i++) {
      const x1 = xs[i - 1], x2 = xs[i], mid = r1((x1 + x2) / 2);
      const bal = i % 2 === 1;
      const renk = bal ? BAL : YELKOVAN;
      const d = 'M' + x1 + ' 88Q' + mid + ' 22 ' + x2 + ' 88';
      const mid2 = pre + '-m' + i;
      const gecikme = 'animation-delay:' + r1((i - 1) * 0.45) + 's';
      s += '<mask id="' + mid2 + '" maskUnits="userSpaceOnUse" x="0" y="0" width="' + W + '" height="' + H + '">' +
          '<path class="ba-yay-maske" d="' + d + '" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" pathLength="1" style="' + gecikme + '"/>' +
        '</mask>' +
        '<path class="ba-jump-arc" d="' + d + '" stroke="' + renk + '" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="8 6" mask="url(#' + mid2 + ')"/>';
      if (adimlar[i].ek) {
        const bw = Math.max(60, String(adimlar[i].ek).length * 9 + 14);
        s += '<g class="ba-yay-etiket" style="animation-delay:' + r1((i - 1) * 0.45 + 0.5) + 's">' +
          '<rect x="' + r1(mid - bw / 2) + '" y="24" width="' + bw + '" height="26" rx="13" fill="' + (bal ? '#FFF3D6' : '#E0F7F4') + '" stroke="' + OUT + '" stroke-width="2.4"/>' +
          '<text x="' + mid + '" y="41.5" text-anchor="middle" ' + FONT + ' font-size="13.5" fill="' + (bal ? '#B85D19' : '#176D6B') + '">' + esc(adimlar[i].ek) + '</text></g>';
      }
    }

    // the points and the times under them
    adimlar.forEach((a, i) => {
      const x = xs[i], ilk = i === 0 && n > 1, son = i === n - 1 && n > 1, vurgulu = !!a.vurgu;
      const nokta = vurgulu ? BAL : son ? '#52B788' : ilk ? AKREP : YELKOVAN;
      const hapBg = vurgulu ? '#FFF3D6' : son ? '#D8F3DC' : '#FFFDF7';
      const hapKenar = vurgulu ? '#D98A1A' : son ? '#2F9359' : OUT;
      const yazi = son && !vurgulu ? '#22573A' : OUT;
      s += '<circle cx="' + x + '" cy="94" r="' + (vurgulu ? 10.5 : 9) + '" fill="' + nokta + '" stroke="' + OUT + '" stroke-width="2.8"/>' +
        '<circle cx="' + r1(x - 2.6) + '" cy="91.4" r="2.2" fill="#FFFFFF" opacity="0.75"/>' +
        '<rect x="' + r1(x - 38) + '" y="109" width="76" height="28" rx="12" fill="' + hapBg + '" stroke="' + hapKenar + '" stroke-width="' + (vurgulu ? 2.6 : 2.4) + '"/>' +
        '<text x="' + x + '" y="128" text-anchor="middle" ' + FONT + ' font-size="15" fill="' + yazi + '">' + esc(a.saat) + '</text>';
    });
    return s + '</svg>';
  }

  /* ---------- Station icons ---------- */
  // A little picture of the station's typical time, for its round button on the map (an <img>, so no page fonts).
  // The analog island's stations have their painted badges (assets/images/genel-kultur/analog-saat/duraklar/).
  const DURAK_ROZET = {
    ibre: '01-saat-yuzu-ve-ibreler', tam: '02-tam-saat', bucuk: '03-bucuk', ceyrek: '04-ceyrek-geciyor', var: '05-ceyrek-var',
    bes: '06-beser-geciyor', besvar: '07-beser-var', dakika: '08-dakika-dakika', karisik: '09-karisik'
  };
  // and the digital island's (Bölüm 2: assets/images/genel-kultur/dijital-saat/duraklar/)
  const DIJITAL_ROZET = {
    dtanis: '01-dijital-saat', dkur: '02-dijitali-kur', ogleden: '03-ogleden-sonra', kacta: '04-saat-kacta',
    sure: '05-ne-kadar-surdu', dkarisik: '06-karisik'
  };
  function ikon(ornek, isDijital, durakId) {
    if (!isDijital && DURAK_ROZET[durakId]) return 'assets/images/genel-kultur/analog-saat/duraklar/' + DURAK_ROZET[durakId] + '.svg';
    if (isDijital && DIJITAL_ROZET[durakId]) return DIJITAL + 'duraklar/' + DIJITAL_ROZET[durakId] + '.svg';
    const t = V.zaman(ornek);
    let svg;
    if (isDijital) {
      const chars = String(ornek).replace(':', '').padEnd(4, ' ').slice(0, 4).split('');
      svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -64 280 256">' +
        '<circle cx="128" cy="64" r="136" fill="#FFF6D8"/>' +
        '<ellipse cx="128" cy="122" rx="100" ry="7" fill="' + OUT + '" opacity="0.16"/>' +
        '<rect x="38" y="104" width="32" height="15" rx="7.5" fill="#C48342" stroke="' + OUT + '" stroke-width="4.5"/>' +
        '<rect x="186" y="104" width="32" height="15" rx="7.5" fill="#C48342" stroke="' + OUT + '" stroke-width="4.5"/>' +
        '<rect x="100" y="2" width="56" height="15" rx="7" fill="#F4B942" stroke="' + OUT + '" stroke-width="4.5"/>' +
        '<rect x="8" y="13" width="240" height="96" rx="22" fill="#238F8B" stroke="' + OUT + '" stroke-width="5.5"/>' +
        '<rect x="16" y="21" width="224" height="80" rx="15" fill="#F4B942" stroke="' + OUT + '" stroke-width="3.5"/>' +
        '<rect x="20" y="25" width="216" height="72" rx="12" fill="#14262B" stroke="' + OUT + '" stroke-width="3.5"/>' +
        '<g transform="translate(44.5 25) scale(0.72)">' + dijitalRakamlar(chars, { dolgu: '#FFE082' }) +
          '<g fill="#FFB703"><circle cx="116" cy="38" r="4.8"/><circle cx="116" cy="62" r="4.8"/></g></g>' +
        '<path d="M30 20H184" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.35"/>' +
        '</svg>';
    } else {
      const ticks = Array.from({ length: 12 }, (_, i) => {
        const [x1, y1] = polar(i * 30, 82), [x2, y2] = polar(i * 30, i % 3 ? 72 : 64);
        return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + OUT + '" stroke-width="' + (i % 3 ? 5 : 8) + '" stroke-linecap="round"/>';
      }).join('');
      svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-112 -112 224 224">' +
        '<circle r="112" fill="#FFF6D8"/>' +
        '<circle r="102" fill="#289693" stroke="' + OUT + '" stroke-width="6"/>' +
        '<circle r="91" fill="#F4B942" stroke="' + OUT + '" stroke-width="3.5"/>' +
        '<circle r="85" fill="#FFFDF6" stroke="' + OUT + '" stroke-width="3"/>' +
        ticks +
        '<line x2="0" y2="-45" stroke="' + OUT + '" stroke-width="21" stroke-linecap="round" transform="rotate(' + r1(saatAcisi(t)) + ')"/>' +
        '<line x2="0" y2="-45" stroke="' + AKREP + '" stroke-width="14" stroke-linecap="round" transform="rotate(' + r1(saatAcisi(t)) + ')"/>' +
        '<line x2="0" y2="-69" stroke="' + OUT + '" stroke-width="16" stroke-linecap="round" transform="rotate(' + r1(dakikaAcisi(t)) + ')"/>' +
        '<line x2="0" y2="-69" stroke="' + YELKOVAN + '" stroke-width="10" stroke-linecap="round" transform="rotate(' + r1(dakikaAcisi(t)) + ')"/>' +
        '<circle r="12" fill="#F4B942" stroke="' + OUT + '" stroke-width="4"/><circle cx="-3" cy="-3" r="3.2" fill="#FFFFFF" opacity="0.88"/>' +
        '<path d="M-56 -44A72 72 0 0 1 22 -68" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.35"/></svg>';
    }
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  return { analog, sayiVurgula, ibreler, oynat, saniyeYurut, kule, kuleyeKoy, kurulabilir, dijital, tusTakimi, serit, seritKonum, birimIkon, tablo, zamanCetveli, ikon, AKREP, YELKOVAN };
})();
