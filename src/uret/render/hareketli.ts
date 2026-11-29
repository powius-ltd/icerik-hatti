/**
 * Hareketli şablon (IHT-17): koyu sohbet ekranı, her öğe hareketle gelir. Kalıplar:
 *   kanca    → başlık kelime kelime vurur, pencere kayar, istem daktiloyla yazılır, sonuç kartı kurulur
 *   satirlar → numaralı satırlar sağdan kayar (`sec` olan vurgulu + nabız)
 *   istem    → büyük istem kartı, daktilo, `[[vurgu]]` sonra boyanır, damga iner
 *   dev      → ekranı dolduran cümle; kelimeler konuşmayla vurur
 *   kapanis  → SEMİNER damgası + yorum kutusuna daktilo
 * Kelime sıraları sahneye görelidir (0 = sahnenin ilk kelimesi). Renkler yalnız tema belirteçlerinden (CSS `hareketli-css.ts`).
 */
import { z } from "zod";
import { HAREKETLI_CSS } from "./hareketli-css.ts";
import { fmt, type Layer } from "./layer.ts";
import { fade, jsStr, pulse, slide, typer, typerDuration } from "./motion-kit.ts";
import type { Sahne } from "./plan.ts";
import { atWord, esc, scenePrefix, shell, SHELL_CSS } from "./shell.ts";
import type { SceneContext, TemplateScene } from "./types.ts";

const Kelime = z.number().int().nonnegative();

export const HareketSahneTaban = z.object({
  kalip: z.enum(["kanca", "satirlar", "istem", "dev", "kapanis"]),
  /** `*vurgu*` italik mavi olur. */
  baslik: z.string().min(1).max(60).optional(),
  /** kanca: pencere içindeki kullanıcı istemi. */
  istem: z.string().min(1).max(160).optional(),
  istemKelime: Kelime.optional(),
  sonuc: z.object({ baslik: z.string().min(1).max(30), bolumler: z.array(z.string().min(1).max(24)).min(1).max(4) }).optional(),
  sonucKelime: Kelime.optional(),
  satirlar: z.array(z.object({ baslik: z.string().min(1).max(40), alt: z.string().max(50).optional(), kelime: Kelime, sec: z.boolean().optional() })).min(1).max(4).optional(),
  /** istem: `[[vurgu]]` işaretli metin; dev: `*vurgu*` işaretli cümle. */
  metin: z.string().min(1).max(220).optional(),
  kelime: Kelime.optional(),
  damga: z.string().min(1).max(14).optional(),
  damgaKelime: Kelime.optional(),
  /** dev: metnin her kelimesi için konuşma kelime sırası. */
  kelimeler: z.array(Kelime).optional(),
  /** kapanis: damga üstündeki yazı. */
  ust: z.string().max(30).optional(),
});

const GEREKEN: Record<z.infer<typeof HareketSahneTaban>["kalip"], readonly (keyof z.infer<typeof HareketSahneTaban>)[]> = {
  kanca: ["baslik", "istem", "istemKelime", "sonuc", "sonucKelime"],
  satirlar: ["baslik", "satirlar"],
  istem: ["baslik", "metin", "kelime"],
  dev: ["metin"],
  kapanis: ["baslik", "ust", "damga", "kelime"],
};

function kontrol(p: z.infer<typeof HareketSahneTaban>, ctx: z.RefinementCtx): void {
  for (const alan of GEREKEN[p.kalip]) if (p[alan] === undefined) ctx.addIssue({ code: "custom", path: [alan], message: `${p.kalip} kalıbı "${alan}" alanı ister.` });
  if (p.kalip === "dev" && p.kelimeler && p.metin && p.kelimeler.length !== sozcukler(p.metin).length) ctx.addIssue({ code: "custom", path: ["kelimeler"], message: `dev kalıbında "kelimeler" metindeki kelime sayısı kadar olmalı.` });
}

export const HareketSahne = HareketSahneTaban.superRefine(kontrol);
export type HareketSahne = z.infer<typeof HareketSahne>;
export const HareketParams = HareketSahneTaban.extend({ ilk: Kelime }).superRefine(kontrol);

