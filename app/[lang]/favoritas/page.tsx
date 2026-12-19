import type { Metadata } from "next";
import { FavoritesView } from "@/components/site/views/FavoritesView";
import { getMessages } from "@/content/i18n";
import { asLocale, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLocale((await params).lang);
  const t = getMessages(lang);
  return pageMetadata(lang, "/favoritas", { title: t.meta.favoritesTitle });
}

export default function Page() {
  return <FavoritesView />;
}
