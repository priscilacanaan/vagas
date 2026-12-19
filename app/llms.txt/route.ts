import { blogAuthors, getPosts, plainText } from "@/content/blog";
import { site } from "@/content/data";
import { localePath } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/siteUrl";

// /llms.txt: resumo do site em Markdown para assistentes de IA (padrão llmstxt.org).
export const dynamic = "force-static";

const url = (path: string) => absoluteUrl(path);

export function GET() {
  const body = [
    `# ${site.brandName}`,
    "",
    `> ${site.tagline}. Cada vaga mostra o local onde aceita candidatos e o link para o anúncio original. O blog tem guias de carreira para quem busca trabalho remoto morando no Brasil. O site está em português, inglês (/en) e espanhol (/es).`,
    "",
    "## Páginas principais",
    "",
    `- [Vagas remotas abertas](${url("/vagas")}): lista de vagas com filtro por área.`,
    `- [Blog](${url("/blog")}): guias sobre emprego remoto, escritos pela ${blogAuthors.pt.name}.`,
    "",
    "## Guias do blog",
    "",
    ...getPosts("pt").map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${plainText(p.answer)}`),
    "",
    "## English",
    "",
    `- [Open remote jobs](${url(localePath("en", "/vagas"))})`,
    `- [Blog](${url(localePath("en", "/blog"))})`,
    ...getPosts("en").map((p) => `- [${p.title}](${url(localePath("en", `/blog/${p.slug}`))}): ${plainText(p.answer)}`),
    "",
    "## Español",
    "",
    `- [Empleos remotos abiertos](${url(localePath("es", "/vagas"))})`,
    `- [Blog](${url(localePath("es", "/blog"))})`,
    ...getPosts("es").map((p) => `- [${p.title}](${url(localePath("es", `/blog/${p.slug}`))}): ${plainText(p.answer)}`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
