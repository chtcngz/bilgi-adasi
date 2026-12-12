// Koalanın Gardırobu (English for Kids, Ada 3 · Kıyafetler, the owner 12.12.2026): the game of the etaps Üst ve Alt Giyim (koala: 1)
// and Dış Giyim ve Aksesuar (koala: 2) in kelimeler.js, in place of their cards. A koala (the owner's drawing) stands on a dim
// stage under a soft spotlight; the etap's six clothes are buttons at the bottom (their pictures, cut from the owner's dressed
// koalas by tools/koala_kes.py: assets/images/english/koala/). The clothes pile up on her, as on a real child (the owner):
//   the tops layer, the last one put on over the others (a sweater over a shirt, a collar peeking out), trousers and skirt take each other's place, a
//   shoes and socks come with their koala's lower legs, which take the place of hers (ortu-ayak); the shoes over socks without
//   them (shoes-yalin); socks put on again take the shoes off (the owner), so they show. A dress takes the tops and the bottoms off (and a top or a bottom takes the dress off), jacket and coat take each other's place
//   and go over everything, shoes go over the socks, the bag over all, the hat on the head. A piece hides what is under it above
//   its hem (ortu-<piece>.webp), so nothing peeks out at its sides; the head is drawn over the clothes, so a collar sits under
//   the chin. Etap 2 starts with the t-shirt and the trousers of etap 1 on, so the coat and the jacket have something to cover.
//   A fabric tag floats at the top and shows the word and its Turkish.
//   1 (tanıtım): every button, in any order (each says its word under its picture): the piece flies from its button to the koala,
//     appears with a sparkle and stays, she jumps for joy (hearts and stars), the word is said. Its button is lit while she wears
//     it, and a tried button keeps its ✓. Every button tried: a happy dance, and ⏭ Atla at the top becomes Next Stage ▶ (the
//     owner: nothing covers the koala, the child may go on dressing her).
//   2 (sınama, 6 questions): every piece once, in a new order, the koala as at the start. Only the word is said (the owner: no
//     colour, so the child finds the piece by the word, never by its colour); the buttons are pictures only. Tapping the tag or
//     the koala says it again. The right one: she puts it on and jumps for joy, the tag shows the word. A wrong one: it turns red
//     and shakes, she shakes her head, the word is said again; after the second wrong one the right one glows. A word's first try
//     is saved (c.sonuc(word, right)). After the sixth: a happy dance, Next Stage ▶ where the buttons were (it ends the etap).
// englishKoala.oyna(c): c = { stage, asama: 1 | 2, etap: 1 | 2, kelimeler ([[en, tr], …]), baslik, sonuc(word, right), bitti() }.
// Returns a stop function. englishKoala.rozet(etap): the etap's picture on the path (HTML).
const englishKoala = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const V = 2;
  const RESIM = name => 'assets/images/english/koala/' + name + '.webp?v=' + V;
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ---------- the clothes ---------- */
  // dosya: its pictures' name; yer: where it goes (ust a top, alt trousers or skirt, elbise, dis jacket or coat; the others alone)
  const PARCA = {
    't-shirt': { dosya: 'tshirt', yer: 'ust' }, 'shirt': { dosya: 'shirt', yer: 'ust' }, 'sweater': { dosya: 'sweater', yer: 'ust' },
    'trousers': { dosya: 'trousers', yer: 'alt' }, 'skirt': { dosya: 'skirt', yer: 'alt' }, 'dress': { dosya: 'dress', yer: 'elbise' },
    'jacket': { dosya: 'jacket', yer: 'dis' }, 'coat': { dosya: 'coat', yer: 'dis' },
    'hat': { dosya: 'hat', yer: 'sapka' }, 'shoes': { dosya: 'shoes', yer: 'ayakkabi' }, 'socks': { dosya: 'socks', yer: 'corap' }, 'bag': { dosya: 'bag', yer: 'canta' }
  };
  // the order they are drawn in, from the body out (the tops in the order she put them on; the head goes over them, then the hat)
  const SIRA = ['socks', 'shoes', 'trousers', 'skirt', 't-shirt', 'shirt', 'sweater', 'dress', 'jacket', 'coat', 'bag'];
  // what each outer piece hides above its hem
  const ORTUR = {
    sweater: ['t-shirt', 'shirt'],
    jacket: ['t-shirt', 'shirt', 'sweater', 'dress'],
    coat: ['t-shirt', 'shirt', 'sweater', 'dress', 'skirt', 'trousers', 'jacket']
  };
  // what she wears when the etap starts
  const BASLANGIC = { 1: [], 2: ['t-shirt', 'trousers'] };
  // a piece goes on: the pieces it takes off go
  function giy(set, w) {
    const yer = PARCA[w].yer, s = new Set(set);
    const cikar = f => { for (const x of [...s]) if (f(PARCA[x].yer)) s.delete(x); };
    if (yer === 'ust') cikar(y => y === 'elbise');
    else if (yer === 'alt') cikar(y => y === 'alt' || y === 'elbise');
    else if (yer === 'elbise') cikar(y => y === 'ust' || y === 'alt');
    else if (yer === 'dis') cikar(y => y === 'dis');
    // socks put on (again) take the shoes off, so the child sees them go on (the owner)
    else if (yer === 'corap') cikar(y => y === 'ayakkabi');
    s.delete(w);
    s.add(w);
    return s;
  }

  /* ---------- the pictures, loaded once ---------- */
  let yuk = null;
  const resimYukle = name => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = RESIM(name); });
  function yukle() {
    if (yuk) return yuk;
    const adlar = ['govde', 'bas', ...Object.values(PARCA).map(p => p.dosya), ...Object.keys(ORTUR).map(k => 'ortu-' + k), 'shoes-yalin', 'ortu-ayak'];
    yuk = Promise.all(adlar.map(a => resimYukle(a).then(i => [a, i]))).then(list => {
      const R = Object.fromEntries(list);
      // each piece's middle, from its picture (where it flies to)
      const orta = {};
      const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true });
      for (const [w, p] of Object.entries(PARCA)) {
        const im = R[p.dosya];
        if (!im) continue;
        c.width = im.naturalWidth; c.height = im.naturalHeight;
        g.clearRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0);
        try {
          const d = g.getImageData(0, 0, c.width, c.height).data;
          let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
          for (let y = 0; y < c.height; y += 2) for (let x = 0; x < c.width; x += 2) if (d[(y * c.width + x) * 4 + 3] > 100) {
            if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
          }
          orta[w] = { x: (x0 + x1) / 2 / c.width, y: (y0 + y1) / 2 / c.height };
        } catch { orta[w] = { x: 0.5, y: 0.6 }; }
      }
      return { R, orta };
    });
    return yuk;
  }

  // the koala in her clothes, on a canvas of the pictures' size
  function ciz(canvas, R, set) {
    const W = R.govde.naturalWidth, H = R.govde.naturalHeight;
    if (canvas.width !== W) { canvas.width = W; canvas.height = H; }
    const g = canvas.getContext('2d');
    g.clearRect(0, 0, W, H);
    let tmp = null;
    const kesik = (im, maskeler) => {
      tmp ||= Object.assign(document.createElement('canvas'), { width: W, height: H });
      const t = tmp.getContext('2d');
      t.globalCompositeOperation = 'source-over';
      t.clearRect(0, 0, W, H);
      t.drawImage(im, 0, 0);
      t.globalCompositeOperation = 'destination-out';
      for (const m of maskeler) t.drawImage(m, 0, 0);
      g.drawImage(tmp, 0, 0);
    };
    // shoes and socks bring their own lower legs: the plain koala's feet go under them
    if ((set.has('shoes') || set.has('socks')) && R['ortu-ayak']) kesik(R.govde, [R['ortu-ayak']]);
    else g.drawImage(R.govde, 0, 0);
    // the tops in the order she put them on (the last one over the others, so the child always sees it go on)
    const ustSira = [...set].filter(w => PARCA[w].yer === 'ust');
    const liste = SIRA.flatMap(w => PARCA[w].yer === 'ust' ? (w === 't-shirt' ? ustSira : []) : set.has(w) ? [w] : []);
    liste.forEach((w, i) => {
      // the shoes over the socks: without their legs, so the socks show above them
      const im = w === 'shoes' && set.has('socks') && R['shoes-yalin'] ? R['shoes-yalin'] : R[PARCA[w].dosya];
      if (!im) return;
      // the outer pieces over it hide it above their hem
      const ustler = liste.slice(i + 1).filter(o => ORTUR[o]?.includes(w) && R['ortu-' + o]);
      if (ustler.length) kesik(im, ustler.map(o => R['ortu-' + o]));
      else g.drawImage(im, 0, 0);
    });
    if (R.bas) g.drawImage(R.bas, 0, 0);
    if (set.has('hat') && R.hat) g.drawImage(R.hat, 0, 0);
  }

  function oyna(c) {
    const live = { on: true };
    const asama = c.asama === 2 ? 2 : 1, etap = c.etap === 2 ? 2 : 1;
    const words = (c.kelimeler || []).map(k => k[0]).filter(w => PARCA[w]);
    const tr = new Map(c.kelimeler || []);
    c.stage.innerHTML = '<div class="rk kl"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">' + (asama === 1 ? '👗 Kıyafetlere dokun, koala giysin!' : '👂 Dinle, doğru kıyafete dokun!') + '</p></div>' +
      '<div class="rk-alan kl-alan"><div class="kl-sahne" aria-hidden="true"><i class="kl-perde sol"></i><i class="kl-perde sag"></i>' +
      '<i class="kl-zemin"></i><i class="kl-isik"></i><i class="kl-havuz"></i>' + '<b class="kl-toz"></b>'.repeat(7) + '</div>' +
      '<div class="kl-koala" role="img" aria-label="Koala"><canvas></canvas></div>' +
      '<div class="bb-etiket kl-etiket" aria-live="polite"><div class="bb-etiket-yazi"></div></div>' +
      (asama === 1 ? '<button type="button" class="rk-atla" aria-label="Atla">Atla »</button>' : '') +
      '<div class="rk-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button>' +
      (asama === 2 ? '<div class="bb-noktalar" aria-hidden="true">' + '<i></i>'.repeat(words.length) + '</div>' : '') +
      '<div class="kl-dugmeler">' +
      words.map(w => '<button type="button" class="kl-dugme" data-w="' + esc(w) + '" aria-label="' + esc(asama === 1 ? w : 'Kıyafet') + '">' +
        '<img src="' + RESIM('ikon-' + PARCA[w].dosya) + '" alt="" draggable="false">' +
        (asama === 1 ? '<span lang="en">' + esc(w) + '</span><i class="rk-tik" aria-hidden="true">✓</i>' : '') + '</button>').join('') +
      '</div></div></div></div>';
    const root = c.stage.querySelector('.kl'), alan = root.querySelector('.rk-alan');
    const koala = root.querySelector('.kl-koala'), canvas = koala.querySelector('canvas');
    const etiket = root.querySelector('.kl-etiket'), etiketYazi = root.querySelector('.bb-etiket-yazi');
    const alt = root.querySelector('.rk-alt'), ileri = root.querySelector('.rk-ileri'), kutuDugme = root.querySelector('.kl-dugmeler');
    const buttons = [...root.querySelectorAll('.kl-dugme')];
    const noktalar = [...root.querySelectorAll('.bb-noktalar i')];
    const atla = root.querySelector('.rk-atla');
    const tozlar = [...root.querySelectorAll('.kl-toz')];
    tozlar.forEach((t, i) => { t.style.setProperty('--i', i); t.style.setProperty('--x', (18 + ((i * 37) % 64)) + '%'); });

    /* ---------- the stage: the koala stands on the floor above the buttons, the tag floats at the top ---------- */
    let ORAN = 395 / 526;   // the koala's pictures (tools/koala_kes.py), set again from govde.webp once loaded
    let etUst = 10, kutu = { x: 0, y: 0, w: 0, h: 0 };
    function yerlestir() {
      if (!root.isConnected) return;
      const w = alan.clientWidth, h = alan.clientHeight;
      if (!w || !h) return;
      kutuDugme.classList.toggle('genis', w >= 620);
      const ew = Math.max(150, Math.min(w * 0.6, 300));
      etiket.style.width = ew + 'px';
      const eh = etiket.offsetHeight || ew * 0.32;
      etUst = atla && (w + ew) / 2 > atla.offsetLeft - 6 ? atla.offsetTop + atla.offsetHeight + 6 : 10;
      const t = alt.offsetHeight;
      const ayak = h - t - Math.max(10, h * 0.03);
      const kh = Math.max(90, Math.min(ayak - (etUst + eh + 10), (w - 20) / ORAN, 560));
      const kw = kh * ORAN;
      kutu = { x: (w - kw) / 2, y: ayak - kh, w: kw, h: kh };
      Object.assign(koala.style, { left: kutu.x + 'px', top: kutu.y + 'px', width: kw + 'px', height: kh + 'px' });
      alan.style.setProperty('--ayak', ayak + 'px');
      alan.style.setProperty('--kh', kh + 'px');
      alan.style.setProperty('--zemin', Math.max(0, h - ayak - kh * 0.06) + 'px');
    }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);

    /* ---------- the tag ---------- */
    let kelime = null;
    function etiketYaz(w) {
      kelime = w;
      etiketYazi.innerHTML = w ? '<b lang="en">' + esc(w) + '</b><small lang="tr">' + esc(tr.get(w) || '') + '</small>'
        : '<span class="bb-davet">' + (asama === 1 ? 'Bir kıyafete dokun!' : '👂 Dinle ve seç!') + '</span>';
    }
    async function etiketCevir(w) {
      const a = etiketYazi.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.4)', opacity: 0 }], { duration: 130, fill: 'forwards' });
      await a.finished.catch(() => {});
      etiketYaz(w);
      a.cancel();
      etiketYazi.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.3,.7,.4,1.3)' });
    }
    etiketYaz(null);
    ingilizceOyunlari.parca.frames((dt, t) => {
      etiket.style.transform = 'translate(-50%, ' + (etUst + Math.sin(t * 1.4) * 3).toFixed(1) + 'px) rotate(' + (Math.sin(t * 0.9) * 1.2).toFixed(2) + 'deg)';
    }, () => live.on && root.isConnected);
    const tekrar = () => { const w = asama === 2 ? sorulan : kelime; if (w) { sus(); say(w); } };
    etiket.onclick = tekrar;
    koala.addEventListener('click', tekrar);

    /* ---------- the koala ---------- */
    let R = null, orta = {}, giyili = new Set(BASLANGIC[etap]);
    const cizBunu = () => { if (R) ciz(canvas, R, giyili); };
    yukle().then(r => { if (!live.on) return; R = r.R; orta = r.orta; if (R.govde) ORAN = R.govde.naturalWidth / R.govde.naturalHeight; yerlestir(); cizBunu(); });
    // joy: two hops, a little sway; hearts and stars round her
    function sevin(buyuk = false) {
      koala.animate(buyuk ? [
        { transform: 'translateY(0) rotate(0) scale(1, 1)' }, { transform: 'translateY(2%) scale(1.06, .94)', offset: 0.1 },
        { transform: 'translateY(-14%) rotate(-6deg) scale(.97, 1.04)', offset: 0.25 }, { transform: 'translateY(1%) scale(1.05, .95)', offset: 0.4 },
        { transform: 'translateY(-14%) rotate(6deg) scale(.97, 1.04)', offset: 0.55 }, { transform: 'translateY(1%) scale(1.05, .95)', offset: 0.7 },
        { transform: 'translateY(-8%) rotate(0) scale(1, 1)', offset: 0.85 }, { transform: 'translateY(0) rotate(0) scale(1, 1)' }
      ] : [
        { transform: 'translateY(0) rotate(0) scale(1, 1)' }, { transform: 'translateY(2%) scale(1.05, .95)', offset: 0.12 },
        { transform: 'translateY(-10%) rotate(-4deg) scale(.98, 1.03)', offset: 0.32 }, { transform: 'translateY(1%) scale(1.04, .96)', offset: 0.52 },
        { transform: 'translateY(-6%) rotate(4deg)', offset: 0.72 }, { transform: 'translateY(0) rotate(0) scale(1, 1)' }
      ], { duration: buyuk ? 1500 : 950, easing: 'ease-in-out' });
      const p = { x: kutu.x + kutu.w / 2, y: kutu.y + kutu.h * 0.35 };
      ingilizceOyunlari.parca.pieces(alan, p.x, p.y, { colours: ['#ff8fab', '#ffd43b', '#ffffff', '#b197fc', '#74c0fc'], symbols: ['♥', '★', '✦', '♥'],
        count: buyuk ? 30 : 14, spread: Math.max(60, kutu.w * (buyuk ? 0.9 : 0.6)), fall: 10 });
    }
    // no: she shakes her head
    const hayir = () => koala.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-5deg)' }, { transform: 'rotate(5deg)' }, { transform: 'rotate(-4deg)' },
      { transform: 'rotate(3deg)' }, { transform: 'rotate(0)' }], { duration: 650, easing: 'ease-in-out' });
    // a piece flies from its button to where it sits on her
    async function uc(b, w) {
      const ar = alan.getBoundingClientRect(), br = b.querySelector('img').getBoundingClientRect();
      const o = orta[w] || { x: 0.5, y: 0.6 };
      const from = { x: br.left - ar.left + br.width / 2, y: br.top - ar.top + br.height / 2 };
      const to = { x: kutu.x + kutu.w * o.x, y: kutu.y + kutu.h * o.y };
      const el = document.createElement('img');
      el.className = 'kl-ucan';
      el.src = RESIM('ikon-' + PARCA[w].dosya);
      el.alt = '';
      const bas = br.width, son = Math.max(bas, kutu.w * 0.45);
      Object.assign(el.style, { width: bas + 'px', height: bas + 'px' });
      alan.append(el);
      const yay = Math.min(140, Math.abs(from.y - to.y) * 0.5 + 40);
      const kare = k => {
        const x = from.x + (to.x - from.x) * k, y = from.y + (to.y - from.y) * k - Math.sin(k * Math.PI) * yay, s = (bas + (son - bas) * k) / bas;
        return { transform: 'translate(' + (x - bas / 2).toFixed(1) + 'px, ' + (y - bas / 2).toFixed(1) + 'px) rotate(' + (Math.sin(k * Math.PI) * 14).toFixed(1) + 'deg) scale(' + s.toFixed(3) + ')',
          opacity: k > 0.85 ? (1 - (k - 0.85) / 0.15 * 0.7).toFixed(2) : 1 };
      };
      const a = el.animate(Array.from({ length: 13 }, (_, i) => kare(i / 12)), { duration: 620, easing: 'cubic-bezier(.45,.05,.4,1)', fill: 'forwards' });
      await a.finished.catch(() => {});
      el.remove();
      return to;
    }
    const isikla = () => { if (asama === 1) for (const b of buttons) b.classList.toggle('takili', giyili.has(b.dataset.w)); };
    isikla();
    let busy = false;
    // w goes on: it flies, appears with a sparkle, she jumps for joy, the word is said
    async function giydir(b, w) {
      busy = true;
      cue('tap', { gain: 0.4 });
      etiketCevir(w);
      const soz = (async () => { await wait(450); if (live.on) { sus(); await say(w); } })();
      const at = await uc(b, w);
      if (!live.on) return;
      giyili = giy(giyili, w);
      cizBunu();
      isikla();
      canvas.animate([{ filter: 'brightness(1.5) drop-shadow(0 0 14px #ffe066)' }, { filter: 'brightness(1) drop-shadow(0 0 0 #ffe06600)' }], { duration: 700, easing: 'ease-out' });
      ingilizceOyunlari.parca.pieces(alan, at.x, at.y, { colours: ['#ffffff', '#ffe066', '#ffd8a8'], symbols: ['✦', '★', '•'], count: 14, spread: Math.max(40, kutu.w * 0.4), fall: 10 });
      cue('star', { gain: 0.5 });
      sevin();
      await soz;
      if (!live.on) return;
      await wait(250);
      busy = false;
    }

    /* ---------- the end ---------- */
    let ipucu = 0;
    const ipucuDur = () => { clearInterval(ipucu); ipucu = 0; };
    function stop() { live.on = false; sus(); ro.disconnect(); ipucuDur(); }
    if (atla) atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
    const salla1 = b => b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    async function final() {
      await wait(500);
      if (!live.on) return;
      cue('island', { gain: 0.7 });
      sevin(true);
      // 1: ⏭ Atla at the top becomes Next Stage ▶ (the owner): nothing covers the koala, and the child may go on dressing her
      if (asama === 1 && atla) {
        atla.textContent = 'Next Stage ▶';
        atla.setAttribute('aria-label', 'Next Stage');
        atla.classList.add('kl-ileri');
        atla.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
        yerlestir();
        return;
      }
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- 1: every button, in any order ---------- */
    if (asama === 1) {
      const denendi = new Set();
      let bitti = false;
      for (const b of buttons) b.onclick = async () => {
        const w = b.dataset.w;
        salla1(b);
        // busy, or nothing would change (it is on her and takes nothing off): the word is said again and she hops
        const ayni = (n => n.size === giyili.size && [...n].every(x => giyili.has(x)))(giy(giyili, w));
        if (busy || ayni) { sus(); say(w); if (!busy) { etiketCevir(w); sevin(); } return; }
        ipucuDur();
        await giydir(b, w);
        if (!live.on) return;
        denendi.add(w);
        b.classList.add('yapildi');
        if (!bitti && words.every(x => denendi.has(x))) { bitti = true; final(); }
      };
      // until the first button is tapped, one after another wiggles now and then
      let n = 0;
      ipucu = setInterval(() => {
        if (!live.on || busy) return;
        const b = buttons[n++ % buttons.length];
        b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-5deg) scale(1.06)' }, { transform: 'rotate(4deg) scale(1.06)' }, { transform: 'rotate(0)' }], { duration: 700, easing: 'ease-in-out' });
      }, 2600);
      yerlestir();
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    const sira = mix(words);
    let soru = 0, yanlis = 0, sorulan = null;
    const dinlet = () => { if (!live.on || !sorulan) return; sus(); say(sorulan); };
    const etiketParla = () => { etiket.classList.remove('parla'); void etiket.offsetWidth; etiket.classList.add('parla'); };
    function sor() {
      if (!live.on) return;
      sorulan = sira[soru];
      yanlis = 0;
      noktalar.forEach((e, i) => e.classList.toggle('simdi', i === soru));
      for (const b of buttons) { b.disabled = giyili.has(b.dataset.w) && b.dataset.w !== sorulan; b.classList.remove('dogru', 'yanlis', 'sondu', 'ipucu-kalici'); }
      if (kelime) etiketCevir(null);
      etiketParla();
      setTimeout(dinlet, 250);
    }
    for (const b of buttons) b.onclick = async () => {
      const w = b.dataset.w;
      if (busy || !live.on || b.disabled || !sorulan) return;
      salla1(b);
      if (w !== sorulan) {
        if (!yanlis) c.sonuc?.(sorulan, false);
        yanlis++;
        busy = true;
        b.disabled = true; b.classList.add('yanlis');
        cue('retry', { gain: 0.4 });
        hayir();
        await wait(650);
        if (!live.on) return;
        if (yanlis >= 2) buttons.find(o => o.dataset.w === sorulan)?.classList.add('ipucu-kalici');
        busy = false;
        dinlet();
        return;
      }
      if (!yanlis) c.sonuc?.(sorulan, true);
      b.classList.add('dogru');
      for (const o of buttons) if (o !== b) o.classList.add('sondu');
      cue('correct', { gain: 0.5 });
      sus();
      await giydir(b, w);
      if (!live.on) return;
      noktalar[soru]?.classList.add('tamam');
      busy = true;
      await wait(600);
      if (!live.on) return;
      soru++;
      busy = false;
      if (soru < sira.length) sor();
      // she is dressed: the buttons go (their place kept, so the stage stays), Next Stage ▶ comes
      else { sorulan = null; for (const o of buttons) o.disabled = true; kutuDugme.style.visibility = 'hidden'; final(); }
    };
    setTimeout(sor, 500);
    yerlestir();
    return stop;
  }

  // the etap's picture on the path: the koala in a t-shirt and a skirt (etap 1), in her coat and hat (etap 2)
  function rozet(etap) {
    const kat = (etap === 2 ? ['govde', 'coat', 'bas', 'hat'] : ['govde', 'skirt', 'tshirt', 'bas']);
    return '<span class="en-renk kl-rozet"><span class="kl-rozet-koala">' + kat.map(k => '<img src="' + RESIM(k) + '" alt="" draggable="false">').join('') + '</span></span>';
  }

  return { oyna, rozet, PARCA };
})();
