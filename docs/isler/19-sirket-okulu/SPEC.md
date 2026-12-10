# 19-sirket-okulu: Şirket Okulu serisini gece hattında üretip yayınlamak

Kazanım: Haftalık konu toplantısında seçilen dersler gece kendiliğinden Kontur çizgi filmine dönüşür. Sabah izlersin, "tamam" dersin, Zernio'ya zamanlanır.
Benzetme: bir okulun ders programı. Pazar günü haftanın müfredatı yazılır, her gece ertesi günün iki dersi hazırlanır, sabah müdür (sen) dersi denetler.

## Kararlar (10 Ara, kullanıcı)
| Konu | Karar |
|---|---|
| Sıklık | Günde 3 içerik: 2 Şirket Okulu + 1 farklı içerik (mevcut AI araç Reels'i ya da başka biçim) |
| Süre | 30–40 sn: kanca 3 + giriş ≤ 2 + ders ~28 + CTA ≤ 5 |
| Ses | Ayrı anlatıcı sesi (patron klonu değil), seriye özel tek ses; ElevenLabs |
| Konu | Haftalık birlikte seçilir; kuyruk, yayın gününden önceki gece |
| Stil | Yön 2 Kontur, 12 fps kısıtlı animasyon, AI görseli yok (`docs/tasarim/2026-12-10-kontur-hareket/`) |
| Kalıp | Kanca → giriş (zil + "ŞİRKET OKULU · <Sınıf> · Ders N") → ders (vaka → ilke → kendi işine çevir) → CTA |

## Akış
```
Haftalık konu seçimi (birlikte) ─► fiş (senaryo, YAML) ─► [fis_onay] ─► GECE: ses (anlatıcı) + sahne (ajan, kontur.js) + render (agir)
                                                                    ─► denetim (kare şeridi, süre, gürlük) ─► SABAH: izle ─► [paylasim_onay] ─► Zernio
```

## Fiş (her ders bir dosya: `docs/isler/19-sirket-okulu/fisler/<id>.md`)
Frontmatter: `id, sinif (satis|pazarlama|finans|yonetim|ai-atolyesi), ders_no, yayin (tarih saat), fis_onay, paylasim_onay`.
Gövde (seslendirilecek metin + sahne notu, satır satır):
1. **Kanca** (≤ 3 sn, ~10 kelime): vakanın merak açığı. Seri adı geçmez. İlk karede ekran yazısı tam görünür.
2. **Giriş** (≤ 2 sn, sabit): "Şirket Okulu, <sınıf> sınıfı." Zil sesi efekti.
3. **Ders** (~28 sn, ~70 kelime): vaka (kim, ne oldu) → tek ilke (tek cümle, ekranda büyük) → "senin dükkânında şöyle" (somut 1 adım).
4. **CTA** (≤ 5 sn): "Bu dersin Claude istemi için yorumlara SEMİNER" ya da "Yarın: <sınıf>".
Sahne notu: her cümle için hangi parça (kütüphanede var mı, yeni çizim mi).

## Gece işi (yayın gününden önceki gece)
1. Fiş onaylı mı → değilse para harcamadan dur.
2. Ses: anlatıcı sesiyle (ElevenLabs), kelime zamanları (mevcut hizalama tek kopya, `src/` ses adımı).
3. Sahne: ajan (`claude -p`) fişten `hf/index.html` yazar. `kontur.js` parçaları kullanılır, eksik parça kütüphaneye eklenir. Sahne zamanları ses kelime zamanlarına bağlanır.
4. Render: `agir` ile, 12 fps + 30 fps'e çoğaltma. Hedef 40 sn video ≤ 15 dk; iki ders bir gecede ≤ 45 dk.
5. Denetim: kare şeridi, süre ≤ 40 sn, gürlük −14 LUFS / tepe ≤ −1 dBTP, ilk karede kanca yazısı var. Teslim klasörü `teslim/<gün>-sirket-okulu/`.

## Para
Anlatıcı sesi: 40 sn ≈ 600 karakter ≈ 0,15–0,2 $/video → günde 2 video ≈ 0,4 $, haftada ≈ 2,8 $. Tavan önerisi: gece başı 0,6 $. Ses seçimi ve ilk ses koşusu öncesi onay alınır.
Render ve sahne: 0 $ (sunucu + Claude aboneliği).

## Kabul ölçütleri
- [ ] Bir onaylı fişten tek komutla 30–40 sn, 1080x1920, sesli Kontur videosu çıkıyor.
- [ ] Gece betiği iki dersi sırayla üretiyor, onaysız fişte para harcamadan duruyor.
- [ ] 40 sn render ≤ 15 dk (bugün 5,6 sn = 17,5 dk).
- [ ] Giriş her derste aynı, yalnız sınıf adı ve ders no değişiyor.
- [ ] Kare kontrolünde sahne dışına taşma ya da üst üste binen yazı yok.
- [ ] Testler gerçek ücretli servise istek atmıyor; `npm run typecheck && npm test` yeşil.

## Açık (kararını bekleyen)
- Anlatıcı sesi: ElevenLabs kütüphanesinden 3 aday dinletilecek (erkek/kadın, sıcak/otoriter).
- Haftalık konu toplantısının günü ve saati. Öneri: Pazar 17:00, 14 ders, 15 dk.
- Yayın saatleri: mevcut 12/15/18 slotlarından hangi ikisi Şirket Okulu.
- Hafta sonu da yayın var mı? Günde 3 içerik 7 gün mü, 5 gün mü?
