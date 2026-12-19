import type { Metadata } from "next";
import { getMessages } from "@/content/i18n";
import { asLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  return pageMetadata(lang, "/privacidade", { title: getMessages(lang).meta.privacyTitle });
}

export default async function PrivacyPage({ params }: Props) {
  const t = getMessages(asLocale((await params).lang));
  return (
    <article className="mx-auto max-w-3xl space-y-4 px-4 py-10 text-ink-700">
      <h1 className="font-display text-3xl text-ink-900">{t.meta.privacyTitle}</h1>
      <p><strong>{t.legal.demo}</strong> {t.legal.demoNote}</p>
      {t.legal.privacy.map((s) => (
        <section key={s.h} className="space-y-4">
          <h2 className="font-display text-xl text-ink-900">{s.h}</h2>
          <p>{s.p}</p>
        </section>
      ))}
    </article>
  );
}
