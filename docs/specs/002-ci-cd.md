# SPEC-002 — CI/CD e publicação

**Estado** `proposed` · **Versão alvo** `v0.2.0` · **Prioridade** 2 · [Roadmap](../ROADMAP.md)

## Objetivo

Dar a quem revisa um Pull Request evidências de que o blog continua funcionando e um build para inspeção. Reservar ao proprietário a decisão de publicar uma revisão específica da `main` no GitHub Pages.

## Pré-requisito

A [SPEC-001](001-foundation.md) está em `done`. Na revisão da v0.1.0 em `e00933d`, a instalação limpa, o lint e o build passaram. A navegação e a leitura dos três artigos foram verificadas no Chrome em desenvolvimento e na prévia. O roteiro de navegador é externo ao projeto. A v0.2.0 deve introduzir o primeiro teste automatizado versionado.

## Escopo e comportamento esperado

| Evento no GitHub Actions | Validação e artefato | Publicação |
| --- | --- | --- |
| `pull_request` aberto, reaberto ou atualizado com novos commits, em qualquer branch de destino | Executar a CI e disponibilizar o build se passar. | Nunca. |
| `push` para `main`, inclusive após merge | Executar a mesma CI e disponibilizar o build se passar. | Nunca. |
| `workflow_dispatch` de publicação pelo proprietário em `main` | Validar novamente o SHA selecionado e preparar o artefato do Pages na mesma execução. | Somente após autorização e sucesso das validações. |

### Validação e testes

