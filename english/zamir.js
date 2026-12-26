// Spot Işığında Kim Var? (English for Kids, Ada 3 · Kural İstasyonu, the owner 13.12.2026): the game of the etap Zamirler (zamir:
// true in kelimeler.js), in place of its cards. One dim stage (a deep night-blue room, a wooden floor), the same people all the
// time, cut from the owner's character sheets by tools/zamir_kes.py (assets/images/english/zamir/): Efe on the far left, his
// blue bag on the floor, Ela and Zeynep on the right, facing us; at the back, smaller, his brother Emir and his sister Nehir with
// their backs to us (the owner: their backs turned, they are not in the talk). A pronoun changes the people's poses (each turns
// round like a card), a spotlight falls on the ones it means (the others go dim):
//   I     Efe, his hand on his chest                            you 👤  Efe points at Ela; she turns to him (sen)
//   he    Efe, half turned away, points at Emir, who turns      you 👥  at Ela and Zeynep; both turn to him (siz)
//   she   … at Nehir, who turns round                           we      Efe, Ela and Zeynep wave at us together
//   it    Efe points at his bag                                 they    Efe, half turned away, points at Emir and Nehir,
//                                                                       who keep their backs to us
// The two yous are two buttons (the owner): one person, two people under the word.
//   1 (tanıtım): 8 buttons (4 + 4); a tap shows the pronoun's scene, the tag at the top shows the word and its Turkish, the word is
//     said. Every button tried: ⏭ Atla at the top becomes Next Stage ▶. ⏭ Atla goes on to the sınama at once.
//   2 (sınama, 8 questions): every pronoun once, in a new order. The word is said (tapping the tag says it again); three buttons:
//     the right one and two that are easy to mix up with it (he–she, we–they, I–you …; never both yous). The right one: the
//     scene, the spotlight, and a speech bubble over Efe with a short sentence (He is Emir. We are friends.), said too. A wrong
//     one turns red and shakes, the word is said again; after the second wrong one the right one glows. A pronoun's first try is
//     saved (c.sonuc(key, right); keys I, you, you2, he …). After the eighth: Next Stage ▶ where the buttons were.
//
// Üç Renkli Spot (the owner 13.12.2026, the etap am / is / are, zamir: 2; c.tur 'be'): the same stage, the same people, the lights
// in three colours (am blue, is orange, are turquoise-green: the child learns the rule from the light, so the buttons stay plain).
//   1 (tanıtım): three buttons, "… am", "… is", "… are". A tap lights its pronouns one after another in its colour, each with its
//     words over the lit ones' heads, said too: am → I am; is → he is, she is, it is; are → you are (Ela), you are (Ela and
//     Zeynep), we are, they are. A new tap stops the running one. All three tried: the Kural Kartı, every light on in its colour and
//     a card (I → am · he, she, it → is · you, we, they → are; a row says itself when tapped); ⏭ Atla becomes Next Stage ▶.
//   2 (sınama, 8 questions): Efe's bubble says the pronoun ("We …"), the people pose without light, the pronoun is said; the
//     three plain buttons. The right one: its coloured light, and the bubble becomes the sentence (We are friends.), said too. A
//     wrong one shakes; after the second the right one glows. First tries are saved as be-I, be-you2 …
//
// Kısık Spot (the owner 13.12.2026, the etap of not, zamir: 5; c.tur 'not'; between Üç Renkli Spot and Soru Işığı): the same stage.
//   1 (tanıtım): three plain buttons, "… am not", "… is not", "… are not". A tap lights its pronouns one after another in its
//     colour; for each Efe's bubble says a sentence (He is short.), then a grey not drops in after the verb and the light turns
//     low (He is not short.), said too: I am not sad · He is not short (Emir) · She is not tall (Nehir) · It is not big (the bag) ·
//     You are not tired (Ela) · You are not scared (Ela and Zeynep) · We are not hungry · They are not old. All three tried:
//     the Kural Kartı (am → am not · is → is not · are → are not; not = değil), ⏭ Atla becomes Next Stage ▶.
//   2 (sınama, 8 questions, every pronoun once): the light on whom the pronoun means, Efe's bubble with ✓ or ✗ at its front
//     and an empty box (✓ She … funny.); three buttons: the right one, its other half (is ↔ is not) and another verb with not.
//     ✓ is the plain verb, ✗ the verb with not. The right one: the light in the verb's colour (low with not), the sentence
//     whole, said. First tries are saved as not-she …
//
// Soru Işığı (the owner 13.12.2026, the etap of questions, zamir: 3; c.tur 'soru'): Üç Renkli Spot again, in the question form
// (the owner: only the patterns Am I …?, Is he …?, Are you …?; Efe asks every question, nobody answers, no dialogue).
//   1 (tanıtım): three plain buttons, "Am … ?", "Is … ?", "Are … ?". A tap lights its pronouns one after another in its colour,
//     and for each Efe asks a question in his bubble, its verb in that colour, said too: am → Am I hungry? · is → Is he tall?,
//     Is she clever?, Is it small? · are → Are you tired? (Ela), Are you quiet? (Ela and Zeynep), Are we friends?, Are they
//     hungry? All three tried: the Kural Kartı (Am I …? · Is he / she / it …? · Are you / we / they …?), ⏭ Atla becomes Next Stage ▶.
//   2 (sınama, 8 questions, every pronoun once): Efe's bubble has the question with an empty box (… they happy?), the pronoun is
//     said, the people pose without light; the child picks Am / Is / Are. The right one: the light on whom the pronoun means in
//     the verb's colour, the verb fills the box, the question is said. A wrong one shakes; after the second the right one glows.
//     First tries are saved as soru-they …
// englishZamir.oyna(c): c = { stage, asama: 1 | 2, tur ('zamir' | 'be' | 'soru'), kelimeler ([[en, tr], …]), baslik, sonuc(key, right), bitti() }.
// Returns a stop function. englishZamir.rozet(tur): the etap's picture on the path (HTML).
const englishZamir = (() => {
  const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const V = 2;
  const RESIM = name => 'assets/images/english/zamir/' + name + '.webp?v=' + V;
  const say = (word, slow = false) => (typeof ingilizceSes !== 'undefined' ? ingilizceSes.say(word, slow) : Promise.resolve(false));
  const sus = () => { if (typeof ingilizceSes !== 'undefined') ingilizceSes.stop(); };
  const cue = (name, o) => { if (typeof playCue === 'function') playCue(name, o); };

  /* ---------- the stage: where everyone stands (in % of the 3:2 stage) ---------- */
  // x: the feet's middle; y: the feet; boy: the figure's height (head to feet; a canvas of tools/zamir_kes.py is 560 px for a
  // 460 px figure, its feet on y 552, 480 px wide). Emir and Nehir stand at the back, so they are smaller and higher, a little to
  // the right, so Efe's speech bubble (2) stays clear of them.
  const KISI = {
    emir: { x: 45, y: 63, boy: 42, pozlar: ['arka', 'on'], ilk: 'arka', ad: 'Emir' },
    nehir: { x: 58, y: 63, boy: 32, pozlar: ['arka', 'on'], ilk: 'arka', ad: 'Nehir' },
    efe: { x: 14, y: 95, boy: 50, pozlar: ['duz', 'ben', 'isaret', 'arka', 'el'], ilk: 'duz', ad: 'Efe' },
    canta: { x: 39, y: 95, boy: 17, esya: true, ad: 'Çanta' },
    ela: { x: 70, y: 95, boy: 54, pozlar: ['duz', 'don', 'el'], ilk: 'duz', ad: 'Ela' },
    zeynep: { x: 88, y: 95, boy: 54, pozlar: ['duz', 'don', 'el'], ilk: 'duz', ad: 'Zeynep' }
  };
  // each pronoun: its word, its Turkish, the poses (everyone else stands as at the start), who the light falls on, and the
  // sentence Efe says in the sınama (only words of Ada 1–3; they get the Kural Kartı's am / is / are ready)
  const SAHNE = {
    'I': { w: 'I', tr: 'ben', poz: { efe: 'ben' }, isik: ['efe'], cumle: 'I am Efe.' },
    'you': { w: 'you', tr: 'sen', poz: { efe: 'isaret', ela: 'don' }, isik: ['ela'], cumle: 'You are Ela.' },
    'he': { w: 'he', tr: 'o (erkek)', poz: { efe: 'arka', emir: 'on' }, isik: ['emir'], cumle: 'He is Emir.' },
    'she': { w: 'she', tr: 'o (kız)', poz: { efe: 'arka', nehir: 'on' }, isik: ['nehir'], cumle: 'She is Nehir.' },
    'it': { w: 'it', tr: 'o (eşya)', poz: { efe: 'isaret' }, isik: ['canta'], cumle: 'It is a bag.' },
    'we': { w: 'we', tr: 'biz', poz: { efe: 'el', ela: 'el', zeynep: 'el' }, isik: ['efe', 'ela', 'zeynep'], cumle: 'We are friends.' },
    'you2': { w: 'you', tr: 'siz', poz: { efe: 'isaret', ela: 'don', zeynep: 'don' }, isik: ['ela', 'zeynep'], cumle: 'You are Ela and Zeynep.' },
    'they': { w: 'they', tr: 'onlar', poz: { efe: 'arka' }, isik: ['emir', 'nehir'], cumle: 'They are Emir and Nehir.' }
  };
  const SIRA = ['I', 'you', 'he', 'she', 'it', 'we', 'you2', 'they'];
  // Üç Renkli Spot: each verb, its colour (the light's rgb, the words' deeper tone) and its pronouns in the order they are lit
  const FIIL = {
    am: { isik: '92 172 255', yazi: '#1c6fd0', zamirler: ['I'] },
    is: { isik: '255 166 77', yazi: '#d9480f', zamirler: ['he', 'she', 'it'] },
    are: { isik: '56 217 180', yazi: '#08876b', zamirler: ['you', 'you2', 'we', 'they'] }
  };
  const FIILLER = ['am', 'is', 'are'];
  const fiilOf = k => FIILLER.find(f => FIIL[f].zamirler.includes(k));
  const buyuk = w => w === 'I' ? w : w[0].toUpperCase() + w.slice(1);
  // Soru Işığı (the owner 13.12.2026: as Üç Renkli Spot, but the question form; Efe asks every question, nobody answers): the
  // question about each pronoun, in the tanıtım and in the sınama (only words of Ada 1–3)
  const SORU_TANITIM = { I: 'hungry', you: 'tired', he: 'tall', she: 'clever', it: 'small', we: 'friends', you2: 'quiet', they: 'hungry' };
  const SORU_SINAMA = { I: 'tall', you: 'kind', he: 'brave', she: 'shy', it: 'big', we: 'friends', you2: 'funny', they: 'happy' };
  const soruCumle = (k, kalan) => buyuk(fiilOf(k)) + ' ' + SAHNE[k].w + ' ' + kalan + '?';
  // the question in Efe's bubble: the verb in its colour (or an empty box), and under you one person or two
  const kacIsaret = k => k === 'you' ? ' <span class="zm-kac" aria-hidden="true">👤</span>' : k === 'you2' ? ' <span class="zm-kac" aria-hidden="true">👥</span>' : '';
  const soruBalon = (k, kalan, bos) => (bos ? '<span class="zm-bos">…</span>' : '<b style="color:' + FIIL[fiilOf(k)].yazi + '">' + buyuk(fiilOf(k)) + '</b>') +
    ' ' + esc(SAHNE[k].w) + ' ' + esc(kalan) + '?' + kacIsaret(k);
  // Kısık Spot (the owner 13.12.2026: not, between am / is / are and the questions): the sentence about each pronoun in the
  // tanıtım (it is said, then not drops in), and in the sınama the word and whether it is true (✓) or not (✗)
  const NOT_TANITIM = { I: 'sad', you: 'tired', he: 'short', she: 'tall', it: 'big', we: 'hungry', you2: 'scared', they: 'old' };
  const NOT_SINAMA = { I: ['scared', false], you: ['kind', true], he: ['lazy', false], she: ['funny', true], it: ['red', false],
    we: ['friends', true], you2: ['bored', false], they: ['sad', false] };
  // the sentence: the verb in its colour (or an empty box), the grey not when it is there
  const notBalon = (k, kalan, deger) => esc(buyuk(SAHNE[k].w)) + ' ' + (deger === null ? '<span class="zm-bos">…</span>'
    : '<b style="color:' + FIIL[fiilOf(k)].yazi + '">' + fiilOf(k) + '</b>' + (deger ? ' <span class="zm-not">not</span>' : '')) + ' ' + esc(kalan) + '.' + kacIsaret(k);
  const notCumle = (k, kalan, olumsuz) => buyuk(SAHNE[k].w) + ' ' + fiilOf(k) + (olumsuz ? ' not' : '') + ' ' + kalan + '.';
  // the other verb, for the sınama's third button
  const BASKA = { am: 'is', is: 'are', are: 'is' };

  // the sınama's wrong buttons: the pronouns easy to mix up with each one (two are picked; never both yous)
  const KARISIR = {
    'I': ['you', 'we', 'he'], 'you': ['I', 'they', 'she'], 'you2': ['we', 'they', 'I'], 'he': ['she', 'it', 'they'],
    'she': ['he', 'it', 'I'], 'it': ['they', 'he', 'she'], 'we': ['they', 'you2', 'I'], 'they': ['we', 'he', 'she']
  };
  const mix = list => { const r = [...list]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // a button: the word, and under you one person or two (the owner: the plural you shows it is more than one)
  const dugmeIc = k => esc(SAHNE[k].w) + (k === 'you' ? '<span class="zm-kac" aria-hidden="true">👤</span>' : k === 'you2' ? '<span class="zm-kac" aria-hidden="true">👥</span>' : '');
  const dugmeAd = k => SAHNE[k].w + (k === 'you' ? ', sen' : k === 'you2' ? ', siz' : '');

  function oyna(c) {
    const live = { on: true };
    const asama = c.asama === 2 ? 2 : 1;
    const be = c.tur === 'be', soruMod = c.tur === 'soru', notMod = c.tur === 'not', renkli = be || soruMod || notMod;
    const kisiHTML = (id, k) => k.esya
      ? '<div class="zm-kisi zm-esya" data-id="' + id + '" role="img" aria-label="' + esc(k.ad) + '"><img src="' + RESIM('canta') + '" alt="" draggable="false"></div>'
      : '<div class="zm-kisi" data-id="' + id + '" role="img" aria-label="' + esc(k.ad) + '">' +
        k.pozlar.map(p => '<img data-poz="' + p + '"' + (p === k.ilk ? ' class="acik"' : '') + ' src="' + RESIM(id + '-' + p) + '" alt="" draggable="false">').join('') + '</div>';
    const not = notMod ? (asama === 1 ? '🔦 Düğmelere dokun: not gelince ne oluyor?' : '✓ mu, ✗ mi? Doğru düğmeye dokun!')
      : soruMod ? (asama === 1 ? '🔦 Düğmelere dokun: Efe nasıl soruyor?' : '❓ Efe ne soruyor? Doğru düğmeye dokun!')
      : be ? (asama === 1 ? '🔦 Düğmelere dokun, ışıkların rengine bak!' : '💬 Efe ne diyor? Doğru düğmeye dokun!')
      : asama === 1 ? '🔦 Düğmelere dokun, ışık kimin üstüne düşüyor?' : '👂 Dinle, doğru düğmeye dokun!';
    const fiilDugme = f => '<button type="button" class="zm-dugme zm-fiil" data-f="' + f + '" lang="en" aria-label="' + f + '"><span class="zm-nokta" aria-hidden="true">…</span> ' + f +
      (asama === 1 ? '<i class="rk-tik" aria-hidden="true">✓</i>' : '') + '</button>';
    const notDugme = f => '<button type="button" class="zm-dugme zm-fiil" data-f="' + f + '" lang="en" aria-label="' + f + ' not"><span class="zm-nokta" aria-hidden="true">…</span> ' + f +
      ' not<i class="rk-tik" aria-hidden="true">✓</i></button>';
    const soruDugme = f => '<button type="button" class="zm-dugme zm-fiil" data-f="' + f + '" lang="en" aria-label="' + buyuk(f) + '">' + buyuk(f) +
      ' <span class="zm-nokta" aria-hidden="true">… ?</span><i class="rk-tik" aria-hidden="true">✓</i></button>';
    const TOPLAM = asama === 1 && renkli ? FIILLER.length : SIRA.length;   // the bar's dots: the buttons to try, then the questions
    c.stage.innerHTML = '<div class="rk tam zm' + (renkli ? ' zm-be' : '') + (soruMod ? ' zm-soru' : '') + '">' + englishUstBar.ust({ baslik: esc(c.baslik), not: not, toplam: TOPLAM, sol: asama === 2 && !renkli ? englishUstBar.ses('zm-dinle', 'Tekrar dinle') : '', sag: asama === 1 ? englishUstBar.atla : '' }) +
      '<div class="rk-alan zm-alan tam-sahne"><div class="zm-sahne">' +
      '<div class="zm-oda" aria-hidden="true"><i class="zm-duvar"></i><i class="zm-zemin"></i></div>' +
      '<div class="zm-perde" aria-hidden="true"></div>' +
      Object.entries(KISI).map(([id, k]) => kisiHTML(id, k)).join('') +
      Object.keys(KISI).map(id => '<i class="zm-isik" data-id="' + id + '" aria-hidden="true"></i><i class="zm-havuz" data-id="' + id + '" aria-hidden="true"></i>').join('') +
      '<div class="zm-balon" aria-live="polite" lang="en"></div>' +
      '<div class="bb-etiket zm-etiket" aria-live="polite"><div class="bb-etiket-yazi"></div></div>' +
      (renkli ? '<div class="zm-ust" aria-live="polite" lang="en"></div><div class="zm-kart" hidden></div>' : '') +
      '</div>' +
      '<div class="rk-alt"><button type="button" class="rk-ileri" hidden>Next Stage ▶</button>' +
      '<div class="zm-dugmeler' + (asama === 2 || renkli ? ' uc' : '') + (notMod ? ' zm-not-dugmeler' : '') + '">' +
      (notMod ? (asama === 1 ? FIILLER.map(notDugme).join('') : '<button type="button" class="zm-dugme" lang="en"></button>'.repeat(3))
        : soruMod ? FIILLER.map(soruDugme).join('')
        : be ? FIILLER.map(fiilDugme).join('') : (asama === 1 ? SIRA : [0, 1, 2]).map(k => asama === 1
        ? '<button type="button" class="zm-dugme" data-k="' + k + '" lang="en" aria-label="' + esc(dugmeAd(k)) + '">' + dugmeIc(k) + '<i class="rk-tik" aria-hidden="true">✓</i></button>'
        : '<button type="button" class="zm-dugme" lang="en"></button>').join('')) +
      '</div></div></div></div>';
    const root = c.stage.querySelector('.zm'), alan = root.querySelector('.rk-alan'), sahne = root.querySelector('.zm-sahne');
    const alt = root.querySelector('.rk-alt'), atla = root.querySelector('.ub-atla'), ileri = root.querySelector('.rk-ileri');
    const kutuDugme = root.querySelector('.zm-dugmeler');
    const etiket = root.querySelector('.zm-etiket'), etiketYazi = etiket.querySelector('.bb-etiket-yazi');
    const balon = root.querySelector('.zm-balon');
    const buttons = [...root.querySelectorAll('.zm-dugme')];
    const bar = (englishUstBar.ucur(root), englishUstBar.kur(root, TOPLAM));
    const kisiler = Object.fromEntries([...root.querySelectorAll('.zm-kisi')].map(e => [e.dataset.id, e]));
    const isiklar = [...root.querySelectorAll('.zm-isik, .zm-havuz')];

    /* ---------- the stage: it fills the room above the buttons; the people stand in a 3:2 box at its bottom ---------- */
    // On a phone held upright the stage is taller than 3:2: the wall goes up above them (the tag floats there), the people
    // keep their size and places. Their places are % of that box (KISI); the light's cone falls from the stage's top.
    const zemin = root.querySelector('.zm-zemin');
    function yerlestir() {
      if (!root.isConnected) return;
      const w = alan.clientWidth, h = alan.clientHeight;
      if (!w || !h) return;
      const altH = alt.offsetHeight + 12;
      // the stage is the whole window; its floor goes on under the buttons, the people stand above them
      const sw = w, sh = h, dip = h - altH;
      // upright, the box is a little narrower (1.3), so the people are bigger on a phone
      const oran = dip > sw * 0.8 ? 1.3 : 1.5;
      const kw = Math.min(sw - 12, (dip - 40) * oran), kh = kw / oran, kx = (sw - kw) / 2, ky = dip - kh;
      sahne.style.setProperty('--kh', kh + 'px');
      zemin.style.top = ky + kh * 0.52 + 'px';
      const X = p => kx + kw * p / 100, Y = p => ky + kh * p / 100, B = p => kh * p / 100;
      geo = { X, Y, B, sw, sh };
      const etiket = root.querySelector('.zm-etiket');
      if (etiket) englishUstBar.tabela(etiket, alan, h < englishUstBar.ALCAK ? X(KISI.efe.x) - B(KISI.efe.boy) * .3 : 0);
      for (const [id, k] of Object.entries(KISI)) {
        // a figure's canvas (tools/zamir_kes.py): 560 px high for a 460 px figure, its feet on y 552, 480 px wide; the bag's is square
        const ch = k.esya ? B(k.boy) : B(k.boy) * 560 / 460, cw = k.esya ? ch : ch * 480 / 560;
        const ust = k.esya ? Y(k.y) - ch : Y(k.y) - ch * 552 / 560;
        Object.assign(kisiler[id].style, { left: X(k.x) - cw / 2 + 'px', top: ust + 'px', width: cw + 'px', height: ch + 'px' });
        const genis = Math.max(B(k.boy) * 0.75, B(12));
        Object.assign(isik[id].style, { left: X(k.x) + 'px', width: genis + 'px', height: Y(k.y) + B(2) + 'px' });
        Object.assign(havuz[id].style, { left: X(k.x) + 'px', top: Y(k.y) + 'px', width: genis * 1.15 + 'px', height: B(k.boy) * 0.12 + 'px' });
      }
      // Efe's speech bubble (2): above his head, from the stage's left edge to just before Emir (so it never hides him), its
      // tail pointing down at Efe
      const e = KISI.efe, sol = Math.max(6, X(KISI.efe.x) - B(KISI.efe.boy) * 0.6);
      const bw = Math.max(110, X(KISI.emir.x) - B(KISI.emir.boy) * 0.2 - 4 - sol);
      Object.assign(balon.style, { left: sol + 'px', bottom: sh - (Y(e.y) - B(e.boy) - 4) + 'px', width: bw + 'px' });
      balon.style.setProperty('--kuyruk', X(e.x) - sol + 'px');
      if (ustIds) ustYerlestir();
    }
    let geo = null, ustIds = null;
    const ust = root.querySelector('.zm-ust'), kart = root.querySelector('.zm-kart');
    // Üç Renkli Spot: the words over the lit ones' heads, in the middle of them, just above the highest head
    function ustYerlestir() {
      if (!geo || !ust || !ustIds) return;
      const { X, Y, B, sw, sh } = geo;
      const x = ustIds.reduce((t, id) => t + X(KISI[id].x), 0) / ustIds.length;
      const tepe = Math.min(...ustIds.map(id => Y(KISI[id].y) - B(KISI[id].boy)));
      const yw = ust.offsetWidth || 100;
      ust.style.left = Math.min(sw - yw / 2 - 6, Math.max(yw / 2 + 6, x)) + 'px';
      ust.style.bottom = Math.min(sh - ust.offsetHeight - 6, sh - tepe + 6) + 'px';
    }
    function ustYaz(k, f) {
      if (!ust) return;
      if (!k) { ust.classList.remove('acik'); ustIds = null; return; }
      ust.innerHTML = '<span>' + esc(SAHNE[k].w) + '</span> <b style="color:' + FIIL[f].yazi + '">' + f + '</b>';
      ust.style.setProperty('--renk', FIIL[f].isik);
      ustIds = SAHNE[k].isik;
      ust.classList.add('acik');
      ustYerlestir();
      ust.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    const isik = {}, havuz = {};
    for (const e of root.querySelectorAll('.zm-isik')) isik[e.dataset.id] = e;
    for (const e of root.querySelectorAll('.zm-havuz')) havuz[e.dataset.id] = e;
    for (const [id, k] of Object.entries(KISI)) kisiler[id].style.setProperty('--z', k.y > 80 ? 3 : 2);
    const ro = new ResizeObserver(yerlestir);
    ro.observe(alan);

    /* ---------- the tag ---------- */
    function etiketYaz(w, t) {
      etiketYazi.innerHTML = w ? '<b lang="en">' + esc(w) + '</b> <i>·</i> <small lang="tr">' + esc(t) + '</small>'
        : '<span class="bb-davet">' + (asama === 1 ? 'Bir düğmeye dokun!' : '👂 Dinle ve seç!') + '</span>';
    }
    async function etiketCevir(w, t) {
      const a = etiketYazi.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(.4)', opacity: 0 }], { duration: 130, fill: 'forwards' });
      await a.finished.catch(() => {});
      etiketYaz(w, t);
      a.cancel();
      etiketYazi.animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.3,.7,.4,1.3)' });
    }
    etiketYaz(null);
    let kelime = null;
    root.querySelector('.zm-dinle')?.addEventListener('click', () => etiket.onclick());
    etiket.onclick = () => { const w = asama === 2 && sorulan ? SAHNE[sorulan].w : kelime; if (w) { sus(); say(w); } };

    /* ---------- a pronoun's scene: the poses, then the light ---------- */
    // a pose changes with a turn: the figure turns away like a card (the old pose), and turns back as the new one, with a little step
    function poz(id, p) {
      const e = kisiler[id];
      const simdi = e.querySelector('img.acik'), yeni = e.querySelector('img[data-poz="' + p + '"]');
      if (!yeni || simdi === yeni) return;
      e.animate([{ transform: 'perspective(700px) rotateY(0) translateY(0)' }, { transform: 'perspective(700px) rotateY(88deg) translateY(-3%)' }],
        { duration: 150, easing: 'ease-in' }).finished.then(() => {
        if (!live.on) return;
        simdi?.classList.remove('acik');
        yeni.classList.add('acik');
        e.animate([{ transform: 'perspective(700px) rotateY(-88deg) translateY(-3%)' }, { transform: 'perspective(700px) rotateY(8deg) translateY(-1%)', offset: .75 },
          { transform: 'perspective(700px) rotateY(0) translateY(0)' }], { duration: 300, easing: 'ease-out' });
      }).catch(() => {});
    }
    // the stage as at the start: everyone in their first pose, no light
    function sifirla() {
      for (const [id, k] of Object.entries(KISI)) if (!k.esya) poz(id, k.ilk);
      sahne.classList.remove('karanlik');
      for (const e of isiklar) e.classList.remove('acik');
      for (const e of Object.values(kisiler)) e.classList.remove('isikta');
    }
    // o.renk: the light's colour (an rgb triple; none: the warm white); o.isiksiz: only the poses, no light
    function goster(anahtar, o = {}) {
      const s = SAHNE[anahtar];
      for (const [id, k] of Object.entries(KISI)) if (!k.esya) poz(id, s.poz[id] || k.ilk);
      if (o.isiksiz) { yak({}, false); return; }
      yak(Object.fromEntries(s.isik.map(id => [id, o.renk])), true);
    }
    // the lights: harita = { id: colour or undefined }; the ones in it lit, the rest dim
    function yak(harita, zipla) {
      const ids = Object.keys(harita);
      sahne.classList.toggle('karanlik', ids.length > 0);
      for (const e of [...isiklar, ...Object.values(kisiler)]) {
        const id = e.dataset.id, acik = ids.includes(id);
        e.classList.toggle(e.classList.contains('zm-kisi') ? 'isikta' : 'acik', acik);
        if (acik && harita[id]) e.style.setProperty('--renk', harita[id]); else e.style.removeProperty('--renk');
      }
      if (zipla) for (const id of ids) {
        const e = kisiler[id];
        setTimeout(() => { if (live.on) e.animate([{ translate: '0 0' }, { translate: '0 -4%', offset: .35 }, { translate: '0 0' }], { duration: 520, easing: 'ease-out' }); }, 460);
      }
    }
    function balonGoster(t) {
      balon.textContent = t;
      balon.classList.add('acik');
      balon.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    }
    const balonGizle = () => balon.classList.remove('acik');

    /* ---------- the end ---------- */
    let bitti = false;
    const salla1 = b => b.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
    let ipucu = 0;
    const ipucuDur = () => { clearInterval(ipucu); ipucu = 0; };
    function stop() { live.on = false; sus(); ro.disconnect(); ipucuDur(); }
    if (atla) atla.onclick = () => { cue('tap'); stop(); c.bitti(); };
    function ileriYap() {
      kutla();
      englishUstBar.gec(root);
    }
    function sinamaBitti() {
      for (const o of buttons) o.disabled = true;
      kutuDugme.style.visibility = 'hidden';
      bar.biten(TOPLAM);
      kutla();
      ileri.hidden = false;
      ileri.animate([{ opacity: 0, transform: 'translateY(16px) scale(.6)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
      ileri.onclick = () => { cue('tap'); stop(); c.bitti(); };
    }

    /* ---------- Kısık Spot 1: a button lights its pronouns one after another; each sentence, then not drops in ---------- */
    if (notMod && asama === 1) {
      const denendi = new Set();
      let tur = 0;   // a new tap stops the running row of lights
      function kartGoster() {
        balonGizle();
        sahne.classList.remove('kisik');
        poz('efe', 'ben'); poz('emir', 'on'); poz('nehir', 'on'); poz('ela', 'duz'); poz('zeynep', 'duz');
        yak({ efe: FIIL.am.isik, emir: FIIL.is.isik, nehir: FIIL.is.isik, canta: FIIL.is.isik, ela: FIIL.are.isik, zeynep: FIIL.are.isik }, false);
        // the Kural Kartı: am → am not · is → is not · are → are not
        kart.innerHTML = '<p class="zm-kart-bas">📐 Kural Kartı · not = değil</p>' + FIILLER.map(f =>
          '<button type="button" class="zm-kart-satir" data-f="' + f + '" lang="en" style="--renk:' + FIIL[f].isik + ';--yazi:' + FIIL[f].yazi + '">' +
          '<span class="zm-kart-z">' + f + '</span><span class="zm-kart-ok" aria-hidden="true">→</span><b>' + f + ' not</b></button>').join('');
        kart.hidden = false;
        kart.animate([{ transform: 'scale(.5)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.3)' });
        for (const r of kart.querySelectorAll('.zm-kart-satir')) r.onclick = () => {
          const f = r.dataset.f;
          salla1(r);
          sus();
          say(f + ', ' + f + ' not');
        };
      }
      async function sirala(f) {
        const benim = ++tur, ok = () => live.on && benim === tur;
        for (const k of FIIL[f].zamirler) {
          if (!ok()) return;
          balonGizle();
          sahne.classList.remove('kisik');
          goster(k, { renk: FIIL[f].isik });
          await wait(450);
          if (!ok()) return;
          // the sentence, said; then not drops in after the verb and the light turns low
          balonGoster('');
          balon.innerHTML = notBalon(k, NOT_TANITIM[k], false);
          sus();
          await Promise.all([say(notCumle(k, NOT_TANITIM[k], false)), wait(1200)]);
          if (!ok()) return;
          balon.innerHTML = notBalon(k, NOT_TANITIM[k], true);
          balon.querySelector('.zm-not')?.animate([{ transform: 'translateY(-26px)', opacity: 0 }, { transform: 'translateY(4px)', opacity: 1, offset: .7 },
            { transform: 'translateY(0)' }], { duration: 450, easing: 'ease-out' });
          sahne.classList.add('kisik');
          sus();
          await Promise.all([say(notCumle(k, NOT_TANITIM[k], true)), wait(1500)]);
          await wait(300);
        }
        if (!ok()) return;
        denendi.add(f); bar.biten(denendi.size);
        buttons.find(b => b.dataset.f === f)?.classList.add('yapildi');
        if (FIILLER.every(x => denendi.has(x))) {
          await wait(500);
          if (!ok()) return;
          kartGoster();
          if (!bitti) { bitti = true; setTimeout(() => { if (live.on) ileriYap(); }, 600); }
        }
      }
      for (const b of buttons) b.onclick = () => {
        if (!live.on) return;
        ipucuDur();
        salla1(b);
        cue('tap', { gain: 0.4 });
        for (const o of buttons) o.classList.toggle('secili', o === b);
        kart.hidden = true;
        sus();
        sirala(b.dataset.f);
      };
      let n = 0;
      ipucu = setInterval(() => {
        if (!live.on) return;
        const b = buttons[n++ % buttons.length];
        b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-5deg) scale(1.06)' }, { transform: 'rotate(4deg) scale(1.06)' }, { transform: 'rotate(0)' }], { duration: 700, easing: 'ease-in-out' });
      }, 2600);
      yerlestir();
      return stop;
    }

    /* ---------- Kısık Spot 2: ✓ or ✗ over the lit one, the child picks is or is not (or am, are) ---------- */
    if (notMod) {
      const sira = mix(SIRA);
      let soru = 0, yanlis = 0, sorulan = null, busy = false, dogru = '';
      const dinlet = () => { if (!live.on || !sorulan) return; sus(); say(SAHNE[sorulan].w); };
      balon.onclick = dinlet;
      // ✓ or ✗ at the front of Efe's bubble (true, or not true)
      const isaretHTML = olumlu => '<span class="zm-isaret' + (olumlu ? '' : ' yok') + '" aria-label="' + (olumlu ? 'doğru' : 'değil') + '">' + (olumlu ? '✓' : '✗') + '</span> ';
      function sor() {
        if (!live.on) return;
        sorulan = sira[soru];
        yanlis = 0;
        const [kalan, olumlu] = NOT_SINAMA[sorulan], f = fiilOf(sorulan);
        dogru = olumlu ? f : f + ' not';
        root.dataset.soru = dogru;   // for the trials (dene sinama)
        // the right one, its other half (is ↔ is not), and another verb with not
        const secenek = mix([dogru, olumlu ? f + ' not' : f, BASKA[f] + ' not']);
        bar.soru(soru);
        buttons.forEach((b, i) => {
          b.dataset.v = secenek[i];
          b.textContent = secenek[i];
          b.setAttribute('aria-label', secenek[i]);
          b.disabled = false;
          b.classList.remove('dogru', 'yanlis', 'sondu', 'ipucu-kalici', 'secili');
          b.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, delay: i * 60, easing: 'ease-out', fill: 'backwards' });
        });
        sahne.classList.remove('kisik');
        goster(sorulan);
        setTimeout(() => {
          if (!live.on) return;
          balonGoster('');
          balon.innerHTML = isaretHTML(olumlu) + notBalon(sorulan, kalan, null);
          dinlet();
        }, 350);
      }
      for (const b of buttons) b.onclick = async () => {
        const v = b.dataset.v;
        if (busy || !live.on || b.disabled || !sorulan) return;
        salla1(b);
        if (v !== dogru) {
          if (!yanlis) c.sonuc?.('not-' + sorulan, false);
          yanlis++;
          busy = true;
          b.disabled = true; b.classList.add('yanlis');
          cue('retry', { gain: 0.4 });
          await wait(650);
          if (!live.on) return;
          if (yanlis >= 2) buttons.find(o => o.dataset.v === dogru)?.classList.add('ipucu-kalici');
          busy = false;
          dinlet();
          return;
        }
        if (!yanlis) c.sonuc?.('not-' + sorulan, true);
        busy = true;
        b.classList.remove('ipucu-kalici');
        b.classList.add('dogru');
        for (const o of buttons) if (o !== b) o.classList.add('sondu');
        cue('correct', { gain: 0.5 });
        sus();
        // the light in the verb's colour (low with not), the sentence whole, said
        const [kalan, olumlu] = NOT_SINAMA[sorulan], f = fiilOf(sorulan);
        goster(sorulan, { renk: FIIL[f].isik });
        sahne.classList.toggle('kisik', !olumlu);
        await wait(350);
        if (!live.on) return;
        balon.innerHTML = isaretHTML(olumlu) + notBalon(sorulan, kalan, !olumlu);
        balon.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
        await Promise.all([say(notCumle(sorulan, kalan, !olumlu)), wait(1100)]);
        if (!live.on) return;
        bar.biten(soru + 1);
        await wait(900);
        if (!live.on) return;
        balonGizle();
        soru++;
        if (soru < sira.length) {
          sifirla();
          await wait(450);
          if (!live.on) return;
          busy = false;
          sor();
          return;
        }
        sorulan = null;
        sahne.classList.remove('kisik');
        sinamaBitti();
      };
      englishUstBar.hazir(root).then(() => setTimeout(sor, 600));
      yerlestir();
      return stop;
    }

    /* ---------- Soru Işığı 1: a button lights its pronouns one after another, Efe asks about each ---------- */
    if (soruMod && asama === 1) {
      const denendi = new Set();
      let tur = 0;   // a new tap stops the running row of lights
      const zamirler = f => [...new Set(FIIL[f].zamirler.map(k => SAHNE[k].w))];
      function kartGoster() {
        balonGizle();
        poz('efe', 'ben'); poz('emir', 'on'); poz('nehir', 'on'); poz('ela', 'duz'); poz('zeynep', 'duz');
        yak({ efe: FIIL.am.isik, emir: FIIL.is.isik, nehir: FIIL.is.isik, canta: FIIL.is.isik, ela: FIIL.are.isik, zeynep: FIIL.are.isik }, false);
        // the Kural Kartı: Am I …? · Is he / she / it …? · Are you / we / they …?
        kart.innerHTML = '<p class="zm-kart-bas">📐 Kural Kartı</p>' + FIILLER.map(f =>
          '<button type="button" class="zm-kart-satir" data-f="' + f + '" lang="en" style="--renk:' + FIIL[f].isik + ';--yazi:' + FIIL[f].yazi + '">' +
          '<b>' + buyuk(f) + '</b><span class="zm-kart-z">' + zamirler(f).join(' / ') + ' …?</span></button>').join('');
        kart.hidden = false;
        kart.animate([{ transform: 'scale(.5)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.3)' });
        for (const r of kart.querySelectorAll('.zm-kart-satir')) r.onclick = () => {
          const f = r.dataset.f;
          salla1(r);
          sus();
          say(zamirler(f).map(w => buyuk(f) + ' ' + w).join(', '));
        };
      }
      async function sirala(f) {
        const benim = ++tur;
        for (const k of FIIL[f].zamirler) {
          if (!live.on || benim !== tur) return;
          balonGizle();
          goster(k, { renk: FIIL[f].isik });
          await wait(450);
          if (!live.on || benim !== tur) return;
          balonGoster('');
          balon.innerHTML = soruBalon(k, SORU_TANITIM[k]);
          sus();
          await Promise.all([say(soruCumle(k, SORU_TANITIM[k])), wait(1500)]);
          await wait(300);
        }
        if (!live.on || benim !== tur) return;
        denendi.add(f); bar.biten(denendi.size);
        buttons.find(b => b.dataset.f === f)?.classList.add('yapildi');
        if (FIILLER.every(x => denendi.has(x))) {
          await wait(500);
          if (!live.on || benim !== tur) return;
          kartGoster();
          if (!bitti) { bitti = true; setTimeout(() => { if (live.on) ileriYap(); }, 600); }
        }
      }
      for (const b of buttons) b.onclick = () => {
        if (!live.on) return;
        ipucuDur();
        salla1(b);
        cue('tap', { gain: 0.4 });
        for (const o of buttons) o.classList.toggle('secili', o === b);
        kart.hidden = true;
        sus();
        sirala(b.dataset.f);
      };
      let n = 0;
      ipucu = setInterval(() => {
        if (!live.on) return;
        const b = buttons[n++ % buttons.length];
        b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-5deg) scale(1.06)' }, { transform: 'rotate(4deg) scale(1.06)' }, { transform: 'rotate(0)' }], { duration: 700, easing: 'ease-in-out' });
      }, 2600);
      yerlestir();
      return stop;
    }

    /* ---------- Soru Işığı 2: Efe's question has an empty box, the child picks Am / Is / Are ---------- */
    if (soruMod) {
      const sira = mix(SIRA);
      let soru = 0, yanlis = 0, sorulan = null, busy = false;
      const dinlet = () => { if (!live.on || !sorulan) return; sus(); say(SAHNE[sorulan].w); };
      balon.onclick = dinlet;
      function sor() {
        if (!live.on) return;
        sorulan = sira[soru];
        yanlis = 0;
        bar.soru(soru);
        root.dataset.soru = fiilOf(sorulan);
        for (const b of buttons) { b.disabled = false; b.classList.remove('dogru', 'yanlis', 'sondu', 'ipucu-kalici', 'secili'); }
        goster(sorulan, { isiksiz: true });
        setTimeout(() => {
          if (!live.on) return;
          balonGoster('');
          balon.innerHTML = soruBalon(sorulan, SORU_SINAMA[sorulan], true);
          dinlet();
        }, 350);
      }
      for (const b of buttons) b.onclick = async () => {
        const f = b.dataset.f;
        if (busy || !live.on || b.disabled || !sorulan) return;
        salla1(b);
        const dogru = fiilOf(sorulan);
        if (f !== dogru) {
          if (!yanlis) c.sonuc?.('soru-' + sorulan, false);
          yanlis++;
          busy = true;
          b.disabled = true; b.classList.add('yanlis');
          cue('retry', { gain: 0.4 });
          await wait(650);
          if (!live.on) return;
          if (yanlis >= 2) buttons.find(o => o.dataset.f === dogru)?.classList.add('ipucu-kalici');
          busy = false;
          dinlet();
          return;
        }
        if (!yanlis) c.sonuc?.('soru-' + sorulan, true);
        busy = true;
        b.classList.remove('ipucu-kalici');
        b.classList.add('dogru');
        for (const o of buttons) if (o !== b) o.classList.add('sondu');
        cue('correct', { gain: 0.5 });
        sus();
        // the light on whom the pronoun means, in the verb's colour; the verb fills the box; Efe asks the question
        goster(sorulan, { renk: FIIL[f].isik });
        await wait(350);
        if (!live.on) return;
        balon.innerHTML = soruBalon(sorulan, SORU_SINAMA[sorulan]);
        balon.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
        await Promise.all([say(soruCumle(sorulan, SORU_SINAMA[sorulan])), wait(1100)]);
        if (!live.on) return;
        bar.biten(soru + 1);
        await wait(900);
        if (!live.on) return;
        balonGizle();
        soru++;
        if (soru < sira.length) {
          sifirla();
          await wait(450);
          if (!live.on) return;
          busy = false;
          sor();
          return;
        }
        sorulan = null;
        sinamaBitti();
      };
      englishUstBar.hazir(root).then(() => setTimeout(sor, 600));
      yerlestir();
      return stop;
    }

    /* ---------- Üç Renkli Spot 1: the three buttons light their pronouns one after another ---------- */
    if (be && asama === 1) {
      const denendi = new Set();
      let tur = 0;   // a new tap stops the running row of lights
      function kartGoster() {
        poz('efe', 'ben'); poz('emir', 'on'); poz('nehir', 'on'); poz('ela', 'duz'); poz('zeynep', 'duz');
        yak({ efe: FIIL.am.isik, emir: FIIL.is.isik, nehir: FIIL.is.isik, canta: FIIL.is.isik, ela: FIIL.are.isik, zeynep: FIIL.are.isik }, false);
        ustYaz(null);
        kart.innerHTML = '<p class="zm-kart-bas">📐 Kural Kartı</p>' + FIILLER.map(f =>
          '<button type="button" class="zm-kart-satir" data-f="' + f + '" lang="en" style="--renk:' + FIIL[f].isik + ';--yazi:' + FIIL[f].yazi + '">' +
          '<span class="zm-kart-z">' + [...new Set(FIIL[f].zamirler.map(k => SAHNE[k].w))].join(', ') + '</span><span class="zm-kart-ok" aria-hidden="true">→</span><b>' + f + '</b></button>').join('');
        kart.hidden = false;
        kart.animate([{ transform: 'scale(.5)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1.3)' });
        for (const r of kart.querySelectorAll('.zm-kart-satir')) r.onclick = () => {
          const f = r.dataset.f;
          salla1(r);
          sus();
          say([...new Set(FIIL[f].zamirler.map(k => SAHNE[k].w))].map(w => w + ' ' + f).join(', '));
        };
      }
      async function sirala(f) {
        const benim = ++tur;
        for (const k of FIIL[f].zamirler) {
          if (!live.on || benim !== tur) return;
          goster(k, { renk: FIIL[f].isik });
          setTimeout(() => { if (live.on && benim === tur) ustYaz(k, f); }, 380);
          await wait(420);
          if (!live.on || benim !== tur) return;
          sus();
          await Promise.all([say(SAHNE[k].w + ' ' + f), wait(1100)]);
          await wait(250);
        }
        if (!live.on || benim !== tur) return;
        denendi.add(f); bar.biten(denendi.size);
        buttons.find(b => b.dataset.f === f)?.classList.add('yapildi');
        if (FIILLER.every(x => denendi.has(x))) {
          await wait(500);
          if (!live.on || benim !== tur) return;
          kartGoster();
          if (!bitti) { bitti = true; setTimeout(() => { if (live.on) ileriYap(); }, 600); }
        }
      }
      for (const b of buttons) b.onclick = () => {
        if (!live.on) return;
        ipucuDur();
        salla1(b);
        cue('tap', { gain: 0.4 });
        for (const o of buttons) o.classList.toggle('secili', o === b);
        kart.hidden = true;
        sus();
        sirala(b.dataset.f);
      };
      let n = 0;
      ipucu = setInterval(() => {
        if (!live.on) return;
        const b = buttons[n++ % buttons.length];
        b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-5deg) scale(1.06)' }, { transform: 'rotate(4deg) scale(1.06)' }, { transform: 'rotate(0)' }], { duration: 700, easing: 'ease-in-out' });
      }, 2600);
      yerlestir();
      return stop;
    }

    /* ---------- Üç Renkli Spot 2: Efe says the pronoun, the child picks its verb ---------- */
    if (be) {
      const sira = mix(SIRA);
      let soru = 0, yanlis = 0, sorulan = null, busy = false;
      const dinlet = () => { if (!live.on || !sorulan) return; sus(); say(SAHNE[sorulan].w); };
      balon.onclick = dinlet;
      function sor() {
        if (!live.on) return;
        sorulan = sira[soru];
        yanlis = 0;
        bar.soru(soru);
        root.dataset.soru = fiilOf(sorulan);
        for (const b of buttons) { b.disabled = false; b.classList.remove('dogru', 'yanlis', 'sondu', 'ipucu-kalici', 'secili'); }
        goster(sorulan, { isiksiz: true });
        const kac = sorulan === 'you' ? ' <span class="zm-kac" aria-hidden="true">👤</span>' : sorulan === 'you2' ? ' <span class="zm-kac" aria-hidden="true">👥</span>' : '';
        setTimeout(() => {
          if (!live.on) return;
          balon.innerHTML = esc(buyuk(SAHNE[sorulan].w)) + ' <span class="zm-bos">…</span>' + kac;
          balon.classList.add('acik');
          balon.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.3,.7,.4,1.4)' });
          dinlet();
        }, 350);
      }
      for (const b of buttons) b.onclick = async () => {
        const f = b.dataset.f;
        if (busy || !live.on || b.disabled || !sorulan) return;
        salla1(b);
        const dogru = fiilOf(sorulan);
        if (f !== dogru) {
          if (!yanlis) c.sonuc?.('be-' + sorulan, false);
          yanlis++;
          busy = true;
          b.disabled = true; b.classList.add('yanlis');
          cue('retry', { gain: 0.4 });
          await wait(650);
          if (!live.on) return;
          if (yanlis >= 2) buttons.find(o => o.dataset.f === dogru)?.classList.add('ipucu-kalici');
          busy = false;
          dinlet();
          return;
        }
        if (!yanlis) c.sonuc?.('be-' + sorulan, true);
        busy = true;
        const s = SAHNE[sorulan];
        b.classList.remove('ipucu-kalici');
        b.classList.add('dogru');
        for (const o of buttons) if (o !== b) o.classList.add('sondu');
        cue('correct', { gain: 0.5 });
        sus();
        goster(sorulan, { renk: FIIL[f].isik });
        await wait(350);
        if (!live.on) return;
        balon.innerHTML = esc(s.cumle).replace(new RegExp('^(\\S+) ' + f + '\\b'), '$1 <b style="color:' + FIIL[f].yazi + '">' + f + '</b>');
        balon.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 300, easing: 'ease-out' });
        await Promise.all([say(s.cumle), wait(900)]);
        if (!live.on) return;
        bar.biten(soru + 1);
        await wait(1000);
        if (!live.on) return;
        balonGizle();
        soru++;
        if (soru < sira.length) {
          sifirla();
          await wait(450);
          if (!live.on) return;
          busy = false;
          sor();
          return;
        }
        sorulan = null;
        sinamaBitti();
      };
      englishUstBar.hazir(root).then(() => setTimeout(sor, 600));
      yerlestir();
      return stop;
    }
    function kutla() {
      cue('island', { gain: 0.7 });
      const r = sahne.getBoundingClientRect(), a = alan.getBoundingClientRect();
      ingilizceOyunlari.parca.pieces(alan, r.left - a.left + r.width / 2, r.top - a.top + r.height * 0.35, { colours: ['#ffe066', '#ffffff', '#74c0fc', '#ffd8a8'],
        symbols: ['★', '✦', '•'], count: 30, spread: Math.max(80, r.width * 0.45), fall: 10 });
    }

    /* ---------- 1: every button, in any order ---------- */
    if (asama === 1) {
      const denendi = new Set();
      for (const b of buttons) b.onclick = () => {
        if (!live.on) return;
        const k = b.dataset.k, s = SAHNE[k];
        ipucuDur();
        salla1(b);
        cue('tap', { gain: 0.4 });
        kelime = s.w;
        for (const o of buttons) o.classList.toggle('secili', o === b);
        goster(k);
        etiketCevir(s.w, s.tr);
        sus();
        setTimeout(() => { if (live.on) say(s.w); }, 250);
        denendi.add(k); bar.biten(denendi.size);
        b.classList.add('yapildi');
        if (!bitti && SIRA.every(x => denendi.has(x))) {
          bitti = true;
          // ⏭ Atla at the top becomes Next Stage ▶ (as Koalanın Gardırobu): the child may go on lighting the stage
          setTimeout(() => { if (live.on) ileriYap(); }, 900);
        }
      };
      // until the first button is tapped, one after another wiggles now and then
      let n = 0;
      ipucu = setInterval(() => {
        if (!live.on) return;
        const b = buttons[n++ % buttons.length];
        b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-5deg) scale(1.06)' }, { transform: 'rotate(4deg) scale(1.06)' }, { transform: 'rotate(0)' }], { duration: 700, easing: 'ease-in-out' });
      }, 2600);
      yerlestir();
      return stop;
    }

    /* ---------- 2: the questions ---------- */
    const sira = mix(SIRA);
    let soru = 0, yanlis = 0, sorulan = null, busy = false;
    const dinlet = () => { if (!live.on || !sorulan) return; sus(); say(SAHNE[sorulan].w); };
    const etiketParla = () => { etiket.classList.remove('parla'); void etiket.offsetWidth; etiket.classList.add('parla'); };
    function sor() {
      if (!live.on) return;
      sorulan = sira[soru];
      yanlis = 0;
      bar.soru(soru);
      root.dataset.soru = sorulan;
      // two of the pronouns easy to mix up with it; never both yous
      const digerYou = sorulan === 'you' ? 'you2' : sorulan === 'you2' ? 'you' : null;
      let yanlislar = mix(KARISIR[sorulan].filter(k => k !== digerYou));
      if (yanlislar.slice(0, 2).includes('you') && yanlislar.slice(0, 2).includes('you2')) yanlislar = yanlislar.filter(k => k !== 'you2');
      const secenek = mix([sorulan, ...yanlislar.slice(0, 2)]);
      buttons.forEach((b, i) => {
        b.dataset.k = secenek[i];
        b.innerHTML = dugmeIc(secenek[i]);
        b.setAttribute('aria-label', dugmeAd(secenek[i]));
        b.disabled = false;
        b.classList.remove('dogru', 'yanlis', 'sondu', 'ipucu-kalici', 'secili');
        b.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, delay: i * 60, easing: 'ease-out', fill: 'backwards' });
      });
      if (kelime) { kelime = null; etiketCevir(null); }
      etiketParla();
      setTimeout(dinlet, 350);
    }
    for (const b of buttons) b.onclick = async () => {
      const k = b.dataset.k;
      if (busy || !live.on || b.disabled || !sorulan) return;
      salla1(b);
      if (k !== sorulan) {
        if (!yanlis) c.sonuc?.(sorulan, false);
        yanlis++;
        busy = true;
        b.disabled = true; b.classList.add('yanlis');
        cue('retry', { gain: 0.4 });
        await wait(650);
        if (!live.on) return;
        if (yanlis >= 2) buttons.find(o => o.dataset.k === sorulan)?.classList.add('ipucu-kalici');
        busy = false;
        dinlet();
        return;
      }
      if (!yanlis) c.sonuc?.(sorulan, true);
      busy = true;
      const s = SAHNE[sorulan];
      b.classList.remove('ipucu-kalici');
      b.classList.add('dogru');
      for (const o of buttons) if (o !== b) o.classList.add('sondu');
      cue('correct', { gain: 0.5 });
      sus();
      // the child's tap lights the stage: the poses, the spotlight, and Efe says it in a bubble, pointing
      goster(sorulan);
      kelime = s.w;
      etiketCevir(s.w, s.tr);
      await wait(500);
      if (!live.on) return;
      balonGoster(s.cumle);
      await say(s.cumle);
      if (!live.on) return;
      bar.biten(soru + 1);
      await wait(1100);
      if (!live.on) return;
      balonGizle();
      soru++;
      if (soru < sira.length) {
        sifirla();
        await wait(450);
        if (!live.on) return;
        busy = false;
        sor();
        return;
      }
      // every pronoun asked: the buttons go (their place kept, so the stage stays), Next Stage ▶ comes
      sorulan = null;
      sinamaBitti();
    };
    englishUstBar.hazir(root).then(() => setTimeout(sor, 600));
    yerlestir();
    return stop;
  }

  // the etap's picture on the path: Efe in a spotlight on the dark stage (Üç Renkli Spot: three coloured lights, Efe waving)
  function rozet(tur) {
    if (tur === 'not') return '<span class="en-renk zm-rozet zm-rozet-uc zm-rozet-kisik">' + FIILLER.map(f => '<i class="zm-rozet-isik" style="--renk:' + FIIL[f].isik + '"></i>').join('') +
      '<img src="' + RESIM('efe-el') + '" alt="" draggable="false"><b class="zm-rozet-soru">✗</b></span>';
    if (tur === 'soru') return '<span class="en-renk zm-rozet zm-rozet-uc">' + FIILLER.map(f => '<i class="zm-rozet-isik" style="--renk:' + FIIL[f].isik + '"></i>').join('') +
      '<img src="' + RESIM('efe-isaret') + '" alt="" draggable="false"><b class="zm-rozet-soru">?</b></span>';
    if (tur === 'be') return '<span class="en-renk zm-rozet zm-rozet-uc">' + FIILLER.map(f => '<i class="zm-rozet-isik" style="--renk:' + FIIL[f].isik + '"></i>').join('') +
      '<img src="' + RESIM('efe-el') + '" alt="" draggable="false"></span>';
    return '<span class="en-renk zm-rozet"><i class="zm-rozet-isik"></i><img src="' + RESIM('efe-ben') + '" alt="" draggable="false"></span>';
  }

  return { oyna, rozet, KISI, SAHNE };
})();
