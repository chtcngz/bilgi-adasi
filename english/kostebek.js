// Köstebek (English for Kids, Ada 2, station konum): the directions up, down, left, right on a 7 × 7 grid of soil, drawn in code.
//   One etap of two stages, as the colours' and shapes' etaps. The mole (assets/images/english/konum/kostebek-<sag|sol|on|arka>.webp,
//   the owner's picture cut in four, 252 × 329) wears a yellow helmet with a lamp; he stands inside his cell, turns to the way he
//   goes (right, left, down = his front, up = his back) and digs a tunnel. Under the grid, a wooden pad with four round arrow
//   buttons (no words on them). The keyboard's arrow keys work too.
//   - yon: 1, Köstebeğin Bahçesi (the tanıtım): a lit field of soft soil, no stones. The mole goes where the child presses (the
//     button's word is said and written big on the sign over the map); at the edge he cannot go on. Once every button has been pressed,
//     Next Stage ▶ comes; the child may go on playing.
//   - yon: 2, Karanlık Tünel: a 7 × 7 maze under the ground (one of LABIRENTLER, never the same twice running), all dark: only the
//     cells the mole has been in are lit. A voice says the way out a step at a time (the sign shows 🔊 ?, and the word only once
//     the right button is pressed; 🔊 Tekrar dinle says it again, slowly from its second tap); the buttons say nothing here (the voice is the only word heard). The right button takes
//     him one step, a wrong one leaves him where he is (he shakes his head) and the word is said again; at the second wrong one the right
//     button glows. Each step's first try is saved (c.sonuc(word, right)). At the door the dark lifts and the mole jumps for joy.
//   Then Next Stage ▶. ⏭ Atla goes on at once (Köstebeğin Bahçesi only).
// englishKostebek.oyna(c): c = { stage, yon (1 or 2), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishKostebek.rozet(): the etap's round picture (HTML).
const englishKostebek = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/konum/' + name + '.webp?v=2';
  const N = 7, C = 100;  // cells a side, a cell's size in the SVG
  const YON = {
    up: { dx: 0, dy: -1, poz: 'kostebek-arka', ok: 'M0 -26 L24 14 H-24 Z', tus: 'ArrowUp' },
    down: { dx: 0, dy: 1, poz: 'kostebek-on', ok: 'M0 26 L24 -14 H-24 Z', tus: 'ArrowDown' },
    left: { dx: -1, dy: 0, poz: 'kostebek-sol', ok: 'M-26 0 L14 -24 V24 Z', tus: 'ArrowLeft' },
    right: { dx: 1, dy: 0, poz: 'kostebek-sag', ok: 'M26 0 L-14 -24 V24 Z', tus: 'ArrowRight' }
  };
  const YONLER = ['up', 'down', 'left', 'right'];
  // the mazes: # stone, . soft soil, S the start, E the door out. Each way out needs all four words; Karanlık Tünel takes a
  // different one every time it starts.
  const LABIRENTLER = [
    // right, down, left, down, right, up, right (14 steps; a dead end goes up from the corridor on the right)
    ['#######',
     'S..#..#',
     '##.#.##',
     '#..#..E',
     '#.###.#',
     '#.....#',
     '#######'],
    // down, left, up, left, down, right (17 steps)
    ['#######',
     '#...#S#',
     '#.#.#.#',
     '#.#...#',
     '#.#####',
     '#.....E',
     '#######'],
    // right, up, left, up, right, down, right (16 steps; a dead end goes on along the bottom)
    ['#######',
     '#.....#',
     '#.###.#',
     '#...#.E',
     '###.###',
     'S.....#',
     '#######']
  ];
  let sonLabirent = -1;
  const say = (word, yavas = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, yavas) : Promise.resolve(false));
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const buyuk = w => w.charAt(0).toUpperCase() + w.slice(1);

  /* ---------- drawing the ground ---------- */
  // a seeded random, so a cell keeps its look
  const rnd = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  // a tile of soft soil: a rounded tile, a lighter top, a few crumbs
  function toprak(x, y) {
    const r = rnd(x * 31 + y * 17 + 7), X = x * C, Y = y * C;
    let s = '<rect class="kb-t" x="' + (X + 4) + '" y="' + (Y + 4) + '" width="' + (C - 8) + '" height="' + (C - 8) + '" rx="12"/>' +
      '<rect class="kb-t-ust" x="' + (X + 10) + '" y="' + (Y + 9) + '" width="' + (C - 20) + '" height="10" rx="5"/>';
    for (let i = 0; i < 5; i++) s += '<circle class="kb-kirinti" cx="' + (X + 16 + r() * 68).toFixed(1) + '" cy="' + (Y + 26 + r() * 60).toFixed(1) + '" r="' + (1.6 + r() * 2.6).toFixed(1) + '"/>';
    return s;
  }
  // a tile of stony ground: darker soil under a big grey rock (a wobbly rounded shape, a lighter top, two cracks)
  function tas(x, y) {
    const r = rnd(x * 13 + y * 29 + 3), X = x * C, Y = y * C, cx = X + 50, cy = Y + 52;
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 4, k = 38 + r() * 6;
      pts.push([cx + Math.cos(a) * k * 1.05, cy + Math.sin(a) * k * 0.95]);
    }
    // a smooth closed curve through the points
    let d = '';
    for (let i = 0; i < 8; i++) {
      const p = pts[i], q = pts[(i + 1) % 8], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      d += (i ? ' Q' : 'M' + ((pts[7][0] + p[0]) / 2).toFixed(1) + ' ' + ((pts[7][1] + p[1]) / 2).toFixed(1) + ' Q') + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' ' + m[0].toFixed(1) + ' ' + m[1].toFixed(1);
    }
    const c1 = cx - 14 + r() * 10, c2 = cx + 8 + r() * 8;
    return '<rect class="kb-tz" x="' + (X + 4) + '" y="' + (Y + 4) + '" width="' + (C - 8) + '" height="' + (C - 8) + '" rx="12"/>' +
      '<g class="kb-tas"><path class="kb-tas-golge" d="' + d + '" transform="translate(0 5)"/><path class="kb-tas-g" d="' + d + 'Z"/>' +
      '<path class="kb-tas-ust" d="M' + (cx - 26) + ' ' + (cy - 20) + ' Q' + cx + ' ' + (cy - 36) + ' ' + (cx + 24) + ' ' + (cy - 22) + '"/>' +
      '<path class="kb-tas-catlak" d="M' + c1.toFixed(1) + ' ' + (cy - 6) + ' l8 9 l-3 10 M' + c2.toFixed(1) + ' ' + (cy + 10) + ' l9 -4 l6 7"/>' +
      '<circle class="kb-tas-nokta" cx="' + (cx + 18) + '" cy="' + (cy - 4) + '" r="2.6"/><circle class="kb-tas-nokta" cx="' + (cx - 20) + '" cy="' + (cy + 16) + '" r="2"/></g>';
  }
  // the door out: a wooden door in a stone arch, a little lamp over it
  function kapi(x, y) {
    const X = x * C, Y = y * C;
    return '<g class="kb-kapi"><rect class="kb-tz" x="' + (X + 4) + '" y="' + (Y + 4) + '" width="' + (C - 8) + '" height="' + (C - 8) + '" rx="12"/>' +
      '<path class="kb-kemer" d="M' + (X + 16) + ' ' + (Y + 94) + ' V' + (Y + 44) + ' A34 34 0 0 1 ' + (X + 84) + ' ' + (Y + 44) + ' V' + (Y + 94) + ' Z"/>' +
      '<path class="kb-kemer-tas" d="M' + (X + 16) + ' ' + (Y + 60) + ' H' + (X + 27) + ' M' + (X + 73) + ' ' + (Y + 60) + ' H' + (X + 84) + ' M' + (X + 28) + ' ' + (Y + 22) + ' l7 9 M' + (X + 72) + ' ' + (Y + 22) + ' l-7 9"/>' +
      '<path class="kb-kapi-tahta" d="M' + (X + 28) + ' ' + (Y + 94) + ' V' + (Y + 46) + ' A22 22 0 0 1 ' + (X + 72) + ' ' + (Y + 46) + ' V' + (Y + 94) + ' Z"/>' +
      '<path class="kb-kapi-cizgi" d="M' + (X + 43) + ' ' + (Y + 28) + ' V' + (Y + 94) + ' M' + (X + 57) + ' ' + (Y + 28) + ' V' + (Y + 94) + '"/>' +
      '<circle class="kb-kapi-tokmak" cx="' + (X + 64) + '" cy="' + (Y + 66) + '" r="3.5"/>' +
      '<circle class="kb-kapi-isik" cx="' + (X + 50) + '" cy="' + (Y + 15) + '" r="5"/></g>';
  }

  // the pad: a wooden disc in a ring of pebbles, four round buttons with arrows
  function pad() {
    let tas = '';
    for (let i = 0; i < 16; i++) {
      const a = i * Math.PI / 8 + Math.PI / 16, r = 92;
      tas += '<ellipse class="kb-cakil k' + (i % 3) + '" cx="' + (Math.cos(a) * r).toFixed(1) + '" cy="' + (Math.sin(a) * r).toFixed(1) + '" rx="13" ry="10" transform="rotate(' + (a * 180 / Math.PI + 90).toFixed(1) + ' ' + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1) + ')"/>';
    }
    return '<div class="kb-pad"><svg class="kb-pad-zemin" viewBox="-110 -110 220 220" aria-hidden="true">' +
      '<circle class="kb-pad-cukur" r="108"/>' + tas +
      '<path class="kb-pad-tahta" d="M-30 -80 H30 Q42 -80 42 -68 V-42 H68 Q80 -42 80 -30 V30 Q80 42 68 42 H42 V68 Q42 80 30 80 H-30 Q-42 80 -42 68 V42 H-68 Q-80 42 -80 30 V-30 Q-80 -42 -68 -42 H-42 V-68 Q-42 -80 -30 -80 Z"/>' +
      '<path class="kb-pad-damar" d="M-70 -14 C -30 -20, 20 -8, 70 -16 M-70 14 C -26 8, 24 20, 70 12 M-26 -70 C -22 -50, -30 -40, -24 -20 M24 40 C 20 56, 28 64, 24 72"/></svg>' +
      YONLER.map(w => '<button type="button" class="kb-tus ' + w + '" data-w="' + w + '" aria-label="' + w + '"><svg viewBox="-40 -40 80 80" aria-hidden="true">' +
        '<path class="kb-ok" d="' + YON[w].ok + '"/></svg></button>').join('') + '</div>';
  }

  function rozet() {
    return '<span class="kb-rozet"><img src="' + RESIM('kostebek-on') + '" alt="" draggable="false"></span>';
  }

  function oyna(c) {
    const live = { on: true };
    const mod = c.yon === 2 ? 2 : 1;
    // Karanlık Tünel: a maze other than the last one
    let no = 0;
    if (mod === 2) { do no = Math.floor(Math.random() * LABIRENTLER.length); while (no === sonLabirent && LABIRENTLER.length > 1); sonLabirent = no; }
    const LABIRENT = LABIRENTLER[no];
    // the ground: every cell's kind
    const zemin = [];
    let bas = { x: 3, y: 3 }, cikis = null;
    for (let y = 0; y < N; y++) {
      zemin.push([]);
      for (let x = 0; x < N; x++) {
        const ch = mod === 2 ? LABIRENT[y][x] : '.';
        if (ch === 'S') bas = { x, y };
        if (ch === 'E') cikis = { x, y };
        zemin[y].push(ch === '#' ? 'tas' : ch === 'E' ? 'kapi' : 'toprak');
      }
    }
    let zeminSvg = '';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++)
      zeminSvg += zemin[y][x] === 'tas' ? tas(x, y) : zemin[y][x] === 'kapi' ? kapi(x, y) : toprak(x, y);
    const not = mod === 1 ? '👆 Bir oka bas, köstebeği istediğin yere götür!' : '🎧 Yönleri iyice dinle, köstebeği çıkışa götür!';
    const W = N * C;
    const acikMi = (x, y) => x >= 0 && y >= 0 && x < N && y < N && zemin[y][x] !== 'tas';
    // the way out, found in the maze (its shortest way from S to E): a word a step
    const rota = (() => {
      const onceki = new Map([[bas.x + ',' + bas.y, null]]), q = [bas];
      while (q.length) {
        const p = q.shift();
        if (p.x === cikis?.x && p.y === cikis?.y) break;
        for (const w of YONLER) {
          const x = p.x + YON[w].dx, y = p.y + YON[w].dy, k = x + ',' + y;
          if (acikMi(x, y) && !onceki.has(k)) { onceki.set(k, [p, w]); q.push({ x, y }); }
        }
      }
      const yol = [];
      for (let k = cikis && cikis.x + ',' + cikis.y; k && onceki.get(k); ) { const [p, w] = onceki.get(k); yol.unshift(w); k = p.x + ',' + p.y; }
      return yol;
    })();
    c.stage.innerHTML = '<div class="rk tam kb kb-' + mod + '">' + englishUstBar.ust({ baslik: esc(c.baslik), not: not, toplam: mod === 1 ? YONLER.length : rota.length, sol: mod === 2 ? englishUstBar.ses('kb-tekrar', 'Tekrar dinle') : '', sag: mod === 1 ? englishUstBar.atla : '' }) +
      '<div class="kb-alan tam-sahne">' +
      '<div class="kb-sol">' +
      '<div class="kb-komut bos"><b class="kb-kelime" lang="en"></b></div>' +
      '<div class="kb-yer"><div class="kb-harita">' +
      '<svg class="kb-zemin" viewBox="0 0 ' + W + ' ' + W + '" aria-hidden="true"><rect class="kb-cerceve" x="-6" y="-6" width="' + (W + 12) + '" height="' + (W + 12) + '" rx="22"/>' +
      zeminSvg + '<g class="kb-tunel"><polyline class="kb-tunel-dis"/><polyline class="kb-tunel-ic"/></g>' + '</svg>' +
      '<div class="kb-kostebek">' + YONLER.map(w => '<img data-w="' + w + '" src="' + RESIM(YON[w].poz) + '" alt="" draggable="false">').join('') + '</div>' +
      (mod === 2 ? '<svg class="kb-karanlik" viewBox="0 0 ' + W + ' ' + W + '" aria-hidden="true"><defs>' +
        '<filter id="kb-yumusak" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>' +
        '<radialGradient id="kb-fener"><stop offset="0" stop-color="#ffd76a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient>' +
        '<mask id="kb-maske" maskUnits="userSpaceOnUse" x="-10" y="-10" width="' + (W + 20) + '" height="' + (W + 20) + '">' +
        '<rect x="-10" y="-10" width="' + (W + 20) + '" height="' + (W + 20) + '" fill="#fff"/><g class="kb-delikler" filter="url(#kb-yumusak)"></g></mask></defs>' +
        '<rect class="kb-ortu" x="-6" y="-6" width="' + (W + 12) + '" height="' + (W + 12) + '" rx="22" mask="url(#kb-maske)"/>' +
        '<circle class="kb-fener" r="62" fill="url(#kb-fener)"/></svg>' : '') +
      '<button type="button" class="rk-ileri kb-ileri" hidden>Next Stage ▶</button></div></div></div>' +
      pad() + '</div></div>';
    const root = c.stage.querySelector('.kb'), alan = root.querySelector('.kb-alan'), harita = root.querySelector('.kb-harita');
    const mole = root.querySelector('.kb-kostebek'), pozlar = [...mole.querySelectorAll('img')];
    const tunelDis = root.querySelector('.kb-tunel-dis'), tunelIc = root.querySelector('.kb-tunel-ic');
    const ileri = root.querySelector('.kb-ileri'), komutEl = root.querySelector('.kb-komut'), kelimeEl = root.querySelector('.kb-kelime');
    const bar = englishUstBar.kur(root, mod === 1 ? YONLER.length : rota.length), tr = new Map((c.kelimeler || []).map(([en, t]) => [en, t]));
    englishUstBar.ucur(root);
    const tuslar = new Map([...root.querySelectorAll('.kb-tus')].map(b => [b.dataset.w, b]));
    const karanlik = root.querySelector('.kb-karanlik'), delikler = root.querySelector('.kb-delikler'), fener = root.querySelector('.kb-fener');

    // wide room: the pad goes to the right of the map
    const ro = new ResizeObserver(() => { alan.classList.toggle('yatay', alan.clientWidth > alan.clientHeight * 1.2); englishUstBar.ortala(komutEl.parentElement, alan); });
    ro.observe(alan);

    /* ---------- the mole ---------- */
    let pos = { ...bas }, busy = false, bitti = false;
    const iz = [{ ...bas }];
    const poz = w => { for (const p of pozlar) p.classList.toggle('on', p.dataset.w === w); };
    const yerlestir = () => { mole.style.left = (pos.x / N * 100) + '%'; mole.style.top = (pos.y / N * 100) + '%'; };
    const tunelCiz = () => {
      const pts = iz.map(p => (p.x * C + 50) + ',' + (p.y * C + 50)).join(' ');
      tunelDis.setAttribute('points', pts); tunelIc.setAttribute('points', pts);
    };
    // he cannot go that way: a little push toward it and back
    const salla = w => {
      const d = YON[w];
      mole.animate([{ translate: '0 0' }, { translate: (d.dx * 14) + '% ' + (d.dy * 14) + '%' }, { translate: '0 0' }, { translate: (d.dx * 6) + '% ' + (d.dy * 6) + '%' }, { translate: '0 0' }], { duration: 420, easing: 'ease-out' });
    };
    // he does not move (a wrong button in the maze): he shakes his head
    const hayir = () => mole.animate([{ rotate: '0deg' }, { rotate: '-10deg' }, { rotate: '9deg' }, { rotate: '-5deg' }, { rotate: '0deg' }], { duration: 420, easing: 'ease-out' });
    function toz() {
      const r = harita.getBoundingClientRect(), a = alan.getBoundingClientRect(), cw = r.width / N;
      ingilizceOyunlari.parca.pieces(alan, r.left - a.left + (pos.x + 0.5) * cw, r.top - a.top + (pos.y + 0.75) * cw,
        { colours: ['#7a4e2b', '#a26d3f', '#5b3a1e', '#c08a55'], count: 7, spread: cw * 0.6, size: Math.max(5, cw * 0.12), fall: 18 });
    }
    // one cell that way: he turns, digs, moves
    async function git(w) {
      const d = YON[w];
      poz(w);
      pos = { x: pos.x + d.dx, y: pos.y + d.dy };
      iz.push({ ...pos });
      tunelCiz();
      yerlestir();
      mole.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-10%)' }, { transform: 'translateY(0)' }, { transform: 'translateY(-6%)' }, { transform: 'translateY(0)' }], { duration: 340 });
      playCue('tap', { gain: 0.35 });
      await wait(170);
      toz();
      if (mod === 2) isikla();
      await wait(190);
    }
    poz(mod === 2 ? 'right' : 'down'); yerlestir(); tunelCiz();

    /* ---------- the dark (Karanlık Tünel): only the cells the mole has been in are lit ---------- */
    const acik = new Set();
    function isikla() {
      const k = pos.x + ',' + pos.y;
      if (!acik.has(k)) {
        acik.add(k);
        const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        Object.entries({ x: pos.x * C + 2, y: pos.y * C + 2, width: C - 4, height: C - 4, rx: 18, fill: '#000' }).forEach(([a, v]) => r.setAttribute(a, v));
        delikler.append(r);
      }
      fener.setAttribute('cx', pos.x * C + 50); fener.setAttribute('cy', pos.y * C + 50);
    }
    if (mod === 2) isikla();

    /* ---------- the buttons ---------- */
    const ipucu = w => { for (const [k, b] of tuslar) b.classList.toggle('ipucu', k === w); };
    function basildi(w) {
      const b = tuslar.get(w);
      b.classList.remove('basildi'); void b.offsetWidth; b.classList.add('basildi');
      if (mod === 1) bahce(w); else labirent(w);
    }
    for (const [w, b] of tuslar) b.onclick = () => { if (live.on) basildi(w); };
    const klavye = e => {
      if (!live.on || !root.isConnected) return;
      const w = YONLER.find(k => YON[k].tus === e.key);
      if (!w) return;
      e.preventDefault();
      basildi(w);
    };
    document.addEventListener('keydown', klavye);

    /* ---------- Köstebeğin Bahçesi: he goes where the child presses ---------- */
    const basilan = new Set();
    async function bahce(w) {
      // the word, said and written big on the sign
      kelimeEl.innerHTML = buyuk(w) + (tr.get(w) ? ' <i>·</i> <small lang="tr">' + tr.get(w) + '</small>' : ''); komutEl.classList.remove('bos');
      komutEl.classList.remove('yeni'); void komutEl.offsetWidth; komutEl.classList.add('yeni');
      sus(); say(w);
      basilan.add(w); bar.biten(basilan.size);
      tuslar.get(w).classList.add('denendi');
      if (basilan.size === YONLER.length) setTimeout(() => { if (live.on) englishUstBar.gec(root); }, 700);
      if (busy) return;
      const d = YON[w];
      if (!acikMi(pos.x + d.dx, pos.y + d.dy)) { poz(w); playCue('retry', { gain: 0.35 }); salla(w); return; }
      busy = true;
      await git(w);
      busy = false;
    }

    /* ---------- Karanlık Tünel: the voice leads the mole out, a step at a time ---------- */
    let adim = 0, yanlis = 0, tekrar = 0;
    const yaz = (text, dogru = false) => {
      kelimeEl.textContent = text; komutEl.classList.toggle('bos', !text);
      komutEl.classList.toggle('dogru', dogru);
      komutEl.classList.remove('yeni'); void komutEl.offsetWidth; komutEl.classList.add('yeni');
    };
    const komut = () => rota[adim];
    async function komutSoyle(yavas = false) {
      if (!live.on || bitti) return;
      sus();
      await say(komut(), yavas);
    }
    async function labirent(w) {
      if (busy || bitti) return;
      const hedef = komut();
      if (w !== hedef) {
        if (!yanlis) c.sonuc?.(hedef, false);
        yanlis++;
        busy = true;
        playCue('retry', { gain: 0.4 });
        hayir();
        await wait(650);
        // the second wrong button: the right one glows
        if (yanlis >= 2) ipucu(hedef);
        busy = false;
        komutSoyle();
        return;
      }
      if (!yanlis) c.sonuc?.(hedef, true);
      busy = true;
      ipucu(null);
      // the right button: the word is written on the sign
      yaz(buyuk(hedef), true);
      await git(w);
      adim++; yanlis = 0; tekrar = 0;
      bar.biten(adim);
      if (adim >= rota.length) { final(); return; }
      await wait(650);
      if (!live.on) return;
      busy = false;
      yaz('');
      bar.soru(adim);
      komutSoyle();
    }
    // 🔊 Tekrar dinle: the step's word again; from the second tap on, slowly
    root.querySelector('.kb-tekrar')?.addEventListener('click', () => { playCue('tap', { gain: 0.3 }); komutSoyle(++tekrar >= 2); });

    /* ---------- the end of the maze ---------- */
    async function final() {
      bitti = true; busy = true;
      ipucu(null);
      if (karanlik) karanlik.classList.add('kalkti');
      komutEl.classList.add('gizli');
      await wait(700);
      if (!live.on) return;
      poz('down');
      playCue('island', { gain: 0.7 });
      mole.classList.add('sevinc');
      const r = harita.getBoundingClientRect(), a = alan.getBoundingClientRect();
      ingilizceOyunlari.parca.pieces(alan, r.left - a.left + r.width / 2, r.top - a.top + r.height * 0.35,
        { colours: ['#ffd43b', '#ff922b', '#69db7c', '#4dabf7', '#f783ac'], symbols: ['✦', '★', '✦', '•'], count: 28, spread: r.width * 0.45, fall: 10 });
      await wait(900);
      if (live.on) ileriGoster();
    }
    function ileriGoster() {
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    root.querySelector('.ub-atla')?.addEventListener('click', () => { playCue('tap'); stop(); c.bitti(); });
    function stop() { live.on = false; sus(); ro.disconnect(); document.removeEventListener('keydown', klavye); }
    // the maze: its first word, once the dark has settled
    if (mod === 2) { bar.soru(0); englishUstBar.hazir(root).then(() => setTimeout(komutSoyle, 900)); }
    return stop;
  }

  return { oyna, rozet, LABIRENTLER };
})();
