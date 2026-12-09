# IHT-18 maskot: 3 yön + yedirme kuralları (2026-12-09)

Paftalar (1080x1920; ön görünüş + 4 ifade + 160 px Reels köşesi + siluet): `yon-a/pafta.png`, `yon-b/pafta.png`, `yon-c/pafta.png`.
Yöntem: deneme sayfasıyla aynı (yerel `three.cjs`, IIFE, renk yalnız `--maskot-*` belirteçlerinden). Ortak çizici `ortak/pafta.js`, yüz/ifade parçaları `ortak/yuz.js`; poz saf `poz(ifade, t)`. Aynı sayfa iki kez çekildi, PNG md5 aynı.

## Örnek alma (9 web çağrısı, kısa)
Kaynak durumu: arama motorları ve Duolingo/GitHub blog adresleri boş ya da 404 döndü. Belgeli olanlar: Wikipedia "Cuteness" (Lorenz'in bebek şeması: büyük göz, geniş alın, küçük çene, bakım isteği uyandırır) ve "Kawaii" (yuvarlak şekil, büyük göz, küçük ağız). Rol bulguları `docs/isler/18-kreatif-kurgu/ORNEK.md` §2'den. Siluet testi, 2-3 renk ve küçük boy kuralları kaynaksız genel karakter tasarımı pratiği (güven C).

| İlke (yapı) | Nereden | Bizde |
|---|---|---|
| Siluet tek başına tanınır | genel pratik (C) | her paftada siyah siluet; imza: A perçem "?", B tuş yamuğu + çentik, C balon + kuyruk |
| Bebek şeması: göz orta hattın altında, büyük | Cuteness (Wikipedia) | A ve B'de göz yüzün alt yarısında, C'de büyük beyaz göz |
| 2-3 ana renk, düz alan (toon) | kawaii, genel pratik | 3 basamaklı toon gölge, gövde + koyu yüz + tek vurgu |
| Küçük boyda ifade okunur | golf hesabı (ORNEK) | 160 px kutusunda merak pozu; ifade kaş + göz + gövde eğimiyle taşınır, ayrıntıyla değil |
| Maskot özne, sunucu değil | Duo, ashutosh (ORNEK) | soru soran / tepki veren rol; anlatıcı patron |
Yüzey alınmadı: hiçbir markanın karakteri, rengi ya da şekli kopyalanmadı; turuncu ve yıldız patlaması (Claude çağrışımı) bilerek yok.

## 3 yön
| Yön | Şekil dili | Kişilik | Neden işler | Risk |
|---|---|---|---|---|
| A Pıtır | yuvarlak, armut gövde, tepede "?" kıvrımı perçem, kütük kollar | meraklı, saf soru soran | bebek şeması en güçlü; buz mavisi gövde lacivert zeminde parlak, marka mavisiyle uyumlu; perçem "saf soru" serisini görsel olarak söyler | fazla çocuksu durabilir (iş kitlesi); armut-blob türü kalabalık, ayırt edicilik perçeme bağlı |
| B Tuş | yamuk tuş başlığı, düz yüz plakası, yüzen top eller | dakik, sakin, kuru espri | "iş/klavye" anlamı doğrudan; marka mavisinin kendisi; geometri sahnedeki kart/pencere diliyle aynı | mavi gövde mavi vurgulu arayüzle karışır; kutu siluet sıradan, en az akılda kalan |
| C Balon | şişkin konuşma balonu, kuyruk = tek ayak, asimetrik göz, ince kollar | kuşkucu, esprili, tek kaş kalkık | en güçlü siluet ve 160 px okunurluğu (sarı, lacivertin karşıt rengi); balon = "yapay zekâyla konuşma" anlamı; kuşkucu yüz kancadaki "gerçekten mi?" tepkisini kendiliğinden taşır | sarı hesap paletinde yok (yeni renk); sarı konuşma balonu bir mesajlaşma uygulamasının logosunu çağrıştırabilir; kuyruk üstünde durma hareketi ilk denemede tuhaf görünebilir |

**Öneri: C Balon.** Nedeni: üç kabul testinde (siluet, 160 px, ifade ayrımı) en net sonuç onda; şekli doğrudan konuyu (soru-cevap) söylüyor; esprili kişilik Reels kancasına sunucu değil özne olarak giriyor. Yedek: A Pıtır (daha yumuşak ton istenirse). B önerilmez.

## Yedirme kuralları (kabul ölçütü)
Görünme anları
1. Kanca, 0-2 sn: maskot ekrana düşer, ezilip iner, soruyu sorar ya da şaşkın tepki verir. Bu tek anda büyük boy serbest: en çok ekran yüksekliğinin %35'i (≤ 670 px).
2. Sonuç anı: sonuç (çıktı, ekran, sayı) önce tek başına tam görünür; maskot en erken 0,5 sn sonra köşeden tepki verir (sevinç ya da şaşkınlık), en çok 1,5 sn.
3. Kapanış, son 1,5 sn: seri imza hareketi + "Bölüm N".
4. Bu üç an dışında maskot ekranda yok. Videodaki toplam maskot süresi videonun en çok %25'i.

Alan
5. Köşe boyu 160-240 px. Güvenli bölge: alt %20 ve sağ %15 dışında (Instagram arayüzü); varsayılan köşe sol, y 1250-1500.
6. Maskotun kutusu sonuç / istem / altyazı kutusuyla hiçbir karede kesişmez (sahne planında kutu kesişim testi = 0). Kesişecekse maskot o sahnede çıkmaz, sonuç küçülmez.
7. Maskot sonucu işaret edebilir, üstüne binemez; sonuç karesinde maskot sonucun %50'sinden küçük kalır.

Ses
8. Öneri: maskot konuşmaz, ağız senkronu yok. Patron sesi anlatıcıdır; maskota ikinci ses (klon ya da TTS) verilmez, çünkü iki rol tek seste karışır ve ElevenLabs maliyeti artar. Maskotun sorusu ekranda yazı olarak (C'de balonun yanında altyazı) görünür; patron gerekirse "Balon soruyor: ..." diye okur.
9. Maskot hareketine yalnız kısa efekt sesi: iniş "pop", sevinç "zıp". Müzik ve anlatımın altında kalır.

Tekrar eden hareket kalıpları (her videoda aynı, tanınırlık için)
10. "Düş-ezil" giriş (0,4 sn): yukarıdan düşer, yere değince ezilir, geri esner.
11. "Eğ-sor" merak (0,6 sn): gövde yana yatar, tek kaş kalkar, ağız küçük "o".
12. "Zıpla-sevin" sonuç (0,8 sn): iki zıplama, kollar yukarı, göz kapalı gülüş.
13. "Gösterme" (0,5 sn): eliyle sonuca döner. Bu poz paftada yok, uygulamada eklenir.
Poz geçişleri ORNEK'teki gibi: bekleme + yavaşlama + iniş ezilmesi; toplam poz seti ≤ 8.

Seri kancası
14. "Maskot Sorar" serisinde soru maskottan gelir, başlık kalıbı "Balon sordu #N"; kapanış imza hareketi (11 + göz kırpma) her bölümde aynı.
15. Diğer seri biçimlerinde maskot zorunlu değil; varsa yalnız kanca + kapanış.

Teknik
16. Sahne yalnız `t`'ye bağlı (`Math.random`, `Date.now`, `requestAnimationFrame` yok); renk yalnız `--maskot-*` belirteçlerinden; aynı girdiyle iki render aynı.
17. Maliyet: yazılım GL'de ~1 sn/kare (spike RAPOR). Kanca 3D canlı render, köşe tepkileri önceden render edilmiş poz PNG'leriyle GSAP: video başına ek render ≤ 3 dk.

## Bilinen sınırlar
- Paftalar statik pozlar; hareket kalıpları (10-13) henüz render edilmedi, HF'de denenmedi.
- `three.cjs` spike klasöründen göreli yolla okunuyor; hatta alınınca `assets/vendor/`'a taşınır.
- Kontur ters kabuk yöntemi: içbükey yerlerde (C kuyruk dibi) hafif iz kalıyor.
