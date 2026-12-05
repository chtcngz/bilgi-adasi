// Papağan'ın Whisper motoru: the child's voice scored against the card's text and the other cards' texts by Whisper
// tiny (OpenAI's speech model), on the device. Nothing is sent: the model is downloaded once (deneme/whisper/, ~21 MB)
// and kept in the browser's cache, the runtime is ONNX Runtime Web (deneme/ort/, single-threaded WebAssembly).
//
// The files are cut down for phones (tools are in the deneme notes, OYUN-ONERILERI.md): the encoder's positional table
// holds 8 s instead of 30, and the decoder was rebuilt with no cache and only the tokens of the cards (134 to feed in,
// 3 064 to score: the cards' tokens and the 3 000 commonest, over which the probabilities are normalised). The voice is
// padded to 6 s, not 30: measured on the recordings, as good for words and five times faster.
//
//   hazirla(ilerleme)          loads the runtime and the model; ilerleme(bytes, total) while it downloads
//   karsilastir(ses, dil, tur, hedef, rakipler, ayar)
//                              ses: 16 kHz speech (cut to the speech); dil 'tr' | 'en'; tur 'harf' | 'hece' | 'en';
//                              hedef and rakipler: indices into sozluk.metin[tur]. How likely is each text, given the
//                              voice? benzerlik = √(oran × mutlak): oran is the card's likelihood against the likeliest
//                              (1 when the card is the likeliest), mutlak its log-probability per token from -6 (0) to
//                              -2 (1), so a voice that is none of the cards scores low even when the card leads them.
const papaganWhisper = (() => {
  const BASE = 'deneme/whisper/', ORT = 'deneme/ort/', CACHE = 'papagan-whisper-1';
  const FILES = { encoder: BASE + 'encoder.onnx', decoder: BASE + 'decoder.onnx', wasm: ORT + 'ort-wasm-simd-threaded.wasm' };
  const SIZE = 14848852 + 11248168 + 9811300;
  const url = path => new URL(path, document.baseURI).href;
  let loading = null, S = null, enc = null, dec = null, table = null;

  // A file from the cache, or downloaded (and put in the cache): its bytes, counted as they come.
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
      ort.env.wasm.numThreads = 1;
      ort.env.wasm.wasmPaths = url(ORT);
      ort.env.wasm.wasmBinary = wasm;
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

  /* ---------- Log-mel, as Whisper computes it ---------- */
  // 400-sample Hann frames every 160 samples (25 ms, 10 ms), 201 bins, Whisper's 80 mel bands, log10, the bottom
  // clipped 8 decades under the top, scaled. The DFT is a table: only the frames with sound in them are computed.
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
    // reflect-padded by 200 at both ends, as torch.stft(center=True) does
    const x = new Float32Array(len + 400);
    x.set(audio.subarray(0, Math.min(audio.length, len)), 200);
    for (let i = 0; i < 200; i++) x[199 - i] = audio[i + 1] || 0;
    const mel = new Float32Array(80 * T);
    const power = new Float32Array(201);
    const last = Math.ceil((audio.length + 200) / 160) + 1;   // frames past this one hold only zeros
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

  async function karsilastir(ses, dil, tur, hedef, rakipler, ayar = {}) {
    await hazirla();
    const t0 = performance.now();
    const seconds = Math.min(S.konum / 50, Math.max(6, Math.ceil(ses.length / 16000 + 0.5)));
    const mel = logMel(ses, seconds);
    const e = await enc.run({ mel: new ort.Tensor('float32', mel, [1, 80, seconds * 100]) });
    const ck = e.n_layer_cross_k, cv = e.n_layer_cross_v;
    const t1 = performance.now();
    const seqs = [hedef, ...rakipler].map(i => S.parca[tur][i]);
    const pre = S.onek[dil], L = pre.length + Math.max(...seqs.map(s => s.length)) + 1, B = seqs.length;
    const ids = new BigInt64Array(B * L).fill(BigInt(S.eot));
    seqs.forEach((s, b) => [...pre, ...s].forEach((t, j) => { ids[b * L + j] = BigInt(t); }));
    const out = await dec.run({ tokens: new ort.Tensor('int64', ids, [B, L]), cross_k: ck, cross_v: cv });
    const lp = out.logprobs.data, V = out.logprobs.dims[2];
    // the text's log-probability: each of its tokens, then the end
    const total = seqs.map((s, b) => [...s, S.eot].reduce((sum, t, j) => sum + lp[(b * L + pre.length - 1 + j) * V + t], 0));
    const best = Math.max(...total);
    const oran = Math.exp(total[0] - best);
    const parca = total[0] / (seqs[0].length + 1);
    const mutlak = Math.min(1, Math.max(0, (parca + 6) / 4));
    const benzerlik = Math.sqrt(oran * mutlak);
    return {
      benzerlik, gecti: benzerlik >= (ayar.esik ?? 0.5), sira: 1 + total.filter(v => v > total[0]).length, toplam: B,
      oran, parca, kodlayici: Math.round(t1 - t0), cozucu: Math.round(performance.now() - t1),
      tahmin: S.metin[tur][[hedef, ...rakipler][total.indexOf(best)]]
    };
  }
  const hazir = () => !!dec;
  const metin = () => S?.metin;
  return { hazirla, karsilastir, hazir, metin, boyut: SIZE };
})();
