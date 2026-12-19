// Script do Google AdSense, exatamente como a Priscila enviou, no <head> de todas as páginas.
export const ADSENSE_CLIENT = "ca-pub-8807631701317188";
export const ADSENSE_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

/** Vai dentro do <head> de cada layout raiz. */
export function GoogleAdSenseHead() {
  return <script async src={ADSENSE_SRC} crossOrigin="anonymous" />;
}
