import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { absoluteUrl } from "@/lib/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = posts.map((p) => p.dateModified).sort().at(-1);
  return [
    { url: absoluteUrl("/"), changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/vagas"), changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/blog"), lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.dateModified,
      changeFrequency: "monthly" as const,
      priority: p.cornerstone ? 0.8 : 0.7,
    })),
    { url: absoluteUrl("/anuncie"), changeFrequency: "monthly", priority: 0.4 },
  ];
}
