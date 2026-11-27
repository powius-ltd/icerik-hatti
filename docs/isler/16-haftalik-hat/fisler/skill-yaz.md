---
fis_id: skill-yaz-01
kaynak:
  tur: metin
  dosya: docs/isler/16-haftalik-hat/SPEC.md
hesap: varsayilan
gorsel_yon: karma
fis_onay: evet
paylasim_onay: hayir
durum: taslak
# Kaynak (doğrulama 27 Kas): code.claude.com/docs/en/skills — "Create a SKILL.md file with instructions, and Claude adds it to its toolkit"; description "helps Claude decide when to load the skill automatically"; "a skill's body loads only when it's used, so long reference material costs almost nothing until you need it"; "/skill-name" ile elle çağrı. support.claude.com/en/articles/12512180 — "Skills are available for users on Free, Pro, Max, Ultra, Team, and Enterprise plans. This feature requires code execution to be enabled"; Settings > Capabilities; yükleme Customize > Skills. Konu kullanıcı seçimi (27 Kas); önceki fişlerde yalnız hazır skill tanıtıldı. Tasarım: büyük çizim, az kart (kullanıcı 27 Kas). Repo yok, CTA SEMİNER.
sahneler:
- {no: 1, basSn: 0, sonSn: 6, tur: metin-karti, ekranYazisi: "Bir kere öğret, hep yapsın", konum: ust, broll: yok, metin: "Claude'a aynı şeyi her seferinde baştan anlatma. Bir kere öğret, hep yapsın.", sablon: {kalip: gazete, baslik: "Bir kere *öğret*, hep yapsın", svg: ogret.svg, adimlar: [{hedef: tekrar, kelime: 1, hareket: belir}, {hedef: defter, kelime: 7, hareket: dus}, {hedef: tik, kelime: 10, hareket: belir}]}}
- {no: 2, basSn: 6, sonSn: 11, tur: metin-karti, ekranYazisi: "Bunun adı: skill", konum: ust, broll: yok, metin: "Bunun adı skill. Bir klasör ve içinde tek talimat dosyası.", sablon: {kalip: gazete, baslik: "Bunun adı: *skill*", svg: klasor.svg, adimlar: [{hedef: klasor, kelime: 3, hareket: belir}, {hedef: sayfa, kelime: 7, hareket: kay, dy: 260}]}}
- {no: 3, basSn: 11, sonSn: 17, tur: metin-karti, ekranYazisi: "Başına kısa bir açıklama", konum: ust, broll: yok, metin: "Dosyanın başına kısa bir açıklama yazarsın: ne işe yarar, ne zaman kullanılır.", sablon: {kalip: gazete, baslik: "Başına kısa bir *açıklama*", svg: aciklama.svg, adimlar: [{hedef: etiket, kelime: 4, hareket: belir}, {hedef: s1, kelime: 6, hareket: belir}, {hedef: s2, kelime: 9, hareket: belir}]}}
- {no: 4, basSn: 17, sonSn: 22, tur: metin-karti, ekranYazisi: "Claude kendisi açar", konum: ust, broll: yok, metin: "Claude bu açıklamayı okur. İş ona uyunca beceriyi kendisi açar.", sablon: {kalip: gazete, baslik: "Claude *kendisi* açar", svg: acar.svg, adimlar: [{hedef: oku, kelime: 2, hareket: belir}, {hedef: is, kelime: 4, hareket: belir}, {hedef: ok, kelime: 6, hareket: belir}, {hedef: kitap, kelime: 7, hareket: belir}]}}
- {no: 5, basSn: 22, sonSn: 29, tur: metin-karti, ekranYazisi: "Her işe ayrı skill", konum: ust, broll: yok, metin: "Teklif şablonun, rapor biçimin ayrı skill olur. Kullanmadıkların neredeyse yer kaplamaz.", sablon: {kalip: gazete, baslik: "Her işe *ayrı* skill", svg: raf.svg, adimlar: [{hedef: k1, kelime: 0, hareket: dus}, {hedef: k2, kelime: 2, hareket: dus}, {hedef: k3, kelime: 4, hareket: dus}, {hedef: yer, kelime: 7, hareket: belir}]}}
- {no: 6, basSn: 29, sonSn: 36, tur: metin-karti, ekranYazisi: "Bilmen gereken", konum: ust, broll: yok, metin: "Bilmen gereken: skill ücretsiz planda da var. Ayarlardan kod çalıştırmayı açman gerekiyor.", sablon: {kalip: gazete, baslik: "Bilmen *gereken*", svg: ayar.svg, adimlar: [{hedef: etiket, kelime: 3, hareket: belir}, {hedef: ayarlar, kelime: 7, hareket: belir}, {hedef: acik, kelime: 10, hareket: belir}]}}
- {no: 7, basSn: 36, sonSn: 45, tur: metin-karti, ekranYazisi: "SEMİNER", konum: ust, broll: yok, metin: "Kaydet, ilk skill'ini bu hafta yaz. Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.", sablon: {kalip: kapanis, baslik: "Önce *kaydet*, sonra yaz", ust: "YORUMLARA YAZ", damga: "SEMİNER", adimlar: [{hedef: y, kelime: 11, hareket: belir}]}}
aciklama_taslagi: |-
  Claude'a aynı şeyi her seferinde baştan anlatma. Bir kere öğret, hep yapsın. 👇

  Skill nedir?
  • Bir klasör, içinde tek talimat dosyası (SKILL.md)
  • Dosyanın başında kısa açıklama: ne işe yarar, ne zaman kullanılır
  • Claude açıklamayı okur, iş uyunca beceriyi kendisi açar
  • Gövdesi yalnız kullanılınca yüklenir; kullanmadığın skill neredeyse yer kaplamaz

  Örnek: teklif şablonun, haftalık rapor biçimin, marka dilin. Her biri ayrı skill.

  Nasıl: Claude uygulamasında Ayarlar > Yetenekler'den kod çalıştırmayı aç, skill'ini Özelleştir > Skills bölümünden ekle. Claude Code'da /skill-adı yazarak elle de çağırabilirsin.

  Bilmen gereken: skill ücretsiz planda da var; kod çalıştırma açık olmalı. Kullanım sınırların planına göre değişir.

  Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.

  #yapayzeka #Claude #ClaudeCode #verimlilik #seminer
---
