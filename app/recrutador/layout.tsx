import type { Metadata } from "next";
import "../globals.css";
import { GoogleAdSenseHead } from "@/components/site/GoogleAdSense";
import { site } from "@/content/data";

// Área do recrutador: só em português e fora das buscas.
export const metadata: Metadata = { title: `Área do recrutador | ${site.brandName}`, robots: { index: false, follow: false } };

export default function RecruiterLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <GoogleAdSenseHead />
      </head>
      <body>{children}</body>
    </html>
  );
}
