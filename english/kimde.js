// Kimde Ne Var? (Ada 8 · Kural İstasyonu, 1. etap; the owner's plan, 27.12.2026: ingilizceoyunlar.md › OY-A8-KURAL): the rule of have / has (Kural Kartı 11).
// The garden of the yellow house: Efe, Ela, Zeynep and Pamuk in front, Emir and Nehir behind them, over each head a thing in a soap bubble. Efe is the one who speaks.
// - asama 1, tanıtım: everybody has a ruler; two buttons, have and has. Pressed, those it goes with light up one after the other (I, you, we, they · he, she, it, Nehir), Efe
//   turns to them, his bubble says the sentence. Both heard: Next Stage ▶ (Atla » before that).
// - asama 2: the Kural Kartı, then 8 questions in two steps. On the wooden sign "Who has a blue bag?", in Efe's bubble "[ ] [ ] a blue bag.": first who (three buttons), it goes
//   into the bubble and the sign leaves (its has would mislead); then have / has (two buttons). Right: the soap bubble bursts, the thing comes into the raised hands.
//   Wrong at who: the bubbles of those who have it jump; wrong at have / has: the one row of the rule. After two wrong the right button glows. None is asked again at the end.
// "you" is only somebody in front, "we" always has Efe in it, "they" never; she is Nehir, Zeynep or Ela, never the one who is "you" in the same round, and no choice where a girl is meant by another word; Nehir is the one said by name.
// The shadows on the grass: karakter.js's golge, the light from the left, as in the picture. No camera, nobody comes nearer, a hop only in joy (the owner, 27.12.2026).
// englishKimde.oyna(c): c = { stage, asama: 1 | 2, baslik, sonuc('kim-he' | 'has-he', right), bitti() }. Returns a stop function. englishKimde.rozet(): the etap's picture on the path.
const englishKimde = (() => {
  const E = 'assets/images/english/', V = '.webp?v=1', R = n => E + 'kimde/' + n + V;
  const say = w => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const cue = (n, o) => { if (typeof playCue === 'function') playCue(n, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const HOPARLOR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  const YAPRAK = '<svg class="kn-yaprak" viewBox="0 0 26 20" aria-hidden="true"><path d="M2 16Q4 4 15 6Q12 16 2 16Z" fill="#7fb04a"/><path d="M12 15Q17 4 25 8Q22 17 12 15Z" fill="#94c25a"/></svg>';

  // everybody: how tall against Efe (of the whole picture, hair too: Zeynep's bun makes her taller, so that her eyes and shoulders are level with the others'; the owner, 27.12.2026), the picture of a pose; Pamuk's pictures are the living room's
  const KIM = ['emir', 'nehir', 'efe', 'ela', 'zeynep', 'pamuk'], BOY = { efe: 1, ela: .98, zeynep: 1.05, emir: 1.1, nehir: .84, pamuk: 1 };
  const POZ = (k, p) => k === 'pamuk' ? E + 'odalar/pamuk-' + (p === 'sevin' ? 'salla' : 'otur') + V : R(k + '-' + p);
  // the children's picture: 560 × 560, the soles at 552, the figure 460 high; Pamuk's 570 × 615, cut close
  const KUTU = k => k === 'pamuk' ? [570, 615, 1, 1] : [560, 560, 552 / 560, 460 / 560];
  // the two pictures of the garden, in their px. x, ust, alt: what must be seen; su: a soap bubble's width; each one: [the soles' middle, their line, scale]
  const YER = {
    dik: { ad: 'dik', w: 1125, h: 2000, x: [108, 1015], ust: 600, alt: 1690, su: 136, emir: [440, 1130, .72], nehir: [775, 1130, .72], efe: [234, 1570, .9], pamuk: [442, 1600, .28], ela: [627, 1570, .9], zeynep: [888, 1570, .9] },
    yatay: { ad: 'yatay', w: 2000, h: 1125, x: [330, 1670], ust: 330, alt: 985, su: 100, emir: [798, 800, .6], nehir: [1235, 800, .6], efe: [618, 935, .74], pamuk: [898, 962, .235], ela: [1080, 935, .74], zeynep: [1390, 935, .74] }
  };

  const FIIL = ['have', 'has'], fiil = o => /^(I|You|We|They)$/.test(o) ? 'have' : 'has', KURAL_SIRA = { have: 'I · you · we · they', has: 'he · she · it' };
  const arkada = k => k === 'emir' || k === 'nehir';
  // the tanıtım: who, the sentence's end, its Turkish
  const TANIT = {
    have: [['I', ['efe'], 'a ruler', 'Benim bir cetvelim var.'], ['You', ['ela'], 'a ruler', 'Senin bir cetvelin var.'], ['We', ['efe', 'ela'], 'rulers', 'Bizim cetvellerimiz var.'], ['They', ['emir', 'nehir'], 'rulers', 'Onların cetvelleri var.']],
    has: [['He', ['emir'], 'a ruler', 'Onun bir cetveli var.'], ['She', ['zeynep'], 'a ruler', 'Onun bir cetveli var.'], ['It', ['pamuk'], 'a ruler', 'Onun bir cetveli var.'], ['Nehir', ['nehir'], 'a ruler', 'Nehir’in bir cetveli var.']]
  };
  // the questions: the subject, who it may be, the thing, the sentence's end, its Turkish, the two other subjects on the buttons (never one that could be right too)
  const SORU = [
    { o: 'I', kim: [['efe']], e: 'book', son: 'a book', tr: 'Benim bir kitabım var.', yan: ['You', 'They'] },
    { o: 'You', kim: [['ela'], ['zeynep']], e: 'ruler', son: 'a ruler', tr: 'Senin bir cetvelin var.', yan: ['I', 'They'] },
    { o: 'We', kim: [['efe', 'ela'], ['efe', 'zeynep']], e: 'pencil', son: 'pencils', tr: 'Bizim kurşun kalemlerimiz var.', yan: ['They', 'It'] },
    { o: 'They', kim: [['emir', 'nehir'], ['ela', 'zeynep']], e: 'notebook', son: 'notebooks', tr: 'Onların defterleri var.', yan: ['We', 'I'] },
    { o: 'He', kim: [['emir']], e: 'bag', son: 'a blue bag', tr: 'Onun mavi bir çantası var.', yan: ['She', 'They'] },
    { o: 'She', kim: [['nehir'], ['zeynep'], ['ela']], e: 'scissors', son: 'red scissors', tr: 'Onun kırmızı bir makası var.', yan: ['He', 'We'] },
    { o: 'It', kim: [['pamuk']], e: 'pencil', son: 'a pencil', tr: 'Onun bir kurşun kalemi var.', yan: ['We', 'They'] },
    { o: 'Nehir', kim: [['nehir']], e: 'eraser', son: 'an eraser', tr: 'Nehir’in bir silgisi var.', yan: ['He', 'They'] }
  ];
  const ESYA = ['book', 'ruler', 'pencil', 'notebook', 'bag', 'scissors', 'eraser'];
  const KURAL = {
    kural: 'I, you, we, they ile have; he, she, it ve tek bir isimle has deriz.',
    html: '<b lang="en">I, You, We, They</b> ile <b lang="en">have</b>; <b lang="en">He, She, It</b> ve tek bir isimle <b lang="en">has</b> deriz.'
  };
  // where Efe looks while he says it: Emir stands right behind him (almost his whole back), Nehir farther to the right, the two together between them (the owner, 27.12.2026)
  const efePoz = (o, kim) => o === 'I' || o === 'We' ? 'ben' : o === 'You' ? 'sag' : !kim.some(arkada) ? 'onsag' : !kim.includes('nehir') ? 'geri' : kim.includes('emir') ? 'gerisag' : 'arkasag';

  // the eight, mixed: never the same thing twice running, never one answer (have, has) three times running
  function sec() {
    let r;
    do r = mix(SORU); while (r.some((q, i) => i && (q.e === r[i - 1].e || (i > 1 && fiil(q.o) === fiil(r[i - 1].o) && fiil(q.o) === fiil(r[i - 2].o)))));
    // she: each of the three girls as often; "you" is another girl
    const she = mix(SORU.find(q => q.o === 'She').kim)[0], kisi = q => q.o === 'She' ? she : mix(q.kim.filter(k => q.o !== 'You' || k[0] !== she[0]))[0];
    return r.map(q => { const kim = kisi(q), kalan = mix(ESYA.filter(e => e !== q.e)); return { ...q, kim, secenek: mix([q.o, ...q.yan]), esya: Object.fromEntries(KIM.map(k => [k, kim.includes(k) ? q.e : kalan.pop()])) }; });
  }

  function oyna(c) {
    const live = { on: true, timers: [] };
    const later = (fn, ms) => { const t = setTimeout(() => { if (live.on) fn(); }, ms); live.timers.push(t); return t; };
    const asama = c.asama === 2 ? 2 : 1, N = asama === 1 ? 2 : SORU.length, im = (src, s = '') => '<img' + (s ? ' class="' + s + '"' : '') + ' src="' + src + '" alt="" draggable="false">';
    const ornek = ([o, [k]]) => '<button type="button" class="yk-ornek" data-o="' + o + '" lang="en"><span class="yk-resim" aria-hidden="true">' + (o === 'We' || o === 'They' ? TANIT.have.find(x => x[0] === o)[1] : [k]).map(k => im(POZ(k, 'duz'))).join('') + '</span><span>' + o + ' <b>' + fiil(o) + '</b></span></button>';
    c.stage.innerHTML = '<div class="ev yk kn asama-' + asama + (asama === 2 ? ' kartta' : '') + '" lang="tr"><div class="ev-sahne">' + englishSahne.zemin() + '<div class="ev-oda"></div><i class="kn-hava" aria-hidden="true"></i>' +
      KIM.map(k => '<i class="kn-isik" data-k="' + k + '" aria-hidden="true"></i><canvas class="kn-golge" data-golge="' + k + '" width="110" height="110" aria-hidden="true"></canvas><i class="kn-temas kr-temas" data-k="' + k + '" aria-hidden="true"><b></b><b></b></i>').join('') +
      KIM.map(k => '<div class="kn-kisi" data-k="' + k + '" data-figur="' + k + '"' + (k === 'pamuk' ? '' : ' data-insan') + '><div class="kn-nefes">' + im(POZ(k, 'duz')) + '</div></div>').join('') +
      KIM.map(k => '<div class="kn-su" data-k="' + k + '" data-esya><i class="kn-top" aria-hidden="true"></i><img alt="" draggable="false"></div>').join('') + '</div>' +
      englishUstBar.html({ toplam: N, sol: asama === 2 ? englishUstBar.dinle : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="ev-baslik"><h2 id="eng1-prompt" tabindex="-1"></h2><p>' + (asama === 1 ? 'Bir kelimeye dokun, Efe’yi dinle.' : 'Kimde var? Efe’nin cümlesini tamamla.') + '</p></div>' +
      '<div class="kn-ust"><p class="kn-tabela" hidden></p><button type="button" class="kn-balon" aria-live="polite" hidden></button></div>' +
      '<div class="ev-alt"><div class="ev-dugmeler"></div>' + (asama === 2 ? '<button type="button" class="rk-ileri" hidden>Next Stage ▶</button>' : '') + '</div>' +
      (asama === 2 ? '<div class="yk-kart"><div><p class="yk-kart-bas">📐 Kural Kartı</p><div class="yk-kural"><p>' + KURAL.html + '</p><button type="button" class="ub-dugme yk-dinle" aria-label="Kuralı dinle">' + HOPARLOR + '</button></div>' +
        '<div class="yk-ornekler">' + TANIT.have.map(ornek).join('') + TANIT.has.map(ornek).join('') + '</div><button type="button" class="rk-ileri yk-basla">Başla ▶</button></div></div>' : '') + '</div>';
    const root = c.stage.querySelector('.ev'), $ = s => root.querySelector(s), { kutu } = englishSahne;
    root.style.setProperty('--ev-tavan', '#8fcbe6'); root.style.setProperty('--ev-yer', '#8db04b'); root.style.setProperty('--ev-yer2', '#7ea044');
    $('#eng1-prompt').textContent = c.baslik;
    const bul = s => Object.fromEntries([...root.querySelectorAll(s)].map(e => [e.dataset.k || e.dataset.golge, e]));
    const sahne = $('.ev-sahne'), alt = $('.ev-alt'), ust = $('.kn-ust'), tabela = $('.kn-tabela'), balon = $('.kn-balon'), dugmeler = $('.ev-dugmeler'), bar = englishUstBar.kur(root, N);
    const kisi = bul('.kn-kisi'), su = bul('.kn-su'), golge = bul('.kn-golge'), temas = bul('.kn-temas'), isik = bul('.kn-isik'); let dugme = {};
    bar.biten(0);
    // every pose is in before it is needed
    const RESIM = {}; for (const k of KIM) for (const p of ['duz', 'sevin', ...(k === 'efe' ? ['ben', 'sag', 'arkasag', 'geri', 'gerisag', 'onsag'] : k === 'ela' || k === 'zeynep' ? ['don'] : [])]) (RESIM[k + p] = new Image()).src = POZ(k, p);

    /* ---------- the garden ---------- */
    let geo = null, tur = '';
    function yerlestir() {
      const W = root.clientWidth, H = root.clientHeight;
      if (!root.isConnected || !W || !H) return;
      const dik = W / H < 1.15, alcak = H < 480, bh = Math.round(Math.max(alcak ? 44 : 48, Math.min(H * .07, 62))), bg = W < 420 ? 10 : 16;
      root.classList.toggle('alcak', alcak);
      for (const [k, v] of Object.entries({ bh: bh + 'px', gap: bg + 'px', bw: Math.min(180, (W - 20 - 2 * bg) / 3) + 'px', yazi: Math.min(bh * .5, W * .064, 30).toFixed(1) + 'px' })) root.style.setProperty('--ev-' + k, v);
      const M = YER[dik ? 'dik' : 'yatay'], G = alt.offsetHeight, ub = $('.ub').offsetTop + 42;
      if (tur !== M.ad) { tur = M.ad; for (const e of [$('.ev-oda'), $('.ev-zemin')]) e.style.setProperty('background', 'url("' + R('bahce-' + tur) + '") 0 0 / 100% 100% no-repeat', 'important'); }
      geo = { W, H, M, G, ...englishSahne.yer(M, W, H, G, alcak ? ub + 14 : ub + 66 + 2.4 * Math.max(21, Math.min(31, Math.min(W, H) * .03))) };   // under the sign and the bubble
      geo.oy = Math.min(0, Math.max(geo.oy, H - geo.sh));                                   // the sky reaches the top
      // a short phone: the garden a little lower, so that the sign and the bubble do not touch Emir's thing
      const su_ = Math.max(M.su * geo.s, alcak ? 57 : 60), yazi = Math.max(21, Math.min(31, Math.min(W, H) * .03));
      if (!alcak) geo.oy += Math.max(0, Math.min(ub + 72 + 2.4 * yazi - (geo.oy + (M.emir[1] - 460 * M.emir[2] * BOY.emir) * geo.s - su_ * 1.1), H - G - 12 - (geo.oy + (M.pamuk[1] + 6) * geo.s), -geo.oy));
      const { s, ox, oy, sw, sh, dar } = geo;
      kutu($('.ev-oda'), ox, oy, sw, sh); kutu($('.ev-zemin'), ox, oy + sh - 3, sw, sh);
      sahne.classList.toggle('dar', dar); sahne.classList.toggle('yatay', !dik);
      for (const k of KIM) {
        const [x, y, q0] = M[k], q = q0 * BOY[k] * s, [w, h, ayak, net] = KUTU(k), cx = ox + x * s, cy = oy + y * s, boy = h * net * q, gen = k === 'pamuk' ? 1.1 : .5;
        const yeri = [cx - w * q / 2, cy - h * ayak * q, w * q, h * q];
        kutu(kisi[k], ...yeri); kutu(golge[k], ...yeri); kisi[k].style.setProperty('--ayak', ayak * 100 + '%');
        englishKarakter.golge.kur(golge[k], 'sol', [.5, ayak]); golge[k].style.filter = 'blur(' + (boy * .017).toFixed(1) + 'px)';
        kutu(temas[k], cx - gen / 2 * boy, cy - .034 * boy, gen * boy, .05 * boy);
        kutu(isik[k], cx - .55 * boy, cy - .11 * boy, 1.1 * boy, .2 * boy);
        const b = su_; kutu(su[k], cx - b / 2, cy - boy - b * 1.06, b, b);
      }
      // the bubble's tail over Efe's head
      const u = ust.getBoundingClientRect(), r = root.getBoundingClientRect(); balon.style.setProperty('--uc', Math.max(26, Math.min(u.width - 40, ox + M.efe[0] * s - (u.left - r.left))) + 'px');
    }
    const golgele = k => { const i = RESIM[k + kisi[k].dataset.poz]; if (i?.complete && i.naturalWidth) englishKarakter.golge.ciz(golge[k], i, { renk: '30, 62, 18', koyu: .56 }); };
    function poz(k, p) { if (kisi[k].dataset.poz === p) return; kisi[k].dataset.poz = p; const i = RESIM[k + p] || RESIM[k + 'duz']; kisi[k].querySelector('img').src = i.src; if (i.complete) golgele(k); else i.addEventListener('load', () => { if (live.on && kisi[k].dataset.poz === p) golgele(k); }); }
    // who is spoken of: lit, the others a little darker; Efe turns to them
    function vurgula(kim, o) {
      root.classList.toggle('odakli', !!kim);
      for (const k of KIM) for (const e of [kisi[k], su[k], isik[k]]) e.classList.toggle('on', !!kim?.includes(k));
      for (const k of KIM) poz(k, !kim ? 'duz' : k === 'efe' ? efePoz(o, kim) : o === 'You' && kim.includes(k) ? 'don' : 'duz');
    }
    function esyala(esya) { for (const k of KIM) { su[k].classList.remove('patladi', 'zipla'); su[k].querySelector('img').src = R(esya[k]); su[k].dataset.ne = esya[k]; } }
    // only in joy, and gently (the owner, 27.12.2026)
    const hopla = e => e.animate([{ transform: 'none' }, { transform: 'translateY(-4%)', offset: .45 }, { transform: 'none' }], { duration: 480, easing: 'ease-in-out' });
    for (const k of KIM) poz(k, 'duz');
    esyala(Object.fromEntries(KIM.map(k => [k, 'ruler'])));

    /* ---------- the sign, Efe's bubble, the buttons ---------- */
    let soylenen = '';
    const bos = simdi => '<i class="bos' + (simdi ? ' simdi' : '') + '" aria-label="boşluk"></i>', dolu = t => '<b>' + t + '</b>';
    const giris = e => e.animate([{ scale: .85, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    function balonla(o, f, son, tr = '') { const yeni = balon.hidden; balon.hidden = false; balon.innerHTML = '<span lang="en">' + (o ? dolu(o) : bos(true)) + ' ' + (f ? dolu(f) : bos(!!o)) + ' ' + son + '.</span>' + (tr ? '<small>' + tr + '</small>' : '') + YAPRAK; if (yeni) giris(balon); }
    function tabelala(html, sinif = '') { tabela.hidden = !html; if (html) { tabela.className = 'kn-tabela ' + sinif; tabela.innerHTML = html; giris(tabela); } }
    balon.onclick = () => { if (soylenen) { cue('tap'); sus(); say(soylenen); } };
    function dugmele(liste, bas) {
      dugmeler.innerHTML = liste.map(d => '<button type="button" class="ev-dugme tema-dug" lang="en" data-k="' + d + '">' + d + '</button>').join('');
      dugme = Object.fromEntries([...dugmeler.children].map(b => [b.dataset.k, b])); for (const d of liste) dugme[d].onclick = () => bas(d);
    }
    const kutla = () => {
      cue('island', { gain: .7 });
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(root, geo.W / 2, geo.H * .4, { colours: ['#ffd43b', '#8fbf7a', '#7cc4e8', '#d4573f', '#ffffff'], symbols: ['★', '✦', '•'], count: 30, spread: Math.max(90, geo.W * .35), fall: 10 });
    };
    const ro = new ResizeObserver(yerlestir);
    function stop() { live.on = false; sus(); ro.disconnect(); live.timers.forEach(clearTimeout); }

    if (asama === 1) {
      const denendi = new Set(); let no = 0;
      dugmele(FIIL, f => {
        const bu = ++no; cue('tap'); sus();
        for (const d of FIIL) dugme[d].classList.toggle('secili', d === f);
        TANIT[f].forEach(([o, kim, son, tr], i) => later(() => {
          if (bu !== no) return;
          soylenen = o + ' ' + f + ' ' + son + '.';
          vurgula(kim, o); balonla(o, f, son, tr); say(soylenen);
        }, 150 + i * 2700));
        later(() => {
          if (bu !== no) return;
          vurgula(null); dugme[f].classList.remove('secili'); dugme[f].classList.add('denendi'); denendi.add(f); bar.biten(denendi.size);
          if (denendi.size === 2 && !$('.ub-atla').classList.contains('git')) { englishUstBar.gec(root); cue('star'); }
        }, 150 + 4 * 2700);
      });
      $('.ub-atla').onclick = () => { cue('tap'); stop(); c.bitti(); };
      ro.observe(root); yerlestir(); englishUstBar.ucur(root);
      return stop;
    }

    /* ---------- the questions ---------- */
    const sorular = sec(), ileri = $('.ev-alt .rk-ileri');
    let soru = -1, adim = 0, yanlis = 0, kilit = true;
    dugmele(sorular[0].secenek, () => {}); ro.observe(root); yerlestir();
    const dogrusu = () => adim === 1 ? sorular[soru].o : fiil(sorular[soru].o);
    const ac = () => { kilit = false; root.dataset.soru = dogrusu(); root.dataset.adim = adim; };
    $('.ub-dinle').onclick = () => { if (!kilit) { cue('tap'); sus(); say(soylenen); } };
    function sonraki() {
      const q = sorular[++soru]; adim = 1; yanlis = 0;
      bar.soru(soru); vurgula(null); esyala(q.esya); cue('hop', { gain: .25 });
      // "you" is somebody Efe speaks to: he looks at them already
      if (q.o === 'You') { poz('efe', 'sag'); poz(q.kim[0], 'don'); }
      soylenen = 'Who has ' + q.son + '?'; tabelala('<span lang="en">' + soylenen + '</span>'); balonla('', '', q.son); dugmele(q.secenek, bas);
      later(() => { say(soylenen); ac(); }, 500);
    }
    function ikinci() {
      const q = sorular[soru]; adim = 2; yanlis = 0;
      tabelala(''); vurgula(q.kim, q.o); balonla(q.o, '', q.son); dugmele(FIIL, bas); later(ac, 250);
    }
    function bas(d) {
      if (kilit) return;
      const q = sorular[soru], f = fiil(q.o), dogru = d === dogrusu();
      kilit = true; delete root.dataset.soru;
      if (yanlis === 0) c.sonuc?.((adim === 1 ? 'kim-' : f + '-') + q.o.toLowerCase(), dogru);
      sus();
      if (dogru) {
        for (const x in dugme) { dugme[x].classList.remove('ipucu', 'yanlis'); dugme[x].classList.toggle('sondu', x !== d); }
        dugme[d].classList.add('dogru');
        if (adim === 1) { cue('tap'); cue('star', { gain: .5 }); balonla(q.o, '', q.son); vurgula(q.kim, q.o); say(q.o); later(ikinci, 1000); return; }
        cue('correct'); tabelala(''); soylenen = q.o + ' ' + f + ' ' + q.son + '.'; balonla(q.o, f, q.son, q.tr);
        later(() => { cue('pop', { gain: .6 }); for (const k of q.kim) { su[k].classList.add('patladi'); poz(k, 'sevin'); hopla(kisi[k]); } }, 200);
        later(() => say(soylenen), 520);
        later(soru === N - 1 ? bitir : sonraki, 3700);
      } else {
        cue('wrong'); yanlis++; dugme[d].classList.add('yanlis');
        if (adim === 1) for (const k of q.kim) { const e = su[k]; e.classList.remove('zipla'); void e.offsetWidth; e.classList.add('zipla'); }
        else tabelala('<span lang="en">' + (q.o === 'Nehir' ? 'Nehir = she' : KURAL_SIRA[f]) + ' <i>→</i> <b>' + f + '</b></span>', 'kural');
        later(() => { dugme[d].classList.remove('yanlis'); if (yanlis >= 2) dugme[dogrusu()].classList.add('ipucu'); ac(); }, adim === 1 ? 1300 : 1700);
      }
    }
    function bitir() {
      bar.biten(N); vurgula(null); root.classList.add('bitti'); balon.hidden = true; tabelala('');
      kutla(); for (const k of KIM) { su[k].classList.add('patladi'); poz(k, 'sevin'); later(() => hopla(kisi[k]), KIM.indexOf(k) * 130); }
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 500, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- the Kural Kartı, then the first question ---------- */
    $('.yk-dinle').onclick = () => { sus(); if ((typeof playCue !== 'function' || !playCue.isOn || playCue.isOn()) && typeof turkceSes !== 'undefined') turkceSes.say(KURAL.kural, { rate: .95 }); };
    for (const b of root.querySelectorAll('.yk-ornek')) b.onclick = () => {
      const [o, , son] = [...TANIT.have, ...TANIT.has].find(x => x[0] === b.dataset.o);
      cue('tap'); sus();
      say(o + ' ' + fiil(o) + ' ' + son + '.');
    };
    $('.yk-basla').onclick = () => { sus(); cue('start'); root.classList.remove('kartta'); englishUstBar.ucur(root); englishUstBar.hazir(root).then(() => later(sonraki, 450)); };
    return stop;
  }

  const rozet = () => '<span class="en-renk kn-rozet"><img src="' + R('ela-duz') + '" alt="" draggable="false"><i><img src="' + R('ruler') + '" alt="" draggable="false"></i></span>';
  return { oyna, rozet };
})();
