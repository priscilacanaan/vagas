// Gera o SQL que coloca as vagas do código (content/data.ts e content/empresa.ts) no banco.
// Uso: npx tsx scripts/seed-jobs.ts > /tmp/seed.sql  (não sobrescreve vagas que já estão no banco)
import { seedJobs } from "../content/data";
import { companyJobs } from "../content/empresa";

const q = (v: unknown) => (v === undefined || v === null ? "null" : `'${String(v).replace(/'/g, "''")}'`);
const arr = (v: string[]) => `array[${v.map(q).join(",")}]::text[]`;
const ts = (v?: number) => (v ? `to_timestamp(${v / 1000})` : "null");
const b = (v?: boolean) => (v === undefined ? "null" : String(v));

const rows = [...companyJobs, ...seedJobs].map((j) =>
  `(${[q(j.id), q(j.code), q(j.title), q(j.company), q(j.area), q(j.level), q(j.mode), q(j.location), q(j.contract), j.salary || 0, j.salaryMax ?? "null", q(j.schedule), b(j.urgent), q(j.description ?? ""), q(j.link), b(j.hasPage), b(j.siteApply), arr(j.requirements ?? []), arr(j.benefits ?? []), q(j.status), b(j.highlight), q(j.recruiterEmail), ts(j.createdAt), ts(j.republishedAt)].join(", ")})`,
);

console.log(`insert into public.jobs (id, code, title, company, area, level, mode, location, contract, salary, salary_max, schedule, urgent, description, link, has_page, site_apply, requirements, benefits, status, highlight, recruiter_email, created_at, republished_at) values
${rows.join(",\n")}
on conflict (id) do nothing;`);
