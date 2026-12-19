# Banco do site (Supabase)

- Projeto Supabase: `vagas` (região sa-east-1, plano Free).
- `migrations/`: SQL aplicado no banco, em ordem. Mudança nova = arquivo novo (`0002_...sql`).
- O site acessa o banco só pelo servidor, com as variáveis da Vercel `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`
  (a integração Supabase da Vercel cria as duas). Nunca usar essas variáveis em componente `"use client"`.
- Todas as tabelas têm RLS ligado e nenhuma política: a chave pública não lê nada.
- Senhas: scrypt em `users.password_hash`. Ninguém tem senha no código; a pessoa escolhe a dela em
  `/admin/primeiro-acesso` com um código de uso único gerado na aba Equipe.
