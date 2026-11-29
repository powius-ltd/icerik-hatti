# IHT-17 · Hareketli koyu şablon `[M]`

**Ne:** Reels için yeni sahne şablonu `hareketli`: koyu sohbet ekranı görünümü, her öğe hareketle gelir (kelime vuruşu, daktilo, kart kurulumu, sağdan kayan satırlar, damga).
**Ne için:** 29 Kas organik raporu (`docs/analitik/2026-11-29-durum.md`): ilk 3 saniyede %65–75 geçme, soyut anlatım keşfete çıkmıyor. Kullanıcı "daha ilgi çekici, animatif" istedi ve B yönünü (koyu sohbet) onayladı.
**Bittiğinde:** fişte `hareket:` alanı yazılan sahneler `docs/tasarim/2026-11-29-mockup/hareket/index.html` denemesindeki gibi görünür ve hareket eder; hareketler konuşmadaki kelimelere bağlıdır; ilk karede kanca kelimesi görünür.

## Kalıplar (`hareket.kalip`)
| Kalıp | Alanlar | Hareket |
|---|---|---|
| `kanca` | `baslik` (`*vurgu*`), `istem`, `istemKelime`, `sonuc: {baslik, bolumler[≤4]}`, `sonucKelime` | Başlık kelimeleri tek tek vurur (ilki sahne başında); pencere alttan kayar; istem daktiloyla yazılır (istemKelime'de başlar, sahne bitmeden biter); sonuç kartı sonucKelime'de açılır, bölüm satırları tek tek dolar, onay işareti; pencere hafif yakınlaşır (≤ %3) |
| `satirlar` | `baslik`, `satirlar[≤4]: {baslik, alt?, kelime, sec?}` | Başlık vuruşu; satırlar `kelime` anında sağdan kayar; `sec` satırı vurgulu + kısa nabız |
| `istem` | `baslik`, `metin` (`[[vurgu]]` işaretli), `kelime`, `damga?` (vars. KOPYALA), `damgaKelime?` | Büyük istem kartı; metin daktilo; vurgular sonra boyanır; damga iner |
| `dev` | `metin` (`*vurgu*`), `kelimeler: number[]` (her metin kelimesi için konuşma kelime sırası, isteğe bağlı) | Ekranın yarısını kaplayan cümle; kelimeler konuşmayla ya da 0,18 sn aralıkla vurur |
| `kapanis` | `baslik`, `ust`, `damga`, `kelime` | Koyu zeminde SEMİNER damgası + yorum kutusuna daktilo (sablon kapanış davranışı) |

Ortak: koyu zemin + ince ızgara + nefes alan mavi ışık, marka satırı, başlık yeri sabit; altyazı hapı koyu zemine uygun (vurgu renkli hap). Renkler yalnız tema belirteçlerinden.

## Kapsam dışı
Ses/seslendirme değişikliği, b-roll, eski `sablon` kalıplarının değişmesi, kapak üretimi, gürlük sınırlayıcısı (ayrı iş).

## Açık sorular
- Sahne geçişi: şimdilik kesme (mevcut gibi); yumuşak geçiş sonraki tur.
