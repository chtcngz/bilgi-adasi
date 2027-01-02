// What a game draws by code is drawn FROM its scene (the owner, 2.1.2027: the sun and the cloud of Hava Olayları looked stuck on the meadow: another line, another light, no depth). A game
// gives the shape and the place; the line, the light, the shade, the haze and the size come from the background picture, read here. No game chooses them itself: a new game that draws
// without this file is stopped before its first publish (S16, tools/dene/ilk-olcum.js). Looked at before any code: node tools/dene cizim <background>.
// PLACES, SIZES AND DISTANCES ARE THE PICTURE'S, never the screen's (the owner, 2.1.2027): the screen is a window on the picture. englishCizim.yer(M, { x, y, en } shares of the picture, geo) → { x, y, en }
//   S = englishCizim.sahne(picture, M, { isik, ortu, olcek })   picture: the background, loaded · M: its plan (w, h, ufuk, alt; sahne.js) · isik: 'sol' | 'sag' where the light comes from, or [x, y] the
//        sun's own place · ortu: [[r, g, b, a] on top, [r, g, b, a] at the horizon] a tint the game lays over the sky (rain, evening)
//        olcek: how large the picture is on the screen × devicePixelRatio (left out: as large as the picture; drawn larger than it is seen costs time). All places and sizes: the picture's own px. →
//     S.cizgi  { renk, en }   the scene's own outline: its colour, its width          S.hava(y)  the air's colour at that height, the tint in it
//     S.derin(y)  → { d, boy, pus, basik }   how far a thing is that stands (its feet) or hangs (its middle) at y: d 0 the horizon … 1 nearest; boy: its size beside the nearest; pus: how much
//        of the air lies over it; basik: how flat a thing in the sky looks. On the ground the same rule as the sizes' (rehber/GORSEL-TASARIM-REHBERI.md 6.1)
//     S.bulut({ x, y, en, no, koyu })     a cloud, en: as wide as it would be nearest (its real width comes from its height in the sky); no: another shape; koyu: 0 … 1 a rain cloud
//     S.metre(y)                          px of a metre where the ground is at y: what a thing is in metres gives its size (a leaf .12, a grass tuft .15, a fence 1, a child 1.2)
//     S.gunesYeri(geo)                    { x, y, en } the sun's place and size, MEASURED: the lowest gap of the land's outline, farther than all there is. No game gives them
//                                         (geo.engel: x → y, the top of what the game itself stands in the scene there, a tree; the sun is looked for beside it or over it)
//     S.gunes(geo, { guc })               → { yer, arka, on } the sun with its light in the sky (behind the land) and over the hills and the ground (before it)
//     S.hacim(path, [l, t, w, h], { renk, y, yerde, ic })     any other shape (a Path2D): filled, shaded, lit at its edge, outlined as the scene's own things. y: where it stands, when not its
//        lower edge · yerde: false  it hangs in the sky · ic: [Path2D, …]  its inner lines, thinner
//        (what stands on the ground has its shade with it: koy lays it under the thing by itself, e.golge is its element, for a game that moves the thing)
//        each → { c: a canvas, l, t, w, h: its box, d: how near }, drawn once; the game moves it with transform. S.koy(parent, it, { s, ox, oy }, name) puts it on the scene, marked for the trials
//     S.gok({ x, y, en }, n, o)           the one cloud spoken of and n more that go away to the horizon, far ones first
//     S.kume({ koyu })                    the whole sky covered, down to the horizon: one sheet, its swellings large overhead, small and flat at the horizon
//     S.golge(it, o)                      the soft shade a thing in the sky lays on the ground, on the side away from the light ({ c, l, t, w, h }; multiplied with the ground)
//     S.zerre(n, { uzak })                n falling or flying pieces at every distance: [{ d, m: px of a metre there, hiz, o, son: where it reaches the ground, x: 0 … 1 over the width, renk(r, g, b) }], far first, more far
//        than near. englishEfekt.oynat(…, { sahne: S, geo }) does the same with its own pieces.
//        A game's own canvas is scaled and moved as the picture is (setTransform(s, 0, 0, s, ox, oy)) and everything on it is in the picture's px
const englishCizim = (() => {
  const sinir = (v, a, b) => Math.min(b, Math.max(a, v)), kar = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), css = (r, o = 1) => 'rgba(' + r.slice(0, 3).map(v => Math.round(sinir(v, 0, 255))).join(', ') + ', ' + o + ')';
  const isikDeger = r => r[0] * .3 + r[1] * .59 + r[2] * .11, koyult = (r, k) => r.map((v, i) => v * (1 - k) + [70, 84, 128][i] * k * .55);      // shade: darker and a little colder, as on the scene's own things
  const tuval = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.ceil(w)), height: Math.max(1, Math.ceil(h)) });
  const orta = l => l.sort((a, b) => a - b)[l.length >> 1];
  // numbers that are the same each time for one seed: a cloud does not change its shape when the window turns
  const zar = n => { let s = (n * 2654435761) >>> 0 || 1; return () => ((s = Math.imul(s ^ s >>> 15, 2246822519) + 3266489917 >>> 0) / 4294967296); };
  const okunan = new WeakMap();

  /* ---------- the picture is read once ---------- */
  function oku(resim, M) {
    let o = okunan.get(resim); if (o) return o;
    const W = resim.naturalWidth || resim.width, H = resim.naturalHeight || resim.height, k = Math.min(1, 844 / W), w = Math.round(W * k), h = Math.round(H * k), c = tuval(w, h), x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(resim, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, ufuk = Math.round(M.ufuk * k), al = (X, Y) => { const i = (Y * w + X) * 4; return [d[i], d[i + 1], d[i + 2]]; };
    // the air: the middle tone of a row, from the top to the horizon. Each row keeps to the tone over it: a tree, a roof or a hill before the sky is not air
    const satir = (y, yakin) => { const l = [[], [], []]; for (let X = 4; X < w; X += 5) { const r = al(X, y); if (!yakin || Math.hypot(...r.map((v, i) => v - yakin[i])) < 34) r.forEach((v, i) => l[i].push(v)); } return l[0].length < 8 ? yakin : l.map(orta); };
    const gok = []; for (let i = 0, r; i <= 32; i++) { r = satir(Math.round(sinir(ufuk * (i / 32) * .96, 2, h - 1)), r); if (i % 4 === 0) gok.push(r); }
    // its line: on the land, narrow and much darker than what lies on both sides of it
    const renk = [], en = []; const son = Math.min(h - 8, Math.round((M.alt || M.h) * k));
    for (let y = ufuk + 2; y < son; y += 3) for (let X = 8; X < w - 8; X += 2) {
      const a = isikDeger(al(X, y)); for (const [dx, dy] of [[0, 1], [1, 0]]) {
        const s = isikDeger(al(X - dx * 6, y - dy * 6)), t = isikDeger(al(X + dx * 6, y + dy * 6)); if (Math.min(s, t) - a < 42 || a > isikDeger(al(X - dx, y - dy)) || a > isikDeger(al(X + dx, y + dy))) continue;
        let n = 1; const esik = a + (Math.min(s, t) - a) * .5; for (const q of [-1, 1]) for (let j = 1; j < 6 && isikDeger(al(X + dx * q * j, y + dy * q * j)) < esik; j++) n++;
        renk.push(al(X, y)); en.push(n); break;
      }
    }
    // the land's outline: in each of 60 columns, where the sky ends (the first sudden step under the middle of the sky)
    const tepe = Array.from({ length: 60 }, (_, i) => { const X = Math.round(sinir((i + .5) / 60 * w, 2, w - 3)); let y = Math.round(ufuk * .3); while (y < h - 4 && al(X, y + 2).reduce((t, v, j) => t + Math.abs(v - al(X, y)[j]), 0) < 42) y++; return Math.min(y, ufuk * 1.06) / k; });
    const var_ = renk.length > 60, koyu = renk.sort((a, b) => isikDeger(a) - isikDeger(b)).slice(0, Math.ceil(renk.length * .6));
    o = { W, H, gok, tepe, cizgi: { renk: var_ ? [0, 1, 2].map(i => orta(koyu.map(r => r[i]))) : [84, 76, 70], en: (var_ ? sinir(orta(en), 1.5, 4) : 2) / k, var: var_ }, yer: y => satir(Math.round(sinir(y * k, 0, h - 1))) };
    okunan.set(resim, o); return o;
  }

  function sahne(resim, M, { isik = 'sol', ortu, olcek = 1 } = {}) {
    const o = oku(resim, M), ufuk = M.ufuk, on = M.alt || M.h, oran = M.ufukOran || .45, gunesi = Array.isArray(isik) ? isik : null, cizgi = { renk: o.cizgi.renk, en: o.cizgi.en };
    const hava = y => { const t = sinir(y / ufuk, 0, 1) * 8, i = Math.min(7, Math.floor(t)), r = kar(o.gok[i], o.gok[i + 1], t - i); if (!ortu) return r; const q = kar(ortu[0], ortu[1], t / 8); return kar(r, q.slice(0, 3), q[3]); };
    // in the sky: the higher over the horizon, the nearer overhead. On the ground: the lower, the nearer
    const derin = (y, gokte = y < ufuk) => { const d = gokte ? sinir((ufuk - y) / (ufuk * .72), 0, 1) : sinir((y - ufuk) / (on - ufuk), 0, 1); return { d, boy: gokte ? .2 + .8 * d : oran + (1 - oran) * d, pus: gokte ? .62 * (1 - d) ** 1.3 : .3 * (1 - d) ** 1.6, basik: gokte ? .62 + .38 * d : 1 }; };
    // from a place to the light, one long
    const yon = (x, y) => { const v = gunesi ? [gunesi[0] - x, gunesi[1] - y] : [isik === 'sag' ? .62 : -.62, -.78], n = Math.hypot(...v) || 1; return n < 1e-6 ? [0, -1] : v.map(a => a / n); };
    // the outline on a thing of that colour: the scene's line, a part of the thing's own dark in it; thinner and paler far away
    const kalem = (renk, y, { d, pus }, guc = 1) => ({ renk: kar(kar(cizgi.renk, koyult(renk, .62), .45), hava(y), pus), en: cizgi.en * (.42 + .58 * d) * guc });
    const kutulu = (w, h, pay, l, t) => { const q = Math.min(1, olcek, 1400 / (w + 2 * pay)), c = tuval((w + 2 * pay) * q, (h + 2 * pay) * q), x = c.getContext('2d'); x.scale(q, q); x.translate(pay - l, pay - t); x.lineJoin = x.lineCap = 'round'; return [c, x, { l: l - pay, t: t - pay, w: w + 2 * pay, h: h + 2 * pay }]; };
    // the air over what is drawn, never over what is empty
    const sisle = (x, b, y, pus, renk = hava(y)) => { x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 1; x.fillStyle = css(renk, pus); x.fillRect(b.l, b.t, b.w, b.h); x.globalCompositeOperation = 'source-over'; };

    // what stands on the ground: its own shape laid down away from the light, and the dark line where it touches (the colour: karakter.js golge.renk, B1)
    function yereGolge(c, b, [l, t, w, h], y) {
      const [ix] = yon(l + w / 2, t), uz = h * .62, [g, x, k] = kutulu(w + 2 * uz, h * .36, cizgi.en, l - uz, y - h * .27), z = yerGolgesi(y).renk, a = tuval(g.width, g.height), p = a.getContext('2d'), m = x.getTransform();
      p.setTransform(m); p.transform(1, 0, ix * .9, .27, -ix * .9 * y, y * .73); p.drawImage(c, b.l, b.t, b.w, b.h); p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'source-in';
      const f = p.createLinearGradient(0, (y - h * .27 - k.t) * m.d, 0, (y - k.t) * m.d); f.addColorStop(0, 'rgba(' + z + ', .1)'); f.addColorStop(1, 'rgba(' + z + ', .55)'); p.fillStyle = f; p.fillRect(0, 0, a.width, a.height);
      x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(a, 0, 0); x.restore();
      x.translate(l + w / 2, y); x.scale(1, .13); const e = x.createRadialGradient(0, 0, w * .1, 0, 0, w * .52); e.addColorStop(0, 'rgba(' + z + ', .95)'); e.addColorStop(.6, 'rgba(' + z + ', .7)'); e.addColorStop(1, 'rgba(' + z + ', 0)'); x.fillStyle = e; x.beginPath(); x.arc(0, 0, w * .52, 0, 7); x.fill();
      return { c: g, ...k, d: 1, tur: 'yergolge', carp: true };
    }
    function hacim(yol, [l, t, w, h], { renk, y = t + h, yerde = true, ic = [] }) {
      const u = derin(y, !yerde), [c, x, b] = kutulu(w, h, cizgi.en * 2, l, t), [ix, iy] = yon(l + w / 2, t + h / 2), r = kar(renk, hava(Math.min(y, ufuk * .9)), .1), g = koyult(r, .42), q = Math.min(w, h), k = kalem(renk, Math.min(y, ufuk), u);
      x.save(); x.clip(yol);
      const z = x.createLinearGradient(l + w / 2 + ix * w / 2, t + h / 2 + iy * h / 2, l + w / 2 - ix * w / 2, t + h / 2 - iy * h / 2); z.addColorStop(0, css(kar(r, [255, 250, 232], .24))); z.addColorStop(.45, css(r)); z.addColorStop(1, css(kar(r, g, .55))); x.fillStyle = z; x.fillRect(b.l, b.t, b.w, b.h);
      // the shade's own edge, as a brush leaves it: everything but the shape moved towards the light
      const a = tuval(c.width, c.height), y2 = a.getContext('2d'), m = x.getTransform(); y2.fillStyle = css(g, .5); y2.fillRect(0, 0, a.width, a.height); y2.setTransform(m); y2.translate(ix * q * .12, iy * q * .12); y2.globalCompositeOperation = 'destination-out'; y2.shadowColor = '#000'; y2.shadowBlur = q * .05 * m.a; y2.fill(yol);
      x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(a, 0, 0); x.restore();
      x.restore(); x.strokeStyle = css(k.renk); x.lineWidth = k.en; x.stroke(yol); x.lineWidth = k.en * .6; x.globalAlpha = .7; ic.forEach(p => x.stroke(p)); sisle(x, b, Math.min(y, ufuk), u.pus * .8); return { c, ...b, d: u.d, tur: 'hacim', golgesi: yerde ? yereGolge(c, b, [l, t, w, h], y) : null };
    }

    function bulut({ x: X, y: Y, en, no = 1, koyu = 0, kalin = 1, ortude }) {
      const u = derin(Y, true), R = zar(no + 3), w = en * u.boy, h = w * .46 * u.basik, l = X - w / 2, t = Y - h / 2, [ix, iy] = yon(X, Y), [c, x, b] = kutulu(w, h, w * .03 + cizgi.en, l, t);
      // a few puffs of very different sizes, the largest not in the middle; flat below, its ends round
      const ust = .36 + R() * .26, ayna = R() < .5, top = [[ust, .47, .46], [ust - .2, .62, .32], [ust + .22, .6, .35], [ust - .33 * (ust / .5), .76, .2], [ust + .4 * ((1 - ust) / .6), .75, .22], [ust + .1, .42, .3]].map(([a, e, r]) => [l + w * sinir((ayna ? 1 - a : a) + (R() - .5) * .04, .1, .9), t + h * (e + (R() - .5) * .05), h * r * (.92 + R() * .16)]), taban = t + h * .95;
      const gece = sinir((150 - isikDeger(hava(Y))) / 150, 0, 1), beyaz = kar(kar([255, 254, 250], hava(Y), .06 + .36 * gece), [132, 143, 160], koyu), golgesi = kar(kar(hava(Y * .55), [158, 172, 208], .45 * (1 - gece * .5)), [70, 82, 104], koyu), k = kalem(kar(golgesi, [104, 120, 150], .5), Y, u, .7 * kalin), govde = new Path2D();
      for (const [a, e, r] of top) { const q = Math.min(r, taban - e); govde.moveTo(a + r, e); govde.ellipse(a, e, r, q, 0, 0, 7); } const ust_ = new Path2D(govde), y1 = t + h * .7, r1 = (taban - y1) / 2, x1 = l + w * .03 + r1, x2 = l + w * .97 - r1; govde.moveTo(x1, y1); govde.lineTo(x2, y1); govde.arc(x2, y1 + r1, r1, -Math.PI / 2, Math.PI / 2); govde.lineTo(x1, taban); govde.arc(x1, y1 + r1, r1, Math.PI / 2, Math.PI * 1.5);
      for (let i = 0; i < 4; i++) { const r = h * (.1 + R() * .05), a = l + w * (.16 + .22 * i + (R() - .5) * .07); govde.moveTo(a + r * 2, taban - r * .55); govde.ellipse(a, taban - r * .55, r * 2, r, 0, 0, 7); }      // (its underside is not ruled)
      // (the outline of all of them together: drawn under the filling, so that only its outer half is left)
      x.strokeStyle = css(k.renk); x.lineWidth = k.en * 2; x.stroke(govde); x.save(); x.clip(govde); x.fillStyle = css(beyaz); x.fillRect(b.l, b.t, b.w, b.h);
      // the shade as a brush lays it: what is left of the cloud when its own shape is moved towards the light, twice, wide and pale, then narrow and deeper
      const a = tuval(c.width, c.height), p = a.getContext('2d'), m = x.getTransform(), sol = Math.sign(ix) || 1;
      const firca = (yol, dx, dy, o_, yum) => { const [ilk, kes] = Array.isArray(yol) ? yol : [yol, yol]; p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'source-over'; p.shadowColor = 'transparent'; p.clearRect(0, 0, a.width, a.height); p.setTransform(m); p.fillStyle = css(golgesi, o_); p.fill(ilk); p.globalCompositeOperation = 'destination-out'; p.translate(dx, dy); p.shadowColor = '#000'; p.shadowBlur = yum * m.a; p.fillStyle = '#000'; p.fill(kes); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(a, 0, 0); x.restore(); };
      firca([govde, ust_], sol * h * .1, -h * .2, .36, h * .14); firca([govde, ust_], sol * h * .04, -h * .05, .42, h * .035);
      // the front puffs stand before the others: a soft shade behind each, on the side away from the light
      for (const i of [1, 2, 3]) { const [X1, Y1, r] = top[i], t1 = new Path2D(); t1.arc(X1, Y1 + r * .18, r * .92, 0, 7); firca(t1, sol * r * .16, -r * .12, .3, r * .2);
        const e = Math.atan2(-.8, sol * .6); x.strokeStyle = css(k.renk, .42); x.lineWidth = k.en * .8; x.beginPath(); x.arc(X1, Y1 + r * .18, r * .92, e - .5, e + .62); x.stroke(); }
      x.restore(); sisle(x, b, Y, ortude ? .18 + u.pus * .8 : u.pus, ortude);
      if (ortude) { const e = x.createLinearGradient(0, t + h * .42, 0, taban); e.addColorStop(0, '#0000'); e.addColorStop(1, '#000'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = e; x.fillRect(b.l, b.t, b.w, b.h); }
      return { c, ...b, d: u.d, tur: 'bulut' };
    }

    // how many px a metre is where the ground is at y: the eye stands 1.6 m over it, so the horizon cuts every thing at that height (the fence of the meadow comes out 1 m at each of its posts)
    const metre = y => Math.max(0, y - ufuk) / 1.6;
    /** Where the sun is in THIS picture: farther than everything in it, so smaller than the far hills' own things, and where the land is lowest and the sky comes down between it. */
    function gunesYeri({ W, s: olc, ox, oy, ust = 0, engel } = {}) {
      const en = Math.sqrt(M.w * ufuk) * .115, pay = olc ? [-ox / olc, (W - ox) / olc] : [0, M.w], ort = (pay[0] + pay[1]) / 2, yari = (pay[1] - pay[0]) / 2; let iyi = null; const tepe = o.tepe.map((t, i) => Math.min(t, engel ? engel((i + .5) / 60 * M.w) : t));
      tepe.forEach((_, i) => { const x = (i + .5) / 60 * M.w; if (Math.abs(x - ort) > yari - en * .9) return; const en_ust = Math.min(...tepe.filter((_, j) => Math.abs((j + .5) / 60 * M.w - x) < en * .9)), puan = en_ust - Math.abs(x - ort) / yari * ufuk * .05; if (!iyi || puan > iyi.puan) iyi = { x, en_ust, puan }; });
      const y = Math.max(iyi.en_ust - en * 1.45, olc ? (ust - oy) / olc + en : 0); return { x: iyi.x, y, en };
    }
    /** The sun and all it does to the scene → { yer, arka: [its light in the air, its rays, itself] behind the land, on: [its light over the hills before it and on the ground] }. geo: the window (sahne.js yer);
     *  guc: 1, more on a sunny day. No line round it and no face: it is light, as far as anything is. */
    // (soft: it is a lit disc, never a lamp in the eye; the owner, 2.1.2027)
    function gunes(geo, { guc = 1, yer: g = gunesYeri(geo) } = {}) {
      const { x: X, y: Y, en } = g, r = en / 2, q = .25, katman = (h, tur, ciz) => { const c = tuval(M.w * q, h * q), x = c.getContext('2d'); x.scale(q, q); ciz(x); return { c, l: 0, t: 0, w: M.w, h, d: 0, tur }; };
      const yay = (x, R, l, h) => { const z = x.createRadialGradient(X, Y, 0, X, Y, R); l.forEach(([k, r, a]) => z.addColorStop(k, css(r, Math.min(1, a)))); x.fillStyle = z; x.fillRect(0, 0, M.w, h); }, ufk = ufuk * 1.14;
      const hale = katman(ufk, 'hale', x => { yay(x, en * 9, [[0, [255, 244, 190], .32 * guc], [.16, [255, 242, 186], .22 * guc], [.45, [255, 244, 206], .1 * guc], [1, [255, 246, 220], 0]], ufk); yay(x, en * 1.5, [[0, [255, 248, 214], .5], [.36, [255, 246, 208], .38], [1, [255, 244, 190], 0]], ufk); });
      // rays: wide, soft, of uneven length, no edge to any of them
      const R = zar(7), kutu = en * 9, [ci, xi, bi] = (() => { const c = tuval(kutu * q, kutu * q), x = c.getContext('2d'); x.scale(q, q); x.translate(kutu / 2 - X, kutu / 2 - Y); return [c, x, { l: X - kutu / 2, t: Y - kutu / 2, w: kutu, h: kutu }]; })();
      for (let i = 0; i < 15; i++) { const a = (i + (R() - .5) * .5) / 15 * Math.PI * 2, uz = en * (2.3 + R() * 2.1), gen = .05 + R() * .05, z = xi.createRadialGradient(X, Y, r * 1.1, X, Y, uz); z.addColorStop(0, css([255, 248, 206], .09 * guc)); z.addColorStop(1, css([255, 246, 200], 0)); xi.fillStyle = z; for (const k of [1, .75, .5, .25]) { xi.beginPath(); xi.moveTo(X, Y); xi.arc(X, Y, uz, a - gen * k, a + gen * k); xi.fill(); } }
      const isin = { c: ci, ...bi, d: 0, tur: 'isin' };
      const [c, x, b] = kutulu(en * 1.3, en * 1.3, 0, X - en * .65, Y - en * .65), z = x.createRadialGradient(X, Y, 0, X, Y, r * 1.1); for (const [k, r, a] of [[0, [255, 236, 152], 1], [.45, [255, 229, 128], 1], [.86, [255, 216, 92], 1], [.91, [254, 208, 84], .95], [.97, [255, 214, 104], 0]]) z.addColorStop(k, css(r, a)); x.fillStyle = z; x.fillRect(b.l, b.t, b.w, b.h);
      // over the land: what is before the sun is washed by it, most where it is nearest to it; then the light lies on the ground towards us
      const tasan = katman(M.h, 'isikta', x => { x.save(); x.translate(X, ufuk); x.scale(1, .62); const R2 = (M.h - ufuk) * 1.7, w = x.createRadialGradient(0, 0, 0, 0, 0, R2); w.addColorStop(0, css([255, 240, 150], .26 * guc)); w.addColorStop(.5, css([255, 240, 158], .13 * guc)); w.addColorStop(1, css([255, 240, 170], 0)); x.fillStyle = w; x.beginPath(); x.rect(-M.w * 2, 0, M.w * 4, M.h * 2); x.fill(); x.restore();
        const f = x.createLinearGradient(0, ufuk, 0, ufuk + (M.h - ufuk) * .3); f.addColorStop(0, '#0000'); f.addColorStop(1, '#000'); x.globalCompositeOperation = 'destination-in'; x.fillStyle = f; x.fillRect(0, 0, M.w, M.h); x.globalCompositeOperation = 'source-over';      // (no edge where the ground begins)
        yay(x, en * 4.6, [[0, [255, 244, 186], .24 * guc], [.35, [255, 243, 178], .15 * guc], [1, [255, 240, 170], 0]], M.h); });
      return { yer: g, arka: [hale, isin, { c, ...b, d: 0, tur: 'gunes' }], on: [tasan] };
    }

    // one cloud near, the others smaller, flatter and paler towards the horizon, never in one row, never behind the near one alone
    function gok({ x, y, en, no = 1, koyu = 0 }, n = 4, { sol = 0, sag = M.w } = {}) {
      const R = zar(no + 11), l = [], alt = ufuk * .95, genis = sag - sol;
      for (let i = 0; i < n; i++) { const a = (i + 1) / n, Y = y + (alt - y) * (.42 + .58 * a ** .8), yan = i % 2 ? .24 : .76; l.push({ x: sol + genis * sinir(yan + (R() - .5) * .34 + (a > .8 ? (i % 2 ? .22 : -.2) : 0), .06, .94), y: Y, en: en * (.72 + R() * .5), no: no + i * 7 + 2, koyu }); }
      return [...l.sort((p, q) => q.y - p.y), { x, y, en, no, koyu }].map(bulut);
    }
    // one sheet over the whole sky, seen from below: large and far apart overhead, smaller, flatter and closer together down to the horizon. Its swellings melt into it, none is a cloud of its own
    // (35 clouds take long on an old phone: laid on one sheet and four layers by distance, kept for the same picture, tint and size; each call gives copies)
    function kume({ koyu = 0, no = 3 } = {}) {
      const ad = [koyu, no, olcek.toFixed(3), JSON.stringify(ortu || 0), isik].join('|'), sakli = o.kume ||= new Map();
      if (!sakli.has(ad)) {
        const [alt, ...l] = kumeCiz({ koyu, no }), kat = [0, 1, 2, 3].map(i => { const k = l.filter(b => Math.min(3, Math.floor(b.d * 4)) === i); if (!k.length) return null;
          const t = Math.min(...k.map(b => b.t)), h = Math.max(...k.map(b => b.t + b.h)) - t, [c, x, b] = kutulu(M.w, h, 0, 0, t); k.forEach(b => x.drawImage(b.c, b.l, b.t, b.w, b.h)); return { c, ...b, d: (i + .5) / 4, tur: 'bulut' }; }).filter(Boolean);
        if (sakli.size > 3) sakli.delete(sakli.keys().next().value); sakli.set(ad, [alt, ...kat]);
      }
      return sakli.get(ad).map(it => { const c = tuval(it.c.width, it.c.height); c.getContext('2d').drawImage(it.c, 0, 0); return { ...it, c }; });
    }
    function kumeCiz({ koyu, no }) {
      const R = zar(no + 29), l = [], [c, x, b] = kutulu(M.w, ufuk * 1.14, 0, 0, 0), ton = q => kar(kar([196, 205, 219], [84, 95, 115], koyu), kar([232, 236, 240], [136, 148, 164], koyu), (1 - sinir(q, 0, 1)) ** 1.5), g = x.createLinearGradient(0, 0, 0, ufuk), buyuk = Math.sqrt(M.w * ufuk) * .8;
      for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, css(ton(1 - i / 8))); x.fillStyle = g; x.fillRect(0, 0, M.w, b.h);
      // (each where there is room for one of its size at that distance: no rows)
      const yeri = []; for (let i = 0; i < 700 && yeri.length < 34; i++) {
        const q = .05 + .97 * R() ** 1.5, w = buyuk * (.12 + .88 * q) * (.78 + R() * .44), X = M.w * (R() * 1.16 - .08), Y = ufuk * (1 - q), h = w * .46 * derin(Y, true).basik;
        if (yeri.every(p => Math.hypot((p.X - X) / (p.w + w), (p.Y - Y) / (p.h + h)) > .4)) yeri.push({ X, Y, w, h });
      }
      yeri.sort((p, q) => q.Y - p.Y).forEach((p, i) => l.push(bulut({ x: p.X, y: p.Y, en: p.w / derin(p.Y, true).boy, no: no + i * 5, koyu: koyu * .88, kalin: .35, ortude: ton(1 - p.Y / ufuk) })));
      return [{ c, ...b, d: 1, tur: 'ortu' }, ...l];
    }
    const yerGolgesi = y => englishKarakter.golge.renk(o.yer(y));
    function golge(it, { uzak = .5 } = {}) {
      const X = it.l + it.w / 2, [ix] = yon(X, it.t), y = ufuk + (on - ufuk) * (.14 + .8 * it.d * uzak), w = Math.min(it.w * 1.15, M.w * .5), h = w * (.16 + .1 * it.d), x0 = X - ix * w * .35, [c, x, b] = kutulu(w, h, 0, x0 - w / 2, y - h / 2), z = yerGolgesi(y).renk;
      // the cloud's own uneven patch, soft all round
      x.translate(x0, y); x.scale(1, h / w); for (const [a, e, r, q] of [[-.2, .06, .28, .3], [.16, -.05, .32, .34], [0, .02, .48, .26]]) { const g = x.createRadialGradient(a * w, e * w, 0, a * w, e * w, r * w); for (const [k, o_] of [[0, 1], [.35, .86], [.6, .5], [.82, .16], [1, 0]]) g.addColorStop(k, 'rgba(' + z + ', ' + q * o_ + ')'); x.fillStyle = g; x.beginPath(); x.arc(a * w, e * w, r * w, 0, 7); x.fill(); }
      return { c, ...b, d: it.d, tur: 'golge', carp: true };
    }
    // pieces in the air over the ground at son: m, the px of a metre there, is their only size. Evenly over the distances as the eye counts them: many far, few near
    function zerre(n, { uzak = 2.1, tohum = 5 } = {}) {
      const R = zar(tohum), altin = .618034, enM = metre(M.h);
      return Array.from({ length: n }, (_, i) => { const son = ufuk + (M.h - ufuk) * sinir(.05 + .95 * ((i + .5) / n) ** uzak + (R() - .5) * .04, .04, 1), m = metre(son), d = m / enM; return { i, d, m, boy: d, hiz: d * (.9 + R() * .2), o: .42 + .58 * Math.sqrt(d), son, x: (i * altin + R() * .05) % 1, renk: (...r) => css(kar(r, hava(ufuk * .7), .55 * (1 - d) ** 2)) }; });
    }
    // on the page: an element where the picture stands (s: how large, ox, oy: where, sahne.js yer). What the trials read: what it is, how near, the size it was made for
    function koy(ust, it, { s, ox, oy }, ad = it.tur) {
      const e = it.c; e.className = 'cz cz-' + it.tur; Object.assign(e.dataset, { cizim: ad, derin: it.d.toFixed(2), en: Math.round(it.w * s) });
      Object.assign(e.style, { position: 'absolute', left: ox + it.l * s + 'px', top: oy + it.t * s + 'px', width: it.w * s + 'px', height: it.h * s + 'px', mixBlendMode: it.carp ? 'multiply' : '', pointerEvents: 'none' }); if (it.golgesi) e.golge = koy(ust, it.golgesi, { s, ox, oy }); ust.append(e); return e;
    }
    return { M, cizgi, cizgisi: o.cizgi.var, hava, derin, metre, yon, hacim, bulut, gunesYeri, gunes, gok, kume, golge, zerre, koy };
  }
  // where a thing stands in the PICTURE: x a share of its width, y of its sky (0 the top, 1 the horizon), en of the sky's own size. The screen is only the window on it: a thing that
  // would be cut by the window's edge (or by what lies over it down to ust) is moved in just enough (pay: what goes round it too, in its own radii; a sun with rays 1.85)
  function yer(M, { x, y, en, pay = 1.12 }, { W, s, ox, oy, ust = 0 }) {
    const sol = (0 - ox) / s, sag = (W - ox) / s, tepe = (ust - oy) / s, e = Math.min(en * Math.sqrt(M.w * M.ufuk), (sag - sol) * .9 / pay, (M.ufuk - tepe) * .92 / pay), r = e / 2 * pay;
    return { x: sinir(x * M.w, sol + r, sag - r), y: sinir(y * M.ufuk, tepe + r, Math.max(tepe + r, M.ufuk - r)), en: e };
  }
  return { sahne, yer };
})();
