import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/siteUrl";

// Libera o site para o Google e para os buscadores com IA; o painel fica fora.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
