// Zeynep Göl Kenarında (Ada 10 · Duyular ve İletişim, 1. etap, golde: true; the owner, 1.1.2027): Zeynep on the stone path by the lake. She makes the eight words' moves (the owner's three videos,
// packed by tools/karakter_kes.py as karakter/zeynep-gol, played by karakter.js): see, hear, smell, talk, ask, answer, know, understand. Effects, drawn from the move's frame (EFEKT), only in her
// yellow and white.
//   1 (tanıtım): a word pressed: she makes the move, the word stands over her.   2 (sınama): Dinle ve seç, every word once; a missed one once more at the end.
//   englishGolde.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// Its code is shared (karakter-oyunu.js): here are its own effects and places; its look is its card's (colours, material, move: ust-bar.css, dugme.css and kimlik below).
const englishGolde = (() => {
  const V = 2, KARE = 'assets/images/english/karakter/zeynep-gol/', RESIM = n => 'assets/images/english/zeynep-gol/' + n + '.webp?v=1';
  const { sinir, yum, cik, egri, yay, kalem } = englishKarakterOyunu;

  // The two pictures, in their own px (tools/yerlestir.py). x, ust, alt: what must be seen; zeynep: [middle x, soles y, height]; isim: the word's middle
  const YER = {
    dik: { ad: 'dik', dolu: true, w: 1600, h: 2133, x: [360, 1240], ust: 560, alt: 1760, ufuk: 900, ufukOran: .45, zeynep: [800, 1690, 860], isim: [800, 705] },
    yatay: { ad: 'yatay', dolu: true, w: 1920, h: 1080, x: [300, 1660], ust: 170, alt: 1000, ufuk: 530, ufukOran: .45, zeynep: [980, 872, 500], isim: [980, 310] }
  };

  /* ---------- the effects ---------- */
  const SARI = '#FFC926', ACIK = '#FFE58A', BEYAZ = '#FFFFFF', KENAR = 'rgba(140, 84, 0, .6)';
  // every line has a thin honey edge under it: seen on the grass, the wall and the sky
  const { cizgi, yildiz } = kalem({ kenar: KENAR, en: [2, 108], kat: [1.6, 190], yildiz: [KENAR, 1.3, SARI] });
  // how strongly something is seen between two frames: comes in over g frames, goes over c
  const arada = (f, a, b, g = 4, c = 6) => yum((f - a) / g) * (1 - yum((f - b + c) / c));
  // a short line that goes out from [a, b] at an angle (0 right, 90 up), from r0 to r1
  const isin = (P, [a, b], aci, r0, r1) => { const t = aci * Math.PI / 180; return [P(a + r0 * Math.cos(t), b + r0 * Math.sin(t)), P(a + r1 * Math.cos(t), b + r1 * Math.sin(t))]; };
  // a full dot with the honey edge
  const nokta = (x, [p, q], r, renk, g) => { if (g <= .01 || r <= 0) return; x.globalAlpha = g; for (const [k, c] of [[r * 1.45, KENAR], [r, renk]]) { x.fillStyle = c; x.beginPath(); x.arc(p, q, k, 0, 7); x.fill(); } };
  // the question mark: its middle at P(a, b), boy its height; don: its slant
  function soru(x, P, u, a, b, boy, g, don = 0) {
    if (g <= .01 || boy <= 0) return;
    const [p, q] = P(a, b), h = boy * u, r = h * .26, k = h * .15; x.save(); x.globalAlpha = g; x.translate(p, q); x.rotate(don); x.lineCap = x.lineJoin = 'round';
    const ciz = (renk, en, n) => { x.strokeStyle = x.fillStyle = renk; x.lineWidth = en; x.beginPath(); x.arc(0, -h * .24, r, Math.PI * 1.08, Math.PI * 2.28); x.quadraticCurveTo(0, h * .02, 0, h * .19); x.stroke(); x.beginPath(); x.arc(0, h * .41, n, 0, 7); x.fill(); };
    ciz('#8C5400', k + h * .075, k * .62 + h * .038); ciz(SARI, k, k * .62); x.restore();
  }
  const pop = n => n < .6 ? 1.12 * cik(n / .6) : 1.12 - .12 * yum((n - .6) / .4);
  // P(a, b): a point from the middle of her soles, 1: her height; u: her height in px; f: the move's frame (20 a second)
  const EFEKT = {
    // her look goes out on both sides of her hands: three short rays a side, the middle one longer, and a small star; twice
    see(x, P, u, f) {
      for (const t0 of [13, 23]) {
        const n = (f - t0) / 11; if (n <= 0 || n >= 1) continue; const g = yum(n / .2) * (1 - yum((n - .6) / .4)), c = cik(n);
        for (const y of [-1, 1]) {
          for (const [aci, l, renk] of [[26, .05, ACIK], [0, .085, SARI], [-26, .05, ACIK]]) cizgi(x, isin(P, [y * .1, .765], y > 0 ? aci : 180 - aci, .11 + .035 * c, .11 + .035 * c + l * yum(n / .35)), renk, u, g, 1.1);
          yildiz(x, P(y * (.335 + .02 * c), .765), u * .02 * Math.sin(Math.PI * n), g);
        }
      }
    },
    // the sound comes from the side to the hand behind her ear: arcs that bulge towards it and get smaller, twice; gone before the hand comes down
    hear(x, P, u, f) {
      for (const t0 of [9, 17]) for (let i = 0; i < 3; i++) {
        const n = (f - t0 - i * 2.4) / 11; if (n <= 0 || n >= 1) continue; const c = yum(n), a = .4 - .235 * c, h = .085 - .05 * c;
        cizgi(x, egri(yay(P, [[a + h * .55, .745 + h], [a - h * .15, .745 + h * .5], [a - h * .15, .745 - h * .5], [a + h * .55, .745 - h]])), [SARI, ACIK, BEYAZ][i], u, yum(n / .2) * (1 - yum((n - .78) / .22)), 1.1);
      }
    },
    // the flower's scent: curls rise beside her face, never across it (a line under the nose was a moustache), one on each side, then a second, outer one; a white dot goes ahead of each
    smell(x, P, u, f) {
      for (const [y, t0, d, renk] of [[-1, 12, 0, SARI], [1, 14, 0, SARI], [-1, 17, .06, ACIK], [1, 19, .06, ACIK]]) {
        const n = (f - t0) / 17; if (n <= 0 || n >= 1) continue; const g = yum(n / .12) * (1 - yum((n - .72) / .28)), j = sinir(n * 1.5), i = sinir((n - .45) / .55) * .8;
        const yer = t => P(y * (.185 + d + .02 * t + (.012 + .016 * t) * Math.sin(t * 9.5)), .655 + .25 * t);
        cizgi(x, Array.from({ length: 49 }, (_, k) => yer(i + (j - i) * k / 48)), renk, u, g);
        nokta(x, yer(Math.min(1.14, j + .12)), u * .0075, BEYAZ, g);
      }
    },
    // her words go out beside her mouth: dots in a row with a short line over and under them, in three beats
    talk(x, P, u, f) {
      for (const t0 of [17, 25, 33]) {
        const n = (f - t0) / 11; if (n <= 0 || n >= 1) continue; const c = cik(n), g = yum(n / .18) * (1 - yum((n - .6) / .4));
        for (const aci of [27, -27]) cizgi(x, isin(P, [.05, .69], aci, .135 + .05 * c, .2 + .06 * c), SARI, u, g);
        for (let i = 0; i < 3; i++) { const k = yum((n - i * .13) / .2); nokta(x, P(.185 + i * .045 + .035 * c, .69), u * (.0095 + .002 * i) * k, SARI, g); }
      }
    },
    // one question mark over her open hand: it pops up, sways, rises a little and is gone
    ask(x, P, u, f) { const g = arada(f, 13, 45, 3, 7); if (g > 0) soru(x, P, u, -.285, .76 + .06 * yum((f - 15) / 28), .15 * pop((f - 13) / 7), g, .1 * Math.sin((f - 15) * .32) * (1 - yum((f - 32) / 8))); },
    // the same question mark is there; her hands open and it breaks into stars, a star rises from each palm
    answer(x, P, u, f) {
      if (f < 17) soru(x, P, u, -.285, .8, .13 * pop((f - 1) / 6) * (1 + .12 * yum((f - 13) / 4)), yum((f - 1) / 3) * (1 - yum((f - 14) / 3)));
      const n = (f - 14) / 14; if (n > 0 && n < 1) for (let i = 0; i < 6; i++) { const t = (i * 60 + 18) * Math.PI / 180, r = .03 + .085 * cik(n); yildiz(x, P(-.285 + r * Math.cos(t), .8 + r * Math.sin(t)), u * (i % 2 ? .016 : .023) * (1 - .45 * n), yum(n / .1) * (1 - yum((n - .55) / .45)), i % 2 ? BEYAZ : SARI); }
      const m = (f - 17) / 15; if (m > 0 && m < 1) for (const y of [-1, 1]) for (const [a, b, r, s] of [[.215, .6, .024, 0], [.26, .575, .015, .15]]) { const k = sinir((m - s) / (1 - s)); yildiz(x, P(y * a, b + .05 * cik(k)), u * r * Math.sin(Math.PI * k) ** .7, Math.sin(Math.PI * k) ** .6); }
    },
    // where her finger touches her temple three stars twinkle one after the other, two short sparks between them
    know(x, P, u, f) {
      for (const [a, b, r, t0] of [[-.2, .885, .034, 21], [-.262, .835, .021, 23], [-.235, .955, .019, 25]]) { const n = (f - t0) / 14; if (n <= 0 || n >= 1) continue; yildiz(x, P(a, b), u * r * (n < .3 ? pop(n / .3) : .92 + .08 * Math.cos((n - .3) * 18)), yum(n / .12) * (1 - yum((n - .75) / .25))); }
      const n = (f - 22) / 10; if (n > 0 && n < 1) for (const aci of [118, 176]) cizgi(x, isin(P, [-.15, .83], aci, .05 + .03 * cik(n), .085 + .035 * cik(n)), ACIK, u, yum(n / .2) * (1 - yum((n - .5) / .5)));
    },
    // the light goes on beside her head as her eyes open: a round bulb, rays round it that beat once
    understand(x, P, u, f) {
      const g = arada(f, 11, 31, 2, 5); if (g <= 0) return;
      const [p, q] = P(-.245, .935), r = .047 * u * pop((f - 11) / 6), yak = yum((f - 12) / 3), vur = 1 + .18 * Math.sin(Math.PI * sinir((f - 18) / 7));
      x.save(); x.translate(p, q); x.lineCap = x.lineJoin = 'round';
      x.globalAlpha = g * .5 * yak; const h = x.createRadialGradient(0, 0, r * .6, 0, 0, r * 2.3 * vur); h.addColorStop(0, '#FFF3B8'); h.addColorStop(1, 'rgba(255, 229, 138, 0)'); x.fillStyle = h; x.beginPath(); x.arc(0, 0, r * 2.3 * vur, 0, 7); x.fill();
      x.globalAlpha = g; x.fillStyle = '#FFF0A8'; x.strokeStyle = '#8C5400'; x.lineWidth = Math.max(1.4, u / 190);
      x.beginPath(); x.arc(0, 0, r, Math.PI * .7, Math.PI * 2.3); x.quadraticCurveTo(r * .42, r * 1.05, r * .38, r * 1.3); x.lineTo(-r * .38, r * 1.3); x.quadraticCurveTo(-r * .42, r * 1.05, r * Math.cos(Math.PI * .7), r * Math.sin(Math.PI * .7)); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = BEYAZ; x.beginPath(); x.ellipse(-r * .35, -r * .35, r * .2, r * .3, .6, 0, 7); x.fill();
      x.strokeStyle = '#C98A12'; x.beginPath(); x.moveTo(-r * .25, r * .85); x.lineTo(-r * .2, r * .1); x.lineTo(0, r * .35); x.lineTo(r * .2, r * .1); x.lineTo(r * .25, r * .85); x.stroke();
      x.strokeStyle = '#8C5400'; x.lineWidth *= 1.5; for (const k of [1.5, 1.72]) { x.beginPath(); x.moveTo(-r * .3, r * k); x.lineTo(r * .3, r * k); x.stroke(); } x.restore();
      for (let i = 0; i < 7; i++) { const t = (-30 + i * 40) * Math.PI / 180, a = r * 1.5 * vur, b = a + r * (i % 2 ? .42 : .65) * yak; cizgi(x, [[p + a * Math.cos(t), q - a * Math.sin(t)], [p + b * Math.cos(t), q - b * Math.sin(t)]], i % 2 ? ACIK : SARI, u, g * yak); }
    }
  };

  return englishKarakterOyunu.oyun({
    on: 'zgk', kim: 'zeynep', ad: 'Zeynep', kimlik: { malzeme: 'su', hareket: 'su' }, isik: 'sol', renkler: [BEYAZ, SARI, ACIK],
    kare: KARE, v: V, resim: RESIM, arka: 'gol', yer: YER, efekt: EFEKT
  });
})();
englishOyunlar.motor('golde', englishGolde);
