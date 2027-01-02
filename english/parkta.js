// Ela Parkta (Ada 10 · Hareket ve Beceriler, 1. etap, parkta: true; the owner, 1.1.2027): Ela on the path of the park. She makes the six words' moves (the owner's two videos, packed by
// tools/karakter_kes.py as karakter/ela-park, played by karakter.js): come, stop, sing, dance, find, ride. Effects, drawn from the move's frame (EFEKT), only in her pinks and white.
//   1 (tanıtım): a word pressed: she makes the move, the word stands over her.   2 (sınama): Dinle ve seç, every word once; a missed one once more at the end.
//   englishParkta.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// Its code is shared (karakter-oyunu.js): here are its own effects, places and stars; its look is its card's (colours, material, move: ust-bar.css, dugme.css and kimlik below).
const englishParkta = (() => {
  const V = 1, KARE = 'assets/images/english/karakter/ela-park/', RESIM = n => 'assets/images/english/ela-park/' + n + '.webp?v=1';
  const { sinir, yum, cik, iceri, egri, yay, kalem } = englishKarakterOyunu;

  // The two pictures, in their own px (tools/yerlestir.py). x, ust, alt: what must be seen; ela: [middle x, soles y, height]; isim: the word's middle
  const YER = {
    dik: { ad: 'dik', dolu: true, w: 1280, h: 2276, x: [130, 1165], ust: 420, alt: 1660, ufuk: 1005, ufukOran: .45, ela: [655, 1545, 800], isim: [655, 650] },
    yatay: { ad: 'yatay', dolu: true, w: 1920, h: 1080, x: [210, 1750], ust: 170, alt: 1000, ufuk: 590, ufukOran: .45, ela: [965, 874, 480], isim: [965, 338] }
  };

  /* ---------- the effects ---------- */
  const PEMBE = '#FF6B9E', ACIK = '#FF9EC0', BEYAZ = '#FFFFFF';
  // drawn twice: a pink line has a pale white edge under it, a white one a pale rose one, so both are seen on the sky, the grass and the path
  const alt = renk => (renk === BEYAZ ? 'rgba(214, 51, 108, .55)' : 'rgba(255, 255, 255, .7)');
  const { cizgi, yildiz } = kalem({ kenar: alt, en: [1.5, 150], kat: [2, 150], yildiz: [PEMBE, 1.32, BEYAZ] });
  const nokta = (x, [p, q], r, g) => { if (g <= .01) return; x.shadowBlur = 0; x.globalAlpha = g; x.beginPath(); x.arc(p, q, r, 0, 7); x.fillStyle = BEYAZ; x.strokeStyle = alt(BEYAZ); x.lineWidth = Math.max(1, r * .5); x.stroke(); x.fill(); };
  // a note: one (♪) or two (♫), its heads' size r
  function nota(x, [p, q], r, iki, renk, g, don) {
    if (g <= .01) return;
    x.save(); x.shadowBlur = 0; x.globalAlpha = g; x.translate(p, q); x.rotate(don); x.lineCap = x.lineJoin = 'round';
    const bas = n => { x.beginPath(); x.ellipse(n, 0, r, r * .76, -.35, 0, 7); }, sap = r * 3.3, s = r * .34;
    const ciz = (kat, boya) => {
      x.strokeStyle = x.fillStyle = boya; x.lineWidth = s + kat;
      for (const n of iki ? [-r * 1.25, r * 1.25] : [0]) { bas(n); x.fill(); if (kat) x.stroke(); x.beginPath(); x.moveTo(n + r * .84, -r * .2); x.lineTo(n + r * .84, -sap); x.stroke(); }
      x.beginPath();
      if (iki) { x.moveTo(-r * .41, -sap); x.lineTo(r * 2.09, -sap); x.lineWidth = s * 2 + kat; } else { x.moveTo(r * .84, -sap); x.quadraticCurveTo(r * 1.1, -sap * .72, r * 1.95, -sap * .55); x.lineWidth = s * 1.3 + kat; }
      x.stroke();
    };
    ciz(Math.max(2, r * .5), renk === BEYAZ ? PEMBE : 'rgba(255, 255, 255, .85)'); ciz(0, renk); x.restore();
  }
  // P(a, b): a point from the middle of her soles, 1: her height; u: her height in px; f: the move's frame (20 a second)
  const EFEKT = {
    // two arcs run in towards her from outside the waving hand and shorten as they come
    come(x, P, u, f) {
      const n = (f - 8) / 9; if (n <= 0 || n >= 1) return;
      for (const [l, renk, d] of [[[[-.37, .47], [-.42, .66], [-.36, .79], [-.215, .79]], PEMBE, 0], [[[-.32, .50], [-.355, .64], [-.315, .735], [-.215, .735]], ACIK, .08]]) {
        const t = sinir((n - d) / (1 - d)), bas = iceri(Math.min(1, t * 1.35)) * .96 + .04, son = iceri((t - .3) / .7) * .9, yol = egri(yay(P, l), Math.min(son, bas - .03), bas);
        cizgi(x, yol, renk, u, yum(t / .12) * (1 - yum((t - .8) / .2))); if (renk === PEMBE) nokta(x, yol[18], u * .0075, yum(t / .2) * (1 - yum((t - .75) / .25)));
      }
    },
    // the hands lock: two short lines beside each palm, there at once, held, gone
    stop(x, P, u, f) {
      const t = (f - 12) / 20, g = yum(t / .08) * (1 - yum((t - .25) / .15)); if (g <= 0) return;
      const k = .9 + .1 * yum(t / .08);
      for (const y of [-1, 1]) for (const [a, b0, b1, renk] of [[.245, .495, .645, BEYAZ], [.283, .525, .625, PEMBE]])
        cizgi(x, egri(yay(P, [[y * a * k, b0], [y * (a + .022) * k, b0 + (b1 - b0) * .33], [y * (a + .022) * k, b0 + (b1 - b0) * .7], [y * (a - .012) * k, b1]])), renk, u, g, 1.25);
    },
    // three notes, one after the other, up beside her head
    sing(x, P, u, f) {
      [[.215, .76, .10, false, PEMBE], [-.235, .78, -.07, true, BEYAZ], [.33, .67, .05, true, PEMBE]].forEach(([a, b, yan, iki, renk], i) => {
        const n = (f - 12 - 2.4 * i) / 13; if (n <= 0 || n >= 1) return;
        const c = cik(n); nota(x, P(a + yan * c + .014 * Math.sin(n * 8 + i), b + .17 * c), u * .0165 * (.6 + .4 * yum(n / .25)), iki, renk, yum(n / .15) * (1 - yum((n - .68) / .32)), .14 * Math.sin(n * 6 + i * 2));
      });
    },
    // the beat: two arcs beyond the hand she throws out, right, left, right, with one glint
    dance(x, P, u, f) {
      for (const [t0, y, a, b] of [[10.5, 1, .365, .575], [24, -1, .365, .615], [37, 1, .355, .575]]) {
        const n = (f - t0) / 7; if (n <= 0 || n >= 1) continue;
        for (const [d, boy, renk, g] of [[0, .062, PEMBE, 0], [.036, .085, ACIK, .12]]) {
          const t = sinir((n - g) / (1 - g)), l = egri(yay(P, [[y * (a + d), b - boy], [y * (a + d + .034), b - boy * .35], [y * (a + d + .034), b + boy * .35], [y * (a + d), b + boy]]), yum((t - .55) / .45) * .95, yum(t / .45));
          cizgi(x, l, renk, u, yum(t / .1) * (1 - yum((t - .8) / .2)));
        }
        yildiz(x, P(y * (a + .005), b + .135), u * .026 * Math.sin(Math.PI * n), Math.sin(Math.PI * n));
      }
    },
    // found: a star opens just beyond the pointing finger, a thin ring round it
    find(x, P, u, f) {
      const n = (f - 23) / 9; if (n <= 0 || n >= 1) return;
      const k = n < .35 ? .2 + .95 * cik(n / .35) : 1.15 - .15 * yum((n - .35) / .25), g = yum(n / .12) * (1 - yum((n - .72) / .28)), m = P(.325, .915), R = u * (.03 + .034 * cik(n));
      cizgi(x, Array.from({ length: 33 }, (_, i) => [m[0] + R * Math.cos(i / 32 * 6.2832), m[1] + R * Math.sin(i / 32 * 6.2832)]), ACIK, u, .55 * g + .2 * g * (1 - n), .8); yildiz(x, m, u * .036 * k, g);
    },
    // she rides towards the child: the lines run back from the wheel on both sides, a thin arc turns along the tyre
    ride(x, P, u, f) {
      for (const t0 of [7, 19, 31, 43]) {
        const n = (f - t0) / 7; if (n <= 0 || n >= 1) continue;
        const g = yum(n / .15) * (1 - yum((n - .7) / .3)), c = cik(n);
        for (const y of [-1, 1]) for (const [a, b, renk, d] of [[.060, .004, BEYAZ, 0], [.098, .016, ACIK, .1]]) { const t = .11 * cik(n - d) + .01; cizgi(x, [P(y * (a + t * .55), b + t * .18), P(y * (a + t * 1.35), b + t * .46)], renk, u, g); }
        const q = -1.15 + 2.3 * c; cizgi(x, Array.from({ length: 13 }, (_, i) => { const w = q - .55 + i / 12 * 1.1; return P(.036 * Math.sin(w), .018 - .034 * Math.cos(w)); }), PEMBE, u, .75 * g, .9);
      }
    }
  };
  // a right answer: small stars beside her head and shoulders, outwards (not up: the word is there), clear of the move's own effect (englishEfekt, a canvas of its own)
  const PARILTI = englishEfekt.turet('polen', { adet: [5, 6], yayil: 12, gecik: .12, sekil: 'yildiz4', hiz: [1.6, 3.4], yercekimi: .01, ruzgar: 0, boy: [4, 7.5, -.02], opaklik: [.95, 'son'], omur: [.6, .95], renk: [PEMBE, ACIK, BEYAZ] });

  const dogru = (kutlu, ela) => { const u = ela.boy; for (const y of [-1, 1]) for (const [a, b] of [[.2, .88], [.24, .74]]) englishEfekt.oynat(kutlu, { ...PARILTI, aci: y < 0 ? [172, 212] : [-32, 8] }, ela.ax + y * a * u, ela.ay - b * u, { ekle: true }); };

  class Ela extends englishKarakterOyunu.Oyuncu {
    _nefes() {
      const s = this.s, teker = s.ad === 'ride' && s.t > 0 && s.t < this.sure('ride') - .2;      // on the bicycle one dark spot under the wheel, not two under her feet
      if (teker !== this.teker) this.temas.classList.toggle('teker', this.teker = teker);
      super._nefes();
    }
  }

  return englishKarakterOyunu.oyun({
    on: 'elp', kim: 'ela', ad: 'Ela', kimlik: { malzeme: 'tas', hareket: 'canli' }, isik: 'sag', renkler: [BEYAZ, PEMBE, ACIK],
    kare: KARE, v: V, resim: RESIM, arka: 'park', yer: YER,
    efekt: EFEKT, golgesi: 'rgba(116, 60, 88, .35)', dogru, Oyuncu: Ela
  });
})();
englishOyunlar.motor('parkta', englishParkta);
