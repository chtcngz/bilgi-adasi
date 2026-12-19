// Baykuşun Duyguları · yeni görünüm (English for Kids, Ada 1 · Duygular, baykus2: true): the owner's owl design pack (13.12.2026),
// set beside the old Baykuşun Duyguları (baykus.js) to compare the two; one of them will go. The owner's owl perched on a leafy
// branch: the owner's drawn pose for every feeling (cut by tools/baykus2_kes.py; as with the new panda, the drawings stay and only
// the parts a move needs are cut out: the wings that flap, angry's steam puffs, sad's tear, nervous's sweat drop), after a 180 ms
// squish-and-pop, then the feeling's own loop (wings waving, drooping, puffing up, hopping, a deep sigh, a shiver, a jump, a
// worried sway, side glances) with its props (sparkles, flying stars, steam, the !); the branch takes the feeling's tint (warm
// yellow, cloudy blue-grey, red, dim purple …), and the word pops up over the owl's head, floats, rises and fades (no bubble).
// englishBaykus2.oyna(c): the tanıtım. c = { stage, kelimeler: [[english, turkish], …], baslik, bitti() }. Every button tapped:
//   Next Stage ▶; Atla » goes on at once. Returns a stop function.
// englishBaykus2.sor(c): the sınama in the same room. c = { stage, kelimeler, baslik, sonuc(word, right), bitti() }. No Atla. Every
//   word once in a new order: the owl takes its pose and the word is said (🔊 or tapping the owl says it again); three English
//   buttons. A wrong one shakes and fades; after two wrong ones the right one glows gold; a right one: the owl flaps happily and
//   the word floats. A word's first try is saved (c.sonuc). Returns a stop function.
const englishBaykus2 = (() => {
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const say = (word, yavas = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, yavas) : Promise.resolve(false));
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const karis = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const V = 1;
  const RESIM = name => 'assets/images/english/baykus2/' + name + '.webp?v=' + V;
  // every feeling: its colour (the button, the floating word and the branch's tint come from it, baykus2.css), the parts its pose
  // gives that move on their own (<feeling>-<part>.webp) and its props, [class, picture, left %, top %, width %, delay s] in the
  // owl's 360 x 360 box
  const HIS = {
    happy: { renk: '#E8A400', tr: 'mutlu', parca: ['kanat-sol', 'kanat-sag'],
      ek: [['parilti', 'parilti', 4, 24, 9, 0], ['parilti', 'parilti', 84, 18, 8, .45], ['parilti', 'parilti', 6, 56, 7, .9], ['parilti', 'parilti', 86, 52, 7, .25]] },
    sad: { renk: '#4F7CC9', tr: 'üzgün', parca: ['damla'] },
    angry: { renk: '#E5484D', tr: 'kızgın', parca: ['buhar-sol', 'buhar-sag'], ek: [['buhar', 'buhar', 40, -2, 20, 0], ['buhar', 'buhar', 44, -2, 16, .7]] },
    excited: { renk: '#F2711C', tr: 'heyecanlı', parca: ['kanat-sol', 'kanat-sag'],
      ek: [['yildiz yildiz-l', 'parilti', 30, 40, 8, 0], ['yildiz yildiz-r', 'parilti', 62, 36, 8, .3], ['yildiz yildiz-l', 'parilti', 34, 30, 6, .6],
        ['yildiz yildiz-r', 'parilti', 58, 46, 6, .9]] },
    bored: { renk: '#6B7A90', tr: 'sıkılmış' },
    scared: { renk: '#8059D6', tr: 'korkmuş' },
    surprised: { renk: '#E0468C', tr: 'şaşırmış', parca: ['kanat-sol', 'kanat-sag'], ek: [['unlem', 'unlem', 82, 10, 5.5, 0]] },
    worried: { renk: '#1E9488', tr: 'endişeli' },
    nervous: { renk: '#5E9E1A', tr: 'gergin', parca: ['ter'] },
  };
  const ek = ([cls, resim, x, y, w, d]) => '<img class="by2-ek by2-ek-' + cls.split(' ').join(' by2-ek-') + '" src="' + RESIM('e-' + resim) +
    '" alt="" draggable="false" style="left:' + x + '%;top:' + y + '%;width:' + w + '%;animation-delay:' + d + 's">';

  // the room: the heading, the branch with the owl (every pose stacked with its parts and props, neutral shown), the buttons
  function iskelet(c, kelimeler, sinama) {
    const resimler = ['neutral', ...kelimeler.map(([w]) => w)];
    if (sinama && !resimler.includes('happy') && HIS.happy) resimler.push('happy');
    c.stage.innerHTML = '<div class="rk by2' + (sinama ? ' by2-sor' : '') + '"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">' + (sinama ? 'Kelimeyi dinle, doğru düğmeye dokun!' : 'Bir düğmeye dokun: baykuşun duygusu değişsin!') + '</p></div>' +
      '<div class="by2-sahne" data-his=""><div class="by2-dunya">' +
      '<i class="by2-arka" aria-hidden="true" style="background-image:url(\'' + RESIM('sahne') + '\')"></i><i class="by2-atmosfer" aria-hidden="true"></i>' +
      '<div class="by2-baykus"><i class="by2-golge" aria-hidden="true"></i><div class="by2-govde">' +
      resimler.map(w => '<div class="by2-poz' + (w === 'neutral' ? ' on' : '') + '" data-w="' + esc(w) + '">' +
        '<img src="' + RESIM(w) + '" alt="" draggable="false">' +
        (HIS[w]?.parca || []).map(p => '<img class="by2-parca by2-parca-' + p + '" src="' + RESIM(w + '-' + p) + '" alt="" draggable="false">').join('') +
        '<div class="by2-efekt" aria-hidden="true">' + (HIS[w]?.ek || []).map(ek).join('') + '</div></div>').join('') +
      '</div></div></div>' +
      (sinama ? '<button type="button" class="by2-ses" aria-label="Tekrar dinle">🔊</button><div class="by2-noktalar" aria-hidden="true">' + '<i></i>'.repeat(kelimeler.length) + '</div>'
        : '<button type="button" class="rk-atla" aria-label="Atla">Atla »</button>') +
      '<button type="button" class="rk-ileri by2-ileri" hidden>Next Stage ▶</button></div>' +
      '<div class="by2-tuslar' + (sinama ? ' by2-uc' : '') + '"></div></div>';
    const root = c.stage.querySelector('.by2');
    const sahne = root.querySelector('.by2-sahne'), dunya = root.querySelector('.by2-dunya'), baykus = root.querySelector('.by2-baykus');
    let yazi = null, gorunen = 'neutral';
    const yeniden = (e, cls) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); };
    return {
      root, sahne, baykus,
      // the owl takes a feeling (or neutral): its pose, a 180 ms squish-and-pop, then the pose's loop, its moving parts and props
      goster(w) {
        baykus.querySelector('.by2-poz[data-w="' + gorunen + '"]')?.classList.remove('on');
        baykus.querySelector('.by2-poz[data-w="' + w + '"]')?.classList.add('on');
        gorunen = w;
        sahne.dataset.his = w === 'neutral' ? '' : w;
        baykus.classList.remove('sevin');
        yeniden(baykus, 'pop');
      },
      // the word over the owl's head, in its colour: it pops up, floats about 1.2 s, slides up and fades
      yazi(w) {
        yazi?.remove();
        yazi = document.createElement('b');
        yazi.className = 'by2-yazi';
        yazi.lang = 'en';
        yazi.textContent = w;
        yazi.style.setProperty('--c', HIS[w]?.renk || '#2A8C9E');
        dunya.appendChild(yazi);
        const bu = yazi;
        bu.addEventListener('animationend', () => { bu.remove(); if (yazi === bu) yazi = null; });
      },
      // a right answer, the end: the owl turns happy and flaps, a burst of sparkles round it
      kutla() {
        this.goster('happy');
        yeniden(baykus, 'sevin');
        const p = document.createElement('div');
        p.className = 'by2-kutlama';
        p.innerHTML = [[2, 20, 0], [86, 14, .12], [6, 58, .24], [86, 56, .08], [46, -8, .18], [24, 2, .3], [70, 0, .36]].map(([x, y, d]) =>
          '<img class="by2-ek" src="' + RESIM('e-parilti') + '" alt="" style="left:' + x + '%;top:' + y + '%;animation-delay:' + d + 's">').join('');
        baykus.appendChild(p);
        setTimeout(() => p.remove(), 1600);
      },
    };
  }

  // keys 1 – n press the buttons (a computer's keyboard), while the room is open
  function tuslarKlavye(root, live) {
    const f = e => {
      if (!live.on || e.ctrlKey || e.metaKey || e.altKey || /input|textarea|select/i.test(e.target?.tagName || '')) return;
      const n = Number(e.key);
      if (!n) return;
      root.querySelectorAll('.by2-tus')[n - 1]?.click();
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
    const tuslar = root.querySelector('.by2-tuslar'), ileri = root.querySelector('.by2-ileri'), atla = root.querySelector('.rk-atla');
    tuslar.innerHTML = kelimeler.map(([w, tr]) => '<button type="button" class="by2-tus" data-w="' + esc(w) + '" style="--c:' + HIS[w].renk + '">' +
      '<b lang="en">' + esc(w) + '</b><small>' + esc(HIS[w].tr || tr) + '</small><i class="by2-yildiz" aria-hidden="true">★</i></button>').join('');
    const basildi = new Set();
    let secili = '';
    const goster = w => {
      secili = w;
      oda.goster(w);
      oda.yazi(w);
      tuslar.querySelectorAll('.by2-tus').forEach(b => b.classList.toggle('secili', b.dataset.w === w));
      sus();
      say(w);
    };
    tuslar.querySelectorAll('.by2-tus').forEach(b => b.addEventListener('click', () => {
      playCue('tap');
      basildi.add(b.dataset.w);
      b.classList.add('basildi');
      goster(b.dataset.w);
      if (basildi.size === kelimeler.length && ileri.hidden) setTimeout(() => { if (!live.on) return; ileri.hidden = false; atla.hidden = true; playCue('correct'); }, 900);
    }));
    // tapping the owl: the word again
    oda.baykus.addEventListener('click', () => { if (secili) goster(secili); });
    const klavye = tuslarKlavye(root, live);
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    // Atla » (the tanıtım only, ingilizceoyunlar.md): on to the sınama at once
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
    const tuslar = root.querySelector('.by2-tuslar'), ileri = root.querySelector('.by2-ileri');
    const noktalar = [...root.querySelectorAll('.by2-noktalar i')];
    let sorulan = null, yanlis = 0, busy = false, n = 0;
    const sira = karis(kelimeler.map(([w]) => w));
    const dinlet = () => { if (!live.on || !sorulan) return; sus(); say(sorulan); };
    function soruSor() {
      if (!live.on) return;
      sorulan = sira[n]; yanlis = 0; busy = false;
      noktalar.forEach((e, i) => e.classList.toggle('simdi', i === n));
      const secenek = karis([sorulan, ...karis(sira.filter(w => w !== sorulan)).slice(0, 2)]);
      tuslar.innerHTML = secenek.map(w => '<button type="button" class="by2-tus" data-w="' + esc(w) + '" style="--c:#2A8C9E"><b lang="en">' + esc(w) + '</b></button>').join('');
      tuslar.querySelectorAll('.by2-tus').forEach(b => b.addEventListener('click', () => sec(b)));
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
      b.classList.remove('ipucu');
      b.classList.add('dogru');
      tuslar.querySelectorAll('.by2-tus').forEach(o => { if (o !== b) o.classList.add('sondu'); });
      playCue('correct', { gain: 0.5 });
      noktalar[n]?.classList.add('tamam');
      oda.kutla();
      oda.yazi(w);
      sus();
      await say(w);
      if (!live.on) return;
      await wait(1100);
      if (!live.on) return;
      n++;
      if (n < sira.length) { soruSor(); return; }
      // the end: a happy owl flapping in a burst of sparkles, and Next Stage ▶
      sorulan = null;
      noktalar.forEach(e => e.classList.remove('simdi'));
      root.querySelector('.by2-noktalar').hidden = true;
      root.querySelector('.by2-ses').hidden = true;
      tuslar.innerHTML = '';
      oda.kutla();
      ileri.hidden = false;
      playCue('correct');
    }
    oda.baykus.addEventListener('click', dinlet);
    root.querySelector('.by2-ses').addEventListener('click', () => { playCue('tap'); dinlet(); });
    const klavye = tuslarKlavye(root, live);
    ileri.onclick = () => { playCue('tap'); stop(); c.bitti(); };
    const ilk = setTimeout(soruSor, 500);
    function stop() { live.on = false; clearTimeout(ilk); klavye(); sus(); }
    return stop;
  }

  return { oyna, sor };
})();