/** Metni boşluklara göre kelimelere ayırır; `*…*` içindekiler vurgulu işaretlenir. */
function sozcukler(metin: string): { t: string; v: boolean }[] {
  const out: { t: string; v: boolean }[] = [];
  metin.split("*").forEach((parca, i) => {
    // Noktalama önceki kelimeye (vurgu ise onun span'ine) yapışık kalır.
    const bas = /^[,.:;!?…]+/.exec(parca)?.[0] ?? "";
    if (bas && out.length > 0) out[out.length - 1]!.t += bas;
    for (const t of parca.slice(out.length > 0 ? bas.length : 0).split(/\s+/).filter(Boolean)) out.push({ t, v: i % 2 === 1 });
  });
  return out;
}

const sozHtml = (s: { t: string; v: boolean }): string => (s.v ? `<i>${esc(s.t)}</i>` : esc(s.t));

/** Daktilo hızı: varsayılan hıza göre `en geç` anına sığmıyorsa hızlandırır. */
function hiz(metin: string, basla: number, enGec: number, varsayilan = 28): number {
  const sure = Math.max(enGec - basla, 0.4);
  return Math.max(varsayilan, [...metin].length / sure);
}

/** Kelime vuruşu: ilk kelime sahne başında (ilk sahnede saydam geçiş yok, boş kare olmaz), diğerleri `zamanlar[k]`. */
function vurus(sel: string, ilkSaydam: boolean, zamanlar: number[]): string[] {
  return zamanlar.map((t, k) => `tl.fromTo(${jsStr(`${sel}${k}`)},{opacity:${k === 0 && !ilkSaydam ? 1 : 0},y:60,scale:1.25},{opacity:1,y:0,scale:1,duration:0.32,ease:"back.out(2.2)"},${fmt(t)});`);
}

/** Başlık kelimeleri `0.22` sn aralıkla vurur; sahneye sığacak kadar sıkışır. */
function aralik(scene: Sahne, adet: number): number[] {
  const adim = Math.min(0.22, Math.max((scene.end - scene.start) * 0.4, 0.3) / Math.max(adet, 1));
  return Array.from({ length: adet }, (_, k) => (k === 0 ? scene.start : scene.start + 0.15 + k * adim));
}

const baslikBoyu = (baslik: string, buyuk: boolean): number => {
  const n = baslik.replaceAll("*", "").length;
  return n <= (buyuk ? 20 : 26) ? (buyuk ? 112 : 92) : n <= 34 ? 92 : 78;
};

function baslikKatman(params: z.infer<typeof HareketSahneTaban>, p: string, scene: Sahne): { html: string; js: string[] } {
  const sz = sozcukler(params.baslik ?? "");
  const html = `<div class="hz-h" id="${p}-h" style="font-size:${baslikBoyu(params.baslik ?? "", params.kalip === "kanca")}px">${sz.map((s, k) => `<span id="${p}-bw${k}">${sozHtml(s)}</span>`).join(" ")}</div>`;
  return { html, js: vurus(`#${p}-bw`, scene.start > 0, aralik(scene, sz.length)) };
}

/** `[[vurgu]]` işaretli metni harf harf açılan öğelere böler. */
function harfHtml(metin: string): { html: string; adet: number } {
  let adet = 0;
  const harfler = (s: string): string => [...s].map((c) => { adet++; return `<span class="ch">${esc(c)}</span>`; }).join("");
  const html = metin.split(/\[\[(.+?)\]\]/).map((parca, i) => (i % 2 === 1 ? `<span class="v">${harfler(parca)}</span>` : harfler(parca))).join("");
  return { html, adet };
}

