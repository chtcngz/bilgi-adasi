// Bilgi Adası · 3B Akvaryum Fizik, Proaktif Kaçınma ve Doğal Davranış Motoru
// Özellikler:
// - Doğal sakin yüzüş + arada kontrollü hafif hızlanmalar
// - Proaktif erken kaçınma: balıklar belirli bir yakınlığa gelince DEĞMEDEN yumuşakça yön değiştirir
// - İkincil sıfır-temas güvencesi: hem balık-balık hem 3 noktalı (burun/gövde/kuyruk) süs koruması
// - Hafif doğal aralık ağız (~0.17) + ritmik solunum + yem yaklaşımında açılıp yutma/çiğneme
// - 10 kademeli allometrik büyüme (0.28 -> 0.88)
// - Sürü davranışı (neon, lepistes), dik yüzüş (denizatı), şişme (balon), kumda yürüme (yengeç, salyangoz)
(function (global) {
  'use strict';

  const C = global.Akvaryum3DConfig;
  const S = global.Akvaryum3DSusModelleri;

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function rand(lo, hi) { return lo + Math.random() * (hi - lo); }
  function angleDiff(target, current) {
    let d = target - current;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  // Yem renkleri (core/js/akvaryum.js ile uyumlu canlı pul/pelet renkleri)
  const FOOD_COLORS = [
    [0.96, 0.64, 0.25],
    [0.91, 0.45, 0.23],
    [0.95, 0.78, 0.36],
    [0.61, 0.75, 0.29],
    [0.84, 0.35, 0.29]
  ];

  function createWorld(bounds) {
    return {
      bounds: bounds || { xMin: -4.4, xMax: 4.4, yMin: -1.65, yMax: 2.05, zMin: -2.05, zMax: 1.95 },
      fish: [],
      ornaments: [],
      colliders: [], // süslerden hesaplanan dünya uzayı çarpışma küreleri [{ x, y, z, r, ornamentId }]
      foods: [],
      bubbles: [],
      ripples: [],
      time: 0,
      namingFishId: null
    };
  }

  // Süs çarpışma kürelerini dünya koordinatına çevir
  function rebuildColliders(world) {
    world.colliders = [];
    for (let i = 0; i < world.ornaments.length; i++) {
      const o = world.ornaments[i];
      if (o.spec.crawl) continue; // yürüyen yengeç/salyangoz dinamik kontrol edilir
      const meshCols = o.meshColliders || [];
      const cy = Math.cos(o.rotY), sy = Math.sin(o.rotY);
      for (let j = 0; j < meshCols.length; j++) {
        const mc = meshCols[j];
        const lx = mc.x * o.scale;
        const ly = mc.y * o.scale;
        const lz = mc.z * o.scale;
        const wx = o.x + lx * cy + lz * sy;
        const wy = o.y + ly;
        const wz = o.z - lx * sy + lz * cy;
        world.colliders.push({
          x: wx, y: wy, z: wz,
          r: mc.r * o.scale,
          ornamentId: o.id
        });
      }
    }
  }

  function pickCruiseTarget(f, world, awayFrom) {
    const b = world.bounds;
    const sp = f.spec;
    const ySpan = b.yMax - b.yMin;
    // zone[0] üst (0), zone[1] alt (1) -> dünya Y'de ters çevrilir
    const yHi = b.yMax - sp.zone[0] * ySpan;
    const yLo = Math.max(b.yMin + 0.32, b.yMax - sp.zone[1] * ySpan);
    const padX = Math.min(0.65, f.radius * 1.4);
    const padZ = Math.min(0.55, f.radius * 1.3);

    let bestX = rand(b.xMin + padX, b.xMax - padX);
    let bestY = rand(Math.min(yLo, yHi), Math.max(yLo, yHi));
    let bestZ = rand(b.zMin + padZ, b.zMax - padZ);

    // Arada sırada cama doğru yaklaşıp bakma veya derinliğe dönme eğilimi
    if (!awayFrom && Math.random() < 0.22) {
      bestZ = Math.random() < 0.55 ? rand(b.zMax * 0.45, b.zMax - padZ) : rand(b.zMin + padZ, b.zMin * 0.45);
    }

    // Bir komşudan veya engelden uzaklaşarak yeni hedef seçme
    if (awayFrom) {
      let dx = f.x - awayFrom.x;
      let dy = f.y - awayFrom.y;
      let dz = f.z - awayFrom.z;
      const d = Math.hypot(dx, dy, dz) || 1;
      dx /= d; dy /= d; dz /= d;
      // Hafif yanal/derinlik açısı vererek zarif kavis çizmesini sağla
      const sideSign = (f.idNum % 2 === 0 ? 1 : -1);
      const tx = clamp(f.x + (dx * 2.4 - dz * sideSign * 1.1), b.xMin + padX, b.xMax - padX);
      const ty = clamp(f.y + dy * 0.8 + sideSign * 0.35, Math.min(yLo, yHi), Math.max(yLo, yHi));
      const tz = clamp(f.z + (dz * 1.8 + dx * sideSign * 0.9), b.zMin + padZ, b.zMax - padZ);
      bestX = tx; bestY = ty; bestZ = tz;
    } else {
      // Bilgi Adası: gerçek balıklar nadiren olduğu yerde geri döner. Birkaç aday noktadan, süslerin
      // dışında kalan, yeterince uzak ve balığın baktığı yöne en yakın olanı seçilir (sert U dönüşleri
      // ve küçük hedef çevresinde dolanma olmaz).
      let bestScore = -1e9;
      const fx = Math.cos(f.yaw), fz = -Math.sin(f.yaw);
      for (let tries = 0; tries < 7; tries++) {
        const cx = tries === 0 ? bestX : rand(b.xMin + padX, b.xMax - padX);
        const cy = tries === 0 ? bestY : rand(Math.min(yLo, yHi), Math.max(yLo, yHi));
        const cz = tries === 0 ? bestZ : (!awayFrom && Math.random() < 0.22 ? (Math.random() < 0.55 ? rand(b.zMax * 0.45, b.zMax - padZ) : rand(b.zMin + padZ, b.zMin * 0.45)) : rand(b.zMin + padZ, b.zMax - padZ));
        let clear = true;
        for (let i = 0; i < world.colliders.length; i++) {
          const c = world.colliders[i];
          if (Math.hypot(cx - c.x, cy - c.y, cz - c.z) < c.r + f.radius + 0.35) { clear = false; break; }
        }
        const hx = cx - f.x, hz = cz - f.z;
        const hd = Math.hypot(hx, hz) || 1;
        const ahead = (hx * fx + hz * fz) / hd;
        const score = (clear ? 0 : -10) + (hd > 1.3 ? 0 : -3 + hd) + ahead * 1.4 + Math.random() * 0.5;
        if (score > bestScore) { bestScore = score; bestX = cx; bestY = cy; bestZ = cz; }
      }
    }

    f.tx = bestX;
    f.ty = bestY;
    f.tz = bestZ;
    f.targetTimer = rand(3.5, 7.5);
  }

  // Bilgi Adası: where the fish's mouth is in the world now (the model's mouth point, turned and scaled as
  // the motor draws the fish).
  function mouthPos(f) {
    const mx = f.mouthX * f.scale, my = f.mouthY * f.scale;
    const cy = Math.cos(f.yaw), sy = Math.sin(f.yaw), cp = Math.cos(f.pitch), sp = Math.sin(f.pitch);
    const cr = Math.cos(f.roll), sr = Math.sin(f.roll);
    return [
      f.x + cy * cp * mx + (-cy * sp * cr + sy * sr) * my,
      f.y + sp * mx + cp * cr * my,
      f.z - sy * cp * mx + (sy * sp * cr + cy * sr) * my
    ];
  }

  let nextFishIdNum = 1;

  function createFishEntity(item, meshInfo, world) {
    const sp = C.getFishSpec(item.k);
    const daysFed = Number.isInteger(item.b) ? clamp(item.b, 0, C.GROW_DAYS) : C.GROW_DAYS;
    const sc = C.growthScale(daysFed) * sp.size;
    const b = world.bounds;
    const ySpan = b.yMax - b.yMin;
    const yHi = b.yMax - sp.zone[0] * ySpan;
    const yLo = Math.max(b.yMin + 0.35, b.yMax - sp.zone[1] * ySpan);

    const idNum = nextFishIdNum++;
    const f = {
      id: item.n != null ? String(item.n) : ('f-' + idNum),
      idNum: idNum,
      item: item,
      species: sp.id,
      spec: sp,
      daysFed: daysFed,
      scale: sc,
      targetScale: sc,
      eyeBoost: C.eyeScale(daysFed),
      meshRadius: meshInfo.radius,
      meshHalfLen: meshInfo.halfLen,
      mouthX: meshInfo.mouthX != null ? meshInfo.mouthX : meshInfo.halfLen * 0.8,
      mouthY: meshInfo.mouthY != null ? meshInfo.mouthY : 0,
      yawRate: 0,      // turning has momentum: it starts and ends softly
      snap: 0,         // the last quick dart at a flake
      coast: 0,        // gliding on after a spurt or a bite, tail slowing
      radius: meshInfo.radius * sc,
      x: rand(b.xMin * 0.72, b.xMax * 0.72),
      y: rand(Math.min(yLo, yHi), Math.max(yLo, yHi)),
      z: rand(b.zMin * 0.65, b.zMax * 0.65),
      vx: 0, vy: 0, vz: 0,
      yaw: rand(-Math.PI, Math.PI),
      pitch: 0,
      roll: 0,
      turnCurve: 0,
      speed: sp.speed * rand(0.90, 1.12),
      curSpeed: sp.speed * 0.7,
      phase: rand(0, Math.PI * 2),
      pecPhase: rand(0, Math.PI * 2),
      // Ağız durumu: varsayılan hafif doğal aralık (~0.17), solunum ve yem yutma
      mouthOpen: sp.mouthBase || 0.17,
      breathTimer: rand(1.0, 3.8),
      breathPulse: 0,
      chewTimer: 0,
      // Doğal ara sıra hızlanma (sakin genel ritim + kısa yumuşak ivmelenme)
      burstCooldown: rand(5.5, 13.0),
      burstTimer: 0,
      avoidCooldown: 0,
      targetTimer: rand(2.5, 6.0),
      tx: 0, ty: 0, tz: 0,
      meal: null,
      chase: 0,        // seconds spent after the current flake
      chaseTurn: 0,    // how far it has turned after it (radians)
      fed: 0,          // how full it is (a full fish stops chasing; it wears off)
      gaveUp: [],      // flakes it could not reach and let go
      joy: 0,
      puff: 0,
      puffTimer: 0,
      hold: false,
      focusMode: null
    };

    // Başlangıç konumunu diğer balıklarla ve süslerle çakışmayacak şekilde ayarla
    for (let tries = 0; tries < 18; tries++) {
      let ok = true;
      for (let i = 0; i < world.fish.length; i++) {
        const o = world.fish[i];
        if (Math.hypot(f.x - o.x, f.y - o.y, f.z - o.z) < (f.radius + o.radius) * 2.2 + 0.35) {
          ok = false; break;
        }
      }
      if (ok) {
        for (let i = 0; i < world.colliders.length; i++) {
          const c = world.colliders[i];
          if (Math.hypot(f.x - c.x, f.y - c.y, f.z - c.z) < c.r + f.radius + 0.35) {
            ok = false; break;
          }
        }
      }
      if (ok) break;
      f.x = rand(b.xMin * 0.78, b.xMax * 0.78);
      f.y = rand(Math.min(yLo, yHi), Math.max(yLo, yHi));
      f.z = rand(b.zMin * 0.70, b.zMax * 0.70);
    }

    f.vx = Math.cos(f.yaw) * f.curSpeed;
    f.vz = -Math.sin(f.yaw) * f.curSpeed;
    pickCruiseTarget(f, world, null);
    return f;
  }

  function createOrnamentEntity(item, meshInfo, world) {
    const sp = C.getOrnamentSpec(item.k);
    const slotIdx = Number.isInteger(item.s) ? (item.s % C.SLOTS.length) : 0;
    const slot = C.SLOTS[slotIdx] || C.SLOTS[0];
    const b = world.bounds;
    const xSpan = (b.xMax - b.xMin) * 0.86;
    const x = b.xMin * 0.86 + slot.xNorm * xSpan;
    const z = slot.z;
    const y = S.sandHeightAt(x, z) - 0.03;

    return {
      id: item.n != null ? String(item.n) : ('s-' + sp.id + '-' + slotIdx),
      item: item,
      kind: sp.id,
      spec: sp,
      slotIndex: slotIdx,
      x: x,
      y: y,
      z: z,
      rotY: slot.rotY || 0,
      scale: sp.scale || 1.0,
      seed: (slotIdx + 1) * 1.73,
      openTarget: 0,
      openAmt: 0,
      waveTimer: 0,
      waveAmt: sp.crawl ? 0.35 : 0,
      crawlDir: Math.random() < 0.5 ? 1 : -1,
      crawlSpeed: sp.id === 'yengec' ? 0.34 : 0.14,
      crawlPause: rand(1.0, 4.0),
      bubbleTimer: rand(0.2, 1.4),
      meshColliders: meshInfo.colliders || [],
      hingePivot: meshInfo.hingePivot || [0, 0, 0]
    };
  }

  function spawnBubble(world, x, y, z, sizeMin, sizeMax) {
    if (world.bubbles.length > 130) return;
    world.bubbles.push({
      x: x + rand(-0.08, 0.08),
      y: y,
      z: z + rand(-0.08, 0.08),
      vy: rand(0.65, 1.35),
      size: rand(sizeMin || 0.045, sizeMax || 0.115),
      seed: rand(0, 6.28),
      age: 0
    });
  }

  // Bilgi Adası (0.340.2, set by the owner): when food falls in, the fish dash to it and try to eat every flake
  // before it reaches the sand. A fish takes up to FULL flakes before it has had enough.
  const FULL = 8;
  const SPURT = 5.2;       // a spurt adds this many times the calm pace on top of it
  const FOOD_RUSH = 2.3;   // how much faster than its calm pace a fish swims to the food

  // How many other fish are after this flake (a fish prefers a flake nobody is after)
  function chasers(world, fd, self) {
    let n = 0;
    for (let i = 0; i < world.fish.length; i++) if (world.fish[i] !== self && world.fish[i].meal === fd) n++;
    return n;
  }

  function spawnFoodCluster(world, wx, wy, wz, count) {
    const n = count || 7;
    const b = world.bounds;
    const cx = clamp(wx, b.xMin * 0.88, b.xMax * 0.88);
    const cy = clamp(wy, b.yMin + 0.6, b.yMax + 0.12);
    const cz = clamp(wz, b.zMin * 0.72, b.zMax * 0.72);

    // Su halkası efekti
    world.ripples.push({ x: cx, y: Math.min(cy + 0.1, b.yMax + 0.15), z: cz, age: 0, maxAge: 0.95 });

    const created = [];
    for (let i = 0; i < n; i++) {
      if (world.foods.length > 48) world.foods.shift();
      const ang = rand(0, Math.PI * 2);
      const spd = rand(0.18, 0.62);
      const col = FOOD_COLORS[Math.floor(Math.random() * FOOD_COLORS.length)];
      const food = {
        x: cx + Math.cos(ang) * rand(0.02, 0.14),
        y: cy + rand(-0.05, 0.08),
        z: cz + Math.sin(ang) * rand(0.02, 0.14),
        vx: Math.cos(ang) * spd,
        vy: rand(-0.06, 0.08),
        vz: Math.sin(ang) * spd * 0.75,
        sink: rand(0.12, 0.2),    // flakes drift down slowly (0.22-0.38 until 0.340.2)
        size: rand(0.075, 0.125),
        color: col,
        seed: rand(0, 10),
        age: 0,
        eaten: false
      };
      world.foods.push(food);
      created.push(food);
    }

    // every hungry fish comes over: the nearest ones each get a flake of their own, the rest share
    const sorted = world.fish
      .filter(f => !f.hold && !f.focusMode && !f.meal && f.fed < FULL && f.chewTimer <= 0)
      .sort((a, bF) => Math.hypot(a.x - cx, a.y - cy, a.z - cz) - Math.hypot(bF.x - cx, bF.y - cy, bF.z - cz));

    for (let i = 0; i < sorted.length; i++) {
      sorted[i].meal = created[i % created.length];
      sorted[i].chase = 0;
      sorted[i].chaseTurn = 0;
    }
    return created;
  }

  function updateWorld(world, dt, opts) {
    const stepDt = Math.min(dt, 0.05);
    world.time += stepDt;
    const b = world.bounds;
    const fishList = world.fish;
    const cols = world.colliders;

    // 1) Süslerin güncellenmesi (kapak açılması, yürüyen yengeç/salyangoz, hava kabarcıkları)
    for (let i = 0; i < world.ornaments.length; i++) {
      const o = world.ornaments[i];
      o.openAmt += (o.openTarget - o.openAmt) * Math.min(1, stepDt * 4.5);

      if (o.waveTimer > 0) {
        o.waveTimer = Math.max(0, o.waveTimer - stepDt);
        o.waveAmt = 1.0;
      } else {
        o.waveAmt += ((o.spec.crawl && o.crawlPause <= 0 ? 0.55 : 0.08) - o.waveAmt) * Math.min(1, stepDt * 4.0);
      }

      // Yengeç & Salyangoz kum zeminde yürür
      if (o.spec.crawl) {
        if (o.waveTimer <= 0) {
          if (o.crawlPause > 0) {
            o.crawlPause -= stepDt;
          } else {
            o.x += o.crawlDir * o.crawlSpeed * stepDt;
            const xLim = (b.xMax - b.xMin) * 0.42;
            if (o.x > xLim) { o.x = xLim; o.crawlDir = -1; o.crawlPause = rand(1.5, 4.5); }
            if (o.x < -xLim) { o.x = -xLim; o.crawlDir = 1; o.crawlPause = rand(1.5, 4.5); }
            if (Math.random() < stepDt * 0.14) o.crawlPause = rand(1.8, 5.0);
            o.y = S.sandHeightAt(o.x, o.z) - 0.02;
            const targetRot = o.spec.id === 'salyangoz' ? (o.crawlDir > 0 ? 0 : Math.PI) : (o.crawlDir * 0.12);
            o.rotY += angleDiff(targetRot, o.rotY) * Math.min(1, stepDt * 4.0);
          }
        }
      }

      // Süslerden yükselen hava kabarcıkları
      if (o.spec.bubble) {
        o.bubbleTimer -= stepDt;
        const openBoost = (o.kind === 'sandik' || o.kind === 'istiridye') ? (o.openAmt > 0.25 ? 0.35 : 2.8) : 1.0;
        if (o.bubbleTimer <= 0) {
          const cy = Math.cos(o.rotY), sy = Math.sin(o.rotY);
          const bx = o.x + (o.spec.bubble[0] * cy + o.spec.bubble[2] * sy) * o.scale;
          const by = o.y + o.spec.bubble[1] * o.scale;
          const bz = o.z + (-o.spec.bubble[0] * sy + o.spec.bubble[2] * cy) * o.scale;
          if (o.spec.strongBubble) {
            spawnBubble(world, bx, by, bz, 0.04, 0.10);
            if (Math.random() < 0.65) spawnBubble(world, bx, by + 0.04, bz, 0.035, 0.085);
            o.bubbleTimer = rand(0.08, 0.19);
          } else {
            spawnBubble(world, bx, by, bz, 0.05, 0.12);
            o.bubbleTimer = rand(0.65, 1.9) * openBoost;
          }
        }
      }
    }

    // Ortam genel kabarcıkları
    const maxAmb = (opts && opts.ambientBubbles) || 26;
    if (world.bubbles.length < maxAmb && Math.random() < stepDt * 3.5) {
      const rx = rand(b.xMin * 0.85, b.xMax * 0.85);
      const rz = rand(b.zMin * 0.8, b.zMax * 0.7);
      spawnBubble(world, rx, S.sandHeightAt(rx, rz) + 0.08, rz, 0.03, 0.08);
    }

    // 2) Yem parçalarının yavaşça süzülmesi
    for (let i = world.foods.length - 1; i >= 0; i--) {
      const fd = world.foods[i];
      fd.age += stepDt;
      if (fd.eaten || fd.age > 18.0 || (fd.restAge || 0) > 6.0) {
        world.foods.splice(i, 1);
        continue;
      }
      // Bilgi Adası: the flake a fish snapped is drawn into its open mouth in a split second, then gone
      if (fd.gulp) {
        const m = mouthPos(fd.gulp);
        fd.gulpT += stepDt;
        const k = Math.min(1, stepDt * 22);
        fd.x += (m[0] - fd.x) * k; fd.y += (m[1] - fd.y) * k; fd.z += (m[2] - fd.z) * k;
        fd.size *= Math.pow(0.02, stepDt);
        if (fd.gulpT > 0.14) fd.eaten = true;
        continue;
      }
      fd.vx *= Math.pow(0.28, stepDt);
      fd.vz *= Math.pow(0.28, stepDt);
      fd.vy += (-fd.sink - fd.vy) * Math.min(1, stepDt * 2.5);
      fd.x += (fd.vx + Math.sin(world.time * 2.2 + fd.seed) * 0.08) * stepDt;
      fd.y += fd.vy * stepDt;
      fd.z += (fd.vz + Math.cos(world.time * 1.9 + fd.seed) * 0.06) * stepDt;
      const floorY = S.sandHeightAt(fd.x, fd.z) + 0.06;
      if (fd.y < floorY) {
        fd.y = floorY;
        fd.settled = true;
        fd.restAge = (fd.restAge || 0) + stepDt;
        fd.vy = 0;
        fd.vx *= 0.6;
        fd.vz *= 0.6;
      }
    }

    // 3) Balıkların güncellenmesi: Proaktif kaçınma + sakin yüzüş + ara sıra hızlanma + ağız + büyüme
    for (let i = 0; i < fishList.length; i++) {
      const f = fishList[i];

      // 10 kademeli büyüme yumuşak geçişi
      f.scale += (f.targetScale - f.scale) * Math.min(1, stepDt * 3.2);
      f.radius = f.meshRadius * f.scale;
      f.eyeBoost += (C.eyeScale(f.daysFed) - f.eyeBoost) * Math.min(1, stepDt * 3.2);

      // Balon balığı şişme zamanlayıcısı
      if (f.puffTimer > 0) {
        f.puffTimer = Math.max(0, f.puffTimer - stepDt);
        f.puff += (1.0 - f.puff) * Math.min(1, stepDt * 6.5);
      } else {
        f.puff += (0.0 - f.puff) * Math.min(1, stepDt * 2.8);
      }

      if (f.joy > 0) f.joy = Math.max(0, f.joy - stepDt);
      if (f.avoidCooldown > 0) f.avoidCooldown = Math.max(0, f.avoidCooldown - stepDt);

      // İsim verme veya yakın inceleme modunda merkeze süzülüp bekleme
      if (f.hold || f.focusMode === 'naming') {
        const hx = 0.0, hy = 0.25, hz = Math.min(1.05, b.zMax * 0.55);
        f.x += (hx - f.x) * Math.min(1, stepDt * 3.2);
        f.y += (hy - f.y) * Math.min(1, stepDt * 3.2);
        f.z += (hz - f.z) * Math.min(1, stepDt * 3.2);
        f.yaw += angleDiff(0.22, f.yaw) * Math.min(1, stepDt * 3.5);
        f.pitch *= Math.pow(0.08, stepDt);
        f.roll *= Math.pow(0.08, stepDt);
        f.turnCurve *= Math.pow(0.08, stepDt);
        f.phase += stepDt * f.spec.beat * 0.72;
        f.pecPhase += stepDt * 4.5;
        updateMouth(f, stepDt, false, 99);
        continue;
      }

      // Yem hedefi kontrolü
      // Bilgi Adası: tok balık kovalamaz, yutunca bir an süzülüp çiğner; ulaşamadığı (kuma inmiş,
      // 5 sn'de yakalayamadığı) yemi bırakıp yoluna devam eder: yemin etrafında dönüp durmaz.
      f.fed = Math.max(0, f.fed - stepDt * 0.06);
      if (f.chewTimer > 0) f.meal = null;
      if (f.meal && (f.meal.eaten || (f.meal.gulp && f.meal.gulp !== f))) f.meal = null;
      if (f.meal) {
        f.chase += stepDt;
        f.chaseTurn += Math.abs(f.yawRate) * stepDt;
        const reachFloor = S.sandHeightAt(f.meal.x, f.meal.z) + f.radius * 0.75 + 0.14;
        // a fish that missed lets the flake go and swims on, rather than circling it (at most ~3/4 of a turn)
        if (f.chaseTurn > 5.0 || f.chase > 7.0 || f.meal.settled || f.meal.y < reachFloor - 0.05) {
          f.gaveUp.push(f.meal);
          if (f.gaveUp.length > 12) f.gaveUp.shift();
          f.meal = null;
          f.repick = 1.0; // it swims straight on a moment before it looks for another flake
          pickCruiseTarget(f, world, null);
        }
      }
      if (f.repick > 0) f.repick -= stepDt;
      if (!f.meal && f.chewTimer <= 0 && !(f.repick > 0) && f.fed < FULL && world.foods.length > 0) {
        // the nearest flake, favouring the ones ahead of it (a fish does not turn round for a flake behind it)
        let closest = null, bestCost = 9;
        const hx = Math.cos(f.yaw), hz = -Math.sin(f.yaw);
        for (let k = 0; k < world.foods.length; k++) {
          const fd = world.foods[k];
          if (fd.eaten || fd.gulp || fd.settled || f.gaveUp.indexOf(fd) >= 0) continue;
          const ddx = fd.x - f.x, ddz = fd.z - f.z;
          const d = Math.hypot(ddx, fd.y - f.y, ddz);
          const ahead = (ddx * hx + ddz * hz) / (Math.hypot(ddx, ddz) || 1);
          const cost = d * (1 + 0.45 * (1 - ahead)) + chasers(world, fd, f) * 1.2;
          if (cost < bestCost) { bestCost = cost; closest = fd; }
        }
        if (closest) { f.meal = closest; f.chase = 0; f.chaseTurn = 0; }
      }

      // Ara sıra doğal hafif hızlanma (çok hızlı değil, kontrollü akvaryum ritmi)
      // Bilgi Adası: now and then a spurt, about 5 s of fast swimming (set by the owner, 0.340.1; 2 s before): it picks a far point
      // ahead, speeds up smoothly, swims fast with quick tail beats and glides back to its calm pace.
      f.burstCooldown -= stepDt;
      if (f.burstCooldown <= 0 && !f.meal && f.chewTimer <= 0) {
        f.burstTimer = f.burstLen = rand(4.5, 5.5);
        f.burstCooldown = rand(14.0, 24.0);
        pickCruiseTarget(f, world, null);
        f.targetTimer = f.burstLen + 1.5;
      }
      if (f.burstTimer > 0) f.burstTimer = Math.max(0, f.burstTimer - stepDt);
      if (f.burstTimer > 0 && f.burstTimer - stepDt <= 0) f.coast = 1.6;
      if (f.coast > 0) f.coast = Math.max(0, f.coast - stepDt);
      if (f.snap > 0) f.snap = Math.max(0, f.snap - stepDt);

      // Hedef seçimi (yem veya sakin gezinti noktası)
      let gx = f.tx, gy = f.ty, gz = f.tz;
      let distToFood = 99;
      if (f.meal) {
        // Bilgi Adası: the fish steers its mouth (not its middle) to the flake. Close and lined up, it darts the
        // last bit (snap) with its mouth wide open; the flake is taken only at the mouth itself and is sucked in.
        const m = mouthPos(f);
        const mdx = f.meal.x - m[0], mdy = f.meal.y - m[1], mdz = f.meal.z - m[2];
        distToFood = Math.hypot(mdx, mdy, mdz);
        gx = f.x + mdx; gy = f.y + mdy; gz = f.z + mdz;
        const hx = Math.cos(f.yaw) * Math.cos(f.pitch), hy = Math.sin(f.pitch), hz = -Math.sin(f.yaw) * Math.cos(f.pitch);
        const facing = (mdx * hx + mdy * hy + mdz * hz) / (distToFood || 1);
        if (!f.snap && distToFood < 0.45 + f.scale * 0.2 && facing > 0.75) f.snap = 0.34;
        if (distToFood < 0.07 + f.scale * 0.05 || (f.snap > 0 && distToFood < 0.13 + f.scale * 0.07 && facing > 0.55)) {
          f.meal.gulp = f;
          f.meal.gulpT = 0;
          f.meal = null;
          f.snap = 0;
          f.chase = 0;
          f.fed += 1;
          f.chewTimer = 0.4;
          f.coast = 0.4;
          f.mouthOpen = 0.96; // wide open as it takes the flake, then it closes and chews
          f.joy = 0.3;
          spawnBubble(world, m[0], m[1] + 0.05, m[2], 0.03, 0.065);
          spawnBubble(world, m[0], m[1] + 0.08, m[2], 0.025, 0.055);
          pickCruiseTarget(f, world, null);
        }
      } else {
        f.targetTimer -= stepDt;
        const distGoal = Math.hypot(gx - f.x, gy - f.y, gz - f.z);
        if (distGoal < 0.58 || f.targetTimer <= 0) {
          pickCruiseTarget(f, world, null);
          gx = f.tx; gy = f.ty; gz = f.tz;
        }
      }

      // Temel yönelim vektörü
      let dx = gx - f.x, dy = gy - f.y, dz = gz - f.z;
      const gLen = Math.hypot(dx, dy, dz) || 1;
      dx /= gLen; dy /= gLen; dz /= gLen;

      // Sürü (schooling) balıkları için hafif hizalanma & birliktelik (neon, lepistes)
      if (f.spec.school && !f.meal) {
        let sx = 0, sy = 0, sz = 0, scnt = 0;
        for (let j = 0; j < fishList.length; j++) {
          if (i === j) continue;
          const o = fishList[j];
          if (o.species !== f.species) continue;
          const d = Math.hypot(o.x - f.x, o.y - f.y, o.z - f.z);
          if (d > (f.radius + o.radius) * 2.2 && d < 3.6) {
            sx += (o.x - f.x) * 0.18 + o.vx * 0.55;
            sy += (o.y - f.y) * 0.15 + o.vy * 0.45;
            sz += (o.z - f.z) * 0.18 + o.vz * 0.55;
            scnt++;
          }
        }
        if (scnt > 0) {
          dx += (sx / scnt) * 0.35;
          dy += (sy / scnt) * 0.25;
          dz += (sz / scnt) * 0.35;
        }
      }

      // PROAKTİF ERKEN KAÇINMA: Balıklar belirli bir yakınlığa gelince DEĞMEDEN yön değiştirir!
      let avoidX = 0, avoidY = 0, avoidZ = 0;
      const fwdX = Math.cos(f.yaw), fwdZ = -Math.sin(f.yaw);

      for (let j = 0; j < fishList.length; j++) {
        if (i === j) continue;
        const o = fishList[j];
        const rx = f.x - o.x, ry = f.y - o.y, rz = f.z - o.z;
        const dist = Math.hypot(rx, ry, rz) || 0.001;
        const rSum = f.radius + o.radius;
        // Sürü balıklarında kişisel alan biraz daha sıkı ama yine asla değmezler
        const sameSchool = f.spec.school && o.species === f.species;
        const avoidZone = sameSchool ? (rSum * 1.90 + 0.30) : (rSum * 2.65 + 0.46);

        // 0.85 saniye sonraki öngörülen en yakın yaklaşma mesafesi
        const rvx = f.vx - o.vx, rvy = f.vy - o.vy, rvz = f.vz - o.vz;
        const rvSq = rvx * rvx + rvy * rvy + rvz * rvz;
        let tLook = 0;
        if (rvSq > 0.001) {
          tLook = clamp(-(rx * rvx + ry * rvy + rz * rvz) / rvSq, 0, 0.85);
        }
        const px = rx + rvx * tLook, py = ry + rvy * tLook, pz = rz + rvz * tLook;
        const predDist = Math.hypot(px, py, pz);

        if (dist < avoidZone || predDist < avoidZone * 0.94) {
          const proximity = Math.max(
            clamp((avoidZone - dist) / avoidZone, 0, 1),
            clamp((avoidZone * 0.94 - predDist) / (avoidZone * 0.94), 0, 1) * 0.88
          );
          // Bilgi Adası: around food real fish crowd in, so a fish after a flake only keeps a little room (the
          // solver below still never lets them touch); at full strength the early avoidance turned the fish
          // heading for the same pinch of food away from each other again and again, round and round.
          const strength = (1.6 + proximity * 4.2) * proximity * (f.meal ? (distToFood < 1.2 ? 0.06 : 0.18) : 1);
          const nx = rx / dist, ny = ry / dist, nz = rz / dist;
          // 3B çapraz kaçınma: bir balık hafif yukarı/sağa, diğeri aşağı/sola kavis çizer
          const crossSign = (f.idNum > o.idNum ? 1 : -1);
          avoidX += (nx - nz * 0.42 * crossSign) * strength;
          avoidY += (ny * 0.75 + 0.28 * crossSign) * strength;
          avoidZ += (nz + nx * 0.42 * crossSign) * strength;

          // Bilgi Adası: close up a soft push keeps them apart smoothly even while they crowd round food
          const close = rSum + 0.45;
          if (dist < close) {
            const q = (close - dist) / 0.45;
            avoidX += nx * q * q * 3.0; avoidY += ny * q * q * 1.6; avoidZ += nz * q * q * 3.0;
          }

          // Eğer komşuya doğru yüzüyorsa ve yakınlık eşiğine girdiyse hedefini doğrudan yeni yöne çevir!
          const headingToward = (-nx * fwdX + -nz * fwdZ);
          if (!f.meal && f.avoidCooldown <= 0 && (dist < avoidZone * 0.88 || (predDist < avoidZone * 0.80 && headingToward > 0.12))) {
            pickCruiseTarget(f, world, o);
            f.avoidCooldown = 0.65;
          }
        }
      }

      // SÜS ENGELLERİNDEN ÖNGÖRÜLÜ KAÇINMA (Kaya kemeri tüneli açık olduğundan içinden geçebilirler!)
      for (let cIdx = 0; cIdx < cols.length; cIdx++) {
        const c = cols[cIdx];
        const rx = f.x - c.x, ry = f.y - c.y, rz = f.z - c.z;
        const dist = Math.hypot(rx, ry, rz) || 0.001;
        const safeR = c.r + f.radius + 0.52;

        // 1.1s ileriye bakış
        const lx = (f.x + f.vx * 1.1) - c.x;
        const ly = (f.y + f.vy * 1.1) - c.y;
        const lz = (f.z + f.vz * 1.1) - c.z;
        const lookDist = Math.hypot(lx, ly, lz);

        if (dist < safeR || lookDist < safeR * 0.90) {
          const w = Math.max(
            clamp((safeR - dist) / safeR, 0, 1),
            clamp((safeR * 0.90 - lookDist) / (safeR * 0.90), 0, 1) * 0.85
          );
          const push = (1.5 + w * 4.0) * w;
          avoidX += (rx / dist) * push;
          avoidY += (ry / dist + 0.20) * push;
          avoidZ += (rz / dist) * push;
        }
      }

      // Tank cam duvarları & zemin kumu yumuşak dönüş duvarı
      // a fish after a flake may go down to where it can reach on the sand and up to the surface
      const floorY = S.sandHeightAt(f.x, f.z) + (f.meal ? f.radius * 0.75 + 0.14 - 0.25 : f.radius + 0.26);
      const ceilY = f.meal ? b.yMax - f.radius * 0.55 + 0.1 : b.yMax - 0.30;
      if (f.x < b.xMin + 0.55) avoidX += (b.xMin + 0.55 - f.x) * 3.0;
      if (f.x > b.xMax - 0.55) avoidX -= (f.x - (b.xMax - 0.55)) * 3.0;
      if (f.z < b.zMin + 0.45) avoidZ += (b.zMin + 0.45 - f.z) * 3.0;
      if (f.z > b.zMax - 0.45) avoidZ -= (f.z - (b.zMax - 0.45)) * 3.0;
      if (f.y < floorY + 0.25) avoidY += (floorY + 0.25 - f.y) * 3.5;
      if (f.y > ceilY) avoidY -= (f.y - ceilY) * 3.5;

      dx += avoidX; dy += avoidY; dz += avoidZ;
      const dLen = Math.hypot(dx, dy, dz) || 1;
      dx /= dLen; dy /= dLen; dz /= dLen;

      // Hedef hız: sakin varsayılan + arada yumuşak hızlanma + yem heyecanı
      // a smaller fish covers less water: speed follows its size (a grown fish ~80 % of the old pace, a baby less)
      const sizeNow = f.scale / Math.max(0.01, f.spec.size * C.growthScale(C.GROW_DAYS));
      const baseCruise = f.speed * (f.spec.upright ? 0.85 : 0.78) * (0.8 * (0.62 + 0.38 * sizeNow));
      // A spurt (0.340.3, set by the owner: really fast): a real fish cruises at about one body length a second and
      // dashes at several; ours reaches about 6 times its calm pace (~2.5 lengths a second, it was ~1) within a
      // few tail beats, holds it and eases off over its last 1.2 s.
      const spurt = f.burstTimer > 0 ? Math.min(1, (f.burstLen - f.burstTimer) / 0.35, f.burstTimer / 1.2 + 0.2) : 0;
      const speedMult = f.chewTimer > 0 ? 0.8 : f.snap > 0 ? FOOD_RUSH + 0.5 : f.meal ? FOOD_RUSH : 1 + spurt * SPURT + (f.joy > 0 ? 0.1 : 0);
      // Bilgi Adası: gerçek bir balık, hedefi yanında ya da arkasındaysa yavaşlayıp kısa bir kavisle döner;
      // yeme yaklaşırken de frenler. (Hep tam hızla gidip dönüşü sınırlı olan balık, dönüş çemberinin
      // içinde kalan yemin etrafında sonsuza dek dolanıyordu.)
      // a flake mostly above or below: it tilts and climbs or dives to it, holding its heading, instead of
      // corkscrewing round to change depth
      const flatToFood = f.meal ? Math.hypot(f.meal.x - f.x, f.meal.z - f.z) : 99;
      const steep = f.meal ? clamp((Math.abs(f.meal.y - f.y) - flatToFood * 0.8) / 0.6, 0, 1) : 0;
      const desiredYaw = Math.atan2(-dz, dx);
      const yawDelta = angleDiff(desiredYaw, f.yaw) * (1 - steep * 0.85);
      const align = Math.cos(yawDelta);
      // rushing to food it slows right down while the flake is to its side, so it turns tight and does not loop
      const turnBrake = f.meal ? 0.22 + 0.78 * Math.pow(clamp((align - 0.1) / 0.9, 0, 1), 1.5) : 0.55 + 0.45 * clamp((align + 0.3) / 1.3, 0, 1);
      const arrive = f.meal && !f.snap ? clamp(distToFood / 1.1, 0.45, 1) : 1;
      const targetSpd = baseCruise * speedMult * turnBrake * arrive;
      // speeding up takes a few tail beats; slowing down is a glide (water carries it on)
      const accel = f.snap > 0 ? 7.0 : targetSpd > f.curSpeed ? (f.meal ? 3.5 : spurt > 0 ? 5.5 : 1.8) : (f.coast > 0 ? 0.8 : 1.6);
      f.curSpeed += (targetSpd - f.curSpeed) * Math.min(1, stepDt * accel);

      // Yumuşak 3B dönüş (yaw + pitch + roll + C-eğrisi gövde bükülmesi)
      // Bilgi Adası: turning has momentum (yawRate eases towards the turn wanted), so a fish swings round in
      // a soft curve instead of snapping to a new heading.
      const maxTurnRate = f.spec.upright ? 1.2 : (f.meal ? 3.0 : 1.5 + spurt * 1.3);
      const wantRate = clamp(yawDelta * 2.2, -maxTurnRate, maxTurnRate);
      f.yawRate += (wantRate - f.yawRate) * Math.min(1, stepDt * 3.2);
      f.yaw += f.yawRate * stepDt;

      const targetCurve = clamp(yawDelta * 1.15, -1.0, 1.0);
      f.turnCurve += (targetCurve - f.turnCurve) * Math.min(1, stepDt * 5.2);

      const pitchMax = f.meal ? 0.8 : 0.48;
      const desiredPitch = f.spec.upright ? clamp(dy * 0.16, -0.15, 0.15) : clamp(Math.asin(clamp(dy, -0.9, 0.9)), -pitchMax, pitchMax);
      f.pitch += clamp((desiredPitch - f.pitch) * 2.0, -0.9, 0.9) * Math.min(1, stepDt * 1.6) * (f.meal ? 1.6 : 1);

      const desiredRoll = f.spec.upright ? 0 : clamp(-yawDelta * 0.32, -0.34, 0.34);
      f.roll += (clamp(-f.yawRate * 0.22, -0.34, 0.34) * (f.spec.upright ? 0 : 1) * 0.5 + desiredRoll * 0.5 - f.roll) * Math.min(1, stepDt * 2.6);

      // 3B Hız & Konum integrasyonu
      const cosP = Math.cos(f.pitch);
      const moveX = Math.cos(f.yaw) * cosP;
      const moveY = f.spec.upright ? clamp(dy, -0.65, 0.65) : Math.sin(f.pitch);
      const moveZ = -Math.sin(f.yaw) * cosP;

      // the body points where it swims, but the water carries it a moment longer the old way: velocity follows
      // the heading softly, so a turn is a glide, not a jump
      const follow = Math.min(1, stepDt * (f.snap > 0 ? 9 : 3.2));
      f.vx += (moveX * f.curSpeed - f.vx) * follow;
      f.vy += (moveY * f.curSpeed + (f.spec.upright ? Math.sin(world.time * 2.2 + f.idNum) * 0.05 : 0) - f.vy) * follow;
      f.vz += (moveZ * f.curSpeed - f.vz) * follow;

      f.x += f.vx * stepDt;
      f.y += f.vy * stepDt;
      f.z += f.vz * stepDt;

      // Kuyruk & göğüs yüzgeci fazları (yavru allometrik hızı dahil)
      // quick beats while speeding up, slow ones while it glides
      const gliding = f.coast > 0 && targetSpd < f.curSpeed;
      const beatMult = C.beatScale(f.daysFed) * Math.min(2.6, 0.72 + (f.curSpeed / Math.max(0.2, f.speed)) * 0.55) * (gliding ? 0.5 : 1) * (f.snap > 0 ? 1.4 : 1);
      f.phase += stepDt * f.spec.beat * beatMult;
      f.pecPhase += stepDt * (3.8 + f.curSpeed * 2.4);

      // Ağız animasyonu (doğal hafif aralık + ritmik solunum + yem yutma)
      updateMouth(f, stepDt, Boolean(f.meal), distToFood);
    }

    // 4) İKİNCİL KESİN SIFIR-TEMAS ÇÖZÜCÜ (3 İterasyon)
    // Balıklar birbirlerine ASLA değmez ve süslerin içine ASLA girmez!
    for (let iter = 0; iter < 3; iter++) {
      // Balık - Balık kesin ayırma (güvenlik payı: 0.20)
      for (let i = 0; i < fishList.length; i++) {
        const a = fishList[i];
        if (a.hold) continue;
        for (let j = i + 1; j < fishList.length; j++) {
          const bF = fishList[j];
          if (bF.hold) continue;
          const dx = a.x - bF.x, dy = a.y - bF.y, dz = a.z - bF.z;
          const dist = Math.hypot(dx, dy, dz) || 0.0001;
          const minSep = a.radius + bF.radius + 0.20;
          if (dist < minSep) {
            // a soft step while they only come near; the full push the moment they would touch
            const push = dist < a.radius + bF.radius + 0.04 ? (minSep - dist) * 0.52 : Math.min((minSep - dist) * 0.52, 0.9 * stepDt);
            const nx = dx / dist, ny = dy / dist, nz = dz / dist;
            a.x += nx * push; a.y += ny * push * 0.6; a.z += nz * push;
            bF.x -= nx * push; bF.y -= ny * push * 0.6; bF.z -= nz * push;
          }
        }
      }

      // Balık - Süs (burun, merkez, kuyruk 3 noktalı) kesin ayırma
      for (let i = 0; i < fishList.length; i++) {
        const f = fishList[i];
        if (f.hold) continue;
        const fx = Math.cos(f.yaw), fz = -Math.sin(f.yaw);
        const halfL = f.meshHalfLen * f.scale * 0.62;
        const pts = [
          [f.x, f.y, f.z, f.radius * 0.72],
          [f.x + fx * halfL, f.y, f.z + fz * halfL, f.radius * 0.48],
          [f.x - fx * halfL, f.y, f.z - fz * halfL, f.radius * 0.45]
        ];
        for (let cIdx = 0; cIdx < cols.length; cIdx++) {
          const c = cols[cIdx];
          for (let p = 0; p < 3; p++) {
            const dx = pts[p][0] - c.x;
            const dy = pts[p][1] - c.y;
            const dz = pts[p][2] - c.z;
            const dist = Math.hypot(dx, dy, dz) || 0.0001;
            const minR = c.r + pts[p][3] + 0.10;
            if (dist < minR) {
              const push = Math.min((minR - dist) * 0.75, 1.2 * stepDt);
              f.x += (dx / dist) * push;
              f.y += (dy / dist) * push;
              f.z += (dz / dist) * push;
            }
          }
        }
        // Cam ve kum tabanı sınır güvenliği
        const fFloor = S.sandHeightAt(f.x, f.z) + f.radius * 0.75 + 0.14;
        f.x = clamp(f.x, b.xMin + f.radius * 0.6, b.xMax - f.radius * 0.6);
        f.y = clamp(f.y, fFloor, b.yMax - f.radius * 0.55);
        f.z = clamp(f.z, b.zMin + f.radius * 0.6, b.zMax - f.radius * 0.6);
      }
    }

    // 5) Kabarcıklar & su halkaları güncelleme
    for (let i = world.bubbles.length - 1; i >= 0; i--) {
      const bb = world.bubbles[i];
      bb.age += stepDt;
      bb.y += bb.vy * stepDt;
      bb.x += Math.sin(world.time * 3.1 + bb.seed) * 0.14 * stepDt;
      bb.z += Math.cos(world.time * 2.6 + bb.seed) * 0.10 * stepDt;
      if (bb.y > b.yMax + 0.35 || bb.age > 9.0) {
        world.bubbles.splice(i, 1);
      }
    }
    for (let i = world.ripples.length - 1; i >= 0; i--) {
      world.ripples[i].age += stepDt;
      if (world.ripples[i].age >= world.ripples[i].maxAge) world.ripples.splice(i, 1);
    }
  }

  // Gerçekçi ağız dinlenme + solunum + yem yutma eğrisi
  // Kullanıcı isteği: "ağızları bi tık açık olabilir çok da kapalı olmasın"
  function updateMouth(f, dt, chasingFood, distToFood) {
    const base = f.spec.mouthBase || 0.17; // doğal hafif aralık (~0.17)
    let targetMouth = base;

    // 1) Sakin ritmik solunum (ağız hafif aralıktan ~0.15..0.30 bandında yumuşakça nefes alır)
    const gentleWave = Math.sin(f.phase * 0.42 + f.idNum) * 0.032;
    f.breathTimer -= dt;
    if (f.breathTimer <= 0) {
      f.breathPulse = 0.65;
      f.breathTimer = rand(2.8, 5.2);
    }
    if (f.breathPulse > 0) {
      f.breathPulse = Math.max(0, f.breathPulse - dt);
      const pulse = Math.sin((f.breathPulse / 0.65) * Math.PI);
      targetMouth += pulse * (f.spec.mouthAmp || 0.11);
    }
    targetMouth += gentleWave;

    // 2) Yem yuttuktan sonra kısa doğal çiğneme hareketi
    if (f.chewTimer > 0) {
      f.chewTimer = Math.max(0, f.chewTimer - dt);
      const chew = Math.abs(Math.sin(f.chewTimer * 13.5)) * 0.22;
      targetMouth = base + chew;
    }

    // 3) Yeme yaklaşırken ağzını belirgin biçimde açma
    if (f.snap > 0) targetMouth = Math.max(targetMouth, 0.95);
    if (chasingFood && distToFood < 1.15) {
      const openFactor = clamp(1.0 - (distToFood - 0.18) / 0.95, 0, 1);
      targetMouth = Math.max(targetMouth, base + openFactor * 0.78);
    }

    targetMouth = clamp(targetMouth, 0.08, 0.96);
    f.mouthOpen += (targetMouth - f.mouthOpen) * Math.min(1, dt * 11.5);
  }

  global.Akvaryum3DFizik = {
    createWorld: createWorld,
    rebuildColliders: rebuildColliders,
    createFishEntity: createFishEntity,
    createOrnamentEntity: createOrnamentEntity,
    pickCruiseTarget: pickCruiseTarget,
    spawnBubble: spawnBubble,
    spawnFoodCluster: spawnFoodCluster,
    updateWorld: updateWorld
  };
})(window);
