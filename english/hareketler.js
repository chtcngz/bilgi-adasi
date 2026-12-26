// Hayvanlar Harekette (Ada 6 · Hareketler, 1. etap; the owner's plan, 23.12.2026: ingilizceoyunlar.md › OY-A6-HAREKET): five verbs, each done by one animal.
// One meadow (upright on a phone, wide on a tablet). All five are always on it (the owner, 23.12.2026), each at rest in its own place: the
// horse on the far grass by the bush, the bird on the bush, the duck in the pond, the monkey at the tree's foot, the rabbit in front.
// Only the one asked or pressed moves: one short round, back to its place and its pose 1.
// - asama 1 (tanıtım): five word buttons. One pressed: its animal does it once, "swim · yüzmek" over it, the word is said. A new
//   press cuts the one before at once (it is back in its place). Atla » on the top right; when all five are tried it becomes Next Stage ▶.
// - asama 2 (sınama): 5 questions in a mixed order. The animal does its move again and again, with a rest of 2 s, until it is answered;
//   the word is not said by itself, 🔊 says it. Right: the move once more, the word written and said, then the next one. Wrong: the
//   button shakes and the pressed verb's own animal does it once, with its names (the owner, 23.12.2026), then the asked one goes on (an
//   answer is taken at any moment); after two wrong the right one glows. A verb missed at its first try is asked once more at the end;
//   then all five move together, and Next Stage ▶.
// A move leaves its marks (efekt): water drops, dust, grass, leaves; swim and jump have a soft sound, in the first round only.
// An animal always faces the way it goes; its names stand still over it, in a place where no other animal is.
// Depth (the owner, 24.12.2026): the horse far and small, the rabbit near and big; the plants, the clouds' shadows and the haze are sahne.js's.
//   The scene itself stands still and sharp: a camera and a blur were tried and taken out (the owner, 24.12.2026).
// The look (buttons, names, heading) is evde.css's; hareketler.css has only this game's own.
// englishHareketler.oyna(c): c = { stage, asama: 1 | 2, kelimeler: [[en, tr], …], baslik, sonuc(word, right), bitti() }. Returns a stop function.
// englishHareketler.rozet(): the etap's picture on the path (HTML): the jumping rabbit.
// englishHareketler.hayvanlar(kim), .cayir(root, kim, YER): the animals' HTML and the meadow itself, shared with Şimdi Ne Yapıyor? (simdi.js), which has two
//   more moves here, eat (the same horse) and sleep (the cat), and places of its own.
const englishHareketler = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/hareketler/' + name + '.webp?v=1';
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  // the animals' pictures (tools/poz/hareketler.json): w, h: the canvas; goz: its anchor's height on it (the canvas's middle across);
  // orta: the body's middle, so far to the right of the anchor (it turns round there); poz: how many poses;
  // taban: from the anchor down to the feet, pose by pose (so the feet stay on the ground)
  const HAYVAN = {
    swim: { ad: 'ördek', w: 994, h: 611, goz: 534, orta: -18, poz: 2 },
    fly: { ad: 'kuş', w: 904, h: 596, goz: 232, orta: 165, poz: 3, taban: [363, 241, 350] },
    run: { ad: 'at', w: 1022, h: 521, goz: 124, orta: 185, poz: 3, taban: [396, 371, 358] },
    jump: { ad: 'tavşan', w: 816, h: 509, goz: 220, orta: 100, poz: 3, taban: [274, 288, 276] },
    climb: { ad: 'maymun', w: 548, h: 580, goz: 151, orta: 0, poz: 3, taban: [321, 397, 427] },
    // Doğada Keşif's (simdi.js uses them); the horse's pose 1 is run's pose 1, line for line. resim: the pictures' name; agiz: its mouth, from the anchor
    eat: { ad: 'at', resim: 'doga/horse', w: 976, h: 518, goz: 516, orta: -146, poz: 3, taban: [0, 0, 0], agiz: -444 },
    sleep: { ad: 'kedi', resim: 'doga/cat', w: 814, h: 801, goz: 798, orta: 0, poz: 2, taban: [0, 0] }
  };
  const GOLGE = { swim: 560, run: 470, jump: 380, climb: 330, sleep: 640 };      // a shadow's width, on the canvas
  // the two meadows. x: what must be seen, left to right; ust, alt: up and down; each animal: b its scale, its places in the picture's pixels
  // (x: its body's middle; the first one is where it rests), yer: the ground under its feet, ad: its names' middle
  const YER = {
    dik: { ad: 'cayir-dikey', w: 1500, h: 2000, x: [90, 1490], ust: 420, alt: 1800, ufuk: 950,
      run: { b: .4, x: [570, 900], yer: 1040, tur: 2, ad: [675, 745] },
      fly: { b: .37, x: [235, 690], yer: 880, y: 560, ad: [450, 350] },
      swim: { b: .52, x: [400, 310, 500], y: 1450, ad: [430, 1110] },
      climb: { b: .5, bas: 1085, x: 1116, y: [980, 790], yer: 1214, ad: [1090, 1290] },
      jump: { b: .8, x: [850, 970, 740], yer: 1790, h: 80, ad: [850, 1270] } },
    yatay: { ad: 'cayir-yatay', w: 2000, h: 1333, x: [0, 2000], ust: 200, alt: 1262, ufuk: 735,
      run: { b: .43, x: [700, 1280], yer: 845, tur: 1, ad: [960, 560] },
      fly: { b: .37, x: [235, 640], yer: 640, y: 480, ad: [1110, 440] },
      swim: { b: .5, x: [450, 330, 570], y: 1110, ad: [290, 795] },
      climb: { b: .52, bas: 1575, x: 1602, y: [690, 500], yer: 936, ad: [1100, 535] },
      jump: { b: .74, x: [1130, 1290, 980], yer: 1240, h: 110, ad: [1200, 590] } }
  };
  // how far away each one is (sahne.js › pus)
  const PUS = { run: .9, eat: .9, fly: .3, climb: .2, swim: 0, sleep: -.2, jump: -.6 };
  // each animal's round: sure(Y) s long; at t s: { p: the pose, x: the body's middle, y: the anchor, geri: it faces right, g: its shadow 0–1 }.
  // t = 0 and the end are its place and pose 1 (dur). kal: done again and again it goes on without a rest (it is still eating, still asleep)
  const ayak = (k, p, Y) => Y.yer - HAYVAN[k].taban[p - 1] * Y.b;
  const HAREKET = {
    swim: {
      dur: Y => ({ p: 1, x: Y.x[0], y: Y.y, g: 1 }), sure: () => 3.2,
      git(t, Y) {
        const [o, a, c] = Y.x, f = t / 3.2, m = t % 1.6;
        const [x, geri] = f < .25 ? [o - (o - a) * f * 4, false] : f < .75 ? [a + (c - a) * (f - .25) * 2, true] : [c - (c - o) * (f - .75) * 4, false];
        return { p: m > .95 && m < 1.3 ? 2 : 1, x, y: Y.y + 6 * Math.sin(f * Math.PI * 4), geri, g: 1 };
      }
    },
    fly: {
      dur: Y => ({ p: 1, x: Y.x[0], y: ayak('fly', 1, Y), geri: true, g: 0 }), sure: () => 3.6,
      git(t, Y) {     // one round: up over the meadow, back in a higher bow, down on the bush
        const f = t / 3.6, a = f * Math.PI * 2, y0 = ayak('fly', 1, Y);
        return { p: Math.floor(t / .2) % 2 + 2, x: Y.x[0] + (Y.x[1] - Y.x[0]) * (1 - Math.cos(a)) / 2, y: y0 + (Y.y - y0) * Math.sin(a / 2) ** .7 - 45 * Math.sin(a), geri: f < .5, g: 0 };
      }
    },
    run: {
      dur: Y => ({ p: 1, x: Y.x[0], y: ayak('run', 1, Y), geri: true, g: 1 }), sure: Y => 2 * Y.tur * (Y.x[1] - Y.x[0]) / 440,
      git(t, Y) {
        const [a, b] = Y.x, L = b - a, d = t * 440 % (2 * L), p = Math.floor(t / .19) % 2 + 2;
        return { p, x: d < L ? a + d : b - (d - L), y: ayak('run', p, Y), geri: d < L, g: 1 };
      }
    },
    jump: {
      dur: Y => ({ p: 1, x: Y.x[0], y: ayak('jump', 1, Y), g: 1 }), sure: () => 2.8,
      git(t, Y) {     // four short bows: right, back, left, back
        const [o, c, a] = Y.x, n = Math.min(3, Math.floor(t / .7)), [x0, x1] = [[o, c], [c, o], [o, a], [a, o]][n], f = Math.min(1, (t - n * .7) / .54), h = 4 * f * (1 - f), y = ayak('jump', 1, Y);
        return { p: f === 1 ? 1 : f > .25 && f < .75 ? 3 : 2, x: x0 + (x1 - x0) * f, y: y - Y.h * h, geri: x1 > x0, g: 1 - .6 * h };
      }
    },
    climb: {
      dur: Y => ({ p: 1, x: Y.bas, y: ayak('climb', 1, Y), g: 1 }), sure: () => 3.3,
      git(t, Y) {     // up in five pulls, it looks round, then down again
        const [a, b] = Y.y, SN = .3, n = Math.floor(t / SN);
        if (n < 5) return { p: n % 2 + 2, x: Y.x, y: a + (b - a) * (n + Math.min(1, (t / SN - n) * 1.7)) / 5, g: 0 };
        if (t < 1.95) return { p: 3, x: Y.x, y: b, g: 0 };
        return { p: Math.floor(t / .22) % 2 + 2, x: Y.x, y: b + (a - b) * Math.min(1, (t - 1.95) / 1.3), g: 0 };
      }
    },
    eat: {      // its head goes down to the grass, comes up and it chews, in turn
      dur: Y => ({ p: 1, x: Y.x[0], y: ayak('eat', 1, Y), geri: true, g: 1 }), sure: () => 3.4, kal: true,
      git(t, Y) { return { p: t < .35 ? 1 : (t - .35) % 2.1 < 1.2 ? 2 : 3, x: Y.x[0], y: ayak('eat', 1, Y), geri: true, g: 1 }; }
    },
    sleep: {
      dur: Y => ({ p: 1, x: Y.x[0], y: ayak('sleep', 1, Y), g: 1 }), sure: () => 3.4, kal: true,
      git(t, Y) { return { p: t < .5 ? 1 : 2, x: Y.x[0], y: ayak('sleep', 1, Y), g: 1 }; }
    }
  };

  // the animals (kim: their verbs) with their shadows, and the marks their moves leave. A horse that runs and eats is one horse: two elements, one seen at a time
  // a verb with a 2 (swim2) is a second animal of its kind, at a place of its own (YER.swim2; gec: it begins so many s later): They are swimming (simdi.js)
  const cins = k => k.replace('2', ''), es = k => (k.endsWith('2') ? ' data-es' : '');
  const hayvanlar = kim => kim.map(e => [cins(e), es(e)]).map(([k, es]) => (GOLGE[k] ? '<i class="ev-golge var' + (k === 'swim' ? ' halka' : '') + '" data-g="' + k + '"' + es + ' aria-hidden="true"></i>' : '') +
    '<div class="hk-hayvan" data-k="' + k + '"' + es + ' role="img" aria-label="' + HAYVAN[k].ad + '">' + Array.from({ length: HAYVAN[k].poz }, (_, i) => '<img src="' +
      (HAYVAN[k].resim ? 'assets/images/english/' + HAYVAN[k].resim + '-' + (i + 1) + '.webp?v=1' : RESIM(k + '-' + (i + 1))) + '" alt="" draggable="false">').join('') +
    (k === 'sleep' ? '<span class="hk-zzz" aria-hidden="true"><b>z</b><b>z</b><b>Z</b></span>' : '') + '</div>').join('') + '<div class="hk-efekt" aria-hidden="true"></div>';

  // the meadow in root (.ev-sahne with sahne.js's layers and hayvanlar's HTML). Returns { yerles(W, H, G, ust): everybody in their places for a window W × H with
  // G px of buttons, returns geo; goster(kim, bekle); sure(k): a move's length, ms; dur() }
  function cayir(root, kim, YER) {
    const sahne = root.querySelector('.ev-sahne'), { kutu } = englishSahne, hayvan = {}, golge = {};
    for (const k of kim) { const c = cins(k) + '"]' + (es(k) ? '[data-es]' : ':not([data-es])'); hayvan[k] = root.querySelector('.hk-hayvan[data-k="' + c); golge[k] = root.querySelector('.ev-golge[data-g="' + c); hayvan[k].style.setProperty('--pus', englishSahne.pus(PUS[cins(k)])); }
    let geo = null, tur = '', kare = 0;
    const isler = {};    // the animals that move now: the word -> when the move began (ms)
    let ara = 0;         // the rest between two rounds (ms); 0: one round only
    function yerles(W, H, G, ust) {
      const M = YER[W / H < 1.15 ? 'dik' : 'yatay'];
      if (tur !== M.ad) { tur = M.ad; for (const e of sahne.querySelectorAll('.ev-oda, .ev-zemin')) e.style.backgroundImage = 'url("' + RESIM(M.ad) + '")'; }
      const g = englishSahne.yer(M, W, H, G, ust), { s, ox, oy } = g;
      englishSahne.ser(sahne, M, g, W, H, G);
      geo = { W, H, M, s, ox, oy, ust };
      for (const k in hayvan) {
        const A = HAYVAN[cins(k)], q = M[k].b * s;
        Object.assign(hayvan[k].style, { width: A.w * q + 'px', height: A.h * q + 'px', left: -A.w * q / 2 + 'px', top: -A.goz * q + 'px', transformOrigin: '50% ' + A.goz / A.h * 100 + '%' });
        hayvan[k].style.setProperty('--ayak', Math.min(100, (A.goz + (A.taban?.[0] || A.h)) / A.h * 100) + '%');
        if (golge[k]) { const gw = GOLGE[cins(k)] * q; kutu(golge[k], -gw / 2, -gw * .13, gw, gw * .26); }
      }
      ciz(performance.now());
      return geo;
    }
    /* what a move leaves behind. An animal's moment (an: its step, its bow, its pull) changes: iz draws that one's marks */
    const efekt = root.querySelector('.hk-efekt'), an = {};
    let sesli = false;      // the moves' own sounds: the first round, never when all five move
    const rast = (a, b) => a + Math.random() * (b - a);
    // n marks of a kind at a place of the picture (its pixels), each en wide, thrown dx, dy away and falling dus down
    function sac(tur, n, x, y, [en, dx, dy, dus, ms]) {
      const { s, ox, oy } = geo;
      for (let i = 0; i < n; i++) {
        const e = document.createElement('i'), w = Math.max(tur === 'toz' ? 9 : 4, en * s * rast(.7, 1.2)), X = ox + (x + rast(-22, 22)) * s, Y = oy + y * s, a = rast(...dx) * s, b = -rast(...dy) * s, r = rast(-160, 160);
        e.className = tur;
        e.style.cssText = 'width:' + w + 'px;height:' + w * (tur === 'toz' ? 1 : tur === 'su' ? 1.25 : .55) + 'px';
        const yer = (p, q, k, d) => 'translate(' + (X + p - w / 2).toFixed(1) + 'px,' + (Y + q - w / 2).toFixed(1) + 'px) rotate(' + (tur === 'su' || tur === 'toz' ? 0 : d) + 'deg) scale(' + k + ')';
        efekt.append(e);
        e.animate([{ transform: yer(0, 0, .5, 0), opacity: 1, easing: 'ease-out' }, { transform: yer(a * .6, b, 1, r * .5), opacity: 1, offset: .4, easing: 'ease-in' }, { transform: yer(a, b + dus * s, tur === 'toz' ? 1.7 : .85, r), opacity: 0 }],
          { duration: ms * rast(.85, 1.15) }).onfinish = () => e.remove();
      }
    }
    function iz(kim, t, h, Y) {
      const k = cins(kim);
      const geri = h.geri ? -1 : 1, ilk = sesli && t < HAREKET[k].sure(Y);
      const bu = k === 'swim' ? Math.floor((t + .65) / .8) : k === 'run' ? Math.floor(t / .19) : k === 'jump' ? Math.floor(t / .7) * 2 + (t % .7 >= .54 ? 1 : 0) : k === 'climb' ? Math.floor(t / .3) : k === 'eat' && h.p === 2 ? Math.floor(t / .4) : 0;
      if (an[kim] === bu) return;
      an[kim] = bu;
      if (k === 'eat' && bu) return void sac('cimen', 3, h.x + (HAYVAN.eat.orta - HAYVAN.eat.agiz) * Y.b, Y.yer - 8, [30, [0, 60], [8, 30], 20, 600]);
      if (k === 'swim') {     // at each wing beat (odd: the winged pose) more water
        sac('su', bu % 2 ? 4 : 7, h.x - 150 * geri, Y.y + 14, [26, [-95 * geri, 15 * geri], [35, 100], 45, 680]);
        if (ilk && bu % 2 === 0) cue('splash', { gain: .5, ambient: true });
      } else if (k === 'run') sac('toz', 3, h.x + 105 * geri, Y.yer - 8, [66, [10 * geri, 80 * geri], [10, 44], -10, 680]);
      else if (k === 'jump') {
        if (bu % 2) sac('cimen', 8, h.x, Y.yer - 4, [36, [-95, 95], [35, 85], 25, 560]);
        else if (ilk) cue('hop', { gain: .6, rate: 1 + bu % 4 * .06, ambient: true });
      } else if (k === 'climb' && bu < 11 && bu % 2 === 0) sac('yaprak', 2, h.x + rast(...(Y.yaprak || [-90, 60])), h.y - 70, [50, [-70, 40], [0, 12], 230, 1300]);
    }
    function ciz(simdi) {
      const { M, s, ox, oy } = geo;
      for (const k in hayvan) {
        const Y = M[k], A = HAYVAN[cins(k)], I = HAREKET[cins(k)], e = hayvan[k], sure = I.sure(Y) * 1000;
        let t = k in isler ? Math.max(0, simdi - isler[k] - (Y.gec || 0) * 1000) : -1;
        if (t >= sure) { sesli = false; if (!ara) { delete isler[k]; t = -1; } else if (!I.kal) { t %= sure + ara; if (t >= sure) t = -1; } }
        const h = t < 0 ? I.dur(Y) : I.git(t / 1000, Y), yon = h.geri ? -1 : 1;
        e.classList.toggle('isde', t >= 0);
        if (k === 'eat') { e.style.opacity = t < 0 ? 0 : 1; hayvan.run.style.opacity = t < 0 ? 1 : 0; }
        if (t >= 0) iz(k, t / 1000, h, Y);
        if (e.dataset.p !== String(h.p)) { e.dataset.p = h.p; [...e.querySelectorAll('img')].forEach((im, i) => im.classList.toggle('acik', i === h.p - 1)); }
        const x = ox + (h.x - A.orta * Y.b * yon) * s;
        e.style.transform = 'translate(' + x.toFixed(1) + 'px,' + (oy + h.y * s).toFixed(1) + 'px) scaleX(' + yon + ')';
        if (golge[k]) {
          golge[k].style.transform = 'translate(' + (ox + h.x * s).toFixed(1) + 'px,' + (oy + (Y.yer - 6 || Y.y + 14) * s).toFixed(1) + 'px) scale(' + (.35 + .65 * h.g).toFixed(3) + ')';
          golge[k].style.opacity = h.g;
        }
      }
    }
    const dongu = simdi => { if (!root.isConnected) return; if (geo) ciz(simdi); kare = requestAnimationFrame(dongu); };
    // these animals begin their move (from its start), the others are in their places at once; bekle: the rest before it is done again
    const goster = (kim, bekle = 0) => { for (const k in isler) delete isler[k]; for (const k in an) delete an[k]; ara = bekle; sesli = new Set(kim.map(cins)).size === 1; const t = performance.now(); for (const k of kim) isler[k] = t; if (geo) ciz(t); };
    const sure = k => HAREKET[k].sure(geo.M[k]) * 1000;
    kare = requestAnimationFrame(dongu);
    return { yerles, goster, sure, dur: () => cancelAnimationFrame(kare) };
  }

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, KELIME = c.kelimeler.filter(k => HAYVAN[k[0]]), N = KELIME.length, TR = Object.fromEntries(KELIME.map(k => [k[0], k[1]]));
    c.stage.innerHTML = '<div class="ev hk asama-' + asama + '" lang="tr"><div class="ev-sahne"><div class="hk-dunya">' + englishSahne.zemin() + englishSahne.katman() +
      hayvanlar(KELIME.map(k => k[0])) + '</div>' + englishSahne.bitki(y => RESIM('cayir-on-' + y)) + '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N,
        sol: asama === 2 ? '<button type="button" class="ub-dugme ev-dinle" aria-label="Kelimeyi dinle">' + HOPARLOR + '</button>' : '',
        sag: asama === 1 ? '<button type="button" class="ub-atla" aria-label="Atla">Atla <span aria-hidden="true">»</span></button>' : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' +
      (asama === 1 ? 'Bir kelimeye dokun, hayvanı izle.' : 'Hayvan ne yapıyor? Kelimesine dokun.') + '</p></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler">' + KELIME.map(([k]) => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + esc(k) + '</button>').join('') +
      '</div><button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s);
    ['#cfe8ee', '#8aa74f', '#7f9c49'].forEach((r, i) => root.style.setProperty('--ev-' + ['tavan', 'yer', 'yer2'][i], r));
    const ad = $('.ev-ad'), alt = $('.ev-alt'), ileri = $('.rk-ileri'), atla = $('.ub-atla');
    const dugme = {}, { yerles, goster, sure, dur } = cayir(root, KELIME.map(k => k[0]), YER), bar = englishUstBar.kur(root, N);
    for (const [k] of KELIME) dugme[k] = $('.ev-dugme[data-k="' + k + '"]');

    /* ---------- the meadow ---------- */
    let geo = null, yazili = '';
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, kol = dik ? 3 : N, gap = W < 420 ? 8 : 10;
      const bw = Math.floor(Math.min((Math.min(W, dik ? 560 : 1000) - 24 - (kol - 1) * gap) / kol, 170)), bh = Math.round(Math.max(44, Math.min(H * .07, 62)));
      for (const [k, v] of Object.entries({ kol, bw: bw + 'px', bh: bh + 'px', gap: gap + 'px', yazi: Math.round(Math.min(bh * .46, bw * .24, 27)) + 'px' })) root.style.setProperty('--ev-' + k, v);
      geo = yerles(W, H, alt.offsetHeight, $('.ub').offsetTop + 42);
      const adH = Math.max(34, Math.min(W * .1, H * .085, 60));
      root.style.setProperty('--ev-ad', adH + 'px');
      geo.adH = adH;
      adYeri();
    }
    // the names stand still over the place where the animal moves, inside the window and under the heading
    function adYeri() {
      if (!yazili || !geo) return;
      const { W, M, s, ox, oy, adH, ust } = geo, [x, y] = M[yazili].ad, w = ad.offsetWidth, tepe = root.getBoundingClientRect().top;
      const p = $('.ev-baslik').getBoundingClientRect().bottom - tepe;
      ad.style.left = Math.max(10, Math.min(W - w - 10, ox + x * s - w / 2)) + 'px';
      ad.style.top = Math.max(ust + 4, p + 4, oy + y * s - adH / 2) + 'px';
    }
    const yaz = k => {
      root.classList.remove('yazili');
      yazili = k;
      if (!k) return;
      ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k];
      adYeri(); void ad.offsetWidth; root.classList.add('yazili');
    };
    const ro = new ResizeObserver(yerlestir);
    ro.observe(root);
    yerlestir();
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4,
        { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#f59f5a', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    function stop() { live.on = false; sus(); ro.disconnect(); dur(); live.timers.forEach(clearTimeout); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      let no = 0;
      atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
      for (const [k] of KELIME) dugme[k].onclick = () => {
        const bu = ++no;
        cue('tap'); sus();
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        goster([k]); yaz(k);
        later(() => { if (bu === no) say(k); }, 250);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); atla.textContent = 'Next Stage ▶'; atla.setAttribute('aria-label', 'Next Stage'); atla.classList.add('git'); }, 2200);
      };
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then: the owner, 23.12.2026)
    const sorular = mix(KELIME.map(k => k[0]));
    let soru = -1, yanlis = 0, kilit = true, basis = 0;     // basis: the presses so far (a wrong verb's show ends at the next one)
    $('.ev-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    function sonraki() {
      const k = sorular[++soru];
      yaz('');
      for (const d in dugme) dugme[d].classList.remove('dogru', 'yanlis', 'ipucu');
      bar.soru(Math.min(soru, N - 1));
      if (soru === N) $('.ev-baslik p').textContent = 'Bir kez daha bakalım.';
      yanlis = 0;
      goster([k], 2000);
      cue('pop', { gain: .25 });
      later(() => { kilit = false; root.dataset.soru = k; }, 350);
    }
    for (const [k] of KELIME) dugme[k].onclick = () => {
      if (kilit) return;
      const b = dugme[k], dogru = sorular[soru];
      const bu = ++basis;
      if (yanlis === 0 && soru < N) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      if (k === dogru) {
        kilit = true;
        delete root.dataset.soru;
        sus(); cue('correct');
        b.classList.remove('ipucu');
        b.classList.add('dogru');
        goster([k]); yaz(k);
        later(() => say(k), 350);
        later(soru === sorular.length - 1 ? bitir : sonraki, Math.max(1900, sure(k) + 350));
      } else {
        cue('wrong');
        yanlis++;
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        later(() => b.classList.remove('yanlis'), 900);
        goster([k]); yaz(k); sus();     // what it really means; then the question goes on
        later(() => { if (basis === bu) say(k); }, 350);
        later(() => { if (basis === bu) { yaz(''); goster([dogru], 2000); } }, sure(k) + 250);
        if (yanlis >= 2) dugme[dogru].classList.add('ipucu');
      }
    };
    function bitir() {
      yaz('');
      bar.biten(N);
      root.classList.add('bitti');
      goster(KELIME.map(k => k[0]), 900);
      kutla();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 300, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }
    later(sonraki, 300);
    return stop;
  }

  const rozet = () => '<span class="en-renk ev-rozet"><img src="' + RESIM('jump-3') + '" alt="" draggable="false"></span>';
  return { oyna, rozet, hayvanlar, cayir, YER };
})();
