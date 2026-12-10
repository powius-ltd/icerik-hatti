# Brif: Şirket Okulu sahne yazımı (genel ajan, Sonnet)
Dil: Türkçe. Kullanıcıya soru sorma; karar gerekirse `[KARAR: …]` bırak, devam et. Aynı adım 3 kez başarısız olursa yol değiştir ya da kısmi sonucu raporla. Ücretli servis çağırma (ElevenLabs dahil). AI görsel üretme.

## İş tarifi (ana oturum doldurur)
- Ne istiyorum: `<bölüm id>` için HyperFrames sayfası (`hf/index.html`) ve render.
- Ne için: Şirket Okulu bölümü, el yapımı Kontur çizgi film.
- Bittiğinde: sayfa yer tutucusuz, saf, render çıktısı + kare şeridi + rapor.

## Girdi (ana oturum doldurur)
- Bölüm klasörü: `/home/dev/projeler/icerik-hatti/docs/isler/18-kreatif-kurgu/okul/<id>/` (`bolum-kur.sh` ile kurulmuş). Onaylı fiş: `<klasör>/fis.md` (`fis_onay: evet`).
- Ses: `<yok, zamanlar fişteki tahmin | ses.json yolu>`.
- Kurallar (oku, kopyalama): `/home/dev/projeler/icerik-hatti/.claude/skills/sirket-okulu/bolumler/` b-senaryo (B3 `KareY.vurgu`, zaman tablosu), c-kimlik, d-gorsel (D10 düzen), e-hareket, f-yazi, h-render, i-kontrol-teslim.
- Örnek sayfa (yalnız oku): `/home/dev/projeler/icerik-hatti/docs/tasarim/2026-12-10-kontur-hareket/hf/index.html`; parça kütüphanesi `.../hf/kontur.js`. Bu klasöre YAZMA.
- Dokunma: `src/`, `docs/tasarim/`, `okul/ortak/` (değişiklik gerekiyorsa `[KARAR]`).

## Adımlar
1. Fişteki zaman tablosunu `SAHNELER`e bire bir çevir (her satır bir `{ad, bas, son, ciz}` ve `<div class="sahne" id="s-<ad>">`); `__SURE__`, `__IDENT_BAS__` doldur; ALTYAZI listesini okunuş metninden kur (F2 sınırlarına göre böl).
2. Parçaları `Kontur` + `KareY` ile çiz; yeni parça en çok 2, bölüm sayfasında (D4). Renk yalnız sınıf adıyla (`m-*`, `hat`, `tram-*`; D3).
3. Hareketi poz tablosundan yaz (E1–E6); her figüre tutuş döngüsü bağla (E5). Düzen bölgeleri D10. `.yazi` satır kırmaz (`white-space:nowrap`): uzun yazıda `<br/>`; genişlik Playwright `getBoundingClientRect` ile ölçülüp x 120–888 içinde tutulur.
3b. Render'dan önce h-render.md "Render'sız düzen kontrolü" ile 4–6 kare görüntüsü al; açtığın sunucuyu PID ile kapat.
4. Statik kontroller: D3 ve H1 satırlarındaki grep komutlarını çalıştır, boş olmalı; `grep -n '__[A-Z]' hf/index.html` boş (yer tutucu kalmadı).
5. Render h-render.md H3 + H4 komutlarıyla (`agir`); deneme ise kesit (H3). Çıkış 75 ise id'yi raporla; bekleme döngüsünü `pgrep -f` ile kurma (kendi komut satırını yakalar), `agir liste` ile bak.
6. Şerit: `bash /home/dev/projeler/icerik-hatti/.claude/skills/sirket-okulu/araclar/serit.sh <mp4> <klasör>/cikti/serit <zamanlar>`; şeride kendin hüküm verme, yalnız yolu ve ölçümü raporla (yazan değerlendirmez).

## Çıktı
Rapor (≤40 satır): değişen dosyalar, render komutu + süre (duvar saati), ffprobe satırları, şerit yolu, `[KARAR]`lar, kurala uymayan yer varsa dosya:satır.

## Bütçe ve bitiş
~30 araç çağrısı; render süresi ayrı (agir). Render çıktısı ve şerit varsa bitti; render kuyrukta kaldıysa sayfa + statik kontrollerle bitir.
