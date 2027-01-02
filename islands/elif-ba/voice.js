// Voice for Elif Ba: recorded clips listed in assets/audio/elif-ba/kayitlar.js when there are any,
// otherwise the device's Turkish speech voice reading the Turkish names and syllables.
// Three choices in Settings: 'cocuk' (the girl's voice, the default; a clip she has not recorded
// is played in the man's voice), 'kayit' (every clip in the man's voice) and 'turkce' (the device's voice).
// The Cezm and Şedde islets are heard only in the man's voice (set by the owner): there `onlyMan(true)` keeps
// the girl's clips out whatever the setting, so a syllable and the cezm or şedde made of it sound alike. Âyet Koyu's
// words and sûres are always Diyanet's recordings (okuma.js), whatever the setting: the Qur'an is not read by the
// device's voice. The spoken instructions (instruct: guides, games' introductions, results) are recorded in one natural
// voice (core/js/turkce-ses.js); a line without a recording is said by the device's voice.
//
// Clips play through the same Web Audio context as the game's sound cues (sounds.js
// unlocks it on every touch and sets the phone's audio session), decoded once into
// memory. Phones are strict with <audio> elements: iOS wants a touch for each new
// element and Android caps how many may exist, so an element is only the fallback.
const elifVoice = (() => {
  const recorded = { harf: {}, hece: {}, kelime: {}, yer: {}, cezm: {}, cezmOrnek: {}, tenvin: {}, tenvinOrnek: {}, sedde: {}, seddesiz: {}, seddeOrnek: {},
    med: {}, medOrnek: {}, ...window.elifRecordings };
  const child = { harf: {}, hece: {}, yer: {}, hareke: {}, tenvin: {}, med: {}, medOrnek: {}, ...recorded.cocuk };
  const MODES = ['cocuk', 'kayit', 'turkce'];
  const buffers = new Map();
  const elements = new Map();
  let source = null, element = null;
  let run = 0; // every new request cancels the sequence that was playing
  let mode = 'cocuk';
  let manOnly = false;
  try { const saved = localStorage.getItem('elif-ses'); if (MODES.includes(saved)) mode = saved; } catch {}
  // A recorded clip in the chosen voice: the girl's when she has it (and the islet is not a man's-voice one), else
  // the man's; none for 'turkce'.
  const girl = () => mode === 'cocuk' && !manOnly;
  const clip = (kind, key) => mode === 'turkce' ? null : (girl() && child[kind]?.[key]) || recorded[kind]?.[key] || null;
  const context = () => (typeof playCue === 'function' && playCue.context?.()) || null;
  const calm = { matches: false };

  // The card boxes lit while they are read (recite): put out when another reading starts or this one ends.
  let lit = null;
  function stop() {
    run++;
    lit?.(-1);
    lit = null;
    window.speechSynthesis?.cancel();
    if (typeof turkceSes !== 'undefined') turkceSes.stop();
    if (source) { source.onended = null; try { source.stop(); } catch {} source = null; }
    if (element) { element.pause(); element = null; }
  }
  function unavailable(note) {
    if (note) note.textContent = 'Bu cihazda Türkçe ses bulunamadı. Harflerin adı kartların üzerinde yazıyor.';
  }
  function turkishVoice() {
    if (!window.speechSynthesis) return null;
    const voices = speechSynthesis.getVoices();
    const voice = voices.find(item => /^tr\b/i.test(item.lang));
    return voices.length && !voice ? null : { voice };
  }
  function decode(src) {
    const audio = context();
    if (!audio) return Promise.resolve(null);
    if (!buffers.has(src)) {
      buffers.set(src, fetch(src)
        .then(response => response.ok ? response.arrayBuffer() : Promise.reject(new Error(response.status)))
        .then(data => new Promise((resolve, reject) => audio.decodeAudioData(data, resolve, reject)))
        .catch(() => { buffers.delete(src); return null; }));
    }
    return buffers.get(src);
  }
  // Steps are { text } for the Turkish voice or { src, text } for a recording that falls
  // back to reading its text. Each step starts when the one before it ends; `after` hears
  // when the last one has, with false if a step had no voice at all on this device.
  function sequence(steps, note, after) {
    stop();
    const mine = run;
    let heard = true;
    const next = i => {
      if (mine !== run) return;
      if (i >= steps.length) { after?.(heard); return; }
      const step = steps[i];
      const done = () => { if (mine === run) next(i + 1); };
      if (step.run) { step.run(); return done(); }
      // a pause, for the rhythm of a card read box by box
      if (step.wait) { setTimeout(done, calm.matches ? Math.min(step.wait, 300) : step.wait); return; }
      const say = () => {
        if (mine !== run) return;
        if (!step.src && typeof turkceSes !== 'undefined' && turkceSes.kayitli(step.text)) {
          turkceSes.say(step.text).then(() => { if (mine === run) done(); });
          return;
        }
        const tr = turkishVoice();
        if (!tr) { heard = false; unavailable(note); return done(); }
        const message = new SpeechSynthesisUtterance(step.text.replace(/ğ/g, 'g'));
        message.lang = 'tr-TR';
        if (tr.voice) message.voice = tr.voice;
        message.rate = 0.8;
        // Some phones never report the end of a sentence: the sequence goes on after a while all the same.
        let over = false;
        const end = () => { if (over) return; over = true; clearTimeout(guard); done(); };
        const guard = setTimeout(() => { if (mine === run) speechSynthesis.cancel(); end(); }, 2000 + step.text.length * 120);
        message.onend = end;
        message.onerror = event => {
          if (['interrupted', 'canceled'].includes(event.error)) return;
          heard = false;
          unavailable(note);
          end();
        };
        speechSynthesis.speak(message);
      };
      if (!step.src) return say();
      const viaElement = () => {
        if (mine !== run) return;
        if (!elements.has(step.src)) elements.set(step.src, new Audio(step.src));
        const audio = elements.get(step.src);
        element = audio;
        if (typeof turkceSes !== 'undefined' && step.src.startsWith('assets/audio/turkce/')) audio.volume = turkceSes.KISIK;
        let over = false;
        const finish = fallback => { if (!over && element === audio) { over = true; element = null; fallback(); } };
        audio.onerror = () => finish(say);
        audio.onended = () => finish(done);
        try { audio.currentTime = 0; } catch {}
        audio.play()?.catch(error => { if (error.name !== 'AbortError') finish(say); });
      };
      const audio = context();
      if (!audio) return viaElement();
      const ready = audio.state === 'running' ? null : audio.resume().catch(() => {});
      Promise.all([ready, decode(step.src)]).then(([, buffer]) => {
        if (mine !== run) return;
        if (!buffer || audio.state !== 'running') return viaElement();
        const node = audio.createBufferSource();
        node.buffer = buffer;
        node.connect(typeof turkceSes !== 'undefined' ? turkceSes.cikis(audio, step.src) : audio.destination);
        node.onended = () => { node.disconnect(); if (source === node) { source = null; done(); } };
        source = node;
        node.start();
      });
    };
    next(0);
  }
  const letterClip = i => clip('harf', i);
  const syllableClip = (i, h) => clip('hece', i + '-' + h);
  const hareke = h => elifData.harekeler[h].name.toLocaleLowerCase('tr');
  // "Be üstün", "Sin cezm", "Be iki üstün" (h: 0-2, 'cezm' or 'tenvin-0' to 'tenvin-2'; i 0 with a cezm is the
  // hemze): the girl says the letter and the mark as two clips; the man's recordings have no mark names, so
  // the device's voice says them.
  const markText = h => h === 'cezm' ? 'cezm' : h === 'sedde' ? 'şedde' : String(h).startsWith('tenvin-') ? elifData.tenvinler[h.slice(7)].name.toLocaleLowerCase('tr') : hareke(h);
  function named(i, h) {
    const hemze = (h === 'cezm' || h === 'sedde') && i === 0;
    const name = hemze ? 'Hemze' : elifData.names[i];
    const nameClip = girl() && child.harf[hemze ? 'hemze' : i];
    const markClip = girl() && child.hareke[h];
    if (nameClip && markClip) return [{ src: nameClip, text: name }, { src: markClip, text: markText(h) }];
    return [{ text: name + ' ' + markText(h) }];
  }
  // Bitişik yazılış: "Kelimenin başında / ortasında / sonunda". The example words are harekeli and read
  // syllable by syllable, so they are played as the syllables' own clips.
  const placeClip = f => clip('yer', f);
  const syllableStep = (i, h) => ({ src: syllableClip(i, h), text: elifData.readings[i][h] });
  const placeText = ['', 'Kelimenin başında', 'Kelimenin ortasında', 'Kelimenin sonunda'];
  // Cezm: the syllable in which letter i has the cezm, and Diyanet's five examples (p) in three steps (s).
  const cezmClip = i => clip('cezm', i);
  const exampleClip = (p, s) => clip('cezmOrnek', p + '-' + s);
  // Tenvin: letter i with iki üstün, iki esre or iki ötre (h 0-2), and the word at the top of tenvin cove p.
  const tenvinClip = (i, h) => clip('tenvin', i + '-' + h);
  const tenvinStep = (i, h) => ({ src: tenvinClip(i, h), text: elifData.tenvinReading(i, h) });
  // Şedde: the letter's şedde syllable (bis-se) and the same letters without it (bi-se), both made of the man's
  // clips, and the parts they are made of in the same voice, so the two are heard alike but for the şedde.
  const manClip = (kind, key) => mode === 'turkce' ? null : recorded[kind]?.[key] || null;
  const seddeStep = (i, h) => ({ src: clip('sedde', i + '-' + h), text: elifData.seddeReading(i, h) });
  // Reading a card box by box, in a steady rhythm: a short breath inside a pair (be … ben), a longer one between
  // pairs. `items` are steps and pauses (ms); before the n-th step light(n) lights its box, light(-1) puts it out.
  const PAIR = 350, NEXT = 900;
  function recite(items, light, note, after) {
    let n = 0;
    const list = [];
    for (const item of items) {
      if (typeof item === 'number') { list.push({ wait: item }); continue; }
      const k = n++;
      list.push({ run: () => { lit = light || null; light?.(k); } }, item);
    }
    sequence(list, note, heard => { lit?.(-1); lit = null; after?.(heard); });
  }
  const syllableOf = (i, h) => ({ src: syllableClip(i, h), text: elifData.readings[i][h] });
  // The steps a card can be read with (recite).
  const steps = {
    syllable: syllableOf,
    tenvin: tenvinStep,
    cezm: i => ({ src: cezmClip(i), text: elifData.cezmReadings[i] }),
    sedde: seddeStep,
    // the parts of a şedde syllable, in the man's voice like the syllable they make
    seddeParts: (i, h) => [{ src: manClip('cezm', i), text: elifData.cezmReadings[i] }, { src: manClip('hece', i + '-' + h), text: elifData.readings[i][h] }],
    cezmExample: (p, s) => ({ src: exampleClip(p, s), text: elifData.cezmExampleReadings[p][s] }),
    tenvinWord: p => ({ src: clip('tenvinOrnek', p), text: elifData.tenvinExamples[p].reading })
  };
  const seddesizStep = (i, h) => ({ src: clip('seddesiz', i + '-' + h), text: elifData.seddesizReading(i, h) });
  // Âyet Koyu: islet n's word w, and line a of sûre s (0 its Besmele). Their text is only said when a clip cannot be played.
  const kelimeStep = (n, w) => { const word = elifData.kelimeler[n]?.[w]; return { src: word?.src, text: word?.reading || '' }; };
  const ayetStep = (s, a) => ({ src: elifData.sureler[s]?.ayetler[a]?.src,
    text: elifData.sureler[s] ? elifData.sureler[s].ad + ' sûresi, ' + (a ? a + '. âyet' : 'Besmele') : '' });
  steps.kelime = kelimeStep;
  steps.ayet = ayetStep;
  // Uzatma: the letter's long syllable (bâ, bî, bû) and the word at the top of uzatma islet p, in the girl's voice when
  // she has it (her long syllables are made from her short ones where she had none: the two match).
  const medStep = (i, h) => ({ src: clip('med', i + '-' + h), text: elifData.medReading(i, h) });
  steps.med = medStep;
  steps.medWord = p => ({ src: clip('medOrnek', p), text: elifData.medExamples[p].reading });

  return {
    say: (text, note, after) => sequence([{ text }], note, after),
    // A spoken instruction for children who cannot read yet, in the voice Şevval Kılınç when the line is recorded
    // (core/js/turkce-ses.js, assets/audio/turkce/), whatever voice is chosen for the letters; else in the device's
    // Turkish voice. `after` goes on (to the letter to listen to) when it has been said, or at once on a device without one.
    instruct: (text, after) => sequence((typeof turkceSes !== 'undefined' && turkceSes.parcalar(text)) || [{ text }], null, after),
    letter: (i, note, after) => sequence([{ src: letterClip(i), text: elifData.names[i] }], note, after),
    syllable: (i, h, note, after) => sequence([{ src: syllableClip(i, h), text: elifData.readings[i][h] }], note, after),
    // An example word read syllable by syllable, right to left; `each` hears the place of the syllable
    // about to be said (and the word's length once it is over).
    word(i, f, note, after, each) {
      const { letters } = elifData.word(i, f);
      sequence(letters.flatMap((l, n) => [{ run: () => each?.(n) }, syllableStep(l.i, l.h)]), note, heard => { each?.(letters.length); after?.(heard); });
    },
    // "Be. Kelimenin başında": a harekeli letter's shape at a place in the word.
    shape: (i, h, f, note, after) => sequence([syllableStep(i, h), ...(f ? [{ src: placeClip(f), text: placeText[f] }] : [])], note, after),
    cezm: (i, note, after) => sequence([{ src: cezmClip(i), text: elifData.cezmReadings[i] }], note, after),
    // "Bi … bis": the harekeli letter, then the syllable the letter with the cezm closes (no mark names are said).
    cezmChant(i, note, after, light) {
      const { before } = elifData.cezm(i);
      recite([syllableOf(before.i, before.h), PAIR, steps.cezm(i)], light, note, after);
    },
    cezmExample: (p, s, note, after) => sequence([{ src: exampleClip(p, s), text: elifData.cezmExampleReadings[p][s] }], note, after),
    tenvin: (i, h, note, after) => sequence([tenvinStep(i, h)], note, after),
    // "Be … ben": the letter with the hareke, then with the tenvin (no mark names are said); without h, all three
    // pairs in turn, a pause between them.
    tenvinChant(i, h, note, after, light) {
      recite((h === undefined ? [0, 1, 2] : [h]).flatMap((k, n) => [...(n ? [NEXT] : []), syllableOf(i, k), PAIR, tenvinStep(i, k)]), light, note, after);
    },
    sedde: (i, h, note, after) => sequence([seddeStep(i, h)], note, after),
    seddesiz: (i, h, note, after) => sequence([seddesizStep(i, h)], note, after),
    // "Bis … se … bisse": how the şedde syllable is made, then the syllable (no mark names are said).
    seddeChant(i, h, note, after, light) {
      const [closing, syllable] = steps.seddeParts(i, h);
      recite([closing, PAIR, syllable, PAIR, seddeStep(i, h)], light, note, after);
    },
    med: (i, h, note, after) => sequence([medStep(i, h)], note, after),
    // "Be … bâ": the letter with the hareke, then long (no mark names are said); without h, all three pairs in turn.
    medChant(i, h, note, after, light) {
      recite((h === undefined ? [0, 1, 2] : [h]).flatMap((k, n) => [...(n ? [NEXT] : []), syllableOf(i, k), PAIR, medStep(i, k)]), light, note, after);
    },
    medExample: (p, note, after) => sequence([steps.medWord(p)], note, after),
    kelime: (n, w, note, after) => sequence([kelimeStep(n, w)], note, after),
    ayet: (s, a, note, after) => sequence([ayetStep(s, a)], note, after),
    // A whole sûre, line by line, its Besmele first; light(n) lights line n while it is read.
    sure(s, light, note, after) {
      const lines = elifData.sureler[s]?.ayetler || [];
      recite(lines.flatMap((_, a) => [...(a ? [700] : []), ayetStep(s, a)]), light, note, after);
    },
    // Fetch an Âyet Koyu step's clips ahead: an islet's words, or a sûre's lines.
    preloadOkuma(part, n) {
      const list = part === 'kelime' ? elifData.kelimeler[n] || [] : elifData.sureler[n]?.ayetler || [];
      for (const item of list) if (item.src) decode(item.src);
    },
    seddeExample: (p, note, after) => sequence([{ src: clip('seddeOrnek', p), text: elifData.seddeExamples[p].reading }], note, after),
    // The three steps at the top of tenvin cove p (s: 0 the last letter with its hareke, 1 with its tenvin, 2 the word).
    tenvinExample(p, s, note, after) {
      const { i, h, reading } = elifData.tenvinExamples[p];
      sequence([s === 0 ? { src: syllableClip(i, h), text: elifData.readings[i][h] } : s === 1 ? tenvinStep(i, h) :
        { src: clip('tenvinOrnek', p), text: reading }], note, after);
    },
    // "Be … bi … bu": a letter's three syllables, with no mark names (the cards of the Harekeler and Bitişik steps).
    syllables: (i, note, after, light) => recite([syllableOf(i, 0), NEXT, syllableOf(i, 1), NEXT, syllableOf(i, 2)], light, note, after),
    // A card read box by box: steps (voice.steps) and pauses (voice.PAIR inside a pair, voice.NEXT between pairs).
    recite, steps, PAIR, NEXT,
    // "Be üstün be, be esre bi, be ötre bu": the way the harekes are chanted in class (Harekelerle tanış).
    chant(i, h, note) {
      const steps = [];
      for (const k of h === undefined ? [0, 1, 2] : [h]) {
        steps.push(...named(i, k), { src: syllableClip(i, k), text: elifData.readings[i][k] });
      }
      sequence(steps, note);
    },
    stop,
    // Fetch and decode a cove's clips ahead of time, so the first tap plays at once.
    // Harf Yağmuru only says letter names, so it leaves the syllables out; a bitişik cove (joined)
    // also wants the syllables of its example words and the three places, a cezm cove (cezm) its cezm
    // syllables and the syllables they start with, a tenvin cove (tenvin) the letters' tenvins, an uzatma cove (med) their
    // long syllables.
    preload(letters, namesOnly = false, joined = false, cezm = false, tenvin = false, sedde = false, med = false) {
      if (med) for (const i of letters) for (const h of [0, 1, 2]) if (clip('med', i + '-' + h)) decode(clip('med', i + '-' + h));
      if (sedde) for (const i of letters) for (const h of [0, 1, 2]) {
        for (const src of [clip('sedde', i + '-' + h), clip('seddesiz', i + '-' + h)]) if (src) decode(src);
      }
      if (tenvin) for (const i of letters) for (const h of [0, 1, 2]) if (tenvinClip(i, h)) decode(tenvinClip(i, h));
      if (joined) for (const f of [1, 2, 3]) if (placeClip(f)) decode(placeClip(f));
      if (girl() && !namesOnly) for (const src of Object.values(child.hareke)) decode(src);
      if (cezm) for (const i of letters) {
        const { before } = elifData.cezm(i);
        for (const src of [cezmClip(i), syllableClip(before.i, before.h)]) if (src) decode(src);
      }
      for (const i of letters) {
        if (letterClip(i)) decode(letterClip(i));
        if (joined) for (const f of [1, 2, 3]) for (const l of elifData.word(i, f).letters) if (syllableClip(l.i, l.h)) decode(syllableClip(l.i, l.h));
        if (!namesOnly) for (const h of [0, 1, 2]) if (syllableClip(i, h)) decode(syllableClip(i, h));
      }
    },
    hasRecordings: () => Object.keys(recorded.harf).length + Object.keys(recorded.hece).length > 0,
    credit: () => [mode === 'cocuk' ? recorded.cocukCredit : '', recorded.credit].filter(Boolean).join(' '),
    mode: () => mode,
    // The Cezm and Şedde islets: only the man's recordings (game.js turns it on there and off on the map).
    onlyMan(on) { manOnly = !!on; },
    // Settings: how the chosen voice sounds ("be üstün be"), wherever Settings was opened from.
    sample() {
      const keep = manOnly;
      manOnly = false;
      this.chant(1, 0);
      manOnly = keep;
    },
    setMode(next) {
      mode = MODES.includes(next) ? next : 'cocuk';
      try { localStorage.setItem('elif-ses', mode); } catch {}
    }
  };
})();
