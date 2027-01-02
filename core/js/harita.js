// Keşif Haritası: the islands of the 1st to 4th grades as one map in three levels, like Elif Ba Adası's map
// (islands/elif-ba/map.js) is for preschool:
//  1. The bays (koylar), one for every subject of the player's grade: Çarpım Koyu, Din Bilgisi Koyu …
//  2. A bay: its islands (adalar) joined by bridges. Çarpım Koyu's six islands are its timed rounds; a question
//     island's are the textbook's units, the extras and the mock exam.
//  3. An island: its stations (duraklar) along a path. Tapping one opens its game.
// Tapping a bay or an island zooms into it, ‹ zooms back out. The player's own icon stands where they are and
// walks on to the next station, or the next island, when one is done.
//
// Each subject registers its bay with kesifHaritasi.koy({...}) and the map asks it what is open every time it
// draws (so it never keeps its own copy of the progress):
//   id, kart     the bay's id and the catalog card whose data-grades say which grades see it
//   ad, lead     the bay's name and what is learned there; simge: its sign; tema: carpim | matematik | turkce | din | fen | sosyal | ingilizce | genel
//   hazirla()    load the active player's progress (called before anything else is asked)
//   adalar()     [{ ad, kisa, simge, resim?, durum, not }]: durum is done | now | open | locked (resim: a picture in place of the sign)
//   duraklar(k)  the stations of island k: [{ simge, resim?, ad, etiket, durum, not }] (resim: a picture in place of the sign)
//   ac(k, n)     open the game of station n of island k
//   kilit(k)     what to say when a locked island is tapped
//   panel(level, k)  a node shown under the map: what to do next, progress, notes
//   yakinda()    true while the bay has nothing to play yet: it says "Yakında" instead of its island count
//   araclar      true: the header's Çarpım tools (statistics, stars) are shown inside the bay
const kesifHaritasi = (() => {
  const { r1, curve, pathOf, palm, lighthouse, rainbow, boat, moon, sun, gulls, cloud, twinkle, mosque, clockTower, waves, sea, compass, whale } = haritaSanat;
  const W = 400, H = 680;
  const calm = { matches: false };
  const pct = (v, of) => (v / of * 100).toFixed(2) + '%';
  const spot = ([x, y]) => ({ left: pct(x, W), top: pct(y, H) });
  const wait = ms => new Promise(resolve => setTimeout(resolve, calm.matches ? 0 : ms));
  const esc = text => String(text ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const defs = [];
  let list = [];                  // the bays of the player's grade
  let level = 'koylar', bay = 0, isle = 0, owner = null;
  const at = new Map();           // the island the player stands on in each bay (bay id → island)
  const seen = new Map();         // the states a place had when it was last drawn
  let moving = false;

  /* ---------- Layout ---------- */
  // (the 400 × 680 point a bay's zoom starts from; the harbour itself is laid out in CSS, see baysScene)
  const bayAt = (b, n) => n === 1 ? [200, 330] : [b % 2 ? 292 : 108, Math.round(540 - b * 395 / (n - 1))];
  // A bay's islands snake up in rows of three, from the bottom left.
  function islePlaces(count) {
    const rows = Math.ceil(count / 3), gap = rows > 1 ? Math.min(185, 440 / (rows - 1)) : 0, bottom = 400 + gap * (rows - 1) / 2;
    return Array.from({ length: count }, (_, n) => {
      const row = Math.floor(n / 3), col = n % 3;
      return [[78, 200, 322][row % 2 ? 2 - col : col], Math.round(bottom - row * gap + (col === 1 ? -24 : 10))];
    });
  }
  // An island's stations zigzag up its path.
  function stationPlaces(count) {
    const span = Math.min(400, (count - 1) * 100);
    return Array.from({ length: count }, (_, n) => count === 1 ? [200, 420] :
      [n % 2 ? 280 : 120, Math.round(400 + span / 2 - n * span / (count - 1))]);
  }
  const ISLAND = 'M200 150C292 148 356 204 360 298C364 378 372 468 336 550C302 626 236 654 176 650C110 646 52 608 40 530C28 448 46 378 42 308C38 218 108 152 200 150Z';
  const seas = {
    carpim: ['#8fe3ee', '#62c9dd', '#3cb0c8'], din: ['#a6ecdf', '#6fd2d0', '#35adbf'],
    fen: ['#6c6fbf', '#5aa9d6', '#3cb0c8'], sosyal: ['#b5eccb', '#62c9c4', '#2f9fb8'], ingilizce: ['#c9e4ff', '#7cc0ec', '#3a96c8'],
    genel: ['#ffe2b8', '#8fd8e4', '#3aa6c4'], matematik: ['#d6f5c9', '#7fd3c8', '#3a9fbf'], turkce: ['#ffdbe7', '#8fd0e8', '#3a9fc4'],
    duello: ['#ffe6b8', '#7fd0dc', '#2f95b5']
  };
  const sparkles = points => '<g class="map-sparkles" fill="#fff">' + points.map(twinkle).join('') + '</g>';

  /* ---------- Level 1: the bays ---------- */
  /* Keşif Limanı: the bays as painted island dioramas (assets/images/liman/koyler/), joined by a dashed sea route,
     with Akvaryum İskelesi as the last stop. Under 1024px the islands snake down the page (2–3 on a phone screen);
     from 1024px they stand on one 16:9 panorama that never scrolls, at the places PANORAMA gives for their count. */
  const KOY_RESIM = { genel: 'genel-kultur', matematik: 'matematik', carpim: 'carpim', turkce: 'turkce', fen: 'fen-bilimleri',
    sosyal: 'sosyal-bilgiler', din: 'din-bilgisi', ingilizce: 'ingilizce', 'elif-ba': 'elif-ba', akvaryum: 'akvaryum', duello: 'duello' };
  const koyResim = tema => 'assets/images/liman/koyler/koy-' + (KOY_RESIM[tema] || 'genel-kultur') + '.webp';
  const ORTAK = 'assets/images/genel-kultur/harita-ortak/';
  // v2 non-overlapping archipelago [x %, y %] on desktop/webOS:
  // slot 0 is the featured center island (Genel Kültür Koyu), last slot is Akvaryum İskelesi at bottom-right.
  const PANORAMA = {
    1: [[50, 52]],
    2: [[36, 52], [68, 56]],
    3: [[50, 50], [20, 34], [82, 76]],
    4: [[50, 50], [20, 30], [20, 74], [83, 78]],
    5: [[50, 50], [19, 30], [19, 74], [78, 28], [83, 79]],
    6: [[50, 50], [19, 28], [19, 74], [76, 26], [48, 82], [83, 79]],
    7: [[50, 50], [17, 27], [17, 75], [72, 24], [85, 49], [48, 83], [83, 80]],
    8: [[50, 50], [17, 26], [36, 22], [72, 24], [85, 50], [17, 74], [48, 83], [83, 80]],
    9: [[50, 52], [17, 23], [50, 22], [82, 23], [17, 52], [83, 52], [18, 81], [50, 82], [83, 81]],
    10: [[50, 52], [14, 23], [38, 22], [62, 22], [85, 23], [14, 52], [86, 52], [20, 81], [52, 82], [84, 81]],
    11: [[50, 52], [13, 22], [35, 21], [65, 21], [87, 22], [13, 52], [87, 52], [16, 81], [39, 82], [62, 82], [85, 81]]
  };
  // [file, x%, y%, widthPx, kind, mobileX%, mobileSlotPos, mobileWidthPx, animDelay]
  const SUSLER = [
    ['sus-balina.webp', 67, 40, 82, 'whale', 16, 1.50, 68, '-0.3s'],
    ['sus-samandira-sari.webp', 31, 40, 38, 'buoy', 14, 3.55, 34, '-0.6s'],
    ['sus-samandira-kirmizi.webp', 69, 62, 36, 'buoy', 86, 4.55, 34, '-2.1s'],
    ['sus-yelkenli.webp', 32, 67, 56, 'boat', 84, 2.52, 48, '-1.2s'],
    ['sus-deniz-kayasi.webp', 5, 67, 54, 'rock'],
    ['sus-palmiyeli-kaya.webp', 95, 37, 52, 'rock']
  ];
  // Guaranteed zero-overlap desktop [x%, y%] positions for every bay count n = 1..10
  // (Order matches SUSLER: whale, yellow buoy, red buoy, sailboat, sea rock, palm rock)
  const SUS_PANORAMA = {
    1:  [[67, 40], [31, 40], [69, 62], [31, 66], [5, 66], [95, 36]],
    2:  [[67, 26], [15, 52], [83, 78], [49, 82], [5, 66], [95, 36]],
    3:  [[71, 40], [15, 62], [49, 86], [29, 66], [5, 66], [95, 36]],
    4:  [[71, 40], [8, 52],  [69, 56], [49, 86], [5, 66], [95, 36]],
    5:  [[69, 54], [33, 40], [69, 68], [33, 66], [5, 66], [95, 36]],
    6:  [[69, 52], [33, 40], [69, 66], [33, 66], [5, 66], [95, 36]],
    7:  [[32, 51], [11, 50], [68, 60], [31, 70], [5, 68], [94, 24]],
    8:  [[32, 51], [11, 50], [68, 60], [31, 70], [5, 68], [94, 26]],
    9:  [[67, 40], [31, 40], [69, 62], [31, 66], [5, 66], [95, 36]],
    10: [[67, 44], [31, 42], [69, 62], [33, 66], [5, 72], [95, 74]],
    11: [[67, 44], [31, 42], [69, 62], [33, 66], [5, 72], [95, 74]]
  };
  // [x%, y%, mobileX%, mobileY%, sizePx, durSec, delaySec]
  const PARILTILAR = [
    [24, 36, 18, 12, 16, 4.2, -0.4],
    [74, 31, 84, 15, 14, 4.8, -1.9],
    [39, 64, 20, 41, 18, 4.5, -3.1],
    [64, 73, 82, 57, 15, 5.1, -1.2],
    [10, 68, 16, 76, 14, 4.3, -2.7],
    [91, 37, 85, 86, 16, 4.9, -0.9]
  ];
  const MARTILAR = [
    { top: 10, mtop: 7, dur: 29, delay: -8, scale: 1, rev: false },
    { top: 28, mtop: 38, dur: 37, delay: -21, scale: 0.82, rev: true },
    { top: 69, mtop: 74, dur: 43, delay: -14, scale: 0.76, rev: false }
  ];
  const martiSvg = '<svg viewBox="0 0 46 22" width="46" height="22" fill="none" aria-hidden="true">' +
    '<path d="M3 14q7-8 14 0q7-8 14 0" stroke="#fffaf0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M23 7q5-6 10 0q5-6 10 0" stroke="#fffaf0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".82"/></svg>';
  const yildizlar = n => '<span class="ba-koy-stars" aria-hidden="true">' + [0, 1, 2].map(i =>
    '<img src="' + ORTAK + (i < n ? 'yildiz-altin' : 'yildiz-bos') + '.webp" width="64" height="64" alt="" decoding="async">').join('') + '</span>';
  function limanDugumu(cls, b, tema, ad, extra, i, n, hero) {
    const [x, y] = (PANORAMA[n] || PANORAMA[10])[i] || [50, 50];
    return '<button type="button" class="' + cls + (hero ? ' is-hero' : '') + '"' + (hero ? ' data-featured="true"' : '') +
      (b === null ? '' : ' data-b="' + b + '" data-cue') + ' style="--n:' + i + ';--x:' + x + '%;--y:' + y + '%">' +
      '<img class="ba-koy-hale" src="' + ORTAK + 'aktif-hale.webp" alt="" aria-hidden="true" decoding="async">' +
      '<img class="ba-koy-art" src="' + koyResim(tema) + '" width="512" height="512" alt="" decoding="async" loading="' + (i < 4 ? 'eager' : 'lazy') + '" draggable="false">' +
      '<span class="ba-koy-sign"><span class="kh-bay-name"><i class="kh-badge" aria-hidden="true"></i>' + esc(ad) + '</span>' + extra + '</span></button>';
  }
  function baysScene() {
    // Deduplicate by tema so no bay ever appears twice (even in dev/admin profiles)
    const seenTema = new Set();
    const uniqueIdx = [];
    list.forEach((d, b) => {
      const key = d.tema || d.id;
      if (!seenTema.has(key)) { seenTema.add(key); uniqueIdx.push(b); }
    });
    const elifCard = $('elif-card');
    const hasElif = !!(elifCard && availableForPlayer(elifCard));
    const n = uniqueIdx.length + (hasElif ? 1 : 0) + 1;
    const size = n <= 4 ? 'l' : n <= 7 ? 'm' : n <= 8 ? 's' : 'xs';
    // Feature Genel Kültür Koyu as the central hero island when present; else first bay.
    const heroPos = Math.max(0, uniqueIdx.findIndex(b => list[b].tema === 'genel'));
    const heroB = uniqueIdx[heroPos];
    const order = [heroB, ...uniqueIdx.filter(b => b !== heroB)];
    const propSpots = SUS_PANORAMA[n] || SUS_PANORAMA[9];
    const propsHtml = SUSLER.map(([f, x, y, w, kind, mx, mSlot, mw, delay], idx) => {
      const [px, py] = propSpots[idx] || [x, y];
      const showMob = mx != null && (n >= Math.ceil(mSlot) || kind === 'whale' || kind === 'boat');
      const my = showMob ? Math.min(88, Math.max(14, Math.round((mSlot / Math.max(2.6, n)) * 100))) : null;
      const mobileStyle = showMob ? ';--mx:' + mx + '%;--my:' + my + '%;--mw:' + mw + 'px' : '';
      const style = '--px:' + px + '%;--py:' + py + '%;--pw:' + w + 'px' + mobileStyle + (delay ? ';--d:' + delay : '');
      const hasMob = showMob ? ' is-mobile-ok' : '';
      if (kind === 'whale' || kind === 'boat' || kind === 'buoy') {
        const spray = kind === 'whale' ? '<span class="ba-whale-spray" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>' : '';
        return '<button type="button" class="ba-sea-prop is-interactive is-' + kind + hasMob + '" data-prop="' + kind + '" data-cue tabindex="-1" aria-hidden="true" style="' + style + '">' +
          '<span class="ba-prop-wake" aria-hidden="true"></span>' + spray +
          '<img src="assets/images/liman/susler/' + f + '" width="' + w + '" height="' + (kind === 'whale' ? Math.round(w * 0.73) : w) + '" alt="" decoding="async" draggable="false"></button>';
      }
      return '<img class="ba-sea-prop is-rock' + hasMob + '" src="assets/images/liman/susler/' + f + '" width="' + w + '" height="' + w + '" alt="" aria-hidden="true" decoding="async" draggable="false" style="' + style + '">';
    }).join('');
    const glintsHtml = PARILTILAR.map(([x, y, mx, my, s, dur, del]) =>
      '<img class="ba-sea-glint" src="assets/images/genel-kultur/harita-svg/parilti-yildiz.svg" width="' + s + '" height="' + s + '" alt="" aria-hidden="true" decoding="async" draggable="false" style="--gx:' + x + '%;--gy:' + y + '%;--gmx:' + mx + '%;--gmy:' + my + '%;--gs:' + s + 'px;--gdur:' + dur + 's;--gdel:' + del + 's">').join('');
    const gullsHtml = MARTILAR.map(g =>
      '<span class="ba-sea-gull' + (g.rev ? ' is-rev' : '') + '" aria-hidden="true" style="--gt:' + g.top + '%;--gmt:' + g.mtop + '%;--gd:' + g.dur + 's;--gdelay:' + g.delay + 's;--gsc:' + g.scale + '">' + martiSvg + '</span>').join('');
    const decorHtml = '<div class="ba-sea-decor" aria-hidden="true">' + glintsHtml + gullsHtml + propsHtml + '</div>';
    const tekneHtml = '<img class="lg-tekne" src="' + ORTAK + 'bilge-tekne.webp" width="128" height="128" alt="" aria-hidden="true" decoding="async" draggable="false">';
    return '<div class="lg-liman" data-boy="' + size + '" data-sayi="' + n + '"><svg class="lg-rota" aria-hidden="true"><path/></svg>' +
      decorHtml +
      order.map((b, slot) => limanDugumu('kh-bay ba-koy-node', b, list[b].tema, list[b].ad, yildizlar(0) + '<em></em>', slot, n, slot === 0 && n >= 3)).join('') +
      (hasElif ? limanDugumu('ba-koy-node lg-elif', null, 'elif-ba', 'Elif Ba Adası', yildizlar(0) + '<em></em>', uniqueIdx.length, n, false) : '') +
      limanDugumu('ba-koy-node lg-akvaryum', null, 'akvaryum', 'Akvaryum İskelesi', '<em></em>', uniqueIdx.length + (hasElif ? 1 : 0), n, false) +
      tekneHtml + me() + '</div>';
  }
  // Organic dashed sea currents between islands, measured from where the islands really stand (any screen size).
  let rotaGozcu = null, gorunurGozcu = null;
  function rotaCiz() {
    const liman = host && host.querySelector('.lg-liman');
    if (!liman || sceneOf('koylar').hidden) return;
    const box = liman.getBoundingClientRect();
    if (!box.width) return;
    const pts = [...liman.querySelectorAll('.ba-koy-node')].map(node => {
      const img = node.querySelector('.ba-koy-art') || node;
      if (getComputedStyle(node).position === 'absolute') {
        return [node.offsetLeft, node.offsetTop - node.offsetHeight / 2 + img.offsetTop + img.offsetHeight * .58];
      }
      return [node.offsetLeft + img.offsetLeft + img.offsetWidth / 2, node.offsetTop + img.offsetTop + img.offsetHeight * .58];
    });
    const svg = liman.querySelector('.lg-rota');
    const w = Math.round(liman.clientWidth || box.width), h = Math.round(liman.scrollHeight || box.height);
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('width', w);
    svg.setAttribute('height', h);
    const arc = ([x1, y1], [x2, y2], bow = 0.22) => {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      const dx = x2 - x1, dy = y2 - y1;
      const cx = mx - dy * bow, cy = my + dx * bow;
      return 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    };
    let d = '';
    if (window.innerWidth >= 1024 && pts.length >= 3) {
      // Archipelago currents: gentle curved routes connecting the outer ring around the hero + spokes to the hero
      const hero = pts[0], outer = pts.slice(1);
      const ring = outer.map((p, idx) => ({ p, a: Math.atan2(p[1] - hero[1], p[0] - hero[0]), idx })).sort((u, v) => u.a - v.a);
      const segs = [];
      for (let i = 0; i < ring.length; i++) {
        const cur = ring[i].p, nxt = ring[(i + 1) % ring.length].p;
        segs.push(arc(cur, nxt, 0.14));
      }
      // 3 graceful spokes from the hero island to left, top-right, and Akvaryum (bottom-right)
      if (ring.length >= 3) {
        segs.push(arc(hero, outer[0], -0.18));
        segs.push(arc(hero, outer[outer.length - 1], 0.16));
        if (outer.length >= 4) segs.push(arc(hero, outer[Math.floor(outer.length / 2)], -0.15));
      }
      d = segs.join('');
    } else {
      d = pts.map(([x, y], i) => {
        if (!i) return 'M' + x.toFixed(1) + ' ' + y.toFixed(1);
        const [px, py] = pts[i - 1], my = (py + y) / 2;
        return 'C' + px.toFixed(1) + ' ' + my.toFixed(1) + ' ' + x.toFixed(1) + ' ' + my.toFixed(1) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1);
      }).join('');
    }
    svg.querySelector('path').setAttribute('d', d);
  }
  function limanGozle() {
    const liman = host.querySelector('.lg-liman');
    if (!liman) return;
    if (window.ResizeObserver) {
      rotaGozcu?.disconnect();
      rotaGozcu = new ResizeObserver(() => requestAnimationFrame(rotaCiz));
      rotaGozcu.observe(liman);
    }
    // islands out of sight pause their animations (a long phone harbour, a TV)
    if (window.IntersectionObserver) {
      gorunurGozcu?.disconnect();
      gorunurGozcu = new IntersectionObserver(entries => entries.forEach(e => e.target.setAttribute('data-offscreen', String(!e.isIntersecting))), { rootMargin: '80px' });
      liman.querySelectorAll('.ba-koy-node').forEach(node => gorunurGozcu.observe(node));
    }
    const akv = liman.querySelector('.lg-akvaryum');
    akv.setAttribute('aria-label', 'Akvaryum İskelesi');
    akv.onclick = () => $('aquarium-button').click();
    const elif = liman.querySelector('.lg-elif');
    if (elif) {
      elif.setAttribute('aria-label', 'Elif Ba Adası');
      elif.onclick = () => $('elif-card').click();
    }
    const decor = liman.querySelector('.ba-sea-decor');
    const spawnRipple = (x, y, large = false) => {
      if (!decor) return;
      const active = decor.querySelectorAll('.ba-sea-ripple');
      if (active.length >= 6) active[0].remove();
      const ring = document.createElement('span');
      ring.className = 'ba-sea-ripple' + (large ? ' is-large' : '');
      ring.style.left = Math.round(x) + 'px';
      ring.style.top = Math.round(y) + 'px';
      ring.innerHTML = '<i></i>';
      decor.append(ring);
      setTimeout(() => ring.remove(), 860);
    };
    liman.querySelectorAll('.ba-sea-prop.is-interactive').forEach(prop => {
      let timer = 0, splashTimer = 0;
      prop.onclick = e => {
        e.stopPropagation();
        const kind = prop.dataset.prop;
        const rLiman = liman.getBoundingClientRect();
        const rProp = prop.getBoundingClientRect();
        const cx = rProp.left - rLiman.left + rProp.width / 2;
        const cy = rProp.top - rLiman.top + rProp.height * 0.72;
        spawnRipple(cx, cy, true);
        clearTimeout(timer);
        clearTimeout(splashTimer);
        if (kind === 'whale') {
          prop.classList.remove('is-leaping');
          void prop.offsetWidth;
          prop.classList.add('is-leaping');
          playCue('splash', { gain: 0.56, rate: 0.94 });
          splashTimer = setTimeout(() => {
            if (!prop.isConnected) return;
            spawnRipple(cx + 22, cy + 4, true);
            playCue('splash', { gain: 0.44, rate: 1.18 });
          }, 720);
          timer = setTimeout(() => prop.classList.remove('is-leaping'), 1390);
          return;
        }
        prop.classList.remove('is-reacting');
        void prop.offsetWidth;
        prop.classList.add('is-reacting');
        timer = setTimeout(() => prop.classList.remove('is-reacting'), 980);
        if (kind === 'boat') playCue('splash', { gain: 0.42, rate: 1.04 });
        else playCue('pop', { gain: 0.44, rate: 1.08 });
      };
    });
    liman.onclick = e => {
      if (e.target.closest('.ba-koy-node, .ba-sea-prop')) return;
      const r = liman.getBoundingClientRect();
      spawnRipple(e.clientX - r.left, e.clientY - r.top, false);
      playCue('tap', { gain: 0.24, rate: 0.88 + Math.random() * 0.22 });
    };
    requestAnimationFrame(rotaCiz);
  }

  /* ---------- Level 2: a bay and its islands ---------- */
  function isleArt(def, [x, y], k) {
    const flip = k % 2 ? ' scale(-1 1)' : '';
    const extra = { din: k % 3 === 1 ? moon(-34, -34, .55) : '', fen: k % 3 === 2 ? twinkle([-30, -36], k) : '', carpim: k % 3 === 2 ? gulls(-18, -40, .8) : '', sosyal: '', ingilizce: k % 3 === 1 ? gulls(-18, -40, .8) : '', genel: k % 2 ? sun(-30, -36, .5) : '', matematik: k % 3 === 2 ? twinkle([-30, -36], k) : '', turkce: k % 3 === 1 ? gulls(-18, -40, .8) : '' }[def.tema] || '';
    return '<g class="kh-isle-art" data-k="' + k + '" transform="translate(' + x + ' ' + y + ')"><g class="kh-isle-in" style="--n:' + k + '">' +
      '<ellipse class="kh-halo" rx="58" ry="36" fill="none" stroke="#ffe38a" stroke-width="5"/>' +
      '<ellipse rx="55" ry="33" fill="#a8ecf2" opacity=".75"/><ellipse rx="45" ry="26" fill="#f3d892"/>' +
      '<g transform="' + flip.trim() + '"><path d="M-32-4C-28-19 0-24 19-17c13 6 9 17-6 19C-8 5-34 7-32-4Z" fill="#9fd88a"/>' + palm(24, -10, .9) + '</g>' + extra + '</g></g>';
  }
  function bayScene(def) {
    const islands = def.adalar(), spots = islePlaces(islands.length);
    const headlands = '<g><path d="M0 0H138C120 26 92 40 60 52 34 62 14 86 0 118Z" fill="#f3d892"/><path d="M0 0H124C106 18 80 30 52 40 30 48 12 66 0 92Z" fill="#9fd88a"/>' +
      '<path d="M400 0H262C282 22 312 30 342 40 370 50 388 74 400 104Z" fill="#f3d892"/><path d="M400 0H276C294 14 320 22 348 30 372 38 390 56 400 80Z" fill="#9fd88a"/>' +
      palm(30, 50, 1.1) + palm(372, 40, 1.05, true) + '</g>';
    const theme = {
      carpim: lighthouse(370, 620, 1) + gulls(110, 150) + gulls(300, 640, .9) + boat(40, 640, 1.4),
      din: moon(344, 150, 1.3) + sparkles([[60, 160], [250, 120], [370, 330], [30, 450]]) + mosque(360, 650),
      fen: moon(56, 150, 1.2) + sparkles([[120, 120], [290, 100], [60, 260], [240, 190], [370, 300], [30, 470], [350, 520]]) + lighthouse(370, 650, 1),
      sosyal: compass(52, 630) + boat(350, 150, 1.5, true) + gulls(140, 140),
      ingilizce: rainbow(300, 170, 1.2) + whale(70, 600) + boat(350, 640, 1.3, true) + gulls(130, 150),
      genel: sun(330, 160, 1.3) + clockTower(366, 660, 1.3) + boat(46, 640, 1.4) + gulls(130, 150),
      matematik: compass(52, 630) + sun(330, 160, 1.2) + boat(350, 640, 1.3, true) + sparkles([[120, 120], [250, 110], [40, 300]]),
      turkce: rainbow(300, 170, 1.2) + gulls(130, 150) + boat(46, 640, 1.4) + sun(60, 300, .9)
    }[def.tema] || '';
    const bridges = spots.slice(0, -1).map((p, k) => '<g class="kh-bridge" data-k="' + k + '"><path class="kh-rails" d="M' + p.join(' ') + 'L' + spots[k + 1].join(' ') +
      '"/><path class="kh-panes" d="M' + p.join(' ') + 'L' + spots[k + 1].join(' ') + '"/></g>').join('');
    return '<svg class="kh-art" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + sea('kh-sea-' + def.id, seas[def.tema] || seas.carpim, W, H) +
      waves([[250, 170], [60, 300], [330, 410], [150, 560], [40, 520], [300, 672], [370, 330], [120, 668]]) + theme + headlands +
      bridges + spots.map((p, k) => isleArt(def, p, k)).join('') + '</svg>' +
      islands.map((island, k) => '<button type="button" class="kh-isle" data-k="' + k + '" data-cue style="--n:' + k + ';left:' + pct(spots[k][0], W) + ';top:' + pct(spots[k][1], H) +
        '"><span class="kh-badge" aria-hidden="true"></span>' + (island.resim ? '<span class="kh-isle-sign resim" aria-hidden="true"><img src="' + esc(island.resim) + '" alt="" draggable="false" decoding="async"></span>' : '<span class="kh-isle-sign" aria-hidden="true">' + esc(island.simge) + '</span>') +
        '<span class="kh-isle-name">' + esc(island.kisa || island.ad) + '<small></small></span></button>').join('') +
      me() + header('Koylara dön');
  }

  /* ---------- Level 3: an island and its stations ---------- */
  function isleScene(def, k) {
    const stations = def.duraklar(k), spots = stationPlaces(stations.length);
    const trail = pathOf(curve([[200, 668], ...spots]));
    const decor = { din: moon(334, 110, 1.4) + mosque(330, 640), fen: moon(70, 110, 1.3) + sparkles([[160, 90], [270, 70], [20, 260], [384, 330]]),
      carpim: gulls(80, 118, 1.3) + gulls(320, 100) + boat(360, 640, 1.4, true), sosyal: compass(352, 110) + boat(46, 640, 1.4),
      ingilizce: rainbow(320, 120, 1.1) + gulls(80, 118, 1.2) + boat(46, 640, 1.4),
      genel: sun(70, 110, 1.2) + clockTower(340, 640, 1.4) + gulls(300, 100),
      matematik: compass(352, 110) + sparkles([[160, 90], [270, 70], [20, 260]]) + boat(46, 640, 1.4),
      turkce: rainbow(320, 120, 1.1) + gulls(80, 118, 1.2) + boat(46, 640, 1.4) }[def.tema] || '';
    return '<svg class="kh-art" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' + sea('kh-sea-isle', seas[def.tema] || seas.carpim, W, H) +
      waves([[60, 130], [300, 90], [20, 400], [370, 420], [40, 660], [330, 668], [240, 120]]) +
      '<path d="' + ISLAND + '" fill="#e9fbff" opacity=".45" stroke="#e9fbff" stroke-width="44" stroke-linejoin="round"/>' +
      '<path d="' + ISLAND + '" fill="#a8ecf2" stroke="#a8ecf2" stroke-width="22" stroke-linejoin="round"/>' +
      '<path d="' + ISLAND + '" fill="#f3d892"/>' +
      '<path d="' + ISLAND + '" fill="#9fd88a" transform="translate(200 400) scale(.8 .82) translate(-200 -404)"/>' +
      '<g fill="#86c96e">' + [[110, 330], [292, 410], [150, 520], [250, 260], [300, 540]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="16" ry="6"/>').join('') + '</g>' +
      '<g>' + [[96, 420, '#ff9a8b'], [306, 316, '#ffd863'], [226, 600, '#ff9a8b'], [160, 230, '#fff'], [318, 486, '#fff']].map(([x, y, c]) =>
        '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + c + '"/><circle cx="' + (x + 8) + '" cy="' + (y + 3) + '" r="3" fill="' + c + '"/>').join('') + '</g>' +
      '<path class="kh-trail" d="' + trail + '"/><path class="kh-trail-dots" d="' + trail + '"/>' +
      palm(62, 300, 1.5) + palm(344, 360, 1.4, true) + palm(80, 590, 1.3, true) + palm(326, 600, 1.2) + palm(236, 182, 1.1) + decor + '</svg>' +
      stations.map((station, n) => '<button type="button" class="kh-station" data-n="' + n + '" style="--n:' + n + ';left:' + pct(spots[n][0], W) + ';top:' + pct(spots[n][1], H) + '">' +
        '<span class="kh-station-icon' + (station.resim ? ' resim' : '') + '" aria-hidden="true">' + (station.resim ? '<img src="' + esc(station.resim) + '" alt="" draggable="false">' : esc(station.simge)) + '</span><span class="kh-station-state" aria-hidden="true"></span>' +
        '<span class="kh-station-name">' + esc(station.ad) + '<small></small></span></button>').join('') +
      me() + header('Koya dön');
  }

  const me = () => '<div class="kh-me" aria-hidden="true"><span><b>' + (typeof avatarHtml === 'function' ? avatarHtml(activeProfile?.icon, 64) : esc(activeProfile?.icon || '⛵')) + '</b></span></div>';
  const header = back => '<button type="button" class="kh-back btn-round is-back" aria-label="' + back + '"></button><div class="kh-title"></div>';

  /* ---------- Drawing ---------- */
  const sceneOf = name => host.querySelector('.kh-scene[data-level="' + name + '"]');
  let host = null;
  function frame() {
    if (host) return;
    host = $('kesif-map');
    host.innerHTML = ['koylar', 'koy', 'ada'].map(name => '<div class="kh-scene" data-level="' + name + '"' + (name === 'koylar' ? '' : ' hidden') + '></div>').join('') +
      '<p class="kh-hint" role="status" hidden></p>';
  }
  const current = () => list[bay];
  const badge = (state, number) => state === 'done' ? '✓' : state === 'locked' ? '🔒' : String(number);
  const stateWord = state => ({ done: ', tamamlandı', now: ', sıradaki', open: '', locked: ', kilitli' })[state] || '';
  function stand(name, point, animate) {
    const marker = sceneOf(name).querySelector('.kh-me');
    if (!marker || !point) return;
    const from = marker.style.left ? [parseFloat(marker.style.left) / 100 * W, parseFloat(marker.style.top) / 100 * H] : null;
    Object.assign(marker.style, spot(point));
    if (animate && from && !calm.matches && (Math.abs(from[0] - point[0]) > 1 || Math.abs(from[1] - point[1]) > 1)) {
      const mid = [(from[0] + point[0]) / 2, Math.min(from[1], point[1]) - 40];
      marker.classList.add('hopping');
      marker.animate([spot(from), spot(mid), spot(point)], { duration: 900, easing: 'ease-in-out' }).finished
        .catch(() => {}).then(() => marker.classList.remove('hopping'));
    }
  }
  // Pops what became done since the place was last drawn, where the child can see it.
  // A place out of sight keeps the states it was last seen with, so it cheers once it is shown.
  function cheer(root, selector, key, states) {
    const before = seen.get(key);
    if (root.hidden) { if (!before) seen.set(key, states); return []; }
    seen.set(key, states);
    if (!before || document.querySelector('dialog[open]')) return [];
    const fresh = states.map((s, i) => s === 'done' && before[i] !== 'done' ? i : -1).filter(i => i >= 0);
    setTimeout(() => fresh.forEach(i => {
      const node = root.querySelector(selector + '[data-' + (selector === '.kh-station' ? 'n' : 'k') + '="' + i + '"]');
      if (!node) return;
      fx.bump(node, 'fresh');
      fx.burst(node, { count: 14, spread: 90 });
      playCue('star', { gain: 0.5 });
    }), 250);
    return fresh;
  }
  function paintBays() {
    const root = sceneOf('koylar');
    list.forEach((def, b) => {
      const islands = def.adalar();
      const done = islands.filter(i => i.durum === 'done').length;
      const state = done === islands.length ? 'done' : done || islands.some(i => i.durum === 'now') ? 'current' : 'open';
      const button = root.querySelector('.kh-bay[data-b="' + b + '"]');
      if (!button) return;
      const soon = def.yakinda?.();
      const isHero = button.dataset.featured === 'true';
      button.className = 'kh-bay ba-koy-node ' + state + (isHero ? ' is-hero' : '') + (b === bay ? ' here' : '');
      button.dataset.state = soon ? 'locked' : state;
      button.querySelector('.kh-badge').textContent = state === 'done' ? '✓' : b + 1;
      const stars = soon ? 0 : done === islands.length ? 3 : Math.floor(done / Math.max(1, islands.length) * 3);
      button.querySelectorAll('.ba-koy-stars img').forEach((img, i) => {
        const src = ORTAK + (i < stars ? 'yildiz-altin' : 'yildiz-bos') + '.webp';
        if (!img.src.endsWith(src)) img.src = src;
      });
      button.querySelector('em').textContent = soon ? 'Yakında' : done + ' / ' + islands.length + ' ada';
      button.setAttribute('aria-label', def.ad + ', ' + def.lead + ', ' + (soon ? 'yakında' : done + ' / ' + islands.length + ' ada tamamlandı'));
    });
    // the player's own medallion and Bilge's wooden boat stand on the bay they were last in
    const marker = root.querySelector('.kh-me');
    const boat = root.querySelector('.lg-tekne');
    const here = root.querySelector('.kh-bay.here') || root.querySelector('.ba-koy-node.is-hero') || root.querySelector('.kh-bay');
    if (marker && here && marker.parentNode !== here) here.append(marker);
    if (boat && here && boat.parentNode !== here) here.append(boat);
  }
  function paintBay(animate) {
    const def = current(), root = sceneOf('koy');
    if (diorama(def)) { dioramaBoya('koy', 'b:' + def.id, def.adalar().map(i => i.durum), animate); return; }
    const islands = def.adalar(), spots = islePlaces(islands.length);
    islands.forEach((island, k) => {
      const button = root.querySelector('.kh-isle[data-k="' + k + '"]');
      button.className = 'kh-isle ' + island.durum + (k === isle ? ' here' : '');
      button.querySelector('.kh-badge').textContent = badge(island.durum, k + 1);
      button.querySelector('small').textContent = island.not || '';
      button.setAttribute('aria-label', (k + 1) + '. ' + island.ad + (island.not ? ', ' + island.not : '') + stateWord(island.durum));
      button.setAttribute('aria-disabled', String(island.durum === 'locked'));
      root.querySelector('.kh-isle-art[data-k="' + k + '"]').setAttribute('class', 'kh-isle-art ' + island.durum);
      const way = root.querySelector('.kh-bridge[data-k="' + k + '"]');
      if (way) way.setAttribute('class', 'kh-bridge ' + (island.durum === 'done' ? 'crossed' : islands[k + 1]?.durum === 'locked' ? 'locked' : 'open'));
    });
    const title = root.querySelector('.kh-title');
    const done = islands.filter(i => i.durum === 'done').length;
    title.innerHTML = '<strong>' + esc(def.ad) + '</strong><small>' + esc(def.lead) + ' · ' + (def.yakinda?.() ? 'Yakında' : done + ' / ' + islands.length + ' ada') + '</small>';
    cheer(root, '.kh-isle', 'b:' + def.id, islands.map(i => i.durum));
    stand('koy', [spots[isle][0] + 40, spots[isle][1] - 2], animate);
  }
  function paintIsle(animate) {
    const def = current(), root = sceneOf('ada');
    const island = def.adalar()[isle], stations = def.duraklar(isle), spots = stationPlaces(stations.length);
    if (diorama(def)) {
      const states = stations.map(s => s.durum), before = seen.get('i:' + def.id + ':' + isle);
      dioramaBoya('ada', 'i:' + def.id + ':' + isle, states, animate);
      if (animate && before && before.some(s => s !== 'done') && states.every(s => s === 'done') && !document.querySelector('dialog[open]')) {
        setTimeout(() => { if (level === 'ada' && !moving && !document.querySelector('dialog[open]')) leaveIsle(true); }, 2600);
      }
      return;
    }
    stations.forEach((station, n) => {
      const button = root.querySelector('.kh-station[data-n="' + n + '"]');
      button.className = 'kh-station ' + station.durum;
      button.querySelector('.kh-station-state').textContent = station.durum === 'done' ? '✓' : station.durum === 'now' ? '▶' : station.durum === 'locked' ? '🔒' : '';
      button.querySelector('small').textContent = station.not || '';
      button.setAttribute('aria-label', (station.etiket || station.ad) + (station.not ? ', ' + station.not : '') + stateWord(station.durum));
      button.setAttribute('aria-disabled', String(station.durum === 'locked'));
      button.toggleAttribute('data-cue', station.durum === 'locked');
    });
    // (a sign that is a number, like Çarpım Koyu's seconds, is already in the island's name)
    root.querySelector('.kh-title').innerHTML = '<strong>' + (/\d/.test(island.simge) ? '' : esc(island.simge) + ' ') + esc(island.ad) + '</strong>' + (island.not ? '<small>' + esc(island.not) + '</small>' : '');
    const states = stations.map(s => s.durum);
    const before = seen.get('i:' + def.id + ':' + isle);
    cheer(root, '.kh-station', 'i:' + def.id + ':' + isle, states);
    const now = states.indexOf('now');
    const target = now >= 0 ? now : states.lastIndexOf('done') >= 0 ? states.lastIndexOf('done') : 0;
    stand('ada', [spots[target][0] + (spots[target][0] < 200 ? 58 : -58), spots[target][1] + 4], animate);
    // The island just finished: back out to the bay, where the player walks on to the next island.
    if (animate && before && before.some(s => s !== 'done') && states.every(s => s === 'done') && !document.querySelector('dialog[open]')) {
      setTimeout(() => { if (level === 'ada' && !moving && !document.querySelector('dialog[open]')) leaveIsle(true); }, 1600);
    }
  }
  function paintPanel() {
    const panel = $('kesif-panel');
    const def = level === 'koylar' ? null : current();
    const node = def?.panel?.(level, isle);
    panel.replaceChildren(...(node ? [].concat(node) : []));
    panel.hidden = !node;
    $('game-tools').hidden = !(def && def.araclar);
  }
  function draw(animate = false) {
    if (!list.length) return;
    for (const def of list) def.hazirla?.();
    paintBays();
    if (level !== 'koylar') paintBay(animate && level === 'koy');
    if (level === 'ada') paintIsle(animate);
    paintPanel();
  }

  /* ---------- Vertical wood-and-brass diorama (Genel Kültür + Çarpım, Matematik, Türkçe, Din, Fen, Sosyal) ----------
     Draws each bay's islands and each island's stations with GenelKulturHarita (core/js/genel-kultur-harita-yeni.js):
     a full-screen scrolling game map with painted island buildings, stepping stones, and flying Bilge. */
  const DIORAMA_TEMALAR = new Set(['genel', 'carpim', 'matematik', 'turkce', 'din', 'fen', 'sosyal', 'ingilizce', 'duello']);
  const diorama = def => !!(window.GenelKulturHarita && def && (DIORAMA_TEMALAR.has(def.tema) || def.id === 'genel' || def.dikeyDiorama));
  const DIORAMA = { ortak: 'assets/images/genel-kultur/harita-ortak', adalar: 'assets/images/genel-kultur',
    zeminler: 'assets/images/genel-kultur/harita-zeminler', svg: 'assets/images/genel-kultur/harita-svg' };
  const ADA_SLUG = ['analog-saat', 'dijital-saat', 'yonler-ve-harita', 'paralar-ve-olcme', 'takvim', 'mevsimler', 'romen-rakamlari'];
  const TEMA_ADALAR = {
    carpim: [
      'assets/images/liman/koyler/koy-carpim.webp',
      'assets/images/liman/adalar/ada-carpim-2.webp',
      'assets/images/liman/adalar/mat-carpbol.webp',
      'assets/images/genel-kultur/analog-saat/harita-analog-saat.webp',
      'assets/images/genel-kultur/yonler-ve-harita/harita-yonler-ve-harita.webp',
      'assets/images/liman/adalar/carpim-simsek.webp'
    ],
    matematik: [
      'assets/images/liman/adalar/mat-sayilar.webp',
      'assets/images/liman/koyler/koy-matematik.webp',
      'assets/images/liman/adalar/mat-carpbol.webp',
      'assets/images/liman/adalar/mat-kesir.webp',
      'assets/images/liman/adalar/ada-matematik-2.webp',
      'assets/images/genel-kultur/paralar-ve-olcme/harita-paralar-ve-olcme.webp',
      'assets/images/genel-kultur/takvim/harita-takvim.webp',
      'assets/images/liman/adalar/ada-deneme-kule.webp'
    ],
    turkce: [
      'assets/images/liman/koyler/koy-turkce.webp',
      'assets/images/liman/adalar/ada-turkce-1.webp',
      'assets/images/liman/adalar/ada-turkce-2.webp',
      'assets/images/liman/adalar/fen-madde.webp',
      'assets/images/liman/adalar/ada-fen-2.webp',
      'assets/images/liman/adalar/ada-sosyal-1.webp',
      'assets/images/liman/adalar/en-vucut.webp',
      'assets/images/liman/adalar/fen-besin.webp',
      'assets/images/genel-kultur/romen-rakamlari/harita-romen-rakamlari.webp',
      'assets/images/liman/adalar/ada-deneme-kule.webp'
    ],
    // each picture fits its island's name (the owner, 24.12.2026): İyilik Ormanı the tree, Hira Tepesi the stone courtyard, Abdest Çeşmesi the fountain
    din: [
      'assets/images/liman/koyler/koy-din-bilgisi.webp',
      'assets/images/liman/adalar/ada-din-1.webp',
      'assets/images/genel-kultur/mevsimler/harita-mevsimler.webp',
      'assets/images/liman/adalar/ada-din-2.webp',
      'assets/images/liman/adalar/elif-ayet.webp',
      'assets/images/genel-kultur/romen-rakamlari/harita-romen-rakamlari.webp',
      'assets/images/liman/adalar/ada-deneme-kule.webp'
    ],
    fen: [
      'assets/images/liman/adalar/fen-yanardag.webp',
      'assets/images/liman/adalar/fen-besin.webp',
      'assets/images/liman/adalar/fen-miknatis.webp',
      'assets/images/liman/adalar/fen-madde.webp',
      'assets/images/liman/adalar/fen-isik.webp',
      'assets/images/liman/adalar/ada-fen-2.webp',
      'assets/images/liman/adalar/fen-elektrik.webp',
      'assets/images/liman/adalar/ada-fen-1.webp',
      'assets/images/liman/adalar/ada-deneme-kule.webp'
    ],
    sosyal: [
      'assets/images/liman/adalar/en-insan.webp',
      'assets/images/liman/adalar/ada-sosyal-1.webp',
      'assets/images/genel-kultur/yonler-ve-harita/harita-yonler-ve-harita.webp',
      'assets/images/liman/adalar/fen-elektrik.webp',
      'assets/images/genel-kultur/paralar-ve-olcme/harita-paralar-ve-olcme.webp',
      'assets/images/liman/adalar/ada-sosyal-2.webp',
      'assets/images/liman/koyler/koy-sosyal-bilgiler.webp',
      'assets/images/liman/adalar/ada-turkce-1.webp',
      'assets/images/liman/adalar/ada-deneme-kule.webp'
    ],
    ingilizce: [
      'assets/images/liman/koyler/koy-ingilizce.webp',
      'assets/images/genel-kultur/mevsimler/harita-mevsimler.webp',
      'assets/images/liman/adalar/en-insan.webp',
      'assets/images/liman/adalar/en-vucut.webp'
    ],
    duello: [
      'assets/images/liman/koyler/koy-duello.webp',
      'assets/images/liman/adalar/mat-sayilar.webp',
      'assets/images/liman/adalar/fen-madde.webp'
    ]
  };
  const TEMA_PATIKA = {
    carpim:    'patika-paralar-ve-olcme.webp',
    matematik: 'patika-dijital-saat.webp',
    turkce:    'patika-mevsimler.webp',
    din:       'patika-romen-rakamlari.webp',
    fen:       'patika-takvim.webp',
    sosyal:    'patika-yonler-ve-harita.webp',
    ingilizce: 'patika-yonler-ve-harita.webp',
    duello:    'patika-yonler-ve-harita.webp'
  };
  const adaResim = (def, island, k) => {
    if (island.resim) return island.resim;
    if (/deneme sınavı/i.test(island.ad || '')) return 'assets/images/liman/adalar/ada-deneme-kule.webp';
    return TEMA_ADALAR[def.tema] ? TEMA_ADALAR[def.tema][k % TEMA_ADALAR[def.tema].length] : '';
  };
  const gkh = () => window.GenelKulturHarita;
  // the station Bilge stands on in each island of a diorama (bay id:island → station): the one the child last went
  // into, so the map comes back there after a game; else the one to do
  const durakAt = new Map();
  const durakKey = () => current().id + ':' + isle;
  function durakKonum(states) {
    const was = durakAt.get(durakKey());
    if (Number.isInteger(was) && was < states.length) return was;
    const now = states.indexOf('now');
    return now >= 0 ? now : Math.max(0, states.lastIndexOf('done'));
  }
  // draws the bay (koy) or the island (ada) with these states; keep: stay where the child had scrolled
  function dioramaCiz(name, states, keep = false) {
    const def = current(), root = sceneOf(name);
    const view = root.querySelector('.gkh-viewport'), top = view ? view.scrollTop : 0;
    const ortak = { paths: DIORAMA, tema: def.tema || def.id, otomatikOdak: !keep, onKilitliTikla: () => playCue('oops'),
      konum: name === 'koy' ? isle : durakKonum(states) };
    const isGenel = def.id === 'genel';
    if (name === 'koy') {
      const islands = def.adalar();
      gkh().koyCiz(root, { ...ortak, baslik: def.ad, geriEtiket: 'Koylara dön',
        sayacMetni: islands.filter(i => i.durum === 'done').length + ' / ' + islands.length,
        items: islands.map((island, k) => ({ id: isGenel ? (ADA_SLUG[k] || 'ada-' + k) : (def.id + '-ada-' + k),
          ad: island.ad, kisa: island.kisa || island.ad, tamAd: island.ad,
          resim: adaResim(def, island, k), durum: states[k], not: island.not || '' })),
        onGeri: () => { if (!moving) leaveBay(); },
        onSec: (_item, k) => { if (!moving) enterIsle(k); },
        kilitMesaji: (_item, k) => '🔒 ' + (def.kilit?.(k) || 'Bu ada henüz kilitli') });
    } else {
      const island = def.adalar()[isle], stations = def.duraklar(isle);
      const patika = isGenel ? ('patika-' + (ADA_SLUG[isle] || ADA_SLUG[0]) + '.webp') : (TEMA_PATIKA[def.tema] || 'patika-analog-saat.webp');
      gkh().adaCiz(root, { ...ortak, baslik: island.kisa || island.ad, geriEtiket: 'Koya dön', sayacYildiz: false,
        sayacMetni: stations.filter(s => s.durum === 'done').length + ' / ' + stations.length,
        zemin: DIORAMA.zeminler + '/' + patika, zirveResim: adaResim(def, island, isle),
        items: stations.map((s, n) => ({ id: 'durak-' + n, ad: s.ad, tamAd: s.etiket || s.ad, ikon: s.resim || '', simge: s.simge || '🏁',
          durum: states[n], not: s.not || '' })),
        onGeri: () => { if (!moving) leaveIsle(); },
        onSec: (_item, n) => durakAc(n),
        kilitMesaji: (_item, n) => '🔒 ' + (stations[n]?.kilit || 'Önce sıradaki durağı bitir') });
    }
    if (keep) { const v = root.querySelector('.gkh-viewport'); if (v) v.scrollTop = top; }
    // Opsiyonel üst başlık eylem düğmesi (örn. Düello Adası → 👯 Online Düello)
    const ust = def.ustDugme?.(name, isle);
    const baslikBar = root.querySelector('.gkh-header');
    if (ust && baslikBar && !baslikBar.querySelector('.gkh-online-btn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gkh-online-btn';
      btn.textContent = ust.etiket;
      btn.onclick = e => { e.stopPropagation(); ust.tikla(); };
      const counter = baslikBar.querySelector('.gkh-counter');
      if (counter) baslikBar.insertBefore(btn, counter);
      else baslikBar.append(btn);
    }
  }
  // A station tapped in a diorama: Bilge flies there and lands first, then the station opens.
  const durakAc = n => busy(async () => {
    const def = current(), g = sceneOf('ada').querySelector('.gkh-root');
    playCue('tap', { gain: 0.6 });
    durakAt.set(durakKey(), n);
    if (g && gkh().konum(g) !== n) await gkh().bilgeTasi(g, n, { gerekirse: true });
    def.ac(isle, n);
  });
  // As cheer() does for the drawn bays: what became done since the place was last seen gets its stars, the place
  // that opened loses its lock and Bilge flies there. A hidden place keeps the states it was last seen with.
  function dioramaBoya(name, key, states, animate) {
    const root = sceneOf(name), before = seen.get(key);
    if (root.hidden) { if (!before) seen.set(key, states); dioramaCiz(name, before || states); return; }
    seen.set(key, states);
    const changed = before && before.length === states.length && states.some((s, i) => s !== before[i]);
    if (!animate || !changed || document.querySelector('dialog[open]')) { dioramaCiz(name, states, animate); return; }
    dioramaCiz(name, before, true);
    const g = root.querySelector('.gkh-root');
    clearTimeout(root._gkhSonra);
    setTimeout(() => {
      states.forEach((s, i) => {
        if (s === 'done' && before[i] !== 'done') {
          const node = g.querySelector('.gkh-node[data-idx="' + i + '"]');
          node?.classList.remove('is-now', 'is-open', 'is-locked');
          node?.classList.add('is-done');
          gkh().yildizDoldur(g, i, 3);
          playCue('star', { gain: 0.5 });
        }
      });
      const next = states.indexOf('now');
      if (next >= 0 && before[next] !== 'now') {
        // the place that just opened is where Bilge stands from now on
        if (name === 'ada') durakAt.set(key.slice(2), next);
        else { isle = next; at.set(current().id, next); }
        setTimeout(() => {
          if (before[next] === 'locked') gkh().kilitAc(g, next);
          gkh().bilgeTasi(g, next);
        }, 450);
      }
      // then the real drawing (its path and notes), where the child is looking
      root._gkhSonra = setTimeout(() => { if (!root.hidden && sceneOf(name).contains(g)) dioramaCiz(name, states, true); }, 1900);
    }, 250);
  }
  // a place of the diorama in the map's 400 × 680 units, for the zoom to start from
  function dioramaNokta(name, idx) {
    const node = sceneOf(name).querySelector('.gkh-node[data-idx="' + idx + '"]'), box = host.getBoundingClientRect();
    if (!node || !box.width) return [W / 2, H / 2];
    const r = node.getBoundingClientRect();
    return [Math.max(0, Math.min(W, (r.left + r.width / 2 - box.left) / box.width * W)), Math.max(0, Math.min(H, (r.top + r.height / 2 - box.top) / box.height * H))];
  }

  /* ---------- Moves ---------- */
  async function zoom(from, to, [x, y], inward) {
    const a = sceneOf(from), b = sceneOf(to);
    level = to;
    // The harbour and a bay are not the same size: the harbour steps aside at once and the bay (or the harbour) grows in
    if (from === 'koylar' || to === 'koylar') {
      a.hidden = true;
      if (to === 'koylar') host.classList.remove('is-diorama');
      host.classList.toggle('is-liman', to === 'koylar');
      b.hidden = false;
      const g = b.querySelector('.gkh-root');
      if (g?._gkhState) { const k = gkh().konum(g); gkh().bilgeTasi(g, k, { animasyonlu: false }); }
      if (to !== 'koylar') {
        window.scrollTo(0, 0);
      } else {
        if (window.innerWidth >= 1024) window.scrollTo(0, 0);
        else b.querySelector('.kh-bay.here')?.scrollIntoView({ block: 'center' });
        rotaCiz();
        requestAnimationFrame(rotaCiz);
      }
      b.style.transformOrigin = '50% 40%';
      b.classList.add('arriving');
      if (!calm.matches) await b.animate([{ transform: 'scale(' + (inward ? .7 : 1.06) + ')', opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 360, easing: 'cubic-bezier(.2, .9, .3, 1)' }).finished.catch(() => {});
      if (to === 'koylar') {
        if (window.innerWidth >= 1024) window.scrollTo(0, 0);
        requestAnimationFrame(rotaCiz);
      }
      setTimeout(() => b.classList.remove('arriving'), 900);
      return;
    }
    b.hidden = false;
    window.scrollTo(0, 0);
    // a diorama drawn while hidden measured nothing: bring its place to do into view and Bilge beside it
    const g = b.querySelector('.gkh-root');
    if (g?._gkhState) { const k = gkh().konum(g); gkh().bilgeTasi(g, k, { animasyonlu: false }); }
    a.style.transformOrigin = b.style.transformOrigin = pct(x, W) + ' ' + pct(y, H);
    b.classList.add('arriving');
    if (!calm.matches) {
      const timing = { duration: 680, easing: 'cubic-bezier(.6, 0, .25, 1)' };
      const big = 'scale(3.2)', small = 'scale(.28)';
      await Promise.all([
        a.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .3 }, { transform: inward ? big : small, opacity: 0 }], timing).finished,
        b.animate([{ transform: inward ? small : big, opacity: 0 }, { opacity: 0, offset: .25 }, { transform: 'none', opacity: 1 }], timing).finished
      ]).catch(() => {});
    }
    a.hidden = true;
    setTimeout(() => b.classList.remove('arriving'), 900);
  }
  const busy = async task => { if (moving) return; moving = true; try { await task(); } finally { moving = false; } };
  // The island the player stands on when entering a bay: where they were, else the one to do.
  function startIsle(def) {
    const islands = def.adalar();
    const now = islands.findIndex(i => i.durum === 'now');
    const was = at.get(def.id);
    return Number.isInteger(was) && was < islands.length ? was : now >= 0 ? now : 0;
  }
  const enterBay = b => busy(async () => {
    bay = b;
    const def = current();
    def.hazirla?.();
    // A bay with its own start screen opens it straight from the harbour.
    if (typeof def.koyAc === 'function') {
      paintBays();
      playCue('splash', { gain: 0.5 });
      def.koyAc();
      return;
    }
    isle = startIsle(def);
    const root = sceneOf('koy');
    root.setAttribute('aria-label', def.ad);
    host.classList.toggle('is-diorama', diorama(def));
    if (!diorama(def)) {
      root.innerHTML = bayScene(def);
      root.querySelectorAll('.kh-isle').forEach(button => { button.onclick = () => tapIsle(Number(button.dataset.k)); });
      root.querySelector('.kh-back').onclick = () => leaveBay();
    }
    seen.delete('b:' + def.id);
    document.title = def.ad + ' · Bilgi Adası';
    paintBay(false);
    paintPanel();
    playCue('splash', { gain: 0.5 });
    await zoom('koylar', 'koy', bayAt(b, list.length), true);
    paintPanel();
    root.querySelector('.kh-isle.here')?.focus({ preventScroll: true });
  });
  const leaveBay = () => busy(async () => {
    paintBays();
    host.classList.remove('is-diorama');
    document.title = pageTitle;
    await zoom('koy', 'koylar', bayAt(bay, list.length), false);
    paintPanel();
    sceneOf('koylar').querySelector('.kh-bay.here')?.focus({ preventScroll: true });
  });
  const enterIsle = k => busy(async () => {
    const def = current();
    // The player walks over the bridges to the island first.
    if (k !== isle && diorama(def)) {
      isle = k;
      at.set(def.id, k);
      await gkh().bilgeTasi(sceneOf('koy'), k, { gerekirse: true });
      await wait(120);
    } else if (k !== isle) {
      const spots = islePlaces(def.adalar().length);
      isle = k;
      at.set(def.id, k);
      stand('koy', [spots[k][0] + 40, spots[k][1] - 2], true);
      paintBay(false);
      await wait(700);
    }
    isle = k;
    at.set(def.id, k);
    const root = sceneOf('ada');
    root.setAttribute('aria-label', def.adalar()[k].ad);
    if (!diorama(def)) {
      root.innerHTML = isleScene(def, k);
      root.querySelectorAll('.kh-station').forEach(button => { button.onclick = () => tapStation(Number(button.dataset.n)); });
      root.querySelector('.kh-back').onclick = () => leaveIsle();
    }
    seen.delete('i:' + def.id + ':' + k);
    const from = diorama(def) ? dioramaNokta('koy', k) : islePlaces(def.adalar().length)[k];
    paintIsle(false);
    playCue('pop', { gain: 0.6 });
    await zoom('koy', 'ada', from, true);
    paintPanel();
    (sceneOf('ada').querySelector('.kh-station.now') || sceneOf('ada').querySelector('.kh-station'))?.focus({ preventScroll: true });
  });
  // Back to the bay; after an island is finished, the player then goes on to the island to do next.
  const leaveIsle = (finished = false) => busy(async () => {
    const def = current();
    paintBay(false);
    await zoom('ada', 'koy', diorama(def) ? dioramaNokta('koy', isle) : islePlaces(def.adalar().length)[isle], false);
    paintPanel();
    paintBay(true);
    if (finished) {
      playCue('island');
      const next = def.adalar().findIndex(i => i.durum === 'now');
      if (next >= 0 && next !== isle) {
        await wait(900);
        isle = next;
        at.set(def.id, next);
        paintBay(true);
        paintPanel();
      }
    }
    sceneOf('koy').querySelector('.kh-isle.here')?.focus({ preventScroll: true });
  });
  let hintTimer;
  function hint(text) {
    const node = host.querySelector('.kh-hint');
    node.textContent = text;
    node.hidden = false;
    fx.bump(node, 'show');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => { node.hidden = true; }, 2600);
  }
  function tapIsle(k) {
    if (moving) return;
    const def = current(), island = def.adalar()[k];
    if (island.durum === 'locked') {
      playCue('oops');
      fx.bump(sceneOf('koy').querySelector('.kh-isle[data-k="' + k + '"]'), 'denied');
      hint('🔒 ' + (def.kilit?.(k) || 'Bu ada henüz kilitli'));
      return;
    }
    enterIsle(k);
  }
  function tapStation(n) {
    if (moving) return;
    const def = current(), station = def.duraklar(isle)[n];
    if (station.durum === 'locked') {
      playCue('oops');
      fx.bump(sceneOf('ada').querySelector('.kh-station[data-n="' + n + '"]'), 'denied');
      hint('🔒 ' + (station.kilit || 'Önce sıradaki durağı bitir'));
      return;
    }
    playCue('tap', { gain: 0.6 });
    def.ac(isle, n);
  }

  /* ---------- Public ---------- */
  // Shows the map in Keşif Limanı when the player's grade has bays on it; false when it has none.
  function goster() {
    list = defs.filter(def => availableForPlayer($(def.kart)));
    $('kesif').hidden = !list.length;
    if (!list.length) { $('game-tools').hidden = true; return false; }
    frame();
    const who = activeProfile.id + '|' + activeProfile.grade + '|' + list.map(d => d.id).join();
    if (who !== owner) {
      owner = who;
      at.clear();
      durakAt.clear();
      seen.clear();
      level = 'koylar';
      bay = 0;
      host.classList.remove('is-diorama');
      for (const name of ['koy', 'ada']) sceneOf(name).hidden = true;
      sceneOf('koylar').hidden = false;
    }
    for (const def of list) def.hazirla?.();
    const root = sceneOf('koylar');
    root.innerHTML = baysScene();
    root.setAttribute('aria-label', 'Koylar');
    root.querySelectorAll('.kh-bay').forEach(button => { button.onclick = () => { if (!moving) enterBay(Number(button.dataset.b)); }; });
    host.classList.toggle('is-liman', level === 'koylar');
    limanGozle();
    draw(false);
    return true;
  }
  // Draws again after a game: what was just done pops, and the player walks on.
  function yenile() {
    if (!host || $('kesif').hidden || $('catalog').hidden || !list.length) return;
    draw(true);
  }
  const koy = def => { defs.push(def); };
  // Pieces for the panels: the big "next" button, a box of text, a quiet button.
  function node(tag, className, html) {
    const element = document.createElement(tag);
    element.className = className;
    element.innerHTML = html;
    return element;
  }
  const parca = {
    sonraki(icon, ust, ad, action) {
      const button = node('button', 'kh-next', '<span class="kh-next-icon" aria-hidden="true">' + esc(icon) + '</span><span><small>' + esc(ust) + '</small>' + esc(ad) +
        '</span><span aria-hidden="true">▶</span>');
      button.type = 'button';
      button.onclick = action;
      return button;
    },
    kutu: html => node('div', 'kh-box', html),
    dugme(label, action) {
      const button = node('button', 'kh-quiet', esc(label));
      button.type = 'button';
      button.onclick = action;
      return button;
    },
    olcer: share => '<span class="kh-meter" aria-hidden="true"><i style="width:' + Math.round(share * 100) + '%"></i></span>'
  };
  // Back to the harbour from a bay or an island (the phone's "Harita" tab).
  async function limana() {
    if (!host || moving) return;
    if (level === 'ada') await leaveIsle();
    if (level === 'koy') await leaveBay();
  }
  return { koy, goster, yenile, parca, limana, level: () => level };
})();
