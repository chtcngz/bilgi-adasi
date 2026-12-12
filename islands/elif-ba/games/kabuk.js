// 🐚 Kabuk Hafızası: two columns of shells on the sand. On the left, closed shells: a tap opens one, and it shows an
// item written (only one is open at a time: opening another closes it). On the right, sound shells, each with a
// speaker: a tap says its item, as often as the child likes. The child picks one of each, in either order; when the
// sound and the writing are the same item an arrow runs from the one picked first to the other, a pearl riding its
// tip, and the two take one colour, the pair's (the written one is a pearl: a tap says it). A wrong pair shakes and
// the shell closes again. No hearts and no hurry: two boards, of four and of six pairs; the fewer wrong pairs, the
// more stars.
(() => {
  const BOARDS = [4, 6];
  const COLOURS = ['#f0568c', '#2f9be8', '#2fb56f', '#f08c1a', '#8c6be8', '#e0483e'];
  const ARROW = 0.55;   // seconds for an arrow to reach the other shell
  let board = null, lines = null, shells = [], sounds = [], pairs = [], drawing = [];
  let chosen = { shell: null, sound: null, first: null }, round = 0, last = null, busy = false, singing = 0;
  const shellSvg = '<svg viewBox="0 0 100 90" aria-hidden="true"><path class="kb-lid" d="M50 6C24 6 6 30 8 58c1 14 8 22 16 26h52c8-4 15-12 16-26C94 30 76 6 50 6Z"/>' +
    '<g class="kb-ribs" fill="none" stroke-width="3" stroke-linecap="round"><path d="M50 10V80"/><path d="M34 13C24 34 24 60 30 80"/><path d="M66 13c10 21 10 47 4 67"/>' +
    '<path d="M20 26C12 44 12 64 18 78"/><path d="M80 26c8 18 8 38 2 52"/></g><path class="kb-hinge" d="M38 80h24l-4 8H42Z"/></svg>';
  // A sound shell: a trumpet shell lying on the sand, its mouth towards the closed shells, the game's teal speaker
  // in its mouth; rings go out of the mouth while it sings.
  const voiceIcon = elifArt.speaker.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const speakerHtml = '<svg viewBox="0 0 132 100" aria-hidden="true"><ellipse class="kb-ring" cx="40" cy="51" rx="33" ry="40"/>' +
    '<ellipse class="kb-ring" cx="40" cy="51" rx="33" ry="40"/><path class="kb-cone" d="M38 13C68 11 98 24 128 42C100 58 70 87 38 89Z"/>' +
    '<g class="kb-bands"><path d="M64 15C74 34 74 66 62 85"/><path d="M86 22C94 36 94 58 84 73"/><path d="M104 31C109 39 109 51 103 60"/>' +
    '<path d="M117 37C119 40 119 45 116 49"/></g><g class="kb-knobs"><circle cx="66" cy="14.5" r="4"/><circle cx="88" cy="21.5" r="3.5"/>' +
    '<circle cx="106" cy="30" r="3"/></g><ellipse class="kb-lip" cx="40" cy="51" rx="36" ry="43"/><ellipse class="kb-bell" cx="40" cy="51" rx="33" ry="40"/>' +
    '<circle class="kb-disc" cx="40" cy="51" r="24"/><ellipse class="kb-gleam" cx="32" cy="40" rx="9" ry="5" transform="rotate(-30 32 40)"/>' +
    '<g class="kb-voice" transform="translate(23.5 34) scale(.7)">' + voiceIcon + '</g></svg>';

  // Items for a board: no two that sound or look the same. The first board has one of each of the cove's
  // letters; the second mixes in what is most easily mixed up with them, then the rest of what is learned.
  function choose(api, count, used) {
    const { kind, options } = api;
    const picked = [];
    const fits = i => !picked.some(p => p === i || kind.sound(p) === kind.sound(i) || kind.text(p) === kind.text(i));
    const add = i => { if (picked.length < count && fits(i)) picked.push(i); };
    const own = api.shuffled(options.recent);
    if (!used.length) {
      const letters = new Set();
      for (const i of own) if (!letters.has(kind.letter(i))) { letters.add(kind.letter(i)); add(i); }
    } else {
      for (const i of api.shuffled(used)) for (const j of api.shuffled(kind.alike(i).filter(j => options.letters.includes(j)))) { add(j); break; }
      for (const i of own) if (!used.includes(i)) add(i);
    }
    for (const i of [...own, ...api.shuffled(options.letters)]) add(i);
    return picked;
  }
  function button(className, html, label, n) {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = className;
    node.style.setProperty('--n', n);
    node.innerHTML = html;
    node.setAttribute('aria-label', label);
    // once dealt, a shell's own animations (a shake) can come and go without dealing it again
    node.addEventListener('animationend', e => { if (e.animationName === 'kb-deal') node.classList.add('dealt'); });
    return node;
  }
  function deal(api) {
    const items = choose(api, BOARDS[round], round ? shells.map(c => c.item) : []);
    // the sounds in another order, so that no pair sits on the same row
    let order = api.shuffled(items);
    for (let tries = 0; tries < 60 && items.length > 1 && order.some((item, n) => item === items[n]); tries++) order = api.shuffled(items);
    shells = items.map((item, n) => ({ item, text: api.kind.text(item), n }));
    sounds = order.map((item, n) => ({ item, n }));
    for (const card of shells) {
      card.el = button('kb-shell t' + card.n % 5, '<span class="kb-back">' + shellSvg + '</span><span class="kb-face">' + api.glyph(card.item, card.text) + '</span>',
        'Kapalı kabuk ' + (card.n + 1), card.n);
      card.el.onclick = () => pickShell(card, api);
    }
    for (const card of sounds) {
      card.el = button('kb-speaker', speakerHtml, 'Ses kabuğu ' + (card.n + 1), card.n + 0.5);
      card.el.onclick = () => pickSound(card, api);
    }
    pairs = [];
    drawing = [];
    chosen = { shell: null, sound: null, first: null };
    busy = false;
    last = null;
    lines.replaceChildren();
    board.querySelector('.kb-left').replaceChildren(...shells.map(c => c.el));
    board.querySelector('.kb-right').replaceChildren(...sounds.map(c => c.el));
    layout();
  }

  /* ---------- Layout ---------- */
  // Every shell is as big as the board lets it be: one column a side, or, on a short wide screen, a zigzag of two.
  function layout() {
    const n = shells.length;
    if (!n || !board.clientHeight) return;
    const W = board.clientWidth, H = board.clientHeight;
    let h = Math.min(H / n * 0.88, W * 0.21, 112), zig = false;
    if (h < 64 && n > 2) {
      const z = Math.min(H / ((n - 1) * 0.56 + 1), W * 0.13, 112);
      if (z > h * 1.15) { h = z; zig = true; }
    }
    const w = h / 0.92, sw = h * 1.32, pad = Math.max(4, W * 0.02);
    board.style.setProperty('--h', h.toFixed(1) + 'px');
    board.style.setProperty('--lw', Math.max(4, h * 0.075).toFixed(1) + 'px');
    const top = k => zig ? (H - (n - 1) * 0.56 * h - h) / 2 + k * 0.56 * h : H * (k + 0.5) / n - h / 2;
    for (const c of shells) Object.assign(c.el.style, { left: pad + (zig && c.n % 2 ? w * 0.95 : 0) + 'px', top: top(c.n) + 'px' });
    for (const c of sounds) Object.assign(c.el.style, { left: W - pad - sw - (zig && c.n % 2 ? sw * 0.8 : 0) + 'px', top: top(c.n) + 'px' });
    for (const pair of pairs) shape(pair);
  }

  /* ---------- Arrows ---------- */
  const SVG = 'http://www.w3.org/2000/svg';
  // An S-shaped line from the side of one shell that faces the other to the side of the other, and its head.
  function shape(pair) {
    const from = pair.first === 'shell' ? pair.shell.el : pair.sound.el, to = pair.first === 'shell' ? pair.sound.el : pair.shell.el;
    const f = { x: from.offsetLeft, y: from.offsetTop, w: from.offsetWidth, h: from.offsetHeight };
    const t = { x: to.offsetLeft, y: to.offsetTop, w: to.offsetWidth, h: to.offsetHeight };
    const dir = f.x < t.x ? 1 : -1;
    const lw = parseFloat(board.style.getPropertyValue('--lw')) || 6;
    const head = lw * 2.4, gap = lw * 0.8;
    const x1 = (dir > 0 ? f.x + f.w : f.x) + dir * gap, y1 = f.y + f.h / 2;
    const tip = (dir > 0 ? t.x : t.x + t.w) - dir * gap, y2 = t.y + t.h / 2;
    const x2 = tip - dir * head * 0.8;
    const bend = (x2 - x1) * 0.5;
    const d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'C' + (x1 + bend).toFixed(1) + ' ' + y1.toFixed(1) + ' ' +
      (x2 - bend).toFixed(1) + ' ' + y2.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    pair.case.setAttribute('d', d);
    pair.line.setAttribute('d', d);
    pair.head.setAttribute('d', 'M' + tip.toFixed(1) + ' ' + y2.toFixed(1) + 'L' + (tip - dir * head).toFixed(1) + ' ' + (y2 - head * 0.78).toFixed(1) +
      'L' + (tip - dir * head).toFixed(1) + ' ' + (y2 + head * 0.78).toFixed(1) + 'Z');
    pair.length = pair.line.getTotalLength();
  }
  function arrow(pair, api) {
    const g = document.createElementNS(SVG, 'g');
    g.setAttribute('class', 'kb-arrow');
    g.style.setProperty('--pair', pair.colour);
    for (const part of ['case', 'line', 'head']) {
      pair[part] = document.createElementNS(SVG, 'path');
      pair[part].setAttribute('class', 'kb-' + part);
      g.append(pair[part]);
    }
    pair.rider = document.createElementNS(SVG, 'circle');
    pair.rider.setAttribute('class', 'kb-rider');
    pair.rider.setAttribute('r', ((parseFloat(board.style.getPropertyValue('--lw')) || 6) * 1.3).toFixed(1));
    g.append(pair.rider);
    lines.append(g);
    shape(pair);
    if (api.calm.matches) { pair.rider.remove(); g.classList.add('drawn'); return; }
    pair.t = 0;
    drawing.push(pair);
    step(pair, 0);
  }
  // The line grows from its start with a pearl on its tip; the head pops out when it arrives.
  function step(pair, dt) {
    pair.t = Math.min(1, pair.t + dt / ARROW);
    const e = pair.t < 0.5 ? 2 * pair.t * pair.t : 1 - (2 - 2 * pair.t) ** 2 / 2;
    const at = pair.line.getPointAtLength(pair.length * e);
    for (const p of [pair.case, pair.line]) {
      p.style.strokeDasharray = pair.length + ' ' + (pair.length + 1);
      p.style.strokeDashoffset = pair.length * (1 - e);
    }
    pair.rider.setAttribute('cx', at.x.toFixed(1));
    pair.rider.setAttribute('cy', at.y.toFixed(1));
    if (pair.t < 1) return false;
    for (const p of [pair.case, pair.line]) p.style.strokeDasharray = p.style.strokeDashoffset = '';
    pair.rider.remove();
    pair.case.parentNode.classList.add('drawn');
    return true;
  }

  /* ---------- Picking ---------- */
  // A sound shell says its item, every time it is tapped.
  function sing(card, api) {
    last = card;
    const mine = ++singing;
    for (const c of sounds) c.el.classList.toggle('sing', c === card);
    const end = () => { if (mine === singing) card.el.classList.remove('sing'); };
    api.kind.speak(card.item, api.unheard, end);
    api.after(3, end);
  }
  function hushSounds() {
    singing++;
    for (const c of sounds) c.el.classList.remove('sing');
  }
  function mark() {
    for (const c of shells) c.el.classList.toggle('chosen', c === chosen.shell);
    for (const c of sounds) c.el.classList.toggle('chosen', c === chosen.sound);
  }
  function pickSound(card, api) {
    if (!api.playing) return;
    sing(card, api);
    fx.bump(card.el.querySelector('svg'), 'kb-bump');
    if (card.done || busy) return;
    chosen.sound = card;
    if (!chosen.shell) chosen.first = 'sound';
    mark();
    if (chosen.shell) check(api);
  }
  function pickShell(card, api) {
    if (!api.playing) return;
    if (card.done) { hushSounds(); fx.bump(card.el.querySelector('.kb-face'), 'kb-bump'); api.kind.speak(card.item, api.unheard); return; }
    if (busy || chosen.shell === card) return;
    if (chosen.shell) shut(chosen.shell);
    card.el.classList.add('open');
    card.el.setAttribute('aria-label', 'Açık kabuk: ' + api.kind.name(card.item));
    playCue('pop', { gain: 0.5 });
    chosen.shell = card;
    if (!chosen.sound) chosen.first = 'shell';
    mark();
    if (chosen.sound) check(api);
  }
  function shut(card) {
    card.el.classList.remove('open', 'wrong');
    card.el.setAttribute('aria-label', 'Kapalı kabuk ' + (card.n + 1));
  }
  function check(api) {
    const { shell, sound, first } = chosen;
    chosen = { shell: null, sound: null, first: null };
    busy = true;
    if (shell.item === sound.item) {
      shell.done = sound.done = true;
      const pair = { shell, sound, first, colour: COLOURS[pairs.length % COLOURS.length] };
      pairs.push(pair);
      for (const c of [shell, sound]) c.el.style.setProperty('--pair', pair.colour);
      arrow(pair, api);
      playCue('key', { gain: 0.35 });
      api.after(api.calm.matches ? 0.2 : ARROW, () => arrive(pair, api));
    } else {
      for (const c of [shell, sound]) c.el.classList.add('wrong');
      api.after(0.25, () => playCue('oops', { gain: 0.35 }));
      api.miss();
      api.after(1.4, () => {
        shut(shell);
        sound.el.classList.remove('wrong');
        busy = false;
        mark();
      });
    }
  }
  function arrive(pair, api) {
    const { shell, sound } = pair;
    mark();
    shell.el.classList.add('pearl');
    sound.el.classList.add('found');
    shell.el.setAttribute('aria-label', 'İnci: ' + api.kind.name(shell.item));
    sound.el.setAttribute('aria-label', 'Ses kabuğu: ' + api.kind.name(sound.item));
    // the sound was just heard when it was picked last; a shell picked last is said now
    if (pair.first === 'sound') { hushSounds(); api.kind.speak(shell.item, api.unheard); }
    api.piece(shell.item, api.centre(shell.el), shell.text);
    busy = false;
    if (!shells.every(c => c.done)) return;
    busy = true;
    if (round === BOARDS.length - 1) api.after(1.2, () => api.finish());
    else api.after(1.6, () => { if (!api.playing) return; round++; api.setPrompt('🐚 Yeni kabuklar!', 2); playCue('start'); deal(api); });
  }

  elifArcade.register({
    id: 'kabuk', name: 'Kabuk Hafızası', icon: '🐚', title: 'Kabuk <em>Hafızası</em>', flow: 'free', hearts: false,
    turns: BOARDS.reduce((a, b) => a + b),
    first: '👆 Bir kabuk, bir ses seç',
    intro: kind => {
      const what = kind === 'harf' ? 'harfi' : 'heceyi';
      return 'Solda kapalı kabuklar, sağda ses kabukları var. Ses kabuğuna dokun 🔊, ' + what + ' dinle. Kapalı kabuğu aç, yazısına bak. ' +
        'Sesi ve yazısı aynı olan ikisini seç: ok birinden ötekine uzanır, ikisi de inci olur! Can yok, acele yok.';
    },
    say: kind => 'Kabuk Hafızası! Sağdaki ses kabuklarına dokun, ' + (kind === 'harf' ? 'harfi' : 'heceyi') + ' dinle. Soldaki kabukları aç, yazısına bak. ' +
      'Sesi ve yazısı aynı olan ikisini seç, ok onları birleştirir. Başlamak için yeşil düğmeye bas.',
    sample: api => {
      const item = api.options.recent[0] ?? api.options.letters[0];
      return '<span class="kb-shell kb-sample t2 open pearl"><span class="kb-back">' + shellSvg + '</span><span class="kb-face">' + api.glyph(item) + '</span></span>' +
        '<svg class="kb-sample-arrow" viewBox="0 0 80 40" aria-hidden="true"><path d="M6 20C30 20 34 26 58 26" class="kb-case"/>' +
        '<path d="M6 20C30 20 34 26 58 26" class="kb-line"/><path d="M76 26 60 13.5V38.5Z" class="kb-head"/></svg>' +
        '<span class="kb-speaker kb-sample found">' + speakerHtml + '</span>';
    },
    stars: api => api.game.misses <= 4 ? 3 : api.game.misses <= 10 ? 2 : 1,
    resultText: stars => stars === 3 ? 'Bütün kabukları inci yaptın!' : 'Bütün kabukları inci yaptın! Üç yıldız için daha az yanlış eşleştirmeyi dene.',
    build(api) {
      api.stage.innerHTML = '<div class="kb-beach" aria-hidden="true"><i class="kb-wave"></i></div><div class="kb-board">' +
        '<div class="kb-left"></div><svg class="kb-lines" aria-hidden="true"></svg><div class="kb-right"></div></div>';
      board = api.stage.querySelector('.kb-board');
      lines = board.querySelector('.kb-lines');
    },
    reset() {
      round = 0; shells = []; sounds = []; pairs = []; drawing = []; busy = false; last = null; singing++;
      chosen = { shell: null, sound: null, first: null };
      lines.replaceChildren();
      for (const side of board.querySelectorAll('.kb-left, .kb-right')) side.replaceChildren();
    },
    play(api) { api.setPrompt(this.first, 3); deal(api); },
    resize: () => layout(),
    tick(api, dt) { drawing = drawing.filter(pair => !step(pair, dt)); },
    halt: () => hushSounds(),
    listen(api) {
      const card = chosen.sound || (last?.el.isConnected ? last : null);
      if (card) sing(card, api);
      else elifVoice.instruct('Sağdaki ses kabuğuna dokun, dinle. Soldaki kabuğu aç. Sesi ve yazısı aynı olan ikisini seç.');
    }
  });
})();
