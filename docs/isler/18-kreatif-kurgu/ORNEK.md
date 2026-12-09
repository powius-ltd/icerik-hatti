# ORNEK: kreatif kurgu örnekleri (iş 18)

Tarih: 2026-12-09. Yöntem: `arastirma` + `arayuz:ornek-alma`. Erişim: Instagram/TikTok sayfaları açılmadı (giriş yok); bulgular makale ve ticari basından, ikinci el. Kare/ses düzeyinde gözlem YOK; "açıklanmadı" yazan yer kaynakta yok demektir, "yok" demek değildir.

**Soru:** AI/üretkenlik dikey videosunda düz şablonun ötesinde hangi kurgu tekniklerini, ücretsiz hattımıza (HTML+GSAP+Three.js, ffmpeg) uyarlarız?
**Ölçüt:** (a) ilk 3 sn'de gerçek sonuç, (b) sahne çeşitliliği, (c) marka karakteri, (d) seri; her tekniğin neden işlediği yazılabilmeli.
**Yüzey alınmaz:** renk, karakter, metin, yüzey. Yalnız yapı (sıra, ritim, kamera, rol) alınır.

## 1. Örnek tablosu
Güven: A = kaynakta açık yazıyor, B = kaynak ticari/ikinci el, C = çıkarım. Hesap sayısı hedefin (8-12) altında: 6 hesap + 3 kanal/marka = 9, ama yalnız 3'ü teknik düzeyinde belgeli.

| Hesap | URL | Kaynak tarihi | Teknik | Neden işliyor | Güven |
|---|---|---|---|---|---|
| neuronvisuals (IG) | https://postiz.com/blog/claude-animation-faceless-videos | 21 Kas 2026 | Siyah zemin, 2 beyaz çöp adam, tek tip etiket; 8-16 sn; sonuç son 2 sn'de (kazanan sarıya döner, kollarını kaldırır); sesli anlatım yok, trend ses | İzleyicinin zaten inandığı karşıtlığı etiketler; sessiz okunur; bitişte tek görsel ödül. 936K takipçi, 42 reel'de 265M izlenme (aracın iddiası) | B |
| charles.zhengg (IG) | aynı makale | 21 Kas 2026 | 3D açıklayıcı (ör. internet nasıl çalışır) + ortada birkaç sn yüz kesiti | Yüze/kişiye bağlılık; 18 reel 17,6M | B |
| ashutoshwithclaude (IG) | aynı makale | 21 Kas 2026 | Düşük poligon karakter kameraya Claude'a saf sorular soruyor; yinelenen Soru-Cevap | Karakter + sabit kalıp; 52 gönderi 3,3M/ay | B |
| agentpoly (IG) | aynı makale | 21 Kas 2026 | Blok 3D karakter + YZ ile diyalog; yinelenen | İlk 10K takipçi 1 haftada (sahibi söylüyor) | B |
| speedy_devv, scroll.engineer (IG) | aynı makale | 21 Kas 2026 | Kodla üretilmiş reel; scroll.engineer günde 1-3 gönderi, "günlük teknoloji" | Hacim + sabit biçim; 30M/20 gün (iddia). Teknik ayrıntı açıklanmadı | B |
| Golf çizgi karakter hesabı (adsız, IG) | https://postiz.com/blog/gemini-4-neon-animation | 4 Ara 2026 | İlk 1-2 sn'de eylem+kanca (giriş/logo yok); poz-poz geçiş, bekleme + yavaşlama + iniş "ezilmesi"; metin alt %20 ve sağ %15 dışında; sesle senkron poz; 2 sn'de bir anahtar kare, hareketli film greni yok; günde 1 reel, 7-15 sn | Karakter her reel'de aynı PNG'lerden; ortalama ~50K, en iyi 165K (2 hf, 904K) | B |
| Claude kısa video örnek listesi (hesap adsız) | https://autoae.online/blog/claude-short-form-video | 26 Kas 2026 | 12 şablon: kamera yaklaşması + geri sayım + kırmızı altı çizgi; kaydırma geçişi + kamera "punch-in"; tek sürekli kamera hareketi + rozetler (satranç); yazılan adres çubuğu + parlayan belge; omuz çizgisini izleyen altyazı; adım ilerleme diyagramı | Bitiş hep görsel ödül; metafor eylemle gösteriliyor. Satıcı yazısı | B |
| Fireship (YT, Shorts değil) | https://read.engineerscodex.com/p/how-fireship-became-youtubes-favorite | 9 Eki 2024 | "X in 100 Seconds" + "Code Report"; yüz yok, ekranı meme/film kesitleri dolduruyor; kanal büyüdükçe hızlandı; kendini alaya alan ton | Yinelenen başlık = tekrar izleme; ritim = tutma. Shorts payı %1 (OutlierKit, B) | A (yapı), C (neden) |
| Ali Abdaal (YT/Shorts) | https://www.submagic.co/blog/make-shorts-like-ali-abdaal | tarihsiz, satıcı | Siyah-beyaz tonlama + seçili renk vurgusu, el yazısı altyazı; kaynaklar kendi içinde çelişiyor | Okunur, sakin; doğrulanamadı | C |
| Duolingo (TikTok/IG) | https://www.adweek.com/brand-marketing/duolingo-duo-owl-marketing-strategy/ | 8 Nis 2025 | Bkz. 2 | Bkz. 2 | B |

