// Gemi (English for Kids, Ada 2, station konum, its second etap): the compass words north, south, east, west on the open sea.
//   One etap of two stages, as the mole's. The ship (assets/images/english/konum/gemi-<north|south|east|west>.webp, the owner's
//   picture cut in three, west the east one mirrored), seen from above, two masts, floats on a turquoise sea that fills the room;
//   when she sails she leaves a white wake. Soft N, E, S, W letters stand at the sea's edges. Over the sea, a cream sign with the
//   word, big, and 🔊; under it, four ivory compass buttons with brass rims (N / NORTH …, laid out as on a compass) round a little
//   compass whose red and blue needle turns to the button pressed. The keyboard's arrow keys and N, S, E, W work too.
//   - yon: 1, Pusula Gemisi (the tanıtım): the ship turns to the button pressed and sails a step that way (the button's word is said
//     and written big); at the edge she cannot go on. Once every button has been pressed, Next Stage ▶ comes; the child may go on
//     playing. ⏭ Atla goes on at once (this stage only).
//   - yon: 2, Dalgalardan Kaçış: 8 rounds, each word twice, mixed (never the same word twice running). A big cartoon wave rises at
//     the edge opposite the word (east: from the west) and rolls toward the ship, and the voice says the word (written nowhere:
//     the sign shows 🔊 ?; 🔊 says it again, slowly from its second tap). The buttons say nothing here. The right button: the word is
//     written on the sign, the ship turns and sails off, the wave sinks, a dot of the 8 over the sign fills. A wrong one: she shakes,
//     the word is said again; at the second wrong one the right button glows. The wave stops short of the ship and waits: no losing.
//     Each round's first try is saved (c.sonuc(word, right)). After the 8th round, a party, then Next Stage ▶. No Atla.
// englishGemi.oyna(c): c = { stage, yon (1 or 2), baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishGemi.rozet(): the etap's round picture (HTML).
const englishGemi = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/konum/' + name + '.webp?v=1';
  // dx, dy: the way she sails; aci: the needle's angle; tus: the keyboard's keys; harf: the edge letter's place
  const YON = {
    north: { dx: 0, dy: -1, aci: 0, tus: ['ArrowUp', 'n'] },
    east: { dx: 1, dy: 0, aci: 90, tus: ['ArrowRight', 'e'] },
    south: { dx: 0, dy: 1, aci: 180, tus: ['ArrowDown', 's'] },
    west: { dx: -1, dy: 0, aci: 270, tus: ['ArrowLeft', 'w'] }
  };
  const YONLER = ['north', 'south', 'east', 'west'];
  const TUR = 8;
  const ADIM = 0.17, KENAR = 0.16;  // a step of the tanıtım, and how near the edge she may go (parts of the sea)
  const say = (word, yavas = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, yavas) : Promise.resolve(false));
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const BUYUK = w => w.toUpperCase();
  const karistir = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // the 8 rounds: every word twice, never the same word twice running
  function turlar() {
    for (;;) {
      const a = karistir([...YONLER, ...YONLER]);
      if (a.every((w, i) => !i || a[i - 1] !== w)) return a;
    }
  }

  // the little compass (an SVG; its colours are gemi.css's gm-p-* classes): also on Yön Treni's board (app/english/final-tren.js)
  function pusula() {
    const ticks = Array.from({ length: 16 }, (_, i) => {
      const a = i * Math.PI / 8, r1 = i % 4 ? 37 : 33, r2 = 42;
      return '<line x1="' + (Math.sin(a) * r1).toFixed(1) + '" y1="' + (-Math.cos(a) * r1).toFixed(1) + '" x2="' + (Math.sin(a) * r2).toFixed(1) + '" y2="' + (-Math.cos(a) * r2).toFixed(1) + '"/>';
    }).join('');
    return '<svg viewBox="-50 -50 100 100">' +
      '<circle class="gm-p-dis" r="48"/><circle class="gm-p-ic" r="43"/><g class="gm-p-cizgi">' + ticks + '</g>' +
      '<text class="gm-p-harf" y="-23">N</text><text class="gm-p-harf" x="25" y="2">E</text><text class="gm-p-harf" y="27">S</text><text class="gm-p-harf" x="-25" y="2">W</text>' +
      '<g class="gm-ibre"><path class="gm-ibre-k" d="M0 -36 L7 0 H-7 Z"/><path class="gm-ibre-m" d="M0 36 L7 0 H-7 Z"/></g>' +
      '<circle class="gm-p-orta" r="5"/></svg>';
  }

  // the pad: four round compass buttons round a little compass
  function pad() {
    return '<div class="gm-pad">' +
      '<div class="gm-pusula" aria-hidden="true">' + pusula() + '</div>' +
      YONLER.map(w => '<button type="button" class="gm-tus ' + w + '" data-w="' + w + '" aria-label="' + w + '">' +
        '<b lang="en">' + w[0].toUpperCase() + '</b><small lang="en">' + BUYUK(w) + '</small></button>').join('') + '</div>';
  }

  // a cartoon wave, L long and T thick, its crest at the top (toward the ship), its body going down past the edge
  function dalgaSvg(L, T) {
    const n = Math.max(3, Math.round(L / (T * 0.9))), w = L / n;
    const tepe = T * 0.22, cukur = T * 0.42;
    let govde = 'M0 ' + T + ' L0 ' + cukur, kopuk = '', golge = 'M0 ' + T + ' L0 ' + (cukur + T * 0.16), damla = '';
    for (let i = 0; i < n; i++) {
      const x = i * w;
      // a crest that rises, curls forward and falls into the next trough
      govde += ' C' + (x + w * 0.2) + ' ' + cukur + ' ' + (x + w * 0.25) + ' ' + tepe + ' ' + (x + w * 0.55) + ' ' + tepe +
        ' C' + (x + w * 0.85) + ' ' + tepe + ' ' + (x + w * 0.9) + ' ' + (tepe + T * 0.12) + ' ' + (x + w * 0.78) + ' ' + (tepe + T * 0.14) +
        ' C' + (x + w * 0.88) + ' ' + (cukur - T * 0.02) + ' ' + (x + w * 0.95) + ' ' + cukur + ' ' + (x + w) + ' ' + cukur;
      // the white foam on the crest: a cap with a scalloped lower edge
      kopuk += 'M' + (x + w * 0.16) + ' ' + (cukur - T * 0.06) + ' C' + (x + w * 0.24) + ' ' + (tepe + T * 0.02) + ' ' + (x + w * 0.4) + ' ' + (tepe - T * 0.04) + ' ' + (x + w * 0.58) + ' ' + (tepe - T * 0.03) +
        ' C' + (x + w * 0.86) + ' ' + (tepe - T * 0.02) + ' ' + (x + w * 0.93) + ' ' + (tepe + T * 0.12) + ' ' + (x + w * 0.79) + ' ' + (tepe + T * 0.16) +
        ' Q' + (x + w * 0.72) + ' ' + (tepe + T * 0.06) + ' ' + (x + w * 0.62) + ' ' + (tepe + T * 0.12) +
        ' Q' + (x + w * 0.52) + ' ' + (tepe + T * 0.04) + ' ' + (x + w * 0.42) + ' ' + (tepe + T * 0.13) +
        ' Q' + (x + w * 0.32) + ' ' + (tepe + T * 0.07) + ' ' + (x + w * 0.24) + ' ' + (tepe + T * 0.17) + ' Z ';
      golge += ' Q' + (x + w * 0.5) + ' ' + (cukur + T * 0.02) + ' ' + (x + w) + ' ' + (cukur + T * 0.16);
      damla += '<circle cx="' + (x + w * 0.9).toFixed(1) + '" cy="' + (tepe - T * 0.05).toFixed(1) + '" r="' + (T * 0.035).toFixed(1) + '"/>' +
        '<circle cx="' + (x + w * 0.97).toFixed(1) + '" cy="' + (tepe + T * 0.03).toFixed(1) + '" r="' + (T * 0.025).toFixed(1) + '"/>' +
        '<circle cx="' + (x + w * 0.3).toFixed(1) + '" cy="' + (cukur + T * 0.12).toFixed(1) + '" r="' + (T * 0.022).toFixed(1) + '"/>';
    }
    govde += ' L' + L + ' ' + T + ' Z';
    golge += ' L' + L + ' ' + T + ' Z';
    return '<svg viewBox="0 0 ' + L.toFixed(1) + ' ' + T.toFixed(1) + '" width="' + L.toFixed(1) + '" height="' + T.toFixed(1) + '" aria-hidden="true">' +
      '<defs><linearGradient id="gm-dalga-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f86c9"/><stop offset=".55" stop-color="#1b5d9e"/><stop offset="1" stop-color="#123f73"/></linearGradient></defs>' +
      '<path class="gm-d-govde" d="' + govde + '"/><path class="gm-d-golge" d="' + golge + '"/><path class="gm-d-kopuk" d="' + kopuk + '"/>' +
      '<g class="gm-d-damla">' + damla + '</g></svg>';
  }

  function rozet() {
    return '<span class="gm-rozet"><img src="' + RESIM('gemi-north') + '" alt="" draggable="false"></span>';
  }

  function oyna(c) {
    const live = { on: true };
    const mod = c.yon === 2 ? 2 : 1;
    const not = mod === 1 ? '👆 Bir pusula tuşuna bas, gemiyi o yöne götür!' : '🎧 Yönü dinle, gemiyi dalgadan kaçır!';
    c.stage.innerHTML = '<div class="rk gm gm-' + mod + '"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">' + not + '</p></div>' +
      '<div class="gm-alan"><div class="gm-dalgalar"></div>' + (mod === 1 ? '<button type="button" class="rk-atla" aria-label="Atla">Atla »</button>' : '') +
      '<div class="gm-sol"><div class="gm-ust">' +
      (mod === 2 ? '<div class="gm-noktalar" aria-hidden="true">' + '<i></i>'.repeat(TUR) + '</div>' : '') +
      '<div class="gm-tabela"><button type="button" class="gm-hoparlor" aria-label="Tekrar dinle">🔊</button>' +
      '<b class="gm-kelime" lang="en">' + (mod === 1 ? '🧭' : '?') + '</b></div></div>' +
      '<div class="gm-deniz">' +
      '<span class="gm-harf n" aria-hidden="true">N</span><span class="gm-harf e" aria-hidden="true">E</span>' +
      '<span class="gm-harf s" aria-hidden="true">S</span><span class="gm-harf w" aria-hidden="true">W</span>' +
      '<div class="gm-izler"></div>' +
      '<div class="gm-gemi"><div class="gm-salla">' + YONLER.map(w => '<img data-w="' + w + '" src="' + RESIM('gemi-' + w) + '" alt="" draggable="false">').join('') + '</div></div>' +
      '<button type="button" class="rk-ileri gm-ileri" hidden>Next Stage ▶</button></div></div>' +
      pad() + '</div></div>';
    const root = c.stage.querySelector('.gm'), alan = root.querySelector('.gm-alan'), deniz = root.querySelector('.gm-deniz');
    const gemi = root.querySelector('.gm-gemi'), salla = root.querySelector('.gm-salla'), pozlar = [...gemi.querySelectorAll('img')];
    const izler = root.querySelector('.gm-izler'), dalgalar = root.querySelector('.gm-dalgalar');
    const tabela = root.querySelector('.gm-tabela'), kelimeEl = root.querySelector('.gm-kelime'), ileri = root.querySelector('.gm-ileri');
    const ibre = root.querySelector('.gm-ibre'), noktalar = [...root.querySelectorAll('.gm-noktalar i')];
    const tuslar = new Map([...root.querySelectorAll('.gm-tus')].map(b => [b.dataset.w, b]));

    // wide room: the pad goes to the right of the sea
    const ro = new ResizeObserver(() => { alan.classList.toggle('yatay', alan.clientWidth > alan.clientHeight * 1.25); });
    ro.observe(alan);

    /* ---------- the ship ---------- */
    let pos = { x: 0.5, y: 0.5 }, yon = 'north', busy = false, bitti = false, aci = 0;
    const poz = w => { yon = w; for (const p of pozlar) p.classList.toggle('on', p.dataset.w === w); };
    const yerlestir = () => { gemi.style.left = (pos.x * 100) + '%'; gemi.style.top = (pos.y * 100) + '%'; };
    // the needle: to the button's way, the short way round
    const ibreCevir = w => {
      let d = ((YON[w].aci - aci) % 360 + 540) % 360 - 180;
      aci += d;
      ibre.style.transform = 'rotate(' + aci + 'deg)';
    };
    // she turns: the new picture, a little swing
    const don = w => {
      if (w === yon) return;
      poz(w);
      salla.animate([{ transform: 'rotate(-8deg) scale(.92)' }, { transform: 'rotate(0) scale(1)' }], { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    };
    // the white wake, from where she was to where she goes, then it fades
    function iz(from, to, ms) {
      const r = deniz.getBoundingClientRect();
      let x1 = from.x * r.width, y1 = from.y * r.height, x2 = to.x * r.width, y2 = to.y * r.height;
      const len = Math.hypot(x2 - x1, y2 - y1);
      if (len < 2) return;
      // it starts behind her stern, not under her
      const g = (pozlar.find(p => p.classList.contains('on')) || gemi).getBoundingClientRect(), h = Math.min(g.width, g.height) * 0.7;
      const ux = (x2 - x1) / len, uy = (y2 - y1) / len, geri = Math.max(g.width, g.height) * 0.42;
      x1 -= ux * geri; y1 -= uy * geri; x2 -= ux * geri * 0.6; y2 -= uy * geri * 0.6;
      const el = document.createElement('i');
      el.className = 'gm-iz';
      Object.assign(el.style, { left: x1 + 'px', top: (y1 - h / 2) + 'px', width: Math.hypot(x2 - x1, y2 - y1) + 'px', height: h + 'px',
        transform: 'rotate(' + Math.atan2(y2 - y1, x2 - x1) + 'rad)' });
      izler.append(el);
      el.animate([{ scale: '0 1' }, { scale: '1 1' }], { duration: ms, easing: 'ease-in-out', fill: 'forwards' });
      el.animate([{ opacity: 1 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }], { duration: ms + 2200, fill: 'forwards' }).onfinish = () => el.remove();
    }
    // she sails to a place of the sea
    async function yelken(to, ms = 620) {
      iz(pos, to, ms);
      gemi.style.transitionDuration = ms + 'ms';
      pos = { ...to };
      yerlestir();
      await wait(ms);
    }
    // she cannot go that way: a little push toward it and back
    const kenarSalla = w => {
      const d = YON[w];
      salla.animate([{ translate: '0 0' }, { translate: (d.dx * 10) + '% ' + (d.dy * 10) + '%' }, { translate: '0 0' }, { translate: (d.dx * 4) + '% ' + (d.dy * 4) + '%' }, { translate: '0 0' }], { duration: 420, easing: 'ease-out' });
    };
    // a wrong button: she rocks from side to side
    const hayir = () => salla.animate([{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '-4deg' }, { rotate: '0deg' }], { duration: 460, easing: 'ease-out' });
    function kopuk(x, y, count = 8, symbols = null, colours = ['#ffffff', '#e3fafc', '#c5f6fa']) {
      const r = deniz.getBoundingClientRect(), a = alan.getBoundingClientRect();
      ingilizceOyunlari.parca.pieces(alan, r.left - a.left + x * r.width, r.top - a.top + y * r.height,
        { colours, symbols, count, spread: Math.min(r.width, r.height) * 0.22, size: 9, fall: 14 });
    }
    poz('north'); yerlestir();

    /* ---------- the sign ---------- */
    const yaz = (text, dogru = false) => {
      kelimeEl.textContent = text;
      tabela.classList.toggle('dogru', dogru);
      tabela.classList.remove('yeni'); void tabela.offsetWidth; tabela.classList.add('yeni');
    };

    /* ---------- the buttons ---------- */
    const ipucu = w => { for (const [k, b] of tuslar) b.classList.toggle('ipucu', k === w); };
    function basildi(w) {
      const b = tuslar.get(w);
      b.classList.remove('basildi'); void b.offsetWidth; b.classList.add('basildi');
      if (mod === 1) tanitim(w); else kacis(w);
    }
    for (const [w, b] of tuslar) b.onclick = () => { if (live.on) basildi(w); };
    const klavye = e => {
      if (!live.on || !root.isConnected || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const w = YONLER.find(y => YON[y].tus.includes(k));
      if (!w) return;
      e.preventDefault();
      basildi(w);
    };
    document.addEventListener('keydown', klavye);

    /* ---------- Pusula Gemisi: she sails where the child presses ---------- */
    const basilan = new Set();
    let son = null;
    async function tanitim(w) {
      son = w;
      yaz(BUYUK(w));
      sus(); say(w);
      ibreCevir(w);
      basilan.add(w);
      tuslar.get(w).classList.add('denendi');
      if (basilan.size === YONLER.length && ileri.hidden) setTimeout(() => { if (live.on) ileriGoster(); }, 700);
      if (busy) return;
      const d = YON[w], to = { x: pos.x + d.dx * ADIM, y: pos.y + d.dy * ADIM };
      don(w);
      if (to.x < KENAR - 0.001 || to.x > 1 - KENAR + 0.001 || to.y < KENAR - 0.001 || to.y > 1 - KENAR + 0.001) {
        playCue('retry', { gain: 0.3 }); kenarSalla(w); return;
      }
      busy = true;
      playCue('tap', { gain: 0.3 });
      await yelken(to);
      busy = false;
    }

    /* ---------- Dalgalardan Kaçış: a wave from the other side, the voice says the way ---------- */
    const sira = mod === 2 ? turlar() : [];
    let tur = 0, yanlis = 0, tekrar = 0, dalga = null;
    const hedef = () => sira[tur];
    async function komutSoyle(yavas = false) {
      if (!live.on || bitti || mod !== 2) return;
      sus();
      await say(hedef(), yavas);
    }
    // the wave: a band along the edge opposite the word, its crest toward the ship
    function dalgaGetir(w) {
      // (in the whole sea's room: the wave comes from the screen's edge, behind the sign and the pad)
      const a = alan.getBoundingClientRect(), r = deniz.getBoundingClientRect(), W = a.width, H = a.height;
      const gx = r.left - a.left + pos.x * r.width, gy = r.top - a.top + pos.y * r.height;  // the ship
      const yatay = w === 'north' || w === 'south';     // the wave lies along the top or the bottom edge
      const L = (yatay ? W : H) + 40, T = Math.min(r.width, r.height) * 0.32;
      const el = document.createElement('div');
      el.className = 'gm-dalga';
      el.innerHTML = dalgaSvg(L, T);
      // north: from the bottom (crest up); south: from the top; east: from the left; west: from the right
      const rot = { north: 0, south: 180, east: 90, west: -90 }[w];
      // where the crest's middle starts (just inside the edge) and where it stops (short of the ship)
      // (the picture she shows now: the box is square, the ship is long and narrow)
      const g = (pozlar.find(p => p.classList.contains('on')) || gemi).getBoundingClientRect(), yari = (yatay ? g.height : g.width) / 2;
      // (p: where the box's crest side is; the white crests stand about 0.2 T inside it)
      const ic = T * 0.2, ara = yari + T * 0.05;
      let bas, dur;
      if (w === 'north') { bas = { x: W / 2, y: H - ic }; dur = { x: W / 2, y: gy + ara }; }
      if (w === 'south') { bas = { x: W / 2, y: ic }; dur = { x: W / 2, y: gy - ara }; }
      if (w === 'east') { bas = { x: ic, y: H / 2 }; dur = { x: gx - ara, y: H / 2 }; }
      if (w === 'west') { bas = { x: W - ic, y: H / 2 }; dur = { x: gx + ara, y: H / 2 }; }
      // the box's centre is T/2 behind its crest side
      const sin = Math.round(Math.sin(rot * Math.PI / 180)), cos = Math.round(Math.cos(rot * Math.PI / 180));
      const merkez = p => ({ x: p.x - sin * T / 2, y: p.y + cos * T / 2 });
      const tf = (p, extra = '') => 'translate(' + (merkez(p).x - L / 2).toFixed(1) + 'px,' + (merkez(p).y - T / 2).toFixed(1) + 'px) rotate(' + rot + 'deg)' + extra;
      Object.assign(el.style, { width: L + 'px', height: T + 'px' });
      dalgalar.append(el);
      // it swells up at the edge, then rolls in and stops short of the ship
      el.animate([{ transform: tf(bas, ' scaleY(.25)'), opacity: 0 }, { transform: tf(bas, ' scaleY(1)'), opacity: 1 }], { duration: 650, easing: 'ease-out', fill: 'forwards' });
      const gel = el.animate([{ transform: tf(bas) }, { transform: tf(dur) }], { duration: 4200, delay: 650, easing: 'cubic-bezier(.35,.1,.45,1)', fill: 'forwards' });
      return { el, gel };
    }
    function dalgaBatir(d) {
      if (!d) return;
      d.gel.pause();
      const now = getComputedStyle(d.el).transform;
      d.el.getAnimations().forEach(a => a.cancel());
      d.el.style.transform = now;
      d.el.animate([{ opacity: 1, filter: 'none' }, { opacity: 0, filter: 'blur(3px)' }], { duration: 700, easing: 'ease-in', fill: 'forwards' }).onfinish = () => d.el.remove();
    }
    async function turBasla() {
      if (!live.on) return;
      yanlis = 0; tekrar = 0;
      noktalar.forEach((n, i) => n.classList.toggle('simdi', i === tur));
      yaz('?');
      dalga = dalgaGetir(hedef());
      playCue('splash', { gain: 0.3 });
      await wait(550);
      if (!live.on) return;
      busy = false;
      komutSoyle();
    }
    async function kacis(w) {
      if (busy || bitti) return;
      const h = hedef();
      if (w !== h) {
        if (!yanlis) c.sonuc?.(h, false);
        yanlis++;
        busy = true;
        playCue('retry', { gain: 0.4 });
        hayir();
        await wait(600);
        if (!live.on) return;
        if (yanlis >= 2) ipucu(h);
        busy = false;
        komutSoyle();
        return;
      }
      if (!yanlis) c.sonuc?.(h, true);
      busy = true;
      ipucu(null);
      yaz(BUYUK(h), true);
      ibreCevir(h);
      playCue('correct', { gain: 0.45 });
      noktalar[tur]?.classList.add('dolu');
      noktalar[tur]?.classList.remove('simdi');
      // she turns and sails off, the wave sinks behind her
      don(h);
      const d = YON[h];
      dalgaBatir(dalga); dalga = null;
      const to = { x: Math.min(1 - KENAR, Math.max(KENAR, 0.5 + d.dx * 0.32)), y: Math.min(1 - KENAR, Math.max(KENAR, 0.5 + d.dy * 0.3)) };
      await yelken(to, 900);
      if (!live.on) return;
      kopuk(pos.x, pos.y, 10, ['✦', '•', '✦'], ['#ffffff', '#ffe066', '#c5f6fa']);
      await wait(500);
      if (!live.on) return;
      tur++;
      if (tur >= TUR) { final(); return; }
      // back to the middle of the sea for the next wave
      await gemi.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, fill: 'forwards' }).finished;
      if (!live.on) return;
      gemi.style.transitionDuration = '0ms';
      pos = { x: 0.5, y: 0.5 }; yerlestir();
      void gemi.offsetWidth;
      gemi.getAnimations().forEach(a => a.cancel());
      gemi.animate([{ opacity: 0, scale: '.7' }, { opacity: 1, scale: '1' }], { duration: 380, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      await wait(450);
      turBasla();
    }
    // 🔊: Pusula Gemisi says the last word again; Dalgalardan Kaçış the round's word, slowly from the second tap on
    root.querySelector('.gm-hoparlor').addEventListener('click', () => {
      playCue('tap', { gain: 0.3 });
      if (mod === 1) { if (son) { sus(); say(son); } return; }
      if (!bitti) komutSoyle(++tekrar >= 2);
    });

    /* ---------- the end of the rounds ---------- */
    async function final() {
      bitti = true; busy = true;
      ipucu(null);
      noktalar.forEach(n => n.classList.remove('simdi'));
      gemi.style.transitionDuration = '1100ms';
      pos = { x: 0.5, y: 0.5 }; yerlestir();
      poz('north');
      await wait(900);
      if (!live.on) return;
      playCue('island', { gain: 0.7 });
      gemi.classList.add('sevinc');
      const r = deniz.getBoundingClientRect(), a = alan.getBoundingClientRect();
      ingilizceOyunlari.parca.pieces(alan, r.left - a.left + r.width / 2, r.top - a.top + r.height * 0.4,
        { colours: ['#ffd43b', '#ff922b', '#69db7c', '#4dabf7', '#f783ac'], symbols: ['✦', '★', '✦', '•'], count: 28, spread: r.width * 0.45, fall: 10 });
      await wait(900);
      if (live.on) ileriGoster();
    }
    function ileriGoster() {
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    root.querySelector('.rk-atla')?.addEventListener('click', () => { playCue('tap'); stop(); c.bitti(); });
    function stop() { live.on = false; sus(); ro.disconnect(); document.removeEventListener('keydown', klavye); }
    if (mod === 2) { busy = true; setTimeout(turBasla, 700); }
    return stop;
  }

  return { oyna, rozet, pusula };
})();
