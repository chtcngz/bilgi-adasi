// Papağan motoru: a child's spoken item against the item's recordings, all on the device (nothing is sent or kept).
//
//   dinle(stream, ctx, ayar)   listens on the microphone and stops by itself once the child has spoken and gone quiet;
//                              a MediaRecorder copy alongside, for a phone whose Web Audio stays silent (iOS can)
//   temizle(ses, hiz)          16 kHz, the hum and the steady room noise taken out (spectral subtraction), the silence
//                              around the speech cut off, the loudness evened: { ses, konusma (s of speech), snr }, or
//                              { ses: null } when there was no speech in it
//   ornek(kaynak)              a recording (an AudioBuffer, or { ses, hiz }) cleaned the same way, for karsilastir
//   karsilastir(ses, hedef, digerleri, ayar)
//                              the cleaned voice against the item's recordings (hedef: [ornek]) and against other
//                              items' (digerleri: [[ornek]]), by dynamic time warping over MFCC features:
//                              { benzerlik 0-1, gecti, sira (the item's place among them), toplam, oran, olcek }
//
// A child's voice is higher than the recordings' and every phone's microphone and room are other, so no distance means
// much on its own. Two things make the score fair: the voice is read at several vocal-tract scales (a child's formants
// are 15-30 % above a man's) and the nearest is taken, and the score is relative: how much nearer the item's recordings
// are than the other items'. The speaker, the microphone and the room move every distance alike; the ratio stays.
// benzerlik is 0 when the item is no nearer than the others (or nothing was said) and 1 when it is clearly the nearest;
// the pass mark (esik) is lenient, since a child's pronunciation need not be perfect.
const papaganMotoru = (() => {
  const SR = 16000;

  /* ---------- FFT (radix 2, in place) ---------- */
  const fftTables = new Map();
  function tables(n) {
    let t = fftTables.get(n);
    if (t) return t;
    const bits = Math.round(Math.log2(n));
    const rev = new Uint32Array(n), cos = new Float64Array(n / 2), sin = new Float64Array(n / 2);
    for (let i = 0; i < n; i++) { let r = 0; for (let b = 0; b < bits; b++) r |= ((i >> b) & 1) << (bits - 1 - b); rev[i] = r; }
    for (let i = 0; i < n / 2; i++) { cos[i] = Math.cos(2 * Math.PI * i / n); sin[i] = -Math.sin(2 * Math.PI * i / n); }
    t = { rev, cos, sin };
    fftTables.set(n, t);
    return t;
  }
  function fft(re, im) {
    const n = re.length, { rev, cos, sin } = tables(n);
    for (let i = 0; i < n; i++) {
      const j = rev[i];
      if (j > i) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
    }
    for (let size = 2; size <= n; size <<= 1) {
      const half = size >> 1, step = n / size;
      for (let i = 0; i < n; i += size) {
        for (let j = 0, k = 0; j < half; j++, k += step) {
          const a = i + j, b = a + half;
          const tr = re[b] * cos[k] - im[b] * sin[k], ti = re[b] * sin[k] + im[b] * cos[k];
          re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
        }
      }
    }
  }
  const hannCache = new Map();
  function hann(n) {
    if (!hannCache.has(n)) hannCache.set(n, Float64Array.from({ length: n }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n)));
    return hannCache.get(n);
  }

  /* ---------- Temizleme ---------- */
  // Windowed-sinc resampling (Blackman window, 8 zero crossings each side): the microphone's 44.1 or 48 kHz to 16 kHz.
  // The kernel is read from a table (64 steps a sample), so a clip is resampled in a few milliseconds.
  const kernels = new Map();
  function kernel(fc, half) {
    const key = fc.toFixed(6) + '/' + half;
    if (!kernels.has(key)) {
      const table = new Float32Array(half * 64 + 2);
      for (let i = 0; i < table.length; i++) {
        const u = i / 64, a = u / half;
        table[i] = a >= 1 ? 0 : (u === 0 ? 2 * fc : Math.sin(2 * Math.PI * fc * u) / (Math.PI * u)) *
          (0.42 + 0.5 * Math.cos(Math.PI * a) + 0.08 * Math.cos(2 * Math.PI * a));
      }
      kernels.set(key, table);
    }
    return kernels.get(key);
  }
  function resample(x, from, to = SR) {
    if (Math.abs(from - to) < 1) return Float32Array.from(x);
    const ratio = from / to, out = new Float32Array(Math.floor(x.length / ratio));
    const fc = 0.46 * Math.min(1, to / from), half = Math.ceil(8 / (2 * fc)), table = kernel(fc, half);
    for (let k = 0; k < out.length; k++) {
      const t = k * ratio, c = Math.floor(t);
      let s = 0;
      for (let j = Math.max(0, c - half + 1), end = Math.min(x.length - 1, c + half); j <= end; j++) {
        const p = Math.abs(t - j) * 64, i = p | 0;
        s += x[j] * (table[i] + (table[i + 1] - table[i]) * (p - i));
      }
      out[k] = s;
    }
    return out;
  }
  // The hum and the rumble below ~90 Hz (and any DC offset of the microphone).
  function highpass(x, fc = 90) {
    const a = 1 / (1 + 2 * Math.PI * fc / SR), y = new Float32Array(x.length);
    let px = 0, py = 0;
    for (let i = 0; i < x.length; i++) { py = a * (py + x[i] - px); px = x[i]; y[i] = py; }
    return y;
  }
  // Spectral subtraction: the room's steady noise, measured in the quietest fifth of the frames, is taken out of every
  // frame (twice over, down to a floor of -18 dB, which keeps the voice natural), then the frames are put back together.
  // A clip with no pause in it (its quietest frames are speech too) is left nearly as it is.
  function denoise(x, { alpha = 2, floor = 0.125 } = {}) {
    const n = 512, hop = 128, bins = n / 2 + 1, win = hann(n);
    const count = Math.max(1, Math.ceil(Math.max(0, x.length - n) / hop) + 1);
    const spRe = new Float32Array(count * bins), spIm = new Float32Array(count * bins), power = new Float32Array(count * bins);
    const energy = new Float64Array(count);
    const re = new Float64Array(n), im = new Float64Array(n);
    for (let t = 0; t < count; t++) {
      for (let i = 0; i < n; i++) { const k = t * hop + i; re[i] = k < x.length ? x[k] * win[i] : 0; im[i] = 0; }
      fft(re, im);
      let e = 0;
      for (let f = 0; f < bins; f++) {
        const p = re[f] * re[f] + im[f] * im[f];
        spRe[t * bins + f] = re[f]; spIm[t * bins + f] = im[f]; power[t * bins + f] = p; e += p;
      }
      energy[t] = e;
    }
    const order = Array.from(energy.keys()).sort((a, b) => energy[a] - energy[b]);
    const q = Math.max(1, Math.floor(count * 0.2));
    const noise = new Float64Array(bins);
    let quiet = 0, loud = 0;
    for (let k = 0; k < q; k++) {
      const t = order[k];
      quiet += energy[t];
      for (let f = 0; f < bins; f++) noise[f] += power[t * bins + f] / q;
    }
    for (let k = count - q; k < count; k++) loud += energy[order[k]];
    const gap = 10 * Math.log10((loud + 1e-20) / (quiet + 1e-20));
    const strength = alpha * Math.min(1, Math.max(0, (gap - 6) / 9));
    const gain = new Float32Array(count * bins);
    for (let i = 0; i < gain.length; i++) {
      const f = i % bins;
      gain[i] = Math.sqrt(Math.max(1 - strength * noise[f] / (power[i] + 1e-20), floor * floor));
    }
    const y = new Float64Array((count - 1) * hop + n), norm = new Float64Array(y.length);
    for (let t = 0; t < count; t++) {
      for (let f = 0; f < bins; f++) {
        const i = t * bins + f;
        // smoothed over the neighbouring frames, against the "musical" twitter of single bins
        const g = (gain[i] * 2 + (t > 0 ? gain[i - bins] : gain[i]) + (t < count - 1 ? gain[i + bins] : gain[i])) / 4;
        re[f] = spRe[i] * g; im[f] = -spIm[i] * g;
        if (f > 0 && f < n / 2) { re[n - f] = re[f]; im[n - f] = -im[f]; }
      }
      fft(re, im); // the inverse transform: a forward one of the conjugate, conjugated (the result is real)
      for (let i = 0; i < n; i++) { y[t * hop + i] += re[i] / n * win[i]; norm[t * hop + i] += win[i] * win[i]; }
    }
    const out = new Float32Array(x.length);
    for (let i = 0; i < out.length; i++) out[i] = norm[i] > 1e-3 ? y[i] / norm[i] : 0;
    return out;
  }
  // Where the speech is: 10 ms frames above a threshold set by the loudest frame and by the noise floor. Pauses up to
  // 0.3 s inside a word or a short sentence are kept, short clicks are left out.
  function speechSpan(x) {
    const hop = SR / 100, size = 2 * hop;
    const n = Math.floor((x.length - size) / hop) + 1;
    if (n < 5) return null;
    const db = new Float64Array(n);
    for (let t = 0; t < n; t++) {
      let e = 0;
      for (let i = t * hop, end = i + size; i < end; i++) e += x[i] * x[i];
      db[t] = 10 * Math.log10(e / size + 1e-12);
    }
    const sorted = Array.from(db).sort((a, b) => a - b);
    const noise = sorted[Math.floor(n * 0.1)], peak = sorted[n - 1];
    if (peak < -62 || peak - noise < 10) return null;
    const thr = Math.max(peak - 32, noise + 7);
    const runs = [];
    for (let t = 0; t < n; t++) {
      if (db[t] <= thr) continue;
      const last = runs[runs.length - 1];
      if (last && t - last.end <= 30) { last.end = t + 1; last.on++; last.max = Math.max(last.max, db[t]); }
      else runs.push({ start: t, end: t + 1, on: 1, max: db[t] });
    }
    const kept = runs.filter(r => r.on >= 4 && r.max >= peak - 18);
    if (!kept.length) return null;
    const first = kept[0], last = kept[kept.length - 1];
    return {
      from: Math.max(0, (first.start - 3) * hop),
      to: Math.min(x.length, (last.end + 3) * hop + hop),
      voiced: kept.reduce((s, r) => s + r.on, 0) / 100,
      snr: peak - noise
    };
  }
  // ham: the same stretch of speech before the noise was taken out (Whisper hears the voice better as it came).
  function temizle(ses, hiz = SR) {
    const h = highpass(resample(ses, hiz));
    let y = denoise(h);
    const span = speechSpan(y);
    if (!span) return { ses: null, konusma: 0, snr: 0 };
    const even = x => {
      let peak = 0;
      for (const v of x) peak = Math.max(peak, Math.abs(v));
      const g = peak > 0 ? Math.min(0.9 / peak, 60) : 1;
      for (let i = 0; i < x.length; i++) x[i] *= g;
      return x;
    };
    y = even(y.slice(span.from, span.to));
    return { ses: y, ham: even(h.slice(span.from, span.to)), konusma: span.voiced, snr: span.snr, sure: y.length / SR };
  }

  /* ---------- Özellikler: MFCC ---------- */
  const FRAME = 400, STEP = 160, NFFT = 512, LOW = 100, HIGH = 6800, MELS = 24, CEPS = 12, DELTA = 0.6;
  const mel = f => 2595 * Math.log10(1 + f / 700), hz = m => 700 * (10 ** (m / 2595) - 1);
  // A vocal-tract scale s > 1 reads the voice's spectrum s times higher (a child's formants against a man's): the
  // filters move up by s below 5.5 kHz and are pinned to 8 kHz above it, so none falls off the spectrum.
  const banks = new Map();
  function melBank(s) {
    const key = s.toFixed(3);
    if (banks.has(key)) return banks.get(key);
    const K = 5500;
    const warp = f => f <= K ? f * s : K * s + (f - K) * (SR / 2 - K * s) / (SR / 2 - K);
    const edges = Array.from({ length: MELS + 2 }, (_, k) => warp(hz(mel(LOW) + (mel(HIGH) - mel(LOW)) * k / (MELS + 1))));
    const bin = SR / NFFT;
    const bank = [];
    for (let m = 0; m < MELS; m++) {
      const [a, c, b] = [edges[m], edges[m + 1], edges[m + 2]];
      const from = Math.max(1, Math.floor(a / bin)), to = Math.min(NFFT / 2, Math.ceil(b / bin));
      const w = new Float64Array(to - from + 1);
      for (let k = from; k <= to; k++) {
        const f = k * bin;
        w[k - from] = f <= a || f >= b ? 0 : f <= c ? (f - a) / (c - a) : (b - f) / (b - c);
      }
      bank.push({ from, w });
    }
    banks.set(key, bank);
    return bank;
  }
  const dct = Array.from({ length: CEPS }, (_, k) => Float64Array.from({ length: MELS }, (_, m) => Math.cos(Math.PI * (k + 1) * (m + 0.5) / MELS)));
  const hamming = Float64Array.from({ length: FRAME }, (_, i) => 0.54 - 0.46 * Math.cos(2 * Math.PI * i / (FRAME - 1)));
  // Cepstra c1-c12 and their deltas, every 10 ms (c0, the loudness, is not used). norm 'cmn' takes each cepstrum's
  // mean over the clip away: the microphone's colour drops out, and that suits words. A single syllable is mostly its
  // vowel, which the mean would take away with it, so the Elif Ba readings use 'none' and rely on the vocal-tract scales.
  function ozellik(y, s = 1, norm = 'none') {
    const n = Math.max(1, Math.floor((y.length - FRAME) / STEP) + 1);
    const bank = melBank(s), D = CEPS * 2;
    const logs = new Float64Array(n * MELS);
    const re = new Float64Array(NFFT), im = new Float64Array(NFFT);
    let top = 1e-12;
    for (let t = 0; t < n; t++) {
      const o = t * STEP;
      for (let i = 0; i < NFFT; i++) {
        const k = o + i;
        re[i] = i < FRAME && k < y.length ? (y[k] - 0.97 * (k > 0 ? y[k - 1] : 0)) * hamming[i] : 0;
        im[i] = 0;
      }
      fft(re, im);
      for (let m = 0; m < MELS; m++) {
        const { from, w } = bank[m];
        let e = 0;
        for (let k = 0; k < w.length; k++) { const b = from + k; e += (re[b] * re[b] + im[b] * im[b]) * w[k]; }
        logs[t * MELS + m] = e;
        if (e > top) top = e;
      }
    }
    // the quietest bands count from 60 dB below the loudest, so silence does not weigh like speech
    const fl = top * 1e-6;
    for (let i = 0; i < logs.length; i++) logs[i] = Math.log(Math.max(logs[i], fl));
    const v = new Float32Array(n * D);
    for (let t = 0; t < n; t++) {
      for (let k = 0; k < CEPS; k++) {
        let c = 0;
        for (let m = 0; m < MELS; m++) c += logs[t * MELS + m] * dct[k][m];
        v[t * D + k] = c;
      }
    }
    for (let t = 0; t < n; t++) {
      for (let k = 0; k < CEPS; k++) {
        let d = 0;
        for (let th = 1; th <= 2; th++) d += th * (v[Math.min(n - 1, t + th) * D + k] - v[Math.max(0, t - th) * D + k]);
        v[t * D + CEPS + k] = d / 10 * DELTA;
      }
    }
    if (norm === 'cmn') {
      for (let k = 0; k < CEPS; k++) {
        let mean = 0;
        for (let t = 0; t < n; t++) mean += v[t * D + k];
        mean /= n;
        for (let t = 0; t < n; t++) v[t * D + k] -= mean;
      }
    }
    return { n, D, v };
  }

  /* ---------- Karşılaştırma: DTW ---------- */
  // The average frame distance along the best alignment of the two clips (each may be slower or faster in places, by
  // up to 35 % of its length off the straight line). A clip more than twice as long as the other costs a little more.
  function dtw(a, b) {
    const n = a.n, m = b.n, D = a.D, A = a.v, B = b.v;
    if (!n || !m) return Infinity;
    const band = Math.max(4, Math.ceil(0.35 * Math.max(n, m)));
    const acc = new Float64Array(n * m).fill(Infinity), len = new Uint16Array(n * m);
    for (let i = 0; i < n; i++) {
      const c = n === 1 ? 0 : i * (m - 1) / (n - 1);
      const j0 = Math.max(0, Math.floor(c - band)), j1 = Math.min(m - 1, Math.ceil(c + band));
      for (let j = j0; j <= j1; j++) {
        let d = 0;
        for (let k = 0, ia = i * D, jb = j * D; k < D; k++) { const x = A[ia + k] - B[jb + k]; d += x * x; }
        d = Math.sqrt(d);
        const at = i * m + j;
        if (!i && !j) { acc[at] = d; len[at] = 1; continue; }
        let best = Infinity, from = -1;
        if (i && j && acc[at - m - 1] < best) { best = acc[at - m - 1]; from = at - m - 1; }
        if (i && acc[at - m] < best) { best = acc[at - m]; from = at - m; }
        if (j && acc[at - 1] < best) { best = acc[at - 1]; from = at - 1; }
        if (from < 0) continue;
        acc[at] = best + d; len[at] = len[from] + 1;
      }
    }
    const end = n * m - 1;
    if (!Number.isFinite(acc[end])) return Infinity;
    const ratio = Math.max(n, m) / Math.min(n, m);
    return acc[end] / len[end] * (ratio > 2 ? 1 + 0.15 * (ratio - 2) : 1);
  }

  // The vocal-tract scales the voice is read at: from a voice a little lower than the recording's to a child's against a
  // man's. benzerlik comes from the ratio of the item's distance to the median of the other items' distances: 1 at R1
  // or below, 0 at R0 or above (measured on the recordings: the item said by another speaker is mostly at 0.6-0.85,
  // another word or syllable at 0.85-1.1). esik, the pass mark, is the Papağan's default.
  const ayarlar = { R1: 0.72, R0: 1, esik: 0.4, norm: 'none', olcekler: [0.86, 0.94, 1, 1.07, 1.15, 1.24, 1.34] };
  // A recording ready for karsilastir: cleaned once, its features made when first needed (for each normalisation).
  function ornek(kaynak) {
    let ses, hiz;
    if (kaynak && typeof kaynak.getChannelData === 'function') {
      hiz = kaynak.sampleRate;
      ses = new Float32Array(kaynak.length);
      for (let c = 0; c < kaynak.numberOfChannels; c++) {
        const d = kaynak.getChannelData(c);
        for (let i = 0; i < d.length; i++) ses[i] += d[i] / kaynak.numberOfChannels;
      }
    } else ({ ses, hiz = SR } = kaynak);
    const temiz = temizle(ses, hiz);
    return temiz.ses ? { ses: temiz.ses, oz: {} } : null;
  }
  const featuresOf = (ref, norm) => (ref.oz[norm] ||= ozellik(ref.ses, 1, norm));
  const median = list => {
    const s = [...list].sort((a, b) => a - b), k = s.length >> 1;
    return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2;
  };
  function karsilastir(ses, hedef, digerleri, ayar = {}) {
    const { R1, R0, esik, norm, olcekler } = { ...ayarlar, ...ayar };
    const views = olcekler.map(s => ozellik(ses, s, norm));
    // an item's distance: the nearest of its recordings, at the scale that suits it best
    const near = refs => {
      let d = Infinity, olcek = 1;
      for (const r of refs) {
        if (!r) continue;
        const f = featuresOf(r, norm);
        views.forEach((v, k) => { const x = dtw(v, f); if (x < d) { d = x; olcek = olcekler[k]; } });
      }
      return { d, olcek };
    };
    const t = near(hedef);
    const others = digerleri.map(refs => near(refs).d).filter(Number.isFinite);
    if (!Number.isFinite(t.d) || !others.length) return { benzerlik: 0, gecti: false, sira: others.length + 1, toplam: others.length + 1 };
    const oran = t.d / median(others);
    // Near twins (بَ and بُ, cat and hat) can come before the item in a child's voice: one item nearer than it is forgiven,
    // every further one takes a quarter off. And when the nearest other item is clearly nearer (the child said that
    // one), the score goes: nothing off up to 10 % nearer, all of it at 40 %.
    const nearer = others.filter(d => d < t.d).length;
    const rakip = t.d / Math.min(...others);
    const carpan = Math.max(0, 1 - Math.max(0, nearer - 1) * 0.25) * Math.min(1, Math.max(0, 1 - (rakip - 1.1) / 0.3));
    const benzerlik = Math.min(1, Math.max(0, (R0 - oran) / (R0 - R1))) * carpan;
    return { benzerlik, gecti: benzerlik >= esik, sira: nearer + 1, toplam: others.length + 1, mesafe: t.d, oran, olcek: t.olcek };
  }

  /* ---------- Mikrofon ---------- */
  // Two ways in, side by side, since a phone can give either nothing:
  //   Web Audio: the stream through a ScriptProcessor (every browser has one). It hears the voice as it comes, so it
  //     moves the bars and ends the listening once the child has spoken and been quiet for `sessizlik` ms (or `bekle`
  //     ms passed with nothing said, or `enUzun` ms of speech). The room's noise is the quietest level heard so far,
  //     slowly rising; speech is 10 dB above it.
  //   MediaRecorder: the same stream recorded as it is, without Web Audio.
  // iOS can leave the Web Audio way silent (every sample 0) or without a single callback: a source made on a stream
  // some time after it was opened, a context renewed after the page was in the background, a Bluetooth microphone. Then
  // the listening ends `koru` ms after it began (or with stop()) and the voice is read from the recording instead.
  // The clock is the page's own, so the listening ends on time even when no sound comes at all.
  // seviye(0-1) moves the bars, basladi() hears the first word. done ends with { ses, hiz, konustu, yol, bilgi } and,
  // when the Web Audio way was used and the recorder ran, yedek(): the recording ({ ses, hiz }, or null), for a voice
  // the Web Audio way did not hear.
  // stop() ends it at once.
  const sources = new WeakMap();
  // One source for a stream in a context, made once and used for every listening (a source made late can stay silent).
  function kaynak(stream, ctx) {
    let s = sources.get(stream);
    if (!s || s.ctx !== ctx) { s = { ctx, node: ctx.createMediaStreamSource(stream) }; sources.set(stream, s); }
    return s.node;
  }
  const recorderType = () => ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/webm']
    .find(t => { try { return MediaRecorder.isTypeSupported(t); } catch { return false; } }) || '';
  function kaydedici(stream) {
    if (typeof MediaRecorder !== 'function') return null;
    let rec;
    try { const type = recorderType(); rec = new MediaRecorder(stream, type ? { mimeType: type } : undefined); rec.start(); } catch { return null; }
    const parts = [];
    rec.ondataavailable = e => { if (e.data?.size) parts.push(e.data); };
    const stopped = new Promise(res => { rec.onstop = res; rec.onerror = res; });
    return {
      stop() { try { if (rec.state !== 'inactive') rec.stop(); } catch {} },
      // the recording as one blob, once it has stopped (a recorder that never stops is given up after 2 s)
      blob: () => Promise.race([stopped, new Promise(r => setTimeout(r, 2000))])
        .then(() => parts.length ? new Blob(parts, { type: parts[0].type || rec.mimeType }) : null)
    };
  }
  async function coz(blob, ctx) {
    if (!blob) return null;
    const data = await blob.arrayBuffer();
    const decode = c => new Promise((res, rej) => c.decodeAudioData(data.slice(0), res, rej));
    let b = null;
    try { b = await decode(ctx); } catch {
      const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      try { b = Offline ? await decode(new Offline(1, 1, 44100)) : null; } catch { b = null; }
    }
    if (!b?.length) return null;
    const ses = new Float32Array(b.length);
    for (let c = 0; c < b.numberOfChannels; c++) {
      const d = b.getChannelData(c);
      for (let i = 0; i < d.length; i++) ses[i] += d[i] / b.numberOfChannels;
    }
    return { ses, hiz: b.sampleRate };
  }
  function dinle(stream, ctx, { seviye, basladi, bekle = 5000, sessizlik = 750, enUzun = 5000, koru = 4500 } = {}) {
    const chunks = [], t0 = performance.now();
    const hiz = ctx?.sampleRate || 48000;
    let total = 0, floor = null, speaking = false, heard = 0, quiet = 0, spoke = 0, over = false, resolve;
    let blocks = 0, peak = 0, source = null, proc = null, mute = null, webAudio = false;
    const done = new Promise(r => { resolve = r; });
    const recorder = kaydedici(stream);
    try {
      source = kaynak(stream, ctx);
      proc = ctx.createScriptProcessor(1024, 1, 1);
      mute = ctx.createGain();
      mute.gain.value = 0;
      source.connect(proc); proc.connect(mute); mute.connect(ctx.destination);
      webAudio = true;
    } catch {
      for (const n of [source, proc, mute]) try { n?.disconnect(); } catch {}
    }
    if (!webAudio && !recorder) throw new Error('mikrofon okunamıyor');
    const alive = () => peak > 1e-6;
    function finish() {
      if (over) return;
      over = true;
      clearInterval(clock);
      if (proc) proc.onaudioprocess = null;
      for (const n of [source, proc, mute]) try { n?.disconnect(); } catch {}
      recorder?.stop();
      const ses = new Float32Array(total);
      let at = 0;
      for (const c of chunks) { ses.set(c, at); at += c.length; }
      const bilgi = { blok: blocks, tepe: peak > 0 ? 20 * Math.log10(peak) : -Infinity, durum: ctx?.state || 'yok', hiz,
        sure: Math.round(performance.now() - t0) };
      const fromRecorder = () => recorder ? recorder.blob().then(b => coz(b, ctx)).catch(() => null) : Promise.resolve(null);
      if (alive()) {
        resolve({ ses, hiz, konustu: speaking, yol: 'webaudio', bilgi, yedek: recorder ? fromRecorder : null });
        return;
      }
      // the Web Audio way gave nothing: the voice is the recording's
      fromRecorder().then(got => resolve(got
        ? { ses: got.ses, hiz: got.hiz, konustu: true, yol: 'kaydedici', bilgi }
        : { ses: new Float32Array(0), hiz, konustu: false, yol: 'yok', bilgi }));
    }
    if (webAudio) proc.onaudioprocess = e => {
      if (over) return;
      const x = e.inputBuffer.getChannelData(0);
      blocks++;
      chunks.push(new Float32Array(x));
      total += x.length;
      let s = 0;
      for (let i = 0; i < x.length; i++) { s += x[i] * x[i]; const a = Math.abs(x[i]); if (a > peak) peak = a; }
      if (!alive()) return; // nothing but zeros so far: the stream has not reached Web Audio (yet)
      const db = 10 * Math.log10(s / x.length + 1e-12);
      floor = floor === null ? db : Math.min(db, floor + 1024 / hiz * 1000 * 0.0006);
      const thr = Math.max(floor + 10, -54);
      seviye?.(Math.min(1, Math.max(0, (db - floor - 4) / 30)));
      const blockMs = x.length / hiz * 1000;
      if (db > thr || db > -30) {
        heard += blockMs; quiet = 0;
        if (!speaking && heard >= 60) { speaking = true; basladi?.(); }
      } else if (speaking) quiet += blockMs;
      else heard = 0;
      if (speaking) spoke += blockMs;
      if ((speaking && quiet >= sessizlik) || spoke >= enUzun) finish();
    };
    // the page's clock: nothing said by `bekle`, the Web Audio way silent by `koru`, and a last limit
    const clock = setInterval(() => {
      const ms = performance.now() - t0;
      if (alive() ? (!speaking && ms >= bekle) || ms >= bekle + enUzun + 1000 : ms >= koru) finish();
    }, 100);
    return { done, stop: finish };
  }

  return { SR, temizle, ornek, ozellik, dtw, karsilastir, dinle, kaynak, resample, ayarlar };
})();
if (typeof module !== 'undefined') module.exports = papaganMotoru;
