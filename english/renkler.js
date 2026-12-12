// Renkler (English for Kids, Ada 2, station renkler): an etap of colours (renkler: ['red', 'blue', …] in kelimeler.js).
//   🦎 Bukalemun: the owner's forest, the chameleon on the big branch and a cluster of three cherries hanging from each of
//      five branch tips, one cluster per colour of the etap. Tapping a cluster (or its cherry button at the bottom of the forest):
//      the chameleon turns to it, opens its mouth, its tongue (drawn in code) shoots out and brings a cherry back (the cluster has
//      one less; an empty cluster grows again). It closes its mouth and its body slowly takes the cherry's colour (its eyes are
//      never painted: the body is painted through a mask, assets/images/english/renkler/bukalemun-maske.webp), the colour is said
//      and its English word floats up over its head. Once every colour of the etap has been eaten, the chameleon turns rainbow
//      and Next Stage ▶ floats over the cherry buttons (it ends the etap); the child may go on eating, and the chameleon takes
//      each cherry's colour again. ⏭ Atla (top right) goes on at once.
//   The forest has two pictures: orman (wide, 1248 × 832) for a wide screen and orman-dikey (tall, 832 × 1248) for a tall one;
//   turning the screen swaps them and keeps the game as it is (the colour, the cherries eaten, Next Stage).
// englishRenkler.oyna(c): c = { stage, renkler, baslik, sonuc(renk), bitti() }. Returns a stop function.
// englishRenkler.rozet(renkler): the etap's round picture, a cluster of its first three colours (an SVG string).
const englishRenkler = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/renkler/' + name + '.webp?v=1';
  // the colours: what the body is painted with (multiplied over its grey shading) and the cherries' fill and edge
  const RENK = {
    red: { boya: '#e8433a', kiraz: '#e03131', kenar: '#a51d1d' },
    blue: { boya: '#3d8cf0', kiraz: '#228be6', kenar: '#1559a6' },
    yellow: { boya: '#ffd83a', kiraz: '#ffd43b', kenar: '#c99a06' },
    green: { boya: '#4cc552', kiraz: '#40c057', kenar: '#237a33' },
    orange: { boya: '#ff9a2e', kiraz: '#fd7e14', kenar: '#b55309' },
    purple: { boya: '#9b5de5', kiraz: '#8e44d6', kenar: '#5b2496' },
    pink: { boya: '#ff8cc6', kiraz: '#f783ac', kenar: '#c2477a' },
    brown: { boya: '#a0703f', kiraz: '#8b5a2b', kenar: '#5a3815' },
    black: { boya: '#464646', kiraz: '#2b2b2b', kenar: '#000000' },
    white: { boya: '#ffffff', kiraz: '#ffffff', kenar: '#9aa5b1' }
  };
  const KREM = '#f1e8d4'; // the chameleon as drawn
  // the two forests, in their pictures' pixels: the branch tips the clusters hang from (the same order in both, so a cluster
  // keeps its place when the screen turns), the chameleon (its width and the point of the big branch it stands on) and the
  // part that must stay above the buttons (the clusters and the chameleon)
  const SAHNELER = {
    yatay: { resim: 'orman', W: 1248, H: 832, dallar: [[285, 120], [975, 106], [270, 574], [990, 358], [1000, 592]],
      bk: { w: 240, x: 630, y: 386 }, gorunur: { x0: 215, x1: 1045, y0: 60, y1: 700 } },
    dikey: { resim: 'orman-dikey', W: 832, H: 1248, dallar: [[195, 305], [650, 292], [180, 727], [690, 540], [690, 760]],
      bk: { w: 225, x: 380, y: 553 }, gorunur: { x0: 140, x1: 750, y0: 230, y1: 890 } }
  };
  // the three cherries of a cluster, from its hanging point: the middle one hangs lowest
  const KIRAZLAR = [[-25, 82], [26, 82], [0, 97]];
  const KR = 22;
  // the chameleon's picture: its feet and its mouth, as fractions of its box (735 × 435)
  const BKO = { oran: 435 / 735, px: 0.47, py: 0.947, agiz: { x: 0.83, y: 0.54 } };
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const say = word => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // a timed movement drawn frame by frame (CSS animations are cut short when the device asks for less motion)
  const tween = (ms, draw, alive) => new Promise(resolve => {
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / ms);
      draw(k);
      if (k < 1 && alive()) requestAnimationFrame(step); else resolve();
    };
    requestAnimationFrame(step);
  });
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const css = c => 'rgb(' + c.map(v => Math.round(v)).join(',') + ')';
  const smooth = q => q * q * (3 - 2 * q);
  const easeOutBack = q => 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2);

  // one cherry: a shiny ball with a glint, its edge a darker shade
  const kiraz = (x, y, r, renk) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + renk.kiraz + '" stroke="' + renk.kenar + '" stroke-width="3"/>' +
    '<ellipse cx="' + (x - r * 0.36) + '" cy="' + (y - r * 0.38) + '" rx="' + (r * 0.28) + '" ry="' + (r * 0.17) + '" fill="#fff" opacity=".75" transform="rotate(-35 ' + (x - r * 0.36) + ' ' + (y - r * 0.38) + ')"/>';
  const sap = (x, y) => '<path d="M0 0 C ' + (x * 0.15) + ' ' + (y * 0.3) + ', ' + (x * 0.8) + ' ' + (y * 0.55) + ', ' + x + ' ' + (y - KR + 2) + '"/>';
  const yaprak = '<path class="rk-yaprak" d="M2 4 C 14 -8, 32 -6, 40 4 C 30 14, 12 14, 2 4 Z"/><path class="rk-yaprak-damar" d="M4 4 L 36 4"/>';
  // a cherry button: a big round fruit without a stalk, a thick dark brown edge and a little leaf on top
  const meyve = renk => '<svg viewBox="-34 -38 68 72" aria-hidden="true">' +
    '<circle cx="0" cy="2" r="28" fill="' + renk.kiraz + '" stroke="#4a2810" stroke-width="5"/>' +
    '<ellipse cx="-10" cy="-8" rx="8" ry="5" fill="#fff" opacity=".7" transform="rotate(-35 -10 -8)"/>' +
    '<path d="M1 -25 C 6 -36, 20 -38, 26 -31 C 19 -22, 8 -21, 1 -25 Z" fill="#5cb85c" stroke="#4a2810" stroke-width="3" stroke-linejoin="round"/></svg>';

  function rozet(renkler) {
    const r = renkler.slice(0, 3).map(n => RENK[n]);
    return '<svg class="rk-rozet" viewBox="-60 -14 120 136" aria-hidden="true"><g class="rk-saplar">' + KIRAZLAR.map(([x, y]) => sap(x, y)).join('') + '</g>' +
      yaprak + KIRAZLAR.map(([x, y], i) => kiraz(x, y, KR, r[i] || r[0])).join('') + '</svg>';
  }

  function oyna(c) {
    const live = { on: true };
    const alive = () => live.on;
    const renkler = c.renkler;
    const kare = (bg, mask, cls) => '<div class="rk-kare ' + cls + '"><img src="' + RESIM(bg) + '" alt="' + (cls === 'kapali' ? 'Bukalemun' : '') + '" draggable="false">' +
      '<i class="rk-boya" style="-webkit-mask-image:url(' + RESIM(mask) + ');mask-image:url(' + RESIM(mask) + ')"></i>' +
      '<i class="rk-gokkusagi" style="-webkit-mask-image:url(' + RESIM(mask) + ');mask-image:url(' + RESIM(mask) + ')"></i></div>';
    c.stage.innerHTML = '<div class="rk"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">🍒 Bir kiraza dokun, bukalemun yesin!</p></div>' +
      '<div class="rk-alan"><div class="rk-yansimalar" aria-hidden="true">' + '<i></i>'.repeat(8) + '</div><div class="rk-resim">' +
      '<svg class="rk-dallar"></svg>' +
      '<div class="rk-bk">' + kare('bukalemun', 'bukalemun-maske', 'kapali') + kare('bukalemun-acik', 'bukalemun-acik-maske', 'acik') + '</div>' +
      '<svg class="rk-dil" aria-hidden="true"><path class="rk-dil-kenar"/><circle class="rk-dil-kenar-uc" r="0"/>' +
      '<path class="rk-dil-ic"/><circle class="rk-dil-uc" r="0"/><g class="rk-lokma"></g></svg></div>' +
      '<button type="button" class="rk-atla" aria-label="Atla">Atla »</button>' +
      '<div class="rk-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button>' +
      '<div class="rk-dugmeler">' + renkler.map(n => '<button type="button" class="rk-dugme" data-renk="' + n + '" aria-label="' + esc(n) + '">' + meyve(RENK[n]) + '</button>').join('') +
      '</div></div></div></div>';
    const root = c.stage.querySelector('.rk'), alan = root.querySelector('.rk-alan'), resim = root.querySelector('.rk-resim');
    const dallar = root.querySelector('.rk-dallar'), bk = root.querySelector('.rk-bk'), dil = root.querySelector('.rk-dil');
    const [edge, inner] = dil.querySelectorAll('path'), [edgeTip, tip] = dil.querySelectorAll('circle'), lokma = dil.querySelector('.rk-lokma');
    const yansimalar = [...root.querySelectorAll('.rk-yansimalar i')];
    const alt = root.querySelector('.rk-alt'), ileri = root.querySelector('.rk-ileri');
    const buttons = new Map([...root.querySelectorAll('.rk-dugme')].map(b => [b.dataset.renk, b]));
    const boyalar = [...bk.querySelectorAll('.rk-boya')], gokkusaklari = [...bk.querySelectorAll('.rk-gokkusagi')];

    // the clusters: one per colour, on the branch tips in a new order (kept when the forest changes)
    const yerler = shuffled([0, 1, 2, 3, 4]);
    const salkimlar = renkler.map((n, i) => ({ n, yer: yerler[i % 5], var: [true, true, true], aci: 0, f: 0.7 + Math.random() * 0.5, p: Math.random() * 6, buyuyor: false }));

    // the forest now (S), the chameleon's box in it (BK) and the scale of the picture on the screen
    let S = null, BK = null, olcek = 1, busy = false, bekleyen = false;
    function sahneKur(ad) {
      S = SAHNELER[ad];
      const w = S.bk.w, h = w * BKO.oran;
      BK = { w, h, ayak: { x: S.bk.x, y: S.bk.y }, x: S.bk.x - BKO.px * w, y: S.bk.y - BKO.py * h };
      resim.style.backgroundImage = 'url(' + RESIM(S.resim) + ')';
      for (const y of yansimalar) y.style.backgroundImage = resim.style.backgroundImage;
      const vb = '0 0 ' + S.W + ' ' + S.H;
      dallar.setAttribute('viewBox', vb); dil.setAttribute('viewBox', vb);
      const pct = (v, of) => (v / of * 100).toFixed(3) + '%';
      Object.assign(bk.style, { left: pct(BK.x, S.W), top: pct(BK.y, S.H), width: pct(BK.w, S.W), height: pct(BK.h, S.H), transformOrigin: (BKO.px * 100) + '% ' + (BKO.py * 100) + '%' });
      dallar.innerHTML = '';
      for (const s of salkimlar) {
        [s.hx, s.hy] = S.dallar[s.yer];
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'rk-salkim');
        g.setAttribute('transform', 'translate(' + s.hx + ' ' + s.hy + ')');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', s.n);
        g.innerHTML = '<g class="rk-sallan"><g class="rk-saplar">' + KIRAZLAR.map(([x, y]) => sap(x, y)).join('') + '</g>' + yaprak +
          KIRAZLAR.map(([x, y]) => '<g class="rk-kiraz">' + kiraz(x, y, KR, RENK[s.n]) + '</g>').join('') +
          '<circle class="rk-dokun" cx="0" cy="62" r="66"/></g>';
        dallar.append(g);
        s.sallan = g.querySelector('.rk-sallan');
        s.kirazlar = [...g.querySelectorAll('.rk-kiraz')];
        s.saplar = [...g.querySelectorAll('.rk-saplar path')];
        s.var.forEach((on, i) => { if (!on) { s.kirazlar[i].style.display = 'none'; s.saplar[i].style.display = 'none'; } });
        g.addEventListener('click', () => ye(s));
      }
      durus();
    }
    // a wide screen gets the wide forest, a tall one the tall forest. The picture is shown whole, never cut or zoomed (its trees
    // at both sides stay in sight), with the clusters and the chameleon above the buttons. What it leaves free is filled with the
    // picture itself, mirrored at its edges (the sky goes on above, the water below), so the forest fills the whole box.
    function yerlestir() {
      if (!resim.isConnected) return;
      const w = alan.clientWidth, h = alan.clientHeight;
      if (!w || !h) return;
      const ad = w / h < 0.9 ? 'dikey' : 'yatay';
      if (!S || SAHNELER[ad] !== S) {
        if (busy) { bekleyen = true; } else sahneKur(ad);
      }
      const G = S.gorunur, R = alt.offsetHeight + 6, room = Math.max(120, h - R);
      const s = Math.min(w / S.W, h / S.H, room / (G.y1 - G.y0));
      const cw = S.W * s, ch = S.H * s;
      const left = (w - cw) / 2;
      const top = Math.max(-G.y0 * s, Math.min((h - ch) / 2, room - G.y1 * s));
      olcek = s;
      Object.assign(resim.style, { width: cw + 'px', height: ch + 'px', left: left + 'px', top: top + 'px' });
      // the eight mirrored copies around the picture (only those that show are drawn)
      let k = 0;
      for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) {
        if (!dx && !dy) continue;
        const el = yansimalar[k++], x = left + dx * cw, y = top + dy * ch;
        const shows = x < w && x + cw > 0 && y < h && y + ch > 0;
        el.hidden = !shows;
        if (shows) Object.assign(el.style, { left: x + 'px', top: y + 'px', width: cw + 'px', height: ch + 'px', transform: 'scale(' + (dx ? -1 : 1) + ',' + (dy ? -1 : 1) + ')' });
      }
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);

    for (const [n, b] of buttons) b.onclick = () => {
      b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.22)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      const s = salkimlar.find(x => x.n === n);
      if (s) ye(s);
    };
    // the clusters sway gently on their branches
    const stopSway = ingilizceOyunlari.parca.frames((dt, t) => {
      for (const s of salkimlar) { s.aci = Math.sin(t * s.f + s.p) * 3.5; s.sallan?.setAttribute('transform', 'rotate(' + s.aci.toFixed(2) + ')'); }
    }, () => live.on && resim.isConnected);
    // a cherry's centre in the forest's pixels (the cluster's sway included)
    const kirazYeri = (s, i) => {
      const [x, y] = KIRAZLAR[i], a = s.aci * Math.PI / 180;
      return { x: s.hx + x * Math.cos(a) - y * Math.sin(a), y: s.hy + x * Math.sin(a) + y * Math.cos(a) };
    };

    // the chameleon: where it looks (yon 1 right, -1 left; scaleX turns through 0 when it turns round); it stands level
    let yon = 1, olc = 1, aci = 0;
    function durus() { bk.style.transform = 'rotate(' + aci.toFixed(2) + 'deg) scaleX(' + olc.toFixed(3) + ')'; }
    const agiz = () => {
      const lx = ((yon > 0 ? BKO.agiz.x : 1 - BKO.agiz.x) - BKO.px) * BK.w, ly = (BKO.agiz.y - BKO.py) * BK.h;
      const a = aci * Math.PI / 180;
      return { x: BK.ayak.x + lx * Math.cos(a) - ly * Math.sin(a), y: BK.ayak.y + lx * Math.sin(a) + ly * Math.cos(a) };
    };
    async function don(hedef) {
      const yeni = hedef.x < BK.ayak.x ? -1 : 1;
      // it stays level on the branch: it only turns round, it never tilts (aci stays 0)
      const hedefAci = 0;
      const a0 = aci, o0 = olc, cevir = yeni !== yon;
      await tween(cevir ? 300 : 200, q => {
        const e = smooth(q);
        aci = a0 + (hedefAci - a0) * e;
        olc = cevir ? (q < 0.5 ? o0 * (1 - 2 * q) : yeni * (2 * q - 1)) : o0;
        if (cevir && q >= 0.5) yon = yeni;
        durus();
      }, alive);
      yon = yeni; olc = yeni; aci = hedefAci; durus();
    }
    const ac = on => bk.classList.toggle('agiz', on);

    // the tongue from the mouth to k of the way to the point, bent sideways by bend (a soft, springy tongue)
    const tongue = (to, k, bend = 0) => {
      const m = agiz();
      const x = m.x + (to.x - m.x) * k, y = m.y + (to.y - m.y) * k;
      const len = Math.hypot(x - m.x, y - m.y) || 1, nx = -(y - m.y) / len, ny = (x - m.x) / len;
      const cx = (m.x + x) / 2 + nx * bend, cy = (m.y + y) / 2 + ny * bend;
      const f = v => v.toFixed(1);
      const d = k <= 0.01 ? '' : 'M' + f(m.x) + ' ' + f(m.y) + 'Q' + f(cx) + ' ' + f(cy) + ' ' + f(x) + ' ' + f(y);
      edge.setAttribute('d', d); inner.setAttribute('d', d);
      for (const [el, r] of [[edgeTip, 11], [tip, 7.5]]) { el.setAttribute('cx', f(x)); el.setAttribute('cy', f(y)); el.setAttribute('r', k <= 0.01 ? 0 : r); }
      return { x, y };
    };

    // the body's colour: from what it is now to the new one, slowly; the rainbow fades in or out at the same time (under the
    // rainbow the body turns white, so the rainbow's own colours show)
    let simdi = rgb(KREM), gok = 0, boyaSira = 0;
    const boyaYaz = () => { for (const l of boyalar) l.style.backgroundColor = css(simdi); for (const l of gokkusaklari) l.style.opacity = gok.toFixed(3); };
    boyaYaz();
    function boya(hex, gokHedef = 0, ms = 1400) {
      const id = ++boyaSira, from = simdi, to = rgb(hex || '#ffffff'), g0 = gok;
      return tween(ms, q => {
        if (id !== boyaSira) return;
        const e = smooth(q);
        simdi = from.map((v, i) => v + (to[i] - v) * e);
        gok = g0 + (gokHedef - g0) * e;
        boyaYaz();
      }, () => live.on && id === boyaSira);
    }
    // the rainbow's colours slide slowly along the body while it shows
    const stopRainbow = ingilizceOyunlari.parca.frames((dt, t) => {
      if (gok <= 0) return;
      for (const l of gokkusaklari) l.style.backgroundPosition = ((t * 9) % 100).toFixed(1) + '% 50%';
    }, () => live.on && resim.isConnected);

    // the colour's English word over the chameleon's head, in its colour: it pops up softly, floats up and fades
    function soz(n) {
      const w = document.createElement('b');
      w.className = 'rk-soz' + (n === 'white' ? ' beyaz' : '');
      w.lang = 'en';
      w.textContent = n;
      w.style.setProperty('--c', RENK[n].kiraz);
      w.style.left = (BK.ayak.x / S.W * 100) + '%';
      w.style.top = ((BK.y - 6) / S.H * 100) + '%';
      resim.append(w);
      w.animate([
        { transform: 'translate(-50%, -50%) scale(.3)', opacity: 0 },
        { transform: 'translate(-50%, -50%) scale(1.12)', opacity: 1, offset: 0.16 },
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.28 },
        { transform: 'translate(-50%, calc(-50% - 22px)) scale(1)', opacity: 1, offset: 0.72 },
        { transform: 'translate(-50%, calc(-50% - 44px)) scale(1)', opacity: 0 }
      ], { duration: 2200, easing: 'ease-out', fill: 'forwards' }).finished.then(() => w.remove(), () => w.remove());
    }
    // an empty cluster grows its three cherries again
    async function buyut(s) {
      s.buyuyor = true;
      await wait(1500);
      if (!live.on) return;
      s.var = [true, true, true];
      const grow = () => { s.kirazlar.forEach(k => { k.style.display = ''; }); s.saplar.forEach(p => { p.style.display = ''; }); };
      grow();
      await tween(500, q => { grow(); const e = Math.max(0, easeOutBack(q)).toFixed(3); for (const k of s.kirazlar) k.style.transform = 'scale(' + e + ')'; }, alive);
      for (const k of s.kirazlar) k.style.transform = '';
      s.buyuyor = false;
    }
    // the forest waits for the chameleon to finish before it changes
    const birak = () => { busy = false; if (bekleyen) { bekleyen = false; yerlestir(); } };

    const yenen = new Set();
    let gokkusagiOldu = false;
    async function ye(s) {
      if (busy || !live.on) return;
      const i = [2, 0, 1].find(j => s.var[j]);
      if (i === undefined) { playCue('retry', { gain: 0.35 }); return; }
      busy = true;
      playCue('tap', { gain: 0.4 });
      await don(kirazYeri(s, i));
      if (!live.on) return;
      ac(true);
      // out: springy, bending to one side and straightening as it reaches the cherry
      const side = Math.random() < 0.5 ? -1 : 1;
      await tween(280, q => tongue(kirazYeri(s, i), Math.min(1.06, easeOutBack(q)), side * 30 * Math.sin(q * Math.PI) * (1 - q * 0.4)), alive);
      if (!live.on) return;
      // the cherry leaves the cluster and rides back on the tongue's tip
      const at = kirazYeri(s, i);
      s.var[i] = false;
      s.kirazlar[i].style.display = 'none';
      s.saplar[i].style.display = 'none';
      lokma.innerHTML = kiraz(0, 0, KR, RENK[s.n]);
      const ride = p => lokma.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ')');
      ride(tongue(at, 1, 0));
      playCue('pop', { gain: 0.6 });
      await wait(90);
      await tween(320, q => {
        ride(tongue(at, 1 - q * q, -side * 18 * Math.sin(q * Math.PI)));
        lokma.setAttribute('opacity', q > 0.85 ? ((1 - q) / 0.15).toFixed(2) : '1');
      }, alive);
      tongue(at, 0);
      lokma.innerHTML = '';
      ac(false);
      if (!live.on) return;
      // a gulp, then the colour comes slowly; the word is said and floats up
      tween(260, q => { const k = 1 + Math.sin(q * Math.PI) * 0.07; bk.style.transform = 'rotate(' + aci.toFixed(2) + 'deg) scale(' + (olc * k).toFixed(3) + ',' + (1 / k).toFixed(3) + ')'; }, alive).then(durus);
      yenen.add(s.n);
      c.sonuc?.(s.n);
      if (!s.var.some(Boolean)) buyut(s);
      const renk = boya(RENK[s.n].boya, 0);
      soz(s.n);
      sus();
      say(s.n);
      await wait(380);
      birak();
      // every colour eaten once: the chameleon turns rainbow and Next Stage comes
      if (!gokkusagiOldu && renkler.every(n => yenen.has(n))) {
        gokkusagiOldu = true;
        const id = boyaSira;
        await renk;
        await wait(450);
        if (!live.on || id !== boyaSira) { gokkusagiOldu = false; return; }
        playCue('island', { gain: 0.7 });
        boya(null, 1, 1300);
        const r = resim.getBoundingClientRect(), a = alan.getBoundingClientRect();
        const px = r.left - a.left + BK.ayak.x * olcek, py = r.top - a.top + (BK.y + BK.h * 0.4) * olcek;
        ingilizceOyunlari.parca.pieces(alan, px, py, { colours: ['#e03131', '#fd7e14', '#ffd43b', '#40c057', '#228be6', '#8e44d6', '#f783ac'], symbols: ['✦', '★', '✦', '•'], count: 22, spread: 150, fall: 10 });
        ileri.hidden = false;
        yerlestir();
        ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' })
          .finished.then(() => { if (live.on) ileri.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'translateY(0)' }], { duration: 1600, iterations: Infinity, easing: 'ease-in-out' }); }, () => {});
      }
    }
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    // ⏭ Atla: on to the next step without eating every colour
    root.querySelector('.rk-atla').onclick = () => { playCue('tap'); stop(); c.bitti(); };

    function stop() { live.on = false; sus(); ro.disconnect(); stopSway?.(); stopRainbow?.(); }
    yerlestir();
    return stop;
  }

  return { oyna, rozet, RENK };
})();
