import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/content/data";

export const metadata: Metadata = { title: site.brandName, description: site.tagline };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
