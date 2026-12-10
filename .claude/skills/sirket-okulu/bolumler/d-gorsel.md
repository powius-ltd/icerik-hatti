# D. Görsel dil ve parçalar
Ne zaman açılır: sahne çizilirken ya da yeni parça gerekirken. Örnek sayfa: `docs/tasarim/2026-12-10-kontur-hareket/hf/index.html`; stil kararları: `docs/tasarim/2026-12-10-sirket-okulu-stil/STIL.md` (Yön 2).

| # | Kural | Künye |
|---|---|---|
| D1 | AI ile üretilmiş görsel/video yok; her şey elle SVG/CSS. Higgsfield sürekli üretimde kullanılmaz. | felsefe (kullanıcı kararı, GUNLUK 2026-12-10) · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| D2 | Kontur dili: 9 px titrek siyah hat, 3 riso mürekkep (pembe, mavi, sarı) + kontur ve ten, dolgu hattan 8×6 px kayık (`--kayma-*`), tram noktası, gren karosu. | felsefe (kullanıcı Yön 2'yi seçti) · STIL · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| D3 | Renk yalnız `--riso-*` / `--sinif` belirteçlerinden (`okul/ortak/kontur.css`); bölüm sayfasında hex/rgb yok. Kontrol: `grep -nE '#[0-9a-fA-F]{3,6}|rgb\(' hf/index.html` boş. | standart (proje AGENTS) · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| D4 | Parçalar `kontur.js` (`window.Kontur`) içinde `ciz([[mürekkep, svg]])` ile (örtü + kayık mürekkep + titrek hat). Var olan: `koltuk, ayna, selin, orumcek, zil, isinlar`. Yeni parça var olan ilkellerden türer, bölüm sayfasında tanımlanır; bölüm başına en çok 2 yeni parça (parça = adı verilip ≥2 yerde çağrılan işlev; tek satır içi `ciz()` parça sayılmaz); iki bölümde kullanılan parça kütüphaneye taşınır (ana oturum kararı). | felsefe (kendi) + öneri (sayı) · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| D5 | Silüet testi: her figür siyah dolguda ~270 px'e küçültülünce ayırt edilir (kare şeridinde bakılır). | gelenek `[B]` · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| D6 | Bölümde en çok 3 hareketli figür + 1 yan figür (ör. örümcek); her biri tek ayırt edici şekil (saç topuzu, önlük, alet). | öneri (denenecek) · 02 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| D7 | Sahnenin ne olduğu ilk karesinde açık (staging); çizim ilkeyi gösterir (nesne, rakam, ok), süs değildir. | otorite (12 ilke, özet) + akademi (Mayer image, özet) · 02, 03 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| D8 | Yüzey ödünç alınmaz: hiçbir eserin karakteri, rengi, kompozisyonu kopyalanmaz; yalnız yapı (kısıtlı animasyon, riso kayması). | felsefe (ornek-alma) · STIL · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| D9 | Yazı tipi Türkçe harfleri taşır (Baloo 2, Patrick Hand; yerel `ortak/font`); yeni font önce İ/ş/ğ/ı ile denenir. | deney (kendi: Titan One'da İ yoktu) · STIL · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |
| D10 | Düzen bölgeleri: ekran yazısı y 288–~650 · ana figür/çizim odağı y ~650–1050 · altyazı bandı alt kenarı y 1248 (kontur.css) · alt %35 yalnız zemin/dekor (IG arayüzü örter). Altyazı bandı figürün yüzünü/gövdesini örtmez. | deney (kendi, ilk deneme: band gövdeyi örttü, alt %35 boş kaldı) + öneri (sınırlar) · 05 · doğrulandı 2026-12-10 · bayatlar 2027-06-10 |

## Slop belirtileri (kare şeridinde aranır)
Gradyan, parlama, yumuşak gölge, kusursuz düz çizgi, hat kaynaması durmuş (3 gürültü dönmüyor), mürekkep kayması yok: biri varsa düzelt.
