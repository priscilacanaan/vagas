import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Lightbulb } from "lucide-react";
import { blogAuthors, getPost, getPostByKey, getPosts, plainText, postImages, postPaths, type BlogBlock } from "@/content/blog";
import { site } from "@/content/data";
import { getMessages } from "@/content/i18n";
import { AdSlot } from "@/components/site/AdSlot";
import { JsonLd } from "@/components/site/JsonLd";
import { RichText } from "@/components/site/RichText";
import { htmlLang, localePath, ogLocale, locales, asLocale, type Locale } from "@/lib/i18n";
import { alternates } from "@/lib/seo";
import { absoluteUrl } from "@/lib/siteUrl";
import { formatDate } from "@/lib/blogFormat";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams({ params }: { params: { lang: string } }) {
  return getPosts(asLocale(params.lang)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lang = asLocale((await params).lang);
  const post = getPost(lang, slug);
  if (!post) return {};
  const blogAuthor = blogAuthors[lang];
  const url = absoluteUrl(localePath(lang, `/blog/${post.slug}`));
  const images = postImages(post).map((i) => ({ url: absoluteUrl(i.src), width: i.width, height: i.height, alt: i.alt }));
  return {
    title: `${post.seoTitle} | ${site.brandName}`,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: blogAuthor.name }],
    alternates: alternates(lang, postPaths(post.key)),
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      siteName: site.brandName,
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: [blogAuthor.name],
      section: post.category,
      tags: post.keywords,
      ...(images.length > 0 && { images }),
    },
    twitter: {
      card: images.length > 0 ? "summary_large_image" : "summary",
      title: post.title,
      description: post.description,
      ...(images.length > 0 && { images: images.slice(0, 1) }),
    },
    robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  };
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "p":
      return <p><RichText text={block.text} /></p>;
    case "ul":
      return <ul className="list-disc space-y-2 pl-6">{block.items.map((t, i) => <li key={i}><RichText text={t} /></li>)}</ul>;
    case "ol":
      return <ol className="list-decimal space-y-2 pl-6">{block.items.map((t, i) => <li key={i}><RichText text={t} /></li>)}</ol>;
    case "tip":
      return (
        <aside className="rounded-[var(--radius-control)] border-l-4 border-accent-400 bg-accent-300/20 p-4">
          <p className="flex items-center gap-2 font-semibold text-ink-900"><Lightbulb className="size-4 text-accent-500" aria-hidden /> {block.title}</p>
          <p className="mt-1"><RichText text={block.text} /></p>
        </aside>
      );
    case "image":
      return (
        <figure className="max-w-md">
          <img src={block.src} width={block.width} height={block.height} alt={block.alt} loading="lazy" decoding="async" className="h-auto w-full rounded-[var(--radius-control)] shadow-soft" />
          <figcaption className="mt-2 text-sm text-ink-500">{block.caption}</figcaption>
        </figure>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-[var(--radius-control)] border border-sand-200 bg-paper-raised">
          <table className="w-full text-left text-sm">
            <caption className="px-4 pt-3 text-left text-xs text-ink-500">{block.caption}</caption>
            <thead className="bg-sand-100 text-ink-900">
              <tr>{block.head.map((h) => <th key={h} scope="col" className="px-4 py-2 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="border-t border-sand-200">
                  {row.map((cell, j) => j === 0
                    ? <th key={j} scope="row" className="px-4 py-2 font-medium text-ink-900">{cell}</th>
                    : <td key={j} className="px-4 py-2">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const lang = asLocale((await params).lang);
  const post = getPost(lang, slug);
  if (!post) notFound();
  const t = getMessages(lang).blog;
  const blogAuthor = blogAuthors[lang];
  const href = (path: string) => localePath(lang, path);
  const homeUrl = absoluteUrl(href("/"));
  const blogUrl = absoluteUrl(href("/blog"));
  const url = absoluteUrl(href(`/blog/${post.slug}`));
  const related = post.related.map((k) => getPostByKey(lang, k)).filter((p) => p !== undefined);

  const images = postImages(post);

  const graph = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#artigo`,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      headline: post.title,
      description: post.description,
      abstract: plainText(post.answer),
      articleSection: post.category,
      keywords: post.keywords.join(", "),
      inLanguage: htmlLang[lang],
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      timeRequired: `PT${post.readingMinutes}M`,
      author: { "@type": "Organization", name: blogAuthor.name, description: blogAuthor.description, url: blogUrl },
      publisher: { "@type": "Organization", name: site.brandName, url: homeUrl },
      isPartOf: { "@id": `${blogUrl}#blog` },
      about: post.keywords.slice(0, 3).map((k) => ({ "@type": "Thing", name: k })),
      ...(images.length > 0 && {
        image: images.map((i) => ({
          "@type": "ImageObject",
          url: absoluteUrl(i.src),
          contentUrl: absoluteUrl(i.src),
          width: i.width,
          height: i.height,
          name: i.caption,
          caption: i.caption,
          description: i.alt,
          inLanguage: htmlLang[lang],
          creator: { "@type": "Organization", name: site.brandName },
          creditText: site.brandName,
          copyrightNotice: `© ${site.brandName}`,
        })),
      }),
      ...(post.sources && {
        citation: post.sources.map((s) => ({ "@type": "CreativeWork", name: s.name, url: s.url, publisher: { "@type": "Organization", name: s.publisher } })),
      }),
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#resposta-rapida"] },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.home, item: homeUrl },
        { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];

  return (
    // Texto do artigo e, ao lado (no computador) ou no fim (no celular), o banner vertical.
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-[minmax(0,48rem)_300px] lg:justify-center">
    <article className="min-w-0 text-ink-700">
      <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />

      <nav aria-label={t.breadcrumb} className="text-sm text-ink-500">
        <a href={href("/")} className="hover:underline">{t.home}</a> <span aria-hidden>/</span>{" "}
        <a href={href("/blog")} className="hover:underline">Blog</a> <span aria-hidden>/</span>{" "}
        <span>{post.category}</span>
      </nav>

      <header className="mt-4">
        <p className="text-sm font-semibold text-brand-500">{post.cornerstone ? t.fullGuide : post.category}</p>
        <h1 className="font-display mt-2 text-3xl leading-tight text-ink-900 md:text-4xl">{post.title}</h1>
        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-500">
          <span>{t.by} {blogAuthor.name}</span>
          <span>{t.updated} <time dateTime={post.dateModified}>{formatDate(post.dateModified, lang)}</time></span>
          <span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden /> {t.minutes(post.readingMinutes)}</span>
        </p>
      </header>

      <section id="resposta-rapida" aria-labelledby="resposta-rapida-titulo" className="mt-8 rounded-[var(--radius-card)] border border-brand-100 bg-brand-50 p-6 shadow-soft">
        <h2 id="resposta-rapida-titulo" className="text-sm font-semibold text-brand-600">{t.quickAnswer}</h2>
        <p className="mt-2 text-lg leading-relaxed text-ink-900"><RichText text={post.answer} /></p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
          {post.keyPoints.map((k) => <li key={k}>{k}</li>)}
        </ul>
      </section>

      <nav aria-labelledby="sumario" className="mt-8 rounded-[var(--radius-card)] bg-paper-raised p-6 shadow-soft">
        <h2 id="sumario" className="font-semibold text-ink-900">{t.inThisArticle}</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
          {post.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="hover:text-brand-600 hover:underline">{s.heading}</a></li>)}
          <li><a href="#perguntas-frequentes" className="hover:text-brand-600 hover:underline">{t.faq}</a></li>
        </ol>
      </nav>

      <div className="mt-10 space-y-10 leading-relaxed">
        {post.sections.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24 space-y-4">
            <h2 className="font-display text-2xl text-ink-900">{s.heading}</h2>
            {s.blocks.map((b, i) => <Block key={i} block={b} />)}
          </section>
        ))}

        <section id="perguntas-frequentes" className="scroll-mt-24 space-y-3">
          <h2 className="font-display text-2xl text-ink-900">{t.faq}</h2>
          {post.faq.map((f) => (
            <details key={f.q} className="group rounded-[var(--radius-control)] bg-paper-raised p-4 shadow-soft" open>
              <summary className="cursor-pointer font-semibold text-ink-900"><h3 className="inline">{f.q}</h3></summary>
              <p className="mt-2">{f.a}</p>
            </details>
          ))}
        </section>
      </div>

      <aside className="mt-12 rounded-[var(--radius-card)] bg-night-900 p-6 text-white shadow-lift">
        <p className="font-display text-xl">{t.ctaTitle}</p>
        <p className="mt-1 text-white/70">{t.ctaText}</p>
        <a href={href("/vagas")} className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 font-semibold hover:bg-brand-600">
          {t.ctaButton} <ArrowRight className="size-4" aria-hidden />
        </a>
      </aside>

      {related.length > 0 && (
        <section aria-labelledby="leia-tambem" className="mt-12">
          <h2 id="leia-tambem" className="font-display text-2xl text-ink-900">{t.readAlso}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((p) => (
              <a key={p.slug} href={href(`/blog/${p.slug}`)} className="rounded-[var(--radius-card)] bg-paper-raised p-5 shadow-soft card-hover">
                <p className="text-sm font-semibold text-brand-500">{p.category}</p>
                <p className="mt-1 font-semibold text-ink-900">{p.title}</p>
              </a>
            ))}
          </div>
        </section>
      )}
    </article>
      <div className="lg:pt-10">
        <div className="lg:sticky lg:top-24"><AdSlot position="blog" /></div>
      </div>
    </div>
  );
}
