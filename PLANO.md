# Vagas Belém — plano do projeto

Site de vagas de emprego com painel de recrutamento. Mesma metodologia do projeto imobiliário: primeiro uma demonstração completa no navegador, depois o backend.

## Rodar

    npm install
    npm run dev

Contas de demonstração em `content/admin.ts`. Empresas, vagas e candidatos são fictícios.

## Princípios

- Dados e regras separados das telas (`content/`, `lib/`).
- Um só conjunto de cores e tipografia (`app/globals.css`).
- Acessibilidade e celular desde o início.
- LGPD: consentimento na candidatura e coleta mínima.

## Fase 1 — demonstração (feita)

- Site: busca e filtros, vaga, candidatura com número de atendimento, vagas salvas, privacidade, termos e cookies.
- Painel: vagas, funil de candidatos, histórico, observações, aviso ao recrutador, cadastro manual, arquivados.
- Gestão: metas padrão e particulares, ranking, relatórios, permissões e equipe.
- Publicidade: espaços na home, lista, vaga e rodapé; banners próprios com período e cliques; AdSense configurável, só com consentimento. Para o AdSense valer: domínio próprio aprovado e arquivo `public/ads.txt`.

Limites: os dados ficam no navegador, não há servidor, login de verdade nem testes automatizados. Currículo é um link, sem envio de arquivo.

## Fase 2 — base de produção

Banco de dados, login com senha protegida, permissões conferidas no servidor, envio de currículo em arquivo com acesso restrito, prazo de guarda e exclusão de dados (LGPD), backup e monitoramento.

## Fase 3 — entrada e atendimento

Área do candidato, conta da empresa para publicar vagas, alerta de vaga nova, bot de triagem e WhatsApp oficial.

## Fase 4 — receita

Planos para empresas, vaga em destaque paga e integrações com outros portais (dependem de parceria).

## Cuidados

- Não pedir nem filtrar candidatos por idade, sexo, raça, religião, estado civil ou saúde.
- Nunca cobrar do candidato.
- Textos legais precisam de revisão jurídica.
