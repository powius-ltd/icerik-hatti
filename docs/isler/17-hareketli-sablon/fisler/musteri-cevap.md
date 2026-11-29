---
fis_id: musteri-cevap-01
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
- {no: 1, basSn: 0, sonSn: 5, tur: metin-karti, ekranYazisi: "Sinirli maile bu istemle cevap", konum: ust, broll: yok, metin: "Sinirli müşteri maili geldi. Savunmaya geçme, bu istemi kopyala.", hareket: {"kalip": "kanca", "baslik": "Sinirli maile *bu istemle* cevap", "istem": "Bu maile cevap yaz: sorunu tekrar et, çözümü ve tarihi ver.", "istemKelime": 1, "sonuc": {"baslik": "Cevap taslağı", "bolumler": ["Sorunu tekrar et", "Çözüm", "Net tarih"]}, "sonucKelime": 6}}
- {no: 2, basSn: 5, sonSn: 13, tur: metin-karti, ekranYazisi: "İstem şu", konum: ust, broll: yok, metin: "İstem şu: önce müşterinin sorununu kendi cümlenle tekrar et. Sonra çözümü ve net tarihi yaz. Özür tek cümle olsun.", hareket: {"kalip": "istem", "baslik": "İstem *şu*", "metin": "Bu maile cevap yaz. [[Önce sorunu tekrar et]], sonra [[çözümü ve net tarihi]] ver. [[Özür tek cümle]]. Savunma yapma.", "kelime": 2, "damga": "KOPYALA ↓", "damgaKelime": 16}}
- {no: 3, basSn: 13, sonSn: 19, tur: metin-karti, ekranYazisi: "Neden işe yarıyor", konum: ust, broll: yok, metin: "Neden işe yarıyor? Müşteri duyulduğunu görüyor, ne olacağını ve ne zaman olacağını biliyor.", hareket: {"kalip": "satirlar", "baslik": "Neden *işe* yarıyor", "satirlar": [{"baslik": "Duyulduğunu görüyor", "kelime": 3}, {"baslik": "Ne olacağını biliyor", "kelime": 6}, {"baslik": "Ne zaman olacağını biliyor", "kelime": 9, "sec": true}]}}
- {no: 4, basSn: 19, sonSn: 26, tur: metin-karti, ekranYazisi: "Bilmen gereken", konum: ust, broll: yok, metin: "Bilmen gereken: göndermeden önce oku. Tarihi sen tutabiliyor musun, ona Claude karar veremez.", hareket: {"kalip": "satirlar", "baslik": "Bilmen *gereken*", "satirlar": [{"baslik": "Göndermeden önce oku", "kelime": 2}, {"baslik": "Tarihi sen ver", "alt": "Claude bilemez", "kelime": 5, "sec": true}]}}
- {no: 5, basSn: 26, sonSn: 34, tur: metin-karti, ekranYazisi: "SEMİNER", konum: ust, broll: yok, metin: "Kaydet, ilk sinirli mailde dene. Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.", hareket: {"kalip": "kapanis", "baslik": "Önce *kaydet*, sonra dene", "ust": "YORUMLARA YAZ", "damga": "SEMİNER", "kelime": 10}}
aciklama_taslagi: |-
  Sinirli müşteri maili geldi. Savunmaya geçme, bu istemi kopyala. 👇

  İstem:
  "Bu maile cevap yaz. Önce müşterinin sorununu kendi cümlenle tekrar et. Sonra çözümü ve net tarihi yaz. Özür tek cümle olsun. Savunma yapma."

  Neden işe yarıyor: müşteri duyulduğunu görüyor, ne olacağını ve ne zaman olacağını biliyor.

  Bilmen gereken: göndermeden önce oku; tarihi sen ver, Claude senin takvimini bilemez. Claude ücretli planlarda daha çok kullanım verir.

  Claude'u seminerde canlı gösteriyoruz. Yorumlara SEMİNER yaz, linki DM'den atayım.

  #yapayzeka #Claude #istem #verimlilik #seminer
---
