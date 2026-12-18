// Dados de demonstração. Todas as empresas e vagas são fictícias.

export const site = {
  brandName: "Vagas Remotas",
  tagline: "Vagas de emprego remoto para todo o Brasil",
};

export const areas = [
  "Administrativo",
  "Atendimento",
  "Comércio e Vendas",
  "Construção Civil",
  "Educação",
  "Gastronomia",
  "Logística",
  "Saúde",
  "Tecnologia",
  "Turismo e Hotelaria",
] as const;
export const levels = ["Estágio", "Júnior", "Pleno", "Sênior", "Sem experiência"] as const;
export const modes = ["Presencial", "Híbrido", "Remoto"] as const;
export const contracts = ["CLT", "PJ", "Estágio", "Jovem Aprendiz", "Temporário"] as const;

export type JobStatus = "aberta" | "pausada" | "preenchida";
export const jobStatusLabels: Record<JobStatus, string> = {
  aberta: "Aberta no site",
  pausada: "Pausada",
  preenchida: "Preenchida",
};

export type Job = {
  id: string;
  code: string;
  title: string;
  company: string;
  area: string;
  level: string;
  mode: string;
  contract: string;
  /** Salário mensal em reais. 0 = a combinar. */
  salary: number;
  description: string;
  /** Link de destino: quando preenchido, a vaga abre esta página em vez dos detalhes. */
  link?: string;
  requirements: string[];
  benefits: string[];
  status: JobStatus;
  highlight?: boolean;
  /** E-mail do recrutador responsável (recebe as candidaturas). */
  recruiterEmail?: string;
  createdAt: number;
};

const DAY = 86_400_000;
const rec = (n: number) => `recrutador${n === 1 ? "" : n}@demo.vagasbelem.com`;

type Row = [string, string, string, string, string, string, number, number, number];

// título, empresa, área, nível, modalidade, contrato, salário, recrutador, dias atrás
const rows: Row[] = [
  ["Assistente Administrativo", "Grupo Mangueiral", "Administrativo", "Júnior", "Presencial", "CLT", 2100, 1, 3],
  ["Desenvolvedor Front-end", "Açaí Digital", "Tecnologia", "Pleno", "Híbrido", "PJ", 6500, 2, 5],
  ["Vendedor de Loja", "Casa Marajoara", "Comércio e Vendas", "Sem experiência", "Presencial", "CLT", 1700, 3, 2],
  ["Enfermeiro", "Clínica Rio Guamá", "Saúde", "Pleno", "Presencial", "CLT", 4750, 4, 8],
  ["Auxiliar de Cozinha", "Sabor do Ver-o-Peso", "Gastronomia", "Sem experiência", "Presencial", "CLT", 1600, 1, 12],
  ["Estágio em Marketing", "Açaí Digital", "Comércio e Vendas", "Estágio", "Híbrido", "Estágio", 1100, 2, 1],
  ["Motorista Entregador", "Norte Cargas", "Logística", "Júnior", "Presencial", "CLT", 2300, 3, 15],
  ["Pedreiro", "Construtora Samaúma", "Construção Civil", "Pleno", "Presencial", "Temporário", 2800, 4, 20],
  ["Professor de Inglês", "Escola Ponte Norte", "Educação", "Pleno", "Híbrido", "CLT", 3200, 1, 6],
  ["Recepcionista de Hotel", "Hotel Baía Dourada", "Turismo e Hotelaria", "Júnior", "Presencial", "CLT", 1900, 2, 4],
  ["Analista de Suporte", "Açaí Digital", "Tecnologia", "Júnior", "Remoto", "CLT", 3400, 3, 9],
  ["Operador de Caixa", "Supermercado Igarapé", "Atendimento", "Sem experiência", "Presencial", "CLT", 1650, 4, 11],
  ["Jovem Aprendiz Administrativo", "Grupo Mangueiral", "Administrativo", "Sem experiência", "Presencial", "Jovem Aprendiz", 900, 1, 7],
  ["Consultor Comercial", "Norte Cargas", "Comércio e Vendas", "Pleno", "Híbrido", "CLT", 3000, 2, 18],
  ["Técnico em Edificações", "Construtora Samaúma", "Construção Civil", "Pleno", "Presencial", "CLT", 3600, 3, 25],
  ["Gerente de Restaurante", "Sabor do Ver-o-Peso", "Gastronomia", "Sênior", "Presencial", "CLT", 5200, 4, 14],
];

export const seedJobs: Job[] = rows.map(([title, company, area, level, mode, contract, salary, r, ago], i) => ({
  id: `v${i + 1}`,
  code: `VB-${1001 + i}`,
  title,
  company,
  area,
  level,
  mode,
  contract,
  salary,
  description: `A ${company} procura uma pessoa para a vaga de ${title}. Você vai trabalhar com a equipe de ${area.toLowerCase()} com acompanhamento nas primeiras semanas e metas claras.`,
  requirements: [
    level === "Sem experiência" || level === "Estágio" ? "Não exige experiência anterior" : `Experiência em ${area.toLowerCase()}`,
    level === "Estágio" ? "Estar matriculado em curso técnico ou superior" : "Ensino médio completo",
    "Boa comunicação e trabalho em equipe",
  ],
  benefits: contract === "PJ" ? ["Horário flexível", "Equipamento fornecido"] : ["Vale-transporte", "Vale-alimentação"],
  status: "aberta",
  highlight: i < 6,
  recruiterEmail: rec(r),
  createdAt: Date.now() - ago * DAY,
}));
