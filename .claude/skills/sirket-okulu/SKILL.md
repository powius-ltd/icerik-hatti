---
name: sirket-okulu
description: "@aiscale_app \"Şirket Okulu\" serisinin tek bölümünü el yapımı çizgi film (Kontur: kalın titrek çizgi + riso baskı, 12 fps) olarak üretir: KOBİ/esnaf vakası seçimi → senaryo (kanca → ≤2 sn ident → ders → CTA) → Kontur parçalarıyla HyperFrames sahnesi → agir ile render → kare kontrolü → teslim. \"Şirket Okulu bölümü yapalım\", \"pazarlama sınıfı ders 2\", \"kuaför vakasını çizgi film yap\", \"finans sınıfına yeni ders\", \"Kontur sahnesi yaz\", \"zil/ident sahnesi\" dendiğinde. Kullanma: araç Reels, testimonial kanca, sosyal kanıt mix ve Zernio zamanlama (`reels-uret`); 3D karakterli Seedance reklamı (`animasyon-reklam`); kendi ürün reklamı (`reklam-video`); AI görsel üretimi (bu seride yasak; `agy-gorsel` başka işler için)."
---

# Şirket Okulu bölümü (Kontur çizgi film)

Benzetme: okul tiyatrosunun haftalık temsili. Ders konusu (vaka), oyun metni (senaryo), kuklalar ve dekor (Kontur parçaları), kuklacının el titremesi (12 fps), zil (ident), fotoğrafçı (render + kare şeridi). Perdeyi açmak (paylaşım) bu skill'in değil, `reels-uret`in kapısı.

```
A konu+vaka ──► B senaryo+fiş ──► [fiş onayı] ──► (G ses, ÜCRETLİ, onay) ──► D/E sahne yazımı
   ──► H render (agir) ──► I kare şeridi + ölçüm ──► teslim ──► reels-uret paylaşım kapısı
```
Bölüm klasörü: `docs/isler/18-kreatif-kurgu/okul/<id>/` (`fis.md`, `hf/`, `cikti/`); `<id>` = `<sinif>-<NN>-<kisa-ad>` (ör. `pazarlama-01-kuafor-sali`). Kurulum: `bash .claude/skills/sirket-okulu/araclar/bolum-kur.sh <id> <sinif>`.

## Bölümler (kural tek evde; burada yalnız numara)
| Dosya | Ne zaman açılır | Kurallar |
|---|---|---|
| `bolumler/a-konu-vaka.md` | konu seçerken | A1–A6 |
| `bolumler/b-senaryo.md` | fiş yazarken, süre bütçesi | B1–B11 |
| `bolumler/c-kimlik.md` | ident ve CTA sahnesi | C1–C4 |
| `bolumler/d-gorsel.md` | parça/sahne çizerken, düzen | D1–D10 |
| `bolumler/e-hareket.md` | hareket ve zamanlama | E1–E6 |
| `bolumler/f-yazi.md` | ekran yazısı, altyazı, güvenli alan | F1–F5 |
| `bolumler/g-ses.md` | ses, zil, gürlük, para | G1–G5 |
| `bolumler/h-render.md` | sayfa iskeleti ve render | H1–H5 |
| `bolumler/i-kontrol-teslim.md` | render sonrası, paylaşım devri | I1–I5 |

## Kapılar (atlanmaz)
1. **Konu kullanıcının** (A6): 2–3 vaka seçeneği tablo, her birine kanca cümlesi + "kendi işine çevir" cümlesi; önerin işaretli.
2. **Fiş onayı**: `fis.md` (`referans/fis-sablonu.md`) `fis_onay: evet` olmadan sahne yazılmaz, ses üretilmez.
3. **Para** (G1): ElevenLabs öncesi karakter sayısı + tutar; sessiz deneme render'ı ücretsiz.
4. **AI görseli yok** (D1); renk yalnız `--riso-*` (D3).
5. **Render yalnız `agir`** (H3); kare şeridine bakmadan (I1) teslim yok.
6. **Paylaşım** `reels-uret` kapısıyla (I3): kullanıcı izlemeden `paylasim_onay` açılmaz.

