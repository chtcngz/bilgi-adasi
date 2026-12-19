// Bukalemunu Sakla! (Hide the Chameleon): the second step of a colour etap (renkler: […] in kelimeler.js), after the cherries
// (app/english/renkler.js). The owner's meadow (assets/images/english/renkler/patika.webp, 832 × 1248): a winding path from the
// START stone up to the FINISH sign, and five flowering bushes (drawn in code) beside it like a staircase, one per colour of the
// etap, in a new order every game. A bird glides in the sky looking for the chameleon.
//   - The etap's colours come in a new order. The colour is written in its own colour in the middle of the sky over the FINISH
//     sign, then fades, and is said (🔊 at the bottom says it again). Only the first time, a Turkish line over the chameleon on
//     the START stone tells what to do, on a green leaf.
//   - The right bush: the chameleon jumps into it, between its back and its front leaves; its body slowly takes the bush's colour
//     (through the mask of renkler.js: its eyes and outline are never painted) and only the top of its head and its big eyes
//     look out. Its colour's word pops up over its head ("Red!"); the bird looks around and glides away. It peeks out, hops softly
//     onto the path, turns cream again and the next colour comes. The bushes are laid out anew every game and keep their places.
//     The sky's word fades in, stays (dimmed) until the right bush is found, then fades out.
//   - A wrong bush shakes and its own colour is said (a hint); the chameleon does not move.
//   - After the fifth colour the chameleon jumps to the FINISH sign, turns rainbow and Next Stage ▶ comes.
// englishSakla.oyna(c): c = { stage, renkler, baslik, sonuc(renk, right), bitti() }. Returns a stop function.
const englishSakla = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/renkler/' + name + '.webp?v=1';
  // the two meadows, in their pictures' pixels: dikey (tall, 832 × 1248) for a tall screen, yatay (wide, 1376 × 768) for a wide
  // one (a tablet or a phone held sideways). In each: the START stone and the FINISH sign (where the chameleon's feet go, and its
  // width there), the tree tops over the sign (the colour's word goes in the middle of the sky above them), the bushes (the
  // middle of their foot and their size, bottom to top, right and left by turns; the same order in both, so a bush keeps its
  // colour when the screen turns), the point of the path beside each bush (the chameleon waits there for the next colour), the
  // part that must stay above the buttons, where the bird looks about, and f: how big things are drawn (the wide picture is
  // drawn smaller)
  const SAHNELER = {
    dikey: { resim: 'patika', W: 832, H: 1248, f: 1,
      START: { x: 415, y: 1046, w: 190 }, FINISH: { x: 416, y: 404, w: 160 }, GOK: { x: 416, alt: 72 },
      CALILAR: [{ x: 655, y: 905, s: 1.3 }, { x: 150, y: 780, s: 1.22 }, { x: 690, y: 655, s: 1.14 }, { x: 165, y: 565, s: 1.06 }, { x: 625, y: 478, s: 0.98 }],
      PATIKA: [{ x: 370, y: 905 }, { x: 410, y: 780 }, { x: 470, y: 655 }, { x: 350, y: 565 }, { x: 425, y: 478 }],
      GORUNUR: { y0: 10, y1: 1110 }, kus: { x: 640, y: 64 } },
    yatay: { resim: 'patika-yatay', W: 1376, H: 768, f: 0.62,
      START: { x: 688, y: 652, w: 118 }, FINISH: { x: 690, y: 254, w: 100 }, GOK: { x: 688, alt: 42 },
      CALILAR: [{ x: 1000, y: 625, s: 0.85 }, { x: 360, y: 565, s: 0.8 }, { x: 1080, y: 465, s: 0.74 }, { x: 330, y: 405, s: 0.68 }, { x: 960, y: 348, s: 0.62 }],
      PATIKA: [{ x: 728, y: 598 }, { x: 662, y: 555 }, { x: 724, y: 465 }, { x: 652, y: 402 }, { x: 655, y: 346 }],
      GORUNUR: { y0: 10, y1: 700 }, kus: { x: 1010, y: 46 } }
  };
  // the chameleon's picture (renkler.js): its feet, its eye and its head, as fractions of its box (735 × 435)
  const BKO = { oran: 435 / 735, px: 0.47, py: 0.947, bas: 0.56 };
  const KREM = '#f1e8d4';
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const say = word => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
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
  const hex = c => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, k) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * k));
  const css = c => 'rgb(' + c.map(v => Math.round(v)).join(',') + ')';
  const smooth = q => q * q * (3 - 2 * q);
  const easeOutBack = q => 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2);

  // a bush's colours: its body, a lighter front, a darker back, its outline and its flowers
  function renkleri(n) {
    const r = englishRenkler.RENK[n];
    if (n === 'white') return { on: '#ffffff', govde: '#eef1f4', arka: '#d9dee4', cizgi: '#7d8894', cicek: '#ffc9de', orta: '#ffd43b' };
    if (n === 'black') return { on: '#3c3c3c', govde: '#2e2e2e', arka: '#1f1f1f', cizgi: '#000000', cicek: '#9a9a9a', orta: '#ffd43b' };
    if (n === 'yellow') return { on: '#ffe066', govde: '#fcc419', arka: '#e8a90c', cizgi: '#8a5a00', cicek: '#ff922b', orta: '#e8590c' };
    return { on: mix(r.kiraz, '#ffffff', 0.18), govde: r.kiraz, arka: mix(r.kiraz, '#000000', 0.18), cizgi: mix(r.kenar, '#000000', 0.35),
      cicek: n === 'pink' ? '#ffffff' : mix(r.kiraz, '#ffffff', 0.55), orta: '#ffd43b' };
  }
  // a little flower: five round petals around a yellow middle
  const cicek = (x, y, r, k) => [0, 1, 2, 3, 4].map(i => {
    const a = i / 5 * Math.PI * 2 - Math.PI / 2;
    return '<circle cx="' + (x + Math.cos(a) * r * 0.62).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * 0.62).toFixed(1) + '" r="' + (r * 0.5).toFixed(1) + '" fill="' + k.cicek + '" stroke="' + k.cizgi + '" stroke-width="1.6"/>';
  }).join('') + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.36).toFixed(1) + '" fill="' + k.orta + '" stroke="' + k.cizgi + '" stroke-width="1.4"/>';
  // a puffy round heap: the circles drawn twice (first a thick outline under all of them, then their fill), so their edge is one line
  const kabarik = (list, fill, line) => list.map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 4) + '" fill="' + line + '"/>').join('') +
    list.map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/>').join('');
  // a bush, around the middle of its foot (0, 0), about 200 wide: its back (a high dome) and its front (a row of lower puffs
  // the chameleon hides behind); the front's top is at about y -62
  const ARKA = [[-64, -36, 40], [-30, -66, 44], [18, -72, 46], [60, -44, 40], [-4, -40, 50]];
  const ON = [[-74, -18, 30], [-40, -26, 34], [-2, -28, 36], [36, -26, 34], [72, -18, 30]];
  const caliArka = n => { const k = renkleri(n); return '<ellipse cx="0" cy="8" rx="98" ry="14" fill="#2b6a1f" opacity=".35"/>' + kabarik(ARKA, k.arka, k.cizgi) +
    cicek(-36, -76, 9, k) + cicek(16, -92, 9, k) + cicek(56, -58, 8, k) + cicek(-66, -46, 8, k); };
  const caliOn = n => { const k = renkleri(n); return kabarik(ON, k.on, k.cizgi) + '<rect x="-96" y="-4" width="192" height="16" fill="' + k.on + '"/>' +
    '<path d="M-100 4 L100 4" stroke="' + k.cizgi + '" stroke-width="0"/>' + cicek(-56, -24, 10, k) + cicek(-8, -36, 11, k) + cicek(40, -22, 10, k) + cicek(76, -8, 8, k) + cicek(-82, -6, 8, k); };

  // the bird: a round little sparrow (cream and grey, so it is no colour of the game), its wing flapping
  const KUS = '<g class="sk-kus-govde"><path d="M-46 4 L-74 -10 L-70 10 L-74 24 Z" fill="#a39486" stroke="#4a3a2c" stroke-width="3" stroke-linejoin="round"/>' +
    '<ellipse cx="0" cy="6" rx="46" ry="38" fill="#cdbfae" stroke="#4a3a2c" stroke-width="3.5"/>' +
    '<ellipse cx="8" cy="18" rx="30" ry="22" fill="#fbf3e4"/>' +
    '<circle cx="30" cy="-18" r="27" fill="#cdbfae" stroke="#4a3a2c" stroke-width="3.5"/>' +
    '<circle cx="40" cy="-23" r="6.5" fill="#2b1d12"/><circle cx="42" cy="-25" r="2.2" fill="#fff"/>' +
    '<circle cx="34" cy="-9" r="5" fill="#ffa8a8" opacity=".7"/>' +
    '<path d="M54 -18 L70 -12 L54 -6 Z" fill="#ffa94d" stroke="#4a3a2c" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path class="sk-kanat" d="M-12 -4 C -30 -40, -64 -46, -70 -30 C -60 -10, -34 6, -12 8 Z" fill="#a39486" stroke="#4a3a2c" stroke-width="3" stroke-linejoin="round"/></g>';

  function oyna(c) {
    const live = { on: true };
    const alive = () => live.on;
    const renkler = c.renkler;
    let S = SAHNELER.dikey;
    const kare = (bg, mask, cls) => '<div class="rk-kare ' + cls + '"><img src="' + RESIM(bg) + '" alt="' + (cls === 'kapali' ? 'Bukalemun' : '') + '" draggable="false">' +
      '<i class="rk-boya" style="-webkit-mask-image:url(' + RESIM(mask) + ');mask-image:url(' + RESIM(mask) + ')"></i>' +
      '<i class="rk-gokkusagi" style="-webkit-mask-image:url(' + RESIM(mask) + ');mask-image:url(' + RESIM(mask) + ')"></i></div>';
    c.stage.innerHTML = '<div class="rk sk"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">🦎 Rengi dinle, o renkteki çalıya dokun.</p></div>' +
      '<div class="rk-alan"><div class="rk-yansimalar" aria-hidden="true">' + '<i></i>'.repeat(8) + '</div>' +
      '<div class="rk-resim sk-resim" style="background-image:url(' + RESIM('patika') + ')">' +
      '<svg class="sk-arka" viewBox="0 0 ' + S.W + ' ' + S.H + '" aria-hidden="true"></svg>' +
      '<div class="sk-bk"><div class="sk-bk-ic">' + kare('bukalemun', 'bukalemun-maske', 'kapali') + kare('bukalemun-acik', 'bukalemun-acik-maske', 'acik') + '</div></div>' +
      '<svg class="sk-on" viewBox="0 0 ' + S.W + ' ' + S.H + '"></svg>' +
      '<svg class="sk-kus" viewBox="0 0 ' + S.W + ' ' + S.H + '" aria-hidden="true"><g class="sk-kus-yer">' + KUS + '</g></svg></div>' +
      '<div class="rk-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button>' +
      '<button type="button" class="sk-dinle" aria-label="Rengi yeniden dinle"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 18 H16 L27 9 V39 L16 30 H8 Z" fill="#5f6b73" stroke="#3b444a" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M32 17 C 36 21, 36 27, 32 31 M36 12 C 43 19, 43 29, 36 36" fill="none" stroke="#3b444a" stroke-width="3.5" stroke-linecap="round"/></svg></button></div></div></div>';
    const root = c.stage.querySelector('.sk'), alan = root.querySelector('.rk-alan'), resim = root.querySelector('.rk-resim');
    const arka = root.querySelector('.sk-arka'), on = root.querySelector('.sk-on'), bk = root.querySelector('.sk-bk'), ic = root.querySelector('.sk-bk-ic');
    const kusYer = root.querySelector('.sk-kus-yer'), kanat = root.querySelector('.sk-kanat');
    const yansimalar = [...root.querySelectorAll('.rk-yansimalar i')];
    const alt = root.querySelector('.rk-alt'), ileri = root.querySelector('.rk-ileri'), dinle = root.querySelector('.sk-dinle');
    const boyalar = [...bk.querySelectorAll('.rk-boya')], gokkusaklari = [...bk.querySelectorAll('.rk-gokkusagi')];
    for (const y of yansimalar) y.style.backgroundImage = resim.style.backgroundImage;

    /* ---------- the meadow on the screen: whole, never cut, mirrored around (as renkler.js); it sits low, on the buttons, so
       the sky goes on above it (the colour's word is written there) ---------- */
    let olcek = 1;
    function yerlestir() {
      if (!resim.isConnected) return;
      const w = alan.clientWidth, h = alan.clientHeight;
      if (!w || !h) return;
      // a wide box gets the wide meadow, a tall one the tall meadow (it waits for the chameleon to land)
      const ad = w / h > 1.05 ? 'yatay' : 'dikey';
      if (SAHNELER[ad] !== S) { if (hareket) bekleyen = true; else sahneKur(ad); }
      const room = Math.max(120, h - alt.offsetHeight - 6);
      const s = Math.min(w / S.W, h / S.H, room / (S.GORUNUR.y1 - S.GORUNUR.y0));
      // whole pixels, so the mirrored copies meet the picture without a seam
      const cw = Math.round(S.W * s), ch = Math.round(S.H * s), left = Math.round((w - cw) / 2);
      const top = Math.round(Math.max(-S.GORUNUR.y0 * s, room - S.GORUNUR.y1 * s));
      olcek = s;
      Object.assign(resim.style, { width: cw + 'px', height: ch + 'px', left: left + 'px', top: top + 'px' });
      // the words and the leaf are as big on the screen in both meadows
      resim.style.setProperty('--s', (s / S.f).toFixed(4));
      // the colour's word: in the middle of the sky between the top of the box and the tree tops, never cut at the top
      const fs = 96 * s / S.f, gokY = Math.max((top + S.GOK.alt * s) / 2, fs * 0.6 + 6) - top;
      resim.style.setProperty('--gok-y', gokY.toFixed(1) + 'px');
      let k = 0;
      for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) {
        if (!dx && !dy) continue;
        // above the meadow its sky goes on in its own colour (the picture's top is plain sky), so no copy there
        const el = yansimalar[k++], x = left + dx * cw, y = top + dy * ch;
        const shows = dy >= 0 && x < w && x + cw > 0 && y < h && y + ch > 0;
        el.hidden = !shows;
        if (shows) Object.assign(el.style, { left: x + 'px', top: y + 'px', width: cw + 'px', height: ch + 'px', transform: 'scale(' + (dx ? -1 : 1) + ',' + (dy ? -1 : 1) + ')' });
      }
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);

    /* ---------- the bushes ---------- */
    const NS = 'http://www.w3.org/2000/svg';
    const caliler = S.CALILAR.map((yer, i) => {
      const a = document.createElementNS(NS, 'g'), o = document.createElementNS(NS, 'g');
      arka.append(a); on.append(o);
      o.setAttribute('class', 'sk-cali');
      o.setAttribute('role', 'button');
      const b = { i, yer, a, o, renk: null, olc: 1, aci: 0 };
      o.addEventListener('click', () => sec(b));
      return b;
    });
    // the bushes' colours: shuffled every round
    const ciz = b => {
      const t = 'translate(' + b.yer.x + ' ' + b.yer.y + ') rotate(' + b.aci.toFixed(2) + ') scale(' + (b.yer.s * b.olc).toFixed(3) + ')';
      b.a.setAttribute('transform', t); b.o.setAttribute('transform', t);
    };
    function boyaCalilar() {
      const list = shuffled(renkler);
      caliler.forEach((b, i) => {
        b.renk = list[i % list.length];
        b.a.innerHTML = caliArka(b.renk);
        b.o.innerHTML = caliOn(b.renk) + '<ellipse class="sk-dokun" cx="0" cy="-44" rx="108" ry="70"/>';
        b.o.setAttribute('aria-label', b.renk);
        ciz(b);
      });
    }
    async function salla(b) {
      await tween(520, q => { b.aci = Math.sin(q * Math.PI * 6) * 6 * (1 - q); ciz(b); }, alive);
      b.aci = 0; ciz(b);
    }

    /* ---------- the chameleon ---------- */
    // where it is: the middle of its feet (x, y) and its width w, in the meadow's pixels; yon 1 looks right, -1 left
    const bkDurum = { x: S.START.x, y: S.START.y, w: S.START.w, yon: 1, saklı: false };
    // bkYer: where it is, by meaning: the START stone, a bush (hidden), the path beside a bush, or FINISH
    let bkYer = { tur: 'start' }, hareket = 0, bekleyen = false;
    function bkCiz(lift = 0, sq = 1) {
      const { x, y, w } = bkDurum, h = w * BKO.oran;
      Object.assign(bk.style, { left: ((x - BKO.px * w) / S.W * 100) + '%', top: ((y - BKO.py * h - lift) / S.H * 100) + '%', width: (w / S.W * 100) + '%', height: (h / S.H * 100) + '%' });
      bk.style.transform = 'scale(' + (bkDurum.yon * sq).toFixed(3) + ',' + (1 / sq).toFixed(3) + ')';
    }
    // hidden in a bush: only its head shows (the rest is clipped), the line under its eyes at the top of the bush's front
    // (it turns to the side it jumps to, and its head is the bush's middle)
    const sakliYer = (b, yon = b.yer.x < bkDurum.x ? -1 : 1) => {
      const w = 230 * b.yer.s, h = w * BKO.oran, cizgi = b.yer.y - 60 * b.yer.s;
      return { x: b.yer.x - yon * (0.74 - BKO.px) * w, y: cizgi - BKO.bas * h + BKO.py * h, w, yon };
    };
    const saklan = on => { bkDurum.saklı = on; ic.classList.toggle('sakli', on); };
    async function zipla(to, { high = 90, ms = 560 } = {}) {
      hareket++;
      high *= S.f;
      const from = { ...bkDurum };
      bkDurum.yon = to.yon || (to.x < from.x - 4 ? -1 : to.x > from.x + 4 ? 1 : from.yon);
      playCue('tap', { gain: 0.5 });
      // a soft crouch, the jump in an arc (easing in and out), a soft, springy landing
      await tween(160, q => bkCiz(0, 1 + Math.sin(q * Math.PI) * 0.07), alive);
      await tween(ms, q => {
        const e = smooth(q);
        bkDurum.x = from.x + (to.x - from.x) * e; bkDurum.y = from.y + (to.y - from.y) * e; bkDurum.w = from.w + (to.w - from.w) * e;
        bkCiz(Math.sin(e * Math.PI) * high);
      }, alive);
      Object.assign(bkDurum, { x: to.x, y: to.y, w: to.w });
      await tween(300, q => bkCiz(0, 1 + Math.sin(q * Math.PI * 2) * 0.08 * (1 - q)), alive);
      bkCiz();
      hareket--;
      if (bekleyen && !hareket) { bekleyen = false; yerlestir(); }
    }
    // the chameleon's place in the meadow now, from its place by meaning
    function konum() {
      if (bkYer.tur === 'cali') return sakliYer(caliler[bkYer.i], bkDurum.yon);
      if (bkYer.tur === 'yol') { const p = S.PATIKA[bkYer.i]; return { x: p.x, y: p.y, w: yolGenislik(p.y) }; }
      const at = bkYer.tur === 'finish' ? S.FINISH : S.START;
      return { x: at.x, y: at.y, w: at.w };
    }
    // the other meadow: its picture, its bushes' places, the chameleon, the sky's word and the bird where they belong in it
    function sahneKur(ad) {
      S = SAHNELER[ad];
      resim.style.backgroundImage = 'url(' + RESIM(S.resim) + ')';
      for (const y of yansimalar) y.style.backgroundImage = resim.style.backgroundImage;
      for (const svg of [arka, on, root.querySelector('.sk-kus')]) svg.setAttribute('viewBox', '0 0 ' + S.W + ' ' + S.H);
      caliler.forEach((b, i) => { b.yer = S.CALILAR[i]; ciz(b); });
      const { x, y, w } = konum();
      Object.assign(bkDurum, { x, y, w });
      bkCiz();
      if (gokEl) gokEl.style.left = (S.GOK.x / S.W * 100) + '%';
      for (const el of resim.querySelectorAll('.rk-soz, .sk-yaprak')) el.remove();
      if (kus.durum === 'ara') { kus.x = S.kus.x; kus.y = S.kus.y; } else if (kus.durum === 'yok') kus.x = -400;
    }
    // its colour, slowly (the rainbow under it turns the body white)
    let simdi = rgb(KREM), gok = 0, boyaSira = 0;
    const boyaYaz = () => { for (const l of boyalar) l.style.backgroundColor = css(simdi); for (const l of gokkusaklari) l.style.opacity = gok.toFixed(3); };
    boyaYaz();
    function boya(renk, gokHedef = 0, ms = 1100) {
      const id = ++boyaSira, from = simdi, to = rgb(renk || '#ffffff'), g0 = gok;
      return tween(ms, q => {
        if (id !== boyaSira) return;
        const e = smooth(q);
        simdi = from.map((v, i) => v + (to[i] - v) * e);
        gok = g0 + (gokHedef - g0) * e;
        boyaYaz();
      }, () => live.on && id === boyaSira);
    }
    const stopRainbow = ingilizceOyunlari.parca.frames((dt, t) => {
      if (gok <= 0) return;
      for (const l of gokkusaklari) l.style.backgroundPosition = ((t * 9) % 100).toFixed(1) + '% 50%';
    }, () => live.on && resim.isConnected);

    // the Turkish line at the start, on a big green leaf over the chameleon (a curly sprout at its tip), every word in a bright
    // colour with a thick white edge
    const YAPRAK = '<svg class="sk-yaprak-resim" viewBox="0 6 400 150" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M30 78 C 70 10, 300 4, 368 70 C 300 140, 80 146, 30 78 Z" fill="#7bc96f" stroke="#4A3525" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M44 78 C 140 66, 260 66, 356 72" fill="none" stroke="#4f9a45" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M120 74 L 150 44 M180 71 L 210 38 M240 70 L 268 42 M150 76 L 178 104 M210 72 L 238 106 M270 72 L 296 100" stroke="#4f9a45" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M32 78 C 18 78, 8 70, 10 58 C 12 46, 28 46, 28 56 C 28 62, 20 64, 18 58" fill="none" stroke="#4A3525" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M368 70 C 382 66, 392 56, 386 46" fill="none" stroke="#4A3525" stroke-width="5" stroke-linecap="round"/></svg>';
    const KELIME_RENK = ['#e03131', '#f76707', '#7048e8', '#1c7ed6', '#d6336c', '#f59f00'];
    function yaprak(text, ms = 3200) {
      const { y, w } = bkDurum, h = w * BKO.oran;
      const el = document.createElement('div');
      el.className = 'sk-yaprak';
      el.lang = 'tr';
      el.innerHTML = YAPRAK + '<p>' + text.split(' ').map((word, i) => '<span style="color:' + KELIME_RENK[i % KELIME_RENK.length] + '">' + esc(word) + '</span>').join(' ') + '</p>';
      el.style.left = (bkDurum.x / S.W * 100) + '%';
      el.style.top = ((y - BKO.py * h - 6) / S.H * 100) + '%';
      resim.append(el);
      el.animate([{ opacity: 0, transform: 'translate(-50%, -100%) scale(.5) rotate(-6deg)' }, { opacity: 1, transform: 'translate(-50%, -100%) scale(1.06) rotate(2deg)', offset: 0.7 },
        { opacity: 1, transform: 'translate(-50%, -100%) scale(1) rotate(0deg)' }], { duration: 480, easing: 'ease-out', fill: 'forwards' });
      setTimeout(() => el.animate([{ opacity: 1 }, { opacity: 0, transform: 'translate(-50%, -100%) translateY(-10px)' }], { duration: 450, fill: 'forwards' })
        .finished.then(() => el.remove(), () => el.remove()), ms);
    }

    // the colour's word over its head ("Red!"), as in the cherry game: it pops up, floats up a little and fades
    function yazi(n) {
      const { x, y, w } = bkDurum, h = w * BKO.oran;
      const el = document.createElement('b');
      el.className = 'rk-soz' + (n === 'white' ? ' beyaz' : '');
      el.lang = 'en';
      el.textContent = n.charAt(0).toUpperCase() + n.slice(1) + '!';
      el.style.setProperty('--c', englishRenkler.RENK[n].kiraz);
      el.style.left = (Math.max(110, Math.min(S.W - 110, x + (0.74 - BKO.px) * w * bkDurum.yon)) / S.W * 100) + '%';
      el.style.top = ((y - BKO.py * h - 22) / S.H * 100) + '%';
      resim.append(el);
      el.animate([
        { transform: 'translate(-50%, -50%) scale(.3)', opacity: 0 },
        { transform: 'translate(-50%, -50%) scale(1.12)', opacity: 1, offset: 0.16 },
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.28 },
        { transform: 'translate(-50%, calc(-50% - 22px)) scale(1)', opacity: 1, offset: 0.72 },
        { transform: 'translate(-50%, calc(-50% - 44px)) scale(1)', opacity: 0 }
      ], { duration: 2200, easing: 'ease-out', fill: 'forwards' }).finished.then(() => el.remove(), () => el.remove());
    }

    /* ---------- the bird: it glides about the sky looking for the chameleon, then flies away ---------- */
    const kus = { x: -120, y: 120, yon: 1, bak: 1, durum: 'yok', t0: 0 };
    const stopBird = ingilizceOyunlari.parca.frames((dt, t) => {
      const flap = Math.sin(t * (kus.durum === 'git' || kus.durum === 'gel' ? 16 : 9));
      kanat.setAttribute('transform', 'rotate(' + (flap * 22).toFixed(1) + ' -12 0)');
      let x = kus.x, y = kus.y;
      if (kus.durum === 'ara') { x += Math.sin(t * 0.7) * 110; y += Math.sin(t * 1.3) * 10; kus.yon = Math.cos(t * 0.7) >= 0 ? 1 : -1; }
      kusYer.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (0.42 * S.f * kus.yon * kus.bak).toFixed(3) + ' ' + (0.42 * S.f).toFixed(3) + ')');
    }, () => live.on && resim.isConnected);
    async function kusGel() {
      if (kus.durum === 'ara') return;
      const left = Math.random() < 0.5;
      kus.durum = 'gel'; kus.yon = left ? 1 : -1; kus.bak = 1;
      // it comes slowly down from high above, from one side
      const from = left ? 80 : S.W - 80;
      await tween(2600, q => { const e = smooth(q); kus.x = from + (S.kus.x - from) * e; kus.y = -90 + (S.kus.y + 90) * Math.sin(e * Math.PI / 2); }, alive);
      kus.x = S.kus.x; kus.y = S.kus.y; kus.durum = 'ara';
    }
    async function kusGit() {
      kus.durum = 'bak';
      // it looks this way and that, finds nothing, and flies off
      for (const d of [-1, 1, -1, 1]) { kus.bak = d; await wait(380); if (!live.on) return; }
      kus.bak = 1;
      kus.durum = 'git';
      const fx = kus.x, fy = kus.y, right = Math.random() < 0.5;
      kus.yon = right ? 1 : -1;
      // a soft curve up and away
      await tween(1500, q => { const e = smooth(q); kus.x = fx + (right ? 1 : -1) * e * 650 * (S.W / 832); kus.y = fy - Math.sin(q * Math.PI / 2) * 190 + Math.sin(q * Math.PI) * 25; }, alive);
      kus.durum = 'yok';
    }

    /* ---------- the colour's word in the sky over the S.FINISH sign ---------- */
    // it fades in softly while the colour is said, stays bright a while, then stays dimmed in the sky until the right bush is
    // found; 🔊 brings it back bright
    let gokEl = null;
    function gokYazi(n) {
      if (!gokEl || gokEl.textContent !== n) {
        gokSil();
        gokEl = document.createElement('b');
        gokEl.className = 'sk-gok' + (n === 'white' ? ' beyaz' : '');
        gokEl.lang = 'en';
        gokEl.textContent = n;
        gokEl.style.setProperty('--c', englishRenkler.RENK[n].kiraz);
        gokEl.style.left = (S.GOK.x / S.W * 100) + '%';
        gokEl.style.top = 'var(--gok-y)';
        resim.append(gokEl);
      }
      gokEl.getAnimations().forEach(a => a.cancel());
      gokEl.animate([
        { transform: 'translate(-50%, -50%) scale(.85)', opacity: gokEl.dataset.on ? 0.4 : 0 },
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.25 },
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.75 },
        { transform: 'translate(-50%, -50%) scale(.96)', opacity: 0.4 }
      ], { duration: 3200, easing: 'ease-in-out', fill: 'forwards' });
      gokEl.dataset.on = '1';
    }
    function gokSil() {
      const el = gokEl;
      gokEl = null;
      if (!el) return;
      el.getAnimations().forEach(a => a.commitStyles?.());
      el.getAnimations().forEach(a => a.cancel());
      el.animate([{ opacity: getComputedStyle(el).opacity }, { opacity: 0, transform: 'translate(-50%, -50%) scale(1.06)' }], { duration: 450, fill: 'forwards' })
        .finished.then(() => el.remove(), () => el.remove());
    }

    /* ---------- the rounds ---------- */
    const sira = shuffled(renkler);
    let k = 0, hedef = null, busy = true, ilk = true, ilkDeneme = true, kusGeliyor = Promise.resolve();
    const soyle = () => { if (!hedef) return; gokYazi(hedef); sus(); say(hedef); };
    dinle.onclick = () => { playCue('tap', { gain: 0.4 }); dinle.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }], { duration: 260 }); soyle(); };
    async function sor() {
      if (!live.on) return;
      hedef = sira[k]; ilkDeneme = true;
      if (ilk) {
        ilk = false;
        yaprak('Kuş geliyor! Rengi dinle ve çalıya saklan!');
        await wait(1600);
      }
      // the word, the colour's sound and the bird come together; the bushes can be tapped from then on
      kusGeliyor = kusGel();
      soyle();
      busy = false;
    }
    async function sec(b) {
      if (busy || !live.on || !hedef) return;
      if (b.renk !== hedef) {
        if (ilkDeneme) { ilkDeneme = false; c.sonuc?.(hedef, false); }
        playCue('oops', { gain: 0.5 });
        salla(b);
        sus(); say(b.renk);
        return;
      }
      busy = true;
      if (ilkDeneme) c.sonuc?.(hedef, true);
      const n = hedef;
      hedef = null;
      gokSil();
      // into the bush: it lands behind the front leaves, only its head out, and takes the bush's colour
      const yer = sakliYer(b);
      saklan(false);
      bkYer = { tur: 'cali', i: b.i };
      await zipla(yer, { high: 110 });
      if (!live.on) return;
      saklan(true);
      playCue('splash', { gain: 0.35 });
      salla(b);
      await boya(englishRenkler.RENK[n].boya);
      if (!live.on) return;
      bk.classList.add('agiz');
      yazi(n);
      sus(); say(n);
      setTimeout(() => bk.classList.remove('agiz'), 650);
      // a calm moment while the word floats up; the bird looks about and glides away
      await wait(800);
      await kusGeliyor;
      await kusGit();
      if (!live.on) return;
      k++;
      if (k >= sira.length) return bitir(b);
      // it peeks out of the bush, hops softly onto the path beside it and slowly turns cream again: a new round
      hareket++;
      await tween(320, q => bkCiz(Math.sin(q * Math.PI / 2) * 8 * S.f), alive);
      hareket--;
      saklan(false);
      bkYer = { tur: 'yol', i: b.i };
      const p = S.PATIKA[b.i];
      await zipla({ x: p.x, y: p.y, w: yolGenislik(p.y) }, { high: 80, ms: 680 });
      if (!live.on) return;
      boya(KREM, 0, 1000);
      await wait(550);
      sor();
    }
    // its width on the path: smaller farther up (nearer the S.FINISH sign)
    const yolGenislik = y => S.FINISH.w + (S.START.w - S.FINISH.w) * (y - S.FINISH.y) / (S.START.y - S.FINISH.y);
    async function bitir(b) {
      saklan(false);
      bkYer = { tur: 'finish' };
      await zipla({ x: S.FINISH.x, y: S.FINISH.y, w: S.FINISH.w }, { high: 160, ms: 820 });
      if (!live.on) return;
      playCue('island', { gain: 0.7 });
      boya(null, 1, 1300);
      const r = resim.getBoundingClientRect(), a = alan.getBoundingClientRect();
      ingilizceOyunlari.parca.pieces(alan, r.left - a.left + S.FINISH.x * olcek, r.top - a.top + (S.FINISH.y - 50) * olcek,
        { colours: ['#e03131', '#fd7e14', '#ffd43b', '#40c057', '#228be6', '#8e44d6', '#f783ac'], symbols: ['✦', '★', '✦', '•'], count: 22, spread: 150, fall: 10 });
      await wait(700);
      if (!live.on) return;
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' })
        .finished.then(() => { if (live.on) ileri.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'translateY(0)' }], { duration: 1600, iterations: Infinity, easing: 'ease-in-out' }); }, () => {});
    }
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };

    function stop() { live.on = false; sus(); ro.disconnect(); stopRainbow?.(); stopBird?.(); }
    boyaCalilar();
    bkCiz();
    yerlestir();
    setTimeout(sor, 500);
    return stop;
  }

  return { oyna };
})();
