// Alfabe (English for Kids, Ada 1, station alfabe): an etap of letters (harfler: 'ABCDE' in kelimeler.js) is played in two steps.
//   🎹 Sesli Piyano: a coloured piano key for every letter. A key plays a note, says the letter's English name and sends the
//      letter up as a balloon shaped like the letter (a foil letter balloon). Once every key has been played, ▶ opens step 2.
//   🪃 Sapan: a letter is said; the etap's letters float in the sky as the same letter balloons. The child pops the said one
//      with the slingshot (ingilizceOyunlari.parca.sapan) or by tapping it. Every letter is asked twice, in a new order. A wrong
//      balloon shakes, the right one glows green and pops itself while the letter is said again; that letter is asked again later.
//   The final (final: true, the 6th etap): no piano, only a slingshot round of all 26 letters once each, six balloons a shot
//   (the said one and five others).
// englishAlfabe.oyna(c): c = { stage, harfler, final, baslik, sonuc(harf, right), bitti() }. Returns a stop function.
// englishAlfabe.piyano(c) is the piano step on its own (Sayılar plays its numbers on it too).
// The letters are said by the device's English voice (ingilizceSes.say falls back to it); a letter's name is sent as a word
// (ay, bee, see …), which every voice reads right, where a lone "A" is often read as the article.
const englishAlfabe = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const HARFLER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const AD = { A: 'ay', B: 'bee', C: 'see', D: 'dee', E: 'ee', F: 'ef', G: 'gee', H: 'aitch', I: 'eye', J: 'jay', K: 'kay', L: 'el', M: 'em',
    N: 'en', O: 'oh', P: 'pee', Q: 'cue', R: 'ar', S: 'ess', T: 'tee', U: 'you', V: 'vee', W: 'double you', X: 'ex', Y: 'why', Z: 'zed' };
  // no green and no red on the balloons: those mean right and wrong
  const COLOURS = ['#4dabf7', '#ffa94d', '#9775fa', '#f783ac', '#ffd43b', '#3bc9db', '#ff8787', '#748ffc'];
  const colour = h => COLOURS[HARFLER.indexOf(h) % COLOURS.length];
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; };
  const soyle = text => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(text) : Promise.resolve(false));
  const say = h => soyle(AD[h] || h);
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const parca = () => ingilizceOyunlari.parca;

  // a piano note (C major, one a key) made on the spot: two tones that fade like a struck string
  const NOTALAR = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25];
  function nota(n) {
    const ctx = typeof playCue === 'function' && playCue.isOn?.() ? playCue.context?.() : null;
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const t = ctx.currentTime, f = NOTALAR[n % NOTALAR.length];
      const out = ctx.createGain();
      out.gain.setValueAtTime(0.0001, t);
      out.gain.exponentialRampToValueAtTime(0.32, t + 0.01);
      out.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
      out.connect(ctx.destination);
      for (const [type, mul, g] of [['triangle', 1, 1], ['sine', 2, 0.35]]) {
        const o = ctx.createOscillator(), gain = ctx.createGain();
        o.type = type; o.frequency.value = f * mul; gain.gain.value = g;
        o.connect(gain).connect(out);
        o.start(t); o.stop(t + 1.2);
      }
    } catch {}
  }

  // a letter balloon: the letter is the balloon, with a white shine inside its shape (.ab-govde::after, the same letter drawn
  // again with only the shine), a round knot, a little bow and a wavy pastel string
  const balonHtml = (h, alt) => '<span class="ab-govde" data-h="' + esc(h) + '" aria-hidden="true">' + esc(h) + '</span>' +
    (alt ? '<small class="ab-yazi" lang="en">' + esc(alt) + '</small>' : '') + '<i class="ab-dugum"></i>' +
    '<svg class="ab-fiyonk" viewBox="0 0 22 12" aria-hidden="true"><path d="M11 6C6 0 1 1 2 6C1 11 6 12 11 6ZM11 6C16 0 21 1 20 6C21 11 16 12 11 6Z"/><circle cx="11" cy="6" r="2.2"/></svg>' +
    '<svg class="ab-ip" viewBox="0 0 24 70" aria-hidden="true"><path d="' + ipYolu(0) + '"/></svg>';
  // the string: a soft S that swings with the balloon
  function ipYolu(sway) {
    const f = n => n.toFixed(1);
    return 'M12 0C' + f(18 - sway * 6) + ' 20 ' + f(6 - sway * 6) + ' 46 ' + f(12 + sway * 5) + ' 70';
  }
  // a little face on the sun and the clouds of the Alfabe skies
  const YUZ = '<b class="ab-yuz" aria-hidden="true"></b>';
  // two clouds drifting across a sky (both steps have them)
  function bulutlar(sky, tops) {
    return tops.map((top, i) => {
      const node = el('i', 'og-cloud ab-bulut', YUZ);
      node.style.top = top * 100 + '%';
      node.style.scale = String(0.7 + i * 0.3);
      sky.append(node);
      return { node, x: Math.random() * 260 - 60, v: 6 + i * 5 };
    });
  }
  function kaydir(clouds, sky, dt) {
    for (const cl of clouds) {
      cl.x += cl.v * dt;
      if (cl.x > sky.clientWidth + 20) cl.x = -140;
      cl.node.style.transform = 'translateX(' + cl.x.toFixed(1) + 'px)';
    }
  }

  /* ---------- 🎹 the piano (Alfabe and Sayılar) ----------
     piyano(c): c = { stage, baslik, not, dugme, ogeler: [{ yazi, alt?, ses, renk }], ileri() }: a coloured key for every item; a
     key plays a note, says its ses and sends its yazi up as a balloon (alt written small under it: "fourteen"). Once every key
     has been played the button (dugme) opens; it calls ileri(). Returns a stop function. */
  function piyano(c) {
    let on = true;
    c.stage.innerHTML = '<div class="ab"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2>' +
      '<p class="ab-not">' + esc(c.not) + '</p></div>' +
      '<div class="ab-gok"><i class="og-sun">' + YUZ + '</i></div><div class="ab-piyano" role="group" aria-label="Piyano"></div>' +
      '<div class="ab-alt"><button type="button" class="primary ab-ileri" disabled>' + esc(c.dugme) + '</button></div></div>';
    const root = c.stage.querySelector('.ab'), sky = root.querySelector('.ab-gok'), keys = root.querySelector('.ab-piyano');
    const go = root.querySelector('.ab-ileri');
    const played = new Set(), rising = [], clouds = bulutlar(sky, [0.1, 0.38]);
    const stopFrames = parca().frames(dt => {
      kaydir(clouds, sky, dt);
      for (const b of [...rising]) {
        b.y -= b.v * dt; b.t += dt;
        const sway = Math.sin(b.t * 2.4 + b.p);
        b.node.style.transform = 'translate(' + (b.x + sway * 6).toFixed(1) + 'px,' + b.y.toFixed(1) + 'px) rotate(' + (sway * 5).toFixed(1) + 'deg)';
        b.path.setAttribute('d', ipYolu(sway));
        if (b.y < -b.h - 10) { b.node.remove(); rising.splice(rising.indexOf(b), 1); }
      }
    }, () => on && sky.isConnected);
    const stop = () => { on = false; stopFrames(); };
    c.ogeler.forEach((o, n) => {
      const key = el('button', 'ab-tus' + (String(o.yazi).length > 1 ? ' uzun' : ''), '<span lang="en">' + esc(o.yazi) + '</span>');
      key.type = 'button';
      key.style.setProperty('--c', o.renk);
      key.setAttribute('aria-label', o.yazi + ': dinlemek için dokun');
      key.onclick = () => {
        nota(n);
        setTimeout(() => { if (on) soyle(o.ses); }, 120);
        key.classList.remove('bas'); void key.offsetWidth; key.classList.add('bas');
        played.add(n);
        key.classList.add('calindi');
        // the item goes up from its key as a balloon
        const node = el('span', 'ab-balon ucan', balonHtml(o.yazi, o.alt));
        node.style.setProperty('--c', o.renk);
        sky.append(node);
        const k = key.getBoundingClientRect(), s = sky.getBoundingClientRect();
        const x = k.left - s.left + k.width / 2 - node.offsetWidth / 2;
        const bh = node.offsetHeight;
        rising.push({ node, path: node.querySelector('.ab-ip path'), x, y: s.height - bh * 0.4, h: bh, v: Math.max(90, s.height * 0.42), t: 0, p: Math.random() * 6 });
        if (played.size === c.ogeler.length && go.disabled) { go.disabled = false; playCue('star', { gain: 0.5 }); go.classList.add('hazir'); }
      };
      keys.append(key);
    });
    go.onclick = () => { playCue('tap'); stop(); c.ileri(); };
    return stop;
  }

  function oyna(c) {
    const live = { on: true };
    const harfler = c.harfler.split('');
    let stopFrames = null;
    const stop = () => { live.on = false; stopFrames?.(); sus(); };
    const wait = ms => new Promise(r => setTimeout(r, ms));

    /* ---------- 🪃 step 2: the slingshot ---------- */
    function sira(final) {
      if (final) return shuffled(HARFLER.split(''));
      // every letter twice, never the same letter twice in a row
      for (let tries = 0; tries < 50; tries++) {
        const list = shuffled([...harfler, ...harfler]);
        if (list.every((h, i) => i === 0 || h !== list[i - 1])) return list;
      }
      return shuffled([...harfler, ...harfler]);
    }
    async function sapanTuru(final) {
      const queue = sira(final);
      const total = queue.length;
      let doneCount = 0;
      c.stage.innerHTML = '<div class="ab ab-tur"><div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik + ' · Harf Avı') + '</h2>' +
        '<p class="ab-not">' + (final ? '🏁 Final: bütün alfabe! ' : '🎯 ') + 'Duyduğun harfin balonunu patlat! <b class="ab-sayi"></b></p></div>' +
        '<div class="og-sky ab-sky"><i class="og-sun">' + YUZ + '</i><i class="og-hill back"></i><i class="og-hill"></i>' +
        '<button type="button" class="ab-dinle" aria-label="Harfi yeniden dinle">🔊</button></div></div>';
      const root = c.stage.querySelector('.ab'), sky = root.querySelector('.ab-sky'), count = root.querySelector('.ab-sayi');
      const listen = root.querySelector('.ab-dinle');
      const clouds = bulutlar(sky, [0.08, 0.3]);
      let balloons = [], sling = null, over = true, current = null;
      stopFrames = parca().frames((dt, t) => {
        const w = sky.clientWidth, h = sky.clientHeight, pace = sling?.aiming() ? 0.3 : 1;
        for (const b of balloons) {
          if (b.state === 'gone' || b.state === 'popped') continue;
          if (b.state === 'away') {
            b.y -= h * (b.yavas ? 0.55 : 1.2) * dt;
            if (b.y < -b.bh - 10) { b.state = 'gone'; b.node.remove(); continue; }
          } else if (b.state === 'down') {
            // a wrong one loses its air and sinks (ingilizceOyunlari.parca.yanlisBalon)
            b.y += h * 0.22 * dt;
            if (b.y > h + 10) { b.state = 'gone'; b.node.remove(); continue; }
          } else {
            const top = 4, bottom = Math.max(top, h - b.bh - 190);
            b.lift += b.spin * dt * pace;
            b.y = top + (bottom - top) * (0.5 + 0.5 * Math.sin(b.lift));
          }
          const sway = Math.sin(t * b.f + b.phase);
          const bx = Math.max(6, Math.min(w - b.bw - 6, b.x0 + sway * 4));
          b.node.style.transform = 'translate(' + bx.toFixed(1) + 'px,' + b.y.toFixed(1) + 'px) rotate(' + (sway * 4).toFixed(1) + 'deg)';
          b.path.setAttribute('d', ipYolu(sway));
        }
        kaydir(clouds, sky, dt);
        sling?.step(dt);
      }, () => live.on && sky.isConnected);
      listen.onclick = () => { if (current) { playCue('tap', { gain: 0.4 }); say(current); } };

      const pop = (b, big) => {
        b.state = 'popped';
        b.node.disabled = true;
        const r = b.body.getBoundingClientRect(), s = sky.getBoundingClientRect();
        const at = { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 };
        playCue('pop');
        parca().pieces(sky, at.x, at.y, { colours: [b.colour, b.colour, '#ffffff'], count: big ? 16 : 10, spread: big ? 90 : 60, size: 13 });
        const word = el('b', 'og-popword', 'POP!');
        word.style.left = at.x + 'px'; word.style.top = at.y + 'px';
        sky.append(word);
        word.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.2)', opacity: 1, offset: 0.3 },
          { transform: 'translate(-50%,-90%) scale(1)', opacity: 0 }], { duration: 800, easing: 'ease-out' }).finished.then(() => word.remove(), () => word.remove());
        b.body.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.35)', opacity: 0 }], { duration: 160, fill: 'forwards' });
        b.node.querySelector('.ab-dugum').style.visibility = 'hidden';
        b.node.querySelector('.ab-ip').animate([{ transform: 'translateY(0) rotate(0)', opacity: 1 }, { transform: 'translateY(160px) rotate(40deg)', opacity: 0 }],
          { duration: 900, easing: 'ease-in', fill: 'forwards' });
      };

      const shot = h => new Promise(resolve => {
        current = h;
        for (const b of balloons) b.node.remove();
        // the balloons of this shot: the etap's letters, or in the final the said one and five others
        const set = final ? shuffled([h, ...shuffled(HARFLER.split('').filter(x => x !== h)).slice(0, 5)]) : shuffled(harfler);
        const W = sky.clientWidth, lane = W / set.length;
        const starts = shuffled(set.map((_, i) => (i + 0.5) / set.length));
        balloons = set.map((letter, i) => {
          const node = el('button', 'ab-balon', balonHtml(letter));
          node.type = 'button';
          node.setAttribute('aria-label', 'Balon ' + letter);
          node.style.setProperty('--c', colour(letter));
          if (set.length > 5) node.classList.add('kucuk');
          sky.append(node);
          const bw = node.offsetWidth, bh = node.offsetHeight;
          return { letter, node, colour: colour(letter), bw, bh, path: node.querySelector('.ab-ip path'), body: node.querySelector('.ab-govde'),
            x0: lane * (i + 0.5) - bw / 2, y: 4, lift: Math.asin(starts[i] * 2 - 1), spin: (Math.PI * 2) / (8 + Math.random() * 4) * (i % 2 ? 1 : -1),
            f: 1.1 + Math.random() * 0.6, phase: Math.random() * 6, state: 'fly' };
        });
        over = false;
        const choose = async b => {
          if (over || b.state !== 'fly' || !live.on) return;
          over = true;
          const right = balloons.find(x => x.letter === h);
          if (b === right) {
            pop(b, true);
            c.sonuc?.(h, true);
            for (const o of balloons) if (o.state === 'fly') { o.state = 'away'; o.node.disabled = true; }
            playCue('correct', { gain: 0.6 });
            await say(h);
            await wait(500);
            resolve(true);
          } else {
            // wrong: that balloon does not pop (a red ✗, it loses its air and sinks); the right one glows green, hops twice
            // while its letter is said, and floats away with the others, with no pop and no cheer
            c.sonuc?.(h, false);
            playCue('oops', { gain: 0.6 });
            parca().yanlisBalon(sky, b);
            await wait(450);
            if (!live.on) return;
            right.node.classList.add('dogru');
            right.body.animate([{ transform: 'none' }, { transform: 'translateY(-16px) scale(1.06)', offset: 0.25 }, { transform: 'none', offset: 0.5 },
              { transform: 'translateY(-16px) scale(1.06)', offset: 0.75 }, { transform: 'none' }], { duration: 800, easing: 'ease-in-out' });
            await say(h);
            await wait(500);
            if (!live.on) return;
            for (const o of balloons) if (o.state === 'fly') { o.state = 'away'; o.yavas = o === right; o.node.disabled = true; }
            await wait(1100);
            resolve(false);
          }
        };
        for (const b of balloons) b.node.onclick = () => choose(b);
        // one slingshot for the whole round: a new letter only gives it the new balloons (built again every shot, a weak
        // phone lost the ball after the first shot)
        const ayar = { hedefler: balloons, vur: choose, bitti: () => over, dogru: b => b.letter === h };
        if (sling) sling.yeni(ayar); else sling = parca().sapan(sky, ayar);
        setTimeout(() => { if (live.on && current === h) say(h); }, 350);
      });

      while (queue.length && live.on) {
        count.textContent = doneCount + ' / ' + total;
        const h = queue.shift();
        const right = await shot(h);
        if (!live.on) return;
        if (right) doneCount++;
        // a letter missed comes back a little later (never at once)
        else queue.splice(Math.min(queue.length, 2 + Math.floor(Math.random() * 2)), 0, h);
      }
      if (!live.on) return;
      count.textContent = total + ' / ' + total;
      stopFrames?.();
      c.bitti();
    }

    if (c.final) sapanTuru(true);
    else stopFrames = piyano({ stage: c.stage, baslik: c.baslik + ' · Harf Piyanosu', not: '🎹 Tuşlara bas, harfleri dinle!', dugme: '▶ Balonları patlat',
      ogeler: harfler.map(h => ({ yazi: h, ses: AD[h], renk: colour(h) })), ileri: () => sapanTuru(false) });
    return stop;
  }

  // the pieces Sayılar (app/english/sayilar.js) builds on
  return { oyna, AD, piyano, nota, soyle, YUZ, bulutlar, kaydir, COLOURS };
})();
