import { describe, expect, it } from "vitest";
import { yukDusukBekle } from "../../../src/uret/render/yuk-kapisi.ts";

function sahte(yukler: number[]) {
  let t = 0;
  const satirlar: string[] = [];
  return {
    satirlar,
    zaman: () => t,
    ayar: { yukOku: () => (yukler.length > 1 ? yukler.shift()! : yukler[0]!), uyu: async (ms: number) => { t += ms; }, simdi: () => t, gunluk: (s: string) => satirlar.push(s) },
  };
}

describe("yük kapısı", () => {
  it("yük eşiğin altındaysa beklemeden geçer", async () => {
    const s = sahte([3]);
    expect(await yukDusukBekle(s.ayar)).toEqual({ bekledigiMs: 0, yuk: 3, zamanAsimi: false });
    expect(s.satirlar).toHaveLength(0);
  });

  it("yük düşene dek 30 sn aralıkla yoklar", async () => {
    const s = sahte([12, 8, 6, 5.9]);
    const r = await yukDusukBekle(s.ayar);
    expect(r).toEqual({ bekledigiMs: 90_000, yuk: 5.9, zamanAsimi: false });
  });

  it("üst süre dolunca uyarıyla yine başlar", async () => {
    const s = sahte([20]);
    const r = await yukDusukBekle({ ...s.ayar, ustSureMs: 45 * 60_000 });
    expect(r.zamanAsimi).toBe(true);
    expect(r.bekledigiMs).toBe(45 * 60_000);
    expect(s.satirlar.at(-1)).toMatch(/^UYARI yük kapısı: 45 dk/);
  });

  it("eşik ayarlanabilir", async () => {
    const s = sahte([7]);
    expect((await yukDusukBekle({ ...s.ayar, esik: 8 })).zamanAsimi).toBe(false);
  });
});
