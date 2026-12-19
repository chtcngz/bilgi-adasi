// Bilgi Adası · WebGL1 3B Akvaryum Ana Motoru (Akvaryum3DMotor)
// Sıfır harici bağımlılık · Masaüstü / LG webOS (16:9) / Telefon (9:16) ölçekli · 60 FPS hedefi
(function (global) {
  'use strict';

  const C = global.Akvaryum3DConfig;
  const Sh = global.Akvaryum3DShaders;
  const BM = global.Akvaryum3DBalikModelleri;
  const SM = global.Akvaryum3DSusModelleri;
  const FZ = global.Akvaryum3DFizik;

  // Hafif 4x4 Matris yardımcıları (GC baskısını sıfırlamak için Float32Array üzerinde çalışır)
  function mat4Identity(out) {
    out.fill(0); out[0] = out[5] = out[10] = out[15] = 1; return out;
  }

  function mat4Perspective(out, fovY, aspect, near, far) {
    const f = 1.0 / Math.tan(fovY * 0.5);
    const nf = 1 / (near - far);
    out.fill(0);
    out[0] = f / aspect;
    out[5] = f;
    out[10] = (far + near) * nf;
    out[11] = -1;
    out[14] = (2 * far * near) * nf;
    return out;
  }

  function mat4LookAt(out, eye, target, up) {
    let zx = eye[0] - target[0], zy = eye[1] - target[1], zz = eye[2] - target[2];
    let zl = Math.hypot(zx, zy, zz) || 1;
    zx /= zl; zy /= zl; zz /= zl;
    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    let xl = Math.hypot(xx, xy, xz) || 1;
    xx /= xl; xy /= xl; xz /= xl;
    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;
    out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
    out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
    out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
    out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
    out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
    out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
    out[15] = 1;
    return out;
  }

  function mat4Mul(out, a, b) {
    for (let c = 0; c < 4; c++) {
      const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
      out[c * 4]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
      out[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
      out[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      out[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    return out;
  }

  function mat4Invert(out, m) {
    const a00 = m[0], a01 = m[1], a02 = m[2], a03 = m[3];
    const a10 = m[4], a11 = m[5], a12 = m[6], a13 = m[7];
    const a20 = m[8], a21 = m[9], a22 = m[10], a23 = m[11];
    const a30 = m[12], a31 = m[13], a32 = m[14], a33 = m[15];
    const b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10;
    const b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12;
    const b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30;
    const b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
    let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) return null;
    det = 1.0 / det;
    out[0]  = ( a11 * b11 - a12 * b10 + a13 * b09) * det;
    out[1]  = (-a01 * b11 + a02 * b10 - a03 * b09) * det;
    out[2]  = ( a31 * b05 - a32 * b04 + a33 * b03) * det;
    out[3]  = (-a21 * b05 + a22 * b04 - a23 * b03) * det;
    out[4]  = (-a10 * b11 + a12 * b08 - a13 * b07) * det;
    out[5]  = ( a00 * b11 - a02 * b08 + a03 * b07) * det;
    out[6]  = (-a30 * b05 + a32 * b02 - a33 * b01) * det;
    out[7]  = ( a20 * b05 - a22 * b02 + a23 * b01) * det;
    out[8]  = ( a10 * b10 - a11 * b08 + a13 * b06) * det;
    out[9]  = (-a00 * b10 + a01 * b08 - a03 * b06) * det;
    out[10] = ( a30 * b04 - a31 * b02 + a33 * b00) * det;
    out[11] = (-a20 * b04 + a21 * b02 - a23 * b00) * det;
    out[12] = (-a10 * b09 + a11 * b07 - a12 * b06) * det;
    out[13] = ( a00 * b09 - a01 * b07 + a02 * b06) * det;
    out[14] = (-a30 * b03 + a31 * b01 - a32 * b00) * det;
    out[15] = ( a20 * b03 - a21 * b01 + a22 * b00) * det;
    return out;
  }

  // Konum + Yaw/Pitch/Roll + Ölçek -> 4x4 Model Matrisi
  function mat4Transform(out, x, y, z, yaw, pitch, roll, scale) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const cr = Math.cos(roll), sr = Math.sin(roll);
    // R = Ry(yaw) * Rz(pitch) * Rx(roll) — +X burun yönüdür
    const m00 = cy * cp;
    const m10 = sp;
    const m20 = -sy * cp;
    const m01 = -cy * sp * cr + sy * sr;
    const m11 = cp * cr;
    const m21 = sy * sp * cr + cy * sr;
    const m02 = cy * sp * sr + sy * cr;
    const m12 = -cp * sr;
    const m22 = -sy * sp * sr + cy * cr;

    out[0] = m00 * scale; out[1] = m10 * scale; out[2] = m20 * scale; out[3] = 0;
    out[4] = m01 * scale; out[5] = m11 * scale; out[6] = m21 * scale; out[7] = 0;
    out[8] = m02 * scale; out[9] = m12 * scale; out[10] = m22 * scale; out[11] = 0;
    out[12] = x; out[13] = y; out[14] = z; out[15] = 1;
    return out;
  }

  function uploadMesh(gl, data, isFish) {
    const posBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferData(gl.ARRAY_BUFFER, data.positions, gl.STATIC_DRAW);

    const normBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, normBuf);
    gl.bufferData(gl.ARRAY_BUFFER, data.normals, gl.STATIC_DRAW);

    const colBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
    gl.bufferData(gl.ARRAY_BUFFER, data.colors, gl.STATIC_DRAW);

    const extraBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, extraBuf);
    gl.bufferData(gl.ARRAY_BUFFER, isFish ? data.anims : data.metas, gl.STATIC_DRAW);

    const idxBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, data.indices, gl.STATIC_DRAW);

    return {
      posBuf: posBuf,
      normBuf: normBuf,
      colBuf: colBuf,
      extraBuf: extraBuf,
      idxBuf: idxBuf,
      count: data.indices.length,
      triCount: Math.floor(data.indices.length / 3),
      meta: data
    };
  }

  function deleteMesh(gl, gpu) {
    if (!gpu) return;
    gl.deleteBuffer(gpu.posBuf);
    gl.deleteBuffer(gpu.normBuf);
    gl.deleteBuffer(gpu.colBuf);
    gl.deleteBuffer(gpu.extraBuf);
    gl.deleteBuffer(gpu.idxBuf);
  }

  function Akvaryum3DMotor(canvas, options) {
    this.canvas = canvas;
    this.options = options || {};
    this.profile = options && options.quality && C.PERFORMANS_PROFILLERI[options.quality]
      ? C.PERFORMANS_PROFILLERI[options.quality]
      : C.detectProfile();

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: this.profile.antialias,
      depth: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false
    }) || canvas.getContext('experimental-webgl');

    if (!gl) {
      throw new Error('WebGL1 desteklenmiyor; 2B SVG yedeğine geçilebilir.');
    }
    this.gl = gl;
    this.programs = Sh.initPrograms(gl);

    // GPU mesh önbellekleri (her tür ve süs için yalnızca 1 kez üretilir -> sıfır GC, yüksek FPS)
    this.fishMeshCache = {};
    this.ornamentMeshCache = {};
    this.envMeshes = { sand: null, pebbles: null, plants: [] };

    // Arka plan tam ekran quad
    this.bgBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bgBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    // Dinamik parçacık buffer'ı (kabarcık + yem + halka -> tek batched draw call)
    this.maxParticles = 260;
    this.particleData = new Float32Array(this.maxParticles * 8); // pos(3) + col(3) + size(1) + type(1)
    this.particleBuf = gl.createBuffer();

    // Matrisler
    this.projMat = new Float32Array(16);
    this.viewMat = new Float32Array(16);
    this.vpMat = new Float32Array(16);
    this.invVpMat = new Float32Array(16);
    this.modelMat = new Float32Array(16);

    // Kamera & etkileşim durumu
    this.camMode = 'normal'; // 'normal' | 'orbit' | 'mouth'
    this.orbitYaw = 0;
    this.orbitPitch = 0.08;
    this.orbitDist = 8.4;
    this.camPos = [0, 0.2, 8.4];
    this.camTarget = [0, -0.15, 0];
    this.inspectFishId = null;

    // Dünya & tema
    this.world = FZ.createWorld();
    this.theme = C.getTheme(this.options.theme || 'mercan');
    this.timeScale = 1.0;
    this.paused = false;
    this.destroyed = false;
    this.rafId = 0;
    this.lastTs = 0;

    // İstatistikler
    this.stats = { fps: 60, drawCalls: 0, triangles: 0, fishCount: 0, quality: this.profile.id, dpr: 1 };
    this._fpsFrames = 0;
    this._fpsAccum = 0;

    this._onContextLost = (e) => { e.preventDefault(); this.paused = true; };
    this._onContextRestored = () => { this.paused = false; };
    canvas.addEventListener('webglcontextlost', this._onContextLost, false);
    canvas.addEventListener('webglcontextrestored', this._onContextRestored, false);

    this.resize();
    this.setTheme(this.theme.id);
    this._startLoop();
  }

  Akvaryum3DMotor.isSupported = function () {
    try {
      const c = document.createElement('canvas');
      return Boolean(c.getContext('webgl') || c.getContext('experimental-webgl'));
    } catch (e) {
      return false;
    }
  };

  Akvaryum3DMotor.prototype._getFishGpu = function (speciesId) {
    if (!this.fishMeshCache[speciesId]) {
      const data = BM.buildFishMesh(speciesId, this.profile.meshDetail);
      this.fishMeshCache[speciesId] = uploadMesh(this.gl, data, true);
    }
    return this.fishMeshCache[speciesId];
  };

  Akvaryum3DMotor.prototype._getOrnamentGpu = function (kind) {
    if (!this.ornamentMeshCache[kind]) {
      const data = SM.buildOrnamentMesh(kind);
      this.ornamentMeshCache[kind] = uploadMesh(this.gl, data, false);
    }
    return this.ornamentMeshCache[kind];
  };

  // Ekran oranına göre otomatik ölçekleme (Browser 16:9 / webOS TV 16:9 / Telefon 9:16)
  Akvaryum3DMotor.prototype.resize = function () {
    const rect = this.canvas.getBoundingClientRect();
    const cssW = Math.max(120, Math.round(rect.width || this.canvas.clientWidth || window.innerWidth));
    const cssH = Math.max(120, Math.round(rect.height || this.canvas.clientHeight || window.innerHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, this.profile.maxDpr);
    const pxW = Math.round(cssW * dpr);
    const pxH = Math.round(cssH * dpr);
    if (this.canvas.width !== pxW || this.canvas.height !== pxH) {
      this.canvas.width = pxW;
      this.canvas.height = pxH;
    }
    this.cssWidth = cssW;
    this.cssHeight = cssH;
    this.aspect = cssW / cssH;
    this.stats.dpr = Number(dpr.toFixed(2));
    this.gl.viewport(0, 0, pxW, pxH);

    // Dikey telefonda (aspect < 1) yüzme alanını ve kamerayı uyarlayarak tüm tankı net gösterir
    if (this.aspect < 0.85) {
      // Telefon dikey ekran (9:16)
      this.world.bounds = { xMin: -2.65, xMax: 2.65, yMin: -1.75, yMax: 2.35, zMin: -1.95, zMax: 1.85 };
      this.baseFov = 48 * Math.PI / 180;
      this.baseCamZ = 9.4;
    } else if (this.aspect < 1.25) {
      // Tablet / kare pencere
      this.world.bounds = { xMin: -3.65, xMax: 3.65, yMin: -1.70, yMax: 2.15, zMin: -2.0, zMax: 1.9 };
      this.baseFov = 44 * Math.PI / 180;
      this.baseCamZ = 8.6;
    } else {
      // Geniş ekran masaüstü & LG StanbyME 2 webOS (16:9)
      this.world.bounds = { xMin: -4.65, xMax: 4.65, yMin: -1.65, yMax: 2.05, zMin: -2.05, zMax: 1.95 };
      this.baseFov = 40 * Math.PI / 180;
      this.baseCamZ = 8.1;
    }

    // Süsleri yeni tank genişliğine göre tekrar konumlandır
    this._repositionOrnaments();
  };

  Akvaryum3DMotor.prototype._repositionOrnaments = function () {
    const b = this.world.bounds;
    const xSpan = (b.xMax - b.xMin) * 0.86;
    for (let i = 0; i < this.world.ornaments.length; i++) {
      const o = this.world.ornaments[i];
      if (o.spec.crawl) {
        o.x = C.clamp(o.x, b.xMin * 0.8, b.xMax * 0.8);
      } else {
        const slot = C.SLOTS[o.slotIndex] || C.SLOTS[0];
        o.x = b.xMin * 0.86 + slot.xNorm * xSpan;
      }
      o.y = SM.sandHeightAt(o.x, o.z) - 0.03;
    }
    FZ.rebuildColliders(this.world);
  };

  Akvaryum3DMotor.prototype.setTheme = function (themeId) {
    this.theme = C.getTheme(themeId);
    const gl = this.gl;
    deleteMesh(gl, this.envMeshes.sand);
    deleteMesh(gl, this.envMeshes.pebbles);
    for (let i = 0; i < this.envMeshes.plants.length; i++) {
      deleteMesh(gl, this.envMeshes.plants[i].gpu);
    }

    this.envMeshes.sand = uploadMesh(gl, SM.buildSandMesh(this.theme), false);
    this.envMeshes.pebbles = uploadMesh(gl, SM.buildPebblesMesh(this.theme, this.profile.pebbleCount, 2026), false);
    this.envMeshes.plants = [];
    for (let i = 0; i < this.theme.plants.length; i++) {
      const pSpec = this.theme.plants[i];
      const gpu = uploadMesh(gl, SM.buildPlantMesh(pSpec, (i + 1) * 37), false);
      this.envMeshes.plants.push({ spec: pSpec, gpu: gpu, seed: i * 1.9 + 0.4 });
    }
  };

  Akvaryum3DMotor.prototype.clearTank = function () {
    this.world.fish = [];
    this.world.ornaments = [];
    this.world.colliders = [];
    this.world.foods = [];
    this.world.bubbles = [];
    this.world.ripples = [];
    this.inspectFishId = null;
  };

  // Bilgi Adası kayıtlarından doğrudan tam bir tank yükle
  Akvaryum3DMotor.prototype.setTankContent = function (cfg) {
    this.clearTank();
    if (cfg.theme) this.setTheme(cfg.theme);
    const orns = cfg.ornamentList || [];
    for (let i = 0; i < orns.length; i++) this.addOrnament(orns[i]);
    const fishes = cfg.fishList || [];
    for (let i = 0; i < fishes.length; i++) this.addFish(fishes[i]);
    this.stats.fishCount = this.world.fish.length;
  };

  Akvaryum3DMotor.prototype.addFish = function (item) {
    const gpu = this._getFishGpu(item.k);
    const ent = FZ.createFishEntity(item, gpu.meta, this.world);
    this.world.fish.push(ent);
    this.stats.fishCount = this.world.fish.length;
    return ent;
  };

  Akvaryum3DMotor.prototype.addOrnament = function (item) {
    const gpu = this._getOrnamentGpu(item.k);
    const ent = FZ.createOrnamentEntity(item, gpu.meta, this.world);
    this.world.ornaments.push(ent);
    FZ.rebuildColliders(this.world);
    return ent;
  };

  // 10 kademeli büyümeyi canlı olarak güncelle (günde 1 yem verildiğinde çağrılır)
  Akvaryum3DMotor.prototype.setFishGrowth = function (fishId, daysFed) {
    const f = this.world.fish.find(x => x.id === String(fishId));
    if (!f) return;
    f.daysFed = C.clamp(daysFed, 0, C.GROW_DAYS);
    f.targetScale = C.growthScale(f.daysFed) * f.spec.size;
    f.joy = 0.85;
  };

  Akvaryum3DMotor.prototype.setAllGrowth = function (daysFed) {
    const d = C.clamp(daysFed, 0, C.GROW_DAYS);
    for (let i = 0; i < this.world.fish.length; i++) {
      const f = this.world.fish[i];
      f.daysFed = d;
      f.targetScale = C.growthScale(d) * f.spec.size;
    }
  };

  Akvaryum3DMotor.prototype.triggerPuff = function (fishId) {
    const f = this.world.fish.find(x => x.id === String(fishId));
    if (f && f.spec.puffable) f.puffTimer = 3.2;
  };

  Akvaryum3DMotor.prototype.interactOrnament = function (ornamentId) {
    const o = this.world.ornaments.find(x => x.id === String(ornamentId));
    if (!o) return null;
    if (o.kind === 'sandik' || o.kind === 'istiridye') {
      o.openTarget = o.openTarget > 0.5 ? 0 : 1;
      for (let k = 0; k < 6; k++) FZ.spawnBubble(this.world, o.x, o.y + 0.35, o.z, 0.04, 0.11);
    } else if (o.spec.crawl) {
      o.waveTimer = 2.4;
    } else {
      for (let k = 0; k < 5; k++) FZ.spawnBubble(this.world, o.x, o.y + 0.45, o.z, 0.04, 0.10);
    }
    return o;
  };

  // İsim verme veya ağız/360° inceleme modu
  Akvaryum3DMotor.prototype.setCameraMode = function (mode, fishId) {
    this.camMode = mode || 'normal';
    this.inspectFishId = fishId || (this.world.fish[0] ? this.world.fish[0].id : null);
    for (let i = 0; i < this.world.fish.length; i++) {
      const f = this.world.fish[i];
      f.hold = (mode === 'naming' && f.id === this.inspectFishId);
      f.focusMode = (mode === 'naming' && f.id === this.inspectFishId) ? 'naming' : null;
    }
    if (mode === 'normal') {
      this.orbitYaw = 0;
      this.orbitPitch = 0.08;
    } else if (mode === 'mouth') {
      this.orbitYaw = 0.45;
      this.orbitPitch = 0.06;
    }
  };

  Akvaryum3DMotor.prototype.rotateOrbit = function (dx, dy) {
    this.orbitYaw += dx * 0.008;
    this.orbitPitch = C.clamp(this.orbitPitch + dy * 0.006, -0.55, 0.72);
  };

  // Ekran tıklamasını 3B suya dönüştürüp yem at
  Akvaryum3DMotor.prototype.dropFoodAtScreen = function (clientX, clientY, count) {
    const ray = this._screenToRay(clientX, clientY);
    if (!ray) return;
    // z = 0.15 düzlemiyle kesiştir
    const targetZ = 0.15;
    const t = Math.abs(ray.dir[2]) > 1e-4 ? (targetZ - ray.origin[2]) / ray.dir[2] : 6.0;
    const hitT = C.clamp(t, 2.0, 14.0);
    const wx = ray.origin[0] + ray.dir[0] * hitT;
    const wy = ray.origin[1] + ray.dir[1] * hitT;
    const wz = ray.origin[2] + ray.dir[2] * hitT;
    return FZ.spawnFoodCluster(this.world, wx, wy, wz, count || 7);
  };

  // İncelenen balığın tam önüne yem at (ağız testi için)
  Akvaryum3DMotor.prototype.dropFoodInFrontOfFish = function (fishId) {
    const f = this.world.fish.find(x => x.id === String(fishId)) || this.world.fish[0];
    if (!f) return;
    const dist = f.radius * 1.4 + 0.55;
    const fx = f.x + Math.cos(f.yaw) * dist;
    const fy = f.y + 0.12;
    const fz = f.z - Math.sin(f.yaw) * dist;
    const bits = FZ.spawnFoodCluster(this.world, fx, fy, fz, 4);
    if (bits && bits.length) f.meal = bits[0];
  };

  Akvaryum3DMotor.prototype.nudgeFish = function (mode) {
    const f = this.world.fish[0];
    if (!f) return;
    const b = this.world.bounds;
    if (mode === 'glass') {
      f.tx = 0; f.ty = 0.15; f.tz = b.zMax - 0.35; f.targetTimer = 5.0;
    } else if (mode === 'deep') {
      f.tx = (Math.random() - 0.5) * 2.5; f.ty = 0.1; f.tz = b.zMin + 0.40; f.targetTimer = 5.0;
    } else if (mode === 'burst') {
      for (let i = 0; i < this.world.fish.length; i++) this.world.fish[i].burstTimer = 1.8;
    }
  };

  // 3B Raycasting: dokunulan balığı veya süsü kesin olarak bul (küçük yavru balıklar için kolay dokunma payı dahil!)
  Akvaryum3DMotor.prototype._screenToRay = function (clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = 1 - ((clientY - rect.top) / rect.height) * 2;
    if (!mat4Invert(this.invVpMat, this.vpMat)) return null;

    function unproj(m, x, y, z) {
      const w = m[3] * x + m[7] * y + m[11] * z + m[15];
      return [
        (m[0] * x + m[4] * y + m[8]  * z + m[12]) / w,
        (m[1] * x + m[5] * y + m[9]  * z + m[13]) / w,
        (m[2] * x + m[6] * y + m[10] * z + m[14]) / w
      ];
    }
    const pNear = unproj(this.invVpMat, nx, ny, -1);
    const pFar  = unproj(this.invVpMat, nx, ny,  1);
    let dx = pFar[0] - pNear[0], dy = pFar[1] - pNear[1], dz = pFar[2] - pNear[2];
    const dl = Math.hypot(dx, dy, dz) || 1;
    return { origin: pNear, dir: [dx / dl, dy / dl, dz / dl] };
  };

  function raySphereHit(ray, cx, cy, cz, r) {
    const ocx = ray.origin[0] - cx, ocy = ray.origin[1] - cy, ocz = ray.origin[2] - cz;
    const b = ocx * ray.dir[0] + ocy * ray.dir[1] + ocz * ray.dir[2];
    const c = ocx * ocx + ocy * ocy + ocz * ocz - r * r;
    const disc = b * b - c;
    if (disc < 0) return -1;
    const t = -b - Math.sqrt(disc);
    return t > 0 ? t : -1;
  }

  Akvaryum3DMotor.prototype.pick = function (clientX, clientY) {
    const ray = this._screenToRay(clientX, clientY);
    if (!ray) return { type: 'water' };

    let bestHit = null, bestT = 1e9;
    // Önce balıkları kontrol et (çocukların minik 1. seviye yavrulara dokunabilmesi için minimum yarıçap 0.46)
    for (let i = 0; i < this.world.fish.length; i++) {
      const f = this.world.fish[i];
      const hitR = Math.max(0.46, f.radius * 1.25);
      const t = raySphereHit(ray, f.x, f.y, f.z, hitR);
      if (t > 0 && t < bestT) {
        bestT = t;
        bestHit = { type: 'fish', id: f.id, fish: f, item: f.item };
      }
    }
    // Süsleri kontrol et
    for (let i = 0; i < this.world.ornaments.length; i++) {
      const o = this.world.ornaments[i];
      const hitR = o.spec.big ? 0.78 * o.scale : 0.46 * o.scale;
      const t = raySphereHit(ray, o.x, o.y + hitR * 0.55, o.z, hitR);
      if (t > 0 && t < bestT) {
        bestT = t;
        bestHit = { type: 'ornament', id: o.id, ornament: o, item: o.item };
      }
    }
    return bestHit || { type: 'water' };
  };

  // DOM katmanındaki balık isim etiketlerini & Elif Ba balonlarını hizalamak için 2B ekran koordinatları
  Akvaryum3DMotor.prototype.getFishScreenPositions = function () {
    const m = this.vpMat;
    const out = [];
    for (let i = 0; i < this.world.fish.length; i++) {
      const f = this.world.fish[i];
      const wx = f.x, wy = f.y + f.radius * 0.95 + 0.14, wz = f.z;
      const cx = m[0] * wx + m[4] * wy + m[8]  * wz + m[12];
      const cy = m[1] * wx + m[5] * wy + m[9]  * wz + m[13];
      const cw = m[3] * wx + m[7] * wy + m[11] * wz + m[15];
      if (cw <= 0.01) continue;
      out.push({
        id: f.id,
        name: f.item.ad || '',
        daysFed: f.daysFed,
        x: (cx / cw * 0.5 + 0.5) * this.cssWidth,
        y: (0.5 - cy / cw * 0.5) * this.cssHeight,
        scale: f.scale
      });
    }
    return out;
  };

  Akvaryum3DMotor.prototype.setTimeScale = function (s) { this.timeScale = C.clamp(s, 0.05, 3.0); };
  Akvaryum3DMotor.prototype.setPaused = function (p) { this.paused = Boolean(p); };
  Akvaryum3DMotor.prototype.getStats = function () { return Object.assign({}, this.stats); };

  Akvaryum3DMotor.prototype._updateCamera = function () {
    if (this.camMode === 'mouth' && this.world.fish.length > 0) {
      const f = this.world.fish.find(x => x.id === this.inspectFishId) || this.world.fish[0];
      const noseX = f.x + Math.cos(f.yaw) * f.meshHalfLen * f.scale * 0.65;
      const noseY = f.y;
      const noseZ = f.z - Math.sin(f.yaw) * f.meshHalfLen * f.scale * 0.65;
      const dist = Math.max(1.35, f.scale * 2.55);
      const ang = f.yaw + this.orbitYaw;
      this.camTarget = [noseX, noseY, noseZ];
      this.camPos = [
        noseX + Math.cos(ang) * Math.cos(this.orbitPitch) * dist,
        noseY + Math.sin(this.orbitPitch) * dist,
        noseZ - Math.sin(ang) * Math.cos(this.orbitPitch) * dist
      ];
    } else if (this.camMode === 'orbit') {
      const dist = this.baseCamZ * 0.96;
      this.camTarget = [0, -0.35, -0.15];
      this.camPos = [
        Math.sin(this.orbitYaw) * Math.cos(this.orbitPitch) * dist,
        -0.1 + Math.sin(this.orbitPitch) * dist,
        Math.cos(this.orbitYaw) * Math.cos(this.orbitPitch) * dist
      ];
    } else {
      // Doğal çok hafif canlı kamera nefesi (akvaryumu canlı hissettirir)
      const swayX = Math.sin(this.world.time * 0.22) * 0.14;
      const swayY = Math.cos(this.world.time * 0.17) * 0.06;
      this.camTarget = [0, -0.22, -0.15];
      this.camPos = [swayX, 0.22 + swayY, this.baseCamZ];
    }

    mat4Perspective(this.projMat, this.baseFov, this.aspect, 0.15, 42.0);
    mat4LookAt(this.viewMat, this.camPos, this.camTarget, [0, 1, 0]);
    mat4Mul(this.vpMat, this.projMat, this.viewMat);
  };

  Akvaryum3DMotor.prototype._bindMeshAttribs = function (gpu, attribs, extraName) {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, gpu.posBuf);
    gl.enableVertexAttribArray(attribs.aPos);
    gl.vertexAttribPointer(attribs.aPos, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, gpu.normBuf);
    gl.enableVertexAttribArray(attribs.aNorm);
    gl.vertexAttribPointer(attribs.aNorm, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, gpu.colBuf);
    gl.enableVertexAttribArray(attribs.aColor);
    gl.vertexAttribPointer(attribs.aColor, 3, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, gpu.extraBuf);
    gl.enableVertexAttribArray(attribs[extraName]);
    gl.vertexAttribPointer(attribs[extraName], 4, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gpu.idxBuf);
  };

  Akvaryum3DMotor.prototype._render = function () {
    const gl = this.gl;
    const th = this.theme;
    const t = this.world.time;
    const lightDir = [0.28, 0.92, 0.36];
    let drawCalls = 0, triangles = 0;

    this._updateCamera();

    gl.clearColor(th.waterDeep[0], th.waterDeep[1], th.waterDeep[2], 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    // 1) Arka Plan Su Derinliği + Işık Hüzmeleri
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    const bgP = this.programs.backdrop;
    gl.useProgram(bgP.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bgBuf);
    gl.enableVertexAttribArray(bgP.attribs.aPos);
    gl.vertexAttribPointer(bgP.attribs.aPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform1f(bgP.uniforms.uTime, t);
    gl.uniform3fv(bgP.uniforms.uWaterTop, th.waterTop);
    gl.uniform3fv(bgP.uniforms.uWaterMid, th.waterMid);
    gl.uniform3fv(bgP.uniforms.uWaterDeep, th.waterDeep);
    gl.uniform3fv(bgP.uniforms.uLightColor, th.lightColor);
    gl.uniform1f(bgP.uniforms.uGodRays, this.profile.godRays ? 1.0 : 0.0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    drawCalls++; triangles += 2;

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);

    // 2) Zemin Kumu, Çakıllar, Tema Bitkileri ve 3B Süsler
    const dP = this.programs.decor;
    gl.useProgram(dP.program);
    gl.uniformMatrix4fv(dP.uniforms.uProj, false, this.projMat);
    gl.uniformMatrix4fv(dP.uniforms.uView, false, this.viewMat);
    gl.uniform1f(dP.uniforms.uTime, t);
    gl.uniform3fv(dP.uniforms.uCamPos, this.camPos);
    gl.uniform3fv(dP.uniforms.uLightDir, lightDir);
    gl.uniform3fv(dP.uniforms.uLightColor, th.lightColor);
    gl.uniform3fv(dP.uniforms.uFogColor, th.fogColor);
    gl.uniform1f(dP.uniforms.uFogDensity, th.fogDensity);
    gl.uniform3fv(dP.uniforms.uCausticColor, th.causticColor);
    gl.uniform1f(dP.uniforms.uCausticStr, this.profile.caustics ? th.causticStr : 0.0);

    // Kum & Çakıllar
    mat4Identity(this.modelMat);
    gl.uniformMatrix4fv(dP.uniforms.uModel, false, this.modelMat);
    gl.uniform1f(dP.uniforms.uOpenAmt, 0);
    gl.uniform1f(dP.uniforms.uWaveAmt, 0);
    gl.uniform1f(dP.uniforms.uSeed, 0);
    gl.uniform3f(dP.uniforms.uPivot, 0, 0, 0);

    if (this.envMeshes.sand) {
      this._bindMeshAttribs(this.envMeshes.sand, dP.attribs, 'aMeta');
      gl.drawElements(gl.TRIANGLES, this.envMeshes.sand.count, gl.UNSIGNED_SHORT, 0);
      drawCalls++; triangles += this.envMeshes.sand.triCount;
    }
    if (this.envMeshes.pebbles) {
      this._bindMeshAttribs(this.envMeshes.pebbles, dP.attribs, 'aMeta');
      gl.drawElements(gl.TRIANGLES, this.envMeshes.pebbles.count, gl.UNSIGNED_SHORT, 0);
      drawCalls++; triangles += this.envMeshes.pebbles.triCount;
    }

    // Arka plan tema bitkileri
    const bSpan = (this.world.bounds.xMax - this.world.bounds.xMin);
    for (let i = 0; i < this.envMeshes.plants.length; i++) {
      const pl = this.envMeshes.plants[i];
      const px = pl.spec.x * bSpan;
      const pz = pl.spec.z;
      const py = SM.sandHeightAt(px, pz) - 0.04;
      mat4Transform(this.modelMat, px, py, pz, i * 0.7, 0, 0, pl.spec.scale);
      gl.uniformMatrix4fv(dP.uniforms.uModel, false, this.modelMat);
      gl.uniform1f(dP.uniforms.uSeed, pl.seed);
      this._bindMeshAttribs(pl.gpu, dP.attribs, 'aMeta');
      gl.drawElements(gl.TRIANGLES, pl.gpu.count, gl.UNSIGNED_SHORT, 0);
      drawCalls++; triangles += pl.gpu.triCount;
    }

    // Akvaryum Süsleri
    for (let i = 0; i < this.world.ornaments.length; i++) {
      const o = this.world.ornaments[i];
      const gpu = this._getOrnamentGpu(o.kind);
      mat4Transform(this.modelMat, o.x, o.y, o.z, o.rotY, 0, 0, o.scale);
      gl.uniformMatrix4fv(dP.uniforms.uModel, false, this.modelMat);
      gl.uniform1f(dP.uniforms.uOpenAmt, o.openAmt);
      gl.uniform1f(dP.uniforms.uWaveAmt, o.waveAmt);
      gl.uniform1f(dP.uniforms.uSeed, o.seed);
      gl.uniform3fv(dP.uniforms.uPivot, o.hingePivot);
      this._bindMeshAttribs(gpu, dP.attribs, 'aMeta');
      gl.drawElements(gl.TRIANGLES, gpu.count, gl.UNSIGNED_SHORT, 0);
      drawCalls++; triangles += gpu.triCount;
    }

    // 3) 3B Balıklar
    const fP = this.programs.fish;
    gl.useProgram(fP.program);
    gl.uniformMatrix4fv(fP.uniforms.uProj, false, this.projMat);
    gl.uniformMatrix4fv(fP.uniforms.uView, false, this.viewMat);
    gl.uniform1f(fP.uniforms.uTime, t);
    gl.uniform3fv(fP.uniforms.uCamPos, this.camPos);
    gl.uniform3fv(fP.uniforms.uLightDir, lightDir);
    gl.uniform3fv(fP.uniforms.uLightColor, th.lightColor);
    gl.uniform3fv(fP.uniforms.uFogColor, th.fogColor);
    gl.uniform1f(fP.uniforms.uFogDensity, th.fogDensity);
    gl.uniform3fv(fP.uniforms.uCausticColor, th.causticColor);
    gl.uniform1f(fP.uniforms.uCausticStr, this.profile.caustics ? th.causticStr : 0.0);

    for (let i = 0; i < this.world.fish.length; i++) {
      const f = this.world.fish[i];
      const gpu = this._getFishGpu(f.species);
      mat4Transform(this.modelMat, f.x, f.y, f.z, f.yaw, f.pitch, f.roll, f.scale);
      gl.uniformMatrix4fv(fP.uniforms.uModel, false, this.modelMat);
      gl.uniform1f(fP.uniforms.uPhase, f.phase);
      gl.uniform1f(fP.uniforms.uBendAmp, f.spec.upright ? 0.03 : (0.11 + (f.curSpeed / Math.max(0.2, f.speed)) * 0.055));
      gl.uniform1f(fP.uniforms.uTurnCurve, f.turnCurve);
      gl.uniform1f(fP.uniforms.uMouthOpen, f.mouthOpen);
      gl.uniform1f(fP.uniforms.uPecPhase, f.pecPhase);
      gl.uniform1f(fP.uniforms.uPuff, f.puff);
      gl.uniform1f(fP.uniforms.uUpright, f.spec.upright ? 1.0 : 0.0);
      gl.uniform1f(fP.uniforms.uEyeBoost, f.eyeBoost);
      this._bindMeshAttribs(gpu, fP.attribs, 'aAnim');
      gl.drawElements(gl.TRIANGLES, gpu.count, gl.UNSIGNED_SHORT, 0);
      drawCalls++; triangles += gpu.triCount;
    }

    // 4) Parçacıklar (Yemler + Kabarcıklar + Su Halkaları — TEK DRAW CALL)
    let pCount = 0;
    const pArr = this.particleData;
    const maxP = this.maxParticles;

    for (let i = 0; i < this.world.foods.length && pCount < maxP; i++) {
      const fd = this.world.foods[i];
      const off = pCount * 8;
      pArr[off] = fd.x; pArr[off + 1] = fd.y; pArr[off + 2] = fd.z;
      pArr[off + 3] = fd.color[0]; pArr[off + 4] = fd.color[1]; pArr[off + 5] = fd.color[2];
      pArr[off + 6] = fd.size; pArr[off + 7] = 1.0;
      pCount++;
    }
    for (let i = 0; i < this.world.bubbles.length && pCount < maxP; i++) {
      const bb = this.world.bubbles[i];
      const off = pCount * 8;
      pArr[off] = bb.x; pArr[off + 1] = bb.y; pArr[off + 2] = bb.z;
      pArr[off + 3] = th.causticColor[0]; pArr[off + 4] = th.causticColor[1]; pArr[off + 5] = th.causticColor[2];
      pArr[off + 6] = bb.size; pArr[off + 7] = 0.0;
      pCount++;
    }
    for (let i = 0; i < this.world.ripples.length && pCount < maxP; i++) {
      const rp = this.world.ripples[i];
      const off = pCount * 8;
      const prog = rp.age / rp.maxAge;
      pArr[off] = rp.x; pArr[off + 1] = rp.y; pArr[off + 2] = rp.z;
      pArr[off + 3] = 0.90; pArr[off + 4] = 0.98; pArr[off + 5] = 1.0;
      pArr[off + 6] = 0.14 + prog * 0.65; pArr[off + 7] = 2.0;
      pCount++;
    }

    if (pCount > 0) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      const pP = this.programs.particle;
      gl.useProgram(pP.program);
      gl.uniformMatrix4fv(pP.uniforms.uProj, false, this.projMat);
      gl.uniformMatrix4fv(pP.uniforms.uView, false, this.viewMat);
      gl.uniform1f(pP.uniforms.uViewportH, this.canvas.height * 0.95);

      gl.bindBuffer(gl.ARRAY_BUFFER, this.particleBuf);
      gl.bufferData(gl.ARRAY_BUFFER, pArr.subarray(0, pCount * 8), gl.DYNAMIC_DRAW);
      const stride = 8 * 4;
      gl.enableVertexAttribArray(pP.attribs.aPos);
      gl.vertexAttribPointer(pP.attribs.aPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(pP.attribs.aColor);
      gl.vertexAttribPointer(pP.attribs.aColor, 3, gl.FLOAT, false, stride, 12);
      gl.enableVertexAttribArray(pP.attribs.aSize);
      gl.vertexAttribPointer(pP.attribs.aSize, 1, gl.FLOAT, false, stride, 24);
      gl.enableVertexAttribArray(pP.attribs.aType);
      gl.vertexAttribPointer(pP.attribs.aType, 1, gl.FLOAT, false, stride, 28);

      gl.drawArrays(gl.POINTS, 0, pCount);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      drawCalls++;
    }

    this.stats.drawCalls = drawCalls;
    this.stats.triangles = triangles;
  };

  Akvaryum3DMotor.prototype._startLoop = function () {
    const self = this;
    function frame(ts) {
      if (self.destroyed) return;
      self.rafId = requestAnimationFrame(frame);
      if (!self.lastTs) self.lastTs = ts;
      const rawDt = Math.min((ts - self.lastTs) * 0.001, 0.08);
      self.lastTs = ts;

      if (!self.paused) {
        FZ.updateWorld(self.world, rawDt * self.timeScale, { ambientBubbles: self.profile.ambientBubbles });
        self._render();
        if (typeof self.options.onFrame === 'function') {
          self.options.onFrame(self);
        }
      }

      self._fpsFrames++;
      self._fpsAccum += rawDt;
      if (self._fpsAccum >= 0.5) {
        self.stats.fps = Math.round(self._fpsFrames / self._fpsAccum);
        self._fpsFrames = 0;
        self._fpsAccum = 0;
      }
    }
    this.rafId = requestAnimationFrame(frame);
  };

  Akvaryum3DMotor.prototype.destroy = function () {
    this.destroyed = true;
    cancelAnimationFrame(this.rafId);
    this.canvas.removeEventListener('webglcontextlost', this._onContextLost);
    this.canvas.removeEventListener('webglcontextrestored', this._onContextRestored);

    const gl = this.gl;
    Object.keys(this.fishMeshCache).forEach(k => deleteMesh(gl, this.fishMeshCache[k]));
    Object.keys(this.ornamentMeshCache).forEach(k => deleteMesh(gl, this.ornamentMeshCache[k]));
    deleteMesh(gl, this.envMeshes.sand);
    deleteMesh(gl, this.envMeshes.pebbles);
    for (let i = 0; i < this.envMeshes.plants.length; i++) deleteMesh(gl, this.envMeshes.plants[i].gpu);
    gl.deleteBuffer(this.bgBuf);
    gl.deleteBuffer(this.particleBuf);
  };

  global.Akvaryum3DMotor = Akvaryum3DMotor;
})(window);
