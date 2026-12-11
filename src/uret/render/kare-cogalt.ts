/**
 * Adımlı (kısıtlı) animasyon için kare çoğaltma: düşük fps'li ham render (ör. 12) ffmpeg ile yayın fps'ine (30) çıkarılır.
 * Girişte `-r <kaynak>` şart: mp4 zaman damgası yuvarlaması kare eşlemesini kaydırmasın (çıkış karesi k = giriş ⌊k·kaynak/hedef⌋).
 * Ses varsa dokunulmadan kopyalanır. Tarif: docs/tasarim/2026-12-10-kontur-hareket/HIZ.md.
 */
import type { Kosucu } from "../../cozumle/surec-tipleri.ts";
import { temelEnv } from "../../ortak/surec.ts";

export const HEDEF_FPS = 30;
const FFMPEG_TIMEOUT_MS = 20 * 60 * 1000;

export interface CogaltGirdisi {
  girdi: string;
  cikti: string;
  /** Ham render'ın fps'i (ör. 12). */
  kaynakFps: number;
  /** Bestenin süresi; çıkış kare sayısı = round(sureSn · hedef fps). */
  sureSn: number;
  hedefFps?: number;
}

export function cogaltArgs(g: CogaltGirdisi): string[] {
  const hedef = g.hedefFps ?? HEDEF_FPS;
  const kare = Math.round(g.sureSn * hedef);
  return [
    "-v", "error", "-y", "-threads", "4",
    "-r", String(g.kaynakFps), "-i", g.girdi,
    "-map", "0:v:0", "-map", "0:a?",
    "-vf", `fps=${hedef}`, "-frames:v", String(kare),
    "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-pix_fmt", "yuv420p",
    "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-c:a", "copy", "-movflags", "+faststart", g.cikti,
  ];
}

/** Ham düşük fps videoyu hedef fps'e çoğaltıp `cikti`'ya yazar. */
export async function kareCogalt(g: CogaltGirdisi, kosucu: Kosucu): Promise<string> {
  if (!(g.kaynakFps > 0) || !(g.sureSn > 0)) throw new Error(`Kare çoğaltma için fps ve süre pozitif olmalı (fps ${g.kaynakFps}, süre ${g.sureSn}).`);
  const s = await kosucu("ffmpeg", cogaltArgs(g), { env: temelEnv(), timeoutMs: FFMPEG_TIMEOUT_MS });
  if (s.kod !== 0) throw new Error(`ffmpeg kare çoğaltma başarısız (${g.girdi}): ${s.stderr.trim().slice(-300) || "ileti yok"}`);
  return g.cikti;
}
