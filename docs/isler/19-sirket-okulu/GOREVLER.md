# 19-sirket-okulu görevler

| # | Görev | Bağımlı | Durum |
|---|---|---|---|
| G1 | Render hızı: 12 fps render + 30'a çoğaltma, BeginFrame yolu, statik katmanı bir kez çiz; 40 sn ≤ 15 dk ölçümü | – | sürüyor (alt ajan) |
| G2 | Fiş şeması (zod) + örnek fiş: kuaför "SALI" dersi tam metin | – | bekliyor |
| G3 | Anlatıcı sesi: 3 aday örnek (karar + ücret onayı) | kullanıcı | bekliyor |
| G4 | Sahne yazımı: fiş + ses zamanları → `hf/index.html` (ajan istemi + `kontur.js` kütüphanesi `src/`'ye taşınır) | G2 | bekliyor |
| G5 | Pilot: kuaför dersi uçtan uca (ses + sahne + render + denetim), kullanıcı izler | G1, G3, G4 | bekliyor |
| G6 | Gece betiği: `tools/gece-okul.sh <gün>` takvimden iki dersi üretir; teslim klasörü | G5 | bekliyor |
| G7 | Haftalık konu toplantısı kalıbı + ilk hafta 14 konu önerisi | – | bekliyor |
| G8 | Elle test kapısı: bir gece koşusu → sabah izle → Zernio kuru koşu | G6 | bekliyor |

Denetim: her görev bitince diff plana karşı, `npm run typecheck && npm test`, kare şeridi RAPOR'da.
