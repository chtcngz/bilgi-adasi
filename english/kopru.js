// Köprüyü Tamamla (English for Kids, Ada 2, station sekiller): the second step of a shape etap, after Kunduzun Atölyesi
// (app/english/atolye.js). The owner's river with a wooden bridge (assets/images/english/sekiller/kopru.webp, tall, 832 × 1248;
// kopru-yatay.webp, wide, 1248 × 832; turning the screen swaps them and keeps the game). Six broken holes (drawn in code, all
// alike, so their outline gives nothing away) break the bridge's planks; Usta Kunduz waits at its left end.
//   - The holes are mended left to right, the shapes asked in a new order. The hole to mend glows; the sign hanging in the sky
//     (the one of the workshop) shows the shape's word in capitals, without its picture, and the word is said (tapping the sign
//     says it again). The shapes' wooden blocks lie in the tray at the bottom, without their words.
//   - The right block: its shape flies onto the hole and sits on it like a patch (the hole is mended), the word is said
//     ("Triangle!") and Usta Kunduz hops on to the next hole. A wrong block shakes red and says its own shape (a hint).
//   Usta Kunduz waits on the grass at the bridge's left end and walks (his two walking pictures) onto it and from hole to hole.
//   - All six mended: he walks over the bridge to the hut on the other bank, both thumbs up, stars, Next Stage ▶ (it ends the etap).
// englishKopru.oyna(c): c = { stage, sekiller, baslik, sonuc(sekil, right), bitti() }. Returns a stop function.
const englishKopru = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/sekiller/' + name + '.webp?v=1';
  const A = () => englishAtolye;
  // the two rivers, in their pictures' pixels: the corners of the bridge's planks (back left, back right, front right, front left;
  // the holes are spread evenly along the middle of the planks, see yer below; delikler is only their count), their size, the grass at the bridge's left end where he waits first, where Usta Kunduz starts and where he ends (in front of the hut: his feet and the
  // scale of his 832 × 1248 frame there), and the part that must stay above the buttons
  const SAHNELER = {
    dikey: { resim: 'kopru', W: 832, H: 1248, kose: [[30, 600], [500, 553], [692, 610], [128, 670]], delikler: [190, 260, 330, 400, 470, 540], boy: { w: 56, h: 32 }, damar: 0.4,
      k: 0.159, cimen: { x: 72, y: 708 }, bitis: { x: 640, y: 548, k: 0.123 }, gecis: { x: 715, y: 600 }, GORUNUR: { y0: 120, y1: 760 } },
    yatay: { resim: 'kopru-yatay', W: 1248, H: 832, kose: [[285, 447], [760, 412], [900, 455], [372, 508]], delikler: [430, 496, 562, 628, 694, 760], boy: { w: 50, h: 29 }, damar: 0.4,
      k: 0.145, cimen: { x: 325, y: 545 }, bitis: { x: 880, y: 400, k: 0.109 }, gecis: { x: 925, y: 455 }, GORUNUR: { y0: 60, y1: 560 } }
  };
  const ayak = { x: 405, y: 1082 }; // his feet in his frame
  const say = word => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const tween = (ms, draw, alive) => new Promise(resolve => {
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / ms); draw(k); if (k < 1 && alive()) requestAnimationFrame(step); else resolve(); };
    requestAnimationFrame(step);
  });
  const smooth = q => q * q * (3 - 2 * q);
  const easeOutBack = q => 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2);
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  // a broken hole, around (0, 0), about 2 × 2: a jagged outline (every hole alike in kind, none like a shape), dark inside, its
  // broken edge lighter, a few splinters
  function delik(seed) {
    let r = seed * 9301 + 49297;
    const rnd = () => { r = (r * 9301 + 49297) % 233280; return r / 233280; };
    const pts = [];
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * Math.PI * 2, d = (i % 2 ? 0.72 : 1) * (0.86 + rnd() * 0.22);
      pts.push((Math.cos(a) * d).toFixed(3) + ' ' + (Math.sin(a) * d).toFixed(3));
    }
    const d = 'M' + pts.join(' L') + ' Z';
    return '<path d="' + d + '" fill="#e2b27a" transform="scale(1.12)"/><path d="' + d + '" fill="#2a170b" stroke="#4A3525" stroke-width=".06"/>' +
      '<path d="' + d + '" fill="none" stroke="#120802" stroke-width=".22" opacity=".7" transform="translate(0 .12) scale(.9)"/>' +
      '<path d="M-.95 -.2 L-1.25 -.32 M.8 -.55 L1.05 -.8 M.5 .75 L.7 1.02" stroke="#c8915a" stroke-width=".09" stroke-linecap="round"/>';
  }

  function oyna(c) {
    const live = { on: true };
    const alive = () => live.on;
    const sekiller = c.sekiller, sira = shuffled(sekiller);
    let S = SAHNELER.dikey;
    c.stage.innerHTML = '<div class="rk at kp tam">' + englishUstBar.ust({ baslik: esc(c.baslik), not: '🌉 Tabeladaki şekli bul, köprüyü tamir et!', toplam: sekiller.length, sol: englishUstBar.ses('kp-dinle', 'Yeniden dinle') }) +
      '<div class="rk-alan tam-sahne"><div class="rk-yansimalar" aria-hidden="true">' + '<i></i>'.repeat(8) + '</div><div class="rk-resim">' +
      '<svg class="kp-kat"><g class="kp-delikler"></g><g class="kp-yamalar"></g><g class="kp-ucan"></g></svg>' +
      '<div class="at-bk kp-bk"><img class="on" data-poz="kunduz" src="' + RESIM('kunduz') + '" alt="Usta Kunduz" draggable="false">' +
      '<img data-poz="kunduz-final" src="' + RESIM('kunduz-final') + '" alt="" draggable="false">' +
      '<img data-poz="kunduz-yuru1" src="' + RESIM('kunduz-yuru1') + '" alt="" draggable="false"><img data-poz="kunduz-yuru2" src="' + RESIM('kunduz-yuru2') + '" alt="" draggable="false"></div></div>' +
      // a practice step: no ⏭ Atla (the box is kept hidden, the sign is placed under its spot)
      '<div class="rk-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button><div class="at-dugmeler kp-dugmeler">' +
      sekiller.map(n => '<button type="button" class="at-dugme" data-n="' + n + '" aria-label="' + n + '"><svg viewBox="-62 -56 124 112" aria-hidden="true">' + A().sekil(n) +
        '</svg><i class="rk-tik" aria-hidden="true">✓</i></button>').join('') + '</div></div></div></div>';
    const root = c.stage.querySelector('.kp'), alan = root.querySelector('.rk-alan'), resim = root.querySelector('.rk-resim');
    const kat = root.querySelector('.kp-kat'), delikG = root.querySelector('.kp-delikler'), yamaG = root.querySelector('.kp-yamalar'), ucanG = root.querySelector('.kp-ucan');
    const bk = root.querySelector('.kp-bk'), pozlar = [...bk.querySelectorAll('img')];
    const yansimalar = [...root.querySelectorAll('.rk-yansimalar i')];
    const alt = root.querySelector('.rk-alt'), ileri = root.querySelector('.rk-ileri'), dugmeler = root.querySelector('.kp-dugmeler'), bar = englishUstBar.kur(root, sekiller.length);
    englishUstBar.ucur(root);
    const buttons = new Map([...root.querySelectorAll('.at-dugme')].map(b => [b.dataset.n, b]));
    const NS = 'http://www.w3.org/2000/svg';

    /* ---------- the holes and the patches ---------- */
    const delikler = [0, 1, 2, 3, 4, 5].map(i => {
      const g = document.createElementNS(NS, 'g'), y = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'kp-delik'); g.innerHTML = '<g class="kp-isik"><ellipse rx="1.45" ry="1.45"/></g>' + delik(i + 3);
      delikG.append(g); yamaG.append(y);
      return { g, yama: y, sekil: null };
    });
    // a point of the planks: u along the bridge (0 its left end, 1 its right end), v across it (0 the back edge, 1 the front edge)
    const tahtaNokta = (u, v) => {
      const [a, b, c, d] = S.kose, top = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], bot = [d[0] + (c[0] - d[0]) * u, d[1] + (c[1] - d[1]) * u];
      return { x: top[0] + (bot[0] - top[0]) * v, y: top[1] + (bot[1] - top[1]) * v };
    };
    // the six holes: evenly along the middle of the planks, from a little after the left end (room for Usta Kunduz) to near the right end
    const U = i => 0.29 + i * 0.125;
    const yer = i => tahtaNokta(U(i), 0.58);
    // the bridge's slope at a hole (for the holes and patches to lie along it)
    const egim = i => { const p = tahtaNokta(U(i) - 0.05, 0.5), q = tahtaNokta(U(i) + 0.05, 0.5); return (q.y - p.y) / (q.x - p.x); };
    const aralik = () => yer(1).x - yer(0).x;
    function delikCiz() {
      delikler.forEach((d, i) => {
        const p = yer(i);
        d.g.setAttribute('transform', tahta(p, S.boy.w / 2 * uzak(i), S.boy.h / 2 * uzak(i), i));
        if (d.sekil) d.yama.setAttribute('transform', yamaT(p, 1, i));
      });
    }
    // the planks' own directions: along the bridge (its slope) and across it (the seams between the planks, slanting in the picture's
    // perspective), so a hole or a patch lies flat on the bridge; a little smaller farther along it (farther away)
    const tahta = (p, ku, kv, i) => 'matrix(' + [ku, ku * egim(i), kv * S.damar, kv, p.x, p.y].map(v => v.toFixed(3)).join(' ') + ')';
    const uzak = i => 1 - 0.12 * i / 5;
    // a patch: as wide as the hole and a bit more, lying on the planks like the hole
    const yamaT = (p, k, i) => { const u = S.boy.w * 1.3 / 110 * k * uzak(i); return tahta(p, u, u * 0.62, i); };

    /* ---------- Usta Kunduz ---------- */
    const bkDurum = { x: 0, y: 0, k: S.k };
    let bkYer = -1; // -1: on the grass at the bridge's left end; 0-5: before that hole; 6: over the bridge; 7: at the hut
    const bkNokta = i => {
      if (i < 0) return { x: S.cimen.x, y: S.cimen.y, k: S.k };
      if (i >= 7) return { x: S.bitis.x, y: S.bitis.y, k: S.bitis.k };
      if (i === 6) return { x: S.gecis.x, y: S.gecis.y, k: S.k };
      // he stands on the planks between the hole before and this one, nearer the back edge, so his feet do not cover the holes
      const p = tahtaNokta(U(i) - 0.065, 0.3);
      return { x: p.x, y: p.y, k: S.k };
    };
    function bkCiz(lift = 0, sq = 1) {
      const { x, y, k } = bkDurum, w = 832 * k, h = 1248 * k;
      Object.assign(bk.style, { left: ((x - ayak.x * k) / S.W * 100) + '%', top: ((y - ayak.y * k - lift) / S.H * 100) + '%', width: (w / S.W * 100) + '%', height: (h / S.H * 100) + '%' });
      bk.style.transform = 'scale(' + sq.toFixed(3) + ',' + (1 / sq).toFixed(3) + ')';
    }
    // he walks: his two walking pictures in turn, a little up on the lifted foot, a soft dip as it lands; standing again at the end
    async function yuru(to, adimMs = 200) {
      const from = { ...bkDurum }, d = Math.hypot(to.x - from.x, to.y - from.y);
      const adim = Math.max(2, Math.round(d / aralik() * 2));
      const ms = adim * adimMs;
      let son = -1;
      await donus('kunduz-yuru1');
      await tween(ms, q => {
        bkDurum.x = from.x + (to.x - from.x) * q; bkDurum.y = from.y + (to.y - from.y) * q; bkDurum.k = from.k + (to.k - from.k) * q;
        const f = q * adim, n = Math.min(adim - 1, Math.floor(f)), t = f - n;
        if (n !== son) { son = n; playCue('tap', { gain: 0.18 }); }
        // first half of a step: the lifted foot (picture 2, higher); second half: landing (picture 1, a soft dip)
        poz(t < 0.5 ? 'kunduz-yuru2' : 'kunduz-yuru1');
        bkCiz(Math.sin(t * Math.PI) * 9 * S.k / 0.22, t < 0.5 ? 1 : 1 + Math.sin((t - 0.5) * 2 * Math.PI) * 0.03);
      }, alive);
      Object.assign(bkDurum, to);
      bkCiz();
      await donus('kunduz');
    }
    // turning between standing (facing us) and walking (to the right): the pictures cross-fade while he narrows a little and widens
    // again, as if he turned round
    async function donus(name) {
      bk.classList.add('yavas');
      poz(name);
      await tween(300, q => bkCiz(0, 1 - Math.sin(q * Math.PI) * 0.1), alive);
      bk.classList.remove('yavas');
      bkCiz();
    }
    async function zipla(to, high = 40, ms = 420) {
      const from = { ...bkDurum };
      await tween(120, q => bkCiz(0, 1 + Math.sin(q * Math.PI) * 0.06), alive);
      playCue('tap', { gain: 0.35 });
      await tween(ms, q => { const e = smooth(q); bkDurum.x = from.x + (to.x - from.x) * e; bkDurum.y = from.y + (to.y - from.y) * e; bkDurum.k = from.k + (to.k - from.k) * e; bkCiz(Math.sin(e * Math.PI) * high); }, alive);
      Object.assign(bkDurum, to);
      await tween(220, q => bkCiz(0, 1 + Math.sin(q * Math.PI * 2) * 0.07 * (1 - q)), alive);
      bkCiz();
    }
    const poz = name => { for (const p of pozlar) p.classList.toggle('on', p.dataset.poz === name); };

    /* ---------- the river on the screen: whole, never cut, on the buttons; its plain sky above, its edges mirrored ---------- */
    let olcek = 1, busy = true, bekleyen = false;
    function sahneKur(ad) {
      S = SAHNELER[ad];
      resim.style.backgroundImage = 'url(' + RESIM(S.resim) + ')';
      for (const y of yansimalar) y.style.backgroundImage = resim.style.backgroundImage;
      kat.setAttribute('viewBox', '0 0 ' + S.W + ' ' + S.H);
      delikCiz();
      Object.assign(bkDurum, bkNokta(bkYer));
      bkCiz();
    }
    function yerlestir() {
      if (!resim.isConnected) return;
      const w = alan.clientWidth, h = alan.clientHeight;
      if (!w || !h) return;
      const ad = w / h > 1.05 ? 'yatay' : 'dikey';
      dugmeler.classList.toggle('genis', ad === 'yatay');
      if (SAHNELER[ad] !== S || !resim.style.backgroundImage) { if (hareket) bekleyen = true; else sahneKur(ad); }
      const room = Math.max(120, h - alt.offsetHeight - 6);
      const s = Math.min(w / S.W, h / S.H, room / (S.GORUNUR.y1 - S.GORUNUR.y0));
      const cw = Math.round(S.W * s), ch = Math.round(S.H * s), left = Math.round((w - cw) / 2);
      const top = Math.round(Math.max(-S.GORUNUR.y0 * s, room - S.GORUNUR.y1 * s));
      olcek = s;
      Object.assign(resim.style, { width: cw + 'px', height: ch + 'px', left: left + 'px', top: top + 'px' });
      alan.style.backgroundColor = '#3cb6f8';
      let k = 0;
      for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) {
        if (!dx && !dy) continue;
        const el = yansimalar[k++], x = left + dx * cw, y = top + dy * ch;
        const shows = dy >= 0 && x < w && x + cw > 0 && y < h && y + ch > 0;
        el.hidden = !shows;
        if (shows) Object.assign(el.style, { left: x + 'px', top: y + 'px', width: cw + 'px', height: ch + 'px', transform: 'scale(' + (dx ? -1 : 1) + ',' + (dy ? -1 : 1) + ')' });
      }
      // the sign in the middle of the sky (between the top of the box and the tree tops)
      const agac = top + (ad === 'yatay' ? 150 : 300) * s, ust = 60, th = tabela.offsetHeight || 1;
      tabelaOlcek = Math.max(0.6, Math.min(1, (agac - 8 - ust) / th));
      tabela.style.top = Math.max(ust, (agac + 56 - th * tabelaOlcek) / 2) + 'px';
      tabelaCiz();
    }
    let hareket = 0;
    const birak = () => { if (bekleyen && !hareket) { bekleyen = false; yerlestir(); } };

    /* ---------- the sign: the workshop's, with the word only ---------- */
    const tabela = document.createElement('button');
    tabela.type = 'button';
    tabela.className = 'at-tabela kp-tabela kelime';
    tabela.setAttribute('aria-label', 'Yeniden dinle');
    tabela.innerHTML = '<i class="at-ip"></i><i class="at-ip sag"></i>' + A().TABELA + '<p class="at-tabela-yazi" lang="en"><b></b></p>';
    const tabelaYazi = tabela.querySelector('.at-tabela-yazi'), tabelaKelime = tabelaYazi.querySelector('b');
    alan.append(tabela);
    let tabelaOlcek = 1, tabelaAci = 0, tabelaIniyor = 0;
    const tabelaCiz = () => { tabela.style.transform = 'translate(-50%, ' + tabelaIniyor.toFixed(1) + 'px) scale(' + tabelaOlcek.toFixed(3) + ') rotate(' + tabelaAci.toFixed(2) + 'deg)'; };
    async function tabelaCevir(n) {
      await tween(140, q => { tabelaYazi.style.transform = 'scaleY(' + (1 - q).toFixed(3) + ')'; }, alive);
      tabelaKelime.textContent = n ? n.toUpperCase() : '';
      await tween(200, q => { tabelaYazi.style.transform = 'scaleY(' + easeOutBack(q).toFixed(3) + ')'; }, alive);
      tabelaYazi.style.transform = '';
    }
    root.querySelector('.kp-dinle').onclick = () => tabela.onclick();
    tabela.onclick = () => { if (!hedef) return; playCue('tap', { gain: 0.3 }); sus(); say(hedef); };

    /* ---------- the rounds ---------- */
    let i = 0, hedef = null, ilkDeneme = true, uyari = 0;
    const isik = on => delikler.forEach((d, j) => d.g.classList.toggle('simdi', on && j === i));
    async function sor() {
      if (!live.on) return;
      hedef = sira[i]; ilkDeneme = true;
      bar.soru(i);
      isik(true);
      await tabelaCevir(hedef);
      sus(); say(hedef);
      busy = false;
      bekle();
    }
    // a child who waits: the hole to mend pulses once more (the word is said again only from the sign)
    function bekle() {
      clearTimeout(uyari);
      uyari = setTimeout(() => {
        if (!live.on || busy) return;
        const d = delikler[i].g.querySelector('.kp-isik');
        d.animate([{ opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], { duration: 1200 });
        bekle();
      }, 7000);
    }
    async function sec(n, b) {
      if (busy || !live.on || !hedef) return;
      if (n !== hedef) {
        if (ilkDeneme) { ilkDeneme = false; c.sonuc?.(hedef, false); }
        playCue('oops', { gain: 0.5 });
        b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
        setTimeout(() => b.classList.remove('yanlis'), 700);
        sus(); say(n);
        bekle();
        return;
      }
      busy = true; clearTimeout(uyari);
      if (ilkDeneme) c.sonuc?.(hedef, true);
      bar.biten(i + 1);
      hedef = null;
      b.classList.add('yapildi');
      // the shape flies from its block onto the hole and sits on it like a patch; the hole is mended
      const br = b.getBoundingClientRect(), rr = resim.getBoundingClientRect(), p = yer(i), d = delikler[i];
      const from = { x: (br.left + br.width / 2 - rr.left) / olcek, y: (br.top + br.height / 2 - rr.top) / olcek };
      ucanG.innerHTML = A().sekil(n);
      hareket++;
      await tween(620, q => {
        const e = smooth(q), x = from.x + (p.x - from.x) * e, y = from.y + (p.y - from.y) * e - Math.sin(q * Math.PI) * 140;
        const k = 0.9 + (1.3 - 0.9) * e, sy = 1 - 0.38 * e;
        ucanG.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + (S.boy.w * k / 110).toFixed(3) + ' ' + (S.boy.w * k * sy / 110).toFixed(3) + ')');
      }, alive);
      ucanG.innerHTML = '';
      d.sekil = n;
      d.yama.innerHTML = '<ellipse cx="4" cy="10" rx="58" ry="40" fill="#2a170b" opacity=".25"/>' + A().sekil(n);
      isik(false);
      playCue('correct', { gain: 0.55 });
      const r2 = resim.getBoundingClientRect(), a = alan.getBoundingClientRect();
      ingilizceOyunlari.parca.pieces(alan, r2.left - a.left + p.x * olcek, r2.top - a.top + p.y * olcek, { colours: ['#e9c48f', '#c8915a', '#f3d9ad', A().SEKIL[n].renk], count: 12, spread: 55, size: 8, fall: 24 });
      await tween(300, q => { d.yama.setAttribute('transform', yamaT(p, 1 + Math.sin(q * Math.PI) * 0.15, i)); d.g.style.opacity = String(1 - q); }, alive);
      d.yama.setAttribute('transform', yamaT(p, 1, i));
      tabelaCevir(n);
      sus(); say(n);
      await wait(500);
      if (!live.on) return;
      // Usta Kunduz walks on to the next hole (after the last one: over the bridge and to the hut)
      i++;
      bkYer = i;
      await yuru(bkNokta(i));
      hareket--;
      birak();
      if (i < delikler.length) { await wait(250); sor(); } else final();
    }
    async function final() {
      hareket++;
      // the sign is pulled up out of the sky; Next Stage comes in its place (clear of the bridge)
      const t0 = tabelaIniyor;
      tween(700, q => { tabelaIniyor = t0 - smooth(q) * 320; tabelaCiz(); }, alive).then(() => { tabela.hidden = true; });
      bkYer = 7;
      await yuru(bkNokta(7));
      hareket--;
      birak();
      if (!live.on) return;
      poz('kunduz-final');
      playCue('island', { gain: 0.7 });
      const r = resim.getBoundingClientRect(), a = alan.getBoundingClientRect();
      ingilizceOyunlari.parca.pieces(alan, r.left - a.left + bkDurum.x * olcek, r.top - a.top + (bkDurum.y - 120 * bkDurum.k * 4) * olcek,
        { colours: Object.values(A().SEKIL).map(s => s.renk), symbols: ['✦', '★', '✦', '•'], count: 24, spread: 160, fall: 10 });
      await wait(600);
      if (!live.on) return;
      ileri.classList.add('kp-ileri');
      ileri.style.top = tabela.style.top;
      alan.append(ileri);
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' })
        .finished.then(() => { if (live.on) ileri.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'translateY(0)' }], { duration: 1600, iterations: Infinity, easing: 'ease-in-out' }); }, () => {});
    }

    for (const [n, b] of buttons) b.onclick = () => {
      b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 240 });
      sec(n, b);
    };
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    function stop() { live.on = false; sus(); ro.disconnect(); clearTimeout(uyari); }
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);
    yerlestir();
    // the sign comes down swinging and keeps swaying gently, then the first hole is asked
    (async () => {
      tabela.style.visibility = 'hidden';
      await englishUstBar.hazir(root);
      await wait(300);
      if (!live.on) return;
      tabela.style.visibility = '';
      await tween(900, q => { tabelaIniyor = -(1 - easeOutBack(q)) * 260; tabelaAci = Math.sin(q * Math.PI * 2) * 6 * (1 - q); tabelaCiz(); }, alive);
      tabelaIniyor = 0;
      ingilizceOyunlari.parca.frames((dt, t) => { tabelaAci = Math.sin(t * 1.3) * 2; if (!tabela.hidden) tabelaCiz(); }, () => live.on && tabela.isConnected);
      // he walks from the grass onto the bridge, before the first hole
      hareket++;
      bkYer = 0;
      await yuru(bkNokta(0));
      hareket--;
      birak();
      if (live.on) sor();
    })();
    return stop;
  }

  return { oyna };
})();
