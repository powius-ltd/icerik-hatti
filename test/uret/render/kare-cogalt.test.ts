import { describe, expect, it } from "vitest";
import type { Kosucu } from "../../../src/cozumle/surec-tipleri.ts";
import { cogaltArgs, kareCogalt } from "../../../src/uret/render/kare-cogalt.ts";

describe("kare çoğaltma", () => {
  const g = { girdi: "a.mp4", cikti: "b.mp4", kaynakFps: 12, sureSn: 5.6 };

  it("girişte -r 12, çıkışta fps=30 ve süreden kare sayısı (HIZ.md tarifi)", () => {
    const a = cogaltArgs(g);
    expect(a.slice(a.indexOf("-r"), a.indexOf("-r") + 4)).toEqual(["-r", "12", "-i", "a.mp4"]);
    expect(a).toContain("fps=30");
    expect(a[a.indexOf("-frames:v") + 1]).toBe("168");
    expect(a[a.indexOf("-preset") + 1]).toBe("veryfast");
    expect(a[a.indexOf("-c:a") + 1]).toBe("copy");
    expect(a).toContain("0:a?");
    expect(a.at(-1)).toBe("b.mp4");
  });

  it("40 sn → 1200 kare", () => {
    const a = cogaltArgs({ ...g, sureSn: 40 });
    expect(a[a.indexOf("-frames:v") + 1]).toBe("1200");
  });

  it("ffmpeg hatası Türkçe iletiyle durur", async () => {
    const k: Kosucu = async () => ({ kod: 1, stdout: "", stderr: "bozuk" });
    await expect(kareCogalt(g, k)).rejects.toThrow(/kare çoğaltma başarısız.*bozuk/);
  });

  it("geçersiz fps/süre reddedilir", async () => {
    const k: Kosucu = async () => ({ kod: 0, stdout: "", stderr: "" });
    await expect(kareCogalt({ ...g, sureSn: 0 }, k)).rejects.toThrow(/pozitif/);
  });
});
