import { NextResponse, type NextRequest } from "next/server";

// O site público fica em app/[lang]. O português não usa prefixo na URL:
// "/vagas" é servido por "/pt/vagas" por baixo dos panos, e "/pt/vagas" redireciona para "/vagas".
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const url = req.nextUrl.clone();

  if (pathname === "/pt" || pathname.startsWith("/pt/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (/^\/(en|es)(\/|$)/.test(pathname)) return NextResponse.next();

  url.pathname = pathname === "/" ? "/pt" : `/pt${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Fora: painel, área do recrutador, arquivos do Next e qualquer caminho com extensão (sitemap.xml, robots.txt, llms.txt, imagens).
  matcher: ["/((?!admin|recrutador|_next|api|.*\\..*).*)"],
};
