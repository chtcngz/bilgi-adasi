# Papağan’ın Whisper dosyaları

Papağan’ın **Whisper** motoru (`app/deneme/papagan-whisper.js`) bu klasördeki dosyalarla telefonda çalışır; ses hiçbir yere gönderilmez.

- **Model:** OpenAI’nin Whisper tiny modeli ([MIT lisansı](https://github.com/openai/whisper/blob/main/LICENSE)), k2-fsa’nın sherpa-onnx projesindeki ONNX dışa aktarımından ([Apache 2.0](https://github.com/k2-fsa/sherpa-onnx/blob/master/LICENSE)) `tools/papagan_whisper.py` ile telefon için küçültüldü:
  - `encoder.onnx` (11,2 MB): sherpa-onnx’in int8 kodlayıcısı; konum tablosu 30 saniyeden 8 saniyeye kırpıldı.
  - `decoder.onnx` (9,8 MB): kod çözücü önbelleksiz ve yalnızca kartların parçalarıyla yeniden kuruldu (134 girdi, 3 064 puanlanan parça), int8.
  - `sozluk.json`: kartların yazıları, parça numaraları ve Whisper’ın 80 mel bandı.
- **Çalıştırıcı:** Microsoft’un ONNX Runtime Web 1.31.1 sürümü ([MIT lisansı](https://github.com/microsoft/onnxruntime/blob/main/LICENSE)), `app/deneme/ort/`: `ort.wasm.min.js`, `ort-wasm-simd-threaded.mjs`, `ort-wasm-simd-threaded.wasm` (14,8 MB) npm paketinden olduğu gibi alındı.

Dosyalar yalnızca Test bölümünde Whisper seçilince iner ve tarayıcının önbelleğinde (`papagan-whisper-1`) kalır. Dosyalar değişirse `papagan-whisper.js` içindeki `CACHE` adı artırılır.
