/*!
 * Bilgi Adasi · Genel Kultur Koyu — Moduler Dikey Diorama Harita Motoru (v2.1.0 — Tek Parca Genis Kumsalli Adalar, Deniz Atlama Taslari, Koy Evleri, Patika Taslari)
 * 8-Kare Kanat Cirpan Ucan Bilge + Mobil (iOS/Android) + LG webOS (StanbyME 2) 60 FPS
 * Global API: window.GenelKulturHarita
 */
(function (global) {
  'use strict';

  var DEFAULT_PATHS = {
    ortak: 'assets/ortak',
    adalar: 'assets/adalar',
    zeminler: 'assets/zeminler',
    svg: 'assets/svg'
  };

  var IMZA_DEFAULTS = {
    'analog-saat':      { tur: 'saat-ibresi',     xPct: 49.5, yPct: 33.8 },
    'dijital-saat':     { tur: 'dijital-nabiz',   xPct: 65.5, yPct: 28.5 },
    'yonler-ve-harita': { tur: 'fener-isigi',     xPct: 35.5, yPct: 21.0 },
    'paralar-ve-olcme': { tur: 'terazi-parilti',  xPct: 55.0, yPct: 41.0 },
    'takvim':           { tur: 'rasathane-duman', xPct: 63.0, yPct: 58.0 },
    'mevsimler':        { tur: 'cinar-yaprak',    xPct: 58.0, yPct: 34.0 },
    'romen-rakamlari':  { tur: 'kandil-titresim', xPct: 62.0, yPct: 45.0 }
  };

  function esc(text) {
    return String(text == null ? '' : text).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  }

  function isWebOsOrLowPower() {
    var ua = (navigator.userAgent || '').toLowerCase();
    var isWebOs = /web0s|webos|lg browser|netcast|smarttv|tizen/.test(ua);
    var lowCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;
    return isWebOs || lowCores;
  }

  function joinPath(base, file) {
    return String(base || '').replace(/\/+$/, '') + '/' + String(file || '').replace(/^\/+/, '');
  }

  function buildSmoothPath(points) {
    if (!points || points.length < 2) return '';
    var d = 'M ' + points[0].x.toFixed(1) + ' ' + points[0].y.toFixed(1);
    for (var i = 0; i < points.length - 1; i++) {
      var p0 = points[i - 1] || points[i];
      var p1 = points[i];
      var p2 = points[i + 1];
      var p3 = points[i + 2] || p2;
      var c1x = p1.x + (p2.x - p0.x) / 5.5;
      var c1y = p1.y + (p2.y - p0.y) / 5.5;
      var c2x = p2.x - (p3.x - p1.x) / 5.5;
      var c2y = p2.y - (p3.y - p1.y) / 5.5;
      d += ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' +
           c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' +
           p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
    }
    return d;
  }


  // Deterministik pseudo-random (yeniden cizimde tas acilari titremesin)
  function seededRand(seed) {
    var x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function buildSegmentCurves(points) {
    var segs = [];
    for (var i = 0; i < points.length - 1; i++) {
      var p0 = points[i - 1] || points[i];
      var p1 = points[i];
      var p2 = points[i + 1];
      var p3 = points[i + 2] || p2;
      segs.push({
        p1: p1,
        c1: { x: p1.x + (p2.x - p0.x) / 5.5, y: p1.y + (p2.y - p0.y) / 5.5 },
        c2: { x: p2.x - (p3.x - p1.x) / 5.5, y: p2.y - (p3.y - p1.y) / 5.5 },
        p2: p2
      });
    }
    return segs;
  }

  function evalCubic(seg, t) {
    var mt = 1 - t;
    var mt2 = mt * mt;
    var t2 = t * t;
    var x = mt2 * mt * seg.p1.x + 3 * mt2 * t * seg.c1.x + 3 * mt * t2 * seg.c2.x + t2 * t * seg.p2.x;
    var y = mt2 * mt * seg.p1.y + 3 * mt2 * t * seg.c1.y + 3 * mt * t2 * seg.c2.y + t2 * t * seg.p2.y;
    var dx = 3 * mt2 * (seg.c1.x - seg.p1.x) + 6 * mt * t * (seg.c2.x - seg.c1.x) + 3 * t2 * (seg.p2.x - seg.c2.x);
    var dy = 3 * mt2 * (seg.c1.y - seg.p1.y) + 6 * mt * t * (seg.c2.y - seg.c1.y) + 3 * t2 * (seg.p2.y - seg.c2.y);
    return { x: x, y: y, angle: Math.atan2(dy, dx) * (180 / Math.PI) };
  }

  function sampleSegmentLength(seg, steps) {
    var len = 0;
    var prev = evalCubic(seg, 0);
    for (var s = 1; s <= steps; s++) {
      var cur = evalCubic(seg, s / steps);
      len += Math.hypot(cur.x - prev.x, cur.y - prev.y);
      prev = cur;
    }
    return len;
  }

  // Koy modu: Sig turkuaz su izi + kopuklu deniz atlama taslari (acik: deniz-tas-aktif, kilitli: deniz-tas-kilitli)
  // Ada modu: Dogal patika taslari (acik/tamam: patika-tas-aktif, kilitli: patika-tas-kilitli)
  function renderNaturalRoute(root) {
    if (!root || !root._gkhState) return;
    var st = root._gkhState;
    if (st.layout === 'wide') return;
    var layer = root.querySelector('.gkh-natural-route');
    var canvas = root.querySelector('.gkh-canvas');
    if (!layer || !canvas || st.points.length < 2) return;

    var cw = canvas.clientWidth || 390;
    var ptsPx = st.points.map(function (pt) {
      return { x: (pt.xPct / 100) * cw, y: pt.y };
    });
    var segs = buildSegmentCurves(ptsPx);
    var html = '';

    if (st.mode === 'koy') {
      var seaActiveSrc = joinPath(st.paths.ortak, 'deniz-tas-aktif.webp');
      var seaLockedSrc = joinPath(st.paths.ortak, 'deniz-tas-kilitli.webp');
      // only the stones show the way: no trail drawn under them; the way to a locked island lies under water

      segs.forEach(function (seg, i) {
        var nextItem = st.items[i + 1];
        var isLit = nextItem && nextItem.durum !== 'locked';
        var segLen = sampleSegmentLength(seg, 24);
        // Adalarin kumsaliyla bulusmasi icin uclardan pay birak
        var tStart = 0.24;
        var tEnd = 0.76;
        var usableLen = segLen * (tEnd - tStart);
        var count = Math.max(4, Math.min(7, Math.round(usableLen / 40)));

        for (var k = 0; k <= count; k++) {
          var t = tStart + (tEnd - tStart) * (k / count);
          var sp = evalCubic(seg, t);
          var r1 = seededRand(i * 41 + k * 11 + 3);
          var r2 = seededRand(i * 41 + k * 11 + 7);
          var r3 = seededRand(i * 41 + k * 11 + 13);
          // Dogal organik kayma (+/- 5px) ve hafif aci (+/- 12 deg)
          var ox = (r1 - 0.5) * 10;
          var oy = (r2 - 0.5) * 6;
          var rot = (r3 - 0.5) * 24;
          var sc = 0.88 + r1 * 0.24;
          html += '<img class="gkh-sea-stone ' + (isLit ? 'is-lit' : 'is-dim') + '" ' +
            'src="' + esc(isLit ? seaActiveSrc : seaLockedSrc) + '" alt="" decoding="async" ' +
            'style="transform:translate3d(' + (sp.x + ox).toFixed(1) + 'px,' + (sp.y + oy).toFixed(1) + 'px,0) translate(-50%,-50%) rotate(' + rot.toFixed(1) + 'deg) scale(' + sc.toFixed(2) + ')">';
        }
      });
      layer.innerHTML = html;
    } else {
      // Ada modu: Boyali cok-biyomlu patika ve ahsap iskele kendi dogal yolunu cizer; capraz tas katmani bos birakilir
      layer.innerHTML = '';
    }
  }

  function renderSignatureFx(spec, svgBase) {
    if (!spec || !spec.tur) return '';
    var style = '--sig-x:' + spec.xPct + '%;--sig-y:' + spec.yPct + '%;';
    switch (spec.tur) {
      case 'saat-ibresi':
        return '<span class="gkh-sig gkh-sig-clock" style="' + style + '" aria-hidden="true">' +
          '<i class="hand-hr"></i><i class="hand-min"></i></span>';
      case 'dijital-nabiz':
        return '<span class="gkh-sig gkh-sig-digital" style="' + style + '" aria-hidden="true"></span>';
      case 'fener-isigi':
        return '<span class="gkh-sig gkh-sig-beam" style="' + style + '" aria-hidden="true">' +
          '<svg viewBox="0 0 120 60"><defs><linearGradient id="gkhBeamG" x1="0" y1="0.5" x2="1" y2="0.5">' +
          '<stop offset="0%" stop-color="#fff4b8" stop-opacity="0.78"/><stop offset="100%" stop-color="#fff4b8" stop-opacity="0"/>' +
          '</linearGradient></defs><polygon points="0,28 118,6 118,54" fill="url(#gkhBeamG)"/></svg></span>';
      case 'terazi-parilti':
        return '<img class="gkh-sig gkh-sig-scale" style="' + style + '" src="' + esc(joinPath(svgBase, 'parilti-yildiz.svg')) + '" alt="" aria-hidden="true">';
      case 'rasathane-duman':
        return '<span class="gkh-sig gkh-sig-smoke" style="' + style + '" aria-hidden="true">' +
          '<i class="puff p1"></i><i class="puff p2"></i></span>';
      case 'cinar-yaprak':
        return '<span class="gkh-sig gkh-sig-leaves" style="' + style + '" aria-hidden="true">' +
          '<i class="leaf l1"></i><i class="leaf l2"></i></span>';
      case 'kandil-titresim':
        return '<span class="gkh-sig gkh-sig-lantern" style="' + style + '" aria-hidden="true"></span>';
      default:
        return '';
    }
  }

  function renderStars(count, paths, pop) {
    var html = '<div class="gkh-stars" aria-hidden="true">';
    for (var s = 0; s < 3; s++) {
      var filled = s < count;
      var src = joinPath(paths.ortak, filled ? 'yildiz-altin.webp' : 'yildiz-bos.webp');
      var cls = 'gkh-star' + (s === 1 ? ' is-center' : '') + (pop && filled ? ' is-pop' : '');
      html += '<img class="' + cls + '" style="--star-delay:' + (s * 120) + 'ms" src="' + esc(src) + '" alt="" decoding="async">';
    }
    html += '</div>';
    return html;
  }

  function renderBilgeMarkup(maskotModu, mode, paths) {
    if (maskotModu === 'ucus') {
      // flies (the 8-frame sprite) only on the way; where it arrives it lands and stands (bilge-yaya)
      var spriteSrc = joinPath(paths.ortak, 'bilge-ucus-sprite.webp');
      return '<div class="gkh-bilge-inner">' +
        '<div class="gkh-bilge-flip">' +
          '<div class="gkh-owl-sprite-mask">' +
            '<img class="gkh-owl-sprite-strip" src="' + esc(spriteSrc) + '" alt="" decoding="async">' +
          '</div>' +
          '<img class="gkh-owl-perch" src="' + esc(joinPath(paths.ortak, 'bilge-yaya.webp')) + '" alt="" decoding="async">' +
        '</div>' +
      '</div>';
    }
    var staticFile = (maskotModu === 'tekne' || (maskotModu !== 'yaya' && mode === 'koy'))
      ? 'bilge-tekne.webp'
      : 'bilge-yaya.webp';
    return '<div class="gkh-bilge-inner"><div class="gkh-bilge-flip"><img src="' +
      esc(joinPath(paths.ortak, staticFile)) + '" alt="" decoding="async"></div></div>';
  }

  // Where Bilge stands at a place: on the island's sand (koy) or on the grass beside the medallion (ada), on the
  // side towards the middle of the map. Measured from the drawn node; x/y are the centre of the Bilge box.
  function landingSpot(root, idx) {
    var st = root._gkhState;
    var pt = st.points[idx];
    var canvas = root.querySelector('.gkh-canvas');
    var bilge = root.querySelector('.gkh-bilge');
    var node = root.querySelector('.gkh-node[data-idx="' + idx + '"]');
    var stage = node && node.querySelector('.gkh-island-stage, .gkh-medallion-stage');
    var cw = (canvas && canvas.clientWidth) || 380;
    var ch = (canvas && canvas.clientHeight) || st.canvasHeight || 600;
    var size = (bilge && bilge.offsetWidth) || 72;
    var cx = (pt.xPct / 100) * cw;
    var pyFallback = st.layout === 'wide' ? ((pt.yPct / 100) * ch) : pt.y;
    var side = pt.xPct < 50 ? 1 : (pt.xPct > 50 ? -1 : 1);
    if (!stage || !stage.offsetWidth || st.maskotModu !== 'ucus') {
      var off = bilgeOffsetFor(st.mode, pt.xPct, st.maskotModu);
      return { x: Math.max(size / 2, Math.min(cw - size / 2, cx + off.dx)), y: pyFallback + off.dy, side: side };
    }
    // on the top edge of the place's name sign, at its end towards the middle of the map
    var sign = node.querySelector('.gkh-banner');
    var cRect = canvas && canvas.getBoundingClientRect();
    var sRect = sign && sign.getBoundingClientRect();
    var signLeft, signTop, signW;
    if (cRect && cRect.width && sRect && sRect.width) {
      var scaleX = cRect.width / cw;
      var scaleY = cRect.height / ch;
      signLeft = (sRect.left - cRect.left) / scaleX;
      signTop = (sRect.top - cRect.top) / scaleY;
      signW = sRect.width / scaleX;
    } else if (sign) {
      var btn = node.querySelector('.gkh-node-btn');
      var nodeLeft = cx - node.offsetWidth / 2, nodeTop = pyFallback - node.offsetHeight / 2;
      signLeft = nodeLeft + btn.offsetLeft + sign.offsetLeft;
      signTop = nodeTop + btn.offsetTop + sign.offsetTop;
      signW = sign.offsetWidth;
    } else {
      var off0 = bilgeOffsetFor(st.mode, pt.xPct, st.maskotModu);
      return { x: Math.max(size / 2, Math.min(cw - size / 2, cx + off0.dx)), y: pyFallback + off0.dy, side: side };
    }
    var x = side > 0 ? signLeft + signW - size * 0.34 : signLeft + size * 0.34;
    // the feet a little into the plank's dark edge, so it stands on it
    var feet = signTop + 4;
    x = Math.max(size / 2, Math.min(cw - size / 2, x));
    // the standing picture's feet are near its bottom edge
    return { x: x, y: feet - size * 0.43, side: side };
  }

  function bilgeOffsetFor(mode, xPct, maskotModu) {
    var isLeft = xPct < 50;
    if (maskotModu === 'ucus') {
      if (mode === 'koy') {
        return { dx: isLeft ? 104 : -104, dy: -22 };
      }
      return { dx: isLeft ? 78 : -78, dy: -16 };
    }
    if (mode === 'koy') {
      return { dx: isLeft ? 102 : -102, dy: 42 };
    }
    return { dx: isLeft ? 74 : -74, dy: 18 };
  }

  function attachObserver(root) {
    if (root._gkhObserver) {
      root._gkhObserver.disconnect();
      root._gkhObserver = null;
    }
    if (typeof IntersectionObserver !== 'function') return;
    var viewport = root.querySelector('.gkh-viewport');
    var targets = root.querySelectorAll('.gkh-node, .gkh-bilge');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.setAttribute('data-offscreen', entry.isIntersecting ? 'false' : 'true');
      });
    }, { root: viewport, rootMargin: '120px 0px 120px 0px', threshold: 0.01 });
    targets.forEach(function (el) { observer.observe(el); });
    root._gkhObserver = observer;
  }

  function showToast(root, message) {
    var toast = root.querySelector('.gkh-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-open');
    clearTimeout(root._gkhToastTimer);
    root._gkhToastTimer = setTimeout(function () {
      toast.classList.remove('is-open');
    }, 2400);
  }

  // Wide landscape island terrain: sunlit grassy clearings along patika-genis-arazi.webp (keeps clear of bridge & stream)
  var WIDE_TRAIL = [
    { x: 14, y: 74 },
    { x: 24, y: 42 },
    { x: 39, y: 67 },
    { x: 47, y: 31 },
    { x: 74, y: 63 },
    { x: 77, y: 36 },
    { x: 88, y: 24 }
  ];
  var WIDE_PICKS = {
    1: [{ x: 47, y: 44 }],
    2: [0, 5],
    3: [0, 3, 6],
    4: [0, 2, 4, 6],
    5: [0, 1, 3, 4, 6],
    6: [{ x: 13, y: 72 }, { x: 24, y: 38 }, { x: 40, y: 68 }, { x: 50, y: 32 }, { x: 74, y: 63 }, { x: 86, y: 28 }],
    7: [{ x: 12, y: 74 }, { x: 22, y: 38 }, { x: 36, y: 68 }, { x: 47, y: 31 }, { x: 72, y: 64 }, { x: 76, y: 35 }, { x: 89, y: 24 }],
    8: [{ x: 11, y: 74 }, { x: 21, y: 37 }, { x: 33, y: 71 }, { x: 45, y: 32 }, { x: 47, y: 69 }, { x: 73, y: 64 }, { x: 77, y: 35 }, { x: 89, y: 24 }],
    9: [{ x: 10, y: 75 }, { x: 20, y: 35 }, { x: 30, y: 73 }, { x: 41, y: 33 }, { x: 46, y: 71 }, { x: 72, y: 66 }, { x: 75, y: 38 }, { x: 85, y: 52 }, { x: 90, y: 22 }],
    10: [{ x: 10, y: 76 }, { x: 19, y: 34 }, { x: 28, y: 74 }, { x: 38, y: 33 }, { x: 45, y: 72 }, { x: 51, y: 30 }, { x: 71, y: 67 }, { x: 75, y: 38 }, { x: 85, y: 52 }, { x: 90, y: 22 }]
  };
  function isFinalStation(it) {
    if (!it) return false;
    if (it.tur === 'final') return true;
    var simge = String(it.simge || '');
    var ad = String(it.ad || it.tamAd || '');
    return simge === '🏁' || simge === '🏆' || /son tekrar|deneme|final/i.test(ad);
  }
  // Multi-biome scenic road concepts for long upward island adventures (bottom start -> top summit)
  var ROAD_BIOMES = [
    { id: 'kiyi',     file: 'yol-kiyi.webp' },
    { id: 'cayir',    file: 'patika-analog-saat.webp' },
    { id: 'sonbahar', file: 'yol-sonbahar.webp?v=2' },
    { id: 'kanyon',   file: 'yol-kanyon.webp?v=2' },
    { id: 'zirve',    file: 'yol-zirve.webp?v=2' }
  ];
  var TEMA_BIOME_ORDER = {
    fen:       ['cayir', 'sonbahar', 'kanyon', 'kiyi', 'zirve'],
    matematik: ['kiyi', 'cayir', 'sonbahar', 'kanyon', 'zirve'],
    carpim:    ['kiyi', 'kanyon', 'cayir', 'sonbahar', 'zirve'],
    turkce:    ['cayir', 'sonbahar', 'kiyi', 'kanyon', 'zirve'],
    din:       ['kanyon', 'cayir', 'sonbahar', 'kiyi', 'zirve'],
    sosyal:    ['kiyi', 'cayir', 'kanyon', 'sonbahar', 'zirve'],
    ingilizce: ['kiyi', 'cayir', 'sonbahar', 'kanyon', 'zirve'],
    genel:     ['kiyi', 'cayir', 'sonbahar', 'kanyon', 'zirve'],
    'elif-ba': ['kiyi', 'cayir', 'sonbahar', 'kanyon', 'zirve']
  };
  function biomeFileById(id) {
    for (var i = 0; i < ROAD_BIOMES.length; i++) if (ROAD_BIOMES[i].id === id) return ROAD_BIOMES[i].file;
    return 'patika-analog-saat.webp';
  }
  // Hand-curated flat road-side clearings for each biome (strictly clear of sea inlets, oasis pools, cliffs & tree trunks)
  var BIOME_SLOTS = {
    kiyi:     [{ x: 29, f: 0.78 }, { x: 67, f: 0.25 }],
    cayir:    [{ x: 30, f: 0.81 }, { x: 70, f: 0.27 }],
    sonbahar: [{ x: 34, f: 0.76 }, { x: 69, f: 0.35 }],
    kanyon:   [{ x: 73, f: 0.80 }, { x: 37, f: 0.48 }],
    zirve:    [{ x: 34, f: 0.70 }, { x: 55, f: 0.23 }]
  };
  function planBiomeRoad(count, paths, tema, baslik, viewW) {
    var order = (TEMA_BIOME_ORDER[tema] || TEMA_BIOME_ORDER.genel).slice();
    // Vary the starting road concept slightly per island so consecutive islands feel fresh
    var seed = 0;
    var key = String(baslik || '');
    for (var c = 0; c < key.length; c++) seed = (seed * 31 + key.charCodeAt(c)) % 997;
    var bodyBiomes = order.slice(0, -1); // keep 'zirve' reserved for the summit!
    var shift = seed % bodyBiomes.length;
    var rotated = bodyBiomes.slice(shift).concat(bodyBiomes.slice(0, shift));

    var segH = 760;
    var overlap = 90;
    var stride = segH - overlap;
    var segs = [];
    var stopsFromBottom = [];

    if (count <= 1) {
      segs.push({ biomeId: 'zirve', bottomPx: 0, heightPx: 780, isBottom: true, isTop: true });
      if (count === 1) stopsFromBottom.push({ xPct: 52, yFromBottom: Math.round(780 * 0.56) });
    } else if (count === 2) {
      segs.push({ biomeId: 'zirve', bottomPx: 0, heightPx: 820, isBottom: true, isTop: true });
      stopsFromBottom.push({ xPct: 34, yFromBottom: Math.round(820 * (1 - 0.72)) });
      stopsFromBottom.push({ xPct: 52, yFromBottom: Math.round(820 * (1 - 0.24)) });
    } else {
      // Reserve 2 summit stops on 'zirve'; body biomes hold 2 stops each (first biome holds 1 when bodyCount is odd)
      var bodyCount = count - 2;
      var firstHasOne = (bodyCount % 2 === 1);
      var bodySegCount = Math.ceil(bodyCount / 2);
      var curBottom = 0;
      for (var s = 0; s < bodySegCount; s++) {
        var biomeId = rotated[s % rotated.length];
        var slots = BIOME_SLOTS[biomeId] || BIOME_SLOTS.cayir;
        segs.push({ biomeId: biomeId, bottomPx: curBottom, heightPx: segH, isBottom: s === 0, isTop: false });
        if (s === 0 && firstHasOne) {
          stopsFromBottom.push({ xPct: slots[0].x, yFromBottom: Math.round(curBottom + (1 - slots[0].f) * segH) });
          curBottom += 340;
        } else {
          stopsFromBottom.push({ xPct: slots[0].x, yFromBottom: Math.round(curBottom + (1 - slots[0].f) * segH) });
          stopsFromBottom.push({ xPct: slots[1].x, yFromBottom: Math.round(curBottom + (1 - slots[1].f) * segH) });
          curBottom += stride;
        }
      }
      var zirveH = 780;
      segs.push({ biomeId: 'zirve', bottomPx: curBottom, heightPx: zirveH, isBottom: false, isTop: true });
      var zSlots = BIOME_SLOTS.zirve;
      stopsFromBottom.push({ xPct: zSlots[0].x, yFromBottom: Math.round(curBottom + (1 - zSlots[0].f) * zirveH) });
      stopsFromBottom.push({ xPct: zSlots[1].x, yFromBottom: Math.round(curBottom + (1 - zSlots[1].f) * zirveH) });
    }

    var lastSeg = segs[segs.length - 1];
    var canvasHeight = Math.max(780, lastSeg.bottomPx + lastSeg.heightPx);
    var html = segs.map(function (seg) {
      var url = joinPath(paths.zeminler, biomeFileById(seg.biomeId));
      var maskCls = seg.isBottom ? 'is-bottom' : (seg.isTop ? 'is-top' : 'is-mid');
      return '<div class="gkh-biome-seg ' + maskCls + ' biome-' + esc(seg.biomeId) + '" ' +
        'style="bottom:' + seg.bottomPx + 'px;height:' + seg.heightPx + 'px;background-image:url(\'' + esc(url) + '\')"></div>';
    }).join('');
    var points = stopsFromBottom.map(function (st) {
      return { xPct: st.xPct, x: (st.xPct / 100) * viewW, y: canvasHeight - st.yFromBottom };
    });
    return { canvasHeight: canvasHeight, html: html, points: points };
  }
  function isWideAda() {
    // Every island uses the long scrollable multi-biome road adventure (2-3 houses visible per screen)
    return false;
  }
  function wideAdaPoints(count) {
    if (count <= 0) return [];
    if (count === 1) return [{ xPct: 48, yPct: 46, x: 48, y: 46 }];
    if (WIDE_PICKS[count]) {
      return WIDE_PICKS[count].map(function (entry) {
        var s = typeof entry === 'number' ? WIDE_TRAIL[entry] : entry;
        return { xPct: s.x, yPct: s.y, x: s.x, y: s.y };
      });
    }
    // 8+ stations: sample evenly along the WIDE_TRAIL polyline
    var segLens = [];
    var total = 0;
    for (var i = 0; i < WIDE_TRAIL.length - 1; i++) {
      var d = Math.hypot(WIDE_TRAIL[i + 1].x - WIDE_TRAIL[i].x, WIDE_TRAIL[i + 1].y - WIDE_TRAIL[i].y);
      segLens.push(d);
      total += d;
    }
    var out = [];
    for (var k = 0; k < count; k++) {
      var target = (k / (count - 1)) * total;
      var acc = 0, sIdx = 0;
      while (sIdx < segLens.length - 1 && acc + segLens[sIdx] < target) { acc += segLens[sIdx]; sIdx++; }
      var frac = segLens[sIdx] ? Math.max(0, Math.min(1, (target - acc) / segLens[sIdx])) : 0;
      var a = WIDE_TRAIL[sIdx], b = WIDE_TRAIL[sIdx + 1];
      var x = a.x + (b.x - a.x) * frac;
      var y = a.y + (b.y - a.y) * frac;
      out.push({ xPct: Number(x.toFixed(1)), yPct: Number(y.toFixed(1)), x: x, y: y });
    }
    return out;
  }

  function createShell(container, mode, opts) {
    var paths = Object.assign({}, DEFAULT_PATHS, opts.paths || {});
    var items = opts.items || [];
    var count = items.length;
    var perfLite = typeof opts.perfLite === 'boolean' ? opts.perfLite : isWebOsOrLowPower();
    var maskotModu = opts.maskotModu || 'ucus'; // 'ucus' | 'tekne' | 'yaya'
    var layout = (mode === 'ada' && isWideAda()) ? 'wide' : 'vertical';

    var viewW = 420;
    var biomePlan = (mode === 'ada' && layout !== 'wide') ? planBiomeRoad(count, paths, opts.tema, opts.baslik, viewW) : null;
    var stepY = opts.stepY || (mode === 'koy' ? 296 : 360);
    var topPad = mode === 'koy' ? 212 : (opts.zirveResim ? 292 : 204);
    var bottomPad = mode === 'koy' ? 170 : 185;
    var canvasHeight = biomePlan ? biomePlan.canvasHeight : Math.max(760, topPad + bottomPad + Math.max(0, count - 1) * stepY);

    var points = [];
    if (layout === 'wide') {
      points = wideAdaPoints(count);
    } else if (biomePlan) {
      points = biomePlan.points;
    } else {
      for (var i = 0; i < count; i++) {
        var xPct = count === 1 ? 50 : ((i % 2 === 0) ? 31 : 69);
        var yPx = canvasHeight - bottomPad - i * stepY;
        points.push({ xPct: xPct, x: (xPct / 100) * viewW, y: yPx });
      }
    }

    var doneLastIdx = -1;
    var activeIdx = -1;
    items.forEach(function (it, idx) {
      if (it.durum === 'done') doneLastIdx = idx;
      if (it.durum === 'now' && activeIdx < 0) activeIdx = idx;
    });
    if (activeIdx < 0) activeIdx = doneLastIdx >= 0 ? doneLastIdx : 0;
    // where Bilge stands and the map looks: the place the child last went into (konum), else the one to do
    var bilgeIdx = (typeof opts.konum === 'number' && opts.konum >= 0 && opts.konum < count) ? opts.konum : activeIdx;

    var fullPathD = buildSmoothPath(points);
    var progressIdx = Math.max(doneLastIdx, activeIdx);
    var donePathD = progressIdx > 0 ? buildSmoothPath(points.slice(0, progressIdx + 1)) : '';

    // full addresses in single quotes: a url() kept in a custom property is read against the stylesheet that uses
    // it (core/css/), and these go inside the style="…" attribute below
    var tamYol = function (p) { try { return new URL(p, document.baseURI).href; } catch (e) { return p; } };
    var ustBarUrl = "url('" + tamYol(joinPath(paths.ortak, 'ust-bar-ahsap.webp')) + "')";
    var tabelaUrl = "url('" + tamYol(joinPath(paths.ortak, 'tabela-ada-levha.webp')) + "')";
    var bgUrl = layout === 'wide'
      ? joinPath(paths.zeminler, 'patika-genis-arazi.webp')
      : (opts.zemin || joinPath(paths.zeminler, mode === 'koy' ? 'deniz-koy.webp' : 'patika-analog-saat.webp'));

    var ambientHtml = '';
    if (mode === 'koy') {
      var compassUrl = joinPath(paths.svg, 'pusula-filigran.svg');
      for (var cy = 110; cy < canvasHeight - 120; cy += 520) {
        var isRight = (Math.floor(cy / 520) % 2 === 0);
        ambientHtml += '<img class="gkh-compass-watermark' + (isRight ? '' : ' is-alt') + '" style="' +
          (isRight ? 'right:-34px;' : 'left:-38px;') + 'top:' + cy + 'px" src="' + esc(compassUrl) + '" alt="" aria-hidden="true">';
      }
    } else {
      var pSpots = [
        { l: 16, t: 18, d: '6.8s', del: '0s' },
        { l: 82, t: 38, d: '7.5s', del: '1.8s' },
        { l: 24, t: 64, d: '6.2s', del: '3.1s' },
        { l: 76, t: 84, d: '8.0s', del: '0.9s' }
      ];
      pSpots.forEach(function (ps) {
        ambientHtml += '<i class="gkh-particle" style="left:' + ps.l + '%;top:' + ps.t + '%;--dur:' + ps.d + ';--delay:' + ps.del + '"></i>';
      });
    }

    var summitHtml = (mode === 'ada' && layout !== 'wide' && opts.zirveResim)
      ? '<div class="gkh-summit" aria-hidden="true"><img src="' + esc(opts.zirveResim) + '" alt="" decoding="async"></div>'
      : '';

    var nodesHtml = items.map(function (it, idx) {
      var pt = points[idx];
      var state = it.durum || 'open';
      var isLocked = state === 'locked';
      var isNow = state === 'now';
      var isDone = state === 'done';
      var stateCls = 'is-' + state;
      var starsCount = typeof it.yildiz === 'number' ? it.yildiz : (isDone ? 3 : 0);

      var haloHtml = '<img class="gkh-halo" src="' + esc(joinPath(paths.ortak, 'aktif-hale.webp')) + '" alt="" aria-hidden="true">';
      var sparklesHtml =
        '<img class="gkh-sparkle s1" src="' + esc(joinPath(paths.svg, 'parilti-yildiz.svg')) + '" alt="" aria-hidden="true">' +
        '<img class="gkh-sparkle s2" src="' + esc(joinPath(paths.svg, 'parilti-yildiz.svg')) + '" alt="" aria-hidden="true">' +
        '<img class="gkh-sparkle s3" src="' + esc(joinPath(paths.svg, 'parilti-yildiz.svg')) + '" alt="" aria-hidden="true">';
      var fogHtml =
        '<div class="gkh-fog-wrap" aria-hidden="true">' +
          '<img class="gkh-fog left" src="' + esc(joinPath(paths.ortak, 'bulut-sis.webp')) + '" alt="" decoding="async">' +
          '<img class="gkh-fog right" src="' + esc(joinPath(paths.ortak, 'bulut-sis.webp')) + '" alt="" decoding="async">' +
        '</div>' +
        '<img class="gkh-padlock" src="' + esc(joinPath(paths.ortak, 'kilit-pirinc.webp')) + '" alt="" aria-hidden="true" decoding="async">';

      var sideAttr = pt.xPct < 50 ? 'left' : (pt.xPct > 50 ? 'right' : 'center');
      var labelTitle = mode === 'ada' ? (/^\d+\./.test(it.ad || '') ? (it.ad || '') : ((idx + 1) + '. ' + (it.ad || ''))) : (it.kisa || it.ad || '');
      var subHtml = it.not ? esc(it.not).replace(/([\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+(?:\s+[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+)*)/g, '<bdi dir="rtl">$1</bdi>') : '';
      var subText = subHtml ? '<span class="gkh-banner-sub">' + subHtml + '</span>' : '';
      var starsHtml = isDone ? renderStars(starsCount, paths, false) : '';
      var signHtml =
        '<span class="gkh-sign-wrap">' +
          '<span class="gkh-banner">' +
            '<span class="gkh-banner-title">' + esc(labelTitle) + '</span>' +
            subText +
          '</span>' +
          starsHtml +
        '</span>';

      var stageHtml = '';
      if (mode === 'koy') {
        var sigSpec = it.imzaEfekt || IMZA_DEFAULTS[it.id] || null;
        stageHtml =
          '<div class="gkh-island-stage">' +
            haloHtml +
            '<img class="gkh-shore-ring" src="' + esc(joinPath(paths.svg, 'kiyi-halkasi.svg')) + '" alt="" aria-hidden="true">' +
            '<div class="gkh-island-float" style="--float-delay:' + ((idx * -0.7).toFixed(2)) + 's">' +
              '<img class="gkh-island-img" src="' + esc(it.resim) + '" alt="" loading="' + (idx < 3 ? 'eager' : 'lazy') + '" decoding="async">' +
              renderSignatureFx(sigSpec, paths.svg) +
              signHtml +
            '</div>' +
            sparklesHtml +
            fogHtml +
          '</div>';
      } else {
        var isFinal = isFinalStation(it);
        var stationPrefix = isFinal ? 'durak-final-' : 'durak-ev-';
        var cottageFile = isLocked ? (stationPrefix + 'kilitli.webp') : (isDone ? (stationPrefix + 'tamam.webp') : (stationPrefix + 'aktif.webp'));
        var cottageSrc = joinPath(paths.ortak, cottageFile);
        var innerIcon = it.ikon
          ? '<img class="gkh-cottage-icon" src="' + esc(it.ikon) + '" alt="" decoding="async">'
          : '<span class="gkh-cottage-emoji" aria-hidden="true">' + esc(it.simge || '⭐') + '</span>';
        stageHtml =
          '<div class="gkh-cottage-stage gkh-medallion-stage">' +
            haloHtml +
            '<div class="gkh-cottage-wrap">' +
              '<img class="gkh-cottage-bg gkh-medallion-bg" src="' + esc(cottageSrc) + '" alt="" decoding="async">' +
              innerIcon +
            '</div>' +
            sparklesHtml +
            fogHtml +
          '</div>' +
          signHtml;
      }

      var topPos = layout === 'wide' ? (pt.yPct + '%') : (pt.y + 'px');
      var extraCls = (mode === 'ada' && isFinalStation(it)) ? ' is-final' : '';
      return '<div class="gkh-node ' + stateCls + extraCls + '" data-idx="' + idx + '" data-id="' + esc(it.id || idx) + '" data-side="' + sideAttr + '" style="left:' + pt.xPct + '%;top:' + topPos + '">' +
        '<button type="button" class="gkh-node-btn" aria-label="' + esc((it.tamAd || it.ad || '') + (isLocked ? ', kilitli' : isDone ? ', tamamlandı' : isNow ? ', sıradaki' : '')) + '" aria-disabled="' + (isLocked ? 'true' : 'false') + '">' +
          stageHtml +
        '</button>' +
      '</div>';
    }).join('');

    var pillHtml = opts.sayacMetni
      ? '<div class="gkh-pill">' +
          (opts.sayacYildiz !== false ? '<img class="gkh-pill-star" src="' + esc(joinPath(paths.ortak, 'yildiz-altin.webp')) + '" alt="" aria-hidden="true">' : '') +
          '<span>' + esc(opts.sayacMetni) + '</span>' +
        '</div>'
      : '<div style="width:44px"></div>';

    var bilgeClass = 'gkh-bilge' + (maskotModu === 'ucus' ? ' is-flying' : '');

    var adaBgHtml = biomePlan
      ? '<div class="gkh-bg-layer gkh-road-biomes" aria-hidden="true">' + biomePlan.html + '</div>'
      : '';

    container.innerHTML =
      '<div class="gkh-root' + (perfLite ? ' perf-lite' : '') + '" data-mode="' + mode + '" data-layout="' + layout + '"' + (layout === 'wide' && count >= 9 ? ' data-dense="true"' : '') + (opts.tema ? ' data-tema="' + esc(opts.tema) + '"' : '') + ' style="--gkh-ust-bar-bg:' + ustBarUrl + ';--gkh-tabela-bg:' + tabelaUrl + '">' +
        '<header class="gkh-header">' +
          '<button type="button" class="gkh-back-btn" aria-label="' + esc(opts.geriEtiket || 'Geri dön') + '">' +
            '<img src="' + esc(joinPath(paths.ortak, 'geri-buton.webp')) + '" alt="">' +
          '</button>' +
          '<div class="gkh-title-wrap"><h2 class="gkh-title">' + esc(opts.baslik || 'Genel Kültür Koyu') + '</h2></div>' +
          pillHtml +
        '</header>' +
        '<div class="gkh-viewport" tabindex="0" aria-label="' + esc(opts.baslik || 'Harita') + '">' +
          '<div class="gkh-canvas"' + (layout === 'wide' ? '' : ' style="height:' + canvasHeight + 'px"') + '>' +
            adaBgHtml +
            '<div class="gkh-ambient-layer">' + ambientHtml + '</div>' +
            summitHtml +
            '<div class="gkh-natural-route" aria-hidden="true"></div>' +
            '<div class="gkh-nodes-layer">' +
              nodesHtml +
              '<div class="' + bilgeClass + '" data-dir="right" aria-hidden="true">' + renderBilgeMarkup(maskotModu, mode, paths) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="gkh-toast" role="status" aria-live="polite"></div>' +
      '</div>';

    var root = container.querySelector('.gkh-root');
    root._gkhState = {
      mode: mode,
      layout: layout,
      paths: paths,
      items: items,
      points: points,
      canvasHeight: canvasHeight,
      activeIdx: activeIdx,
      bilgeIdx: bilgeIdx,
      maskotModu: maskotModu,
      bilgeX: null
    };

    root.querySelector('.gkh-back-btn').addEventListener('click', function () {
      if (typeof opts.onGeri === 'function') opts.onGeri();
    });

    root.querySelectorAll('.gkh-node-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var node = btn.closest('.gkh-node');
        var idx = Number(node.getAttribute('data-idx'));
        var item = items[idx];
        if (!item) return;
        if (item.durum === 'locked') {
          node.classList.remove('is-denied');
          void node.offsetWidth;
          node.classList.add('is-denied');
          setTimeout(function () { node.classList.remove('is-denied'); }, 480);
          var msg = typeof opts.kilitMesaji === 'function'
            ? opts.kilitMesaji(item, idx)
            : (item.kilit || '🔒 Önce önceki bölümü tamamla!');
          showToast(root, msg);
          if (typeof opts.onKilitliTikla === 'function') opts.onKilitliTikla(item, idx);
          return;
        }
        if (typeof opts.onSec === 'function') opts.onSec(item, idx);
      });
    });

    attachObserver(root);
    renderNaturalRoute(root);
    positionBilge(root, bilgeIdx, false);
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(function () {
        renderNaturalRoute(root);
        positionBilge(root, root._gkhState.bilgeIdx, false);
      });
    }

    if (opts.otomatikOdak !== false) focusIndex(root, bilgeIdx, { animasyonlu: Boolean(opts.baslangicAnimasyon) });

    if (root._gkhResizeHandler) {
      window.removeEventListener('resize', root._gkhResizeHandler);
    }
    root._gkhResizeHandler = function () {
      if (!document.body.contains(root)) {
        window.removeEventListener('resize', root._gkhResizeHandler);
        return;
      }
      var nextLayout = (mode === 'ada' && isWideAda()) ? 'wide' : 'vertical';
      if (nextLayout !== root._gkhState.layout) {
        var curIdx = root._gkhState.bilgeIdx;
        window.removeEventListener('resize', root._gkhResizeHandler);
        createShell(container, mode, Object.assign({}, opts, { konum: curIdx, baslangicAnimasyon: false }));
        return;
      }
      // a turned phone or a resized window: stones & Bilge stay aligned
      renderNaturalRoute(root);
      positionBilge(root, root._gkhState.bilgeIdx, false);
      focusIndex(root, root._gkhState.bilgeIdx, { gerekirse: true });
    };
    window.addEventListener('resize', root._gkhResizeHandler);

    return root;
  }

  // Puts Bilge on place idx; animate: it flies there and lands. Returns a promise that settles once it stands.
  function positionBilge(root, idx, animate) {
    if (!root || !root._gkhState) return Promise.resolve();
    var st = root._gkhState;
    var pt = st.points[idx];
    var bilge = root.querySelector('.gkh-bilge');
    if (!pt || !bilge) return Promise.resolve();

    st.bilgeIdx = idx;
    var spot = landingSpot(root, idx);
    var px = spot.x, py = spot.y;
    var prevX = st.bilgeX, prevY = st.bilgeY;
    st.bilgeX = px;
    st.bilgeY = py;
    // standing, Bilge looks at its place
    var idleDir = spot.side > 0 ? 'left' : 'right';
    var to = 'translate3d(' + px.toFixed(1) + 'px, ' + py.toFixed(1) + 'px, 0)';
    clearTimeout(bilge._travelTimer);

    var calm = false;
    var dist = prevX == null ? 0 : Math.hypot(px - prevX, py - prevY);
    if (!animate || calm || dist < 4) {
      bilge.classList.remove('is-traveling', 'is-landing');
      bilge.style.transition = 'none';
      bilge.setAttribute('data-dir', idleDir);
      bilge.style.transform = to;
      void bilge.offsetWidth;
      bilge.style.transition = '';
      return Promise.resolve();
    }
    // a calm flight: a long way takes longer, from 1.1 s up to 2.4 s
    var ms = Math.round(Math.max(1100, Math.min(2400, 850 + dist * 0.9)));
    bilge.style.setProperty('--gkh-ucus', ms + 'ms');
    bilge.setAttribute('data-dir', Math.abs(px - prevX) > 8 ? (px < prevX ? 'left' : 'right') : idleDir);
    bilge.classList.remove('is-landing', 'is-traveling');
    void bilge.offsetWidth;
    bilge.classList.add('is-traveling');
    bilge.style.transform = to;
    return new Promise(function (resolve) {
      bilge._travelTimer = setTimeout(function () {
        bilge.classList.remove('is-traveling');
        bilge.setAttribute('data-dir', idleDir);
        bilge.classList.add('is-landing');
        bilge._travelTimer = setTimeout(function () { bilge.classList.remove('is-landing'); }, 420);
        resolve();
      }, ms);
    });
  }

  function setMascotMode(root, maskotModu) {
    if (!root || !root._gkhState) return;
    var st = root._gkhState;
    st.maskotModu = maskotModu || 'ucus';
    var bilge = root.querySelector('.gkh-bilge');
    if (!bilge) return;
    bilge.classList.toggle('is-flying', st.maskotModu === 'ucus');
    bilge.innerHTML = renderBilgeMarkup(st.maskotModu, st.mode, st.paths);
    positionBilge(root, st.bilgeIdx, false);
  }

  // Scrolls the map so place idx sits a little below the middle, all of it (picture and sign) in view.
  // gerekirse: only when some of it is out of view. Never smooth unless animasyonlu.
  function focusIndex(root, idx, opts) {
    if (!root || !root._gkhState) return;
    if (root._gkhState.layout === 'wide') return;
    var o = opts || {};
    var viewport = root.querySelector('.gkh-viewport');
    var pt = root._gkhState.points[idx];
    if (!viewport || !pt) return;
    var vh = viewport.clientHeight;
    if (!vh) return;
    var node = root.querySelector('.gkh-node[data-idx="' + idx + '"]');
    var half = node && node.offsetHeight ? node.offsetHeight / 2 : 90;
    var top = viewport.scrollTop;
    if (o.gerekirse && pt.y - half >= top + 8 && pt.y + half <= top + vh - 8) return;
    var max = Math.max(0, viewport.scrollHeight - vh);
    // its middle a little below the map's middle, but its bottom (the sign) and then its top always in view
    var target = Math.max(pt.y - vh * 0.52, pt.y + half + 8 - vh);
    target = Math.min(target, pt.y - half - 8);
    target = Math.max(0, Math.min(max, target));
    if (Math.abs(target - top) < 1) return;
    // the viewport has no CSS smooth scrolling, so 'auto' jumps
    if (viewport.scrollTo) viewport.scrollTo({ top: target, behavior: o.animasyonlu ? 'smooth' : 'auto' });
    else viewport.scrollTop = target;
  }

  function unlockNode(root, idx) {
    if (!root || !root._gkhState) return;
    var node = root.querySelector('.gkh-node[data-idx="' + idx + '"]');
    if (!node) return;
    var st = root._gkhState;
    var item = st.items[idx];
    if (item) item.durum = 'now';

    if (st.mode === 'ada') {
      var bgImg = node.querySelector('.gkh-cottage-bg, .gkh-medallion-bg');
      var prefix = isFinalStation(item) ? 'durak-final-' : 'durak-ev-';
      if (bgImg) bgImg.src = joinPath(st.paths.ortak, prefix + 'aktif.webp');
    }
    renderNaturalRoute(root);

    node.classList.remove('is-locked');
    node.classList.add('is-unlocking', 'is-now');
    var btn = node.querySelector('.gkh-node-btn');
    if (btn) btn.setAttribute('aria-disabled', 'false');

    setTimeout(function () {
      node.classList.remove('is-unlocking');
    }, 860);
  }

  function fillStars(root, idx, count) {
    if (!root || !root._gkhState) return;
    var node = root.querySelector('.gkh-node[data-idx="' + idx + '"]');
    if (!node) return;
    var wrap = node.querySelector('.gkh-sign-wrap') || node.querySelector('.gkh-node-btn');
    if (!wrap) return;
    var old = wrap.querySelector('.gkh-stars');
    if (old) old.remove();
    wrap.insertAdjacentHTML('beforeend', renderStars(count || 3, root._gkhState.paths, true));
    // a place filled with stars is done: its house turns into the finished one and the stones light up to it
    var st = root._gkhState;
    if (st.items[idx]) st.items[idx].durum = 'done';
    if (st.mode === 'ada') {
      var bgImg = node.querySelector('.gkh-cottage-bg');
      var prefix = isFinalStation(st.items[idx]) ? 'durak-final-' : 'durak-ev-';
      if (bgImg) bgImg.src = joinPath(st.paths.ortak, prefix + 'tamam.webp');
    }
    renderNaturalRoute(root);
  }

  function getRoot(containerOrRoot) {
    if (!containerOrRoot) return null;
    return containerOrRoot.classList && containerOrRoot.classList.contains('gkh-root')
      ? containerOrRoot
      : containerOrRoot.querySelector('.gkh-root');
  }

  global.GenelKulturHarita = {
    koyCiz: function (container, opts) {
      return createShell(container, 'koy', opts || {});
    },
    adaCiz: function (container, opts) {
      return createShell(container, 'ada', opts || {});
    },
    odakla: function (container, idx, opts) {
      focusIndex(getRoot(container), idx, opts);
    },
    // flies Bilge to place idx (animasyonlu: false puts it there) and brings the place into view (odakla: false
    // does not; gerekirse: only if it is not in view); the promise settles once Bilge has landed
    bilgeTasi: function (container, idx, opts) {
      var root = getRoot(container);
      var o = opts || {};
      if (o.odakla !== false) focusIndex(root, idx, { animasyonlu: o.animasyonlu !== false, gerekirse: Boolean(o.gerekirse) });
      return positionBilge(root, idx, o.animasyonlu !== false);
    },
    konum: function (container) {
      var root = getRoot(container);
      return root && root._gkhState ? root._gkhState.bilgeIdx : -1;
    },
    maskotModuAyarla: function (container, mod) {
      setMascotMode(getRoot(container), mod);
    },
    kilitAc: function (container, idx) {
      unlockNode(getRoot(container), idx);
    },
    yildizDoldur: function (container, idx, count) {
      fillStars(getRoot(container), idx, count);
    },
    ipucuGoster: function (container, mesaj) {
      showToast(getRoot(container), mesaj);
    },
    perfLiteAyarla: function (container, aktif) {
      var root = getRoot(container);
      if (root) root.classList.toggle('perf-lite', Boolean(aktif));
    },
    webOsTespit: isWebOsOrLowPower
  };
})(window);
