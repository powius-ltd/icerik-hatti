# I. Kontrol, teslim, ölçüm
Ne zaman açılır: render bittikten sonra.

| # | Kural | Künye |
|---|---|---|
| I1 | Kare şeridi `araclar/serit.sh` ile (kanca ilk kare + 1 sn, ident ortası, her ders parçası, CTA) çıkarılır, ana oturum Read ile bakar: ilk karede tam başlık (B3), Türkçe harf (D9), taşma, güvenli kutu (F1), yazı boyu (F5), silüet (D5), slop belirtisi (d-gorsel sonu). | deney (kendi) · KR, reels-uret · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| I2 | ffprobe (1080×1920, 30 fps, süre) ve ebur128 ölçümü (`serit.sh` basar) teslim notunda. | standart (araç çıktısı) · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| I3 | Teslim ve paylaşım `reels-uret` kapılarıyla: teslim klasörü `/home/dev/teslim/icerik-hatti/<GUN>-okul/`, kullanıcı izlemeden `paylasim_onay` yok, `--onay=<video dosya adı>` olmadan gönderim yok. | standart (proje CLAUDE.md, AGENTS) · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| I4 | Ölçüm: eşit yaşta 48 sa, 3 sn kalma, ort. izleme, kayıt, SEMİNER yorumu; ilk 2 hafta mevcut formatla kıyas; sonuç `GUNLUK.md`'ye tek satır. Panel kurulmaz. | felsefe (KONSEPT, kullanıcı) · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| I5 | Paylaşım devri (fişsiz kip): kullanıcı izleyip onaylayınca `npm run hat -- paylas --video <teslim>/<id>.mp4 --aciklama <teslim>/<id>-aciklama.txt --saat "YYYY-AA-GG SS:DD"` önce kuru koşu, sonra aynı komut `--onay <id>.mp4` ile; saat `reels-uret` saatleri. Okul fişi hat fişi değildir, `--fis` kullanılmaz. | standart (`src/paylas/komut.ts:2-5`) · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
