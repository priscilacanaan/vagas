"use client";

// Publicidade: banners próprios (vendidos por nós) e Google AdSense, guardados no banco.
import { createRemoteStore } from "@/lib/remoteStore";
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

export const houseAdsStore = createRemoteStore<HouseAd[]>("/api/ads", "ads", []);
export const adSenseStore = createRemoteStore<AdSenseConfig>("/api/settings/adsense", "adsense", { publisherId: "", slots: {} });

export const validPublisher = (id: string) => /^ca-pub-\d{16}$/.test(id);
export const validSlot = (id: string) => /^\d{6,20}$/.test(id);
/** Só aceita endereço web, para não virar link com código. */
export const validLink = (url: string) => /^https?:\/\/\S+$/i.test(url);

export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export const isRunning = (a: HouseAd, day = today()) => a.active && (!a.start || a.start <= day) && (!a.end || a.end >= day);

/** Conta o clique no banner (no servidor; keepalive para não se perder quando a página muda). */
export function countClick(id: string) {
  fetch("/api/clicks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "ad", id }), keepalive: true }).catch(() => undefined);
}

/** Reduz a imagem enviada (largura até 1200 px, WebP) para ficar leve no banco. */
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
