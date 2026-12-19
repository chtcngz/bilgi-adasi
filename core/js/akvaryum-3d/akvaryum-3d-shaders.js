// Bilgi Adası · WebGL1 3B Akvaryum Shader Paketi
// Harici kütüphanesiz, WebGL1 uyumlu (LG webOS, iOS Safari, Android Chrome, Masaüstü).
(function (global) {
  'use strict';

  // 1) 3B BALIK SHADER'I
  // Omurga dalgası, C-eğrisi dönüşü, eklemli ağız (doğal aralık + solunum + yem yutma),
  // bağımsız sol/sağ göğüs yüzgeci, tül yüzgeç dalgalanması ve balon balığı 3B şişmesi.
  const FISH_VS = `
    precision highp float;
    attribute vec3 aPos;
    attribute vec3 aNorm;
    attribute vec3 aColor;
    attribute vec4 aAnim; // x: spineBend, y: finFlag, z: jawWeight, w: specialFlag

    uniform mat4 uProj;
    uniform mat4 uView;
    uniform mat4 uModel;
    uniform float uTime;
    uniform float uPhase;
    uniform float uBendAmp;
    uniform float uTurnCurve;
    uniform float uMouthOpen;
    uniform float uPecPhase;
    uniform float uPuff;
    uniform float uUpright;
    uniform float uEyeBoost;

    varying vec3 vNormal;
    varying vec3 vColor;
    varying vec3 vWorldPos;
    varying float vEye;
    varying float vMouthIn;
    varying float vSpec;

    void main() {
      vec3 p = aPos;
      vec3 n = aNorm;

      float spineW = aAnim.x;
      float finFlag = aAnim.y;
      float jawW = aAnim.z;
      float spFlag = aAnim.w;

      // Yavrularda gözlerin oransal hafif büyümesi
      float isEye = step(1.75, spFlag);
      if (isEye > 0.5 && abs(uEyeBoost - 1.0) > 0.005) {
        // Göz yüzeyini normal yönünde hafifçe genişlet (allometrik etki)
        p += n * (uEyeBoost - 1.0) * 0.045;
      }

      // Balon balığı 3B şişme + diken kabarması
      if (uPuff > 0.001) {
        if (spFlag > 0.05 && spFlag < 1.2) {
          float puffMag = spFlag * uPuff;
          vec3 radial = normalize(vec3(p.x * 0.55, p.y, p.z) + vec3(0.0001));
          p += radial * puffMag * 0.34;
        }
        // Dikenler (spFlag ~ 1.25..1.45)
        if (spFlag > 1.2 && spFlag < 1.48) {
          p += n * (0.015 + uPuff * 0.14);
        }
      }

      // Eklemli ağız hareketi (dinlenmede hafif doğal aralık, nefesle ritmik, yem yerken açık)
      if (abs(jawW) > 0.001) {
        if (jawW > 0.0) {
          // Alt çene aşağı ve hafif geri açılır
          float ang = uMouthOpen * 0.52 * jawW;
          float pivotX = 0.64;
          float pivotY = -0.055;
          float dx = p.x - pivotX;
          float dy = p.y - pivotY;
          float cs = cos(-ang);
          float sn = sin(-ang);
          p.x = pivotX + dx * cs - dy * sn;
          p.y = pivotY + dx * sn + dy * cs;
          p.y -= uMouthOpen * 0.025 * jawW;
        } else {
          // Üst dudak çok hafif yukarı esner
          float lift = uMouthOpen * 0.028 * (-jawW);
          p.y += lift;
        }
      }

      // Göğüs yüzgeçleri (sol: -1, sağ: +1) bağımsız kürek çeker
      if (abs(finFlag + 1.0) < 0.2 || abs(finFlag - 1.0) < 0.2) {
        float side = sign(finFlag);
        float flap = sin(uPecPhase + side * 0.85) * 0.42 + uTurnCurve * side * 0.25;
        float distFromRoot = max(0.0, abs(p.z) - 0.12);
        float cs = cos(flap);
        float sn = sin(flap);
        float dz = p.z - side * 0.12;
        float dx = p.x - 0.16;
        p.z = side * 0.12 + dz * cs - dx * sn * 0.55;
        p.x = 0.16 + dz * sn * 0.55 + dx * cs;
        p.y += sin(uPecPhase * 1.15 + side) * distFromRoot * 0.12;
      }

      // Uzun tül yüzgeç dalgalanması (Melek, Beta, Japon)
      if (abs(finFlag - 2.0) < 0.2) {
        float wave = sin(uPhase * 0.85 - p.x * 3.8 + abs(p.y) * 2.2) * 0.065;
        p.z += wave * (0.35 + spineW * 0.65);
      }

      // Denizatı hızlı sırt yüzgeci titreşimi
      if (abs(finFlag - 3.0) < 0.2) {
        float flutter = sin(uTime * 22.0 + p.y * 12.0) * 0.055;
        p.z += flutter;
      }

      // Gövde omurga yüzme dalgası + C-eğrisi dönüş bükülmesi
      if (uUpright < 0.5) {
        float swimWave = sin(uPhase - spineW * 3.35) * uBendAmp * (spineW * spineW * 0.82 + spineW * 0.18);
        float cCurve = uTurnCurve * (spineW * spineW * 0.58 - spineW * 0.12);
        float offsetZ = swimWave + cCurve;
        p.z += offsetZ;

        // Normali dalga eğimine göre hafifçe çevir (daha gerçekçi ışık kırılımı)
        float dOff = (cos(uPhase - spineW * 3.35) * (-3.35) * uBendAmp * spineW + uTurnCurve * spineW) * 0.22;
        n = normalize(vec3(n.x + n.z * dOff, n.y, n.z - n.x * dOff));
      } else {
        // Denizatı dik salınımı
        float sway = sin(uPhase * 0.55 + p.y * 2.4) * 0.035;
        p.z += sway + uTurnCurve * 0.12 * spineW;
      }

      vec4 worldPos = uModel * vec4(p, 1.0);
      vWorldPos = worldPos.xyz;
      vNormal = normalize(mat3(uModel) * n);
      vColor = aColor;
      vEye = isEye;
      vMouthIn = (spFlag > 1.48 && spFlag < 1.72) ? 1.0 : 0.0;
      vSpec = (finFlag > 1.5) ? 0.35 : 0.72;

      gl_Position = uProj * uView * worldPos;
    }
  `;

  const FISH_FS = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    varying vec3 vNormal;
    varying vec3 vColor;
    varying vec3 vWorldPos;
    varying float vEye;
    varying float vMouthIn;
    varying float vSpec;

    uniform float uTime;
    uniform vec3 uCamPos;
    uniform vec3 uLightDir;
    uniform vec3 uLightColor;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform vec3 uCausticColor;
    uniform float uCausticStr;

    float causticPattern(vec2 uv, float t) {
      vec2 p = uv * 2.1;
      float c1 = sin(p.x * 2.3 + t * 1.4 + sin(p.y * 2.1 - t * 1.1));
      float c2 = cos(p.y * 2.7 - t * 1.2 + cos(p.x * 1.9 + t * 0.9));
      float v = pow(max(0.0, 0.5 + 0.5 * c1 * c2), 3.0);
      return v;
    }

    void main() {
      vec3 N = normalize(vNormal);
      vec3 V = normalize(uCamPos - vWorldPos);
      vec3 L = normalize(uLightDir);

      float ndl = max(dot(N, L), 0.0);
      float wrapDiff = max(0.0, (dot(N, L) + 0.38) / 1.38);

      // Su altı yarımküre aydınlatma: üstten güneş/ay, alttan kum yansıması
      float hemi = N.y * 0.5 + 0.5;
      vec3 ambient = mix(uFogColor * 0.58 + vec3(0.08, 0.11, 0.12), uLightColor * 0.52 + vec3(0.18), hemi);

      vec3 H = normalize(L + V);
      float shininess = mix(34.0, 96.0, vEye);
      float spec = pow(max(dot(N, H), 0.0), shininess) * mix(vSpec * 0.52, 1.15, vEye);

      // Su altı Fresnel kenar parlaklığı (balığa canlı, ıslak 3B derinlik katar)
      float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
      vec3 rim = uCausticColor * fresnel * mix(0.28, 0.45, vEye);

      // Sırt bölgesine düşen hareketli su kostikleri
      float upMask = smoothstep(0.05, 0.85, N.y) * (1.0 - vEye) * (1.0 - vMouthIn);
      float caust = causticPattern(vWorldPos.xz * 0.65 + vWorldPos.y * 0.15, uTime) * uCausticStr * upMask;

      vec3 baseCol = vColor;
      if (vMouthIn > 0.5) {
        // Ağız içi karanlık doğal derinlik
        baseCol *= 0.42;
      }

      vec3 col = baseCol * (ambient + uLightColor * wrapDiff * 0.78)
               + uLightColor * spec * (1.0 - vMouthIn)
               + rim * (1.0 - vMouthIn)
               + uCausticColor * caust * 0.36;

      // Derinliğe göre yumuşak su altı sisi (arkadaki balıklar gerçekten derinde görünür)
      float dist = length(uCamPos - vWorldPos);
      float fogFactor = clamp(1.0 - exp(-max(0.0, dist - 5.2) * uFogDensity), 0.0, 0.58);
      col = mix(col, uFogColor, fogFactor);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  // 2) SÜSLER, BİTKİLER, KUM VE ÇAKILLAR SHADER'I
  const DECOR_VS = `
    precision highp float;
    attribute vec3 aPos;
    attribute vec3 aNorm;
    attribute vec3 aColor;
    attribute vec4 aMeta; // x: swayWeight, y: lidHingeWeight, z: limbWalkWeight, w: shininess

    uniform mat4 uProj;
    uniform mat4 uView;
    uniform mat4 uModel;
    uniform float uTime;
    uniform float uOpenAmt;
    uniform float uWaveAmt;
    uniform float uSeed;
    uniform vec3 uPivot;

    varying vec3 vNormal;
    varying vec3 vColor;
    varying vec3 vWorldPos;
    varying float vShininess;
    varying float vAO;

    void main() {
      vec3 p = aPos;
      vec3 n = aNorm;

      // Kapak / istiridye kabuğu menteşe açılması (sandık & istiridye)
      if (aMeta.y > 0.01 && uOpenAmt > 0.001) {
        float ang = -uOpenAmt * 0.92 * aMeta.y;
        vec3 d = p - uPivot;
        float cs = cos(ang);
        float sn = sin(ang);
        p.y = uPivot.y + d.y * cs - d.z * sn;
        p.z = uPivot.z + d.y * sn + d.z * cs;
        n = normalize(vec3(n.x, n.y * cs - n.z * sn, n.y * sn + n.z * cs));
      }

      // Yengeç / salyangoz hareketi ve selamlama
      if (abs(aMeta.z) > 0.01) {
        float sgn = sign(aMeta.z);
        float mag = abs(aMeta.z);
        float wave = sin(uTime * 7.5 + uSeed + sgn * 1.4) * uWaveAmt * mag;
        p.y += max(0.0, wave) * 0.14;
        p.x += wave * 0.05 * sgn;
      }

      // Bitki & şakayık akıntı salınımı
      if (aMeta.x > 0.005) {
        float w = aMeta.x;
        float swX = sin(uTime * 1.45 + uSeed + p.y * 1.3 + p.x * 0.8) * 0.16 * w;
        float swZ = cos(uTime * 1.15 + uSeed * 1.7 + p.y * 1.1) * 0.11 * w;
        p.x += swX;
        p.z += swZ;
      }

      vec4 worldPos = uModel * vec4(p, 1.0);
      vWorldPos = worldPos.xyz;
      vNormal = normalize(mat3(uModel) * n);
      vColor = aColor;
      vShininess = aMeta.w;
      // Zemin temas bölgesinde hafif doğal ortam gölgesi (AO)
      vAO = clamp(0.68 + smoothstep(-0.08, 0.55, aPos.y) * 0.32, 0.65, 1.0);

      gl_Position = uProj * uView * worldPos;
    }
  `;

  const DECOR_FS = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    varying vec3 vNormal;
    varying vec3 vColor;
    varying vec3 vWorldPos;
    varying float vShininess;
    varying float vAO;

    uniform float uTime;
    uniform vec3 uCamPos;
    uniform vec3 uLightDir;
    uniform vec3 uLightColor;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    uniform vec3 uCausticColor;
    uniform float uCausticStr;

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float caustic(vec2 uv, float t) {
      vec2 p = uv * 1.85;
      float a = sin(p.x * 2.1 + t * 1.2 + sin(p.y * 2.4 - t * 0.9));
      float b = cos(p.y * 2.3 - t * 1.0 + cos(p.x * 1.7 + t * 0.8));
      return pow(max(0.0, 0.5 + 0.5 * a * b), 3.2);
    }

    void main() {
      vec3 N = normalize(vNormal);
      vec3 V = normalize(uCamPos - vWorldPos);
      vec3 L = normalize(uLightDir);

      float wrapDiff = max(0.0, (dot(N, L) + 0.34) / 1.34);
      float hemi = N.y * 0.5 + 0.5;
      vec3 ambient = mix(uFogColor * 0.52, uLightColor * 0.44 + vec3(0.14), hemi);

      // Organik taş / kum / ahşap mikro doku varyasyonu (pürüzsüz, piksellenmesiz)
      float g1 = sin(vWorldPos.x * 11.3 + sin(vWorldPos.z * 9.7)) * cos(vWorldPos.z * 13.1 - vWorldPos.y * 7.4);
      float g2 = sin(vWorldPos.x * 27.0 - vWorldPos.z * 23.0) * 0.5;
      float grain = (g1 * 0.65 + g2 * 0.35) * 0.026;
      vec3 baseCol = clamp(vColor + vec3(grain), 0.0, 1.0);

      // Altın, inci, bronz parlaklığı
      vec3 H = normalize(L + V);
      float specPow = mix(14.0, 72.0, vShininess);
      float spec = pow(max(dot(N, H), 0.0), specPow) * (0.08 + vShininess * 0.78);

      // Su altı kostikleri
      float upMask = smoothstep(0.10, 0.90, N.y);
      float caust = caustic(vWorldPos.xz * 0.65, uTime) * uCausticStr * upMask;

      vec3 col = baseCol * vAO * (ambient + uLightColor * wrapDiff * 0.78)
               + uLightColor * spec
               + uCausticColor * caust * 0.42;

      float dist = length(uCamPos - vWorldPos);
      float fogFactor = clamp(1.0 - exp(-max(0.0, dist - 5.4) * uFogDensity), 0.0, 0.62);
      col = mix(col, uFogColor, fogFactor);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  // 3) ARKA PLAN SU DERİNLİĞİ & IŞIK HÜZMELERİ (TEK DRAW CALL)
  const BACKDROP_VS = `
    precision highp float;
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.9999, 1.0);
    }
  `;

  const BACKDROP_FS = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    varying vec2 vUv;
    uniform float uTime;
    uniform vec3 uWaterTop;
    uniform vec3 uWaterMid;
    uniform vec3 uWaterDeep;
    uniform vec3 uLightColor;
    uniform float uGodRays;

    void main() {
      float y = vUv.y;
      vec3 col = mix(uWaterDeep, uWaterMid, smoothstep(0.0, 0.58, y));
      col = mix(col, uWaterTop, smoothstep(0.55, 1.0, y));

      // Uzak su altı kaya siluetleri (derinlik katmanı)
      float ridge1 = 0.24 + 0.07 * sin(vUv.x * 5.2 + 0.8) + 0.04 * sin(vUv.x * 11.4);
      float ridge2 = 0.17 + 0.05 * cos(vUv.x * 7.8 + 2.1) + 0.03 * sin(vUv.x * 16.0);
      float sil1 = 1.0 - smoothstep(ridge1 - 0.015, ridge1 + 0.02, y);
      float sil2 = 1.0 - smoothstep(ridge2 - 0.015, ridge2 + 0.02, y);
      col = mix(col, uWaterDeep * 0.78, sil1 * 0.42);
      col = mix(col, uWaterDeep * 0.62, sil2 * 0.50);

      // Yukarıdan süzülen hacimsel güneş/ay ışık hüzmeleri (god rays)
      if (uGodRays > 0.5) {
        float slant = vUv.x + (1.0 - y) * 0.26;
        float r1 = pow(max(0.0, sin(slant * 11.0 + uTime * 0.35)), 6.0);
        float r2 = pow(max(0.0, sin(slant * 17.5 - uTime * 0.24 + 1.4)), 8.0);
        float r3 = pow(max(0.0, sin(slant * 7.2 + uTime * 0.18 + 3.1)), 5.0);
        float rays = (r1 * 0.45 + r2 * 0.35 + r3 * 0.30) * smoothstep(0.18, 0.98, y);
        col += uLightColor * rays * 0.19;
      }

      // Üst su yüzeyi ışıltı şeridi
      float surfWave = 0.965 + 0.008 * sin(vUv.x * 18.0 + uTime * 2.1) + 0.005 * cos(vUv.x * 29.0 - uTime * 1.6);
      float surfaceGlow = smoothstep(surfWave - 0.04, surfWave + 0.02, y);
      col += uLightColor * surfaceGlow * 0.24;

      // Hafif kenar cam vinyeti
      vec2 c = vUv - 0.5;
      float vig = 1.0 - dot(c, c) * 0.32;
      col *= vig;

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  // 4) KABARCIKLAR, YEMLER VE SU HALKALARI SHADER'I (TEK BATCHED DRAW CALL)
  const PARTICLE_VS = `
    precision highp float;
    attribute vec3 aPos;
    attribute vec3 aColor;
    attribute float aSize;
    attribute float aType; // 0: kabarcık, 1: yem pulu/peleti, 2: su halkası

    uniform mat4 uProj;
    uniform mat4 uView;
    uniform float uViewportH;

    varying vec3 vColor;
    varying float vType;

    void main() {
      vec4 viewPos = uView * vec4(aPos, 1.0);
      gl_Position = uProj * viewPos;
      float dist = max(1.0, -viewPos.z);
      gl_PointSize = clamp((aSize * uViewportH) / dist, 2.0, 96.0);
      vColor = aColor;
      vType = aType;
    }
  `;

  const PARTICLE_FS = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    varying vec3 vColor;
    varying float vType;

    void main() {
      vec2 uv = gl_PointCoord * 2.0 - 1.0;
      float r = length(uv);
      if (r > 1.0) discard;

      if (vType < 0.5) {
        // Şeffaf cam gibi hava kabarcığı
        float rim = smoothstep(0.55, 0.95, r);
        float spec = exp(-dot(uv + vec2(0.32, 0.34), uv + vec2(0.32, 0.34)) * 12.0);
        float alpha = clamp(0.14 + rim * 0.48 + spec * 0.75, 0.0, 0.92) * (1.0 - smoothstep(0.88, 1.0, r));
        vec3 col = mix(vColor, vec3(1.0), spec * 0.9 + rim * 0.35);
        gl_FragColor = vec4(col, alpha);
      } else if (vType < 1.5) {
        // 3B dokulu organik yem tanesi/pulu
        float shade = 0.65 + 0.45 * max(0.0, -uv.y * 0.7 - uv.x * 0.5 + 0.5);
        float edge = 1.0 - smoothstep(0.74, 1.0, r);
        gl_FragColor = vec4(vColor * shade, edge);
      } else {
        // Su üstü dokunma halkası
        float ring = exp(-pow((r - 0.78) * 7.5, 2.0));
        gl_FragColor = vec4(vColor, ring * 0.55);
      }
    }
  `;

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error('Shader derleme hatası: ' + log);
    }
    return sh;
  }

  function createProgram(gl, vsSrc, fsSrc, attribNames, uniformNames) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(prog);
      gl.deleteProgram(prog);
      throw new Error('Shader link hatası: ' + log);
    }
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    const attribs = {};
    for (let i = 0; i < attribNames.length; i++) {
      attribs[attribNames[i]] = gl.getAttribLocation(prog, attribNames[i]);
    }
    const uniforms = {};
    for (let i = 0; i < uniformNames.length; i++) {
      uniforms[uniformNames[i]] = gl.getUniformLocation(prog, uniformNames[i]);
    }
    return { program: prog, attribs: attribs, uniforms: uniforms };
  }

  function initPrograms(gl) {
    return {
      fish: createProgram(
        gl, FISH_VS, FISH_FS,
        ['aPos', 'aNorm', 'aColor', 'aAnim'],
        ['uProj', 'uView', 'uModel', 'uTime', 'uPhase', 'uBendAmp', 'uTurnCurve',
         'uMouthOpen', 'uPecPhase', 'uPuff', 'uUpright', 'uEyeBoost',
         'uCamPos', 'uLightDir', 'uLightColor', 'uFogColor', 'uFogDensity',
         'uCausticColor', 'uCausticStr']
      ),
      decor: createProgram(
        gl, DECOR_VS, DECOR_FS,
        ['aPos', 'aNorm', 'aColor', 'aMeta'],
        ['uProj', 'uView', 'uModel', 'uTime', 'uOpenAmt', 'uWaveAmt', 'uSeed', 'uPivot',
         'uCamPos', 'uLightDir', 'uLightColor', 'uFogColor', 'uFogDensity',
         'uCausticColor', 'uCausticStr']
      ),
      backdrop: createProgram(
        gl, BACKDROP_VS, BACKDROP_FS,
        ['aPos'],
        ['uTime', 'uWaterTop', 'uWaterMid', 'uWaterDeep', 'uLightColor', 'uGodRays']
      ),
      particle: createProgram(
        gl, PARTICLE_VS, PARTICLE_FS,
        ['aPos', 'aColor', 'aSize', 'aType'],
        ['uProj', 'uView', 'uViewportH']
      )
    };
  }

  global.Akvaryum3DShaders = {
    initPrograms: initPrograms
  };
})(window);
