# Elif Ba ses kayıtları

## Kız çocuk sesi

Be, Te ve Se harflerinin adı olarak iki seste de o harfin üstünlü okunuşu çalınır (be, te, se; oyunun sahibinin kararı): `harf/01-03.mp3` `hece/01-03-0.mp3` kayıtlarının, `cocuk/harf/01-03.mp3` `cocuk/hece/01-03-0.mp3` kayıtlarının kopyasıdır.

Oyunun sahibinin Sesler sayfasındaki (`…/sound/`) seçimleri (28.11.2026): Tı ve Zı harflerinin adı olarak kız sesinde o harfin esreli okunuşu çalınır (tı, zı): `cocuk/harf/15.mp3` ve `16.mp3`, `cocuk/hece/15-1.mp3` ve `16-1.mp3` kayıtlarının kopyasıdır. Ze’nin adı (`cocuk/harf/10.mp3`) kızın üstünlü Ze okuyuşundan (`cocuk/hece/10-0.mp3`) kesildi (`tools/ses_adaylari.py`, Sesler sayfasında `aday-harf-10`). Hemzenin üç harekeli ve üç tenvinli okuması (`cocuk/hece/hemze-H.mp3`, `cocuk/tenvin/hemze-H.mp3`; H 0 üstün, 1 esre, 2 ötre) oyunun sahibinin kayıtlarından (`sound-samples/`, Elifle Animasyonlu Elifba) `tools/ses_kes.py` ile kesildi; oyun bunları şimdilik çalmıyor (Elif’in hecelerinde kendi kayıtları, اَ اِ اُ, çalınır).

`cocuk/` klasöründeki kayıtlar oyunun sahibinin eklediği çocuk sesi kayıtlarıdır (`elifba-ses-onizleme/`): `harf/NN.mp3` harf adları (ve `hemze.mp3`), `hece/NN-H.mp3` üstün, esre, ötre ile okunuşlar, `yer/P.mp3` “başta / ortada / sonda”, `tenvin/NN-H.mp3` iki üstün, iki esre, iki ötre ile okunuşlar (ben, bin, bun …), `hareke/` üstün, esre, ötre, cezm, iki üstün, iki esre, iki ötre ve şedde adları. Ayarlarda **Kız çocuk sesi** seçiliyken (varsayılan) bunlar çalınır; çocuk sesinde kaydı olmayanlar (bitişik yazılış örnek kelimeleri, cezimli ve şeddeli heceler, cezm, tenvin ve şedde örnekleri) aşağıdaki Diyanet kayıtlarından erkek sesiyle çalınır. **Erkek sesi** seçilince hepsi Diyanet kayıtlarıdır. Cezm ve Şedde adacıklarında her şey erkek sesiyle çalınır (harekeli heceler de), hece ile ondan kurulan cezimli ve şeddeli hece aynı sesle duyulsun diye.

## Erkek sesi (Diyanet)

28 harf adı, 84 harekeli okuma, bitişik yazılış, cezm ve tenvin kayıtları Diyanet İşleri Başkanlığının Elifba uygulamasından alınmıştır. Harf adları Harfler dersinden, heceler Fetha, Kesra ve Damme derslerinden, bitişik yazılış örnek kelimeleri ile “Kelimenin Başında / Ortasında / Sonunda” kayıtları Harfler ve Şekilleri dersinden, cezimli heceler Cezm dersinden, tenvinli heceler Fetha’nın, Kesra’nın ve Damme’nin Tenvini derslerinden eşleştirilmiştir.

Oyun kopyaları `sources/elifba-sesleri/katalog.json` arşivindeki kayıtlarla bayt düzeyinde aynıdır. Harf sırası oyundaki sıradır. He ve vav konumları metne göre eşleştirilmiştir.

Kaynak sayfada tüm hakların saklı olduğu belirtilmektedir.

