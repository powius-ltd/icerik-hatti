# IHT-17 görevler

- [x] G1 · `src/uret/render/hareketli.ts`: şema (`HareketSahne`, zod) + `render` + CSS; `kayit.ts` TEMPLATES'e ekle.
- [x] G2 · Fiş şeması `src/fis/sema.ts`: sahnede `hareket: HareketSahne.optional()`; `src/uret/sahne-plani.ts:69` `s.hareket` → template `hareketli` (sablon gibi, yön/çizim/b-roll atlanır).
- [x] G3 · Altyazı: `src/uret/render/sayfa.ts:66` hareketli sahnelerde koyu hap sınıfı (`hapk` gibi) — `altyazi.ts` captionLayer'a dördüncü yüklem; CSS hareketli.ts'te.
- [x] G4 · Test `test/uret/hareketli.test.ts` (sablon.test.ts örneği): şema geçer/geçmez, her kalıp render HTML'inde beklenen id'ler, kelime zamanları atWord ile, ilk sahne başlığının ilk kelimesi t=0'da görünür, eksik alanda Türkçe tek cümle hata.
- [x] G5 · Örnek fiş `docs/isler/17-hareketli-sablon/fisler/claude-not-h.md`: claude-not metinleriyle aynı (ses önbelleği ücretsiz), sahneler hareket kalıplarıyla.
- [x] Verify: `npm run typecheck && npm test` yeşil.
