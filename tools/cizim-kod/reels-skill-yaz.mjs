// "Kendi skill'ini yaz" Reels'inin SVG sahneleri (27 Kas: büyük çizim, az kart): node dort-reels.mjs skill-yaz <koşu>/cizimler.
import { G } from "./gazete.mjs";
import { svg, yazi, solYazi, kutu } from "./reels-yardimci.mjs";

const K = 8; // çizgi kalınlığı
const satir = (x, y, g, c = G.gri, h = 26) => `<rect x="${x}" y="${y}" width="${g}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
const balon = (x, y, g, h) => `<path d="M${x + 30} ${y + h}L${x + 10} ${y + h + 50}L${x + 90} ${y + h}Z" fill="${G.ak}" stroke="${G.mur}" stroke-width="${K}" stroke-linejoin="round"/>${kutu(x, y, g, h, G.ak, 30)}<rect x="${x + 22}" y="${y + h - 12}" width="80" height="16" fill="${G.ak}"/>${satir(x + 40, y + 40, g - 110)}${satir(x + 40, y + 88, g - 180)}`;
const tik = (cx, cy, r, zemin = G.ak, renk = G.mavi) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${zemin}" stroke="${G.mur}" stroke-width="${K}"/><path d="M${cx - r * 0.45} ${cy + r * 0.02}L${cx - r * 0.1} ${cy + r * 0.38}L${cx + r * 0.5} ${cy - r * 0.35}" fill="none" stroke="${renk}" stroke-width="${r * 0.2}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ok = (x1, x2, y) => `<path d="M${x1} ${y}H${x2}" stroke="${G.mur}" stroke-width="18" stroke-linecap="round"/><path d="M${x2 - 34} ${y - 40}L${x2 + 6} ${y}L${x2 - 34} ${y + 40}" fill="none" stroke="${G.mur}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`;
const kitapSirt = (x, g, h, c, ad) => `<rect x="${x}" y="${560 - h}" width="${g}" height="${h}" rx="14" fill="${c}" stroke="${G.mur}" stroke-width="${K}"/><rect x="${x}" y="${560 - h + 40}" width="${g}" height="22" fill="${G.mur}"/><text transform="translate(${x + g / 2 + 18} ${560 - 40}) rotate(-90)" font-family="Poppins" font-weight="800" font-size="52" fill="${c === G.mavi ? G.ak : G.mur}">${ad}</text>`;

export default {
  // sahne 1: her sefer aynı anlatım (üç balon) → bir kere yazılan defter
  ogret: svg(`<g class="tekrar">${[0, 1, 2].map((i) => balon(20 + i * 20, 40 + i * 210, 400, 150)).join("")}</g>
<g class="defter">${kutu(520, 60, 400, 600, G.mavi, 26)}${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="520" cy="${120 + i * 96}" r="22" fill="${G.kagit}" stroke="${G.mur}" stroke-width="${K}"/>`).join("")}${kutu(590, 120, 270, 90, G.ak, 16)}${yazi(725, 182, 46, G.mur, "BİR KERE")}</g>
<g class="tik">${tik(720, 440, 120)}</g>
${yazi(240, 745, 44, G.mur, "HER SEFERİNDE")}`),

  // sahne 2: skill = bir klasör + içinde tek talimat dosyası
  klasor: svg(`<g class="klasor"><path d="M90 230V160Q90 130 120 130H360L410 190H840Q870 190 870 220V230Z" fill="${G.koyu}" stroke="${G.mur}" stroke-width="${K}" stroke-linejoin="round"/><rect x="90" y="200" width="780" height="520" rx="30" fill="${G.koyu}" stroke="${G.mur}" stroke-width="${K}"/></g>
<g class="sayfa">${kutu(230, 60, 500, 560, G.ak, 20)}${solYazi(290, 150, 54, G.mavi, "SKILL.md")}${[0, 1, 2, 3].map((i) => satir(290, 200 + i * 62, 380 - (i % 2) * 120)).join("")}</g>
<g class="klasor"><path d="M70 380Q70 350 100 350H860Q890 350 890 380L860 720Q858 740 836 740H124Q102 740 100 720Z" fill="${G.mavi}" stroke="${G.mur}" stroke-width="${K}" stroke-linejoin="round"/>${yazi(480, 590, 72, G.ak, "TALİMAT")}</g>`),

  // sahne 3: dosyanın başındaki açıklama: ne işe yarar, ne zaman
  aciklama: svg(`${kutu(110, 30, 740, 720, G.ak, 24)}${[0, 1, 2, 3].map((i) => satir(180, 470 + i * 64, 560 - (i % 2) * 180)).join("")}
