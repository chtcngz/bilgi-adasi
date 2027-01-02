// Zeynep Bahçede (Ada 10 · El ile Yapılanlar, 1. etap, bahcede: true; the owner, 1.1.2027): Zeynep on the grass of the back garden. She makes the seven words' moves (the owner's two videos, packed by
// tools/karakter_kes.py as karakter/zeynep-bahce, played by karakter.js): give, take, put, hold, carry, pull, push. What is not in her pictures (the book on its way, the table, the crate, the rope)
// is drawn from the move's frame (ESYA), and the effects, only in her yellow and white (EFEKT).
//   1 (tanıtım): a word pressed: she makes the move, the word stands over her.   2 (sınama): Dinle ve seç, every word once; a missed one once more at the end.
//   englishBahcede.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// Its code is shared (karakter-oyunu.js): here are its own words' things, effects and places; its look is its card's (colours, material, move: ust-bar.css, dugme.css and kimlik below).
const englishBahcede = (() => {
  const V = 2, KARE = 'assets/images/english/karakter/zeynep-bahce/', RESIM = n => 'assets/images/english/zeynep-bahce/' + n + '.webp?v=1';
  const { sinir, yum, cik, iceri, egri, ara, yay, kalem, resimKoy: koy } = englishKarakterOyunu;

  // The two pictures, in their own px (tools/yerlestir.py). x, ust, alt: what must be seen; zeynep: [middle x, soles y, height]; isim: the word's middle
  const YER = {
    dik: { ad: 'dik', dolu: true, w: 1280, h: 2276, x: [130, 1165], ust: 420, alt: 1740, ufuk: 1040, ufukOran: .45, zeynep: [560, 1640, 720], isim: [600, 820] },
    yatay: { ad: 'yatay', dolu: true, w: 1920, h: 1080, x: [210, 1750], ust: 170, alt: 1000, ufuk: 560, ufukOran: .45, zeynep: [900, 872, 500], isim: [900, 310] }
  };

  /* ---------- the things and the effects ---------- */
  const SARI = '#FFC926', ACIK = '#FFE58A', BEYAZ = '#FFFFFF', KENAR = 'rgba(140, 84, 0, .6)';
  // every line has a thin honey edge under it: seen on the grass, the wall and the sky
  const { cizgi, yildiz } = kalem({ kenar: KENAR, en: [1.8, 130], kat: [1.6, 190], yildiz: [KENAR, 1.3, SARI] });
  const gel = (f, son, g = 3, c = 4) => yum(f / g) * (1 - yum((f - son + c) / c));
  // the crate's way: it trembles first, then slides
  const itis = f => .03 * yum((f - 21) / 18) + (f > 19 && f < 27 ? .003 * Math.sin(f * 2.6) : 0);
  // the frame by which a move's things are gone
  const SON = { give: 40, take: 36, put: 42, hold: 32, carry: 45, pull: 48, push: 50 };
  // the rope's middle where her picture ends (frame, there, at 1), measured on the pack's frames
  const HALAT = [[0, .469, .48], [3, .472, .481], [6, .481, .483], [9, .494, .487], [12, .5025, .489], [15, .505, .49], [25, .505, .49], [27, .5, .489], [30, .497, .487], [33, .504, .489], [36, .505, .49], [40, .505, .49], [42, .5025, .489], [45, .498, .487], [47, .495, .485]];
  // what is not in her pictures. ESYA[word](x, P, u, f, R, W): R the pictures, W the window's right edge (px); arka: it stands behind her
  const ESYA = {
    // the book goes on the way it had in the video (loose from frame 29 on) and is gone
    give(x, P, u, f, R) { if (f < 29) return; const n = (f - 29) / 9; koy(x, P, u, R['kitap-ver'], -.35 - .36 * n, .4045, .237, 1 - yum((n - .45) / .5)); },
    take(x, P, u, f, R) { if (f < 1 || f >= 7) return; const [, a, b] = ara([[1, 1.0, .4245], [3, .82, .4245], [4, .6, .4395], [5, .456, .4445], [6, .352, .45], [7, .27, .458]], f); koy(x, P, u, R['kitap-al'], a, b, .263, yum((f - .5) / 2)); },
    put: Object.assign((x, P, u, f, R) => { const g = gel(f, SON.put); koy(x, P, u, R.sehpa, -.387, 0, .315, g); if (f >= 19) koy(x, P, u, R['kitap-koy'], -.387, .263, .115, g); }, { arka: true }),
    pull(x, P, u, f, R, W) {
      const r = R.halat, [, b0, b1] = ara(HALAT, f); if (!r) return;
      const [p, q] = P(.418, b0), [p1, q1] = P(1, b1), h = .0225 * u, w = h * r.width / r.height;
      x.save(); x.shadowBlur = 0; x.globalAlpha = gel(f, SON.pull, 4, 4); x.translate(p, q); x.rotate(Math.atan2(q1 - q, p1 - p)); for (let k = 0; k < W - p + w; k += w - 1) x.drawImage(r, k, -h / 2, w, h); x.restore();
    },
    // the crate trembles as she leans on it, then slides on
    push(x, P, u, f, R) { koy(x, P, u, R.sandik, .352 + .302 + itis(f), 0, .6, gel(f, SON.push)); }
  };
  // where a thing stands on the grass it is dark under it: [middle, width, how far it has come in] (behind her)
  const ALTI = {
    put: f => [-.387, .4, gel(f, SON.put)],
    push: f => [.352 + .302 + itis(f), .604, gel(f, SON.push)]
  };
  // P(a, b): a point from the middle of her soles, 1: her height; u: her height in px; f: the move's frame (20 a second)
  const EFEKT = {
    // two arcs open out from her hand behind the book as it leaves, a star by them (behind it: on a phone what runs ahead of the book is off the screen)
    give(x, P, u, f) {
      const n = (f - 28.5) / 10.5; if (n <= 0 || n >= 1) return;
      const m = -.23 - .18 * cik(n), g = yum(n / .1) * (1 - yum((n - .6) / .4));
      for (const [d, boy, renk, s] of [[0, .05, ACIK, 0], [.045, .075, SARI, .06]]) { const c = .4 + .6 * yum((n - s) / .35), a = m - d, k = .42; if (n > s) cizgi(x, egri(yay(P, [[a, k - boy * c], [a - .03 * c, k - boy * .4 * c], [a - .03 * c, k + boy * .4 * c], [a, k + boy * c]])), renk, u, g * yum((n - s) * 8)); }
      yildiz(x, P(m - .03, .55 + .02 * cik(n)), u * .022 * Math.sin(Math.PI * sinir(n / .85)), g);
    },
    // two lines run in to her with the book; at her chest two glints by its corner
    take(x, P, u, f) {
      const n = (f - 1) / 10;
      if (n > 0 && n < 1) for (const [l, renk, d] of [[[[.72, .7], [.55, .74], [.36, .73], [.2, .64]], SARI, 0], [[[.72, .36], [.56, .31], [.38, .32], [.22, .4]], ACIK, .1]]) {
        const t = sinir((n - d) / (1 - d)), j = iceri(Math.min(1, t * 1.3)) * .95 + .05; cizgi(x, egri(yay(P, l), Math.min(j - .03, iceri((t - .25) / .75) * .95), j), renk, u, yum(t / .12) * (1 - yum((t - .8) / .2)));
      }
      for (const [a, b, r, t0] of [[.235, .655, .026, 12], [-.235, .635, .02, 14]]) { const k = (f - t0) / 9; if (k > 0 && k < 1) yildiz(x, P(a, b), u * r * Math.sin(Math.PI * k), Math.sin(Math.PI * k) ** .6); }
    },
    // it lies still: the front halves of two flat rings open on the table before the book, one star hops
    put(x, P, u, f) {
      const n = (f - 19) / 11; if (n <= 0 || n >= 1) return;
      for (const [s, r, renk] of [[0, .15, SARI], [.16, .185, ACIK]]) {
        const t = sinir((n - s) / (1 - s)), R = r * (.75 + .25 * cik(t)); if (!t) continue;
        cizgi(x, Array.from({ length: 21 }, (_, i) => { const w = .12 + i / 20 * (Math.PI - .24); return P(-.387 + R * Math.cos(w), .292 - R * .34 * Math.sin(w)); }), renk, u, yum(t / .15) * (1 - yum((t - .6) / .4)), .9);
      }
      yildiz(x, P(-.53, .4 + .05 * Math.sin(Math.PI * sinir(n * 1.3))), u * .022 * Math.sin(Math.PI * n), Math.sin(Math.PI * n) ** .6);
    },
    // still and firm: a pair of short lines outside each arm, there and staying, as she holds it
    hold(x, P, u, f) {
      const g = yum((f - 4) / 4) * (1 - yum((f - 24) / 5)); if (g <= 0) return; const k = 1 + .03 * Math.sin((f - 4) * .45);
      for (const y of [-1, 1]) for (const [a, b, renk] of [[.235, .07, SARI], [.275, .045, ACIK]]) cizgi(x, egri(yay(P, [[y * a * k, .49 - b], [y * (a + .024) * k, .49 - b * .35], [y * (a + .024) * k, .49 + b * .35], [y * a * k, .49 + b]])), renk, u, g, 1.1);
    },
    // each step: a small curve beside the foot that comes down (the left one lands near the middle), two short lines under the books' weight
    carry(x, P, u, f) {
      for (const [t0, y, yan] of [[2, 1, .165], [13, -1, .085], [27, -1, .085], [38, 1, .165]]) {
        const n = (f - t0) / 8; if (n <= 0 || n >= 1) continue; const g = yum(n / .2) * (1 - yum((n - .55) / .45)), c = cik(n), a = yan + .03 * c;
        cizgi(x, egri(yay(P, [[y * a, -.005], [y * (a + .035), .012], [y * (a + .038), .045], [y * (a + .012), .075]]), 0, yum(n / .3)), SARI, u, g);
        cizgi(x, [P(.3, .47 - .012 * c), P(.3, .43 - .02 * c)], ACIK, u, g); cizgi(x, [P(.265, .445 - .012 * c), P(.265, .415 - .02 * c)], SARI, u, g);
      }
    },
    // each pull: dashes run along the rope towards her, above and under it
    pull(x, P, u, f) {
      for (const t0 of [4, 27]) {
        const n = (f - t0) / 12; if (n <= 0 || n >= 1) continue; const c = yum(n), g = yum(n / .15) * (1 - yum((n - .7) / .3));
        for (const [a, b, l, renk] of [[.72, .052, .1, SARI], [.84, -.05, .085, ACIK], [.6, -.055, .07, SARI]]) { const p = a - .2 * c; cizgi(x, [P(p, .496 + b), P(p + l, .496 + b)], renk, u, g); }
      }
    },
    // the crate goes: lines stay behind its back edge, low down, and one glint at its top corner (or where the window ends before it, on a phone held upright: W, its right edge)
    push(x, P, u, f, W) {
      const n = (f - 22) / 18; if (n <= 0 || n >= 1) return; const g = yum(n / .15) * (1 - yum((n - .65) / .35)), c = cik(n), s = .345 + .03 * yum((f - 21) / 18);
      for (const [b, l, renk] of [[.33, .075, SARI], [.25, .1, ACIK], [.17, .065, SARI]]) cizgi(x, [P(s - .02, b), P(s - .02 - l * c, b)], renk, u, g);
      yildiz(x, [Math.min(P(s + .64, 0)[0], W - .075 * u), P(0, .655)[1]], u * .028 * Math.sin(Math.PI * n), Math.sin(Math.PI * n) ** .6);
    }
  };

  return englishKarakterOyunu.oyun({
    on: 'zbh', kim: 'zeynep', ad: 'Zeynep', kimlik: { malzeme: 'ahsap', hareket: 'canli' }, isik: 'sag', renkler: [BEYAZ, SARI, ACIK],
    kare: KARE, v: V, resim: RESIM, arka: 'bahce', yer: YER,
    efekt: EFEKT, esya: ESYA, alti: ALTI, esyalar: ['sehpa', 'sandik', 'kitap-ver', 'kitap-al', 'kitap-koy', 'halat']
  });
})();
englishOyunlar.motor('bahcede', englishBahcede);