1. Usar uma versão de Node.js compatível com Vite e Vitest, documentada no README. Executar em ordem `npm ci`, `npm run lint`, `npm test` e `npm run build`. Uma falha interrompe a sequência e impede a geração do artefato para distribuição.
2. Adicionar Vitest como dependência de desenvolvimento. O script `npm test` deve usar [`vitest run`](https://vitest.dev/guide/cli#vitest-run), terminar sem interação e falhar se nenhum teste for encontrado.
3. Incluir pelo menos um teste funcional com a aplicação React e um artigo Markdown local real. Partindo da listagem, abrir o artigo, conferir seu título e um subtítulo renderizado como cabeçalho, voltar e verificar que a listagem reaparece. Usar um ambiente DOM de teste, sem chamadas de rede ou simulação do leitor.
4. Após a CI bem-sucedida, disponibilizar para download um artefato identificável pelo SHA, contendo apenas o conteúdo de `dist/`, com `index.html` na raiz e os recursos referenciados. A ausência do diretório ou do arquivo de entrada deve falhar a execução.

### Publicação manual

- Manter um workflow separado, acionado exclusivamente por [`workflow_dispatch`](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow). Selecionar GitHub Actions como origem do Pages e restringir o ambiente `github-pages` à branch `main`.
- O proprietário deve iniciar uma nova execução para cada publicação e confirmar o SHA completo de `main` que deseja publicar. Conferir a referência `refs/heads/main`, a identidade do proprietário nos [dados do evento](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts) e a igualdade entre o SHA confirmado e o SHA da execução. Recusar outras identidades, tags, referências divergentes e reexecuções. A permissão de escrita por si só não autoriza publicar.
- Se o repositório pertencer a uma organização, definir previamente a conta humana responsável. Na ausência de uma identidade verificável, bloquear a publicação. Quando disponível, configurar o proprietário como único [revisor obrigatório do ambiente](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments), permitindo que ele aprove sua própria solicitação.
- Repetir as validações no SHA confirmado. Empacotar o resultado com `actions/upload-pages-artifact` e publicar com `actions/deploy-pages` em um job separado, dependente do sucesso do build. Usar somente o artefato dessa execução. Registrar o SHA e a URL publicada no resumo.
- Adequar a [base do Vite](https://vite.dev/guide/static-deploy.html#github-pages) ao caminho do projeto no Pages, por exemplo `/frota-ai-lab/`. Conferir também referências absolutas, como `/favicon.svg` no cabeçalho. Preservar a execução local e os links de artigos com fragmentos de URL.

### Permissões mínimas

| Job | Permissões do `GITHUB_TOKEN` | Restrição |
| --- | --- | --- |
| CI e preparação do build manual | `contents: read` | Sem acesso a segredos de publicação. Usar `pull_request`, sem executar código do PR com privilégios de escrita. |
| Deploy no ambiente `github-pages` | `pages: write` e `id-token: write` | Somente para entregar o artefato validado, sem checkout ou execução de scripts do projeto. |

Desabilitar permissões por padrão e conceder apenas as indicadas por job. Seguir os [requisitos oficiais do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). Não usar tokens pessoais nem expor credenciais em logs, código ou artefatos.

### Documentação da entrega

Atualizar o [README](../../README.md) na implementação. Incluir pré-requisitos, instalação, execução, lint, testes, build, prévia e download do artefato. Documentar a configuração de Pages e do ambiente, a verificação da conta autorizada, a seleção de `main`, a confirmação do SHA, o disparo manual e a conferência da URL. Explicar como reconhecer falhas e iniciar uma nova publicação autorizada.

## Fora do escopo

Merge ou deploy automático, publicação de prévias de PRs, domínio personalizado, serviços de backend e execução remota pelo Codex. A aprovação desta spec autoriza somente a implementação. Merge e deploy continuam sujeitos a autorizações específicas conforme o [AGENTS.md](../../AGENTS.md).

## Critérios de aceite

| ID | Como verificar | Resultado esperado |
| --- | --- | --- |
| CA-01 | Em uma cópia limpa, seguir os comandos do README e executar o teste funcional. | Instalação, lint, teste e build terminam com código zero. O Vitest relata ao menos um teste aprovado e encerra sem aguardar entrada. |
| CA-02 | Abrir um PR, enviar outro commit ao PR e reabri-lo após fechar. | Cada evento inicia a CI para a revisão correspondente. Nenhum deles inicia publicação. |
| CA-03 | Observar um push autorizado para `main`. | A CI executa lint, testes e build para o novo SHA. O site publicado permanece inalterado. |
| CA-04 | Baixar e extrair os artefatos de CI do PR e da `main`. | Cada artefato identifica a revisão, contém `index.html` e os recursos de `dist/`, sem arquivos de configuração privados ou dependências de desenvolvimento. |
| CA-05 | Em validação isolada, provocar falha de lint, falha de asserção, ausência de testes e erro de build, um por vez. | Cada execução falha na etapa correspondente, sem disponibilizar build novo nem permitir deploy. |
| CA-06 | Revisar os gatilhos, permissões efetivas dos jobs, dependências e regras do ambiente. | Somente o job de deploy tem escrita no Pages e acesso ao token OIDC. O job depende das validações e está restrito ao ambiente e à branch previstos. |
| CA-07 | Simular pedidos de outra conta, outra branch, uma tag, SHA divergente e reexecução. | Todos são bloqueados antes da publicação. A versão anterior permanece disponível. |
| CA-08 | Com autorização explícita do proprietário para o deploy, executar o fluxo manual em `main` e conferir o histórico do Pages. | O SHA publicado corresponde ao confirmado e validado. A execução informa a URL e registra a autorização. |
| CA-09 | Abrir a URL publicada, acessar um artigo, recarregar e voltar à lista. | CSS, scripts, imagens, ícone e fonte carregam sem erros 404. O Markdown e a navegação funcionam no caminho do Pages. |
| CA-10 | Reproduzir o procedimento pelo README e conferir os registros da entrega. | O guia cobre os passos locais e a publicação manual. Versão, changelog, roadmap e spec refletem a entrega efetiva. |

## Aprovação e validação

**Aprovação humana pendente.** Nenhum critério da v0.2.0 foi executado. Registrar resultados por ID, links das execuções, SHA e evidências da publicação quando autorizada. Enquanto a publicação não for autorizada e verificada, manter CA-08 e CA-09 pendentes.
