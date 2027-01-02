// The magnet game of Ada 5's Kural İstasyonu (the owner's plan, 22.12.2026; ingilizceoyunlar.md › OY-A5-KURAL): one engine, two etaps.
// - tur 'an': Mıknatıslı Kelimeler (a / an): the magnets a and an stick to the left edge of a word card (an + apple);
// - tur 'cogul': Çoğul Mıknatısı (-s / -es): the magnets -s and -es stick to its right edge (tomato + es).
// One stage and one round (no tanıtım / sınama, no Atla): first the Kural Kartı (one Turkish sentence, 🔊; its examples are said
// when tapped; Başla ▶), then the eight word cards, mixed on every opening, all on the screen, and the two magnets on a tray below.
// The child picks a magnet (it stays picked) and taps a word, or drags the magnet onto the word.
// - Right: the magnet flies from the tray, speeds up on the last bit and clicks onto the card's edge; the two spring into
//   the middle of their place; ice-blue lines at the joint; both blocks turn green and stay two blocks side by side; the two letters
//   that meet turn blue-green; the picture hops; a click, a note one step higher each time, then the whole is said (an apple).
//   A joined card only says itself again.
// - Wrong: the magnet stops just before the edge, bows ( ) between the two, the letters that do not go together are red for a second,
//   the magnet is pushed back to the tray, the card flinches. Taps are locked meanwhile. After two wrong on a word the right one glows.
// - No empty place is drawn beside a word (the owner): the card stands in the middle and the magnet comes to its edge.
// First tries are saved: c.sonuc('aan-apple' | 'cog-tomato', right). When all eight are joined they bounce one after another, a
// short tune, Next Stage ▶ on the tray.
// englishMiknatis.oyna(c): c = { stage, tur, baslik, sonuc(key, right), bitti() }. Returns a stop function.
// englishMiknatis.rozet(tur): the etap's picture on the path (HTML).
const englishMiknatis = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const E = 'assets/images/english/';
  const RESIM = {
    apple: E + 'meyveler/apple.webp?v=1', banana: E + 'meyveler/banana.webp?v=1', orange: E + 'meyveler/orange.webp?v=1',
    tomato: E + 'sebzeler/tomato.webp?v=1', potato: E + 'sebzeler/potato.webp?v=1', carrot: E + 'sebzeler/carrot.webp?v=1',
    onion: E + 'sebzeler/onion.webp?v=1', egg: E + 'yemekler/egg.webp?v=1', cookie: E + 'yemekler/cookie.webp?v=1',
    dress: 'assets/images/ingilizce/dress.webp?v=1'
  };
  // mik: the two magnets [what is written on the tray, what stands beside the word]; kelime: word → its magnet
  const TUR = {
    an: {
      kod: 'aan-', mik: { a: 'a', an: 'an' }, tam: (w, m) => m + ' ' + w,
      yonerge: 'Önce a ya da an mıknatısını seç, sonra uygun kelimeye dokun!',
      kelime: { apple: 'an', orange: 'an', egg: 'an', onion: 'an', banana: 'a', carrot: 'a', tomato: 'a', cookie: 'a' },
      kural: 'a, e, i, o, u sesiyle başlayan kelimelerin önüne an gelir. Diğerlerinin önüne a gelir.',
      kuralHtml: '<b>a, e, i, o, u</b> sesiyle başlayan kelimelerin önüne <b class="mn-y">an</b> gelir. Diğerlerinin önüne <b class="mn-y">a</b> gelir.',
      ornek: ['apple', 'egg', 'banana']
    },
    cogul: {
      kod: 'cog-', mik: { s: '-s', es: '-es' }, tam: (w, m) => w + m,
      yonerge: '-s ya da -es mıknatısını seç, sonra kelimeye dokun!',
      kelime: { tomato: 'es', potato: 'es', dress: 'es', apple: 's', banana: 's', carrot: 's', egg: 's', cookie: 's' },
      kural: 'Birden fazla olunca kelimenin sonuna -s gelir. o ya da s ile bitenlere -es gelir.',
      kuralHtml: 'Birden fazla olunca kelimenin sonuna <b class="mn-y">-s</b> gelir. <b>o</b> ya da <b>s</b> ile bitenlere <b class="mn-y">-es</b> gelir.',
      ornek: ['apple', 'banana', 'tomato', 'dress']
    }
  };
  const HOPARLOR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke-width="1.6"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.3 6.5a7.5 7.5 0 0 1 0 11"/></svg>';

  const sesAcik = () => typeof playCue !== 'function' || !playCue.isOn || playCue.isOn();
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); };
  const say = w => { sus(); return sesAcik() && typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(w) : Promise.resolve(false); };
  const trSay = w => { sus(); if (sesAcik() && typeof turkceSes !== 'undefined') turkceSes.say(w, { rate: 0.95 }); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ---------- the game's own small sounds (Web Audio; quiet when the sound is off) ---------- */
  // one tone from f to f2 (Hz) that fades out: ms long, starting after `ara` ms
  const ton = (f, ms, { f2 = f, dalga = 'triangle', guc = 0.2, ara = 0 } = {}) => {
    const x = typeof playCue === 'function' && playCue.context?.();
    if (!x || !sesAcik() || x.state !== 'running') return;
    const o = x.createOscillator(), g = x.createGain(), t = x.currentTime + ara / 1000, son = t + ms / 1000;
    o.type = dalga;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f2, son);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(guc, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, son);
    o.connect(g); g.connect(x.destination);
    o.onended = () => { o.disconnect(); g.disconnect(); };
    o.start(t); o.stop(son + 0.02);
  };
  const DIZI = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];   // do … do
  const SES = {
    tik: () => { ton(190, 90, { f2: 70, dalga: 'sine', guc: 0.5 }); ton(1500, 28, { f2: 700, dalga: 'square', guc: 0.07 }); },
    nota: n => ton(DIZI[Math.min(n, 7)], 420, { guc: 0.17, ara: 60 }),
    yay: () => { for (let i = 0; i < 3; i++) ton(300 - i * 50, 110, { f2: 170 - i * 25, dalga: 'sine', guc: 0.24 - i * 0.06, ara: i * 105 }); },
    son: () => [0, 2, 4, 7, 4, 7].forEach((n, i) => ton(DIZI[n], i === 5 ? 700 : 260, { guc: 0.17, ara: i * 135 }))
  };

  /* ---------- the blocks ---------- */
  const harf = t => '<span class="mn-h">' + esc(t) + '</span>';
  // the word with its letter at the joint marked: its first one (a / an) or its last one (plural)
  const kelimeYazi = (tur, w) => tur === 'an' ? harf(w[0]) + esc(w.slice(1)) : esc(w.slice(0, -1)) + harf(w.slice(-1));
  const mikYazi = (tur, m) => tur === 'an' ? esc(m.slice(0, -1)) + harf(m.slice(-1)) : harf(m[0]) + esc(m.slice(1));
  const resimler = (tur, w) => '<span class="mn-resim' + (tur === 'cogul' ? ' iki' : '') + '" aria-hidden="true">' +
    ('<img src="' + RESIM[w] + '" alt="" draggable="false">').repeat(tur === 'cogul' ? 2 : 1) + '</span>';
  const kart = (tur, w) => '<span class="mn-blok mn-kelime"><span class="mn-yazi">' + kelimeYazi(tur, w) + '</span>' + resimler(tur, w) + '</span>';
  const mikBlok = (tur, m) => '<span class="mn-blok mn-mik"><span class="mn-yazi">' + mikYazi(tur, m) + '</span></span>';

  function oyna(c) {
    const tur = c.tur === 'cogul' ? 'cogul' : 'an', T = TUR[tur];
    const live = { on: true, timers: [], anims: [] };
    const wait = ms => new Promise(r => { live.timers.push(setTimeout(() => { if (live.on) r(); }, ms)); });
    const anim = (e, kf, o) => { const a = e.animate(kf, o); live.anims.push(a); return a; };
    // waits for an animation; never goes on once the game is closed
    const bitince = a => new Promise(r => { a.onfinish = () => { if (live.on) r(); }; });
    const N = 8, sira = mix(Object.keys(T.kelime));

    c.stage.innerHTML = '<div class="mn mn-tur-' + tur + ' kartta" lang="tr">' + englishUstBar.html({ toplam: N }) +
      '<h2 id="eng1-prompt" class="mn-baslik" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      // the Kural Kartı
      '<div class="mn-kart"><p class="mn-kart-bas">📐 Kural Kartı</p>' +
      '<div class="mn-kural"><p>' + T.kuralHtml + '</p><button type="button" class="ub-dugme mn-dinle" aria-label="Kuralı dinle">' + HOPARLOR + '</button></div>' +
      '<div class="mn-ornekler">' + T.ornek.map(w => { const m = T.kelime[w];
        return '<button type="button" class="mn-ornek" lang="en" data-w="' + w + '" aria-label="' + T.tam(w, m) + '">' +
          (tur === 'an' ? mikBlok(tur, m) + kart(tur, w) : kart(tur, w) + mikBlok(tur, m)) + '</button>'; }).join('') + '</div>' +
      '<button type="button" class="rk-ileri mn-basla">Başla ▶</button></div>' +
      // the game
      '<p class="mn-yonerge">' + esc(T.yonerge) + '</p>' +
      '<div class="mn-alan"><div class="mn-izgara">' + sira.map(w =>
        '<div class="mn-hucre"><div class="mn-cift" data-w="' + w + '"><button type="button" class="mn-dokun" lang="en" aria-label="' + w + '">' + kart(tur, w) + '</button></div></div>').join('') + '</div></div>' +
      '<div class="mn-tepsi">' + Object.keys(T.mik).map(m => '<button type="button" class="mn-blok mn-sec" data-m="' + m + '" lang="en" aria-pressed="false" aria-label="' + T.mik[m] + '">' +
        '<span class="mn-yazi">' + (tur === 'cogul' ? '-' : '') + mikYazi(tur, m) + '</span></button>').join('') +
      '<button type="button" class="rk-ileri mn-ileri" hidden>Next Stage ▶</button></div></div>';

    const root = c.stage.querySelector('.mn'), tepsi = root.querySelector('.mn-tepsi');
    const sec = Object.fromEntries([...root.querySelectorAll('.mn-sec')].map(b => [b.dataset.m, b]));
    const bar = englishUstBar.kur(root, N);
    bar.biten(0);
    const denendi = new Set(), yanlis = {};
    let secili = null, kilit = false, biten = 0;

    /* ---------- the Kural Kartı ---------- */
    root.querySelector('.mn-dinle').onclick = () => trSay(T.kural);
    for (const b of root.querySelectorAll('.mn-ornek')) b.onclick = () => {
      say(T.tam(b.dataset.w, T.kelime[b.dataset.w]));
      for (const i of b.querySelectorAll('img')) anim(i, [{ translate: '0 0' }, { translate: '0 -14%' }, { translate: '0 0' }], { duration: 380, easing: 'ease-out' });
    };
    root.querySelector('.mn-basla').onclick = () => {
      sus(); cue('start');
      root.classList.remove('kartta');
      root.querySelectorAll('.mn-hucre').forEach((h, i) => anim(h, [{ opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1 }], { duration: 300, delay: i * 45, fill: 'backwards', easing: 'cubic-bezier(.3,.7,.4,1.3)' }));
    };

    /* ---------- the magnets on the tray ---------- */
    const secim = m => {
      secili = m;
      for (const [k, b] of Object.entries(sec)) { b.classList.toggle('secili', k === m); b.setAttribute('aria-pressed', String(k === m)); }
    };
    // the glow stays on a magnet while a word it belongs to waits after two wrong tries
    const ipucu = () => {
      for (const [m, b] of Object.entries(sec)) b.classList.toggle('ipucu', Object.keys(yanlis).some(w => yanlis[w] >= 2 && T.kelime[w] === m));
    };

    /* ---------- a magnet meets a word ---------- */
    const YON = tur === 'an' ? -1 : 1;   // the side the magnet comes to: left or right of the word
    // the magnet beside the card, at its final place; from: the box (on the screen) it starts from
    const getir = (cift, m, from) => {
      cift.insertAdjacentHTML('beforeend', mikBlok(tur, m));
      const e = cift.lastElementChild, r = e.getBoundingClientRect();
      const bas = 'translate(' + (from.left + from.width / 2 - r.left - r.width / 2) + 'px,' + (from.top + from.height / 2 - r.top - r.height / 2) + 'px)';
      // the card makes room while the magnet comes, so that the two stay on the screen in the outer column of a phone too
      // (yer: a little further while it waits; never so far that the card, when it flinches (9 px), touches the edge: the owner, 26.12.2026)
      const k = cift.getBoundingClientRect(), o = root.getBoundingClientRect(), bosluk = (YON < 0 ? o.right - k.right : k.left - o.left) - 6;
      const yol = r.width / 2, x = -YON * yol, yer = -YON * Math.max(yol, Math.min(yol + 14, bosluk - 9)), yay = Math.max(4, Math.min(15, bosluk - yol));
      anim(cift, [{ transform: 'none' }, { transform: 'translate(' + yer + 'px,0)' }], { duration: 340, easing: 'ease-in-out', fill: 'forwards' });
      return { e, bas, r, x, yer, yay };
    };

    const dogru = async (cift, w, m, from) => {
      const blok = cift.querySelector('.mn-dokun'), { e, bas, x, yer, yay } = getir(cift, m, from);
      cift.classList.add('ucusta');
      await bitince(anim(e, [{ transform: bas }, { transform: 'translate(' + YON * 24 + 'px,0)' }], { duration: 340, easing: 'cubic-bezier(.35,.1,.45,1)', fill: 'forwards' }));
      // the pull: both lean to each other, faster and faster
      anim(blok, [{ transform: 'none' }, { transform: 'translate(' + YON * 5 + 'px,0)' }], { duration: 110, easing: 'ease-in' });
      await bitince(anim(e, [{ transform: 'translate(' + YON * 24 + 'px,0)' }, { transform: 'translate(' + YON * 5 + 'px,0)' }], { duration: 110, easing: 'cubic-bezier(.7,0,1,.6)', fill: 'forwards' }));
      for (const a of e.getAnimations()) a.cancel();
      // the knock: the pair, now one step, slides into the middle of its place with a little spring
      cift.classList.add('bagli');
      blok.setAttribute('aria-label', T.tam(w, m));
      for (const a of cift.getAnimations()) a.cancel();
      anim(cift, [{ transform: 'translate(' + (yer + YON * 5) + 'px,0)' }, { transform: 'translate(' + (x - YON * yay) + 'px,0)', offset: 0.35 }, { transform: 'translate(' + (x + YON * 4) + 'px,0)', offset: 0.7 }, { transform: 'translate(' + x + 'px,0)' }],
        { duration: 330, easing: 'ease-out' });
      e.insertAdjacentHTML('beforeend', '<i class="mn-cizgiler" aria-hidden="true"><b></b><b></b><b></b></i>');
      for (const i of cift.querySelectorAll('img')) anim(i, [{ translate: '0 0' }, { translate: '0 -20%', offset: 0.35 }, { translate: '0 0', offset: 0.7 }, { translate: '0 -6%', offset: 0.85 }, { translate: '0 0' }], { duration: 520, delay: 90 });
      SES.tik(); SES.nota(biten);
      bar.biten(++biten);
      delete yanlis[w]; ipucu();
      await wait(330);
      cift.classList.remove('ucusta');
      const soz = say(T.tam(w, m));
      if (biten < N) { kilit = false; return; }
      await Promise.race([Promise.all([soz, wait(900)]), wait(2600)]);
      bitir();
    };

    const itis = async (cift, w, m, from) => {
      const blok = cift.querySelector('.mn-dokun'), { e, bas, r, yer } = getir(cift, m, from);
      const dur = 'translate(' + YON * 13 + 'px,0)', tepside = 'translate(' + YON * 13 + 'px,0) rotate(' + YON * 9 + 'deg)';
      cift.classList.add('ucusta');
      await bitince(anim(e, [{ transform: bas }, { transform: dur }], { duration: 340, easing: 'cubic-bezier(.3,.2,.4,1)', fill: 'forwards' }));
      SES.yay();
      cift.classList.add('ters');
      sec[m].classList.add('ters');
      cift.insertAdjacentHTML('beforeend', '<i class="mn-yaylar" aria-hidden="true"><b>(</b><b>)</b></i>');
      const yaylar = cift.lastElementChild;
      // it trembles against the force; the card flinches
      const it = k => 'translate(' + (YON * (13 + k)) + 'px,0) rotate(' + (YON * k * 0.5) + 'deg)';
      anim(blok, [{ transform: 'none' }, { transform: 'translate(' + -YON * 9 + 'px,0)', offset: 0.3 }, { transform: 'translate(' + YON * 2 + 'px,0)', offset: 0.65 }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
      await bitince(anim(e, [{ transform: dur }, { transform: it(9), offset: 0.3 }, { transform: it(2), offset: 0.55 }, { transform: it(8), offset: 0.8 }, { transform: tepside }], { duration: 450, fill: 'forwards' }));
      yaylar.remove();
      // back to the tray, wherever the finger let it go
      const t = sec[m].getBoundingClientRect();
      const son = 'translate(' + (t.left + t.width / 2 - r.left - r.width / 2) + 'px,' + (t.top + t.height / 2 - r.top - r.height / 2) + 'px)';
      for (const a of cift.getAnimations()) a.cancel();
      anim(cift, [{ transform: 'translate(' + yer + 'px,0)' }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.4,0,.6,1)' });
      await bitince(anim(e, [{ transform: tepside }, { transform: son + ' rotate(0deg)' }], { duration: 300, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }));
      e.remove();
      cift.classList.remove('ucusta');
      yanlis[w] = (yanlis[w] || 0) + 1; ipucu();
      kilit = false;
      // the letters stay red for about a second in all
      await wait(280);
      cift.classList.remove('ters');
      sec[m].classList.remove('ters');
    };

    const dene = (cift, m, from) => {
      const w = cift.dataset.w, ok = T.kelime[w] === m;
      kilit = true;
      sus();
      for (const e of root.querySelectorAll('.ters')) e.classList.remove('ters');
      if (!denendi.has(w)) { denendi.add(w); c.sonuc?.(T.kod + w, ok); }
      (ok ? dogru : itis)(cift, w, m, from);
    };

    for (const cift of root.querySelectorAll('.mn-cift')) cift.onclick = () => {
      if (cift.classList.contains('bagli')) { if (!kilit) say(T.tam(cift.dataset.w, T.kelime[cift.dataset.w])); return; }
      if (kilit) return;
      // no magnet picked yet: the tray shows itself (not a wrong try)
      if (!secili) { for (const b of Object.values(sec)) anim(b, [{ rotate: '0deg' }, { rotate: '-5deg' }, { rotate: '5deg' }, { rotate: '0deg' }], { duration: 380 }); return; }
      dene(cift, secili, sec[secili].getBoundingClientRect());
    };

    /* ---------- picking a magnet: a tap, or a drag onto a word ---------- */
    for (const [m, b] of Object.entries(sec)) {
      let s = null;
      b.onclick = () => secim(m);
      b.onpointerdown = ev => { if (kilit || s || ev.button > 0) return; s = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, e: null }; b.setPointerCapture(ev.pointerId); };
      b.onpointermove = ev => {
        if (!s || ev.pointerId !== s.id) return;
        const dx = ev.clientX - s.x, dy = ev.clientY - s.y;
        if (!s.e) {
          if (Math.hypot(dx, dy) < 9) return;
          secim(m);
          const r = b.getBoundingClientRect(), k = root.getBoundingClientRect();
          s.e = b.cloneNode(true);
          s.e.className = 'mn-blok mn-sec mn-surukle';
          s.e.setAttribute('aria-hidden', 'true');
          Object.assign(s.e.style, { left: r.left - k.left + 'px', top: r.top - k.top + 'px', width: r.width + 'px', height: r.height + 'px' });
          root.append(s.e);
        }
        s.e.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
        const alt = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('.mn-cift:not(.bagli)');
        for (const o of root.querySelectorAll('.mn-cift')) o.classList.toggle('ustunde', o === alt);
      };
      const birak = (ev, iptal) => {
        if (!s || ev.pointerId !== s.id) return;
        const e = s.e;
        s = null;
        const hedef = root.querySelector('.mn-cift.ustunde');
        hedef?.classList.remove('ustunde');
        if (!e) return;
        const r = e.getBoundingClientRect();
        if (hedef && !iptal && !kilit) { e.remove(); dene(hedef, m, r); return; }
        anim(e, [{ transform: e.style.transform }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }).onfinish = () => e.remove();
      };
      b.onpointerup = ev => birak(ev, false);
      b.onpointercancel = ev => birak(ev, true);
    }

    /* ---------- the end ---------- */
    const bitir = async () => {
      SES.son();
      root.querySelectorAll('.mn-hucre').forEach((h, i) => anim(h, [{ transform: 'none', filter: 'none' }, { transform: 'translateY(-12px)', filter: 'brightness(1.12)', offset: 0.4 }, { transform: 'translateY(3px)', offset: 0.75 }, { transform: 'none', filter: 'none' }],
        { duration: 460, delay: i * 110, easing: 'ease-out' }));
      await wait(1000);
      for (const b of Object.values(sec)) b.hidden = true;
      const ileri = root.querySelector('.mn-ileri');
      ileri.hidden = false;
      tepsi.classList.add('bitti');
      kilit = false;
      ileri.onclick = () => { stop(); c.bitti(); };
    };

    function stop() {
      if (!live.on) return;
      live.on = false;
      live.timers.forEach(clearTimeout);
      for (const a of live.anims) { a.onfinish = null; a.cancel(); }
      sus();
    }
    return stop;
  }

  const rozet = tur => {
    const w = tur === 'cogul' ? 'tomato' : 'apple', t = tur === 'cogul' ? 'cogul' : 'an', m = TUR[t].kelime[w];
    return '<span class="en-renk mn-rozet mn-tur-' + t + '"><span class="mn-rozet-ic"><img src="' + RESIM[w] + '" alt="" draggable="false">' +
      '<span class="mn-blok mn-mik"><span class="mn-yazi">' + TUR[t].mik[m] + '</span></span></span></span>';
  };

  return { oyna, rozet, TUR };
})();
