# F. Ekran yazısı, altyazı, güvenli alan
Ne zaman açılır: ekran yazısı ve altyazı yerleşirken; kare kontrolünde.

| # | Kural | Künye |
|---|---|---|
| F1 | Ekran yazısı ve altyazı güvenli kutuda: y 288–1248, x 120–888; alt %35 (y 1248 altı) boş. Kanca başlığı istisna değildir. | standart (alt %35, Meta for Developers) + gelenek `[B]` (üst/yan; reklam-video E2/E3) · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| F2 | Yazı ≤2 satır, ≤42 kr/satır (altyazı bandı 64 px'te ~20 kr/satır sığar: tahmin, ilk sesli bölümde Playwright ile ölçülüp yazılır); okuma hızı en çok 17 kr/sn (40 kr'lik satır ≥2,4 sn ekranda). | standart (Netflix); Türkçe `[B]` · 02, reklam-video D3 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| F3 | Altyazı: her söz `.altyazi` bandında statik (giriş/çıkış animasyonu yok), sessiz izlemede anlaşılır; üstte yalnız anahtar sözcük/ilke satırı. Mayer redundancy buna karşı; ilk iki hafta sonra A/B. | standart `[B]` (Meta altyazı önerisi) + akademi (redundancy, karşı) · 03 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| F4 | Kinetik yazı: damga (`KareY.damga`) tek hareket, yerleşince statik; okunurluk efektten önce. | felsefe (kendi, kontur "SALI") · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| F5 | Okunması gereken yazı (ekran yazısı, el yazısı alt satır, rakam) en az 64 px (1080 genişlik); dekoratif sahne etiketi (tabela süsü) muaf ama anlam taşıyorsa (UN/KİRA/MAAŞ gibi) kapsama girer. | öneri `[B]` (kontur denemesinde 56–62 px küçük bulundu; ilk videoda telefonda bakılır) · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
