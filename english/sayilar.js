// Sayılar (English for Kids, Ada 1, station sayilar): an etap of numbers (sayilar: [1, 2, 3, 4, 5] in kelimeler.js), in two steps.
//   🐸 Kurbağa Korosu: five frogs sitting on lily pads on the water, three on top and two under them, each pad's number written
//      under it with its English word. Tapping a frog: it jumps up and lands on its pad again (the pad sways, the water splashes),
//      the number is said and a speech bubble shows its word ("fourteen"); a ✓ marks it. Once every frog has been tapped,
//      🐸 Karşıya Geç opens step 2.
//   🐸 Kurbağa: a river (the owner's picture cut in three: the flag island on top, the water, the flower island at the bottom),
//      five rows of lily pads, three pads a row (the said number and two others). The frog waits on the bottom island; a number
//      is said (🔊 says it again) and the child taps its pad in the row just above the frog. Right: the frog jumps onto it with a
//      splash and the next number is said. Wrong: the pad shakes and the number is said again, in the same row. After the fifth
//      row the frog jumps onto the flag island. Every number of the etap is asked once, in a new order.
//   🫧 The final (final: true, the 5th etap), Kabarcık Yakalama: the owner's pond, the frog on its lily pad in the middle and six
//      bubbles floating around it, each with a number (the said one and five others of 1–20). All 20 numbers once each, in a new
//      order. Right bubble: the frog opens its mouth (kurbaga-acik), its tongue (drawn in code) shoots out and the bubble pops.
//      Wrong bubble: it shakes red and a heart goes out; a second wrong one for the same number and the frog jumps into the
//      water: the game is lost (↻ Tekrar dene starts it again, or back to the etaps; the etap is not done). After the 20th
//      number: the frog hops for joy, the bubbles burst like fireworks, 🏆 Harika! 20 / 20, then the etap is done.
// englishSayilar.oyna(c): c = { stage, sayilar, final, baslik, sonuc(n, right), bitti(), vazgec() }. Returns a stop function.
// A number is said with its recording (the İngilizce Koyu recordings have one … twenty), else the device's voice.
const englishSayilar = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const AD = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen',
    'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const RESIM = name => 'assets/images/english/sayilar/' + name + '.webp?v=1';
  const HEPSI = Array.from({ length: 20 }, (_, i) => i + 1);
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const A = () => englishAlfabe;
  const colour = n => A().COLOURS[(n - 1) % A().COLOURS.length];
  const say = n => A().soyle(AD[n]);
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // a timed movement drawn frame by frame (CSS animations are cut short when the device asks for less motion)
  const tween = (ms, draw, alive) => new Promise(resolve => {
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / ms);
      draw(k);
      if (k < 1 && alive()) requestAnimationFrame(step); else resolve();
    };
    requestAnimationFrame(step);
  });

  function oyna(c) {
    const live = { on: true };
    const stop = () => { live.on = false; sus(); };
    const alive = () => live.on;

    // the crossings: five numbers each (an etap: its numbers once; the final: all twenty in four crossings)
    async function nehir() {
      const sira = shuffled(c.final ? HEPSI : c.sayilar);
      const gecisler = [];
      for (let i = 0; i < sira.length; i += 5) gecisler.push(sira.slice(i, i + 5));
      for (const [g, list] of gecisler.entries()) {
        const ok = await gecis(list, g, gecisler.length);
        if (!ok || !live.on) return;
      }
      if (live.on) c.bitti();
    }

    // one crossing of the river: a row of pads for every number of list, bottom to top
    function gecis(list, g, toplam) {
      return new Promise(resolve => {
        const havuz = c.final ? HEPSI : c.sayilar;
        c.stage.innerHTML = '<div class="sy"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik + ' · Kurbağa Macerası') + '</h2>' +
          '<p class="ab-not">' + (c.final ? '🏁 Final! ' : '🐸 ') + 'Duyduğun sayının yaprağına dokun! <b class="ab-sayi"></b></p></div>' +
          '<div class="sy-nehir"><div class="sy-ust" style="background-image:url(' + RESIM('nehir-ust') + ')"></div>' +
          '<div class="sy-su" style="background-image:url(' + RESIM('nehir-su') + ')"></div>' +
          '<div class="sy-alt" style="background-image:url(' + RESIM('nehir-alt') + ')"></div>' +
          '<img class="sy-kurbaga" src="' + RESIM('kurbaga') + '" alt="Kurbağa" draggable="false">' +
          '<button type="button" class="ab-dinle sy-dinle" aria-label="Sayıyı yeniden dinle">🔊</button></div></div>';
        const root = c.stage.querySelector('.sy'), river = root.querySelector('.sy-nehir'), water = root.querySelector('.sy-su');
        const frog = root.querySelector('.sy-kurbaga'), count = root.querySelector('.ab-sayi');
        const upper = root.querySelector('.sy-ust'), lower = root.querySelector('.sy-alt');
        // the rows, bottom to top: the said number and two others of the etap (of 1–20 in the final), in a new order
        const rows = list.map((n, i) => {
          const row = document.createElement('div');
          row.className = 'sy-sira';
          row.style.setProperty('--kay', ((i % 2 ? 1 : -1) * (1.5 + Math.random() * 2.5)).toFixed(1) + '%');
          const set = shuffled([n, ...shuffled(havuz.filter(x => x !== n)).slice(0, 2)]);
          row.innerHTML = set.map(x => '<button type="button" class="sy-yaprak" data-n="' + x + '" style="--c:' + colour(x) + '" aria-label="' + x + '" disabled>' +
            '<img src="' + RESIM('nilufer') + '" alt="" draggable="false"><b lang="en">' + x + '</b></button>').join('');
          water.append(row);
          return { n, row };
        });
        // where the frog sits: a point of the river (its feet), its size follows the pads
        const at = node => { const r = node.getBoundingClientRect(), s = river.getBoundingClientRect(); return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height * 0.62 }; };
        let pos = null;
        const place = p => { pos = p; frog.style.transform = 'translate(' + (p.x - frog.offsetWidth / 2).toFixed(1) + 'px,' + (p.y - frog.offsetHeight * 0.8).toFixed(1) + 'px)'; };
        const start = () => { const r = lower.getBoundingClientRect(), s = river.getBoundingClientRect(); return { x: s.width / 2, y: r.top - s.top + r.height * 0.55 }; };
        const goal = () => { const r = upper.getBoundingClientRect(), s = river.getBoundingClientRect(); return { x: s.width / 2 + 6, y: r.top - s.top + r.height * 0.74 }; };
        requestAnimationFrame(() => place(start()));
        const onResize = () => { if (!river.isConnected) return removeEventListener('resize', onResize); if (pos && !jumping) place(here()); };
        let here = start, jumping = false;
        addEventListener('resize', onResize);
        async function jump(to, high = 1) {
          jumping = true;
          playCue('tap', { gain: 0.5 });
          const from = pos, fw = frog.offsetWidth / 2, fh = frog.offsetHeight * 0.8;
          await tween(520, k => {
            const x = from.x + (to.x - from.x) * k, y = from.y + (to.y - from.y) * k - Math.sin(k * Math.PI) * 60 * high;
            frog.style.transform = 'translate(' + (x - fw).toFixed(1) + 'px,' + (y - fh).toFixed(1) + 'px) scale(' + (1 + Math.sin(k * Math.PI) * 0.18).toFixed(3) + ')';
          }, alive);
          pos = to;
          jumping = false;
        }
        const splash = node => {
          playCue('splash', { gain: 0.6 });
          const p = at(node);
          ingilizceOyunlari.parca.pieces(river, p.x, p.y, { colours: ['#ffffff', '#d0ebff', '#a5d8ff'], count: 12, spread: 55, size: 9, fall: 10 });
        };
        let k = 0, current = null, first = true;
        const listen = root.querySelector('.sy-dinle');
        listen.onclick = () => { if (current) { playCue('tap', { gain: 0.4 }); say(current); } };
        function ask() {
          if (!live.on) return;
          count.textContent = (toplam > 1 ? 'Geçiş ' + (g + 1) + '/' + toplam + ' · ' : '') + k + ' / ' + list.length;
          rows.forEach(({ row }, i) => {
            row.classList.toggle('simdi', i === k);
            row.classList.toggle('gecti', i < k);
            for (const b of row.querySelectorAll('.sy-yaprak')) b.disabled = i !== k;
          });
          const { n, row } = rows[k];
          current = n; first = true;
          for (const b of row.querySelectorAll('.sy-yaprak')) b.onclick = () => choose(b, n, row);
          setTimeout(() => { if (live.on && current === n) say(n); }, 300);
        }
        let busy = false;
        async function choose(b, n, row) {
          if (busy || !live.on) return;
          const x = Number(b.dataset.n);
          if (x !== n) {
            if (first) c.sonuc?.(n, false);
            first = false;
            playCue('oops', { gain: 0.5 });
            b.classList.remove('yanlis'); void b.offsetWidth; b.classList.add('yanlis');
            say(n);
            return;
          }
          busy = true;
          if (first) c.sonuc?.(n, true);
          for (const o of row.querySelectorAll('.sy-yaprak')) { o.disabled = true; if (o !== b) o.classList.add('soluk'); }
          b.classList.add('dogru');
          const to = at(b);
          await jump(to);
          if (!live.on) return;
          here = () => at(b);
          splash(b);
          playCue('correct', { gain: 0.5 });
          await say(n);
          await wait(250);
          if (!live.on) return;
          busy = false;
          k++;
          if (k < rows.length) return ask();
          // the last row: one more jump onto the flag island
          count.textContent = (toplam > 1 ? 'Geçiş ' + (g + 1) + '/' + toplam + ' · ' : '') + list.length + ' / ' + list.length;
          rows.forEach(({ row }) => row.classList.add('gecti'));
          await jump(goal(), 1.3);
          if (!live.on) return;
          here = goal;
          playCue(g + 1 < toplam ? 'star' : 'victory', { gain: 0.6 });
          const p = goal();
          ingilizceOyunlari.parca.pieces(river, p.x, p.y - 30, { colours: ['#ffcf62', '#f39a3d', '#53a981', '#7cc6e8', '#b197fc'], symbols: ['★', '✦'], count: 14, spread: 90, fall: 12 });
          await wait(1300);
          removeEventListener('resize', onResize);
          resolve(live.on);
        }
        ask();
      });
    }

    /* ---------- 🐸 step 1: the frog choir ---------- */
    function koro() {
      c.stage.innerHTML = '<div class="sy"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik + ' · Kurbağa Korosu') + '</h2>' +
        '<p class="ab-not">🐸 Kurbağalara dokun, sayıları dinle!</p></div>' +
        '<div class="sy-gol" style="background-image:url(' + RESIM('nehir-su') + ')"><div class="sy-koro" role="group" aria-label="Kurbağalar"></div></div>' +
        '<div class="ab-alt"><button type="button" class="primary ab-ileri" disabled>🐸 Karşıya Geç</button></div></div>';
      const root = c.stage.querySelector('.sy'), koroEl = root.querySelector('.sy-koro'), go = root.querySelector('.ab-ileri');
      const played = new Set();
      c.sayilar.forEach((n, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'sy-uye';
        b.style.setProperty('--c', colour(n));
        b.style.setProperty('--sira', i);
        b.setAttribute('aria-label', n + ', ' + AD[n] + ': dinlemek için dokun');
        b.innerHTML = '<span class="sy-sahne"><img class="sy-yaprak-resim" src="' + RESIM('nilufer') + '" alt="" draggable="false">' +
          '<span class="sy-zipla"><span class="sy-konus" lang="en" aria-hidden="true">' + esc(AD[n]) + '</span>' +
          '<img class="sy-kurbaga-k" src="' + RESIM('kurbaga') + '" alt="" draggable="false"></span><i class="sy-tik" aria-hidden="true">✓</i></span>' +
          '<b class="sy-rakam" lang="en">' + n + '</b><small class="sy-kelime" lang="en">' + esc(AD[n]) + '</small>';
        const frog = b.querySelector('.sy-zipla'), pad = b.querySelector('.sy-yaprak-resim'), bubble = b.querySelector('.sy-konus');
        let hopping = false, hide = 0;
        b.onclick = async () => {
          A().nota(i);
          say(n);
          bubble.classList.add('acik');
          clearTimeout(hide);
          hide = setTimeout(() => bubble.classList.remove('acik'), 1800);
          played.add(n);
          b.classList.add('calindi');
          if (played.size === c.sayilar.length && go.disabled) { go.disabled = false; playCue('star', { gain: 0.5 }); go.classList.add('hazir'); }
          if (hopping) return;
          hopping = true;
          // the frog jumps up and lands on its pad again; the pad sways and the water splashes
          await tween(560, k => {
            const up = Math.sin(k * Math.PI), squash = k < 0.12 ? 1 - k * 1.5 : k > 0.88 ? 1 - (1 - k) * 1.5 : 1;
            frog.style.transform = 'translateY(' + (-up * 55).toFixed(1) + 'px) scale(' + (2 - squash).toFixed(3) + ',' + squash.toFixed(3) + ')';
          }, alive);
          frog.style.transform = '';
          if (!live.on) return;
          playCue('splash', { gain: 0.35 });
          const r = pad.getBoundingClientRect(), s = koroEl.getBoundingClientRect();
          ingilizceOyunlari.parca.pieces(koroEl, r.left - s.left + r.width / 2, r.top - s.top + r.height * 0.55, { colours: ['#ffffff', '#d0ebff', '#a5d8ff'], count: 10, spread: 45, size: 8, fall: 8 });
          await tween(420, k => { pad.style.transform = 'rotate(' + (Math.sin(k * Math.PI * 3) * (1 - k) * 6).toFixed(2) + 'deg) scaleY(' + (1 - Math.sin(k * Math.PI) * 0.06).toFixed(3) + ')'; }, alive);
          pad.style.transform = '';
          hopping = false;
        };
        koroEl.append(b);
      });
      go.onclick = () => { playCue('tap'); nehir(); };
    }

    /* ---------- 🫧 the final: Kabarcık Yakalama ---------- */
    // where the bubbles float (in % of the pond): around the frog, never on it
    const YERLER = [[24, 33], [76, 33], [13, 52], [87, 52], [27, 72], [73, 72]];
    // the frog's mouth in its picture (fractions of the picture), where the tongue starts
    const AGIZ = { x: 0.6, y: 0.32 };
    function yakala() {
      const sira = shuffled(HEPSI);
      let k = 0, can = 2, current = null, busy = false, bubbles = [];
      c.stage.innerHTML = '<div class="sy"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik + ' · Kabarcık Yakalama') + '</h2>' +
        '<p class="ab-not">🫧 Duyduğun sayının kabarcığını yakala! <b class="ab-sayi"></b> <span class="sy-can" aria-label="Haklar"></span></p></div>' +
        '<div class="sy-gol2" style="background-image:url(' + RESIM('gol') + ')">' +
        '<div class="sy-kk"><div class="sy-kk-govde"><img class="kapali" src="' + RESIM('kurbaga-kapali') + '" alt="Kurbağa" draggable="false">' +
        '<img class="acik" src="' + RESIM('kurbaga-acik') + '" alt="" draggable="false">' +
        // the tongue lives in the frog's own box (its coordinates are the frog's): it always starts at the mouth, whatever the
        // screen does; a soft curve with a round tip, drawn over the frog and reaching out of the box to the bubble
        '<svg class="sy-dil" aria-hidden="true"><path class="sy-dil-kenar"/><circle class="sy-dil-kenar-uc" r="0"/>' +
        '<path class="sy-dil-ic"/><circle class="sy-dil-uc" r="0"/><path class="sy-dil-cizgi"/></svg></div></div>' +
        '<button type="button" class="ab-dinle sy-dinle" aria-label="Sayıyı yeniden dinle">🔊</button></div></div>';
      const root = c.stage.querySelector('.sy'), pond = root.querySelector('.sy-gol2'), frog = root.querySelector('.sy-kk'), body = root.querySelector('.sy-kk-govde');
      const count = root.querySelector('.ab-sayi'), hearts = root.querySelector('.sy-can'), svg = root.querySelector('.sy-dil');
      const [edge, inner, line] = svg.querySelectorAll('path'), [edgeTip, tip] = svg.querySelectorAll('circle');
      root.querySelector('.sy-dinle').onclick = () => { if (current) { playCue('tap', { gain: 0.4 }); say(current); } };
      const showHearts = () => { hearts.innerHTML = '<i class="' + (can > 0 ? '' : 'bos') + '">❤️</i><i class="' + (can > 1 ? '' : 'bos') + '">❤️</i>'; };
      const rel = node => { const r = node.getBoundingClientRect(), p = pond.getBoundingClientRect(); return { x: r.left - p.left + r.width / 2, y: r.top - p.top + r.height / 2, r: r.width / 2 }; };
      let facing = 1;
      const face = dir => { facing = dir; frog.style.setProperty('--yon', dir); };
      const open = on => frog.classList.toggle('agiz', on);
      // the bubbles bob gently on the water
      let stopBob = ingilizceOyunlari.parca.frames((dt, t) => {
        for (const b of bubbles) if (b.on) b.node.style.transform = 'translate(-50%, -50%) translate(' + (Math.sin(t * b.f + b.p) * 6).toFixed(1) + 'px,' + (Math.cos(t * b.f * 0.8 + b.p) * 8).toFixed(1) + 'px)';
      }, () => live.on && pond.isConnected);
      // the tongue from the mouth (a fixed point of the frog's box, mirrored when it faces left) to k of the way to the bubble's
      // centre, measured from the frog's box at this very moment; bent sideways by bend px (a soft, springy tongue)
      const tongue = (bubble, k, bend = 0) => {
        const W = body.offsetWidth, H = body.offsetHeight;
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
        const fr = body.getBoundingClientRect(), br = bubble.getBoundingClientRect();
        const to = { x: (br.left + br.width / 2 - fr.left) * W / (fr.width || 1), y: (br.top + br.height / 2 - fr.top) * H / (fr.height || 1) };
        const m = { x: W * (facing > 0 ? AGIZ.x : 1 - AGIZ.x), y: H * AGIZ.y };
        const x = m.x + (to.x - m.x) * k, y = m.y + (to.y - m.y) * k;
        const len = Math.hypot(x - m.x, y - m.y) || 1, nx = -(y - m.y) / len, ny = (x - m.x) / len;
        const cx = (m.x + x) / 2 + nx * bend, cy = (m.y + y) / 2 + ny * bend;
        const f = v => v.toFixed(1);
        const d = k <= 0.01 ? '' : 'M' + f(m.x) + ' ' + f(m.y) + 'Q' + f(cx) + ' ' + f(cy) + ' ' + f(x) + ' ' + f(y);
        edge.setAttribute('d', d); inner.setAttribute('d', d);
        // a thin darker line down the middle of the tongue
        line.setAttribute('d', k <= 0.01 ? '' : 'M' + f(m.x + (cx - m.x) * 0.5) + ' ' + f(m.y + (cy - m.y) * 0.5) + 'Q' + f(cx) + ' ' + f(cy) + ' ' + f(cx + (x - cx) * 0.75) + ' ' + f(cy + (y - cy) * 0.75));
        for (const [c, r] of [[edgeTip, 7], [tip, 4.8]]) { c.setAttribute('cx', f(x)); c.setAttribute('cy', f(y)); c.setAttribute('r', k <= 0.01 ? 0 : r); }
      };
      const easeOutBack = q => 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2);
      // four or five water drops fly out of the popped bubble, each pointing where it flies, then fall and fade
      const damlalar = (x, y) => {
        const n = 4 + Math.floor(Math.random() * 2), start = Math.random() * Math.PI * 2;
        for (let i = 0; i < n; i++) {
          const d = document.createElement('i');
          d.className = 'sy-damla';
          d.style.left = x + 'px'; d.style.top = y + 'px';
          const size = 15 + Math.random() * 4;
          d.style.width = d.style.height = size + 'px';
          pond.append(d);
          const a = start + (i / n) * Math.PI * 2 + (Math.random() - 0.5) * 0.5, dist = 52 + Math.random() * 22;
          const dx = Math.cos(a) * dist, dy = Math.sin(a) * dist, deg = a * 180 / Math.PI + 135;
          const at = (k, drop, sc) => 'translate(-50%, -50%) translate(' + (dx * k).toFixed(1) + 'px,' + (dy * k + drop).toFixed(1) + 'px) rotate(' + deg.toFixed(0) + 'deg) scale(' + sc + ')';
          d.animate([
            { transform: at(0, 0, 0.4), opacity: 1 },
            { transform: at(0.75, 0, 1), opacity: 1, offset: 0.45 },
            { transform: at(1, 26, 0.8), opacity: 0 }
          ], { duration: 850, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'forwards' }).finished.then(() => d.remove(), () => d.remove());
        }
      };
      const pop = (b, big = true) => {
        b.on = false; b.node.disabled = true;
        const at = rel(b.node);
        playCue('pop');
        damlalar(at.x, at.y);
        b.node.animate([{ transform: 'translate(-50%, -50%) scale(1)', opacity: 1 }, { transform: 'translate(-50%, -50%) scale(1.4)', opacity: 0 }], { duration: 220, fill: 'forwards' });
      };
      function ask() {
        if (!live.on) return;
        for (const b of bubbles) b.node.remove();
        current = sira[k]; can = 2; busy = false; showHearts();
        count.textContent = (k + 1) + ' / ' + sira.length;
        const set = shuffled([current, ...shuffled(HEPSI.filter(x => x !== current)).slice(0, 5)]);
        const yerler = shuffled(YERLER);
        bubbles = set.map((n, i) => {
          const node = document.createElement('button');
          node.type = 'button';
          node.className = 'sy-kab';
          node.style.setProperty('--c', colour(n));
          node.style.left = yerler[i][0] + '%'; node.style.top = yerler[i][1] + '%';
          node.setAttribute('aria-label', String(n));
          node.innerHTML = '<b lang="en">' + n + '</b>';
          pond.append(node);
          const b = { n, node, on: true, f: 0.9 + Math.random() * 0.7, p: Math.random() * 6 };
          node.onclick = () => choose(b);
          node.animate([{ transform: 'translate(-50%, -50%) scale(.2)', opacity: 0 }, { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1.4)', delay: i * 50, fill: 'backwards' });
          return b;
        });
        setTimeout(() => { if (live.on && sira[k] === current) say(current); }, 450);
      }
      async function choose(b) {
        if (busy || !b.on || !live.on) return;
        if (b.n !== current) {
          if (can === 2) c.sonuc?.(current, false);
          can--; showHearts();
          playCue('oops', { gain: 0.6 });
          b.node.classList.remove('yanlis'); void b.node.offsetWidth; b.node.classList.add('yanlis');
          if (can <= 0) return kaybet();
          say(current);
          return;
        }
        busy = true;
        if (can === 2) c.sonuc?.(current, true);
        // the frog turns to the bubble, opens its mouth, the tongue shoots out and back
        const to = b.node, fr = body.getBoundingClientRect(), br = to.getBoundingClientRect();
        face(br.left + br.width / 2 < fr.left + fr.width / 2 ? -1 : 1);
        open(true);
        // out: springy, bending to one side and straightening as it reaches the bubble; back: bending the other way
        const side = Math.random() < 0.5 ? -1 : 1;
        await tween(260, q => tongue(to, Math.min(1.06, easeOutBack(q)), side * 24 * Math.sin(q * Math.PI) * (1 - q * 0.4)), alive);
        tongue(to, 1, 0);
        if (!live.on) return;
        pop(b);
        for (const o of bubbles) if (o !== b && o.on) { o.on = false; o.node.disabled = true; o.node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }); }
        soz(b.n);
        await wait(150);
        await tween(280, q => tongue(to, 1 - q * q, -side * 16 * Math.sin(q * Math.PI)), alive);
        tongue(to, 0);
        open(false);
        playCue('correct', { gain: 0.5 });
        await say(current);
        await wait(300);
        if (!live.on) return;
        k++;
        if (k < sira.length) ask(); else kazan();
      }
      // the second wrong bubble for a number: the frog jumps into the water
      async function kaybet() {
        busy = true;
        current = null;
        for (const o of bubbles) o.node.disabled = true;
        await wait(350);
        open(true);
        const from = body.getBoundingClientRect(), p = pond.getBoundingClientRect();
        const cx = from.left - p.left + from.width / 2, by = from.top - p.top + from.height * 0.8;
        await tween(650, q => {
          const y = -Math.sin(q * Math.PI) * 70 + q * q * 60;
          frog.style.transform = 'translate(' + (q * 40 * facing).toFixed(1) + 'px,' + y.toFixed(1) + 'px) scale(' + (1 - q * 0.35).toFixed(3) + ') rotate(' + (q * 25 * facing).toFixed(1) + 'deg)';
          frog.style.opacity = q > 0.75 ? String((1 - q) * 4) : '1';
        }, alive);
        if (!live.on) return;
        playCue('splash', { gain: 0.8 });
        ingilizceOyunlari.parca.pieces(pond, cx + 40 * facing, by + 40, { colours: ['#ffffff', '#d0ebff', '#74c0fc'], count: 18, spread: 80, size: 11, fall: 20 });
        for (let i = 0; i < 3; i++) {
          const ring = document.createElement('i');
          ring.className = 'sy-halka';
          ring.style.left = cx + 40 * facing + 'px'; ring.style.top = by + 40 + 'px';
          pond.append(ring);
          ring.animate([{ transform: 'scale(.2)', opacity: 0.9 }, { transform: 'scale(2.6)', opacity: 0 }], { duration: 1400, delay: i * 280, fill: 'both' }).finished.then(() => ring.remove(), () => ring.remove());
        }
        for (const o of bubbles) if (o.on) { o.on = false; o.node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' }); }
        await wait(900);
        if (!live.on) return;
        playCue('retry', { gain: 0.6 });
        kart('<span class="sy-kart-simge">🐸💦</span><strong>Kurbağa suya düştü!</strong><small>Tekrar dene, bu sefer yakalarsın.</small>',
          [['↻ Tekrar dene', 'primary', () => yakala()], ['Etaplara dön', 'ikincil', () => c.vazgec?.()]]);
      }
      // the 20th number: the frog hops for joy and the bubbles burst like fireworks
      async function kazan() {
        busy = true;
        current = null;
        playCue('victory', { gain: 0.7 });
        open(true);
        const firework = () => {
          const x = pond.clientWidth * (0.15 + Math.random() * 0.7), y = pond.clientHeight * (0.12 + Math.random() * 0.35);
          ingilizceOyunlari.parca.pieces(pond, x, y, { colours: A().COLOURS, symbols: Math.random() < 0.5 ? ['★', '✦'] : null, count: 18, spread: 95, size: 10, fall: 25 });
          playCue('pop', { gain: 0.4 });
        };
        for (let i = 0; i < 2 && live.on; i++) {
          firework();
          await tween(420, q => { frog.style.transform = 'translateY(' + (-Math.sin(q * Math.PI) * 60).toFixed(1) + 'px)'; }, alive);
          firework();
        }
        frog.style.transform = '';
        for (let i = 0; i < 4 && live.on; i++) { firework(); await wait(220); }
        if (!live.on) return;
        kart('<span class="sy-kart-simge">🏆</span><strong>Harika!</strong><small>20 / 20 · Bütün sayıları yakaladın!</small>', []);
        await wait(2600);
        if (live.on) { stopBob(); c.bitti(); }
      }
      // the number's English word over the frog's head, in the bubble's colour: it pops up softly, floats up and fades
      function soz(n) {
        const r = body.getBoundingClientRect(), p = pond.getBoundingClientRect();
        const w = document.createElement('b');
        w.className = 'sy-soz';
        w.lang = 'en';
        w.textContent = AD[n];
        w.style.setProperty('--c', colour(n));
        w.style.left = (r.left - p.left + r.width / 2) + 'px';
        w.style.top = (r.top - p.top + r.height * 0.02) + 'px';
        pond.append(w);
        w.animate([
          { transform: 'translate(-50%, -50%) scale(.3)', opacity: 0 },
          { transform: 'translate(-50%, -50%) scale(1.12)', opacity: 1, offset: 0.18 },
          { transform: 'translate(-50%, -50%) scale(1)', opacity: 1, offset: 0.3 },
          { transform: 'translate(-50%, calc(-50% - 22px)) scale(1)', opacity: 1, offset: 0.7 },
          { transform: 'translate(-50%, calc(-50% - 44px)) scale(1)', opacity: 0 }
        ], { duration: 1900, easing: 'ease-out', fill: 'forwards' }).finished.then(() => w.remove(), () => w.remove());
      }
      function kart(html, buttons) {
        const card = document.createElement('div');
        card.className = 'sy-kart';
        card.setAttribute('role', 'status');
        card.innerHTML = '<div class="sy-kart-ic">' + html + '<div class="sy-kart-dugmeler"></div></div>';
        const row = card.querySelector('.sy-kart-dugmeler');
        for (const [label, cls, act] of buttons) {
          const b = document.createElement('button');
          b.type = 'button'; b.className = cls; b.textContent = label;
          b.onclick = () => { playCue('tap'); stopBob(); act(); };
          row.append(b);
        }
        pond.append(card);
        card.animate([{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 320, easing: 'cubic-bezier(.3,.7,.4,1.3)' });
        card.querySelector('button')?.focus();
      }
      face(1);
      requestAnimationFrame(ask);
    }

    if (c.final) yakala(); else koro();
    return stop;
  }

  return { oyna, AD };
})();
