// Ekran görüntüsü: her yön sayfasındaki #kanca ve #giris kesitlerini PNG'ye çeker; sonra karşılaştırma sayfası.
// Kullanım: node ortak/cek.mjs  (çalışma dizini: stil klasörü). Playwright npx önbelleğinden, chromium headless.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";
const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const req = createRequire(process.env.PW_YOL || "/home/dev/.npm/_npx/9833c18b2d85bc59/node_modules/");
const { chromium } = req("playwright");
const tarayici = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const sayfa = await tarayici.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
sayfa.on("pageerror", (h) => console.error("sayfa hatası:", h.message));
// Öğe kesiti: locator.screenshot "stable" beklemesine WebGL sayfasında takılıyor; tam sayfa + kırpma kullanılır.
async function kes(s, secici, dosya) {
  const k = await s.evaluate((q) => { const r = document.querySelector(q).getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height }; }, secici);
  await s.screenshot({ path: dosya, clip: k, fullPage: true, timeout: 120000 });
}
const yonler = (process.argv[2] || "yon-1,yon-2,yon-3").split(",");
for (const yon of yonler) {
  await sayfa.goto("file://" + path.join(kok, yon, "index.html"));
  await sayfa.evaluate(() => document.fonts.ready);
  await sayfa.waitForFunction(() => window.hazir !== false, null, { timeout: 30000 });
  for (const kare of ["kanca", "giris"]) {
    await kes(sayfa, "#" + kare, path.join(kok, yon, kare + ".png"));
    console.log(yon + "/" + kare + ".png");
  }
}
if (yonler.length === 3) {
  await sayfa.setViewportSize({ width: 1800, height: 2200 });
  await sayfa.goto("file://" + path.join(kok, "ortak", "karsilastir.html"));
  await sayfa.evaluate(() => document.fonts.ready);
  await kes(sayfa, "#tablo", path.join(kok, "karsilastir.png"));
  console.log("karsilastir.png");
}
await tarayici.close();
