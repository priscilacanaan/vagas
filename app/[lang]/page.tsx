import type { Metadata } from "next";
import { HomeView } from "@/components/site/views/HomeView";
import { getMessages } from "@/content/i18n";
import { asLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getMessages(lang);
  return pageMetadata(lang, "/", { title: t.meta.homeTitle, description: t.meta.homeDescription, fullTitle: true });
}

export default function Home() {
  return <HomeView />;
}

