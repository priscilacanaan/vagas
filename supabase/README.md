# Banco do site (Supabase)

- Projeto Supabase: `vagas` (região sa-east-1, plano Free).
- `migrations/`: SQL aplicado no banco, em ordem. Mudança nova = arquivo novo (`0002_...sql`).
- O site acessa o banco só pelo servidor, com as variáveis da Vercel `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`
  (a integração Supabase da Vercel cria as duas). Nunca usar essas variáveis em componente `"use client"`.
- Todas as tabelas têm RLS ligado e nenhuma política: a chave pública não lê nada.
- Senhas: scrypt em `users.password_hash`. Ninguém tem senha no código; a pessoa escolhe a dela em
  `/admin/primeiro-acesso` com um código de uso único gerado na aba Equipe.

## Google Analytics nos relatórios

A seção "De onde vem o tráfego" (`/admin/relatorios`) mostra as visitas da tabela `visits` e, ao lado, as sessões do
Google Analytics 4. Para ligar o Google:

1. No Google Cloud, ativar a "Google Analytics Data API" e criar uma conta de serviço com uma chave JSON.
2. No Google Analytics, em Administrador › Gerenciamento de acesso à propriedade, dar o papel Leitor ao e-mail dessa conta.
3. Na Vercel, criar `GA_PROPERTY_ID` (número da propriedade), `GA_CLIENT_EMAIL` e `GA_PRIVATE_KEY` (os dois últimos
   vêm do JSON) e publicar de novo. A chave é secreta: nunca vai para o código.
