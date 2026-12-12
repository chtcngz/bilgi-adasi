// Bilgi Adası · 15 Gerçekçi 3B Süs + 4 Tema Bitkileri + Kum & Çakıl Üreteci (WebGL1)
// Büyükler: gemi, kale, sandik, dalgic, amfora, mercan, kemer
// Küçükler: yildiz, istiridye, sakayik, yengec, salyangoz, kestane, sarmal, kabarcik
(function (global) {
  'use strict';

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mix3(a, b, t) {
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  }
  function seeded(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Zemin kum yüksekliği fonksiyonu (tüm süsler, bitkiler, yengeç ve salyangoz bu yüzeye oturur!)
  function sandHeightAt(x, z) {
    const base = -2.28;
    const backSlope = (-z) * 0.14; // arkaya doğru doğal hafif yükselti
    const dune = Math.sin(x * 0.52 + 0.4) * 0.10 + Math.cos(z * 0.85 - 0.3) * 0.06 + Math.sin(x * 1.15 - z * 0.9) * 0.035;
    return base + backSlope + dune;
  }

  // 3B Süs Geometri Toplayıcı
  function createDecorBuilder() {
    const pos = [], norm = [], col = [], meta = [], idx = [];

    function addV(x, y, z, nx, ny, nz, r, g, b, m0, m1, m2, m3) {
      const i = pos.length / 3;
      const l = Math.hypot(nx, ny, nz) || 1;
      pos.push(x, y, z);
      norm.push(nx / l, ny / l, nz / l);
      col.push(clamp(r, 0, 1), clamp(g, 0, 1), clamp(b, 0, 1));
      meta.push(m0 || 0, m1 || 0, m2 || 0, m3 || 0);
      return i;
    }
    function addTri(a, b, c) { idx.push(a, b, c); }
    function addQuad(a, b, c, d) { idx.push(a, b, c, a, c, d); }

    // Kutu (ahşap kalas, kale duvarı, sandık gövdesi vb.)
    function addBox(cx, cy, cz, sx, sy, sz, rotX, rotY, rotZ, color, m) {
      const hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
      const cxR = Math.cos(rotX || 0), sxR = Math.sin(rotX || 0);
      const cyR = Math.cos(rotY || 0), syR = Math.sin(rotY || 0);
      const czR = Math.cos(rotZ || 0), szR = Math.sin(rotZ || 0);
      function xf(x, y, z) {
        // Z -> X -> Y dönüş
        let x1 = x * czR - y * szR, y1 = x * szR + y * czR, z1 = z;
        let y2 = y1 * cxR - z1 * sxR, z2 = y1 * sxR + z1 * cxR, x2 = x1;
        let x3 = x2 * cyR + z2 * syR, z3 = -x2 * syR + z2 * cyR, y3 = y2;
        return [x3, y3, z3];
      }
      const faces = [
        { n: [ 0,  0,  1], v: [[-hx,-hy, hz],[ hx,-hy, hz],[ hx, hy, hz],[-hx, hy, hz]] },
        { n: [ 0,  0, -1], v: [[ hx,-hy,-hz],[-hx,-hy,-hz],[-hx, hy,-hz],[ hx, hy,-hz]] },
        { n: [ 0,  1,  0], v: [[-hx, hy, hz],[ hx, hy, hz],[ hx, hy,-hz],[-hx, hy,-hz]] },
        { n: [ 0, -1,  0], v: [[-hx,-hy,-hz],[ hx,-hy,-hz],[ hx,-hy, hz],[-hx,-hy, hz]] },
        { n: [ 1,  0,  0], v: [[ hx,-hy, hz],[ hx,-hy,-hz],[ hx, hy,-hz],[ hx, hy, hz]] },
        { n: [-1,  0,  0], v: [[-hx,-hy,-hz],[-hx,-hy, hz],[-hx, hy, hz],[-hx, hy,-hz]] }
      ];
      const mm = m || [0, 0, 0, 0];
      for (let f = 0; f < faces.length; f++) {
        const fc = faces[f];
        const rn = xf(fc.n[0], fc.n[1], fc.n[2]);
        const sIdx = pos.length / 3;
        for (let k = 0; k < 4; k++) {
          const rv = xf(fc.v[k][0], fc.v[k][1], fc.v[k][2]);
          const shade = 0.92 + 0.08 * (rn[1] * 0.5 + 0.5);
          addV(cx + rv[0], cy + rv[1], cz + rv[2], rn[0], rn[1], rn[2],
            color[0] * shade, color[1] * shade, color[2] * shade,
            mm[0], mm[1], mm[2], mm[3]);
        }
        addQuad(sIdx, sIdx + 1, sIdx + 2, sIdx + 3);
      }
    }

    // Organik kaya / küre (gürültülü pürüzsüzleştirilmiş elipsoid)
    function addRock(cx, cy, cz, rx, ry, rz, segU, segV, rough, seed, colorFn, metaFn) {
      const start = pos.length / 3;
      for (let iv = 0; iv <= segV; iv++) {
        const v = iv / segV;
        const phi = v * Math.PI;
        const sp = Math.sin(phi), cp = Math.cos(phi);
        for (let iu = 0; iu <= segU; iu++) {
          const u = iu / segU;
          const th = u * Math.PI * 2;
          const nx = sp * Math.cos(th), ny = cp, nz = sp * Math.sin(th);
          const nNoise = rough > 0 ? (
            Math.sin(nx * 4.3 + seed) * Math.cos(ny * 3.9 + seed * 1.3) * 0.55 +
            Math.sin(nz * 6.7 - seed * 0.7) * Math.cos(nx * 5.2) * 0.45
          ) * rough : 0;
          const rad = 1 + nNoise;
          const x = cx + nx * rx * rad;
          const y = cy + ny * ry * rad;
          const z = cz + nz * rz * rad;
          const c = typeof colorFn === 'function' ? colorFn(u, v, nx, ny, nz, x, y, z) : colorFn;
          const m = typeof metaFn === 'function' ? metaFn(u, v, x, y, z) : (metaFn || [0, 0, 0, 0]);
          addV(x, y, z, nx / (rx || 1), ny / (ry || 1), nz / (rz || 1), c[0], c[1], c[2], m[0], m[1], m[2], m[3]);
        }
      }
      const ring = segU + 1;
      for (let iv = 0; iv < segV; iv++) {
        for (let iu = 0; iu < segU; iu++) {
          const a = start + iv * ring + iu;
          const b = a + ring;
          addQuad(a, b, b + 1, a + 1);
        }
      }
    }

    // Dönen yüzey / torna (amfora, dalgıç kaskı, kule, sütun, mercan dalı)
    function addLathe(cx, cy, cz, profPts, segs, rotX, rotZ, colorFn, metaFn) {
      const start = pos.length / 3;
      const cxR = Math.cos(rotX || 0), sxR = Math.sin(rotX || 0);
      const czR = Math.cos(rotZ || 0), szR = Math.sin(rotZ || 0);
      function xf(x, y, z) {
        let x1 = x * czR - y * szR, y1 = x * szR + y * czR, z1 = z;
        let y2 = y1 * cxR - z1 * sxR, z2 = y1 * sxR + z1 * cxR;
        return [x1, y2, z2];
      }
      const nP = profPts.length;
      for (let i = 0; i < nP; i++) {
        const t = i / (nP - 1);
        const r = profPts[i][0], y = profPts[i][1];
        const prev = profPts[Math.max(0, i - 1)];
        const next = profPts[Math.min(nP - 1, i + 1)];
        const dr = next[0] - prev[0], dy = next[1] - prev[1];
        const nr = dy, ny = -dr;
        for (let j = 0; j <= segs; j++) {
          const u = j / segs;
          const th = u * Math.PI * 2;
          const ct = Math.cos(th), st = Math.sin(th);
          const lv = xf(ct * r, y, st * r);
          const ln = xf(ct * nr, ny, st * nr);
          const xw = cx + lv[0], yw = cy + lv[1], zw = cz + lv[2];
          const c = typeof colorFn === 'function' ? colorFn(u, t, xw, yw, zw) : colorFn;
          const m = typeof metaFn === 'function' ? metaFn(u, t, xw, yw, zw) : (metaFn || [0, 0, 0, 0]);
          addV(xw, yw, zw, ln[0], ln[1], ln[2], c[0], c[1], c[2], m[0], m[1], m[2], m[3]);
        }
      }
      const ring = segs + 1;
      for (let i = 0; i < nP - 1; i++) {
        for (let j = 0; j < segs; j++) {
          const a = start + i * ring + j;
          const b = a + ring;
          addQuad(a, a + 1, b + 1, b);
        }
      }
    }

    // Eğri 3B boru / dal (mercan dalları, kemer yayı, anemon dokunaçları, sarmal kabuk, yengeç bacakları)
    function addTube(pts, radii, segs, colorFn, metaFn) {
      const start = pos.length / 3;
      const n = pts.length;
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const p = pts[i];
        const pPrev = pts[Math.max(0, i - 1)];
        const pNext = pts[Math.min(n - 1, i + 1)];
        let tx = pNext[0] - pPrev[0], ty = pNext[1] - pPrev[1], tz = pNext[2] - pPrev[2];
        const tl = Math.hypot(tx, ty, tz) || 1;
        tx /= tl; ty /= tl; tz /= tl;
        let ax = 0, ay = 0, az = 1;
        if (Math.abs(tz) > 0.85) { ax = 1; az = 0; }
        let bx = ty * az - tz * ay, by = tz * ax - tx * az, bz = tx * ay - ty * ax;
        const bl = Math.hypot(bx, by, bz) || 1;
        bx /= bl; by /= bl; bz /= bl;
        const cx = ty * bz - tz * by, cy = tz * bx - tx * bz, cz = tx * by - ty * bx;
        const r = Array.isArray(radii) ? radii[i] : radii;
        for (let j = 0; j <= segs; j++) {
          const u = j / segs;
          const th = u * Math.PI * 2;
          const ct = Math.cos(th), st = Math.sin(th);
          const nx = bx * ct + cx * st, ny = by * ct + cy * st, nz = bz * ct + cz * st;
          const x = p[0] + nx * r, y = p[1] + ny * r, z = p[2] + nz * r;
          const c = typeof colorFn === 'function' ? colorFn(t, u, x, y, z) : colorFn;
          const m = typeof metaFn === 'function' ? metaFn(t, u, x, y, z) : (metaFn || [0, 0, 0, 0]);
          addV(x, y, z, nx, ny, nz, c[0], c[1], c[2], m[0], m[1], m[2], m[3]);
        }
      }
      const ring = segs + 1;
      for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < segs; j++) {
          const a = start + i * ring + j;
          const b = a + ring;
          addQuad(a, b, b + 1, a + 1);
        }
      }
    }

    function finish(extra) {
      return Object.assign({
        positions: new Float32Array(pos),
        normals: new Float32Array(norm),
        colors: new Float32Array(col),
        metas: new Float32Array(meta),
        indices: new Uint16Array(idx),
        hingePivot: [0, 0, 0],
        colliders: [] // [{ x, y, z, r }] yerel uzayda çarpışma küreleri
      }, extra || {});
    }

    return { addV, addTri, addQuad, addBox, addRock, addLathe, addTube, finish };
  }

  // ==================== 15 SÜS MODELİ ====================

  // 1. Batık gemi (gemi)
  function buildGemi() {
    const B = createDecorBuilder();
    const woodDark = [0.34, 0.22, 0.14], woodMid = [0.46, 0.30, 0.19], moss = [0.24, 0.44, 0.26];
    // Eğik batık gövde kaburgası
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.22;
      const w = 0.34 * Math.cos((i / 3.8) * Math.PI * 0.5);
      B.addBox(x, 0.20 + Math.abs(i) * 0.02, 0, 0.20, 0.34, w * 1.7, 0, 0, -0.14,
        i % 2 === 0 ? woodMid : woodDark, [0, 0, 0, 0.05]);
    }
    // Yan küpeşte & pruva
    B.addBox(-0.78, 0.34, 0, 0.36, 0.36, 0.26, 0, 0, 0.28, woodMid, [0, 0, 0, 0.05]);
    B.addBox( 0.72, 0.44, 0, 0.42, 0.48, 0.46, 0, 0, -0.14, woodDark, [0, 0, 0, 0.05]);
    // Kırık ana direk & seren
    B.addBox(-0.08, 0.80, 0, 0.09, 0.96, 0.09, 0.06, 0, -0.22, woodDark, [0, 0, 0, 0.04]);
    B.addBox(-0.18, 0.94, 0, 0.62, 0.06, 0.06, 0, 0.2, -0.35, woodMid, [0, 0, 0, 0.04]);
    // Yırtık yosunlu yelken parçası
    B.addBox(-0.20, 0.74, 0.04, 0.44, 0.34, 0.03, 0, 0.15, -0.25, [0.76, 0.78, 0.68], [0.22, 0, 0, 0.0]);
    // Güvertede yosun & kaya kümeleri
    B.addRock(-0.40, 0.36, 0.18, 0.16, 0.10, 0.14, 8, 6, 0.22, 11, moss);
    B.addRock( 0.56, 0.66, -0.05, 0.14, 0.08, 0.16, 8, 6, 0.20, 19, moss);
    return B.finish({
      colliders: [
        { x: -0.45, y: 0.32, z: 0, r: 0.48 },
        { x:  0.15, y: 0.42, z: 0, r: 0.52 },
        { x:  0.65, y: 0.44, z: 0, r: 0.48 },
        { x: -0.10, y: 0.95, z: 0, r: 0.32 }
      ]
    });
  }

  // 2. Su altı kalesi (kale)
  function buildKale() {
    const B = createDecorBuilder();
    const st1 = [0.54, 0.56, 0.58], st2 = [0.42, 0.46, 0.48], roof = [0.26, 0.44, 0.58], moss = [0.24, 0.48, 0.30];
    // Ana kale gövdesi + mazgallar
    B.addBox(0, 0.42, 0, 0.96, 0.84, 0.62, 0, 0, 0, st1, [0, 0, 0, 0.06]);
    for (let i = -2; i <= 2; i++) {
      B.addBox(i * 0.20, 0.89, 0.26, 0.12, 0.14, 0.12, 0, 0, 0, st2, [0, 0, 0, 0.06]);
    }
    // Karanlık kemerli kale kapısı
    B.addBox(0, 0.22, 0.31, 0.26, 0.40, 0.06, 0, 0, 0, [0.10, 0.14, 0.20], [0, 0, 0, 0.0]);
    // Sol ve sağ silindirik kuleler + konik çatılar
    const towerProf = [[0.24, 0], [0.23, 0.95], [0.26, 1.02], [0.26, 1.12], [0.02, 1.48]];
    const towerCol = (u, t) => t > 0.72 ? roof : mix3(st2, st1, (Math.sin(t * 28) * 0.5 + 0.5) * 0.6 + 0.2);
    B.addLathe(-0.56, 0, 0.04, towerProf, 12, 0, 0, towerCol);
    B.addLathe( 0.56, 0, -0.04, [[0.22, 0], [0.21, 0.80], [0.24, 0.86], [0.24, 0.96], [0.02, 1.28]], 12, 0, 0, towerCol);
    // Kule dibinde yosunlu kayalar
    B.addRock(-0.52, 0.10, 0.28, 0.20, 0.12, 0.16, 8, 6, 0.22, 3, moss);
    B.addRock( 0.48, 0.12, 0.26, 0.18, 0.11, 0.14, 8, 6, 0.24, 7, moss);
    return B.finish({
      colliders: [
        { x:  0.00, y: 0.48, z: 0, r: 0.62 },
        { x: -0.56, y: 0.68, z: 0, r: 0.40 },
        { x:  0.56, y: 0.60, z: 0, r: 0.38 }
      ]
    });
  }

  // 3. Hazine sandığı (sandik — dokununca 3B kapağı açılır, içi altın & inci dolu!)
  function buildSandik() {
    const B = createDecorBuilder();
    const wood = [0.46, 0.27, 0.13], woodDark = [0.32, 0.18, 0.09], gold = [0.98, 0.78, 0.18];
    const pivot = [0, 0.46, -0.26];
    // Alt gövde duvarları (içi boşluklu görünsün diye 4 duvar + taban)
    B.addBox(0, 0.06, 0, 0.84, 0.12, 0.52, 0, 0, 0, woodDark);
    B.addBox(0, 0.26,  0.23, 0.84, 0.40, 0.06, 0, 0, 0, wood);
    B.addBox(0, 0.26, -0.23, 0.84, 0.40, 0.06, 0, 0, 0, wood);
    B.addBox(-0.39, 0.26, 0, 0.06, 0.40, 0.46, 0, 0, 0, wood);
    B.addBox( 0.39, 0.26, 0, 0.06, 0.40, 0.46, 0, 0, 0, wood);
    // Pirinç köşe bantları & ön kilit
    B.addBox(-0.34, 0.26, 0.265, 0.07, 0.42, 0.025, 0, 0, 0, gold, [0, 0, 0, 0.85]);
    B.addBox( 0.34, 0.26, 0.265, 0.07, 0.42, 0.025, 0, 0, 0, gold, [0, 0, 0, 0.85]);
    B.addBox( 0.00, 0.38, 0.275, 0.13, 0.14, 0.04, 0, 0, 0, gold, [0, 0, 0, 0.90]);
    // Sandık içi parlak altın sikke tepeciği & inciler
    const rnd = seeded(77);
    B.addRock(0, 0.28, 0, 0.34, 0.14, 0.18, 10, 6, 0.16, 4, [0.96, 0.76, 0.14], [0, 0, 0, 0.92]);
    for (let i = 0; i < 12; i++) {
      const gx = (rnd() - 0.5) * 0.56, gz = (rnd() - 0.5) * 0.28;
      const isPearl = i % 4 === 0;
      B.addRock(gx, 0.38 + rnd() * 0.06, gz, 0.06, 0.045, 0.06, 7, 5, 0.04, i,
        isPearl ? [0.98, 0.95, 0.92] : [1.0, 0.84, 0.22], [0, 0, 0, 0.95]);
    }
    // Menteşeli kubbeli üst kapak (aMeta.y = 1.0 -> shader'da uOpenAmt ile açılır!)
    for (let s = 0; s < 5; s++) {
      const ang = (s / 4) * Math.PI;
      const ly = 0.46 + Math.sin(ang) * 0.17;
      const lz = Math.cos(ang) * 0.25;
      B.addBox(0, ly, lz, 0.86, 0.08, 0.14, ang - Math.PI * 0.5, 0, 0, s % 2 === 0 ? wood : woodDark, [0, 1.0, 0, 0.08]);
    }
    // Kapağın üstündeki pirinç şeritler
    B.addBox(-0.34, 0.58, 0, 0.07, 0.16, 0.50, 0, 0, 0, gold, [0, 1.0, 0, 0.85]);
    B.addBox( 0.34, 0.58, 0, 0.07, 0.16, 0.50, 0, 0, 0, gold, [0, 1.0, 0, 0.85]);
    return B.finish({
      hingePivot: pivot,
      colliders: [{ x: 0, y: 0.36, z: 0, r: 0.58 }]
    });
  }

  // 4. Dalgıç kaskı (dalgic)
  function buildDalgic() {
    const B = createDecorBuilder();
    const copper = [0.76, 0.50, 0.26], patina = [0.28, 0.56, 0.46], glass = [0.46, 0.84, 0.92];
    // Göğüslük + küresel bakır başlık (hafif yana yatık)
    const helmProf = [
      [0.44, 0.00], [0.46, 0.08], [0.34, 0.18], [0.32, 0.24],
      [0.37, 0.42], [0.36, 0.62], [0.28, 0.78], [0.14, 0.88], [0.02, 0.91]
    ];
    B.addLathe(0, 0, 0, helmProf, 16, 0.08, -0.14,
      (u, t) => mix3(copper, patina, Math.max(0, Math.sin(u * 14 + t * 9) * 0.45)),
      () => [0, 0, 0, 0.75]);
    // Ön ve yan cam pencereler + pirinç ızgaralar
    B.addRock(0.06, 0.50, 0.34, 0.15, 0.16, 0.06, 10, 8, 0, 1, glass, [0, 0, 0, 0.95]);
    B.addBox(0.06, 0.50, 0.39, 0.26, 0.028, 0.028, 0, 0, 0, copper, [0, 0, 0, 0.80]);
    B.addBox(0.06, 0.50, 0.39, 0.028, 0.28, 0.028, 0, 0, 0, copper, [0, 0, 0, 0.80]);
    B.addRock(-0.30, 0.52, 0.04, 0.05, 0.11, 0.11, 8, 6, 0, 2, glass, [0, 0, 0, 0.90]);
    B.addRock( 0.34, 0.46, 0.04, 0.05, 0.11, 0.11, 8, 6, 0, 3, glass, [0, 0, 0, 0.90]);
    // Hava valfi
    B.addBox(0.18, 0.88, -0.02, 0.08, 0.12, 0.08, 0, 0, -0.15, patina, [0, 0, 0, 0.65]);
    return B.finish({
      colliders: [{ x: 0, y: 0.45, z: 0, r: 0.54 }]
    });
  }

  // 5. Antik testiler (amfora — biri dik, biri kuma yarı gömülü yatık)
  function buildAmfora() {
    const B = createDecorBuilder();
    const terra = [0.76, 0.44, 0.28], terraDark = [0.54, 0.30, 0.19], moss = [0.24, 0.46, 0.30];
    const amphProf = [
      [0.06, 0.00], [0.16, 0.12], [0.28, 0.34], [0.30, 0.52],
      [0.24, 0.68], [0.12, 0.82], [0.11, 0.96], [0.17, 1.06], [0.13, 1.08]
    ];
    const colFn = (u, t) => {
      const m = Math.max(0, Math.sin(u * 12 + t * 8) - 0.35);
      let c = mix3(terraDark, terra, 0.35 + 0.65 * Math.sin(t * Math.PI));
      if (t > 0.35 && t < 0.72 && m > 0.15) c = mix3(c, moss, m * 0.75);
      return c;
    };
    // Ana dik amfora (hafif eğimli)
    B.addLathe(-0.20, -0.04, -0.05, amphProf, 16, 0.06, 0.16, colFn);
    // İki zarif kulbu
    for (let s = -1; s <= 1; s += 2) {
      B.addTube([
        [-0.20 + s * 0.11, 0.88, -0.05],
        [-0.20 + s * 0.28, 0.82, -0.05],
        [-0.20 + s * 0.30, 0.64, -0.05],
        [-0.20 + s * 0.22, 0.54, -0.05]
      ], 0.028, 7, terra);
    }
    // İkinci yatık yarı gömülü küçük amfora
    B.addLathe(0.36, 0.18, 0.16, amphProf.map(p => [p[0] * 0.72, p[1] * 0.72]), 14, 0.25, -1.25, colFn);
    return B.finish({
      colliders: [
        { x: -0.20, y: 0.48, z: -0.05, r: 0.44 },
        { x:  0.34, y: 0.22, z:  0.14, r: 0.32 }
      ]
    });
  }

  // 6. Mercan kayalığı (mercan — katmanlı kaya + geyik boynuzu + beyin mercanı + masa mercanı)
  function buildMercan() {
    const B = createDecorBuilder();
    const rockCol = (u, v, nx, ny) => mix3([0.34, 0.32, 0.36], [0.54, 0.50, 0.46], ny * 0.5 + 0.5);
    // Ana resif kaya tabanı
    B.addRock(0, 0.22, 0, 0.72, 0.30, 0.46, 12, 8, 0.22, 21, rockCol);
    B.addRock(-0.34, 0.44, -0.08, 0.36, 0.26, 0.30, 10, 7, 0.24, 33, rockCol);
    // Beyin mercanı kubbesi (sarı-yeşil kıvrımlı)
    B.addRock(0.32, 0.42, 0.14, 0.24, 0.20, 0.22, 12, 8, 0.12, 41,
      (u, v) => mix3([0.78, 0.68, 0.26], [0.46, 0.58, 0.22], 0.5 + 0.5 * Math.sin(u * 26 + v * 16)));
    // Dallı geyik boynuzu mercanları (canlı pembe-mercan & turuncu)
    const branches = [
      { pts: [[-0.26,0.52,-0.04],[-0.38,0.82,-0.08],[-0.46,1.08,-0.05]], c: [0.98, 0.42, 0.48] },
      { pts: [[-0.36,0.78,-0.06],[-0.20,1.02, 0.04]], c: [1.0, 0.52, 0.58] },
      { pts: [[ 0.02,0.44,-0.06],[ 0.06,0.78,-0.10],[ 0.12,1.06,-0.06]], c: [1.0, 0.56, 0.24] },
      { pts: [[ 0.05,0.74,-0.08],[-0.08,0.96, 0.04]], c: [1.0, 0.68, 0.36] },
      { pts: [[ 0.10,0.68,-0.06],[ 0.28,0.92,-0.12]], c: [0.96, 0.48, 0.22] }
    ];
    for (let i = 0; i < branches.length; i++) {
      const br = branches[i];
      const rads = br.pts.map((_, k) => lerp(0.062, 0.026, k / (br.pts.length - 1)));
      B.addTube(br.pts, rads, 7, (t) => mix3(br.c, [1.0, 0.88, 0.82], t * 0.35), (t) => [t * 0.15, 0, 0, 0.12]);
    }
    // Mor masa mercanı katmanı
    B.addRock(-0.46, 0.36, 0.22, 0.24, 0.06, 0.18, 10, 5, 0.12, 55, [0.72, 0.38, 0.82]);
    return B.finish({
      colliders: [
        { x:  0.00, y: 0.34, z: 0, r: 0.62 },
        { x: -0.26, y: 0.82, z: 0, r: 0.36 },
        { x:  0.12, y: 0.80, z: 0, r: 0.34 }
      ]
    });
  }

  // 7. Kaya kemeri (kemer — ORTA TÜNELİ AÇIK! Balıklar altından ve arkasından yüzebilir!)
  function buildKemer() {
    const B = createDecorBuilder();
    const rockFn = (t, u, x, y) => {
      const m = Math.max(0, Math.sin(x * 7 + y * 5) * 0.5 + 0.5);
      return mix3([0.36, 0.38, 0.42], [0.56, 0.54, 0.48], m * 0.7 + clamp(y * 0.4, 0, 0.3));
    };
    // Sol ve sağ güçlü taban kayaları
    B.addRock(-0.78, 0.24, 0, 0.34, 0.32, 0.36, 10, 7, 0.24, 12, (u,v,nx,ny,nz,x,y) => rockFn(0,0,x,y));
    B.addRock( 0.78, 0.24, 0, 0.34, 0.32, 0.36, 10, 7, 0.24, 24, (u,v,nx,ny,nz,x,y) => rockFn(0,0,x,y));
    // Kemer gövdesi (yüksek, geniş geçitli yarım kemer tüpü)
    const archPts = [], archRads = [];
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = Math.PI * (1 - t); // PI -> 0
      const x = Math.cos(ang) * 0.80;
      const y = 0.26 + Math.sin(ang) * 1.18;
      const z = Math.sin(t * Math.PI) * -0.06;
      archPts.push([x, y, z]);
      archRads.push(0.24 - 0.04 * Math.sin(t * Math.PI) + 0.025 * Math.sin(t * 17));
    }
    B.addTube(archPts, archRads, 10, rockFn);
    // Üst kemerde yosun detayları
    B.addRock(-0.18, 1.54, 0.02, 0.22, 0.09, 0.16, 8, 5, 0.20, 61, [0.24, 0.50, 0.32]);
    B.addRock( 0.28, 1.44, -0.02, 0.18, 0.08, 0.14, 8, 5, 0.20, 62, [0.26, 0.54, 0.34]);
    return B.finish({
      // ÖNEMLİ: Orta kısım (x ≈ 0, y ≈ 0.3..1.1) tamamen AÇIK bırakılır ki balıklar kemerin içinden geçebilsin!
      colliders: [
        { x: -0.80, y: 0.36, z: 0, r: 0.38 },
        { x: -0.68, y: 0.92, z: 0, r: 0.32 },
        { x:  0.80, y: 0.36, z: 0, r: 0.38 },
        { x:  0.68, y: 0.92, z: 0, r: 0.32 },
        { x:  0.00, y: 1.44, z: 0, r: 0.34 }
      ]
    });
  }

  // 8. Deniz yıldızı (yildiz)
  function buildYildiz() {
    const B = createDecorBuilder();
    const c1 = [0.96, 0.42, 0.24], c2 = [1.0, 0.68, 0.42];
    B.addRock(0, 0.07, 0, 0.16, 0.09, 0.16, 10, 6, 0.10, 8, c1);
    for (let k = 0; k < 5; k++) {
      const ang = (k / 5) * Math.PI * 2 + 0.3;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      B.addTube([
        [ca * 0.08, 0.08, sa * 0.08],
        [ca * 0.24, 0.07, sa * 0.24],
        [ca * 0.42, 0.04, sa * 0.42]
      ], [0.09, 0.06, 0.018], 7, (t) => mix3(c1, c2, t), (t) => [t * 0.08, 0, 0, 0.12]);
    }
    return B.finish({ colliders: [{ x: 0, y: 0.08, z: 0, r: 0.34 }] });
  }

  // 9. İncili istiridye (istiridye — dokununca üst kabuk açılır, parlayan 3B inci görünür!)
  function buildIstiridye() {
    const B = createDecorBuilder();
    const shellOut = [0.84, 0.68, 0.72], shellIn = [0.98, 0.88, 0.90];
    const pivot = [0, 0.14, -0.24];
    // Alt kabuk
    B.addRock(0, 0.10, 0, 0.38, 0.10, 0.30, 14, 7, 0.08, 13,
      (u, v, nx, ny) => ny > 0.1 ? shellIn : mix3(shellOut, [0.68, 0.50, 0.56], 0.5 + 0.5 * Math.sin(u * 24)));
    // Parlak yanardöner 3B inci
    B.addRock(0, 0.19, 0.03, 0.105, 0.105, 0.105, 12, 8, 0, 1, [0.99, 0.96, 0.95], [0, 0, 0, 0.98]);
    // Menteşeli üst kabuk (aMeta.y = 1.0 -> uOpenAmt ile açılır!)
    B.addRock(0, 0.22, 0, 0.38, 0.11, 0.30, 14, 7, 0.08, 14,
      (u, v, nx, ny) => ny < -0.1 ? shellIn : mix3(shellOut, [0.68, 0.50, 0.56], 0.5 + 0.5 * Math.sin(u * 24)),
      () => [0, 1.0, 0, 0.25]);
    return B.finish({
      hingePivot: pivot,
      colliders: [{ x: 0, y: 0.18, z: 0, r: 0.38 }]
    });
  }

  // 10. Deniz şakayığı (sakayik — 24 dalgalanan dokunaç)
  function buildSakayik() {
    const B = createDecorBuilder();
    const rnd = seeded(91);
    // Etli taban gövdesi
    B.addLathe(0, 0, 0, [[0.24, 0], [0.22, 0.12], [0.26, 0.24], [0.16, 0.28]], 12, 0, 0, [0.76, 0.24, 0.42]);
    // 24 akıntıda salınan ışıltılı uçlu dokunaç
    for (let i = 0; i < 24; i++) {
      const ringT = i < 10 ? 0.45 : 0.85;
      const ang = (i / (i < 10 ? 10 : 14)) * Math.PI * 2 + rnd() * 0.4;
      const r0 = 0.19 * ringT;
      const lean = 0.14 + ringT * 0.22;
      const h = 0.36 + rnd() * 0.24;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      B.addTube([
        [ca * r0, 0.22, sa * r0],
        [ca * (r0 + lean * 0.55), 0.22 + h * 0.55, sa * (r0 + lean * 0.55)],
        [ca * (r0 + lean), 0.22 + h, sa * (r0 + lean)]
      ], [0.036, 0.028, 0.015], 5,
      (t) => mix3([0.94, 0.32, 0.54], [0.98, 0.84, 0.46], Math.pow(t, 1.6)),
      (t) => [t * 0.85, 0, 0, 0.20]);
    }
    return B.finish({ colliders: [{ x: 0, y: 0.28, z: 0, r: 0.38 }] });
  }

  // 11. Yengeç (yengec — kumda yürür, dokununca kıskaç sallar!)
  function buildYengec() {
    const B = createDecorBuilder();
    const red = [0.90, 0.26, 0.16], orange = [0.98, 0.46, 0.22];
    // Kabuk
    B.addRock(0, 0.18, 0, 0.28, 0.12, 0.21, 12, 8, 0.06, 5, (u, v, nx, ny) => mix3(red, orange, ny * 0.5 + 0.5));
    // Saplı gözler
    for (let s = -1; s <= 1; s += 2) {
      B.addBox(s * 0.10, 0.30, 0.14, 0.03, 0.10, 0.03, 0, 0, 0, orange);
      B.addRock(s * 0.10, 0.36, 0.15, 0.04, 0.04, 0.04, 6, 5, 0, 1, [0.06, 0.06, 0.08], [0, 0, 0, 0.9]);
    }
    // İki büyük kıskaç (aMeta.z = ±1.0 -> yürürken & selamlarken hareket eder!)
    for (let s = -1; s <= 1; s += 2) {
      B.addTube([
        [s * 0.22, 0.18, 0.10],
        [s * 0.36, 0.24, 0.20],
        [s * 0.32, 0.32, 0.26]
      ], [0.042, 0.058, 0.072], 6, orange, () => [0, 0, s * 1.2, 0.25]);
    }
    // 6 yürüyüş bacağı
    for (let s = -1; s <= 1; s += 2) {
      for (let k = -1; k <= 1; k++) {
        const zOff = k * 0.09 - 0.04;
        B.addTube([
          [s * 0.22, 0.14, zOff],
          [s * 0.38, 0.15, zOff],
          [s * 0.44, 0.02, zOff]
        ], [0.028, 0.022, 0.015], 5, red, () => [0, 0, s * (k % 2 === 0 ? 0.8 : -0.8), 0.1]);
      }
    }
    return B.finish({ colliders: [{ x: 0, y: 0.20, z: 0, r: 0.34 }] });
  }

  // 12. Salyangoz (salyangoz — kumda yavaşça süzülür)
  function buildSalyangoz() {
    const B = createDecorBuilder();
    const bodyCol = [0.90, 0.78, 0.56];
    // Yumuşak taban gövde + antenler
    B.addRock(0.04, 0.07, 0, 0.30, 0.07, 0.13, 10, 6, 0.05, 2, bodyCol);
    for (let s = -1; s <= 1; s += 2) {
      B.addTube([
        [0.26, 0.10, s * 0.05],
        [0.36, 0.22, s * 0.09]
      ], [0.016, 0.012], 5, bodyCol, () => [0, 0, s * 0.6, 0.1]);
    }
    // Spiral altın-kahve kabuk
    const pts = [], rads = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const ang = t * Math.PI * 3.2;
      const r = lerp(0.02, 0.16, t);
      pts.push([-0.04 + Math.cos(ang) * r, 0.22 + Math.sin(ang) * r, (t - 0.5) * 0.08]);
      rads.push(lerp(0.028, 0.11, t));
    }
    B.addTube(pts, rads, 8, (t) => mix3([0.52, 0.30, 0.14], [0.92, 0.72, 0.38], 0.5 + 0.5 * Math.sin(t * 20)));
    return B.finish({ colliders: [{ x: 0, y: 0.18, z: 0, r: 0.30 }] });
  }

  // 13. Deniz kestanesi (kestane)
  function buildKestane() {
    const B = createDecorBuilder();
    const rnd = seeded(64);
    B.addRock(0, 0.16, 0, 0.20, 0.16, 0.20, 10, 7, 0.08, 6, [0.22, 0.10, 0.34]);
    for (let i = 0; i < 32; i++) {
      const phi = Math.acos(1 - rnd() * 0.92);
      const th = rnd() * Math.PI * 2;
      const dx = Math.sin(phi) * Math.cos(th), dy = Math.cos(phi), dz = Math.sin(phi) * Math.sin(th);
      const len = 0.24 + rnd() * 0.12;
      B.addTube([
        [dx * 0.16, 0.16 + dy * 0.14, dz * 0.16],
        [dx * (0.16 + len), 0.16 + dy * (0.14 + len), dz * (0.16 + len)]
      ], [0.022, 0.005], 4,
      (t) => mix3([0.28, 0.12, 0.44], [0.76, 0.48, 0.94], t),
      (t) => [t * 0.18, 0, 0, 0.15]);
    }
    return B.finish({ colliders: [{ x: 0, y: 0.20, z: 0, r: 0.32 }] });
  }

  // 14. Sarmal deniz kabuğu (sarmal)
  function buildSarmal() {
    const B = createDecorBuilder();
    const pts = [], rads = [];
    for (let i = 0; i <= 22; i++) {
      const t = i / 22;
      const ang = t * Math.PI * 3.8;
      const x = lerp(-0.34, 0.24, t);
      const r = lerp(0.015, 0.19, Math.pow(t, 1.15));
      pts.push([x, 0.18 + Math.sin(ang) * r * 0.22, Math.cos(ang) * r * 0.22]);
      rads.push(r);
    }
    B.addTube(pts, rads, 10,
      (t, u) => mix3([0.96, 0.86, 0.72], [0.88, 0.56, 0.44], 0.5 + 0.5 * Math.sin(t * 28 + u * 6)),
      () => [0, 0, 0, 0.35]);
    return B.finish({ colliders: [{ x: 0, y: 0.18, z: 0, r: 0.34 }] });
  }

  // 15. Hava taşı (kabarcik — sürekli yoğun hava kabarcığı çıkarır)
  function buildKabarcik() {
    const B = createDecorBuilder();
    B.addRock(0, 0.10, 0, 0.30, 0.12, 0.24, 12, 7, 0.16, 17,
      (u, v, nx, ny) => mix3([0.26, 0.46, 0.54], [0.46, 0.76, 0.84], ny * 0.5 + 0.5));
    // Hava hortumu bağlantı ucu
    B.addBox(-0.26, 0.12, -0.06, 0.12, 0.06, 0.06, 0, 0, 0.2, [0.34, 0.38, 0.42]);
    return B.finish({ colliders: [{ x: 0, y: 0.12, z: 0, r: 0.30 }] });
  }

  const ORNAMENT_BUILDERS = {
    gemi: buildGemi,
    kale: buildKale,
    sandik: buildSandik,
    dalgic: buildDalgic,
    amfora: buildAmfora,
    mercan: buildMercan,
    kemer: buildKemer,
    yildiz: buildYildiz,
    istiridye: buildIstiridye,
    sakayik: buildSakayik,
    yengec: buildYengec,
    salyangoz: buildSalyangoz,
    kestane: buildKestane,
    sarmal: buildSarmal,
    kabarcik: buildKabarcik
  };

  function buildOrnamentMesh(id) {
    const fn = ORNAMENT_BUILDERS[id] || buildMercan;
    return fn();
  }

  // ==================== KUM TABANI, ÇAKILLAR & 4 TEMA BİTKİLERİ ====================

  function buildSandMesh(theme) {
    const B = createDecorBuilder();
    const nx = 34, nz = 20;
    const xMin = -8.6, xMax = 8.6, zMin = -3.4, zMax = 3.2;
    for (let iz = 0; iz <= nz; iz++) {
      const vz = iz / nz;
      const z = lerp(zMin, zMax, vz);
      for (let ix = 0; ix <= nx; ix++) {
        const vx = ix / nx;
        const x = lerp(xMin, xMax, vx);
        const y = sandHeightAt(x, z);
        const eps = 0.08;
        const dx = (sandHeightAt(x + eps, z) - sandHeightAt(x - eps, z)) / (2 * eps);
        const dz = (sandHeightAt(x, z + eps) - sandHeightAt(x, z - eps)) / (2 * eps);
        const ripple = 0.5 + 0.5 * Math.sin(x * 3.4 + z * 1.8);
        let c = mix3(theme.sandMid, theme.sandLight, ripple * 0.55 + vz * 0.35);
        c = mix3(theme.sandDark, c, clamp(0.45 + vz * 0.55, 0, 1));
        B.addV(x, y, z, -dx, 1, -dz, c[0], c[1], c[2], 0, 0, 0, 0.04);
      }
    }
    const ring = nx + 1;
    for (let iz = 0; iz < nz; iz++) {
      for (let ix = 0; ix < nx; ix++) {
        const a = iz * ring + ix;
        const b = a + ring;
        B.addQuad(a, b, b + 1, a + 1);
      }
    }
    return B.finish();
  }

  function buildPebblesMesh(theme, count, seed) {
    const B = createDecorBuilder();
    const rnd = seeded(seed || 2026);
    for (let i = 0; i < count; i++) {
      const x = lerp(-5.8, 5.8, rnd());
      const z = lerp(-2.2, 2.0, rnd());
      const y = sandHeightAt(x, z) + 0.02;
      const rx = 0.08 + rnd() * 0.16;
      const ry = rx * (0.38 + rnd() * 0.25);
      const rz = rx * (0.72 + rnd() * 0.45);
      const c = theme.pebbles[i % theme.pebbles.length];
      B.addRock(x, y, z, rx, ry, rz, 6, 4, 0.14, i * 3 + 1, c);
    }
    return B.finish();
  }

  function buildPlantMesh(spec, seed) {
    const B = createDecorBuilder();
    const rnd = seeded(seed || 101);
    const light = spec.light, deep = spec.deep;
    const type = spec.type;

    if (type === 'val') {
      // Uzun şerit Vallisneria yaprakları
      for (let i = 0; i < 9; i++) {
        const x0 = (rnd() - 0.5) * 0.42;
        const z0 = (rnd() - 0.5) * 0.32;
        const h = 1.65 + rnd() * 1.45;
        const leanX = (rnd() - 0.5) * 0.65;
        const leanZ = (rnd() - 0.5) * 0.35;
        const pts = [], rads = [];
        for (let k = 0; k <= 6; k++) {
          const t = k / 6;
          pts.push([x0 + leanX * t * t + Math.sin(t * 3 + i) * 0.07, t * h, z0 + leanZ * t]);
          rads.push(lerp(0.055, 0.012, t));
        }
        B.addTube(pts, rads, 4, (t) => mix3(deep, light, t), (t) => [t * t * 1.1, 0, 0, 0.08]);
      }
    } else if (type === 'kilic') {
      // Geniş Kılıç bitkisi yaprakları
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + rnd() * 0.35;
        const h = 1.15 + rnd() * 0.75;
        const spread = 0.42 + rnd() * 0.30;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const pts = [], rads = [];
        for (let k = 0; k <= 5; k++) {
          const t = k / 5;
          pts.push([ca * spread * t, h * Math.sin(t * Math.PI * 0.55), sa * spread * t]);
          rads.push(0.025 + Math.sin(t * Math.PI) * 0.095);
        }
        B.addTube(pts, rads, 4, (t) => mix3(deep, light, t), (t) => [t * 0.65, 0, 0, 0.10]);
      }
    } else if (type === 'kabomba') {
      // Yoğun katmanlı Kabomba sapları
      for (let i = 0; i < 5; i++) {
        const x0 = (rnd() - 0.5) * 0.36, z0 = (rnd() - 0.5) * 0.28;
        const h = 1.6 + rnd() * 1.1;
        B.addTube([[x0, 0, z0], [x0 + (rnd() - 0.5) * 0.25, h * 0.5, z0], [x0 + (rnd() - 0.5) * 0.4, h, z0]],
          [0.03, 0.024, 0.014], 4, deep, (t) => [t * 0.85, 0, 0, 0.05]);
        for (let lv = 1; lv <= 5; lv++) {
          const t = lv / 5.5;
          const y = h * t;
          B.addRock(x0, y, z0, 0.16 + rnd() * 0.08, 0.06, 0.16 + rnd() * 0.08, 7, 4, 0.24, i * 10 + lv,
            mix3(deep, light, t), [t * 0.85, 0, 0, 0.05]);
        }
      }
    } else {
      // Koral / arka plan dallı mercan bitkisi
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + rnd() * 0.4;
        const h = 0.95 + rnd() * 0.72;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const pts = [
          [ca * 0.06, 0, sa * 0.06],
          [ca * 0.22, h * 0.52, sa * 0.22],
          [ca * 0.36, h, sa * 0.36]
        ];
        B.addTube(pts, [0.065, 0.048, 0.025], 6, (t) => mix3(deep, light, t), (t) => [t * 0.22, 0, 0, 0.12]);
      }
    }
    return B.finish();
  }

  global.Akvaryum3DSusModelleri = {
    sandHeightAt: sandHeightAt,
    buildOrnamentMesh: buildOrnamentMesh,
    buildSandMesh: buildSandMesh,
    buildPebblesMesh: buildPebblesMesh,
    buildPlantMesh: buildPlantMesh
  };
})(window);
