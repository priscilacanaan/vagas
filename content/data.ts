// Vagas reais selecionadas, com link para o anúncio original.

export const site = {
  brandName: "Vagas Remotas",
  tagline: "Vagas de emprego remoto em qualquer lugar do mundo",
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
export const levels = ["Estágio", "Júnior", "Pleno", "Sênior", "Sem experiência", "Não informado"] as const;
export const modes = ["Presencial", "Híbrido", "Remoto", "A confirmar"] as const;
export const contracts = ["CLT", "PJ", "Estágio", "Jovem Aprendiz", "Temporário", "Tempo integral", "Não informado"] as const;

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
  /** Onde a vaga aceita candidatos (país, província ou cidade). */
  location?: string;
  contract: string;
  /** Salário mensal em reais. 0 = a combinar. Com faixa salarial, é o valor inicial. */
  salary: number;
  /** Fim da faixa salarial (ex.: R$ 1.200 - R$ 1.800). Sem valor = salário único. */
  salaryMax?: number;
  /** Jornada, quando informada (ex.: "Meio período · 4h por dia"). */
  schedule?: string;
  /** Marcada como "Contratação urgente". */
  urgent?: boolean;
  description: string;
  /** Link do anúncio original (onde a pessoa se candidata). */
  link?: string;
  /** Página própria da vaga no site: o card abre a página com a descrição. Sem valor = só quando não há link. */
  hasPage?: boolean;
  /** Recrutamento pelo site: a página mostra o formulário de candidatura. Desligado = o botão leva ao link (LinkedIn/ATS). Sem valor = só quando não há link. */
  siteApply?: boolean;
  requirements: string[];
  benefits: string[];
  status: JobStatus;
  highlight?: boolean;
  /** E-mail do recrutador responsável (recebe as candidaturas). */
  recruiterEmail?: string;
  /** Data e hora da inclusão no site (ms). Preenchida uma vez ao cadastrar e nunca alterada. */
  createdAt: number;
  /** Data e hora em que a vaga voltou ao site depois de analisada no arquivo (ms). Os 30 dias contam a partir daqui. */
  republishedAt?: number;
  /** Etapa no kanban do recrutador (vagas cadastradas à mão), guardada no banco junto com a vaga. */
  stage?: "nova" | "analise" | "aprovada" | "publicada" | "arquivada";
  stageAt?: number;
  stageBy?: string;
};


type Row = {
  title: string;
  company: string;
  area: (typeof areas)[number];
  level: (typeof levels)[number];
  mode: (typeof modes)[number];
  location: string;
  contract: (typeof contracts)[number];
  link: string;
  note?: string;
};

const V = "Comércio e Vendas";
const A = "Atendimento";
const li = (id: string) => `https://www.linkedin.com/jobs/view/${id}/`;

