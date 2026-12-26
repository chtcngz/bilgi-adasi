// Bilgi Adası · 13 Gerçekçi 3B Balık Modeli Üreteci (WebGL1)
// Tüm 13 tür: palyaco, cerrah, sari, melek, neon, japon, beta, disk, balon, kelebek, lepistes, grama, denizati
// Koordinat sistemi: +X burun (ağız), -X kuyruk, +Y sırt, -Y karın, ±Z sağ/sol yanlar.
(function (global) {
  'use strict';

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mix3(a, b, t) {
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  }
  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // Geometri toplayıcı (tek bir WebGL draw call için tüm balık parçalarını tek buffer'da birleştirir)
  function createBuilder() {
    const pos = [], norm = [], col = [], anim = [], idx = [];
    function addVertex(x, y, z, nx, ny, nz, r, g, b, a0, a1, a2, a3) {
      const i = pos.length / 3;
      const len = Math.hypot(nx, ny, nz) || 1;
      pos.push(x, y, z);
      norm.push(nx / len, ny / len, nz / len);
      col.push(clamp(r, 0, 1), clamp(g, 0, 1), clamp(b, 0, 1));
      anim.push(a0, a1, a2, a3);
      return i;
    }
    function addTri(a, b, c) { idx.push(a, b, c); }
    function addQuad(a, b, c, d) { idx.push(a, b, c, a, c, d); }

    // 3B Küre / Elipsoid (gözler, ağız içi, denizatı segmentleri vb.)
    function addEllipsoid(cx, cy, cz, rx, ry, rz, segU, segV, colorFn, animFn) {
      const start = pos.length / 3;
      for (let iv = 0; iv <= segV; iv++) {
        const v = iv / segV;
        const phi = v * Math.PI;
        const sinP = Math.sin(phi), cosP = Math.cos(phi);
        for (let iu = 0; iu <= segU; iu++) {
          const u = iu / segU;
          const theta = u * Math.PI * 2;
          const nx = sinP * Math.cos(theta);
          const ny = cosP;
          const nz = sinP * Math.sin(theta);
          const x = cx + nx * rx;
          const y = cy + ny * ry;
          const z = cz + nz * rz;
          const c = colorFn(u, v, nx, ny, nz, x, y, z);
          const a = animFn(u, v, x, y, z);
          addVertex(x, y, z, nx / (rx || 1), ny / (ry || 1), nz / (rz || 1), c[0], c[1], c[2], a[0], a[1], a[2], a[3]);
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

    // Çift taraflı, hafif 3B kalınlıklı yüzgeç paneli (ince yaprak görünümünü önler, ışık alır)
    function addFinGrid(uSteps, vSteps, ptFn, thickFn, colorFn, animFn) {
      for (let side = -1; side <= 1; side += 2) {
        const start = pos.length / 3;
        const pts = [];
        for (let iv = 0; iv <= vSteps; iv++) {
          const v = iv / vSteps;
          for (let iu = 0; iu <= uSteps; iu++) {
            const u = iu / uSteps;
            const p = ptFn(u, v);
            const th = thickFn(u, v) * side;
            pts.push([p[0], p[1], p[2] + th, u, v]);
          }
        }
        const ring = uSteps + 1;
        for (let iv = 0; iv <= vSteps; iv++) {
          for (let iu = 0; iu <= uSteps; iu++) {
            const idxPt = iv * ring + iu;
            const p = pts[idxPt];
            const pU = pts[iv * ring + Math.min(uSteps, iu + 1)];
            const pUm = pts[iv * ring + Math.max(0, iu - 1)];
            const pV = pts[Math.min(vSteps, iv + 1) * ring + iu];
            const pVm = pts[Math.max(0, iv - 1) * ring + iu];
            const tux = pU[0] - pUm[0], tuy = pU[1] - pUm[1], tuz = pU[2] - pUm[2];
            const tvx = pV[0] - pVm[0], tvy = pV[1] - pVm[1], tvz = pV[2] - pVm[2];
            let nx = tuy * tvz - tuz * tvy;
            let ny = tuz * tvx - tux * tvz;
            let nz = tux * tvy - tuy * tvx;
            if (side < 0) { nx = -nx; ny = -ny; nz = -nz; }
            if (Math.hypot(nx, ny, nz) < 1e-5) { nx = 0; ny = 0; nz = side; }
            const c = colorFn(p[3], p[4], p[0], p[1], p[2]);
            const a = animFn(p[3], p[4], p[0], p[1], p[2]);
            addVertex(p[0], p[1], p[2], nx, ny, nz, c[0], c[1], c[2], a[0], a[1], a[2], a[3]);
          }
        }
        for (let iv = 0; iv < vSteps; iv++) {
          for (let iu = 0; iu < uSteps; iu++) {
            const a = start + iv * ring + iu;
            const b = a + ring;
            if (side > 0) addQuad(a, a + 1, b + 1, b);
            else addQuad(a, b, b + 1, a + 1);
          }
        }
      }
    }

    // Konik diken (balon balığı dikenleri ve denizatı tacı)
    function addCone(bx, by, bz, dx, dy, dz, radius, height, segs, color, animVec) {
      const len = Math.hypot(dx, dy, dz) || 1;
      const ux = dx / len, uy = dy / len, uz = dz / len;
      let ax = 0, ay = 1, az = 0;
      if (Math.abs(uy) > 0.9) { ax = 1; ay = 0; }
      const tx = uy * az - uz * ay, ty = uz * ax - ux * az, tz = ux * ay - uy * ax;
      const tl = Math.hypot(tx, ty, tz) || 1;
      const vx = tx / tl, vy = ty / tl, vz = tz / tl;
      const wx = uy * vz - uz * vy, wy = uz * vx - ux * vz, wz = ux * vy - uy * vx;

      const tip = addVertex(
        bx + ux * height, by + uy * height, bz + uz * height,
        ux, uy, uz,
        color[0], color[1], color[2],
        animVec[0], animVec[1], animVec[2], animVec[3]
      );
      const baseStart = pos.length / 3;
      for (let i = 0; i <= segs; i++) {
        const ang = (i / segs) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const nx = vx * ca + wx * sa;
        const ny = vy * ca + wy * sa;
        const nz = vz * ca + wz * sa;
        addVertex(
          bx + nx * radius, by + ny * radius, bz + nz * radius,
          nx * 0.8 + ux * 0.4, ny * 0.8 + uy * 0.4, nz * 0.8 + uz * 0.4,
          color[0] * 0.85, color[1] * 0.85, color[2] * 0.85,
          animVec[0], animVec[1], animVec[2], animVec[3]
        );
      }
      for (let i = 0; i < segs; i++) {
        addTri(baseStart + i, baseStart + i + 1, tip);
      }
    }

    function finish(meta) {
      return {
        positions: new Float32Array(pos),
        normals: new Float32Array(norm),
        colors: new Float32Array(col),
        anims: new Float32Array(anim),
        indices: new Uint16Array(idx),
        radius: meta.radius,
        halfLen: meta.halfLen,
        halfH: meta.halfH,
        halfW: meta.halfW,
        // where the mouth is in the model (+X nose): the physics brings exactly this point to a flake
        mouthX: meta.mouthX,
        mouthY: meta.mouthY
      };
    }

    return { addVertex, addTri, addQuad, addEllipsoid, addFinGrid, addCone, finish };
  }

  // Standart 3B kemikli balık gövdesi + gerçekçi hafif aralık eklemli ağız + gözler + tüm yüzgeçler
  function buildStandardFish(cfg, detail) {
    const B = createBuilder();
    const segU = Math.max(18, Math.round(28 * detail)); // burun -> kuyruk
    const segV = Math.max(14, Math.round(20 * detail)); // kesit çevresi
    const xNose = cfg.xNose || 0.78;
    const xTail = cfg.xTail || -0.78;
    const bodyLen = xNose - xTail;
    const mouthY = cfg.mouthY || -0.02;
    const mouthW = cfg.mouthW || 0.085;
    const mouthH = cfg.mouthH || 0.052;
    const puffWeight = cfg.puffable ? 1.0 : 0.0;

    // 1) Ana 3B Gövde + Burun ucunda oyulmuş ağız boşluğu & dudaklar
    const startBody = 0;
    const grid = [];
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU; // 0 = burun ucu, 1 = kuyruk kökü
      const xBase = lerp(xNose, xTail, u);
      const prof = cfg.profile(u); // { ry, rz, yc }
      const ry = Math.max(0.004, prof.ry);
      const rz = Math.max(0.004, prof.rz);
      const yc = prof.yc || 0;

      for (let iv = 0; iv <= segV; iv++) {
        const theta = (iv / segV) * Math.PI * 2; // 0 = üst (+Y), PI/2 = sağ (+Z), PI = alt (-Y)
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        let x = xBase;
        let y = yc + cosT * ry;
        let z = sinT * rz;

        // Solungaç kapağı (operculum) hafif anatomik kabartısı
        const gill = Math.exp(-Math.pow((u - 0.25) / 0.032, 2)) * Math.abs(sinT);
        z += Math.sign(sinT) * gill * 0.014;

        // Ağız anatomisi (burun ucunda hafif aralık dudaklar ve eklemli alt çene)
        let jawW = 0;
        let special = puffWeight * Math.sin(clamp(u, 0, 1) * Math.PI) * 0.95;

        if (u < 0.14) {
          const noseMask = smoothstep(0.14, 0.0, u);
          const lipAngle = smoothstep(0.0, 0.7, Math.abs(cosT));
          // Ağız yarığı: burun ucunda (u < 0.065) içe doğru hafif oyuk
          if (u < 0.055) {
            const cavity = smoothstep(0.055, 0.0, u);
            // Üst dudak vs alt dudak ayırımı (theta ~ PI/2 çizgisinde hafif aralık)
            const nearMouthSplit = Math.exp(-Math.pow((y - mouthY) / (mouthH * 1.15), 2));
            x -= cavity * nearMouthSplit * 0.048;
            if (u < 0.026) {
              special = 1.60; // ağız içi koyu ton bayrağı
            }
          }
          // Alt çene ağırlığı (y < mouthY) -> shader'da nefes/yem ile eklemli açılır
          if (y < mouthY + 0.015) {
            jawW = noseMask * smoothstep(mouthY + 0.025, mouthY - 0.09, y) * 1.0;
          } else {
            // Üst dudak hafif karşı esneme
            jawW = -noseMask * smoothstep(mouthY, mouthY + 0.08, y) * 0.35;
          }
          // Hafif dolgun dudak çıkıntısı
          if (u > 0.025 && u < 0.085) {
            const lipRing = Math.exp(-Math.pow((u - 0.048) / 0.018, 2)) * lipAngle;
            x += lipRing * 0.016;
          }
        }

        const spineW = Math.pow(clamp((u - 0.10) / 0.90, 0, 1), 1.05);
        grid.push({ x, y, z, u, theta, cosT, sinT, spineW, jawW, special });
      }
    }

    const ring = segV + 1;
    for (let iu = 0; iu <= segU; iu++) {
      for (let iv = 0; iv <= segV; iv++) {
        const g = grid[iu * ring + iv];
        const gU1 = grid[Math.min(segU, iu + 1) * ring + iv];
        const gU0 = grid[Math.max(0, iu - 1) * ring + iv];
        const gV1 = grid[iu * ring + ((iv + 1) % segV)];
        const gV0 = grid[iu * ring + ((iv - 1 + segV) % segV)];

        const tux = gU1.x - gU0.x, tuy = gU1.y - gU0.y, tuz = gU1.z - gU0.z;
        const tvx = gV1.x - gV0.x, tvy = gV1.y - gV0.y, tvz = gV1.z - gV0.z;
        let nx = tuy * tvz - tuz * tvy;
        let ny = tuz * tvx - tux * tvz;
        let nz = tux * tvy - tuy * tvx;
        if (Math.hypot(nx, ny, nz) < 1e-5) { nx = (iu === 0 ? 1 : -1); ny = 0; nz = 0; }

        let c = cfg.bodyColor(g.u, g.theta, g.x, g.y, g.z);
        // Dudak kenarına doğal sıcak/koyu ton ve ağız içine pembe-koyu derinlik
        if (g.special > 1.5 && g.special < 1.7) {
          c = [0.22, 0.08, 0.09];
        } else if (g.u < 0.075 && Math.abs(g.y - mouthY) < mouthH * 1.1) {
          c = mix3(c, cfg.lipColor || [c[0] * 0.82, c[1] * 0.72, c[2] * 0.70], 0.45);
        }

        B.addVertex(g.x, g.y, g.z, nx, ny, nz, c[0], c[1], c[2], g.spineW, 0, g.jawW, g.special);
      }
    }

    for (let iu = 0; iu < segU; iu++) {
      for (let iv = 0; iv < segV; iv++) {
        const a = startBody + iu * ring + iv;
        const b = a + ring;
        B.addQuad(a, b, b + 1, a + 1);
      }
    }

    // Ağız içi koyu kavisli damak/dil parçası (ağız hafif açıkken bile 3B derinlik görünür!)
    B.addEllipsoid(
      xNose - 0.055, mouthY - 0.005, 0,
      0.048, mouthH * 0.65, mouthW * 0.72,
      8, 6,
      () => [0.24, 0.09, 0.11],
      () => [0, 0, 0.25, 1.6]
    );

    // 2) Çift 3B Parlak Gözler (sağ & sol)
    const eyePos = cfg.eyePos || [xNose - 0.20, 0.10, 0.13];
    const eyeR = cfg.eyeR || 0.068;
    const irisCol = cfg.irisColor || [0.92, 0.56, 0.12];
    for (let side = -1; side <= 1; side += 2) {
      const ex = eyePos[0], ey = eyePos[1], ez = eyePos[2] * side;
      // Göz yuvası halkası + göz küresi + iris + siyah gözbebeği
      B.addEllipsoid(
        ex, ey, ez,
        eyeR, eyeR, eyeR * 0.78,
        10, 8,
        (u, v, nx, ny, nz) => {
          const facingOut = nz * side;
          const forwardMix = nx * 0.22 + facingOut * 0.97;
          if (forwardMix > 0.84) return [0.03, 0.04, 0.06]; // parlak siyah gözbebeği
          if (forwardMix > 0.56) return irisCol;            // tür irisi
          return [0.95, 0.97, 0.99];                        // beyaz sklera
        },
        () => [0.06, 0, 0, 2.0] // spFlag = 2.0 -> yüksek parlaklık + allometrik yavru göz ölçeği
      );
    }

    // 3) Kuyruk Yüzgeci (Caudal Fin)
    const tailCfg = cfg.tail;
    const tSegU = Math.max(6, Math.round(9 * detail));
    const tSegV = Math.max(8, Math.round(12 * detail));
    B.addFinGrid(
      tSegU, tSegV,
      (u, v) => {
        const s = v * 2 - 1; // -1 alt .. +1 üst
        const x = xTail + 0.04 - u * tailCfg.len;
        const spread = lerp(tailCfg.baseH, tailCfg.tipH, Math.pow(u, tailCfg.curve || 0.8));
        const fork = tailCfg.fork ? (1 - Math.abs(s)) * tailCfg.fork * u * u : 0;
        const round = tailCfg.round ? (1 - s * s) * tailCfg.round * u : 0;
        const y = s * spread + (tailCfg.yOff || 0);
        const z = (tailCfg.veilWave ? Math.sin(s * 3.1) * 0.04 * u : 0);
        return [x + fork - round, y, z];
      },
      (u, v) => lerp(0.018, 0.004, u),
      (u, v, x, y) => tailCfg.color(u, v, x, y),
      (u, v) => [clamp(0.88 + u * 0.38, 0, 1.3), tailCfg.veil ? 2.0 : 0.0, 0, 0]
    );

    // Japon balığı için çift tül kuyruk lobu
    if (tailCfg.doubleTail) {
      for (let side = -1; side <= 1; side += 2) {
        B.addFinGrid(
          tSegU, tSegV,
          (u, v) => {
            const s = v * 2 - 1;
            const x = xTail + 0.02 - u * (tailCfg.len * 0.94);
            const spread = lerp(tailCfg.baseH * 0.7, tailCfg.tipH * 0.88, Math.pow(u, 0.75));
            const y = s * spread - u * 0.06;
            const z = side * (0.02 + u * 0.15) * (0.6 + 0.4 * Math.abs(s));
            return [x, y, z];
          },
          (u) => lerp(0.012, 0.003, u),
          (u, v, x, y) => tailCfg.color(u, v, x, y),
          (u) => [clamp(0.90 + u * 0.40, 0, 1.32), 2.0, 0, 0]
        );
      }
    }

    // 4) Sırt Yüzgeci (Dorsal Fin)
    if (cfg.dorsal) {
      const d = cfg.dorsal;
      B.addFinGrid(
        Math.max(8, Math.round(12 * detail)), Math.max(4, Math.round(6 * detail)),
        (u, v) => {
          const bodyU = lerp(d.u0, d.u1, u);
          const x = lerp(xNose, xTail, bodyU) - v * (d.sweep || 0.08);
          const prof = cfg.profile(bodyU);
          const baseY = (prof.yc || 0) + prof.ry * 0.86;
          const h = d.heightFn(u);
          return [x, baseY + v * h, 0];
        },
        (u, v) => lerp(0.016, 0.004, v),
        (u, v, x, y) => d.color(u, v, x, y),
        (u, v) => {
          const bodyU = lerp(d.u0, d.u1, u);
          return [Math.pow(clamp((bodyU - 0.1) / 0.9, 0, 1), 1.05), d.veil ? 2.0 : 0.0, 0, 0];
        }
      );
    }

    // 5) Anal Yüzgeç (Alt Arka Yüzgeç)
    if (cfg.anal) {
      const a = cfg.anal;
      B.addFinGrid(
        Math.max(6, Math.round(10 * detail)), Math.max(4, Math.round(5 * detail)),
        (u, v) => {
          const bodyU = lerp(a.u0, a.u1, u);
          const x = lerp(xNose, xTail, bodyU) - v * (a.sweep || 0.08);
          const prof = cfg.profile(bodyU);
          const baseY = (prof.yc || 0) - prof.ry * 0.84;
          const h = a.heightFn(u);
          return [x, baseY - v * h, 0];
        },
        (u, v) => lerp(0.014, 0.004, v),
        (u, v, x, y) => a.color(u, v, x, y),
        (u, v) => {
          const bodyU = lerp(a.u0, a.u1, u);
          return [Math.pow(clamp((bodyU - 0.1) / 0.9, 0, 1), 1.05), a.veil ? 2.0 : 0.0, 0, 0];
        }
      );
    }

    // 6) Karın Yüzgeçleri (Pelvic / Ventral Fins)
    if (cfg.pelvic) {
      const pv = cfg.pelvic;
      for (let side = -1; side <= 1; side += 2) {
        B.addFinGrid(
          4, 4,
          (u, v) => {
            const x = pv.x - u * pv.len - v * (pv.sweep || 0.08);
            const y = pv.y - v * pv.drop;
            const z = side * (0.04 + v * (pv.spread || 0.08));
            return [x, y, z];
          },
          (u, v) => lerp(0.010, 0.003, v),
          (u, v) => pv.color(u, v),
          () => [0.22, pv.veil ? 2.0 : 0.0, 0, 0]
        );
      }
    }

    // 7) Bağımsız Sol & Sağ Göğüs Yüzgeçleri (Pectoral Fins — shader'da kürek çeker)
    const pec = cfg.pec || { x: 0.22, y: -0.09, z: 0.15, len: 0.24, w: 0.14, color: () => [0.95, 0.65, 0.25] };
    for (let side = -1; side <= 1; side += 2) {
      B.addFinGrid(
        5, 5,
        (u, v) => {
          const s = v * 2 - 1;
          const arch = Math.sin(u * Math.PI * 0.85);
          const x = pec.x - u * pec.len;
          const y = pec.y + s * pec.w * (0.35 + 0.65 * arch) - u * 0.03;
          const z = side * (pec.z + u * (pec.outZ || 0.18));
          return [x, y, z];
        },
        (u, v) => lerp(0.010, 0.003, u),
        (u, v) => pec.color(u, v),
        () => [0.16, side * 1.0, 0, 0] // finFlag = -1 / +1 -> bağımsız göğüs yüzgeci!
      );
    }

    // 8) Balon balığı için 3B kabaran dikenler
    if (cfg.puffable) {
      const spikeRings = 6;
      const spikesPerRing = 10;
      for (let r = 1; r <= spikeRings; r++) {
        const u = lerp(0.18, 0.80, r / (spikeRings + 1));
        const x = lerp(xNose, xTail, u);
        const prof = cfg.profile(u);
        for (let k = 0; k < spikesPerRing; k++) {
          const ang = (k / spikesPerRing) * Math.PI * 2 + (r % 2) * 0.31;
          const ny = Math.cos(ang), nz = Math.sin(ang);
          const bx = x;
          const by = (prof.yc || 0) + ny * prof.ry * 0.92;
          const bz = nz * prof.rz * 0.92;
          const spW = Math.pow(clamp((u - 0.1) / 0.9, 0, 1), 1.05);
          B.addCone(bx, by, bz, 0.08, ny, nz, 0.018, 0.055, 5, [0.96, 0.92, 0.72], [spW, 0, 0, 1.32]);
        }
      }
    }

    return B.finish({
      radius: cfg.boundRadius || 0.64,
      halfLen: (bodyLen * 0.5 + (tailCfg.len || 0.35) * 0.5),
      halfH: cfg.halfH || 0.44,
      halfW: cfg.halfW || 0.24,
      mouthX: xNose - 0.02,
      mouthY: mouthY
    });
  }

  // 13. Tür: Özel 3B Dik Yüzen DENİZATI (Hippocampus) Heykeli
  function buildSeahorse(detail) {
    const B = createBuilder();
    const segU = Math.max(24, Math.round(34 * detail));
    const segV = Math.max(10, Math.round(14 * detail));

    // S-eğrisi dik omurga: u=0 taç/baş, u=0.45 göbek, u=1.0 kıvrık kuyruk ucu
    function spinePt(u) {
      if (u < 0.22) {
        const t = u / 0.22;
        return [lerp(0.10, -0.02, t), lerp(0.56, 0.34, t)];
      } else if (u < 0.60) {
        const t = (u - 0.22) / 0.38;
        const bulge = Math.sin(t * Math.PI);
        return [-0.02 + bulge * 0.11, lerp(0.34, -0.14, t)];
      } else {
        // Alt tarafta öne doğru kıvrılan spiral kuyruk
        const t = (u - 0.60) / 0.40;
        const ang = t * Math.PI * 1.45;
        const rad = lerp(0.19, 0.05, t);
        const cx = 0.08, cy = -0.34;
        return [cx - Math.cos(ang) * rad + 0.08 * (1 - t), cy - Math.sin(ang) * rad + 0.20 * (1 - t)];
      }
    }
    function spineRad(u) {
      if (u < 0.16) return [0.11, 0.095];
      if (u < 0.26) return [0.068, 0.062]; // ince boyun
      if (u < 0.58) {
        const t = (u - 0.26) / 0.32;
        const b = Math.sin(t * Math.PI);
        return [0.08 + b * 0.085, 0.065 + b * 0.052]; // dolgun karın
      }
      const t = (u - 0.58) / 0.42;
      return [lerp(0.075, 0.012, t), lerp(0.06, 0.010, t)];
    }

    const startBody = 0;
    const pts = [];
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const p = spinePt(u);
      const pN = spinePt(Math.min(1, u + 0.02));
      const pP = spinePt(Math.max(0, u - 0.02));
      let tx = pN[0] - pP[0], ty = pN[1] - pP[1];
      const tl = Math.hypot(tx, ty) || 1;
      tx /= tl; ty /= tl;
      const nx2 = ty, ny2 = -tx; // omurgaya dik vektör
      const rad = spineRad(u);
      const ridge = 1 + 0.10 * Math.sin(u * 48.0); // kemikli halka kabartıları
      for (let iv = 0; iv <= segV; iv++) {
        const th = (iv / segV) * Math.PI * 2;
        const ct = Math.cos(th), st = Math.sin(th);
        const rx = rad[0] * ridge, rz = rad[1] * ridge;
        const x = p[0] + nx2 * ct * rx;
        const y = p[1] + ny2 * ct * rx;
        const z = st * rz;
        pts.push({ x, y, z, nx: nx2 * ct, ny: ny2 * ct, nz: st, u, ct, st });
      }
    }
    const ring = segV + 1;
    for (let i = 0; i < pts.length; i++) {
      const g = pts[i];
      const stripe = 0.5 + 0.5 * Math.sin(g.u * 48.0);
      const belly = smoothstep(0.1, 0.85, g.ct);
      let c = mix3([0.86, 0.48, 0.14], [0.99, 0.78, 0.30], belly * 0.72 + stripe * 0.28);
      if (g.u > 0.65) c = mix3(c, [0.78, 0.40, 0.12], (g.u - 0.65) * 1.4);
      B.addVertex(g.x, g.y, g.z, g.nx, g.ny, g.nz, c[0], c[1], c[2], g.u, 0, 0, 0);
    }
    for (let iu = 0; iu < segU; iu++) {
      for (let iv = 0; iv < segV; iv++) {
        const a = startBody + iu * ring + iv;
        const b = a + ring;
        B.addQuad(a, a + 1, b + 1, b);
      }
    }

    // Uzun hortum burun + hafif aralık küçük ağız ucu
    const snoutSegs = 8;
    const snoutStart = Math.round(pts.length);
    for (let i = 0; i <= snoutSegs; i++) {
      const t = i / snoutSegs;
      const sx = lerp(0.12, 0.36, t);
      const sy = lerp(0.51, 0.46, t);
      const r = lerp(0.055, 0.025, t) + (t > 0.88 ? 0.008 : 0);
      for (let j = 0; j <= 10; j++) {
        const th = (j / 10) * Math.PI * 2;
        const ny = Math.cos(th), nz = Math.sin(th);
        const isTip = t > 0.85;
        const jawW = isTip ? (ny < 0 ? 0.45 : -0.20) : 0;
        const c = mix3([0.96, 0.68, 0.24], [0.85, 0.46, 0.15], t);
        B.addVertex(sx, sy + ny * r, nz * r, 0.2, ny, nz, c[0], c[1], c[2], 0, 0, jawW, 0);
      }
    }
    for (let i = 0; i < snoutSegs; i++) {
      for (let j = 0; j < 10; j++) {
        const a = snoutStart + i * 11 + j;
        const b = a + 11;
        B.addQuad(a, b, b + 1, a + 1);
      }
    }

    // Baş tacı (coronet) dikenleri
    for (let k = -1; k <= 1; k++) {
      B.addCone(0.05 + k * 0.035, 0.61, 0, k * 0.15 - 0.1, 1, 0, 0.024, 0.085, 5, [0.99, 0.80, 0.34], [0, 0, 0, 0]);
    }

    // İki yandan dışa çıkık gözler
    for (let side = -1; side <= 1; side += 2) {
      B.addEllipsoid(
        0.11, 0.54, side * 0.095,
        0.045, 0.045, 0.038,
        8, 6,
        (u, v, nx, ny, nz) => {
          const out = nz * side;
          if (out > 0.78) return [0.04, 0.04, 0.06];
          if (out > 0.45) return [0.98, 0.82, 0.26];
          return [0.95, 0.95, 0.92];
        },
        () => [0, 0, 0, 2.0]
      );
    }

    // Hızla titreşen şeffaf-altın sırt yüzgeci (finFlag = 3.0)
    B.addFinGrid(
      5, 6,
      (u, v) => {
        const s = v * 2 - 1;
        const x = -0.06 - u * 0.15;
        const y = 0.05 + s * (0.09 + u * 0.05);
        return [x, y, 0];
      },
      () => 0.006,
      (u) => mix3([0.98, 0.84, 0.42], [1.0, 0.96, 0.76], u),
      () => [0.25, 3.0, 0, 0]
    );

    return B.finish({ radius: 0.48, halfLen: 0.38, halfH: 0.64, halfW: 0.16, mouthX: 0.36, mouthY: 0.46 });
  }

  // Tüm 13 türün anatomik & renk tanımları
  const SPECIES_DEFS = {
    // 1. Palyaço balığı
    palyaco: {
      xNose: 0.76, xTail: -0.68, mouthY: -0.04, mouthW: 0.09, mouthH: 0.055,
      eyePos: [0.54, 0.09, 0.155], eyeR: 0.068, irisColor: [0.96, 0.54, 0.10],
      lipColor: [0.98, 0.58, 0.18], boundRadius: 0.62, halfH: 0.42, halfW: 0.24,
      profile: (u) => {
        const s = Math.sin(Math.pow(clamp(u, 0, 1), 0.72) * Math.PI);
        return {
          ry: 0.04 + 0.31 * s + 0.03 * Math.sin(u * Math.PI * 2),
          rz: 0.03 + 0.20 * Math.sin(Math.pow(clamp(u, 0, 1), 0.68) * Math.PI),
          yc: 0.02 * Math.sin(u * Math.PI)
        };
      },
      bodyColor: (u, th) => {
        const top = Math.max(0, Math.cos(th));
        let base = mix3([1.0, 0.52, 0.10], [0.95, 0.32, 0.02], top * 0.75);
        // 3 karakteristik beyaz bant + keskin siyah kontur
        const bands = [
          { c: 0.26, w: 0.062 },
          { c: 0.56, w: 0.072 + 0.022 * Math.sin(th * 2) },
          { c: 0.87, w: 0.046 }
        ];
        for (let i = 0; i < bands.length; i++) {
          const d = Math.abs(u - bands[i].c);
          if (d < bands[i].w) return [0.98, 0.98, 0.99];
          if (d < bands[i].w + 0.024) return [0.06, 0.06, 0.08];
        }
        return base;
      },
      tail: {
        len: 0.36, baseH: 0.11, tipH: 0.28, round: 0.08,
        color: (u, v) => (u > 0.80 || Math.abs(v * 2 - 1) > 0.86) ? [0.07, 0.07, 0.09] : mix3([1.0, 0.46, 0.06], [1.0, 0.64, 0.22], u)
      },
      dorsal: {
        u0: 0.26, u1: 0.86, sweep: 0.06,
        heightFn: (u) => {
          const lobe1 = Math.sin(clamp(u / 0.48, 0, 1) * Math.PI) * 0.20;
          const lobe2 = Math.sin(clamp((u - 0.44) / 0.56, 0, 1) * Math.PI) * 0.19;
          return Math.max(lobe1, lobe2);
        },
        color: (u, v) => v > 0.78 ? [0.07, 0.07, 0.09] : [1.0, 0.48, 0.08]
      },
      anal: {
        u0: 0.56, u1: 0.88, sweep: 0.05,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.17,
        color: (u, v) => v > 0.76 ? [0.07, 0.07, 0.09] : [1.0, 0.50, 0.10]
      },
      pelvic: {
        x: 0.26, y: -0.26, len: 0.18, drop: 0.15,
        color: (u, v) => v > 0.72 ? [0.07, 0.07, 0.09] : [1.0, 0.54, 0.14]
      },
      pec: {
        x: 0.26, y: -0.08, z: 0.17, len: 0.26, w: 0.15, outZ: 0.16,
        color: (u) => u > 0.78 ? [0.07, 0.07, 0.09] : mix3([1.0, 0.50, 0.08], [1.0, 0.70, 0.30], u)
      }
    },

    // 2. Mavi cerrah balığı (Blue Tang / Dory)
    cerrah: {
      xNose: 0.82, xTail: -0.74, mouthY: -0.03, mouthW: 0.08, mouthH: 0.048,
      eyePos: [0.58, 0.09, 0.125], eyeR: 0.062, irisColor: [0.16, 0.32, 0.72],
      lipColor: [0.14, 0.36, 0.86], boundRadius: 0.68, halfH: 0.44, halfW: 0.20,
      profile: (u) => {
        const s = Math.sin(Math.pow(clamp(u, 0, 1), 0.78) * Math.PI);
        return { ry: 0.03 + 0.34 * s, rz: 0.02 + 0.155 * s, yc: 0 };
      },
      bodyColor: (u, th, x, y) => {
        const top = Math.cos(th);
        let col = mix3([0.14, 0.44, 0.95], [0.06, 0.22, 0.74], smoothstep(-0.3, 0.8, top));
        // İkonik siyah palet deseni (gözden kuyruk köküne kıvrılır)
        const archY = 0.08 + 0.16 * Math.sin(clamp((u - 0.16) / 0.76, 0, 1) * Math.PI);
        const onUpperBand = u > 0.16 && u < 0.96 && Math.abs(y - archY) < 0.075;
        const onTailTri = u > 0.78 && Math.abs(y) < (u - 0.74) * 0.45;
        const onBellyLoop = u > 0.44 && u < 0.86 && Math.abs(y + 0.04) < 0.055;
        if (onUpperBand || onBellyLoop) col = [0.05, 0.06, 0.12];
        if (onTailTri) col = [1.0, 0.84, 0.12];
        return col;
      },
      tail: {
        len: 0.38, baseH: 0.08, tipH: 0.32, fork: 0.10,
        color: (u, v) => Math.abs(v * 2 - 1) > 0.80 ? [0.05, 0.06, 0.10] : [1.0, 0.84, 0.10]
      },
      dorsal: {
        u0: 0.18, u1: 0.90, sweep: 0.08,
        heightFn: (u) => Math.sin(Math.pow(u, 0.8) * Math.PI) * 0.16,
        color: (u, v) => v > 0.72 ? [0.05, 0.07, 0.14] : [0.12, 0.38, 0.92]
      },
      anal: {
        u0: 0.42, u1: 0.90, sweep: 0.08,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.15,
        color: (u, v) => v > 0.74 ? [0.05, 0.07, 0.14] : [0.14, 0.42, 0.94]
      },
      pec: {
        x: 0.28, y: -0.07, z: 0.135, len: 0.28, w: 0.13, outZ: 0.16,
        color: (u) => u > 0.55 ? [1.0, 0.86, 0.16] : [0.12, 0.36, 0.88]
      }
    },

    // 3. Sarı cerrah balığı (Yellow Tang)
    sari: {
      xNose: 0.84, xTail: -0.68, mouthY: -0.02, mouthW: 0.068, mouthH: 0.044,
      eyePos: [0.52, 0.10, 0.105], eyeR: 0.060, irisColor: [0.35, 0.24, 0.04],
      lipColor: [0.96, 0.78, 0.10], boundRadius: 0.65, halfH: 0.50, halfW: 0.16,
      profile: (u) => {
        // İnce uzamış burun + yüksek oval yassı gövde
        const snout = smoothstep(0.0, 0.26, u);
        const body = Math.sin(Math.pow(clamp((u - 0.05) / 0.95, 0, 1), 0.82) * Math.PI);
        return { ry: 0.025 + 0.06 * (1 - snout) + 0.37 * body, rz: 0.02 + 0.125 * body, yc: 0 };
      },
      bodyColor: (u, th, x, y) => {
        if (u > 0.84 && u < 0.94 && Math.abs(y) < 0.042) return [0.98, 0.98, 0.94]; // beyaz cerrah dikeni
        const shade = Math.cos(th) * 0.5 + 0.5;
        return mix3([1.0, 0.92, 0.24], [0.96, 0.75, 0.04], shade * 0.65);
      },
      tail: {
        len: 0.34, baseH: 0.07, tipH: 0.26, fork: 0.06,
        color: (u) => mix3([0.98, 0.80, 0.06], [1.0, 0.92, 0.36], u)
      },
      dorsal: {
        u0: 0.22, u1: 0.92, sweep: 0.10,
        heightFn: (u) => Math.sin(Math.pow(u, 0.72) * Math.PI) * 0.26,
        color: (u, v) => mix3([0.97, 0.78, 0.05], [1.0, 0.94, 0.42], v)
      },
      anal: {
        u0: 0.28, u1: 0.92, sweep: 0.10,
        heightFn: (u) => Math.sin(Math.pow(u, 0.75) * Math.PI) * 0.25,
        color: (u, v) => mix3([0.97, 0.78, 0.05], [1.0, 0.94, 0.42], v)
      },
      pec: {
        x: 0.26, y: -0.05, z: 0.11, len: 0.24, w: 0.12, outZ: 0.15,
        color: (u) => mix3([0.98, 0.82, 0.10], [1.0, 0.95, 0.55], u)
      }
    },

    // 4. Melek balığı (Angelfish)
    melek: {
      xNose: 0.66, xTail: -0.58, mouthY: -0.01, mouthW: 0.062, mouthH: 0.042,
      eyePos: [0.42, 0.08, 0.085], eyeR: 0.058, irisColor: [0.85, 0.18, 0.14],
      lipColor: [0.78, 0.84, 0.88], boundRadius: 0.68, halfH: 0.74, halfW: 0.14,
      profile: (u) => {
        const s = Math.sin(Math.pow(clamp(u, 0, 1), 0.86) * Math.PI);
        return { ry: 0.025 + 0.36 * s, rz: 0.018 + 0.095 * s, yc: 0 };
      },
      bodyColor: (u, th) => {
        const top = Math.cos(th) * 0.5 + 0.5;
        let base = mix3([0.94, 0.97, 0.99], [0.74, 0.82, 0.86], top);
        // 3 dikey siyah-antrasit şerit
        if (Math.abs(u - 0.22) < 0.042 || Math.abs(u - 0.52) < 0.058 || Math.abs(u - 0.82) < 0.045) {
          return mix3(base, [0.10, 0.13, 0.18], 0.86);
        }
        return base;
      },
      tail: {
        len: 0.44, baseH: 0.08, tipH: 0.34, fork: 0.14, veil: true,
        color: (u) => mix3([0.82, 0.88, 0.92], [0.95, 0.98, 1.0], u)
      },
      dorsal: {
        u0: 0.28, u1: 0.90, sweep: 0.32, veil: true,
        heightFn: (u) => Math.sin(Math.pow(u, 0.65) * Math.PI) * 0.54,
        color: (u, v) => (Math.abs(u - 0.38) < 0.12) ? [0.16, 0.20, 0.26] : mix3([0.84, 0.90, 0.94], [0.96, 0.98, 1.0], v)
      },
      anal: {
        u0: 0.32, u1: 0.90, sweep: 0.34, veil: true,
        heightFn: (u) => Math.sin(Math.pow(u, 0.65) * Math.PI) * 0.52,
        color: (u, v) => (Math.abs(u - 0.42) < 0.12) ? [0.16, 0.20, 0.26] : mix3([0.84, 0.90, 0.94], [0.96, 0.98, 1.0], v)
      },
      pelvic: {
        x: 0.18, y: -0.24, len: 0.09, drop: 0.42, sweep: 0.24, veil: true,
        color: () => [0.92, 0.96, 0.98]
      },
      pec: {
        x: 0.20, y: -0.05, z: 0.09, len: 0.22, w: 0.10, outZ: 0.14,
        color: () => [0.88, 0.93, 0.96]
      }
    },

    // 5. Neon tetra (Sürü balığı)
    neon: {
      xNose: 0.80, xTail: -0.76, mouthY: -0.02, mouthW: 0.065, mouthH: 0.042,
      eyePos: [0.58, 0.06, 0.10], eyeR: 0.058, irisColor: [0.10, 0.96, 1.0],
      lipColor: [0.22, 0.88, 0.98], boundRadius: 0.54, halfH: 0.28, halfW: 0.15,
      profile: (u) => {
        const s = Math.sin(Math.pow(clamp(u, 0, 1), 0.72) * Math.PI);
        return { ry: 0.022 + 0.20 * s, rz: 0.018 + 0.125 * s, yc: 0 };
      },
      bodyColor: (u, th, x, y) => {
        // Üst boyunca parlayan elektrik neon-turkuaz şerit
        if (y > -0.02 && y < 0.11 && u < 0.86) return [0.04, 0.94, 1.0];
        // Arka alt yarıda canlı yakut kırmızı şerit
        if (y <= 0.01 && u > 0.40) return [0.98, 0.12, 0.18];
        if (Math.cos(th) > 0.45) return [0.16, 0.46, 0.62];
        return [0.88, 0.94, 0.98]; // gümüş karın
      },
      tail: {
        len: 0.34, baseH: 0.06, tipH: 0.22, fork: 0.11,
        color: (u) => mix3([0.92, 0.22, 0.28], [0.84, 0.96, 1.0], u)
      },
      dorsal: {
        u0: 0.34, u1: 0.62, sweep: 0.08,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.15,
        color: () => [0.76, 0.94, 1.0]
      },
      anal: {
        u0: 0.56, u1: 0.86, sweep: 0.06,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.11,
        color: () => [0.96, 0.36, 0.38]
      },
      pec: {
        x: 0.30, y: -0.06, z: 0.11, len: 0.20, w: 0.09, outZ: 0.12,
        color: () => [0.82, 0.95, 1.0]
      }
    },

    // 6. Japon balığı (Tül kuyruklu tombul Goldfish)
    japon: {
      xNose: 0.74, xTail: -0.62, mouthY: -0.04, mouthW: 0.095, mouthH: 0.058,
      eyePos: [0.50, 0.08, 0.18], eyeR: 0.072, irisColor: [0.96, 0.72, 0.14],
      lipColor: [0.98, 0.52, 0.10], boundRadius: 0.68, halfH: 0.48, halfW: 0.28,
      profile: (u) => {
        const s = Math.sin(Math.pow(clamp(u, 0, 1), 0.74) * Math.PI);
        return { ry: 0.04 + 0.37 * s, rz: 0.03 + 0.25 * s, yc: -0.02 * s };
      },
      bodyColor: (u, th) => {
        const top = Math.cos(th);
        const belly = smoothstep(-0.15, -0.85, top);
        const shimmer = 0.06 * Math.sin(u * 26.0 + th * 8.0);
        const base = mix3([1.0, 0.42 + shimmer, 0.04], [1.0, 0.88, 0.64], belly * 0.82);
        return mix3(base, [0.92, 0.22, 0.02], smoothstep(0.45, 0.95, top) * 0.55);
      },
      tail: {
        len: 0.56, baseH: 0.10, tipH: 0.40, fork: 0.12, veil: true, veilWave: true, doubleTail: true,
        color: (u) => mix3([1.0, 0.54, 0.12], [1.0, 0.92, 0.76], u * 0.85)
      },
      dorsal: {
        u0: 0.28, u1: 0.78, sweep: 0.14, veil: true,
        heightFn: (u) => Math.sin(Math.pow(u, 0.75) * Math.PI) * 0.24,
        color: (u, v) => mix3([1.0, 0.46, 0.06], [1.0, 0.88, 0.68], v)
      },
      anal: {
        u0: 0.58, u1: 0.84, sweep: 0.10, veil: true,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.18,
        color: (u, v) => mix3([1.0, 0.56, 0.16], [1.0, 0.90, 0.72], v)
      },
      pelvic: {
        x: 0.20, y: -0.31, len: 0.18, drop: 0.18, veil: true,
        color: (u, v) => mix3([1.0, 0.62, 0.22], [1.0, 0.92, 0.78], v)
      },
      pec: {
        x: 0.26, y: -0.10, z: 0.22, len: 0.28, w: 0.15, outZ: 0.18,
        color: (u) => mix3([1.0, 0.54, 0.12], [1.0, 0.90, 0.72], u)
      }
    },

    // 7. Beta balığı (Betta splendens — peçe kuyruklu)
    beta: {
      xNose: 0.78, xTail: -0.64, mouthY: 0.02, mouthW: 0.075, mouthH: 0.048,
      eyePos: [0.56, 0.07, 0.115], eyeR: 0.056, irisColor: [0.18, 0.78, 0.95],
      lipColor: [0.68, 0.08, 0.24], boundRadius: 0.68, halfH: 0.52, halfW: 0.18,
      profile: (u) => {
        const s = Math.sin(Math.pow(clamp(u, 0, 1), 0.74) * Math.PI);
        return { ry: 0.03 + 0.22 * s, rz: 0.025 + 0.135 * s, yc: 0 };
      },
      bodyColor: (u, th) => {
        const irid = 0.5 + 0.5 * Math.sin(u * 9.0 + Math.cos(th) * 3.0);
        return mix3([0.74, 0.06, 0.24], [0.22, 0.14, 0.78], smoothstep(0.15, 0.85, u) * 0.45 + irid * 0.28);
      },
      tail: {
        len: 0.62, baseH: 0.11, tipH: 0.48, round: 0.16, veil: true, veilWave: true,
        color: (u, v) => {
          const ray = 0.5 + 0.5 * Math.sin(v * 24.0);
          return mix3([0.88, 0.08, 0.28], [0.36, 0.22, 0.94], u * 0.55 + ray * 0.25);
        }
      },
      dorsal: {
        u0: 0.34, u1: 0.90, sweep: 0.24, veil: true,
        heightFn: (u) => Math.sin(Math.pow(u, 0.85) * Math.PI) * 0.34,
        color: (u, v) => mix3([0.82, 0.08, 0.28], [0.40, 0.28, 0.98], v * 0.7)
      },
      anal: {
        u0: 0.30, u1: 0.92, sweep: 0.22, veil: true,
        heightFn: (u) => Math.sin(Math.pow(u, 0.7) * Math.PI) * 0.38,
        color: (u, v) => mix3([0.86, 0.10, 0.30], [0.28, 0.34, 0.98], v * 0.65)
      },
      pelvic: {
        x: 0.36, y: -0.18, len: 0.12, drop: 0.30, sweep: 0.18, veil: true,
        color: (u, v) => mix3([0.92, 0.14, 0.32], [0.95, 0.82, 0.92], v)
      },
      pec: {
        x: 0.34, y: -0.05, z: 0.12, len: 0.24, w: 0.13, outZ: 0.15,
        color: (u) => mix3([0.78, 0.14, 0.38], [0.60, 0.64, 1.0], u)
      }
    },

    // 8. Disk balığı (Discus — yuvarlak yüksek gövde + turkuaz dalgalar)
    disk: {
      xNose: 0.68, xTail: -0.62, mouthY: -0.02, mouthW: 0.068, mouthH: 0.045,
      eyePos: [0.44, 0.09, 0.10], eyeR: 0.064, irisColor: [0.96, 0.12, 0.10],
      lipColor: [0.24, 0.72, 0.82], boundRadius: 0.68, halfH: 0.56, halfW: 0.15,
      profile: (u) => {
        const s = Math.sin(Math.pow(clamp(u, 0, 1), 0.88) * Math.PI);
        return { ry: 0.03 + 0.46 * Math.pow(s, 0.78), rz: 0.02 + 0.115 * s, yc: 0 };
      },
      bodyColor: (u, th, x, y) => {
        const wave = Math.sin(y * 28.0 + Math.sin(u * 12.0) * 1.4);
        const colA = [0.92, 0.56, 0.22]; // sıcak kehribar
        const colB = [0.12, 0.82, 0.88]; // elektrik turkuaz
        let col = mix3(colA, colB, smoothstep(-0.25, 0.35, wave));
        // İnce dikey gölge şeritleri
        const vBar = Math.pow(0.5 + 0.5 * Math.sin(u * 22.0), 4.0);
        return mix3(col, [0.18, 0.24, 0.34], vBar * 0.22);
      },
      tail: {
        len: 0.32, baseH: 0.08, tipH: 0.24, round: 0.06,
        color: (u) => mix3([0.24, 0.78, 0.84], [0.80, 0.94, 0.98], u)
      },
      dorsal: {
        u0: 0.18, u1: 0.92, sweep: 0.08,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.16,
        color: (u, v) => mix3([0.14, 0.78, 0.86], [0.96, 0.42, 0.20], v)
      },
      anal: {
        u0: 0.22, u1: 0.92, sweep: 0.08,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.16,
        color: (u, v) => mix3([0.14, 0.78, 0.86], [0.96, 0.42, 0.20], v)
      },
      pec: {
        x: 0.22, y: -0.06, z: 0.11, len: 0.22, w: 0.11, outZ: 0.14,
        color: () => [0.70, 0.90, 0.94]
      }
    },

    // 9. Balon balığı (Dokununca 3B şişer & dikenleri kabarır!)
    balon: {
      xNose: 0.68, xTail: -0.66, mouthY: -0.02, mouthW: 0.095, mouthH: 0.055,
      eyePos: [0.46, 0.13, 0.19], eyeR: 0.078, irisColor: [0.98, 0.84, 0.24],
      lipColor: [0.96, 0.82, 0.56], boundRadius: 0.66, halfH: 0.44, halfW: 0.30,
      puffable: true,
      profile: (u) => {
        const s = Math.sin(Math.pow(clamp(u, 0, 1), 0.76) * Math.PI);
        return { ry: 0.04 + 0.34 * s, rz: 0.03 + 0.29 * s, yc: 0 };
      },
      bodyColor: (u, th, x, y, z) => {
        const top = Math.cos(th);
        const belly = smoothstep(0.05, -0.55, top);
        let col = mix3([0.84, 0.74, 0.26], [0.98, 0.96, 0.86], belly);
        // Sırt ve yanlarda doğal zeytin-kahve benekler
        if (top > -0.15) {
          const spot = Math.sin(u * 26.0) * Math.cos(th * 9.0 + u * 6.0);
          if (spot > 0.48) col = [0.36, 0.32, 0.14];
        }
        return col;
      },
      tail: {
        len: 0.30, baseH: 0.07, tipH: 0.20, round: 0.06,
        color: (u) => mix3([0.82, 0.74, 0.34], [0.95, 0.90, 0.62], u)
      },
      dorsal: {
        u0: 0.58, u1: 0.84, sweep: 0.05,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.14,
        color: () => [0.88, 0.82, 0.46]
      },
      anal: {
        u0: 0.60, u1: 0.84, sweep: 0.05,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.12,
        color: () => [0.92, 0.88, 0.62]
      },
      pec: {
        x: 0.24, y: -0.02, z: 0.26, len: 0.22, w: 0.14, outZ: 0.15,
        color: () => [0.92, 0.88, 0.60]
      }
    },

    // 10. Kelebek balığı (Butterflyfish — siyah göz bandı + göz beneği)
    kelebek: {
      xNose: 0.84, xTail: -0.66, mouthY: -0.02, mouthW: 0.060, mouthH: 0.042,
      eyePos: [0.52, 0.09, 0.105], eyeR: 0.060, irisColor: [0.10, 0.10, 0.12],
      lipColor: [0.98, 0.86, 0.24], boundRadius: 0.64, halfH: 0.48, halfW: 0.16,
      profile: (u) => {
        const snout = smoothstep(0.0, 0.24, u);
        const s = Math.sin(Math.pow(clamp((u - 0.06) / 0.94, 0, 1), 0.82) * Math.PI);
        return { ry: 0.025 + 0.045 * (1 - snout) + 0.39 * s, rz: 0.02 + 0.125 * s, yc: 0 };
      },
      bodyColor: (u, th, x, y) => {
        // Siyah göz maskesi bandı
        if (Math.abs(u - 0.23 - y * 0.18) < 0.058) return [0.07, 0.08, 0.11];
        // Arka üstte sahte göz beneği (ocellus)
        const dSpot = Math.hypot(u - 0.74, (y - 0.14) * 1.4);
        if (dSpot < 0.085) return [0.06, 0.07, 0.10];
        if (dSpot < 0.115) return [0.98, 0.98, 0.94];
        // İnce diyagonal çizgiler + fildişi-sarı geçiş
        const base = mix3([0.99, 0.96, 0.82], [1.0, 0.82, 0.14], smoothstep(0.26, 0.82, u));
        const diag = Math.sin((u * 18.0 + y * 14.0) * 1.5);
        return diag > 0.78 ? mix3(base, [0.58, 0.48, 0.18], 0.42) : base;
      },
      tail: {
        len: 0.30, baseH: 0.07, tipH: 0.22, round: 0.04,
        color: (u) => u > 0.65 ? [0.92, 0.96, 0.98] : [1.0, 0.82, 0.14]
      },
      dorsal: {
        u0: 0.24, u1: 0.90, sweep: 0.08,
        heightFn: (u) => Math.sin(Math.pow(u, 0.78) * Math.PI) * 0.20,
        color: (u, v) => v > 0.82 ? [0.08, 0.09, 0.12] : [1.0, 0.82, 0.14]
      },
      anal: {
        u0: 0.38, u1: 0.90, sweep: 0.08,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.20,
        color: (u, v) => v > 0.82 ? [0.08, 0.09, 0.12] : [1.0, 0.82, 0.14]
      },
      pec: {
        x: 0.26, y: -0.06, z: 0.11, len: 0.22, w: 0.11, outZ: 0.14,
        color: () => [0.98, 0.92, 0.62]
      }
    },

    // 11. Lepistes (Guppy — sürü balığı, renkli yelpaze kuyruk)
    lepistes: {
      xNose: 0.76, xTail: -0.66, mouthY: 0.01, mouthW: 0.065, mouthH: 0.042,
      eyePos: [0.54, 0.06, 0.10], eyeR: 0.056, irisColor: [0.20, 0.78, 0.94],
      lipColor: [0.76, 0.84, 0.90], boundRadius: 0.56, halfH: 0.32, halfW: 0.15,
      profile: (u) => {
        const s = Math.sin(Math.pow(clamp(u, 0, 1), 0.72) * Math.PI);
        return { ry: 0.022 + 0.19 * s, rz: 0.018 + 0.12 * s, yc: 0 };
      },
      bodyColor: (u, th) => {
        const silver = mix3([0.82, 0.88, 0.94], [0.54, 0.76, 0.88], Math.cos(th) * 0.5 + 0.5);
        const sunset = mix3([0.98, 0.44, 0.16], [0.88, 0.18, 0.54], smoothstep(0.45, 0.95, u));
        return mix3(silver, sunset, smoothstep(0.38, 0.86, u));
      },
      tail: {
        len: 0.54, baseH: 0.07, tipH: 0.36, round: 0.08, veil: true, veilWave: true,
        color: (u, v) => {
          const spot = Math.sin(u * 20.0) * Math.sin(v * 26.0);
          if (spot > 0.72) return [0.08, 0.08, 0.14];
          return mix3([1.0, 0.54, 0.14], [0.94, 0.18, 0.52], u * 0.65 + v * 0.35);
        }
      },
      dorsal: {
        u0: 0.38, u1: 0.78, sweep: 0.16, veil: true,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.22,
        color: (u, v) => mix3([1.0, 0.62, 0.18], [0.96, 0.26, 0.54], v)
      },
      anal: {
        u0: 0.52, u1: 0.78, sweep: 0.08,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.12,
        color: () => [0.96, 0.68, 0.40]
      },
      pec: {
        x: 0.28, y: -0.05, z: 0.105, len: 0.20, w: 0.09, outZ: 0.12,
        color: () => [0.86, 0.92, 0.98]
      }
    },

    // 12. Kraliyet graması (Royal Gramma — canlı mor ön + altın sarı arka)
    grama: {
      xNose: 0.80, xTail: -0.72, mouthY: -0.02, mouthW: 0.080, mouthH: 0.050,
      eyePos: [0.56, 0.08, 0.125], eyeR: 0.062, irisColor: [0.98, 0.76, 0.16],
      lipColor: [0.68, 0.14, 0.86], boundRadius: 0.60, halfH: 0.34, halfW: 0.18,
      profile: (u) => {
        const s = Math.sin(Math.pow(clamp(u, 0, 1), 0.74) * Math.PI);
        return { ry: 0.03 + 0.24 * s, rz: 0.025 + 0.15 * s, yc: 0 };
      },
      bodyColor: (u, th) => {
        const blend = smoothstep(0.46, 0.62, u);
        const purple = mix3([0.56, 0.10, 0.82], [0.80, 0.14, 0.68], Math.cos(th) * 0.5 + 0.5);
        const gold = mix3([1.0, 0.82, 0.08], [1.0, 0.66, 0.04], Math.cos(th) * 0.5 + 0.5);
        return mix3(purple, gold, blend);
      },
      tail: {
        len: 0.34, baseH: 0.08, tipH: 0.24, round: 0.06,
        color: (u) => mix3([1.0, 0.78, 0.08], [1.0, 0.90, 0.28], u)
      },
      dorsal: {
        u0: 0.24, u1: 0.88, sweep: 0.08,
        heightFn: (u) => Math.sin(Math.pow(u, 0.8) * Math.PI) * 0.16,
        color: (u, v) => {
          if (u < 0.16 && v > 0.35) return [0.06, 0.05, 0.10]; // karakteristik siyah sırt beneği
          return mix3([0.66, 0.12, 0.82], [1.0, 0.80, 0.10], smoothstep(0.32, 0.55, u));
        }
      },
      anal: {
        u0: 0.54, u1: 0.88, sweep: 0.06,
        heightFn: (u) => Math.sin(u * Math.PI) * 0.14,
        color: () => [1.0, 0.80, 0.10]
      },
      pelvic: {
        x: 0.34, y: -0.18, len: 0.12, drop: 0.22, sweep: 0.14,
        color: () => [0.68, 0.14, 0.86]
      },
      pec: {
        x: 0.30, y: -0.06, z: 0.135, len: 0.22, w: 0.11, outZ: 0.14,
        color: () => [0.76, 0.32, 0.90]
      }
    }
  };

  function buildFishMesh(speciesId, detail) {
    const d = detail || 1.0;
    if (speciesId === 'denizati') return buildSeahorse(d);
    const def = SPECIES_DEFS[speciesId] || SPECIES_DEFS.palyaco;
    return buildStandardFish(def, d);
  }

  global.Akvaryum3DBalikModelleri = {
    buildFishMesh: buildFishMesh
  };
})(window);
