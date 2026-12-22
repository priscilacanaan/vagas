// Artigos do blog. Cada artigo segue o modelo cornerstone:
// resposta direta no topo (para buscadores e IAs), sumário, seções com
// títulos em forma de pergunta, tabela comparativa, FAQ e links internos.
//
// Texto com links e negrito: use [texto](/caminho) e **negrito**.
// Nas traduções, os links internos levam o prefixo do idioma (/en/vagas, /es/blog/...).

import { postsEn } from "@/content/blog.en";
import { postsEs } from "@/content/blog.es";
import { blogSlugs, type BlogKey } from "@/content/blogSlugs";
import type { Locale } from "@/lib/i18n";

/** Imagem do artigo (arquivo em public/imagens/blog). O alt descreve a imagem; a legenda aparece na página. */
export type BlogImage = { type: "image"; src: string; width: number; height: number; alt: string; caption: string };

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "tip"; title: string; text: string }
  | BlogImage;

export type BlogSection = { id: string; heading: string; blocks: BlogBlock[] };

export type BlogPost = {
  /** Liga as traduções do mesmo artigo (ver content/blogSlugs.ts). */
  key: BlogKey;
  slug: string;
  /** Título da página (H1). */
  title: string;
  /** Título para o Google, até ~60 caracteres. */
  seoTitle: string;
  /** Meta description, até ~155 caracteres. */
  description: string;
  category: string;
  keywords: string[];
  /** ISO 8601 (AAAA-MM-DD). */
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  /** Artigo pilar: liga para todos os outros do mesmo tema. */
  cornerstone?: boolean;
  /** Resposta direta em 2 a 4 frases: é o trecho que buscadores e IAs citam. */
  answer: string;
  /** Pontos-chave em lista curta. */
  keyPoints: string[];
  sections: BlogSection[];
  faq: { q: string; a: string }[];
  /** Fontes citadas no texto; vão para os dados estruturados (citation). */
  sources?: { name: string; publisher: string; url: string }[];
  /** Chaves dos artigos relacionados. */
  related: BlogKey[];
};

export const blogAuthors: Record<Locale, { name: string; description: string }> = {
  pt: {
    name: "Equipe Vagas Remotas",
    description: "Equipe editorial do Vagas Remotas, que seleciona vagas de trabalho remoto e escreve guias de carreira para quem quer trabalhar remoto.",
  },
  en: {
    name: "Vagas Remotas Team",
    description: "The Vagas Remotas editorial team, which hand-picks remote job openings and writes career guides for people who want to work remotely.",
  },
  es: {
    name: "Equipo Vagas Remotas",
    description: "El equipo editorial de Vagas Remotas, que selecciona ofertas de trabajo remoto y escribe guías de carrera para quienes quieren trabajar en remoto.",
  },
};
export const blogAuthor = blogAuthors.pt;

