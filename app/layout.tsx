import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/content/data";
import { GoogleTagManagerHead } from "@/components/site/GoogleTagManager";

export const metadata: Metadata = { title: site.brandName, description: site.tagline };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <GoogleTagManagerHead />
      </head>
      <body>{children}</body>
    </html>
  );
}
