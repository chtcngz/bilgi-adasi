// Evdeki Dostlar and Çiftlikteki Dostlar (Ada 6 · Evde ve Çiftlikte, 1. and 2. etap; the owner's plans, 23.12.2026: ingilizceoyunlar.md ›
// OY-A6-CIFTLIK): one game, two places (c.yer: 'ev' | 'ciftlik' | 'ada' | 'savan', the etap's evde flag; YER below). The farm: horse by the barn, cow at the
// fence, chicken at its coop, donkey and sheep on the grass, duck in the pond (its feet under the water).
// Ada ve Deniz (Vahşi Hayvanlar, 1. etap: OY-A6-VAHSI): an island over the sea, five animals: the monkey hangs from the tree's branch, the shark
// and the dolphin are in the sea, the fox and the snake on the grass and the rock. What is said of the room is so there.
// Orman ve Savan (Vahşi Hayvanlar, 2. etap): the bear looks out from behind the bush, the wolf from behind the rock; the elephant, the giraffe
// and the lion come from the horizon, small, and grow as they come near (yol: how long it takes them; plain on the way, happy when there).
// One living room (the owner's pictures: upright on a phone, wide on a tablet), six pets, each in its own place: the bird on the
// branch, the fish in its bowl, the cat on the armchair, the dog on the rug, the rabbit in the basket (behind its front rim), the
// turtle on the stone. Under the room six word buttons, only the English word (3 × 2 upright, one row on its side).
// - 1 (tanıtım): a button or the animal itself is pressed: the room and the others go dim, the animal comes to the middle, big, in its
//   happy pose (the fish in a bubble of water), "cat · kedi" floats over it, the word is said; then it goes home, to its plain pose.
//   A new press sends the one before home at once. Atla » on the top right; when all six are tried it becomes Next Stage ▶.
// - 2 (sınama): 6 questions, every animal once, mixed; the room is empty at each (nobody can be left out by looking). The word is said
//   (🔊 says it again). Right: the animal comes (the bird from the window, the fish in its bowl among bubbles, the others from the
//   room's sides), its names, the word again, it goes to its place, then the room empties. Wrong: nobody comes, the button shakes, the
//   word is said again; after two wrong the right one glows. First tries: c.sonuc(word, right). At the end all six come to their
//   places in their happy poses, and Next Stage ▶. A word missed at its first try is asked once more after the last one.
// englishEvde.oyna(c): c = { stage, yer, asama: 1 | 2, kelimeler: [[en, tr], …], baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishEvde.rozet(yer): the etap's picture on the path (HTML): the happy cat, cow, monkey, lion.
const englishEvde = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const V = 1;
  const DOSYA = (klasor, name) => 'assets/images/english/' + klasor + '/' + name + '.webp?v=' + V;
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  /* ---------- the pictures (pixels, measured from them) ---------- */
  // an animal's canvas (tools/poz/evde.json, ciftlik.json: both poses on it, the feet's middle at the bottom's middle) and
  // golge: its contact shadow's width; or ince: a thin shadow of its own pictures (<name>-golge.webp, tools/golge_yap.py: round the feet,
  // never under the soles: the owner, 23.12.2026);
  // boy: its size in the middle next to the biggest animal's (the farm: a horse stays bigger than a donkey);
  // suda: it swims, the water's line on its canvas (under it nothing is seen at home; rings on the water, no shadow);
  // halka: its rings' middle (from the canvas's middle) and width, if not the duck's; asili: it hangs by its hand (the hand's place on the
  // canvas): it swings there a little;
  // yol, adim: it comes from far away in so many ms, with so many steps;
  // sol: in the sınama it comes from the left (the others from the right), if its room gives it no door; kanat: it flaps, not hops
  const HAYVAN = {
    bird: { w: 638, h: 511, golge: 0.34, kanat: true }, fish: { w: 542, h: 425 }, cat: { w: 638, h: 571, ince: true, sol: true },
    dog: { w: 552, h: 586, ince: true, sol: true }, rabbit: { w: 492, h: 618, golge: 0.7 },
    turtle: { w: 630, h: 474, ince: true },
    horse: { w: 638, h: 607, ince: true, boy: 1 },
    cow: { w: 664, h: 565, ince: true, boy: 0.95 },
    donkey: { w: 544, h: 572, ince: true, boy: 0.9 },
    sheep: { w: 538, h: 538, ince: true, boy: 0.78 },
    chicken: { w: 458, h: 508, ince: true, boy: 0.72, kanat: true },
    duck: { w: 474, h: 517, boy: 0.72, kanat: true, suda: 0.79 },
    monkey: { w: 538, h: 636, boy: 0.82, asili: [154, 48] }, fox: { w: 594, h: 606, ince: true, boy: 0.84 }, snake: { w: 486, h: 532, ince: true, boy: 0.78 },
    shark: { w: 792, h: 477, boy: 1, suda: 0.828, halka: [-30, 820] }, dolphin: { w: 710, h: 512, boy: 0.95, suda: 0.861, halka: [215, 300] },
    bear: { w: 598, h: 663, ince: true, boy: 0.72 }, wolf: { w: 642, h: 629, ince: true, boy: 0.63 }, lion: { w: 656, h: 671, ince: true, boy: 0.71, yol: 1150, adim: 4 },
    elephant: { w: 762, h: 597, ince: true, boy: 0.92, yol: 1700, adim: 3 }, giraffe: { w: 440, h: 616, ince: true, boy: 1, yol: 1250, adim: 4 }
  };
  // the places, each upright and wide. yer: where each animal's feet are and its scale; gelis: the doors (the window, the barn, the
  // coop) an animal comes from in the sınama (and its scale there next to its place's, if not .4); x: what must be seen, left to right; ust, alt: the highest animal's top and the lowest
  // thing's bottom; kap: the bowl's water (middle, radii); sepet: the basket's front, cut along its rim's upper line (left to right) down to
  // its foot; cali: the bush at the acacia's foot, always in front of the giraffe's feet; [how far to the right it is drawn, its outline]: its left half once more over the trunk's foot (the owner, 23.12.2026) (the island: the tree's branch, in front of the monkey's hand). ortu: what an animal comes out from behind in the sınama (on:
  // its outline, the leaves, the bush, the rock; gizli, bas: the animal's x, y, scale behind it, and looking out). renk: over the picture, under it; enAz: how much of the stage an animal in the middle takes (the owner, 23.12.2026: half)
  const YER = {
    ev: { klasor: 'evde', renk: ['#f3e6cf', '#c99a62', '#b98750'], enAz: 0.5, rozet: 'cat-sevinc',
      derin: { zum: 1.08, gunes: true, pus: { bird: .7, cat: .3, fish: 0, rabbit: 0, turtle: 0, dog: -.5 } },
      dik: { ad: 'oda-dikey', w: 1500, h: 2000, x: [40, 1480], ust: 385, alt: 1660,
        yer: { bird: [432, 610, .39], fish: [168, 942, .317], cat: [650, 1018, .425], dog: [400, 1642, .92], rabbit: [1030, 1318, .53], turtle: [1312, 1432, .54] }, golge: 1150,
        gunes: [[[600, 1262], [738, 1290], [690, 1640], [500, 1590]], [[772, 1297], [830, 1360], [1010, 1410], [960, 1690], [725, 1650]]],
        kap: [166, 890, 122, 82], gelis: { bird: [950, 470] },
        sepet: [[857, 1238], [873, 1250], [905, 1266], [939, 1275], [981, 1282], [1030, 1284], [1079, 1282], [1121, 1276], [1162, 1264], [1187, 1252], [1201, 1241], [1190, 1372], [870, 1372]] },
      yatay: { ad: 'oda-yatay', w: 2000, h: 1333, x: [30, 1850], ust: 285, alt: 1290,
        yer: { bird: [540, 498, .38], fish: [191, 800, .29], cat: [800, 852, .4], dog: [420, 1286, .8], rabbit: [1280, 1098, .48], turtle: [1618, 1196, .52] }, golge: 960,
        gunes: [[[820, 1062], [950, 1040], [900, 1300], [700, 1310]], [[985, 1036], [1085, 1030], [1130, 1130], [1190, 1290], [940, 1300]]],
        kap: [190, 752, 116, 76], gelis: { bird: [1150, 330] },
        sepet: [[1115, 1030], [1127, 1043], [1153, 1055], [1187, 1063], [1233, 1069], [1273, 1070], [1313, 1069], [1353, 1065], [1393, 1055], [1420, 1043], [1440, 1030], [1425, 1158], [1125, 1158]] } },
    // the farm in depth (the owner, 23.12.2026): the big ones far off, the small ones near, each as big as its place makes it. derin: on (the
    // plants before everything, <klasor>-on-sol / -sag, how wide they are next to the window), pus (how far away: 0–1, below 0 near: warmer),
    // golge (the clouds' shadows over the grass, from this line of the picture down; su: glints on the sea instead; gunes: the window's light on
    // the floor instead, its panes' outlines), zum (how much the camera goes in to an animal)
    ciftlik: { klasor: 'ciftlik', renk: ['#c3e1eb', '#a9bb62', '#9cb068'], enAz: 0.58, rozet: 'cow-sevinc',
      derin: { zum: 1.09, pus: { cow: 1, horse: .5, sheep: 0, donkey: -.6, chicken: -.6, duck: 0 } },
      dik: { ad: 'ciftlik-dikey', w: 1500, h: 2000, x: [30, 1470], ust: 420, alt: 1625,
        yer: { cow: [840, 968, .37], horse: [505, 1125, .52], sheep: [655, 1375, .47], duck: [1190, 1500, .46], donkey: [235, 1565, .7], chicken: [850, 1615, .47] }, golge: 1040,
        gelis: { horse: [410, 940], cow: [410, 940], donkey: [410, 940], sheep: [410, 940], chicken: [1206, 922] } },
      yatay: { ad: 'ciftlik-yatay', w: 2000, h: 1333, x: [30, 1960], ust: 235, alt: 1285,
        yer: { cow: [1090, 785, .39], horse: [650, 925, .55], sheep: [930, 1075, .47], duck: [1640, 1185, .45], donkey: [330, 1262, .74], chicken: [1180, 1272, .48] }, golge: 830,
        gelis: { horse: [485, 745], cow: [485, 745], donkey: [485, 745], sheep: [485, 745], chicken: [1662, 728] } } },
    ada: { klasor: 'ada', renk: ['#c4e2e8', '#5fa6b8', '#5a9fb4'], enAz: 0.7, rozet: 'monkey-sevinc',
      derin: { zum: 1.09, su: true, pus: { dolphin: 1, monkey: .25, snake: .25, fox: 0, shark: -.6 } },
      dik: { ad: 'ada-dikey', w: 1500, h: 2000, x: [30, 1470], ust: 430, alt: 1590,
        yer: { dolphin: [672, 939, .36], monkey: [411, 1025, .44], snake: [1108, 970, .36], fox: [915, 1112, .42], shark: [500, 1586, .85] }, gelis: {}, golge: 1240,
        sepet: [[330, 762], [347, 760], [360, 758], [377, 754], [390, 748], [390, 762], [377, 767], [357, 773], [330, 781]],
        ortu: { monkey: { gizli: [386, 757, .36], bas: [401, 875, .4], on: [[150,440],[290,440],[350,500],[460,520],[470,600],[545,650],[545,740],[487,770],[443,787],[387,773],[380,761],[360,752],[340,747],[310,742],[280,730],[150,730]] },
          fox: { gizli: [918, 950, .2], bas: [918, 894, .3], on: [[780, 935], [778, 910], [790, 900], [782, 885], [795, 872], [820, 875], [825, 870], [820, 848], [835, 842], [830, 825], [848, 825], [875, 832], [888, 830], [885, 815], [898, 818], [898, 802], [915, 795], [932, 802], [948, 800], [950, 818], [965, 820], [975, 830], [972, 840], [992, 840], [995, 855], [992, 870], [1010, 868], [1032, 870], [1032, 888], [1040, 900], [1035, 910], [1045, 925], [1040, 940], [1020, 955], [790, 948]] },
          snake: { gizli: [1110, 1040, .2], bas: [1120, 1010, .3], on: [[976, 1031], [978, 1010], [1010, 988], [1028, 963], [1068, 952], [1100, 938], [1129, 934], [1176, 943], [1190, 963], [1212, 997], [1212, 1017], [1203, 1035], [1194, 1024], [1158, 1024], [1131, 1044], [983, 1035]] } } },
      yatay: { ad: 'ada-yatay', w: 2000, h: 1333, x: [30, 1960], ust: 150, alt: 1250,
        yer: { dolphin: [835, 616, .42], monkey: [453, 712, .46], snake: [1568, 662, .4], fox: [1175, 815, .5], shark: [660, 1248, .8] }, gelis: {}, golge: 950,
        sepet: [[363, 439], [387, 437], [407, 433], [423, 425], [435, 417], [435, 431], [420, 441], [400, 446], [380, 451], [363, 456]],
        ortu: { monkey: { gizli: [436, 437, .36], bas: [448, 577, .42], on: [[597,380],[590,430],[470,472],[440,460],[421,440],[400,430],[381,428],[376,410],[340,395],[320,420],[200,420],[200,120],[350,120],[390,180],[500,190],[510,270],[597,330]] },
          fox: { gizli: [1263, 640, .22], bas: [1263, 587, .34], on: [[1098, 609], [1109, 598], [1107, 576], [1123, 559], [1153, 565], [1156, 554], [1153, 534], [1170, 529], [1164, 507], [1184, 507], [1222, 512], [1228, 499], [1241, 499], [1241, 485], [1263, 475], [1283, 482], [1299, 485], [1298, 501], [1324, 507], [1324, 523], [1351, 525], [1349, 543], [1346, 559], [1393, 554], [1390, 578], [1398, 592], [1395, 606], [1409, 620], [1404, 636], [1382, 650], [1123, 639], [1101, 622]] },
          snake: { gizli: [1580, 735, .22], bas: [1590, 705, .34], on: [[1415, 725], [1418, 708], [1455, 675], [1475, 655], [1525, 638], [1555, 628], [1588, 624], [1642, 632], [1655, 652], [1678, 690], [1680, 712], [1665, 725], [1635, 718], [1600, 735], [1585, 745], [1430, 742]] } } } },
    savan: { klasor: 'savan', renk: ['#c3e2e9', '#a0ad59', '#93a852'], enAz: 0.66, rozet: 'lion-sevinc',
      derin: { zum: 1.09, pus: { elephant: 1, giraffe: .7, bear: .2, wolf: -.4, lion: -.6 } },
      dik: { ad: 'savan-dikey', w: 1500, h: 2000, x: [30, 1470], ust: 600, alt: 1610,
        yer: { elephant: [728, 1050, .5], giraffe: [1105, 1096, .7], bear: [375, 1130, .42], wolf: [560, 1510, .47], lion: [1030, 1595, .68] }, golge: 1060,
        cali: [[72, [[1136, 1080], [1141, 1074], [1148, 1073], [1155, 1066], [1158, 1058], [1158, 1052], [1170, 1050], [1182, 1051], [1182, 1040], [1188, 1034], [1193, 1024], [1200, 1023], [1205, 1028], [1211, 1023], [1218, 1027], [1222, 1030], [1228, 1034], [1233, 1037], [1241, 1032], [1246, 1039], [1253, 1044], [1250, 1060], [1245, 1082], [1200, 1087], [1136, 1084]]], [0, [[1136, 1080], [1141, 1074], [1148, 1073], [1155, 1066], [1158, 1058], [1158, 1052], [1170, 1050], [1182, 1051], [1182, 1040], [1188, 1034], [1193, 1024], [1200, 1023], [1205, 1028], [1211, 1023], [1218, 1027], [1222, 1030], [1228, 1034], [1233, 1037], [1241, 1032], [1246, 1039], [1253, 1044], [1250, 1060], [1245, 1082], [1303, 1082], [1299, 1060], [1298, 1040], [1303, 1036], [1309, 1031], [1312, 1024], [1320, 1023], [1326, 1030], [1334, 1028], [1340, 1016], [1346, 1015], [1351, 1015], [1360, 1010], [1367, 1011], [1369, 1022], [1374, 1030], [1375, 1040], [1384, 1041], [1389, 1053], [1400, 1054], [1405, 1062], [1414, 1069], [1418, 1084], [1340, 1087], [1200, 1087], [1136, 1084]]]],
        gelis: { elephant: [800, 992, .13], giraffe: [900, 992, .13], lion: [850, 992, .13] },
        ortu: { bear: { gizli: [110, 1330, .34], bas: [110, 1222, .34], on: [[0, 1122], [8, 1102], [25, 1093], [50, 1099], [58, 1080], [80, 1068], [98, 1090], [105, 1102], [120, 1095], [134, 1118], [140, 1138], [152, 1140], [155, 1126], [175, 1120], [180, 1107], [198, 1107], [202, 1122], [211, 1138], [202, 1155], [210, 1170], [232, 1170], [247, 1186], [244, 1210], [300, 1260], [340, 1330], [300, 1400], [0, 1400]] },
          wolf: { gizli: [195, 1405, .3], bas: [195, 1303, .3], on: [[0, 1310], [50, 1260], [77, 1237], [115, 1231], [165, 1210], [210, 1217], [258, 1219], [285, 1236], [302, 1266], [326, 1286], [334, 1313], [351, 1310], [408, 1326], [444, 1372], [446, 1440], [0, 1440]] } } },
      yatay: { ad: 'savan-yatay', w: 2000, h: 1333, x: [30, 1960], ust: 330, alt: 1265,
        yer: { elephant: [1040, 855, .53], giraffe: [1520, 900, .72], bear: [510, 900, .42], wolf: [760, 1200, .47], lion: [1270, 1255, .68] }, golge: 830,
        cali: [[92, [[1582, 880], [1587, 872], [1598, 870], [1603, 866], [1606, 858], [1610, 850], [1618, 849], [1625, 850], [1637, 848], [1638, 838], [1641, 829], [1647, 821], [1655, 821], [1663, 828], [1672, 820], [1680, 825], [1685, 831], [1695, 838], [1700, 831], [1706, 832], [1709, 838], [1716, 843], [1712, 860], [1705, 883], [1660, 888], [1582, 886]]], [0, [[1582, 880], [1587, 872], [1598, 870], [1603, 866], [1606, 858], [1610, 850], [1618, 849], [1625, 850], [1637, 848], [1638, 838], [1641, 829], [1647, 821], [1655, 821], [1663, 828], [1672, 820], [1680, 825], [1685, 831], [1695, 838], [1700, 831], [1706, 832], [1709, 838], [1716, 843], [1712, 860], [1705, 883], [1776, 883], [1770, 860], [1767, 838], [1776, 835], [1779, 826], [1786, 820], [1794, 822], [1799, 830], [1808, 824], [1813, 814], [1818, 811], [1824, 816], [1834, 808], [1843, 807], [1845, 812], [1850, 822], [1853, 832], [1852, 842], [1862, 841], [1869, 846], [1870, 852], [1884, 853], [1889, 862], [1893, 868], [1880, 885], [1776, 888], [1700, 888], [1582, 886]]]],
        gelis: { elephant: [1000, 796, .13], giraffe: [1270, 796, .13], lion: [1130, 796, .13] },
        ortu: { bear: { gizli: [125, 1110, .36], bas: [106, 986, .36], on: [[0, 865], [8, 850], [28, 847], [55, 850], [62, 830], [80, 821], [102, 842], [120, 847], [142, 862], [145, 885], [152, 899], [162, 888], [178, 878], [190, 864], [208, 862], [226, 890], [218, 918], [235, 920], [260, 935], [264, 955], [310, 990], [360, 1060], [330, 1160], [0, 1160]] },
          wolf: { gizli: [215, 1188, .34], bas: [215, 1059, .34], on: [[8, 1052], [40, 1015], [82, 984], [130, 980], [182, 960], [235, 966], [282, 967], [308, 986], [328, 1015], [350, 1034], [359, 1061], [384, 1058], [440, 1073], [477, 1113], [478, 1200], [8, 1200]] } } } }
  };
  const GEL = 560, DON = 420, CIK = 640;   // coming to the middle, going home, looking out from behind something (ms)

  // the floor grows with the picture, from the same point of it (x, y; sh: the picture's height): it is turned upside down, and that turn must stay
  // about its own middle (else a seam shows behind the buttons while the camera is near: 24.12.2026)
  const zeminYeri = (zemin, x, y, sh) => { const d = y - sh + 3; zemin.style.transformOrigin = x + 'px ' + d + 'px'; zemin.style.transform = 'translateY(' + (sh - 2 * d) + 'px) scaleY(-1)'; };

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1;
    const KELIME = (c.kelimeler || []).map(([en, tr]) => ({ en, tr })).filter(k => HAYVAN[k.en]);
    const N = KELIME.length;
    const P = YER[c.yer] || YER.ev, RESIM = name => DOSYA(P.klasor, name);

    c.stage.innerHTML = '<div class="ev asama-' + asama + '" data-yer="' + (YER[c.yer] ? c.yer : 'ev') + '" lang="tr">' +
      '<div class="ev-sahne"><i class="ev-zemin" aria-hidden="true"></i><div class="ev-oda"></div>' + (P.derin?.gunes ? '<div class="ev-oda ev-bulanik"></div><i class="ev-gunes" aria-hidden="true"><b></b><b></b></i>' : P.derin ? '<div class="ev-oda ev-bulanik"></div><i class="ev-bulut' + (P.derin.su ? ' su' : '') + '" aria-hidden="true">' + '<b></b>'.repeat(P.derin.su ? 9 : 2) + '</i>' : '') +
      KELIME.filter(k => HAYVAN[k.en].golge || HAYVAN[k.en].ince || HAYVAN[k.en].suda).map(k => '<i class="ev-golge' + (HAYVAN[k.en].suda ? ' halka' : HAYVAN[k.en].ince ? ' ince' : '') + '" data-k="' + k.en + '">' +
        (HAYVAN[k.en].ince ? '<img class="duz" src="' + RESIM(k.en + '-golge') + '" alt=""><img class="mutlu" src="' + RESIM(k.en + '-sevinc-golge') + '" alt="">' : '') + '</i>').join('') +
      (P.dik.kap ? '<i class="ev-su" aria-hidden="true">' + '<b></b>'.repeat(5) + '</i>' : '') +
      KELIME.map(k => '<div class="ev-hayvan' + (HAYVAN[k.en].suda ? HAYVAN[k.en].halka ? ' suda deniz' : ' suda' : HAYVAN[k.en].asili ? ' asili' : '') + '" data-k="' + k.en + '" style="--n:' + KELIME.indexOf(k) + '"><div class="ev-ic">' + (k.en === 'fish' ? '<i class="ev-baloncuk"></i>' : '') +
        '<img class="duz" src="' + RESIM(k.en) + '" alt="" draggable="false"><img class="mutlu" src="' + RESIM(k.en + '-sevinc') + '" alt="" draggable="false"></div></div>').join('') +
      (P.dik.sepet ? '<i class="ev-sepet" aria-hidden="true"></i>' : '') + '<i class="ev-cali" aria-hidden="true"></i>'.repeat(P.dik.cali?.length || 0) + Object.keys(P.dik.ortu || {}).map(k => '<i class="ev-ortu" data-k="' + k + '" aria-hidden="true"></i>').join('') + (P.derin ? '<i class="ev-on sol" aria-hidden="true"></i><i class="ev-on sag" aria-hidden="true"></i>' : '') + '<i class="ev-karart"></i><i class="ev-isik"></i><div class="ev-pirilti" aria-hidden="true">' + '<b>✦</b>'.repeat(6) + '</div>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N,
        sol: asama === 2 ? '<button type="button" class="ub-dugme ev-dinle" aria-label="Tekrar dinle">' + HOPARLOR + '</button>' : '',
        sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' +
      (asama === 1 ? 'Bir hayvana dokun, adını öğren.' : 'Dinle, duyduğun hayvanın adına dokun.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" data-k="' + k.en + '" lang="en">' + k.en + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    ['tavan', 'yer', 'yer2'].forEach((k, i) => c.stage.querySelector('.ev').style.setProperty('--ev-' + k, P.renk[i]));
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s);
    const harita = s => Object.fromEntries([...root.querySelectorAll(s)].map(e => [e.dataset.k, e]));
    const hayvan = harita('.ev-hayvan'), golge = harita('.ev-golge'), dugme = harita('.ev-dugme');
    const sahne = $('.ev-sahne'), oda = $('.ev-oda'), zemin = $('.ev-zemin'), sepet = $('.ev-sepet'), cali = [...root.querySelectorAll('.ev-cali')], su = $('.ev-su');
    const ad = $('.ev-ad'), isik = $('.ev-isik'), pirilti = $('.ev-pirilti'), alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla');
    const bar = englishUstBar.kur(root, N);
    const ortu = Object.fromEntries([...root.querySelectorAll('.ev-ortu')].map(e => [e.dataset.k, e]));
    for (const { en } of KELIME) if (HAYVAN[en].asili) hayvan[en].style.setProperty('--el', HAYVAN[en].asili.map((v, i) => (v / (i ? HAYVAN[en].h : HAYVAN[en].w) * 100).toFixed(1) + '%').join(' '));

    const D = P.derin, bulanik = $('.ev-bulanik'), bulut = $('.ev-bulut'), gunes = $('.ev-gunes'), on = [...root.querySelectorAll('.ev-on')];
    if (D) {
      sahne.classList.add('derin');
      sahne.style.setProperty('--zum', D.zum);
      on.forEach((e, i) => { e.style.backgroundImage = 'url("' + RESIM(P.klasor + '-on-' + ['sol', 'sag'][i]) + '")'; });
      // far away: paler; near: warmer and fuller
      for (const [k, p] of Object.entries(D.pus)) if (hayvan[k]) hayvan[k].style.setProperty('--pus', p > 0 ? 'contrast(' + (1 - .13 * p) + ') brightness(' + (1 + .06 * p) + ') saturate(' + (1 - .14 * p) + ')' : p < 0 ? 'contrast(' + (1 - .06 * p) + ') saturate(' + (1 - .16 * p) + ')' : 'none');
    }

    /* ---------- the room ---------- */
    // an animal's element is as big as it is in the middle of the stage; at home it is scaled down (so the big one is sharp)
    let geo = null, tur = '', odak = '', adim = 0;
    const kutu = (e, l, t, w, h) => Object.assign(e.style, { left: l + 'px', top: t + 'px', width: w + 'px', height: h + 'px' });
    const duru = (x, y, k) => 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + k.toFixed(4) + ')';
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, kol = dik ? 3 : N, gap = W < 420 ? 8 : 10;
      const bw = Math.floor(Math.min((Math.min(W, dik ? 640 : 1160) - 24 - (kol - 1) * gap) / kol, 190));
      const bh = Math.round(Math.max(44, Math.min(H * 0.07, 62)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.round(Math.min(bh * .46, bw * (KELIME.some(k => k.en.length > 7) ? .19 : .2), 27)) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const G = alt.offsetHeight, M = P[dik ? 'dik' : 'yatay'], ust = $('.ub').offsetTop + 42;
      if (tur !== M.ad) {
        tur = M.ad;
        for (const e of [oda, bulanik, sepet, ...cali, zemin, ...Object.values(ortu)]) if (e) e.style.backgroundImage = 'url("' + RESIM(M.ad) + '")';
      }
      // the room as wide as the window (what must be seen always is), its things over the buttons; on a low window all of its height fits
      const [xa, xb] = M.x;
      let s = Math.max(W / M.w, Math.min(W / (xb - xa), dik ? (H - G - ust) / (M.alt - M.ust) : W / M.w));
      s = Math.min(s, (H - G - 12) / (M.alt - M.ust));
      const sw = M.w * s, sh = M.h * s;
      const ox = sw <= W ? (W - sw) / 2 : Math.max(W - sw, Math.min(0, W / 2 - (xa + xb) / 2 * s));
      const oy = Math.max(Math.min(H - G - M.alt * s, (H - sh) * 0.7), 12 - M.ust * s);
      kutu(oda, ox, oy, sw, sh);
      kutu(zemin, ox, oy + sh - 3, sw, sh);           // (3: less leaves a line of the sky between them on some phones) the floor goes on under the buttons: the picture upside down (wide: plain wood, css)
      sahne.classList.toggle('dar', sw < W - 1);
      sahne.classList.toggle('yatay', !dik);
      const kes = (e, on) => { kutu(e, ox, oy, sw, sh); e.style.clipPath = 'polygon(' + on.map(([x, y]) => (x / M.w * 100).toFixed(2) + '% ' + (y / M.h * 100).toFixed(2) + '%').join(',') + ')'; };
      if (sepet) kes(sepet, M.sepet);
      cali.forEach((e, i) => { kes(e, M.cali[i][1]); e.style.left = ox + M.cali[i][0] * s + 'px'; });
      for (const [k, e] of Object.entries(ortu)) kes(e, M.ortu[k].on);
      if (su) kutu(su, ox + (M.kap[0] - M.kap[2]) * s, oy + (M.kap[1] - M.kap[3]) * s, M.kap[2] * 2 * s, M.kap[3] * 2 * s);
      // the middle: between the names (under the top bar) and the buttons
      const adH = Math.max(34, Math.min(W * .1, H * .085, 68)), ay = ust + 8, by = ay + adH + 10, bosluk = H - G - 10 - by;
      root.style.setProperty('--ev-ad', adH + 'px');
      geo = { W, H, yuva: {}, orta: {}, gelis: {}, gizli: {}, ad: {}, par: {} };
      // how big an animal is in the middle: half of what the stage could hold (the owner, 23.12.2026), but always clearly bigger than at home
      const tam = (A, balik) => Math.min(balik ? bosluk * .92 / (1.24 * A.w / A.h) : bosluk * .92, W * (balik ? .72 : .86) * A.h / A.w, 500 * A.h / 586, H * .52);
      // the farm: every animal at the biggest one's scale (times its own boy), so they keep their sizes next to each other
      const enIri = KELIME.map(k => HAYVAN[k.en]).find(A => A.boy === 1);
      const boyu = en => { const A = HAYVAN[en]; return enIri ? A.h * A.boy * tam(enIri) / enIri.h : tam(A, en === 'fish'); };
      const oran = Math.min(1, Math.max(P.enAz, ...KELIME.map(({ en }) => en === 'fish' ? 0 : 1.3 * HAYVAN[en].h * M.yer[en][2] * s / boyu(en))));
      for (const { en } of KELIME) {
        const A = HAYVAN[en], y = M.yer[en], balik = en === 'fish';
        // the fish's bubble is round it: 1.24 of its width
        const h = boyu(en) * oran, kapi = M.gelis[en], arka = M.ortu?.[en];
        const w = h * A.w / A.h, k = A.h * y[2] * s / h, x = ox + y[0] * s, yy = oy + y[1] * s;
        kutu(hayvan[en], -w / 2, -h, w, h);
        geo.yuva[en] = duru(x, yy, k);
        geo.orta[en] = duru(W / 2, by + (bosluk + h) / 2, 1);
        geo.ad[en] = Math.max(ay, by + (bosluk - (balik ? 1.24 * w : h)) / 2 - adH - 14) + 'px';   // the names right over it
        geo.par[en] = [W / 2, by + bosluk / 2, Math.max(w, h) * (balik ? 1.2 : 1.12)];
        const arda = ([ax, ay, ak]) => duru(ox + ax * s, oy + ay * s, A.h * ak * s / h);
        if (arka) geo.gizli[en] = arda(arka.gizli);
        geo.gelis[en] = arka ? arda(arka.bas) : kapi ? duru(ox + kapi[0] * s, oy + kapi[1] * s, k * (kapi[2] || .4))
          : balik || A.suda ? duru(x, yy, k * .3) : duru(A.sol ? -w * .6 : W + w * .6, H - G - 4, .8);
        if (A.suda) {   // the rings: round the water's line
          const q = y[2] * s, [hx, hw] = A.halka || [0, 520];
          kutu(golge[en], x + (hx - hw / 2) * q, yy - (1 - A.suda) * A.h * q - hw * .096 * q, hw * q, hw * .23 * q);
          hayvan[en].style.setProperty('--suda', ((1 - A.suda) * 100) + '%');
        } else if (A.ince) {   // the picture's own frame: 40 px wider on each side and under it, 130 px high over its bottom
          const q = y[2] * s;
          kutu(golge[en], x - (A.w / 2 + 40) * q, yy - 130 * q, (A.w + 80) * q, 170 * q);
        } else if (golge[en]) { const gw = A.w * y[2] * s * A.golge, gh = gw * .17; kutu(golge[en], x - gw / 2, yy - gh * .62, gw, gh); }
        const e = hayvan[en];
        for (const a of e.getAnimations()) a.cancel();
        if (e.classList.contains('yolda')) evde(en);   // the window changed while it went home: it is there now
        e.style.transform = geo[e.classList.contains('odak') ? 'orta' : 'yuva'][en];
      }
      if (D) {
        // the camera goes in to this point: the middle of the stage, on the grass; everything at home moves with the picture
        const cx = W / 2, cy = oy + M.golge * s;
        sahne.style.setProperty('--cx', cx + 'px'); sahne.style.setProperty('--cy', cy + 'px');
        kutu(bulanik, ox, oy, sw, sh);
        if (gunes) { kutu(gunes, ox, oy, sw, sh); [...gunes.children].forEach((e, i) => { e.style.clipPath = 'polygon(' + M.gunes[i].map(([x, y]) => (x / M.w * 100).toFixed(2) + '% ' + (y / M.h * 100).toFixed(2) + '%').join(',') + ')'; }); }
        zeminYeri(zemin, cx - ox, cy - oy, sh);
        for (const e of [oda, bulanik, gunes]) if (e) e.style.transformOrigin = (cx - ox) + 'px ' + (cy - oy) + 'px';
        for (const e of [...Object.values(golge), su, sepet, ...cali, ...Object.values(ortu)]) if (e) e.style.transformOrigin = (cx - parseFloat(e.style.left)) + 'px ' + (cy - parseFloat(e.style.top)) + 'px';
        if (bulut) kutu(bulut, 0, oy + M.golge * s, W, Math.max(0, H - oy - M.golge * s));
        // the plants: in the two corners, their feet behind the buttons
        const gw = dik ? W * .4 : Math.min(W * .25, H * .4), gh = gw * 560 / 820, ay = H - G + gh * (dik ? .34 : .3);
        kutu(on[0], -gw * .2, ay - gh, gw, gh); kutu(on[1], W - gw * .8, ay - gh, gw, gh);
      }
      if (odak) ad.style.top = geo.ad[odak];
      const r = Math.min(bosluk, W) * 1.35 * oran;
      kutu(isik, W / 2 - r / 2, by + bosluk / 2 - r / 2, r, r);
      if (odak) isilti(odak);
    }
    // the sparkles: round the animal in the middle, as big as it is
    function isilti(k) { const [x, y, r] = geo.par[k]; kutu(pirilti, x - r / 2, y - r / 2, r, r); }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();

    /* ---------- an animal comes and goes ---------- */
    const git = (k, hedef, ms, egri, bas) => {
      const e = hayvan[k], simdi = bas || getComputedStyle(e).transform;
      for (const a of e.getAnimations()) a.cancel();
      e.style.transform = hedef;
      return e.animate([{ transform: simdi }, { transform: hedef }], { duration: ms, easing: egri });
    };
    const zipla = (k, kf, o) => hayvan[k].firstElementChild.animate(kf, o);
    const evde = k => { hayvan[k].classList.remove('yolda'); golge[k]?.classList.add('var'); };
    // home: the plain pose on the way, over the room until it is there, then in its place (the rabbit behind the basket's rim)
    function eve(k) {
      if (!k) return;
      const e = hayvan[k];
      e.classList.remove('odak', 'sevinc');
      e.classList.add('yolda');
      root.classList.remove('odakta');
      git(k, geo.yuva[k], DON, 'cubic-bezier(.4,.1,.3,1)').onfinish = () => {
        evde(k);
        zipla(k, [{ transform: 'none' }, { transform: 'scale(1.06,.92)' }, { transform: 'none' }], { duration: 220, easing: 'ease-out' });
      };
      if (odak === k) odak = '';
    }
    // to the middle: happy, big, a little spring; its names; the word is said. gelis: it comes in from its own way first (sınama)
    function gel(k, gelis) {
      adim++;
      // the duck comes up in the pond: its rings are seen first
      const halka = gelis && HAYVAN[k].suda;
      golge[k]?.classList.toggle('var', !!halka);
      if (halka) later(() => { if (odak === k) golge[k].classList.remove('var'); }, 700);
      if (odak && odak !== k) eve(odak);
      odak = k;
      const e = hayvan[k], w = KELIME.find(x => x.en === k);
      e.classList.remove('yolda');
      e.classList.add('odak', 'sevinc', 'var');
      const no = adim, uzak = gelis && HAYVAN[k].yol, ms = uzak || (gelis ? GEL + 240 : GEL);
      root.classList.remove('odakta'); void root.offsetWidth;
      if (uzak) {   // from far away: plain on its way, its names when it is near
        e.classList.remove('sevinc');
        later(() => { if (no === adim && odak === k) { e.classList.add('sevinc'); root.classList.add('odakta'); } }, uzak - 260);
      } else root.classList.add('odakta');
      ad.querySelector('b').textContent = w.en;
      ad.querySelector('span').textContent = w.tr;
      ad.style.top = geo.ad[k];
      isilti(k);
      git(k, geo.orta[k], ms, uzak ? 'cubic-bezier(.5,.1,.5,1)' : 'cubic-bezier(.25,.7,.3,1)', gelis ? geo.gelis[k] : '');
      if (uzak) {   // it walks: from one side to the other at each step
        e.firstElementChild.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
        const n = HAYVAN[k].adim * 2, y = k === 'elephant' ? 2 : 6;
        zipla(k, Array.from({ length: n + 1 }, (_, i) => ({ transform: i % 2 ? 'translateY(-' + y + '%) rotate(' + (i % 4 === 1 ? 2.5 : -2.5) + 'deg)' : 'none' })), { duration: ms, easing: 'linear' });
      } else if (gelis && k !== 'fish') {   // the bird flaps, the others hop in
        const y = HAYVAN[k].kanat ? '-5%' : '-9%';
        zipla(k, [{ transform: 'none' }, { transform: 'translateY(' + y + ')' }, { transform: 'none' }, { transform: 'translateY(' + y + ')' }, { transform: 'none' }], { duration: ms, easing: 'ease-in-out' });
      }
      later(() => { if (no === adim && odak === k) zipla(k, [{ transform: 'none' }, { transform: 'scale(1.05,.93)' }, { transform: 'scale(.97,1.05) translateY(-2%)' }, { transform: 'scale(1.015,.985)' }, { transform: 'none' }], { duration: 460, easing: 'ease-out' }); }, ms - 40);
      cue('whoosh', { gain: .3 });
      later(() => { if (no === adim) { cue('pop', { gain: .35 }); say(k); } }, uzak ? uzak - 300 : gelis ? 420 : 160);
      return no;
    }
    // sınama: it looks out from behind the leaves, the bush or the rock first (ortu lies over it only then). Returns how long that takes
    function cik(k) {
      const e = hayvan[k];
      if (!ortu[k]) return 0;
      ortu[k].classList.add('var');
      e.classList.add('var', 'arkada');
      git(k, geo.gelis[k], 420, 'cubic-bezier(.3,.7,.4,1.3)', geo.gizli[k]);
      cue('pop', { gain: .25 });
      later(() => { ortu[k].classList.remove('var'); e.classList.remove('arkada'); }, CIK);
      return CIK;
    }
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: every animal, in any order ---------- */
    if (asama === 1) {
      const denenen = new Set();
      let hazir = false;
      for (const e of [...Object.values(hayvan), ...Object.values(golge)]) e.classList.add('var');
      bar.biten(0);
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      const bas = k => {
        cue('tap'); sus();
        for (const [d, b] of Object.entries(dugme)) b.classList.toggle('secili', d === k);
        const no = gel(k);
        later(() => {
          if (!denenen.has(k)) { denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size); }
          if (denenen.size === N && !hazir) {
            hazir = true;
            later(() => { kutla(); atla.textContent = 'Next Stage ▶'; atla.setAttribute('aria-label', 'Next Stage'); atla.classList.add('git'); }, 1500);
          }
        }, 300);
        later(() => { if (no === adim) { eve(k); dugme[k].classList.remove('secili'); } }, GEL + 1700);
      };
      for (const [k, b] of Object.entries(dugme)) b.onclick = () => bas(k);
      for (const [k, e] of Object.entries(hayvan)) e.onclick = () => bas(k);
      return stop;
    }

    /* ---------- 2: a question for each, every animal once; the room empty at each ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then: the owner, 23.12.2026)
    const sorular = mix(KELIME.map(k => k.en));
    let soru = -1, yanlis = 0, kilit = true;
    const sor = () => { if (soru >= 0 && soru < sorular.length) { sus(); say(sorular[soru]); } };
    // 🔊 rests while the right animal is on the stage (its name is being said)
    $('.ev-dinle').onclick = () => { if (!kilit) { cue('tap'); sor(); } };
    function sonraki() {
      soru++;
      for (const b of Object.values(dugme)) b.classList.remove('dogru', 'yanlis', 'ipucu');
      if (soru >= sorular.length) { bitir(); return; }
      for (const e of [...Object.values(hayvan), ...Object.values(golge)]) e.classList.remove('var');
      bar.soru(Math.min(soru, N - 1));
      if (soru === N) $('.ev-baslik p').textContent = 'Bir kez daha bakalım.';
      yanlis = 0;
      later(() => { kilit = false; root.dataset.soru = sorular[soru]; sor(); }, 420);
    }
    for (const [k, b] of Object.entries(dugme)) b.onclick = () => {
      if (kilit) return;
      const dogru = sorular[soru];
      if (yanlis === 0 && soru < N) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        kilit = true;
        delete root.dataset.soru;
        sus(); cue('correct');
        b.classList.remove('ipucu');
        b.classList.add('dogru');
        const once = cik(k);
        if (once) later(() => gel(k, true), once); else gel(k, true);
        const varis = once + (HAYVAN[k].yol || GEL + 240);
        root.dataset.varis = varis;
        later(() => eve(k), varis + 1500);
        later(sonraki, varis + 1500 + DON + 700);
      } else {
        const no = soru;
        cue('wrong');
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => b.classList.remove('yanlis'), 900);
        later(() => { if (!kilit && soru === no) sor(); }, 500);
        if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
      }
    };
    function bitir() {
      bar.biten(N);
      root.classList.add('bitti');
      KELIME.forEach(({ en }, i) => later(() => {
        hayvan[en].classList.add('var', 'sevinc');
        golge[en]?.classList.add('var');
        zipla(en, [{ transform: 'scale(.6)' }, { transform: 'scale(1.1)', offset: .6 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
      }, i * 110));
      later(kutla, N * 110);
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: N * 110, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    later(sonraki, 300);
    return stop;
  }

  const rozet = yer => { const P = YER[yer] || YER.ev; return '<span class="en-renk ev-rozet"><img src="' + DOSYA(P.klasor, P.rozet) + '" alt="" draggable="false"></span>'; };
  return { oyna, rozet };
})();
