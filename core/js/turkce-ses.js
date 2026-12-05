// The Turkish lines recorded in one natural voice (ElevenLabs, the voice Şevval Kılınç, chosen by the owner:
// tools/turkce_sesler.py → assets/audio/turkce/<id>.mp3, listed in window.turkceKayitlar by the line's key). Elif Ba Adası's spoken
// instructions use it (elifVoice.instruct). A line is found whole, or else sentence by sentence ("Kaplumbağa Adacığı
// kelimeleri tamam! Akvaryumuna yeni bir süs geldi: Batık gemi!"); a line with a sentence that has no recording is
// left to the device's voice (null), so one line is never heard in two voices.
// tools/turkce_metinler.js runs this file too, so the tool and the game find a line the same way.
const turkceSes = (() => {
  const BASE = 'assets/audio/turkce/';
  // A line's key: lower case, letters and digits only, so markup, emoji and punctuation do not matter.
  const anahtar = text => String(text ?? '').replace(/<[^>]*>/g, ' ').toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  // A sentence ends with . ! ? or … and a space; not after a digit ("1. akvaryum").
  const cumleler = text => String(text ?? '').replace(/<[^>]*>/g, ' ').split(/(?<=[^\d\s][.!?…])\s+/).map(s => s.trim()).filter(s => anahtar(s));
  const kayitlar = () => (typeof window !== 'undefined' && window.turkceKayitlar) || {};
  const src = text => {
    const id = kayitlar()[anahtar(text)];
    return id ? BASE + id + '.mp3?v=' + ((typeof window !== 'undefined' && window.turkceKayitlarSurum) || 1) : null;
  };
  // The clips a line is played as, each with its text (said by the device's voice if the clip cannot be played),
  // or null when the line is not recorded.
  function parcalar(text) {
    const whole = src(text);
    if (whole) return [{ src: whole, text: String(text) }];
    const parts = cumleler(text);
    if (parts.length < 2) return null;
    const list = parts.map(part => ({ src: src(part), text: part }));
    return list.every(part => part.src) ? list : null;
  }
  return { anahtar, cumleler, src, parcalar };
})();
