---
fis_id: claude-not-01
kaynak:
  tur: metin
  dosya: docs/isler/16-haftalik-hat/SPEC.md
hesap: varsayilan
gorsel_yon: karma
fis_onay: evet
paylasim_onay: hayir
durum: taslak
# Kaynak (doğrulama 27 Kas): code.claude.com/docs/en/memory — "Claude reads them at the start of every session"; proje ./CLAUDE.md "Team members via source control", ~/.claude/CLAUDE.md "Only you (all projects)"; "Run /init to generate a starting CLAUDE.md automatically"; "target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence"; "Use 2-space indentation" instead of "Format code properly" (somut örnek; videodaki örnek bizim uyarlamamız); "Claude treats CLAUDE.md files and auto memory as context. They aren't enforced configuration." Konu kullanıcı seçimi 27 Kas. Komut ekranda yok, yalnız açıklamada. Repo yok, CTA SEMİNER.
sahneler:
- {no: 1, basSn: 0, sonSn: 6, tur: metin-karti, ekranYazisi: "Her oturum sıfırdan", konum: ust, broll: yok, metin: "Claude Code her oturuma sıfırdan başlıyor. Projeni her seferinde baştan anlatma.", sablon: {kalip: gazete, baslik: "Her oturum *sıfırdan*", svg: sifir.svg, adimlar: [{hedef: bos, kelime: 2, hareket: belir}, {hedef: soru, kelime: 4, hareket: dus}]}}
- {no: 2, basSn: 6, sonSn: 12, tur: metin-karti, ekranYazisi: "Çözüm tek dosya", konum: ust, broll: yok, metin: "Çözüm tek dosya: CLAUDE.md. Proje klasörüne koyarsın, Claude her oturumun başında okur.", sablon: {kalip: gazete, baslik: "Çözüm *tek* dosya", svg: dosya.svg, adimlar: [{hedef: dosya, kelime: 3, hareket: belir}, {hedef: oku, kelime: 8, hareket: belir}]}}
- {no: 3, basSn: 12, sonSn: 18, tur: metin-karti, ekranYazisi: "İçine ne yazılır", konum: ust, broll: yok, metin: "İçine her oturumda bilmesi gerekenleri yaz: kurallar, komutlar, klasör düzeni.", sablon: {kalip: gazete, baslik: "İçine *ne* yazılır", svg: icerik.svg, adimlar: [{hedef: k1, kelime: 6, hareket: belir}, {hedef: k2, kelime: 7, hareket: belir}, {hedef: k3, kelime: 8, hareket: belir}]}}
- {no: 4, basSn: 18, sonSn: 24, tur: metin-karti, ekranYazisi: "Somut yaz", konum: ust, broll: yok, metin: "Somut yaz. Düzenli tut değil; her dosya tek iş yapsın de.", sablon: {kalip: gazete, baslik: "*Somut* yaz", svg: somut.svg, adimlar: [{hedef: kotu, kelime: 2, hareket: belir}, {hedef: carpi, kelime: 4, hareket: belir}, {hedef: iyi, kelime: 5, hareket: belir}]}}
- {no: 5, basSn: 24, sonSn: 31, tur: metin-karti, ekranYazisi: "Kısa tut", konum: ust, broll: yok, metin: "Kısa tut. Belge iki yüz satırın altını öneriyor; uzadıkça daha az uyuyor.", sablon: {kalip: gazete, baslik: "*Kısa* tut", svg: kisa.svg, adimlar: [{hedef: iyi, kelime: 2, hareket: belir}, {hedef: sayi, kelime: 3, hareket: say, deger: 200}, {hedef: uzun, kelime: 8, hareket: belir}]}}
- {no: 6, basSn: 31, sonSn: 38, tur: metin-karti, ekranYazisi: "Bilmen gereken", konum: ust, broll: yok, metin: "Bilmen gereken: bu bir kural değil, not. Claude çoğu zaman uyar ama garanti değil.", sablon: {kalip: gazete, baslik: "Bilmen *gereken*", svg: not.svg, adimlar: [{hedef: kilit, kelime: 4, hareket: belir}, {hedef: carpi, kelime: 5, hareket: belir}, {hedef: notk, kelime: 6, hareket: dus}]}}
- {no: 7, basSn: 38, sonSn: 47, tur: metin-karti, ekranYazisi: "SEMİNER", konum: ust, broll: yok, metin: "Kaydet, bugün kendi notunu yaz. Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.", sablon: {kalip: kapanis, baslik: "Önce *kaydet*, sonra yaz", ust: "YORUMLARA YAZ", damga: "SEMİNER", adimlar: [{hedef: y, kelime: 10, hareket: belir}]}}
aciklama_taslagi: |-
  Claude Code her oturuma sıfırdan başlıyor. Projeni her seferinde baştan anlatma. 👇

  Çözüm: CLAUDE.md
  • Proje klasörüne konan tek not dosyası; Claude her oturumun başında okur
  • İçine: kurallar, sık kullandığın komutlar, klasör düzeni
  • Somut yaz: "düzenli tut" değil, "her dosya tek iş yapsın"
  • Kısa tut: belge dosya başına 200 satırın altını öneriyor; uzadıkça daha az uyuyor

  Nasıl başlarım: Claude Code'da /init yaz, projeni tarayıp ilk taslağı kendisi çıkarır. Tüm projelerin için geçerli notlar ~/.claude/CLAUDE.md dosyasına.

  Bilmen gereken: CLAUDE.md bir kural değil, not. Claude çoğu zaman uyar ama garanti değil. Claude ücretli; dosya her oturumda bağlamda yer tutar.

  Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.

  #yapayzeka #ClaudeCode #Claude #verimlilik #seminer
---
