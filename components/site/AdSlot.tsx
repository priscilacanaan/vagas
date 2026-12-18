"use client";

import { useEffect, useState } from "react";
import { adPositions, adSenseStore, countClick, houseAdsStore, isRunning, validPublisher, validSlot, type Position } from "@/lib/ads";

const sessionStart = Math.floor(Math.random() * 1000);

/**
 * Espaço publicitário. Ordem de prioridade:
 * 1. banner próprio ativo para a posição; 2. Google AdSense (só com consentimento);
 * 3. aviso de espaço disponível.
 */
export function AdSlot({ position, index = 0 }: { position: Position; index?: number }) {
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
  const running = ads.filter((a) => a.position === position && isRunning(a));
  const house = running.length ? running[(turn + index) % running.length] : undefined;
  const slot = adsense.slots[position] ?? "";
  const useAdSense = !house && consent && validPublisher(adsense.publisherId) && validSlot(slot);
  const size = adPositions.find((p) => p.key === position)!.size;

  return (
    <aside aria-label="Publicidade" className="mx-auto w-full max-w-5xl">
      <p className="mb-1 text-center text-[10px] uppercase tracking-[0.2em] text-ink-500">Publicidade</p>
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
        <a href="/anuncie" className="flex min-h-24 flex-col items-center justify-center rounded-[var(--radius-card)] border-2 border-dashed border-sand-200 px-4 text-center text-sm text-ink-500 hover:border-brand-500">
          <span className="font-medium text-ink-700">Anuncie aqui</span>
          <span className="text-xs">Espaço de {size}</span>
        </a>
      )}
    </aside>
  );
}

function AdSenseUnit({ client, slot }: { client: string; slot: string }) {
  useEffect(() => {
    if (!document.querySelector("script[data-adsense]")) {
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

  return <ins key={slot} className="adsbygoogle block min-h-24" data-ad-client={client} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />;
}
