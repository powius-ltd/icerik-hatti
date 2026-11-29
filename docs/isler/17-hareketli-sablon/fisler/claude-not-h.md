---
fis_id: claude-not-h-01
kaynak:
  tur: metin
  dosya: docs/isler/16-haftalik-hat/SPEC.md
hesap: varsayilan
gorsel_yon: karma
fis_onay: evet
paylasim_onay: hayir
durum: taslak
# Hareketli şablon denemesi (IHT-17): sahne metinleri claude-not.md ile birebir aynı (ses önbelleği). Kaynak (doğrulama 27 Kas): code.claude.com/docs/en/memory — "Claude reads them at the start of every session"; proje ./CLAUDE.md "Team members via source control", ~/.claude/CLAUDE.md "Only you (all projects)"; "Run /init to generate a starting CLAUDE.md automatically"; "target under 200 lines per CLAUDE.md file. Longer files consume more context and reduce adherence"; "Use 2-space indentation" instead of "Format code properly" (somut örnek; videodaki örnek bizim uyarlamamız); "Claude treats CLAUDE.md files and auto memory as context. They aren't enforced configuration." Konu kullanıcı seçimi 27 Kas. Komut ekranda yok, yalnız açıklamada. Repo yok, CTA SEMİNER.
sahneler:
- {no: 1, basSn: 0, sonSn: 6, tur: metin-karti, ekranYazisi: "Her oturum sıfırdan", konum: ust, broll: yok, metin: "Claude Code her oturuma sıfırdan başlıyor. Projeni her seferinde baştan anlatma.", hareket: {kalip: kanca, baslik: "Her oturum *sıfırdan*", istem: "CLAUDE.md'ye ekle: her dosya tek iş yapsın.", istemKelime: 5, sonuc: {baslik: "CLAUDE.md", bolumler: [Kurallar, Komutlar, Klasör düzeni]}, sonucKelime: 9}}
- {no: 2, basSn: 6, sonSn: 12, tur: metin-karti, ekranYazisi: "Çözüm tek dosya", konum: ust, broll: yok, metin: "Çözüm tek dosya: CLAUDE.md. Proje klasörüne koyarsın, Claude her oturumun başında okur.", hareket: {kalip: satirlar, baslik: "Çözüm *tek* dosya", satirlar: [{baslik: "CLAUDE.md", alt: "tek not dosyası", kelime: 3, sec: true}, {baslik: "Proje klasörü", alt: "ana dizine koy", kelime: 5}, {baslik: "Her oturum başı", alt: "Claude okur", kelime: 9}]}}
- {no: 3, basSn: 12, sonSn: 18, tur: metin-karti, ekranYazisi: "İçine ne yazılır", konum: ust, broll: yok, metin: "İçine her oturumda bilmesi gerekenleri yaz: kurallar, komutlar, klasör düzeni.", hareket: {kalip: satirlar, baslik: "İçine *ne* yazılır", satirlar: [{baslik: "Kurallar", kelime: 6}, {baslik: "Komutlar", kelime: 7}, {baslik: "Klasör düzeni", kelime: 8, sec: true}]}}
- {no: 4, basSn: 18, sonSn: 24, tur: metin-karti, ekranYazisi: "Somut yaz", konum: ust, broll: yok, metin: "Somut yaz. Düzenli tut değil; her dosya tek iş yapsın de.", hareket: {kalip: istem, baslik: "*Somut* yaz", metin: "Düzenli tut yerine: [[her dosya tek iş yapsın]]", kelime: 2, damga: "SOMUT YAZ", damgaKelime: 7}}
- {no: 5, basSn: 24, sonSn: 31, tur: metin-karti, ekranYazisi: "Kısa tut", konum: ust, broll: yok, metin: "Kısa tut. Belge iki yüz satırın altını öneriyor; uzadıkça daha az uyuyor.", hareket: {kalip: dev, metin: "Kısa tut: *200 satır* altı", kelimeler: [0, 1, 4, 5, 6]}}
- {no: 6, basSn: 31, sonSn: 38, tur: metin-karti, ekranYazisi: "Bilmen gereken", konum: ust, broll: yok, metin: "Bilmen gereken: bu bir kural değil, not. Claude çoğu zaman uyar ama garanti değil.", hareket: {kalip: satirlar, baslik: "Bilmen *gereken*", satirlar: [{baslik: "Kural değil, not", kelime: 4}, {baslik: "Çoğu zaman uyar", kelime: 8}, {baslik: "Garanti yok", kelime: 12, sec: true}]}}
- {no: 7, basSn: 38, sonSn: 47, tur: metin-karti, ekranYazisi: "SEMİNER", konum: ust, broll: yok, metin: "Kaydet, bugün kendi notunu yaz. Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.", hareket: {kalip: kapanis, baslik: "Önce *kaydet*, sonra yaz", ust: "YORUMLARA YAZ", damga: "SEMİNER", kelime: 10}}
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
