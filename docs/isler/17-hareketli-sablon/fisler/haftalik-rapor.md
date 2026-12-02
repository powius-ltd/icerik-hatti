---
fis_id: haftalik-rapor-01
kaynak:
  tur: metin
  dosya: docs/isler/17-hareketli-sablon/SPEC.md
hesap: varsayilan
gorsel_yon: karma
fis_onay: evet
paylasim_onay: evet
durum: taslak
# Konu kullanıcı seçimi 2 Ara (kopyala-kullan, 15:00 slotu). Rakam/iddia yok; istem bizim. Repo yok, CTA SEMİNER.
sahneler:
- {no: 1, basSn: 0, sonSn: 6, tur: metin-karti, ekranYazisi: "Raporu sıfırdan yazma", konum: ust, broll: yok, metin: "Haftalık raporu sıfırdan yazma. Dağınık notlarını yapıştır, Claude tek sayfa rapor çıkarsın.", hareket: {"kalip": "kanca", "baslik": "Raporu *sıfırdan* yazma", "istem": "Bu notlardan tek sayfa haftalık rapor yaz: bitenler, sürenler, engeller.", "istemKelime": 4, "sonuc": {"baslik": "Haftalık rapor", "bolumler": ["Bitenler", "Sürenler", "Engeller", "Gelecek hafta"]}, "sonucKelime": 7}}
- {no: 2, basSn: 6, sonSn: 11, tur: metin-karti, ekranYazisi: "Dağınık notlar yeter", konum: ust, broll: yok, metin: "Ne yapıştırırsın: toplantı notları, mesajlar, yarım kalan listeler.", hareket: {"kalip": "satirlar", "baslik": "*Dağınık* olsun, sorun yok", "satirlar": [{"baslik": "Toplantı notları", "kelime": 2}, {"baslik": "Mesajlar", "kelime": 4}, {"baslik": "Yarım listeler", "kelime": 5, "sec": true}]}}
- {no: 3, basSn: 11, sonSn: 20, tur: metin-karti, ekranYazisi: "İstem şu", konum: ust, broll: yok, metin: "İstem şu: bu notlardan tek sayfa haftalık rapor yaz. Bitenler, sürenler ve engeller ayrı başlık olsun. Sonda gelecek haftanın üç önceliğini yaz.", hareket: {"kalip": "istem", "baslik": "İstem *şu*", "metin": "Bu notlardan [[tek sayfa]] haftalık rapor yaz. [[Bitenler, sürenler, engeller]] ayrı başlık olsun. Sonda [[gelecek haftanın 3 önceliğini]] yaz.", "kelime": 2, "damga": "KOPYALA ↓", "damgaKelime": 18}}
- {no: 4, basSn: 20, sonSn: 26, tur: metin-karti, ekranYazisi: "Bilmen gereken", konum: ust, broll: yok, metin: "Bilmen gereken: notta olmayanı Claude'a ekletme. Rakamları ve isimleri göndermeden önce kontrol et.", hareket: {"kalip": "satirlar", "baslik": "Bilmen *gereken*", "satirlar": [{"baslik": "Notta olmayan eklenmesin", "alt": "Claude uydurmasın", "kelime": 2, "sec": true}, {"baslik": "Rakam ve isimleri kontrol et", "kelime": 6}]}}
- {no: 5, basSn: 26, sonSn: 34, tur: metin-karti, ekranYazisi: "SEMİNER", konum: ust, broll: yok, metin: "Kaydet, cuma günü dene. Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.", hareket: {"kalip": "kapanis", "baslik": "Önce *kaydet*, cuma dene", "ust": "YORUMLARA YAZ", "damga": "SEMİNER", "kelime": 9}}
aciklama_taslagi: |-
  Haftalık raporu sıfırdan yazma. Dağınık notlarını yapıştır, Claude tek sayfa rapor çıkarsın. 👇

  Yapıştır: toplantı notları, mesajlar, yarım kalan listeler.

  İstem:
  "Bu notlardan tek sayfa haftalık rapor yaz. Bitenler, sürenler ve engeller ayrı başlık olsun. Sonda gelecek haftanın 3 önceliğini yaz."

  Bilmen gereken: notta olmayanı Claude'a ekletme; rakamları ve isimleri göndermeden önce kontrol et.

  Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.

  #yapayzeka #Claude #istem #verimlilik #seminer
---
