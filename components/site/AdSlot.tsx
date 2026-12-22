"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/components/site/LocaleProvider";
import { adPositions, adSenseStore, countClick, houseAdsStore, isRunning, validPublisher, validSlot, type HouseAd, type Position } from "@/lib/ads";

const sessionStart = Math.floor(Math.random() * 1000);

/** Diz se a posição tem algo para mostrar (banner próprio ativo ou AdSense configurado e aceito). */
export function useHasAd(position: Position) {
  const { value: ads } = houseAdsStore.useValue();
  const { value: adsense } = adSenseStore.useValue();
  const [consent, setConsent] = useState(false);
  useEffect(() => {
    const read = () => setConsent(localStorage.getItem("vb-cookies") === "aceito");
    read();
    window.addEventListener("vb-cookies-change", read);
    return () => window.removeEventListener("vb-cookies-change", read);
  }, []);
  if (ads.some((a) => a.position === position && isRunning(a))) return true;
  return consent && validPublisher(adsense.publisherId) && validSlot(adsense.slots[position] ?? "");
}

/**
 * Espaço publicitário. Ordem de prioridade:
 * 1. banner próprio ativo para a posição; 2. Google AdSense (só com consentimento);
 * 3. aviso de espaço disponível (só se `placeholder` for verdadeiro; senão o espaço some).
 * `fallback` é a posição geral usada quando `position` não tem anúncio próprio (em 1 e em 2).
 */
export function AdSlot({ position, fallback, index = 0, placeholder = true }: { position: Position; fallback?: Position; index?: number; placeholder?: boolean }) {
  const { t, href } = useLocale();
  const { value: ads, ready } = houseAdsStore.useValue();
  const { value: adsense } = adSenseStore.useValue();
  const [consent, setConsent] = useState(false);
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const read = () => setConsent(localStorage.getItem("vb-cookies") === "aceito");
    read();
    setTurn(sessionStart);
    window.addEventListener("vb-cookies-change", read);
    return () => window.removeEventListener("vb-cookies-change", read);
  }, []);

  if (!ready) return null;
  const runningIn = (p?: Position) => ads.filter((a) => a.position === p && isRunning(a));
  const own = runningIn(position);
  const running = own.length ? own : runningIn(fallback);
  const house = running.length ? running[(turn + index) % running.length] : undefined;
  const slot = adsense.slots[position] || (fallback && adsense.slots[fallback]) || "";
  const useAdSense = !house && consent && validPublisher(adsense.publisherId) && validSlot(slot);
  const size = adPositions.find((p) => p.key === position)!.size;
  if (!house && !useAdSense && !placeholder) return null;

  if (position.startsWith("cartao")) {
    return <CardAd house={house} adsense={useAdSense ? { client: adsense.publisherId, slot } : undefined} size={size} />;
  }
  if (position === "blog") {
    return <VerticalAd house={house} adsense={useAdSense ? { client: adsense.publisherId, slot } : undefined} size={size} />;
  }

  return (
    <aside aria-label={t.ads.label} className="mx-auto w-full max-w-5xl">
      <p className="mb-1 text-center text-[10px] uppercase tracking-[0.2em] text-ink-500">{t.ads.label}</p>
      {house ? (
        <a
          href={house.link}
          target="_blank"
          rel="sponsored noopener noreferrer"
          onClick={() => countClick(house.id)}
          className="flex min-h-24 items-center justify-center overflow-hidden rounded-[var(--radius-card)] bg-brand-50 text-center shadow-soft"
        >
          {house.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={house.image} alt={`${house.advertiser}: ${house.text}`} className="max-h-48 w-full object-contain" />
          ) : (
            <span className="px-6 py-5">
              <span className="font-display block text-xl text-brand-700">{house.text}</span>
              <span className="mt-1 block text-sm text-ink-700">{house.advertiser}</span>
            </span>
          )}
        </a>
      ) : useAdSense ? (
        <AdSenseUnit client={adsense.publisherId} slot={slot} />
      ) : (
        <a href={href("/anuncie")} className="flex min-h-24 flex-col items-center justify-center rounded-[var(--radius-card)] border-2 border-dashed border-sand-200 px-4 text-center text-sm text-ink-500 hover:border-brand-500">
          <span className="font-medium text-ink-700">{t.ads.here}</span>
          <span className="text-xs">{t.ads.space(size)}</span>
        </a>
      )}
    </aside>
  );
}

