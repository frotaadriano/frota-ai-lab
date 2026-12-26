# Histórico de mudanças

## Não lançado

### Adicionado

- Testes funcionais da aplicação React com Vitest, jsdom e Testing Library, disponíveis em `npm run test` e `npm run test:watch`.
- CI para PRs e pushes em `main`, com instalação limpa, lint, testes, build e artefato identificado pelo SHA.
- Workflow manual do GitHub Pages com validação da conta, branch e SHA e permissões separadas para publicação.

### Alterado

- Base do Vite e caminho do ícone do cabeçalho para permitir prévia e publicação no subcaminho do projeto.
- Instruções para agentes e README com as validações obrigatórias e o roteiro de publicação.

### Validação da v0.2.0

- Em 26/12/2026, o [PR #1](https://github.com/frotaadriano/frota-ai-lab/pull/1) foi integrado à `main` em `c31a3e0`. A [CI automática](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51922877798) passou com 6 de 6 testes. Os nove arquivos do artefato coincidiram com os do PR.
- A [SPEC-002](docs/specs/002-ci-cd.md) permanece em validação. O GitHub Pages exige Pro para este repositório pessoal privado. O deploy segue pendente, sem alteração de plano ou visibilidade.

## v0.1.0 — 2026-12-25

### Adicionado

- Página inicial responsiva em português, com apresentação de Adriano Frota, navegação por teclado, menu móvel e seção de artigos recentes.
- Três artigos de exemplo sobre GenAI, Arquitetura e Automação, com ilustrações locais e leitura em Markdown sem HTML bruto.
- Identidade visual em azul-marinho, tipografia Inter local e ícone do Frota AI Lab.
- Documentação de instalação, execução e validação do Frota AI Lab no [README](README.md).
- [Instruções para agentes](AGENTS.md), [roadmap inicial](docs/ROADMAP.md) e [modelo de especificação](docs/templates/feature-spec.md).
- [SPEC-001 — Foundation](docs/specs/001-foundation.md), com escopo e critérios de aceite da primeira versão do blog.

### Removido

- Conteúdo, ícones e imagens do exemplo inicial do Vite.
