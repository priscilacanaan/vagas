-- Origem das visitas do site público (de onde vem o tráfego).
-- Uma linha por visita, sem IP, cookie ou identificador da pessoa.
create table public.visits (
  id bigint generated always as identity primary key,
  source text not null,
  channel text not null check (channel in ('busca', 'social', 'ia', 'pago', 'campanha', 'site', 'direto')),
  campaign text,
  path text not null,
  at timestamptz not null default now()
);
create index visits_at_idx on public.visits(at);

alter table public.visits enable row level security;
revoke all on public.visits from anon, authenticated;

-- Totais por origem desde uma data, para os relatórios do painel.
create function public.visits_by_source(since timestamptz)
returns table (source text, channel text, visits bigint)
language sql stable security invoker set search_path = '' as $$
  select v.source, v.channel, count(*)
  from public.visits v
  where v.at >= since
  group by v.source, v.channel
  order by count(*) desc, v.source
$$;
revoke all on function public.visits_by_source(timestamptz) from public, anon, authenticated;
grant execute on function public.visits_by_source(timestamptz) to service_role;
