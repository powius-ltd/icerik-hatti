/**
 * Düşük yükte başlatma kapısı: render öncesi 1 dk yük ortalaması eşiğin altına inene kadar bekler.
 * Neden: HF'nin BeginFrame yoklaması (sabit 2 sn) yük ~6'nın üstünde düşüyor, render ~3 kat yavaşlıyor (HIZ.md).
 * Üst süre dolunca yine başlar ve uyarı yazar; hattı kilitlemez. agir'in kendi eşiğinden (8) bağımsızdır.
 */
import { loadavg } from "node:os";

export interface YukKapisiAyar {
  /** 1 dk yük ortalaması bunun altındaysa geçer (vars. 6). */
  esik?: number;
  /** En uzun bekleme (vars. 45 dk). */
  ustSureMs?: number;
  /** Yoklama aralığı (vars. 30 sn). */
  aralikMs?: number;
  gunluk?: (satir: string) => void;
  /** Testte sahtelenir. */
  yukOku?: () => number;
  uyu?: (ms: number) => Promise<void>;
  simdi?: () => number;
}

export interface YukKapisiSonucu {
  bekledigiMs: number;
  yuk: number;
  zamanAsimi: boolean;
}

export const YUK_ESIK = 6;
export const YUK_UST_SURE_MS = 45 * 60 * 1000;
const ARALIK_MS = 30 * 1000;

const uyuGercek = (ms: number) => new Promise<void>((coz) => setTimeout(coz, ms));

export async function yukDusukBekle(a: YukKapisiAyar = {}): Promise<YukKapisiSonucu> {
  const esik = a.esik ?? YUK_ESIK;
  const ust = a.ustSureMs ?? YUK_UST_SURE_MS;
  const aralik = a.aralikMs ?? ARALIK_MS;
  const yukOku = a.yukOku ?? (() => loadavg()[0]!);
  const uyu = a.uyu ?? uyuGercek;
  const simdi = a.simdi ?? Date.now;
  const gunluk = a.gunluk ?? (() => undefined);
  const bas = simdi();
  let yuk = yukOku();
  if (yuk < esik) return { bekledigiMs: 0, yuk, zamanAsimi: false };
  gunluk(`yük kapısı: 1 dk yük ${yuk.toFixed(1)} ≥ ${esik}, en çok ${Math.round(ust / 60000)} dk bekleniyor`);
  for (;;) {
    const gecen = simdi() - bas;
    if (gecen >= ust) {
      gunluk(`UYARI yük kapısı: ${Math.round(gecen / 60000)} dk beklendi, yük hâlâ ${yuk.toFixed(1)}; render yine başlıyor (yavaş olabilir)`);
      return { bekledigiMs: gecen, yuk, zamanAsimi: true };
    }
    await uyu(Math.min(aralik, ust - gecen));
    yuk = yukOku();
    if (yuk < esik) {
      const bekledi = simdi() - bas;
      gunluk(`yük kapısı: yük ${yuk.toFixed(1)}, ${Math.round(bekledi / 1000)} sn beklendi, render başlıyor`);
      return { bekledigiMs: bekledi, yuk, zamanAsimi: false };
    }
  }
}
