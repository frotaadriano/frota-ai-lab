# Frota AI Lab

Frota AI Lab é o nome provisório do blog profissional de Adriano Frota sobre GenAI, arquitetura de soluções, engenharia de software e automação com IA. O projeto também serve como laboratório de desenvolvimento orientado por especificações (Spec-Driven Development) com agentes autônomos.

A **v0.1.0** implementa a [SPEC-001 — Foundation](docs/specs/001-foundation.md). A página inicial apresenta o autor e os artigos mais recentes. Cada categoria abre o artigo mais recente daquele tema. A leitura funciona por links com fragmentos de URL, como `#artigo/contexto-no-rag`, inclusive após recarregar a página.

## Stack

- React, TypeScript e CSS responsivo para a interface.
- `react-markdown` para renderizar os arquivos locais com `skipHtml`, sem habilitar HTML bruto.
- `@fontsource-variable/inter` para servir a fonte Inter localmente, sem requisições a terceiros.
- Vite para desenvolvimento local e geração do build.
- Oxlint para análise estática e npm para gerenciamento de dependências.

A aplicação funciona no navegador sem backend, credenciais ou serviços externos de IA.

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

Ainda não há script de testes automatizados em [package.json](package.json). Para conferir a v0.1.0, abra a página em 375 × 812 e 1440 × 900, acesse os artigos com o ponteiro e com Tab e Enter, confira a formatação e volte à página inicial. O roteiro completo está na [SPEC-001](docs/specs/001-foundation.md).

## Estrutura

| Caminho | Finalidade |
| --- | --- |
| `index.html` | Documento HTML de entrada. |
| `src/main.tsx` e `src/App.tsx` | Inicialização do React e componente principal. |
| `src/components/` | Cabeçalho, apresentação, categorias, listagem, ícones e leitor. |
| [src/content/blog.ts](src/content/blog.ts) | Apresentação do autor, categorias e catálogo de artigos. |
| [src/content/articles/](src/content/articles/) | Textos em Markdown, em português. |
| `src/index.css` e `src/App.css` | Estilos globais e da aplicação. |
| `src/assets/` e `public/` | Recursos processados pelo Vite e arquivos públicos estáticos. |
| [AGENTS.md](AGENTS.md) | Regras de trabalho dos agentes. |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Prioridades, estados e links para as especificações. |
| [docs/specs/](docs/specs/) | Escopo e critérios de aceite de cada entrega. |
| [docs/templates/feature-spec.md](docs/templates/feature-spec.md) | Modelo para propor uma funcionalidade. |
| [CHANGELOG.md](CHANGELOG.md) | Histórico de mudanças por versão. |

## Conteúdo local

Para incluir um artigo, crie um arquivo `.md` em `src/content/articles/` e importe-o em `src/content/blog.ts` com o sufixo `?raw`. Inclua uma entrada em `articles` com slug único, título, resumo, categoria, data no formato `AAAA-MM-DD`, capa e texto importado. Mantenha a ordem do mais recente para o mais antigo. O leitor já exibe o título principal, então use `##` para os subtítulos do texto.

## Desenvolvimento orientado por especificações

Consulte o roadmap e a especificação antes de implementar. Para propor uma funcionalidade, use o modelo, registre o mesmo identificador nos dois documentos e aguarde aprovação humana. Siga as instruções de [AGENTS.md](AGENTS.md) durante a implementação e a validação.
