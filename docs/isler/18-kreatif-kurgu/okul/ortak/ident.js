// Kaynak: docs/tasarim/2026-12-10-kontur-hareket/hf/index.html (303cb36), giris() + perde(); her bölümde AYNI ident (C1).
// Kullanım: const id = Ident.kur(document.getElementById("ident"), { sinif: "Pazarlama", ders: 1 });
//           her adımda id.kare(u, adim)  (u = identin başından beri sn, 0..IDENT_SURE). Süre 2,0 sn (B1: ≤2 sn). Tüm yazı y ≤ 1248 (F1); kaynağa göre yığın 330 px yukarı, rozet hap etiketin altında (ilk deneme dersi, 10 Ara).
// Perde: Ident.perde(sahneEl, perdeSvg, p) alttan zikzak kenarlı geçiş (p 0..1).
(() => {
  const K = window.Kontur, Y = window.KareY;
  const SURE = 2.0;
  const kur = (kap, { sinif, ders }) => {
    kap.innerHTML = `
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" style="position:absolute;left:0;top:0"></svg>
      <div class="yazi baslik" style="left:0;width:1080px;text-align:center;top:600px;font-size:150px">ŞİRKET</div>
      <div class="yazi baslik" style="left:0;width:1080px;text-align:center;top:750px;font-size:150px">OKULU</div>
      <div class="yazi baslik" style="left:0;width:1080px;text-align:center;top:960px;font-size:70px;--golge:var(--riso-pembe)">${sinif} Sınıfı</div>
      <div class="yazi baslik" style="left:715px;top:1068px;font-size:62px;color:var(--riso-sari);--golge:var(--riso-pembe);text-align:center;line-height:.9">DERS<br/><span style="font-size:120px">${ders}</span></div>`;
    const [svg, g1, g2, g3, g4] = kap.children;
    const kare = (u, adim) => {
      const dus = Y.sek(Y.ilerle(u, 0, 0.4));
      const aci = u > 0.4 ? 22 * Math.sin((u - 0.4) * 16) * Math.exp(-(u - 0.4) * 2.2) : 0;
      const ding = u > 0.4 && u < 1.6 && adim % 2 === 0;
      const kay = Y.geri(Y.ilerle(u, 0.85, 0.3));
      const roz = Y.geri(Y.ilerle(u, 1.05, 0.35));
      svg.innerHTML = `
        <rect width="1080" height="1920" class="m-mavi"/>
        <g transform="translate(540 350)"><path d="${K.isinlar(18, 900, adim * 0.04)}" class="m-sari" opacity=".9"/></g>
        <rect width="1080" height="1920" class="tram-pembe" opacity=".18"/>
        ${K.zil(540, 330 - (1 - dus) * 1100, { aci: 14 + aci })}
        ${ding ? `<g class="hat" style="stroke-width:14" filter="url(#titrek)">
          <path d="M210,120 l-80,-60 M190,260 l-110,-10 M220,400 l-90,50 M870,120 l80,-60 M890,260 l110,-10 M860,400 l90,50"/></g>` : ""}
        <g transform="translate(${(-1100 * (1 - kay)).toFixed(1)} 0)"><g transform="translate(540 1005)">${K.ciz([["sinif", `<rect x="-330" y="-60" width="660" height="110" rx="55"/>`]])}</g></g>
        ${u >= 1.05 ? `<g transform="translate(800 1165) rotate(${(9 - 200 * (1 - roz)).toFixed(1)}) scale(${roz.toFixed(3)})">${K.ciz([["kontur", `<circle r="115"/>`]])}</g>` : ""}`;
      Y.damga(g1, u, 0.45, "rotate(-3deg)", 0.22, 2.2);
      Y.damga(g2, u, 0.6, "rotate(-3deg)", 0.22, 2.2);
      g3.style.opacity = u >= 0.85 ? 1 : 0;
      g3.style.transform = `translateX(${(-1100 * (1 - kay)).toFixed(1)}px)`;
      if (u < 1.05) g4.style.opacity = 0;
      else { g4.style.opacity = 1; g4.style.transform = `rotate(${(9 - 200 * (1 - roz)).toFixed(1)}deg) scale(${roz.toFixed(3)})`; }
    };
    return { kare };
  };
  // Alttan çıkan zikzak perde: sahneEl perdenin altında görünür (clip-path), perdeSvg kenar çizgisini taşır.
  const perde = (sahneEl, perdeSvg, p) => {
    if (p <= 0 || p >= 1) { perdeSvg.innerHTML = ""; sahneEl.style.clipPath = p >= 1 ? "none" : "inset(100% 0 0 0)"; return; }
    const y = 1980 - p * 2120;
    const n = Array.from({ length: 13 }, (_, i) => [i * 90, y + (i % 2 ? 46 : -46)]);
    sahneEl.style.clipPath = `polygon(${n.map(([x, yy]) => `${x}px ${yy.toFixed(0)}px`).join(",")},1080px 1920px,0 1920px)`;
    perdeSvg.innerHTML = `<path d="M${n.map(([x, yy]) => `${x},${yy.toFixed(0)}`).join(" L")}" class="hat" style="stroke-width:16" filter="url(#titrek)"/>`;
  };
  window.Ident = { SURE, kur, perde };
})();
