// Papağan'ın tarayıcı motoru: the browser's own speech recognition (Web Speech API). Nothing to download, but the voice
// is sent to Google (Chrome, Android) or Apple (Safari, iPhone) to be recognised, and it needs the internet; Firefox
// has none. The recogniser hears whatever words it knows; the card passes when one of its guesses is spelled close
// enough to the card's text (and closer than to the other cards').
//
//   var                        whether this browser has a recogniser
//   dinle(dil, { basladi })    listens once ('tr-TR', 'en-US'); done ends with { metinler: [guesses], hata }
//   karsilastir(metinler, hedef, rakipler, ayar)
//                              benzerlik 0-1 of the texts: 1 - edit distance / length, on the guess and on each of its
//                              words, the best of them; less when a rival card is spelled closer
const papaganTarayici = (() => {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  // Turkish written plainly (the recogniser and the cards do not always agree on â, ı, ş …)
  const plain = t => t.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ç/g, 'c').replace(/ğ/g, 'g')
    .replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/[âàá]/g, 'a').replace(/[îí]/g, 'i').replace(/[ûú]/g, 'u')
    .replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  // A single letter heard is its Turkish name: "B" is "be", "K" is "ke".
  const LETTERS = { b: 'be', c: 'ce', d: 'de', f: 'fe', g: 'ge', h: 'he', j: 'je', k: 'ke', l: 'le', m: 'me', n: 'ne', p: 'pe',
    r: 're', s: 'se', t: 'te', v: 've', y: 'ye', z: 'ze' };
  function distance(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      let prev = row[0]; row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const keep = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = keep;
      }
    }
    return row[b.length];
  }
  const similar = (a, b) => (a.length || b.length) ? 1 - distance(a, b) / Math.max(a.length, b.length) : 0;
  function score(metinler, text, dil) {
    const want = plain(text);
    let best = 0;
    for (const m of metinler) {
      const said = plain(m);
      const units = [said, ...said.split(' ')].map(u => dil === 'tr' && LETTERS[u] ? LETTERS[u] : u).filter(Boolean);
      for (const u of units) best = Math.max(best, similar(u, want));
    }
    return best;
  }
  function karsilastir(metinler, hedef, rakipler, ayar = {}) {
    const dil = ayar.dil || 'tr';
    const t = score(metinler, hedef, dil);
    const scores = rakipler.map(r => score(metinler, r, dil));
    const r = Math.max(0, ...scores);
    const benzerlik = r > t ? t * Math.max(0, 1 - (r - t) * 2) : t;
    return { benzerlik, gecti: benzerlik >= (ayar.esik ?? 0.5), sira: 1 + scores.filter(v => v > t).length, toplam: rakipler.length + 1 };
  }
  function dinle(dil, { basladi } = {}) {
    const r = new Recognition();
    r.lang = dil; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
    const metinler = [];
    let hata = null, resolve, over = false;
    const done = new Promise(res => { resolve = res; });
    const end = () => { if (!over) { over = true; clearTimeout(timer); resolve({ metinler, hata }); } };
    r.onspeechstart = () => basladi?.();
    r.onresult = e => { for (const res of e.results) for (const alt of res) if (alt.transcript) metinler.push(alt.transcript); };
    r.onerror = e => { hata = e.error || 'hata'; };
    r.onend = end;
    const timer = setTimeout(() => { try { r.stop(); } catch {} setTimeout(end, 1500); }, 9000);
    try { r.start(); } catch (e) { hata = 'başlamadı'; end(); }
    return { done, stop: () => { try { r.stop(); } catch { end(); } } };
  }
  return { var: !!Recognition, dinle, karsilastir };
})();
