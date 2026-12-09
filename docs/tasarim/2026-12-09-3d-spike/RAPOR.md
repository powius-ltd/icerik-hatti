# IHT-18 spike: Three.js maskot, HyperFrames 0.8.158

**BİTTİ** — Three.js sahnesi HF ile kare-kare, deterministik render ediliyor.

## Kanıt
- `index.html` (1080x1920, 5 sn, 30 fps = 150 kare), `check` geçti (0 hata; 4 uyarı = "GPU stall ReadPixels", zararsız). `spike.mp4` 1,1 MB; kareler `kare-0.5/2/4.5.png`.
- Determinizm: aynı sayfa iki kez render edildi, mp4 dosyaları bayt bayt aynı (`cmp`), kare md5 listesi aynı.
- WebGL: HF'nin `browserGpuMode` probu "software" dedi, yine de sahne açıldı (SwiftShader). Chromium bayrağı gerekmedi, siyah kare yok.

## Zaman sürme yöntemi
- HF her kare için `window.__timelines["main"]` (duraklatılmış GSAP timeline) üzerinde seek eder (beginframe capture modu).
- Sahne `kare(t)` saf fonksiyonu; `tl.to({t:0},{t:5,ease:"none",onUpdate:()=>kare(obj.t)})` ile sürülür. rAF/Date/random yok. DOM başlık aynı timeline'da.
- Three.js yerelde: `vendor/three.cjs` (r170, MIT). `module.exports` shim'i ile `window.THREE`; CDN yok (GSAP hâlâ CDN'den, hattaki sayfalarla aynı; HF yerele çeker). Font: HF Poppins'i Google'dan çekip önbelleğe alıyor.
- `preserveDrawingBuffer:true`, `setPixelRatio(1)`.

## Süre ve yük
- `agir` kuyruğa girmedi (75 yok). Render 2m02 - 3m26 (2m16, 3m26, 2m02; fark makine yüküne bağlı). ~0,8-1,4 sn/kare, tek worker ~%100 tek çekirdek (user≈real), ~3 GB RAM ayrıldı.
- Karşılaştırma: 5 sn 3D = ~2-3,5 dk; 30 sn video ~12-20 dk olur (kare sayısıyla doğrusal).

## Sınırlar / tuzaklar
- Yazılım GL yavaş; karmaşık gölge/post-processing/yüksek poligon maliyeti ağır artar. Low-poly + flatShading rahat.
- Sayfa script'i IIFE içinde olmalı: HF sayfayı sarıyor, üst düzey `const top/clamp` çakıştı ("already declared").
- `scene.background` verilmezse zemin saf siyah (CSS `--zemin` görünmez); renkler `css()` ile CSS değişkeninden okunmalı.
- Sahne durumu yalnız `t`'ye bağlı olmalı (önceki kareden birikim yok), çünkü seek sırası garanti değil.
- Parçacık/rastgelelik gerekirse tohumlu PRNG (t'den bağımsız sabit dizi).

## Önerilen hat arayüzü (src/uret/render)
- Sahne türü `3d`: sahne modülü `kare(t, tema)` saf fonksiyonu + varlık listesi verir; hat sayfaya vendor'lı `three.cjs` ve IIFE şablonunu koyar, tek GSAP proxy tween'iyle sürer. Tema renkleri `tema.ts` belirteçlerinden CSS değişkeni olarak gelir, sahne `css()` ile okur.
- Yeni dış bağımlılık yok: three tek dosya `assets/vendor/three.cjs` (sürüm sabit, lisans yanında).
- Kabul ölçütü: (1) `check` 0 hata; (2) aynı girdiyle iki render kare md5 aynı; (3) t=0,5/2/4,5 karelerinde siyah/boş kare yok (ortalama parlaklık eşiği); (4) 5 sn 3D sahne `--workers 1` ile ≤ 4 dk, `agir --ram 3`; (5) sahne dosyasında `requestAnimationFrame`, `Date.now`, `Math.random` yok (lint/test).
- Fiş/onay akışı değişmez; render ücretsiz, yalnız CPU süresi.

## Ruling
Ruling: GSAP'ı CDN'den bıraktım — hattaki mevcut sayfalarla aynı, HF çözüyor — çevrimdışı ortamda ilk koşu başarısız olabilir (üretimde gsap'ı da vendor'lamak gerekebilir).
Ruling: mp4'ü commit'e dahil ettim — 1,1 MB (<10 MB) — gereksizse silinir.
