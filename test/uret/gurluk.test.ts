import { describe, expect, it } from "vitest";
import { GURLUK, normalizeFilter } from "../../src/uret/render/gurluk.ts";

describe("gürlük", () => {
  it("doğrusal loudnorm'dan sonra tepe sınırlayıcı gelir", () => {
    const f = normalizeFilter(GURLUK, { inputI: "-20", inputTp: "-0.5", inputLra: "3", inputThresh: "-30", targetOffset: "0" });
    expect(f).toMatch(/linear=true,aresample=48000,alimiter=limit=0\.8:/);
  });

});