/** Artigos em português (idioma principal). As traduções ficam em blog.en.ts e blog.es.ts. */
const postsPt: BlogPost[] = [
  {
    key: "guia",
    slug: blogSlugs.guia.pt,
    title: "Como encontrar vagas de emprego remoto em qualquer país: guia completo",
    seoTitle: "Vagas de emprego remoto em qualquer país: como encontrar (guia)",
    description:
      "Onde procurar vagas remotas, quais áreas mais contratam, como fugir de golpes e como se candidatar com chance real. Guia passo a passo para quem quer trabalhar de qualquer lugar.",
    category: "Guia completo",
    keywords: [
      "vagas de emprego remoto",
      "trabalho remoto",
      "vagas home office",
      "como conseguir emprego remoto",
      "vagas remotas internacionais",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 11,
    cornerstone: true,
    answer:
      "Para encontrar vagas de emprego remoto, procure em sites que filtram por modalidade remota, como o [Vagas Remotas](/vagas), no LinkedIn com o filtro \"Remoto\" e nas páginas de carreira das empresas. Escolha uma área em que você já tem experiência, adapte o currículo para cada vaga e confira sempre o local onde a vaga aceita candidatos, porque muitas vagas remotas só contratam quem mora em um país ou região específica.",
    keyPoints: [
      "Nem toda vaga remota é \"de qualquer lugar\": leia sempre de onde ela aceita candidatos.",
      "Tecnologia, atendimento, vendas, marketing, finanças e educação são as áreas com mais vagas remotas.",
      "Empresa séria nunca cobra para você participar de um processo seletivo.",
      "Currículo adaptado para cada vaga e com resultados em números aumenta muito as respostas.",
    ],
    sections: [
      {
        id: "o-que-e-vaga-remota",
        heading: "O que é uma vaga de emprego remoto?",
        blocks: [
          {
            type: "p",
            text:
              "Vaga de emprego remoto é aquela em que o trabalho é feito fora do escritório da empresa, normalmente de casa, usando computador e internet. Existem quatro modelos principais, e o anúncio deve dizer qual é o da vaga:",
          },
          {
            type: "ul",
            items: [
              "**100% remoto:** você nunca precisa ir ao escritório. Pode ter encontros presenciais raros, avisados com antecedência.",
              "**Híbrido:** parte da semana em casa e parte no escritório. Exige morar perto da empresa.",
              "**Remoto com restrição de local:** o trabalho é de casa, mas a empresa só contrata quem mora em um país, região ou fuso horário específico.",
              "**Remoto de qualquer lugar (anywhere):** a empresa aceita candidatos de qualquer país, desde que você cumpra o horário e as reuniões combinadas.",
            ],
          },
          {
            type: "p",
            text:
              "No Vagas Remotas, cada vaga mostra o local onde aceita candidatos justamente por causa do terceiro caso, que é o motivo mais comum de candidaturas recusadas.",
          },
        ],
      },
      {
        id: "onde-procurar",
        heading: "Onde procurar vagas remotas?",
        blocks: [
          {
            type: "p",
            text:
              "Concentre a busca em poucos lugares e volte a eles todo dia. Vagas remotas recebem muitos candidatos nas primeiras 48 horas, então quem se candidata cedo tem mais chance.",
          },
          {
            type: "ol",
            items: [
              "**Sites de vagas com filtro remoto.** No [Vagas Remotas](/vagas) você filtra por área e já vê o local aceito e o link para o anúncio original.",
              "**LinkedIn.** Use a busca de vagas com o filtro \"Remoto\" e crie um alerta diário com o cargo que você procura.",
              "**Página de carreiras das empresas.** Muitas empresas que adotaram o trabalho remoto publicam primeiro no próprio site.",
              "**Comunidades da sua área.** Grupos de profissionais, newsletters e eventos on-line divulgam vagas que nem chegam aos sites grandes.",
              "**Indicação.** Conte para sua rede que você busca trabalho remoto. Indicação continua sendo o caminho mais rápido para uma entrevista.",
            ],
          },
        ],
      },
      {
        id: "areas-que-mais-contratam",
        heading: "Quais áreas mais contratam no modelo remoto?",
        blocks: [
          {
            type: "p",
            text:
              "As áreas com mais vagas remotas são as que entregam o trabalho pelo computador. A tabela resume os cargos mais comuns e o que costuma ser pedido.",
          },
          {
            type: "table",
            caption: "Áreas com mais vagas remotas e o que costuma ser pedido",
            head: ["Área", "Cargos comuns", "O que costuma ser pedido"],
            rows: [
              ["Tecnologia", "Desenvolvedor, QA, suporte técnico, dados", "Portfólio ou GitHub, inglês técnico"],
              ["Atendimento", "Atendimento ao cliente, suporte, SAC", "Boa escrita, experiência com chat e e-mail"],
              ["Comércio e Vendas", "SDR, executivo de contas, customer success", "Metas batidas, uso de CRM"],
              ["Marketing", "Social media, redator, analista de tráfego", "Portfólio e resultados de campanhas"],
              ["Administrativo e Finanças", "Assistente administrativo, contas a pagar, fiscal", "Excel ou planilhas, ERP"],
              ["Educação", "Professor on-line, tutor, designer instrucional", "Experiência com aulas on-line"],
            ],
          },
        ],
      },
      {
        id: "como-se-candidatar",
        heading: "Como se candidatar a uma vaga remota passo a passo",
        blocks: [
          {
            type: "ol",
            items: [
              "**Leia o local aceito e o fuso horário.** Se a vaga só aceita quem mora no Canadá, por exemplo, não adianta se candidatar morando em outro país.",
              "**Confira o tipo de contrato.** Empregado, prestador de serviço (contractor) ou contratação por uma empresa intermediária (EOR) mudam muito o valor líquido. Quem mora no Brasil pode ver o guia [CLT ou PJ no trabalho remoto](/blog/trabalho-remoto-clt-ou-pj).",
              "**Adapte o currículo.** Use as mesmas palavras do anúncio para as suas experiências reais. Veja [como montar o currículo para vaga remota](/blog/curriculo-para-vaga-remota).",
              "**Mostre que você trabalha bem sozinho.** Cite projetos que você conduziu com autonomia, prazos cumpridos e ferramentas on-line que usa.",
              "**Candidate-se pelo link oficial.** Abra o anúncio original da empresa e siga as instruções dela.",
              "**Prepare a entrevista por vídeo.** Teste câmera, microfone e internet antes, e escolha um lugar silencioso.",
            ],
          },
        ],
      },
      {
        id: "golpes",
        heading: "Como identificar golpes em vagas remotas?",
        blocks: [
          {
            type: "p",
            text: "Golpes usam vagas remotas porque o candidato não visita a empresa. Desconfie quando aparecer qualquer um destes sinais:",
          },
          {
            type: "ul",
            items: [
              "Pedem dinheiro para curso, kit, cadastro ou \"taxa de contratação\".",
              "Salário muito acima do mercado para um trabalho simples, como curtir posts ou avaliar produtos.",
              "Contato só por WhatsApp ou Telegram, sem e-mail da empresa e sem entrevista.",
              "Pedem dados bancários, senha ou foto de documento antes de qualquer contrato.",
              "A empresa não tem site, registro de empresa ou perfil profissional que você consiga verificar.",
            ],
          },
          {
            type: "tip",
            title: "Regra de ouro",
            text: "Empresa séria nunca cobra do candidato para participar de um processo seletivo. Se pediram dinheiro, não é emprego.",
          },
        ],
      },
      {
        id: "empresas-estrangeiras",
        heading: "Dá para trabalhar remoto para uma empresa de outro país?",
        blocks: [
          {
            type: "p",
            text:
              "Sim, quando a vaga aceita candidatos do país ou da região onde você mora, como \"América Latina\", \"Europa\" ou \"anywhere\". Nesses casos a contratação costuma ser como prestador de serviço (contractor), com pagamento em dólar ou euro, ou por uma empresa intermediária (EOR) que contrata você no seu país. O inglês é quase sempre exigido. Antes de aceitar, entenda os impostos e o câmbio do lugar onde você mora. Para quem mora no Brasil, veja o guia [CLT ou PJ no trabalho remoto](/blog/trabalho-remoto-clt-ou-pj).",
          },
        ],
      },
      {
        id: "rotina",
        heading: "O que preciso ter para trabalhar de casa?",
        blocks: [
          {
            type: "ul",
            items: [
              "Internet estável e, de preferência, uma conexão reserva (como o 4G do celular).",
              "Computador que aguente as ferramentas da vaga.",
              "Um canto silencioso para reuniões.",
              "Rotina com horário de início e fim, para não trabalhar o dia inteiro.",
              "Boa comunicação escrita: no remoto, a maior parte da conversa é por mensagem.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Onde encontrar vagas de emprego remoto confiáveis?",
        a: "Em sites que mostram o link para o anúncio original da empresa, como o Vagas Remotas, no LinkedIn com o filtro Remoto e nas páginas de carreira das próprias empresas.",
      },
      {
        q: "Precisa ter experiência para conseguir emprego remoto?",
        a: "Ajuda muito. A maioria das vagas remotas pede experiência anterior, mas existem vagas de atendimento, vendas e estágio para quem está começando.",
      },
      {
        q: "Vaga remota pode exigir que eu more em uma cidade específica?",
        a: "Pode. Muitas vagas remotas só aceitam quem mora em um país, região ou fuso horário. Leia sempre o local aceito antes de se candidatar.",
      },
      {
        q: "Empresa pode cobrar taxa para contratar em vaga remota?",
        a: "Não. Cobrança para participar de processo seletivo é sinal de golpe.",
      },
      {
        q: "Vaga remota paga menos que presencial?",
        a: "Não necessariamente. O salário depende do cargo, da empresa e do tipo de contrato. Vagas de empresas estrangeiras costumam pagar mais, mas exigem inglês.",
      },
    ],
    related: ["curriculo", "clt-pj", "checklist", "linkedin"],
  },
  {
    key: "curriculo",
    slug: blogSlugs.curriculo.pt,
    title: "Currículo para vaga remota: como montar e o que os recrutadores procuram",
    seoTitle: "Currículo para vaga remota: modelo e dicas que funcionam",
    description:
      "Como montar um currículo para vaga remota: estrutura, palavras-chave, habilidades que os recrutadores procuram e os erros que eliminam candidatos.",
    category: "Currículo e entrevista",
    keywords: [
      "currículo para vaga remota",
      "currículo home office",
      "como fazer currículo",
      "habilidades para trabalho remoto",
      "entrevista remota",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 8,
    answer:
      "Um bom currículo para vaga remota tem uma página ou duas, começa com um resumo de três linhas ligado à vaga, mostra resultados em números e deixa claro que você já trabalhou com autonomia e por ferramentas on-line. Use as mesmas palavras-chave do anúncio, informe cidade, estado e fuso horário, e envie em PDF com nome de arquivo profissional.",
    keyPoints: [
      "Resumo curto no topo, escrito para a vaga.",
      "Resultados em números valem mais que lista de tarefas.",
      "Ferramentas remotas (Slack, Teams, Google Workspace, Trello, CRM) aparecem nas habilidades.",
      "Cidade, estado e fuso horário ajudam o recrutador a confirmar se você pode ser contratado.",
    ],
    sections: [
      {
        id: "estrutura",
        heading: "Qual é a estrutura ideal do currículo para vaga remota?",
        blocks: [
          {
            type: "ol",
            items: [
              "**Cabeçalho:** nome, cargo desejado, cidade e estado, fuso horário, e-mail, telefone e link do LinkedIn ou portfólio.",
              "**Resumo profissional:** três linhas com sua experiência, sua especialidade e o que você entrega.",
              "**Experiência:** do emprego mais recente para o mais antigo, com dois a quatro resultados em cada um.",
              "**Habilidades:** técnicas da área e ferramentas de trabalho remoto.",
              "**Formação e cursos:** só os que têm relação com a vaga.",
              "**Idiomas:** com o nível real (básico, intermediário, avançado ou fluente).",
            ],
          },
        ],
      },
      {
        id: "o-que-recrutador-procura",
        heading: "O que o recrutador de vaga remota procura no currículo?",
        blocks: [
          {
            type: "p",
            text:
              "Quem contrata para o remoto quer reduzir o risco de contratar alguém que não se organiza sozinho. Por isso, procura sinais de **autonomia**, **comunicação escrita** e **entrega de resultados**. Mostre isso com exemplos, não com adjetivos.",
          },
          {
            type: "table",
            caption: "Como transformar tarefas em resultados no currículo",
            head: ["Em vez de", "Escreva"],
            rows: [
              ["Responsável pelo atendimento ao cliente", "Atendi 60 clientes por dia por chat e e-mail, com nota de satisfação 4,8 de 5"],
              ["Fazia postagens nas redes sociais", "Aumentei em 35% o alcance do Instagram em seis meses"],
              ["Organizado e proativo", "Organizei o fluxo de pedidos no Trello e reduzi atrasos de entrega pela metade"],
              ["Trabalho bem em equipe", "Coordenei pelo Teams uma equipe de 5 pessoas em 3 estados"],
            ],
          },
        ],
      },
      {
        id: "palavras-chave",
        heading: "Como usar palavras-chave para passar nos filtros automáticos?",
        blocks: [
          {
            type: "p",
            text:
              "Muitas empresas usam sistemas de recrutamento (ATS) que leem o currículo antes de uma pessoa. Para passar por eles:",
          },
          {
            type: "ul",
            items: [
              "Copie do anúncio os nomes de cargos, ferramentas e competências que você realmente tem, e use exatamente essas palavras.",
              "Use títulos simples como \"Experiência\" e \"Formação\".",
              "Evite tabelas, colunas, ícones e texto dentro de imagem: o sistema pode não ler.",
              "Salve em PDF gerado por editor de texto, não em foto escaneada.",
            ],
          },
        ],
      },
      {
        id: "habilidades",
        heading: "Quais habilidades colocar para trabalho remoto?",
        blocks: [
          {
            type: "ul",
            items: [
              "**Comunicação:** Slack, Microsoft Teams, Google Meet, Zoom.",
              "**Organização:** Trello, Asana, Notion, Jira, Google Agenda.",
              "**Documentos:** Google Workspace, Microsoft 365, Excel ou Google Planilhas.",
              "**Da sua área:** CRM (vendas), Zendesk (atendimento), Figma (design), Git (tecnologia), ERP (finanças).",
              "**Comportamentais, com exemplo:** autonomia, gestão do tempo, comunicação escrita clara.",
            ],
          },
        ],
      },
      {
        id: "erros",
        heading: "Quais erros eliminam candidatos em vagas remotas?",
        blocks: [
          {
            type: "ul",
            items: [
              "Mandar o mesmo currículo para todas as vagas.",
              "Esquecer de dizer onde você mora, quando a vaga tem restrição de local.",
              "Exagerar no nível de inglês: ele é testado na entrevista.",
              "Erros de português: no remoto, a escrita é sua principal forma de comunicação.",
              "Arquivo com nome genérico, como \"curriculo-final-2.pdf\". Prefira \"Nome-Sobrenome-Cargo.pdf\".",
            ],
          },
        ],
      },
      {
        id: "entrevista",
        heading: "Como se preparar para a entrevista por vídeo?",
        blocks: [
          {
            type: "ol",
            items: [
              "Teste internet, câmera e microfone no mesmo aplicativo que a empresa vai usar.",
              "Deixe a câmera na altura dos olhos e a luz de frente para você.",
              "Tenha o anúncio da vaga e o seu currículo abertos na tela.",
              "Prepare um exemplo de projeto que você conduziu sozinho do começo ao fim.",
              "Pergunte sobre a rotina da equipe: horários, reuniões e como as tarefas são acompanhadas.",
            ],
          },
          {
            type: "tip",
            title: "Próximo passo",
            text: "Com o currículo pronto, veja as [vagas remotas abertas](/vagas) e o [guia completo para encontrar vagas remotas](/blog/como-encontrar-vagas-de-emprego-remoto).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Currículo para vaga remota precisa de foto?",
        a: "Não. Na maioria dos países a foto é opcional e, em vagas internacionais, o comum é não colocar.",
      },
      {
        q: "Qual o tamanho ideal do currículo?",
        a: "Uma página para quem tem até cinco anos de experiência e no máximo duas páginas para quem tem mais.",
      },
      {
        q: "Preciso colocar que já trabalhei em home office?",
        a: "Sim. Experiência anterior em trabalho remoto ou híbrido é um dos pontos que o recrutador mais procura. Cite junto as ferramentas que você usava.",
      },
      {
        q: "Devo enviar o currículo em PDF ou Word?",
        a: "Em PDF, a não ser que o anúncio peça outro formato. O PDF mantém a formatação em qualquer computador.",
      },
    ],
    related: ["guia", "clt-pj", "checklist"],
  },
  {
    key: "clt-pj",
    slug: blogSlugs["clt-pj"].pt,
    title: "Trabalho remoto CLT ou PJ: direitos, diferenças e como escolher",
    seoTitle: "Trabalho remoto CLT ou PJ: diferenças, direitos e cálculo",
    description:
      "Diferenças entre trabalho remoto CLT (teletrabalho) e PJ: direitos, impostos, quem paga equipamento e internet e como comparar propostas. Inclui empresa estrangeira.",
    category: "Direitos e contratos",
    keywords: [
      "trabalho remoto CLT ou PJ",
      "teletrabalho CLT",
      "home office direitos",
      "CLT ou PJ qual vale mais a pena",
      "trabalhar para empresa estrangeira",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 9,
    answer:
      "No trabalho remoto CLT (teletrabalho), você tem carteira assinada com férias, 13º salário, FGTS e INSS pagos pela empresa, e as regras de equipamento e internet ficam no contrato. Como PJ, você emite nota fiscal, recebe um valor bruto maior, mas paga os próprios impostos e não tem esses direitos. Para comparar, a proposta PJ costuma precisar ser de 30% a 50% maior que o salário CLT para empatar.",
    keyPoints: [
      "Teletrabalho na CLT tem os mesmos direitos do presencial.",
      "Quem paga equipamento e internet é definido no contrato de trabalho.",
      "PJ não tem férias, 13º nem FGTS: o valor precisa cobrir isso.",
      "Empresa estrangeira normalmente contrata como prestador de serviço, com pagamento em moeda estrangeira.",
    ],
    sections: [
      {
        id: "teletrabalho-clt",
        heading: "Como funciona o trabalho remoto na CLT (teletrabalho)?",
        blocks: [
          {
            type: "p",
            text:
              "A CLT chama o trabalho remoto de **teletrabalho** e trata dele nos artigos 75-A a 75-F, atualizados pela Lei 14.442 de 2022. Os pontos principais são:",
          },
          {
            type: "ul",
            items: [
              "O teletrabalho precisa constar no contrato de trabalho.",
              "Pode ser por jornada (com controle de horário e direito a hora extra) ou por produção ou tarefa (sem controle de horário).",
              "Ir ao escritório de vez em quando não descaracteriza o teletrabalho.",
              "Quem paga equipamentos, internet e outras despesas é combinado por escrito no contrato. Ajuda de custo para isso não conta como salário.",
              "Pessoas com deficiência e quem tem filhos de até 4 anos têm prioridade nas vagas de teletrabalho.",
              "Estagiários e aprendizes também podem trabalhar em teletrabalho.",
            ],
          },
        ],
      },
      {
        id: "pj",
        heading: "Como funciona o trabalho remoto como PJ?",
        blocks: [
          {
            type: "p",
            text:
              "Como PJ (pessoa jurídica), você abre uma empresa, presta serviço e emite nota fiscal todo mês. O valor combinado é bruto: dele saem impostos, contador e as reservas para férias e para os meses sem contrato.",
          },
          {
            type: "ul",
            items: [
              "**MEI:** imposto fixo mensal, mas com limite de faturamento de R$ 81 mil por ano em 2026 e lista restrita de atividades. Muitas profissões, como as de desenvolvimento de software, não podem ser MEI.",
              "**Simples Nacional (ME):** imposto sobre o faturamento, com alíquota que depende da atividade e do valor faturado. Exige contador.",
              "Não há férias pagas, 13º, FGTS nem seguro-desemprego, a não ser que estejam no contrato.",
            ],
          },
          {
            type: "tip",
            title: "Atenção",
            text: "Se a empresa exige horário fixo, subordinação e exclusividade como em um emprego, mas contrata como PJ, isso pode ser vínculo de emprego disfarçado. Em caso de dúvida, consulte um advogado trabalhista.",
          },
        ],
      },
      {
        id: "comparativo",
        heading: "Qual a diferença entre CLT e PJ no trabalho remoto?",
        blocks: [
          {
            type: "table",
            caption: "Comparativo entre trabalho remoto CLT e PJ",
            head: ["Item", "CLT (teletrabalho)", "PJ"],
            rows: [
              ["Férias pagas + 1/3", "Sim", "Só se o contrato prever"],
              ["13º salário", "Sim", "Não"],
              ["FGTS (8% ao mês)", "Sim", "Não"],
              ["INSS", "Descontado e pago pela empresa", "Você paga"],
              ["Seguro-desemprego", "Sim, se cumprir os requisitos", "Não"],
              ["Equipamento e internet", "Definido no contrato", "Por sua conta, salvo acordo"],
              ["Valor bruto", "Menor", "Maior"],
              ["Flexibilidade", "Menor", "Maior, pode ter vários clientes"],
            ],
          },
        ],
      },
      {
        id: "como-comparar",
        heading: "Como comparar uma proposta CLT com uma proposta PJ?",
        blocks: [
          {
            type: "p",
            text: "Some tudo o que a CLT paga em um ano e compare com o que sobra do PJ depois dos custos. Um jeito simples:",
          },
          {
            type: "ol",
            items: [
              "Multiplique o salário CLT por 13,33 (12 salários, 13º e o terço de férias).",
              "Some o FGTS (8% de cada salário, 13º e férias) e o valor anual dos benefícios, como vale-alimentação e plano de saúde.",
              "Do valor anual PJ, tire os impostos, o contador, o INSS que você vai pagar, o plano de saúde e um mês de reserva por ano.",
              "Compare os dois totais. Na prática, o PJ costuma precisar ser de 30% a 50% maior para empatar.",
            ],
          },
          {
            type: "p",
            text:
              "**Exemplo:** um salário CLT de R$ 5.000 equivale a cerca de R$ 72 mil por ano somando 13º, férias e FGTS, sem contar benefícios. Uma proposta PJ de R$ 6.000 por mês (R$ 72 mil por ano) só empata se os seus custos forem quase zero, o que não acontece.",
          },
        ],
      },
      {
        id: "empresa-estrangeira",
        heading: "Como funciona trabalhar remoto para empresa estrangeira?",
        blocks: [
          {
            type: "p",
            text: "Empresas de fora do Brasil costumam contratar de três formas:",
          },
          {
            type: "ul",
            items: [
              "**Contractor (prestador de serviço):** você é PJ no Brasil, emite nota de exportação de serviço e recebe em moeda estrangeira por uma conta ou plataforma de câmbio.",
              "**Empresa intermediária (EOR):** uma empresa no Brasil contrata você em nome da estrangeira, às vezes até pela CLT.",
              "**Contrato direto como pessoa física:** menos comum; você declara a renda no carnê-leão todo mês.",
            ],
          },
          {
            type: "p",
            text:
              "Antes de aceitar, confirme se a vaga aceita candidatos no Brasil, em qual moeda e data você recebe, e converse com um contador sobre impostos. Veja também [como encontrar vagas remotas](/blog/como-encontrar-vagas-de-emprego-remoto).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Quem trabalha em home office pela CLT tem os mesmos direitos?",
        a: "Sim. Teletrabalho na CLT tem férias, 13º, FGTS e INSS como o presencial. A diferença é que as regras do trabalho remoto ficam no contrato.",
      },
      {
        q: "A empresa é obrigada a pagar a internet no home office?",
        a: "A lei manda que o contrato diga quem paga equipamento, internet e outras despesas. Se a empresa paga, esse valor não conta como salário.",
      },
      {
        q: "Quanto a mais o PJ precisa ganhar para valer a pena?",
        a: "Em geral, de 30% a 50% acima do salário CLT, dependendo dos benefícios da vaga CLT e dos impostos do PJ.",
      },
      {
        q: "Teletrabalho tem hora extra?",
        a: "Tem quando o contrato é por jornada, com controle de horário. No teletrabalho por produção ou tarefa, não há controle de jornada nem hora extra.",
      },
      {
        q: "Posso trabalhar para empresa estrangeira sendo MEI?",
        a: "Depende da atividade e do faturamento. Muitas profissões não podem ser MEI, e o limite anual de faturamento é baixo para salários em dólar. Consulte um contador.",
      },
    ],
    related: ["guia", "curriculo", "checklist"],
  },
  {
    key: "checklist",
    slug: blogSlugs.checklist.pt,
    title: "Checklist de preparo para vaga remota: do currículo à entrevista",
    seoTitle: "Checklist para vaga remota: currículo, LinkedIn e entrevista",
    description:
      "Checklist prático para se preparar para uma vaga remota: currículo, LinkedIn, portfólio, equipamento, entrevista por vídeo e acompanhamento depois da candidatura.",
    category: "Checklist",
    keywords: [
      "checklist vaga remota",
      "como se preparar para vaga remota",
      "entrevista por vídeo",
      "preparação para entrevista remota",
      "linkedin para vaga remota",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 8,
    answer:
      "Para se preparar para uma vaga remota, siga seis etapas: confira se a vaga aceita quem mora no seu país, adapte o currículo ao anúncio, atualize o LinkedIn, separe provas do seu trabalho (portfólio ou resultados), teste internet, câmera e microfone, e treine as respostas da entrevista por vídeo. Depois de se candidatar, anote a data e faça um acompanhamento educado se não houver resposta em uma semana.",
    keyPoints: [
      "Antes de tudo, confira o local aceito: é o motivo mais comum de recusa em vaga remota.",
      "Um currículo adaptado a cada vaga vale mais que dez currículos genéricos.",
      "Empresas remotas querem ver autonomia e boa comunicação escrita.",
      "Teste o equipamento um dia antes da entrevista, não cinco minutos antes.",
    ],
    sections: [
      {
        id: "antes-de-se-candidatar",
        heading: "O que conferir antes de se candidatar?",
        blocks: [
          {
            type: "p",
            text: "Gastar dez minutos lendo o anúncio com atenção evita candidaturas que nunca vão ter resposta. Marque cada item:",
          },
          {
            type: "ul",
            items: [
              "**Local aceito:** a vaga aceita quem mora no seu país? No [Vagas Remotas](/vagas) isso aparece em cada cartão, em \"Aceita candidatos de\".",
              "**Fuso horário:** o horário de trabalho cabe na sua rotina?",
              "**Tipo de contrato:** CLT, PJ ou prestador para empresa estrangeira. Veja o guia [CLT ou PJ no trabalho remoto](/blog/trabalho-remoto-clt-ou-pj).",
              "**Idioma:** o anúncio está em inglês? Então a entrevista provavelmente também vai ser.",
              "**Requisitos obrigatórios:** você cumpre pelo menos a maior parte deles?",
            ],
          },
        ],
      },
      {
        id: "curriculo-e-linkedin",
        heading: "Como deixar currículo e LinkedIn prontos?",
        blocks: [
          {
            type: "ol",
            items: [
              "**Adapte o currículo ao anúncio.** Use as mesmas palavras da vaga para descrever experiências que você realmente tem. Veja [como montar o currículo para vaga remota](/blog/curriculo-para-vaga-remota).",
              "**Coloque resultados em números.** \"Atendi 60 clientes por dia com nota 4,8\" diz mais que \"fiz atendimento\".",
              "**Cite experiência remota.** Projetos feitos de casa, trabalho com equipes em outras cidades e ferramentas como Slack, Teams, Trello ou Google Drive.",
              "**Atualize o LinkedIn.** Foto, título com o cargo que você busca, resumo curto e as mesmas experiências do currículo.",
              "**Ative o \"Disponível para trabalhar\"** com a modalidade remota marcada.",
            ],
          },
        ],
      },
      {
        id: "provas-do-trabalho",
        heading: "Como mostrar que você entrega resultado à distância?",
        blocks: [
          {
            type: "p",
            text: "No trabalho remoto ninguém vê você trabalhando, só o que você entrega. Por isso, tenha provas prontas para mostrar:",
          },
          {
            type: "ul",
            items: [
              "Portfólio, GitHub ou pasta com exemplos (textos, campanhas, planilhas, apresentações).",
              "Duas ou três histórias curtas de problemas que você resolveu sozinho.",
              "Recomendações de ex-colegas ou gestores no LinkedIn.",
              "Certificados de cursos ligados à vaga, sem exagerar na lista.",
            ],
          },
        ],
      },
      {
        id: "equipamento",
        heading: "Que equipamento testar antes da entrevista?",
        blocks: [
          {
            type: "table",
            caption: "Checklist de equipamento para entrevista por vídeo",
            head: ["Item", "Como testar", "Plano B"],
            rows: [
              ["Internet", "Faça um teste de velocidade e uma chamada de vídeo com um amigo", "4G do celular roteado"],
              ["Câmera", "Abra a câmera e veja enquadramento e luz no rosto", "Câmera do celular com apoio"],
              ["Microfone e fone", "Grave um áudio curto e ouça", "Fone com microfone do celular"],
              ["Plataforma", "Instale e entre na sala de teste (Zoom, Meet ou Teams)", "Versão pelo navegador"],
              ["Ambiente", "Veja o fundo e o barulho no horário da entrevista", "Fundo desfocado da plataforma"],
            ],
          },
          {
            type: "tip",
            title: "Dica",
            text: "Faça o teste completo um dia antes, no mesmo horário da entrevista. Assim você descobre barulho, luz ruim ou internet lenta com tempo de resolver.",
          },
        ],
      },
      {
        id: "entrevista",
        heading: "Como se preparar para a entrevista por vídeo?",
        blocks: [
          {
            type: "ol",
            items: [
              "**Pesquise a empresa:** o que ela faz, quem são os clientes e como funciona o trabalho remoto lá.",
              "**Prepare uma apresentação de um minuto:** quem você é, o que já fez e por que quer essa vaga.",
              "**Treine respostas sobre trabalho remoto:** como você organiza o dia, como se comunica com a equipe e como lida com prazos.",
              "**Use exemplos reais:** situação, o que você fez e o resultado.",
              "**Tenha duas ou três perguntas para a empresa,** como \"Como a equipe se comunica no dia a dia?\".",
              "**Entre na sala cinco minutos antes,** com câmera ligada, celular no silencioso e água por perto.",
            ],
          },
        ],
      },
      {
        id: "depois-da-candidatura",
        heading: "O que fazer depois de se candidatar?",
        blocks: [
          {
            type: "ul",
            items: [
              "Anote em uma planilha a vaga, a data, o link e o contato.",
              "Se não houver resposta em uma semana, mande uma mensagem curta e educada ao recrutador.",
              "Depois da entrevista, agradeça por e-mail no mesmo dia.",
              "Continue se candidatando: não pare a busca esperando uma única resposta.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Quanto tempo leva para se preparar para uma vaga remota?",
        a: "Com o currículo base pronto, adaptar para uma vaga leva de 20 a 30 minutos. A preparação para a entrevista pede de uma a duas horas.",
      },
      {
        q: "Preciso de equipamento caro para entrevista por vídeo?",
        a: "Não. Um celular com boa câmera, fone com microfone e internet estável já resolvem. O mais importante é luz no rosto e ambiente silencioso.",
      },
      {
        q: "O que as empresas remotas mais avaliam na entrevista?",
        a: "Autonomia, organização e comunicação clara, principalmente por escrito, além das habilidades técnicas da vaga.",
      },
      {
        q: "Posso usar o mesmo currículo para todas as vagas?",
        a: "Pode ter um currículo base, mas adapte o resumo e as palavras-chave para cada vaga. Isso aumenta bastante as respostas.",
      },
    ],
    related: ["guia", "curriculo", "clt-pj", "linkedin"],
  },
  {
    key: "linkedin",
    slug: blogSlugs.linkedin.pt,
    title: "Como otimizar o perfil do LinkedIn para vaga remota agora que a IA lê você",
    seoTitle: "Como otimizar o perfil do LinkedIn para vaga remota (IA)",
    description:
      "Para o LinkedIn, você é um prompt lido por IA. Veja quais partes do perfil ela lê e como otimizar o seu para vagas remotas, com exemplos de título.",
    category: "LinkedIn",
    keywords: [
      "como otimizar o perfil do linkedin",
      "perfil do linkedin para vaga remota",
      "linkedin para trabalho remoto",
      "título do linkedin",
      "algoritmo do linkedin",
    ],
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    readingMinutes: 7,
    answer:
      "O LinkedIn passou a usar inteligência artificial para ler o perfil de cada pessoa e escolher quais publicações de fora da rede mostrar no feed dela. O sistema lê título, resumo, competências, experiências, formação e país. Para quem busca trabalho remoto, vale deixar essas partes claras e coerentes entre si: diga o cargo que você faz, descreva resultados reais, mantenha a localização verdadeira e publique sobre a mesma área em que quer ser contratado.",
    keyPoints: [
      "Para o LinkedIn, você é um prompt: seu perfil vira um texto que a IA lê para entender o que você faz.",
      "A mudança vale para o feed. O LinkedIn não disse que ela altera a busca de recrutadores ou as vagas sugeridas.",
      "Título, resumo, competências, cargos e formação são lidos em conjunto, como um texto só.",
      "O país do seu perfil conta, então não invente localização para parecer \"anywhere\".",
      "Um perfil claro ajuda também a pessoa que decide: o recrutador que abre sua página.",
    ],
    sections: [
      {
        id: "o-que-mudou",
        heading: "O que mudou no LinkedIn?",
        blocks: [
          {
            type: "p",
            text:
              "Em novembro de 2026, a equipe de engenharia do LinkedIn [explicou um sistema chamado Profile Relevance](https://www.linkedin.com/blog/engineering/feed/profile-relevance-boosting-feed-relevance-with-llms-at-linkedin). Ele ajuda a escolher as publicações de pessoas que você não segue e que mesmo assim aparecem no seu feed.",
          },
          {
            type: "p",
            text:
              "Antes, esse tipo de recomendação dependia muito de quem você conhece e do que você curte. Agora um modelo de linguagem, a mesma família de tecnologia dos chats de IA, lê o perfil e a publicação e compara o significado dos dois. Uma analista financeira pode receber um bom texto sobre fechamento contábil mesmo sem conhecer quem escreveu.",
          },
          {
            type: "p",
            text:
              "Segundo o LinkedIn, nos testes as pessoas ocultaram 18,8% menos publicações. Entre quem tinha pouca atividade na rede, as interações que espalham uma publicação subiram 17,7%. Ou seja, o perfil pesa mais justamente para quem está começando a usar a rede.",
          },
        ],
      },
      {
        id: "voce-e-um-prompt",
        heading: "Por que dizer que você é um prompt para o LinkedIn?",
        blocks: [
          {
            type: "p",
            text: "**Para o LinkedIn, você é um prompt que a IA lê.** Prompt é o texto que se entrega a uma inteligência artificial para ela trabalhar. Os engenheiros do LinkedIn usam essa mesma palavra: o sistema junta as informações profissionais do seu perfil público em um \"prompt do membro\" e o modelo parte dele para decidir quais publicações combinam com você.",
          },
          {
            type: "image",
            src: "/imagens/blog/perfil-linkedin-prompt-lido-por-ia.webp",
            width: 1200,
            height: 675,
            alt: "Diagrama: título, resumo, competências, experiência, formação e país do perfil do LinkedIn formam um prompt que a IA lê para escolher o feed",
            caption: "Seu perfil do LinkedIn funciona como um prompt: a IA lê essas seis informações para escolher o que mostrar no feed.",
          },
          {
            type: "p",
            text: "A consequência é simples: prompt vago gera resposta vaga. Se o perfil diz só \"profissional dinâmico\", a IA tem pouco com que trabalhar. Se diz \"analista de suporte, chat e e-mail, Zendesk\", ela entende a área, a função e a ferramenta.",
          },
          {
            type: "tip",
            title: "Faça o teste do prompt",
            text: "Copie o título, o resumo e as experiências do seu perfil, sem dados pessoais, e cole em um assistente de IA com a pergunta: \"Que trabalho essa pessoa faz e para quais vagas ela combina?\". Se a resposta errar, reescreva a parte que confundiu. É um exercício de clareza, não uma cópia do sistema do LinkedIn.",
          },
        ],
      },
      {
        id: "o-que-a-ia-le",
        heading: "Quais partes do perfil a IA lê?",
        blocks: [
          {
            type: "p",
            text: "O LinkedIn listou as informações usadas e disse que nome e gênero ficam de fora. A última coluna é a nossa sugestão para quem procura trabalho remoto.",
          },
          {
            type: "table",
            caption: "Partes do perfil lidas pelo sistema e como ajustar cada uma",
            head: ["Parte do perfil", "O que o sistema lê", "O que ajustar para vaga remota"],
            rows: [
              ["Destaques", "Título, resumo e principais competências", "Cargo com o nome usado nos anúncios, área e ferramentas"],
              ["Experiência", "Empresas, cargos, duração e descrições", "Uma descrição por cargo, com resultados e trabalho à distância"],
              ["Formação", "Instituições, cursos e áreas de estudo", "Cursos completos e ligados à área que você busca"],
              ["Localização", "O país informado no perfil", "O país onde você mora de verdade"],
            ],
          },
        ],
      },
      {
        id: "o-que-nao-muda",
        heading: "Isso muda a busca dos recrutadores?",
        blocks: [
          {
            type: "p",
            text:
              "Não há confirmação disso. O texto do LinkedIn fala do feed, e não da busca usada por recrutadores nem das vagas sugeridas. Desconfie de quem promete que ajustar o perfil \"para a IA\" garante entrevista.",
          },
          {
            type: "p",
            text:
              "O ajuste continua valendo a pena por um motivo mais simples: o recrutador lê as mesmas partes. Se ele não entende em poucos segundos o que você faz, passa para o próximo candidato. E, numa vaga remota, o perfil costuma ser o primeiro contato que a empresa tem com você.",
          },
        ],
      },
      {
        id: "passo-a-passo",
        heading: "Como ajustar o perfil para vagas remotas passo a passo",
        blocks: [
          {
            type: "ol",
            items: [
              "**Escolha um alvo.** Abra cinco anúncios de que você gostou no [Vagas Remotas](/vagas) e anote o nome do cargo e as competências que se repetem.",
              "**Reescreva o título.** Junte cargo, especialidade e uma ferramenta ou setor. \"Em busca de recolocação\" não diz o que você sabe fazer.",
              "**Abra o resumo pelo trabalho.** Nas duas primeiras frases, conte que problema você resolve e para quem. A história pessoal pode vir depois.",
              "**Descreva cada experiência.** Um cargo sem descrição é só um nome. Escreva o que você fazia, com quais ferramentas e o que melhorou.",
              "**Mostre o trabalho à distância.** Cite equipes em outras cidades ou fusos, reuniões on-line e documentos escritos, se isso fez parte da sua rotina.",
              "**Limpe as competências.** Tire as que não têm relação com o alvo e deixe no topo as que aparecem nos anúncios.",
              "**Confira a localização.** Muitas vagas remotas só aceitam alguns países, e um país falso faz você perder tempo e confiança.",
              "**Compare com o currículo.** Datas e cargos precisam bater. Veja [como montar o currículo para vaga remota](/blog/curriculo-para-vaga-remota).",
            ],
          },
          {
            type: "tip",
            title: "Vaga em inglês?",
            text: "O LinkedIn permite ter o perfil em mais de um idioma. Se você se candidata a empresas de fora, crie a versão em inglês em vez de misturar os dois idiomas no mesmo texto.",
          },
        ],
      },
      {
        id: "exemplos-de-titulo",
        heading: "Exemplos de título do LinkedIn: antes e depois",
        blocks: [
          {
            type: "image",
            src: "/imagens/blog/titulo-linkedin-antes-depois-vaga-remota.webp",
            width: 1200,
            height: 675,
            alt: "Exemplo de título do LinkedIn para vaga remota: antes, \"Disponível para novas oportunidades\"; depois, \"Desenvolvedora front-end, React e TypeScript, lojas virtuais\"",
            caption: "Título do LinkedIn antes e depois: o segundo diz cargo, ferramentas e setor.",
          },
          {
            type: "table",
            caption: "Exemplos fictícios de título, por área",
            head: ["Área", "Antes", "Depois"],
            rows: [
              ["Atendimento", "Disponível para novas oportunidades", "Analista de suporte ao cliente, chat e e-mail, Zendesk, português e inglês"],
              ["Tecnologia", "Dev apaixonado por desafios", "Desenvolvedora front-end, React e TypeScript, lojas virtuais"],
              ["Finanças", "Profissional dinâmico e proativo", "Analista de contas a pagar, SAP e Excel, empresas de serviços"],
              ["Marketing", "Marketing, vendas, eventos e muito mais", "Redatora de conteúdo e SEO para empresas de software"],
            ],
          },
          {
            type: "p",
            text: "Os títulos da direita não são mais criativos. Eles só respondem à pergunta que importa: o que essa pessoa faz? Use apenas o que você consegue comprovar numa entrevista.",
          },
        ],
      },
      {
        id: "o-que-publicar",
        heading: "Preciso publicar para ser encontrado?",
        blocks: [
          {
            type: "p",
            text:
              "Não é obrigatório, mas o novo sistema pode ajudar quem tem poucos contatos, porque leva publicações a pessoas de fora da rede. Há uma condição: antes de ser recomendada por esse caminho, a publicação precisa de pelo menos uma curtida, um comentário ou um compartilhamento de alguém que não seja sua conexão.",
          },
          {
            type: "p",
            text: "Se quiser começar, escolha assuntos que combinem com o cargo do seu título:",
          },
          {
            type: "ul",
            items: [
              "Um problema de trabalho que você resolveu e o caminho que seguiu, sem expor dados da empresa.",
              "Uma ferramenta que você usa todo dia e um truque que economiza tempo.",
              "O que você aprendeu em um curso, aplicado a um caso concreto.",
              "Um comentário bem explicado na publicação de alguém da sua área, que já mostra o que você sabe.",
            ],
          },
          {
            type: "p",
            text: "Um texto útil a cada quinze dias é um ritmo possível para quem também está se candidatando. Se o tempo for curto, arrume o perfil primeiro e siga o [checklist de preparo para vaga remota](/blog/checklist-preparo-vaga-remota).",
          },
        ],
      },
      {
        id: "teste-rapido",
        heading: "Como saber se o perfil está claro?",
        blocks: [
          {
            type: "p",
            text: "Peça a alguém de fora da sua área para olhar seu perfil por trinta segundos e responder a três perguntas: o que eu faço, em que tipo de empresa trabalhei e que vaga eu procuro? Se a pessoa errar alguma, você já sabe qual parte reescrever.",
          },
          {
            type: "p",
            text: "As informações técnicas deste artigo vêm do texto da equipe de engenharia do LinkedIn.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "O que significa dizer que meu perfil do LinkedIn é um prompt?",
        a: "Significa que o LinkedIn transforma as informações profissionais do seu perfil público em um texto que um modelo de IA lê. Quanto mais claro esse texto, mais fácil é para a IA entender sua área e sua função.",
      },
      {
        q: "O que é o Profile Relevance do LinkedIn?",
        a: "É um sistema que usa inteligência artificial para comparar o perfil profissional de cada pessoa com o conteúdo das publicações e recomendar no feed textos de quem ela ainda não segue.",
      },
      {
        q: "O LinkedIn usa meu nome ou gênero nessa análise?",
        a: "Segundo o LinkedIn, não. O sistema usa informações profissionais do perfil público, como título, resumo, competências, experiência e formação, além do país.",
      },
      {
        q: "Encher o perfil de palavras-chave ajuda?",
        a: "Provavelmente não. O sistema compara o sentido do texto, e uma lista solta de termos explica pouco sobre o seu trabalho. Use os termos da sua área dentro de frases que descrevem o que você fez.",
      },
      {
        q: "Posso colocar outro país no perfil para conseguir vaga no exterior?",
        a: "Não é uma boa ideia. A empresa vai conferir onde você mora por causa de contrato e impostos. Prefira vagas que aceitam candidatos do seu país.",
      },
      {
        q: "Se eu mudar o perfil, o sistema percebe?",
        a: "Sim. O LinkedIn diz que atualiza a leitura dos perfis que mudaram, mas não informa um prazo exato.",
      },
    ],
    sources: [
      {
        name: "Profile Relevance: Boosting Feed Relevance with LLMs at LinkedIn",
        publisher: "LinkedIn Engineering",
        url: "https://www.linkedin.com/blog/engineering/feed/profile-relevance-boosting-feed-relevance-with-llms-at-linkedin",
      },
    ],
    related: ["checklist", "curriculo", "guia"],
  },
];

const postsByLocale: Record<Locale, BlogPost[]> = { pt: postsPt, en: postsEn, es: postsEs };

/** Artigos do idioma pedido. */
export const getPosts = (locale: Locale) => postsByLocale[locale];
/** Artigos em português (padrão). */
export const posts = postsPt;

export function getPost(locale: Locale, slug: string) {
  return getPosts(locale).find((p) => p.slug === slug);
}

export function getPostByKey(locale: Locale, key: BlogKey) {
  return getPosts(locale).find((p) => p.key === key);
}

/** Imagens do artigo, na ordem em que aparecem. */
export const postImages = (post: BlogPost) =>
  post.sections.flatMap((s) => s.blocks).filter((b): b is BlogImage => b.type === "image");

/** Endereço do artigo em cada idioma, para o hreflang. */
export const postPaths = (key: BlogKey): Record<Locale, string> => ({
  pt: `/blog/${blogSlugs[key].pt}`,
  en: `/blog/${blogSlugs[key].en}`,
  es: `/blog/${blogSlugs[key].es}`,
});

/** Tira a marcação [texto](link) e **negrito** para uso em texto puro (JSON-LD, llms.txt). */
export function plainText(text: string) {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}
