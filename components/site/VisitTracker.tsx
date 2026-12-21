"use client";

import { useEffect } from "react";

const KEY = "vr-visita-v1";

/**
 * Avisa o servidor, uma vez por visita (aba), de onde a pessoa veio. Sem cookie nem identificador.
 * Voltar ao site na mesma aba por outro link externo ou outra campanha conta como nova visita.
 */
export function VisitTracker() {
  useEffect(() => {
    const { search, pathname, host } = window.location;
    const referrer = document.referrer;
    let internal = false;
    try {
      internal = new URL(referrer).host === host;
    } catch {
      // sem referrer: acesso direto
    }
    const tagged = /[?&](utm_source|gclid|fbclid)=/.test(search);
    if (internal && !tagged) return;
    const origin = tagged ? search : referrer;
    try {
      const last = sessionStorage.getItem(KEY);
      if (last !== null && (last === origin || !origin)) return;
      sessionStorage.setItem(KEY, origin);
    } catch {
      return; // sem sessionStorage não dá para evitar contar em dobro
    }
    fetch("/api/traffic", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ search, referrer, path: pathname }),
      keepalive: true,
    }).catch(() => undefined);
  }, []);
  return null;
}
