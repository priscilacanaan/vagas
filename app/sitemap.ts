import type { MetadataRoute } from "next";
import { getPostByKey, postImages, posts, postPaths } from "@/content/blog";
import { htmlLang, localePath, locales } from "@/lib/i18n";
import { type LocalizedPaths } from "@/lib/seo";
import { absoluteUrl } from "@/lib/siteUrl";

type Entry = MetadataRoute.Sitemap[number];

/** Uma entrada por idioma, cada uma com os links hreflang para as outras versões. */
function localized(paths: LocalizedPaths, rest: Omit<Entry, "url" | "alternates">): MetadataRoute.Sitemap {
  const urlFor = (l: (typeof locales)[number]) => absoluteUrl(localePath(l, typeof paths === "string" ? paths : paths[l]));
  const languages = Object.fromEntries(locales.map((l) => [htmlLang[l], urlFor(l)]));
  return locales.map((l) => ({ url: urlFor(l), alternates: { languages }, ...rest }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = posts.map((p) => p.dateModified).sort().at(-1);
  return [
    ...localized("/", { changeFrequency: "daily", priority: 1 }),
    ...localized("/vagas", { changeFrequency: "daily", priority: 0.9 }),
    ...localized("/blog", { lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 }),
    ...posts.flatMap((p) =>
      localized(postPaths(p.key), { lastModified: p.dateModified, changeFrequency: "monthly", priority: p.cornerstone ? 0.8 : 0.7 }).map((entry, i) => {
        // Imagens do artigo no idioma desta entrada (localized segue a ordem de `locales`).
        const post = getPostByKey(locales[i], p.key);
        const images = post ? postImages(post).map((img) => absoluteUrl(img.src)) : [];
        return images.length > 0 ? { ...entry, images } : entry;
      }),
    ),
    ...localized("/anuncie", { changeFrequency: "monthly", priority: 0.4 }),
  ];
}
