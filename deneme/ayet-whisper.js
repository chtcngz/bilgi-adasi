// Âyet Okuma's ear: the child reads an âyet aloud and every word of it is checked, on the device. The model is
// Tarteel's Whisper tiny fine-tuned on Quran recitations (tarteel-ai/whisper-tiny-ar-quran, Apache-2.0), which writes
// what it hears with every hareke; it is cut down for phones by tools/ayet_whisper.py (deneme/ayet-whisper/, ~23 MB,
// downloaded once and kept in the browser's cache) and runs in ONNX Runtime Web (deneme/ort/, as the Papağan's
// Whisper). Nothing is sent anywhere.
//
// How a word is judged, given the voice: the decoder reads the âyet's text as the model writes it (sozluk.json).
//   ort    the mean log-probability of the word's own tokens: near 0 when it was heard, far below when it was not
//   fark   how much likelier the word is than the same word with one mark changed (another hareke, a şedde taken away
//          or added, a cezm read as an üstün): first at the token where they part, then, for the words in doubt, the
//          whole âyet with the word against the whole âyet with each variant
//   eksik  how much likelier the âyet is with the word than without it: the decoder knows the sûre and would expect the
//          word even if it was not said; leaving it out shows whether the voice holds it
// A word is doğru (green) when it was heard (ort, eksik) and no variant comes near (fark); hareke (orange) when it was
// heard but a variant comes near, or when a variant is what was heard; yok (red) when it was not heard. Measured on
// Diyanet's Fâtiha: every word of every âyet doğru, by a wide margin; read against another âyet's text, every word yok
// but those that are in both; the girl's الرَّحْمَنُ (ötre) against الرَّحْمَنِ (esre): hareke.
//
//   hazirla(ilerleme)            loads the runtime and the model; ilerleme(bytes, total) while it downloads
//   puanla(ses, satir, ayar)     ses: 16 kHz speech (cut to the speech), satir: the line of the sûre (0: the Besmele) →
//                                { kelimeler: [{ yazi, durum, ort, fark, eksik }], benzerlik 0-100, kodlayici, cozucu (ms) }
const ayetWhisper = (() => {
  const BASE = 'deneme/ayet-whisper/', ORT = 'deneme/ort/', CACHE = 'ayet-whisper-1';
  const FILES = { encoder: BASE + 'encoder.onnx', decoder: BASE + 'decoder.onnx', wasm: ORT + 'ort-wasm-simd-threaded.wasm' };
  const SIZE = 14848852 + 12822062 + 9840946;
  const AYAR = { ilk: -3, kelime: -1, gerek: 2 };
  const url = path => new URL(path, document.baseURI).href;
  let loading = null, S = null, enc = null, dec = null, table = null;

  async function bytes(path, count) {
    let cache = null;
    try { cache = await caches.open(CACHE); } catch {}
    let res = cache && await cache.match(url(path));
    if (!res) {
      res = await fetch(url(path));
      if (!res.ok) throw new Error(path + ' ' + res.status);
      if (cache) await cache.put(url(path), res.clone()).catch(() => {});
    }
    if (!res.body || !count) return new Uint8Array(await res.arrayBuffer());
    const parts = [], reader = res.body.getReader();
    let got = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value); got += value.length; count(value.length);
    }
    const out = new Uint8Array(got);
    let at = 0;
    for (const p of parts) { out.set(p, at); at += p.length; }
    return out;
  }
  function script(src) {
    return new Promise((resolve, reject) => {
      if (window.ort) return resolve();
      const s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = () => reject(new Error(src));
      document.head.append(s);
    });
  }
  function hazirla(ilerleme) {
    if (loading) return loading;
    let done = 0;
    const count = n => { done += n; ilerleme?.(done, SIZE); };
    loading = (async () => {
      const [, wasm, e, d, s] = await Promise.all([script(url(ORT + 'ort.wasm.min.js')), bytes(FILES.wasm, count),
        bytes(FILES.encoder, count), bytes(FILES.decoder, count), fetch(url(BASE + 'sozluk.json')).then(r => r.json())]);
      // the Papağan's Whisper may have set the runtime up already: the same files
      if (!ort.env.wasm.wasmBinary) {
        ort.env.wasm.numThreads = 1;
        ort.env.wasm.wasmPaths = url(ORT);
        ort.env.wasm.wasmBinary = wasm;
      }
      S = s;
      const options = { executionProviders: ['wasm'], graphOptimizationLevel: 'all' };
      enc = await ort.InferenceSession.create(e, options);
      dec = await ort.InferenceSession.create(d, options);
      ilerleme?.(SIZE, SIZE);
      return true;
    })();
    loading.catch(() => { loading = null; });
    return loading;
  }

  // Whisper's log-mel (as in papagan-whisper.js): 400-sample Hann frames every 160 samples, 80 mel bands, log10, the
  // bottom clipped 8 decades under the top, scaled. Only the frames with sound in them are computed.
  function tables() {
    if (table) return table;
    const cos = new Float32Array(201 * 400), sin = new Float32Array(201 * 400), win = new Float32Array(400);
    for (let n = 0; n < 400; n++) win[n] = 0.5 - 0.5 * Math.cos(2 * Math.PI * n / 400);
    for (let k = 0; k < 201; k++) {
      for (let n = 0; n < 400; n++) { const a = 2 * Math.PI * k * n / 400; cos[k * 400 + n] = Math.cos(a) * win[n]; sin[k * 400 + n] = Math.sin(a) * win[n]; }
    }
    return (table = { cos, sin });
  }
  function logMel(audio, seconds) {
    const { cos, sin } = tables();
    const T = seconds * 100;
    const len = Math.max(audio.length, seconds * 16000) + 400;
    const x = new Float32Array(len + 400);
    x.set(audio.subarray(0, Math.min(audio.length, len)), 200);
    for (let i = 0; i < 200; i++) x[199 - i] = audio[i + 1] || 0;
    const mel = new Float32Array(80 * T);
    const power = new Float32Array(201);
    const last = Math.ceil((audio.length + 200) / 160) + 1;
    let top = -Infinity;
    for (let t = 0; t < T; t++) {
      if (t <= last) {
        const o = t * 160;
        for (let k = 0; k < 201; k++) {
          let re = 0, im = 0;
          for (let n = 0, j = k * 400; n < 400; n++, j++) { const v = x[o + n]; re += v * cos[j]; im += v * sin[j]; }
          power[k] = re * re + im * im;
        }
      } else power.fill(0);
      for (let m = 0; m < 80; m++) {
        const [from, w] = S.mel[m];
        let e = 0;
        for (let k = 0; k < w.length; k++) e += w[k] * power[from + k];
        const v = Math.log10(Math.max(e, 1e-10));
        mel[m * T + t] = v;
        if (v > top) top = v;
      }
    }
    for (let i = 0; i < mel.length; i++) mel[i] = (Math.max(mel[i], top - 8) + 4) / 4;
    return mel;
  }

  // The decoder over a batch of token sequences (padded with the end token): their log-probabilities [B, L, V].
  async function decode(seqs, ck, cv) {
    const L = Math.max(...seqs.map(s => s.length)), B = seqs.length;
    const ids = new BigInt64Array(B * L).fill(BigInt(S.eot));
    seqs.forEach((s, b) => s.forEach((t, j) => { ids[b * L + j] = BigInt(t); }));
    const out = await dec.run({ tokens: new ort.Tensor('int64', ids, [B, L]), cross_k: ck, cross_v: cv });
    return { lp: out.logprobs.data, L, V: out.logprobs.dims[2] };
  }
  // Whole sequences' log-probabilities after the prefix (their tokens and the end), a few at a time (a phone's memory).
  async function totals(seqs, from, ck, cv) {
    const out = [];
    for (let i = 0; i < seqs.length; i += 12) {
      const part = seqs.slice(i, i + 12);
      const { lp, L, V } = await decode(part.map(s => s.slice(0, -1)), ck, cv);
      part.forEach((seq, b) => {
        let sum = 0;
        for (let j = from; j < seq.length; j++) sum += lp[(b * L + j - 1) * V + seq[j]];
        out.push(sum);
      });
    }
    return out;
  }

  async function puanla(ses, satir, ayar = {}) {
    await hazirla();
    const a = { ...AYAR, ...ayar };
    const t0 = performance.now();
    const seconds = Math.min(30, Math.max(2, Math.ceil(ses.length / 16000 + 0.5)));
    const e = await enc.run({ mel: new ort.Tensor('float32', logMel(ses, seconds), [1, 80, seconds * 100]) });
    const ck = e.n_layer_cross_k, cv = e.n_layer_cross_v;
    const t1 = performance.now();
    const words = S.satirlar[satir], pre = S.onek;
    const flat = ws => ws.flatMap(w => w.parca);
    const seq = [...pre, ...flat(words), S.eot];
    // 1. the âyet as it should be read: every word's tokens, and each variant at the token where it parts from the word
    const one = await decode([seq.slice(0, -1)], ck, cv);
    const res = [];
    let pos = pre.length;
    words.forEach((w, k) => {
      const n = w.parca.length;
      let own = 0;
      for (let j = 0; j < n; j++) own += one.lp[(pos + j - 1) * one.V + w.parca[j]];
      let fark = 99;
      for (const r of w.rakip) {
        let j = 0;
        while (j < Math.min(n, r.parca.length) && r.parca[j] === w.parca[j]) j++;
        if (j >= Math.min(n, r.parca.length)) continue;
        fark = Math.min(fark, one.lp[(pos + j - 1) * one.V + w.parca[j]] - one.lp[(pos + j - 1) * one.V + r.parca[j]]);
      }
      res.push({ yazi: w.yazi, ort: own / n, fark, eksik: 0 });
      pos += n;
    });
    // 2. every word against the âyet without it, and the words in doubt against the whole âyet with each variant
    const seqs = [seq], rows = [];
    words.forEach((w, k) => {
      seqs.push([...pre, ...flat(words.filter((_, j) => j !== k)), S.eot]); rows.push({ k, kind: 'eksik' });
      if (res[k].fark < a.gerek) for (const r of w.rakip) {
        seqs.push([...pre, ...flat(words.slice(0, k)), ...r.parca, ...flat(words.slice(k + 1)), S.eot]); rows.push({ k, kind: 'rakip' });
      }
    });
    const sums = await totals(seqs, pre.length, ck, cv);
    const base = sums[0];
    const best = res.map(() => -Infinity);
    rows.forEach((row, i) => {
      const v = sums[i + 1];
      if (row.kind === 'eksik') res[row.k].eksik = base - v;
      else best[row.k] = Math.max(best[row.k], v);
    });
    res.forEach((r, k) => {
      if (best[k] > -Infinity) r.fark = base - best[k];
      const heard = r.ort >= (k === 0 ? a.ilk : a.kelime) && r.eksik >= a.gerek;
      // not heard as written, but a variant is heard (eksik − fark: the line with the variant against the line without
      // the word): read with another mark
      r.durum = heard ? (r.fark >= a.gerek ? 'dogru' : 'hareke') : (r.eksik - r.fark >= a.gerek ? 'hareke' : 'yok');
    });
    const good = res.filter(r => r.durum === 'dogru').length + 0.5 * res.filter(r => r.durum === 'hareke').length;
    return { kelimeler: res, benzerlik: Math.round(100 * good / res.length), kodlayici: Math.round(t1 - t0), cozucu: Math.round(performance.now() - t1) };
  }
  const hazir = () => !!dec;
  return { hazirla, puanla, hazir, boyut: SIZE, ayar: AYAR };
})();
