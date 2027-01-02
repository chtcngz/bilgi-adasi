// English for Kids: the register of its games (the owner's yes, 31.12.2026). One row per game, its name the etap's flag in the island's kelimeler.js
// (gezelim: true): English Koyu (app/english/koy.js), the Ebeveyn Paneli and the tools (tools/oyun-kaydi.js) read it, so a new game is written here and nowhere else.
// The game's own file gives its engine at its end: englishOyunlar.motor('gezelim', englishGezelim), { oyna, rozet }; koy.js opens it: oyna with asama: 1 (tanıtım), then 2 (sınama).
// It stands in core/ because the panel, and the TV's Bilgi Adası package (which leaves app/english/ out), load it too. Loaded before the games.
// The older games are still in koy.js's own lists; one moves here when it is worked on anyway. Never in both: tools/kapsam.js stops it.
//   sorusuz: true    the Konuşan Balonlar questions of its words are not asked in its etap
window.englishOyunlar = (() => {
  const kayit = new Map();
  return {
    kaydet(ad, bilgi = {}) { kayit.set(ad, { ad, sorusuz: false, motor: null, ...bilgi }); },
    motor(ad, motor) { const k = kayit.get(ad); if (k) k.motor = motor; else console.error('englishOyunlar: "' + ad + '" kayıtta yok'); },
    // the game of an etap: its row, or undefined (an older game, a word etap …)
    bul: g => [...kayit.values()].find(k => g[k.ad]),
    hepsi: () => [...kayit.values()]
  };
})();

englishOyunlar.kaydet('gezelim');
englishOyunlar.kaydet('gunluk');
englishOyunlar.kaydet('parkta');
englishOyunlar.kaydet('bahcede');
englishOyunlar.kaydet('golde');
englishOyunlar.kaydet('hergun', { sorusuz: true });
englishOyunlar.kaydet('durbun');
englishOyunlar.kaydet('hava');
englishOyunlar.kaydet('mevsim');
englishOyunlar.kaydet('yapar', { sorusuz: true });
englishOyunlar.kaydet('sehir');
