---
fis_id: teklif-yaz-01
kaynak:
  tur: metin
  dosya: docs/isler/17-hareketli-sablon/SPEC.md
hesap: varsayilan
gorsel_yon: karma
fis_onay: evet
paylasim_onay: hayir
durum: taslak
# Konu kullanıcı seçimi 29 Kas (kopyala-kullan). Rakam/iddia yok; istem bizim. Repo yok, CTA SEMİNER.
sahneler:
- {no: 1, basSn: 0, sonSn: 6, tur: metin-karti, ekranYazisi: "Teklifi sıfırdan yazma", konum: ust, broll: yok, metin: "Müşteri teklifini sıfırdan yazma. Dört bilgiyi ver, Claude tek sayfa teklif çıkarsın.", hareket: {"kalip": "kanca", "baslik": "Teklifi *sıfırdan* yazma", "istem": "Şu bilgilerle tek sayfa teklif yaz: müşteri, iş, süre, fiyat.", "istemKelime": 1, "sonuc": {"baslik": "Teklif", "bolumler": ["Kapsam", "Takvim", "Fiyat", "Sonraki adım"]}, "sonucKelime": 7}}
- {no: 2, basSn: 6, sonSn: 11, tur: metin-karti, ekranYazisi: "Dört bilgi yeter", konum: ust, broll: yok, metin: "Dört bilgi: müşteri kim, iş ne, ne kadar sürer, fiyat ne.", hareket: {"kalip": "satirlar", "baslik": "*Dört* bilgi yeter", "satirlar": [{"baslik": "Müşteri kim", "kelime": 2}, {"baslik": "İş ne", "kelime": 4}, {"baslik": "Ne kadar sürer", "kelime": 6}, {"baslik": "Fiyat ne", "kelime": 9, "sec": true}]}}
- {no: 3, basSn: 11, sonSn: 20, tur: metin-karti, ekranYazisi: "İstem şu", konum: ust, broll: yok, metin: "İstem şu: bu bilgilerle tek sayfa teklif yaz. Kapsam, takvim ve fiyatı ayrı başlık yap. Sonda tek bir sonraki adım olsun.", hareket: {"kalip": "istem", "baslik": "İstem *şu*", "metin": "Bu bilgilerle [[tek sayfa]] teklif yaz. [[Kapsam, takvim, fiyat]] ayrı başlık olsun. Sonda [[tek bir sonraki adım]] yaz.", "kelime": 2, "damga": "KOPYALA ↓", "damgaKelime": 16}}
- {no: 4, basSn: 20, sonSn: 26, tur: metin-karti, ekranYazisi: "Bilmen gereken", konum: ust, broll: yok, metin: "Bilmen gereken: fiyatı Claude'a uydurtma, sen ver. Rakamları göndermeden önce kontrol et.", hareket: {"kalip": "satirlar", "baslik": "Bilmen *gereken*", "satirlar": [{"baslik": "Fiyatı sen ver", "alt": "Claude uydurmasın", "kelime": 2, "sec": true}, {"baslik": "Rakamları kontrol et", "kelime": 7}]}}
- {no: 5, basSn: 26, sonSn: 34, tur: metin-karti, ekranYazisi: "SEMİNER", konum: ust, broll: yok, metin: "Kaydet, bir sonraki teklifte dene. Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.", hareket: {"kalip": "kapanis", "baslik": "Önce *kaydet*, sonra dene", "ust": "YORUMLARA YAZ", "damga": "SEMİNER", "kelime": 10}}
aciklama_taslagi: |-
  Müşteri teklifini sıfırdan yazma. Dört bilgiyi ver, Claude tek sayfa teklif çıkarsın. 👇

  Ver: müşteri kim, iş ne, ne kadar sürer, fiyat ne.

  İstem:
  "Bu bilgilerle tek sayfa teklif yaz. Kapsam, takvim ve fiyatı ayrı başlık yap. Sonda tek bir sonraki adım olsun."

  Bilmen gereken: fiyatı Claude'a uydurtma, sen ver; rakamları göndermeden önce kontrol et.

  Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.

  #yapayzeka #Claude #istem #verimlilik #seminer
---
