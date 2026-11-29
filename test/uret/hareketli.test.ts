import { describe, expect, it } from "vitest";
import { HareketSahne, render } from "../../src/uret/render/hareketli.ts";
import type { Sahne } from "../../src/uret/render/plan.ts";
import type { SceneContext } from "../../src/uret/render/types.ts";

/** Her kelime 0,5 sn arayla: kelime k, k*0,5 sn'de başlar. */
const ctx = { words: Array.from({ length: 60 }, (_, i) => ({ index: i, text: `k${i}`, start: i * 0.5, end: i * 0.5 + 0.4, emphasis: false })) } as unknown as SceneContext;
const sahne = (params: Record<string, unknown>, start = 0, end = 12): Sahne => ({ id: "s1", start, end, kind: "motion", template: "hareketli", params: { ilk: 0, ...params } }) as unknown as Sahne;

const KANCA = { kalip: "kanca", baslik: "Dağınık notu *yapıştır*", istem: "Notları rapora çevir.", istemKelime: 2, sonuc: { baslik: "Haftalık rapor", bolumler: ["Yapılanlar", "Sorunlar", "Yapılacaklar"] }, sonucKelime: 8 };

describe("hareketli şablon", () => {
  it("şema: geçerli kalıp geçer, bilinmeyen kalıp ve eksik alan reddedilir", () => {
    expect(HareketSahne.safeParse(KANCA).success).toBe(true);
    expect(HareketSahne.safeParse({ kalip: "yok" }).success).toBe(false);
    const eksik = HareketSahne.safeParse({ kalip: "kapanis", baslik: "x" });
    expect(eksik.success).toBe(false);
    expect(eksik.error?.issues[0]?.message).toBe('kapanis kalıbı "ust" alanı ister.');
  });

  it("dev: kelimeler sayısı metinle uyuşmazsa reddedilir", () => {
    expect(HareketSahne.safeParse({ kalip: "dev", metin: "iki *kelime*", kelimeler: [0] }).success).toBe(false);
    expect(HareketSahne.safeParse({ kalip: "dev", metin: "iki *kelime*", kelimeler: [0, 1] }).success).toBe(true);
  });

  it("render eksik alanda sahneyi söyleyen Türkçe hata verir", async () => {
    await expect(render(sahne({ kalip: "istem", baslik: "x" }), ctx)).rejects.toThrow('Sahne "s1": istem kalıbı "metin" alanı ister.');
  });

  it("kanca: id'ler, daktilo istemKelime anında, sonuç kartı sonucKelime anında", async () => {
    const l = await render(sahne(KANCA), ctx);
    const html = l.html.join("");
    for (const id of ["sc-s1-w", "sc-s1-t", "sc-s1-k", "sc-s1-ok", "sc-s1-e2", "sc-s1-b21", "sc-s1-bw2"]) expect(html).toContain(`id="${id}"`);
    expect(html).toContain("<i>yapıştır</i>");
    const js = l.js.join("\n");
    expect(js).toContain('ease:"none",onUpdate:function(){el.textContent=a.slice(0,Math.round(o.n)).join("");}},1);}');
    expect(js).toContain('"#sc-s1-k",{opacity:0,y:60,scale:0.92},{opacity:1,y:0,scale:1,duration:0.45,ease:"back.out(1.6)"},4)');
  });

  it("kanca: daktilo sahne bitmeden biter (kısa sahnede hızlanır)", async () => {
    const l = await render(sahne({ ...KANCA, istem: "x".repeat(150) }, 0, 5), ctx);
    const m = /n:(\d+),duration:([\d.]+)/.exec(l.js.join("\n").replace(/\s/g, ""));
    expect(m).toBeTruthy();
    expect(1 + Number(m![2])).toBeLessThanOrEqual(5);
  });

  it("ilk sahnede başlığın ilk kelimesi t=0'da saydamsız görünür; sonraki kelimeler gecikmeli", async () => {
    const js = (await render(sahne(KANCA, 0), ctx)).js.join("\n");
    expect(js).toContain('"#sc-s1-bw0",{opacity:1,y:60,scale:1.25}');
    expect(js).toMatch(/"#sc-s1-bw0".*\},0\);/);
    expect(js).toContain('"#sc-s1-bw1",{opacity:0,');
    const sonraki = (await render(sahne(KANCA, 6, 18), ctx)).js.join("\n");
    expect(sonraki).toContain('"#sc-s1-bw0",{opacity:0,');
  });

  it("satirlar: her satır kendi kelime anında sağdan kayar, sec satırı nabız alır", async () => {
    const l = await render(sahne({ kalip: "satirlar", baslik: "Üç parça", satirlar: [{ baslik: "Biçim", alt: "tek sayfa", kelime: 3 }, { baslik: "Son", kelime: 6, sec: true }] }), ctx);
    const js = l.js.join("\n");
    expect(js).toContain('"#sc-s1-l0",{x:1100,y:0,opacity:0},{x:0,y:0,opacity:1,duration:0.5,ease:"power4.out"},1.5)');
    expect(js).toContain('"#sc-s1-l1",{x:1100');
    expect(js).toContain('{scale:1.05,duration:0.25,yoyo:true,repeat:1,ease:"sine.inOut"},3.55)');
    expect(l.html.join("")).toContain("hz-l sec");
  });

  it("istem: vurgu boyanır, damga damgaKelime anında iner, varsayılan damga KOPYALA", async () => {
    const l = await render(sahne({ kalip: "istem", baslik: "Üç parça", metin: "Çevir [[3 başlık]] yaz.", kelime: 1, damgaKelime: 9 }), ctx);
    const html = l.html.join("");
    expect(html).toContain('<span class="v">');
    expect(html).toContain("KOPYALA");
    const js = l.js.join("\n");
    expect(js).toContain("backgroundSize");
    expect(js).toContain('"#sc-s1-d",{scale:2.4,opacity:0,rotation:-14},{scale:1,opacity:1,rotation:-6,duration:0.35,ease:"power4.in"},4.5)');
  });

  it("dev: kelimeler konuşma sırasına göre vurur; ilk kelime sahne başında; verilmezse 0,18 sn aralık", async () => {
    const ver = (await render(sahne({ kalip: "dev", metin: "Bu *bir* not", kelimeler: [0, 4, 6] }, 2, 8), ctx)).js.join("\n");
    expect(ver).toContain('"#sc-s1-dw1",{opacity:0,y:60,scale:1.25},{opacity:1,y:0,scale:1,duration:0.32,ease:"back.out(2.2)"},2)');
    expect(ver).toContain("},3)"); // kelime 6 → 3 sn
    const yok = (await render(sahne({ kalip: "dev", metin: "Bu *bir* not" }, 2, 8), ctx)).js.join("\n");
    expect(yok).toContain("},2.36)");
  });

  it("kapanış: damga, yorum kutusu ve daktilo kelime anında; daktilo sahne bitmeden biter", async () => {
    const l = await render(sahne({ kalip: "kapanis", baslik: "Önce *kaydet*", ust: "YORUMLARA YAZ", damga: "SEMİNER", kelime: 10 }, 0, 6), ctx);
    const html = l.html.join("");
    expect(html).toContain("SEMİNER");
    expect(html).toContain('id="sc-s1-t"');
    const js = l.js.join("\n").replace(/\s/g, "");
    const m = /n:7,duration:([\d.]+)[\s\S]*?\},5\)/.exec(js);
    expect(m).toBeTruthy();
    expect(5 + Number(m![1])).toBeLessThanOrEqual(6);
  });

  it("kanca: sonuç kartı en geç sahnenin yarısında açılır, onay işareti bitimden ≥0,6 sn önce gelir", async () => {
    // sonucKelime 40 → 20 sn; sahne 0–8 sn → kart 4. sn'de
    const js = (await render(sahne({ ...KANCA, sonucKelime: 40 }, 0, 8), ctx)).js.join("\n");
    expect(js).toContain('"#sc-s1-k",{opacity:0,y:60,scale:0.92},{opacity:1,y:0,scale:1,duration:0.45,ease:"back.out(1.6)"},4)');
    const ok = /"#sc-s1-ok".*\},([\d.]+)\);/.exec(js);
    expect(Number(ok![1])).toBeLessThanOrEqual(8 - 0.6);
    const son = /"#sc-s1-b21".*\},([\d.]+)\);/.exec(js);
    expect(Number(son![1])).toBeLessThan(8 - 0.6);
  });

  it("istem: kart içeriğe göre yükselir ve başlık ile altyazı arasında ortalanır (min-height yok)", async () => {
    const { HAREKETLI_CSS } = await import("../../src/uret/render/hareketli-css.ts");
    expect(HAREKETLI_CSS).toMatch(/\.hz-mk\{[^}]*top:420px;height:1140px;display:flex;align-items:center/);
    expect(HAREKETLI_CSS).toMatch(/\.hz-m\{[^}]*font-size:52px/);
    expect(HAREKETLI_CSS.match(/\.sc \.hz-m\{[^}]*\}/)![0]).not.toContain("min-height");
    const html = (await render(sahne({ kalip: "istem", baslik: "x", metin: "kısa", kelime: 1 }), ctx)).html.join("");
    expect(html).toContain('class="hz-mk"');
  });

  it("satirlar ve dev: içerik bloğu 420–1560 aralığında dikey ortalanır; satırlar büyük", async () => {
    const { HAREKETLI_CSS: css } = await import("../../src/uret/render/hareketli-css.ts");
    expect(css).toMatch(/\.hz-r\{[^}]*top:420px;height:1140px;[^}]*justify-content:center/);
    expect(css).toMatch(/\.hz-v\{[^}]*top:420px;height:1140px;[^}]*align-content:center/);
    expect(css).toMatch(/\.hz-l\{[^}]*padding:40px/);
    expect(css).toMatch(/\.hz-l div\{font-size:58px/);
  });

  it("noktalama önceki kelimeye (vurgu span'ine) yapışık kalır; dev'de de", async () => {
    const baslik = (await render(sahne({ kalip: "satirlar", baslik: "Önce *kaydet*, sonra yaz", satirlar: [{ baslik: "a", kelime: 1 }] }), ctx)).html.join("");
    expect(baslik).toContain("<i>kaydet,</i></span>");
    expect(baslik).not.toContain("<span id=\"sc-s1-bw2\">,");
    expect(baslik).toContain('id="sc-s1-bw3"'); // Önce, kaydet, sonra, yaz
    expect(baslik).not.toContain('id="sc-s1-bw4"');
    const dev = (await render(sahne({ kalip: "dev", metin: "Bu *not*. Yaz!" }), ctx)).html.join("");
    expect(dev).toContain("<i>not.</i>");
    expect(dev).not.toContain('id="sc-s1-dw3"');
  });
});
