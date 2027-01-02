// Konuşan Balonlar (Balon sorusu, English for Kids): a picture with an empty speech bubble and three English cards under it; the child drags the
// card that the person would say into the bubble. englishBalon.oyna(c) plays a row of such questions:
//   c = { stage, sorular: [q], baslik (the title under the top bar; maskot is no longer shown), sonuc(q, ilkDenemede), bitti() }
//   q = { s: Turkish question, a: [right, wrong, wrong], b: explanation, k: [English, Türkçe],
//         balon: { resim (assets/images/english/soru/<resim>.webp), x, y, w, h (the bubble, in % of the picture) },
//         soran, soru: (optional) someone speaks to the child in the picture (soran's avatar, assets/images/english/hikaye/avatar-<soran>.webp,
//         and what it says, English), said once when the question comes and again on a tap, sound waves round the avatar while it speaks;
//         avatar: (optional) the one who answers, when s does not tell which one ("Dede ne der?" is the father's side; dede-anne the mother's);
//         ters: true, the empty bubble is the one who speaks first (the child picks the question, soru is the answer after it) }
// Under the picture (never on it) a dialogue as in the stories (Hikâyeyi Tamamla), one row per speaker with its round avatar: the
// anlatıcı (🐬) with the scene's Turkish story when s has one (said in the device's Turkish voice on a tap, or when the question
// comes if nobody else speaks), the soran's row, and the row of the one who answers (from s: "Efe ne der?", "Annesi ne der?"):
// its avatar and the three cards in a cream bubble. Each row has the speaker's avatar with its name under it and a bubble, as in the stories. Once it is answered the cards turn into that speaker's words.
// Tapping a card says its English (the recorded voice when there is one, else the device's en-US voice, slowly). A card dropped
// on or near the bubble snaps into it: the right one stays there (the others fade, stars, the word said again, Sonraki Soru ▶);
// a wrong one shakes and slides back. Pointer Events, so mouse, touch and pen work alike. A question counts as right only when
// the first card dropped was the right one (sonuc); the child tries until it is right. A tapped card is also chosen: the Cevapla
// button under the cards (a short soft cream capsule until then) turns pastel green, and pressing it flies the card into the bubble.
// The top bar: the counter capsule in the middle, the dialog's × on the right; the bubble is plain white with a dark-brown line
// (no colours, no breathing: the owner, 18.12.2026).
// The rows, the cards and the buttons follow diyalog.css, the standard shared with Hikâyeyi Tamamla.
const englishBalon = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const RESIM = name => 'assets/images/english/soru/' + name + '.webp?v=9';
  const shuffled = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const calm = { matches: false };
  // a finger drags the card's middle this far above itself, so the card never hides the small bubble under the finger
  const LIFT = 42;
  // the answer's font (Baloo 2, 700) is used nowhere before the bubble: asked for early, and the answer measured again once it is here
  const yaziHazir = document.fonts?.load ? document.fonts.load('700 20px "Baloo 2"', 'Good morning!').catch(() => {}) : Promise.resolve();

  /* ---------- the voice ---------- */
  function enUS() {
    const voices = window.speechSynthesis?.getVoices() || [];
    const us = voices.filter(v => /^en[-_]us/i.test(v.lang)), en = voices.filter(v => /^en[-_]/i.test(v.lang));
    const score = v => (/natural|neural|enhanced|premium|siri|google/i.test(v.name) ? 2 : 0);
    return [...us].sort((a, b) => score(b) - score(a))[0] || en[0] || null;
  }
  window.speechSynthesis?.getVoices();
  function say(text) {
    if (typeof ingilizceSes !== 'undefined' && ingilizceSes.kayitli(text)) return ingilizceSes.say(text);
    if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop();
    const speech = window.speechSynthesis;
    if (!speech) return Promise.resolve();
    speech.cancel();
    return new Promise(resolve => {
      const line = new SpeechSynthesisUtterance(text);
      line.lang = 'en-US';
      const voice = enUS();
      if (voice) line.voice = voice;
      line.rate = 0.75;
      line.onend = line.onerror = () => resolve();
      speech.speak(line);
      setTimeout(resolve, 4000);
    });
  }
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof turkceSes !== 'undefined') turkceSes.stop(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };

  // the question text in two parts: the scene ("Ela okuldan eve geldi. Annesi onu kapıda karşılıyor.") and the question
  // asked of the child, its last sentence ("Annesi ne der?"); a quotation inside it may hold a full stop ("Efe “Lütfen.” derken ne söyler?")
  function parcala(text) {
    const m = String(text).match(/^(.*[.!…])\s+((?:[^.!…“]|“[^”]*”)+\?)$/);
    return m ? { durum: m[1], soru: m[2] } : { durum: '', soru: String(text) };
  }
  // the one who answers: the first person named in the question asked of the child ("Efe ne der?" → efe, "Annesi ne der?" →
  // anne, "Ela, Efe’ye ne der?" → ela); a word's beginning counts (Annesi, Babasına, Öğretmeni). The avatars of the stories.
  // (Ada 3 on: Efe's family too, Emir, Nehir, Selin, dede, hala, teyze, dayı, amca, and Murat of the class, with their avatars)
  const KISILER = [['babaanne', 'babaanne'], ['büyükanne', 'babaanne'], ['öğretmen', 'ogretmen'], ['anne', 'anne'], ['baba', 'baba'],
    ['efe', 'efe'], ['ela', 'ela'], ['zeynep', 'zeynep'], ['emir', 'emir'], ['nehir', 'nehir'], ['selin', 'selin'], ['dede', 'dede'], ['hala', 'hala'],
    ['teyze', 'teyze'], ['dayı', 'dayi'], ['amca', 'amca'], ['murat', 'murat']];
  // Ela's and Zeynep's parents are people of their own ("Ela’nın annesi ne der?" → ela-annesi, "Ela’nın babası" → ela-babasi);
  // Efe's parents are anne and baba.
  const AILE = /(efe|ela|zeynep)[’'](?:n?[ıi]n)\s+(anne|baba)/;
  function cevaplayan(q) {
    if (q.avatar) return q.avatar;
    const aile = parcala(q.s).soru.toLocaleLowerCase('tr').match(AILE);
    if (aile) return aile[1] === 'efe' ? aile[2] : aile[1] + (aile[2] === 'anne' ? '-annesi' : '-babasi');
    for (const w of parcala(q.s).soru.toLocaleLowerCase('tr').split(/[^a-zçğıöşü]+/)) for (const [on, id] of KISILER) if (w.startsWith(on)) return id;
    return null;
  }
  const ADLAR = { efe: 'Efe', ela: 'Ela', zeynep: 'Zeynep', anne: 'Anne', baba: 'Baba', babaanne: 'Babaanne', ogretmen: 'Öğretmen', 'ogretmen-beden': 'Öğretmen', anlatici: 'Anlatıcı',
    'ela-annesi': 'Ela’nın annesi', 'ela-babasi': 'Ela’nın babası', 'zeynep-annesi': 'Zeynep’in annesi', 'zeynep-babasi': 'Zeynep’in babası',
    emir: 'Emir', nehir: 'Nehir', selin: 'Selin', dede: 'Dede', hala: 'Hala', dayi: 'Dayı', defne: 'Defne', teyze: 'Teyze', amca: 'Amca', murat: 'Murat',
    'dede-anne': 'Dede', anneanne: 'Anneanne', 'baba-asci': 'Baba' };   // the grandparents on the mother's side; Baba in his cook's clothes
  // the one who answers is not named in the question (the child): an empty round avatar, its picture to come (the owner, 18.12.2026)
  const avatarHtml = id => !id ? '<span class="eb-avatar bos"></span>' : '<span class="eb-avatar' + (id === 'anlatici' ? ' simge' : '') + '">' +
    (id === 'anlatici' ? '🐬' : '<img src="assets/images/english/hikaye/avatar-' + esc(id) + '.webp?v=1" alt="" draggable="false">') + '</span>';
  // the anlatıcı speaks Turkish (recorded tr-boy-1606 clip, falling back to the device's Turkish voice)
  function trSoyle(text) {
    if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop();
    if (typeof turkceSes !== 'undefined') return turkceSes.say(text, { rate: 0.95 });
    const synth = window.speechSynthesis;
    const voice = synth?.getVoices().find(v => /^tr/i.test(v.lang));
    if (!synth || !voice || typeof SpeechSynthesisUtterance === 'undefined') return Promise.resolve();
    synth.cancel();
    return new Promise(resolve => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'tr-TR'; u.voice = voice; u.rate = 0.95;
      u.onend = u.onerror = () => resolve();
      synth.speak(u);
      setTimeout(resolve, 9000);
    });
  }
  // every copy of a card left on the screen (a drag the browser cut short, a question left in the middle of an animation)
  function temizle() {
    for (const g of document.querySelectorAll('.eb-surukle')) { g.getAnimations().forEach(a => a.cancel()); g.remove(); }
  }

  /* The bubble's own shape, read from the picture: flood-filled from the middle of the measured box over the pixels of the
     bubble's own colour (the brightest near that middle: white, or a dimmer white in a night scene), in a room larger than
     the box (a measured box can sit inside the bubble, and a tail can hang far below it), then grown twice into the soft edge
     of the outline; a thought bubble's small round puffs join it. Returned as a mask picture with its place in % of the picture, so the pastel fill (.eb-dolgu) covers the
     inside of the bubble, tail and all, and never the outline or the picture round it; null when the picture cannot be read
     or the fill runs away (no closed bubble): the CSS ellipse stays then. Kept per picture. */
  const maskeler = new Map();
  function balonMaskesi(img, b) {
    const key = img.currentSrc || img.src;
    if (maskeler.has(key)) return maskeler.get(key);
    let out = null;
    try {
      const W = img.naturalWidth, H = img.naturalHeight;
      const bx = b.x / 100 * W, by = b.y / 100 * H, bw = b.w / 100 * W, bh = b.h / 100 * H;
      const x0 = Math.max(0, Math.floor(bx - bw)), y0 = Math.max(0, Math.floor(by - bh));
      const w = Math.min(W, Math.ceil(bx + bw * 2)) - x0, h = Math.min(H, Math.ceil(by + bh * 3)) - y0;
      if (w < 8 || h < 8) throw 0;
      const cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      const g = cv.getContext('2d', { willReadFrequently: true });
      g.drawImage(img, x0, y0, w, h, 0, 0, w, h);
      const px = g.getImageData(0, 0, w, h), d = px.data;
      const cx = Math.round(bx + bw / 2 - x0), cy = Math.round(by + bh / 2 - y0);
      // the bubble's colour: the median of the brightest third of the pixels round the middle of the box
      const r = Math.max(3, Math.round(Math.min(bw, bh) * 0.25)), patch = [];
      for (let y = Math.max(0, cy - r); y < Math.min(h, cy + r); y++) for (let x = Math.max(0, cx - r); x < Math.min(w, cx + r); x++) {
        const i = (y * w + x) * 4;
        patch.push([d[i] + d[i + 1] + d[i + 2], d[i], d[i + 1], d[i + 2]]);
      }
      patch.sort((p, q) => q[0] - p[0]);
      const top = patch.slice(0, Math.max(1, Math.round(patch.length * 0.3)));
      const med = k => top.map(p => p[k]).sort((p, q) => p - q)[top.length >> 1];
      const sr = med(1), sg = med(2), sb = med(3), dim = (sr + sg + sb) * 0.6;
      const same = i => Math.max(Math.abs(d[i] - sr), Math.abs(d[i + 1] - sg), Math.abs(d[i + 2] - sb)) < 32;
      const inside = new Uint8Array(w * h);
      let seed = -1, best = Infinity;
      for (let y = Math.max(0, cy - r); y < Math.min(h, cy + r); y++) for (let x = Math.max(0, cx - r); x < Math.min(w, cx + r); x++) {
        const dd = (x - cx) ** 2 + (y - cy) ** 2;
        if (dd < best && same((y * w + x) * 4)) { best = dd; seed = y * w + x; }
      }
      if (seed < 0) throw 0;
      const stack = [seed];
      inside[seed] = 1;
      let count = 1;
      while (stack.length) {
        const k = stack.pop(), x = k % w, y = (k - x) / w;
        for (const n of [x < w - 1 ? k + 1 : -1, x > 0 ? k - 1 : -1, y < h - 1 ? k + w : -1, y > 0 ? k - w : -1]) {
          if (n >= 0 && !inside[n] && same(n * 4)) { inside[n] = 1; count++; stack.push(n); }
        }
      }
      // a fill far larger than the box ran out of the bubble (an open outline, a wall of the same white): not used
      if (count > bw * bh * 3.2) throw 0;
      // the middle of the bubble's body, where the "?" and the answer go: the bubble's fill worn away from its edge until the
      // tail (thin) is gone, and the centre of what is left (the plain centre of the fill if nothing is left)
      let ox = 0, oy = 0, on = 0, rx = 0, ry = 0;
      {
        let l = w, t = h, rr = 0, bt = 0;
        for (let k = 0; k < w * h; k++) if (inside[k]) { const x = k % w, y = (k - x) / w; if (x < l) l = x; if (x > rr) rr = x; if (y < t) t = y; if (y > bt) bt = y; }
        let core = inside.slice();
        let next = new Uint8Array(w * h);
        const passes = Math.max(1, Math.min(28, Math.round(Math.min(rr - l + 1, bt - t + 1) * 0.15)));
        for (let p = 0; p < passes; p++) {
          next.fill(0);
          let left = 0;
          for (let y = t; y <= bt; y++) for (let x = l; x <= rr; x++) {
            const k = y * w + x;
            if (core[k] && x > 0 && x < w - 1 && core[k - 1] && core[k + 1] && core[k - w] && core[k + w]) { next[k] = 1; left++; }
          }
          if (!left) break;
          const tmp = core; core = next; next = tmp;
        }
        for (let k = 0; k < w * h; k++) if (core[k]) { ox += k % w; oy += (k - k % w) / w; on++; }
        ox /= on; oy /= on;
        // the body's room round that middle, half its width and height (the shorter way: a tail is not counted)
        const git = (dx, dy) => { let x = Math.round(ox), y = Math.round(oy), n = 0; while (x > 0 && y > 0 && x < w - 1 && y < h - 1 && inside[y * w + x]) { x += dx; y += dy; n++; } return n; };
        rx = Math.min(git(1, 0), git(-1, 0)); ry = Math.min(git(0, 1), git(0, -1));
      }
      // a thought bubble's small round puffs (going down to the child's head) are closed shapes of their own: the round ones
      // of the bubble's colour, each one near the bubble or a puff already taken, join the fill (a chain of at most six);
      // white specks, eyes, buttons and plates elsewhere stay out (too small, or not near the chain)
      const seen = new Uint8Array(w * h), puffs = [];
      for (let k0 = 0; k0 < w * h; k0++) {
        if (inside[k0] || seen[k0] || !same(k0 * 4)) continue;
        const pts = [k0], st = [k0];
        seen[k0] = 1;
        while (st.length && pts.length <= count * 0.06) {
          const k = st.pop(), x = k % w, y = (k - x) / w;
          for (const n of [x < w - 1 ? k + 1 : -1, x > 0 ? k - 1 : -1, y < h - 1 ? k + w : -1, y > 0 ? k - w : -1]) {
            if (n >= 0 && !seen[n] && !inside[n] && same(n * 4)) { seen[n] = 1; pts.push(n); st.push(n); }
          }
        }
        if (st.length || pts.length < 100 || pts.length > count * 0.06) continue;
        let l = w, t = h, rr = 0, bt = 0, sx = 0, sy = 0;
        for (const k of pts) { const x = k % w, y = (k - x) / w; l = Math.min(l, x); rr = Math.max(rr, x); t = Math.min(t, y); bt = Math.max(bt, y); sx += x; sy += y; }
        const pw = rr - l + 1, ph = bt - t + 1;
        if (pts.length / (pw * ph) < 0.6 || Math.max(pw, ph) / Math.min(pw, ph) > 1.6) continue;
        // drawn like the bubble, with a dark outline round it (a white cloud of the sky has none)
        const own = new Set(pts);
        let ring = 0, dark = 0;
        for (const k of pts) {
          const x = k % w, y = (k - x) / w;
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            if (own.has(k + dx + dy * w)) continue;
            const x3 = x + dx * 3, y3 = y + dy * 3;
            if (x3 < 0 || y3 < 0 || x3 >= w || y3 >= h) continue;
            const i = (y3 * w + x3) * 4;
            ring++;
            if (d[i] + d[i + 1] + d[i + 2] < dim) dark++;
          }
        }
        if (!ring || dark / ring < 0.5) continue;
        puffs.push({ pts, x: sx / pts.length, y: sy / pts.length, r: Math.sqrt(pts.length / Math.PI) });
      }
      if (puffs.length) {
        // the bubble's edge pixels, to measure how near a puff is
        const edge = [];
        for (let k = 0; k < w * h; k++) if (inside[k]) { const x = k % w; if (!inside[k - 1] || !inside[k + 1] || !inside[k - w] || !inside[k + w] || x === 0 || x === w - 1) edge.push([x, (k - x) / w]); }
        const taken = [];
        const near = p => {
          let best = Infinity;
          for (const [x, y] of edge) best = Math.min(best, (x - p.x) ** 2 + (y - p.y) ** 2);
          for (const q of taken) best = Math.min(best, Math.max(0, Math.hypot(q.x - p.x, q.y - p.y) - q.r) ** 2);
          return Math.sqrt(best) - p.r <= 2.5 * p.r + 6;
        };
        for (let again = true; again && taken.length < 6;) {
          again = false;
          for (const p of puffs) if (!taken.includes(p) && taken.length < 6 && near(p)) { taken.push(p); again = true; }
        }
        for (const p of taken) for (const k of p.pts) inside[k] = 1;
      }
      // grow into the light, soft edge of the outline (twice), never into its dark line
      for (let pass = 0; pass < 2; pass++) {
        const add = [];
        for (let k = 0; k < w * h; k++) {
          if (inside[k] || d[k * 4] + d[k * 4 + 1] + d[k * 4 + 2] < dim) continue;
          const x = k % w;
          if ((x > 0 && inside[k - 1]) || (x < w - 1 && inside[k + 1]) || inside[k - w] || inside[k + w]) add.push(k);
        }
        for (const k of add) inside[k] = 1;
      }
      // the mask: only the box round the filled pixels
      let l = w, t = h, rr = -1, bt = -1;
      for (let k = 0; k < w * h; k++) if (inside[k]) { const x = k % w, y = (k - x) / w; if (x < l) l = x; if (x > rr) rr = x; if (y < t) t = y; if (y > bt) bt = y; }
      const mw = rr - l + 1, mh = bt - t + 1, m = g.createImageData(mw, mh);
      for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) if (inside[(y + t) * w + x + l]) m.data[(y * mw + x) * 4 + 3] = 255;
      cv.width = mw; cv.height = mh;
      g.putImageData(m, 0, 0);
      out = { src: cv.toDataURL('image/png'), x: (x0 + l) / W * 100, y: (y0 + t) / H * 100, w: mw / W * 100, h: mh / H * 100,
        cx: (x0 + ox + 0.5) / W * 100, cy: (y0 + oy + 0.5) / H * 100, rx: rx / W * 100, ry: ry / H * 100 };
    } catch { out = null; }
    maskeler.set(key, out);
    return out;
  }

  /* ---------- a row of questions ---------- */
  function oyna(c) {
    const live = { on: true };
    let at = 0, token = 0;
    const cleanups = [];   // a question's pending drag, ended when the next question comes or the round closes
    // every picture of the round is fetched at once; a question comes only when its picture is ready (no picture popping in)
    const hazir = typeof ingilizceOyunlari !== 'undefined' ? ingilizceOyunlari.resimHazir(c.sorular.map(q => RESIM(q.balon.resim))) : async () => {};
    let gelen = 0;
    const next = async () => {
      if (!live.on) return;
      if (at >= c.sorular.length) { c.bitti(); return; }
      const q = c.sorular[at++], mine = ++gelen;
      await hazir([RESIM(q.balon.resim)]);
      if (live.on && mine === gelen) soru(q);
    };
    function soru(q) {
      // a new question starts clean: no copy of an old card, no animation and no drag of the question before
      while (cleanups.length) cleanups.pop()();
      temizle();
      const mine = ++token, stale = () => mine !== token || !live.on;
      let busy = false;
      const total = c.sorular.length, n = at, metin = parcala(q.s);
      const b = q.balon;
      // a row as in the stories: the avatar, the speaker's name and its bubble (or the cards, for the one who answers)
      // (diyalog.css: the standard shared with Hikâyeyi Tamamla; the avatar with the name under it, the bubble beside it)
      const kisi = id => '<span class="dy-kisi">' + avatarHtml(id) + (id && ADLAR[id] ? '<span class="eb-kim dy-ad">' + esc(ADLAR[id]) + '</span>' : '') + '</span>';
      const satir = (cls, id, text, tr) => '<div class="eb-satir dy-satir ' + cls + '">' + kisi(id) + '<div class="dy-govde">' +
        '<button type="button" class="eb-konusma dy-balon' + (tr ? ' tr' : '') + '"' + (tr ? '' : ' lang="en"') + ' aria-label="' + esc(text) + ': dinlemek için dokun">' +
        esc(text) + ' <span class="eb-ses" aria-hidden="true">🔊</span></button></div></div>';
      const kim = cevaplayan(q);
      const cevapSatiri = '<div class="eb-satir dy-satir eb-satir-cevap">' + kisi(kim) + '<div class="dy-govde"><div class="dy-kutu">' +
        '<div class="eb-kartlar dy-secenekler" role="group" aria-label="' + esc(metin.soru) + '"></div></div></div></div>';
      c.stage.innerHTML = '<div class="eb">' +
        // the top bar: the counter capsule in the middle ("1 / 8" and a dot a question, the one now long and sage green), the
        // dialog's × on the right; the game's title under it
        '<div class="eb-ust"><span class="eb-sayac' + (total > 12 ? ' cok' : '') + '" role="img" aria-label="Soru ' + n + ' / ' + total + '">' +
        '<b class="eb-sayac-yazi">' + n + ' / ' + total + '</b><span class="eb-noktalar">' +
        Array.from({ length: total }, (_, i) => '<i' + (i === n - 1 ? ' class="now"' : '') + '></i>').join('') + '</span></span>' +
        (c.baslik ? '<p class="en-oyun-ad">' + esc(c.baslik) + '</p>' : '') + '</div>' +
        // the picture takes the room left between the story card and the cards (fit(), below), never more
        '<div class="eb-sahne-alan"><div class="eb-sahne"><img src="' + esc(RESIM(b.resim)) + '" alt="" draggable="false">' +
        '<div class="eb-balon" style="left:' + b.x + '%;top:' + b.y + '%;width:' + b.w + '%;height:' + b.h + '%"><span class="eb-soru-isareti" aria-hidden="true">?</span></div></div></div>' +
        // the dialogue under the picture: the anlatıcı, the soran and the one who answers, in the order they speak
        '<div class="eb-diyaloglar" id="eng1-prompt" tabindex="-1" aria-label="' + esc(q.s) + '">' +
        (metin.durum ? satir('eb-anlatici', 'anlatici', metin.durum, true) : '') +
        (q.ters ? cevapSatiri : '') +
        (q.soran && q.soru ? satir('eb-soran', q.soran, q.soru) : '') +
        (q.ters ? '' : cevapSatiri) + '</div>' +
        '<div class="eb-dip">' +
        '<button type="button" class="eb-cevapla dy-dugme" disabled aria-label="Önce bir kart seç">Cevap</button><div class="eb-alt"></div></div></div>';
      const root = c.stage.querySelector('.eb'), zone = root.querySelector('.eb-balon'), cards = root.querySelector('.eb-kartlar'), alt = root.querySelector('.eb-alt');
      // The whole question fits the screen with no scrolling (a drag must never move the page): the picture is as large as the
      // room left by the top row, the story, the question and the cards allows, keeping its shape so the bubble stays on it.
      // The picture does not stretch its own box: the story, the picture and the cards stay close together, and any room
      // left over goes under the cards (balon-sorusu.css), but for a little between the picture and the dialogue (--eb-denge).
      const area = root.querySelector('.eb-sahne-alan'), scene = root.querySelector('.eb-sahne'), img = scene.querySelector('img');
      const others = ['.eb-ust', '.eb-diyaloglar', '.eb-dip'].map(sel => root.querySelector(sel)).filter(Boolean);
      let sigdir = null; // the answer in the bubble is fitted again whenever the picture's size changes (the explanation came, the phone was turned)
      const fit = () => { boyla(); sigdir?.(); };
      const boyla = () => {
        const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1.5;
        if (englishUstBar.yan(root, others, area, scene, ratio)) { root.style.setProperty('--eb-denge', '0px'); return; }
        const cs = getComputedStyle(root), gap = parseFloat(cs.rowGap) || 0;
        const yer = () => root.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - others.reduce((sum, el) => sum + el.offsetHeight, 0) - gap * others.length;
        // solved, with a long explanation on a small phone: its letters shrink before the picture does (its bubble holds the answer)
        const room = englishUstBar.dar(root, root.classList.contains('cozuldu'), yer, 140);
        const w = Math.max(80, Math.min(root.clientWidth, Math.max(60, room) * ratio));
        scene.style.width = Math.floor(w) + 'px';
        // the vertical balance (the owner, 18.12.2026): when the picture is as wide as it can be and room is left over, up to 48px
        // of it (at most half) goes between the picture and the dialogue, the rest under the cards (the explanation and Sonraki come there)
        root.style.setProperty('--eb-denge', Math.floor(Math.min(48, Math.max(0, (room - w / ratio) / 2))) + 'px');
      };
      const watch = new ResizeObserver(fit);
      for (const el of [root, ...others]) watch.observe(el);
      img.addEventListener('load', fit);
      fit();
      cleanups.push(() => watch.disconnect());
      // the speakers under the picture: a tap says a row again (the anlatıcı in Turkish); when the question comes the soran's
      // words are heard, or the anlatıcı's when nobody else speaks
      let kez = 0;
      const konus = async (row, text, tr) => {
        const ben = ++kez;
        for (const r of root.querySelectorAll('.eb-satir.konusuyor')) r.classList.remove('konusuyor');
        row.classList.add('konusuyor');
        await (tr ? trSoyle(text) : say(text));
        if (ben === kez) row.classList.remove('konusuyor');
      };
      const soranRow = root.querySelector('.eb-soran'), anlaticiRow = root.querySelector('.eb-anlatici');
      if (soranRow) soranRow.querySelector('.eb-konusma').onclick = () => { if (!stale()) konus(soranRow, q.soru); };
      if (anlaticiRow) anlaticiRow.querySelector('.eb-konusma').onclick = () => { if (!stale()) konus(anlaticiRow, metin.durum, true); };
      const ilk = soranRow ? () => konus(soranRow, q.soru) : anlaticiRow ? () => konus(anlaticiRow, metin.durum, true) : null;
      if (ilk) setTimeout(() => { if (!stale()) ilk(); }, 450);
      let solved = false, first = true, govde = null;
      // the white fill and its dark-brown line take the bubble's own shape once the picture is here (an ellipse until then, or if it cannot be read)
      const dolgu = () => {
        const m = img.naturalWidth ? balonMaskesi(img, b) : null;
        if (!m || stale()) return;
        if (m.rx > 0 && m.ry > 0) govde = { rx: m.rx / b.w, ry: m.ry / b.h };
        const f = document.createElement('i');
        f.className = 'eb-dolgu';
        f.setAttribute('aria-hidden', 'true');
        // the mask's box in % of the bubble's box (they differ by the pixels rounded up)
        f.style.left = ((m.x - b.x) / b.w * 100) + '%'; f.style.top = ((m.y - b.y) / b.h * 100) + '%';
        f.style.width = (m.w / b.w * 100) + '%'; f.style.height = (m.h / b.h * 100) + '%';
        f.style.webkitMaskImage = f.style.maskImage = 'url(' + m.src + ')';
        // the line round it: the white shape's drop shadows in four directions (balon-sorusu.css, .eb-cizgi), over the picture's own line
        const cizgi = document.createElement('i');
        cizgi.className = 'eb-cizgi';
        cizgi.setAttribute('aria-hidden', 'true');
        cizgi.append(f);
        zone.prepend(cizgi);
        zone.classList.add('sekilli');
        // the "?" (and later the answer) in the middle of the bubble's body, in % of the measured box
        zone.style.setProperty('--orta-x', ((m.cx - b.x) / b.w * 100).toFixed(2) + '%');
        zone.style.setProperty('--orta-y', ((m.cy - b.y) / b.h * 100).toFixed(2) + '%');
      };
      if (img.complete && img.naturalWidth) dolgu(); else img.addEventListener('load', dolgu, { once: true });
      // the cards are all alike (diyalog.css)
      const cevapla = root.querySelector('.eb-cevapla');
      shuffled(q.a).forEach(text => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'eb-kart dy-tas';
        card.lang = 'en';
        card.textContent = text;
        card.setAttribute('aria-label', text + ': dinlemek için dokun, cevap için balona sürükle');
        cards.append(card);
        drag(card, text);
      });

      // the bubble's rectangle on the screen, a little larger, so a card dropped near it still lands
      const near = (x, y) => {
        const r = zone.getBoundingClientRect(), m = Math.max(40, r.width * 0.35);
        return x > r.left - m && x < r.right + m && y > r.top - m && y < r.bottom + m;
      };
      // A drag is followed on the whole window (not only on the card), so the finger leaving the card, a lost pointer capture or
      // a touch the browser hands elsewhere still ends it; only one drag at a time, and none while a card is flying.
      let ending = null;
      function drag(card, text) {
        card.addEventListener('pointerdown', e => {
          if (solved || busy || ending || card.disabled || stale() || (e.pointerType === 'mouse' && e.button !== 0)) return;
          e.preventDefault();
          try { card.setPointerCapture(e.pointerId); } catch {}
          const id = e.pointerId, r = card.getBoundingClientRect();
          // The held card is a small pill (.eb-hap) centred over the finger, its middle LIFT px above it (a mouse: on the pointer);
          // its middle is what lands in the bubble (near()).
          const start = { x: e.clientX, y: e.clientY };
          const lift = e.pointerType === 'mouse' ? 0 : LIFT;
          const nokta = ev => ({ x: ev.clientX, y: ev.clientY - lift });
          let moved = false, ghost = null, gw = 0, gh = 0;
          const move = ev => {
            if (ev.pointerId !== id) return;
            if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 8) return;
            if (!moved) {
              moved = true;
              // a copy follows the finger above everything; the card stays as an empty place
              ghost = card.cloneNode(true);
              // not the full card (a wide button on a tall phone, which hid the picture): a pill as wide as its word
              ghost.classList.add('eb-surukle', 'eb-hap');
              c.stage.closest('dialog').append(ghost);
              gw = ghost.offsetWidth; gh = ghost.offsetHeight;
              // it pops up over the finger (no transition: it is where the finger is from its first frame)
              if (!calm.matches) ghost.animate([{ scale: '0.85' }, { scale: '1' }], { duration: 120, easing: 'ease-out' });
              card.classList.add('eb-bos');
              // while a card is held the bubble waits; near it, its line grows thicker (balon-sorusu.css)
              zone.classList.add('tutuluyor');
            }
            // its place in translate (not in transform): the pop's scale then grows it around its own middle, not from the corner
            const p = nokta(ev);
            ghost.style.translate = (p.x - gw / 2) + 'px ' + (p.y - gh / 2) + 'px';
            ghost.style.transform = 'scale(1.08) rotate(-3deg)';
            zone.classList.toggle('yakin', near(p.x, p.y));
          };
          const off = () => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointerup', up);
            window.removeEventListener('pointercancel', cancel);
            ending = null;
            zone.classList.remove('yakin', 'tutuluyor');
          };
          const up = ev => {
            if (ev.pointerId !== id) return;
            off();
            if (!moved) return tap(card, text);
            const p = nokta(ev);
            if (near(p.x, p.y)) drop(card, ghost, text); else back(card, ghost);
          };
          // the browser cut the drag short (a scroll, a call, the finger left the screen): the card goes home
          const cancel = ev => { if (ev.pointerId !== id) return; off(); if (moved) back(card, ghost); };
          ending = () => { off(); if (moved) back(card, ghost); };
          window.addEventListener('pointermove', move);
          window.addEventListener('pointerup', up);
          window.addEventListener('pointercancel', cancel);
        });
        // the keyboard: Enter or Space puts the card in the bubble
        card.addEventListener('keydown', e => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          if (!solved && !busy && !card.disabled) drop(card, null, text);
        });
        card.addEventListener('click', e => e.preventDefault());
      }
      cleanups.push(() => ending?.());
      // a tap says the card and chooses it: the Cevapla button fills with its colour; pressing it flies the card into the bubble
      let secili = null;
      const secimiBirak = () => {
        secili?.card.classList.remove('eb-secili');
        secili = null;
        cevapla.disabled = true;
        cevapla.classList.remove('hazir');
        cevapla.textContent = 'Cevap';
        cevapla.setAttribute('aria-label', 'Önce bir kart seç');
      };
      function tap(card, text) {
        playCue('tap', { gain: 0.5 });
        card.classList.remove('eb-dokun');
        void card.offsetWidth;
        card.classList.add('eb-dokun');
        say(text);
        if (solved) return;
        secili?.card.classList.remove('eb-secili');
        secili = { card, text };
        card.classList.add('eb-secili');
        cevapla.disabled = false;
        cevapla.classList.add('hazir');
        cevapla.textContent = '💬 Cevapla';
        cevapla.setAttribute('aria-label', text + ': balona koy');
      }
      cevapla.onclick = async () => {
        if (!secili || solved || busy || ending || stale()) return;
        const { card, text } = secili;
        playCue('tap', { gain: 0.6 });
        // a copy of the card leaves its place and flies into the bubble, as a dragged one does
        const r = card.getBoundingClientRect();
        const ghost = card.cloneNode(true);
        ghost.classList.remove('eb-secili', 'eb-dokun');
        ghost.classList.add('eb-surukle', 'eb-hap');
        c.stage.closest('dialog').append(ghost);
        ghost.style.translate = (r.left + r.width / 2 - ghost.offsetWidth / 2) + 'px ' + (r.top + r.height / 2 - ghost.offsetHeight / 2) + 'px';
        card.classList.add('eb-bos');
        await drop(card, ghost, text);
        if (!solved && !stale()) secimiBirak();
      };
      // flies a card (or its copy) to a rectangle and resolves when it is there
      function fly(node, from, to, ms) {
        if (calm.matches || !node) return Promise.resolve();
        return node.animate([{ transform: 'translate(' + from.x + 'px,' + from.y + 'px) scale(' + (from.s || 1) + ')' },
          { transform: 'translate(' + to.x + 'px,' + to.y + 'px) scale(' + (to.s || 1) + ')' }], { duration: ms, easing: 'cubic-bezier(.3,1.3,.5,1)', fill: 'forwards' }).finished.catch(() => {});
      }
      // a dropped copy keeps its place in transform again, as the flights (fly) and the shake (eb-titre-yer) expect
      const sabitle = g => {
        if (!g || !g.style.translate) return;
        const [x, y = '0px'] = g.style.translate.split(' ');
        g.style.translate = '';
        g.style.transform = 'translate(' + x + ',' + y + ') scale(1.08) rotate(-3deg)';
      };
      // a card dropped away from the bubble slides back to its place
      async function back(card, ghost) {
        busy = true;
        sabitle(ghost);
        if (ghost) {
          const g = ghost.getBoundingClientRect(), home = card.getBoundingClientRect();
          await fly(ghost, { x: g.left, y: g.top, s: 1.08 }, { x: home.left, y: home.top, s: 1 }, 300);
          ghost.remove();
        }
        card.classList.remove('eb-bos');
        busy = false;
      }
      async function drop(card, ghost, text) {
        busy = true;
        sabitle(ghost);
        const z = zone.getBoundingClientRect();
        const right = text === q.a[0];
        if (ghost) {
          // the magnet: the copy slides to the middle of the bubble
          const g = ghost.getBoundingClientRect();
          await fly(ghost, { x: g.left, y: g.top, s: 1.08 }, { x: z.left + z.width / 2 - g.width / 2, y: z.top + z.height / 2 - g.height / 2, s: 0.9 }, 220);
        }
        if (stale()) { ghost?.remove(); return; }
        if (right) {
          ghost?.remove();
          card.classList.remove('eb-bos');
          win(card, text);
        } else {
          playCue('retry', { gain: 0.6 });
          if (first) { first = false; c.sonuc(q, false); }
          if (ghost) {
            ghost.classList.add('eb-titre');
            await new Promise(r => setTimeout(r, calm.matches ? 0 : 420));
            if (stale()) { ghost.remove(); return; }
            const g = ghost.getBoundingClientRect(), home = card.getBoundingClientRect();
            await fly(ghost, { x: g.left, y: g.top, s: 0.9 }, { x: home.left, y: home.top, s: 1 }, 380);
            ghost.remove();
            card.classList.remove('eb-bos');
          } else {
            card.classList.remove('eb-titre'); void card.offsetWidth; card.classList.add('eb-titre');
          }
          busy = false;
        }
      }
      function win(card, text) {
        solved = true;
        if (first) c.sonuc(q, true);
        zone.innerHTML = '<span class="eb-cevap" lang="en">' + esc(text) + '</span>';
        zone.classList.add('dogru', 'sade');
        // The answer is written in the picture's white bubble itself, like a comic's own words: on one line as large as fits
        // (not under 18px), else on two or three lines inside the bubble's oval, as large as fits (a long sentence:
        // "My favourite colour is blue."). A word is never broken.
        const word = zone.querySelector('.eb-cevap');
        const yerlestir = () => {
          const wide = zone.offsetWidth, high = zone.offsetHeight;
          // and inside the bubble's own body, its tail not counted (govde; the owner, 25.12.2026): the words' box, its corners a little over the oval's edge
          const govdede = () => {
            if (!govde) return true;
            const r = document.createRange(); r.selectNodeContents(word);
            const x = r.getBoundingClientRect().width * wide / (zone.getBoundingClientRect().width || wide) / 2 / (govde.rx * wide), y = word.offsetHeight / 2 / (govde.ry * high);
            return x <= 0.95 && y <= 0.95 && x ** 3 + y ** 3 <= 1.1;
          };
          const sigar = () => word.offsetWidth <= wide * 0.86 && word.offsetHeight <= high * 0.72 && word.scrollWidth <= word.offsetWidth + 1 && govdede();
          word.classList.remove('satirli'); word.style.width = '';
          for (let size = Math.min(30, high * 0.42); size >= 18; size -= 0.5) { word.style.fontSize = size + 'px'; if (sigar()) return; }
          word.classList.add('satirli');
          // broken where it lets the letters be largest: a few widths of the lines are tried at each size
          const enler = (govde ? [1.8, 1.6, 1.4, 1.2] : [1.6]).map(k => Math.floor(Math.min(wide * 0.8, (govde ? govde.rx : 0.5) * wide * k)));
          for (let size = Math.min(26, Math.max(13, high * 0.3)); size >= 7.5; size -= 0.5) {
            word.style.fontSize = size + 'px';
            for (const en of enler) { word.style.width = en + 'px'; if (sigar()) return; }
          }
          word.style.width = enler[0] + 'px';
        };
        yerlestir();
        sigdir = yerlestir;
        yaziHazir.then(() => { if (!stale()) yerlestir(); });
        for (const other of cards.children) { other.disabled = true; other.classList.remove('eb-secili'); other.classList.add(other === card ? 'eb-secildi' : 'eb-pasif'); }
        cevapla.disabled = true;
        // the cards turn into the answerer's own words in its row, as in the stories (Hikâyeyi Tamamla)
        const soz = document.createElement('button');
        soz.type = 'button';
        soz.className = 'eb-konusma dy-balon cevap';
        soz.lang = 'en';
        soz.setAttribute('aria-label', text + ': dinlemek için dokun');
        soz.innerHTML = esc(text) + ' <span class="eb-ses" aria-hidden="true">🔊</span>';
        soz.onclick = () => { if (!stale()) say(text); };
        cards.closest('.dy-kutu').replaceWith(soz);
        // the answer is in the bubble now: the cards give their place to the explanation and the next button (no scrolling)
        root.classList.add('cozuldu');
        playCue('correct');
        fx.burst(zone, { count: 14, symbols: ['★', '✦', '⭐'], spread: 110 });
        if (typeof fx.confetti === 'function') fx.confetti(c.stage.closest('dialog'), { count: 70, duration: 1800 });
        setTimeout(() => { if (live.on) say(text); }, 450);
        const info = document.createElement('div');
        info.className = 'eb-aciklama';
        // the English words of the explanation (always in “…”) stand out in dark green
        const vurgula = t => esc(t).replace(/“([^”]+)”/g, '“<b lang="en">$1</b>”');
        // two parts, easier to read: the first sentence (why the answer is right, ✅) and the rest (the other cards, 💡). A sentence
        // ends at . ! ? … (a closing ” or ) may follow) before a space and a capital letter or “: the “Welcome!” and (Hoş geldin!)
        // inside a sentence do not end it, and a “…” or (…) is never cut inside, so a two-sentence answer (“Yes, I am. I like
        // bananas.”) and its translation stay whole in the first part. A text that does not part this way stays one line.
        const parca = String(q.b).match(/^((?:“[^”]*”|\([^)]*\)|[^“(])+?)(?<=[.!?…][”)]*)\s+(?=[A-ZÇĞİÖŞÜ“])(.+)$/s);
        if (parca) {
          info.classList.add('ikili');
          info.innerHTML = '<div class="aciklama-dogru">✅ ' + vurgula(parca[1]) + '</div><div class="aciklama-ipucu">💡 ' + vurgula(parca[2]) + '</div>';
        } else info.innerHTML = '💡 ' + vurgula(q.b);
        const go = document.createElement('button');
        go.type = 'button';
        go.className = 'dy-dugme eb-sonraki';
        go.textContent = at < c.sorular.length ? 'Sonraki Soru ▶' : '🏁 Bitir';
        go.onclick = () => { playCue('tap', { gain: 0.6 }); sus(); next(); };
        alt.append(info, go);
        setTimeout(() => go.focus({ preventScroll: true }), 200);
      }
      root.querySelector('#eng1-prompt').focus({ preventScroll: true });
    }
    next();
    return () => { live.on = false; token++; while (cleanups.length) cleanups.pop()(); sus(); temizle(); };
  }
  return { oyna, say };
})();
