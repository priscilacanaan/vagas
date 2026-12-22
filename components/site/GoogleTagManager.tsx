// Google Tag Manager, com o trecho fornecido pela Priscila escrito direto no <head>.
// Consent Mode: começa negado; vira "concedido" só se a pessoa clicar em "Aceitar"
// no aviso de cookies (LGPD).
import { TEAM_COOKIE } from "@/lib/teamDevice";

export const GTM_ID = "GTM-PG495MLW";
/** Propriedade do Google Analytics carregada pelo GTM. */
const GA_ID = "G-ZFMZQP6SMC";

// "ga-disable-<id>" é o desligamento oficial do Google Analytics: aparelho da equipe não é medido.
const inline = `
if (/(^|; )${TEAM_COOKIE}=1/.test(document.cookie)) window["ga-disable-${GA_ID}"] = true;
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var vbConsent = function(){ var ok = false; try { ok = localStorage.getItem("vb-cookies") === "aceito"; } catch (e) {} var v = ok ? "granted" : "denied"; return { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v }; };
gtag("consent", "default", vbConsent());
window.addEventListener("vb-cookies-change", function(){ gtag("consent", "update", vbConsent()); });
gtag('js', new Date());
dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
`;

/** Vai dentro do <head> do layout raiz. */
export function GoogleTagManagerHead() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: inline }} />
      <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
    </>
  );
}

/** Vai logo depois da abertura do <body> nas páginas do site público. */
export function GoogleTagManagerBody() {
  return (
    <noscript>
      <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
    </noscript>
  );
}
