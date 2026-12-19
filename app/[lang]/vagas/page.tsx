import type { Metadata } from "next";
import { JobsView } from "@/components/site/views/JobsView";
import { getMessages } from "@/content/i18n";
import { asLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getMessages(lang);
  return pageMetadata(lang, "/vagas", { title: t.meta.jobsTitle, description: t.meta.jobsDescription });
}

export default function Page() {
  return <JobsView />;
}
