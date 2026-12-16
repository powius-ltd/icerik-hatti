# BİTTİ-ENDİŞELİ · GPU süre/kalite araştırması · 2026-12-16 · dal: teknik
## Sana düşen
- Ana cevap: "README 24 GB" ile "4090'da decode OOM" çelişkisi sahte; ikisi de TI2V-5B içindi, Animate-14B için resmi VRAM değeri yok. Yeni nesil Wan-Animate-2 (7 Ağu 2026) ve SCAIL-2 çıkmış; ikisi de Genjutsu rakibi adayı. Süre/kare sayıları benim bulabildiğim kaynaklarda YOK: kart başına 30 sn süresi tahmindir, güven düşük-çok düşük.
- Güven: düşük (en zayıf halka: Animate için doğrudan zaman ölçümü yok; Genjutsu karşılaştırması yok).
- Sana düşen: karar vermeden 1 saatlik kiralık 4090 + 5090 üzerinde kendi 10 sn'lik klibinle ölçüm (ücretli, onayın gerekir). Ölçümsüz kart seçme.
## Cevap ve karar
Kararını bekleyen: kiralık GPU deneme bütçesi onayı (paralel ajan fiyatı çıkarıyor).
Beklemeden yapılabilecek: kâğıt üstü eleme. 5060 Ti 16GB yalnız GGUF Q4-Q8 ve düşük çözünürlük (tek kaynak); 24-32 GB (4090/5090) ana aday; 48-80 GB gereksiz görünüyor (Animate-14B BF16 için 80 GB sınıfı bir kaynakta, tek kaynak). [KARAR: tavsiye 5090 32GB ya da 4090 24GB ile deneme, kanıt sonrası.]
## Bulgular
### S1 Wan2.2-Animate-14B ve Wan-Animate-2
| Bulgu | Kanıt (erişim 2026-12-16) | Güven |
|---|---|---|
| README'deki "en az 24 GB (4090)" cümlesi TI2V-5B komutu altında; Animate bölümünde VRAM değeri yok. Replace komutu: `--task animate-14B --replace_flag --use_relighting_lora`, ön işleme `--resolution_area 1280 720` | [1] özet | orta |
| 4090 son decode OOM'u: TI2V-5B, 1280x704, 121 kare, 50 adım, 9 dk 18 sn; "Tried to allocate 2.60 GiB, 2.19 GiB free". Çözüm `PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True` ile 667 sn'de bitti. Animate değil | [2] özet | orta (tek kaynak) |
| Aynı 4090'da 14B T2V-A14B Q4_K_M GGUF, 832x480, 81 kare, 20 adım: 8 dk 36 sn, tepe VRAM 14 907 MiB, OOM yok (Animate değil, dolaylı yakın) | [2] özet | düşük (tek kaynak, dolaylı) |
| 5060 Ti 16GB: "5 sn video, 1024x574, ~7 dk" (Sage Attention 2.2), Q8 GGUF sorunsuz, 64 GB RAM'e çıkarılmış; model tam belli değil (Wan2.2 tartışması, Animate GGUF Q4 testine yönlendirme) | [3] özet | düşük (tek kaynak, tek kullanıcı) |
| Wan2.2 Animate ComfyUI akışı: uzatma blokları 77 kare ≈ 4,8125 sn (16 fps), uzun video için blok kopyalanıp `batch_images` ve `video_frame_offset` bağlanır; yani parça parça | [4] özet | yüksek (resmi dok. + [5]) |
| Topluluk gist: 77+76 pencere zinciri, yalnız 305 karede (4 pencere) doğrulanmış, sınır karelerinde dikiş kontrolü öneriliyor | [5] arama özeti | düşük |
| Wan-Animate-2 (HF 7 Ağu 2026, NVIDIA Open Model License; ticari kullanıma hazır diyor): sürücü videoyu doğrudan alır, iskelet yok. Kullanıcı çalışması: Animate'e karşı %78,5 tercih; Dreamina'ya karşı %32,3/%46,5 eşit/%21,2; Kling-MotionControl'e karşı %25,9/%48,0 eşit/%26,1 (yazar kendi çalışması, katılımcı sayısı yok) | [6] [7] özet | düşük (çıkarlı kaynak) |
| Wan-Animate-2: 24 fps 400x720, ama 4 GPU'lu hatta (Lite sürümü); tek kart hızı belirtilmemiş. ComfyUI: WanAnimate2Cache "süreyi yarıya indirir, sistem RAM'i karşılığı", pencere bazlı uzun üretim ve devam desteği var; VRAM/RAM rakamı yok | [6] [8] özet | orta |
| Wan-Animate-2'de uzun video değerlendirmesi ve dudak değerlendirmesi yok (makale) | [6] | orta |
### S2 Dudak eşleme (yarım)
| Bulgu | Kanıt | Güven |
|---|---|---|
| LatentSync 1.6 (11 Haz 2025): çıkarım için en az 18 GB, 512x512 eğitim; 1.5: 8 GB. En yeni sürüm 1.6 (README'de daha yenisi yok) | [9] özet | yüksek (resmi) |
| 1.5 "Çince videolarda iyileşme" diyor; Türkçe/İngilizce dışı başarı ölçümü BULUNAMADI (3 ifade denendi: LatentSync non-English, MuseTalk multilingual, lip sync Turkish) | [9], arama | düşük |
| Süre: üçüncü taraf makale A100, 50 adım: ~30 sn / 3 sn 25 fps klip (≈10x gerçek zaman). 30 sn klip için çıkarım ≈ 5 dk A100 (benim ekstrapolasyonum, düşük) | arama özeti [10] | düşük (tek kaynak) |
| MuseTalk: V100'de 256x256 30 fps gerçek zamanlı, ~8 GB (satıcı blogu); LSE-C'de LatentSync daha iyi (7,90 HDTF) ama iki makale de rakip ekiplerden | arama özeti [10] [11] | düşük (çıkarlı) |
| Not: Wan-Animate ses girişi almıyor; dudak sesten değil sürücü videodan geliyor. Genjutsu 10-12 sn sonrası kopması benzer sorun olabilir; çözüm tasarımı: Animate sonrası LatentSync'i sesle 8-10 sn parçalara uygula (çıkarım, düşük) | | düşük |
### S3 Rakipler
| Model | Bulgu | Kanıt | Güven |
|---|---|---|---|
| SCAIL-2 (Wan2.1-14B tabanlı, karakter değiştirme + animasyon) | ComfyUI yerel düğümler, 896x512 örnek (16'nın katı), segment 81 kare, bindirme 5, segment sayısı `ceil(kare/76)`, "her segmenti elle çalıştır" (otomatik kuyruk yok). GGUF: Q2 6 GB, Q4_K_M ~10 GB (önerilen), Q8 17 GB; renkli maske zorunlu; süre/GPU verisi yok | [12] [13] özet | orta (resmi) / VRAM-süre yok |
| VACE | Genel amaçlı düzenleme; Animate makalesi VACE'i geçtiğini söylüyor (kendi iddiası); bağımsız 2026 yan yana test bulunamadı | arama özeti [14] | düşük |
| UniAnimate, MimicMotion, HunyuanVideo tabanlı | BULUNAMADI (bütçe doldu, aranmadı). Yarım | | |
### S4 (revize) Blender + Three.js
| Bulgu | Kanıt | Güven |
|---|---|---|
| Open Data medyanı (Blender 5.2.0, OptiX, 21 Kas 2026): 5090 = 16 110,9; 4090 = 11 553,1 (≈1,39x); 5080 = 9 155,3. Skorlar yalnız aynı sürümde karşılaştırılır | [15] özet | orta (tek kaynak, alıntı site) |
| 5060 Ti, L40S, H100 Open Data skorları BULUNAMADI (opendata.blender.org 403 verdi, ikincil kaynakta yok) | arama | boşluk |
| iRender kendi koşusu: 4K, 512 örnek, 1 kart: 5090 87 sn/kare, 4090 108 sn/kare (sahne belli değil) | [15] | düşük |
| 1080x1920 tahmini: 4K'nın ~1/4 pikseli, aynı sahne/örnekle ≈ 22 sn (5090) ve ≈ 27 sn (4090) kare başına; sahneye göre çok değişir. 30 sn 24 fps = 720 kare ≈ 4,4-5,4 saat tek kart (çıkarım) | türetme | çok düşük |
| Eevee: bellek bilgisi, kaynak yok (GPU ister, saniyeler/kare). Kullanma | bellek | çok düşük |
| Headless Chrome varsayılan GPU kapalı; chrome://gpu "Software only" gösterir. Chrome'un T4 Colab rehberi `--headless=new --use-angle=vulkan` kullanıyor | [16] [17] | orta |
| Docker+NVIDIA'da WebGL2 context hatası, siyah tuval raporları var (`--use-gl=angle --use-angle=vulkan --ignore-gpu-blocklist` bile yetmemiş); kare kare video dışa aktarma için hazır reçete bulunamadı | [18] [19] [20] arama özeti | düşük |
| Kısa kurulum önerisi (bellek+çıkarım): CUDA değil Vulkan sürücülü NVIDIA imajı, `NVIDIA_DRIVER_CAPABILITIES=all`, Chrome'u `--headless=new --use-angle=vulkan --enable-unsafe-webgpu` ile aç, önce chrome://gpu denetle. H100 gibi grafik amaçsız kartlar Vulkan'da sorunlu olabilir, doğrulanmadı | bellek | çok düşük |
## 9:16 720p 30 sn tahmini (HEPSİ düşük/çok düşük, ölçüm şart)
Varsayım: 30 sn x 16 fps = 480 kare ≈ 6,4 pencere (77 + 76'şar), yani 7 Wan pencere; bu sayı [4]'ten türedi.
| Kart | Wan-Animate-14B tahmini | Neden |
|---|---|---|
| 5060 Ti 16GB | ≈ 45+ dk (574p'de) ve 720p'de daha fazlası; yalnız GGUF | [3] "5 sn=7 dk" x 6; piksel farkı eklenmedi |
| 4090 24GB | ölçüm yok. Tahmin 20-30 dk (düşük) | [2] 14B Q4 480p 81 kare 8,6 dk; 720p ~2x piksel, 6 pencere; katman/cache ayarına çok bağlı |
| 5090 32GB | 4090'dan ~1,4-1,7x hızlı (satıcı tahmini, doğrulanmamış) | arama özeti |
| L40S 48GB / H100 80GB | rakam bulunamadı; bellek sorunu yok, hız 4090-5090 civarı ya da üstü diye varsaydım (çok düşük) | |
Dudak eşleme ek: LatentSync 1.6 18 GB; 30 sn için A100'de ≈ 5 dk, 4090'da benzer ya da yavaş (çıkarım).
## Genjutsu / Higgsfield karşılaştırması
Bulunamadı: Genjutsu için bağımsız kalite ölçümü yok. Dolaylı: Wan-Animate-2 yazar çalışmasında Dreamina ve Kling-MotionControl ile çoğunlukla "eşit", Higgsfield ile test yok. Kalite sonucu "olur mu" sorusu ölçümsüz cevaplanamaz.
## Çelişkiler ve karşı hipotez
- 24 GB çelişkisi: README cümlesi 5B komutunda, OOM testi 5B; kök kaynak aynı model ailesi, Animate-14B için kanıt yok. 4090'da 14B FP8/GGUF ile sığma ihtimali yüksek ama doğrudan kanıt yok.
- Karşı hipotez: Wan-Animate-2 yeni olduğundan eski Animate topluluk verisi eskimiş olabilir; Animate-2 için süre/VRAM kanıtı henüz yok.
## Ne değişti
İlk kapsam. Not: kullanıcının beklediği "Wan 2.5/2.6/2.7" yerine Animate hattında Wan-Animate-2 (Ağu 2026) çıktı. Wan2.7 kaynaklarının hiçbirini Animate için okumadım.
## Sınırlar (yarım yapraklar)
- Hiçbir kart için Animate-14B/Animate-2 doğrudan süre ölçümü yok; kaynak olarak reddit okunamadı (arama motoru Reddit döndürmedi). Yüz kayması/el/renk sorunları için topluluk şikâyeti bulunamadı (3 ifade denendi); yalnız makale iddiaları var.
- MuseTalk, UniAnimate, MimicMotion, Hunyuan ve Türkçe dudak: aranmadı/bulunamadı. Open Data 5060 Ti/L40S/H100 yok. apatero.com sayfası kaldırılmış (kanıt değil).
- WebFetch özetledi; "okundu" iddia etmiyorum (I1). opendata.blender.org 403, news.creeta.com sertifika hatası (kullanılmadı).
- 3DGS iptal oldu (koordinatör), çağrı harcanmadı.
## Arama kaydı
~25 çağrı: 9 arama + 16 sayfa. Arama dili İngilizce; reddit/forum yerine genel sonuç döndü.
## Kaynaklar (erişim 2026-12-16)
[1] https://github.com/Wan-Video/Wan2.2 (resmi, özet)
[2] https://computingforgeeks.com/run-wan-video-generation-locally/ (blog, 2026-12-15 güncel, özet)
[3] https://huggingface.co/Wan-AI/Wan2.2-Animate-14B/discussions/4 (forum, özet)
[4] https://docs.comfy.org/tutorials/video/wan/wan2-2-animate.md (resmi, özet)
[5] https://gist.github.com/yangdafish/36bbe0d3277cd66875eee1b2215ee95b (topluluk, arama özeti)
[6] https://www.alphaxiv.org/abs/2608.06009 (makale özeti, yazar kaynağı, özet)
[7] https://build.nvidia.com/wan-ai/wan2.2-animate-2-14b.md (resmi katalog, özet)
[8] https://blog.comfy.org/p/wan-animate-2-is-now-available-in (resmi, 2026-08-08, özet)
[9] https://github.com/bytedance/LatentSync (resmi, özet)
[10] https://arxiv.org/pdf/2412.09262 (LatentSync makalesi, arama özeti)
[11] https://arxiv.org/pdf/2410.10122 (MuseTalk makalesi, arama özeti)
[12] https://docs.comfy.org/tutorials/video/zai/scail2.md (resmi, özet)
[13] https://huggingface.co/realrebelai/SCAIL-2_GGUF (topluluk, özet)
[14] https://arxiv.org/html/2509.14055v1 (Wan-Animate makalesi, arama özeti)
[15] https://irendering.net/how-does-the-rtx-5090-perform-in-blender/ (satıcı blogu, özet)
[16] https://developer.chrome.com/blog/supercharge-web-ai-testing (resmi, arama özeti)
[17] https://developer.chrome.com/docs/web-platform/webgpu/colab-headless.md.txt (resmi, arama özeti)
[18] https://discourse.threejs.org/t/failed-to-create-a-webgl2-context-bindtocurrentthread/58490 (forum, arama özeti)
[19] https://forums.docker.com/t/hardware-acceleration-for-headless-chrome-with-nvidia-gpu/132557 (forum, arama özeti)
[20] https://discourse.threejs.org/t/running-threejs-on-headless-chromium-using-gpu/18080 (forum, arama özeti)
## URL denetim çıktısı
URL denetimi: sure-kalite.md | tarih: 2026-12-16 | araç: curl -sIL --max-time 10 (gerekirse GET)
| # | URL | HEAD | GET | sonuç |
|---|---|---|---|---|
| 1 | https://arxiv.org/html/2509.14055v1 | 200 | - | tamam |
| 2 | https://arxiv.org/pdf/2410.10122 | 200 | - | tamam |
| 3 | https://arxiv.org/pdf/2412.09262 | 200 | - | tamam |
| 4 | https://blog.comfy.org/p/wan-animate-2-is-now-available-in | 200 | - | tamam |
| 5 | https://build.nvidia.com/wan-ai/wan2.2-animate-2-14b.md | 000 | 200 | tamam |
| 6 | https://computingforgeeks.com/run-wan-video-generation-locally/ | 200 | - | tamam |
| 7 | https://developer.chrome.com/blog/supercharge-web-ai-testing | 200 | - | tamam |
| 8 | https://developer.chrome.com/docs/web-platform/webgpu/colab-headless.md.txt | 200 | - | tamam |
| 9 | https://discourse.threejs.org/t/failed-to-create-a-webgl2-context-bindtocurrentthread/58490 | 200 | - | tamam |
| 10 | https://discourse.threejs.org/t/running-threejs-on-headless-chromium-using-gpu/18080 | 200 | - | tamam |
| 11 | https://docs.comfy.org/tutorials/video/wan/wan2-2-animate.md | 200 | - | tamam |
| 12 | https://docs.comfy.org/tutorials/video/zai/scail2.md | 200 | - | tamam |
| 13 | https://forums.docker.com/t/hardware-acceleration-for-headless-chrome-with-nvidia-gpu/132557 | 200 | - | tamam |
| 14 | https://gist.github.com/yangdafish/36bbe0d3277cd66875eee1b2215ee95b | 200 | - | tamam |
| 15 | https://github.com/Wan-Video/Wan2.2 | 200 | - | tamam |
| 16 | https://github.com/bytedance/LatentSync | 200 | - | tamam |
| 17 | https://huggingface.co/Wan-AI/Wan2.2-Animate-14B/discussions/4 | 200 | - | tamam |
| 18 | https://huggingface.co/realrebelai/SCAIL-2_GGUF | 200 | - | tamam |
| 19 | https://irendering.net/how-does-the-rtx-5090-perform-in-blender/ | 200 | - | tamam |
| 20 | https://www.alphaxiv.org/abs/2608.06009 | 200 | - | tamam |
toplam: 20 URL, sorunlu: 0
not: açılıyor ≠ iddiayı destekliyor (F3)
