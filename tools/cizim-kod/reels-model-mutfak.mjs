// "Her işi baş aşçıya yaptırma / model seçimi" Reels'inin SVG sahneleri: node dort-reels.mjs model-mutfak <koşu>/cizimler.
import { G } from "./gazete.mjs";
import { svg, yazi, kutu } from "./reels-yardimci.mjs";

// aşçı başı: yüz + şapka
const asci = (cx, cy, r, c) => `<rect x="${cx - r * 0.8}" y="${cy - r * 1.9}" width="${r * 1.6}" height="${r * 0.9}" fill="${G.ak}" stroke="${G.mur}" stroke-width="8"/>${[-0.6, 0, 0.6].map((d) => `<circle cx="${cx + d * r}" cy="${cy - r * 1.9}" r="${r * 0.5}" fill="${G.ak}" stroke="${G.mur}" stroke-width="8"/>`).join("")}<rect x="${cx - r * 0.8}" y="${cy - r * 1.4}" width="${r * 1.6}" height="${r * 0.5}" fill="${G.ak}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" stroke="${G.mur}" stroke-width="8"/>`;
const is = (x, y) => `<rect x="${x}" y="${y}" width="150" height="48" rx="12" fill="${G.gri}" stroke="${G.mur}" stroke-width="6"/>`;
const ok = (x1, x2, y) => `<path d="M${x1} ${y}H${x2}" stroke="${G.mur}" stroke-width="16" stroke-linecap="round"/><path d="M${x2 - 30} ${y - 35}L${x2 + 5} ${y}L${x2 - 30} ${y + 35}" fill="none" stroke="${G.mur}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`;
const satir = (x, y, g) => `<rect x="${x}" y="${y}" width="${g}" height="22" rx="11" fill="${G.gri}"/>`;

export default {
  // sahne 1: tek baş aşçıya yığılan işler, karşısında dört aşçı
  mutfak: svg(`<g class="bas">${asci(200, 380, 90, G.mavi)}${[0, 1, 2, 3, 4].map((i) => is(310 + (i % 2) * 20, 180 + i * 62)).join("")}${yazi(250, 700, 40, G.mur, "BAŞ AŞÇI")}</g>
<g class="dort">${[[620, 300], [820, 300], [620, 540], [820, 540]].map(([x, y], i) => asci(x, y, 55, [G.ak, G.mavi, G.ten, G.gri][i])).join("")}${yazi(720, 700, 40, G.mur, "DÖRT AŞÇI")}</g>`),
  // sahne 4: opusplan — plan Opus'ta, uygulama Sonnet'te
  plan: svg(`<g class="plan">${kutu(40, 150, 400, 430, G.ak, 22)}${[0, 1, 2, 3].map((i) => satir(90, 220 + i * 80, 300 - (i % 2) * 90)).join("")}${yazi(240, 670, 42, G.mur, "PLAN · OPUS")}</g>
${ok(470, 530, 365)}
<g class="uygula">${kutu(560, 150, 360, 430, G.mavi, 22)}<circle cx="740" cy="365" r="90" fill="${G.ak}" stroke="${G.mur}" stroke-width="8"/><path d="M700 365L730 397L785 330" fill="none" stroke="${G.mavi}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>${yazi(740, 670, 42, G.mur, "UYGULAMA · SONNET")}</g>`),
};
