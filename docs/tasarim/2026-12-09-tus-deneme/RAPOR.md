# IHT-18 Tuş v2 + kotu-cevap Tuş'lu deneme (2026-12-09)

**BİTTİ-ENDİŞELİ**: video çıktı, kesişim 0; ama render 20,5 dk sürdü, ölçüt 17 (≤ 3 dk ek) kanıtlanmadı.

## Tuş'ta ne değişti (`../2026-12-09-maskot/yon-b/pafta-v2.png`, `index-v2.html`, `tus.js`)
- Siluet: gövde ISO Enter tuşu oldu (sol üstte taşan omuz + iç basamak); arkadan çıkıp yanda kıvrılan kablo kuyruk ve fiş; omuzda "⏎" tuş yazısı. Siyah siluette basamak + kuyruk tek bakışta okunuyor.
- Ayrışma: gövde `#2F6BEA` kobalt (vurgu `#4DA3FF`'tan koyu, daha morumsu), koyu kontur + dışta açık "çıkartma" halesi (`--maskot-hale`), iki yandan kenar ışığı. Pafta iki kez çekildi, PNG md5 aynı.
- `tus.js` tek modül: model + 4 kalıp (`giris` düş-ezil, `merak` eğ-sor, `saskin`, `sevinc` iki zıplama) + `sahne({tuval, plan}).kare(t)`. IIFE, renkler `--maskot-*`, rAF/Date/random yok. Görünmediği karede tuval gizli, çizim atlanıyor; tuval kutu boyunda (≤ 270x250), tam ekran değil.

## Deneme (`hf/index.html`, `tus-deneme.mp4`, `tus-deneme-14lufs.mp4`, `kare-serit.png`)
- Planda üç an var: kanca 0–2,1 sn (sağ üstte, başlıkla pencere arasında, düş-ezil + merak, sola bakıyor); sonuç 16,55–17,5 sn (KOPYALA damgası 16,03'te tam görünüyor, tepki +0,52 sn, şaşkınlık, sol köşe); kapanış 30,45–31,95 sn (SEMİNER sonrası, sevinç, sol köşe). Ses ve metin aynı, ElevenLabs çağrısı yok (0 $).
- `check` geçti (0 hata, 14 uyarı: yoğun iz + GL "ReadPixels", zararsız). Kesişim testi (Playwright, 30 fps, görünür başlık/pencere/istem/damga/altyazı kutuları): 136 karede 0 kesişim, 0 ekran dışı, güvenli bölge ihlali 0; maskot süresi 4,53 sn (%14,2).
- Render: `agir`, kuyruğa girmedi, `--workers 1`; 959 kare, 20 dk 27 sn (user 19 dk 46 sn). 7,3 MB.
- Gürlük: HF çıktısı −22,0 LUFS, tepe −4,1 dBFS (asıl `final.mp4` −14,4 / −1,2). Ayrı kopyaya `volume=8dB,alimiter` uygulandı: −14,7 LUFS, tepe −1,4 dBFS.
- Şerit 1/8/16/24/31 sn: maskot 1 ve 31 sn karelerinde görünüyor; 16 sn karesinde yok, çünkü tepki 16,55'te başlıyor.

## MASKOT.md ölçütleri
- Sağlandı: 1 (boy 234 px, %35 sınırı kullanılmadı), 2, 3 (imza hareketi var), 4, 5 (köşeler sol y 1250–1500, 240 px), 6, 7, 8, 10, 11, 12, 15, 16 (kod saf, pafta md5 aynı).
- Sağlanmadı: 3'teki "Bölüm N" yazısı (metin değişmesin dendi), 9 efekt sesi (ses değişmesin dendi), 13 gösterme pozu (yapılmadı), 17 maliyet. Video iki kez render edilmedi, mp4 md5 karşılaştırması yok. 14 bu seri için geçerli değil.

## Hatta almak için öneri
- Maliyeti ayrı ölçmek için aynı sayfa maskotsuz bir kez render edilmeli. Köşe tepkileri ölçüt 17'deki gibi önceden çizilmiş poz PNG'leriyle yapılabilir; 3D yalnız kancada kalır.
- Kanca sahnesinde büyük maskota yer yok (pencere 640–1480 tam genişlik). Maskotlu kancada pencere 0,6 sn yerine ~1,2 sn'de girmeli.
- `tus.js` içindeki ctx kopyası (toon, kontur, yumuşatma) `ortak/pafta.js` ile birleştirilmeli; `three.cjs` ve `yuz.js` `assets/vendor`'a taşınmalı (şimdi `hf/maskot`, `hf/vendor` göreli sembolik bağ, HF bunları izledi).
- Ses seviyesi ayarı (−14 LUFS) render sonrası hat adımında yapılmalı; HF çıktısı tek başına düşük kalıyor.

Ruling: hale ters kabukla yapıldı; Enter basamağının iç köşesinde hafif beyaz iz var. Yanlışsa düzeltmesi bir saat sürer (kontur için ayrı geometri gerekir).
Ruling: tepkiler de canlı 3D çizildi, PNG kullanılmadı. Yanlışsa ölçüt 17'ye göre yeniden yapılır.
