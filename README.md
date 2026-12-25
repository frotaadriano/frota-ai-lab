# Frota AI Lab

Frota AI Lab é o nome provisório do blog profissional de Adriano Frota sobre GenAI, arquitetura de soluções, engenharia de software e automação com IA. O projeto também serve como laboratório de desenvolvimento orientado por especificações (Spec-Driven Development) com agentes autônomos.

A aplicação atual exibe o exemplo inicial do Vite. A [SPEC-001 — Foundation](docs/specs/001-foundation.md) descreve a primeira versão do blog e aguarda aprovação humana (`proposed`).

## Stack

- React e TypeScript para a interface e os componentes.
- Vite para desenvolvimento local e geração do build.
- Oxlint para análise estática e npm para gerenciamento de dependências.

A primeira versão prevê CSS simples e artigos em Markdown, com conteúdo em português.

## Instalação

Use Node.js compatível com a versão do Vite registrada no lockfile (`^20.19.0 || >=22.12.0`) e npm. Na raiz do repositório, instale as dependências fixadas em `package-lock.json`.

```sh
npm ci
```

## Execução local

```sh
npm run dev
```

Abra a URL indicada pelo Vite no terminal, geralmente `http://localhost:5173/`. Encerre o servidor com `Ctrl+C`.

## Validação

| Comando | Resultado esperado |
| --- | --- |
| `npm run lint` | O Oxlint termina sem erros. |
| `npm run build` | O TypeScript verifica o projeto e o Vite gera `dist/`. |
| `npm run preview` | Após o build, o Vite serve `dist/` na URL indicada no terminal. |

Ainda não há script de testes automatizados em [package.json](package.json). Para validar uma entrega, execute também os testes que estiverem disponíveis e siga os critérios de aceite da respectiva especificação.

## Estrutura

| Caminho | Finalidade |
| --- | --- |
| `index.html` | Documento HTML de entrada. |
| `src/main.tsx` e `src/App.tsx` | Inicialização do React e componente principal. |
| `src/index.css` e `src/App.css` | Estilos globais e da aplicação. |
| `src/assets/` e `public/` | Recursos processados pelo Vite e arquivos públicos estáticos. |
| [AGENTS.md](AGENTS.md) | Regras de trabalho dos agentes. |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Prioridades, estados e links para as especificações. |
| [docs/specs/](docs/specs/) | Escopo e critérios de aceite de cada entrega. |
| [docs/templates/feature-spec.md](docs/templates/feature-spec.md) | Modelo para propor uma funcionalidade. |
| [CHANGELOG.md](CHANGELOG.md) | Histórico de mudanças por versão. |

## Desenvolvimento orientado por especificações

Consulte o roadmap e a especificação antes de implementar. Para propor uma funcionalidade, use o modelo, registre o mesmo identificador nos dois documentos e aguarde aprovação humana. Siga as instruções de [AGENTS.md](AGENTS.md) durante a implementação e a validação.
