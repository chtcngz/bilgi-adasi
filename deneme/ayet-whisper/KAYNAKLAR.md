# Âyet Okuma’nın dinleme dosyaları

Âyet Okuma’nın 🎤 adımı (`app/deneme/ayet-whisper.js`) bu klasördeki dosyalarla telefonda çalışır; ses hiçbir yere gönderilmez.

- **Model:** Tarteel AI’ın Kur’an okuyuşlarıyla eğittiği Whisper tiny modeli, [tarteel-ai/whisper-tiny-ar-quran](https://huggingface.co/tarteel-ai/whisper-tiny-ar-quran) ([Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)); OpenAI’nin Whisper tiny modelinden ([MIT lisansı](https://github.com/openai/whisper/blob/main/LICENSE)) ince ayarlı. Duyduğunu harekeleriyle yazar. `tools/ayet_whisper.py` ile PyTorch ağırlıklarından telefon için kuruldu:
  - `encoder.onnx` (12,8 MB): kodlayıcı ve kod çözücünün çapraz dikkat anahtar/değerleri, int8; 30 saniyeye kadar her uzunlukta.
  - `decoder.onnx` (9,8 MB): kod çözücü önbelleksiz ve yalnızca gereken parçalarla yeniden kuruldu (Fâtiha’nın kelimeleri ve bir harekesi değişmiş hâlleri, en sık 3 000 parça), int8.
  - `sozluk.json`: Fâtiha’nın satırları modelin yazdığı gibi (Diyanet’in okuyuşunu modelin kendisi yazıya döktü; tek yanlışı, الْمَغْضُوبِ, elle düzeltildi), her kelimenin parçaları ve harekesi değişmiş rakipleri; Whisper’ın 80 mel bandı.
- **Çalıştırıcı:** Papağan’ın Whisper motoruyla aynı ONNX Runtime Web (`app/deneme/ort/`).

Dosyalar ilk 🎤 dokunuşunda iner ve tarayıcının önbelleğinde (`ayet-whisper-1`) kalır. Dosyalar değişirse `ayet-whisper.js` içindeki `CACHE` adı artırılır.