**Boşluk:** Riley Brown, Jeff Su, Matt Wolfe, Alex Finn vb. için kurgu düzeyinde kaynak bulunamadı (yalnız profil/aggregator sayfaları). Hormozi tarzı altyazı için yalnız araç satıcı sayfaları var; tabloya alınmadı.

## 2. Maskot bulguları
- Duolingo: Duo "kalıcı kişilik", bağımsız içerik üreticisi gibi konumlanıyor; hızlı/tepkisel içerik, "ölü Duo" kampanyası (Cybertruck videosu 25,7M izlenme), "maskot uzmanı" rolü sınırı bekçiliyor, ölçüt izlenmeden yeni kullanıcıya kaydı (Adweek 8 Nis 2025; The Drum 25 Şub 2025 ve Fast Company, ikisi fetch edilemedi, arama özetinden). Rol: sunucu değil, **olayın öznesi**; kanca da kendisi. Sıklık: "haftada birkaç kez" (Brand24, B). Duo'nun videoda kaç sn göründüğü, TikTok takvimi: bulunamadı.
- Küçük hesaplar (yukarıda): maskot **soru soran/tepki veren** rolde, anlatıcı sesle konuşan değil. Sık: günde 1 (golf hesabı). Kalıp: "saf soru → YZ cevabı".
- Doğrulanmayan: teknoloji markalarının 3D maskot kullanımı için marka vaka çalışması bulunamadı (Cloudflare "Flare" yalnız ajans tanıtım filmi, ekranda yürür/el sallar/tepki verir).
- Çıkarım (C): maskotun üç kullanım türü: (1) kanca karesinde tepki ("şok", "merak"), (2) ara sahnede ekranı gösteren/işaret eden, (3) bitişte ödül (sonuç gelince sevinç). Üçü de ses-eşli poz setiyle (5-8 poz) ucuz.

## 3. Seri formatları (bulunan kanıt zayıf; adlandırılmış AI/pazarlama serisi yalnız 2'si doğrulandı)
| Seri | Yapı | Seri kancası | Kaynak/tarih |
|---|---|---|---|
| Fireship "X in 100 Seconds" | Tek konu, sabit uzunluk, sabit giriş-bitiş; yan seri "Code Report" haberi | Başlık kalıbı, listelenebilir | Engineer's Codex 9 Eki 2024 (A) |
| neuronvisuals çöp adam karşıtlıkları | 8-16 sn, sabit etiket stili, son 2 sn ödül | Sabit görsel kimlik | Postiz 21 Kas 2026 (B) |
| ashutoshwithclaude "saf soru" | Karakter + soru + cevap | Soru başlığı | Postiz 21 Kas 2026 (B) |
| Golf karakteri günde 1 reel | Hafta sonu bakış: izlenme/izlenme süresi/kaydetme/paylaşım → ertesi hafta toplu | Sabit saat, sabit karakter | Postiz 4 Ara 2026 (B) |
| Genel öneriler | "4H" (Hook, Heart, Help, Hero); "Part 3: <sonuç vaadi>" gibi numara + sonuç; kısa bir "önceki bölümde" bağlama; son sn mikro-merak | Numara + sonuç vaadi | Social Media Examiner, PostPreview, CapCut rehberi (hepsi B, tarihsiz/2026) |
| Uyarı | Her gün reel = yıllık ~1.800 takipçi (tek kişi deneyi, fstoppers); tek konu mix'ten iyi | | B |

Doğrulanmadı: Instagram "Series" özelliği (2025), "seri 3 kat izleme" gibi sayılar; kullanılmaz.

