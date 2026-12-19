// Vagas da empresa enviadas pela Priscila em 19/12/2026, cadastradas como estão
// (mesmos cargos, textos, faixas salariais e cópias "Equipe 2–5").
// Entram como vagas manuais do painel: página própria no site ("Página: Sim"),
// candidatura pelo formulário do site e sem link externo (nenhum link foi enviado).
import type { Job } from "@/content/data";

/** Nome da empresa: não foi informado na lista. Trocar aqui quando a Priscila confirmar. */
export const COMPANY_NAME = "Confidencial";

type Row = {
  title: string;
  mode: "Remoto" | "Presencial" | "Híbrido";
  location?: string;
  schedule?: string;
  salary: [number, number];
  description: string;
};

const SUPORTE =
  "Apoiar a equipe de Tecnologia em suporte aos sistemas internos, testes de funcionalidades e organização de chamados técnicos. Realizar as atividades com orientação do time, manter registros atualizados e colaborar com as entregas, com oportunidade de aprender as rotinas da área.";
const PLENO =
  "Atuar em Tecnologia com foco em suporte aos sistemas internos, testes de funcionalidades e organização de chamados técnicos, apoiando decisões da área e propondo melhorias de processos, sempre alinhado(a) aos objetivos da empresa e às necessidades dos clientes.";
const MEIO = "Meio período · 4h por dia";
const SP = "São Paulo (SP)";

/** Vaga de meio período, remota, R$ 1.200 - R$ 1.800, com a descrição de suporte. */
const apoio = (title: string): Row => ({ title, mode: "Remoto", schedule: MEIO, salary: [1200, 1800], description: SUPORTE });

// Na ordem da lista enviada.
const rows: Row[] = [
  apoio("Auxiliar de TI"),
  apoio("Analista de Sistemas"),
  apoio("Auxiliar de Suporte Técnico"),
  apoio("Analista de Testes (QA)"),
  apoio("Auxiliar de TI (Equipe 2)"),
  apoio("Analista de Sistemas (Equipe 2)"),
  apoio("Auxiliar de Suporte Técnico (Equipe 2)"),
  apoio("Analista de Testes (QA) (Equipe 2)"),
  apoio("Auxiliar de TI (Equipe 3)"),
  apoio("Analista de Sistemas (Equipe 3)"),
  apoio("Auxiliar de Suporte Técnico (Equipe 3)"),
  apoio("Analista de Testes (QA) (Equipe 3)"),
  apoio("Auxiliar de TI (Equipe 4)"),
  apoio("Analista de Sistemas (Equipe 4)"),
  apoio("Auxiliar de Suporte Técnico (Equipe 4)"),
  apoio("Analista de Testes (QA) (Equipe 4)"),
  apoio("Analista de Sistemas (Equipe 5)"),
  apoio("Assistente de TI"),
  apoio("Assistente de Infraestrutura"),
  apoio("Assistente de TI (Equipe 2)"),
  apoio("Assistente de Infraestrutura (Equipe 2)"),
  apoio("Assistente de TI (Equipe 3)"),
  apoio("Assistente de Infraestrutura (Equipe 3)"),
  apoio("Assistente de TI (Equipe 4)"),
  apoio("Assistente de Infraestrutura (Equipe 4)"),
  apoio("Assistente de TI (Equipe 5)"),
  {
    title: "Especialista(a) - Tecnologia",
    mode: "Remoto",
    salary: [7000, 11000],
    description:
      "Atuar como referência técnica em Tecnologia, analisando situações complexas e propondo melhorias em suporte aos sistemas internos, testes de funcionalidades e organização de chamados técnicos. Documentar boas práticas, apoiar a equipe na resolução de demandas e contribuir para a qualidade das entregas.",
  },
  {
    title: "Supervisor(a) - Tecnologia",
    mode: "Presencial",
    location: SP,
    salary: [6000, 9000],
    description:
      "Supervisionar as atividades de Tecnologia, distribuir demandas e orientar a equipe no dia a dia. Acompanhar suporte aos sistemas internos, testes de funcionalidades e organização de chamados técnicos, revisar entregas e apoiar a resolução de dificuldades para garantir qualidade e cumprimento de prazos.",
  },
  {
    title: "Coordenador(a) - Tecnologia",
    mode: "Híbrido",
    location: SP,
    salary: [8000, 12000],
    description:
      "Coordenar os processos e a equipe de Tecnologia, organizando prioridades e acompanhando prazos e resultados. Integrar suporte aos sistemas internos, testes de funcionalidades e organização de chamados técnicos às demais áreas, promover melhorias e apoiar o desenvolvimento dos colaboradores.",
  },
  {
    title: "Gerente(a) - Tecnologia",
    mode: "Híbrido",
    location: SP,
    salary: [12000, 17000],
    description:
      "Gerenciar a área de Tecnologia, definindo prioridades e metas, desenvolvendo a equipe e acompanhando indicadores de qualidade. Coordenar iniciativas de melhoria em suporte aos sistemas internos, testes de funcionalidades e organização de chamados técnicos, alinhando as entregas aos objetivos da empresa.",
  },
  { title: "Desenvolvedor(a) Full Stack", mode: "Remoto", salary: [5500, 9000], description: PLENO },
  { title: "Engenheiro(a) de Software", mode: "Remoto", salary: [5500, 9000], description: PLENO },
];

// Data e hora da inclusão (19/12/2026, 17h35 de Brasília). Os 30 dias no site contam daqui.
const ADDED_AT = Date.parse("2026-12-19T17:35:00-03:00");

export const companyJobs: Job[] = rows.map((r, i) => ({
  id: `e${i + 1}`,
  // Continua a numeração das vagas iniciais (VR-1001 a VR-1022).
  code: `VR-${1023 + i}`,
  title: r.title,
  company: COMPANY_NAME,
  area: "Tecnologia",
  level: "Não informado",
  mode: r.mode,
  location: r.location,
  contract: "CLT",
  salary: r.salary[0],
  salaryMax: r.salary[1],
  schedule: r.schedule,
  urgent: true,
  description: r.description,
  hasPage: true,
  siteApply: true,
  requirements: [],
  benefits: [],
  status: "aberta",
  // A lista fica na ordem enviada: a primeira vaga é a mais recente.
  createdAt: ADDED_AT - i * 60_000,
}));
