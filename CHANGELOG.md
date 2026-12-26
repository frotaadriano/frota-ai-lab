# Histórico de mudanças

## Não lançado

### Adicionado

- [SPEC-003](docs/specs/003-theme-switcher.md) — Seletor de tema claro e escuro no cabeçalho, com preferência inicial do sistema, persistência local e suporte a teclado.
- Testes funcionais da aplicação React com Vitest, jsdom e Testing Library, disponíveis em `npm run test` e `npm run test:watch`.
- CI para PRs e pushes em `main`, com instalação limpa, lint, testes, build e artefato identificado pelo SHA.
- Workflow manual do GitHub Pages com validação da conta, branch e SHA e permissões separadas para publicação.

### Alterado

- Base do Vite e caminho do ícone do cabeçalho para permitir prévia e publicação no subcaminho do projeto.
- Instruções para agentes e README com as validações obrigatórias e o roteiro de publicação.

Mudanças da [SPEC-002 — CI/CD & Quality Gates](docs/specs/002-ci-cd.md) para a v0.2.0, em validação.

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
