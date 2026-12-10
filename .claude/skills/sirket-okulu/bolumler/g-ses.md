# G. Ses
Ne zaman açılır: fiş onaylandıktan sonra, ses üretmeden önce; render sonrası gürlükte.

| # | Kural | Künye |
|---|---|---|
| G1 | Anlatı hattın sesi (ElevenLabs, `tools/reels.sh` içindeki `SES_ID`; 23 Kas'tan beri kütüphane sesi, klon değil); çağrıdan önce okunuş karakteri + tutar; `reels-uret` gün tavanı içinde tek video ayrıca sorulmaz, tutar söylenir; tavan aşılırsa onay. Anahtar yalnız `tools/anahtar.sh`. | standart (proje CLAUDE.md, reels-uret) · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| G2 | Çıkış −14 LUFS ±1, true peak ≤ −1 dBTP: hattın tek kopyası `src/uret/render/gurluk.ts` (`GURLUK`) ne diyorsa o; render sonrası iki geçişli doğrusal loudnorm, ölçüm `serit.sh` çıktısında. HF'nin sesi yükseltip yükseltmediği sayfaya göre değişti (gurluk.ts −11,8; tus denemesi −22): varsayma, ölç. | gelenek (Reels hedefi `[B]`) + deney (kendi: tus denemesi −22 LUFS) · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| G3 | Anlatı sürerken müzik yok; yalnız ident ve CTA'da kısa müzik/zil. | akademi (Moreno & Mayer, tek çalışma; çelişen meta-analiz var) · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| G4 | Zil/efekt söz boşluğuna yerleşir, anlatının üstüne binmez (kelime zamanları `ses.json`'dan). | felsefe `[B]` · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| G5 | Müzik/efekt yalnız lisanslı kaynaktan (Meta Sound Collection vb.) ya da kendi üretimimiz; trend ses yok. | standart `[B]` · reklam-video D7 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |

## Ses yolu (hat adımı gelene dek)
1. Okunuş metnini fişten çıkar, karakteri say (B8), tutarı yaz (G1).
2. Onaylıysa ses: `npm run hat -- uret --fis <hat fişi>` yalnız şablon fişi kabul eder; Kontur bölümü için hat adımı yok. `[KARAR]` bırak, ana oturum yolu seçer (pilot işi). Sessiz deneme (0 $) her zaman serbest.
3. Ses gelince `ses.json` kelime zamanlarıyla fişteki zaman tablosu güncellenir (B9), sonra render.
