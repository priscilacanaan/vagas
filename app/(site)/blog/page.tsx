import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import { blogAuthor, posts } from "@/content/blog";
import { site } from "@/content/data";
import { JsonLd } from "@/components/site/JsonLd";
import { absoluteUrl, siteUrl } from "@/lib/siteUrl";
import { formatDate } from "@/lib/blogFormat";

const title = "Blog de carreira e trabalho remoto";
const description =
  "Guias práticos para conseguir emprego remoto no Brasil: onde achar vagas, como montar o currículo, CLT ou PJ e como trabalhar para empresas de fora.";

export const metadata: Metadata = {
  title: `${title} | ${site.brandName}`,
  description,
  alternates: { canonical: absoluteUrl("/blog") },
  openGraph: { type: "website", title, description, url: absoluteUrl("/blog"), siteName: site.brandName, locale: "pt_BR" },
};

export default function BlogPage() {
  const ordered = [...posts].sort((a, b) => Number(!!b.cornerstone) - Number(!!a.cornerstone));
  const [pillar, ...rest] = ordered;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": absoluteUrl("/blog#blog"),
          name: `${title} | ${site.brandName}`,
          description,
          url: absoluteUrl("/blog"),
          inLanguage: "pt-BR",
          publisher: { "@type": "Organization", name: site.brandName, url: siteUrl },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: absoluteUrl(`/blog/${p.slug}`),
            datePublished: p.datePublished,
            dateModified: p.dateModified,
            author: { "@type": "Organization", name: blogAuthor.name },
          })),
        }}
      />
      <nav aria-label="Trilha" className="text-sm text-ink-500">
        <a href="/" className="hover:underline">Início</a> <span aria-hidden>/</span> <span>Blog</span>
      </nav>
      <h1 className="font-display mt-3 text-4xl text-ink-900">{title}</h1>
      <p className="mt-3 max-w-2xl text-ink-700">{description}</p>

      <a href={`/blog/${pillar.slug}`} className="group mt-10 block rounded-[var(--radius-card)] bg-night-900 p-8 text-white shadow-lift">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-300">Comece por aqui · {pillar.category}</p>
        <h2 className="font-display mt-3 text-2xl md:text-3xl">{pillar.title}</h2>
        <p className="mt-3 max-w-3xl text-white/75">{pillar.description}</p>
        <p className="mt-5 inline-flex items-center gap-2 font-semibold text-accent-300">
          Ler o guia <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
        </p>
      </a>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((p) => (
          <a key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col rounded-[var(--radius-card)] bg-paper-raised p-6 shadow-soft hover:shadow-lift">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">{p.category}</p>
            <h2 className="font-display mt-2 text-xl text-ink-900">{p.title}</h2>
            <p className="mt-2 flex-1 text-sm text-ink-700">{p.description}</p>
            <p className="mt-4 flex items-center gap-3 text-xs text-ink-500">
              <time dateTime={p.dateModified}>{formatDate(p.dateModified)}</time>
              <span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden /> {p.readingMinutes} min de leitura</span>
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
