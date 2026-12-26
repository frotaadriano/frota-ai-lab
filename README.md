# Frota AI Lab

Frota AI Lab é o nome provisório do blog profissional de Adriano Frota sobre GenAI, arquitetura de soluções, engenharia de software e automação com IA. O projeto também serve como laboratório de desenvolvimento orientado por especificações (Spec-Driven Development) com agentes autônomos.

A **v0.1.0** implementa a [SPEC-001 — Foundation](docs/specs/001-foundation.md). A página inicial apresenta o autor e os artigos mais recentes. Cada categoria abre o artigo mais recente daquele tema. A leitura funciona por links com fragmentos de URL, como `#artigo/contexto-no-rag`, inclusive após recarregar a página.

A **v0.2.0** está em validação. A [SPEC-002 — CI/CD & Quality Gates](docs/specs/002-ci-cd.md) introduz testes funcionais, integração contínua e um fluxo manual de publicação no GitHub Pages.

## Stack

- React, TypeScript e CSS responsivo para a interface.
- `react-markdown` para renderizar os arquivos locais com `skipHtml`, sem habilitar HTML bruto.
- `@fontsource-variable/inter` para servir a fonte Inter localmente, sem requisições a terceiros.
- Vite para desenvolvimento local e geração do build.
- Oxlint para análise estática e npm para gerenciamento de dependências.
- Vitest para executar os testes, jsdom para emular o DOM e Testing Library para consultar e acionar a interface React.

A aplicação funciona no navegador sem backend, credenciais ou serviços externos de IA.

## Instalação

Use Node.js 24.x e npm para reproduzir a CI. O jsdom 29 também permite executar a suíte no ambiente local com Node.js 22.14.0. Na raiz do repositório, instale as dependências fixadas em `package-lock.json`.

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
| `npm run test` | O Vitest executa a suíte uma vez. Falhas e ausência de testes retornam erro. |
| `npm run test:watch` | Em um terminal interativo, o Vitest repete os testes afetados a cada alteração. Use `q` para sair. |
| `npm run build` | O TypeScript verifica o projeto e o Vite gera `dist/`. |
| `npm run preview` | Após o build, o Vite serve `dist/` na URL indicada no terminal. |

Após `npm ci`, execute lint, testes em modo único e build nessa ordem. Os [testes funcionais](src/App.test.tsx) cobrem a apresentação, as categorias, a leitura do Markdown, o retorno à listagem e os links diretos. Para mudanças de interface, confira também o [roteiro da Foundation](docs/specs/001-foundation.md) em 375 × 812 e 1440 × 900, com ponteiro e teclado.

## CI e artefatos

O [workflow de CI](.github/workflows/ci.yml) roda ao abrir, atualizar com commits ou reabrir um PR de qualquer destino e em pushes para `main`. A [ação compartilhada](.github/actions/validate/action.yml) instala as dependências, executa lint, testes e build, e verifica se `dist/index.html` existe e tem conteúdo. Uma falha interrompe o fluxo. Abra o job **Validar aplicação** no GitHub Actions para identificar a etapa, reproduza o erro localmente e envie a correção na mesma branch.

Em **Actions → CI**, abra a execução bem-sucedida e baixe `dist-<sha>` em **Artifacts**. Em PRs, o SHA corresponde à revisão de integração testada pelo GitHub. Extraia o ZIP em uma pasta vazia. O `index.html` deve estar na raiz, junto de `assets/` e `favicon.svg`. O artefato serve para revisão e não aciona publicação.

### Prévia no caminho do Pages

Por padrão, o Vite usa `/`. A CI e o deploy usam `/<nome-do-repositório>/`. Para reproduzir esse build no PowerShell, execute na raiz do projeto.

```powershell
$env:PAGES_BASE = '/frota-ai-lab/'
npm run build
npm run preview
```

Em Bash, use `export PAGES_BASE=/frota-ai-lab/` antes dos mesmos comandos. Para inspecionar o ZIP extraído, substitua os dois comandos npm por `npm run preview -- --outDir "caminho/da/pasta-extraida"`. Abra a URL com o subcaminho indicado pelo Vite. Confira os recursos, abra um artigo, recarregue e volte à lista. Encerre com `Ctrl+C` e remova a variável com `Remove-Item Env:PAGES_BASE` no PowerShell ou `unset PAGES_BASE` no Bash. Gere outro build antes de servir novamente em `/`.

## Publicação manual no GitHub Pages

1. Confirme que o [plano atual permite Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) para a visibilidade do repositório. Se o recurso estiver indisponível, registre a pendência. Não altere o plano ou a visibilidade. Confirme que todo o conteúdo de `dist/` pode ser publicado.
2. Após o merge autorizado do [workflow de publicação](.github/workflows/deploy.yml) na branch padrão, selecione **Settings → Pages → Source → GitHub Actions**. Em **Settings → Environments → github-pages**, permita somente a branch `main`, sem tags. Quando disponível, exija revisão apenas do proprietário e permita a aprovação da própria solicitação.
3. Para uma conta pessoal, somente o proprietário do repositório pode disparar o fluxo. Para uma organização, configure antes a variável de repositório `PAGES_PUBLISHER` em **Settings → Secrets and variables → Actions → Variables** com o login exato da pessoa responsável, sem `@`. Uma conta ausente ou divergente bloqueia o fluxo.
4. Verifique a CI da `main` e obtenha autorização explícita para publicar a revisão escolhida. Copie o SHA completo do commit atual de `main`. Em **Actions → Publicar no GitHub Pages → Run workflow**, escolha `main`, informe o SHA e confirme. Aprove o ambiente se solicitado.
5. O fluxo confere a referência, a conta, a tentativa e o SHA antes de obter o código. O job de build repete as validações com acesso de leitura. Apenas o job de publicação recebe `pages: write` e `id-token: write`, usando o artefato da própria execução. Confira o SHA e a URL no resumo, abra o site e teste ícone, imagens, fonte, navegação e recarga de um artigo.
6. Se houver falha, confira os logs e corrija a causa. Em caso de atualização da `main`, confira o novo SHA. Obtenha nova autorização e use **Run workflow** para cada publicação. Reexecutar um job anterior não autoriza publicar.

## Estrutura

| Caminho | Finalidade |
| --- | --- |
| `index.html` | Documento HTML de entrada. |
| `src/main.tsx` e `src/App.tsx` | Inicialização do React e componente principal. |
| `src/App.test.tsx` e `vite.config.ts` | Testes funcionais e configuração do Vitest e do Vite. |
| `.github/actions/validate/` e `.github/workflows/` | Verificações compartilhadas, CI e publicação manual. |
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
