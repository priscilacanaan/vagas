// Posições de publicidade do site.
export const adPositions = [
  { key: "home", label: "Página inicial, abaixo da busca", size: "970 x 180" },
  { key: "lista", label: "Todas as linhas entre as vagas que estiverem sem anúncio próprio", size: "970 x 180" },
  { key: "linha1", label: "Linha 1 entre as vagas (depois da 2ª linha de vagas no computador)", size: "970 x 180" },
  { key: "linha2", label: "Linha 2 entre as vagas (depois da 4ª linha de vagas no computador)", size: "970 x 180" },
  { key: "linha3", label: "Linha 3 entre as vagas (depois da 6ª linha de vagas no computador)", size: "970 x 180" },
  { key: "linha4", label: "Linha 4 entre as vagas (depois da 8ª linha de vagas no computador)", size: "970 x 180" },
  { key: "linha5", label: "Linha 5 entre as vagas (depois da 10ª linha de vagas no computador)", size: "970 x 180" },
  { key: "linha6", label: "Linha 6 entre as vagas (depois da 12ª linha de vagas no computador)", size: "970 x 180" },
  { key: "linha7", label: "Linha 7 entre as vagas (depois da 14ª linha de vagas no computador)", size: "970 x 180" },
  { key: "linha8", label: "Linha 8 entre as vagas (depois da 16ª linha de vagas no computador)", size: "970 x 180" },
  { key: "linha9", label: "Linha 9 entre as vagas (depois da 18ª linha de vagas no computador)", size: "970 x 180" },
  { key: "vaga", label: "Página da vaga, abaixo da descrição", size: "728 x 150" },
  { key: "cartao", label: "Na lista de vagas, a cada 7 vagas, no tamanho de um cartão de vaga (anúncio visual)", size: "600 x 400" },
  { key: "blog", label: "Banner vertical nas páginas do blog (ao lado do texto no computador, no fim da página no celular)", size: "300 x 600" },
  { key: "rodape", label: "Rodapé de todas as páginas do site", size: "970 x 120" },
] as const;

export type Position = (typeof adPositions)[number]["key"];

export const isPosition = (v: unknown): v is Position => adPositions.some((p) => p.key === v);

/** Quantas linhas de anúncio entre as vagas têm posição própria (linha1 a linha9). */
const LINE_COUNT = 9;

/** Posição da linha de anúncio `index` (a partir de 0) na lista de vagas; depois da 9ª, usa a posição geral. */
export const linePosition = (index: number): Position => (index < LINE_COUNT ? (`linha${index + 1}` as Position) : "lista");