export async function render(scene: Sahne, ctx: SceneContext): Promise<Layer> {
  const sonuc = HareketParams.safeParse(scene.params);
  if (!sonuc.success) throw new Error(`Sahne "${scene.id}": ${sonuc.error.issues[0]?.message ?? "hareket alanları geçersiz."}`);
  const params = sonuc.data;
  const p = scenePrefix(scene);
  const an = (k: number, ne: string): number => atWord(ctx, scene, params.ilk + k, ne);
  const sure = scene.end - scene.start;
  const js: string[] = [`tl.fromTo(${jsStr(`#${p} .hz-i`)},{scale:0.8,opacity:0.4},{scale:1.15,opacity:1,duration:3,ease:"sine.inOut",yoyo:true,repeat:${Math.max(0, Math.ceil(sure / 3) - 1)}},${fmt(scene.start)});`];
  let ic = "";

  if (params.kalip === "dev") {
    const sz = sozcukler(params.metin!);
    ic = `<div class="hz-v" id="${p}-v">${sz.map((s, k) => `<span id="${p}-dw${k}">${sozHtml(s)}</span>`).join("")}</div>`;
    const zamanlar = sz.map((_, k) => (k === 0 ? scene.start : params.kelimeler ? an(params.kelimeler[k]!, `${k + 1}. kelime`) : scene.start + k * 0.18));
    js.push(...vurus(`#${p}-dw`, scene.start > 0, zamanlar));
  } else {
    const b = baslikKatman(params, p, scene);
    ic = b.html;
    js.push(...b.js);
  }

  if (params.kalip === "kanca") {
    const bolumler = params.sonuc!.bolumler;
    const t0 = an(params.istemKelime!, "istem");
    const tS = Math.min(an(params.sonucKelime!, "sonuç kartı"), scene.start + 0.5 * sure);
    const cps = hiz(params.istem!, t0, Math.min(tS, scene.end) - 0.1);
    const bar = bolumler.length <= 3 ? 2 : 1;
    const ogeler = bolumler.flatMap((_, i) => [`#${p}-e${i}`, ...Array.from({ length: bar }, (__, j) => `#${p}-b${i}${j}`)]);
    ic += `<div class="hz-w" id="${p}-w"><div class="bar"><span></span><span></span><span></span></div><div class="hz-s"><span id="${p}-t"></span><span class="hz-c" id="${p}-c"></span></div>` +
      `<div class="hz-k" id="${p}-k"><div class="hz-t" id="${p}-ok"><svg viewBox="0 0 56 56"><path d="M10 30L23 42L47 14"/></svg></div><h3>${esc(params.sonuc!.baslik)}</h3>` +
      bolumler.map((s, i) => `<em id="${p}-e${i}">${esc(s)}</em>${Array.from({ length: bar }, (_, j) => `<span class="b${j ? " kisa" : ""}" id="${p}-b${i}${j}"></span>`).join("")}`).join("") + `</div></div>`;
    const w = jsStr(`#${p}-w`);
    js.push(`tl.fromTo(${w},{y:700,rotation:4},{y:0,rotation:0,duration:0.7,ease:"power4.out"},${fmt(scene.start + 0.6)});`,
      typer(`#${p}-t`, params.istem!, t0, cps), pulse(`#${p}-c`, t0, Math.max(typerDuration(params.istem!, cps), 0.5), { period: 0.3, low: 0 }), fade(`#${p}-c`, t0 + typerDuration(params.istem!, cps) + 0.2, { to: 0, dur: 0.1 }),
      `tl.fromTo(${jsStr(`#${p}-k`)},{opacity:0,y:60,scale:0.92},{opacity:1,y:0,scale:1,duration:0.45,ease:"back.out(1.6)"},${fmt(tS)});`);
    // Satırlar 0,12 sn aralıkla dolar (sığmazsa sıkışır); onay işareti sahne bitiminden en az 0,6 sn önce gelir.
    const adim = Math.min(0.12, Math.max(scene.end - 1.05 - (tS + 0.5), 0.2) / ogeler.length);
    ogeler.forEach((o, n) => js.push(o.includes("-b") ? `tl.fromTo(${jsStr(o)},{scaleX:0},{scaleX:1,duration:0.3,ease:"power2.out"},${fmt(tS + 0.5 + n * adim)});` : `tl.fromTo(${jsStr(o)},{opacity:0,x:-30},{opacity:1,x:0,duration:0.25},${fmt(tS + 0.5 + n * adim)});`));
    js.push(`tl.fromTo(${jsStr(`#${p}-ok`)},{scale:0,rotation:-90},{scale:1,rotation:0,duration:0.45,ease:"back.out(3)"},${fmt(Math.min(tS + 0.6 + ogeler.length * adim, scene.end - 0.6))});`,
      `tl.to(${w},{scale:1.03,duration:2.2,ease:"sine.inOut"},${fmt(tS + 0.3)});`);
  } else if (params.kalip === "satirlar") {
    const satirlar = params.satirlar!;
    ic += `<div class="hz-r">${satirlar.map((s, i) => `<div class="hz-l${s.sec ? " sec" : ""}" id="${p}-l${i}"><b>${i + 1}</b><div>${esc(s.baslik)}${s.alt ? `<small>${esc(s.alt)}</small>` : ""}</div></div>`).join("")}</div>`;
    satirlar.forEach((s, i) => {
      const t = an(s.kelime, `satır ${i + 1}`);
      js.push(slide(`#${p}-l${i}`, t, { dx: 1100, dy: 0, dur: 0.5, ease: "power4.out" }));
      if (s.sec) js.push(`tl.fromTo(${jsStr(`#${p}-l${i}`)},{scale:1},{scale:1.05,duration:0.25,yoyo:true,repeat:1,ease:"sine.inOut"},${fmt(t + 0.55)});`);
    });
  } else if (params.kalip === "istem") {
    const t0 = an(params.kelime!, "istem metni");
    const tD = params.damgaKelime !== undefined ? an(params.damgaKelime, "damga") : undefined;
    const { html, adet } = harfHtml(params.metin!);
    const cps = hiz(params.metin!, t0, Math.min(tD ?? scene.end, scene.end) - 0.7, 34);
    const bitis = t0 + adet / cps;
    const sel = `#${p}-m .ch`;
    ic += `<div class="hz-mk"><div class="hz-m" id="${p}-m">${html}<div class="hz-d" id="${p}-d" style="transform:rotate(-6deg)">${esc(params.damga ?? "KOPYALA ↓")}</div></div></div>`;
    js.push(`tl.set(${jsStr(sel)},{opacity:0},0);`, `tl.to(${jsStr(sel)},{opacity:1,duration:0.01,ease:"none",stagger:${fmt(1 / cps)}},${fmt(t0)});`,
      `tl.to(${jsStr(`#${p}-m .v`)},{backgroundSize:"100% 100%",duration:0.4,ease:"power2.out",stagger:0.15},${fmt(bitis + 0.1)});`,
      `tl.fromTo(${jsStr(`#${p}-d`)},{scale:2.4,opacity:0,rotation:-14},{scale:1,opacity:1,rotation:-6,duration:0.35,ease:"power4.in"},${fmt(tD ?? Math.min(bitis + 0.8, scene.end - 0.5))});`);
  } else if (params.kalip === "kapanis") {
    const damga = params.damga!;
    const y = an(params.kelime!, "yorum kutusu");
    ic += `<div class="hz-u" id="${p}-u">${esc(params.ust!)}</div><div class="hz-p" id="${p}-d" style="transform:rotate(-3deg)">${esc(damga)}</div><div class="hz-y"><em>SEN</em><span id="${p}-t"></span></div>`;
    js.push(fade(`#${p}-u`, scene.start, { dur: 0.3 }), `tl.fromTo(${jsStr(`#${p}-d`)},{scale:1.7,opacity:0,rotation:-3},{scale:1,opacity:1,rotation:-3,duration:0.35,ease:"power4.in"},${fmt(scene.start + 0.15)});`, typer(`#${p}-t`, damga, y, hiz(damga, y, scene.end - 0.3, 10)));
  }

  const backdrop = `<div class="hz-z"></div><div class="hz-g"></div><div class="hz-i"></div>`;
  return shell({ scene, inner: ic, js, backdrop });
}

export const hareketliTemplate: TemplateScene<Sahne> = { name: "hareketli", singleton: false, css: [SHELL_CSS, HAREKETLI_CSS], render };