// Local, modalidade e nível conferidos no LinkedIn em 18/12/2026 quando possível;
// "A confirmar" e "Não informado" marcam o que ainda não foi conferido.
const rows: Row[] = [
  // Vendas e negócios
  { title: "Manager, Account Management", company: "Jobgether", area: V, level: "Sênior", mode: "Remoto", location: "Canadá ou EUA", contract: "Tempo integral", link: li("4502374000") },
  { title: "Regional Business Development Manager", company: "Jobgether", area: V, level: "Sênior", mode: "Remoto", location: "Canadá", contract: "Tempo integral", link: li("4502331088") },
  { title: "Country Manager - Canada", company: "StarTech.com", area: V, level: "Sênior", mode: "A confirmar", location: "London, Ontário, Canadá", contract: "Tempo integral", link: li("4501606840"), note: "Viagens de 40% a 50% do tempo." },
  { title: "Business Development Manager - Canada", company: "JBT Marel", area: V, level: "Sênior", mode: "Remoto", location: "Toronto, Ontário, Canadá", contract: "Tempo integral", link: li("4493450249"), note: "Viagens de 50% a 75% do tempo." },
  { title: "Closer de Vendas High Ticket (Rei da Abundância Mentoria)", company: "Jobbol", area: V, level: "Não informado", mode: "A confirmar", location: "Brasil", contract: "Não informado", link: "https://br.indeed.com/jobs?q=CLOSER+DE+VENDAS+HIGH+TICKET+Jobbol" },
  { title: "Coordenador de Vendas e Parcerias B2B2C", company: "Confidencial", area: V, level: "Não informado", mode: "A confirmar", location: "Brasil", contract: "Não informado", link: li("4503268348") },
  { title: "Regional Sales Manager", company: "Ameya Holding Limited - AMEYA360", area: V, level: "Não informado", mode: "A confirmar", location: "A confirmar", contract: "Não informado", link: li("4503455186") },
  { title: "Latin America Sales Manager", company: "IntoCare Medical", area: V, level: "Não informado", mode: "A confirmar", location: "América Latina", contract: "Não informado", link: li("4502312709") },
  { title: "Gerente de Relacionamento (Farmer)", company: "Ticket Log", area: V, level: "Não informado", mode: "A confirmar", location: "Brasil", contract: "Não informado", link: li("4503219023") },
  // Atendimento ao cliente
  { title: "Customer Service - Tech Products (Remote)", company: "Concentrix", area: A, level: "Júnior", mode: "Remoto", location: "Canadá", contract: "Tempo integral", link: li("4503281044") },
  { title: "Support Specialist, Premium (Toronto, ON)", company: "Airbnb", area: A, level: "Sênior", mode: "A confirmar", location: "Toronto, Ontário, Canadá", contract: "Tempo integral", link: li("4494480345") },
  { title: "Bilingual Customer Service Representative", company: "TuGo", area: A, level: "Júnior", mode: "Híbrido", location: "Colúmbia Britânica, Canadá", contract: "Tempo integral", link: li("4483690707"), note: "Salário de CA$ 50 mil a 60 mil por ano. Remoto só para quem mora na Colúmbia Britânica ou em Alberta." },
  { title: "Support Specialist, Premium (Montreal, QC)", company: "Airbnb", area: A, level: "Sênior", mode: "A confirmar", location: "Montreal, Quebec, Canadá", contract: "Tempo integral", link: li("4494461971") },
  { title: "Customer Support Specialist", company: "Jobgether", area: A, level: "Júnior", mode: "Remoto", location: "Canadá", contract: "Tempo integral", link: li("4502314501") },
  { title: "Automotive Customer Support Specialist (Remote)", company: "Concentrix", area: A, level: "Júnior", mode: "Remoto", location: "Canadá", contract: "Tempo integral", link: li("4493913600") },
  { title: "Customer Service Specialist (Entry Level)", company: "The Hirsh Agency", area: A, level: "Sem experiência", mode: "Remoto", location: "A confirmar", contract: "Não informado", link: li("4502136603") },
  { title: "Customer Service Associate - Work from Home", company: "Remote Hunter", area: A, level: "Não informado", mode: "Remoto", location: "A confirmar", contract: "Não informado", link: li("4502353268") },
  { title: "Customer Service Representative", company: "CVS Health", area: A, level: "Não informado", mode: "A confirmar", location: "EUA", contract: "Não informado", link: li("4503245818") },
  { title: "Live Chat Agent", company: "Torentify", area: A, level: "Não informado", mode: "A confirmar", location: "A confirmar", contract: "Não informado", link: li("4503437762") },
  { title: "Support Specialist, Premium", company: "Airbnb", area: A, level: "Não informado", mode: "A confirmar", location: "A confirmar", contract: "Não informado", link: li("4446385029") },
  { title: "Customer Service Agent - No Experience (Remote)", company: "American Income Life Insurance Company", area: A, level: "Sem experiência", mode: "Remoto", location: "EUA", contract: "Não informado", link: li("4492270594") },
  { title: "Bilingual Call Centre Team Lead – Escalations", company: "Beyond Bilingual Inc.", area: A, level: "Não informado", mode: "A confirmar", location: "Canadá", contract: "Não informado", link: li("4503736038") },
];

// Data e hora em que estas vagas foram incluídas no site (18/12/2026, 20h35 de Brasília).
const ADDED_AT = Date.parse("2026-12-18T20:35:00-03:00");

const featured = new Set([0, 4, 5, 9, 13, 20]);

export const seedJobs: Job[] = rows.map((r, i) => ({
  id: `v${i + 1}`,
  code: `VR-${1001 + i}`,
  title: r.title,
  company: r.company,
  area: r.area,
  level: r.level,
  mode: r.mode,
  location: r.location,
  contract: r.contract,
  salary: 0,
  description: `Vaga de ${r.title} na ${r.company}. Local: ${r.location}.${r.note ? ` ${r.note}` : ""} A candidatura é feita no anúncio original.`,
  link: r.link,
  requirements: [],
  benefits: [],
  status: "aberta",
  highlight: featured.has(i),
  createdAt: ADDED_AT - i * 60_000,
}));
