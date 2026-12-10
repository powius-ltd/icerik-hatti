# E. Hareket
Ne zaman açılır: sahnenin zamanlaması yazılırken. Kod örneği: kontur denemesi `kanca()` / `giris()` işlevleri.

| # | Kural | Künye |
|---|---|---|
| E1 | Ana hareket 12 fps adım ("ikilerle"): `adim = floor(t*12)`, sahne `adim/12` anında çizilir. Hızlı mizah eyleminde (düşme, sarsıntı) 24'lük adım serbest. | gelenek `[B]` (Williams, arama özeti) + deney (kendi, kontur denemesi) · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| E2 | Hat kaynaması önceden çizilmiş 3 gürültü görseliyle (`gurultu-0..2.jpg`) her adımda döner; her karede `feTurbulence` yok. | deney (kendi: `feTurbulence` kare başı 5–10 sn) · KR · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| E3 | Her hareket hazırlık → eylem → yerleşme; sekmede ezilme-uzama hacmi korur (`sx = 2 - sy`). | otorite (12 ilke, özet) · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| E4 | Sahne fişteki anahtar poz satırlarıyla tasarlanır (zaman · poz); ara `KareY.geri/sek/ilerle` ile dolar. | otorite (pose-to-pose, özet) · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| E5 | Anlatı sürerken karakter tutuşta durur + küçük döngü (nefes, göz kırpma, ip sallanması); sürekli büyük hareket yok. Her figürün sahne tablosunda tutuş döngüsü satırı olur (ilk denemede yazılıp bağlanmadı). | gelenek `[B]` (limited animation, özet) · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| E6 | Rastgelelik yalnız adıma bağlı sözde-rastgele (`KareY.sozde(adim)`). | deney (kendi, spike md5 aynı) · SP · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
