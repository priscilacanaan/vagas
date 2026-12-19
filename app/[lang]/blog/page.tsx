import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import { blogAuthors, getPosts } from "@/content/blog";
import { site } from "@/content/data";
import { getMessages } from "@/content/i18n";
import { AdSlot } from "@/components/site/AdSlot";
import { JsonLd } from "@/components/site/JsonLd";
import { htmlLang, localePath, asLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/siteUrl";
import { formatDate } from "@/lib/blogFormat";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getMessages(lang).blog;
  return pageMetadata(lang, "/blog", { title: t.title, description: t.description });
}

export default async function BlogPage({ params }: Props) {
  const lang = asLocale((await params).lang);
  const t = getMessages(lang).blog;
  const { title, description } = t;
  const posts = getPosts(lang);
  const blogAuthor = blogAuthors[lang];
  const href = (path: string) => localePath(lang, path);
  const ordered = [...posts].sort((a, b) => Number(!!b.cornerstone) - Number(!!a.cornerstone));
  const [pillar, ...rest] = ordered;

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_300px]">
    <div className="min-w-0">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": absoluteUrl(`${href("/blog")}#blog`),
          name: `${title} | ${site.brandName}`,
          description,
          url: absoluteUrl(href("/blog")),
          inLanguage: htmlLang[lang],
          publisher: { "@type": "Organization", name: site.brandName, url: absoluteUrl(href("/")) },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: absoluteUrl(href(`/blog/${p.slug}`)),
            datePublished: p.datePublished,
            dateModified: p.dateModified,
            author: { "@type": "Organization", name: blogAuthor.name },
          })),
        }}
      />
      <nav aria-label={t.breadcrumb} className="text-sm text-ink-500">
        <a href={href("/")} className="hover:underline">{t.home}</a> <span aria-hidden>/</span> <span>Blog</span>
      </nav>
      <h1 className="font-display mt-3 text-4xl text-ink-900">{title}</h1>
      <p className="mt-3 max-w-2xl text-ink-700">{description}</p>

      <a href={href(`/blog/${pillar.slug}`)} className="group mt-10 block rounded-[var(--radius-card)] bg-night-900 p-8 text-white shadow-lift">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-300">{t.startHere} · {pillar.category}</p>
        <h2 className="font-display mt-3 text-2xl md:text-3xl">{pillar.title}</h2>
        <p className="mt-3 max-w-3xl text-white/75">{pillar.description}</p>
        <p className="mt-5 inline-flex items-center gap-2 font-semibold text-accent-300">
          {t.readGuide} <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
        </p>
      </a>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((p) => (
          <a key={p.slug} href={href(`/blog/${p.slug}`)} className="group flex flex-col rounded-[var(--radius-card)] bg-paper-raised p-6 shadow-soft hover:shadow-lift">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-500">{p.category}</p>
            <h2 className="font-display mt-2 text-xl text-ink-900">{p.title}</h2>
            <p className="mt-2 flex-1 text-sm text-ink-700">{p.description}</p>
            <p className="mt-4 flex items-center gap-3 text-xs text-ink-500">
              <time dateTime={p.dateModified}>{formatDate(p.dateModified, lang)}</time>
              <span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden /> {t.minutes(p.readingMinutes)}</span>
            </p>
          </a>
        ))}
      </div>
    </div>
      <div className="lg:pt-10">
        <div className="lg:sticky lg:top-24"><AdSlot position="blog" /></div>
      </div>
    </div>
  );
}
