---
fis_id: model-mutfak-01
kaynak:
  tur: metin
  dosya: docs/isler/16-haftalik-hat/SPEC.md
hesap: varsayilan
gorsel_yon: karma
fis_onay: evet
paylasim_onay: hayir
durum: taslak
# Kaynak: code.claude.com/docs/en/model-config ve /sub-agents (doğrulama 17 Kas). Takma ad tablosu: haiku "fast and efficient Haiku model for simple tasks", sonnet "daily coding tasks", opus "complex reasoning tasks", fable "hardest and longest-running tasks", opusplan "uses opus during plan mode, then switches to sonnet for execution". Alt ajan: frontmatter model alanı sonnet/opus/haiku/fable/inherit alır; /model değişimi modeli miras alan alt ajanlara da geçer. "Arama, özet" Haiku için örnek (belgede "simple tasks"). "Büyük model kotandan daha çok yer" genel kullanım bilgisi, rakam verilmedi. Komut (/model) ekranda yok, yalnız açıklamada. Fikir: instagram.com/p/DfhdW3cMmOD (@donimas, 15 Kas taraması); kare/ses kullanılmadı, Codex ve diğer markalar alınmadı.
sahneler:
- {no: 1, basSn: 0, sonSn: 6, tur: metin-karti, ekranYazisi: "Her işi baş aşçıya yaptırma", konum: ust, broll: yok, metin: "Claude'da her işi baş aşçıya yaptırma. Mutfakta dört aşçın var.", sablon: {kalip: gazete, baslik: "Her işi *baş aşçıya* yaptırma", svg: mutfak.svg, adimlar: [{hedef: bas, kelime: 0, hareket: belir}, {hedef: dort, kelime: 6, hareket: belir}]}}
- {no: 2, basSn: 6, sonSn: 12, tur: metin-karti, ekranYazisi: "Haiku: basit işler", konum: ust, broll: yok, metin: "Haiku basit işlerin aşçısı. Hızlı ve verimli; arama, özet gibi işler.", sablon: {kalip: rakam, baslik: "*Haiku*: basit işler", satirlar: [{baslik: "Haiku", alt: "basit işlerin aşçısı", kelime: 0}, {baslik: "Hızlı ve verimli", kelime: 4}, {baslik: "Arama, özet", alt: "gibi küçük işler", kelime: 7, sec: true}]}}
- {no: 3, basSn: 12, sonSn: 21, tur: metin-karti, ekranYazisi: "Her işe kendi aşçısı", konum: ust, broll: yok, metin: "Sonnet günlük kodlamanın aşçısı. Opus karmaşık akıl yürütme ister. Fable en zor ve en uzun işler için.", sablon: {kalip: rakam, baslik: "Her işe *kendi* aşçısı", satirlar: [{baslik: "Sonnet", alt: "günlük kodlama", kelime: 0}, {baslik: "Opus", alt: "karmaşık akıl yürütme", kelime: 4}, {baslik: "Fable", alt: "en zor, en uzun işler", kelime: 9, sec: true}]}}
- {no: 4, basSn: 21, sonSn: 27, tur: metin-karti, ekranYazisi: "Hazır ayar: opusplan", konum: ust, broll: yok, metin: "Hazır bir ayar da var: opusplan. Planı Opus yapar, uygulamayı Sonnet.", sablon: {kalip: gazete, baslik: "Hazır ayar: *opusplan*", svg: plan.svg, adimlar: [{hedef: plan, kelime: 6, hareket: belir}, {hedef: uygula, kelime: 9, hareket: belir}]}}
- {no: 5, basSn: 27, sonSn: 33, tur: metin-karti, ekranYazisi: "Yardımcı ajanlara ayrı model", konum: ust, broll: yok, metin: "Yardımcı ajanlara da ayrı model verebilirsin. Vermezsen genelde ana sohbetin modelini alırlar.", sablon: {kalip: rakam, baslik: "Ajanlara *ayrı* model", satirlar: [{baslik: "Yardımcı ajanlar", kelime: 0}, {baslik: "Ayrı model verebilirsin", kelime: 3}, {baslik: "Vermezsen", alt: "genelde ana sohbetinkini alır", kelime: 6, sec: true}]}}
- {no: 6, basSn: 33, sonSn: 39, tur: metin-karti, ekranYazisi: "Bilmen gereken", konum: ust, broll: yok, metin: "Bilmen gereken: Claude ücretli, büyük model kotandan daha çok yer. Modeli model seçiciden değiştir.", sablon: {kalip: rakam, baslik: "Bilmen *gereken*", satirlar: [{baslik: "Claude ücretli", kelime: 2}, {baslik: "Büyük model", alt: "kotandan daha çok yer", kelime: 4}, {baslik: "Model seçiciden değiştir", alt: "Claude Code'da", kelime: 10, sec: true}]}}
- {no: 7, basSn: 39, sonSn: 45, tur: metin-karti, ekranYazisi: "SEMİNER", konum: ust, broll: yok, metin: "Kaydet, dene. Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.", sablon: {kalip: kapanis, baslik: "Önce *kaydet*, sonra dene", ust: "YORUMLARA YAZ", damga: "SEMİNER", adimlar: [{hedef: y, kelime: 7, hareket: belir}]}}
aciklama_taslagi: |-
  Claude'da her işi baş aşçıya yaptırma. Mutfakta dört aşçın var. 👇

  Claude Code'un kendi belgelerine göre:
  • Haiku: basit işler, hızlı ve verimli
  • Sonnet: günlük kodlama
  • Opus: karmaşık akıl yürütme
  • Fable: en zor ve en uzun işler
  • opusplan: planı Opus yapar, uygulamayı Sonnet

  Nasıl: Claude Code'da /model yaz, listeden seç. Yardımcı ajanlarına da tanımında ayrı model verebilirsin.

  Bilmen gereken: Claude ücretli; büyük model kotandan daha çok yer. Hangi modelin açık olduğu hesabına ve planına göre değişebilir.

  Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.

  #yapayzeka #ClaudeCode #Claude #verimlilik #seminer
---
