// Şehirdeki Yerler (Ada 12 · Şehirdeki Yerler, 1. etap; the owner's card, pictures and yes, 2.1.2027): a town with two streets, three buildings on each, their doors shut.
// Tanıtım: a word (or its building) pressed → its light comes on, the door opens, its person comes out, walks before the building and waves; the word stands in the sky until the next touch.
// Sınama: no buttons, the building heard is pressed. Right: green light, the door opens, the person waves (~2.2 s). Wrong: the building shakes, its light comes on, the door stays shut, it says its
// own name, then the asked word is said again; two wrong: the right one shines gold. The end: all six doors open, all six wave.
//   englishSehir.oyna({ stage, asama: 1 | 2, kelimeler, baslik, bitti, sonuc(word, right) }) → stop()
// Places, sizes and distances are the picture's (DIZ); a person is as large as the building says (the owner): BUYUK px beside its 600 px canvas.
const englishSehir = (() => {
  const V = '?v=1', RESIM = n => 'assets/images/english/sehir/' + n + '.webp' + V;
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const trSoyle = t => (typeof turkceSes !== 'undefined' ? turkceSes.say(t, { rate: .95 }) : Promise.resolve(false));
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const GOREV = { yazi: 'Duyduğun yeri bul!', soyle: 'Duyduğun yeri bul!' };

  // the buildings (sources/oyun-resimleri/sehir/kesim/oyuna.py prints these). kutu: [left, top, w, h] from the middle of its foot; golge, kanat (the door's leaves): % of that box; kim: who comes out; kapi: the door's middle from the building's
  const BINA = {
    park: { kim: 'efe', kapi: -8, kutu: [-301, -356, 603, 356], golge: [-0.66, 83.15, 105.31, 20.79], kanat: { sol: [37.48, 71.07, 12.27, 19.38], sag: [49.75, 71.07, 12.6, 19.38] } },
    hospital: { kim: 'anne', kapi: 0, kutu: [-333, -508, 667, 508], golge: [-0.6, 83.07, 112.89, 20.08], kanat: { sol: [41.53, 61.61, 8.55, 21.85], sag: [50.07, 61.61, 8.55, 21.85] } },
    bakery: { kim: 'baba', kapi: 117, kutu: [-310, -520, 588, 520], golge: [4.93, 83.46, 109.01, 19.62], kanat: { tek: [65.82, 53.27, 13.78, 33.27] }, baca: [226, -505] },
    cinema: { kim: 'ela', kapi: 72, kutu: [-305, -554, 611, 554], golge: [-0.65, 84.48, 114.08, 18.41], kanat: { sol: [31.42, 61.01, 7.36, 27.26], sag: [61.37, 61.01, 7.69, 27.26] } },
    market: { kim: 'babaanne', kapi: 0, kutu: [-332, -447, 666, 447], golge: [-0.6, 80.76, 112.91, 22.82], kanat: { sol: [40.54, 50.78, 9.31, 34.23], sag: [49.85, 50.78, 9.46, 34.23] } },
    shop: { kim: 'zeynep', kapi: 0, kutu: [-277, -567, 555, 567], golge: [-0.72, 84.83, 115.5, 17.99], kanat: { tek: [43.24, 65.08, 13.33, 25.04] } }
  };
  // the people: the picture's size, how tall they are drawn on it, their height beside a grown-up's, in metres
  const KISI = { efe: [480, 460, 430, .76, 1.3], ela: [480, 460, 427, .76, 1.32], zeynep: [480, 500, 466, .82, 1.4], anne: [480, 560, 505, 1, 1.7], baba: [480, 560, 520, 1.04, 1.77], babaanne: [480, 560, 472, .92, 1.58] };
  const BUYUK = 314, AYAK = .99;      // a grown-up beside a building's canvas; where the soles are on a person's picture
  // where they stand (the owner, 2.1.2027: a phone held upright two by three, so the buildings are large; every tablet and a phone sideways three by two). kol: the columns; each row: [the buildings' feet, their scale, how far before the building a person stops (the hospital's steps: farther)]
  const DIZ = {
    telefon: { M: { ad: 'dik', w: 1500, h: 2000, x: [300, 1200], ust: 330, alt: 1620, ufuk: 500, ufukOran: .86, dolu: true }, kol: [518, 982], sokak: [[748, .61, 44], [1158, .635, 44], [1575, .66, 38]], sinama: [90, 100, 112] },
    dik: { M: { ad: 'dik', w: 1500, h: 2000, x: [300, 1200], ust: 330, alt: 1620, ufuk: 500, ufukOran: .86, dolu: true }, kol: [450, 750, 1050], sokak: [[770, .44, 80], [1470, .465, 88]], sinama: [0, 60] },
    tablet: { M: { ad: 'yatay', w: 2000, h: 1125, x: [260, 1740], ust: 100, alt: 1000, ufuk: 285, ufukOran: .88, dolu: true }, kol: [510, 1000, 1490], sokak: [[500, .625, 40, 80], [942, .69, 42]] },
    yan: { M: { ad: 'yatay', w: 2000, h: 1125, x: [260, 1740], ust: 100, alt: 1000, ufuk: 285, ufukOran: .88, dolu: true }, kol: [585, 1000, 1415], sokak: [[466, .53, 24, 55], [812, .58, 22]] }
  };
  const BAR = 58, YURU = 780, DUR = 2200;      // the bar on top, px; the walk; how long a right answer stays, ms

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const z = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(z); return z; };
    const asama = c.asama === 2 ? 2 : 1, TR = Object.fromEntries(c.kelimeler.map(k => [k[0], k[1]])), KELIME = c.kelimeler.map(k => k[0]).filter(k => BINA[k]), N = KELIME.length;
    const img = (n, s = '') => '<img' + (s ? ' class="' + s + '"' : '') + ' src="' + RESIM(n) + '" alt="" draggable="false">', yuzde = ([l, t, w, h]) => 'left:' + l + '%;top:' + t + '%;width:' + w + '%;height:' + h + '%';
    const bina = k => '<img class="shr-golge" data-k="' + k + '" src="' + RESIM(k + '-golge') + '" alt="" draggable="false">' +
      '<button type="button" class="shr-bina" data-k="' + k + '" data-hedef="' + k + '" data-esya data-zemin data-cue="basma" style="--resim:url(\'' + new URL(RESIM(k), document.baseURI).href + '\')" aria-label="' + (asama === 1 ? k : 'Bir bina') + '"><i class="shr-hale" aria-hidden="true"></i>' +
      img(k, 'shr-ev') + Object.entries(BINA[k].kanat).map(([n, y]) => '<img class="shr-kanat ' + n + '" style="' + yuzde(y) + '" src="' + RESIM(k + '-' + n) + '" alt="" draggable="false">').join('') + '</button>';
    const kisiHtml = k => { const w = BINA[k].kim; return '<canvas class="shr-kisigolge" data-golge="' + w + '" data-k="' + k + '" width="160" height="' + Math.round(160 * KISI[w][1] / KISI[w][0]) + '" aria-hidden="true"></canvas><i class="shr-temas kr-temas" data-k="' + k + '" aria-hidden="true"><b></b><b></b></i>' +
      '<div class="shr-kisi" data-k="' + k + '" data-figur="' + w + '" data-insan data-boy="' + KISI[w][4] + '"><div class="shr-yol"><div class="shr-salla">' + img(w + '-duz', 'duz') + img(w + '-el', 'el') + '</div></div></div>'; };
    c.stage.innerHTML = '<div data-malzeme="tas" data-hareket="canli" class="ev shr yeni-gorunus asama-' + asama + (asama === 2 ? ' hazirlik' : '') + '" lang="tr"><div class="ev-sahne" data-bekle><div class="ev-oda shr-arka"></div>' +
      KELIME.map(bina).join('') + KELIME.map(kisiHtml).join('') + '<canvas class="shr-fx" aria-hidden="true"></canvas><canvas class="shr-kutlu" aria-hidden="true"></canvas>' +
      '<p class="ev-ad" aria-live="polite"><b lang="en"></b><i aria-hidden="true">·</i><span></span></p></div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p>' + (asama === 1 ? 'Bir kelimeye ya da binaya dokun.' : 'Duyduğun yere dokun.') + '</p></div>' +
      '<div class="ev-alt">' + (asama === 1 ? '<div class="ev-dugmeler">' + KELIME.map(k => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + k + '">' + esc(k) + '</button>').join('') + '</div>' : '') +
      '<button type="button" class="rk-ileri" hidden>Next Stage ▶</button></div></div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne, { golge: G0 } = englishKarakter, bul = s => Object.fromEntries([...root.querySelectorAll(s)].map(e => [e.dataset.k, e]));
    const sahne = $('.ev-sahne'), arka = $('.shr-arka'), alt = $('.ev-alt'), ad = $('.ev-ad'), ileri = $('.rk-ileri'), fx = $('.shr-fx'), kutlu = $('.shr-kutlu'), bar = englishUstBar.kur(root, N), birak = englishEfekt.kimlik(root);
    const dugme = bul('.ev-dugme'), binalar = bul('.shr-bina'), golge = bul('.shr-golge'), kisi = bul('.shr-kisi'), dusen = bul('.shr-kisigolge'), temas = bul('.shr-temas');
    bar.biten(0);

    /* ---------- the town ---------- */
    let geo = null, tur = '', resim = null, isim = '', no = 0, dokun = null;
    const resimle = M => { if (tur === M.ad) return null; tur = M.ad; const i = new Image(), bu = tur; i.src = RESIM('kasaba-' + tur); arka.style.backgroundImage = 'url("' + i.src + '")'; resim = null; return i.decode().then(() => { if (live.on && tur === bu) { resim = i; golgele(); } }).catch(() => {}); };
    const olcer = document.createElement('canvas').getContext('2d'), en = x => { olcer.font = '700 100px "Baloo 2", Nunito, sans-serif'; return olcer.measureText(x).width / 100; };
    function dugmeleriDiz(W, H) {
      const d = englishSahne.altOlcu(KELIME.map(en), { W, H, kimlik: true, tv: document.documentElement.classList.contains('tv') });
      for (const [k, v] of Object.entries({ '--ev-bh': d.bh + 'px', '--ev-gap': d.araY + 'px ' + d.ara + 'px', '--shr-yazi': d.px.toFixed(1) + 'px', '--shr-pay': (d.pay - 4) / 2 + 'px', '--shr-en': Math.ceil(d.gen) + 2 + 'px' })) root.style.setProperty(k, v);
      return alt.offsetHeight;
    }
    const dizi = (W, H) => DIZ[W / H < .66 ? 'telefon' : W / H < 1.15 ? 'dik' : H < 480 || W / H > 2 ? 'yan' : 'tablet'];
    // where each building and its person stand, in the picture's px. An upright picture's sides are open on a tablet: the streets grow with what is seen of it; without buttons (sınama) the near street comes down a little
    function yerler(D, g) {
      const gorunen = Math.min(1500, g.W / g.s), b = D === DIZ.dik ? gorunen < 912 ? gorunen / 912 : 1 + .28 * Math.min(1, Math.max(0, (gorunen - 912) / 560)) : 1, out = {};
      const n = D.kol.length, orta = (D.kol[0] + D.kol[n - 1]) / 2;
      KELIME.forEach((k, i) => {
        const r = Math.floor(i / n), [y0, o0, once, uzak] = D.sokak[r], x = orta + (D.kol[i % n] - orta) * b, o = o0 * b, y = y0 + (b > 1 ? [1, .6][r] || 0 * (b - 1) * 130 : 0) + (asama === 2 && D.sinama ? D.sinama[r] : 0), B = BINA[k], w = B.kim, boy = BUYUK * o * KISI[w][3];
        const esik = (B.kutu[1] + Object.values(B.kanat)[0].reduce((a, v, j) => a + (j === 1 || j === 3 ? v : 0), 0) / 100 * B.kutu[3]) * o, kapiBoy = Object.values(B.kanat)[0][3] / 100 * B.kutu[3] * o;      // the threshold over the foot (−), the door's height
        out[k] = { x, y, o, r, px: x + B.kapi * o, py: y + (k === 'hospital' && uzak || once) * b, q: boy / KISI[w][2], esik: y + esik, ufak: Math.min(.9, kapiBoy * .92 / boy) };
      });
      return out;
    }
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const D = dizi(W, H), M = D.M, d = asama === 1 && englishSahne.dugmeler(root, { W, H }), G = asama === 2 ? 76 : d ? d.G : dugmeleriDiz(W, H);
      resimle(M);
      geo = { W, H, G, M, D, ...englishSahne.yer(M, W, H, G, BAR, d ? d.yan : 0) };
      const { s, ox, oy, sw, sh } = geo, X = x => ox + x * s, Y = y => oy + y * s, Z = geo.yer = yerler(D, geo);
      kutu(arka, ox, oy, sw, sh); englishSahne.isaret(sahne, M, geo);
      for (const k of KELIME) {
        const z = Z[k], [l, t, w, h] = BINA[k].kutu.map(v => v * z.o * s), g = BINA[k].golge, [iw, ih] = KISI[BINA[k].kim], q = z.q * s, kw = iw * q, kh = ih * q;
        golge[k].style.zIndex = 2 + 3 * z.r; binalar[k].style.zIndex = 3 + 3 * z.r; for (const e of [dusen[k], temas[k], kisi[k]]) e.style.zIndex = 4 + 3 * z.r;      // one row before the other
        kutu(binalar[k], X(z.x) + l, Y(z.y) + t, w, h); kutu(golge[k], X(z.x) + l + g[0] / 100 * w, Y(z.y) + t + g[1] / 100 * h, g[2] / 100 * w, g[3] / 100 * h);
        for (const e of [kisi[k], dusen[k]]) kutu(e, X(z.px) - kw / 2, Y(z.py) - kh * AYAK, kw, kh);
        kutu(temas[k], X(z.px) - kh * .2, Y(z.py) - kh * .03, kh * .4, kh * .05);
        G0.kur(dusen[k], 'sol', [.5, AYAK]); dusen[k].style.filter = 'blur(' + Math.max(.6, kh * .014).toFixed(1) + 'px)';
        kisi[k].style.setProperty('--kapi', 'translateY(' + ((z.esik - z.py) * s).toFixed(1) + 'px) scale(' + z.ufak.toFixed(3) + ')');
      }
      dokun = englishSahne.dokunma(binalar); golgele();
      if (isim) adYeri();
    }
    // the people's shadows: from the picture of the one who waves, in the ground's own colour there
    const elResim = Object.fromEntries(KELIME.map(k => [k, kisi[k].querySelector('.el')]));
    function golgele() {
      if (!resim || !geo?.yer) return;
      for (const k of KELIME) { const ciz = () => { if (!live.on || !resim) return; const z = G0.zemin(resim, geo.yer[k].px, geo.yer[k].py); G0.ciz(dusen[k], elResim[k], z); G0.temas(temas[k], z); }; elResim[k].complete && elResim[k].naturalWidth ? ciz() : elResim[k].addEventListener('load', ciz, { once: true }); }
    }
    // the word: in the sky, between the bar and the roofs; on a phone held sideways (and a very wide window) left of the buildings, in two lines
    function adYeri() {
      const { W, D, s, ox, oy, yer } = geo, yan = D === DIZ.yan, cati = oy + Math.min(...KELIME.map(k => yer[k].y + BINA[k].kutu[1] * yer[k].o)) * s;
      ad.classList.toggle('iki', yan);
      const solu = ox + Math.min(...KELIME.map(k => yer[k].x + BINA[k].kutu[0] * yer[k].o)) * s, enCok = yan ? solu - 24 : W - 24, ver = p => { root.style.setProperty('--shr-ad', p.toFixed(1) + 'px'); return ad.offsetWidth; };
      let px = yan ? geo.H < 480 ? 34 : 64 : W >= 600 ? Math.max(44, Math.min(60, (cati - BAR) * .8)) : Math.max(32, Math.min(42, W * .1)), g = ver(px); if (g > enCok) g = ver(px * enCok / g);
      const b = ad.offsetHeight, y = yan ? (geo.H - geo.G + BAR) / 2 : Math.min(BAR + b * .9, Math.max(BAR + b / 2 + 2, (BAR + cati) / 2));
      ad.style.left = (yan ? Math.max(12, solu / 2 - g / 2) : (W - g) / 2) + 'px'; ad.style.top = Math.max(BAR, y - b / 2) + 'px';
    }
    const yazma = () => { isim = ''; ad.classList.remove('var'); };
    function yaz(k) { yazma(); isim = k; ad.querySelector('b').textContent = k; ad.querySelector('span').textContent = TR[k]; adYeri(); void ad.offsetWidth; ad.classList.add('var'); }
    const isik = (k, tur) => { for (const t of ['acik', 'dogru', 'yanlis', 'ipucu']) binalar[k].classList.toggle(t, t === tur); };
    const sil = () => { englishEfekt.temizle(fx); englishEfekt.temizle(kutlu); };
    const son = {};      // each door's own count: a move cut short does nothing afterwards
    /** The door opens, the person comes out, walks before the building and waves. */
    function ac(k) {
      const bu = son[k] = (son[k] || 0) + 1, hala = fn => () => { if (son[k] === bu) fn(); }, e = kisi[k], yol = e.querySelector('.shr-yol'), kapi = e.style.getPropertyValue('--kapi');
      binalar[k].classList.add('kapi'); cue('door', { gain: .35 });
      later(hala(() => {
        e.classList.add('var', 'yuru'); temas[k].classList.add('var');
        const n = 5, [dy, o] = [/translateY\(([-\d.]+)px/, /scale\(([\d.]+)/].map(r => +r.exec(kapi)[1]);      // small steps, nearer and larger
        const adim = (bas, t) => { const p = t / n, v = o + (1 - o) * p; return bas ? { transform: 'translateY(' + (dy * (1 - p)).toFixed(1) + 'px) scale(' + v.toFixed(3) + ') rotate(' + (t % 2 ? 1.6 : -1.6) * (p < 1 ? 1 : 0) + 'deg)', opacity: 1 } : { transform: 'translateY(' + (dy * (1 - p)).toFixed(1) + 'px) scale(' + v.toFixed(3) + ')' }; };
        yol.animate([{ ...adim(true, 0), opacity: 0 }, { opacity: 1, offset: .12 }, ...Array.from({ length: n }, (_, i) => ({ ...adim(true, i + 1), offset: (i + 1) / n }))], { duration: YURU, easing: 'linear' });
        temas[k].animate([{ ...adim(false, 0), opacity: 0 }, adim(false, n)], { duration: YURU, easing: 'linear' });
      }), 230);
      later(hala(() => { e.classList.remove('yuru'); e.classList.add('selam'); dusen[k].classList.add('var'); }), 230 + YURU);
      if (BINA[k].baca && resim) later(hala(() => { const z = geo.yer[k], S = cizimi(); englishEfekt.oynat(fx, 'buhar', z.x + BINA[k].baca[0] * z.o, z.y + BINA[k].baca[1] * z.o, { sahne: S, geo, ekle: true, olcek: .5 }); }), 400);      // the oven is lit
    }
    let S0 = null, S0tur = ''; const cizimi = () => { if (S0tur !== tur) { S0 = englishCizim.sahne(resim, { ...geo.M, alt: geo.M.h }, { isik: 'sol', olcek: geo.s }); S0tur = tur; } return S0; };
    function kapat(k) { son[k] = (son[k] || 0) + 1; kisi[k].classList.remove('var', 'yuru', 'selam'); temas[k].classList.remove('var'); dusen[k].classList.remove('var'); binalar[k].classList.remove('kapi'); isik(k, ''); }
    const hepsiniKapat = (bu = '') => { sil(); for (const k of KELIME) if (k !== bu) kapat(k); };
    // the building under a press
    const neresi = e => (!e.detail && e.target.closest?.('.shr-bina')?.dataset.k) || dokun?.bul(e.clientX, e.clientY) || '';

    const ro = new ResizeObserver(yerlestir); ro.observe(root);
    const ilk = resimle(dizi(root.clientWidth, root.clientHeight).M); yerlestir();
    const yazi = englishSahne.YAZI(); yazi.then(() => { if (live.on) yerlestir(); });
    if (typeof ingilizceSes !== 'undefined') ingilizceSes.hazirla?.(KELIME);
    englishSahne.hazir(sahne, [ilk, yazi, ...[...root.querySelectorAll('.shr-bina img, .shr-golge')].map(i => i.decode())]);
    const kutla = () => { cue('island', { gain: .7 }); englishEfekt.oynat(kutlu, 'kutlama'); };
    function stop() { if (!live.on) return; live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); birak(); sil(); }

    /* ---------- 1: the words ---------- */
    if (asama === 1) {
      const denenen = new Set();
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      const sec = k => {
        const bu = ++no; sus(); hepsiniKapat(); yaz(k); isik(k, 'acik'); ac(k);
        for (const d in dugme) dugme[d].classList.toggle('secili', d === k);
        later(() => { if (bu === no) say(k); }, 380);
        if (denenen.has(k)) return;
        denenen.add(k); dugme[k].classList.add('denendi'); bar.biten(denenen.size);
        if (denenen.size === N) later(() => { kutla(); englishUstBar.gec(root); }, 2400);
      };
      englishSahne.basma(dugme, sec);
      sahne.onclick = e => { const k = neresi(e); if (k) { cue('tap'); sec(k); } };
      englishUstBar.ucur(root);
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    // a word missed at its first try is asked once more at the end (sorular grows; nothing is saved then)
    const sorular = mix(KELIME);
    let soru = -1, yanlis = 0, kilit = true;
    const kapa = () => { kilit = true; root.classList.add('kilitli'); delete root.dataset.soru; };
    const sor = k => { kilit = false; root.classList.remove('kilitli'); root.dataset.soru = k; return say(k); };
    // the word said to its end (and at least en ms; never more than 3.5 s)
    const bitince = (k, en) => Promise.all([Promise.race([say(k), new Promise(r => setTimeout(r, 3500))]), new Promise(r => setTimeout(r, en))]);
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(sorular[soru]); } };
    function sonraki() { const k = sorular[++soru]; yanlis = 0; bar.soru(Math.min(soru, N - 1)); later(() => sor(k), 250); }
    sahne.onclick = e => {
      if (kilit) return;
      const k = neresi(e); if (!k) return;
      const dogru = sorular[soru], ilkDeneme = !yanlis && soru < N;
      kapa(); sus(); if (ilkDeneme) { c.sonuc?.(dogru, k === dogru); if (k !== dogru) sorular.push(dogru); }
      isik(dogru, '');
      if (k === dogru) {
        cue('correct'); isik(k, 'dogru'); yaz(k); ac(k); later(() => say(k), 420);
        later(() => { hepsiniKapat(); yazma(); later(soru === sorular.length - 1 ? bitir : sonraki, 380); }, DUR + 500);
      } else {
        cue('wrong'); yanlis++; isik(k, 'yanlis'); yaz(k);
        binalar[k].animate([0, -5, 5, -4, 4, -2, 0].map(x => ({ transform: 'translateX(' + x + 'px)' })), { duration: 420 });
        later(() => bitince(k, 1100).then(() => { if (!live.on) return; isik(k, ''); yazma(); if (yanlis >= 2) isik(dogru, 'ipucu'); later(() => sor(dogru), 200); }), 300);
      }
    };
    function bitir() {
      root.classList.remove('kilitli'); root.classList.add('bitti'); bar.biten(N); yazma();
      KELIME.forEach((k, i) => later(() => { isik(k, 'acik'); ac(k); }, 140 * i)); later(kutla, 900);
      ileri.hidden = false; ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 1500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    englishUstBar.basla(root, { yazi: GOREV.yazi, soyle: () => { sus(); trSoyle(GOREV.soyle); }, dokun: () => { cue('tap'); sus(); }, bitti: () => { englishUstBar.ucur(root, 'hemen'); root.classList.remove('hazirlik'); later(sonraki, 400); } });
    return stop;
  }

  const rozet = () => '<span class="en-renk shr-rozet"><img src="' + RESIM('rozet') + '" alt="" draggable="false"></span>';
  /** The town into the device while the child looks at the path (koy.js: this etap is the next one). */
  const hazirla = () => { new Image().src = RESIM('kasaba-' + (innerWidth / innerHeight < 1.15 ? 'dik' : 'yatay')); };
  return { oyna, rozet, hazirla };
})();
englishOyunlar.motor('sehir', englishSehir);
