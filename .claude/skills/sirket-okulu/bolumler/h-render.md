# H. Sayfa iskeleti ve render
Ne zaman açılır: sahne yazımı başlarken ve render komutunda. İskelet: `../referans/iskelet.html` (`araclar/bolum-kur.sh` kopyalar).

| # | Kural | Künye |
|---|---|---|
| H1 | Sahne saf `kare(t)`: `requestAnimationFrame`, `Date.now`, `Math.random` yok; durum yalnız t'ye (adıma) bağlı; önceki kareden birikim yok (seek sırası garanti değil). Kontrol: `grep -nE 'requestAnimationFrame|Date\.now|Math\.random' hf/*.html hf/*.js` boş. | deney (kendi, spike: iki render md5 aynı) · SP · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| H2 | Betik IIFE içinde (HF sayfayı sarar, üst düzey `const` çakışır); `window.__timelines["main"]` duraklatılmış GSAP timeline, tek proxy tween'i `kare()`yı sürer. | deney (kendi) · SP · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| H3 | Render yalnız `agir` ile, `--workers 1`; çıkış 75 = kuyruk, id söylenir, başka işe geçilir. Komut: `agir --ram 3 --ad okul-<id> -- npx -y hyperframes@0.8.158 render <bölüm>/hf -o <bölüm>/cikti/ham.mp4 --workers 1 --fps 12 --quiet`. Deneme/kesit: `sed -e 's/data-duration="[0-9.]*"/data-duration="10"/' -e 's/SURE = [0-9.]*/SURE = 10/' hf/index.html > hf/kesit.html`, komuta `-c kesit.html`. Çıkış 75 sonrası yük düştüğü halde iş "bekliyor"da kalırsa `agir baslat <id>`. Render `cikti/` içine `work-*`, `.ham.hf-transaction-*` bırakır (gitignore'da). | standart (makine kuralı) + deney (spike ~3 GB) · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| H4 | Hız: hareket 12 fps olduğundan render `--fps 12` alınır, ardından 30'a çıkarılır: `ffmpeg -v error -y -i cikti/ham.mp4 -vf fps=30 -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart cikti/<id>.mp4` (kare tekrarı; ses varsa `-c:a copy`); ağır filtre (her karede `feTurbulence`, tam ekran `mix-blend-mode` katmanı) eklenmez; statik katman her adımda yeniden çizilmez. Hedef 40 sn bölüm ≤10 dk. **Ölçüm (10 Ara, ilk deneme):** `--fps 12`, `--workers 1`, 120 kare 10 dk 53 sn = kare başı ~5,4 sn → 40 sn ≈ 43 dk; hedef tutmuyor. Ana oturumun hız işi (BeginFrame, önceden pişirme) sonuçlanınca güncellenir; o zamana kadar tam bölüm gece kuyruğunda (`agir --gece`). | deney (kendi, kontur denemesi önerisi; ilk deneme bu skill'in denemesi) · KR · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| H5 | `npx hyperframes@0.8.158 check` zaman aşımına düşerse (makine yükü) raporda yazılır; kare şeridi (I1) yine zorunlu. | deney (kendi, 9–10 Ara iki sayfada) · KR · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |

## Render'sız düzen kontrolü (ucuz, önce bu)
`python3 -m http.server <port> --bind 127.0.0.1` (hf klasöründe; PID'i not al, işi bitince `kill <PID>`) + Playwright: 1080×1920 görünüm, `window.__kare(t)` çağırıp ekran görüntüsü. `file://` Playwright'ta kapalı.

## Sayfa düzeni
`hf/index.html` (iskeletten) + bağlar: `kontur.js`, `gurultu-0..2.jpg`, `gren-karo.png`, `ortak/` (font), `kontur.css`, `kare-yardimci.js`. Sahneler `SAHNELER = [{ad, bas, son, ciz(t, adim)}]` tablosundan sürülür; fişteki zaman tablosu ile bire bir.