/** Anúncio visual do tamanho de um cartão de vaga, para ficar dentro da grade de vagas. */
function CardAd({ house, adsense, size }: { house?: HouseAd; adsense?: { client: string; slot: string }; size: string }) {
  const { t, href } = useLocale();
  const label = <span className="absolute left-3 top-3 z-10 rounded-full bg-paper-raised/90 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-ink-500">{t.ads.label}</span>;
  const box = "relative flex h-full min-h-56 overflow-hidden rounded-[var(--radius-card)]";
  return (
    <aside aria-label={t.ads.label} className="h-full">
      {house ? (
        <a
          href={house.link}
          target="_blank"
          rel="sponsored noopener noreferrer"
          onClick={() => countClick(house.id)}
          className={`${box} bg-brand-50 shadow-soft card-hover`}
        >
          {label}
          {house.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={house.image} alt={`${house.advertiser}: ${house.text}`} className="absolute inset-0 size-full object-cover" />
          ) : (
            <span className="flex w-full flex-col items-center justify-center px-6 py-10 text-center">
              <span className="font-display block text-2xl text-brand-700">{house.text}</span>
              <span className="mt-2 block text-sm text-ink-700">{house.advertiser}</span>
            </span>
          )}
        </a>
      ) : adsense ? (
        <div className={`${box} bg-paper-raised shadow-soft`}>{label}<AdSenseUnit client={adsense.client} slot={adsense.slot} /></div>
      ) : (
        <a href={href("/anuncie")} className={`${box} flex-col items-center justify-center border-2 border-dashed border-sand-200 px-4 text-center text-sm text-ink-500 hover:border-brand-500`}>
          {label}
          <span className="font-medium text-ink-700">{t.ads.here}</span>
          <span className="text-xs">{t.ads.cardSpace(size)}</span>
        </a>
      )}
    </aside>
  );
}

/** Banner vertical das páginas do blog, no formato "meia página" do AdSense (300 x 600). */
function VerticalAd({ house, adsense, size }: { house?: HouseAd; adsense?: { client: string; slot: string }; size: string }) {
  const { t, href } = useLocale();
  const box = "flex aspect-[1/2] w-full flex-col items-center justify-center overflow-hidden rounded-[var(--radius-card)]";
  return (
    <aside aria-label={t.ads.label} className="mx-auto w-full max-w-[300px]">
      <p className="mb-1 text-center text-[10px] uppercase tracking-[0.2em] text-ink-500">{t.ads.label}</p>
      {house ? (
        <a href={house.link} target="_blank" rel="sponsored noopener noreferrer" onClick={() => countClick(house.id)} className={`${box} bg-brand-50 shadow-soft card-hover`}>
          {house.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={house.image} alt={`${house.advertiser}: ${house.text}`} className="size-full object-cover" />
          ) : (
            <span className="px-6 text-center">
              <span className="font-display block text-2xl text-brand-700">{house.text}</span>
              <span className="mt-2 block text-sm text-ink-700">{house.advertiser}</span>
            </span>
          )}
        </a>
      ) : adsense ? (
        <div className={`${box} bg-paper-raised shadow-soft`}><AdSenseUnit client={adsense.client} slot={adsense.slot} fixed={{ width: 300, height: 600 }} /></div>
      ) : (
        <a href={href("/anuncie")} className={`${box} border-2 border-dashed border-sand-200 px-4 text-center text-sm text-ink-500 hover:border-brand-500`}>
          <span className="font-medium text-ink-700">{t.ads.here}</span>
          <span className="text-xs">{t.ads.verticalSpace(size)}</span>
        </a>
      )}
    </aside>
  );
}

function AdSenseUnit({ client, slot, fixed }: { client: string; slot: string; fixed?: { width: number; height: number } }) {
  useEffect(() => {
    // O layout já põe o script no <head>; só cria outro se ele não existir.
    if (!document.querySelector('script[data-adsense], script[src*="adsbygoogle.js"]')) {
      const script = document.createElement("script");
      script.async = true;
      script.crossOrigin = "anonymous";
      script.dataset.adsense = "true";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
      document.head.appendChild(script);
    }
    const w = window as unknown as { adsbygoogle?: unknown[] };
    try {
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      // bloqueador de anúncios ou unidade já preenchida
    }
  }, [client, slot]);

  // Tamanho fixo (formato padrão do AdSense, como 300 x 600) ou responsivo.
  if (fixed) return <ins key={slot} className="adsbygoogle inline-block" style={fixed} data-ad-client={client} data-ad-slot={slot} />;
  return <ins key={slot} className="adsbygoogle block min-h-24" data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />;
}