## 4. Ne alıyoruz (öncelik sırası; hepsi ücretsiz: HTML+GSAP, Three.js, ffmpeg)
| # | Teknik | Nereden | Bizde nasıl | Zorluk |
|---|---|---|---|---|
| 1 | İlk karede sonuç (1-2 sn, giriş/logo yok) + sonuç son 2 sn'de bir daha | Golf hesabı, neuronvisuals | Fişte `kanca_kare` alanı: ürün çıktısı 0. sn'de tam ekran, sonra "nasıl"; bitişte aynı çıktı parlar | Düşük |
| 2 | Sahne tipi kütüphanesi (kart, kod, karşılaştırma, ekran kaydı, sayı vurgusu, tek kelime) ve ardışık aynı tip yasağı | autoae 12 şablon | `src/uret/sahne/` altında 6 sahne tipi; planlayıcı çeşitlilik kuralı koyar | Orta |
| 3 | Kamera hareketi: yavaş yakınlaşma, "punch-in", sürekli tek hareket | autoae (1, 2, 6) | GSAP `scale`+`x/y` ile kök kapta; sahne başına bir hareket belirteci | Düşük |
| 4 | Ses efekti kenetleme: her kesmede kısa "whoosh/pop", yazı belirmede "tık" | genel; golf hesabı sesle senkron poz | Ücretsiz efekt seti (lisans kontrolü) + kesme zamanından ffmpeg amix | Orta |
| 5 | Maskot: poz-PNG seti veya Three.js düşük poligon karakter, 5-8 poz, kanca/ara/ödül rolü | golf hesabı, ashutosh, agentpoly | Three.js karakteri poz başına PNG'ye render et, GSAP ile poz-poz geçiş, bekleme + iniş ezilmesi | Yüksek |
| 6 | Güvenli bölge: metin alt %20 ve sağ %15 dışı | golf hesabı | `tema.ts` içine `guvenli_alan` belirteci, doğrulama testi | Düşük |
| 7 | Sabit seri kimliği: başlık kalıbı + numara + sonuç vaadi + sabit bitiş | Fireship, SME | Fişe `seri` ve `bolum_no`; kapak ve açılış şablonu buradan | Düşük |
| 8 | Yazılan adres çubuğu / parlayan belge / ilerleme diyagramı (adım numarası) | autoae 10, 11 | "Kopyala-kullan" videolarında istemin yazılışı daktilo + ilerleme düğümleri | Orta |
| 9 | Kod/ekran kaydı: fare imleci, tıklama dalgası, ekran kaydında hızlandırma etiketi | autoae 7 | Gerçek sonuç ekran kaydı (ücretsiz araç çıktısı) sahne tipi olarak | Orta |
| 10 | Enkod kuralları: 2 sn anahtar kare, hareketli grain yok, müzikle kesme (ritim BPM'den kesme listesi) | golf hesabı | ffmpeg `-g` ayarı; kütüphane müziğinden vuruş çıkarıp kesme anlarına yasla | Orta |

Not: HyperFrames sayfası GSAP+HTML'i, hazır "Hyper Effects" (kamera kaydı yakınlaşması, tepki satırı, çubuk grafik) ve kinetik tipografiyi listeliyor (hyperframes.heygen.com, 9 Ara 2026 çekim); Three.js/WebGL/ses-tepkili için sayfada ifade yok, ayrıca sınanmalı.

## 5. Üç seri önerisi (taslak, karar kullanıcının)
1. **"60 Saniyede Hazır İstem"**: Bölüm: 0-2 sn bitmiş sonuç; 2-10 sn sorun; 10-35 sn istemin yazılışı (daktilo) ve çıktı; 35-45 sn ekrandan kopyala; bitiş sonuç yine parlar + "Bölüm N". Maskot: kancada şaşırır, bitişte sevinir. Bölümler: (1) Haftalık plan istemi (2) E-posta cevabı istemi (3) Toplantı notu özeti (4) Fiyat teklifi taslağı (5) Reels fikir listesi.
2. **"Ücretsiz Araç Testi"**: Bölüm: ilk karede araç çıktısı; "bunu ücretsiz yaptım" vaadi; üç adım numara ilerleme diyagramı; sınır/dezavantaj (güven için); bitiş puan rozeti. Bölümler: (1) Ücretsiz görsel kapak aracı (2) Ücretsiz altyazı aracı (3) Ücretsiz ses temizleme (4) Ücretsiz sunum üretici (5) Ücretsiz özet çıkarıcı. Her bölümde ürün adı, çıktıyı doğruluyoruz.
3. **"Maskot Sorar"** (saf soru kalıbı, ashutosh/agentpoly yapısından): Karakter 1 cümlelik saf soru sorar; Claude'un cevabı ekranda yazılır; bitişte karakter tepki verir; 15-25 sn. Bölümler: (1) "Claude benim yerime e-postalarımı okuyabilir mi?" (2) "Claude ile pazarlama planı nasıl çıkar?" (3) "Müşteriye teklif nasıl hazırlanır?" (4) "Rakip analizi 5 dakikada olur mu?" (5) "İçerik takvimi tek istemde olur mu?" Sınır: cevap gerçek çıktı olmalı, uydurma sonuç yok.

## Takılanlar / sınırlar
- Instagram/TikTok doğrudan açılmadı; The Drum 25 Şub 2025 ve Fast Company 91313082 sayfaları alınamadı (boş/403); Riley Brown ve Jeff Su için teknik kaynak yok.
- Postiz, AutoAE, CreatorFlow ticari sahiplidir; sayılar sahibinin beyanı, doğrulanmadı (J1: yüksek güven yok).
- Öneri: karar vermeden önce elle 5 hesabın en çok izlenen 3'er reel'i izlenip kare kare not alınsın (kullanıcı veya girişli oturum).
