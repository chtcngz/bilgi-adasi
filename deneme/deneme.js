// Deneme Odası: Elif Ba Adası için önerilen oyunların ilk, oynanabilir taslakları.
// Oyuncu profili, yıldız ya da ilerleme kullanmaz, hiçbir şey saklamaz. Harf ve hece sesleri oyunun
// kayıtlarından (elifVoice), Hece Treni'nin kelime kayıtları ve uzun (medli) heceler deneme/ses/ klasöründen gelir.
// Oyuna giren bir taslak buradan çıkarılır (OYUN-ONERILERI.md).
(() => {
  const { glyphs, names, syllable, coves, coveLetters, LETTER_COVES } = elifData;
  const V = elifVoice;
  const lab = $('lab');
  const turtleSvg = id => elifArt.turtle(id);
  function shuffled(items) {
    const r = [...items];
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  }
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; };
  const ar = (text, cls = '') => '<b lang="ar" dir="rtl" class="ar ' + cls + '">' + text + '</b>';
  const later = [];
  const wait = (ms, fn) => { const t = setTimeout(fn, ms); later.push(t); return t; };
  function clearLater() { while (later.length) clearTimeout(later.pop()); }
  // What a game must undo when it is left (the Papağan's microphone).
  const leaving = [];
  const onLeave = fn => leaving.push(fn);
  function leave() {
    stopAll(); clearLater();
    while (leaving.length) try { leaving.pop()(); } catch {}
  }

  /* ---------- Ses: oyunun kayıtları ve deneme/ses/ ---------- */
  const cache = new Map();
  let clipRun = 0, clipNode = null, clipEl = null;
  function stopClip() {
    clipRun++;
    if (clipNode) { clipNode.onended = null; try { clipNode.stop(); } catch {} clipNode = null; }
    if (clipEl) { clipEl.pause(); clipEl = null; }
  }
  function stopAll() { stopClip(); V.stop(); }
  // A clip decoded once into memory (the Papağan's engine reads the same buffers).
  function decoded(src) {
    const ctx = playCue.context?.();
    if (!ctx) return Promise.resolve(null);
    if (!cache.has(src)) cache.set(src, fetch(src).then(r => r.ok ? r.arrayBuffer() : Promise.reject())
      .then(b => new Promise((res, rej) => ctx.decodeAudioData(b, res, rej))).catch(() => { cache.delete(src); return null; }));
    return cache.get(src);
  }
  // src: a clip's address, or an AudioBuffer (the child's voice in the Papağan).
  function playClip(src, then) {
    V.stop(); stopClip();
    const mine = clipRun;
    const next = guarded(then, 6000);
    const done = () => { if (mine === clipRun) next?.(); };
    const ctx = playCue.context?.();
    const buffer = typeof src === 'string' ? null : src;
    const viaElement = () => {
      if (buffer) return done();
      const a = new Audio(src); clipEl = a;
      a.onended = done; a.onerror = done;
      a.play()?.catch(done);
    };
    if (!ctx) return viaElement();
    Promise.all([ctx.state === 'running' ? null : ctx.resume().catch(() => {}), buffer || decoded(src)]).then(([, buf]) => {
      if (mine !== clipRun) return;
      if (!buf || ctx.state !== 'running') return viaElement();
      const n = ctx.createBufferSource();
      n.buffer = buf; n.connect(ctx.destination);
      n.onended = () => { n.disconnect(); if (clipNode === n) { clipNode = null; done(); } };
      clipNode = n; n.start();
    });
  }
  // Ses hiç çalınamazsa (cihazda Türkçe ses yoksa) oyun beklemede kalmasın: en geç birkaç saniye sonra devam edilir.
  function guarded(then, ms = 3000) {
    if (!then) return undefined;
    let over = false;
    const go = () => { if (!over) { over = true; then(); } };
    wait(ms, go);
    return go;
  }
  const sayLetter = (i, then) => { stopClip(); V.letter(i, null, guarded(then)); };
  const saySyllable = (i, h, then) => { stopClip(); V.syllable(i, h, null, guarded(then)); };
  const sayText = (text, then) => { stopClip(); V.say(text, null, guarded(then)); };
  // A spoken instruction, in the device's Turkish voice: the children cannot read yet.
  const instruct = (text, then) => { stopClip(); V.instruct(text, guarded(then, 2600 + text.length * 120)); };

  const clips = {
    kelime: ['خَلَقَ', 'فَتَحَ', 'دَخَلَ', 'شَجَرَ', 'جَعَلَ', 'تَرَكَ', 'ثَمَرَ', 'بَلَغَ', 'نَزَلَ', 'كَسَبَ']
  };
  const wordClip = w => 'deneme/ses/kelime-' + clips.kelime.indexOf(w) + '.mp3';
  // Uzatma (med), the Papağan's long syllables: Diyanet's, from the lessons Fetha'nın, Kesra'nın and Damme'nin
  // Uzatılması (deneme/ses/uzun/NN-H.mp3, sources in kaynak.json there).
  const longClip = (i, h) => 'deneme/ses/uzun/' + String(i).padStart(2, '0') + '-' + h + '.mp3';
  // An elif after the üstün, a ye after the esre, a vav after the ötre (بَا بِي بُو). Diyanet writes the long esre with a
  // vertical esre (ب۪ى), but that mark (U+06EA) breaks the letter in common phone fonts, so the plain spelling is used.
  const longText = (i, h) => h === 0 ? (i === 0 ? 'ءَا' : glyphs[i] + 'َا') : h === 1 ? glyphs[i] + 'ِي' : glyphs[i] + 'ُو';
  const sayLong = (i, h, then) => playClip(longClip(i, h), then);


  /* ---------- Ortak parçalar ---------- */
  // Kaplumbağa ve konuşma balonu; balona dokununca yönerge tekrar okunur.
  function guide(id) {
    const box = el('div', 'lab-guide');
    box.innerHTML = '<div class="lab-turtle">' + turtleSvg('lab-' + id) + '</div><button type="button" class="lab-bubble" data-cue>' +
      elifArt.speaker + '<span></span></button>';
    const bubble = box.querySelector('.lab-bubble');
    let again = null;
    bubble.onclick = () => again?.();
    return {
      box,
      set(text, replay) { bubble.querySelector('span').innerHTML = text; again = replay || null; bubble.classList.toggle('mute', !replay); },
      mood(name) {
        const t = box.querySelector('.lab-turtle');
        t.classList.remove('happy', 'sad'); void t.offsetWidth;
        if (name) t.classList.add(name);
      },
      talk(on) { box.classList.toggle('talk', on); }
    };
  }
  function dotsRow(total) {
    const row = el('ol', 'lab-steps');
    row.innerHTML = Array.from({ length: total }, () => '<li></li>').join('');
    return { row, mark(n) { Array.from(row.children).forEach((li, k) => { li.className = k < n ? 'got' : k === n ? 'now' : ''; }); } };
  }
  function finale(screen, text, again) {
    const box = el('div', 'lab-finale', '<div class="lab-trophy">🏆</div><h2>' + text + '</h2>');
    const replay = el('button', 'lab-primary', '🔁 Tekrar oyna'); replay.onclick = again;
    const home = el('button', 'lab-secondary', '🏠 Deneme Odası'); home.onclick = showHub;
    box.append(replay, home);
    screen.append(box);
    playCue('victory');
    fx.confetti(document.body, { count: 110 });
  }
  const replayOf = id => () => openGame(games.find(g => g.id === id));


  /* ---------- Oyun listesi ---------- */
  // Oyuna girenler denemeden çıkarıldı: Akvaryum (0.16.0), Harf Bukalemunu (0.32.0), Kabuk Hafızası (0.83.0). Nokta Ustası,
  // Taş Atlama ve Kumda Yaz denendi, bırakıldı; Kısa mı Uzun mu?, Fil mi Kuş mu?, Harekeyi Giydir, İlk Harf Albümüm ve
  // Harf Büyüteci de (0.144.0). `fresh`: 0.96.0'da gelen yeni fikirler, odada önde ve “Yeni” işaretli.
  // `intro` oyunun ne olduğu: Elif Ba'daki gibi kendiliğinden söylenmez, yalnızca 🐢💬 düğmesine dokununca söylenir.
  const games = [
    {
      id: 'ayet', icon: '📖', title: 'Âyet Okuma', fresh: true, where: 'Kelime ve âyet · Fâtiha',
      intro: 'Âyet okuma. Kaplumbağa okurken kelimeler sırayla parlar, sen takip et. Sonra sen oku. Eksik kelimeyi bul, kelimeleri sırayla diz.',
      idea: ['Âyet Koyu için yeni öğretim şekli (OYUN-ONERILERI.md, 📖), Fâtiha ile. Harf ve tenvin koylarındaki gibi yazılanlar arasından duyduğunu bulmak âyette işe yaramadı: çocuk okumuyor, satırın şekline bakıyordu. Burada önce takip ediyor, sonra kendisi okuyor.',
        '🐢 Takip: Diyanet okurken âyetin her kelimesi okunduğu anda parlıyor, kaplumbağa kelimenin üstünde yürüyor. 🗣️ Sen oku: parlayan kelimeyi çocuk sesli okuyup ona dokunuyor, sıradaki parlıyor; âyet bitince Diyanet’in okuyuşu çalıyor, kendi okuduğuyla karşılaştırıyor. Bir kelimeye dokununca yalnızca o kelime okunuyor. En sonda bütün sûre.',
        '🧩 Eksik Kelime: âyetin bir kelimesi boş; üç karttan doğrusu boşluğa sürükleniyor (ya da dokunuluyor). Kartlar aynı harflerden, yalnızca hareke, şedde ya da cezmle ayrılıyor: şekle bakarak tahmin işe yaramıyor, işaretleri okumak gerekiyor. Yanlışta doğru kelime âyetin içinden okunuyor. Sonra üç âyette iki boşluk.',
        '🧱 Yapboz: âyetin kelimeleri karışık; dinleyerek sağdan sola sırayla diziliyor.',
        'Kelimelerin kayıttaki yeri otomatik bir tahmin (Diyanet kelimeler arasında durmadan okuyor): yanlış parlayan bir kelime olursa ⏱ Kelime zamanları bölümünde âyeti dinlerken her kelimede dokunarak düzeltilebilir; bu cihazda saklanır, 📋 ile kopyalanıp gönderilir.'],
      start: startAyet
    },
    {
      id: 'papagan', icon: '🦜', title: 'Papağan', fresh: true, where: 'Bütün bölümler · İngilizce Koyu',
      intro: 'Papağan oyunu. Önce kaplumbağayı dinle, sonra mikrofona dokun ve sen de söyle. Papağan seni dinler; doğru söylersen sevinir.',
      idea: ['Bütün oyunlar duyduğunu bulmayı çalıştırıyor; Elif Ba’nın amacı ise sesli okumak. Bu oyunda çocuk kendisi söylüyor: kaplumbağayı dinliyor, 🎤 düğmesine dokunup söylüyor; papağan sesini dinleyip kayıtlarla karşılaştırıyor.',
        'Papağan motoru: gelen ses temizleniyor (uğultu ve odanın gürültüsü alınıyor, baştaki ve sondaki sessizlik kesiliyor), sonra kartın kayıtlarıyla (kız ve erkek sesi; İngilizcede iki ses ve yavaş okunuşu) ve 16 başka kartın kayıtlarıyla karşılaştırılıyor. Çocuğun sesi kayıtlardan incedir, telefonun mikrofonu başkadır; bu yüzden ses birkaç ses perdesinde ölçülüyor ve puan, kartın öteki kartlardan ne kadar daha yakın olduğu.',
        'Papağanın yanındaki halka 100 üzerinden benzerliğe kadar doluyor, ortasında sayı yazıyor; geçtiyse yeşil, geçmediyse kırmızı. Telaffuzun kusursuz olması gerekmiyor: benzerlik eşiği geçerse kart geçiyor (papağan sevinir, iki sesi de tekrar eder), geçmezse kaplumbağa bir daha söylüyor. Üç denemeden sonra sıradaki kart yine açılıyor. Çocuk sustuğunda dinleme kendiliğinden bitiyor.',
        'Kayıt cihazdan çıkmıyor, hiçbir yere gönderilmiyor ve saklanmıyor. 🔧 Test bölümü büyükler için: motor (ses karşılaştırma; cihazda Whisper, ilk seçilişte ~36 MB bir kez iner; tarayıcı tanıması, ses Google’a ya da Apple’a gider), benzerlik, eşik, ham ve temiz ses, kaydı WAV olarak indirme. Harf, hece, uzun hece ve İngilizce kelime için dört sekme var.'],
      start: startParrot
    },
    {
      id: 'yunus', icon: '🐬', title: 'Yunus Şarkısı', fresh: true, where: 'Harfler · mola oyunu',
      intro: 'Yunus şarkısı. Yunuslar harfleri sırayla söyler, sen de aynı sırayla dokun. Şarkı her seferinde uzar.',
      idea: ['Dört yunusun başında bir koyun dört harfi var. Yunuslar sırayla zıplayıp harflerini söylüyor; çocuk aynı sırayla yunuslara dokunuyor. Şarkı 2 harfle başlıyor, her seferinde bir harf uzuyor (2, 3, 4, 5).',
        'Sesleri sırayla aklında tutmak kelime okumanın temeli: هَلَكَ okunurken üç hece sırayla akılda kalmalı. Oyun bunu harflerle, oyun gibi çalıştırıyor.',
        'Yanlışta doğru yunus parlayıp zıplıyor, şarkı baştan bir daha söyleniyor; can yok.',
        'Yeni kayıt gerekmiyor. Her koyun harfleriyle ya da harekeli hecelerle oynanabilir; İngilizce Koyu’nda kelimelerle de olur.'],
      start: startDolphins
    },
    {
      id: 'fener', icon: '🔦', title: 'Fenerle Ara', fresh: true, where: 'Harfler · Bitişik yazılış',
      intro: 'Fenerle ara. Gece denizin dibinde harfler saklandı. Parmağını gezdir, fenerle ara, duyduğun harfi bul.',
      idea: ['Ekran gece denizi gibi karanlık; harfler kumun üstüne saklanmış. Çocuk parmağını gezdirdikçe bir fener ışığı onu izliyor ve ışığın altındaki harfler görünüyor. Kaplumbağa bir harf söylüyor, çocuk onu bulunca dokunuyor.',
        'Karanlıkta rastgele dokunmak işe yaramıyor: ilk dokunuş yalnızca ışık tutuyor, harf ancak görünürken seçilebiliyor. Bu yüzden çocuk harflere tek tek bakıyor.',
        'Aralarında hep noktadaş eşleri var (ب ت ث): harfi yalnızca şeklinden değil noktasından da tanımak gerekiyor. Yanlış harf adını söylüyor; doğru bulununca deniz aydınlanıyor.',
        'Yeni kayıt gerekmiyor. Bitişik yazılışta şekillerle, İngilizce Koyu’nda resimlerle (karanlık odada “Find the ball!”) de oynanabilir.'],
      start: startTorch
    },
    {
      id: 'tren', icon: '🚂', title: 'Hece Treni', tag: 'Kelime okumaya köprü', where: 'Cezm · Kelime ve âyet',
      lead: 'Kelimenin hece vagonlarını sağdan sola lokomotife tak, tren kalksın.',
      idea: ['Kaplumbağa bir kelime okuyor, örneğin خَلَقَ. Çocuk hece vagonlarını doğru sırayla, sağdan sola lokomotife takıyor. Tren kalkınca kelimenin Diyanet kaydı çalıyor.',
        'Okuma yönünü (sağdan sola) oyunla öğretiyor. Elifba\'da çocukların takıldığı yerlerden biri de bu.',
        'Arşivde zaten kelime kayıtları var: Fetha uygulamasında فَتَحَ, خَلَقَ, دَخَلَ, شَجَرَ gibi yaklaşık 100 kelime; Cezm dersinde de وِرَ → وِرْ → وِرْدًا gibi adım adım kayıtlar.',
        'İleride Cezm ve "Kelime ve âyet" bölümlerinin oyunu olur.'],
      start: startTrain
    },
    {
      id: 'kolye', icon: '📿', title: 'İnci Kolye', tag: 'Yeni fikir', where: 'Harfler · koy sonu',
      lead: 'Koyun dört harfini Elif Ba sırasıyla ipe diz, kolyeyi tamamla.',
      idea: ['Her koyun dört harfi, Elif Ba sırasıyla bir inci kolyeye diziliyor. İpin başında bir önceki koyun son harfi duruyor (örneğin د), çocuk sıradaki inciyi (ذ) bulup takıyor.',
        'Elif Ba sırası derste ezberlenir ve çocuklar harfleri sırayla sayarak hatırlar; oyun bu sırayı koylarla birlikte öğretir.',
        'Aralarına başka koylardan iki "şaşırtmaca" inci karışıyor. Her inciye dokununca adı okunur; kolye tamamlanınca dört harf sırayla okunur.',
        'Yeni kayıt gerekmiyor. Her koyun Harfler adımının sonuna ya da Cam Köprü\'den önceye küçük bir bulmaca olarak eklenebilir.'],
      start: startNecklace
    }
  ];

  /* ---------- Ana sayfa ---------- */
  function showHub() {
    leave();
    document.title = 'Deneme Odası · Bilgi Adası';
    lab.className = 'lab-hub';
    lab.innerHTML = '<div class="lab-intro"><h1>Deneme <em>Odası</em></h1></div>';
    const grid = el('div', 'lab-grid');
    // The new ideas first, then the older ones.
    const ordered = [...games.filter(g => g.fresh), ...games.filter(g => !g.fresh)];
    for (const game of ordered) {
      const card = el('button', 'lab-card' + (game.fresh ? ' is-fresh' : ''));
      card.innerHTML = '<span class="lab-card-icon" aria-hidden="true">' + game.icon +
        '</span><span class="lab-card-text">' + (game.fresh ? '<small>✨ Yeni</small>' : '') + '<strong>' + game.title + '</strong>' +
        (game.where ? '<em>' + game.where + '</em>' : '') + '</span><span class="lab-go" aria-hidden="true">▶</span>';
      card.onclick = () => openGame(game);
      grid.append(card);
    }
    lab.append(grid);
    scrollTo(0, 0);
  }

  function openGame(game) {
    leave();
    document.title = game.title + ' · Deneme Odası';
    lab.className = 'lab-play lab-' + game.id;
    lab.replaceChildren();
    const bar = el('div', 'lab-bar');
    const back = pictureButton('Odaya dön', '🏠', 'lab-back');
    back.onclick = showHub;
    bar.append(back, el('h1', '', game.icon + ' ' + game.title));
    if (game.intro) {
      // What the game is about is said only when asked (🐢💬), as in Elif Ba Adası.
      const info = pictureButton('Bu oyun ne?', '🐢💬', 'lab-info');
      info.onclick = () => instruct(game.intro);
      bar.append(info);
    }
    const screen = el('div', 'lab-screen');
    lab.append(bar);
    if (game.idea) {
      const idea = el('details', 'lab-idea', '<summary>💡 Öneri</summary><ul>' + game.idea.map(text => '<li>' + text + '</li>').join('') + '</ul>');
      lab.append(idea);
    }
    lab.append(screen);
    scrollTo(0, 0);
    game.start(screen);
  }

  /* =========================================================
     Hece Treni
     ========================================================= */
  // Bir kelimeyi harf + hareke hecelerine böler.
  function syllables(word) {
    const parts = [];
    for (const ch of word) {
      if (/[ً-ْ]/.test(ch) && parts.length) parts[parts.length - 1] += ch;
      else parts.push(ch);
    }
    return parts.map(text => ({ text, i: glyphs.indexOf(text[0]) }));
  }
  function startTrain(screen) {
    const g = guide('tren');
    const words = shuffled(clips.kelime).slice(0, 5);
    const steps = dotsRow(words.length);
    const track = el('div', 'train-track');
    const yard = el('div', 'train-yard');
    const note = el('p', 'lab-note', '⬅ Arapça <b>sağdan sola</b> okunur: ilk hece lokomotifin hemen arkasına takılır.');
    const actions = el('div', 'lab-actions');
    const again = el('button', 'lab-secondary', '🔊 Kelimeyi dinle');
    actions.append(again);
    screen.append(g.box, steps.row, track, yard, actions, note);
    let n = 0, parts, at, busy;
    const word = () => words[n];
    const sayWord = then => { g.talk(true); playClip(wordClip(word()), () => { g.talk(false); then?.(); }); };
    again.onclick = () => sayWord();
    function draw() {
      steps.mark(n);
      parts = syllables(word());
      at = 0; busy = false;
      track.classList.remove('go');
      // Sağda lokomotif, solunda boş vagon yerleri (dir=rtl).
      track.innerHTML = '<div class="train" dir="rtl"><span class="loco" aria-hidden="true">🚂</span>' +
        parts.map(() => '<span class="slot"></span>').join('') + '</div><div class="rails"></div>';
      yard.innerHTML = '';
      shuffled(parts.map((p, k) => ({ ...p, k }))).forEach(p => {
        const w = el('button', 'wagon', ar(p.text));
        w.type = 'button'; w.dataset.cue = '';
        w.onclick = () => tap(p, w);
        yard.append(w);
      });
      g.mood();
      g.set('Kelimeyi dinle, vagonları sırayla tak.', () => sayWord());
      wait(400, () => sayWord());
    }
    function tap(p, w) {
      if (busy || w.disabled) return;
      saySyllable(p.i, 0);
      if (p.text !== parts[at].text) {
        playCue('oops'); g.mood('sad'); fx.bump(w, 'lab-shake');
        g.set('Bu sıradaki hece değil. Kelimeyi bir daha dinle.', () => sayWord());
        return;
      }
      w.disabled = true; w.classList.add('used');
      const slot = track.querySelectorAll('.slot')[at];
      slot.innerHTML = ar(p.text);
      slot.classList.add('on');
      playCue('key');
      at++;
      if (at < parts.length) { g.mood('happy'); g.set('Güzel! Sıradaki vagon hangisi?', () => sayWord()); return; }
      busy = true;
      g.set('Tren hazır! ' + ar(word()), () => sayWord());
      wait(500, () => {
        playCue('correct');
        sayWord(() => {
          track.classList.add('go');
          playCue('start');
          wait(1800, () => {
            n++;
            if (n < words.length) draw();
            else { steps.mark(words.length); finale(screen, 'Beş treni de yola çıkardın!', replayOf('tren')); }
          });
        });
      });
    }
    draw();
  }

  /* =========================================================
     İnci Kolye
     ========================================================= */
  function startNecklace(screen) {
    const g = guide('kolye');
    const steps = dotsRow(LETTER_COVES); // the coves of the letters, not those of bitişik yazılış
    const title = el('h2', 'neck-title');
    const string = el('div', 'neck-string');
    const tray = el('div', 'neck-tray');
    const note = el('p', 'lab-note', 'İnciler sağdan sola, Elif Ba sırasıyla dizilir. İnciye dokununca adını duyarsın.');
    screen.append(g.box, steps.row, title, string, tray, note);
    let k = 0, at = 0, busy = false, letters = [];
    const chain = (list, then, n = 0) => n < list.length ? sayLetter(list[n], () => wait(120, () => chain(list, then, n + 1))) : then?.();
    function draw() {
      busy = false;
      at = 0;
      steps.mark(k);
      letters = coveLetters(k);
      const start = k > 0 ? letters[0] - 1 : null;
      title.textContent = (k + 1) + '. ' + coves[k];
      string.innerHTML = '<i class="neck-cord"></i>' + (start !== null ? '<span class="pearl start">' + ar(glyphs[start]) + '</span>' : '<span class="pearl clasp">🪝</span>') +
        letters.map(() => '<span class="pearl empty"></span>').join('');
      const others = shuffled([...Array(28).keys()].filter(i => !letters.includes(i) && i !== start)).slice(0, 2);
      tray.innerHTML = '';
      shuffled([...letters, ...others]).forEach(i => {
        const b = el('button', 'pearl loose', ar(glyphs[i]));
        b.type = 'button'; b.dataset.cue = '';
        b.onclick = () => pick(i, b);
        tray.append(b);
      });
      const ask = () => start !== null
        ? (g.talk(true), sayLetter(start, () => g.talk(false)))
        : (g.talk(true), sayText('Elif', () => g.talk(false)));
      g.mood();
      g.set(start !== null ? '<b>' + names[start] + '</b> harfinden sonra hangisi gelir? Kolyeyi tamamla!' : 'Elif Ba <b>Elif</b> ile başlar. Kolyeyi tamamla!', ask);
      wait(300, ask);
    }
    function pick(i, b) {
      if (busy || b.disabled) return;
      sayLetter(i);
      if (i !== letters[at]) {
        playCue('oops'); g.mood('sad'); fx.bump(b, 'lab-shake');
        const before = at ? letters[at - 1] : k > 0 ? letters[0] - 1 : null;
        g.set(before !== null ? '<b>' + names[before] + '</b> harfinden sonra bu gelmez. Bir daha düşün!' : 'Elif Ba bununla başlamaz. Bir daha düşün!', null);
        return;
      }
      b.disabled = true; b.classList.add('used');
      const spot = string.querySelectorAll('.pearl.empty')[0];
      spot.className = 'pearl on';
      spot.innerHTML = ar(glyphs[i]);
      playCue('key'); g.mood('happy');
      at++;
      if (at < letters.length) { g.set('Güzel! Sonra hangisi?', null); return; }
      busy = true;
      g.set('Kolye tamam! Dinle: ' + letters.map(x => ar(glyphs[x], 'small')).reverse().join(' '), () => chain(letters));
      wait(400, () => chain(letters, () => {
        playCue('correct');
        fx.burst(string, { count: 14, symbols: ['✦', '•', '○'] });
        wait(1200, () => {
          k++;
          if (k < LETTER_COVES) draw();
          else { steps.mark(LETTER_COVES); finale(screen, 'Yedi koyun kolyesi tamam: 28 harf sırayla!', replayOf('kolye')); }
        });
      }));
    }
    draw();
  }

  function pictureButton(label, content, cls = '') {
    const button = el('button', 'picture-button ' + cls, content);
    button.type = 'button';
    button.setAttribute('aria-label', label);
    return button;
  }

  /* =========================================================
     Yeni: Papağan (söyle, papağan dinlesin)
     ========================================================= */
  // The child hears the turtle, taps 🎤 and says it. papaganMotoru (papagan-motoru.js) cleans the voice and compares it
  // with the item's recordings (Elif Ba: the girl's and the man's, the long syllables only Diyanet's; English: its two
  // voices and the slow one) and with RIVALS other items' recordings. Near enough, the parrot is glad and says both
  // voices again, and the next card opens; otherwise the turtle says it once more. After TRIES tries the next card opens
  // anyway (its dot stays red). The 🔧 Test panel is for the grown-ups who try the engine: the score and why, the pass
  // mark, the voice as it came and as it was cleaned, and the recording as a WAV file. Nothing is sent or kept.
  const PARROT_WORDS = [['cat', '🐱'], ['dog', '🐶'], ['fish', '🐟'], ['bird', '🐦'], ['rabbit', '🐰'], ['zebra', '🦓'],
    ['giraffe', '🦒'], ['apples', '🍎'], ['bananas', '🍌'], ['cake', '🎂'], ['milk', '🥛'], ['book', '📖'], ['chair', '🪑'],
    ['clock', '🕐'], ['house', '🏠'], ['umbrella', '☂️'], ['red', '🔴'], ['blue', '🔵'], ['green', '🟢'], ['yellow', '🟡'],
    ['one', '1️⃣'], ['two', '2️⃣'], ['three', '3️⃣'], ['hello', '👋']];
  // An English word's recordings: the island's voice, the same slowly, and the answer voice.
  function englishClips(w) {
    const K = window.ingilizceKayitlar || {}, B = window.ingilizceKayitlarB || {}, v = '.mp3?v=' + (window.ingilizceKayitlarSurum || 1);
    const base = 'assets/audio/ingilizce/';
    return [K[w] && base + K[w] + v, K[w] && base + K[w] + '-y' + v, B[w] && base + B[w] + '-b' + v].filter(Boolean);
  }
  function startParrot(screen) {
    const COUNT = 8, TRIES = 3, RIVALS = 16;
    const E = papaganMotoru;
    const R = window.elifRecordings || {}, G = R.cocuk || {};
    const letters = [...Array(28).keys()];
    const words = PARROT_WORDS.filter(([w]) => englishClips(w).length >= 2);
    const others = (list, not) => shuffled(list.filter(x => x !== not));
    // Elif Ba is compared on the raw cepstra (a syllable is mostly its vowel), English with their mean taken away.
    const syllableRivals = (it, long) => [...[0, 1, 2].filter(h => h !== it.h).map(h => ({ i: it.i, h, long })),
      ...others(letters, it.i).slice(0, RIVALS - 2).map(i => ({ i, h: it.h, long }))];
    const kinds = [
      { label: ar('ا'), norm: 'none', deck: () => shuffled(letters).slice(0, COUNT).map(i => ({ i })),
        rivals: it => others(letters, it.i).slice(0, RIVALS).map(i => ({ i })) },
      { label: ar('بَ'), norm: 'none', deck: () => shuffled(letters).slice(0, COUNT).map((i, n) => ({ i, h: n % 3 })),
        rivals: it => syllableRivals(it) },
      { label: ar('بَا'), norm: 'none', deck: () => shuffled(letters).slice(0, COUNT).map((i, n) => ({ i, h: n % 3, long: true })),
        rivals: it => syllableRivals(it, true) },
      { label: '<b lang="en">ABC</b>', norm: 'cmn', deck: () => shuffled(words).slice(0, COUNT).map(([w, emo]) => ({ w, emo })),
        rivals: it => others(words.map(x => x[0]), it.w).slice(0, RIVALS).map(w => ({ w })) }
    ];
    const clipsOf = it => (it.w ? englishClips(it.w) : it.long ? [longClip(it.i, it.h)] : it.h === undefined ?
      [G.harf?.[it.i], R.harf?.[it.i]] : [G.hece?.[it.i + '-' + it.h], R.hece?.[it.i + '-' + it.h]]).filter(Boolean);
    const nameOf = it => it.w || (it.long ? 'uzun-' : it.h === undefined ? 'harf-' : 'hece-') + it.i + (it.h === undefined ? '' : '-' + it.h);
    // The recordings, cleaned and measured once (papaganMotoru.ornek), while the card is being looked at.
    const refs = new Map();
    const refOf = src => { if (!refs.has(src)) refs.set(src, decoded(src).then(b => b && E.ornek(b)).catch(() => null)); return refs.get(src); };
    const refsOf = it => Promise.all(clipsOf(it).map(refOf)).then(list => list.filter(Boolean));

    let kind = kinds[1], items = [], at = 0, told = false, tries = 0, rivals = [], card = 0, busy = false;
    let stream = null, listener = null, childVoice = null, last = null, wavUrl = null, esik = E.ayarlar.esik;
    const results = [];
    const g = guide('papagan');
    const tabs = el('div', 'lab-tabs');
    const steps = dotsRow(COUNT);
    const stage = el('div', 'parrot-stage');
    const show = el('button', 'parrot-card');
    show.type = 'button'; show.dataset.cue = '';
    show.setAttribute('aria-label', 'Kaplumbağayı dinle');
    const bird = el('div', 'parrot-bird', '<span aria-hidden="true">🦜</span><i class="parrot-level" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></i>');
    // The similarity ring: it fills to the score out of 100 while the number in it counts up; green when the card is
    // passed, red when not. The notch is the pass mark.
    const ring = el('div', 'parrot-ring', '<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="ring-track" cx="60" cy="60" r="50"/>' +
      '<circle class="ring-fill" cx="60" cy="60" r="50" pathLength="100"/><circle class="ring-mark" cx="60" cy="60" r="50" pathLength="100"/></svg><b>–</b>');
    ring.setAttribute('role', 'img');
    stage.append(show, bird, ring);
    const controls = el('div', 'parrot-controls');
    const teacher = pictureButton('Kaplumbağayı dinle', '🐢🔊', 'parrot-teacher');
    const micButton = pictureButton('Mikrofona söyle', '🎤', 'parrot-mic');
    const echoButton = pictureButton('Kendi sesini dinle', '🦜🔊', 'parrot-mine');
    const next = pictureButton('Sonraki', '▶', 'parrot-next');
    controls.append(teacher, micButton, echoButton, next);
    // 🔧 Test, for the grown-ups (written; the children need none of it)
    const test = el('details', 'parrot-test', '<summary>🔧 Test</summary>');
    const score = el('p', 'parrot-score');
    const range = el('label', 'parrot-range', 'Eşik <input type="range" min="10" max="90" step="5"> <b></b>');
    const slider = range.querySelector('input'), shown = range.querySelector('b');
    const rawButton = el('button', 'lab-secondary', '🎙 Ham ses'), cleanButton = el('button', 'lab-secondary', '✨ Temiz ses');
    const save = el('a', 'lab-secondary', '⬇ WAV');
    const testButtons = el('div', 'parrot-test-buttons');
    testButtons.append(rawButton, cleanButton, save);
    // The three engines (the choice is remembered on this device): the recordings compared (papagan-motoru.js),
    // Whisper on the device (papagan-whisper.js) and the browser's recogniser (papagan-tarayici.js).
    const ENGINES = [
      { id: 'dtw', ad: 'Ses karşılaştırma', not: 'cihazda, indirme yok', esik: E.ayarlar.esik },
      { id: 'whisper', ad: 'Whisper', not: 'cihazda; ilk seçilişte ~' + Math.round(papaganWhisper.boyut / 1e6) + ' MB iner, sonra telefonda kalır', esik: 0.5 },
      { id: 'tarayici', ad: 'Tarayıcı tanıması', not: papaganTarayici.var ? 'indirme yok; ses tanınmak için Google’a (Android) ya da Apple’a (iPhone) gider, internet gerekir' : 'bu tarayıcıda yok', esik: 0.5 }
    ];
    let engine = ENGINES[0];
    try { engine = ENGINES.find(m => m.id === localStorage.getItem('papagan-motor')) || engine; } catch {}
    if (engine.id === 'tarayici' && !papaganTarayici.var) engine = ENGINES[0];
    esik = engine.esik;
    const engines = el('fieldset', 'parrot-engines', '<legend>Motor</legend>');
    const engineStatus = el('p', 'parrot-status');
    ENGINES.forEach(m => {
      const row = el('label', '', '<input type="radio" name="papagan-motor"> <b>' + m.ad + '</b> <small>' + m.not + '</small>');
      const input = row.querySelector('input');
      input.value = m.id; input.checked = m === engine;
      input.disabled = m.id === 'tarayici' && !papaganTarayici.var;
      input.onchange = () => setEngine(m);
      engines.append(row);
    });
    engines.append(engineStatus);
    test.append(engines, score, range, testButtons, el('p', 'parrot-note', 'Benzerlik: Ses karşılaştırmada çocuğun sesi bu kartın kayıtlarına, öteki ' + RIVALS +
      ' kartınkilerden ne kadar daha yakın; Whisper’da bu kartın yazısının, sese göre öteki kartlarınkinden ne kadar olası olduğu; tarayıcı tanımasında ' +
      'tarayıcının duyduğu yazının kartın yazısına ne kadar benzediği. Eşik düştükçe geçmek kolaylaşır. Sıra: kartın öteki kartlar arasındaki yeri ' +
      '(1 en yakın). Ham ses mikrofondan geldiği gibi, temiz ses gürültüsü ve sessizliği alınmış hâli. WAV ham kaydı indirir: tutmayan bir kaydı göndermek için.'));
    screen.append(g.box, tabs, steps.row, stage, controls, test);
    kinds.forEach(k => {
      const b = el('button', '', k.label);
      b.type = 'button';
      b.onclick = () => { kind = k; build(); };
      tabs.append(b);
    });

    const canRecord = !!(navigator.mediaDevices?.getUserMedia && playCue.context?.());
    let micBroken = !canRecord;
    // A stream gives no sound once iOS has ended or muted it (the page was in the background, a call), and one opened
    // before the sound's context was renewed may give none in the new one: then a fresh stream is opened. The microphone
    // is let go while the page is hidden.
    let streamCtx = null;
    const liveStream = ctx => !!stream && streamCtx === ctx && stream.getAudioTracks().some(t => t.readyState === 'live' && !t.muted);
    function dropStream() {
      stream?.getTracks().forEach(t => t.stop());
      stream = null; streamCtx = null;
    }
    async function openStream(ctx) {
      dropStream();
      try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch {}
      const ask = audio => navigator.mediaDevices.getUserMedia({ audio });
      try { stream = await ask({ echoCancellation: true, noiseSuppression: true, autoGainControl: true }); } catch (e) {
        if (e?.name === 'NotAllowedError' || e?.name === 'SecurityError') throw e;
        stream = await ask(true); // a microphone that refuses the cleaning options
      }
      streamCtx = ctx;
    }
    const hidden = () => { if (document.hidden) { stopListening(); dropStream(); } };
    document.addEventListener('visibilitychange', hidden);
    function stopListening() {
      if (!listener) return;
      const l = listener;
      listener = null;
      l.stop();
      micButton.classList.remove('rec');
      level(0);
    }
    onLeave(() => {
      card++;
      stopListening();
      dropStream();
      document.removeEventListener('visibilitychange', hidden);
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
      if (wavUrl) URL.revokeObjectURL(wavUrl);
    });
    const bars = [...bird.querySelectorAll('.parrot-level b')];
    const level = v => bars.forEach((bar, n) => v ? bar.style.setProperty('--h', Math.max(.12, v * (1 - Math.abs(n - 2) * .22)).toFixed(2)) : bar.style.removeProperty('--h'));
    const item = () => items[at];
    const text = it => it.h === undefined ? glyphs[it.i] : it.long ? longText(it.i, it.h) : syllable(it.i, it.h);
    function sayTeacher(then) {
      const it = item();
      teacher.classList.add('playing');
      g.talk(true);
      const end = () => { teacher.classList.remove('playing'); g.talk(false); then?.(); };
      if (it.w) playClip(clipsOf(it)[0], end);
      else if (it.h === undefined) sayLetter(it.i, end);
      else if (it.long) sayLong(it.i, it.h, end);
      else saySyllable(it.i, it.h, end);
    }
    function sayChild(then) {
      if (!childVoice) return then?.();
      bird.classList.add('talk');
      playClip(childVoice, () => { bird.classList.remove('talk'); then?.(); });
    }
    function hint(button) {
      for (const b of [teacher, micButton, echoButton, next]) b.classList.toggle('tap-hint', b === button);
    }
    // a clip in the context's own rate (old Safari makes no buffer at 16 kHz)
    function buffer(ses, hiz) {
      const ctx = playCue.context?.();
      if (!ctx || !ses?.length) return null;
      const x = Math.abs(hiz - ctx.sampleRate) < 1 ? ses : E.resample(ses, hiz, ctx.sampleRate);
      const b = ctx.createBuffer(1, x.length, ctx.sampleRate);
      b.getChannelData(0).set(x);
      return b;
    }
    function wav(x, rate) {
      const out = new DataView(new ArrayBuffer(44 + x.length * 2));
      const str = (o, t) => [...t].forEach((c, i) => out.setUint8(o + i, c.charCodeAt(0)));
      str(0, 'RIFF'); out.setUint32(4, 36 + x.length * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
      out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true); out.setUint32(24, rate, true);
      out.setUint32(28, rate * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); str(36, 'data');
      out.setUint32(40, x.length * 2, true);
      for (let i = 0; i < x.length; i++) out.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true);
      return new Blob([out.buffer], { type: 'audio/wav' });
    }
    const ringFill = ring.querySelector('.ring-fill'), ringMark = ring.querySelector('.ring-mark'), ringNumber = ring.querySelector('b');
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let ringRaf = 0, ringValue = null;
    const fillTo = v => { ringFill.setAttribute('stroke-dasharray', v.toFixed(2) + ' 100'); ring.classList.toggle('empty', v < 0.5); };
    const markAt = () => ringMark.setAttribute('stroke-dashoffset', (0.5 - esik * 100).toFixed(2));
    const ringColour = () => { ring.classList.toggle('ok', ringValue !== null && ringValue >= esik); ring.classList.toggle('bad', ringValue !== null && ringValue < esik); };
    // value 0-1, or null for no score (a new card, nothing heard)
    function setRing(value) {
      cancelAnimationFrame(ringRaf);
      ring.classList.remove('think');
      ringValue = value;
      ringColour();
      if (value === null) { fillTo(0); ringNumber.textContent = '–'; ring.setAttribute('aria-label', 'Benzerlik yok'); return; }
      const to = Math.round(value * 100);
      ring.setAttribute('aria-label', 'Benzerlik ' + to);
      if (calm.matches) { fillTo(to); ringNumber.textContent = to; return; }
      const start = performance.now();
      const step = now => {
        const k = Math.min(1, Math.max(0, (now - start) / 900)), v = to * (1 - (1 - k) ** 3);
        fillTo(v); ringNumber.textContent = Math.round(v);
        if (k < 1) ringRaf = requestAnimationFrame(step);
      };
      ringRaf = requestAnimationFrame(step);
    }
    function thinkRing() {
      cancelAnimationFrame(ringRaf);
      ringValue = null; ringColour();
      fillTo(25); ringNumber.textContent = '…';
      ring.classList.add('think');
    }
    markAt();
    setRing(null);
    onLeave(() => cancelAnimationFrame(ringRaf));
    const num = (v, d = 2) => v.toFixed(d).replace('.', ',');
    const MB = n => (n / 1e6).toFixed(n < 1e7 ? 1 : 0).replace('.', ',');
    function loadWhisper() {
      if (papaganWhisper.hazir()) { engineStatus.textContent = 'Whisper hazır.'; return; }
      engineStatus.textContent = 'Whisper hazırlanıyor…';
      papaganWhisper.hazirla((got, all) => { engineStatus.textContent = 'Whisper indiriliyor: ' + MB(got) + ' / ' + MB(all) + ' MB'; })
        .then(() => { engineStatus.textContent = 'Whisper hazır (telefonda kaldı, bir daha inmeyecek).'; })
        .catch(e => { engineStatus.textContent = 'Whisper yüklenemedi (' + (e?.message || e) + '). İnternet bağlantısını kontrol edin.'; });
    }
    function setEngine(m) {
      engine = m;
      try { localStorage.setItem('papagan-motor', m.id); } catch {}
      esik = m.esik;
      slider.value = Math.round(esik * 100); shown.textContent = '%' + slider.value;
      markAt(); ringColour();
      engineStatus.textContent = '';
      if (m.id === 'whisper') loadWhisper();
      if (m.id === 'dtw') { refsOf(item()); rivals.forEach(refsOf); }
      showResult();
    }
    // the card's text, for Whisper and the browser's recogniser
    const textOf = it => it.w || (it.h === undefined ? names[it.i] : elifData.readings[it.i][it.h]);
    const whisperKind = it => it.w ? 'en' : it.h === undefined ? 'harf' : 'hece';
    const whisperIndex = it => it.w ? (papaganWhisper.metin()?.en.indexOf(it.w) ?? -1) : it.h === undefined ? it.i : it.i * 3 + it.h;
    function showResult() {
      const s = last?.sonuc;
      rawButton.disabled = !last?.got?.ses.length;
      cleanButton.disabled = !childVoice;
      if (wavUrl) { URL.revokeObjectURL(wavUrl); wavUrl = null; }
      if (last?.got?.ses.length) {
        wavUrl = URL.createObjectURL(wav(last.got.ses, last.got.hiz));
        save.href = wavUrl; save.download = 'papagan-' + nameOf(item()) + '.wav'; save.removeAttribute('aria-disabled');
      } else { save.removeAttribute('href'); save.setAttribute('aria-disabled', 'true'); }
      if (!last) score.textContent = 'Henüz ses yok: 🎤 dokunup söyleyin.';
      else if (last.note && !s) score.textContent = last.note;
      else if (!s) score.textContent = last.metinler ? 'Tarayıcı bir şey duymadı.' : last.got?.yol === 'yok' ?
        'Mikrofondan hiç ses gelmedi.' : 'Konuşma bulunamadı (çok kısa ya da çok sessiz).';
      else {
        const head = (s.benzerlik >= esik ? '✓' : '✗') + ' Benzerlik <b>%' + Math.round(s.benzerlik * 100) + '</b> (eşik %' + Math.round(esik * 100) + ') · ';
        const quote = t => '“' + String(t).replace(/[<&]/g, '') + '”';
        score.innerHTML = head + (s.motor === 'whisper'
          ? 'Whisper’a göre en olası: ' + quote(s.tahmin) + ' · kartın olasılığı onunkinin %' + Math.round(s.oran * 100) + '’i · parça başına ' +
            num(s.parca, 1) + ' · sıra ' + s.sira + '/' + s.toplam + ' · ' + s.kodlayici + ' + ' + s.cozucu + ' ms' +
            (last.temiz ? ' · konuşma ' + num(last.temiz.konusma) + ' sn' : '')
          : s.motor === 'tarayici'
          ? 'tarayıcı duydu: ' + last.metinler.map(quote).join(', ') + ' · sıra ' + s.sira + '/' + s.toplam
          : 'sıra ' + s.sira + '/' + s.toplam + ' · oran ' + num(s.oran) + ' · ölçek ' + num(s.olcek) + ' · konuşma ' + num(last.temiz.konusma) +
            ' sn · gürültüden ' + Math.round(last.temiz.snr) + ' dB yüksek · ' + last.ms + ' ms') +
          (last.note ? ' · ' + last.note : '');
      }
      if (last?.got?.bilgi) score.insertAdjacentHTML('beforeend', '<br><small>' + micInfo(last.got) + '</small>');
    }
    // which way the voice came (papaganMotoru.dinle), for a phone that does not hear the child
    function micInfo(got) {
      const b = got.bilgi;
      let top = 0;
      for (const v of got.ses) top = Math.max(top, Math.abs(v));
      const way = got.yol === 'webaudio' ? 'Web Audio' : got.yol === 'yedek' ? 'kayıttan (Web Audio konuşmayı duymadı)' :
        got.yol === 'kaydedici' ? 'kayıttan (Web Audio ' + (b.blok ? 'sessizdi' : 'hiç çalışmadı') + ')' : 'Web Audio ve kayıt boş';
      return 'Mikrofon: ' + way + ' · ' + (got.hiz / 1000).toFixed(1).replace('.', ',') + ' kHz · en yüksek ' +
        (top > 0 ? Math.round(20 * Math.log10(top)) + ' dB' : 'sessiz') + ' · ' + b.blok + ' blok · ses bağlamı ' + b.durum +
        ' · ' + num(b.sure / 1000, 1) + ' sn';
    }
    slider.value = Math.round(esik * 100); shown.textContent = '%' + slider.value;
    slider.oninput = () => { esik = engine.esik = slider.value / 100; shown.textContent = '%' + slider.value; markAt(); ringColour(); showResult(); };
    rawButton.onclick = () => { if (last?.got) playClip(buffer(last.got.ses, last.got.hiz)); };
    cleanButton.onclick = () => sayChild();
    function marks() {
      steps.mark(at);
      results.forEach((r, k) => { if (r === false && k < at) steps.row.children[k].className = 'miss'; });
    }
    function build() {
      Array.from(tabs.children).forEach((b, n) => b.classList.toggle('on', kinds[n] === kind));
      items = kind.deck();
      at = 0;
      results.length = 0;
      draw();
    }
    const SAY = 'Dinle, sonra 🎤 dokun ve sen de söyle. Doğru söylersen papağan sevinir.';
    function draw() {
      stopListening(); stopAll(); clearLater();
      card++; busy = false; tries = 0; childVoice = null; last = null;
      showResult();
      setRing(null);
      marks();
      const it = item();
      rivals = kind.rivals(it);
      // ready by the time the child has spoken (only the comparing engine needs the recordings)
      if (engine.id === 'dtw') { refsOf(it); rivals.forEach(refsOf); }
      show.innerHTML = it.w ? '<span class="parrot-emo" aria-hidden="true">' + it.emo + '</span><b class="parrot-en" lang="en">' + it.w + '</b>' : ar(text(it));
      show.classList.remove('right', 'wrong');
      show.classList.toggle('en', !!it.w);
      bird.className = 'parrot-bird';
      if (micBroken) { micButton.innerHTML = '🚫'; micButton.disabled = true; }
      echoButton.disabled = true;
      // Without a microphone the next card is always open.
      next.disabled = !micBroken;
      hint(micBroken ? next : micButton);
      g.mood();
      g.set(SAY, () => sayTeacher());
      if (told) wait(300, () => sayTeacher());
      else { told = true; wait(300, () => instruct(SAY.replace('🎤', 'mikrofona'), () => sayTeacher())); }
    }
    function noMic(e) {
      micBroken = true;
      micButton.innerHTML = '🚫';
      micButton.disabled = true;
      micButton.classList.remove('rec');
      next.disabled = false;
      hint(next);
      last = { note: 'Mikrofon açılmadı (izin verilmedi ya da bu tarayıcı desteklemiyor' + (e?.name ? ': ' + e.name : '') + ').' };
      showResult();
      instruct('Mikrofon açılmadı.');
    }
    async function listen() {
      if (listener) { stopListening(); return; }
      if (busy || micBroken) return;
      stopAll(); clearLater();
      const mine = card, ctx = playCue.context?.();
      // started inside the tap, which is what a phone asks for
      if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
      if (engine.id === 'tarayici') {
        // the recogniser opens the microphone itself (no bars, no recording to play back)
        show.classList.remove('right', 'wrong');
        g.mood(); setRing(null);
        micButton.classList.add('rec');
        hint(null);
        listener = papaganTarayici.dinle(item().w ? 'en-US' : 'tr-TR');
        const heard = await listener.done;
        if (mine !== card) return;
        listener = null;
        micButton.classList.remove('rec');
        return judgeText(heard, mine);
      }
      try {
        if (!liveStream(ctx)) await openStream(ctx);
        // an interrupted context (iOS) may not resume at all: the recorder hears the voice then
        if (ctx.state !== 'running') await Promise.race([ctx.resume().catch(() => {}), new Promise(r => setTimeout(r, 600))]);
        if (mine !== card) return;
        listener = E.dinle(stream, ctx, { seviye: level });
      } catch (e) { return noMic(e); }
      show.classList.remove('right', 'wrong');
      g.mood();
      setRing(null);
      micButton.classList.add('rec');
      hint(null);
      const got = await listener.done;
      if (mine !== card) return;
      listener = null;
      micButton.classList.remove('rec');
      level(0);
      judge(got, mine);
    }
    async function judge(got, mine) {
      busy = true;
      last = { got };
      bird.classList.add('think');
      thinkRing();
      await new Promise(r => setTimeout(r, 40)); // the thinking parrot is drawn first
      const t0 = performance.now();
      // looked for even when the listening heard no word: a soft voice may still be in it
      const speech = t => !!t?.ses && t.konusma >= 0.12;
      let temiz = got.ses.length ? E.temizle(got.ses, got.hiz) : { ses: null };
      if (!speech(temiz) && got.yedek) {
        // the Web Audio way heard nothing: the recorder's copy of the same moment
        const copy = await got.yedek();
        if (mine !== card) return;
        const t = copy?.ses.length ? E.temizle(copy.ses, copy.hiz) : null;
        if (speech(t)) { got = last.got = { ...got, ses: copy.ses, hiz: copy.hiz, yol: 'yedek', yedek: null }; temiz = t; }
      }
      last.temiz = temiz;
      const it = item();
      const heard = speech(temiz);
      if (!heard) {
        bird.classList.remove('think');
        return notHeard(mine);
      }
      childVoice = buffer(temiz.ses, E.SR);
      echoButton.disabled = !childVoice;
      if (engine.id === 'whisper') {
        try {
          if (!papaganWhisper.hazir()) loadWhisper();
          await papaganWhisper.hazirla();
          const hedef = whisperIndex(it), rak = rivals.map(whisperIndex);
          if (hedef < 0 || rak.some(r => r < 0)) throw new Error('kart sözlükte yok');
          last.sonuc = await papaganWhisper.karsilastir(temiz.ham, it.w ? 'en' : 'tr', whisperKind(it), hedef, rak, { esik });
          last.sonuc.motor = 'whisper';
          if (mine !== card) return;
          bird.classList.remove('think');
          return judged(mine);
        } catch (e) {
          if (mine !== card) return;
          last.note = 'Whisper çalışmadı (' + (e?.message || e) + '); ses karşılaştırma kullanıldı.';
        }
      }
      const [hedef, digerleri] = await Promise.all([refsOf(it), Promise.all(rivals.map(refsOf))]);
      if (mine !== card) return;
      bird.classList.remove('think');
      if (!hedef.length) {
        // the recordings could not be loaded (offline): nothing to compare with, so the card is not held back
        last.note = 'Kartın kayıtları yüklenemedi; karşılaştırılamadı.';
        setRing(null);
        showResult();
        busy = false; next.disabled = false; hint(next);
        return;
      }
      last.sonuc = E.karsilastir(temiz.ses, hedef, digerleri.filter(r => r.length), { norm: kind.norm, esik });
      last.sonuc.motor = 'dtw';
      last.ms = Math.round(performance.now() - t0);
      judged(mine);
    }
    function judged(mine) {
      showResult();
      setRing(last.sonuc.benzerlik);
      if (last.sonuc.gecti) passed(mine); else failed(mine);
    }
    function notHeard(mine) {
      setRing(null);
      busy = false;
      showResult();
      playCue('retry');
      instruct('Seni duyamadım. Mikrofona dokun ve yüksek sesle söyle.', () => { if (mine === card) hint(micButton); });
    }
    // what the browser's recogniser heard, against the card's text and the other cards'
    function judgeText(heard, mine) {
      last = { metinler: heard.metinler };
      if (!heard.metinler.length) {
        if (heard.hata === 'not-allowed' || heard.hata === 'service-not-allowed') { last.note = 'Tarayıcı tanımasına izin verilmedi.'; showResult(); return; }
        if (heard.hata && heard.hata !== 'no-speech' && heard.hata !== 'aborted') {
          last.note = 'Tarayıcı tanıması çalışmadı (' + heard.hata + ').';
          setRing(null); showResult(); hint(micButton);
          return;
        }
        return notHeard(mine);
      }
      const it = item();
      last.sonuc = papaganTarayici.karsilastir(heard.metinler, textOf(it), rivals.map(textOf), { esik, dil: it.w ? 'en' : 'tr' });
      last.sonuc.motor = 'tarayici';
      busy = true;
      judged(mine);
    }
    function passed(mine) {
      results[at] = true;
      steps.row.children[at].className = 'got';
      playCue('correct'); g.mood('happy');
      show.classList.add('right');
      bird.classList.add('glad');
      fx.burst(show, { symbols: ['★', '✦', '•'] });
      hint(null);
      // the parrot says it again, the turtle's way and the child's
      wait(700, () => sayTeacher(() => wait(250, () => sayChild(() => {
        if (mine !== card) return;
        busy = false; next.disabled = false; hint(next);
      }))));
    }
    function failed(mine) {
      tries++;
      playCue('oops'); g.mood('sad');
      show.classList.add('wrong');
      fx.bump(show, 'lab-shake');
      hint(null);
      wait(700, () => sayTeacher(() => {
        if (mine !== card) return;
        busy = false;
        if (tries >= TRIES) { results[at] = false; next.disabled = false; hint(next); } else hint(micButton);
      }));
    }
    teacher.onclick = () => { if (!busy && !listener) sayTeacher(); };
    show.onclick = () => { if (!busy && !listener) sayTeacher(); };
    echoButton.onclick = () => { if (!busy && !listener) sayChild(); };
    micButton.onclick = listen;
    next.onclick = () => {
      stopListening();
      if (results[at] === undefined) results[at] = false;
      at++;
      if (at < COUNT) { playCue('key'); draw(); }
      else {
        card++; clearLater();
        marks();
        finale(screen, '🦜 🌟', () => { screen.querySelector('.lab-finale')?.remove(); build(); });
      }
    };
    if (engine.id === 'whisper') loadWhisper();
    build();
  }

  /* =========================================================
     Yeni: Yunus Şarkısı (sıra hafızası)
     ========================================================= */
  // The four dolphins of a cove sing a tune of its letters, one after the other; the child taps them in the same order.
  // The tune gets one letter longer every time (2, 3, 4, 5). A mistake shows the right dolphin and sings the tune again.
  function startDolphins(screen) {
    const LENGTHS = [2, 3, 4, 5];
    const g = guide('yunus');
    const steps = dotsRow(LENGTHS.length);
    const sea = el('div', 'dolphin-sea');
    sea.dir = 'rtl';
    screen.append(g.box, steps.row, sea);
    const letters = shuffled(coveLetters(Math.floor(Math.random() * LETTER_COVES)));
    const pods = letters.map((i, n) => {
      const b = el('button', 'dolphin tone-' + n, '<span class="dolphin-body" aria-hidden="true">🐬</span><span class="dolphin-letter">' + ar(glyphs[i]) + '</span>');
      b.type = 'button'; b.dataset.cue = '';
      b.setAttribute('aria-label', names[i]);
      b.onclick = () => tap(n);
      sea.append(b);
      return b;
    });
    let level = 0, tune = [], at = 0, listening = false, told = false;
    const jump = n => { const b = pods[n]; b.classList.remove('jump'); void b.offsetWidth; b.classList.add('jump'); };
    function sing(n, then) {
      if (n >= tune.length) return then?.();
      jump(tune[n]);
      sayLetter(letters[tune[n]], () => wait(220, () => sing(n + 1, then)));
    }
    function play() {
      listening = false;
      sea.classList.add('singing');
      g.talk(true);
      sing(0, () => { g.talk(false); sea.classList.remove('singing'); listening = true; at = 0; });
    }
    function newTune() {
      tune = [];
      while (tune.length < LENGTHS[level]) {
        const n = Math.floor(Math.random() * pods.length);
        if (n !== tune.at(-1)) tune.push(n);
      }
    }
    function start() {
      steps.mark(level);
      newTune();
      g.mood();
      g.set('Yunusları dinle, sonra aynı sırayla dokun.', () => { if (listening) play(); });
      if (told) wait(500, play);
      else { told = true; wait(300, () => instruct('Yunuslar şarkı söylüyor. Dinle, sonra aynı sırayla yunuslara dokun.', play)); }
    }
    function tap(n) {
      if (!listening) return;
      jump(n);
      if (n === tune[at]) {
        sayLetter(letters[n]);
        at++;
        if (at < tune.length) return;
        listening = false;
        g.mood('happy');
        wait(700, () => {
          playCue('correct');
          fx.burst(sea, { count: 12, symbols: ['♪', '♫', '✦'] });
          wait(900, () => {
            level++;
            if (level < LENGTHS.length) start();
            else { steps.mark(LENGTHS.length); finale(screen, '🐬 🎶 🌟', replayOf('yunus')); }
          });
        });
        return;
      }
      // Wrong: the dolphin that should have sung glows and sings, then the whole tune again.
      listening = false;
      playCue('oops'); g.mood('sad'); fx.bump(pods[n], 'lab-shake');
      const right = pods[tune[at]];
      wait(400, () => {
        right.classList.add('hint');
        jump(tune[at]);
        sayLetter(letters[tune[at]], () => wait(700, () => { right.classList.remove('hint'); g.mood(); play(); }));
      });
    }
    start();
  }

  /* =========================================================
     Yeni: Fenerle Ara
     ========================================================= */
  // Letters hide on the dark sea floor; the light follows the finger. A letter can only be chosen while it is lit
  // before the tap, so tapping blindly in the dark only lights the spot.
  function startTorch(screen) {
    const ROUNDS = 8, SHOWN = 6, R = 80;
    const g = guide('fener');
    const steps = dotsRow(ROUNDS);
    const night = el('div', 'torch-night');
    const floor = el('div', 'torch-floor');
    const dark = el('div', 'torch-dark');
    night.append(floor, dark);
    screen.append(g.box, steps.row, night);
    const targets = shuffled([...Array(28).keys()]).slice(0, ROUNDS);
    let round = 0, busy = false, told = false, spots = [];
    let light = { x: -999, y: -999 }, litBefore = new Set();
    const place = (x, y) => {
      light = { x, y };
      night.style.setProperty('--x', x + 'px');
      night.style.setProperty('--y', y + 'px');
    };
    const local = e => { const r = night.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const centre = b => { const r = b.getBoundingClientRect(), n = night.getBoundingClientRect(); return [r.left + r.width / 2 - n.left, r.top + r.height / 2 - n.top]; };
    const lit = b => { const [x, y] = centre(b); return Math.hypot(x - light.x, y - light.y) < R * .85; };
    night.addEventListener('pointermove', e => place(...local(e)));
    night.addEventListener('pointerdown', e => {
      litBefore = new Set(spots.filter(s => lit(s.node)).map(s => s.node));
      place(...local(e));
    });
    const target = () => targets[round];
    const ask = () => { if (!busy) { g.talk(true); sayLetter(target(), () => g.talk(false)); } };
    function draw() {
      busy = false;
      steps.mark(round);
      // The dark comes back at once, so the new letters are not seen while it fades in.
      dark.style.transition = 'none';
      night.classList.remove('dawn');
      void dark.offsetWidth;
      dark.style.transition = '';
      floor.replaceChildren();
      // The letter, its look-alikes and other letters, on a 4 × 3 grid of cells with a little jitter.
      const t = target();
      const shown = [t, ...shuffled(elifData.twins(t))];
      for (const i of shuffled([...Array(28).keys()])) if (shown.length < SHOWN && !shown.includes(i)) shown.push(i);
      const cells = shuffled([...Array(12).keys()]).slice(0, SHOWN);
      spots = shuffled(shown).map((i, n) => {
        const c = cells[n];
        const x = 12.5 + (c % 4) * 25 + (Math.random() - .5) * 10;
        const y = 17 + Math.floor(c / 4) * 33 + (Math.random() - .5) * 12;
        const node = el('button', 'torch-letter', ar(glyphs[i]));
        node.type = 'button'; node.dataset.cue = '';
        node.setAttribute('aria-label', 'Saklı harf');
        node.style.left = x + '%';
        node.style.top = y + '%';
        node.style.setProperty('--turn', ((Math.random() - .5) * 24).toFixed(1) + 'deg');
        // A click without a pointer (the keyboard) needs no light.
        node.onclick = e => choose(i, node, e.detail === 0);
        floor.append(node);
        return { i, node };
      });
      g.mood();
      g.set('Feneri gezdir, duyduğun harfi bul ve dokun.', ask);
      if (told) wait(400, ask);
      else { told = true; wait(300, () => instruct('Karanlıkta harfler saklandı. Parmağını gezdir, fenerle ara. Duyduğun harfi bulunca dokun.', ask)); }
    }
    function choose(i, node, keyboard) {
      if (busy || !(keyboard || litBefore.has(node))) return;
      litBefore.clear();
      if (i === target()) {
        busy = true;
        node.classList.add('right');
        night.classList.add('dawn');
        g.mood('happy');
        playCue('correct');
        fx.burst(node, { count: 12 });
        sayLetter(i, () => wait(900, () => {
          round++;
          if (round < ROUNDS) draw();
          else { steps.mark(ROUNDS); finale(screen, '🔦 🌟', replayOf('fener')); }
        }));
        return;
      }
      // Wrong: the letter says its own name, then the one to find is said again.
      busy = true;
      playCue('oops'); g.mood('sad'); fx.bump(node, 'lab-shake');
      node.classList.add('wrong');
      sayLetter(i, () => wait(300, () => { node.classList.remove('wrong'); busy = false; g.mood(); ask(); }));
    }
    // Before the first touch the light waits in the middle.
    requestAnimationFrame(() => { const r = night.getBoundingClientRect(); place(r.width / 2, r.height / 2); });
    draw();
  }

  /* =========================================================
     Yeni: Âyet Okuma (Fâtiha) · Parmakla Takip, Eksik Kelime, Âyet Yapbozu
     ========================================================= */
  // Âyet Koyu's new way of teaching (OYUN-ONERILERI.md, 📖), tried with Fâtiha. The âyets are Diyanet's recordings and
  // writing (islands/elif-ba/okuma.js). Where each word starts in a recording is a guess (deneme/ayet-zaman.js, made by
  // tools/ayet_zamanlari.py); the grown-ups can tap the starts again while listening (⏱ Kelime zamanları), which this
  // device keeps (AYET_KEY) and copies as text to send. Three parts:
  //  🐢 Takip: Diyanet reads, each word lights as it is read and the turtle walks over it; then "Sen oku": the child reads
  //     the lit word aloud and taps it, word by word, and hears Diyanet after. Last, the whole sûre.
  //  🧩 Eksik Kelime: a word of the âyet is a gap; of three cards that differ only in a mark (hareke, şedde, cezm) the
  //     right one goes into it (dragged or tapped). Later two gaps.
  //  🧱 Yapboz: the âyet's words shuffled, put in order from the right while listening.
  const AYET_SURE = 0;
  const AYET_KEY = 'deneme-ayet-zaman';
  const AYET_ADI = 'Fâtiha';
  function ayetLines() {
    const s = elifData.sureler?.[AYET_SURE];
    return s ? s.ayetler.map((line, a) => ({ ...line, a, words: line.text.split(' ') })) : [];
  }
  function savedTimes() { try { return JSON.parse(localStorage.getItem(AYET_KEY)) || {}; } catch { return {}; } }
  // A line's word starts and its end (seconds): the grown-ups' when they tapped them, else the guess.
  function timesOf(a) {
    const mine = savedTimes()[AYET_SURE + '-' + a];
    return mine || window.ayetZamanlari?.[AYET_SURE]?.[a] || null;
  }
  // The word being read at time t (−1 before the first, the count after the end).
  function wordAt(times, t) {
    if (!times) return -1;
    if (t >= times.end) return times.starts.length;
    let k = -1;
    times.starts.forEach((s, n) => { if (t >= s) k = n; });
    return k;
  }
  // Plays a clip, or a part of it (from, to: seconds), telling tick(seconds) every frame while it plays.
  function playTimed(src, { from = 0, to, tick, then } = {}) {
    V.stop(); stopClip();
    const mine = clipRun;
    const ctx = playCue.context?.();
    const end = () => { if (mine === clipRun) { clipNode = null; clipEl = null; then?.(); } };
    const viaElement = () => {
      const a = new Audio(src); clipEl = a;
      a.addEventListener('loadedmetadata', () => { try { a.currentTime = from; } catch {} });
      a.onended = end; a.onerror = end;
      a.play()?.catch(end);
      const step = () => {
        if (mine !== clipRun || clipEl !== a) return;
        if (to && a.currentTime >= to) { a.pause(); end(); return; }
        tick?.(a.currentTime);
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!ctx) return viaElement();
    Promise.all([ctx.state === 'running' ? null : ctx.resume().catch(() => {}), decoded(src)]).then(([, buf]) => {
      if (mine !== clipRun) return;
      if (!buf || ctx.state !== 'running') return viaElement();
      const n = ctx.createBufferSource();
      n.buffer = buf; n.connect(ctx.destination);
      const at = ctx.currentTime;
      n.onended = () => { n.disconnect(); if (clipNode === n) end(); };
      clipNode = n;
      n.start(0, from, to ? Math.max(0.05, to - from) : undefined);
      const step = () => { if (mine !== clipRun || clipNode !== n) return; tick?.(from + ctx.currentTime - at); requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }
  // A word's part of the recording: from its start to the next word's (a little of the next is cut off by the reader's
  // joining, so a short tail is let through).
  const wordPart = (times, k) => times && { from: Math.max(0, times.starts[k] - 0.05), to: (k + 1 < times.starts.length ? times.starts[k + 1] : times.end) + 0.08 };
  const arabicDigits = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const ayetNo = a => (elifData.sureler[AYET_SURE].besmeleAyet ? a + 1 : a);
  const bareText = text => text.replace(/[ۖ-ۭ]/g, '');

  // A line as words: each a button (tapped, it says itself), the turtle over the one being read, and the âyet's number.
  function lineView(line, { gaps = [], slots = false, onWord } = {}) {
    const box = el('div', 'ayet-line quran');
    box.dir = 'rtl';
    const turtle = el('div', 'ayet-turtle', turtleSvg('ayet-' + line.a));
    turtle.setAttribute('aria-hidden', 'true');
    const words = line.words.map((w, k) => {
      const node = gaps.includes(k) || slots ? el('span', slots ? 'ayet-slot' : 'ayet-gap') : el('button', 'ayet-word', w);
      if (node.tagName === 'BUTTON') { node.type = 'button'; node.onclick = () => onWord?.(k); }
      node.dataset.k = k;
      return node;
    });
    words.forEach((node, k) => { box.append(node); if (k < words.length - 1) box.append(' '); });
    box.append(' ', el('span', 'ayet-no', arabicDigits(ayetNo(line.a))));
    box.append(turtle);
    const api = {
      box, words,
      // k: the word being read; earlier ones are done
      light(k) {
        words.forEach((node, j) => { node.classList.toggle('now', j === k); node.classList.toggle('done', j < k); });
        const target = words[Math.max(0, Math.min(k, words.length - 1))];
        if (k >= 0 && k < words.length && target) {
          const b = box.getBoundingClientRect(), r = target.getBoundingClientRect();
          turtle.style.left = (r.left - b.left + r.width / 2 - 22) + 'px';
          turtle.style.top = (r.top - b.top - 30) + 'px';
          turtle.classList.add('on');
        } else turtle.classList.remove('on');
      },
      clear() { words.forEach(node => node.classList.remove('now', 'done')); turtle.classList.remove('on'); }
    };
    return api;
  }
  // Reads line `line` in Diyanet's voice, lighting its words in `view` as they are read.
  function readLine(line, view, then) {
    const times = timesOf(line.a);
    let last = -2;
    playTimed(line.src, { tick: t => { const k = wordAt(times, t); if (k !== last) { last = k; view.light(k); } },
      then: () => { view.light(line.words.length); then?.(); } });
  }
  function sayWord(line, view, k, then) {
    const times = timesOf(line.a);
    view?.light(k);
    playTimed(line.src, { ...wordPart(times, k), then: () => { then?.(); } });
  }
  // Goes on once a word has been said, or after its length if its sound was cut off by another one.
  function afterWord(line, view, k, then) {
    const part = wordPart(timesOf(line.a), k);
    let done = false;
    const go = () => { if (!done) { done = true; then(); } };
    sayWord(line, view, k, go);
    wait((part ? part.to - part.from : 1) * 1000 + 600, go);
  }

  // Cards that differ from a word only in a mark: another short vowel on a letter, a şedde taken away or added, a cezm
  // turned into an üstün. So the right one is found by reading the marks, not by the shape of the word.
  function wordVariants(word) {
    const letters = [];
    for (const ch of word) {
      if (/[ء-يٱ]/.test(ch)) letters.push({ c: ch, m: '' });
      else if (letters.length) letters[letters.length - 1].m += ch; else letters.push({ c: '', m: ch });
    }
    const join = list => list.map(x => x.c + x.m).join('');
    const vowels = ['َ', 'ِ', 'ُ'];
    const out = [];
    letters.forEach((x, k) => {
      for (const v of vowels) if (x.m.includes(v)) for (const w of vowels) if (w !== v) {
        out.push({ kind: 'hareke', text: join(letters.map((y, j) => j === k ? { ...y, m: y.m.replace(v, w) } : y)) });
      }
      if (x.m.includes('ّ')) out.push({ kind: 'sedde', text: join(letters.map((y, j) => j === k ? { ...y, m: y.m.replace('ّ', '') } : y)) });
      else if (k > 0 && /[َُِ]/.test(x.m) && !/[اوي]/.test(x.c)) {
        out.push({ kind: 'sedde', text: join(letters.map((y, j) => j === k ? { ...y, m: 'ّ' + y.m } : y)) });
      }
      if (x.m.includes('ْ')) out.push({ kind: 'cezm', text: join(letters.map((y, j) => j === k ? { ...y, m: y.m.replace('ْ', 'َ') } : y)) });
    });
    const seen = new Set([bareText(word)]);
    return shuffled(out).filter(v => { const b = bareText(v.text); if (seen.has(b)) return false; seen.add(b); return true; });
  }
  // Two wrong cards for a word, of different kinds when it can.
  function wrongCards(word) {
    const all = wordVariants(word);
    const first = all[0];
    const second = all.find(v => v !== first && v.kind !== first?.kind) || all[1];
    return [first, second].filter(Boolean).map(v => v.text);
  }
  // A word worth hiding: one with at least two marks to read.
  const hideable = w => (w.match(/[ً-ْٰ۪]/g) || []).length >= 2;

  function startAyet(screen) {
    const lines = ayetLines();
    if (!lines.length) { screen.append(el('p', 'lab-note', 'Âyet kayıtları yüklenemedi.')); return; }
    const g = guide('ayet');
    const tabs = el('div', 'lab-tabs');
    const body = el('div', 'ayet-body');
    const timing = el('details', 'ayet-timing', '<summary>⏱ Kelime zamanları (büyükler için)</summary>');
    const earTest = el('details', 'ayet-timing ayet-ear', '<summary>🔧 Dinleme testi (büyükler için)</summary>');
    screen.append(g.box, tabs, body, timing, earTest);
    const modes = [
      { id: 'takip', label: '🐢 Takip', start: startFollow },
      { id: 'eksik', label: '🧩 Eksik Kelime', start: startGap },
      { id: 'yapboz', label: '🧱 Yapboz', start: startPuzzle }
    ];
    let mode = modes[0];

    /* ---------- 🎤 The ear: the child reads the âyet, every word is checked (ayet-whisper.js) ---------- */
    // The microphone as the Papağan opens it (papaganMotoru.dinle: it stops by itself once the child has read and gone
    // quiet); the voice, cut to the speech as it came, goes to ayetWhisper.puanla. Nothing is sent or kept.
    const E = papaganMotoru;
    const canRecord = !!(navigator.mediaDevices?.getUserMedia && playCue.context?.());
    let stream = null, streamCtx = null, listener = null, lastVoice = null, lastResult = null;
    function dropStream() { stream?.getTracks().forEach(t => t.stop()); stream = null; streamCtx = null; }
    async function openStream(ctx) {
      dropStream();
      try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch {}
      const ask = audio => navigator.mediaDevices.getUserMedia({ audio });
      try { stream = await ask({ echoCancellation: true, noiseSuppression: true, autoGainControl: true }); } catch (e) {
        if (e?.name === 'NotAllowedError' || e?.name === 'SecurityError') throw e;
        stream = await ask(true);
      }
      streamCtx = ctx;
    }
    const liveStream = ctx => !!stream && streamCtx === ctx && stream.getAudioTracks().some(t => t.readyState === 'live' && !t.muted);
    const stopEar = () => { listener?.stop(); listener = null; };
    const hidden = () => { if (document.hidden) { stopEar(); dropStream(); } };
    document.addEventListener('visibilitychange', hidden);
    onLeave(() => { stopEar(); dropStream(); document.removeEventListener('visibilitychange', hidden); });
    // Listens until the child has read and gone quiet: the speech at 16 kHz as it came (Whisper hears it better than
    // cleaned), or null when nothing was said.
    async function hearChild(level) {
      const ctx = playCue.context?.();
      if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
      if (!liveStream(ctx)) await openStream(ctx);
      if (ctx.state !== 'running') await Promise.race([ctx.resume().catch(() => {}), new Promise(r => setTimeout(r, 600))]);
      listener = E.dinle(stream, ctx, { seviye: level, bekle: 7000, sessizlik: 1800, enUzun: 29000 });
      let got = await listener.done;
      listener = null;
      const speech = t => !!t?.ses && t.konusma >= 0.3;
      let clean = got.ses.length ? E.temizle(got.ses, got.hiz) : { ses: null };
      if (!speech(clean) && got.yedek) {
        const copy = await got.yedek();
        const t = copy?.ses.length ? E.temizle(copy.ses, copy.hiz) : null;
        if (speech(t)) clean = t;
      }
      return speech(clean) ? clean.ham.slice(0, 29 * 16000) : null;
    }
    // A 16 kHz voice as an AudioBuffer, to be played back.
    function bufferOf(ses) {
      const ctx = playCue.context?.();
      if (!ctx) return null;
      const b = ctx.createBuffer(1, ses.length, 16000);
      b.getChannelData(0).set(ses);
      return b;
    }
    // The result on the line: green, orange (a mark read otherwise) or red (not heard) under every word.
    function showResult(view, result) {
      view.clear();
      view.words.forEach((node, k) => {
        node.classList.remove('ok', 'mark', 'miss');
        const d = result.kelimeler[k]?.durum;
        node.classList.add(d === 'dogru' ? 'ok' : d === 'hareke' ? 'mark' : 'miss');
      });
    }
    function ringOf() {
      const ring = el('div', 'parrot-ring ayet-ring empty', '<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="ring-track" cx="60" cy="60" r="50"/>' +
        '<circle class="ring-fill" cx="60" cy="60" r="50" pathLength="100"/></svg><b>–</b>');
      ring.setAttribute('role', 'img');
      const fill = ring.querySelector('.ring-fill'), number = ring.querySelector('b');
      return {
        ring,
        think() { ring.className = 'parrot-ring ayet-ring think'; number.textContent = '…'; fill.style.strokeDasharray = '25 100'; },
        set(v) {
          ring.className = 'parrot-ring ayet-ring ' + (v === null ? 'empty' : v >= 80 ? 'ok' : v >= 50 ? '' : 'bad');
          number.textContent = v === null ? '–' : v;
          fill.style.strokeDasharray = (v || 0) + ' 100';
          ring.setAttribute('aria-label', v === null ? 'Benzerlik yok' : 'Benzerlik ' + v);
        }
      };
    }
    const wav = ses => {
      const buf = new ArrayBuffer(44 + ses.length * 2), v = new DataView(buf);
      const w = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
      w(0, 'RIFF'); v.setUint32(4, 36 + ses.length * 2, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true);
      v.setUint16(22, 1, true); v.setUint32(24, 16000, true); v.setUint32(28, 32000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
      w(36, 'data'); v.setUint32(40, ses.length * 2, true);
      ses.forEach((x, i) => v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x)) * 32767, true));
      return new Blob([buf], { type: 'audio/wav' });
    };
    modes.forEach(m => {
      const b = el('button', '', m.label);
      b.type = 'button';
      b.onclick = () => { mode = m; open(); };
      tabs.append(b);
    });
    function open() {
      stopAll(); clearLater(); stopEar();
      Array.from(tabs.children).forEach((b, n) => b.classList.toggle('on', modes[n] === mode));
      body.replaceChildren();
      g.mood();
      mode.start();
    }

    /* ---------- 🐢 Takip ---------- */
    function startFollow() {
      const steps = dotsRow(lines.length + 1);
      const stage = el('div', 'ayet-stage');
      const controls = el('div', 'ayet-controls');
      const listen = pictureButton('Kaplumbağa okusun', '🐢🔊', 'ayet-listen');
      const read = pictureButton('Sen oku', '🗣️', 'ayet-read');
      const mic = pictureButton('Âyeti oku, kaplumbağa dinlesin', '🎤', 'ayet-mic');
      const mine = pictureButton('Kendi sesini dinle', '🦜🔊', 'ayet-mine');
      const next = pictureButton('Sonraki âyet', '▶', 'ayet-next');
      mine.hidden = true;
      mic.disabled = !canRecord;
      controls.append(listen, read, mic, mine, next);
      const meter = ringOf();
      body.append(steps.row, stage, controls);
      let a = 0, view = null, reading = false, readAt = 0, heard = new Set(), childVoice = null, run = 0;
      // No instruction is said by itself (CLAUDE.md): it waits in the bubble, said when the bubble is tapped.
      const say = (text, then) => { g.set(text, () => instruct(text)); then?.(); };
      function show() {
        stopAll();
        reading = false;
        steps.mark(a);
        stage.replaceChildren();
        next.disabled = !heard.has(a);
        read.disabled = false;
        mine.hidden = true; childVoice = null; run++;
        mic.disabled = !canRecord || a === lines.length;
        if (a === lines.length) return wholeSure();
        const line = lines[a];
        view = lineView(line, { onWord: k => reading ? readTap(k) : sayWord(line, view, k, () => view.clear()) });
        meter.set(null);
        meter.ring.hidden = true;
        stage.append(view.box, meter.ring);
        if (a === 0) say('Kaplumbağa okurken kelimeler sırayla parlar. Parmağınla parlayan kelimeyi takip et.', () => follow());
        else follow();
      }
      function follow() {
        reading = false;
        view.box.classList.remove('reading');
        g.talk(true);
        readLine(lines[a], view, () => {
          g.talk(false);
          heard.add(a); next.disabled = false;
          g.set('Şimdi sen oku: 🗣️', () => instruct('Şimdi sen oku. Parlayan kelimeyi sesli oku, sonra ona dokun.'));
          fx.bump(read, 'lab-shake');
        });
      }
      // Sen oku: the child reads the lit word aloud and taps it; the next one lights. At the end Diyanet reads the line.
      function readMode() {
        stopAll();
        reading = true; readAt = 0;
        view.box.classList.add('reading');
        view.light(0);
        say('Parlayan kelimeyi sesli oku, sonra ona dokun.');
      }
      function readTap(k) {
        if (k !== readAt) { fx.bump(view.words[readAt], 'lab-shake'); return; }
        playCue('tap');
        readAt++;
        view.light(readAt);
        if (readAt < view.words.length) return;
        reading = false;
        view.box.classList.remove('reading');
        g.mood('happy');
        wait(500, () => say('Aferin! Şimdi kaplumbağayı dinle: sen de böyle mi okudun? Sonra 🎤 ile kendin oku.', () => { g.talk(true); readLine(lines[a], view, () => g.talk(false)); }));
      }
      // 🎤: the child reads the whole âyet alone; the ear marks every word and the ring shows how much was read right.
      async function readAloud() {
        if (listener) { stopEar(); return; }
        stopAll(); reading = false;
        view.box.classList.remove('reading');
        view.clear();
        view.words.forEach(node => node.classList.remove('ok', 'mark', 'miss'));
        const mineRun = ++run, line = lines[a];
        if (!ayetWhisper.hazir()) {
          mic.disabled = true;
          say('Kaplumbağanın kulakları hazırlanıyor…');
          try {
            await ayetWhisper.hazirla((got, all) => g.set('Kaplumbağanın kulakları hazırlanıyor… %' + Math.round(100 * got / all)));
          } catch { mic.disabled = false; say('Dinleme hazırlanamadı. İnternet bağlantısını kontrol et.'); return; }
          mic.disabled = false;
          if (mineRun !== run) return;
        }
        mic.classList.add('rec');
        say('🎤 Âyeti sesli oku. Bitince sus: kaplumbağa dinliyor.');
        let ses = null;
        try { ses = await hearChild(); } catch { mic.classList.remove('rec'); say('Mikrofon açılmadı.'); return; }
        mic.classList.remove('rec');
        if (mineRun !== run) return;
        if (!ses) { say('Sesini duyamadım. 🎤 ile bir daha oku.'); g.mood('sad'); return; }
        childVoice = bufferOf(ses); lastVoice = ses;
        mine.hidden = !childVoice;
        meter.ring.hidden = false;
        meter.think();
        g.talk(true);
        let result;
        try { result = await ayetWhisper.puanla(ses, line.a); } catch (e) { g.talk(false); meter.set(null); say('Dinleme olmadı: ' + (e?.message || e)); return; }
        g.talk(false);
        if (mineRun !== run) return;
        lastResult = { line: line.a, ...result };
        showResult(view, result);
        meter.set(result.benzerlik);
        heard.add(a); next.disabled = false;
        const red = result.kelimeler.filter(r => r.durum === 'yok').length, orange = result.kelimeler.filter(r => r.durum === 'hareke').length;
        if (!red && !orange) { g.mood('happy'); playCue('correct'); fx.confetti?.(stage, { count: 40 }); say('Maşallah! Bütün kelimeleri doğru okudun.'); }
        else { g.mood(); playCue('retry'); say((orange ? 'Turuncu kelimelerin harekesine dikkat. ' : '') + (red ? 'Kırmızı kelimeleri duyamadım. ' : '') +
          'Kelimeye dokun, kaplumbağa okusun. Sonra 🎤 ile bir daha oku.'); }
      }
      // The whole sûre, line after line, each lighting its words.
      function wholeSure() {
        const views = lines.map(line => lineView(line, { onWord: k => sayWord(line, views[line.a], k, () => views[line.a].clear()) }));
        stage.append(...views.map(v => v.box));
        stage.classList.add('whole');
        read.disabled = true; next.disabled = true;
        const go = n => {
          if (n === lines.length) { g.talk(false); stage.classList.remove('whole-playing'); finale(body, AYET_ADI + ' 🌟', () => { stage.classList.remove('whole'); a = 0; heard = new Set(); show(); }); return; }
          views[n].box.scrollIntoView({ block: 'center', behavior: 'smooth' });
          readLine(lines[n], views[n], () => wait(400, () => go(n + 1)));
        };
        say('Şimdi bütün sûreyi dinle ve takip et.', () => { g.talk(true); go(0); });
      }
      listen.onclick = () => { if (a < lines.length) { stopEar(); follow(); } };
      read.onclick = () => { if (a < lines.length) { stopEar(); readMode(); } };
      mic.onclick = () => { if (a < lines.length) readAloud(); };
      mine.onclick = () => { if (childVoice) { stopAll(); playClip(childVoice); } };
      next.onclick = () => { if (heard.has(a)) { stopEar(); a++; stage.classList.remove('whole'); show(); } };
      show();
    }

    /* ---------- 🧩 Eksik Kelime ---------- */
    function startGap() {
      // every line once with one gap, then three of the longer ones with two
      const plan = [...lines.map(line => ({ line, count: 1 })), ...shuffled(lines.filter(l => l.words.filter(hideable).length >= 2)).slice(0, 3).map(line => ({ line, count: 2 }))];
      const questions = plan.map(({ line, count }) => {
        const candidates = shuffled(line.words.map((w, k) => k).filter(k => hideable(line.words[k]) && wrongCards(line.words[k]).length === 2));
        return { line, gaps: candidates.slice(0, count).sort((x, y) => x - y) };
      }).filter(q => q.gaps.length);
      const steps = dotsRow(questions.length);
      const stage = el('div', 'ayet-stage');
      const cards = el('div', 'ayet-cards');
      const controls = el('div', 'ayet-controls');
      const again = pictureButton('Âyeti tekrar dinle', '🔊', 'ayet-listen');
      const next = pictureButton('Sonraki', '▶', 'ayet-next');
      controls.append(again, next);
      body.append(steps.row, stage, cards, controls);
      let n = 0, view = null, q = null, gapAt = 0, busy = false;
      // No instruction is said by itself (CLAUDE.md): it waits in the bubble, said when the bubble is tapped.
      const say = (text, then) => { g.set(text, () => instruct(text)); then?.(); };
      function ask() {
        stopAll();
        if (n === questions.length) { steps.mark(n); stage.replaceChildren(); cards.replaceChildren(); finale(body, '🧩 ' + AYET_ADI, () => open()); return; }
        steps.mark(n);
        q = questions[n]; gapAt = 0; busy = false;
        next.disabled = true;
        view = lineView(q.line, { gaps: q.gaps, onWord: k => sayWord(q.line, view, k, () => view.clear()) });
        stage.replaceChildren(view.box);
        deal();
        const first = n === 0 ? 'Dinle. Âyette boş yere hangi kelime gelir? Doğru kelimeyi tut, boşluğa götür.' : null;
        if (first) say(first, () => readLine(q.line, view, () => view.clear())); else readLine(q.line, view, () => view.clear());
      }
      // The cards for the gap being filled: the word and two that differ in a mark.
      function deal() {
        const k = q.gaps[gapAt];
        const right = q.line.words[k];
        view.words.forEach((node, j) => node.classList.toggle('target', j === k));
        cards.replaceChildren(...shuffled([right, ...wrongCards(right)]).map(text => {
          const card = el('button', 'ayet-card quran', text);
          card.type = 'button';
          card.dataset.cue = '';
          dragOrTap(card, () => choose(card, text === right), () => view.words[k]);
          return card;
        }));
      }
      function choose(card, right) {
        if (busy) return;
        const k = q.gaps[gapAt];
        if (!right) {
          playCue('oops'); g.mood('sad'); fx.bump(card, 'lab-shake');
          card.classList.add('wrong');
          // the right word is heard in the âyet
          wait(450, () => sayWord(q.line, view, k));
          wait(1400, () => { card.classList.remove('wrong'); g.mood(); });
          return;
        }
        playCue('correct'); g.mood('happy');
        const gap = view.words[k];
        gap.textContent = q.line.words[k];
        gap.classList.add('filled');
        card.classList.add('used');
        gapAt++;
        // the next gap's cards come at once, while the word is being said
        if (gapAt < q.gaps.length) { sayWord(q.line, view, k); deal(); return; }
        busy = true;
        cards.replaceChildren();
        view.words.forEach(node => node.classList.remove('target'));
        afterWord(q.line, view, k, () => wait(300, () => readLine(q.line, view, () => { next.disabled = false; steps.mark(n + 1); })));
      }
      again.onclick = () => q && readLine(q.line, view, () => view.clear());
      next.onclick = () => { n++; ask(); };
      ask();
    }

    /* ---------- 🧱 Yapboz ---------- */
    function startPuzzle() {
      const order = lines.filter(line => line.words.length >= 2);
      const steps = dotsRow(order.length);
      const stage = el('div', 'ayet-stage');
      const cards = el('div', 'ayet-cards');
      const controls = el('div', 'ayet-controls');
      const again = pictureButton('Âyeti dinle', '🔊', 'ayet-listen');
      const next = pictureButton('Sonraki', '▶', 'ayet-next');
      controls.append(again, next);
      body.append(steps.row, stage, cards, controls);
      let n = 0, view = null, line = null, at = 0, busy = false;
      // No instruction is said by itself (CLAUDE.md): it waits in the bubble, said when the bubble is tapped.
      const say = (text, then) => { g.set(text, () => instruct(text)); then?.(); };
      function ask() {
        stopAll();
        if (n === order.length) { steps.mark(n); stage.replaceChildren(); cards.replaceChildren(); finale(body, '🧱 ' + AYET_ADI, () => open()); return; }
        steps.mark(n);
        line = order[n]; at = 0; busy = false;
        next.disabled = true;
        view = lineView(line, { slots: true });
        stage.replaceChildren(view.box);
        const cardsFor = shuffled(line.words.map((w, k) => ({ w, k })));
        cards.replaceChildren(...cardsFor.map(({ w }) => {
          const card = el('button', 'ayet-card quran', w);
          card.type = 'button'; card.dataset.cue = '';
          dragOrTap(card, () => choose(card, w), () => view.words[at]);
          return card;
        }));
        mark();
        if (n === 0) say('Dinle. Kelimeleri sırayla âyete diz. İlk kelime sağdan başlar.', () => readLine(line, view, () => view.clear()));
        else readLine(line, view, () => view.clear());
      }
      const mark = () => view.words.forEach((node, j) => node.classList.toggle('target', j === at));
      function choose(card, w) {
        if (busy) return;
        // a word that comes twice (عَلَيْهِمْ) is right in either place
        if (bareText(w) !== bareText(line.words[at])) {
          playCue('oops'); g.mood('sad'); fx.bump(card, 'lab-shake');
          card.classList.add('wrong');
          wait(450, () => sayWord(line, view, at));
          wait(1400, () => { card.classList.remove('wrong'); g.mood(); mark(); });
          return;
        }
        playCue('correct');
        const slot = view.words[at];
        slot.textContent = w;
        slot.classList.add('filled');
        card.classList.add('used');
        const said = at++;
        // the next word can be taken at once, while this one is being said
        if (at < line.words.length) { sayWord(line, view, said); mark(); return; }
        busy = true;
        g.mood('happy');
        view.words.forEach(node => node.classList.remove('target'));
        afterWord(line, view, said, () => wait(300, () => readLine(line, view, () => { next.disabled = false; steps.mark(n + 1); })));
      }
      again.onclick = () => line && readLine(line, view, () => view.clear());
      next.onclick = () => { n++; ask(); };
      ask();
    }

    // A card is dragged onto the place it goes (target()) or tapped; either way `pick` decides.
    function dragOrTap(card, pick, target) {
      card.onpointerdown = event => {
        if (card.classList.contains('used')) return;
        const start = { x: event.clientX, y: event.clientY };
        const box = card.getBoundingClientRect();
        let moved = false;
        card.setPointerCapture?.(event.pointerId);
        const move = e => {
          const dx = e.clientX - start.x, dy = e.clientY - start.y;
          if (!moved && Math.hypot(dx, dy) < 8) return;
          moved = true;
          card.classList.add('dragging');
          card.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.06)';
        };
        const up = e => {
          card.removeEventListener('pointermove', move);
          card.removeEventListener('pointerup', up);
          card.removeEventListener('pointercancel', up);
          card.classList.remove('dragging');
          card.style.transform = '';
          if (!moved) return pick();
          const spot = target()?.getBoundingClientRect();
          const x = box.left + box.width / 2 + e.clientX - start.x, y = box.top + box.height / 2 + e.clientY - start.y;
          if (spot && x > spot.left - 30 && x < spot.right + 30 && y > spot.top - 30 && y < spot.bottom + 30) pick();
        };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerup', up);
        card.addEventListener('pointercancel', up);
      };
      card.onclick = null;
    }

    /* ---------- ⏱ Kelime zamanları (büyükler) ---------- */
    // Pick a line, ▶ plays it and ✋ is tapped as each word starts; the taps replace the guess on this device.
    // 📋 copies every line tapped again, to send so that they are written into deneme/ayet-zaman.js.
    (function timingPanel() {
      const pick = el('div', 'lab-tabs');
      const show = el('div', 'ayet-timing-line');
      const list = el('p', 'ayet-timing-list');
      const buttons = el('div', 'lab-actions');
      const tapStart = el('button', 'lab-primary', '▶ Dinle ve işaretle');
      const tap = el('button', 'lab-primary ayet-tap', '✋ Kelime');
      const check = el('button', 'lab-secondary', '🔊 Kontrol et');
      const reset = el('button', 'lab-secondary', '↺ Otomatik tahmin');
      const copy = el('button', 'lab-secondary', '📋 Kopyala');
      tap.disabled = true;
      buttons.append(tapStart, tap, check, reset, copy);
      const note = el('p', 'lab-note', 'Bir âyet seç, “Dinle ve işaretle”ye bas; okuyucu her kelimeye başlarken “Kelime”ye dokun. ' +
        'İlk dokunuş ilk kelime. Yeni zamanlar bu cihazda saklanır ve taslakta hemen kullanılır; “Kopyala” düzeltilen âyetleri gönderilecek yazı olarak kopyalar.');
      timing.append(pick, show, list, buttons, note);
      let a = 0, view = null, taps = null, started = 0, now = 0;
      lines.forEach((line, n) => {
        const b = el('button', '', arabicDigits(ayetNo(n)));
        b.type = 'button';
        b.onclick = () => { a = n; draw(); };
        pick.append(b);
      });
      function draw() {
        stopAll();
        Array.from(pick.children).forEach((b, n) => b.classList.toggle('on', n === a));
        view = lineView(lines[a], {});
        show.replaceChildren(view.box);
        const t = timesOf(a), mine = savedTimes()[AYET_SURE + '-' + a];
        list.textContent = t ? (mine ? '✋ Elle: ' : '🤖 Tahmin: ') + t.starts.map(s => s.toFixed(2)).join(' · ') + ' → son ' + t.end.toFixed(2) + ' sn' : 'Zaman yok';
      }
      tapStart.onclick = () => {
        taps = [];
        tap.disabled = false;
        view.clear();
        playTimed(lines[a].src, { tick: t => { now = t; }, then: () => { tap.disabled = true; finishTaps(); } });
      };
      tap.onclick = () => {
        if (!taps) return;
        taps.push(Math.round(now * 100) / 100);
        view.light(taps.length - 1);
        if (taps.length === lines[a].words.length) tap.disabled = true;
      };
      function finishTaps() {
        if (!taps || taps.length !== lines[a].words.length) { list.textContent = '⚠️ ' + (taps?.length || 0) + ' dokunuş; bu âyette ' + lines[a].words.length + ' kelime var. Yeniden dene.'; taps = null; return; }
        const all = savedTimes();
        all[AYET_SURE + '-' + a] = { starts: taps, end: Math.round(now * 100) / 100 };
        try { localStorage.setItem(AYET_KEY, JSON.stringify(all)); } catch {}
        taps = null;
        draw();
      }
      check.onclick = () => readLine(lines[a], view, () => view.clear());
      reset.onclick = () => {
        const all = savedTimes();
        delete all[AYET_SURE + '-' + a];
        try { localStorage.setItem(AYET_KEY, JSON.stringify(all)); } catch {}
        draw();
      };
      copy.onclick = async () => {
        const all = savedTimes();
        const keys = Object.keys(all).filter(k => k.startsWith(AYET_SURE + '-'));
        if (!keys.length) { list.textContent = 'Elle işaretlenen âyet yok.'; return; }
        const text = 'Âyet kelime zamanları (' + AYET_ADI + '):\n' + keys.map(k => {
          const n = Number(k.split('-')[1]);
          return (ayetNo(n) ? ayetNo(n) + '. âyet' : 'Besmele') + ' ' + JSON.stringify(all[k]);
        }).join('\n');
        try { await navigator.clipboard.writeText(text); list.textContent = '✓ Kopyalandı: ' + keys.length + ' âyet'; } catch { list.textContent = text; }
      };
      timing.addEventListener('toggle', () => { if (timing.open) draw(); else stopAll(); });
    })();
    /* ---------- 🔧 Dinleme testi (büyükler) ---------- */
    // Without a child at hand: Diyanet's own reading of a line goes to the ear (every word should be green); and the
    // numbers of the last reading (the child's or Diyanet's), with the child's voice as a WAV file to send.
    (function earPanel() {
      const pick = el('div', 'lab-tabs');
      const buttons = el('div', 'lab-actions');
      const tryIt = el('button', 'lab-primary', '🐢 Diyanet’in okuyuşuyla dene');
      const save = el('a', 'lab-secondary', '⬇ Son okuma (WAV)');
      save.hidden = true;
      buttons.append(tryIt, save);
      const table = el('div', 'ayet-ear-table');
      const note = el('p', 'lab-note', 'Dinleme cihazda yapılıyor (Tarteel’in Kur’an için eğittiği Whisper tiny modeli, ~23 MB, ilk kullanımda bir kez iner). ' +
        'Her kelime için: ort = kelimenin duyulma olasılığı (0’a yakınsa duyuldu), fark = bir harekesi değişmiş hâline üstünlüğü, eksik = âyetin o kelime olmadan ' +
        'hâline üstünlüğü. Yeşil: ikisi de 2’den büyük; turuncu: duyuldu ama bir hareke farkı yakın; kırmızı: duyulmadı.');
      earTest.append(pick, buttons, table, note);
      let a = 0;
      lines.forEach((line, n) => {
        const b = el('button', '', arabicDigits(ayetNo(n)));
        b.type = 'button';
        b.onclick = () => { a = n; Array.from(pick.children).forEach((x, m) => x.classList.toggle('on', m === n)); };
        pick.append(b);
      });
      pick.children[0].classList.add('on');
      const draw = r => {
        if (!r) return;
        table.innerHTML = '<p><b>' + (ayetNo(r.line) ? ayetNo(r.line) + '. âyet' : 'Besmele') + '</b> · benzerlik %' + r.benzerlik + ' · kodlayıcı ' + r.kodlayici +
          ' ms · çözücü ' + r.cozucu + ' ms</p><table><tr><th>Kelime</th><th>Durum</th><th>ort</th><th>fark</th><th>eksik</th></tr>' +
          r.kelimeler.map(k => '<tr class="' + k.durum + '"><td class="quran" dir="rtl">' + k.yazi + '</td><td>' + ({ dogru: '✓', hareke: '~', yok: '✗' })[k.durum] +
            '</td><td>' + k.ort.toFixed(2) + '</td><td>' + k.fark.toFixed(1) + '</td><td>' + k.eksik.toFixed(1) + '</td></tr>').join('') + '</table>';
        if (lastVoice) { save.hidden = false; save.href = URL.createObjectURL(wav(lastVoice)); save.download = 'ayet-' + r.line + '.wav'; }
      };
      tryIt.onclick = async () => {
        stopAll();
        tryIt.disabled = true;
        try {
          table.textContent = 'Hazırlanıyor…';
          await ayetWhisper.hazirla((got, all) => { table.textContent = 'Model iniyor… %' + Math.round(100 * got / all); });
          table.textContent = 'Dinleniyor…';
          const buf = await decoded(lines[a].src);
          const x = buf.getChannelData(0);
          const ses = E.resample(x, buf.sampleRate, 16000);
          const r = await ayetWhisper.puanla(ses, a);
          draw({ line: a, ...r });
        } catch (e) { table.textContent = '⚠️ ' + (e?.message || e); }
        tryIt.disabled = false;
      };
      earTest.addEventListener('toggle', () => { if (earTest.open) draw(lastResult); });
    })();
    open();
  }

  // Unknown or retired links (#kabuk) open the room.
  const direct = games.find(g => '#' + g.id === location.hash);
  if (direct) openGame(direct); else showHub();
  addEventListener('hashchange', () => { const g = games.find(x => '#' + x.id === location.hash); if (g) openGame(g); else showHub(); });
})();
