BİTTİ-ENDİŞELİ
# Saatlik GPU kiralama fiyatları · 2026-12-16 · dal: pazar/teknik
## Sana düşen
- Ana cevap: aç-koş-kapat için 1) RunPod (L40S 1,09 $/sa veya RTX PRO 6000 2,69 $/sa + network volume) 2) Hostinger L40S 1,00 $/sa (en ucuz sabit liste fiyatı, ama kalıcı disk yok, her açılışta 50-80 GB yeniden iner).
- Güven: orta. Fiyatlar sayfadan okundu (WebFetch özeti, ham metin değil); Vast.ai canlı fiyatı sayfadan alınamadı (pazar yeri), yalnız ikincil özet var; RTX 5060 Ti hiçbir sağlayıcıda bulunamadı.
- Sana düşen: Hostinger'da vCPU/RAM/disk panelde deployment ekranında görünür (sayfada yok), açmadan bakamadım (hesap yasak). Türkiye'den kart ödemesi hiçbir sağlayıcı için doğrulanamadı; küçük ($10) deneme yüklemesi öneririm.
## Cevap ve karar
Kararını bekleyen: sağlayıcı seçimi (RunPod mu Hostinger mı). Beklemeden yapılabilecek: RunPod'da 100 GB network volume ($9/ay) ile model önbelleği kurmak.
[KARAR: öneri RunPod + L40S varsayıldı; modelin 48 GB'a sığmaması halinde RTX PRO 6000 (96 GB)]. Maliyet örneği (5 saatlik koşu): RunPod L40S ~5,5 $ + volume 9 $/ay; Hostinger L40S 5,0 $ (saat yukarı yuvarlanır) + her seferinde indirme süresi de faturalanır.
## Tablo (on-demand, $/saat, erişim 2026-12-16 hariç belirtilen)
| Sağlayıcı | Kart | VRAM | Sistem RAM | $/sa | Faturalama | Durdurulmuş makine ücreti | Ön ödeme/iade | Stok notu |
|---|---|---|---|---|---|---|---|---|
| Hostinger | RTX 4090 | 24 | sayfada yok | 0,42 | saat (yukarı yuvarlar) | durdurma yok; yalnız silinir, kalıcı disk yok | kredi iadesiz | "bölgeye göre değişir" |
| Hostinger | RTX 5090 | 32 | yok | 0,66 | saat | aynı | aynı | aynı |
| Hostinger | L40S | 48 | yok | 1,00 | saat | aynı | aynı | aynı |
| Hostinger | RTX PRO 6000 | 96 | yok | 0,73 | saat | aynı | aynı | aynı |
| Hostinger | A100 | 80 | yok | 1,61 | saat | aynı | aynı | aynı |
| Hostinger | H200 141GB / B200 192GB | - | yok | 3,58 / 7,97 | saat | aynı | aynı | aynı |
| RunPod (Secure) | RTX 4090 | 24 | 41 GB (6 vCPU) | 0,89 | saniye | volume 0,20 $/GB/ay (idle); network volume 0,09 $/GB/ay | kredi iadesiz | - |
| RunPod | RTX 5090 | 32 | 35 GB (9 vCPU) | 1,39 | saniye | aynı | aynı | - |
| RunPod | L40S | 48 | 94 GB (16 vCPU) | 1,09 | saniye | aynı | aynı | - |
| RunPod | RTX A6000 | 48 | 50 GB (9 vCPU) | 0,69 | saniye | aynı | aynı | - |
| RunPod | RTX 6000 Ada | 48 | 167 GB (10 vCPU) | 1,09 | saniye | aynı | aynı | - |
| RunPod | RTX PRO 6000 | 96 | 188 GB (16 vCPU) | 2,69 | saniye | aynı | aynı | - |
| RunPod | A100 80GB PCIe / SXM | 80 | 117 / 125 GB | 2,09 / 2,19 | saniye | aynı | aynı | - |
| RunPod | H100 80GB PCIe / SXM | 80 | 188 / 125 GB | 2,89 / 4,39 | saniye | aynı | aynı | - |
| Vast.ai (pazar yeri, ikincil özet 16 Kas-1 Ara) | RTX 4090 | 24 | host'a bağlı | "en ucuz" 0,27 | saniye | durdurulunca depolama sürer (daha yüksek), silmek gerekir | kullanılmamış kart kredisi çoğu zaman iade (destek), kripto iadesiz | host'a göre |
| Vast.ai | RTX 5090 | 32 | host'a bağlı | 0,21-0,37 en ucuz; tipik 0,63-0,68 | saniye | aynı | aynı | aynı |
| Vast.ai | L40S | 48 | host'a bağlı | 0,47 en ucuz; medyan 0,80 | saniye | aynı | aynı | aynı |
| Vast.ai | H100 SXM | 80 | host'a bağlı | 1,73 en ucuz; tipik 1,92 | saniye | aynı | aynı | aynı |
| Lambda | RTX A6000 (1x) | 48 | 100 GiB (14 vCPU, 512 GiB SSD) | 1,09 | sayfada yok | sayfada yok | sayfada yok | - |
| Lambda | A100 80GB | 80 | 1800 GiB (yalnız 8x HGX) | 3,19/GPU | - | - | - | tek GPU 80GB yok |
| Lambda | H100 PCIe 80GB (1x) | 80 | 225 GiB | 3,79 | - | - | - | - |
| Verda (DataCrunch) | RTX A6000 | 48 | 60 GB (10 vCPU) | 0,951 | sayfada yok | NVMe 0,20 $/GiB/ay | sayfada yok | - |
| Verda | RTX 6000 Ada | 48 | 60 GB | 1,722 | - | aynı | - | - |
| Verda | L40S | 48 | 60 GB (20 vCPU) | 1,958 | - | aynı | - | - |
| Verda | RTX PRO 6000 | 96 | 90 GB (30 vCPU) | 3,149 | - | aynı | - | - |
| Verda | A100 SXM4 80GB | 80 | 120 GB | 2,584 | - | aynı | - | - |
| Verda | H100 SXM5 80GB | 80 | 120-170 GB | 5,619 | - | aynı | - | - |
| DigitalOcean (Paperspace'in sahibi) | RTX 6000 Ada | 48 | yok | 1,57 | saniye, min 5 dk | kapalıyken de faturalanır (kaynak ayrılır), silmek gerekir | sayfada yok | - |
| DigitalOcean | L40S | 48 | yok | 1,57 | aynı | aynı | - | - |
| DigitalOcean | H100 | 80 | yok | 4,41 | aynı | aynı | - | - |
| Lightning AI (TensorDock devraldı) | L40S / H100 | 48 / 80 | yok | 2,97-4,21 (grup belirsiz) / 5,82 | saniye | 0,10 $/GB/ay; 10 GB ücretsiz | kredi 12 ayda sona erer | - |
| Hetzner GPU | RTX PRO 6000 Max-Q (GEX131) | 96 | 256 GB | ~1,42 €/sa ya da 889 €/ay + 159 € kurulum (yalnız arama özeti, kanıt değil işaret; URL makineden çözülmedi, kaynaktan düşürüldü) | aylık/saatlik sunucu | her zaman ücretli | - | saatlik kiralama bulgusu zayıf |
Hücre "yok" = sayfada yazmıyor, uydurulmadı. RTX 5060 Ti 16GB: Hostinger, RunPod, Verda, Lambda, DO sayfalarında yok (bulunamadı; Vast'ta olabilir, bakılmadı). 4090/5090/L40S Lambda'da yok; Verda'da 4090/5090 yok.
## Bulgular
- Hostinger L40S VAR: 1,00 $/sa, 48 GB, saatlik, saat yukarı yuvarlanır; tam paket listesi yukarıdaki 7 satır (B200, H200, A100, L40S, PRO 6000, 5090, 4090). vCPU/RAM/disk sayfada yok. Güven: sayfa+destek özeti, orta. Kök: özgün.
- Hostinger GPU durdurulamaz, yalnız silinir; kalıcı depolama ve yedek yok; kredi bakiyesi 0 olunca örnek anında silinir; GPU/AI kredisi iadesiz. Kaynak: destek sayfası arama özeti (okunmadı), "tek kaynak". Sonuç: model indirmesi her açılışta tekrarlanır.
- RunPod: saniye faturalama + network volume ile modeller kalıcı; en uygun "açık-kapalı" yapı. Kredi iadesiz (arama özeti, üçüncül + resmi doküman bağlantısı).
- En ucuz birim fiyat: Vast.ai (L40S ~0,47-0,80) ama host'a bağlı, 50-80 GB indirme/stok belirsiz; fiyat bu koşuda canlı okunamadı.
- Türkiye ödeme kısıtı: hiçbir kaynakta bulunamadı (3 ifade denendi); "bulunamadı" kayıtlı bulgu, güvence değil.
## Çelişkiler ve karşı hipotez
Hetzner GEX131 fiyatı 889 €/ay ve 1.499 €/ay arasında çelişkili göründü; Hetzner'in kendi basın metnine güvenildi, ama açılmadı. Vast iade metinleri tutarsız (docs ikisini söylüyor); resmi doküman destek sohbetine yönlendiriyor. Hostinger "saat yuvarlama" tek sayfadan.
## Ne değişti
İlk kapsam.
## Ne alıyoruz
Al: RunPod + network volume; Hostinger L40S yedek. Alma: Lambda (L40S/4090/5090 yok, tek GPU 80GB yok), Hetzner (aylık sunucu mantığı), DO (kapalıyken de ücret).
## Sınırlar
Vast canlı fiyat sayfası yüklenmedi; Hetzner matrix sayfası zaman aşımı; Hostinger destek sayfaları yalnız arama özeti; WebFetch özetleri ham metin değil (okuma düzeyi "özet"). TensorDock artık Lightning AI. Paperspace=DigitalOcean. 5060 Ti bulunamadı. Hostinger vCPU/RAM/disk yok. 2 fiyatın yaşı: sayfalar canlı, erişim 2026-12-16.
## Arama kaydı
~24 çağrı (tavan). Kaynaklar (erişim 2026-12-16, düzey: özet):
- https://www.hostinger.com/gpu-hosting
- https://www.hostinger.com/support/how-to-manage-billing-and-credits-for-your-hostinger-gpu-instance/
- https://www.runpod.io/pricing
- https://docs.runpod.io/references/billing-information
- https://docs.vast.ai/documentation/instances/pricing
- https://docs.vast.ai/guides/reference/billing.md
- https://vast.ai/article/how-much-does-it-cost-to-rent-a-gpu-in-the-cloud-live-pricing-guide
- https://markaicode.com/pricing/vast-ai-pricing/
- https://aliteq.com/vast-ai-pricing
- https://lambda.com/pricing
- https://verda.com/pricing
- https://www.digitalocean.com/pricing/gpu-droplets
- https://lightning.ai/pricing

## URL denetim çıktısı (ilk koşu; Hetzner 2 URL çözülmedi, hiç açılmadığı için kaynaklardan düşürüldü)
|---|---|---|---|---|
| 1 | https://aliteq.com/vast-ai-pricing | 200 | - | tamam |
| 2 | https://docs.runpod.io/references/billing-information | 200 | - | tamam |
| 3 | https://docs.vast.ai/documentation/instances/pricing | 200 | - | tamam |
| 4 | https://docs.vast.ai/guides/reference/billing.md | 200 | - | tamam |
| 5 | https://lambda.com/pricing | 200 | - | tamam |
| 6 | https://lightning.ai/pricing | 200 | - | tamam |
| 7 | https://markaicode.com/pricing/vast-ai-pricing/ | 200 | - | tamam |
| 8 | https://vast.ai/article/how-much-does-it-cost-to-rent-a-gpu-in-the-cloud-live-pricing-guide | 200 | - | tamam |
| 9 | https://verda.com/pricing | 200 | - | tamam |
| 10 | https://www.digitalocean.com/pricing/gpu-droplets | 200 | - | tamam |
| 11 | https://www.hetzner.com/dedicated-rootserver/gex131 | 000 | 000/UA 000 | ÇÖZÜLMEDİ |
| 12 | https://www.hetzner.com/pressroom/new-gex131/ | 000 | 000/UA 000 | ÇÖZÜLMEDİ |
| 13 | https://www.hostinger.com/gpu-hosting | 200 | - | tamam |
| 14 | https://www.hostinger.com/support/how-to-manage-billing-and-credits-for-your-hostinger-gpu-instance/ | 200 | - | tamam |
| 15 | https://www.runpod.io/pricing | 200 | - | tamam |
toplam: 15 URL, sorunlu: 2
not: açılıyor ≠ iddiayı destekliyor (F3)
not: makineden açılmayan ama WebFetch/tarayıcıyla okunmuş kaynak düşmez, Sınırlar'a yazılır (F4 ek)
