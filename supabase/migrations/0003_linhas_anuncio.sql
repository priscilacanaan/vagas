-- Linhas de anúncio independentes: linha1 a linha9, além das posições que já existiam.
alter table public.house_ads drop constraint house_ads_position_check;
alter table public.house_ads add constraint house_ads_position_check check (
  position in ('home', 'lista', 'vaga', 'cartao', 'blog', 'rodape')
  or position ~ '^linha[1-9]$'
);
