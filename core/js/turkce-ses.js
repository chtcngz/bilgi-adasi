// Bilgi Adası Türkçe ses oynatıcısı (window.turkceSes).
// Kayıtlı Türkçe cümleler (app/assets/audio/turkce/, window.turkceKayitlar) Web Audio
// üzerinden çalınır; kaydı henüz olmayan veya dinamik metinler cihazın Türkçe sesine
// (window.speechSynthesis) sorunsuz geri düşer.
// Seslendirmeler yapay zekâ ile üretilmiştir (VoxCPM2, Apache-2.0).
const turkceSes = (() => {
  const BASE = 'assets/audio/turkce/';
  const buffers = new Map();
  const elements = new Map();
  let source = null, element = null, run = 0;

  const context = () => (typeof playCue === 'function' && playCue.context?.()) || null;

  // tools/turkce_metinler.js içindeki norm() ile bire bir aynı anahtar temizliği
  function anahtar(text) {
    return String(text || '')
      .replace(/<[^>]+>/g, '')
      .replace(/\*+/g, '')
      .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function clip(text) {
    const k = anahtar(text);
    const id = k && window.turkceKayitlar?.[k];
    return id ? BASE + id + '.mp3?v=' + (window.turkceKayitlarSurum || 1) : null;
  }

  // The owner found the voice harsh and chose, by ear, a softer and quieter one (27.12.2026): 5 dB less around 4 kHz and
  // about 4 dB quieter overall. Done here, as it plays, so every clip, old and new, sounds alike: the files themselves
  // stay as they are mastered. Any player of these clips connects to cikis(audio, src), not to audio.destination.
  const KISIK = 0.67; // with the filter, 4 dB quieter than the file
  const cikislar = new WeakMap();
  function cikis(audio, src) {
    if (!String(src).startsWith(BASE)) return audio.destination;
    if (!cikislar.has(audio)) {
      const yumusat = audio.createBiquadFilter(), kis = audio.createGain();
      yumusat.type = 'peaking';
      yumusat.frequency.value = 4000;
      yumusat.Q.value = 1.07;
      yumusat.gain.value = -5;
      kis.gain.value = KISIK;
      yumusat.connect(kis);
      kis.connect(audio.destination);
      cikislar.set(audio, yumusat);
    }
    return cikislar.get(audio);
  }

  function decode(src) {
    const audio = context();
    if (!audio) return Promise.resolve(null);
    if (!buffers.has(src)) {
      buffers.set(src, fetch(src)
        .then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status)))
        .then(data => new Promise((resolve, reject) => audio.decodeAudioData(data, resolve, reject)))
        .catch(() => { buffers.delete(src); return null; }));
    }
    return buffers.get(src);
  }

  const hazirla = texts => {
    for (const t of texts || []) {
      const src = clip(t);
      if (src) decode(src);
    }
  };

  function stop() {
    run++;
    if (source) { source.onended = null; try { source.stop(); } catch {} source = null; }
    if (element) { element.onended = null; element.onerror = null; try { element.pause(); } catch {} element = null; }
    try { window.speechSynthesis?.cancel(); } catch {}
  }

  function deviceVoice() {
    if (!window.speechSynthesis) return null;
    const voices = speechSynthesis.getVoices() || [];
    const tr = voices.filter(v => /^tr([-_]|$)/i.test(v.lang));
    if (!tr.length) return voices.length ? null : { voice: null };
    const score = v => (/natural|neural|enhanced|premium|google|siri|emel|yelda/i.test(v.name) ? 4 : 0) + (/tr[-_]tr/i.test(v.lang) ? 1 : 0);
    tr.sort((a, b) => score(b) - score(a));
    return { voice: tr[0] };
  }

  function speakDevice(text, mine, opts) {
    return new Promise(resolve => {
      if (mine !== run || typeof SpeechSynthesisUtterance === 'undefined') return resolve(false);
      const tv = deviceVoice();
      if (!tv) return resolve(false);
      const clean = anahtar(text).replace(/→/g, ', ');
      const spoken = opts.replaceSoftG ? clean.replace(/ğ/g, 'g') : clean;
      const u = new SpeechSynthesisUtterance(spoken);
      u.lang = 'tr-TR';
      if (tv.voice) u.voice = tv.voice;
      u.rate = opts.rate || 0.92;
      if (opts.pitch) u.pitch = opts.pitch;
      let over = false;
      const end = ok => { if (!over) { over = true; clearTimeout(guard); resolve(ok && mine === run); } };
      const guard = setTimeout(() => { if (mine === run) try { speechSynthesis.cancel(); } catch {} end(true); }, 2000 + spoken.length * 105);
      u.onend = () => end(true);
      u.onerror = e => {
        if (e && ['interrupted', 'canceled'].includes(e.error)) return end(false);
        end(false);
      };
      try { speechSynthesis.speak(u); } catch { end(false); }
    });
  }

  function playViaElement(src, mine) {
    return new Promise(resolve => {
      if (mine !== run) return resolve(null);
      if (!elements.has(src)) elements.set(src, new Audio(src));
      const a = elements.get(src);
      element = a;
      a.volume = KISIK;
      let over = false;
      const done = ok => { if (!over) { over = true; if (element === a) element = null; resolve(ok); } };
      a.onended = () => done(mine === run);
      a.onerror = () => done(null);
      try { a.currentTime = 0; } catch {}
      const p = a.play?.();
      if (p && typeof p.catch === 'function') p.catch(err => done(err && err.name === 'AbortError' ? false : null));
    });
  }

  async function say(text, opts = {}) {
    if (!text) return false;
    if (opts.respectMute && typeof playCue === 'function' && playCue.isOn && !playCue.isOn()) return false;
    stop();
    const mine = run;
    const src = clip(text);
    if (src) {
      const audio = context();
      if (audio) {
        if (audio.state === 'suspended') { try { await audio.resume(); } catch {} }
        const buffer = await decode(src);
        if (mine !== run) return false;
        if (buffer && audio.state === 'running') {
          return new Promise(resolve => {
            const node = audio.createBufferSource();
            node.buffer = buffer;
            node.connect(cikis(audio, src));
            source = node;
            let over = false;
            const end = () => {
              if (over) return;
              over = true;
              clearTimeout(guard);
              try { node.disconnect(); } catch {}
              if (source === node) source = null;
              resolve(mine === run);
            };
            const guard = setTimeout(end, buffer.duration * 1000 + 600);
            node.onended = end;
            node.start();
          });
        }
      }
      const elRes = await playViaElement(src, mine);
      if (elRes !== null) return elRes;
      if (mine !== run) return false;
    }
    return speakDevice(text, mine, opts);
  }

  const kayitli = text => !!clip(text);
  const sesVar = text => kayitli(text) || !!deviceVoice();
  const cumleler = text => String(text ?? '').replace(/<[^>]*>/g, ' ').split(/(?<=[^\d\s][.!?…])\s+/).map(s => s.trim()).filter(s => anahtar(s));
  function parcalar(text) {
    const whole = clip(text);
    if (whole) return [{ src: whole, text: String(text) }];
    const parts = cumleler(text);
    if (parts.length < 2) return null;
    const list = parts.map(part => ({ src: clip(part), text: part }));
    return list.every(part => part.src) ? list : null;
  }

  return { say, stop, hazirla, kayitli, sesVar, anahtar, cumleler, src: clip, parcalar, cikis, KISIK };
})();
