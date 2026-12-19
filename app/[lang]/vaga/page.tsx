import type { Metadata } from "next";
import { JobView } from "@/components/site/views/JobView";
import { getMessages } from "@/content/i18n";
import { asLocale, type Locale } from "@/lib/i18n";
import { site } from "@/content/data";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getMessages(lang);
  // A vaga vem de ?id= e é montada no navegador: sem canonical, para não juntar todas as vagas numa URL só.
  return { title: `${t.meta.jobTitle} | ${site.brandName}` };
}

export default function Page() {
  return <JobView />;
}
