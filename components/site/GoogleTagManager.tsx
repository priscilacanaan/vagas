import Script from "next/script";

// Google Tag Manager do site público.
// Consent Mode: começa negado; vira "concedido" só se a pessoa clicar em "Aceitar" no aviso de cookies (LGPD).
export const GTM_ID = "GTM-PG495MLW";

const setup = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var aceito = function(){ try { return localStorage.getItem("vb-cookies") === "aceito"; } catch (e) { return false; } };
var estado = function(){ var v = aceito() ? "granted" : "denied"; return { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v }; };
gtag("consent", "default", estado());
window.addEventListener("vb-cookies-change", function(){ gtag("consent", "update", estado()); });
dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
`;

export function GoogleTagManager() {
  return (
    <>
      <Script id="gtm-setup" strategy="afterInteractive">{setup}</Script>
      <Script id="gtm" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
      <noscript>
        <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
      </noscript>
    </>
  );
}
