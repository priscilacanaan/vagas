// Posições de publicidade do site.
export const adPositions = [
  { key: "home", label: "Página inicial, abaixo da busca", size: "970 x 180" },
  { key: "lista", label: "Entre as vagas (a cada 2 linhas na lista; nos destaques, depois da 1ª linha)", size: "970 x 180" },
  { key: "vaga", label: "Página da vaga, abaixo da descrição", size: "728 x 150" },
  { key: "cartao", label: "Na lista de vagas, a cada 7 vagas, no tamanho de um cartão de vaga (anúncio visual)", size: "600 x 400" },
  { key: "blog", label: "Banner vertical nas páginas do blog (ao lado do texto no computador, no fim da página no celular)", size: "300 x 600" },
  { key: "rodape", label: "Rodapé de todas as páginas do site", size: "970 x 120" },
] as const;

export type Position = (typeof adPositions)[number]["key"];
