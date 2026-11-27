// "CLAUDE.md: projenin not defteri" Reels'inin SVG sahneleri (büyük çizim, az kart): node dort-reels.mjs claude-not <koşu>/cizimler.
import { G } from "./gazete.mjs";
import { svg, yazi, solYazi, kutu } from "./reels-yardimci.mjs";

const K = 8;
const satir = (x, y, g, c = G.gri, h = 26) => `<rect x="${x}" y="${y}" width="${g}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
const tik = (cx, cy, r, zemin = G.ak, renk = G.mavi) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${zemin}" stroke="${G.mur}" stroke-width="${K}"/><path d="M${cx - r * 0.45} ${cy + r * 0.02}L${cx - r * 0.1} ${cy + r * 0.38}L${cx + r * 0.5} ${cy - r * 0.35}" fill="none" stroke="${renk}" stroke-width="${r * 0.2}" stroke-linecap="round" stroke-linejoin="round"/>`;
const carpi = (cx, cy, r) => `<path d="M${cx - r} ${cy - r}L${cx + r} ${cy + r}M${cx + r} ${cy - r}L${cx - r} ${cy + r}" stroke="${G.mur}" stroke-width="22" stroke-linecap="round"/>`;
// oturum penceresi: üst çubuk + boş gövde
const pencere = (x, y, g, h, c = G.ak) => `${kutu(x, y, g, h, c, 22)}<path d="M${x} ${y + 60}H${x + g}" stroke="${G.mur}" stroke-width="${K}"/>${[0, 1, 2].map((i) => `<circle cx="${x + 34 + i * 34}" cy="${y + 31}" r="10" fill="${G.mur}"/>`).join("")}`;
// sayfa: kıvrık köşeli kâğıt
const sayfa = (x, y, g, h, c = G.ak) => `<path d="M${x + 20} ${y}H${x + g - 70}L${x + g} ${y + 70}V${y + h - 20}Q${x + g} ${y + h} ${x + g - 20} ${y + h}H${x + 20}Q${x} ${y + h} ${x} ${y + h - 20}V${y + 20}Q${x} ${y} ${x + 20} ${y}Z" fill="${c}" stroke="${G.mur}" stroke-width="${K}" stroke-linejoin="round"/><path d="M${x + g - 70} ${y}V${y + 70}H${x + g}" fill="${G.gri}" stroke="${G.mur}" stroke-width="${K}" stroke-linejoin="round"/>`;

export default {
  // sahne 1: her oturum boş başlar
  sifir: svg(`<g class="bos">${[0, 1, 2].map((i) => pencere(30 + i * 310, 120 + i * 40, 280, 400)).join("")}</g>
<g class="soru">${[0, 1, 2].map((i) => yazi(170 + i * 310, 420 + i * 40, 170, G.mavi, "?")).join("")}</g>
${yazi(480, 680, 46, G.mur, "OTURUM 1 · 2 · 3")}`),

  // sahne 2: tek dosya, her oturumun başında okunur
  dosya: svg(`<g class="dosya">${sayfa(120, 40, 460, 660)}${solYazi(170, 160, 54, G.mavi, "CLAUDE.md")}${[0, 1, 2, 3, 4, 5].map((i) => satir(170, 230 + i * 70, 340 - (i % 3) * 70)).join("")}</g>
<g class="oku"><path d="M620 370H700" stroke="${G.mur}" stroke-width="18" stroke-linecap="round"/><path d="M670 330L710 370L670 410" fill="none" stroke="${G.mur}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>${pencere(720, 230, 220, 280, G.mavi)}${tik(830, 400, 60)}${yazi(830, 590, 40, G.mur, "HER OTURUM")}</g>`),

  // sahne 3: içine ne yazılır
  icerik: svg(`${sayfa(60, 30, 840, 720)}${solYazi(120, 130, 50, G.mavi, "CLAUDE.md")}
<g class="k1">${tik(170, 260, 56)}${yazi(500, 280, 60, G.mur, "Kurallar")}</g>
<g class="k2"><rect x="114" y="390" width="112" height="100" rx="16" fill="${G.mur}"/><path d="M140 420L165 440L140 460" fill="none" stroke="${G.ak}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>${satir(172, 452, 34, G.ak, 10)}${yazi(500, 465, 60, G.mur, "Komutlar")}</g>
<g class="k3"><path d="M110 600V580Q110 566 124 566H170L186 584H226Q234 584 234 592V600Z" fill="${G.koyu}" stroke="${G.mur}" stroke-width="6"/><rect x="110" y="590" width="124" height="80" rx="12" fill="${G.mavi}" stroke="${G.mur}" stroke-width="6"/>${yazi(530, 650, 60, G.mur, "Klasör düzeni")}</g>`),

  // sahne 4: somut yaz
  somut: svg(`<g class="kotu">${kutu(30, 120, 420, 420, G.ak, 26)}${yazi(240, 300, 56, G.gri, "“Düzenli")}${yazi(240, 380, 56, G.gri, "tut”")}${yazi(240, 640, 44, G.mur, "BELİRSİZ")}</g>
<g class="carpi">${carpi(240, 330, 120)}</g>
<g class="iyi">${kutu(510, 120, 420, 420, G.mavi, 26)}${yazi(720, 260, 50, G.ak, "“Her dosya")}${yazi(720, 330, 50, G.ak, "tek iş")}${yazi(720, 400, 50, G.ak, "yapsın”")}${tik(720, 520, 60)}${yazi(720, 680, 44, G.mur, "SOMUT")}</g>`),

  // sahne 5: kısa tut (200 satır altı)
  kisa: svg(`<g class="iyi">${sayfa(80, 260, 330, 380)}${[0, 1, 2, 3].map((i) => satir(130, 360 + i * 60, 220 - (i % 2) * 60)).join("")}${tik(245, 250, 60)}<text class="sayi" x="245" y="712" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="72" fill="${G.mavi}">200</text>${yazi(245, 760, 36, G.mur, "SATIRIN ALTI")}</g>
<g class="uzun">${sayfa(520, 20, 330, 640, G.ak)}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => satir(570, 110 + i * 64, 220 - (i % 3) * 50)).join("")}${yazi(685, 730, 44, G.mur, "DAHA AZ UYAR")}</g>`),

  // sahne 6: kural değil not
  not: svg(`<g class="kilit"><path d="M150 330V260Q150 160 250 160Q350 160 350 260V330" fill="none" stroke="${G.mur}" stroke-width="30" stroke-linecap="round"/>${kutu(100, 320, 300, 280, G.gri, 30)}<circle cx="250" cy="440" r="30" fill="${G.mur}"/><rect x="238" y="450" width="24" height="70" rx="12" fill="${G.mur}"/>${yazi(250, 690, 44, G.mur, "KURAL")}</g>
<g class="carpi">${carpi(250, 400, 140)}</g>
<g class="notk"><path d="M560 180H900V520L800 620H560Z" fill="${G.ten}" stroke="${G.mur}" stroke-width="${K}" stroke-linejoin="round"/><path d="M800 620V520H900" fill="${G.gri}" stroke="${G.mur}" stroke-width="${K}" stroke-linejoin="round"/>${[0, 1, 2].map((i) => satir(610, 270 + i * 80, 230 - (i % 2) * 70, G.mur, 22)).join("")}${yazi(730, 690, 44, G.mur, "NOT")}</g>`),
};
