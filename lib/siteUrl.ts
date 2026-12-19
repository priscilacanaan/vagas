// Endereço público do site, usado em links absolutos (canonical, sitemap, dados estruturados).
// Defina NEXT_PUBLIC_SITE_URL na Vercel quando o domínio próprio estiver pronto.
// Sem ela, usa o domínio de produção que a Vercel informa no build.
function resolveSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export function absoluteUrl(path: string) {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
