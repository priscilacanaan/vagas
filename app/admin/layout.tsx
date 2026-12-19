import type { Metadata } from "next";
import "../globals.css";
import { GoogleAdSenseHead } from "@/components/site/GoogleAdSense";
import { GoogleTagManagerHead } from "@/components/site/GoogleTagManager";
import { site } from "@/content/data";

// Painel interno: só em português.
export const metadata: Metadata = { title: `Painel | ${site.brandName}`, robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <GoogleTagManagerHead />
        <GoogleAdSenseHead />
      </head>
      <body>{children}</body>
    </html>
  );
}
