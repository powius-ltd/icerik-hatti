# IHT-18 Şirket Okulu: 3 görsel stil yönü (2026-12-10)

Kartlar (1080x1920): `yon-N/kanca.png` (Selin'in boş salonu + kanca) ve `yon-N/giris.png` (ŞİRKET OKULU · Pazarlama Sınıfı · Ders 1); yan yana `karsilastir.png`.
Üretim: her şey elle SVG/CSS (yön 1-2) ya da Three.js r170 (yön 3, `2026-12-09-3d-spike/vendor`). AI görseli yok. Renk yalnız her sayfanın `:root` belirteçlerinde (`--kagit-*`, `--riso-*`, `--maket-*`); sahne bunlardan okur. Font: Google Fonts OFL, yerel `ortak/font/` (Türkçe İ/ş/ğ denetlendi; Titan One'da İ yoktu, Baloo 2 ile değişti). Yeniden çek: `node ortak/cek.mjs` (Playwright, headless).

## Örnek alma (7 web çağrısı, Wikipedia; 3'ü yanlış uç nokta 404)
| Kaynak stil | Ödünç alınan yapı | Neden slop durmuyor |
|---|---|---|
| Kesik kâğıt (Reiniger, Gilliam/Monty Python, South Park pilotu kâğıtla yapılıp sonra bilgisayara taşındı) | ayrı kesilmiş düz parçalar, eklemden kopçalı kukla, katman gölgesi, malzeme dokusu | malzeme izi (yırtık kenar, lif, bant) kusur gibi görünür; AI düz/temiz yüzey üretir |
| Kısıtlı animasyon (Hanna-Barbera, Peanuts: düz karakter, tekrar kullanılan kareler, döngüler) | az kare, parça tekrarı, "ikilerle" (12 fps) adım hareket | hareket kesik ve kasıtlı; AI videonun akışkan "eriyen" hareketinin tersi |
| Rubber hose / kalın kontur | eklemsiz kıvrık kol-bacak, kalın siyah hat, abartılı poz | tutarlı tek kalınlıkta çizgi + elle titreme insan elini çağrıştırır |
| Riso baskı (sanat çevresinde kült; az mürekkep, kayık baskı) | 3 mürekkep + kontur, mürekkep kayması, tram noktası, gren | kayıt hatası ve sınırlı palet bilinçli kısıt; AI gradyan/parlaklığa kaçar |
| Kurzgesagt (düz, minimal, yer yer 3D) + izometrik/low-poly | sınırlı palet, düz gölge, ortografik izometri, az poligon | geometri sade ve okunur; "her şey parlak ve detaylı" AI görünümünden uzak |
Yüzey alınmadı: hiçbir eserin karakteri, rengi ya da kompozisyonu kopyalanmadı. Beyaz tahta/tebeşir değerlendirildi, elendi (koyu zemin telefonda zor okunur, "okul" fazla düz söylenir).

## 3 yön
| | 1 Makas (kâğıt kolaj) | 2 Kontur (kalın çizgi + riso) | 3 Maket (ahşap oyuncak diorama) |
|---|---|---|---|
| Şekil dili | düz yırtık kâğıt parçalar, hafif eğik (±3°), bant ve kopça; kelime öbekleri ayrı şeritler | 9 px titrek siyah hat, yuvarlak köşe, lastik kol; dolgu hattan 8x6 px kayık | düz gölgeli low-poly kutu/silindir, izometrik ortografik kamera; yüzsüz peg-doll Selin; ABC harf blokları |
| Palet | kraft zemin + krem, domates, lacivert, hardal (+gümüş, ten) | kâğıt + pembe, mavi, sarı mürekkep + kontur | kum zemin + adaçayı, ahşap, mercan, hardal, lacivert |
| Doku | yırtık kenar (turbulence), kâğıt lifi, gölge | tram noktası, gren, mürekkep kayması | mat boya, yumuşak gölge, harf bloklarında çerçeve |
| Hareket dili | 12 fps adım; parça döner/kayar, 2 karede bir ±1° titreme (stop-motion); yazı şerit şerit "yapıştırılır" | 12 fps; hat titremesi seed'i 2 karede bir değişir ("line boil"); squash-stretch zıplama; zil ışınları döner | 30 fps yumuşak; bloklar düşüp sekerek "SALI" yazar, kamera hafif döner; zil sallanır; saat ibresi döner |
| Kimlik anı (giriş) | defter yaprağı, kâğıt zil, el yazısı "Ders 1" çemberli | ışınlı zil, pembe hap etiket, siyah "DERS 1" rozeti | düşen 3D zil + "DERS 1" blokları (numara bloğu her derste değişir) |
| Yeni bölüm yükü | orta: yeni mekân/nesne = 5-10 parça SVG; kukla eklem kurulumu bir kez | orta-yüksek: her yeni sahne çizim ister; kontur + kayma otomatik (`ciz()` parça → 3 katman) | düşük-orta: ilkel şekillerle mekân kurulur, kütüphane büyüdükçe hızlanır; metin canvas dokuyla otomatik |
| Parça kütüphanesi | koltuk, ayna, bant, kukla gövdesi, şerit yazı (`<use>`) | `koltuk()`, `ayna()`, `selin()`, `orumcek()` işlevleri; tram/gren filtreleri | `kutu/silindir/blok/yaziDokusu`, salon kabuğu, peg-doll, zil |
| Render | hafif (SVG filtreleri; kare başı kısa) | hafif-orta (displacement filtresi her karede) | ağır: SwiftShader ~1 sn/kare (spike), 30 sn video ~12-20 dk, `agir` gerekir |
| Slop riski | düşük: malzeme kusuru el yapımı okunur; risk "Canva kolajı" görünümü, parçalar fazla temiz kalırsa | düşük-orta: titreme + kayma el izini taşır; risk dolgu/çizgi fazla mükemmel kalırsa vektör-stok görünür | orta: temiz low-poly "stok 3D ikon"a kayabilir; el izi yalnız düzensizlik (tohumlu ±açı) ve oyuncak dilinde |
| Kitleye uyum | sıcak, esnaf dükkânı/tabela dili; ciddi ama samimi | en yüksek dikkat çekiciliği; mizah (örümcek) taşır, fazla çocuksu durabilir | en "premium"/derli toplu; KOBİ için güven; duygusu en zayıf |

## Öneri
**Yön 1 Makas.** Nedeni: "el yapımı" hissi en kuvvetli ve en savunulabilir olan bu (yırtık kenar, bant, kopça AI'ın üretmediği izler); esnaf kitlesinin tabela/afiş diline yakın; stop-motion 12 fps hareketi ucuz (parça döndür/kaydır) ve HF'de hafif render; kanca yazısı şerit şerit yapıştırılırken ilk 2 sn'de doğal hareket verir.
Yedek: Yön 2 Kontur (mizah ağırlıklı bölümler için; daha fazla elle çizim). Yön 3 yalnız ident/kapanış için karma kullanım (3D "DERS N" blokları) olarak düşünülebilir; tam bölümde render süresi ve stok-3D riski yüksek.
Tuş maskotu kullanılmadı; yön 1'de kâğıt kukla, yön 2'de konturlu çizimle yan karakter olarak eklenebilir (ayrı iş).

## Açık noktalar
- Kartlar durağan; hareket dili yazılı. Seçilen yön için 5 sn HF hareket denemesi ayrı iş olmalı (12 fps titreme determinizmi dahil).
- PNG'ler gren/lif dokusu yüzünden büyük (yön 1-2 ~3 MB/kare, toplam ~15 MB); repoda PNG sıkıştırıcı yok.
