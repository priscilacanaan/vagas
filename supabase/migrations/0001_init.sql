-- Banco do site de vagas (Supabase / Postgres).
-- Acesso: só o servidor do site (chave secreta). RLS ligado em todas as tabelas e nenhuma política,
-- então a chave pública (anon) não lê nem grava nada.

create extension if not exists pgcrypto;

-- ------------------------------------------------------------------ contas e login
create table public.users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique check (username = lower(username) and username ~ '^[a-z0-9._-]{3,40}$'),
  email text unique check (email is null or email = lower(email)),
  name text not null,
  role text not null check (role in ('Superadmin', 'Gestor', 'Recrutador')),
  active boolean not null default true,
  -- scrypt$N$r$p$sal$hash; nulo = ainda não escolheu a senha (primeiro acesso).
  password_hash text,
  password_changed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  -- sha256 do token do cookie; o token em si nunca é guardado.
  token_hash text not null unique,
  area text not null check (area in ('admin', 'recrutador')),
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  user_agent text
);
create index sessions_user_idx on public.sessions(user_id);

create table public.login_attempts (
  id bigint generated always as identity primary key,
  username text not null,
  ip text,
  ok boolean not null,
  at timestamptz not null default now()
);
create index login_attempts_user_at_idx on public.login_attempts(username, at desc);

create table public.setup_codes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  code_hash text not null unique,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);
create index setup_codes_user_idx on public.setup_codes(user_id);

create table public.role_permissions (
  role text primary key check (role in ('Gestor', 'Recrutador')),
  permissions text[] not null
);

-- ------------------------------------------------------------------ vagas
create table public.jobs (
  id text primary key,
  code text not null,
  title text not null,
  company text not null,
  area text not null,
  level text not null,
  mode text not null,
  location text,
  contract text not null,
  salary integer not null default 0,
  salary_max integer,
  schedule text,
  urgent boolean,
  description text not null default '',
  link text,
  has_page boolean,
  site_apply boolean,
  requirements text[] not null default '{}',
  benefits text[] not null default '{}',
  status text not null check (status in ('aberta', 'pausada', 'preenchida')),
  highlight boolean,
  recruiter_email text,
  created_at timestamptz not null,
  republished_at timestamptz,
  -- etapa do kanban do recrutador (só vagas cadastradas à mão)
  stage text check (stage in ('nova', 'analise', 'aprovada', 'publicada', 'arquivada')),
  stage_at timestamptz,
  stage_by text,
  updated_at timestamptz not null default now()
);
create index jobs_status_idx on public.jobs(status);

-- ------------------------------------------------------------------ candidaturas
create table public.applications (
  id text primary key,
  ticket text not null,
  job_id text references public.jobs(id) on delete set null,
  job_code text not null,
  job_title text not null,
  name text not null,
  phone text not null,
  email text,
  resume_url text,
  message text,
  source text not null check (source in ('site', 'indicacao', 'manual')),
  status text not null check (status in ('nova', 'triagem', 'entrevista', 'proposta', 'contratado')),
  recruiter_email text,
  notes text,
  history jsonb not null default '[]',
  created_at timestamptz not null default now(),
  archived_at timestamptz
);
create index applications_job_idx on public.applications(job_id);

-- ------------------------------------------------------------------ publicidade
create table public.house_ads (
  id text primary key,
  advertiser text not null,
  text text not null default '',
  link text not null check (link ~* '^https?://'),
  image text,
  position text not null check (position in ('home', 'lista', 'vaga', 'cartao', 'blog', 'rodape')),
  active boolean not null default true,
  start_date date,
  end_date date,
  created_at timestamptz not null default now()
);

create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- ------------------------------------------------------------------ cliques e avisos
create table public.click_events (
  id bigint generated always as identity primary key,
  target_type text not null check (target_type in ('job', 'ad')),
  target_id text not null,
  kind text not null check (kind in ('card', 'saida', 'anuncio')),
  at timestamptz not null default now()
);
create index click_events_target_idx on public.click_events(target_type, target_id);

-- Totais por vaga/anúncio para o painel.
create view public.click_totals with (security_invoker = true) as
  select target_type, target_id,
    count(*) filter (where kind = 'card') as card,
    count(*) filter (where kind = 'saida') as saida,
    count(*) filter (where kind = 'anuncio') as anuncio,
    max(at) as ultimo
  from public.click_events
  group by target_type, target_id;

create table public.notices (
  id uuid primary key default gen_random_uuid(),
  to_email text not null,
  text text not null,
  read boolean not null default false,
  at timestamptz not null default now()
);
create index notices_to_idx on public.notices(to_email, at desc);

-- ------------------------------------------------------------------ segurança
alter table public.users enable row level security;
alter table public.sessions enable row level security;
alter table public.login_attempts enable row level security;
alter table public.setup_codes enable row level security;
alter table public.role_permissions enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;
alter table public.house_ads enable row level security;
alter table public.site_settings enable row level security;
alter table public.click_events enable row level security;
alter table public.notices enable row level security;

revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;

-- ------------------------------------------------------------------ conta inicial
-- Priscila (Superadmin) sem senha: ela escolhe no primeiro acesso, com um código de uso único.
insert into public.users (username, name, role) values ('priscila', 'Priscila', 'Superadmin');
