# IHT-18 Kontur hareket denemesi: kanca + giriş (2026-12-10)

**BİTTİ-ENDİŞELİ**: 5,6 sn video çıktı ve hareket dili çalışıyor. Ama render 17,5 dk sürdü; bu hızla tam bölüm üretilemez.

## Ne var
- `hf/index.html`: HyperFrames sayfası, 5,6 sn, 1080x1920, ses yok (0 $). Akış:
  - 0–3 sn kanca: Selin Kuaför. Koltuklar sekerek düşüyor. Başlık damga gibi oturuyor ("SALI" 0,25 sn'de, ekran sarsıntısıyla). Örümcek ağdan iniyor, Selin esniyor, "z z z" süzülüyor, el yazısı alt satır yazılıyor.
  - 3,0–3,3 sn: alttan zikzak kenarlı mavi perde çıkıyor.
  - 3,3–5,3 sn giriş (≤2 sn): zil düşüp sallanıyor, ışınlar dönüyor, ŞİRKET / OKULU damgası basılıyor. "Pazarlama Sınıfı" soldan kayıyor, DERS 1 rozeti dönerek geliyor.
- `hf/kontur.js`: parça kütüphanesi. İçinde `koltuk`, `ayna`, `selin`, `orumcek`, `zil`, `isinlar` var. Her parça ezilme, dönüş, ip boyu gibi parametre alıyor. Kaynak `yon-2/index.html` (f0fc7f4).
- Hareket 12 fps adımla ("ikilerle"). Çizgi kaynaması gürültü görselinin her adımda değişmesiyle sağlanıyor (`gurultu-0..2.jpg`). Gren dokusu tek bir karo PNG (`gren-karo.png`). Sahne saf `kare(t)` işlevi; rAF, Date ve random kullanılmıyor.
- Çıktılar: `kontur-hareket.mp4` (10,4 MB) ve `kare-serit.png` (0 / 0,4 / 1,2 / 2,4 / 3,1 / 3,6 / 4,2 / 5,4 sn).

## Doğrulama
- Render çıkışı 0. ffprobe: 1080x1920, 30 fps, 5,600 sn.
- Şerit göz kontrolü: başlıklar okunuyor, Türkçe harfler (İ, ş, ğ, ı) doğru. Sahneler birbirine karışmıyor; perde ve rozet doğru zamanda görünüyor.
- `hyperframes check` makinede zaman aşımına düşüyor ("Browser session never ran"). Aynı hata 9 Ara'da geçen `2026-12-09-3d-spike` sayfasında da çıktı. Yani sorun bu sayfada değil, makine yükünde. Denetim bu yüzden atlandı.

## Sorun: render süresi
- HF iki uyarı verdi: "BeginFrame did not run" ve yavaş ekran görüntüsü yoluna düştüğü. 168 kare 17 dk 15 sn sürdü, kare başı ~6 sn (yük ortalaması 6–13).
- Ölçümle bulunan pahalı kısımlar:
  - Her karede `feTurbulence` hesaplaması: kare başı 5–10 sn. Görsellerle değiştirildi.
  - Tam ekran `mix-blend-mode`. Kalan sürenin büyük kısmı, ekran görüntüsü yolunun kendisi.
- Önerilen düzeltmeler (ayrı iş):
  1. `--fps 12` ile render alıp `ffmpeg` ile 30 fps'e tekrarlamak. Hareket zaten 12 fps; kare sayısı 2,5 kat düşer.
  2. BeginFrame yolunu açmak (chrome-headless-shell). HF uyarısı bunun daha hızlı olduğunu söylüyor.
  3. Statik katmanları (zemin, tram, tabela) her adımda yeniden çizmemek; yalnız hareket eden parçalar güncellensin.
- Hedef: 40 sn'lik bölüm ≤ 10 dk.

## Zayıf yanlar (göz)
- İlk karede yalnız "Kuaförün koltukları" görünüyor, "SALI" 0,25 sn'de geliyor. Akışta ilk karenin tam başlığı taşıması daha güvenli olabilir.
- Zeminin alt %25'i (sarı) boş. Ders bölümünde altyazı alanı olur.
- "z z z" ve el yazısı alt satır telefonda küçük kalıyor (62 px / 56 px).
