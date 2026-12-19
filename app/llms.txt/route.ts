import { blogAuthor, plainText, posts } from "@/content/blog";
import { site } from "@/content/data";
import { absoluteUrl } from "@/lib/siteUrl";

// /llms.txt: resumo do site em Markdown para assistentes de IA (padrão llmstxt.org).
export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${site.brandName}`,
    "",
    `> ${site.tagline}. Cada vaga mostra o local onde aceita candidatos e o link para o anúncio original. O blog tem guias de carreira para quem busca trabalho remoto morando no Brasil.`,
    "",
    "## Páginas principais",
    "",
    `- [Vagas remotas abertas](${absoluteUrl("/vagas")}): lista de vagas com filtro por área.`,
    `- [Blog](${absoluteUrl("/blog")}): guias sobre emprego remoto, escritos pela ${blogAuthor.name}.`,
    "",
    "## Guias do blog",
    "",
    ...posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${plainText(p.answer)}`),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
