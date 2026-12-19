import type { Metadata } from "next";
import { getMessages } from "@/content/i18n";
import { asLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return pageMetadata(lang, "/termos", { title: getMessages(lang).meta.termsTitle });
}

export default async function TermsPage({ params }: Props) {
  const t = getMessages(asLocale((await params).lang));
  return (
    <article className="mx-auto max-w-3xl space-y-4 px-4 py-10 text-ink-700">
      <h1 className="font-display text-3xl text-ink-900">{t.meta.termsTitle}</h1>
      <p><strong>{t.legal.demo}</strong> {t.legal.demoNote}</p>
      {t.legal.terms.map((p) => <p key={p}>{p}</p>)}
    </article>
  );
}
