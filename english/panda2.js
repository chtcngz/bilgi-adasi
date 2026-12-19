// Pandanın Hisleri · yeni görünüm (English for Kids, Ada 1 · Duygular, panda2: true): the owner's design pack (13.12.2026), set beside
// the old Pandanın Hisleri (baykus.js) to compare the two; one of them will go. The owner's new panda on a meadow: the owner's drawn
// pose for every feeling (cut by tools/panda2_kes.py; the owner 13.12.2026: the drawings stay, a panda built from parts looked
// stiff), after a 150 ms squish-and-pop, then the feeling's own loop (a rumbling tummy, a bounce, quick breaths, a deep sigh, a
// nodding sway, a shiver, a slow sick sway), the parts a pose gives moving on their own (hot's paw fans, thirsty's drop hops,
// sleepy's bubbles swell) and its props (sparkles, steam, snowflakes, zzz, sweat, a cheek glow); the meadow takes the feeling's
// tint, and the word rises over the panda's head in the feeling's colour and fades (no speech bubble).
// englishPanda2.oyna(c): the tanıtım. c = { stage, kelimeler: [[english, turkish], …], baslik, bitti() }. Every button tapped:
//   Next Stage ▶; ⏭ Atla goes on at once. Returns a stop function.
// englishPanda2.sor(c): the sınama in the same room. c = { stage, kelimeler, baslik, sonuc(word, right), bitti() }. No Atla. Every
//   word once in a new order: the panda takes its pose and the word is said (🔊 or tapping the panda says it again); three English
//   buttons of one colour. A word's first try is saved (c.sonuc); after two wrong ones the right one glows. Returns a stop function.
const englishPanda2 = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const say = (word, yavas = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, yavas) : Promise.resolve(false));
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const karis = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const V = 3;
  const RESIM = name => 'assets/images/english/panda2/' + name + '.webp?v=' + V;
  // every feeling: its colour (the button, the rising word and the meadow's tint come from it, panda2.css), the parts its pose
  // gives that move on their own (<feeling>-<part>.webp: hot's paw fans, thirsty's drop hops, sleepy's bubbles swell), and its
  // props laid over the pose, [class, picture, left %, top %, width %, delay s] in the panda's 360 x 360 box (an SVG steam wave,
  // a cheek glow, the rumble's lines are drawn: picture '')
  const HIS = {
    hungry: { renk: '#F59E0B', tr: 'aç', ek: [['gurul gurul-l', '', 27, 62, 10, 0], ['gurul gurul-r', '', 66, 62, 10, .12]] },
    full: { renk: '#EAB308', tr: 'tok', ek: [['parilti', 'parilti', 8, 30, 9, 0], ['parilti', 'parilti', 78, 22, 8, .5], ['parilti', 'parilti', 80, 60, 9, 1], ['parilti', 'parilti', 14, 64, 7, .3]] },
    thirsty: { renk: '#06B6D4', tr: 'susamış', parca: ['damla'] },
    tired: { renk: '#8B5CF6', tr: 'yorgun', ek: [['ter', 'ter', 63, 33, 3, 0]] },
    sleepy: { renk: '#6366F1', tr: 'uykulu', parca: ['balon'], ek: [['zzz', 'zzz', 64, 4, 14, 0]] },
    hot: { renk: '#EF4444', tr: 'sıcaklamış', parca: ['kol'],
      ek: [['yanak', '', 27, 39, 16, 0], ['yanak', '', 57, 39, 16, 0], ['buhar', '', 34, -4, 8, 0], ['buhar', '', 45, -9, 8, .5], ['buhar', '', 56, -4, 8, 1],
        ['ter', 'ter', 30, 28, 2.6, 0], ['ter', 'ter', 66, 26, 2.6, .8]] },
    cold: { renk: '#3B82F6', tr: 'üşümüş', ek: [['kar', 'kar', 6, -6, 7, 0], ['kar', 'kar', 84, -2, 7, .8], ['kar', 'kar', 28, -14, 6, 1.5], ['kar', 'kar', 68, -12, 6, 2.1], ['kar', 'kar', 48, -18, 5, 1.1]] },
    sick: { renk: '#84CC16', tr: 'hasta' },
  };
  const BUHAR = '<svg viewBox="0 0 20 60" overflow="visible"><path d="M10,58 c-8,-10 8,-17 0,-29 c-6,-9 4,-15 0,-27" fill="none" stroke="#F97316" stroke-width="4.5" stroke-linecap="round"/></svg>';
  const GURUL = '<svg viewBox="0 0 20 40" overflow="visible"><path d="M12,6 q-9,14 0,28 M4,12 q-6,8 0,16" fill="none" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/></svg>';
  const ek = ([cls, resim, x, y, w, d]) => {
    const st = ' style="left:' + x + '%;top:' + y + '%;width:' + w + '%;animation-delay:' + d + 's"';
    if (resim) return '<img class="pd2-ek pd2-ek-' + cls.split(' ')[0] + '" src="' + RESIM('e-' + resim) + '" alt="" draggable="false"' + st + '>';
    return '<i class="pd2-ek pd2-ek-' + cls.split(' ').join(' pd2-ek-') + '"' + st + '>' + (cls === 'buhar' ? BUHAR : cls.startsWith('gurul') ? GURUL : '') + '</i>';
  };

  // the room: the heading, the meadow with the panda (every pose stacked with its parts and props, neutral shown), the word layer, the buttons
  function iskelet(c, kelimeler, sinama) {
    const resimler = ['neutral', ...kelimeler.map(([w]) => w)];
    c.stage.innerHTML = '<div class="rk pd2' + (sinama ? ' pd2-sor' : '') + '"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">' + (sinama ? 'Kelimeyi dinle, doğru düğmeye dokun!' : 'Bir düğmeye dokun: pandanın hissi değişsin!') + '</p></div>' +
      '<div class="pd2-sahne" data-his="" style="background-image:url(\'' + RESIM('sahne') + '\')"><i class="pd2-atmosfer" aria-hidden="true"></i>' +
      '<div class="pd2-panda"><i class="pd2-golge" aria-hidden="true"></i><div class="pd2-govde">' +
      resimler.map(w => '<div class="pd2-poz' + (w === 'neutral' ? ' on' : '') + '" data-w="' + esc(w) + '">' +
        '<img src="' + RESIM(w) + '" alt="" draggable="false">' +
        (HIS[w]?.parca || []).map(p => '<img class="pd2-parca pd2-parca-' + p + '" src="' + RESIM(w + '-' + p) + '" alt="" draggable="false">').join('') +
        '<div class="pd2-efekt" aria-hidden="true">' + (HIS[w]?.ek || []).map(ek).join('') + '</div></div>').join('') +
      '</div></div>' +
      (sinama ? '<button type="button" class="pd2-ses" aria-label="Tekrar dinle">🔊</button><div class="pd2-noktalar" aria-hidden="true">' + '<i></i>'.repeat(kelimeler.length) + '</div>'
        : '<button type="button" class="rk-atla" aria-label="Atla">Atla »</button>') +
      '<button type="button" class="rk-ileri pd2-ileri" hidden>Next Stage ▶</button></div>' +
      '<div class="pd2-tuslar' + (sinama ? ' pd2-uc' : '') + '"></div></div>';
    const root = c.stage.querySelector('.pd2');
    const sahne = root.querySelector('.pd2-sahne'), panda = root.querySelector('.pd2-panda');
    let yazi = null, gorunen = 'neutral';
    const yeniden = (e, cls) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); };
    return {
      root, sahne, panda,
      // the panda takes a feeling (or neutral): its pose, a 150 ms squish-and-pop, then the pose's loop, its moving part and props
      goster(w) {
        panda.querySelector('.pd2-poz[data-w="' + gorunen + '"]')?.classList.remove('on');
        panda.querySelector('.pd2-poz[data-w="' + w + '"]')?.classList.add('on');
        gorunen = w;
        sahne.dataset.his = w === 'neutral' ? '' : w;
        panda.classList.remove('zipla');
        yeniden(panda, 'pop');
      },
      // the word over the panda's head, in its colour: it pops up, floats, rises and fades; a new one takes the old one's place
      yazi(w) {
        yazi?.remove();
        yazi = document.createElement('b');
        yazi.className = 'pd2-yazi';
        yazi.lang = 'en';
        yazi.textContent = w;
        yazi.style.setProperty('--c', HIS[w]?.renk || '#2A8C9E');
        sahne.appendChild(yazi);
        const bu = yazi;
        bu.addEventListener('animationend', () => { bu.remove(); if (yazi === bu) yazi = null; });
      },
      // a happy hop with sparkles round it (a right answer, the end)
      kutla() {
        panda.classList.remove('pop');
        yeniden(panda, 'zipla');
        const p = document.createElement('div');
        p.className = 'pd2-kutlama';
        p.innerHTML = [[8, 18, 0], [84, 14, .15], [16, 56, .3], [80, 52, .1], [48, -6, .25]].map(([x, y, d]) =>
          '<img class="pd2-ek" src="' + RESIM('e-parilti') + '" alt="" style="left:' + x + '%;top:' + y + '%;animation-delay:' + d + 's">').join('');
        panda.appendChild(p);
        setTimeout(() => p.remove(), 1500);
      },
    };
  }

  // keys 1 – n press the buttons (a computer's keyboard), while the room is open
  function tuslarKlavye(root, live) {
    const f = e => {
      if (!live.on || e.ctrlKey || e.metaKey || e.altKey || /input|textarea|select/i.test(e.target?.tagName || '')) return;
      const n = Number(e.key);
      if (!n) return;
      root.querySelectorAll('.pd2-tus')[n - 1]?.click();
    };
    document.addEventListener('keydown', f);
    return () => document.removeEventListener('keydown', f);
  }

  /* ---------- the tanıtım ---------- */
  function oyna(c) {
    const live = { on: true };
    const kelimeler = c.kelimeler.filter(([w]) => HIS[w]);
    const oda = iskelet(c, kelimeler, false);
    const { root } = oda;
    const tuslar = root.querySelector('.pd2-tuslar'), ileri = root.querySelector('.pd2-ileri'), atla = root.querySelector('.rk-atla');
    tuslar.innerHTML = kelimeler.map(([w, tr]) => '<button type="button" class="pd2-tus" data-w="' + esc(w) + '" style="--c:' + HIS[w].renk + '">' +
      '<b lang="en">' + esc(w) + '</b><small>' + esc(HIS[w].tr || tr) + '</small><i class="pd2-yildiz" aria-hidden="true">★</i></button>').join('');
    const basildi = new Set();
    let secili = '';
    const goster = w => {
      secili = w;
      oda.goster(w);
      oda.yazi(w);
      tuslar.querySelectorAll('.pd2-tus').forEach(b => b.classList.toggle('secili', b.dataset.w === w));
      sus();
      say(w);
    };
    tuslar.querySelectorAll('.pd2-tus').forEach(b => b.addEventListener('click', () => {
      playCue('tap');
      basildi.add(b.dataset.w);
      b.classList.add('basildi');
      goster(b.dataset.w);
      if (basildi.size === kelimeler.length && ileri.hidden) setTimeout(() => { if (!live.on) return; ileri.hidden = false; atla.hidden = true; playCue('correct'); }, 900);
    }));
    // tapping the panda: the word again
    oda.panda.addEventListener('click', () => { if (secili) goster(secili); });
    const klavye = tuslarKlavye(root, live);
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    // ⏭ Atla (the tanıtım only, ingilizceoyunlar.md): on to the sınama at once
    atla.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    function stop() { live.on = false; klavye(); sus(); }
    return stop;
  }

  /* ---------- the sınama ---------- */
  function sor(c) {
    const live = { on: true };
    const kelimeler = c.kelimeler.filter(([w]) => HIS[w]);
    if (!kelimeler.length) { c.bitti(); return () => {}; }
    const oda = iskelet(c, kelimeler, true);
    const { root } = oda;
    const tuslar = root.querySelector('.pd2-tuslar'), ileri = root.querySelector('.pd2-ileri');
    const noktalar = [...root.querySelectorAll('.pd2-noktalar i')];
    let sorulan = null, yanlis = 0, busy = false, n = 0;
    const sira = karis(kelimeler.map(([w]) => w));
    const dinlet = () => { if (!live.on || !sorulan) return; sus(); say(sorulan); };
    function soruSor() {
      if (!live.on) return;
      sorulan = sira[n]; yanlis = 0; busy = false;
      noktalar.forEach((e, i) => e.classList.toggle('simdi', i === n));
      const secenek = karis([sorulan, ...karis(sira.filter(w => w !== sorulan)).slice(0, 2)]);
      tuslar.innerHTML = secenek.map(w => '<button type="button" class="pd2-tus" data-w="' + esc(w) + '" style="--c:#2A8C9E"><b lang="en">' + esc(w) + '</b></button>').join('');
      tuslar.querySelectorAll('.pd2-tus').forEach(b => b.addEventListener('click', () => sec(b)));
      oda.goster(sorulan);
      dinlet();
    }
    async function sec(b) {
      const w = b.dataset.w;
      if (busy || !live.on || b.disabled || !sorulan) return;
      playCue('tap');
      if (w !== sorulan) {
        if (!yanlis) c.sonuc?.(sorulan, false);
        yanlis++;
        busy = true;
        b.disabled = true; b.classList.add('yanlis');
        playCue('retry', { gain: 0.5 });
        sus();
        await say(w);
        if (!live.on) return;
        await wait(350);
        if (!live.on) return;
        if (yanlis >= 2) tuslar.querySelector('[data-w="' + sorulan + '"]')?.classList.add('ipucu');
        busy = false;
        dinlet();
        return;
      }
      if (!yanlis) c.sonuc?.(sorulan, true);
      busy = true;
      b.classList.add('dogru');
      tuslar.querySelectorAll('.pd2-tus').forEach(o => { if (o !== b) o.classList.add('sondu'); });
      playCue('correct', { gain: 0.5 });
      noktalar[n]?.classList.add('tamam');
      oda.yazi(w);
      oda.kutla();
      sus();
      await say(w);
      if (!live.on) return;
      await wait(1000);
      if (!live.on) return;
      n++;
      if (n < sira.length) { soruSor(); return; }
      // the end: the panda back to neutral, a happy hop with sparkles, and Next Stage ▶
      sorulan = null;
      noktalar.forEach(e => e.classList.remove('simdi'));
      root.querySelector('.pd2-noktalar').hidden = true;
      root.querySelector('.pd2-ses').hidden = true;
      tuslar.innerHTML = '';
      oda.goster('neutral');
      oda.kutla();
      ileri.hidden = false;
      playCue('correct');
    }
    oda.panda.addEventListener('click', dinlet);
    root.querySelector('.pd2-ses').addEventListener('click', () => { playCue('tap'); dinlet(); });
    const klavye = tuslarKlavye(root, live);
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    const ilk = setTimeout(soruSor, 500);
    function stop() { live.on = false; clearTimeout(ilk); klavye(); sus(); }
    return stop;
  }

  return { oyna, sor };
})();
