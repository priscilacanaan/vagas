import { AdSlot } from "@/components/site/AdSlot";
import { CookieBanner, Footer, Header } from "@/components/site/chrome";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-[70vh]">{children}</main>
      <div className="mt-12 px-4"><AdSlot position="rodape" /></div>
      <Footer />
      <CookieBanner />
    </>
  );
}