[Diyanet Elifba](https://kuran.diyanet.gov.tr/elifba)

| Harf | Harf adı | Üstün | Esre | Ötre |
|---|---|---|---|---|
| ا | [ا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_1.mp3) | [اَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_1.mp3) | [اِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_1.mp3) | [اُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_1.mp3) |
| ب | [بَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_2.mp3) (üstünlü okunuş) | [بَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_2.mp3) | [بِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_2.mp3) | [بُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_2.mp3) |
| ت | [تَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_3.mp3) (üstünlü okunuş) | [تَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_3.mp3) | [تِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_3.mp3) | [تُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_3.mp3) |
| ث | [ثَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_4.mp3) (üstünlü okunuş) | [ثَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_4.mp3) | [ثِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_4.mp3) | [ثُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_4.mp3) |
| ج | [ج](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_5.mp3) | [جَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_5.mp3) | [جِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_5.mp3) | [جُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_5.mp3) |
| ح | [ح](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_6.mp3) | [حَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_6.mp3) | [حِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_6.mp3) | [حُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_6.mp3) |
| خ | [خ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_7.mp3) | [خَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_25.mp3) | [خِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_22.mp3) | [خُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_21.mp3) |
| د | [د](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_8.mp3) | [دَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_7.mp3) | [دِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_7.mp3) | [دُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_7.mp3) |
| ذ | [ذ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_9.mp3) | [ذَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_8.mp3) | [ذِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_8.mp3) | [ذُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_8.mp3) |
| ر | [ر](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_10.mp3) | [رَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_26.mp3) | [رِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_9.mp3) | [رُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_22.mp3) |
| ز | [ز](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_11.mp3) | [زَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_9.mp3) | [زِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_10.mp3) | [زُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_9.mp3) |
| س | [س](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_12.mp3) | [سَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_10.mp3) | [سِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_11.mp3) | [سُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_10.mp3) |
| ش | [ش](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_13.mp3) | [شَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_11.mp3) | [شِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_12.mp3) | [شُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_11.mp3) |
| ص | [ص](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_14.mp3) | [صَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_30.mp3) | [صِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_25.mp3) | [صُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_25.mp3) |
| ض | [ض](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_15.mp3) | [ضَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_31.mp3) | [ضِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_26.mp3) | [ضُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_26.mp3) |
| ط | [ط](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_16.mp3) | [طَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_32.mp3) | [طِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_27.mp3) | [طُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_27.mp3) |
| ظ | [ظ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_17.mp3) | [ظَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_33.mp3) | [ظِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_28.mp3) | [ظُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_28.mp3) |
| ع | [ع](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_18.mp3) | [عَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_12.mp3) | [عِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_13.mp3) | [عُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_12.mp3) |
| غ | [غ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_19.mp3) | [غَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_27.mp3) | [غِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_23.mp3) | [غُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_23.mp3) |
| ف | [ف](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_20.mp3) | [فَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_13.mp3) | [فِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_14.mp3) | [فُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_13.mp3) |
| ق | [ق](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_21.mp3) | [قَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_28.mp3) | [قِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_24.mp3) | [قُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_24.mp3) |
| ك | [ك](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_22.mp3) | [كَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_14.mp3) | [كِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_15.mp3) | [كُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_14.mp3) |
| ل | [ل](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_23.mp3) | [لَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_15.mp3) | [لِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_16.mp3) | [لُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_15.mp3) |
| م | [م](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_24.mp3) | [مَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_16.mp3) | [مِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_17.mp3) | [مُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_16.mp3) |
| ن | [ن](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_25.mp3) | [نَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_17.mp3) | [نِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_18.mp3) | [نُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_17.mp3) |
| و | [و](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_27.mp3) | [وَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_19.mp3) | [وِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_20.mp3) | [وُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_19.mp3) |
| ه | [هـ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_26.mp3) | [هَـ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_18.mp3) | [هِـ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_19.mp3) | [هُـ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_18.mp3) |
| ي | [ى](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/harfler/btn_28.mp3) | [ىَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/fetha/btn_20.mp3) | [ىِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesra/kesra/btn_21.mp3) | [ىُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/damme/damme/btn_20.mp3) |

## Bitişik yazılış

Örnek kelimelerin kayıtları kelimenin harflerini sağdan sola adlarıyla okur. `kelime/NN-P.mp3`: NN harf sırası (00 = Elif), P harfin kelimedeki yeri (1 başta, 2 ortada, 3 sonda). 28 harfin hepsinin üç örnek kelimesi eklendi. 0.40.0 sürümünden beri bitişik yazılış harekeli örnek kelimelerle öğretildiği için bu kayıtlar oyunda çalınmıyor; harekeli kelimeler hecelerin kendi kayıtlarıyla hece hece okunuyor.

| Dosya | Metin | Kaynak |
|---|---|---|
| `kelime/00-1.mp3` | {ا}مر | [btn_2.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_2.mp3) |
| `kelime/00-2.mp3` | س{ا}ل | [btn_3.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_3.mp3) |
| `kelime/00-3.mp3` | نب{ا} | [btn_4.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_4.mp3) |
| `kelime/01-1.mp3` | {ب}عث | [btn_12.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_12.mp3) |
| `kelime/01-2.mp3` | ع{ب}د | [btn_13.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_13.mp3) |
| `kelime/01-3.mp3` | وه{ب} | [btn_14.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_14.mp3) |
| `kelime/02-1.mp3` | {ت}رك | [btn_16.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_16.mp3) |
| `kelime/02-2.mp3` | اع{ت}دوا | [btn_17.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_17.mp3) |
| `kelime/02-3.mp3` | سك{ت} جن{ة} | [btn_18.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_18.mp3) |
| `kelime/03-1.mp3` | {ث}بت | [btn_20.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_20.mp3) |
| `kelime/03-2.mp3` | م{ث}ل | [btn_21.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_21.mp3) |
| `kelime/03-3.mp3` | رف{ث} | [btn_22.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_22.mp3) |
| `kelime/04-1.mp3` | {ج}عل | [btn_24.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_24.mp3) |
| `kelime/04-2.mp3` | تع{ج}ب | [btn_25.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_25.mp3) |
| `kelime/04-3.mp3` | الح{ج} | [btn_26.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_26.mp3) |
| `kelime/05-1.mp3` | {ح}ذر | [btn_28.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_28.mp3) |
| `kelime/05-2.mp3` | يج{ح}د | [btn_29.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_29.mp3) |
| `kelime/05-3.mp3` | فت{ح} | [btn_30.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_30.mp3) |
| `kelime/06-1.mp3` | {خ}لق | [btn_92.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_92.mp3) |
| `kelime/06-2.mp3` | في{خ}رج | [btn_93.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_93.mp3) |
| `kelime/06-3.mp3` | ونف{خ} | [btn_94.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_94.mp3) |
| `kelime/07-1.mp3` | {د}خل | [btn_32.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_32.mp3) |
| `kelime/07-2.mp3` | ع{د}د | [btn_33.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_33.mp3) |
| `kelime/07-3.mp3` | وع{د} | [btn_34.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_34.mp3) |
| `kelime/08-1.mp3` | {ذ}را | [btn_36.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_36.mp3) |
| `kelime/08-2.mp3` | ك{ذ}لك | [btn_37.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_37.mp3) |
| `kelime/08-3.mp3` | نب{ذ} | [btn_38.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_38.mp3) |
| `kelime/09-1.mp3` | {ر}جع | [btn_40.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_40.mp3) |
| `kelime/09-2.mp3` | ف{ر}ض | [btn_41.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_41.mp3) |
| `kelime/09-3.mp3` | ام{ر} | [btn_42.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_42.mp3) |
| `kelime/10-1.mp3` | {ز}عم | [btn_44.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_44.mp3) |
| `kelime/10-2.mp3` | ن{ز}ل | [btn_45.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_45.mp3) |
| `kelime/10-3.mp3` | بر{ز} | [btn_46.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_46.mp3) |
| `kelime/11-1.mp3` | {س}ال | [btn_48.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_48.mp3) |
| `kelime/11-2.mp3` | ف{س}جد | [btn_49.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_49.mp3) |
| `kelime/11-3.mp3` | عب{س} | [btn_50.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_50.mp3) |
| `kelime/12-1.mp3` | {ش}كر | [btn_52.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_52.mp3) |
| `kelime/12-2.mp3` | ي{ش}عر | [btn_53.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_53.mp3) |
| `kelime/12-3.mp3` | بط{ش} | [btn_54.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_54.mp3) |
| `kelime/13-1.mp3` | {ص}دق | [btn_96.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_96.mp3) |
| `kelime/13-2.mp3` | ن{ص}ف | [btn_97.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_97.mp3) |
| `kelime/13-3.mp3` | نك{ص} | [btn_98.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_98.mp3) |
| `kelime/14-1.mp3` | {ض}ل | [btn_100.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_100.mp3) |
| `kelime/14-2.mp3` | ت{ض}ع | [btn_101.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_101.mp3) |
| `kelime/14-3.mp3` | ببع{ض} | [btn_102.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_102.mp3) |
| `kelime/15-1.mp3` | {ط}بع | [btn_104.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_104.mp3) |
| `kelime/15-2.mp3` | ف{ط}ر | [btn_105.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_105.mp3) |
| `kelime/15-3.mp3` | خل{ط} | [btn_106.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_106.mp3) |
| `kelime/16-1.mp3` | {ظ}هر | [btn_108.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_108.mp3) |
| `kelime/16-2.mp3` | ن{ظ}ر | [btn_109.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_109.mp3) |
| `kelime/16-3.mp3` | غل{ظ} | [btn_110.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_110.mp3) |
| `kelime/17-1.mp3` | {ع}بد | [btn_56.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_56.mp3) |
| `kelime/17-2.mp3` | ل{ع}ن | [btn_57.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_57.mp3) |
| `kelime/17-3.mp3` | من{ع} | [btn_58.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_58.mp3) |
| `kelime/18-1.mp3` | {غ}ضب | [btn_112.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_112.mp3) |
| `kelime/18-2.mp3` | ف{غ}فر | [btn_113.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_113.mp3) |
| `kelime/18-3.mp3` | بل{غ} | [btn_114.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_114.mp3) |
| `kelime/19-1.mp3` | {ف}وقع | [btn_60.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_60.mp3) |
| `kelime/19-2.mp3` | ك{ف}ر | [btn_61.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_61.mp3) |
| `kelime/19-3.mp3` | خل{ف} | [btn_62.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_62.mp3) |
| `kelime/20-1.mp3` | {ق}دم | [btn_116.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_116.mp3) |
| `kelime/20-2.mp3` | س{ق}ر | [btn_117.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_117.mp3) |
| `kelime/20-3.mp3` | فس{ق} | [btn_118.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_118.mp3) |
| `kelime/21-1.mp3` | {ك}سب | [btn_64.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_64.mp3) |
| `kelime/21-2.mp3` | م{ك}ر | [btn_65.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_65.mp3) |
| `kelime/21-3.mp3` | من{ك} | [btn_66.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_66.mp3) |
| `kelime/22-1.mp3` | {ل}برز | [btn_68.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_68.mp3) |
| `kelime/22-2.mp3` | خ{ل}ع | [btn_69.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_69.mp3) |
| `kelime/22-3.mp3` | جع{ل} | [btn_70.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_70.mp3) |
| `kelime/23-1.mp3` | {م}ثل | [btn_72.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_72.mp3) |
| `kelime/23-2.mp3` | يط{م}ع | [btn_73.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_73.mp3) |
| `kelime/23-3.mp3` | لم{م} | [btn_74.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_74.mp3) |
| `kelime/24-1.mp3` | {ن}ظر | [btn_76.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_76.mp3) |
| `kelime/24-2.mp3` | م{ن}ع | [btn_77.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_77.mp3) |
| `kelime/24-3.mp3` | بط{ن} | [btn_78.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_78.mp3) |
| `kelime/25-1.mp3` | {و}عد | [btn_84.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_84.mp3) |
| `kelime/25-2.mp3` | ع{و}د | [btn_85.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_85.mp3) |
| `kelime/25-3.mp3` | دل{و} | [btn_86.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_86.mp3) |
| `kelime/26-1.mp3` | {ه}لك | [btn_80.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_80.mp3) |
| `kelime/26-2.mp3` | ف{ه}م | [btn_81.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_81.mp3) |
| `kelime/26-3.mp3` | وج{ه} | [btn_82.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_82.mp3) |
| `kelime/27-1.mp3` | {ي}تيم | [btn_88.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_88.mp3) |
| `kelime/27-2.mp3` | خ{ي}ر | [btn_89.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_89.mp3) |
| `kelime/27-3.mp3` | لق{ى} | [btn_90.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/btn_90.mp3) |
| `yer/1.mp3` | Kelimenin Başında | [basinda.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/basinda.mp3) |
| `yer/2.mp3` | Kelimenin Ortasında | [ortasinda.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/ortasinda.mp3) |
| `yer/3.mp3` | Kelimenin Sonunda | [sonunda.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/harfler/sekilleri/sonunda.mp3) |

## Cezm

Cezimli hecelerin ve örneklerin kayıtları Cezm dersinden alınmıştır. `cezm/NN.mp3`: Kavrama bölümünde NN harfinin cezimli olduğu hece (00 = Elif’in yerindeki hemze). `cezm-ornek/P-S.mp3`: Cezm bölümündeki beş örneğin (P) üç adımı (S: cezimsiz, cezimli, kelime).

| Dosya | Metin | Kaynak |
|---|---|---|
| `cezm/00.mp3` | بِئْ | [kavrama/btn_1.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_1.mp3) |
| `cezm/01.mp3` | تِبْ | [kavrama/btn_2.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_2.mp3) |
| `cezm/02.mp3` | مُتْ | [kavrama/btn_3.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_3.mp3) |
| `cezm/03.mp3` | هَثْ | [kavrama/btn_4.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_4.mp3) |
| `cezm/04.mp3` | يَجْ | [kavrama/btn_5.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_5.mp3) |
| `cezm/05.mp3` | يَحْ | [kavrama/btn_6.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_6.mp3) |
| `cezm/06.mp3` | سِخْ | [kavrama/btn_7.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_7.mp3) |
| `cezm/07.mp3` | قَدْ | [kavrama/btn_8.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_8.mp3) |
| `cezm/08.mp3` | عُذْ | [kavrama/btn_9.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_9.mp3) |
| `cezm/09.mp3` | صِرْ | [kavrama/btn_10.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_10.mp3) |
| `cezm/10.mp3` | وَزْ | [kavrama/btn_11.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_11.mp3) |
| `cezm/11.mp3` | بِسْ | [kavrama/btn_12.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_12.mp3) |
| `cezm/12.mp3` | خَشْ | [kavrama/btn_13.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_13.mp3) |
| `cezm/13.mp3` | فَصْ | [kavrama/btn_14.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_14.mp3) |
| `cezm/14.mp3` | رِضْ | [kavrama/btn_15.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_15.mp3) |
| `cezm/15.mp3` | شَطْ | [kavrama/btn_16.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_16.mp3) |
| `cezm/16.mp3` | تُظْ | [kavrama/btn_17.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_17.mp3) |
| `cezm/17.mp3` | نَعْ | [kavrama/btn_18.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_18.mp3) |
| `cezm/18.mp3` | مَغْ | [kavrama/btn_19.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_19.mp3) |
| `cezm/19.mp3` | غُفْ | [kavrama/btn_20.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_20.mp3) |
| `cezm/20.mp3` | فَقْ | [kavrama/btn_21.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_21.mp3) |
| `cezm/21.mp3` | رَكْ | [kavrama/btn_22.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_22.mp3) |
| `cezm/22.mp3` | زُلْ | [kavrama/btn_23.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_23.mp3) |
| `cezm/23.mp3` | هُمْ | [kavrama/btn_24.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_24.mp3) |
| `cezm/24.mp3` | مَنْ | [kavrama/btn_25.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_25.mp3) |
| `cezm/25.mp3` | اَوْ | [kavrama/btn_27.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_27.mp3) |
| `cezm/26.mp3` | صِهْ | [kavrama/btn_26.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_26.mp3) |
| `cezm/27.mp3` | وَىْ | [kavrama/btn_28.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/kavrama/btn_28.mp3) |
| `cezm-ornek/0-0.mp3` | اَصَ | [cezm/btn_1.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_1.mp3) |
| `cezm-ornek/0-1.mp3` | اَصْ | [cezm/btn_2.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_2.mp3) |
| `cezm-ornek/0-2.mp3` | اَصْلَحَ | [cezm/btn_3.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_3.mp3) |
| `cezm-ornek/1-0.mp3` | وِرَ | [cezm/btn_4.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_4.mp3) |
| `cezm-ornek/1-1.mp3` | وِرْ | [cezm/btn_5.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_5.mp3) |
| `cezm-ornek/1-2.mp3` | وِرْدًا | [cezm/btn_6.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_6.mp3) |
| `cezm-ornek/2-0.mp3` | يَئِسَ | [cezm/btn_7.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_7.mp3) |
| `cezm-ornek/2-1.mp3` | يَئِسْ | [cezm/btn_8.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_8.mp3) |
| `cezm-ornek/2-2.mp3` | يَئِسْنَ | [cezm/btn_9.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_9.mp3) |
| `cezm-ornek/3-0.mp3` | فَحُكَ | [cezm/btn_10.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_10.mp3) |
| `cezm-ornek/3-1.mp3` | فَحُكْ | [cezm/btn_11.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_11.mp3) |
| `cezm-ornek/3-2.mp3` | فَحُكْمُ | [cezm/btn_12.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_12.mp3) |
| `cezm-ornek/4-0.mp3` | اِذَ | [cezm/btn_13.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_13.mp3) |
| `cezm-ornek/4-1.mp3` | اِذْ | [cezm/btn_14.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_14.mp3) |
| `cezm-ornek/4-2.mp3` | اِذْ قَامُوا | [cezm/btn_15.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/cezm/btn_15.mp3) |

## Tenvin

Tenvinli hecelerin kayıtları Fetha’nın Tenvini (İki Fetha), Kesra’nın Tenvini ve Damme’nin Tenvini derslerinden alınmıştır. `tenvin/NN-H.mp3`: NN harfinin iki üstün (H = 0), iki esre (1) ve iki ötre (2) ile okunuşu. `tenvin-ornek/P.mp3`: P. tenvin adacığının başındaki örnek kelime; üçü Tenvin derslerinin Uygulama bölümünden, وِزْرٌ Cezm dersinin Uygulama bölümünden.

| Dosya | Metin | Kaynak |
|---|---|---|
| `tenvin/00-0.mp3` | اً | [fetha-tenvin/btn_1.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_1.mp3) |
| `tenvin/01-0.mp3` | بًا | [fetha-tenvin/btn_2.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_2.mp3) |
| `tenvin/02-0.mp3` | تًا | [fetha-tenvin/btn_3.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_3.mp3) |
| `tenvin/03-0.mp3` | ثًا | [fetha-tenvin/btn_4.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_4.mp3) |
| `tenvin/04-0.mp3` | جًا | [fetha-tenvin/btn_5.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_5.mp3) |
| `tenvin/05-0.mp3` | حًا | [fetha-tenvin/btn_6.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_6.mp3) |
| `tenvin/06-0.mp3` | خًا | [fetha-tenvin/btn_21.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_21.mp3) |
| `tenvin/07-0.mp3` | دًا | [fetha-tenvin/btn_7.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_7.mp3) |
| `tenvin/08-0.mp3` | ذًا | [fetha-tenvin/btn_8.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_8.mp3) |
| `tenvin/09-0.mp3` | رًا | [fetha-tenvin/btn_22.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_22.mp3) |
| `tenvin/10-0.mp3` | زًا | [fetha-tenvin/btn_9.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_9.mp3) |
| `tenvin/11-0.mp3` | سًا | [fetha-tenvin/btn_10.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_10.mp3) |
| `tenvin/12-0.mp3` | شًا | [fetha-tenvin/btn_11.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_11.mp3) |
| `tenvin/13-0.mp3` | صًا | [fetha-tenvin/btn_25.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_25.mp3) |
| `tenvin/14-0.mp3` | ضًا | [fetha-tenvin/btn_26.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_26.mp3) |
| `tenvin/15-0.mp3` | طًا | [fetha-tenvin/btn_27.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_27.mp3) |
| `tenvin/16-0.mp3` | ظًا | [fetha-tenvin/btn_28.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_28.mp3) |
| `tenvin/17-0.mp3` | عًا | [fetha-tenvin/btn_12.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_12.mp3) |
| `tenvin/18-0.mp3` | غًا | [fetha-tenvin/btn_23.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_23.mp3) |
| `tenvin/19-0.mp3` | فًا | [fetha-tenvin/btn_13.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_13.mp3) |
| `tenvin/20-0.mp3` | قًا | [fetha-tenvin/btn_24.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_24.mp3) |
| `tenvin/21-0.mp3` | كًا | [fetha-tenvin/btn_14.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_14.mp3) |
| `tenvin/22-0.mp3` | لاً | [fetha-tenvin/btn_15.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_15.mp3) |
| `tenvin/23-0.mp3` | مًا | [fetha-tenvin/btn_16.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_16.mp3) |
| `tenvin/24-0.mp3` | نًا | [fetha-tenvin/btn_17.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_17.mp3) |
| `tenvin/25-0.mp3` | وًا | [fetha-tenvin/btn_19.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_19.mp3) |
| `tenvin/26-0.mp3` | هًا | [fetha-tenvin/btn_18.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_18.mp3) |
| `tenvin/27-0.mp3` | يًا | [fetha-tenvin/btn_20.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/fetha-tenvin/btn_20.mp3) |
| `tenvin/00-1.mp3` | اٍ | [kesranin-tenvini/btn_1.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_1.mp3) |
| `tenvin/01-1.mp3` | بٍ | [kesranin-tenvini/btn_2.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_2.mp3) |
| `tenvin/02-1.mp3` | تٍ | [kesranin-tenvini/btn_3.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_3.mp3) |
| `tenvin/03-1.mp3` | ثٍ | [kesranin-tenvini/btn_4.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_4.mp3) |
| `tenvin/04-1.mp3` | جٍ | [kesranin-tenvini/btn_5.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_5.mp3) |
| `tenvin/05-1.mp3` | حٍ | [kesranin-tenvini/btn_6.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_6.mp3) |
| `tenvin/06-1.mp3` | خٍ | [kesranin-tenvini/btn_22.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_22.mp3) |
| `tenvin/07-1.mp3` | دٍ | [kesranin-tenvini/btn_7.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_7.mp3) |
| `tenvin/08-1.mp3` | ذٍ | [kesranin-tenvini/btn_8.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_8.mp3) |
| `tenvin/09-1.mp3` | رٍ | [kesranin-tenvini/btn_9.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_9.mp3) |
| `tenvin/10-1.mp3` | زٍ | [kesranin-tenvini/btn_10.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_10.mp3) |
| `tenvin/11-1.mp3` | سٍ | [kesranin-tenvini/btn_11.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_11.mp3) |
| `tenvin/12-1.mp3` | شٍ | [kesranin-tenvini/btn_12.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_12.mp3) |
| `tenvin/13-1.mp3` | صٍ | [kesranin-tenvini/btn_25.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_25.mp3) |
| `tenvin/14-1.mp3` | ضٍ | [kesranin-tenvini/btn_26.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_26.mp3) |
| `tenvin/15-1.mp3` | طٍ | [kesranin-tenvini/btn_27.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_27.mp3) |
| `tenvin/16-1.mp3` | ظٍ | [kesranin-tenvini/btn_28.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_28.mp3) |
| `tenvin/17-1.mp3` | عٍ | [kesranin-tenvini/btn_13.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_13.mp3) |
| `tenvin/18-1.mp3` | غٍ | [kesranin-tenvini/btn_23.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_23.mp3) |
| `tenvin/19-1.mp3` | فٍ | [kesranin-tenvini/btn_14.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_14.mp3) |
| `tenvin/20-1.mp3` | قٍ | [kesranin-tenvini/btn_24.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_24.mp3) |
| `tenvin/21-1.mp3` | كٍ | [kesranin-tenvini/btn_15.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_15.mp3) |
| `tenvin/22-1.mp3` | لٍ | [kesranin-tenvini/btn_16.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_16.mp3) |
| `tenvin/23-1.mp3` | مٍ | [kesranin-tenvini/btn_17.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_17.mp3) |
| `tenvin/24-1.mp3` | نٍ | [kesranin-tenvini/btn_18.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_18.mp3) |
| `tenvin/25-1.mp3` | وٍ | [kesranin-tenvini/btn_20.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_20.mp3) |
| `tenvin/26-1.mp3` | هٍـ | [kesranin-tenvini/btn_19.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_19.mp3) |
| `tenvin/27-1.mp3` | ىٍ | [kesranin-tenvini/btn_21.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/kesranin-tenvini/btn_21.mp3) |
| `tenvin/00-2.mp3` | اٌ | [dammenin-tenvini/btn_1.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_1.mp3) |
| `tenvin/01-2.mp3` | بٌ | [dammenin-tenvini/btn_2.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_2.mp3) |
| `tenvin/02-2.mp3` | تٌ | [dammenin-tenvini/btn_3.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_3.mp3) |
| `tenvin/03-2.mp3` | ثٌ | [dammenin-tenvini/btn_4.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_4.mp3) |
| `tenvin/04-2.mp3` | جٌ | [dammenin-tenvini/btn_5.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_5.mp3) |
| `tenvin/05-2.mp3` | حٌ | [dammenin-tenvini/btn_6.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_6.mp3) |
| `tenvin/06-2.mp3` | خٌ | [dammenin-tenvini/btn_21.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_21.mp3) |
| `tenvin/07-2.mp3` | دٌ | [dammenin-tenvini/btn_7.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_7.mp3) |
| `tenvin/08-2.mp3` | ذٌ | [dammenin-tenvini/btn_8.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_8.mp3) |
| `tenvin/09-2.mp3` | رٌ | [dammenin-tenvini/btn_22.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_22.mp3) |
| `tenvin/10-2.mp3` | زٌ | [dammenin-tenvini/btn_9.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_9.mp3) |
| `tenvin/11-2.mp3` | سٌ | [dammenin-tenvini/btn_10.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_10.mp3) |
| `tenvin/12-2.mp3` | شٌ | [dammenin-tenvini/btn_11.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_11.mp3) |
| `tenvin/13-2.mp3` | صٌ | [dammenin-tenvini/btn_25.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_25.mp3) |
| `tenvin/14-2.mp3` | ضٌ | [dammenin-tenvini/btn_26.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_26.mp3) |
| `tenvin/15-2.mp3` | طٌ | [dammenin-tenvini/btn_27.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_27.mp3) |
| `tenvin/16-2.mp3` | ظٌ | [dammenin-tenvini/btn_28.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_28.mp3) |
| `tenvin/17-2.mp3` | عٌ | [dammenin-tenvini/btn_12.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_12.mp3) |
| `tenvin/18-2.mp3` | غٌ | [dammenin-tenvini/btn_23.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_23.mp3) |
| `tenvin/19-2.mp3` | فٌ | [dammenin-tenvini/btn_13.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_13.mp3) |
| `tenvin/20-2.mp3` | قٌ | [dammenin-tenvini/btn_24.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_24.mp3) |
| `tenvin/21-2.mp3` | كٌ | [dammenin-tenvini/btn_14.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_14.mp3) |
| `tenvin/22-2.mp3` | لٌ | [dammenin-tenvini/btn_15.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_15.mp3) |
| `tenvin/23-2.mp3` | مٌ | [dammenin-tenvini/btn_16.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_16.mp3) |
| `tenvin/24-2.mp3` | نٌ | [dammenin-tenvini/btn_17.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_17.mp3) |
| `tenvin/25-2.mp3` | وٌ | [dammenin-tenvini/btn_19.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_19.mp3) |
| `tenvin/26-2.mp3` | هٌـ | [dammenin-tenvini/btn_18.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_18.mp3) |
| `tenvin/27-2.mp3` | ىٌ | [dammenin-tenvini/btn_20.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/dammenin-tenvini/btn_20.mp3) |
| `tenvin-ornek/0.mp3` | كُتُبٌ | [uygulama/btn_1.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/uygulama/btn_1.mp3) |
| `tenvin-ornek/1.mp3` | بِاَخٍ | [uygulama/btn_4.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/uygulama/btn_4.mp3) |
| `tenvin-ornek/2.mp3` | وِزْرٌ | [uygulama/btn_2.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/uygulama/btn_2.mp3) |
| `tenvin-ornek/3.mp3` | قَصَصًا | [uygulama/btn_7.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/uygulama/btn_7.mp3) |
| `tenvin-ornek/4.mp3` | جَنَفًا | [uygulama/btn_11.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/uygulama/btn_11.mp3) |
| `tenvin-ornek/5.mp3` | فَلَكٍ | [uygulama/btn_1.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/uygulama/btn_1.mp3) |
| `tenvin-ornek/6.mp3` | سَكَنًا | [uygulama/btn_14.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/uygulama/btn_14.mp3) |

## Şedde

Diyanet Elifba’nın Şedde dersinde her harfin şeddeli hecesinin ayrı kaydı yok; dersin tablosundaki dokuz kaydın (`sedde/sedde/okuma/12.-DERS-ŞEDDE__btn_1-9.mp3`, hepsi şeddeli kelimeler) metni arşivde bulunmuyor ve oyunun hecelerinden hangisini okudukları sesten kesin çıkarılamadı, bu yüzden kullanılmadı. Şeddeli heceler, Diyanet’in kurala verdiği tarifle (şedde “bulunduğu harfi bir önceki harf ile birleştirip sesi bölmeden tekrar okutur”) oyundaki iki Diyanet kaydı birleştirilerek yapıldı:

- `sedde/NN-H.mp3`: NN harfinin cezimli hecesi (`cezm/NN.mp3`, بِسْ) ile aynı harfin H harekeli hecesi (`hece/NN-H.mp3`, سَ): بِسَّ, “bis-se”.
- `seddesiz/NN-H.mp3`: karşılaştırmak için şeddesiz hâli; aynı cezimli hecenin ünlüsü (`cezm/NN.mp3`, بِ) ve aynı hece (سَ): بِسَ, “bi-se”.

İki kayıt arka arkaya çalınınca iki ayrı kelime gibi duyuluyordu (“bis … se”): cezimli hece son sesini uzatıp söndürüyor, ikinci hece o sesi yeniden başlatıyor; durak harflerinin cezimli hecesi de bir yankıyla bitiyor (kalkale: “kad-ə”). Bu yüzden iki kayıt şeddeli harfin içinde birleştirildi (`tools/sedde_sesleri.py`), şedde nasıl okunuyorsa öyle: tek, uzun ve bölünmeyen bir harf. Durak harflerinde (hemze, be, te, cim, dal, dad, tı, kaf, kef) cezimli hece ünlüsünün sonuna kadar alındı, yankısı alınmadı; ardından tek bir uzun kapanış (0,28 s, hemzede 0,22 s) ve ikinci hece patlamasından az öncesinden. Öteki harflerde cezimli hece son sesinin içinden, ikinci hece ilk sesinin içinden kesildi ve ikisi aynı ses yüksekliğinde, dalgaları hizalanarak 40-50 ms’lik geçişle birleşti; harf yaklaşık 0,30-0,34 s, mim ve nunda (gunne) 0,45 s tutuluyor (Diyanet’in kendi şeddeli kelimeleri 0,35-0,45 s tutuyor). Gereken uzunluğa yetmeyen bir harfin ortasından bir parça hizalı geçişle tekrar söylendi. İkinci hecenin ses yüksekliği birincinin ünlüsüne eşitlendi. Şeddesizler aynı ünlüden aynı yolla, harf bir kez ve kısa söylenerek yapıldı (kapanış 0,07 s, öteki harfler 0,10-0,12 s); şeddeli ve şeddesiz hâli yalnızca harfin uzunluğuyla ayrılıyor. Ölçülen zamanlar betiğin içinde yazılı. Her dosyanın hangi iki kayıttan yapıldığı `kaynak.json` içinde `derivedFrom` alanında yazar. Elif şedde almadığından onun yerinde, cezmde olduğu gibi hemze var (بِئَّ). Cezm ve Şedde adacıklarında yalnızca erkek sesi çalınır (oyunun sahibinin kararı); kız çocuk sesiyle kaydedilen şeddenin adı (`cocuk/hareke/sedde.mp3`) bu adacıklarda okunmuyor.

`sedde-ornek/P.mp3`: P. şedde adacığının başındaki örnek kelime, Şedde dersinin Uygulama bölümünden, olduğu gibi.

| Dosya | Metin | Kaynak |
|---|---|---|
| `sedde-ornek/0.mp3` | تَبَّتْ | [uygulama/btn_5.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_5.mp3) |
| `sedde-ornek/1.mp3` | عَدَّ | [uygulama/btn_2.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_2.mp3) |
| `sedde-ornek/2.mp3` | مُسْتَقَرٌّ | [uygulama/btn_9.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_9.mp3) |
| `sedde-ornek/3.mp3` | تَطَّلِعُ | [uygulama/btn_6.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_6.mp3) |
| `sedde-ornek/4.mp3` | يُكَذِّبُ | [uygulama/btn_8.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_8.mp3) |
| `sedde-ornek/5.mp3` | كُلٌّ | [uygulama/btn_3.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_3.mp3) |
| `sedde-ornek/6.mp3` | يَمُدُّهُمْ | [uygulama/btn_7.mp3](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_7.mp3) |

## Uzatma

**Erkek sesi:** her harfin üstün, esre ve ötre ile uzun hecesi (`med/NN-H.mp3`: بَا بِي بُو) Diyanet Elifba’nın Fethanın, Kesranın ve Dammenin Uzatılması derslerinden, Uzatma adacıklarının başındaki yedi örnek kelime (`med-ornek/P.mp3`) aynı derslerin Uygulama bölümlerinden alınmıştır; arşivdeki kayıtlarla bayt düzeyinde aynıdır (`tools/uzatma_sesleri.py` kopyalar). Elif’in yerinde, Diyanet’te olduğu gibi, üstünü hemze taşır (ءَا).

**Kız çocuk sesi:** kızın uzun hece kaydı yalnızca birkaç harf için var (`elifba-ses-onizleme/uzatma/`). Ötekiler kendi kısa hecelerinden (`cocuk/hece/NN-H.mp3`) yapıldı (`tools/uzatma_sesleri.py`): hecenin ünlüsünün ortası (sesli bölümün %35’inden %85’ine) Praat’ın overlap-add (PSOLA) yöntemiyle 0,32 s uzatıldı; bu yöntem ses perdesini ve ünsüzü olduğu gibi bırakıp ses dalgasının bütün periyotlarını tekrarlar, ses kızın sesi olarak kalır. Uzun ünlü kısa ünlünün yaklaşık iki buçuk katıdır (iki elif boyu, medd-i tabîî). Kızın kendi kaydı, sesli bölümü en az 0,6 s olduğunda (açıkça uzun okunduğunda) çalınır: üstünlü Kaf (`elif-ile-kaf`), üstünlü Mim (`elif-ile-mim`), esreli Zel (`ye-ile-zel`). Öteki kayıtları (dikey çizgili Elif ve Be, esreli Be, üstünlü Ra) kısa heceden pek uzun değil; onların yerine yapılan çalınır, kendi kayıtları Sesler sayfasında (`…/sound/`, Uzatma) karşılaştırmak için sağda durur (kendi kaydı çalınan üç hecede de yapılanı). Örnek kelimeler (`cocuk/med-ornek/P.mp3`) kızın kısa ve uzun hecelerinin 25 ms’lik geçişle art arda eklenmesiyle yapıldı. Her dosyanın kaynağı `kaynak.json` içinde `cocukMed` ve `cocukMedOrnek` alanlarında yazar.

| Harf | Üstün + elif | Esre + ye | Ötre + vav |
|---|---|---|---|
| ا | [ءَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_1.mp3) · kız: uzatıldı | [اِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_1.mp3) · kız: uzatıldı | [اُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_1.mp3) · kız: uzatıldı |
| ب | [بَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_2.mp3) · kız: uzatıldı | [بِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_2.mp3) · kız: uzatıldı | [بُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_2.mp3) · kız: uzatıldı |
| ت | [تَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_3.mp3) · kız: uzatıldı | [تِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_3.mp3) · kız: uzatıldı | [تُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_3.mp3) · kız: uzatıldı |
| ث | [ثَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_4.mp3) · kız: uzatıldı | [ثِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_4.mp3) · kız: uzatıldı | [ثُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_4.mp3) · kız: uzatıldı |
| ج | [جَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_5.mp3) · kız: uzatıldı | [جِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_5.mp3) · kız: uzatıldı | [جُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_5.mp3) · kız: uzatıldı |
| ح | [حَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_6.mp3) · kız: uzatıldı | [حِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_6.mp3) · kız: uzatıldı | [حُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_6.mp3) · kız: uzatıldı |
| خ | [خَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_21.mp3) · kız: uzatıldı | [خِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_22.mp3) · kız: uzatıldı | [خُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_21.mp3) · kız: uzatıldı |
| د | [دَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_7.mp3) · kız: uzatıldı | [دِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_7.mp3) · kız: uzatıldı | [دُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_7.mp3) · kız: uzatıldı |
| ذ | [ذَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_8.mp3) · kız: uzatıldı | [ذِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_8.mp3) · kız: kendi kaydı (`elifba-ses-onizleme/uzatma/ye-ile-zel.mp3`) | [ذُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_8.mp3) · kız: uzatıldı |
| ر | [رَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_22.mp3) · kız: uzatıldı | [رِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_9.mp3) · kız: uzatıldı | [رُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_22.mp3) · kız: uzatıldı |
| ز | [زَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_9.mp3) · kız: uzatıldı | [زِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_10.mp3) · kız: uzatıldı | [زُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_9.mp3) · kız: uzatıldı |
| س | [سَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_10.mp3) · kız: uzatıldı | [سِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_11.mp3) · kız: uzatıldı | [سُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_10.mp3) · kız: uzatıldı |
| ش | [شَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_11.mp3) · kız: uzatıldı | [شِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_12.mp3) · kız: uzatıldı | [شُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_11.mp3) · kız: uzatıldı |
| ص | [صَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_25.mp3) · kız: uzatıldı | [صِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_25.mp3) · kız: uzatıldı | [صُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_25.mp3) · kız: uzatıldı |
| ض | [ضَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_26.mp3) · kız: uzatıldı | [ضِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_26.mp3) · kız: uzatıldı | [ضُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_26.mp3) · kız: uzatıldı |
| ط | [طَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_27.mp3) · kız: uzatıldı | [طِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_27.mp3) · kız: uzatıldı | [طُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_27.mp3) · kız: uzatıldı |
| ظ | [ظَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_28.mp3) · kız: uzatıldı | [ظِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_28.mp3) · kız: uzatıldı | [ظُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_28.mp3) · kız: uzatıldı |
| ع | [عَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_12.mp3) · kız: uzatıldı | [عِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_13.mp3) · kız: uzatıldı | [عُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_12.mp3) · kız: uzatıldı |
| غ | [غَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_23.mp3) · kız: uzatıldı | [غِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_23.mp3) · kız: uzatıldı | [غُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_23.mp3) · kız: uzatıldı |
| ف | [فَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_13.mp3) · kız: uzatıldı | [فِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_14.mp3) · kız: uzatıldı | [فُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_13.mp3) · kız: uzatıldı |
| ق | [قَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_24.mp3) · kız: kendi kaydı (`elifba-ses-onizleme/uzatma/elif-ile-kaf.mp3`) | [قِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_24.mp3) · kız: uzatıldı | [قُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_24.mp3) · kız: uzatıldı |
| ك | [كَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_14.mp3) · kız: uzatıldı | [كِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_15.mp3) · kız: uzatıldı | [كُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_14.mp3) · kız: uzatıldı |
| ل | [لَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_15.mp3) · kız: uzatıldı | [لِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_16.mp3) · kız: uzatıldı | [لُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_15.mp3) · kız: uzatıldı |
| م | [مَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_16.mp3) · kız: kendi kaydı (`elifba-ses-onizleme/uzatma/elif-ile-mim.mp3`) | [مِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_17.mp3) · kız: uzatıldı | [مُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_16.mp3) · kız: uzatıldı |
| ن | [نَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_17.mp3) · kız: uzatıldı | [نِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_18.mp3) · kız: uzatıldı | [نُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_17.mp3) · kız: uzatıldı |
| و | [وَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_19.mp3) · kız: uzatıldı | [وِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_20.mp3) · kız: uzatıldı | [وُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_19.mp3) · kız: uzatıldı |
| ه | [هَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_18.mp3) · kız: uzatıldı | [هِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_19.mp3) · kız: uzatıldı | [هُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_18.mp3) · kız: uzatıldı |
| ي | [يَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/fethanin-uzatilmasi/btn_20.mp3) · kız: uzatıldı | [يِي](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/kesranin-uzatilmasi/btn_21.mp3) · kız: uzatıldı | [يُو](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/dammenin-uzatilmasi/btn_20.mp3) · kız: uzatıldı |

| Adacık | Örnek kelime (Diyanet) | Kız sesi: birleştirilen heceler |
|---|---|---|
| 1 | [كَمَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/uygulama/btn_1.mp3) | `hece/21-0.mp3` + `med/23-0.mp3` |
| 2 | [جَوَابَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/uygulama/btn_2.mp3) | `hece/04-0.mp3` + `med/25-0.mp3` + `hece/01-0.mp3` |
| 3 | [قِيلَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/uygulama/btn_3.mp3) | `med/20-1.mp3` + `hece/22-0.mp3` |
| 4 | [فِيهِ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/uygulama/btn_1.mp3) | `med/19-1.mp3` + `hece/26-1.mp3` |
| 5 | [تَكُونُ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/uygulama/btn_3.mp3) | `hece/02-0.mp3` + `med/21-2.mp3` + `hece/24-2.mp3` |
| 6 | [يَرِثُونَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/uygulama/btn_4.mp3) | `hece/27-0.mp3` + `hece/09-1.mp3` + `med/03-2.mp3` + `hece/24-0.mp3` |
| 7 | [لَكَانَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/uygulama/btn_5.mp3) | `hece/22-0.mp3` + `med/21-0.mp3` + `hece/24-0.mp3` |

## Kelime ve âyet (Âyet Koyu)

Âyet Koyu’nun bütün kayıtları Diyanet Elifba’nın kendi kayıtlarıdır ve erkek sesiyle, ses ayarı ne olursa olsun çalınır (`okuma/`). Kelimeler derslerin Uygulama bölümlerinden (`okuma/kelime/I-W.mp3`: I. adacığın W. kelimesi), sûreler Tecvid → Uygulama bölümünden alınmıştır (`okuma/sure/SS-AA.mp3`: SS. sûre, AA 00 Besmelesi, sonra âyetleri; her sûrenin kendi Besmele kaydı var). Kelimelerin ve âyetlerin yazılışı da Diyanet’in kendi metnidir (`sources/elifba-sesleri/katalog.json`), bütün işaretleriyle; oyunda Amiri Quran yazı tipiyle gösterilir (`assets/fonts/amiri-quran/`, SIL Open Font License). Dosyalar arşivdekilerle bayt düzeyinde aynıdır (`tools/ayet_sesleri.py` kopyalar ve `islands/elif-ba/okuma.js` listesini yazar).

| Adacık | Kelimeler | Sûreler |
|---|---|---|
| Hilal | [خَلَقَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/uygulama/btn_19.mp3) · [اَحَدَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/uygulama/btn_20.mp3) · [كَسَبَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/uygulama/btn_24.mp3) · [جَعَلَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/uygulama/btn_13.mp3) · [فَتَحَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/uygulama/btn_9.mp3) · [عَبَدَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha/uygulama/btn_18.mp3) | Fâtiha |
| Gül | [لَمْ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/uygulama/btn_1.mp3) · [اِفْكٌ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/uygulama/btn_3.mp3) · [اُخْرِجَتْ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/uygulama/btn_8.mp3) · [مُسْلِمُونَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/uygulama/btn_11.mp3) · [غَضْبٰنَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/uygulama/btn_7.mp3) · [تَسْتَعْجِلُونَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/cezm/uygulama/btn_13.mp3) | Nâs, Felak |
| Zeytin | [مَرَحًا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/uygulama/btn_1.mp3) · [مَطَرًا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/uygulama/btn_4.mp3) · [حَرَسًا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fetha-tenvin/uygulama/btn_6.mp3) · [بِغَضَبٍ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-tenvini/uygulama/btn_11.mp3) · [شَرَابٌ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/uygulama/btn_4.mp3) · [رَسُولٌ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/uygulama/btn_2.mp3) | İhlâs, Tebbet |
| Hurma | [مِمَّا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_1.mp3) · [تَوَّابًا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_4.mp3) · [فَصَلِّ لِرَبِّكَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_10.mp3) · [وَلَا يَحُضُّ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_12.mp3) · [نُسَبِّحُ بِحَمْدِكَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_17.mp3) · [بِاٰيٰتِ رَبِّنَا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/sedde/uygulama/btn_15.mp3) | Nasr, Kâfirûn |
| Lale | [اَحَاطَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/uygulama/btn_6.mp3) · [كَلَامَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/uygulama/btn_4.mp3) · [رَمَضَانَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/uygulama/btn_9.mp3) · [عَلٰى](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/uygulama/btn_27.mp3) · [صَلٰوةَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/uygulama/btn_40.mp3) · [زَكٰوةَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/uygulama/btn_41.mp3) | Kevser, Mâûn |
| Kandil | [ح۪ينَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/uygulama/btn_4.mp3) · [شَه۪يدًا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/uygulama/btn_7.mp3) · [سَب۪يل۪ى](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/uygulama/btn_14.mp3) · [هُودًا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/uygulama/btn_1.mp3) · [يَغُوصُونَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/uygulama/btn_7.mp3) · [سَتَجِدُونَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-uzatilmasi/uygulama/btn_10.mp3) | Kureyş, Fil |
| Kubbe | [ذٰلِكَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/uygulama/btn_6.mp3) · [خَل۪يفَةً](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/uygulama/btn_10.mp3) · [كَافِر۪ينَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/uygulama/btn_15.mp3) · [تَبٰرَكَ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/fethanin-uzatilmasi/uygulama/btn_47.mp3) · [غَفُورٌ](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/dammenin-tenvini/uygulama/btn_5.mp3) · [لَط۪يفًا خَب۪يرًا](https://kuran.diyanet.gov.tr/elifba/data/sound/elifba/kesranin-uzatilmasi/uygulama/btn_27.mp3) | Bakara |

| Sûre | Besmele ve âyetler |
|---|---|
| Fâtiha | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fatiha-suresi/besmele.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fatiha-suresi/fatiha_1.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fatiha-suresi/fatiha_2.mp3) · [4](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fatiha-suresi/fatiha_3.mp3) · [5](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fatiha-suresi/fatiha_4.mp3) · [6](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fatiha-suresi/fatiha_5.mp3) · [7](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fatiha-suresi/fatiha_6.mp3) |
| Nâs | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nas-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nas-suresi/nas_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nas-suresi/nas_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nas-suresi/nas_suresi_3.mp3) · [4](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nas-suresi/nas_suresi_4.mp3) · [5](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nas-suresi/nas_suresi_5.mp3) · [6](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nas-suresi/nas_suresi_6.mp3) |
| Felak | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/felak-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/felak-suresi/felak_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/felak-suresi/felak_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/felak-suresi/felak_suresi_3.mp3) · [4](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/felak-suresi/felak_suresi_4.mp3) · [5](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/felak-suresi/felak_suresi_5.mp3) |
| İhlâs | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/ihlas-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/ihlas-suresi/ihlas_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/ihlas-suresi/ihlas_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/ihlas-suresi/ihlas_suresi_3.mp3) · [4](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/ihlas-suresi/ihlas_suresi_4.mp3) |
| Tebbet | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/tebbet-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/tebbet-suresi/tebbet_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/tebbet-suresi/tebbet_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/tebbet-suresi/tebbet_suresi_3.mp3) · [4](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/tebbet-suresi/tebbet_suresi_4.mp3) · [5](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/tebbet-suresi/tebbet_suresi_5.mp3) |
| Nasr | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nasr-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nasr-suresi/nasr_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nasr-suresi/nasr_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/nasr-suresi/nasr_suresi_3.mp3) |
| Kâfirûn | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kafirun-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kafirun-suresi/kafirun_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kafirun-suresi/kafirun_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kafirun-suresi/kafirun_suresi_3.mp3) · [4](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kafirun-suresi/kafirun_suresi_4.mp3) · [5](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kafirun-suresi/kafirun_suresi_5.mp3) · [6](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kafirun-suresi/kafirun_suresi_6.mp3) |
| Kevser | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kevser-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kevser-suresi/kevser_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kevser-suresi/kevser_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kevser-suresi/kevser_suresi_3.mp3) |
| Mâûn | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/maun-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/maun-suresi/maun_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/maun-suresi/maun_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/maun-suresi/maun_suresi_3.mp3) · [4](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/maun-suresi/maun_suresi_4.mp3) · [5](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/maun-suresi/maun_suresi_5.mp3) · [6](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/maun-suresi/maun_suresi_6.mp3) · [7](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/maun-suresi/maun_suresi_7.mp3) |
| Kureyş | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kureys-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kureys-suresi/kureys_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kureys-suresi/kureys_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kureys-suresi/kureys_suresi_3.mp3) · [4](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/kureys-suresi/kureys_suresi_4.mp3) |
| Fil | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fil-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fil-suresi/fil_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fil-suresi/fil_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fil-suresi/fil_suresi_3.mp3) · [4](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fil-suresi/fil_suresi_4.mp3) · [5](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/fil-suresi/fil_suresi_5.mp3) |
| Bakara | [Besmele](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/bakara-suresi/besmele.mp3) · [1](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/bakara-suresi/bakara_suresi_1.mp3) · [2](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/bakara-suresi/bakara_suresi_2.mp3) · [3](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/bakara-suresi/bakara_suresi_3.mp3) · [4](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/bakara-suresi/bakara_suresi_4.mp3) · [5](https://kuran.diyanet.gov.tr/elifba/data/sound/tecvid/uygulama/bakara-suresi/bakara_suresi_5.mp3) |
