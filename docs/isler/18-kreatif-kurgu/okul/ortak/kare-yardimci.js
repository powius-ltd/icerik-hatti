// Kaynak: docs/tasarim/2026-12-10-kontur-hareket/hf/index.html (303cb36), betik başındaki yardımcılar; bölüm sayfaları ortak kullanır.
// Saf: yalnız girdiye bağlı; rAF/Date/random yok (sirket-okulu bolumler/h-render.md H1).
(() => {
  const c01 = (x) => Math.max(0, Math.min(1, x));
  const ilerle = (t, bas, sure) => c01((t - bas) / sure);
  const geri = (p) => { const q = p - 1; return 1 + 2.7 * q * q * q + 1.7 * q * q; };   // outBack
  const sek = (p) => {                                                                  // outBounce
    const n = 7.5625, d = 2.75;
    if (p < 1 / d) return n * p * p;
    if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75;
    if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375;
    return n * (p -= 2.625 / d) * p + 0.984375;
  };
  const sozde = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }; // adıma bağlı sabit "rastgele" (E6)
  // Damga yazı (F4): büyükten oturur, görünmeden önce gizli. temel: duruş dönüşü.
  const damga = (d, t, bas, temel = "", sure = 0.25, buyuk = 1.8) => {
    if (t < bas) { d.style.opacity = 0; return; }
    const s = buyuk + (1 - buyuk) * geri(ilerle(t, bas, sure));
    d.style.opacity = 1; d.style.transform = `${temel} scale(${s.toFixed(3)})`; d.style.transformOrigin = "30% 60%";
  };
  // Vurgu (B3): yazı İLK KAREDEN görünür, bas anında ölçek vuruşu (1 → buyuk → 1). damga'nın tersine öncesinde gizlemez.
  const vurgu = (d, t, bas, temel = "", sure = 0.25, buyuk = 1.25) => {
    const p = ilerle(t, bas, sure), s = t < bas ? 1 : 1 + (buyuk - 1) * Math.sin(Math.PI * p);
    d.style.opacity = 1; d.style.transform = `${temel} scale(${s.toFixed(3)})`; d.style.transformOrigin = "30% 60%";
  };
  // Altyazı (F3): [[bas, son, "metin"], ...] listesinden t anındaki satır; yoksa boş.
  const altyazi = (liste, t) => { const s = liste.find(([b, e]) => t >= b && t < e); return s ? s[2] : ""; };
  window.KareY = { c01, ilerle, geri, sek, sozde, damga, vurgu, altyazi };
})();
