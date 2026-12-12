// Etap ikonları (English for Kids, the etap path of app/english/koy.js): four soft 3D pictures for the warm cream ground (#FAF8F2)
// and the fairy-tale island and ocean theme (the owner, 0.273.0). No black lines: every shape is outlined in a deeper tone of its
// own colour, shaded with layered gradients, pearl and glass lights, and lifted with a soft feDropShadow. Every SVG has
// overflow="visible", so no light or shadow is cut at its edges. The pictures in them are cut out (no background:
// assets/images/english/ikon/, an etap's `ikon`).
//   BubbleStageIcon(resim)  a question etap (tur: 'balon'): a big glassy see-through turquoise speech bubble (its tail bottom left,
//                           a light crescent top left, three droplets) with the cut-out picture floating in its middle as if in
//                           water; a smaller peach-coral speech bubble overlapping it in front (its tail bottom right) with • • •
//   StoryClamIcon(resim)    a story: a porcelain-fine pearl oyster in nacre cream, champagne and dusty rose, its lid open upwards
//                           with ten fine wavy flutes, rays tapering from the hinge out and a pearl-white rim light; the story's
//                           cut-out scene rising from the nest, its bottom just behind the thin front lip; golden sparkles
//   VoiceShellIcon(resim)   a chat: a symmetric fluted flat shell in ocean blue, turquoise and nacre white with a pearly rim, three
//                           turquoise sound waves out of either upper curve, thinning and fading outwards; the cut-out character at
//                           55 % in its middle, clipped inside the shell down into its bottom fold
//   WordTrainIcon(kelimeler) a train: a compact chubby wooden toy engine facing right and two open wagons, the etap's two words
//                           rising well out of them in bold 3D block letters (a colour word in its colour), soft steam, a thin
//                           wooden rail that ends with the wheels, the bottom right corner left free for the etap's badge
// Each returns an SVG string (ids made unique, so many can stand on one page); resim is an image's address. kesik: false (the
// picture still has its background) fades its edges out instead of cutting them.
const englishEtapIkon = (() => {
  let sayac = 0;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const f = v => +(+v).toFixed(1);
  const P = (cx, cy, r, a) => [f(cx + r * Math.cos(a * Math.PI / 180)), f(cy + r * Math.sin(a * Math.PI / 180))];
  const E = (cx, cy, rx, ry, a) => [f(cx + rx * Math.cos(a * Math.PI / 180)), f(cy + ry * Math.sin(a * Math.PI / 180))];
  const svg = (sinif, vb, ic) => '<svg class="ei ' + sinif + '" viewBox="' + vb + '" overflow="visible" aria-hidden="true">' + ic + '</svg>';
  const golge = (id, o = .22) => '<filter id="' + id + '" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="3" stdDeviation="2.6" flood-color="#7a5232" flood-opacity="' + o + '"/></filter>';
  const stop = (o, c, a = 1) => '<stop offset="' + o + '" stop-color="' + c + '"' + (a < 1 ? ' stop-opacity="' + a + '"' : '') + '/>';
  const rad = (id, stops, cx = '50%', cy = '50%', r = '50%', fx, fy) => '<radialGradient id="' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (fx ? ' fx="' + fx + '" fy="' + fy + '"' : '') + '>' + stops + '</radialGradient>';
  const lin = (id, stops, x2 = 0, y2 = 1) => '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + x2 + '" y2="' + y2 + '">' + stops + '</linearGradient>';
  // the picture; a picture that still has its background fades out at its edges (a soft radial mask), never a hard cut
  const resimKoy = (n, href, x, y, w, h, kesik, hiza = 'xMidYMax meet') => (kesik ? '' :
    '<mask id="' + n + 'm"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#' + n + 'mg)"/></mask>' +
    rad(n + 'mg', stop(.55, '#fff') + stop(1, '#000'))) +
    '<image href="' + esc(href) + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="' + (kesik ? hiza : 'xMidYMid slice') + '"' + (kesik ? '' : ' mask="url(#' + n + 'm)"') + '/>';
  // a crescent of light on an ellipse between two angles
  const hilal = (cx, cy, rx, ry, a0, a1, kalin, fill) => {
    const [x0, y0] = E(cx, cy, rx, ry, a0), [x1, y1] = E(cx, cy, rx, ry, a1);
    return '<path d="M' + x0 + ' ' + y0 + 'A' + rx + ' ' + ry + ' 0 0 1 ' + x1 + ' ' + y1 + 'A' + f(rx * kalin) + ' ' + f(ry * kalin) + ' 0 0 0 ' + x0 + ' ' + y0 + 'Z" fill="' + fill + '"/>';
  };
  // a speech bubble: an oval with a tail; the tail leaves the oval between angles a and b (degrees, clockwise from 3 o'clock) and
  // ends at uc in a soft round drop tip (radius r)
  const konusma = (cx, cy, rx, ry, a, b, uc, k1, k2, r = 3) => {
    const [ax, ay] = E(cx, cy, rx, ry, a), [bx, by] = E(cx, cy, rx, ry, b);
    let dx = uc[0] - (ax + bx) / 2, dy = uc[1] - (ay + by) / 2; const l = Math.hypot(dx, dy); dx /= l; dy /= l;
    let px = -dy, py = dx; if (px * (ax - bx) + py * (ay - by) < 0) { px = -px; py = -py; }
    const c = [uc[0] - dx * r, uc[1] - dy * r], t1 = [f(c[0] + px * r), f(c[1] + py * r)], t2 = [f(c[0] - px * r), f(c[1] - py * r)];
    const yon = px * dy - py * dx > 0 ? 1 : 0;
    return 'M' + bx + ' ' + by + 'A' + rx + ' ' + ry + ' 0 1 0 ' + ax + ' ' + ay + 'Q' + k1.join(' ') + ' ' + t1.join(' ') +
      'A' + r + ' ' + r + ' 0 0 ' + yon + ' ' + t2.join(' ') + 'Q' + k2.join(' ') + ' ' + bx + ' ' + by + 'Z';
  };
  // a 3D droplet
  const damla = (n, x, y, r) => '<circle cx="' + f(x + r * .25) + '" cy="' + f(y + r * .45) + '" r="' + r + '" fill="#2f8f8e" fill-opacity=".14"/>' +
    '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + n + 'd)" stroke="#3a9e9d" stroke-width=".8"/>' +
    '<ellipse cx="' + f(x - r * .35) + '" cy="' + f(y - r * .38) + '" rx="' + f(r * .38) + '" ry="' + f(r * .26) + '" fill="#fff" fill-opacity=".95" transform="rotate(-35 ' + f(x - r * .35) + ' ' + f(y - r * .38) + ')"/>';
  // a 3D golden sparkle: a soft glow, a four-pointed star shaded light to gold, a white heart
  const yildiz = (n, x, y, r) => {
    const q = r * .2, d = 'M' + x + ' ' + f(y - r) + 'Q' + f(x + q) + ' ' + f(y - q) + ' ' + f(x + r) + ' ' + y + 'Q' + f(x + q) + ' ' + f(y + q) + ' ' + x + ' ' + f(y + r) +
      'Q' + f(x - q) + ' ' + f(y + q) + ' ' + f(x - r) + ' ' + y + 'Q' + f(x - q) + ' ' + f(y - q) + ' ' + x + ' ' + f(y - r) + 'Z';
    return '<circle cx="' + x + '" cy="' + y + '" r="' + f(r * 1.1) + '" fill="url(#' + n + 'yg)"/><path d="' + d + '" fill="url(#' + n + 'y)" stroke="#d8962a" stroke-width=".7" stroke-linejoin="round"/>' +
      '<circle cx="' + f(x - r * .08) + '" cy="' + f(y - r * .1) + '" r="' + f(r * .16) + '" fill="#fff"/>';
  };
  const yildizTanim = n => lin(n + 'y', stop(0, '#fff6c8') + stop(.5, '#ffd45c') + stop(1, '#eba12a'), 1, 1) + rad(n + 'yg', stop(0, '#ffe9a0', .7) + stop(1, '#ffe9a0', 0));
  // a fluted fan round a hinge (cx, cy): its scalloped outline, and its rays: thin wedges that taper from the hinge to the rim
  // (grooves between the flutes and light ridges down their middles)
  const yelpaze = (cx, cy, r, a0, a1, lob, kabarik, ic = r * .18) => {
    const adim = (a1 - a0) / lob;
    let d = 'M' + P(cx, cy, ic, a0).join(' ') + 'L' + P(cx, cy, r, a0).join(' ');
    for (let i = 0; i < lob; i++) d += 'Q' + P(cx, cy, r + kabarik, a0 + adim * (i + .5)).join(' ') + ' ' + P(cx, cy, r, a0 + adim * (i + 1)).join(' ');
    d += 'L' + P(cx, cy, ic, a1).join(' ') + 'Z';
    const kama = (a, kok, uc, r0, r1) => 'M' + P(cx, cy, r0, a - kok).join(' ') + 'L' + P(cx, cy, r1, a - uc).join(' ') + 'L' + P(cx, cy, r1, a + uc).join(' ') + 'L' + P(cx, cy, r0, a + kok).join(' ') + 'Z';
    let oluk = '', sirt = '';
    for (let i = 0; i < lob; i++) {
      sirt += kama(a0 + adim * (i + .5), adim * .16, adim * .05, ic + 3, r - 2);
      if (i) oluk += kama(a0 + adim * i, adim * .12, adim * .025, ic + 1, r - 1);
    }
    return { d, oluk, sirt };
  };

  function BubbleStageIcon(resim, kesik = true) {
    const n = 'ei' + (++sayac);
    const buyuk = konusma(55, 44, 47, 35, 145, 118, [9, 96], [18, 82], [27, 86], 3.2);
    const kucuk = konusma(94, 83, 22, 16, 58, 28, [119, 105], [110, 102], [116, 96], 2.4);
    const nokta = x => '<circle cx="' + f(x + .5) + '" cy="83.8" r="3.3" fill="#a8452b" fill-opacity=".3"/>' +
      '<circle cx="' + x + '" cy="83" r="3.3" fill="url(#' + n + 'n)"/><circle cx="' + f(x - 1) + '" cy="82" r=".95" fill="#fff" fill-opacity=".8"/>';
    return svg('ei-balon', '0 0 122 112', '<defs>' + golge(n + 'g', .18) +
      // light water-white and ice blue in the middle (the picture reads clear, as under a lens), deepening turquoise to the edge
      rad(n + 'b', stop(0, '#ffffff', .92) + stop(.35, '#e9fbff', .8) + stop(.65, '#c2edf0', .58) + stop(.88, '#6fcaca', .78) + stop(1, '#36a2a4', .92), '50%', '48%', '56%') +
      rad(n + 'w', stop(.62, '#a6e6e4', 0) + stop(.88, '#5cc0c0', .22) + stop(1, '#2f9799', .5), '50%', '48%', '56%') +
      lin(n + 'k', stop(0, '#8fdedc') + stop(1, '#2b8d8d'), 1, 1) +
      lin(n + 'h', stop(0, '#fff', .98) + stop(1, '#fff', .3), 1, 1) +
      rad(n + 'p', stop(0, '#fff6ef', .84) + stop(.55, '#ffcbb2', .86) + stop(.86, '#fb9f80', .92) + stop(1, '#ea7b5c', .96), '50%', '50%', '56%', '38%', '32%') +
      rad(n + 'n', stop(0, '#fb8f6c') + stop(.65, '#e8663f') + stop(1, '#cf512d'), '35%', '30%', '75%') +
      rad(n + 'd', stop(0, '#f6ffff', .9) + stop(.7, '#a7e5e3', .8) + stop(1, '#5fbfbe', .9), '40%', '35%', '70%') +
      '<clipPath id="' + n + 'c"><ellipse cx="55" cy="44" rx="44" ry="32"/></clipPath>' +
      '</defs><g filter="url(#' + n + 'g)">' +
      // the big oval bubble: glassy body, the picture large and clear in its middle, the water's tint at the edge, rim and lights
      '<path d="' + buyuk + '" fill="url(#' + n + 'b)"/>' +
      '<g clip-path="url(#' + n + 'c)">' + resimKoy(n, resim, 17, 11, 76, 66, kesik, 'xMidYMid meet') + '</g>' +
      '<path d="' + buyuk + '" fill="url(#' + n + 'w)"/>' +
      hilal(55, 44, 42, 30, 25, 120, 1.25, '#e8fffd" fill-opacity=".4') +
      '<path d="' + buyuk + '" fill="none" stroke="url(#' + n + 'k)" stroke-width="1.7" stroke-linejoin="round"/>' +
      hilal(55, 44, 42, 30, 190, 262, 1.22, 'url(#' + n + 'h)') +
      '<circle cx="84" cy="17" r="2.3" fill="#fff" fill-opacity=".9"/><circle cx="89.5" cy="21.5" r="1.1" fill="#fff" fill-opacity=".8"/>' +
      damla(n, 7.5, 18, 4.4) + damla(n, 21, 4, 3.2) + damla(n, 3.5, 33, 2.6) +
      // the smaller peach-coral oval bubble in front, its tail bottom right, with three filled coral dots
      '<path d="' + kucuk + '" fill="url(#' + n + 'p)" stroke="#df7454" stroke-width="1.5" stroke-linejoin="round"/>' +
      hilal(94, 83, 18.5, 12.5, 25, 115, 1.3, '#fff3ea" fill-opacity=".4') +
      hilal(94, 83, 18, 12, 192, 258, 1.25, 'url(#' + n + 'h)') +
      nokta(85) + nokta(94) + nokta(103) +
      '</g>');
  }

  function StoryClamIcon(resim, kesik = true) {
    const n = 'ei' + (++sayac);
    const kapak = yelpaze(65, 70, 55, 192, 348, 10, 4.5, 9), ic = yelpaze(65, 70, 47, 196, 344, 10, 2.5, 8);
    const rim = yelpaze(65, 70, 53.2, 193, 347, 10, 4.2, 9).d;
    // the thin front lip: a delicately wavy rim over a shallow fluted bowl
    let alt = 'M13 70', dudak = 'M16 71.4';
    for (let i = 0; i < 11; i++) {
      const a = 13 + 104 * i / 11, b = 13 + 104 * (i + 1) / 11;
      alt += 'Q' + f((a + b) / 2) + ' 66 ' + f(b) + ' 70';
      if (i < 11) dudak += 'Q' + f((a + b) / 2 + 1) + ' 67.6 ' + f(Math.min(b + 1, 114)) + ' 71.4';
    }
    alt += 'C116 90 92 104 65 104S14 90 13 70Z';
    // its rays, tapering from the bottom centre up to the lip
    let altOluk = '', altSirt = '';
    const kama = (x, g0, g1, y0) => { const bx = 65 + (x - 65) * .22; return 'M' + f(bx - g0) + ' 102L' + f(x - g1) + ' ' + y0 + 'L' + f(x + g1) + ' ' + y0 + 'L' + f(bx + g0) + ' 102Z'; };
    for (let i = 0; i <= 11; i++) { const x = 13 + 104 * i / 11; if (i && i < 11) altOluk += kama(x, 1.3, .25, 71.5); }
    for (let i = 0; i < 11; i++) altSirt += kama(13 + 104 * (i + .5) / 11, 1.8, .5, 70.5);
    return svg('ei-hikaye', '0 0 130 116', '<defs>' + golge(n + 'g') + yildizTanim(n) +
      lin(n + 'o', stop(0, '#fdf3e8') + stop(.4, '#f5dcc2') + stop(.75, '#e9b5a3') + stop(1, '#d99488')) +
      rad(n + 'k', stop(0, '#fffefb') + stop(.45, '#fdf4ea') + stop(.75, '#f6e5dc') + stop(1, '#ecd2d0'), '50%', '92%', '95%') +
      rad(n + 's', stop(0, '#fff', .85) + stop(.3, '#efe6ff', .38) + stop(.55, '#e3f6f2', .28) + stop(.8, '#ffe4ea', .22) + stop(1, '#fff', 0), '34%', '28%', '75%') +
      rad(n + 'y2', stop(0, '#fff8e2', .95) + stop(.55, '#fff3d8', .5) + stop(1, '#fff3d8', 0)) +
      rad(n + 'u', stop(0, '#e6c8b8') + stop(.7, '#f4e1d6') + stop(1, '#fbf0e8'), '50%', '35%', '60%') +
      lin(n + 'a', stop(0, '#fdf1e4') + stop(.45, '#f3d3bc') + stop(.8, '#e3a596') + stop(1, '#d48b80')) +
      '</defs><g filter="url(#' + n + 'g)">' +
      // the open lid: champagne-rose outside on its rim, nacre inside, tapering rays, its sheen and a pearl-white rim light
      '<path d="' + kapak.d + '" fill="url(#' + n + 'o)" stroke="#c98478" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="' + kapak.oluk + '" fill="#c98478" fill-opacity=".45"/>' +
      '<path d="' + rim + '" fill="none" stroke="#fffaf3" stroke-width=".9" stroke-opacity=".9"/>' +
      '<path d="' + ic.d + '" fill="url(#' + n + 'k)" stroke="#e6b9ab" stroke-width=".9"/>' +
      '<path d="' + ic.oluk + '" fill="#d9a798" fill-opacity=".35"/>' +
      '<path d="' + ic.sirt + '" fill="#fff" fill-opacity=".55"/>' +
      '<path d="' + ic.d + '" fill="url(#' + n + 's)"/>' +
      // the nest, a warm light in it and the story's scene rising out of it, its bottom behind the lip
      '<ellipse cx="65" cy="70" rx="42" ry="8.5" fill="url(#' + n + 'u)" stroke="#d9ad9c" stroke-width=".9"/>' +
      '<ellipse cx="65" cy="50" rx="34" ry="30" fill="url(#' + n + 'y2)"/>' +
      resimKoy(n, resim, 31, 12, 68, 63, kesik) +
      // the bottom shell in front: shallow bowl, tapering rays, sheen, a thin pearl lip
      '<path d="' + alt + '" fill="url(#' + n + 'a)" stroke="#c98478" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="' + altOluk + '" fill="#c07e72" fill-opacity=".4"/>' +
      '<path d="' + altSirt + '" fill="#fff" fill-opacity=".38"/>' +
      '<path d="' + alt + '" fill="url(#' + n + 's)" opacity=".65"/>' +
      '<path d="' + dudak + '" fill="none" stroke="#fffaf3" stroke-width="1.1" stroke-linecap="round" stroke-opacity=".95"/>' +
      '</g>' + yildiz(n, 11, 27, 6.2) + yildiz(n, 119, 21, 5.3) + yildiz(n, 118, 53, 3.6) + yildiz(n, 8, 55, 3.4));
  }

  function VoiceShellIcon(resim, kesik = true) {
    const n = 'ei' + (++sayac);
    // one closed flat oval scallop: a scalloped top rim, full rounded sides down to the small ears at the hinge
    const C = [75, 98], R = 58, A0 = 200, A1 = 340, LOB = 9, adim = (A1 - A0) / LOB, h = [75, 107];
    let kenar = '', isik = '';
    for (let i = 0; i < LOB; i++) {
      kenar += 'Q' + P(...C, R + 5, A0 + adim * (i + .5)).join(' ') + ' ' + P(...C, R, A0 + adim * (i + 1)).join(' ');
      isik += (i ? '' : 'M' + P(...C, R - 2, A0).join(' ')) + 'Q' + P(...C, R + 2.6, A0 + adim * (i + .5)).join(' ') + ' ' + P(...C, R - 2, A0 + adim * (i + 1)).join(' ');
    }
    const [lx, ly] = P(...C, R, A0), [rx, ry] = P(...C, R, A1);
    const d = 'M' + lx + ' ' + ly + kenar + 'C' + f(rx + 9) + ' ' + f(ry + 12) + ' 123 103 96 105Q101 111 90 112L60 112Q49 111 54 105C27 103 ' + f(lx - 9) + ' ' + f(ly + 12) + ' ' + lx + ' ' + ly + 'Z';
    // its rays, converging on the hinge and tapering out to the rim: grooves between the flutes, light ridges down them
    const kama = (a, w0, w1) => {
      const p = P(...C, R - 2, a), vx = p[0] - h[0], vy = p[1] - h[1], l = Math.hypot(vx, vy), ux = vx / l, uy = vy / l, nx = -uy, ny = ux;
      const s0 = [h[0] + ux * 12, h[1] + uy * 12];
      return 'M' + f(s0[0] + nx * w0) + ' ' + f(s0[1] + ny * w0) + 'L' + f(p[0] + nx * w1) + ' ' + f(p[1] + ny * w1) + 'L' + f(p[0] - nx * w1) + ' ' + f(p[1] - ny * w1) + 'L' + f(s0[0] - nx * w0) + ' ' + f(s0[1] - ny * w0) + 'Z';
    };
    let oluk = '', sirt = '';
    for (let i = 0; i < LOB; i++) { sirt += kama(A0 + adim * (i + .5), 1.6, .5); if (i) oluk += kama(A0 + adim * i, 1.1, .2); }
    // three sound waves out of an upper curve, round-ended, thinning and fading outwards: a deep stroke with a light one on it
    const dalga = (x, y, a0, a1) => [[9, 3.2, 1], [15.5, 2.3, .6], [22, 1.4, .3]].map(([r, w, o]) => {
      const [x0, y0] = P(x, y, r, a0), [x1, y1] = P(x, y, r, a1), yol = 'M' + x0 + ' ' + y0 + 'A' + r + ' ' + r + ' 0 0 1 ' + x1 + ' ' + y1;
      return '<path d="' + yol + '" fill="none" stroke="#2a9fa6" stroke-width="' + w + '" stroke-linecap="round" stroke-opacity="' + o + '"/>' +
        '<path d="' + yol + '" fill="none" stroke="#b5f0ee" stroke-width="' + f(w * .38) + '" stroke-linecap="round" stroke-opacity="' + o + '" transform="translate(-.35 -.45)"/>';
    }).join('');
    return svg('ei-sohbet', '0 0 150 116', '<defs>' + golge(n + 'g') +
      lin(n + 's', stop(0, '#f7fdff') + stop(.35, '#d9f3f5') + stop(.7, '#9fd8e4') + stop(1, '#5fa9cc')) +
      rad(n + 'i', stop(0, '#fff', .9) + stop(.3, '#f4ecff', .45) + stop(.55, '#ffeef4', .3) + stop(.8, '#e6fbf6', .2) + stop(1, '#fff', 0), '40%', '28%', '70%') +
      rad(n + 'l', stop(0, '#fbfeff', .95) + stop(.6, '#f0fbfd', .5) + stop(1, '#f0fbfd', 0)) +
      '<clipPath id="' + n + 'c"><path d="' + d + '"/></clipPath>' +
      '</defs>' + dalga(22, 66, 195, 250) + dalga(128, 66, 290, 345) + '<g filter="url(#' + n + 'g)">' +
      // the shell: body, rays, the ears' lines, its pearly sheen and a thin nacre rim light along the scallops
      '<path d="' + d + '" fill="url(#' + n + 's)" stroke="#3f8fb2" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="' + oluk + '" fill="#3d86ab" fill-opacity=".38"/>' +
      '<path d="' + sirt + '" fill="#fff" fill-opacity=".5"/>' +
      '<path d="M60 106.5v4.5M66 106v5.5M84 106v5.5M90 106.5v4.5" stroke="#5aa3c2" stroke-width=".9" stroke-linecap="round" stroke-opacity=".7"/>' +
      '<path d="' + d + '" fill="url(#' + n + 'i)"/>' +
      '<path d="' + isik + '" fill="none" stroke="#fff" stroke-width=".9" stroke-opacity=".9"/>' +
      // a soft light behind the character; the character at 55 %, clipped inside the shell down into its bottom fold
      '<ellipse cx="75" cy="78" rx="25" ry="23" fill="url(#' + n + 'l)"/>' +
      '<g clip-path="url(#' + n + 'c)">' + resimKoy(n, resim, 54, 54, 42, 50, kesik) + '</g>' +
      '</g>');
  }

  // the colours of the colour words (a colour word on a wagon is drawn in its colour); other words take the pastels in turn
  const RENK = { red: '#e9574b', blue: '#3f8fe3', yellow: '#f6c423', green: '#4cb860', orange: '#f7962f', purple: '#9b62d8',
    pink: '#f27aae', brown: '#a8683a', black: '#55556a', white: '#f3efe6', grey: '#9aa0a8', gray: '#9aa0a8' };
  const PASTEL = ['#f2785c', '#3fb3ae', '#f0a72a', '#9a72d8'];
  const koyu = (hex, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const acik = (hex, k) => '#' + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16); return Math.round(v + (255 - v) * k).toString(16).padStart(2, '0'); }).join('');

  function WordTrainIcon(kelimeler) {
    const n = 'ei' + (++sayac);
    const sozler = (kelimeler || []).slice(0, 2).map(k => String(k));
    const tekerlek = (x, y, r) => '<ellipse cx="' + x + '" cy="' + f(y + r * .95) + '" rx="' + f(r * .9) + '" ry="1.3" fill="#7a5232" fill-opacity=".18"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + n + 't)" stroke="#2f8a87" stroke-width="1.2"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + f(r * .72) + '" fill="none" stroke="#a6e6e2" stroke-width=".8"/>' +
      '<path d="M' + f(x - r * .6) + ' ' + y + 'h' + f(r * 1.2) + 'M' + x + ' ' + f(y - r * .6) + 'v' + f(r * 1.2) + '" stroke="#2f8a87" stroke-width=".8" stroke-opacity=".6"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + f(r * .3) + '" fill="#fff4e3" stroke="#2f8a87" stroke-width=".7"/>';
    // a word in 3D block letters: a stack of deeper copies under it (the depth), its face shaded light to its colour; it stands
    // on the flatbed's low rim, whole and tall (not sunk into it); its depth goes down behind the rim
    const harfler = (soz, i, x) => {
      const r = RENK[soz.toLowerCase()] || PASTEL[i % PASTEL.length], beyaz = soz.toLowerCase() === 'white';
      const boy = soz.length <= 3 ? 30 : soz.length === 4 ? 27 : 25, en = 40;
      const sig = soz.length * boy * .6 > en ? ' textLength="' + en + '" lengthAdjust="spacingAndGlyphs"' : '';
      const t = (dx, dy, fill, ek = '') => '<text x="' + f(x + dx) + '" y="' + f(76 + dy) + '" text-anchor="middle" font-family="\'Baloo 2\', Nunito, sans-serif" font-weight="800" font-size="' + boy + '"' + sig + ' fill="' + fill + '"' + ek + '>' + esc(soz.toUpperCase()) + '</text>';
      const derin = beyaz ? '#c9bfae' : koyu(r, .62);
      return '<defs>' + lin(n + 'h' + i, stop(0, beyaz ? '#ffffff' : acik(r, .55)) + stop(.55, r) + stop(1, beyaz ? '#e2dacb' : koyu(r, .85))) + '</defs>' +
        [4, 3, 2, 1].map(k => t(k * .5, k * .7, derin)).join('') +
        t(0, 0, 'url(#' + n + 'h' + i + ')', ' stroke="' + koyu(r, beyaz ? .78 : .7) + '" stroke-width=".9" paint-order="stroke"');
    };
    // a flatbed wagon with low walls: the word stands on it, whole; its low wooden side, a light top lip, two wheels
    const vagon = (x, i) => (sozler[i] ? harfler(sozler[i], i, x + 18) : '') +
      '<rect x="' + x + '" y="78" width="36" height="10" rx="3" fill="url(#' + n + 'w)" stroke="#a46a37" stroke-width="1.4"/>' +
      '<path d="M' + (x + 3) + ' 83.2h30" stroke="#c4884f" stroke-width="1" stroke-opacity=".7"/><path d="M' + (x + 3) + ' 84h30" stroke="#fff3df" stroke-width=".6" stroke-opacity=".7"/>' +
      '<rect x="' + (x - 1.5) + '" y="75" width="39" height="4.5" rx="2.25" fill="url(#' + n + 'u)" stroke="#a46a37" stroke-width="1.2"/>' +
      tekerlek(x + 9, 90, 6) + tekerlek(x + 27, 90, 6);
    return svg('ei-tren', '0 -4 160 110', '<defs>' + golge(n + 'g', .2) +
      '<filter id="' + n + 'bf" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation=".5"/></filter>' +
      lin(n + 'w', stop(0, '#fbdcae') + stop(.5, '#efbb80') + stop(1, '#d4955a')) +
      lin(n + 'u', stop(0, '#fff0d8') + stop(1, '#f0c48e')) +
      lin(n + 'l', stop(0, '#ffd6c4') + stop(.5, '#f9a587') + stop(1, '#e27d5d')) +
      lin(n + 'c', stop(0, '#fbe3b8') + stop(.5, '#f2c387') + stop(1, '#d99a5c')) +
      lin(n + 'q', stop(0, '#c9f1ee') + stop(1, '#6cc4c0')) +
      lin(n + 'r', stop(0, '#e7b37a') + stop(1, '#b07843')) +
      rad(n + 't', stop(0, '#d6f6f3') + stop(.6, '#8fd8d3') + stop(1, '#5bbab5'), '40%', '35%', '70%') +
      rad(n + 'b', stop(0, '#ffffff') + stop(.7, '#f4f7f8') + stop(1, '#dde8ec'), '38%', '35%', '70%') +
      '</defs>' +
      // the thin wooden rail, only as long as the wheels, and its sleepers
      '<path d="' + Array.from({ length: 8 }, (_, i) => 'M' + (8 + i * 16) + ' 98.5h6').join('') + '" stroke="#c99668" stroke-width="2.2" stroke-linecap="round"/>' +
      '<rect x="4" y="95.6" width="124" height="3" rx="1.5" fill="url(#' + n + 'r)" stroke="#9c6a3a" stroke-width=".6"/>' +
      // soft white steam from the chimney, drifting back
      '<g filter="url(#' + n + 'bf)" stroke="#d3e0e6" stroke-width=".8"><circle cx="99" cy="13" r="5.5" fill="url(#' + n + 'b)"/><circle cx="110" cy="11" r="7" fill="url(#' + n + 'b)"/><circle cx="119" cy="21" r="5" fill="url(#' + n + 'b)"/><circle cx="121" cy="29.5" r="3.2" fill="url(#' + n + 'b)"/></g>' +
      '<g filter="url(#' + n + 'g)">' + vagon(3, 0) + vagon(44, 1) +
      '<path d="M39 84h5M80 84h6" stroke="#a46a37" stroke-width="2.2" stroke-linecap="round"/>' +
      // the engine: a tall cab with its roof and window, a short chubby boiler with a turquoise band, chimney, lamp, cowcatcher
      '<rect x="86" y="42" width="23" height="46" rx="5" fill="url(#' + n + 'c)" stroke="#a46a37" stroke-width="1.5"/>' +
      '<rect x="83" y="36.5" width="29" height="7" rx="3.5" fill="url(#' + n + 'l)" stroke="#c4603f" stroke-width="1.3"/>' +
      '<rect x="91" y="48" width="13" height="12" rx="3.5" fill="#dff7f5" stroke="#a46a37" stroke-width="1.1"/>' +
      '<path d="M93.5 51l3.5-1" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>' +
      '<rect x="106" y="59" width="25" height="29" rx="12" fill="url(#' + n + 'l)" stroke="#c4603f" stroke-width="1.5"/>' +
      '<rect x="113" y="59.6" width="5" height="27.8" fill="url(#' + n + 'q)" stroke="#3a9d98" stroke-width=".8"/>' +
      '<path d="M109 64q10-3.5 19 0" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-opacity=".55" fill="none"/>' +
      '<path d="M121.5 59.5l-1.3-17h8.6l-1.3 17z" fill="url(#' + n + 'l)" stroke="#c4603f" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<rect x="118" y="37.5" width="14" height="5.5" rx="2.75" fill="url(#' + n + 'c)" stroke="#a46a37" stroke-width="1.2"/>' +
      '<circle cx="130" cy="70" r="3.3" fill="#fff4b8" stroke="#d99a2b" stroke-width=".9"/><circle cx="129" cy="69" r="1.1" fill="#fff"/>' +
      '<path d="M129 84l6 8.5h-10z" fill="url(#' + n + 'c)" stroke="#a46a37" stroke-width="1.2" stroke-linejoin="round"/>' +
      tekerlek(97, 88, 8.6) + tekerlek(121, 90, 6) +
      '</g>');
  }

  return { balon: BubbleStageIcon, sohbet: VoiceShellIcon, hikaye: StoryClamIcon, tren: WordTrainIcon, BubbleStageIcon, StoryClamIcon, VoiceShellIcon, WordTrainIcon };
})();
