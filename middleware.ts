import { NextResponse, type NextRequest } from "next/server";

// O site público fica em app/[lang]. O português não usa prefixo na URL:
// "/vagas" é servido por "/pt/vagas" por baixo dos panos, e "/pt/vagas" redireciona para "/vagas".
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const url = req.nextUrl.clone();

  // Painel e área do recrutador: sem o cookie de sessão, vai direto para o login.
  // (A sessão é conferida de verdade no servidor, em cada chamada a /api.)
  const area = /^\/(admin|recrutador)(\/|$)/.exec(pathname)?.[1];
  if (area) {
    const open = ["/admin/login", "/admin/primeiro-acesso", "/recrutador/login"];
    if (open.includes(pathname) || req.cookies.has(area === "admin" ? "vr_admin" : "vr_recrutador")) return NextResponse.next();
    url.pathname = `/${area}/login`;
    url.search = "";
    return NextResponse.redirect(url);
  }

  if (pathname === "/pt" || pathname.startsWith("/pt/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (/^\/(en|es)(\/|$)/.test(pathname)) return NextResponse.next();

  url.pathname = pathname === "/" ? "/pt" : `/pt${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Fora: arquivos do Next, /api e qualquer caminho com extensão (sitemap.xml, robots.txt, llms.txt, imagens).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
