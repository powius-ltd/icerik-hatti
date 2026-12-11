import { describe, expect, it } from "vitest";
import type { Kosucu } from "../../../src/cozumle/surec-tipleri.ts";
import { ADIMLI_ISCI, HYPERFRAMES_VERSION, olustur, renderArgs } from "../../../src/uret/render/hyperframes.ts";
import { GURLUK } from "../../../src/uret/render/gurluk.ts";
import { cogaltArgs } from "../../../src/uret/render/kare-cogalt.ts";

type Cagri = { komut: string; args: string[] };

function sahteKosucu(cagrilar: Cagri[]): Kosucu {
  const olcum = JSON.stringify({ input_i: "-14.0", input_tp: "-1.6", input_lra: "3", input_thresh: "-24", target_offset: "0" });
  return async (komut, args) => {
    cagrilar.push({ komut, args });
    const loudnormOlcum = komut === "ffmpeg" && args.includes("-vn");
    return { kod: 0, stdout: "", stderr: loudnormOlcum ? `...\n${olcum}\n` : "" };
  };
}

describe("hyperframes render", () => {
  it("varsayılan render argümanları değişmedi (fps yok, tek işçi)", () => {
    expect(renderArgs("hf", "o.mp4")).toEqual(["--yes", `hyperframes@${HYPERFRAMES_VERSION}`, "render", "hf", "--workers", "1", "--sdr", "--output", "o.mp4"]);
  });

  it("fps ve işçi verilirse bayraklara girer", () => {
    expect(renderArgs("hf", "o.mp4", { fps: 12, isci: 3 })).toEqual(["--yes", `hyperframes@${HYPERFRAMES_VERSION}`, "render", "hf", "--fps", "12", "--workers", "3", "--sdr", "--output", "o.mp4"]);
  });

  it("varsayılan akış: check → render, çoğaltma yok", async () => {
    const c: Cagri[] = [];
    await olustur({ hfDir: "hf", output: "/k/final.mp4" }, sahteKosucu(c));
    expect(c.map((x) => x.args[2])).toEqual(["check", "render"]);
    expect(c[1]!.args).not.toContain("--fps");
    expect(c[1]!.args.at(-1)).toBe("/k/final.mp4");
  });

  it("adımlı mod: 12 fps render → 30 fps çoğaltma → gürlük", async () => {
    const c: Cagri[] = [];
    await olustur({ hfDir: "hf", output: "/k/final.mp4", gurluk: GURLUK, adimli: { fps: 12, sureSn: 5.6 } }, sahteKosucu(c));
    const [check, render, cogalt, ...gurluk] = c;
    expect(check!.args[2]).toBe("check");
    expect(render!.args).toEqual(renderArgs("hf", "/k/final.mp4.adim.mp4", { fps: 12, isci: ADIMLI_ISCI }));
    expect(cogalt!.komut).toBe("ffmpeg");
    expect(cogalt!.args).toEqual(cogaltArgs({ girdi: "/k/final.mp4.adim.mp4", cikti: "/k/final.mp4.ham.mp4", kaynakFps: 12, sureSn: 5.6 }));
    expect(gurluk.map((x) => x.komut)).toEqual(["ffmpeg", "ffmpeg", "ffmpeg"]);
    expect(gurluk[1]!.args.at(-1)).toBe("/k/final.mp4");
  });

  it("adımlı mod gürlüksüz: çoğaltma doğrudan çıktıya yazar", async () => {
    const c: Cagri[] = [];
    await olustur({ hfDir: "hf", output: "/k/f.mp4", adimli: { fps: 12, sureSn: 40, isci: 2 } }, sahteKosucu(c));
    expect(c).toHaveLength(3);
    expect(c[1]!.args).toContain("--fps");
    expect(c[1]!.args.slice(c[1]!.args.indexOf("--workers"), c[1]!.args.indexOf("--workers") + 2)).toEqual(["--workers", "2"]);
    expect(c[2]!.args.at(-1)).toBe("/k/f.mp4");
  });

  it("yük kapısı verilirse render'dan önce bekler", async () => {
    const c: Cagri[] = [];
    const yukler = [9, 4];
    let t = 0;
    const satirlar: string[] = [];
    await olustur(
      { hfDir: "hf", output: "/k/f.mp4", yukKapisi: { yukOku: () => yukler.shift()!, uyu: async (ms) => { t += ms; }, simdi: () => t, gunluk: (s) => satirlar.push(s) } },
      sahteKosucu(c),
    );
    expect(t).toBe(30_000);
    expect(satirlar.at(-1)).toMatch(/render başlıyor/);
    expect(c.map((x) => x.args[2])).toEqual(["check", "render"]);
  });

  it("render hatası Türkçe iletiyle durur, çoğaltma koşmaz", async () => {
    const c: Cagri[] = [];
    const k: Kosucu = async (komut, args) => {
      c.push({ komut, args });
      return args[2] === "render" ? { kod: 1, stdout: "", stderr: "patladı" } : { kod: 0, stdout: "", stderr: "" };
    };
    await expect(olustur({ hfDir: "hf", output: "/k/f.mp4", adimli: { fps: 12, sureSn: 5 } }, k)).rejects.toThrow(/HyperFrames render başarısız/);
    expect(c).toHaveLength(2);
  });
});
