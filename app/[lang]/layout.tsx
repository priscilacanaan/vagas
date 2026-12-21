import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { AdSlot } from "@/components/site/AdSlot";
import { CookieBanner, Footer, Header } from "@/components/site/chrome";
import { GoogleAdSenseHead } from "@/components/site/GoogleAdSense";
import { GoogleTagManagerBody, GoogleTagManagerHead } from "@/components/site/GoogleTagManager";
import { LocaleProvider } from "@/components/site/LocaleProvider";
import { VisitTracker } from "@/components/site/VisitTracker";
import { site } from "@/content/data";
import { getMessages } from "@/content/i18n";
import { htmlLang, isLocale, locales } from "@/lib/i18n";
import { siteUrl } from "@/lib/siteUrl";

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { metadataBase: new URL(siteUrl), title: site.brandName, description: getMessages(lang).meta.tagline };
}

export default async function SiteLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={htmlLang[lang]}>
      <head>
        <GoogleTagManagerHead />
        <GoogleAdSenseHead />
      </head>
      <body>
        <LocaleProvider locale={lang}>
          <GoogleTagManagerBody />
          <VisitTracker />
          <CookieBanner />
          <Header />
          <main className="min-h-[70vh]">{children}</main>
          <div className="mt-12 px-4"><AdSlot position="rodape" /></div>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
