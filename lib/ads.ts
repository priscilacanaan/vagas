"use client";

// Publicidade: banners próprios (vendidos por nós) e Google AdSense — modo demonstração.
import { createLocalStore } from "@/lib/localStore";
import { adPositions, type Position } from "@/content/ads";

export { adPositions, type Position };

export type HouseAd = {
  id: string;
  advertiser: string;
  text: string;
  link: string;
  /** Imagem em data URL (opcional). Sem imagem, o banner mostra o texto. */
  image?: string;
  position: Position;
  active: boolean;
  /** AAAA-MM-DD; vazio = sem limite. */
  start?: string;
  end?: string;
  clicks: number;
};

export type AdSenseConfig = { publisherId: string; slots: Partial<Record<Position, string>> };

export const houseAdsStore = createLocalStore<HouseAd[]>("vb-anuncios-v3", []);
export const adSenseStore = createLocalStore<AdSenseConfig>("vb-adsense-v1", { publisherId: "", slots: {} });

export const validPublisher = (id: string) => /^ca-pub-\d{16}$/.test(id);
export const validSlot = (id: string) => /^\d{6,20}$/.test(id);
/** Só aceita endereço web, para não virar link com código. */
export const validLink = (url: string) => /^https?:\/\/\S+$/i.test(url);

export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export const isRunning = (a: HouseAd, day = today()) => a.active && (!a.start || a.start <= day) && (!a.end || a.end >= day);

export function countClick(id: string) {
  houseAdsStore.write(houseAdsStore.read().map((a) => (a.id === id ? { ...a, clicks: a.clicks + 1 } : a)));
}

/** Reduz a imagem enviada (largura até 1200 px, WebP) para caber no navegador. */
export async function imageToDataUrl(file: File): Promise<string> {
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) throw new Error("Use uma imagem PNG, JPG ou WebP.");
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1200 / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/webp", 0.85);
}
