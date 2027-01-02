// Kim O? (English for Kids, Ada 3 · Aile): the game of the Family · Aile and Relatives · Akrabalar etaps, after their Aile Ağacı
// (the owner, 11.12.2026). Efe waits in the entrance hall of his family's home, on the right of the front door. The bell rings
// (ding-dong, made in code), Efe says "Who is it?" and the one behind the closed door says only their word ("Sister!"). Under
// the hall three portrait cards come, with no writing; the child taps the one they heard. The right card: the door opens
// inwards (to the left, its hinges on the left), the guest's own bubble shows the word over their head on the threshold, they
// step into the hall to Efe, Efe opens his arms and says "Welcome!", and they go to a place in the hall and stay there: at the
// end the whole family stands in the hall, confetti, Next Stage ▶. A wrong card: the door does not open, it rattles, and the
// word is said again (no penalty); after the second wrong card the right one glows. While the one behind the door speaks the
// door and its frame glow warm yellow and the door trembles (no bubble, no writing: the child finds the word by ear); tapping
// the door says the word again.
//   Easy on purpose (the owner): every person comes once; the wrong cards are always of the other sex, so the pairs that share
//   a word (hala and teyze: aunt, amca and dayı: uncle, Nehir and Defne: sister) never stand side by side, and the baby comes
//   alone, never in a lap. Etap 1: mother, father, Nehir, Emir, Defne. Etap 2: the nine relatives; their wrong cards are only
//   the younger relatives, so there is only ever one grandparent on the cards.
// The pictures: assets/images/english/kapi/ (the owner's pictures, cut out: hol, the hall with the door open; kanat, the door
// leaf of the closed picture, laid over the opening; Efe's three poses; every person full length). The cards are the Aile
// Ağacı portraits (aile/<id>.webp). The sizes and places are in % of the hall picture (832 × 1248).
// englishKapi.oyna(c): c = { stage, agac: 1 | 2, baslik, sonuc(id, right), bitti() }. Returns a stop function.
const englishKapi = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const say = (text, yavas = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(text, yavas) : Promise.resolve(false));
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };
  const RESIM = name => 'assets/images/english/kapi/' + name + '.webp?v=2';
  const PORTRE = name => 'assets/images/english/aile/' + name + '.webp?v=5';
  const buyuk = w => w.charAt(0).toUpperCase() + w.slice(1);
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  /* ---------- the people ----------
     w: the word said behind the door, cins: e (a man or a boy) or k (a woman or a girl), yasli: a grandparent, boy: the height
     in % of the hall picture when standing in the doorway (the opening is 34 high), resim: the full-length picture,
     portre: the Aile Ağacı portrait */
  const KISI = {
    anne: { w: 'mother', cins: 'k', boy: 25.5 },
    baba: { w: 'father', cins: 'e', boy: 27.5 },
    nehir: { w: 'sister', cins: 'k', boy: 17 },
    emir: { w: 'brother', cins: 'e', boy: 23 },
    defne: { w: 'baby', cins: 'k', boy: 11 },
    dede: { w: 'grandfather', cins: 'e', yasli: true, boy: 25.5 },
    babaanne: { w: 'grandmother', cins: 'k', yasli: true, boy: 23.5 },
    dede2: { w: 'grandfather', cins: 'e', yasli: true, boy: 25.5, resim: 'dede-anne', portre: 'dede-anne' },
    anneanne: { w: 'grandmother', cins: 'k', yasli: true, boy: 23.5 },
    hala: { w: 'aunt', cins: 'k', boy: 25 },
    amca: { w: 'uncle', cins: 'e', boy: 29 },
    teyze: { w: 'aunt', cins: 'k', boy: 25 },
    dayi: { w: 'uncle', cins: 'e', boy: 26.5 },
    selin: { w: 'cousin', cins: 'k', boy: 20.5 }
  };
  const GRUP = { 1: ['anne', 'baba', 'nehir', 'emir', 'defne'], 2: ['dede', 'babaanne', 'dede2', 'anneanne', 'hala', 'amca', 'teyze', 'dayi', 'selin'] };

  /* ---------- the hall (in % of the picture) ---------- */
  const KAPI = { x: 44.47, y: 19.39, w: 20.67, h: 33.97 };   // the door opening; its threshold is at y 53.36
  const ESIK = KAPI.y + KAPI.h;
  const ORTA = KAPI.x + KAPI.w / 2;
  // nearer the front, bigger: 1 at the threshold, about 1.5 at the front of the hall
  const olcek = y => 1 + (y - ESIK) * 0.0226;
  const EFE = { x: 81, y: 77, boy: 20.5 };
  const EFE_SON = { x: 52, y: 79 };          // at the end Efe comes to the middle, in front of his family
  const KARSI = { x: 61, y: 73 };             // where a guest stands to be welcomed, beside Efe
  // the guests' places, never in front of the door: the tallest go to the back, the shortest to the front (YERLER[n] for n guests)
  // (the owner, 0.313.1): the middle stays free (the door, the mat, the way to Efe) and so does the plant on the right; the guests
  // stand along the left arch and the coat hooks, in front of the right arch and in the front left corner, and nobody stands
  // behind Efe's bubble. The front rows are lower, so the shorter people in them never hide a face behind them.
  const YERLER = {
    5: [[10, 57.5], [22, 57.5], [34, 58], [90, 58], [18, 67.5]],
    9: [[7, 57.5], [17, 57.5], [27, 57.5], [36, 58], [86, 57.5], [12, 67], [25, 67.5], [94, 59.5], [13, 76]]
  };

  // the speech bubbles (the owner, 0.313.2): a soft cartoon cloud, a little lopsided as if drawn by hand, with a curved tail (Efe's from
  // its bottom left down to his head, the guest's from its middle down to their head); stretched to the words, its line stays 2.4px
  const balonSvg = d => '<svg class="ko-balon-sekil" viewBox="0 0 220 124" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '"/></svg>';
  const BALON = {
    efe: balonSvg('M34 12 C62 1 128 -1 166 7 C199 13 216 33 212 55 C208 79 184 95 142 97 C116 99 92 98 74 95 C70 104 74 114 84 121 C70 120 56 112 52 99 C40 96 24 90 14 76 C4 62 6 38 16 27 C21 20 27 15 34 12 Z'),
    misafir: balonSvg('M30 13 C60 2 126 0 164 6 C198 12 215 32 211 54 C207 78 184 94 140 97 L124 98 C122 108 116 116 106 122 C108 112 108 104 104 98 C88 98 70 97 58 94 C34 90 12 80 8 58 C5 40 14 22 30 13 Z')
  };

  // ding-dong: two soft bell tones made in code (the game's sounds are on: playCue's switch)
  function zil() {
    if (typeof playCue === 'undefined' || (playCue.isOn && !playCue.isOn())) return;
    const ctx = playCue.context?.();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume?.().catch(() => {});
    const t0 = ctx.currentTime + 0.02;
    [[659.25, 0], [523.25, 0.55]].forEach(([f, dt]) => {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0 + dt);
      g.gain.exponentialRampToValueAtTime(0.32, t0 + dt + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 1.5);
      g.connect(ctx.destination);
      for (const [k, v] of [[1, 1], [2.76, 0.18], [5.4, 0.06]]) {
        const o = ctx.createOscillator(), og = ctx.createGain();
        o.type = 'sine'; o.frequency.value = f * k; og.gain.value = v;
        o.connect(og).connect(g); o.start(t0 + dt); o.stop(t0 + dt + 1.6);
      }
    });
  }

  function oyna(c) {
    const live = { on: true };
    const grup = GRUP[c.agac === 2 ? 2 : 1];
    const sira = mix(grup);
    // every guest's place: by height, the tallest at the back
    const yerler = YERLER[grup.length];
    const yerOf = new Map([...grup].sort((a, b) => KISI[b].boy - KISI[a].boy).map((id, i) => [id, yerler[i]]));
    // the wrong cards: two of the other sex; in etap 2 only the younger relatives (one grandparent on the cards at most)
    const yanlislar = id => {
      const havuz = grup.filter(k => KISI[k].cins !== KISI[id].cins && !KISI[k].yasli);
      return mix(havuz).slice(0, 2);
    };

    c.stage.innerHTML = '<div class="rk ko tam">' + englishUstBar.ust({ baslik: esc(c.baslik), not: '🔔 Kapıdakini dinle, doğru resme dokun!', toplam: sira.length, sol: englishUstBar.ses('ko-dinle', 'Tekrar dinle') }) +
      '<div class="ko-alan tam-sahne"><div class="ko-sahne">' +
      '<img class="ko-hol" src="' + RESIM('hol') + '" alt="" draggable="false">' +
      '<i class="ko-isik" aria-hidden="true"></i>' +
      '<div class="ko-kapi" role="button" aria-label="Tekrar dinle"><div class="ko-kanat"><img src="' + RESIM('kanat') + '" alt="" draggable="false"><i class="ko-cam"></i></div></div>' +
      '<div class="ko-efe"><img class="bekle on" src="' + RESIM('efe-bekle') + '" alt="Efe" draggable="false">' +
      '<img class="selam" src="' + RESIM('efe-welcome') + '" alt="" draggable="false"><img class="onden" src="' + RESIM('efe-on') + '" alt="" draggable="false"></div>' +
      '<div class="ko-balon efe" lang="en" hidden>' + BALON.efe + '<span></span></div><div class="ko-balon misafir" lang="en" hidden>' + BALON.misafir + '<span></span></div>' +
      '<div class="ko-kartlar"></div>' +
      '<button type="button" class="rk-ileri ko-ileri" hidden>Next Stage ▶</button>' +
      '</div></div></div>';
    const root = c.stage.querySelector('.ko'), alan = root.querySelector('.ko-alan'), sahne = root.querySelector('.ko-sahne');
    const kanat = root.querySelector('.ko-kanat'), kapiEl = root.querySelector('.ko-kapi'), isik = root.querySelector('.ko-isik');
    const efe = root.querySelector('.ko-efe'), balon = root.querySelector('.ko-balon.efe'), misafirBalon = root.querySelector('.ko-balon.misafir');
    const kartlar = root.querySelector('.ko-kartlar'), ileri = root.querySelector('.ko-ileri');
    for (const id of grup) { const im = new Image(); im.src = RESIM(KISI[id].resim || id); }

    // the hall keeps its shape (2 : 3) and is as big as the room lets it be
    const boyut = () => {
      const W = alan.clientWidth, H = alan.clientHeight;
      const w = Math.min(W, H * 2 / 3), h = w * 1.5;
      sahne.style.width = w + 'px'; sahne.style.height = h + 'px';
      sahne.style.setProperty('--sw', w + 'px');
      sahne.classList.toggle('yan', w < W - 1); sahne.classList.toggle('dik', h < H - 1);
    };
    const ro = new ResizeObserver(boyut);
    ro.observe(alan); boyut();

    // a person (or Efe) stands with their feet at (x, y), as tall as boy × olcek(y)
    const koy = (el, x, y, boy) => {
      el.style.setProperty('--x', x); el.style.setProperty('--y', y); el.style.setProperty('--h', (boy * olcek(y)).toFixed(2));
      el.style.zIndex = y < ESIK + 0.5 ? 2 : Math.round(10 + y);
    };
    koy(efe, EFE.x, EFE.y, EFE.boy);
    const efePoz = p => { for (const im of efe.querySelectorAll('img')) im.classList.toggle('on', im.classList.contains(p)); };
    // a speech bubble: cream, a dark brown frame, an oval with a little tail to the one who speaks
    const goster = (el, text) => { el.querySelector('span').textContent = text; el.hidden = false; el.classList.remove('yeni'); void el.offsetWidth; el.classList.add('yeni'); };
    const konus = async text => { goster(balon, text); await say(text); };

    const bar = (englishUstBar.ucur(root), englishUstBar.kur(root, sira.length));
    let soru = 0, kisiEl = null, mesgul = true, yanlis = 0, dinle = false;
    const kelime = () => buyuk(KISI[sira[soru]].w) + '!';
    // the voice behind the door (the owner, 0.313.1: no bubble, no 🔊 while the door is shut, so the child finds the word by ear):
    // the door and its frame glow warm yellow and blink, the door trembles as if someone called from outside
    // the light stays on, blinking, for as long as the word is said (at least two blinks)
    let isikNo = 0;
    async function kapidaki() {
      if (!live.on) return;
      sus();
      const no = ++isikNo;
      kapiEl.classList.remove('konus'); void kapiEl.offsetWidth; kapiEl.classList.add('konus');
      isik.classList.remove('konus'); void isik.offsetWidth; isik.classList.add('konus');
      await Promise.all([say(kelime()), wait(1700)]);
      if (no === isikNo) { kapiEl.classList.remove('konus'); isik.classList.remove('konus'); }
    }
    // tapping the door says the word again
    root.querySelector('.ko-dinle').onclick = kapiEl.onclick = () => { if (live.on && dinle && !kapiEl.classList.contains('acik')) { cue('tap', { gain: 0.3 }); kapidaki(); } };

    async function sor() {
      if (!live.on) return;
      const id = sira[soru], k = KISI[id];
      yanlis = 0;
      bar.soru(soru);
      root.dataset.soru = id;   // for the trials (dene sinama)
      // the person waits behind the closed door, in the doorway
      kisiEl = document.createElement('div');
      kisiEl.className = 'ko-kisi';
      kisiEl.innerHTML = '<img src="' + RESIM(k.resim || id) + '" alt="" draggable="false">';
      koy(kisiEl, ORTA, ESIK - 0.3, k.boy);
      sahne.append(kisiEl);
      balon.hidden = true; misafirBalon.hidden = true; dinle = false;
      await wait(500);
      if (!live.on) return;
      zil();
      kanat.classList.remove('zil'); void kanat.offsetWidth; kanat.classList.add('zil');
      await wait(1300);
      if (!live.on) return;
      await konus('Who is it?');
      if (!live.on) return;
      await wait(250);
      dinle = true;
      await kapidaki();
      if (!live.on) return;
      // the three cards, in a new order
      const ids = mix([id, ...yanlislar(id)]);
      kartlar.innerHTML = ids.map((p, i) => '<button type="button" class="ko-kart" data-id="' + p + '" style="--i:' + i + '" aria-label="' + (i + 1) + '">' +
        '<img src="' + PORTRE(KISI[p].portre || p) + '" alt="" draggable="false"></button>').join('');
      kartlar.classList.remove('gizli');
      for (const b of kartlar.querySelectorAll('.ko-kart')) b.onclick = () => sec(b);
      mesgul = false;
    }

    async function sec(b) {
      if (mesgul || !live.on || b.disabled) return;
      const id = sira[soru], dogru = b.dataset.id === id;
      if (!dogru) {
        if (!yanlis) c.sonuc?.(id, false);
        yanlis++;
        mesgul = true;
        b.disabled = true; b.classList.add('yanlis');
        cue('retry', { gain: 0.4 });
        kanat.classList.remove('salla'); void kanat.offsetWidth; kanat.classList.add('salla');
        await wait(700);
        if (!live.on) return;
        if (yanlis >= 2) kartlar.querySelector('.ko-kart[data-id="' + id + '"]')?.classList.add('ipucu');
        mesgul = false;
        kapidaki();
        return;
      }
      if (!yanlis) c.sonuc?.(id, true);
      mesgul = true;
      sus();
      b.classList.add('dogru');
      for (const o of kartlar.querySelectorAll('.ko-kart')) if (o !== b) o.classList.add('sondu');
      cue('correct', { gain: 0.5 });
      await wait(450);
      if (!live.on) return;
      kartlar.classList.add('gizli');
      balon.hidden = true;
      // the door opens inwards; on the threshold the guest's own bubble ("Aunt!"): the word is written only now, as a reward
      dinle = false;
      kapiEl.classList.add('acik');
      cue('pop', { gain: 0.35 });
      await wait(800);
      if (!live.on) return;
      const k = KISI[id];
      misafirBalon.style.bottom = (100 - (ESIK - k.boy) + 1.2) + '%';
      goster(misafirBalon, kelime());
      await say(kelime());
      if (!live.on) return;
      await wait(300);
      if (!live.on) return;
      // the person steps in, to Efe
      misafirBalon.hidden = true;
      kisiEl.classList.add('yuruyor');
      koy(kisiEl, KARSI.x, KARSI.y, k.boy);
      await wait(1100);
      if (!live.on) return;
      kisiEl.classList.remove('yuruyor');
      efePoz('selam');
      await konus('Welcome!');
      if (!live.on) return;
      await wait(500);
      if (!live.on) return;
      // to their place in the hall; Efe waits again, the door closes
      balon.hidden = true;
      efePoz('bekle');
      const [x, y] = yerOf.get(id);
      kisiEl.classList.add('yuruyor');
      koy(kisiEl, x, y, k.boy);
      kapiEl.classList.remove('acik');
      await wait(1000);
      if (!live.on) return;
      kisiEl.classList.remove('yuruyor');
      kisiEl.classList.add('misafir');
      kisiEl.style.setProperty('--gecikme', (-Math.random() * 3).toFixed(2) + 's');
      soru++;
      bar.biten(soru);
      if (soru < sira.length) { await wait(300); sor(); } else final();
    }

    // everyone is in: Efe turns to the child, everyone hops, confetti, Next Stage ▶
    async function final() {
      await wait(300);
      if (!live.on) return;
      // Efe walks to the middle, then turns to the child
      efe.classList.add('yuruyor');
      koy(efe, EFE_SON.x, EFE_SON.y, EFE.boy);
      await wait(1000);
      if (!live.on) return;
      efe.classList.remove('yuruyor');
      efePoz('onden');
      cue('island', { gain: 0.7 });
      for (const el of sahne.querySelectorAll('.ko-kisi, .ko-efe')) {
        el.classList.remove('zipla'); void el.offsetWidth;
        el.style.setProperty('--zg', (Math.random() * 0.4).toFixed(2) + 's'); el.classList.add('zipla');
      }
      const r = sahne.getBoundingClientRect(), a = alan.getBoundingClientRect();
      if (typeof ingilizceOyunlari !== 'undefined') ingilizceOyunlari.parca.pieces(alan, r.left - a.left + r.width / 2, r.top - a.top + r.height * 0.3,
        { colours: ['#ffd43b', '#ff922b', '#69db7c', '#4dabf7', '#f783ac'], symbols: ['✦', '★', '✦', '•'], count: 34, spread: r.width * 0.5, fall: 10 });
      await wait(900);
      if (!live.on) return;
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    function stop() { live.on = false; sus(); ro.disconnect(); }
    englishUstBar.hazir(root).then(() => setTimeout(sor, 400));
    return stop;
  }

  return { oyna, KISI, GRUP };
})();
