// Kontur parça kütüphanesi (yön 2): her parça = kâğıt örtü + kaymış riso mürekkebi + titrek kontur.
// Kaynak: docs/tasarim/2026-12-10-sirket-okulu-stil/yon-2/index.html (f0fc7f4); burada parametreli (konum, ezilme, dönüş).
// Saf: yalnız SVG metni döndürür; renk yalnız sayfanın --riso-* belirteçlerinden (sınıflar).
(() => {
  const ciz = (parcalar) => parcalar.map(([m, s]) =>
    `<g class="ortu">${s}</g><g class="murekkep m-${m}">${s}</g><g class="hat" filter="url(#titrek)">${s}</g>`).join("");

  // sx/sy: ezilme-uzama (taban merkezli), oy: zıplama yüksekliği
  const koltuk = (x, y, { sx = 1, sy = 1, oy = 0 } = {}) => `<g transform="translate(${x} ${y + 228 - oy}) scale(${sx} ${sy}) translate(0 -228)">${ciz([
    ["mavi", `<rect x="-14" y="140" width="28" height="80"/>`],
    ["mavi", `<ellipse cx="0" cy="228" rx="86" ry="20"/>`],
    ["pembe", `<path d="M-72,-70 Q-76,-110 0,-112 Q76,-110 72,-70 L64,80 L-64,80 Z"/>`],
    ["pembe", `<rect x="-100" y="60" width="200" height="84" rx="34"/>`],
    ["sari", `<rect x="-116" y="40" width="44" height="26" rx="12"/><rect x="72" y="40" width="44" height="26" rx="12"/>`],
  ])}</g>`;

  const ayna = (x, y, parilti = 0) => `<g transform="translate(${x} ${y})">${ciz([["mavi", `<rect x="-82" y="-120" width="164" height="230" rx="80"/>`]])}
    <path d="M-40,-50 l26,-30 M-46,-14 l50,-58" class="hat-ince ayna-parilti" style="stroke:var(--riso-kagit);stroke-width:10" transform="translate(${parilti} 0)"/></g>`;

  // rot: süpürgeye yaslanma açısı (ayak merkezli), bas: baş eğimi, esne: 0..1 ağız açıklığı
  const selin = (x, y, { rot = -6, bas = 0, esne = 0 } = {}) => `<g transform="translate(${x} ${y + 400}) rotate(${rot}) translate(0 -400)">
    <path d="M150,-120 L60,360" class="hat" style="stroke-width:18"/><path d="M150,-120 L60,360" style="stroke:var(--riso-sari);stroke-width:8;fill:none"/>
    ${ciz([["sari", `<path d="M20,340 L100,340 L120,420 L0,420 Z"/>`]])}
    <path d="M-20,230 C-30,300 -10,330 -30,400 M30,230 C40,300 20,330 40,400" class="hat" style="stroke-width:30"/>
    <path d="M-20,230 C-30,300 -10,330 -30,400 M30,230 C40,300 20,330 40,400" style="stroke:var(--riso-ten);stroke-width:14;fill:none"/>
    ${ciz([["kontur", `<ellipse cx="-34" cy="404" rx="30" ry="14"/><ellipse cx="46" cy="404" rx="30" ry="14"/>`],
      ["mavi", `<path d="M-60,30 Q0,-10 60,30 Q90,140 70,250 L-70,250 Q-90,140 -60,30Z"/>`]])}
    <path d="M50,60 C110,90 90,10 128,-10 M-52,60 C-70,140 40,130 96,60" class="hat" style="stroke-width:30"/>
    <path d="M50,60 C110,90 90,10 128,-10 M-52,60 C-70,140 40,130 96,60" style="stroke:var(--riso-ten);stroke-width:14;fill:none"/>
    <g transform="translate(0 10) rotate(${bas}) translate(0 -10)">
    ${ciz([["ten", `<circle cx="0" cy="-50" r="66"/>`], ["kontur", `<path d="M-68,-50 Q-70,-126 0,-122 Q70,-126 68,-50 Q50,-96 0,-92 Q-50,-96 -68,-50Z"/><circle cx="10" cy="-140" r="32"/>`],
      ["pembe", `<ellipse cx="4" cy="${-8 + esne * 4}" rx="${18 + esne * 4}" ry="${24 + esne * 16}"/>`]])}
    <path d="M-38,-52 q14,${10 - esne * 8} 28,0 M14,-52 q14,${10 - esne * 8} 28,0" class="hat-ince" style="stroke-width:6"/>
    <path d="M-50,-80 l18,6 M50,-80 l-18,6" class="hat-ince"/></g></g>`;

  // iplik: örümceğin ağdan sarktığı ipin boyu
  const orumcek = (x, y, iplik = 76) => `<g transform="translate(${x} ${y}) scale(1.6)" class="hat-ince" style="stroke-width:3">
    <path d="M0,0 L90,0 M0,0 L0,90 M0,0 L80,50 M0,0 L50,85 M0,0 L90,26"/>
    <path d="M30,0 Q22,10 28,24 Q14,22 0,30 M60,0 Q48,22 58,44 Q30,46 0,60 M80,50 Q70,70 50,85"/>
    <path d="M58,44 L58,${44 + iplik}"/>${ciz([["kontur", `<circle cx="58" cy="${52 + iplik}" r="10"/>`]])}
    <path d="M50,${50 + iplik} l-12,-6 M50,${56 + iplik} l-13,4 M66,${50 + iplik} l12,-6 M66,${56 + iplik} l13,4"/></g>`;

  // aci: zilin sallanma açısı (askı merkezli)
  const zil = (x, y, { aci = 0, s = 1 } = {}) => `<g transform="translate(${x} ${y - 250 * s}) rotate(${aci}) scale(${s}) translate(0 250)">${ciz([
    ["kontur", `<rect x="-22" y="-250" width="44" height="70" rx="14"/>`],
    ["sari", `<path d="M-150,120 Q-160,-180 0,-200 Q160,-180 150,120 L196,170 L-196,170 Z"/>`],
    ["pembe", `<rect x="-210" y="160" width="420" height="44" rx="20"/>`],
    ["kontur", `<circle cx="${20 + Math.sin(aci * 0.05) * 30}" cy="236" r="40"/>`]])}
    <path d="M-90,-120 Q-110,0 -96,100" class="hat-ince" style="stroke:var(--riso-kagit);stroke-width:16"/></g>`;

  const isinlar = (n, r, faz = 0) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + faz, b = a + 0.12;
    return `M0,0 L${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)} L${(Math.cos(b) * r).toFixed(1)},${(Math.sin(b) * r).toFixed(1)}Z`;
  }).join(" ");

  window.Kontur = { ciz, koltuk, ayna, selin, orumcek, zil, isinlar };
})();
