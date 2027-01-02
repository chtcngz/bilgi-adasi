// Efe'nin Günü (Ada 10 · Günlük Yaşam, 1. etap, gunluk: true; the owner, 31.12.2026): Efe in his pyjamas on the rug of his room. He makes the eight words' moves (the owner's two
// videos, packed by tools/karakter_kes.py as karakter/efe-pijama, played by karakter.js): wake up, wash, brush, cook, get dressed, drink, clean, love.
// love is a still pose with hearts (the owner); get dressed ends in a cardigan that stays on until the next word (Efe.sure). Effects, drawn from the move's frame (EFEKT): the morning light
// (ISIK, a layer behind him), foam, a sparkle, steam, the cloth's track, hearts; get dressed and drink have none (the owner).
//   1 (tanıtım): a word pressed: he makes the move, the word stands over him.   2 (sınama): Dinle ve seç, every word once; a missed one once more at the end.
//   englishGunluk.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// The first game made in the new look from the start (ingilizceoyunlar.md › OY-KOD, Yeni görünüş): its buttons, shadow, light and layout are the shared ones, and so is
// its code (karakter-oyunu.js): here are its own effects, places, the morning light and the cardigan. It has no kimlik (the owner: older than the card).
const englishGunluk = (() => {
  const V = 1, KARE = 'assets/images/english/karakter/efe-pijama/', RESIM = n => 'assets/images/english/gunluk/' + n + '.webp?v=1';
  const { sinir, yum } = englishKarakterOyunu;
  const hareket = w => ({ 'wake up': 'wake', 'get dressed': 'dress' })[w] || w;      // the word → its clip

  // The two pictures, in their own px (tools/yerlestir.py). x, ust, alt: what must be seen; efe: [middle x, soles y, height]; isim: the word's middle
  const YER = {
    dik: { ad: 'dik', dolu: true, w: 1280, h: 2276, x: [130, 1165], ust: 420, alt: 1718, ufuk: 1374, efe: [747, 1610, 800], isim: [660, 700] },
    yatay: { ad: 'yatay', dolu: true, w: 1920, h: 1080, x: [350, 1870], ust: 170, alt: 1004, ufuk: 748, efe: [1148, 874, 480], isim: [1148, 338] }
  };

  /* ---------- the effects ---------- */
  const tepe = v => Math.sin(Math.PI * sinir(v));
  const gir = (f, a, b, c, d) => yum((f - a) / (b - a)) * (1 - yum((f - c) / (d - c)));
  const parla = (x, [p, q], r, g, donus = 0) => { if (g <= 0) return; x.globalAlpha = g; x.fillStyle = '#fff'; englishKarakter.yildiz(x, p, q, r * (.6 + .4 * g), donus); };
  const kalp = (x, p, q, r) => { x.beginPath(); x.moveTo(p, q + r * .9); x.bezierCurveTo(p - r * 1.5, q - r * .1, p - r * .8, q - r * 1.15, p, q - r * .35); x.bezierCurveTo(p + r * .8, q - r * 1.15, p + r * 1.5, q - r * .1, p, q + r * .9); x.fill(); };
  // a soft white track along the points, thin and faint at both ends
  function serit(x, yol, w, g) {
    if (g <= .01) return;
    const N = yol.length - 1, sol = [], sag = [], r = x.createLinearGradient(...yol[0], ...yol[N]);
    yol.forEach(([p, q], i) => {
      const [a, b] = yol[Math.max(0, i - 1)], [c, d] = yol[Math.min(N, i + 1)], h = Math.hypot(c - a, d - b) || 1, k = w * Math.sin(Math.PI * i / N), dx = (d - b) / h * k, dy = (c - a) / h * k;
      sol.push([p, q, -dx, dy]); sag.unshift([p, q, dx, -dy]);
    });
    r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(.5, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = r;
    for (const [k, o] of [[1.7, .3], [1, .7]]) { x.globalAlpha = g * o; x.beginPath(); [...sol, ...sag].forEach(([p, q, dx, dy], i) => (i ? x.lineTo(p + dx * k, q + dy * k) : x.moveTo(p + dx * k, q + dy * k))); x.fill(); }
  }
  // a bubble: side, out, up, radius, the frame it is born · a heart: across, up, frame, size
  const KOPUK = [[1, .150, .640, .026, 13], [1, .185, .655, .019, 16], [1, .165, .685, .014, 19], [1, .215, .640, .012, 22], [1, .195, .700, .010, 26], [-1, .155, .645, .024, 14], [-1, .190, .640, .018, 17], [-1, .175, .680, .015, 20], [-1, .220, .662, .011, 23], [-1, .190, .705, .010, 27]];
  const KALP = [[-.20, .60, 0, .034], [.21, .62, 5, .03], [-.25, .70, 11, .024], [.26, .70, 16, .034], [-.18, .66, 20, .028], [.19, .64, 26, .024]];
  // P(a, b): a point from the middle of his soles, 1: his height; u: his height in px; f: the move's frame (20 a second)
  const EFEKT = {
    wash(x, P, u, f) {
      for (const [y, a, b, r, t0] of KOPUK) {
        const n = (f - t0) / 24; if (n <= 0 || n >= 1) continue;
        const [p, q] = P(y * (a - .012 + .02 * n) + .006 * Math.sin(n * 7 + a * 40), b + .02 + .06 * n * n), R = r * u * yum(n / .25) * (1 + .15 * n);
        x.globalAlpha = 1 - yum((n - .7) / .3); x.beginPath(); x.arc(p, q, R, 0, 7); x.fillStyle = 'rgba(236, 249, 255, .8)'; x.fill(); x.strokeStyle = '#7cc3e2'; x.lineWidth = Math.max(1, u * .0035); x.stroke();
        x.beginPath(); x.arc(p - R * .32, q - R * .34, R * .22, 0, 7); x.fillStyle = '#fff'; x.fill();
      }
    },
    cook(x, P, u, f) {
      const g = gir(f, 3, 9, 32, 37); if (g <= 0) return; x.shadowBlur = 0;
      for (const [a, s] of [[-.07, 0], [-.01, .45], [.05, .8]]) {
        const n = (f / 24 + s) % 1;
        serit(x, Array.from({ length: 15 }, (_, i) => { const h = n * .06 + i / 14 * .12; return P(a + .014 * Math.sin(h * 50 + s * 9), .48 + h); }), u * .011, .8 * g * Math.sin(Math.PI * n));
      }
    },
    brush(x, P, u, f) { parla(x, P(.075, .752), .052 * u, tepe((f - 33) / 9), .1); parla(x, P(-.085, .70), .036 * u, tepe((f - 36) / 8), .3); },
    clean(x, P, u, f) {
      // two bright arcs where the cloth went: they grow as it comes down, then fade
      const g = gir(f, 11, 15, 30, 34), n = yum((f - 11) / 7);
      if (g > 0) for (const [d, w, o] of [[0, .013, .95], [-.045, .008, .75]]) serit(x, Array.from({ length: 15 }, (_, i) => { const k = i / 14 * n; return P(-.325 + d - .045 * Math.sin(Math.PI * k), .715 - .19 * k); }), u * w, g * o);
      parla(x, P(-.40, .70), .05 * u, tepe((f - 24) / 13)); parla(x, P(-.44, .58), .034 * u, tepe((f - 28) / 11), .3);
    },
    love(x, P, u, f) {
      x.fillStyle = '#ee5f7c';
      KALP.forEach(([a, b, t0, r], i) => {
        const n = (f - t0) / 24; if (n <= 0 || n >= 1) return;
        const [p, q] = P(a + .018 * Math.sin(n * 5 + i), b + .24 * n); x.globalAlpha = .9 * yum(n / .2) * (1 - yum((n - .6) / .4)); kalp(x, p, q, r * u * (.6 + .4 * yum(n / .3)));
      });
    }
  };
  // wake up: the room is dim, the morning light fills it from the window as his eyes open, and goes with the end of the move
  const ISIK = (e, f) => {
    const g = .12 + .88 * yum((f - 3) / 18), o = yum(f / 3) * (1 - yum((f - 38) / 9));
    e.style.opacity = o.toFixed(3);
    e.style.background = 'linear-gradient(112deg, rgba(255,214,120,' + (.62 * g).toFixed(3) + ') 0%, rgba(255,224,150,' + (.42 * g).toFixed(3) + ') 34%, rgba(255,236,190,0) 78%), rgba(40,48,92,' + (.3 * (1 - g)).toFixed(3) + ')';
  };

  /* ---------- Efe ---------- */
  class Efe extends englishKarakterOyunu.Oyuncu {
    constructor(o, $) { super(o, $); this.isik = $('.gnl-isik'); }
    boyu(ad) { return super.sure(ad); }
    // get dressed has no end of its own: he keeps the cardigan on until another move
    sure(ad) { return ad === 'dress' ? Infinity : super.sure(ad); }
    _nefes() {
      const s = this.s, son = this.boyu('dress');
      if (s.ad === 'dress' && s.t >= son) { s.t = son; const r = this.resolve; this.resolve = null; r?.(); }
      if (s.ad === 'love') { this.s = { ad: 'idle', t: 0 }; super._nefes(); this.s = s; } else super._nefes();      // love is one pose: he breathes in it
      if (s.ad === 'wake' && s.t) ISIK(this.isik, s.t * this.m.fps); else if (this.isik.style.opacity !== '0') this.isik.style.opacity = '0';
    }
  }

  return englishKarakterOyunu.oyun({
    on: 'gnl', kim: 'efe', ad: 'Efe', isik: 'sol', renkler: ['#fffdf8', '#7cc3e2', '#ffd166', '#ee8a9c', '#0585b4'],
    kare: KARE, v: V, resim: RESIM, arka: 'oda', yer: YER,
    hareket, efekt: EFEKT, golgesi: 'rgba(48, 35, 8, .35)', bulanik: 5, arkaya: '<i class="gnl-isik" aria-hidden="true"></i>', Oyuncu: Efe
  });
})();
englishOyunlar.motor('gunluk', englishGunluk);
