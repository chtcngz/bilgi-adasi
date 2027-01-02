// Matematik Adası's drawings: a question's c field is drawn above the question (core/js/quiz.js, soruAdasi's cizim).
// c is one string, its parts split by "|": the kind first, then what to draw. No DOM is used, so tools/kapsam.js can
// check that every c draws (matCizim(c) returns an SVG, or throws on a kind it does not know).
//
//   kesir|3|8[|daire]          a fraction as strips (or circles), one whole after another: 11/8 is two wholes
//   sd|8|2|11:?|3:A|ok:2-5     a number line from 0 to 2 cut into eighths; marks (n:label, n in eighths) and hops (ok:a-b)
//   ucgen|A,B,C|4 cm,5 cm,3 cm  a triangle ABC: AB, BC, CA (the numbers give its shape; a side without one is 5)
//   dortgen|A,B,C,D|6|4|6 cm|4 cm   a rectangle (or square) ABCD w × h, its top and right side written
//   aci|40|A,O,B[|?]          an angle AOB of 40°, its arc written (the measure, or what is given)
//   dogru|40|K,L,M,N[|?|40°]  a straight angle KLM and a ray LN 40° from LM; what is written on NLK and NLM
//   iletki|130                 a protractor and an angle of 130° to read on it
//   grafik|Başlık|Eksen|Pzt=16;Salı=17|5     a bar chart, its axis numbered every 5
//   grafik2|Başlık|Eksen|Avukat=60/50;…|10|Kız,Erkek   a bar chart of two series
//   cetele|Başlık|İnek=7;Koyun=12              a tally table
//   kareli|10|6|r:1,1,4,3;r:6,2,3,3;t:1,5,sağ  squared paper: rectangles (x,y,w,h) and half squares
//   bloklar|2|3|2|7            base-ten blocks: thousands, hundreds, tens, ones
//   abakus|3,2,1,2,3,5         an abacus, from the hundred thousands to the ones
//   cetvel|47[|12]             a ruler and a stick 47 mm long, starting at 12 mm (default 0)
//   terazi|8 kg,7 kg,4 kg|5 kg,3 kg,3 kg[|denge]   a pan balance, tilted to the heavier pan unless denge
//   saat|3|00                  a clock
//   acinim|0,1;1,0;1,1;1,2;1,3;2,1   a net of squares (x,y on a grid, x,y,label to write on one); acinimlar|net/net/net/net: four nets, 1-4
//   kupler|2,1;1,1             unit cubes stacked on a grid: heights, rows from back to front
//   simetri|8|6|4|1,1;2,1;3,2  squared paper 8 × 6 with a dashed line of symmetry at x = 4 and the cells shaded
const matCizim = (() => {
  const INK = '#33413f', FILL = '#ffb347', FILL2 = '#7cc0ec', PAPER = '#fffdf7', GRID = '#cfd8dc', KARE = '#9fb0b7';
  const COLORS = ['#ffb347', '#7cc0ec', '#8fd694', '#f7a1c4', '#c3a6ff', '#ffe066'];
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const r = n => Math.round(n * 10) / 10;
  const svg = (w, h, inner, label) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r(w) + ' ' + r(h) + '" role="img" aria-label="' +
    esc(label || 'çizim') + '" font-family="Nunito, sans-serif">' + inner + '</svg>';
  const text = (x, y, t, size = 14, extra = '') => '<text x="' + r(x) + '" y="' + r(y) + '" font-size="' + size + '" text-anchor="middle" dominant-baseline="middle" fill="' + INK + '" font-weight="800"' + extra + '>' + esc(t) + '</text>';
  // extra may carry its own stroke colour (stroke="…"); otherwise the line is ink
  const line = (x1, y1, x2, y2, w = 2, extra = '') => '<line x1="' + r(x1) + '" y1="' + r(y1) + '" x2="' + r(x2) + '" y2="' + r(y2) + '"' +
    (/\bstroke="/.test(extra) ? '' : ' stroke="' + INK + '"') + ' stroke-width="' + w + '" stroke-linecap="round"' + extra + '/>';
  const rect = (x, y, w, h, fill, extra = '') => '<rect x="' + r(x) + '" y="' + r(y) + '" width="' + r(w) + '" height="' + r(h) + '" fill="' + fill + '" stroke="' + INK + '"' +
    (/stroke-width="/.test(extra) ? '' : ' stroke-width="2"') + extra + '/>';
  const num = t => { const m = String(t).match(/\d+/); return m ? +m[0] : null; };
  const list = t => String(t || '').split(',').map(x => x.trim()).filter(x => x !== '');
  const pairs = t => String(t || '').split(';').filter(Boolean).map(p => { const i = p.lastIndexOf('='); return [p.slice(0, i), p.slice(i + 1)]; });

  /* ---------- Fractions ---------- */
  function kesir([pay, payda, kind]) {
    pay = +pay; payda = +payda;
    if (!(payda > 0 && pay >= 0)) throw new Error('kesir: pay ve payda');
    const wholes = Math.max(1, Math.ceil(pay / payda));
    if (kind === 'daire') {
      const R = 46, W = Math.max(200, wholes * 110 + 10), left = (W - wholes * 110 - 10) / 2;
      let out = '';
      for (let k = 0; k < wholes; k++) {
        const cx = left + 60 + k * 110, cy = 56;
        for (let i = 0; i < payda; i++) {
          const a0 = -Math.PI / 2 + i * 2 * Math.PI / payda, a1 = a0 + 2 * Math.PI / payda;
          const on = k * payda + i < pay;
          if (payda === 1) { out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + (on ? FILL : PAPER) + '" stroke="' + INK + '" stroke-width="2"/>'; continue; }
          out += '<path d="M' + cx + ' ' + cy + 'L' + r(cx + R * Math.cos(a0)) + ' ' + r(cy + R * Math.sin(a0)) + 'A' + R + ' ' + R + ' 0 0 1 ' +
            r(cx + R * Math.cos(a1)) + ' ' + r(cy + R * Math.sin(a1)) + 'Z" fill="' + (on ? FILL : PAPER) + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>';
        }
      }
      return svg(W, 112, out, 'Kesir modeli');
    }
    const W = 400, cell = (W - 20) / payda, h = 40;
    let out = '';
    for (let k = 0; k < wholes; k++)
      for (let i = 0; i < payda; i++) out += rect(10 + i * cell, 10 + k * (h + 12), cell, h, k * payda + i < pay ? FILL : PAPER);
    return svg(W, 20 + wholes * (h + 12) - 12, out, 'Kesir modeli');
  }

  /* ---------- Number line ---------- */
  function sd([payda, max, ...marks]) {
    payda = +payda; max = +max;
    if (!(payda > 0 && max > 0)) throw new Error('sd: payda ve uç');
    const steps = payda * max, W = 330, x0 = 18, x1 = W - 26, y = 62, gap = (x1 - x0) / steps;
    const at = n => x0 + n * gap;
    let out = line(x0 - 10, y, x1 + 12, y, 2.5) + '<path d="M' + (x1 + 16) + ' ' + y + 'l-9 -5v10z" fill="' + INK + '"/>';
    for (let n = 0; n <= steps; n++) {
      const big = n % payda === 0;
      out += line(at(n), y - (big ? 10 : 6), at(n), y + (big ? 10 : 6), big ? 2.5 : 1.6);
      if (big) out += text(at(n), y + 24, n / payda, 16);
    }
    let hop = 0;
    for (const m of marks) {
      if (m.startsWith('ok:')) {
        const [a, b] = m.slice(3).split('-').map(Number);
        const color = hop++ % 2 ? '#2f9b7f' : '#e5484d', mid = (at(a) + at(b)) / 2, top = y - 18 - Math.min(36, Math.abs(b - a) * gap * .35);
        out += '<path d="M' + r(at(a)) + ' ' + (y - 4) + 'Q' + r(mid) + ' ' + r(top) + ' ' + r(at(b)) + ' ' + (y - 4) + '" fill="none" stroke="' + color + '" stroke-width="2.5"/>' +
          '<circle cx="' + r(at(b)) + '" cy="' + (y - 4) + '" r="3.5" fill="' + color + '"/>';
        continue;
      }
      const [n, label] = m.split(':');
      out += '<circle cx="' + r(at(+n)) + '" cy="' + y + '" r="6" fill="' + FILL + '" stroke="' + INK + '" stroke-width="2"/>';
      if (label) out += text(at(+n), y - 22, label, 18);
    }
    return svg(W, 98, out, 'Sayı doğrusu');
  }

  /* ---------- Triangles and rectangles ---------- */
  function ucgen([names, sides]) {
    const [A, B, C] = list(names);
    const labels = list(sides);
    const [c, a, b] = [0, 1, 2].map(i => num(labels[i]) || 5);      // AB = c, BC = a, CA = b
    const cosA = Math.max(-0.95, Math.min(0.95, (b * b + c * c - a * a) / (2 * b * c)));
    const P = [[0, 0], [c, 0], [b * cosA, b * Math.sqrt(1 - cosA * cosA)]];
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
    const s = 210 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
    const pts = P.map(([x, y]) => [50 + (x - Math.min(...xs)) * s, 30 + (Math.max(...ys) - y) * s]);
    const W = 100 + (Math.max(...xs) - Math.min(...xs)) * s, H = 70 + (Math.max(...ys) - Math.min(...ys)) * s;
    const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3, cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
    let out = '<polygon points="' + pts.map(p => p.map(r).join(',')).join(' ') + '" fill="#fff3d6" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>';
    [A, B, C].forEach((name, i) => {
      if (!name) return;
      const [x, y] = pts[i], dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1;
      out += text(x + dx / d * 18, y + dy / d * 18, name, 19);
    });
    [[0, 1], [1, 2], [2, 0]].forEach(([i, j], k) => {
      if (!labels[k]) return;
      const mx = (pts[i][0] + pts[j][0]) / 2, my = (pts[i][1] + pts[j][1]) / 2, dx = mx - cx, dy = my - cy, d = Math.hypot(dx, dy) || 1;
      out += text(mx + dx / d * 30, my + dy / d * 20, labels[k], 17);
    });
    return svg(W, H, out, 'Üçgen');
  }
  function dortgen([names, w, h, top, side]) {
    const [A, B, C, D] = list(names);
    w = +w || 6; h = +h || 4;
    const s = Math.min(210 / w, 150 / h), W = w * s + 122, H = h * s + 70, x = 50, y = 30;
    let out = rect(x, y, w * s, h * s, '#e3f2fd', ' stroke-width="2.5"');
    if (A) out += text(x - 14, y - 12, A, 17) + text(x + w * s + 14, y - 12, B, 17) + text(x + w * s + 14, y + h * s + 14, C, 17) + text(x - 14, y + h * s + 14, D, 17);
    if (top) out += text(x + w * s / 2, y + 18, top, 17);
    if (side) out += text(x + w * s + 36, y + h * s / 2, side, 17);
    return svg(W, H, out, 'Dörtgen');
  }

  /* ---------- Angles ---------- */
  const rad = d => d * Math.PI / 180;
  function aci([deg, names, label]) {
    deg = +deg;
    const [A, O, B] = list(names);
    const ox = 150, oy = 150, L = 120, base = 0;
    const p1 = [ox + L, oy], p2 = [ox + L * Math.cos(rad(deg + base)), oy - L * Math.sin(rad(deg + base))];
    const arc = 34, a2 = [ox + arc * Math.cos(rad(deg)), oy - arc * Math.sin(rad(deg))];
    let out = line(ox, oy, p1[0], p1[1], 3) + line(ox, oy, p2[0], p2[1], 3) +
      '<circle cx="' + ox + '" cy="' + oy + '" r="4" fill="' + INK + '"/>' +
      (deg === 90 ? '<path d="M' + (ox + 18) + ' ' + oy + 'v-18h-18" fill="none" stroke="#e5484d" stroke-width="2.5"/>' :
        '<path d="M' + (ox + arc) + ' ' + oy + 'A' + arc + ' ' + arc + ' 0 ' + (deg > 180 ? 1 : 0) + ' 0 ' + r(a2[0]) + ' ' + r(a2[1]) + '" fill="none" stroke="#e5484d" stroke-width="2.5"/>');
    if (O) out += text(ox - 4, oy + 18, O, 17);
    if (A) out += text(p1[0] + 4, p1[1] + 18, A, 17);
    if (B) out += text(p2[0] + (deg > 90 ? -12 : 12), p2[1] - 8, B, 17);
    const mid = rad(deg / 2), lr = 58;
    if (label) out += text(ox + lr * Math.cos(mid), oy - lr * Math.sin(mid), label, 15, ' fill="#c92a2a"');
    const minX = Math.min(ox - 30, p2[0] - 30), maxX = Math.max(p1[0], p2[0]) + 24, minY = p2[1] - 24;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [minX - 40, minY, maxX - minX + 80, 182 - minY].map(r).join(' ') + '" role="img" aria-label="Açı" font-family="Nunito, sans-serif">' + out + '</svg>';
  }
  function dogru([deg, names, big, small]) {
    deg = +deg;
    const [K, L, M, N] = list(names);
    const ox = 170, oy = 130, R = 140;
    const n = [ox + R * Math.cos(rad(deg)), oy - R * Math.sin(rad(deg))];
    let out = line(ox - R, oy, ox + R, oy, 3) + line(ox, oy, n[0], n[1], 3) + '<circle cx="' + ox + '" cy="' + oy + '" r="4" fill="' + INK + '"/>' +
      text(ox - R, oy + 20, K, 17) + text(ox, oy + 20, L, 17) + text(ox + R, oy + 20, M, 17) + text(n[0] + 10, n[1] - 8, N, 17);
    const a = rad(deg), s1 = [ox + 30, oy], s2 = [ox + 30 * Math.cos(a), oy - 30 * Math.sin(a)];
    out += '<path d="M' + s1.map(r).join(' ') + 'A30 30 0 0 0 ' + s2.map(r).join(' ') + '" fill="none" stroke="#2f9b7f" stroke-width="2.5"/>';
    const b1 = [ox + 40 * Math.cos(a), oy - 40 * Math.sin(a)];
    out += '<path d="M' + b1.map(r).join(' ') + 'A40 40 0 0 0 ' + (ox - 40) + ' ' + oy + '" fill="none" stroke="#e5484d" stroke-width="2.5"/>';
    if (small) out += text(ox + 58 * Math.cos(a / 2), oy - 58 * Math.sin(a / 2), small, 17, ' fill="#2b8a3e"');
    if (big) { const m = (a + Math.PI) / 2; out += text(ox + 62 * Math.cos(m), oy - 62 * Math.sin(m), big, 18, ' fill="#c92a2a"'); }
    return svg(340, 160, out, 'Doğru açı');
  }
  function iletki([deg]) {
    deg = +deg;
    const ox = 200, oy = 190, R = 165;
    let out = '<path d="M' + (ox - R) + ' ' + oy + 'A' + R + ' ' + R + ' 0 0 1 ' + (ox + R) + ' ' + oy + 'Z" fill="#e7f5ff" stroke="' + INK + '" stroke-width="2"/>';
    for (let d = 0; d <= 180; d += 5) {
      const big = d % 10 === 0, a = rad(d), len = d % 30 === 0 ? 16 : big ? 11 : 6;
      out += line(ox + R * Math.cos(a), oy - R * Math.sin(a), ox + (R - len) * Math.cos(a), oy - (R - len) * Math.sin(a), d % 30 === 0 ? 2 : 1.2);
      if (d % 30 === 0) out += text(ox + (R - 32) * Math.cos(a), oy - Math.max(11, (R - 32) * Math.sin(a)), d, 17);
    }
    out += '<circle cx="' + ox + '" cy="' + oy + '" r="4" fill="' + INK + '"/>' + line(ox, oy, ox + R + 20, oy, 3.5, ' stroke="#e5484d"') +
      line(ox, oy, ox + (R + 20) * Math.cos(rad(deg)), oy - (R + 20) * Math.sin(rad(deg)), 3.5, ' stroke="#e5484d"');
    return svg(400, 202, out, 'İletki');
  }

  /* ---------- Data ---------- */
  function grafik([title, axis, data, step, legend]) {
    const rows = pairs(data).map(([k, v]) => [k, v.split('/').map(Number)]);
    const two = rows.some(([, v]) => v.length > 1);
    const max = Math.max(...rows.flatMap(([, v]) => v)), st = +step || 1, top = Math.ceil(max / st) * st;
    const W = 330, x0 = 50, y0 = two ? 216 : 198, h = 160, slot = (W - x0 - 4) / rows.length;
    let out = text(W / 2, 12, title, 14.5) + text(9, y0 - h / 2, axis, 13, ' transform="rotate(-90 9 ' + (y0 - h / 2) + ')"');
    for (let v = 0; v <= top; v += st) {
      const y = y0 - v / top * h;
      out += line(x0, y, W - 4, y, 1, ' stroke="' + GRID + '"') + text(x0 - 16, y, v, 13);
    }
    rows.forEach(([k, v], i) => {
      const bw = two ? slot * .32 : slot * .56, start = x0 + i * slot + (slot - bw * v.length) / 2;
      v.forEach((val, j) => { if (val) out += rect(start + j * bw, y0 - val / top * h, bw, val / top * h, COLORS[two ? j : i % COLORS.length], ' stroke-width="1.5"'); });
      out += text(x0 + i * slot + slot / 2, y0 + 14, k, 13);
    });
    out += line(x0, y0, W - 4, y0, 2) + line(x0, y0, x0, y0 - h - 6, 2);
    if (two && legend) list(legend).forEach((name, j) => out += rect(W / 2 - 62 + j * 76, 25, 13, 13, COLORS[j], ' stroke-width="1"') + text(W / 2 - 24 + j * 76, 32, name, 13));
    return svg(W, y0 + 26, out, title);
  }
  function cetele([title, data]) {
    const rows = pairs(data);
    const W = 300, rowH = 38;
    let out = text(W / 2, 14, title, 16);
    rows.forEach(([k, v], i) => {
      const y = 30 + i * rowH;
      out += rect(10, y, 90, rowH, '#f1f3f5', ' stroke-width="1.5"') + rect(100, y, W - 110, rowH, '#fff', ' stroke-width="1.5"') + text(55, y + rowH / 2, k, 16);
      let x = 114;
      for (let n = +v; n > 0; n -= 5) {
        const c = Math.min(5, n);
        for (let j = 0; j < Math.min(4, c); j++) out += line(x + j * 7, y + 8, x + j * 7, y + rowH - 8, 2.2);
        if (c === 5) out += line(x - 4, y + rowH - 10, x + 25, y + 10, 2.2);
        x += 38;
      }
    });
    return svg(W, 40 + rows.length * rowH, out, title);
  }

  /* ---------- Squared paper ---------- */
  function kareli([w, h, shapes]) {
    w = +w; h = +h;
    const s = Math.min(26, 380 / w), W = w * s + 20, H = h * s + 20;
    let out = '';
    let color = 0;
    for (const part of String(shapes || '').split(';').filter(Boolean)) {
      const [kind, rest] = part.split(':');
      const v = rest.split(',');
      if (kind === 'r') { const [x, y, ww, hh] = v.map(Number); out += '<rect x="' + (10 + x * s) + '" y="' + (10 + y * s) + '" width="' + ww * s + '" height="' + hh * s + '" fill="' + COLORS[color++ % COLORS.length] + '"/>'; }
      if (kind === 't') {
        const [x, y] = v.map(Number), X = 10 + x * s, Y = 10 + y * s;
        const pts = { 'sol': [[X, Y], [X, Y + s], [X + s, Y + s]], 'sağ': [[X + s, Y], [X + s, Y + s], [X, Y + s]], 'üst': [[X, Y], [X + s, Y], [X, Y + s]], 'alt': [[X + s, Y], [X + s, Y + s], [X, Y]] }[v[2]] || [[X, Y], [X, Y + s], [X + s, Y + s]];
        out += '<polygon points="' + pts.map(p => p.map(r).join(',')).join(' ') + '" fill="' + COLORS[0] + '"/>';
      }
    }
    for (let i = 0; i <= w; i++) out += line(10 + i * s, 10, 10 + i * s, 10 + h * s, 1.2, ' stroke="' + KARE + '"');
    for (let j = 0; j <= h; j++) out += line(10, 10 + j * s, 10 + w * s, 10 + j * s, 1.2, ' stroke="' + KARE + '"');
    return svg(W, H, out, 'Kareli kâğıt');
  }
  function simetri([w, h, axis, cells]) {
    w = +w; h = +h; axis = +axis;
    const s = Math.min(28, 380 / w), W = w * s + 20, H = h * s + 20;
    let out = '';
    for (const c of String(cells || '').split(';').filter(Boolean)) { const [x, y] = c.split(',').map(Number); out += '<rect x="' + (10 + x * s) + '" y="' + (10 + y * s) + '" width="' + s + '" height="' + s + '" fill="' + FILL + '"/>'; }
    for (let i = 0; i <= w; i++) out += line(10 + i * s, 10, 10 + i * s, 10 + h * s, 1.2, ' stroke="' + KARE + '"');
    for (let j = 0; j <= h; j++) out += line(10, 10 + j * s, 10 + w * s, 10 + j * s, 1.2, ' stroke="' + KARE + '"');
    out += line(10 + axis * s, 4, 10 + axis * s, 16 + h * s, 3, ' stroke="#e5484d" stroke-dasharray="7 5"');
    return svg(W, H, out, 'Simetri doğrusu');
  }

  /* ---------- Place value ---------- */
  function bloklar([th, hu, te, on]) {
    let x = 10, out = '';
    const cube = (x, y, s) => '<path d="M' + x + ' ' + (y + 10) + 'l10 -10h' + s + 'v' + s + 'l-10 10h-' + s + 'z" fill="' + FILL + '" stroke="' + INK + '" stroke-width="1.6"/>' +
      rect(x, y + 10, s, s, '#ffcf87', ' stroke-width="1.6"') + line(x + s, y + 10, x + s + 10, y, 1.6);
    for (let i = 0; i < +th; i++) { out += cube(x, 30, 50); x += 66; }
    for (let i = 0; i < +hu; i++) { out += rect(x, 40, 44, 44, FILL2, ' stroke-width="1.6"'); for (let k = 1; k < 10; k++) out += line(x + k * 4.4, 40, x + k * 4.4, 84, .6) + line(x, 40 + k * 4.4, x + 44, 40 + k * 4.4, .6); x += 52; }
    for (let i = 0; i < +te; i++) { out += rect(x, 40, 8, 44, '#8fd694', ' stroke-width="1.6"'); for (let k = 1; k < 10; k++) out += line(x, 40 + k * 4.4, x + 8, 40 + k * 4.4, .6); x += 13; }
    x += 6;
    for (let i = 0; i < +on; i++) { out += rect(x + (i % 5) * 10, 64 + Math.floor(i / 5) * 10, 8, 8, '#f7a1c4', ' stroke-width="1.4"'); }
    if (+on) x += 54;
    return svg(Math.max(x + 10, 120), 100, out, 'Taban blokları');
  }
  function abakus([digits]) {
    const d = list(digits).map(Number), names = ['YB', 'OB', 'B', 'Y', 'O', 'B'].slice(-d.length);
    const gap = 52, W = d.length * gap + 30;
    let out = rect(10, 150, W - 20, 16, '#b07d48');
    d.forEach((n, i) => {
      const x = 15 + gap / 2 + i * gap;
      out += line(x, 26, x, 150, 4, ' stroke="#8d6e63"');
      for (let k = 0; k < n; k++) out += '<ellipse cx="' + x + '" cy="' + (140 - k * 12) + '" rx="17" ry="6" fill="' + COLORS[i % COLORS.length] + '" stroke="' + INK + '" stroke-width="1.4"/>';
      out += text(x, 182, names[i], 13);
    });
    return svg(W, 194, out, 'Abaküs');
  }

  /* ---------- Measuring ---------- */
  function cetvel([mm, start]) {
    mm = +mm; start = +start || 0;
    const cm = Math.ceil((start + mm) / 10) + 1, W = 340, pad = 14, x0 = 6 + pad, s = (W - 12 - 2 * pad) / (cm * 10);
    let out = rect(6, 48, W - 12, 50, '#fff3bf', ' rx="4"');
    for (let i = 0; i <= cm * 10; i++) {
      const big = i % 10 === 0, mid = i % 5 === 0;
      out += line(x0 + i * s, 49, x0 + i * s, 49 + (big ? 20 : mid ? 14 : 8), big ? 1.8 : 1);
      if (big) out += text(x0 + i * s, 84, i / 10, 16);
    }
    out += rect(x0 + start * s, 14, mm * s, 22, '#7cc0ec');
    out += line(x0 + start * s, 36, x0 + start * s, 49, 1.2, ' stroke-dasharray="3 3"') + line(x0 + (start + mm) * s, 36, x0 + (start + mm) * s, 49, 1.2, ' stroke-dasharray="3 3"');
    return svg(W, 104, out, 'Cetvel');
  }
  function terazi([left, right, mode]) {
    const L = list(left), R = list(right);
    const sum = a => a.reduce((t, x) => t + (num(x) ?? 0), 0);
    const tilt = mode === 'denge' || L.some(x => num(x) === null) || R.some(x => num(x) === null) ? 0 : Math.sign(sum(R) - sum(L)) * 8;
    // the weights stand side by side in the pan, large enough to read on a phone
    const cx = 200, top = 26, arm = 118;
    let out = line(cx, top, cx, 168, 5) + rect(cx - 50, 164, 100, 12, '#b07d48') +
      line(cx - arm, top - tilt, cx + arm, top + tilt, 5) + '<circle cx="' + cx + '" cy="' + top + '" r="7" fill="' + FILL + '" stroke="' + INK + '" stroke-width="2"/>';
    const pan = (x, y, items) => {
      const n = items.length, R = n > 2 ? 23 : 25, floor = y + 92, half = 74;
      let o = line(x, y, x - half + 4, floor, 1.5) + line(x, y, x + half - 4, floor, 1.5) +
        '<path d="M' + (x - half) + ' ' + r(floor) + 'h' + 2 * half + 'q-12 18-' + half + ' 18t-' + half + '-18z" fill="#dee2e6" stroke="' + INK + '" stroke-width="2"/>';
      items.forEach((it, i) => {
        const bx = x + (i - (n - 1) / 2) * 2 * R, by = floor - R;
        o += '<circle cx="' + r(bx) + '" cy="' + r(by) + '" r="' + (R - 1) + '" fill="' + (num(it) === null ? '#ffe066' : COLORS[(i + 1) % COLORS.length]) + '" stroke="' + INK + '" stroke-width="1.5"/>';
        const [v, unit] = String(it).split(' ');
        o += unit ? text(bx, by - 6, v, 18) + text(bx, by + 11, unit, 15) : text(bx, by + 1, v, 22);
      });
      return o;
    };
    // the beam sinks on the heavier side (tilt > 0: the right one)
    out += pan(cx - arm, top - tilt, L) + pan(cx + arm, top + tilt, R);
    return svg(400, 182, out, 'Terazi');
  }
  function saat([h, m]) {
    h = +h; m = +m;
    const cx = 110, cy = 110, R = 100, ring = 74;
    let out = '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    // on a line's own angle, so a whole minute is exactly on its line
    const at = (deg, d) => [cx + d * Math.sin(rad(deg)), cy - d * Math.cos(rad(deg))];
    const ray = (deg, a, b, w, extra) => line(...at(deg, a), ...at(deg, b), w, extra);
    for (let i = 0; i < 60; i++) out += ray(i * 6, i % 5 ? ring - 4 : ring - 8, ring, i % 5 ? 1.2 : 2.6);
    for (let i = 1; i <= 12; i++) out += text(...at(i * 30, 86), i, 16);
    out += ray((h % 12 + m / 60) * 30, 0, 42, 6.5) + ray(m * 6, 0, ring - 8, 3.5, ' stroke="#e5484d"') +
      '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + INK + '"/>';
    return svg(220, 220, out, 'Saat');
  }
  /* ---------- Cubes ---------- */
  function net(cells, ox, oy, s, label) {
    let out = '';
    for (const c of String(cells).split(';').filter(Boolean)) {
      const [x, y, name] = c.split(',');
      out += rect(ox + x * s, oy + y * s, s, s, '#d0ebff') + (name ? text(ox + (+x + .5) * s, oy + (+y + .5) * s, name, s * .45) : '');
    }
    if (label) out += text(ox - 14, oy + 10, label, 18);
    return out;
  }
  function acinim([cells]) {
    return svg(240, 200, net(cells, 20, 10, 44), 'Açınım');
  }
  function acinimlar([all]) {
    // four nets, two in a row, numbered 1-4 (the options already carry A-D)
    const nets = String(all).split('/'), s = 24;
    return svg(300, 226, nets.map((n, i) => net(n, 36 + (i % 2) * 140, 26 + Math.floor(i / 2) * 112, s, (i + 1) + '.')).join(''), 'Açınımlar');
  }
  function kupler([grid]) {
    const rows = String(grid).split(';').map(row => row.split(',').map(Number));
    const s = 26, dx = s * .87, dy = s * .5;
    let out = '';
    const cube = (gx, gy, gz) => {
      const x = 160 + (gx - gy) * dx, y = 120 + (gx + gy) * dy - gz * s;
      return '<path d="M' + r(x) + ' ' + r(y) + 'l' + r(dx) + ' ' + r(-dy) + 'l' + r(dx) + ' ' + r(dy) + 'l' + r(-dx) + ' ' + r(dy) + 'z" fill="#fff3bf" stroke="' + INK + '" stroke-width="1.6"/>' +
        '<path d="M' + r(x) + ' ' + r(y) + 'l' + r(dx) + ' ' + r(dy) + 'v' + s + 'l' + r(-dx) + ' ' + r(-dy) + 'z" fill="#ffb347" stroke="' + INK + '" stroke-width="1.6"/>' +
        '<path d="M' + r(x + dx) + ' ' + r(y + dy) + 'l' + r(dx) + ' ' + r(-dy) + 'v' + s + 'l' + r(-dx) + ' ' + r(dy) + 'z" fill="#ee8345" stroke="' + INK + '" stroke-width="1.6"/>';
    };
    rows.forEach((row, gy) => row.forEach((hgt, gx) => { for (let z = 0; z < hgt; z++) out += cube(gx, gy, z); }));
    const cols = Math.max(...rows.map(row => row.length)), high = Math.max(...rows.flat());
    const x0 = 160 - (rows.length - 1) * dx - 40, x1 = 160 + (cols + 1) * dx + 40, y0 = 120 - dy - high * s, y1 = 120 + (cols + rows.length) * dy + s;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [x0, y0, x1 - x0, y1 - y0].map(r).join(' ') + '" role="img" aria-label="Birim küpler">' + out + '</svg>';
  }

  const KINDS = { kesir, sd, ucgen, dortgen, aci, dogru, iletki, grafik, grafik2: grafik, cetele, kareli, simetri, bloklar, abakus, cetvel, terazi, saat, acinim, acinimlar, kupler };
  return c => {
    const [kind, ...args] = String(c).split('|');
    if (!KINDS[kind]) throw new Error('bilinmeyen çizim: ' + kind);
    return KINDS[kind](args);
  };
})();
