// Aile Ağacı (English for Kids, Ada 3 · Aile): the tanıtım of the Çekirdek Aile and Akrabalar etaps, Efe's family as a clean
// chart of game cards on the app's cream ground (the owner, 10.12.2026: no tree, no sky). Every word is a card, closed: warm
// cream and gold, the English word big, its Turkish under it and a beating orange Aç. Tapping it turns the card over in its own
// place (rotateY 180°, a little forward, scale 1.05) and says the word (the owner, 0.303.0: no zoom to the middle, no blur, no
// "tap an empty place"). The open side: the person's portrait in a big round frame (soft blue for a man or a boy, warm coral
// for a woman or a girl, gold for Efe), only the English and the Turkish under it (no 🔊, no child's name; Efe's card says
// Efe · Ben). A tap anywhere on an open card says the word again and the card hops; it never closes again. Thin, round-ended
// pastel green-grey lines join the cards (a small heart between husband and wife): from under a heart one trunk, one level
// line, an equal drop to each child (0.305.0); a line is dashed until its card opens, then solid. Little flowers mark each
// generation's lines (yellow the top, coral the middle, light blue the children, purple the cousin). When a card opens or is tapped, a gold light flows slowly (1.3 s a step) along its
// whole line of descent both ways at once (0.306.0): up to its parents, their parents and the ribbon at the top (cousin → aunt →
// Dede and Babaanne → relatives) and down to its children and grandchildren; the grandparents of etap 2 only light down, the
// children only up, a ribbon lights the whole chart top to bottom; each person it reaches glows (0.304.0). The card tapped
// grows to 1.12 with a gold glow, on top, and goes softly back when its light has finished (not when the word has been said). The word band at the top of the chart shows the word of
// the card last tapped, big: brother · erkek kardeş. The bar at the top fills a step for every card (the family ribbon is
// the last step of etap 1); once every card is open, the ribbon shines, leaves and confetti fall and Next Stage ▶ ends the etap.
// ⏭ Atla beside the bar goes on at once (to Kim O?); Next Stage ▶ takes its place.
// Two screens: agac: 1 is only the nuclear family, big (the family ribbon on top, father ♥ mother, then Emir, Efe, Nehir and
// Defne); once its five cards are open, the ribbon opens by itself (no Aç: it shines, says family, the bar is full). agac: 2 is the two-sided family (KARAKTERLER.md): the family of
// etap 1 comes open, and only the relatives are closed (Dede, Babaanne, anne tarafı dede, Anneanne, Hala, Amca, Teyze, Dayı,
// Selin), under the relatives · akrabalar ribbon (the owner, 0.304.0: open from the start, said when tapped, not counted).
// No he / she and no questions here: words, pictures and their sound only.
// The portraits: the owner's square portraits, assets/images/english/aile/<id>.webp (KARAKTERLER.md › Aile Ağacı portreleri).
// englishAileAgaci.oyna(c): c = { stage, agac: 1 | 2, kelimeler: [[english, turkish], …], baslik, bitti() }. Returns a stop function.
// englishAileAgaci.rozet(): the etap's picture on the path (HTML).
const englishAileAgaci = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
  const say = (word, yavas = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, yavas) : Promise.resolve(false));
  const sus = () => { window.speechSynthesis?.cancel(); if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const RESIM = name => 'assets/images/english/' + name + '.webp?v=5';
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };

  /* ---------- the people ----------
     w: the English word (the etap's), tr: the Turkish on the card (the person's own: hala, teyze …), ad: the child's name (only
     in the code, never on the card), cins: e (a man or a boy: the blue frame) or k (a woman or a girl: the coral frame), ben: Efe (gold, open) */
  const KISI = {
    efe: { ad: 'Efe', ben: true },
    baba: { w: 'father', tr: 'baba', cins: 'e' },
    anne: { w: 'mother', tr: 'anne', cins: 'k' },
    emir: { w: 'brother', tr: 'erkek kardeş', ad: 'Emir', cins: 'e' },
    nehir: { w: 'sister', tr: 'kız kardeş', ad: 'Nehir', cins: 'k' },
    defne: { w: 'baby', tr: 'bebek', ad: 'Defne', cins: 'k' },
    dede: { w: 'grandfather', tr: 'dede', cins: 'e' },
    babaanne: { w: 'grandmother', tr: 'babaanne', cins: 'k' },
    dede2: { w: 'grandfather', tr: 'dede', cins: 'e', resim: 'dede-anne' },
    anneanne: { w: 'grandmother', tr: 'anneanne', cins: 'k' },
    hala: { w: 'aunt', tr: 'hala', cins: 'k' },
    amca: { w: 'uncle', tr: 'amca', cins: 'e' },
    teyze: { w: 'aunt', tr: 'teyze', cins: 'k' },
    dayi: { w: 'uncle', tr: 'dayı', cins: 'e' },
    selin: { w: 'cousin', tr: 'kuzen', ad: 'Selin', cins: 'k' }
  };
  const resimOf = id => RESIM('aile/' + (KISI[id].resim || id));

  /* ---------- the lines (0.305.0, the owner) ----------
     A family's lines: one trunk straight down from under its heart (or ribbon) to one level line (the bus), the bus across, and
     from it a short drop, all the same length, to the top middle of each child's card: right angles, nothing drawn twice.
     yap(p, ad, [x, y0], bus, cocuklar, solid, renk, ust): p collects
       dallar: the drawn segments, [path, the cards whose opening makes it solid];
       yollar: the light's own path for each child, from the child's top up its drop, along the bus to the trunk and up it
               (only that child's way lights up, never the whole bus);
       ust:    the line of descent, upwards: node → [[light path key or null, the next node]] (a heart is a node of its own);
       cicek:  the little flowers, the generation's colour: one at the split (trunk and bus), one above each child's card;
               each knows where on which light paths it lies, so it glows as the light passes it.
     cocuklar: [[id, x, top, solid ids]]; kose: the flowers over the children on the bus's corners. */
  const cicekleri = (p, x, y, renk, yollar) => p.cicek.push({ x, y, renk, yollar });
  function yap(p, ad, [x, y0], bus, cocuklar, solid, renk, ust, kose = false) {
    const xs = cocuklar.map(c => c[1]).concat(x);
    p.dallar[ad + '-g'] = ['M' + x + ' ' + y0 + ' V' + bus, solid];
    p.dallar[ad + '-h'] = ['M' + Math.min(...xs) + ' ' + bus + ' H' + Math.max(...xs), solid];
    const ayrim = [];
    for (const [id, cx, top, ids] of cocuklar) {
      p.dallar[ad + '-' + id] = ['M' + cx + ' ' + bus + ' V' + top, ids];
      const key = id + '>' + ust, d1 = top - bus, d2 = Math.abs(cx - x), L = d1 + d2 + (bus - y0);
      p.yollar[key] = 'M' + cx + ' ' + top + ' V' + bus + ' H' + x + ' V' + y0;
      (p.ust[id] = p.ust[id] || []).push([key, ust]);
      // over the card's top; kose: on the bus's corner instead (over a heart there is no room)
      if (kose) cicekleri(p, cx, bus, renk, [[key, d1 / L]]);
      else cicekleri(p, cx, top - p.cs * 1.7, renk, [[key, p.cs * 1.7 / L]]);
      ayrim.push([key, (d1 + d2) / L]);
    }
    cicekleri(p, x, bus, renk, ayrim);
  }
  const yeni = (H, cs) => ({ H, cs, dallar: {}, yollar: {}, ust: {}, cicek: [] });

  /* ---------- the two screens ----------
     their own units: 100 wide, H high. A card: its middle (x, y) and size (w, h). kalp: the hearts. */
  const top = k => k.y - k.h / 2, bot = k => k.y + k.h / 2;
  function sahne1() {
    const p = yeni(116, 1), tepe = { x: 50, y: 10, w: 50, h: 15 };
    const k = {
      baba: { x: 26, y: 46, w: 34, h: 40 }, anne: { x: 74, y: 46, w: 34, h: 40 },
      emir: { x: 12.5, y: 100, w: 22.5, h: 30 }, efe: { x: 37.5, y: 100, w: 22.5, h: 30 },
      nehir: { x: 62.5, y: 100, w: 22.5, h: 30 }, defne: { x: 87.5, y: 100, w: 22.5, h: 30 }
    };
    const kalp = [50, 46], r = 2.3, cocuk = ['emir', 'efe', 'nehir', 'defne'];
    // the family ribbon over father and mother (yellow: the top); father ♥ mother; the heart over the four children (light blue)
    yap(p, 'tepe', [50, bot(tepe)], 21.5, ['baba', 'anne'].map(id => [id, k[id].x, top(k[id]), ['aile']]), ['aile'], 'sari', 'aile');
    p.dallar.baba = ['M' + (k.baba.x + k.baba.w / 2) + ' 46 H' + (50 - r), ['baba']];
    p.dallar.anne = ['M' + (k.anne.x - k.anne.w / 2) + ' 46 H' + (50 + r), ['anne']];
    p.yollar['kalp>baba'] = 'M' + (50 - r) + ' 46 H' + (k.baba.x + k.baba.w / 2);
    p.yollar['kalp>anne'] = 'M' + (50 + r) + ' 46 H' + (k.anne.x - k.anne.w / 2);
    p.ust.kalp = [['kalp>baba', 'baba'], ['kalp>anne', 'anne']];
    yap(p, 'cocuk', [50, kalp[1] + r], 77.5, cocuk.map(id => [id, k[id].x, top(k[id]), [id]]), cocuk, 'mavi', 'kalp');
    return Object.assign(p, { tepe, kartlar: k, kalpler: [kalp] });
  }
  function sahne2() {
    // the relatives ribbon on top; under it the grandparents, the father's and the mother's brothers and sisters, the children
    const p = yeni(124, .8), tepe = { x: 50, y: 5.5, w: 46, h: 9 };
    const k = {
      dede: { x: 12.5, y: 30, w: 19, h: 26 }, babaanne: { x: 35.5, y: 30, w: 19, h: 26 },
      dede2: { x: 64.5, y: 30, w: 19, h: 26 }, anneanne: { x: 87.5, y: 30, w: 19, h: 26 },
      hala: { x: 9, y: 71, w: 14, h: 21 }, amca: { x: 24, y: 71, w: 14.5, h: 21 }, baba: { x: 40.5, y: 71, w: 14.5, h: 21 },
      anne: { x: 59.5, y: 71, w: 14.5, h: 21 }, teyze: { x: 76, y: 71, w: 14.5, h: 21 }, dayi: { x: 91, y: 71, w: 14, h: 21 },
      selin: { x: 9, y: 110, w: 17, h: 24 }, emir: { x: 30, y: 110, w: 18, h: 24 }, efe: { x: 50, y: 110, w: 18, h: 24 },
      nehir: { x: 70, y: 110, w: 18, h: 24 }, defne: { x: 90, y: 110, w: 18, h: 24 }
    };
    // the hearts of the three couples: Dede ♥ Babaanne over amca, anne tarafı dede ♥ Anneanne over teyze, baba ♥ anne
    const kB = [24, 30], kA = [76, 30], kN = [50, 71], r = 2.3 * .8;
    yap(p, 'rel', [50, bot(tepe)], 13.5, [['kB', 24, kB[1] - r, ['rel']], ['kA', 76, kA[1] - r, ['rel']]], ['rel'], 'sari', 'rel', true);
    const orta = (ad, kalp, ids, buyuk) => yap(p, ad, [kalp[0], kalp[1] + r], 55.5,
      ids.map(id => [id, k[id].x, top(k[id]), id === 'baba' || id === 'anne' ? buyuk : [id]]), ids.filter(id => id !== 'baba' && id !== 'anne').concat(buyuk), 'mercan', ad);
    orta('kB', kB, ['hala', 'amca', 'baba'], ['dede', 'babaanne']);
    orta('kA', kA, ['anne', 'teyze', 'dayi'], ['dede2', 'anneanne']);
    const cocuk = ['emir', 'efe', 'nehir', 'defne'];
    yap(p, 'kN', [kN[0], kN[1] + r], 91, cocuk.map(id => [id, k[id].x, top(k[id]), [id]]), cocuk, 'mavi', 'kN');
    // the cousin: one straight line down from under her mother, the aunt (a little purple flower)
    p.dallar.selin = ['M9 ' + bot(k.hala) + ' V' + top(k.selin), ['selin']];
    p.yollar['selin>hala'] = 'M9 ' + top(k.selin) + ' V' + bot(k.hala);
    p.ust.selin = [['selin>hala', 'hala']];
    cicekleri(p, 9, top(k.selin) - p.cs * 1.7, 'mor', [['selin>hala', p.cs * 1.7 / (top(k.selin) - bot(k.hala))]]);
    // a heart: the couple beside it at once; the grandparents up to the ribbon through their heart
    Object.assign(p.ust, { kN: [[null, 'baba'], [null, 'anne']], kB: [[null, 'dede'], [null, 'babaanne'], ...p.ust.kB],
      kA: [[null, 'dede2'], [null, 'anneanne'], ...p.ust.kA], dede: [[null, 'kB']], babaanne: [[null, 'kB']], dede2: [[null, 'kA']], anneanne: [[null, 'kA']] });
    return Object.assign(p, { tepe, kartlar: k, kalpler: [kB, kA, kN], kalp: .8, taraf: [['Babanın tarafı', 14], ['Annenin tarafı', 86]] });
  }
  // the family of etap 1, open from the start in etap 2
  const CEKIRDEK = ['baba', 'anne', 'emir', 'nehir', 'defne'];

  // the leaves at the screen's edges, faint and still; a step of the bar
  const YAPRAK = (x, y, a, s) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')"><path d="M0 0 C6 -30 4 -60 0 -90" fill="none" stroke="#b9d79a" stroke-width="2" stroke-linecap="round"/>' +
    [[-12, 0], [-34, 1], [-58, 0], [-24, 2], [-46, 3]].map(([yy], i) => '<path d="M' + (i % 2 ? 1 : -1) + ' ' + yy + ' q' + (i % 2 ? 14 : -14) + ' -6 ' + (i % 2 ? 18 : -18) + ' -16 q' + (i % 2 ? -12 : 12) + ' 0 ' + (i % 2 ? -18 : 18) + ' 16 Z" fill="#cfe5b4"/>').join('') + '</g>';
  const SUS = '<svg class="aa-sus" viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden="true">' +
    YAPRAK(8, 330, 18, 1) + YAPRAK(392, 300, -20, 1) + YAPRAK(6, 600, 30, .8) + YAPRAK(396, 600, -32, .8) + '</svg>';
  // a little five-petalled flower (its colours in aile-agaci.css: sari, mercan, mavi, mor)
  const CICEK = '<g class="aa-cicek-ic">' + [0, 72, 144, 216, 288].map(a => '<circle class="yaprak" r=".62" cx="' + (Math.sin(a * Math.PI / 180) * .72).toFixed(2) +
    '" cy="' + (-Math.cos(a * Math.PI / 180) * .72).toFixed(2) + '"/>').join('') + '<circle class="orta" r=".46"/></g>';
  const YILDIZ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>';
  const KURDELE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18v8H3z M3 7l-2 4 2 4 M21 7l2 4-2 4"/><path d="M8 15l-1.5 6 3-2 1.5 2 1-6 M16 15l1.5 6-3-2-1.5 2-1-6"/></svg>';

  /* ---------- the etap's picture on the path: three faces joined by the lines, a heart ---------- */
  function rozet() {
    return '<span class="aa-rozet"><svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<path d="M30 36 H70 M50 36 V56 M28 72 V64 Q28 60 32 60 H68 Q72 60 72 64 V72 M50 60 V72" fill="none" stroke="#8cc46b" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M50 41 l-5 -5 a3 3 0 0 1 5 -4 a3 3 0 0 1 5 4 Z" fill="#ff7a9a"/>' +
      [[28, 34, '#9cc8f0'], [72, 34, '#f8a994'], [28, 76, '#9cc8f0'], [50, 78, '#f6cf55'], [72, 76, '#f8a994']].map(([x, y, c]) =>
        '<circle cx="' + x + '" cy="' + y + '" r="11" fill="#fffaf0" stroke="' + c + '" stroke-width="4"/>' +
        '<circle cx="' + (x - 3.2) + '" cy="' + (y - 1) + '" r="1.5" fill="#4a3a2e"/><circle cx="' + (x + 3.2) + '" cy="' + (y - 1) + '" r="1.5" fill="#4a3a2e"/>' +
        '<path d="M' + (x - 3) + ' ' + (y + 3) + ' q3 2.6 6 0" fill="none" stroke="#4a3a2e" stroke-width="1.4" stroke-linecap="round"/>').join('') + '</svg></span>';
  }

  /* ---------- the game ---------- */
  function oyna(c) {
    const live = { on: true };
    const zaman = [];
    const sonra = (ms, f) => zaman.push(setTimeout(() => { if (live.on) f(); }, ms));
    const no = c.agac === 2 ? 2 : 1, A = no === 2 ? sahne2() : sahne1();
    const kelime = new Map((c.kelimeler || []).map(([w, tr]) => [w, tr]));
    // the cards to open: etap 1 the nuclear family (then the family ribbon), etap 2 only the relatives
    const kapali = Object.keys(A.kartlar).filter(id => !KISI[id].ben && (no === 1 || !CEKIRDEK.includes(id)));
    const toplam = kapali.length + (no === 1 ? 1 : 0);
    // the ribbon on top: etap 1 family (the last card to open), etap 2 relatives (open from the start, not counted)
    const TEPE = no === 1 ? { id: 'aile', w: 'family', tr: kelime.get('family') || 'aile', fs: 6 } : { id: 'rel', w: 'relatives', tr: 'akrabalar', fs: 3.9 };
    const acik = new Set(Object.keys(A.kartlar).filter(id => !kapali.includes(id)));
    if (no === 2) acik.add('rel');
    const sozu = id => (id === TEPE.id ? TEPE : KISI[id]);
    let sayi = 0, bitti = false, aileHazir = false;

    const yuzde = (v, of) => (v / of * 100).toFixed(3) + '%';
    const yer = k => 'left:' + k.x + '%;top:' + yuzde(k.y, A.H) + ';width:' + k.w + '%;height:' + yuzde(k.h, A.H) + ';--w:' + k.w;
    // the word's size: as big as the card lets it be
    const fs = (w, metin) => Math.min(w * 0.19, w * 1.5 / Math.max(4, metin.length)).toFixed(2);
    const kartHtml = (id, k) => {
      const kisi = KISI[id], w = kisi.w || '', tr = kisi.tr || '', ac = acik.has(id);
      return '<div class="aa-kart ' + (kisi.ben ? 'ben' : 'cins-' + kisi.cins) + (ac ? ' acik' : '') + '" data-id="' + id + '" role="button" tabindex="0"' +
        ' aria-label="' + esc(kisi.ben ? 'Efe' : ac ? w + ', ' + tr : 'Kapalı kart: ' + w + ', ' + tr + '. Aç') + '"' +
        ' style="' + yer(k) + ';--fs:' + fs(k.w, w) + 'cqw">' +
        '<span class="aa-ic">' +
        (kisi.ben ? '' : '<span class="aa-yuz aa-on"><b lang="en">' + esc(w) + '</b><small>' + esc(tr) + '</small><i class="aa-ac">Aç</i></span>') +
        '<span class="aa-yuz aa-arka"><span class="aa-kutu"><span class="aa-cerceve"><img src="' + resimOf(id) + '" alt="" draggable="false"></span></span>' +
        (kisi.ben ? '<i class="aa-rozet-ben" aria-hidden="true">⭐</i>' : '') +
        '<span class="aa-etiket">' + (kisi.ben ? '<b>Efe</b><small>Ben</small>' : '<b lang="en">' + esc(w) + '</b><small>' + esc(tr) + '</small>') + '</span>' +
        '</span></span></div>';
    };
    // the ribbon on top: etap 1's family is asleep until the five are open, then it opens by itself (gold, rays behind it);
    // etap 2's relatives is open from the start
    const tepeHtml = () => {
      const ac = acik.has(TEPE.id), yazi = '<b lang="en">' + esc(TEPE.w) + '</b><small>· ' + esc(TEPE.tr) + '</small>';
      return '<div class="aa-kart aa-aile' + (ac ? ' acik' : ' kilit') + '" data-id="' + TEPE.id + '" role="button" tabindex="' + (ac ? 0 : -1) + '"' +
        ' aria-label="' + esc(TEPE.w + ', ' + TEPE.tr) + (ac ? '' : '. Önce beş kartı aç.') + '"' + (ac ? '' : ' aria-disabled="true"') +
        ' style="' + yer(A.tepe) + ';--fs:' + TEPE.fs + 'cqw"><i class="aa-isinlar" aria-hidden="true"></i>' +
        '<span class="aa-ic"><span class="aa-yuz aa-on"><span class="aa-kurdele">' + yazi + '</span></span>' +
        '<span class="aa-yuz aa-arka"><span class="aa-kurdele">' + yazi + '</span></span></span></div>';
    };

    const dallar = Object.entries(A.dallar).map(([id, [d]]) => '<path class="aa-dal" data-dal="' + id + '" d="' + d + '"/>').join('');
    const yollar = Object.entries(A.yollar).map(([key, d]) => '<path class="aa-dal" data-k="' + key + '" d="' + d + '" pathLength="1"/>').join('');
    const cicekler = A.cicek.map((c, i) => '<g class="aa-cicek ' + c.renk + '" data-i="' + i + '" transform="translate(' + c.x.toFixed(2) + ' ' + c.y.toFixed(2) +
      ') scale(' + (1.25 * A.cs) + ')">' + CICEK + '</g>').join('');
    // the bar: a step for every card to open (etap 1's last step is the family ribbon)
    const adimlar = Array.from({ length: toplam }, (_, i) => '<span class="aa-adim" style="left:' + ((i + 1) / toplam * 100).toFixed(2) + '%">' +
      (no === 1 && i === toplam - 1 ? KURDELE : YILDIZ) + '</span>').join('');
    c.stage.innerHTML = '<div class="rk aa">' +
      '<div class="ab-ust"><h2 id="eng1-prompt" tabindex="-1">' + esc(c.baslik) + '</h2><p class="ab-not">Bir karta dokun: kart dönsün, kelimeyi dinle!</p></div>' +
      '<div class="aa-ust-satir"><div class="aa-ilerleme" role="progressbar" aria-label="Açılan kartlar" aria-valuemin="0" aria-valuemax="' + toplam + '" aria-valuenow="0">' +
      '<span class="aa-cubuk"><i class="aa-dolu"></i>' + adimlar + '</span><b class="aa-sayi">0 / ' + toplam + '</b></div>' +
      '<button type="button" class="rk-ileri aa-ileri" hidden>Next Stage ▶</button>' +
      '<button type="button" class="rk-atla aa-atla" aria-label="Atla">Atla »</button></div>' +
      '<div class="aa-alan">' + SUS + '<p class="aa-bant" aria-live="polite"></p><div class="aa-agac agac-' + no + '" style="--H:' + A.H + '">' +
      '<svg class="aa-dallar" viewBox="0 0 100 ' + A.H + '" aria-hidden="true"><defs><filter id="aa-isilti" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".7"/></filter></defs>' +
      '<g class="aa-dal-govde">' + dallar + '</g><g class="aa-dal-isik">' + yollar + '</g><g class="aa-cicekler">' + cicekler + '</g>' +
      A.kalpler.map(([x, y]) => '<g class="aa-kalp" transform="translate(' + x + ' ' + y + ') scale(' + (A.kalp || 1) + ')"><circle r="2.3" fill="#fff" stroke="#f6c7cf" stroke-width=".45"/>' +
        '<path d="M0 1.2 l-1.3 -1.3 a.75 .75 0 0 1 1.3 -1 a.75 .75 0 0 1 1.3 1 Z" fill="#ff6f91"/></g>').join('') + '</svg>' +
      (A.taraf ? A.taraf.map(([ad, x]) => '<span class="aa-taraf" style="left:' + x + '%">' + esc(ad) + '</span>').join('') : '') +
      tepeHtml() +
      Object.entries(A.kartlar).map(([id, k]) => kartHtml(id, k)).join('') + '</div>' +
      '<div class="aa-yagmur" aria-hidden="true"></div></div></div>';

    const root = c.stage.querySelector('.aa'), agac = root.querySelector('.aa-agac');
    const svg = agac.querySelector('.aa-dallar');
    const ileri = root.querySelector('.aa-ileri');
    const kart = id => agac.querySelector('.aa-kart[data-id="' + id + '"]');
    const bant = root.querySelector('.aa-bant');

    // a line is solid once one of its cards is open
    const cizgiler = () => {
      svg.querySelectorAll('.aa-dal-govde [data-dal]').forEach(p => p.classList.toggle('acik', A.dallar[p.dataset.dal][1].some(id => acik.has(id))));
    };
    // the flowers on each light path: [the flower, where on the path (0 its lower end, 1 its upper end)]
    const yolCicek = {};
    A.cicek.forEach((c, i) => c.yollar.forEach(([key, t]) => (yolCicek[key] = yolCicek[key] || []).push([svg.querySelector('.aa-cicek[data-i="' + i + '"]'), t])));
    cizgiler();

    const ilerleme = () => {
      root.querySelectorAll('.aa-adim').forEach((y, i) => { if (i < sayi) y.classList.add('dolu'); });
      root.querySelector('.aa-dolu').style.width = (sayi / toplam * 100) + '%';
      root.querySelector('.aa-sayi').textContent = sayi + ' / ' + toplam;
      root.querySelector('.aa-ilerleme').setAttribute('aria-valuenow', sayi);
    };
    // the light of descent, step by step (1.3 s a line); each person it reaches glows. A new tap puts out the old light.
    const ADIM = 1300;
    let soyNo = 0;
    const soyuSondur = () => {
      svg.querySelectorAll('.aa-dal-isik .akis').forEach(p => { p.classList.remove('akis', 'asagi'); p.style.removeProperty('--g'); });
      svg.querySelectorAll('.aa-cicek.parla').forEach(g => g.classList.remove('parla'));
      agac.querySelectorAll('.aa-kart.soy').forEach(el => el.classList.remove('soy'));
    };
    // the line of descent downwards: the paths of A.ust walked the other way (a parent's heart down to each child)
    const ALT = {};
    for (const x in A.ust) for (const [key, y] of A.ust[x]) (ALT[y] = ALT[y] || []).push([key, x]);
    // the top generation of etap 2 only lights downwards (not up to the ribbon)
    const EN_UST = no === 2 ? ['dede', 'babaanne', 'dede2', 'anneanne'] : [];
    // one direction: step by step from the card (a line is one step; a heart or a couple, no line, is reached at once); a path
    // is lit even when its far end is already reached another way (both sides up to the same ribbon); its flowers glow as the
    // light passes them. Returns the steps it took.
    const yay = (id, harita, asagi, n, ulas) => {
      const adim = new Map([[id, 0]]), sira = [id];
      while (sira.length) {
        const x = sira.shift();
        for (const [key, y] of harita[x] || []) {
          if (!asagi && y === TEPE.id && EN_UST.includes(id)) continue;
          const t = adim.get(x) + (key ? 1 : 0);
          const p = key && svg.querySelector('.aa-dal-isik [data-k="' + key + '"]');
          if (p && !p.classList.contains('akis')) {
            const g0 = adim.get(x) * ADIM;
            p.style.setProperty('--g', g0 + 'ms');
            p.classList.toggle('asagi', asagi);
            void p.getBoundingClientRect();
            p.classList.add('akis');
            // a path runs from the child (0) up to the heart (1): going down, the light meets its flowers the other way round
            for (const [g, at] of yolCicek[key] || []) sonra(g0 + (asagi ? 1 - at : at) * ADIM, () => {
              if (n !== soyNo) return;
              g.classList.remove('parla'); void g.getBoundingClientRect(); g.classList.add('parla');
            });
          }
          if (adim.has(y) && adim.get(y) <= t) continue;
          adim.set(y, t);
          sira.push(y);
        }
      }
      let son = 0;
      adim.forEach((t, y) => { son = Math.max(son, t); if (y !== id && (!ulas.has(y) || ulas.get(y) > t)) ulas.set(y, t); });
      return son;
    };
    // the light of descent, both ways at once: up to the ancestors and down to the children and grandchildren (a ribbon: down
    // over the whole chart). Returns how long it flows (ms).
    const soy = id => {
      const n = ++soyNo;
      soyuSondur();
      const ulas = new Map();
      const son = Math.max(id === TEPE.id ? 0 : yay(id, A.ust, false, n, ulas), yay(id, ALT, true, n, ulas));
      ulas.forEach((t, y) => { const el = kart(y); if (el) sonra(t * ADIM, () => { if (n === soyNo) el.classList.add('soy'); }); });
      sonra(son * ADIM + 1800, () => { if (n === soyNo) soyuSondur(); });
      return son * ADIM;
    };
    // the card tapped grows a little forward with a gold glow while its light flows, then goes softly back
    let oneNo = 0;
    const one = (el, ms) => {
      const n = ++oneNo;
      agac.querySelectorAll('.aa-kart.one').forEach(k => { if (k !== el) k.classList.remove('one'); });
      el.classList.add('one');
      sonra(Math.max(ms, 1400), () => { if (n === oneNo) el.classList.remove('one'); });
    };
    const goster = id => {
      const k = id === 'efe' ? { w: 'Efe', tr: 'Ben' } : sozu(id);
      bant.innerHTML = '<b lang="en">' + esc(k.w) + '</b><small>· ' + esc(k.tr) + '</small>';
      bant.classList.remove('yeni'); void bant.offsetWidth; bant.classList.add('yeni', 'dolu');
    };
    // an open card hops: its open side (the portrait and the words, or the gold ribbon)
    const zipla = el => { const r = el.querySelector('.aa-arka'); r.classList.remove('zipla'); void r.offsetWidth; r.classList.add('zipla'); };
    const dinle = el => {
      zipla(el);
      goster(el.dataset.id);
      one(el, soy(el.dataset.id));
      say(sozu(el.dataset.id).w);
    };

    // after a card has turned: etap 1's family ribbon opens by itself once the five are open; every card open, the celebration
    const kontrol = () => {
      if (no === 1 && !aileHazir && kapali.every(id => acik.has(id))) {
        aileHazir = true;
        const el = kart(TEPE.id);
        el.classList.remove('kilit');
        el.removeAttribute('aria-disabled');
        el.tabIndex = 0;
        sonra(250, () => { el.classList.add('parla'); ac(el); });
        return;
      }
      if (!bitti && sayi >= toplam) kutla();
    };

    // the card turns over in its own place, a little forward, and its word is said
    const ac = el => {
      const id = el.dataset.id;
      if (el.classList.contains('acik') || el.classList.contains('kilit')) return;
      cue('tap');
      el.classList.add('acik', 'donuyor');
      el.setAttribute('aria-label', sozu(id).w + ', ' + sozu(id).tr);
      goster(id);
      say(sozu(id).w);
      acik.add(id);
      sayi++;
      ilerleme();
      sonra(420, () => { cizgiler(); one(el, soy(id)); cue('correct', { gain: 0.35 }); });
      sonra(800, () => { el.classList.remove('donuyor'); kontrol(); });
    };

    agac.querySelectorAll('.aa-kart').forEach(el => {
      const dokun = () => {
        if (!live.on) return;
        if (el.classList.contains('kilit')) { cue('retry', { gain: 0.4 }); if (typeof fx !== 'undefined') fx.bump(el, 'denied'); return; }
        if (!el.classList.contains('acik')) { ac(el); return; }
        if (el.classList.contains('donuyor')) return;
        cue('tap');
        // Efe's card hops and shows his line; an open card says its word again and hops
        if (el.classList.contains('ben')) { zipla(el); goster('efe'); one(el, soy('efe')); return; }
        dinle(el);
      };
      el.addEventListener('click', dokun);
      el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === el) { e.preventDefault(); dokun(); } });
    });

    // every card open: the family ribbon shines, leaves and flowers fall, confetti, and Next Stage ▶ beside the bar
    function kutla() {
      bitti = true;
      cue('island');
      root.classList.add('bitti');
      const yagmur = root.querySelector('.aa-yagmur');
      const parca = ['🍃', '🌸', '🍀', '🌼', '🍂', '🌿'];
      yagmur.innerHTML = Array.from({ length: 26 }, (_, i) => '<i style="left:' + (Math.random() * 96).toFixed(1) + '%;--g:' + (Math.random() * 1.4).toFixed(2) + 's;--t:' +
        (2.4 + Math.random() * 1.6).toFixed(2) + 's;--x:' + ((Math.random() - .5) * 90).toFixed(0) + 'px">' + parca[i % parca.length] + '</i>').join('');
      if (typeof fx !== 'undefined' && typeof fx.confetti === 'function') fx.confetti(c.stage.closest('dialog') || document.body, { count: 90 });
      sonra(4600, () => { yagmur.innerHTML = ''; });
      sonra(700, () => { atla.hidden = true; ileri.hidden = false; ileri.focus({ preventScroll: true }); });
    }
    ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    // ⏭ Atla (the tanıtım only, ingilizceoyunlar.md): beside the bar, on to Kim O? at once; Next Stage ▶ takes its place at the end
    const atla = root.querySelector('.aa-atla');
    atla.onclick = () => { cue('tap'); stop(); c.bitti(); };

    function stop() {
      live.on = false;
      zaman.forEach(clearTimeout);
      sus();
    }
    return stop;
  }

  return { oyna, rozet };
})();
