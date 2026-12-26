// Bilgi Adası · 3B Akvaryum Konfigürasyonu
// Mevcut core/js/akvaryum-veri.js ile %100 ID uyumludur (kayıtlı localStorage verileri bozulmaz).
(function (global) {
  'use strict';

  const GROW_DAYS = 10; // 10 farklı günde yem yiyerek 10 kez büyür (0 -> 10)
  const BALIK_LIMIT = 12;
  const SUS_LIMIT = 6;

  // Bilgi Adası (0.339.0, set by the owner): a baby is small, a grown fish clearly bigger, and a grown fish is sized
  // to the tank. Day 0: 0.15 -> day 10: 0.50, so a grown fish is about 9-12 % of the tank's width (the neon and
  // the seahorse less) and a baby about a third of it. (It was 0.28 -> 0.88: grown fish took 15-22 % of the
  // width and looked too big; babies were only three times smaller.)
  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function growthScale(daysFed) {
    const stage = clamp(Number.isFinite(daysFed) ? daysFed : GROW_DAYS, 0, GROW_DAYS);
    const t = stage / GROW_DAYS;
    return 0.15 + 0.35 * Math.pow(t, 0.85);
  }

  // Yavrularda gözler oransal olarak biraz daha büyük ve sevimlidir (allometrik büyüme)
  function eyeScale(daysFed) {
    const stage = clamp(Number.isFinite(daysFed) ? daysFed : GROW_DAYS, 0, GROW_DAYS);
    const t = stage / GROW_DAYS;
    return 1.26 - 0.26 * t;
  }

  // Yavrularda kuyruk çırpışı biraz daha seri, yetişkinlerde daha ağırbaşlıdır
  function beatScale(daysFed) {
    const stage = clamp(Number.isFinite(daysFed) ? daysFed : GROW_DAYS, 0, GROW_DAYS);
    const t = stage / GROW_DAYS;
    return 1.24 - 0.24 * t;
  }

  // 13 Balık Türü (core/js/akvaryum-veri.js ID'leri birebir korunmuştur)
  const BALIKLAR = [
    {
      id: 'palyaco', ad: 'Palyaço balığı',
      size: 1.00, speed: 0.64, zone: [0.32, 0.78], beat: 3.3,
      school: false, upright: false, puffable: false,
      mouthBase: 0.17, mouthAmp: 0.11,
      desc: 'Üç beyaz bantlı, siyah çerçeveli canlı turuncu mercan balığı.'
    },
    {
      id: 'cerrah', ad: 'Mavi cerrah balığı',
      size: 1.16, speed: 0.76, zone: [0.16, 0.64], beat: 3.1,
      school: false, upright: false, puffable: false,
      mouthBase: 0.16, mouthAmp: 0.10,
      desc: 'Elektrik mavisi gövde, siyah palet deseni ve parlak sarı kuyruk.'
    },
    {
      id: 'sari', ad: 'Sarı cerrah balığı',
      size: 1.06, speed: 0.68, zone: [0.20, 0.68], beat: 2.9,
      school: false, upright: false, puffable: false,
      mouthBase: 0.16, mouthAmp: 0.10,
      desc: 'Parlak limon sarısı yüksek gövdeli, zarif ince burunlu resif balığı.'
    },
    {
      id: 'melek', ad: 'Melek balığı',
      size: 1.08, speed: 0.50, zone: [0.15, 0.58], beat: 2.2,
      school: false, upright: false, puffable: false,
      mouthBase: 0.16, mouthAmp: 0.09,
      desc: 'Gümüş gövdeli, siyah dikey şeritli, uzun peçe yüzgeçli zarif balık.'
    },
    {
      id: 'neon', ad: 'Neon tetra',
      size: 0.62, speed: 0.84, zone: [0.28, 0.74], beat: 4.5,
      school: true, upright: false, puffable: false,
      mouthBase: 0.16, mouthAmp: 0.10,
      desc: 'Işıldayan neon mavi ve yakut kırmızı şeritli sürü balığı.'
    },
    {
      id: 'japon', ad: 'Japon balığı',
      size: 1.12, speed: 0.54, zone: [0.28, 0.78], beat: 2.5,
      school: false, upright: false, puffable: false,
      mouthBase: 0.19, mouthAmp: 0.12,
      desc: 'Dolgun altın-turuncu gövde ve akıcı tül kuyruklu klasik akvaryum balığı.'
    },
    {
      id: 'beta', ad: 'Beta balığı',
      size: 1.06, speed: 0.44, zone: [0.10, 0.46], beat: 2.0,
      school: false, upright: false, puffable: false,
      mouthBase: 0.17, mouthAmp: 0.10,
      desc: 'Kraliyet kırmızısı-mor yanardöner gövde ve uzun dalgalı yarımay yüzgeçler.'
    },
    {
      id: 'disk', ad: 'Disk balığı',
      size: 1.12, speed: 0.48, zone: [0.20, 0.64], beat: 2.3,
      school: false, upright: false, puffable: false,
      mouthBase: 0.16, mouthAmp: 0.09,
      desc: 'Yüksek yuvarlak disk gövdeli, turkuaz dalgalı çizgili sakin balık.'
    },
    {
      id: 'balon', ad: 'Balon balığı',
      size: 0.96, speed: 0.52, zone: [0.42, 0.82], beat: 3.8,
      school: false, upright: false, puffable: true,
      mouthBase: 0.18, mouthAmp: 0.12,
      desc: 'Benekli tombul gövde; dokununca 3B olarak şişer ve dikenlerini kabartır.'
    },
    {
      id: 'kelebek', ad: 'Kelebek balığı',
      size: 1.02, speed: 0.64, zone: [0.18, 0.68], beat: 3.0,
      school: false, upright: false, puffable: false,
      mouthBase: 0.15, mouthAmp: 0.09,
      desc: 'Sarı-fildişi desenli, siyah göz bantlı ve zarif sivri burunlu resif balığı.'
    },
    {
      id: 'lepistes', ad: 'Lepistes',
      size: 0.68, speed: 0.78, zone: [0.12, 0.56], beat: 4.1,
      school: true, upright: false, puffable: false,
      mouthBase: 0.16, mouthAmp: 0.10,
      desc: 'Gümüş ön gövdeli, rengarenk benekli yelpaze kuyruklu sürü balığı.'
    },
    {
      id: 'grama', ad: 'Kraliyet graması',
      size: 0.86, speed: 0.70, zone: [0.38, 0.82], beat: 3.5,
      school: false, upright: false, puffable: false,
      mouthBase: 0.17, mouthAmp: 0.10,
      desc: 'Parlak kraliyet moru ön gövde ve altın sarısı arka gövdeli resif balığı.'
    },
    {
      id: 'denizati', ad: 'Denizatı',
      size: 0.76, speed: 0.30, zone: [0.32, 0.78], beat: 6.5,
      school: false, upright: true, puffable: false,
      mouthBase: 0.15, mouthAmp: 0.06,
      desc: 'Dik yüzen, taçlı, kıvrık kuyruklu ve sırt yüzgeci hızla titreşen denizatı.'
    }
  ];

  // 15 Akvaryum Süsü (core/js/akvaryum-veri.js ID'leri birebir korunmuştur)
  const SUSLER = [
    // Büyük arka sıra süsleri (7 adet)
    { id: 'gemi',      ad: 'Batık gemi',         big: true,  scale: 1.05, bubble: [0.22, 0.72, 0.05], interactive: 'bubble' },
    { id: 'kale',      ad: 'Su altı kalesi',     big: true,  scale: 1.02, bubble: null,               interactive: 'shimmer' },
    { id: 'sandik',    ad: 'Hazine sandığı',     big: true,  scale: 0.94, bubble: [0.00, 0.55, 0.05], interactive: 'open' },
    { id: 'dalgic',    ad: 'Dalgıç kaskı',       big: true,  scale: 0.92, bubble: [0.16, 0.98, 0.00], interactive: 'bubble' },
    { id: 'amfora',    ad: 'Antik testiler',     big: true,  scale: 0.96, bubble: null,               interactive: 'bubble' },
    { id: 'mercan',    ad: 'Mercan kayalığı',    big: true,  scale: 1.08, bubble: null,               interactive: 'shimmer' },
    { id: 'kemer',     ad: 'Kaya kemeri',        big: true,  scale: 1.12, bubble: null,               interactive: 'arch' },
    // Küçük ön sıra süsleri (8 adet)
    { id: 'yildiz',    ad: 'Deniz yıldızı',      big: false, scale: 0.78, bubble: null,               interactive: 'wiggle' },
    { id: 'istiridye', ad: 'İncili istiridye',   big: false, scale: 0.84, bubble: [0.00, 0.36, 0.05], interactive: 'open' },
    { id: 'sakayik',   ad: 'Deniz şakayığı',     big: false, scale: 0.88, bubble: null,               interactive: 'sway' },
    { id: 'yengec',    ad: 'Yengeç',             big: false, scale: 0.78, crawl: true,  bubble: null, interactive: 'wave' },
    { id: 'salyangoz', ad: 'Salyangoz',          big: false, scale: 0.72, crawl: true,  bubble: null, interactive: 'wave' },
    { id: 'kestane',   ad: 'Deniz kestanesi',    big: false, scale: 0.72, bubble: null,               interactive: 'wiggle' },
    { id: 'sarmal',    ad: 'Sarmal deniz kabuğu',big: false, scale: 0.78, bubble: null,               interactive: 'shimmer' },
    { id: 'kabarcik',  ad: 'Hava taşı',          big: false, scale: 0.74, bubble: [0.00, 0.24, 0.00], strongBubble: true, interactive: 'bubble' }
  ];

  // core/js/akvaryum.js içindeki 6 sabit süs yuvası (x oranı 0..1 -> 3B dünya X ve Z konumu)
  const SLOTS = [
    { xNorm: 0.24, z: -1.18, big: true,  rotY:  0.16 },
    { xNorm: 0.56, z:  0.86, big: false, rotY: -0.10 },
    { xNorm: 0.76, z: -1.12, big: true,  rotY: -0.18 },
    { xNorm: 0.14, z:  0.76, big: false, rotY:  0.22 },
    { xNorm: 0.40, z:  0.96, big: false, rotY:  0.08 },
    { xNorm: 0.88, z:  0.74, big: false, rotY: -0.24 }
  ];

  // 4 Akvaryum Teması (core/js/akvaryum-sanat.js renk paletlerine sadık, 3B hacimli ışıklandırma)
  const TEMALAR = {
    mercan: {
      id: 'mercan', ad: 'Mercan Koyu',
      waterTop:    [0.52, 0.90, 0.96],
      waterMid:    [0.16, 0.66, 0.84],
      waterDeep:   [0.05, 0.34, 0.56],
      fogColor:    [0.10, 0.49, 0.69],
      fogDensity:  0.085,
      lightColor:  [1.00, 0.97, 0.85],
      causticColor:[0.72, 0.98, 1.00],
      causticStr:  0.42,
      sandLight:   [0.95, 0.89, 0.74],
      sandMid:     [0.88, 0.78, 0.57],
      sandDark:    [0.74, 0.62, 0.40],
      pebbles:     [[0.96,0.92,0.82],[0.91,0.83,0.66],[0.84,0.72,0.54],[0.98,0.95,0.88],[0.80,0.69,0.55],[0.94,0.78,0.69]],
      plants: [
        { type: 'val',   x: -0.44, z: -1.95, light: [0.37,0.75,0.54], deep: [0.18,0.54,0.37], scale: 1.10 },
        { type: 'koral', x: -0.22, z: -1.85, light: [1.00,0.56,0.72], deep: [0.85,0.31,0.49], scale: 0.95 },
        { type: 'kilic', x:  0.02, z: -2.05, light: [0.48,0.81,0.45], deep: [0.23,0.56,0.27], scale: 1.05 },
        { type: 'koral', x:  0.26, z: -1.88, light: [1.00,0.70,0.42], deep: [0.89,0.46,0.23], scale: 0.96 },
        { type: 'val',   x:  0.45, z: -1.92, light: [0.31,0.68,0.54], deep: [0.15,0.47,0.35], scale: 1.12 }
      ]
    },
    vadi: {
      id: 'vadi', ad: 'Yeşil Vadi',
      waterTop:    [0.76, 0.93, 0.78],
      waterMid:    [0.36, 0.74, 0.61],
      waterDeep:   [0.08, 0.34, 0.30],
      fogColor:    [0.18, 0.52, 0.46],
      fogDensity:  0.092,
      lightColor:  [0.96, 1.00, 0.84],
      causticColor:[0.82, 1.00, 0.85],
      causticStr:  0.38,
      sandLight:   [0.56, 0.48, 0.36],
      sandMid:     [0.44, 0.36, 0.27],
      sandDark:    [0.30, 0.24, 0.18],
      pebbles:     [[0.60,0.52,0.41],[0.48,0.39,0.28],[0.36,0.29,0.21],[0.72,0.63,0.49],[0.42,0.35,0.29],[0.66,0.56,0.44]],
      plants: [
        { type: 'val',     x: -0.45, z: -1.95, light: [0.44,0.81,0.35], deep: [0.18,0.54,0.23], scale: 1.15 },
        { type: 'kabomba', x: -0.21, z: -1.88, light: [0.56,0.88,0.44], deep: [0.24,0.60,0.24], scale: 1.05 },
        { type: 'kilic',   x:  0.00, z: -2.02, light: [0.37,0.75,0.31], deep: [0.16,0.48,0.18], scale: 1.10 },
        { type: 'kabomba', x:  0.24, z: -1.86, light: [0.91,0.38,0.29], deep: [0.66,0.19,0.12], scale: 1.02 },
        { type: 'val',     x:  0.44, z: -1.94, light: [0.53,0.85,0.38], deep: [0.25,0.60,0.21], scale: 1.14 }
      ]
    },
    gece: {
      id: 'gece', ad: 'Gece Mavisi',
      waterTop:    [0.34, 0.56, 0.84],
      waterMid:    [0.16, 0.36, 0.68],
      waterDeep:   [0.04, 0.11, 0.28],
      fogColor:    [0.08, 0.20, 0.44],
      fogDensity:  0.095,
      lightColor:  [0.84, 0.90, 1.00],
      causticColor:[0.62, 0.82, 1.00],
      causticStr:  0.28,
      sandLight:   [0.76, 0.80, 0.85],
      sandMid:     [0.58, 0.63, 0.70],
      sandDark:    [0.40, 0.45, 0.52],
      pebbles:     [[0.85,0.87,0.90],[0.67,0.71,0.76],[0.50,0.54,0.60],[0.92,0.94,0.96],[0.38,0.42,0.48],[0.72,0.77,0.83]],
      plants: [
        { type: 'val',   x: -0.44, z: -1.96, light: [0.25,0.63,0.48], deep: [0.12,0.42,0.32], scale: 1.08 },
        { type: 'koral', x: -0.22, z: -1.86, light: [0.72,0.55,1.00], deep: [0.48,0.29,0.85], scale: 0.98 },
        { type: 'kilic', x:  0.01, z: -2.02, light: [0.31,0.68,0.48], deep: [0.16,0.42,0.31], scale: 1.04 },
        { type: 'koral', x:  0.25, z: -1.86, light: [0.44,0.88,1.00], deep: [0.16,0.60,0.78], scale: 0.98 },
        { type: 'val',   x:  0.45, z: -1.94, light: [0.18,0.56,0.44], deep: [0.10,0.35,0.27], scale: 1.10 }
      ]
    },
    gunbatimi: {
      id: 'gunbatimi', ad: 'Gün Batımı Lagünü',
      waterTop:    [1.00, 0.82, 0.60],
      waterMid:    [0.86, 0.62, 0.44],
      waterDeep:   [0.08, 0.36, 0.46],
      fogColor:    [0.34, 0.46, 0.48],
      fogDensity:  0.088,
      lightColor:  [1.00, 0.87, 0.68],
      causticColor:[1.00, 0.88, 0.66],
      causticStr:  0.40,
      sandLight:   [0.97, 0.86, 0.68],
      sandMid:     [0.90, 0.72, 0.50],
      sandDark:    [0.75, 0.55, 0.35],
      pebbles:     [[0.98,0.90,0.77],[0.93,0.75,0.54],[0.85,0.60,0.38],[1.00,0.94,0.85],[0.78,0.53,0.35],[0.96,0.81,0.63]],
      plants: [
        { type: 'val',   x: -0.44, z: -1.94, light: [0.50,0.81,0.42], deep: [0.23,0.54,0.24], scale: 1.10 },
        { type: 'koral', x: -0.22, z: -1.86, light: [1.00,0.48,0.42], deep: [0.82,0.25,0.23], scale: 0.96 },
        { type: 'kilic', x:  0.00, z: -2.02, light: [0.56,0.83,0.42], deep: [0.29,0.60,0.23], scale: 1.05 },
        { type: 'koral', x:  0.25, z: -1.88, light: [1.00,0.82,0.42], deep: [0.85,0.56,0.16], scale: 0.96 },
        { type: 'val',   x:  0.45, z: -1.94, light: [0.42,0.75,0.38], deep: [0.18,0.50,0.23], scale: 1.10 }
      ]
    }
  };

  const TEMA_LISTESI = ['mercan', 'vadi', 'gece', 'gunbatimi'];

  // Cihaz bazlı performans profilleri (webOS TV, Mobil ve Masaüstü için 60 FPS hedefi)
  const PERFORMANS_PROFILLERI = {
    high: {
      id: 'high',
      maxDpr: 2.0,
      antialias: true,
      pebbleCount: 54,
      ambientBubbles: 42,
      caustics: true,
      godRays: true,
      meshDetail: 1.0
    },
    medium: {
      id: 'medium',
      maxDpr: 1.5,
      antialias: true,
      pebbleCount: 36,
      ambientBubbles: 28,
      caustics: true,
      godRays: true,
      meshDetail: 0.85
    },
    webos: {
      id: 'webos',
      maxDpr: 1.25,
      antialias: false, // webOS GPU'da MSAA maliyeti düşürülür, akıcı 60 FPS korunur
      pebbleCount: 28,
      ambientBubbles: 22,
      caustics: true,
      godRays: true,
      meshDetail: 0.8
    }
  };

  function detectProfile() {
    const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
    if (/Web0S|webOS|SmartTV|LG Browser|NetCast/i.test(ua)) return PERFORMANS_PROFILLERI.webos;
    if (/Mobi|Android|iPhone|iPad|iPod/i.test(ua)) return PERFORMANS_PROFILLERI.medium;
    return PERFORMANS_PROFILLERI.high;
  }

  function getFishSpec(id) {
    for (let i = 0; i < BALIKLAR.length; i++) if (BALIKLAR[i].id === id) return BALIKLAR[i];
    return BALIKLAR[0];
  }

  function getOrnamentSpec(id) {
    for (let i = 0; i < SUSLER.length; i++) if (SUSLER[i].id === id) return SUSLER[i];
    return SUSLER[0];
  }

  function getTheme(idOrIndex) {
    if (typeof idOrIndex === 'number') {
      const id = TEMA_LISTESI[((idOrIndex % TEMA_LISTESI.length) + TEMA_LISTESI.length) % TEMA_LISTESI.length];
      return TEMALAR[id];
    }
    return TEMALAR[idOrIndex] || TEMALAR.mercan;
  }

  global.Akvaryum3DConfig = {
    GROW_DAYS: GROW_DAYS,
    BALIK_LIMIT: BALIK_LIMIT,
    SUS_LIMIT: SUS_LIMIT,
    BALIKLAR: BALIKLAR,
    SUSLER: SUSLER,
    SLOTS: SLOTS,
    TEMALAR: TEMALAR,
    TEMA_LISTESI: TEMA_LISTESI,
    PERFORMANS_PROFILLERI: PERFORMANS_PROFILLERI,
    clamp: clamp,
    growthScale: growthScale,
    eyeScale: eyeScale,
    beatScale: beatScale,
    detectProfile: detectProfile,
    getFishSpec: getFishSpec,
    getOrnamentSpec: getOrnamentSpec,
    getTheme: getTheme
  };
})(window);