## Kim ne yapar
- Ana oturum: konu tablosu, fiş, kapılar, kare şeridine bakış, teslim.
- Alt ajan (Sonnet): sahne yazımı (`brif/sahne-yazimi.md`); soru sormaz, `[KARAR: …]` bırakır.
- Yazan değerlendirmez: kare şeridine sahneyi yazan ajan değil ana oturum bakar.

## Almıyoruz
AI ara kare/rotoskop/AI görsel; her karede `feTurbulence`; karaoke altyazı; trend müzik; −23/−27 LUFS; lisanssız line-boil repolarından kod; "150 kelime/dk Türkçe" sabiti. Gerekçe: `/home/dev/beyin/kaynaklar/sirket-okulu/04-SIRKET-OKULU-NE-ALIYORUZ.md`.

## Açık sorular
- `[B]` kalanlar (kitaplar/PDF okunamadı): A2, B4, C2, D5 (ilk iki figürlü bölümde), E1, E5, F1 üst/yan, F2 Türkçe, F3, F5, G2 (Reels için), G4, G5. B3 ilk denemede geçti. Kapı değil, ilk işlerde denenir.
- Zil ses dosyası ve ses karıştırma adımı yok (C2, G4): lisanslı zil + karıştırma betiği ilk sesli bölümün işi.
- İdent anlatısı (~2,4 sn) ident penceresini (2,3 sn) aşabilir: cümle mi kısalsın, `Ident.SURE` mi uzasın, kullanıcı kararı (C1).
- GSAP CDN'den yükleniyor (iskelet); çevrimdışı render için yerel kopya ayrı iş.
- Eval vakaları koşulmadı (maliyet onayı yok); karne Δ'yı okumayla tahmin etti.
- Render hızı (H4) ana oturumun işi; ölçülen ~5,4 sn/kare hedefin 4 katı. Sonuç gelince `h-render.md` güncellenir.
- Ortak varlıklar (`kontur.js`, gürültü görselleri, font) şimdilik `docs/tasarim/2026-12-10-kontur-hareket/hf/` altında; kalıcı yere taşınınca `araclar/bolum-kur.sh` tek yerden güncellenir.
- Ses hattı: Kontur sayfasına klon ses bağlayan hat adımı yok (`uret` şablon sayfası üretir); o gelene dek G bölümündeki el yolu.
- TR'de vaka içinde marka adı (A5) hukuk teyidi yok.

## Defter
Bölüm sonucu ve kararlar repo `GUNLUK.md`'ye (iş başına tek satır + hash; karar `- YYYY-AA-GG | karar | neden | kaynak`). Ölçüm (I4) aynı yere.

## Dersler
1. 10 Ara ilk kör deneme (finans-01-nakit, 10 sn kesit): ident ve altyazı bandı F1'i çiğniyordu → ortak `ident.js` yığını yukarı (rozet hapın altında), bant alt kenarı y 1248'e sabit; düzen bölgeleri D10 eklendi; `KareY.vurgu` (B3); render kare başı ~5,4 sn → 40 sn ≈ 43 dk, H4 hedefi tutmuyor (tam bölüm gece kuyruğunda). Ham: `/home/dev/beyin/kaynaklar/sirket-okulu/05-deneme-icerik-hatti/DERSLER.md`.

## Kaynaklar
Müfredat ve araştırma: `/home/dev/beyin/kaynaklar/sirket-okulu/01–04`. Proje: `docs/isler/18-kreatif-kurgu/KONSEPT.md`, `docs/tasarim/2026-12-10-sirket-okulu-stil/STIL.md`, `docs/tasarim/2026-12-10-kontur-hareket/RAPOR.md`, `docs/tasarim/2026-12-09-3d-spike/RAPOR.md`, `docs/tasarim/2026-12-09-tus-deneme/RAPOR.md`.
