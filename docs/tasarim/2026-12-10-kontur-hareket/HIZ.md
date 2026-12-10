# IHT-19 G1 Kontur render hızı (2026-12-10)

**Sonuç:** 5,6 sn'lik test 17 dk 30 sn'den **1 dk 38 sn render + 20 sn çoğaltma = ~2 dk**'ya indi (yük 3–6). Bunu getiren iki şey var: `--fps 12` ve BeginFrame yolunun açılması. Ama BeginFrame yalnız makine sakinken açılıyor. Yük ~8'in üstündeyse HF ekran görüntüsü yoluna düşüyor ve aynı iş ~5 dk sürüyor.

## Ölçümler

Hepsi `agir --ram 4 --ad kontur-hiz` ile, `--workers 1 --sdr`. Yük = `uptime` 1 dk ortalaması (başta → sonda).

| # | Deneme | Kare | Yakalama | Süre | Yük |
|---|---|---|---|---|---|
| 0 | Önce: 30 fps, eski sayfa (RAPOR.md) | 168 | ekran görüntüsü | 17 dk 29,8 sn | 6–13 |
| 1 | `--fps 12`, eski sayfa | 68 | ekran görüntüsü (BeginFrame yoklaması 2012 ms'de düştü) | 8 dk 50,6 sn | 7,8 → 17,4 (arada 24) |
| 3 | `--fps 12` + statik katmanlar | 68 | ekran görüntüsü (yoklama 2009 ms'de düştü) | 4 dk 56,2 sn | 10,8 → 9,9 (arada 13) |
| 5 | `--fps 12` + statik katmanlar + adım düzeltmesi (**kalan**) | 68 | **beginframe** | **1 dk 38,4 sn** | 3,3 → 5,9 |
| + | 12 → 30 fps çoğaltma (ffmpeg, veryfast, 4 iş parçacığı) | 168 | | 20 sn | 5,5 |

- Arada bir koşu daha var: d4, 2 dk 14,8 sn, beginframe, yük 1,7 → 6,0. Bu koşu bir ara denemenindi (gürültü filtresi kopyaları). Denemenin kendisi geri alındı, aşağıda anlatılıyor.
- Yük 2–3 kat oynadığı için koşular arası fark tam olarak denemeye yazılamaz. Kare başı yakalama süreleri: 0 → 6,2 sn, 1 → 7,6 sn, 3 → 4,2 sn, 5 → 1,4 sn.

## Yeniden üretmek
```bash
agir --ram 4 --ad kontur-hiz -- npx --yes hyperframes@0.8.158 render docs/tasarim/2026-12-10-kontur-hareket/hf --fps 12 --workers 1 --sdr --output /tmp/kontur-12.mp4
ffmpeg -threads 4 -r 12 -i /tmp/kontur-12.mp4 -vf fps=30 -frames:v 168 -c:v libx264 -crf 16 -preset veryfast -pix_fmt yuv420p \
  -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart docs/tasarim/2026-12-10-kontur-hareket/kontur-hareket.mp4
```
Render log'unda `beginframe capture` yazmalı. `screenshot capture` yazıyorsa yoklama düşmüş demektir; yük düşünce yeniden koş.

## Deneme 1: `--fps 12` + ffmpeg çoğaltma (kaldı)
- Kare sayısı 168'den 68'e iniyor. Çoğaltma şu komutla: `ffmpeg -r 12 -i ham.mp4 -vf fps=30 -frames:v 168 -c:v libx264 -crf 16 -preset veryfast -pix_fmt yuv420p` (bt709 etiketleri ile).
- Girişte `-r 12` şart. Olmazsa mp4 zaman damgasının yuvarlaması yüzünden kare eşlemesi kayıyor. Sentetik sayaçla denendi: `-r 12` ile çıkış karesi k = giriş karesi ⌊k·0,4⌋. Bu, 30 fps render'daki adım hesabının birebir aynısı.
- Çıktıyı ffprobe ile doğruladım: 1080x1920, 30/1, 168 kare, 5,600 sn.
- `preset medium` ve 2 iş parçacığıyla çoğaltma 99 sn sürdü (yük ~15). veryfast ve 4 iş parçacığıyla 20–29 sn.

## Deneme 2: BeginFrame (ayar gerekmedi; tek kapı yük)
- HF chrome-headless-shell'i zaten kendi önbelleğinden kullanıyor: `~/.cache/hyperframes/chrome/chrome-headless-shell/linux-152.0.7977.30/`. Log satırı: `headlessShell=true, beginframe`. Playwright'ın 1255 kopyasına gerek yok. Gerekirse yol `HYPERFRAMES_BROWSER_PATH` ya da `PRODUCER_HEADLESS_SHELL_PATH` ile verilebiliyor.
- Uyarının gerçek nedeni: HF açılışta BeginFrame'i yokluyor ve bu yoklamanın süresi kodda sabit 2 sn (`BEGINFRAME_PROBE_TIMEOUT_MS`, ortam değişkeni yok). Yoklama sürede bitmezse HF sessizce ekran görüntüsüne düşüyor. Ben de aynı yoklamayı 60 sn süreyle koştum (yük 25,8): 1080x1920 PNG başına 0,5–1,8 sn. Yani makine yüklüyken 2 sn bütçe aşılıyor, sakinken (yük ≤ ~6) geçiyor.
- `PRODUCER_FORCE_SCREENSHOT=false` yalnız "yazılım GPU'da ekran görüntüsüne kenetle" kuralını kapatıyor. Bizde o kural devreye girmiyordu, yani bu bayrak işe yaramıyor.
- Paketi yamamadım (npx önbelleği, sürüm sabit). Sistem ayarı ya da global kurulum yapılmadı.

## Deneme 3: statik katmanlar (kaldı)
- `kanca`: zemin, tramlar, zemin çizgisi, tabela, aynalar ve gölgeler bir kez çiziliyor. Ayna parıltısı ve takvim yalnız `transform` özniteliğiyle güncelleniyor. Koltuk, örümcek ve Selin ayrı katmanlarda; SVG metni değişmediyse yeniden yazılmıyor (koltuklar 0,56 sn'den sonra hiç yazılmıyor).
- `giris`: zemin ve tram sabit, ışınlarda yalnız `d` güncelleniyor, bant `transform` ile kayıyor. Zil, ding ve rozet yalnız değişince yazılıyor. Perde de aynı kuralla çalışıyor.
- `kontur.js`: parıltı yoluna `ayna-parilti` sınıfı eklendi. Görünüme etkisi yok.
- Sayfa içi kazanç küçük: Playwright'ta 68 adımın ekran görüntüsü bir ölçümde 202 sn'den 190 sn'ye (−%6), ikinci ölçümde 228 sn'den 225 sn'ye (−%1) indi. Kazanç ölçüm gürültüsünün içinde. `kare(t)` zaten 20–70 ms sürüyor; asıl maliyet tarama (aşağıda).
- Denklik: eski ve yeni sayfa 68 adımda piksel piksel karşılaştırıldı. Bayt düzeyinde farklı çıkan kareler oldu, ama PSNR 64–116 dB. Bu yalnız tarama yuvarlaması; gözle görülmez.

## Bulunan hata: adım sınırı (düzeltildi)
- GSAP zamanı yuvarlıyor: 1/12 sn, `0,083333` olarak geliyor (`t*12 = 0,999996`). `kare()` içindeki `+1e-6` payı bunu karşılamıyor. Bu yüzden adım sınırına düşen kare bir önceki adımı çiziyordu.
- 12 fps render'da bu her 3 karenin birinde oluyordu (d1 ve d3'te kare 1, 4, 7… bir öncekinin kopyası). Eski 30 fps videoda da aynı hata var: 15 karede bir (10, 25, 40 … 160) bir önceki adım görünüyor.
- Pay `1e-3` adım yapıldı. Yeni videoda ardışık kopya kare yok.

## Görsel denklik
- `hiz-karsilastir.png`: üst satır eski video, alt satır yeni video. Anlar 0,4 / 1,2 / 3,6 / 5,4 sn (30 fps karesi 12 / 36 / 108 / 162). Aynı sahne, aynı poz.
- Bu karelerde PSNR 41–42,5 dB. Fark ikinci kodlamadan (12 fps ham → 30 fps) ve gürültünün tarama farkından geliyor.
- 38 dB'nin altındaki kareler yalnız eski videonun hatalı kareleri (10, 25, 40 … 160).

## Kalan darboğaz
1. **Yazılım tarama (SwiftShader, GPU yok).** Playwright'ta JPEG ekran görüntüsü kare başı 3,3 sn sürüyor. Tek tek kapatınca: SVG kaynama filtresi (`feDisplacementMap`, her parçada ayrı) kapalıyken 1,5 sn; tam ekran gren kapalıyken 2,1 sn; `mix-blend-mode: multiply` kapalıyken 2,35 sn; tram desenleri kapalıyken 1,9 sn; hepsi kapalıyken 0,47 sn. Bunların hepsi görünümün parçası, kapatmak görünümü değiştirir.
2. **BeginFrame'in yüke bağlı olması.** Yük yüksekken 2 sn'lik yoklama düşüyor ve kare başı süre ~3 katına çıkıyor (d3: 4,2 sn, d5: 1,4 sn).
3. **Çoğaltma:** ikinci bir kodlama turu ekliyor (40 sn için ~2,5 dk, veryfast).

## 40 sn'lik bölüm tahmini
- BeginFrame açılırsa: 480 kare × 1,4 sn ≈ 11 dk, artı ~2,5 dk çoğaltma, toplam **~13–14 dk**. Hedef olan ≤ 15 dk'nın içinde ama payı az.
- Ekran görüntüsüne düşerse: 480 × 4,2 sn ≈ 34 dk, artı çoğaltma, toplam **~36 dk**. Hedefin dışında.

## Sonraki adımlar (bu işin dışında)
- Statik arka planı her gürültü fazı için (3 adet) bir kez taramak ve hazır görsel olarak koymak. Görünüm aynı kalır, en pahalı filtre ve tram katmanları her karede hesaplanmaz.
- `--workers 2–3`. Makine 10 vCPU; `hyperframes.ts` içindeki "4 vCPU" notu eski.
- Render'ı yük < 6 iken başlatmak (agir eşiği 8).
- Hat entegrasyonu: `src/uret/render/hyperframes.ts` dosyasına `fps` bayrağı ve çoğaltma eklenmedi. Kontur sayfası henüz hatta değil.
