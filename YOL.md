# icerik-hatti: yol haritası

Sana düşen: "birebir klon" düzeyi kararı (Müşteriden #1); patronun ses kaydı, Zernio hesabı, son tarih.

Patron işi (2026-10-26). Son tarih: <bekliyor>. Bitti = patron hesabında, tek link verilerek üretilen ilk video iki onaydan geçip Instagram'da yayında.
Benzetme: üç ayrı dükkân (bulan, pişiren, kargolayan) tek mutfakta; malzemeyi istediğin istasyondan bırakırsın.

```
(BUL: TikTok+IG) ─┐
(link / dosya) ───┼─► ÇÖZÜMLE ─► FİŞ ─► [fis_onay] ─► SES (patron klonu) + ÜRET ─► [paylasim_onay] ─► Zernio ─► Instagram
(hazır metin) ────┴────────────► FİŞ
```

## Kararlar özeti
Patron hesabı için tek yeni repo; parçalar viral-uyarla, kreatif-studyo, sosyal-panel'den kopyalanır, onlar donar. İki insan onayı: fiş ve paylaşım. Uyarlama birebir (akış, kesit, ekran yazısı konumu korunur), renk/tipografi bizim. Ses patronun ElevenLabs klonu. Kaynak TikTok + Instagram, hedef Instagram. Aradan giriş: link/dosya ya da hazır metin. Ayrıntı: `GUNLUK.md` Kararlar; neyin nereden geldiği: `docs/ENVANTER.md`.

## Aşamalar
| # | Kazanım: bitince ne var | Paketler | Elle test kapısı |
|---|---|---|---|
| A1 | Link ver → onaylanacak Türkçe fiş; onaylı videoyu Zernio'ya kuru/gerçek gönder | 01, 03 | yok (02 ile birlikte) |
| A2 | Onaylı fişten patron sesli, kapaklı, açıklamalı video | 02 | **K3 grup A: 01+02+03** (link → yayın, uçtan uca) |
| A3 | Hiçbir şey vermeden haftanın tutan videoları fiş olarak önüne gelir | 04 | K3 grup B |
| A4 | Video kaynağın görsel klonu (yerleşim + zamanlama) | 05 | K3 grup C |

## Senin kapıların
| | Kapı | Paket / grup | Ne yaparsın | Süre | Ne zaman |
|---|---|---|---|---|---|
| [x] | Karar | 02, 05 | birebir klon düzeyi (28 Eki: yapı klonu) | 1 dk | şimdi |
| [x] | K1 Kazanım | 01, 03 | kazanım onayı (01: 0 $; 03: 0 $, kuru koşu) | 2 dk | 01 başlamadan |
| [x] | K5 Para / dış | 02 | ElevenLabs klon + ilk ses tutarı | 1 dk | 02'den önce |
| [x] | K3 Elle test | grup A | `docs/ELLE-TEST.md` grup A: link ver, fişi onayla, videoyu izle, paylaşımı onayla | 20 dk | 01+02+03 bitince |
| [x] | K5 Para / dış | 04 | Apify tavanı: haftada 1 $ (31 Eki kararı; 0,3 $ önerisinin yerine) | 1 dk | 04'ten önce |

## Şimdi (≤ 2)
**Açık (2 Ara):** günde 3 Reels (12/15/18, 22:00 bırakıldı), hareketli koyu şablon + kopyala-kullan konular; konu gündüz seçilir, fiş yazılır, gece `gece-12.sh takvim` üretir, sabah izle + zamanla. Açık: ses klonu kararı.
**Hedef (kullanıcı, 7 Kas): günde 4 içerik; konular haftalık önceden belirlenip zamanlanır, kullanıcı yalnız izler.**
- **[H] 19-sirket-okulu** (10 Ara, kullanıcı): Şirket Okulu Kontur çizgi filmi gece hattında; günde 2 ders + 1 farklı içerik, 30–40 sn, ayrı anlatıcı sesi, konular haftalık birlikte. SPEC: `docs/isler/19-sirket-okulu/SPEC.md`
- [H] 18-kreatif-kurgu (kapanıyor: stil Kontur seçildi, 19'a geçti) (9 Ara, kullanıcı "düz şablondan öte kreatiflik"): her sahne ayrı kompozisyon (dev tipografi, gerçek ekrana zoom, önce/sonra, kamera hareketi, ses efekti, müziğe kesme) + ilk karede gerçek sonuç. Önce en iyi örneklerden teardown, sonra 1 video ile deneme. Maskot skeçi ayrı ücretli test (aşağıda Sonra). 0 $.
- **[M] 16-haftalik-hat**: Pazar onaylı 28 konuluk hafta takvimi → gece toplu üretim → sabah izle + "tamam" → 12/15/18/22. Kullanıcıdan gerekenler tablosu SPEC'te. SPEC: `docs/isler/16-haftalik-hat/SPEC.md`

## Sonra
- [M] Maskot / karakter skeçi (9 Ara, kullanıcı seçti): tekrar eden 3D karakterle kısa diyalog sahnesi (`animasyon-reklam` skill); 18 oturunca, koşmadan tutar + tavan onayı (video başı tahmini 2–5 $).
- **[M] 15-izgara-kanca**: ÖĞRENCİ KURDU serisi (4'lü ızgara kanca + 3 adımlı gazete gövde) + iki haftalık takvim (12/22 araç, 15 serbest, 18 seri). SPEC: `docs/isler/15-izgara-kanca/SPEC.md`
- [M] Gece betiğine (`tools/gece-12.sh`) ızgara kanca desteği: ÖĞRENCİ KURDU da gece toplu üretilsin (6 Kas).
- [M] Otomasyon sırası (31 Eki): kodla çizim kalıbı → konu havuzu + hazır metinle tablo girişi → 04-bul (viral-uyarla `tara` taşınır, haftalık sayaç: 6 × 30 video, konu başına 5 indirme, 1 $/hafta) → elle tam tur → skill → zamanlanmış `tablo yokla`. Tempo: günde 4 Reels (12, 15, 18, 22), gece toplu üretim, Drive'da onay.
- [M] 02-uret-ses: onaylı fişten ElevenLabs patron sesi + HyperFrames video + kapak + açıklama (KS `production/voice`, `hf-engine`, `orders/{cover,caption}`). Klon kararına bağlı: "yapı klonu" ise genel HF sahneleri, "görsel klon" ise 05'i bekler.
  26 Eki deneme bulguları (KS kapısı 4 denemenin hiçbirinde temiz geçmedi): (1) KS `orders/display-text.ts` "Birinci" → "1." yapıyor, `edit-director/sentences.ts:12-16` ". " ile bölüyor → metin/ses cümle sayısı tutmuyor (K24); (2) K26 altyazısız boşluk > 1,0 sn denetimi düzeltme turundan sonra da kalıyor; (3) yönetmen LLM'i her koşuda farklı plan → kapı kararsız; bu hatta yönetmen alınmaz, sahne planı fişten deterministik çıkar; (4) sohbet kutuları yarım yazı kalıyor, komut/liste sahneleri görünmüyor; (5) edge ses yolu bozuk (`edge-speak.py:20` WordBoundary), Chatterbox çalışıyor ama robotik.
- [M] 04-bul: TikTok + Instagram'da tutan video (VU `tara`/`sec`, SP eşikleri: izlenme/takipçi ≥ 3, ≥ 10.000, ≤ 30 gün) → aday listesi → seçilen fişe.
  28 Eki ek (kullanıcı fikri, iki yeni kaynak kipi; 04 ile birlikte planlanır):
  - Aktif içerik üreticiler: izlenen hesaplar listesi (TikTok/IG); listedekilerin yeni videoları düzenli taranır, tutanlar aday olur. Kazanım: "kimi takip ettiğimizi" tek yerde tutarız, aday akışı kendiliğinden gelir.
  - Kişi bazlı kopyalama: tek hesap adı ver → o kişinin son N videosu (ya da en çok tutanları) fiş adayı olur, istersen toplu fişe gider. Kazanım: beğendiğin bir üreticinin formatını videoyla değil kişiyle başlatırsın.
  Açık: liste nerede (Drive tablosunda yeni sekme mi, repoda dosya mı), "son N" ve tarama sıklığı; ikisi de Apify kredisine bağlı.

- [A] 10-broll: kurucu arşivinden ara kesit (kanca, bölüm başları, CTA tam ekran klip). SPEC: `docs/isler/10-broll/SPEC.md`. Önce yön onayı + 412 px görüntü.
- [M] DM dokümanı: CTA'da söz verilen link (ör. 5 eklenti) her video için Notion sayfası; fiş onayında "doküman hazır mı" satırı.
- [A] Yeni kurgu (3 Kas, park): sonraki Reels'te yeni kurgu, yönü belirlenmedi; kullanıcı açınca örnek video ya da tarifle başlanır, şablona işlenir.
- [M] Skill (3 Kas, kullanıcı: "yavaş yavaş skill yazmaya geçebiliriz"): günlük 4 Reels turunu (konu → fiş → gece koşusu → denetim → zamanlama) skill'e çevir; önce kanca kalıbı ve ≤45 sn kuralı onaylanıp bir tur elle bu kuralla koşulsun.

## Daha sonra
- [M] 05-klon: kaynak kareden yerleşim çıkarımı (agy: öğe türü + kutu + zamanlama) → genel HF sahnesi; renk/tipografi patron temasından.
- Fiş ve paylaşım onayı için telefondan onay (Telegram ya da basit sayfa).

## Müşteriden (Açık sorular)
1. Birebir klon düzeyi: ilk sürüm "yapı klonu" (sıra, tempo, ekran yazısı konumu; bizim sahnelerle) mi, yoksa görsel klon (05) beklenip mi çıkılsın?
2. Son tarih.
3. Patronun ses kaydı + ElevenLabs klon izni; klon hangi ElevenLabs hesabında?
4. Patronun Zernio hesabı ve anahtarı; Instagram bağlı mı?
5. Patron markası: renk, font, logo (tema belirteçleri için).
