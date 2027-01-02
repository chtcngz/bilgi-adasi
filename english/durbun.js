// Dürbünle Doğa Keşfi (by day) and Gece Manzarası (by night) (Ada 11 · Doğadaki Yerler, 1. and 2. etap; the owner's pictures, design and yes, 2.1.2027): one wide view from a wooden terrace
// looked at through binoculars. One file for both etaps: which one it is, is told by the words (moon: the night); each etap has its one picture.
// What is pressed is the place itself, the whole forest, the whole sea, in its own shape (SEKIL); no rings (the owner, 2.1.2027: "çizilen yuvarlaklar hoş görünmüyor").
// Tanıtım: a word (or its place in the view) pressed → the place lights up in its own shape, the view comes near in .55 s inside two round lenses, the word stands under them until the next
// touch. A touch on the scene → the wide view again.
// Sınama: the view alone, without buttons. Right: the lenses with a green rim, ~3 s; wrong: the pressed place pink with its own name on it, ~1.7 s, no lens; two wrong: the right place shines gold.
//   englishDurbun.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// .db-dunya is what the camera moves: the picture, the shapes on it and the unseen buttons (.db-yer: for the keyboard and the trials; they stand on each place's middle).
// işaretsiz: bütün sahne tek resim, ayrı figür ya da eşya yok
const englishDurbun = (() => {
  const V = '?v=1', RESIM = n => 'assets/images/english/durbun/' + n + '.webp' + V;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Duyduğun yeri bul!', soyle: 'Duyduğun yeri bul!' };

  // the picture, upright and wide, in its own pixels. x, ust, alt: what must be seen; yer: a word's middle; yakin: how near (_: the others); yildiz: the stars that can be pressed
  const YER = {
    dik: { ad: 'dik', w: 1688, h: 3451, x: [90, 1665], ust: 110, alt: 2470, dolu: true, top: 354,
      yer: { mountain: [315, 1005], forest: [225, 1590], river: [750, 1650], island: [1395, 1395], sea: [1440, 1665], sun: [1226, 478], lake: [450, 2325], beach: [1275, 2235], sky: [810, 600], moon: [1252, 502], star: [566, 332] },
      yakin: { _: 1.9, island: 2.35, star: 3, sun: 2.2, moon: 2.2 }, yildiz: [[566, 330], [929, 680], [1526, 314], [111, 812], [1017, 349], [463, 262], [380, 768]] },
    yatay: { ad: 'yatay', w: 2800, h: 1925, x: [84, 2618], ust: 224, alt: 1344, dolu: true, top: 330,
      yer: { mountain: [532, 518], forest: [350, 854], river: [1190, 924], island: [2282, 742], sea: [2380, 1008], sun: [1946, 360], lake: [798, 1225], beach: [1862, 1232], sky: [1652, 469], moon: [1946, 378], star: [496, 255] },
      yakin: { _: 1.9, star: 3 }, yildiz: [[496, 255], [1265, 229], [1646, 470], [156, 227], [2231, 292], [365, 331], [1693, 270], [2133, 189], [1084, 482], [2301, 386], [2147, 537], [1121, 209]] }
  };
  // each place's own outline, found in the day's picture (the two pictures lie on each other to the pixel); in front first
  const SEKIL = {
    dik: {
      sun: 'M1223 586l-5 9 0 22 2 10 6 2 5 -11 0 -25 -5 -7zM1276 574l-2 7 6 14 8 12 9 5 2 -8 -8 -19 -9 -11zM1169 570l-7 1 -10 13 -7 16 0 7 3 1 5 -3 9 -11 9 -17zM1317 535l0 6 11 10 17 9 9 0 0 -5 -11 -11 -17 -10 -6 -1zM1131 529l-6 -1 -17 7 -16 15 3 3 5 0 15 -6 16 -11zM1334 480l3 6 9 2 22 0 11 -4 -5 -6 -16 -3 -15 0zM1074 476l3 4 11 3 25 0 6 -5 -3 -5 -13 -3 -20 1zM1359 406l-13 2 -18 9 -7 6 0 7 10 0 19 -10 10 -9zM1097 400l1 6 17 14 13 6 7 -3 -2 -6 -14 -11 -15 -7zM1220 391l-22 4 -16 7 -26 22 -6 8 -10 24 -2 32 4 19 6 14 19 24 27 16 12 4 22 2 18 -2 17 -6 16 -9 16 -15 11 -17 7 -20 1 -27 -3 -17 -9 -21 -18 -21 -22 -14 -12 -4zM1308 350l-5 2 -14 16 -7 14 2 6 8 -2 9 -11 10 -22zM1153 347l-1 8 7 16 9 12 6 1 1 -9 -6 -14 -12 -14zM1231 328l-4 0 -5 16 1 22 4 5 5 -2 3 -8 0 -20z',
      moon: 'M1212 336l-17 3 3 5 13 2 3 6 6 0 14 12 0 4 6 4 1 4 4 0 7 9 1 7 4 2 7 16 -1 9 3 6 1 26 -2 24 -3 4 -2 13 -12 4 -8 8 3 5 0 11 -9 13 -11 9 -1 4 -5 0 -2 4 -5 0 -24 11 -13 2 -2 4 -26 1 -15 -3 -14 -9 -8 0 -21 -14 1 10 3 1 0 7 6 10 3 0 5 6 0 6 9 6 0 5 4 4 5 0 4 8 6 5 8 2 3 5 12 7 39 13 55 1 23 -6 31 -15 25 -19 21 -24 13 -23 9 -24 4 -29 -2 -1 1 -31 -1 -7 -4 -4 -2 -19 -6 -7 -2 -13 -4 -3 0 -5 -7 -11 -4 -2 0 -3 -5 -1 -6 -12 -6 -1 -15 -12 -5 -8 -10 -2 -1 -4 -6 0 -1 -4 -11 -3 -3 -4 -14 0 -22 -5z',
      island: 'M1615 1441l-35 -21 -29 -7 -12 -9 -6 -16 -12 -1 -4 -11 -29 -3 12 -45 9 2 12 31 7 -4 4 -27 22 9 -2 -16 -11 -20 18 -2 1 -6 -16 -10 -33 5 -3 -12 -12 -13 -22 -2 12 21 -24 1 -14 9 1 7 20 2 -12 21 -2 15 25 -16 8 1 -14 39 -23 -2 -6 -10 -15 -5 -8 -11 -14 -1 -28 16 -7 14 -33 -6 -10 12 -8 0 -15 -43 15 2 19 11 -10 -33 20 -3 -2 -8 -13 -8 -18 -1 2 -18 -21 6 -10 19 -14 -4 -28 4 -7 6 1 6 17 1 1 7 -12 15 -2 23 6 -1 11 -15 8 0 3 21 10 10 10 -28 6 0 9 38 -6 5 -27 0 -4 8 -9 2 -5 16 -35 9 -48 26 0 8 39 14 88 8 10 13 14 6 81 7 51 -3 46 -21 74 -9 32 -14z',
      river: 'M899 1698l-30 -33 -79 -43 -37 -13 -148 -35 -52 -27 -13 -19 6 -23 19 -16 55 -28 18 -18 0 -7 -17 -19 -24 -8 -4 7 5 21 -6 11 -18 16 -29 10 -56 32 -17 20 1 13 16 17 15 3 13 17 84 33 16 -8 13 15 117 32 34 26 18 23 2 22 -13 23 -42 32 -65 24 -62 14 -62 31 -16 15 -6 30 -11 13 -99 38 -72 13 -141 2 -103 31 -109 9 0 110 74 -23 48 -6 55 -22 95 -3 26 -28 28 -12 26 10 22 17 14 0 61 -13 57 -25 76 -19 52 -34 13 -56 48 -40 26 -5 68 -26 86 -52 27 -37 2 -14z',
      lake: 'M0 2211l0 216 31 17 15 -6 12 17 42 10 14 -11 7 16 17 7 9 14 91 25 12 -2 1 -24 7 -7 14 5 4 22 64 19 44 -5 34 9 118 -7 16 -6 48 5 68 -10 33 -14 29 -1 26 -10 30 -21 13 -30 29 8 29 -13 26 -19 22 -40 -6 -36 -36 -36 -53 -26 -87 -21 -32 -13 -20 -18 0 -12 11 -23 -7 -12 -43 -20 -49 -10 -148 -10 -103 2 -58 13 -65 30 -90 11 -14 7 -7 -6 -1 -11 -11 -3z',
      beach: 'M833 2051l-13 31 3 18 34 37 8 15 21 17 50 24 35 4 17 15 17 3 45 23 31 25 12 30 16 20 1 17 -14 22 -21 12 0 14 12 24 19 9 7 9 86 42 16 15 37 0 28 12 60 2 20 7 14 16 28 11 39 27 66 4 68 19 11 -2 2 -24 12 -10 10 2 15 14 17 1 11 9 34 -10 0 -260 -54 -9 -38 -12 -70 -1 -47 -10 -48 -23 -10 -11 -11 -26 -40 -25 -165 -35 -40 -20 -11 -16 -3 -30 -59 -38 -23 -25 -5 -29 19 -31 30 -26 62 -36 29 -27 31 -9 1 -8 -31 -1 -40 9 -28 13 -75 15 -46 20 -43 12 -25 17 -5 30 -9 14 -68 40z',
      forest: 'M0 1943l61 -1 121 -34 28 3 8 -6 46 0 16 -8 31 -2 11 -12 55 -8 0 -9 -22 -5 -1 -48 18 -3 17 -10 15 1 1 7 8 2 20 -2 1 6 21 -7 33 6 32 -4 12 -9 0 -8 -14 -14 1 -9 53 -1 10 -5 5 -10 7 -1 4 -14 36 -1 23 -10 0 -10 -8 -9 2 -18 -10 -12 1 -18 -7 -8 0 -14 -15 -34 -8 0 -16 31 0 17 -11 21 -9 1 -7 -16 -14 -2 -7 -10 -11 -1 0 -15 -8 -18 -6 -3 -3 -21 -18 -29 -8 0 -5 6 -3 14 -10 6 -2 12 -9 3 -4 10 -8 0 -5 -8 -5 -39 -14 -34 -9 0 -14 32 -7 43 -10 13 -8 0 1 -18 -15 -22 1 -17 -10 -16 1 -17 -17 -35 -1 -16 34 -2 4 -8 81 -6 9 -8 24 -4 7 -13 23 2 10 -4 6 -7 -5 -13 1 -17 56 12 11 -1 0 -18 62 2 23 -9 23 6 1 -12 71 -10 1 -13 8 -6 36 0 12 -9 38 0 17 -10 20 -1 3 -9 -12 -11 -15 -5 0 -12 103 -14 0 -8 -56 -23 -23 1 -52 -20 -27 -4 -10 -12 -9 0 -18 -11 -14 0 -10 5 -28 1 -6 7 -33 1 -8 7 -1 17 -26 5 -8 10 -29 -9 -6 14 -29 3 -7 -6 -17 2 -8 20 -20 0 -3 6 -13 1 -12 17 -19 -1 -3 8 -18 0 -4 6 -12 0 -6 11 -8 0 -5 -19 -20 4 -2 -9 -13 -10 -7 -22 -8 0 -6 14 -12 0 -4 -12 -8 0 -4 9 -28 5 -3 -10 -10 -1 -18 -16 -16 -1 -11 -14 -3 -14 -8 0 -3 9 -12 2 -4 12 -9 0 -3 8 -8 0 -11 -7 -12 -39 -8 0 -7 18 -22 -4 -3 -13 -8 0 -4 8 -10 0 -1 -7 -7 -2 -2 -19 -9 -16 -8 0 -6 20 -17 11 -11 0 -7 -8 -4 -18 -8 0 -9 25 -28 -6 -6 13 -17 -1z',
      mountain: 'M0 1007l0 203 7 6 9 -1 7 -16 8 0 4 10 15 0 10 -29 9 1 9 32 10 0 2 -6 11 0 11 -31 9 -1 13 40 7 6 8 0 5 -11 8 0 3 15 9 6 14 0 5 -21 9 -1 13 41 7 7 22 -5 2 -10 13 -1 4 -16 9 -1 4 17 14 18 13 0 7 8 20 5 3 10 25 0 6 -13 10 0 5 13 9 0 6 -16 10 -1 1 13 5 3 0 9 7 2 1 11 17 3 2 -5 8 0 5 18 25 -7 4 -6 18 1 4 -11 19 2 10 -15 13 0 4 -9 19 4 6 -18 10 -1 3 -9 8 0 9 12 24 -3 8 -20 9 -1 6 15 10 0 13 -13 27 -2 -4 -19 11 -7 33 -1 4 -6 40 -7 28 4 7 9 13 1 4 8 27 4 17 10 23 3 12 7 23 -1 7 7 11 0 41 18 137 -11 -5 -12 -35 -18 -34 -5 -27 -12 -43 -38 -45 -17 -60 -48 -22 -5 -46 13 -37 -4 -64 -49 -34 -36 -32 -13 -35 -28 -10 0 -26 15 -25 7 -24 21 -44 11 -46 -53 -34 -64 -30 -14 -36 -44 -20 -16 -24 8 -32 33 -39 23 -33 47 -34 36 -25 -1 -64 -25z',
      sea: 'M1007 1179l0 10 27 20 26 11 31 5 39 20 5 10 -8 5 -43 5 -73 2 -24 13 -93 12 -2 7 28 18 47 11 39 29 2 6 -67 23 -69 12 -37 27 -49 14 -30 24 -4 10 4 15 69 35 16 28 29 15 74 10 73 26 8 -1 13 -17 30 1 30 26 3 13 12 10 5 18 93 21 21 0 49 28 15 17 12 27 47 42 12 -1 24 -23 14 -2 52 30 0 6 -11 6 -53 0 -2 8 17 5 5 12 -12 20 -26 10 -14 1 -22 -8 -11 9 -63 4 -24 -9 -38 12 -29 27 -62 36 -31 27 -17 33 6 24 21 23 61 40 4 8 -1 23 9 13 40 20 165 35 42 27 19 35 48 23 47 10 70 1 41 13 51 8 0 -1115zM1615 1441l-35 -21 -29 -7 -12 -9 -6 -16 -12 -1 -4 -11 -29 -3 12 -45 9 2 12 31 7 -4 4 -27 22 9 -2 -16 -11 -20 18 -2 1 -6 -16 -10 -33 5 -3 -12 -12 -13 -22 -2 12 21 -24 1 -14 9 1 7 20 2 -12 21 -2 15 25 -16 8 1 -14 39 -23 -2 -6 -10 -15 -5 -8 -11 -14 -1 -28 16 -7 14 -33 -6 -10 12 -8 0 -15 -43 15 2 19 11 -10 -33 20 -3 -2 -8 -13 -8 -18 -1 2 -18 -21 6 -10 19 -14 -4 -28 4 -7 6 1 6 17 1 1 7 -12 15 -2 23 6 -1 11 -15 8 0 3 21 10 10 10 -28 6 0 9 38 -6 5 -27 0 -4 8 -9 2 -5 16 -35 9 -48 26 0 8 39 14 88 8 10 13 14 6 81 7 51 -3 46 -21 74 -9 32 -14z',
      sky: 'M0 0l0 1005 70 -38 59 24 29 0 30 -31 35 -49 36 -21 39 -38 19 -6 24 18 32 40 33 17 36 66 47 50 36 -10 29 -22 58 -22 34 26 36 16 32 34 62 48 18 6 22 0 44 -12 16 1 20 11 45 38 57 25 689 0 0 -1176zM1223 586l-5 9 0 22 2 10 6 2 5 -11 0 -25 -5 -7zM1276 574l-2 7 6 14 8 12 9 5 2 -8 -8 -19 -9 -11zM1169 570l-7 1 -10 13 -7 16 0 7 3 1 5 -3 9 -11 9 -17zM1317 535l0 6 11 10 17 9 9 0 0 -5 -11 -11 -17 -10 -6 -1zM1131 529l-6 -1 -17 7 -16 15 3 3 5 0 15 -6 16 -11zM1334 480l3 6 9 2 22 0 11 -4 -5 -6 -16 -3 -15 0zM1074 476l3 4 11 3 25 0 6 -5 -3 -5 -13 -3 -20 1zM1359 406l-13 2 -18 9 -7 6 0 7 10 0 19 -10 10 -9zM1097 400l1 6 17 14 13 6 7 -3 -2 -6 -14 -11 -15 -7zM1220 391l-22 4 -16 7 -26 22 -6 8 -10 24 -2 32 4 19 6 14 19 24 27 16 12 4 22 2 18 -2 17 -6 16 -9 16 -15 11 -17 7 -20 1 -27 -3 -17 -9 -21 -18 -21 -22 -14 -12 -4zM1308 350l-5 2 -14 16 -7 14 2 6 8 -2 9 -11 10 -22zM1153 347l-1 8 7 16 9 12 6 1 1 -9 -6 -14 -12 -14zM1231 328l-4 0 -5 16 1 22 4 5 5 -2 3 -8 0 -20z' },
    yatay: {
      sun: 'M1945 443l-4 1 -3 5 0 22 5 7 4 -2 3 -11 -1 -19zM1988 433l-1 6 3 7 14 17 4 0 1 -7 -6 -12 -10 -12zM1895 431l-4 -1 -7 6 -10 17 1 6 7 -2 15 -20zM2025 403l0 4 11 9 16 7 6 -2 -7 -9 -22 -11zM1863 399l-9 -1 -21 10 -4 7 8 1 24 -11zM2040 358l0 5 7 3 23 0 9 -4 -4 -4 -11 -2zM1813 356l4 5 30 1 4 -3 0 -3 -5 -3 -18 -1zM2062 303l-14 1 -15 8 -5 8 9 1 21 -11zM1832 298l1 4 12 10 11 5 9 -1 -4 -7 -19 -11zM1928 292l-28 11 -19 17 -11 21 -2 11 2 23 10 21 24 21 30 10 33 -2 23 -10 19 -17 12 -24 0 -29 -11 -24 -8 -9 -17 -12 -23 -8zM2017 259l-5 1 -10 10 -6 10 -1 5 2 3 6 -2 7 -7 9 -16zM1881 256l1 12 9 13 9 5 1 -7 -4 -8 -12 -15zM1948 241l-4 3 -2 6 0 20 3 5 4 0 4 -11 -1 -17z',
      moon: 'M1906 250l-12 4 28 12 6 5 1 4 4 1 0 4 5 2 0 5 6 3 3 12 4 1 3 20 3 1 1 20 -4 8 0 9 -7 14 -6 1 -5 8 4 3 0 6 -4 1 -2 5 -11 11 -11 6 -1 4 -6 3 -9 0 -1 3 -6 2 -9 -1 -1 3 -32 -2 -5 -2 -1 -3 -14 -3 -1 -4 -6 0 -9 -8 0 -2 2 10 3 1 8 21 17 15 1 4 4 0 1 4 7 2 8 8 7 0 18 7 1 3 7 -1 1 3 43 2 21 -5 22 -9 15 -10 18 -17 14 -20 9 -20 0 -7 3 -5 -1 -12 3 -1 0 -22 -3 -2 -4 -29 -8 -17 -15 -21 -8 -5 -5 -7 -3 0 -2 -4 -27 -15 -27 -7 -29 2z',
      island: 'M2538 783l-41 -22 -31 -6 -17 -12 -4 -14 -13 -1 -9 -13 -25 3 -7 -5 1 -15 14 -31 10 1 14 34 11 -12 1 -24 26 13 -1 -17 -12 -22 18 -3 2 -5 -22 -12 -34 5 -3 -11 -12 -13 -26 -5 -3 5 9 7 1 11 -24 2 -18 13 0 4 24 2 -11 20 -3 17 6 1 21 -14 11 0 -15 42 -29 -7 -3 -7 -19 -5 -5 -10 -18 -5 -21 14 -11 0 -13 16 -35 -6 -17 14 -8 1 -15 -44 10 -1 16 13 11 2 -2 -20 -9 -18 22 -2 0 -6 -10 -9 -27 -4 6 -18 -27 5 -13 21 -17 -4 -31 3 -12 15 23 0 1 7 -15 19 -2 22 6 1 18 -20 7 0 5 27 11 6 6 -24 12 -4 11 42 -34 0 -11 12 -11 2 -5 14 -91 32 -6 12 38 14 102 8 37 21 100 7 52 -3 49 -20 86 -9 46 -17z',
      river: 'M1370 932l-5 -8 -22 -11 -88 -21 -290 -35 -2 6 12 15 208 23 49 17 7 6 1 9 -22 15 -50 13 -240 31 -34 11 -20 21 -51 9 -141 15 -214 1 -233 34 -235 15 0 57 81 -11 21 -8 90 -3 23 -12 50 4 147 -23 33 -10 113 0 27 -15 28 -8 28 4 33 14 272 -26 65 -17 15 -24 16 -9 54 -15 121 -13 114 -25 29 -12zM1053 797l-22 -11 -64 -11 1 7 30 11 2 7 -6 8 -118 32 -4 9 19 11 34 5 33 -33 87 -24z',
      lake: 'M256 1230l2 7 17 12 132 35 76 12 12 16 92 15 8 -3 2 -19 9 -7 31 19 51 10 110 2 99 -8 45 4 107 -6 27 -9 52 -3 42 -16 8 -14 33 4 52 -9 20 -10 9 -14 -9 -18 -44 -19 -185 -31 -8 -12 9 -17 -19 -9 -153 -14 -243 2 -84 21 -87 7 -9 -4 0 -14 -8 -3 -22 26 -55 9 -72 23 -39 21z',
      beach: 'M1343 1133l1 7 15 12 54 26 80 16 27 -1 123 35 15 10 10 18 -5 12 -19 11 9 22 32 13 111 22 24 11 10 18 721 1 11 -26 39 -2 22 12 6 25 19 3 17 -7 15 -23 20 9 30 1 26 -16 21 -4 -11 -20 -28 -11 -7 2 -6 22 -89 -2 -26 -12 -30 -6 -102 1 -119 -21 -224 -21 -85 -20 -44 -20 -43 -2 -54 -21 -17 3 -17 -12 -34 -8 -11 -9 -27 0 -71 -13 -26 -15 -15 -16 -57 -21 -29 -19 -1 -15 10 -11 57 -24 62 -19 27 -15 3 -7 -4 -2 -252 39 -25 10 -12 22 -96 31z',
      forest: 'M0 1050l86 2 7 -5 29 2 65 -9 76 -2 118 -18 0 -8 -17 -1 -3 -33 27 -6 26 5 2 6 44 2 0 24 24 0 1 -25 22 2 1 -5 48 -6 -3 12 -40 12 -3 13 47 7 122 -9 -4 -18 12 0 1 11 35 6 95 -7 -4 -20 32 -3 -1 -24 19 0 1 10 9 1 5 -1 1 -8 21 -2 21 -9 3 -11 11 0 1 14 16 -1 1 -12 32 -2 -1 -27 -9 -8 0 -11 -22 -21 -8 0 -2 22 -23 2 -6 7 -8 0 -12 -16 -35 -9 -9 -22 -29 0 -2 5 -8 0 -10 -10 -11 -3 0 -8 12 -4 9 -14 48 -9 12 -30 23 8 2 -18 51 -3 64 7 106 -1 5 13 33 -1 1 -19 84 -2 2 -7 156 -14 0 -19 -46 3 -25 -11 -19 3 -18 -4 -6 -8 -14 5 -25 -2 -10 -8 -11 0 -8 -9 -16 1 -5 7 -43 -8 -64 8 -22 -6 -7 8 -16 4 -23 0 -7 -5 -23 3 -9 12 -22 -2 -34 16 -24 -1 -7 7 -19 -2 -31 14 -27 2 -6 -6 -13 0 -8 -15 -22 8 -7 -9 -16 -3 -12 -18 -11 1 -9 10 -18 -1 -3 -8 -10 0 -6 9 -27 -1 -18 -27 -8 0 -16 17 -40 -5 -18 -20 -10 -1 -6 11 -17 0 -3 6 -31 6 -13 -10 -8 -17 -8 0 -5 10 -15 0 -7 9 -28 6 -12 -7 -14 -27 -8 0 -9 14 -27 -3 -4 -10 -11 0 -4 8 -9 0 -5 -7 -8 -1 -5 -16 -10 -9 -9 0 -12 20 -15 0 -3 4 -13 0 -15 -21 -9 0 -12 19 -20 1 -5 -6 -9 0 -8 9 -13 0 -16 -29 -8 0 -8 12 -8 0 -4 -6 -16 -1 -7 -19 -8 0 -7 12 -12 0 -5 -12 -8 0 -6 10 -17 -1z',
      mountain: 'M0 554l0 82 16 0 6 -12 9 0 6 13 10 0 8 -13 9 0 6 19 28 7 8 -14 8 0 17 33 10 0 11 -12 8 0 9 10 14 0 14 -23 9 0 16 22 11 0 3 -4 15 0 12 -22 9 -1 13 13 5 17 8 0 3 5 23 -9 6 13 24 3 11 -17 8 0 16 30 11 6 26 -6 7 -9 15 0 6 -11 8 0 10 19 12 9 29 -5 4 -9 17 0 6 -11 8 0 21 24 38 4 7 -3 9 -15 9 0 10 14 0 8 12 6 22 0 7 -9 10 -1 4 11 16 0 10 -11 11 -1 5 12 6 0 2 7 30 11 6 -8 8 0 9 17 18 4 27 -2 31 -14 19 2 7 -7 22 2 16 -10 13 0 7 -7 22 2 7 -9 11 0 6 -6 15 5 34 0 11 -12 9 0 4 6 21 0 7 -5 46 -3 43 8 10 -3 2 -7 8 0 11 14 12 0 8 6 24 1 5 -6 9 0 8 12 23 2 12 -4 16 11 150 -6 44 -10 80 -1 -1 -9 -54 -6 -11 -10 -42 -10 -51 -21 -60 -11 -84 -34 -27 -3 -75 11 -50 -6 -87 -35 -36 -26 -47 -10 -43 -21 -90 17 -36 16 -54 8 -17 -17 -45 -26 -49 -52 -48 -14 -45 -33 -23 -11 -32 4 -52 30 -52 16 -39 34 -50 31 -39 -2 -64 -18 -19 0 -127 45z',
      sea: 'M1221 816l1 8 9 5 80 17 23 12 115 7 48 8 28 -3 11 -14 33 -20 42 0 29 16 24 29 16 6 127 16 35 13 23 24 26 10 11 11 20 9 40 -19 26 3 23 15 1 10 -7 7 -48 0 -15 15 -39 4 -12 7 -66 2 -27 -5 -36 5 -29 16 -62 19 -63 29 -2 17 9 9 76 31 15 16 26 15 71 13 26 0 11 9 35 8 17 12 17 -3 54 21 45 3 44 20 83 19 224 21 66 15 53 6 102 -1 30 6 28 13 84 1 5 -5 1 -14 7 -5 41 16 23 -6 0 -649 -1269 2 3 7 17 4 12 9 62 8 6 6 -12 6 -78 1 -46 10 -87 4 -6 6 8 7 59 5 36 13 7 7 -5 5 -151 15 -37 13 -51 5zM2538 783l-41 -22 -31 -6 -17 -12 -4 -14 -13 -1 -9 -13 -25 3 -7 -5 1 -15 14 -31 10 1 14 34 11 -12 1 -24 26 13 -1 -17 -12 -22 18 -3 2 -5 -22 -12 -34 5 -3 -11 -12 -13 -26 -5 -3 5 9 7 1 11 -24 2 -18 13 0 4 24 2 -11 20 -3 17 6 1 21 -14 11 0 -15 42 -29 -7 -3 -7 -19 -5 -5 -10 -18 -5 -21 14 -11 0 -13 16 -35 -6 -17 14 -8 1 -15 -44 10 -1 16 13 11 2 -2 -20 -9 -18 22 -2 0 -6 -10 -9 -27 -4 6 -18 -27 5 -13 21 -17 -4 -31 3 -12 15 23 0 1 7 -15 19 -2 22 6 1 18 -20 7 0 5 27 11 6 6 -24 12 -4 11 42 -34 0 -11 12 -11 2 -5 14 -91 32 -6 12 38 14 102 8 37 21 100 7 52 -3 49 -20 86 -9 46 -17z',
      sky: 'M0 0l0 552 65 -10 132 -46 83 18 36 2 49 -29 41 -35 55 -18 53 -30 27 -3 25 11 48 34 45 13 48 51 67 44 50 -8 40 -17 81 -16 34 16 59 15 28 21 100 41 47 5 91 -10 92 35 63 12 45 16 603 0 13 -17 -17 -3 -3 -5 4 -6 18 -8 24 0 8 -14 11 1 20 -9 12 3 0 15 18 2 13 9 -1 9 -16 4 9 18 130 1 14 -22 -17 -4 -1 -9 16 -9 19 -2 2 -7 -7 -10 3 -5 24 1 19 -5 8 6 3 21 25 1 15 9 -2 8 -13 5 15 22 326 0 0 -664zM1945 443l-4 1 -3 5 0 22 5 7 4 -2 3 -11 -1 -19zM1988 433l-1 6 3 7 14 17 4 0 1 -7 -6 -12 -10 -12zM1895 431l-4 -1 -7 6 -10 17 1 6 7 -2 15 -20zM2025 403l0 4 11 9 16 7 6 -2 -7 -9 -22 -11zM1863 399l-9 -1 -21 10 -4 7 8 1 24 -11zM2040 358l0 5 7 3 23 0 9 -4 -4 -4 -11 -2zM1813 356l4 5 30 1 4 -3 0 -3 -5 -3 -18 -1zM2062 303l-14 1 -15 8 -5 8 9 1 21 -11zM1832 298l1 4 12 10 11 5 9 -1 -4 -7 -19 -11zM1928 292l-28 11 -19 17 -11 21 -2 11 2 23 10 21 24 21 30 10 33 -2 23 -10 19 -17 12 -24 0 -29 -11 -24 -8 -9 -17 -12 -23 -8zM2017 259l-5 1 -10 10 -6 10 -1 5 2 3 6 -2 7 -7 9 -16zM1881 256l1 12 9 13 9 5 1 -7 -4 -8 -12 -15zM1948 241l-4 3 -2 6 0 20 3 5 4 0 4 -11 -1 -17z' }
  };
  // a star's shape round its middle, larger than the painted one
  const yildizYol = ([x, y], r = 46) => 'M' + x + ' ' + (y - r) + 'q' + r * .14 + ' ' + r * .86 + ' ' + r + ' ' + r + 'q' + -r * .86 + ' ' + r * .14 + ' ' + -r + ' ' + r + 'q' + -r * .14 + ' ' + -r * .86 + ' ' + -r + ' ' + -r + 'q' + r * .86 + ' ' + -r * .14 + ' ' + r + ' ' + -r + 'z';
  const YUVARLAK = ['sun', 'moon'];      // pressed anywhere in the round of M.top px: between the rays, in the moon's hollow
  const KAMERA = 550, PARLA = 260, BAR = 60;      // PARLA: the place shines alone before the view comes near

  // what each word does in the lenses (englishEfekt's, or two or three numbers changed): [the effect, its settings, the box it fills: shares of the lens's radius round its middle]
  const E = typeof englishEfekt !== 'undefined' ? englishEfekt : null, t = (b, f) => E?.turet(b, f);
  const CIZGI = { sekil: 'cizgi', kaynak: 'alan', yercekimi: 0, ruzgar: 0, sonum: 1, salinim: [0, 0], opaklik: [.8, 'can'] };
  const YILDIZ = { kaynak: 'alan', sekil: 'yildiz4', yercekimi: 0, ruzgar: 0, hiz: [0, .1], salinim: [0, 0], opaklik: [.95, 'can'], omur: [.9, 1.5], renk: ['#fff8d6', '#ffe9a8', '#dfe9ff'] };
  const EFEKT = {
    mountain: [['kar', {}, [1.3, .9]]],
    forest: [[t('yaprak', { adet: [6, 8], renk: ['#6fae5a', '#95c46c', '#4f8f4a'] })]],
    river: [[t('su', { ...CIZGI, dalga: false, adet: [6, 8], aci: [8, 30], hiz: [.2, .5], boy: [6, 11, 0], omur: [.9, 1.5], renk: ['#ffffff', '#e3f7ff'] }), {}, [.2, .09]]],
    lake: [[t('su', { adet: [5, 7] })], [t('su', { adet: [4, 6] }), { gec: 520 }]],
    sea: [[t('su', { ...CIZGI, dalga: false, adet: [10, 13], aci: [175, 185], hiz: [.3, .8], boy: [7, 15, 0], omur: [.9, 1.6], renk: ['#ffffff', '#d3f6fb'] }), {}, [.7, .4]]],
    island: [[t('yaprak', { adet: [6, 8], aci: [-35, 15], ruzgar: .09, renk: ['#6fae5a', '#95c46c', '#4f8f4a'] })]],
    sun: [[t('isik', { opaklik: [.34] }), { sure: 2, olcek: 2.2 }]],
    beach: [[t('isik', { opaklik: [.3] }), { sure: 1.8, olcek: 2, renk: ['#fff0b8'] }]],
    sky: [[t('yagmur', { ...CIZGI, adet: [7, 9], aci: [-3, 3], hiz: [1, 2], boy: [12, 24, 0], omur: [1, 1.7], renk: ['#ffffff'] }), {}, [1, .6]]],
    moon: [[t('isik', { opaklik: [.3] }), { sure: 2, olcek: 2.2, renk: ['#fff1c0'] }], [t('polen', { ...YILDIZ, adet: [4, 6], boy: [5, 9, 0] }), { ekle: true }, [.8, .7]]],
    star: [[t('polen', { ...YILDIZ, adet: [6, 8], boy: [6, 11, 0] }), {}, [1, .6]], [t('yagmur', { ...CIZGI, kaynak: 'nokta', yayil: 0, gecik: 0, adet: [1, 1], aci: [24, 28], hiz: [15, 17], boy: [26, 30, 0], opaklik: [.95, 'son'], omur: [.5, .55], renk: ['#fffbe6'] }), { gec: 700, ekle: true, kay: [-.9, -.55] }]]
  };

  // the outline of the two lenses (they cross each other), r px larger than they are
  const gozluk = ({ cx, cy, R, dx }, r = 0) => { const q = R + r, h = Math.sqrt(q * q - dx * dx), n = v => v.toFixed(1); return 'M' + n(cx) + ' ' + n(cy - h) + 'A' + n(q) + ' ' + n(q) + ' 0 1 0 ' + n(cx) + ' ' + n(cy + h) + 'A' + n(q) + ' ' + n(q) + ' 0 1 0 ' + n(cx) + ' ' + n(cy - h) + 'Z'; };

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const z = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(z); return z; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]), N = KELIME.length, gece = KELIME.includes('moon');
    const resimler = ['orta', 'sol', 'sag', 'orta ust', 'sol ust', 'sag ust'].map(y => '<div class="' + (y === 'orta' ? 'ev-oda ' : '') + 'db-resim ' + y + '"></div>').join('');      // orta: the picture; on its two sides and above it (ust) its mirror, seen only in the dark round the lenses
    const yerDugme = (k, n) => '<button type="button" class="db-yer" data-k="' + k + '" data-cue="basma" aria-label="' + (asama === 1 ? k : 'Bir yer') + '"' + (n ? ' tabindex="-1"' : '') + '></button>';
    c.stage.innerHTML = '<div data-malzeme="ahsap" data-hareket="canli" class="ev db yeni-gorunus asama-' + asama + (gece ? ' gece' : '') + (asama === 2 ? ' hazirlik' : '') + '" lang="tr"><div class="ev-sahne" data-bekle><div class="db-dunya" role="group" aria-label="Terastan görünen manzara">' + resimler +
      '<svg class="db-sekiller" aria-hidden="true">' + KELIME.map(k => '<path class="db-sekil" data-k="' + k + '" fill-rule="evenodd"/>').join('') + '</svg>' +
      KELIME.map(k => k === 'star' ? YER.yatay.yildiz.map((_, n) => yerDugme(k, n)).join('') : yerDugme(k)).join('') + '</div>' +
      '<svg class="db-mercek" aria-hidden="true"><path class="db-karanlik" fill-rule="evenodd"/><path class="db-govde"/><path class="db-kenar"/><path class="db-cam"/></svg><canvas class="db-fx" aria-hidden="true"></canvas><canvas class="db-kutlu" aria-hidden="true"></canvas>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye ya da manzaraya dokun.' : 'Duyduğun yere dokun.') + '</p></div>' +
      '<div class="ev-alt">' + (asama === 1 ? '<div class="ev-dugmeler">' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + esc(k) + '</button>').join('') + '</div>' : '') +
      '<button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    const sahne = $('.ev-sahne'), dunya = $('.db-dunya'), alt = $('.ev-alt'), ad = $('.ev-ad'), ileri = $('.rk-ileri'), fx = $('.db-fx'), kutlu = $('.db-kutlu'), bar = englishUstBar.kur(root, N);
    const dugme = Object.fromEntries([...root.querySelectorAll('.ev-dugme')].map(b => [b.dataset.k, b])), yerler = [...root.querySelectorAll('.db-yer')], sekil = Object.fromEntries([...root.querySelectorAll('.db-sekil')].map(e => [e.dataset.k, e])), birak = englishEfekt.kimlik(root);
    const yeri = k => yerler.filter(h => h.dataset.k === k);
    bar.biten(0);

    /* ---------- the view ---------- */
    let geo = null, tur = '', acik = '', isim = '', no = 0, yildiz = null;      // yildiz: the star that was pressed (the view goes to it)
    const resimle = M => { if (tur === M.ad) return null; tur = M.ad; yildiz = null; const i = new Image(); i.src = RESIM((gece ? 'gece-' : 'gunduz-') + tur); for (const e of root.querySelectorAll('.db-resim')) e.style.backgroundImage = 'url("' + i.src + '")'; return i.decode().catch(() => {}); };
    const olcer = document.createElement('canvas').getContext('2d'), en = x => { olcer.font = '700 100px "Baloo 2", Nunito, sans-serif'; return olcer.measureText(x).width / 100; };
    function dugmeleriDiz(W, H) {
      const d = englishSahne.altOlcu(KELIME.map(en), { W, H, kimlik: true, tv: document.documentElement.classList.contains('tv') });
      for (const [k, v] of Object.entries({ '--ev-bh': d.bh + 'px', '--ev-gap': d.araY + 'px ' + d.ara + 'px', '--db-yazi': d.px.toFixed(1) + 'px', '--db-pay': (d.pay - 4) / 2 + 'px', '--db-en': Math.ceil(d.gen) + 2 + 'px' })) root.style.setProperty(k, v);
      return alt.offsetHeight;
    }
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const M = YER[W / H < 1.15 ? 'dik' : 'yatay'], yan = H < 480 && W > H, d = asama === 1 && englishSahne.dugmeler(root, { W, H }), G = asama === 2 ? 14 : d ? d.G : dugmeleriDiz(W, H);
      resimle(M);
      geo = { W, H, G, M, yan, ...englishSahne.yer(M, W, H, G, 58, d ? d.yan : 0) };
      const dikMi = W < H;
      // an upright tablet is as wide as the picture and not as tall: the view goes up until the lake is in sight: left of the two short rows of buttons, over the one long row of a large tablet
      if (W >= 600 && !yan) geo.oy = Math.max(H - geo.sh, geo.oy + Math.min(0, Math.max((W < 900 && dikMi ? H : H - G) - 38 - geo.oy - M.yer.lake[1] * geo.s, 62 - geo.oy - M.yer.sun[1] * geo.s)));
      const { s, ox, oy, sw, sh } = geo, X = x => ox + x * s, Y = y => oy + y * s;
      for (const e of root.querySelectorAll('.db-resim')) kutu(e, ox + (e.matches('.sol') ? 1 - sw : e.matches('.sag') ? sw - 1 : 0), oy + (e.matches('.ust') ? 1 - sh : 0), sw, sh);
      const sv = $('.db-sekiller'); sv.setAttribute('viewBox', '0 0 ' + M.w + ' ' + M.h); kutu(sv, ox, oy, sw, sh);
      for (const k of KELIME) {
        sekil[k].setAttribute('d', k === 'star' ? M.yildiz.map(p => yildizYol(p)).join('') : SEKIL[M.ad][k]);
        yeri(k).forEach((h, i) => {
          const p = k === 'star' ? M.yildiz[i] : M.yer[k], b = YUVARLAK.includes(k) ? M.top * s : W >= 600 && !yan ? 46 : 34; h.classList.toggle('yok', !p); if (!p) return;
          kutu(h, X(p[0]) - b / 2, Y(p[1]) - b / 2, b, b);
          h.classList.toggle('yok', k === 'star' && (Y(p[1]) < BAR + 6 || X(p[0]) < 8 || X(p[0]) > W - 8));                     // a star behind the bar or out of the window cannot be pressed
        });
      }
      // the lenses: as large as the room between the bar and the buttons (and the word under them) lets them be
      const dik = M.ad === 'dik', genis = W >= 600 && !yan, son = H - G - 4, bos = son - BAR, yazi = yan ? 0 : genis ? 66 : 50, R = yan ? Math.min(bos / 2, W * .17) : Math.min(W * (dik && !genis ? .42 : dik ? .34 : .25), (bos - yazi) / 2);
      geo.goz = { R, dx: R * (dik ? .57 : .7), cx: W / 2, cy: BAR + (bos - yazi) / 2, yazi };
      const g = geo.goz, kalin = Math.max(5, R * .045), ciz = (ad, yol, kalinlik) => { const e = $(ad); e.setAttribute('d', yol); if (kalinlik) e.setAttribute('stroke-width', kalinlik); };
      ciz('.db-karanlik', 'M-40-40H' + (W + 40) + 'V' + (H + 40) + 'H-40Z' + gozluk(g)); ciz('.db-govde', gozluk(g, kalin / 2), kalin); ciz('.db-kenar', gozluk(g, kalin * .8), Math.max(4, kalin * .8));
      ciz('.db-cam', 'M' + (Math.max(8 + R * .05, g.cx - g.dx - R * .78)) + ' ' + (g.cy - R * .2) + 'a' + R * .8 + ' ' + R * .8 + ' 0 0 1 ' + R * .5 + ' ' + -R * .52, R * .045);
      fx.style.clipPath = 'path("' + gozluk(g) + '")'; $('.db-mercek').style.transformOrigin = g.cx + 'px ' + g.cy + 'px';
      for (const k of KELIME) { let ilk = true; for (const h of yeri(k)) { delete h.dataset.hedef; if (ilk && !h.matches('.yok')) { h.dataset.hedef = k; ilk = false; } } }      // the trials find a place by data-hedef (a star's: the first one in sight)
      kamera(true); if (isim) adYeri();
    }
    // the place under a press: → its button (a star's: the nearest star's), or null. In its shape; else a star near by; else, a little beside it, the nearest shape, as far as no other place is really pressed
    const yollar = {}, kalem = document.createElement('canvas').getContext('2d'), yol = k => yollar[tur + k] ||= new Path2D(SEKIL[tur][k]);
    function neresi(e) {
      const d = !e.detail && e.target.closest?.('.db-yer'); if (d) return d;      // the keyboard
      const { s, ox, oy, M } = geo, r = root.getBoundingClientRect(), x = (e.clientX - r.left - ox) / s, y = (e.clientY - r.top - oy) / s, uzak = ([a, b]) => Math.hypot(a - x, b - y) * s;
      const yakin = (k, px) => { kalem.lineWidth = 2 * px / s; return kalem.isPointInStroke(yol(k), x, y); }, sirali = Object.keys(SEKIL[tur]).filter(k => !(gece ? ['sun'] : ['moon']).includes(k));
      const top = YUVARLAK.find(k => KELIME.includes(k) && uzak(M.yer[k]) < M.top / 2 * s); if (top) return yeri(top)[0];
      const ust = sirali.find(k => kalem.isPointInPath(yol(k), x, y, 'evenodd'));
      if (KELIME.includes(ust)) return yeri(ust)[0];
      if (gece && ust === 'sky') { const l = yeri('star').map((h, i) => [h, h.matches('.yok') ? 1e9 : uzak(M.yildiz[i])]).sort((a, b) => a[1] - b[1])[0]; if (l?.[1] < 44) return l[0]; }
      const k = sirali.find(k => KELIME.includes(k) && yakin(k, ust ? 10 : 24)); return k ? yeri(k)[0] : null;
    }
    function kamera(hemen) {
      let x1 = 0, y1 = 0, z = 1;
      if (acik) {
        const { M, s, ox, oy, sw, sh, W, goz: { cx, cy, R, dx } } = geo, [px, py] = acik === 'star' && yildiz || M.yer[acik]; z = Math.min(M.yakin[acik] || M.yakin._, Math.max(1.6, 1 / s));      // no nearer than the picture is sharp (a large screen)
        const sol = Math.max(0, cx - dx - R), sag = Math.min(W, cx + dx + R);      // the picture's edge never comes into the lenses
        x1 = Math.min(sol - z * ox, Math.max(sag - z * (ox + sw), cx - z * (ox + px * s))); y1 = Math.min(cy - R - z * oy, Math.max(cy + R - z * (oy + sh), cy - z * (oy + py * s)));
      }
      if (hemen) dunya.style.transition = 'none';
      dunya.style.transform = z === 1 ? 'none' : 'translate(' + x1.toFixed(1) + 'px,' + y1.toFixed(1) + 'px) scale(' + z + ')';
      if (hemen) { void dunya.offsetWidth; dunya.style.transition = ''; }
      root.classList.toggle('yakinda', !!acik);
    }
    /** A place shines in its own shape: 'parla' (pressed), 'yanlis', 'ipucu'. Without a word: none does. */
    const isik = (tur, k = '') => { if (tur === 'parla' && k && k !== 'star') $('.db-sekiller').classList.add('canli'); else if (k) $('.db-sekiller').classList.remove('canli'); for (const q in sekil) sekil[q].classList.toggle(tur, q === k); };
    // the word: under the lenses (on a phone held sideways left of them, in two lines); at a wrong press over the place that was pressed
    let yanlisYer = null;
    function adYeri() {
      const { W, H, yan, goz: { cx, cy, R, dx, yazi } } = geo, h = yanlisYer;
      ad.classList.toggle('iki', yan && !h);
      const en = yan && !h ? cx - dx - R - 20 : W - 20, ver = p => { root.style.setProperty('--db-ad', p.toFixed(1) + 'px'); return ad.offsetWidth; };
      let px = yan ? 30 : W >= 600 ? 50 : Math.max(32, Math.min(W * .095, 42)), g = ver(px); if (g > en) g = ver(px * en / g);
      let x = yan ? (cx - dx - R) / 2 : W / 2, y = yan ? cy : cy + R + yazi * .56; const b = ad.offsetHeight;
      if (h) { x = h.offsetLeft + h.offsetWidth / 2; y = h.offsetTop - b / 2 - 6; if (y - b / 2 < BAR) y = h.offsetTop + h.offsetHeight + b / 2 + 6; }
      ad.style.left = Math.max(10, Math.min(W - g - 10, x - g / 2)) + 'px'; ad.style.top = Math.max(BAR, Math.min(H - b - 4, y - b / 2)) + 'px';
    }
    const yazma = () => { isim = ''; ad.classList.remove('var'); };
    function yaz(k, h = null) { yazma(); yanlisYer = h; isim = k; ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k]; adYeri(); void ad.offsetWidth; ad.classList.add('var'); }
    const sil = () => { englishEfekt.temizle(fx); englishEfekt.temizle(kutlu); };
    function efekt(k) {
      const bu = no, { cx, cy, R } = geo.goz;
      for (const [tur, { gec = 0, kay = [0, 0], ...ayar } = {}, kutu] of EFEKT[k] || []) {
        const ciz = () => { if (bu === no && acik === k) englishEfekt.oynat(fx, tur, cx + kay[0] * R, cy + kay[1] * R, { ...ayar, ekle: ayar.ekle || gec > 0, ...(kutu ? { kutu: [cx - kutu[0] * R, cy - kutu[1] * R, 2 * kutu[0] * R, 2 * kutu[1] * R] } : {}) }); };
        gec ? later(ciz, gec) : ciz();
      }
    }
    /** The binoculars on a word: its place shines, near, its effect, its name, the word said. h: the place's own button (which star). From one word to another inside the lenses nothing shines. */
    function bak(k, h = null) {
      const bu = ++no, once = acik ? 0 : PARLA; sus(); sil(); yazma(); acik = k; if (gece && k === 'star') cue('star', { gain: .25 });
      yildiz = h && k === 'star' ? geo.M.yildiz[yeri(k).indexOf(h)] : null;
      isik('parla', once ? k : ''); once ? later(() => { if (bu === no) kamera(); }, once) : kamera();
      later(() => { if (bu === no) { isik('parla'); yaz(k); say(k); } }, once + 280);
      later(() => { if (bu === no) efekt(k); }, once + KAMERA);
    }
    function uzaklas() { no++; sil(); yazma(); isik('parla'); acik = ''; kamera(); }

    const ro = new ResizeObserver(yerlestir); ro.observe(root);
    const ilk = resimle(YER[root.clientWidth / root.clientHeight < 1.15 ? 'dik' : 'yatay']); yerlestir();
    const yazi = englishSahne.YAZI(); yazi.then(() => { if (live.on) yerlestir(); });
    if (typeof ingilizceSes !== 'undefined') ingilizceSes.hazirla?.(KELIME);
    englishSahne.hazir(sahne, [ilk, yazi]);
    const kutla = () => { cue('island', { gain: .7 }); englishEfekt.oynat(kutlu, 'kutlama'); };
    function stop() { if (!live.on) return; live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); birak(); sil(); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = (k, h) => {
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        bak(k, h);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); yeri(k).forEach(h => h.classList.add('denendi')); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, 2400);
      };
      englishSahne.basma(dugme, k => sec(k));
      sahne.onclick = e => {
        if (acik) { cue('tap'); sus(); for (const d in dugme) dugme[d].classList.remove('secili'); return uzaklas(); }
        const h = neresi(e); if (h) { cue('tap'); sec(h.dataset.k, h); }
      };
      englishUstBar.ucur(root);
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(KELIME);
    let soru = -1, yanlis = 0, kilit = true;
    const ipucu = k => isik('ipucu', k);
    const kapa = () => { kilit = true; root.classList.add('kilitli'); delete root.dataset.soru; };
    const sor = k => { kilit = false; root.classList.remove('kilitli'); root.dataset.soru = k; say(k); };
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    function sonraki() {
      const k = sorular[++soru]; yanlis = 0; ipucu(''); bar.soru(Math.min(soru, N - 1));
      later(() => sor(k), 250);
    }
    sahne.onclick = e => {
      if (kilit) return;
      const h = neresi(e); if (!h) return;
      const k = h.dataset.k, dogru = sorular[soru], ilkDeneme = !yanlis && soru < N;
      kapa(); sus(); if (ilkDeneme) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        cue('correct'); ipucu(''); root.classList.add('bildi'); bak(k, h);
        later(() => { uzaklas(); later(() => { root.classList.remove('bildi'); soru === sorular.length - 1 ? bitir() : sonraki(); }, KAMERA + 50); }, 3000 + PARLA);
      } else {
        cue('wrong'); yanlis++; isik('yanlis', k); yaz(k, h); later(() => say(k), 300);
        later(() => { isik('yanlis'); yazma(); if (yanlis >= 2) ipucu(dogru); later(() => sor(dogru), 350); }, 1700);
      }
    };
    function bitir() {
      root.classList.remove('kilitli'); root.classList.add('bitti'); bar.biten(N); yazma(); kutla();
      ileri.hidden = false; ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); root.classList.remove('hazirlik'); later(sonraki, 400); } });
    return stop;
  }

  // the etap's round picture: the view in the two lenses
  const rozet = g => {
    const gece = g?.kelimeler?.some(k => k[0] === 'moon'), yol = gozluk({ cx: 50, cy: 50, R: 27, dx: 17 }), id = 'db-rozet-' + (gece ? 'gece' : 'gunduz');
    return '<span class="en-renk db-rozet' + (gece ? ' gece' : '') + '"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="' + id + '"><path d="' + yol + '"/></clipPath></defs><image href="' + RESIM('rozet-' + (gece ? 'gece' : 'gunduz')) + '" x="4" y="4" width="92" height="92" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/><path class="db-rozet-kenar" d="' + yol + '"/></svg></span>';
  };
  /** The view into the device while the child looks at the path (koy.js: this etap is the next one). */
  const hazirla = () => { new Image().src = RESIM('gunduz-' + (innerWidth / innerHeight < 1.15 ? 'dik' : 'yatay')); };
  return { oyna, rozet, hazirla };
})();
englishOyunlar.motor('durbun', englishDurbun);