<g class="etiket"><rect x="150" y="70" width="660" height="340" rx="22" fill="${G.mavi}" stroke="${G.mur}" stroke-width="${K}"/>${yazi(480, 150, 54, G.ak, "AÇIKLAMA")}<rect x="200" y="178" width="560" height="8" rx="4" fill="${G.ak}" opacity=".5"/></g>
<g class="s1">${tik(230, 250, 34, G.ak)}<text x="290" y="268" font-family="Poppins" font-weight="800" font-size="46" fill="${G.ak}">ne işe yarar</text></g>
<g class="s2">${tik(230, 345, 34, G.ak)}<text x="290" y="363" font-family="Poppins" font-weight="800" font-size="46" fill="${G.ak}">ne zaman kullanılır</text></g>`),

  // sahne 4: Claude açıklamayı okur, iş uyunca beceriyi kendisi açar
  acar: svg(`<g class="oku"><circle cx="400" cy="120" r="70" fill="${G.ak}" stroke="${G.mur}" stroke-width="12"/><path d="M450 170L510 230" stroke="${G.mur}" stroke-width="26" stroke-linecap="round"/>${satir(365, 100, 70, G.mavi, 18)}${satir(365, 132, 50, G.mavi, 18)}${yazi(640, 145, 48, G.mur, "OKUR")}</g>
<g class="is">${balon(20, 330, 380, 150)}${yazi(210, 600, 44, G.mur, "SENİN İŞİN")}</g>
<g class="ok">${ok(430, 520, 420)}</g>
<g class="kitap"><path d="M720 300Q640 270 560 300V600Q640 570 720 600Z" fill="${G.ak}" stroke="${G.mur}" stroke-width="${K}" stroke-linejoin="round"/><path d="M720 300Q800 270 900 300V600Q800 570 720 600Z" fill="${G.mavi}" stroke="${G.mur}" stroke-width="${K}" stroke-linejoin="round"/>${satir(590, 360, 100, G.gri, 18)}${satir(590, 410, 80, G.gri, 18)}${satir(590, 460, 100, G.gri, 18)}${tik(810, 450, 56)}${yazi(730, 690, 44, G.mur, "SKILL AÇILIR")}</g>`),

  // sahne 5: her işe ayrı skill; kullanılmayanlar yer kaplamaz
  raf: svg(`<rect x="40" y="560" width="880" height="34" rx="10" fill="${G.mur}"/>
<g class="k1">${kitapSirt(110, 190, 470, G.mavi, "TEKLİF")}</g>
<g class="k2">${kitapSirt(360, 190, 420, G.ten, "RAPOR")}</g>
<g class="k3">${kitapSirt(610, 190, 450, G.ak, "MARKA")}</g>
<g class="yer">${yazi(480, 660, 40, G.mur, "BAĞLAMDA KAPLADIĞI YER")}<rect x="120" y="690" width="720" height="56" rx="28" fill="${G.ak}" stroke="${G.mur}" stroke-width="${K}"/><rect x="132" y="702" width="60" height="32" rx="16" fill="${G.mavi}"/></g>`),

  // sahne 6: ücretsiz planda da var; ayarlardan kod çalıştırma açık olmalı
  ayar: svg(`<g class="etiket"><path d="M120 60H700L800 170L700 280H120Q90 280 90 250V90Q90 60 120 60Z" fill="${G.ak}" stroke="${G.mur}" stroke-width="${K}" stroke-linejoin="round"/><circle cx="700" cy="170" r="22" fill="${G.kagit}" stroke="${G.mur}" stroke-width="${K}"/>${yazi(390, 150, 54, G.mur, "ÜCRETSİZ")}${yazi(390, 222, 54, G.mavi, "PLANDA DA")}</g>
<g class="ayarlar">${yazi(480, 400, 50, G.mur, "KOD ÇALIŞTIRMA")}<rect x="250" y="450" width="460" height="230" rx="115" fill="${G.gri}" stroke="${G.mur}" stroke-width="${K}"/><circle cx="365" cy="565" r="88" fill="${G.ak}" stroke="${G.mur}" stroke-width="${K}"/></g>
<g class="acik"><rect x="250" y="450" width="460" height="230" rx="115" fill="${G.mavi}" stroke="${G.mur}" stroke-width="${K}"/><circle cx="595" cy="565" r="88" fill="${G.ak}" stroke="${G.mur}" stroke-width="${K}"/>${yazi(390, 588, 60, G.ak, "AÇ")}</g>`),
};
