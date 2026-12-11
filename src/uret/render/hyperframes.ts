// Kaynak: kreatif-studyo/src/hf-engine/render.ts (b6aff3d); süreç çalıştırıcı bu reponun `Kosucu`'su
/**
 * HyperFrames çağrısı: önce `check` (hata varsa durur), sonra `render`. Varsayılan tek işçi, 30 fps (mevcut şablonlar).
 * İsteğe bağlı adımlı mod (Kontur, 12 fps): `--fps <n>` ile render, ardından 30 fps'e kare çoğaltma (`kare-cogalt.ts`).
 * İsteğe bağlı yük kapısı (`yuk-kapisi.ts`) render'dan önce düşük yükü bekler.
 * Sürüm sabit (`npx hyperframes@…`). Gerçek render `agir` altında çalıştırılır; testte sahte süreç.
 */
import { rm } from "node:fs/promises";
import { temelEnv } from "../../ortak/surec.ts";
import type { Kosucu } from "../../cozumle/surec-tipleri.ts";
import { gurlukNormallestir, type GurlukHedefi } from "./gurluk.ts";
import { kareCogalt } from "./kare-cogalt.ts";
import { yukDusukBekle, type YukKapisiAyar } from "./yuk-kapisi.ts";

export const HYPERFRAMES_VERSION = "0.8.158";
const NPX = "npx";
const CHECK_TIMEOUT_MS = 10 * 60 * 1000;
const RENDER_TIMEOUT_MS = 90 * 60 * 1000;

function base(args: string[]): string[] {
  return ["--yes", `hyperframes@${HYPERFRAMES_VERSION}`, ...args];
}

export const checkArgs = (hfDir: string): string[] => base(["check", hfDir]);

export interface RenderAyar {
  /** HF `--fps`; verilmezse HF varsayılanı (30). */
  fps?: number;
  /** HF `--workers` (vars. 1). */
  isci?: number;
}

export function renderArgs(hfDir: string, output: string, ayar: RenderAyar = {}): string[] {
  const fps = ayar.fps !== undefined ? ["--fps", String(ayar.fps)] : [];
  return base(["render", hfDir, ...fps, "--workers", String(ayar.isci ?? 1), "--sdr", "--output", output]);
}

/** Adımlı mod: düşük fps render + 30 fps'e çoğaltma. */
export interface AdimliAyar {
  /** Render fps'i (Kontur: 12). */
  fps: number;
  /** Bestenin süresi (sn); çoğaltılmış çıktının kare sayısı buradan. */
  sureSn: number;
  /** HF işçi sayısı (vars. ADIMLI_ISCI). */
  isci?: number;
}

/** Adımlı modda varsayılan HF işçi sayısı (ölçüm: HIZ.md "Hatta bağlama"). */
export const ADIMLI_ISCI = 1;

function ortam(): NodeJS.ProcessEnv {
  return { ...temelEnv(), HOME: process.env.HOME, npm_config_cache: process.env.npm_config_cache };
}

function acikla(adim: string, hfDir: string, stderr: string): Error {
  return new Error(`HyperFrames ${adim} başarısız (${hfDir}): ${stderr.trim().slice(-600) || "ileti yok"}. Ayrıntı için: npx hyperframes@${HYPERFRAMES_VERSION} ${adim} ${hfDir}`);
}

/** Sayfayı denetler; hata (çıkış kodu ≠ 0) varsa Türkçe hatayla durur, uyarılar durdurmaz. */
export async function sayfayiDenetle(hfDir: string, kosucu: Kosucu): Promise<string> {
  const s = await kosucu(NPX, checkArgs(hfDir), { env: ortam(), timeoutMs: CHECK_TIMEOUT_MS });
  if (s.kod !== 0) throw acikla("check", hfDir, s.stderr || s.stdout);
  return s.stdout;
}

export interface OlusturGirdisi {
  hfDir: string;
  output: string;
  gurluk?: GurlukHedefi;
  adimli?: AdimliAyar;
  /** Verilirse render'dan önce düşük yük beklenir. */
  yukKapisi?: YukKapisiAyar;
}

/**
 * check → [yük kapısı] → render → [adımlı: çoğaltma] → [gürlük].
 * Adımlı modda render `<çıktı>.adim.mp4`'e yazılır ve çoğaltılır. `gurluk` verilirse görüntü ham dosyaya (`<çıktı>.ham.mp4`) gider;
 * sesi hedef gürlüğe getirilmiş kopya `output` olur (görüntü kopya). Ara dosyalar silinir.
 */
export async function olustur(girdi: OlusturGirdisi, kosucu: Kosucu): Promise<string> {
  await sayfayiDenetle(girdi.hfDir, kosucu);
  if (girdi.yukKapisi) await yukDusukBekle(girdi.yukKapisi);
  const ham = girdi.gurluk ? `${girdi.output}.ham.mp4` : girdi.output;
  const { adimli } = girdi;
  const renderCikti = adimli ? `${girdi.output}.adim.mp4` : ham;
  const ayar: RenderAyar = adimli ? { fps: adimli.fps, isci: adimli.isci ?? ADIMLI_ISCI } : {};
  const s = await kosucu(NPX, renderArgs(girdi.hfDir, renderCikti, ayar), { env: ortam(), timeoutMs: RENDER_TIMEOUT_MS });
  if (s.kod !== 0) throw acikla("render", girdi.hfDir, s.stderr || s.stdout);
  if (adimli) {
    await kareCogalt({ girdi: renderCikti, cikti: ham, kaynakFps: adimli.fps, sureSn: adimli.sureSn }, kosucu);
    await rm(renderCikti, { force: true });
  }
  if (girdi.gurluk) {
    await gurlukNormallestir({ girdi: ham, cikti: girdi.output, hedef: girdi.gurluk, kosucu });
    await rm(ham, { force: true });
  }
  return girdi.output;
}
