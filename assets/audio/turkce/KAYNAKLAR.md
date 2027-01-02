# Türkçe Seslendirmeler · Kaynak ve Lisans

- **Seslendirme bildirimi:** Seslendirmeler yapay zekâ ile üretilmiştir (VoxCPM2, Apache-2.0).
- **English disclosure:** Voice-overs were generated with AI (VoxCPM2, Apache-2.0).
- **Ses profili:** `tr-boy-1606` (sentetik çocuk anlatıcı referansı; gerçek kişi sesi klonlanmamıştır).
- **Model:** OpenBMB VoxCPM2 (`openbmb/VoxCPM2`, Apache-2.0).
- **Biçim:** 44.1 kHz, 64 kbps mono MP3, `-16 LUFS` / `-1 dBTP` masterlanmış.
- **Eşleme:** Her dosya adı, normalleştirilmiş Türkçe metnin SHA-1 özetinin ilk 10 hanesidir (`kayitlar.js`).
- **Artımlı güncelleme:** Metin eklendiğinde veya değiştirildiğinde `node tools/turkce_ses_durumu.js` eksik/değişmiş satırları otomatik tespit eder; `powershell -File tools/turkce_ses_guncelle.ps1` yalnızca yeni/değişmiş kayıtları üretip bu klasörü günceller.
