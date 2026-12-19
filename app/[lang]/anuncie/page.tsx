import type { Metadata } from "next";
import { Check } from "lucide-react";
import { adPositions } from "@/content/ads";
import { getMessages } from "@/content/i18n";
import { asLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getMessages(lang);
  return pageMetadata(lang, "/anuncie", { title: t.meta.advertiseTitle, description: t.meta.advertiseDescription, fullTitle: true });
}

// Opções de anúncio para empresas e marcas. Valores sob consulta.
export default async function AdvertisePage({ params }: Props) {
  const t = getMessages(asLocale((await params).lang)).advertise;
  const options = [
    ...t.options,
    { name: t.bannerName, items: adPositions.map((p) => `${t.positions[p.key]} (${p.size} px)`) },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 text-ink-700">
      <header>
        <h1 className="font-display text-3xl text-ink-900 md:text-4xl">{t.title}</h1>
        <p className="mt-2 max-w-2xl">{t.intro}</p>
      </header>

      <section aria-labelledby="opcoes" className="grid gap-4 md:grid-cols-3">
        {options.map((o) => (
          <div key={o.name} className="rounded-[var(--radius-card)] bg-paper-raised p-6 shadow-soft">
            <h2 className="font-display text-2xl text-ink-900">{o.name}</h2>
            <p className="mt-1 text-sm text-brand-600">{t.price}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {o.items.map((i) => (
                <li key={i} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="regras" className="space-y-2 text-sm">
        <h2 id="regras" className="font-display text-xl text-ink-900">{t.rulesTitle}</h2>
        <p>{t.rules}</p>
      </section>
    </div>
  );
}
