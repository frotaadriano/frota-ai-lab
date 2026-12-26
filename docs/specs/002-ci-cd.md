# SPEC-002 — CI/CD & Quality Gates

**Estado** `in-progress` · **Versão alvo** `v0.2.0` · **Prioridade** 2 · [Roadmap](../ROADMAP.md)

## Objetivo

Validar automaticamente as contribuições de pessoas e agentes de IA. Quem revisa um Pull Request deve conseguir identificar a etapa que falhou ou baixar o build aprovado para inspeção. Cabe ao proprietário decidir quando publicar uma revisão específica da `main` no GitHub Pages.

## Pré-requisito

A [SPEC-001](001-foundation.md) está em `done`. O Product Owner validou a v0.1.0. Na revisão `e00933d`, a instalação limpa, o lint e o build passaram. A navegação e a leitura dos três artigos foram verificadas no Chrome em desenvolvimento e na prévia. A v0.2.0 deve transformar os fluxos principais desse roteiro em testes versionados.

## Escopo e comportamento esperado

| Evento no GitHub Actions | Validação e artefato | Publicação |
| --- | --- | --- |
| `pull_request` aberto, reaberto ou atualizado com novos commits, em qualquer branch de destino | Executar a CI e disponibilizar o build se passar. | Nunca. |
| `push` para `main`, inclusive após merge | Executar a mesma CI e disponibilizar o build se passar. | Nunca. |
| `workflow_dispatch` de publicação pelo proprietário em `main` | Validar novamente o SHA selecionado e preparar o artefato do Pages na mesma execução. | Somente após autorização e sucesso das validações. |

## Requisitos técnicos e plano de implementação

### 1. Testes funcionais da aplicação React

Configurar o Vitest com o Vite para processar React, TypeScript e os artigos `.md?raw`. Usar `jsdom` para fornecer o DOM e React Testing Library para interagir com a aplicação por papéis e nomes acessíveis. Instalar as dependências de teste apenas em desenvolvimento e sincronizar `package.json` e `package-lock.json`.

| Script | Comando do [Vitest](https://vitest.dev/guide/cli) | Comportamento |
| --- | --- | --- |
| `npm run test` | `vitest run` | Executar uma vez, encerrar sem interação e retornar erro em caso de falha ou ausência de testes. |
| `npm run test:watch` | `vitest watch` | Em terminal local interativo, executar a suíte e repetir os testes afetados ao salvar alterações. |

Renderizar `App` com o catálogo e o leitor reais, sem chamadas de rede. Limpar o DOM e restaurar a URL entre casos. Limitar simulações às APIs ausentes no ambiente de teste, como `scrollIntoView`.

| Cenário | Resultado observável |
| --- | --- |
| Abrir a página inicial | A apresentação identifica o autor e a seção de artigos recentes contém links para os artigos do catálogo. |
| Selecionar uma categoria | O link abre o artigo mais recente do tema e o título corresponde ao artigo escolhido. |
| Abrir um artigo pela lista e voltar | A URL aponta para `#artigo/<slug>`. O leitor exibe título, subtítulo, parágrafo e lista do Markdown como elementos semânticos. “Voltar aos artigos” retorna a `#artigos` e exibe a listagem. |
| Iniciar a aplicação com um link direto válido | A leitura abre sem passar pela lista e o título da aba identifica o artigo. |

### 2. Build local e para o GitHub Pages

Manter a base local padrão em `/`. Nos builds de CI e de publicação, definir a [base do Vite](https://vite.dev/guide/static-deploy.html#github-pages) a partir do nome do repositório, por exemplo `/frota-ai-lab/` para este site de projeto. Usar a mesma configuração na prévia local do artefato. Conferir o ícone em `index.html` e usar [`import.meta.env.BASE_URL`](https://vite.dev/guide/build.html#public-base-path) para a imagem do cabeçalho em `src/components/Header.tsx`. Preservar a navegação por fragmentos e a aparência da v0.1.0.

### 3. Integração contínua em `.github/workflows/ci.yml`

1. Usar os eventos `pull_request` e `push` da tabela, com filtro de branch apenas para `push`. Em um runner Linux, obter a revisão do evento com `actions/checkout` e configurar Node.js `24.x` com `actions/setup-node`. Usar a mesma versão no fluxo manual e documentá-la no README.
2. Executar, em etapas distintas e nesta ordem, `npm ci`, `npm run lint`, `npm run test` e `npm run build`. Preservar a verificação TypeScript do build. Qualquer erro deve falhar o job e impedir as etapas seguintes, sem ignorar códigos de saída.
3. Verificar a existência de `dist/index.html` e enviar apenas o conteúdo de `dist/` com `actions/upload-artifact`. Identificar o artefato pelo SHA validado, manter `index.html` na raiz e incluir os recursos referenciados. Falhar se o conteúdo estiver ausente ou se o envio falhar.

### 4. Publicação manual em `.github/workflows/deploy.yml`

- Manter um workflow separado, acionado exclusivamente por [`workflow_dispatch`](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow). Selecionar GitHub Actions como origem do Pages e restringir o ambiente `github-pages` à branch `main`.
- O proprietário deve iniciar uma nova execução para cada publicação e confirmar o SHA completo de `main` que deseja publicar. Conferir a referência `refs/heads/main`, a identidade do proprietário nos [dados do evento](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts) e a igualdade entre o SHA confirmado e o SHA da execução. Recusar outras identidades, tags, referências divergentes e reexecuções. A permissão de escrita por si só não autoriza publicar.
- Se o repositório pertencer a uma organização, definir previamente a conta humana responsável. Na ausência de uma identidade verificável, bloquear a publicação. Quando disponível, configurar o proprietário como único [revisor obrigatório do ambiente](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments), permitindo que ele aprove sua própria solicitação.
- Repetir a instalação, o lint, os testes, o build e a verificação de `dist/index.html` no SHA confirmado. Empacotar o resultado com `actions/upload-pages-artifact` e publicar com `actions/deploy-pages` em um job separado, dependente do sucesso do build por `needs`. Usar somente o artefato dessa execução. Registrar o SHA e a URL publicada no resumo.

### Permissões mínimas

| Job | Permissões do `GITHUB_TOKEN` | Restrição |
| --- | --- | --- |
| CI e preparação do build manual | `contents: read` | Sem acesso a segredos de publicação. Usar `pull_request`, sem executar código do PR com privilégios de escrita. |
| Deploy no ambiente `github-pages` | `pages: write` e `id-token: write` | Somente para entregar o artefato validado, sem checkout ou execução de scripts do projeto. |

Desabilitar permissões por padrão e conceder apenas as indicadas por job. Seguir os [requisitos oficiais do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). Não usar tokens pessoais nem expor credenciais em logs, código ou artefatos.

### 5. Regras para agentes e documentação

- Atualizar [AGENTS.md](../../AGENTS.md) para exigir testes de regressão pertinentes a cada mudança funcional, `npm run lint`, `npm run test` e `npm run build` antes de concluir uma feature. Exigir o registro dos resultados, a correção e repetição das verificações que falharem e a identificação de pendências. Preservar a conferência em mobile e desktop para mudanças de interface e as aprovações separadas para merge e deploy.
- Atualizar o [README](../../README.md) com pré-requisitos, instalação, execução, lint, os dois modos de teste, build, prévia no subcaminho e download do artefato. Documentar a configuração de Pages e do ambiente, a conta autorizada, a seleção de `main`, a confirmação do SHA, o disparo manual e a conferência da URL. Explicar como reconhecer falhas e iniciar uma nova publicação autorizada.
- Sincronizar esta spec e o [roadmap](../ROADMAP.md) em cada transição. Registrar as mudanças na seção “Não lançado” do [changelog](../../CHANGELOG.md) até o lançamento efetivo.

## Fora do escopo

Alterações de funcionalidades, conteúdo ou identidade visual da v0.1.0, serviços pagos, backend, merge ou deploy automático, publicação de prévias de PRs, domínio personalizado e execução remota pelo Codex. A aprovação desta spec autoriza somente a implementação. Merge e deploy continuam sujeitos a autorizações específicas conforme o [AGENTS.md](../../AGENTS.md).

## Critérios de aceite

| ID | Como verificar | Resultado esperado |
| --- | --- | --- |
| CA-01 | Em uma cópia limpa com Node.js 24.x, executar `npm ci`, `npm run lint`, `npm run test` e `npm run build`. | Todos terminam com código zero. O Vitest cobre os quatro cenários funcionais e encerra sem interação. O build gera `dist/index.html`. |
| CA-02 | Abrir um PR, enviar outro commit ao PR e reabri-lo após fechar. | Cada evento inicia a CI para a revisão correspondente. Nenhum deles inicia publicação. |
| CA-03 | Observar um push autorizado para `main`. | A CI executa lint, testes e build para o novo SHA. O site publicado permanece inalterado. |
| CA-04 | Baixar e extrair os artefatos de CI do PR e da `main`. | Cada artefato identifica a revisão, contém `index.html` e os recursos de `dist/`, sem arquivos de configuração privados ou dependências de desenvolvimento. |
| CA-05 | Em validação isolada, provocar falha de lint, falha de asserção, ausência de testes e erro de build, um por vez. | Cada execução falha na etapa correspondente, sem disponibilizar build novo nem permitir deploy. |
| CA-06 | Revisar os gatilhos, permissões efetivas dos jobs, dependências e regras do ambiente. | Somente o job de deploy tem escrita no Pages e acesso ao token OIDC. O job depende das validações e está restrito ao ambiente e à branch previstos. |
| CA-07 | Simular pedidos de outra conta, outra branch, uma tag, SHA divergente e reexecução. | Todos são bloqueados antes da publicação. A versão anterior permanece disponível. |
| CA-08 | Com autorização explícita do proprietário para o deploy, executar o fluxo manual em `main` e conferir o histórico do Pages. | O SHA publicado corresponde ao confirmado e validado. A execução informa a URL e registra a autorização. |
| CA-09 | Abrir a URL publicada, acessar um artigo, recarregar e voltar à lista. | CSS, scripts, imagens, ícone e fonte carregam sem erros 404. O Markdown e a navegação funcionam no caminho do Pages. |
| CA-10 | Reproduzir o procedimento pelo README e revisar AGENTS.md, changelog, roadmap e spec. | Os comandos e as regras de validação obrigatória estão explícitos. O guia cobre a publicação manual. Os registros distinguem resultados e pendências. |
| CA-11 | Em terminal interativo, executar `npm run test:watch`, salvar uma alteração temporária em uma asserção e restaurá-la. | O Vitest detecta a falha e a correção sem reiniciar o processo. A suíte volta a passar e o modo interativo pode ser encerrado. |
| CA-12 | Conferir o desenvolvimento em `/` e a prévia do build em `/frota-ai-lab/` nas dimensões 375 × 812 e 1440 × 900. | A página, a leitura, a recarga e o retorno funcionam em ambos os caminhos, sem recursos ausentes nem regressões visuais em relação à v0.1.0. |

## Aprovação e validação

**Aprovação humana** — Em 25/12/2026, o responsável aprovou explicitamente a implementação integral da SPEC-002 (`approved`). Merge e publicação exigem autorizações próprias.

### Evidências de 25 e 26/12/2026

Implementação na branch `feature/002-ci-cd`, [PR #1](https://github.com/frotaadriano/frota-ai-lab/pull/1). A [ação local de validação](../../.github/actions/validate/action.yml) executa a mesma sequência na CI e na preparação do Pages.

| Critério | Estado | Resultado observado |
| --- | --- | --- |
| CA-01 | Aprovado | Em cópia limpa no Windows com Node.js 24.24.0 e npm 10.9.2, `npm ci`, `npm run lint`, `npm run test` e `npm run build` retornaram 0. Vitest 5.1.2 passou 6 de 6 testes. O build gerou `dist/index.html` em ambas as bases. |
| CA-02 | Aprovado | A [abertura](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51869513499) e a [reabertura](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51869890166) em `9830f6a` e a [atualização](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51870116260) em `c7a03ea` passaram no GitHub Actions. Nenhum evento iniciou deploy. |
| CA-03 | Aprovado | O push do merge `c31a3e0` disparou a [CI da main](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51922877798). Instalação limpa, lint, 6 de 6 testes, build e upload passaram. Nenhum deploy foi iniciado. |
| CA-04 | Aprovado | Os ZIPs do PR e da `main` passaram na verificação de integridade. Os nove arquivos extraídos têm nomes e hashes idênticos. A prévia do artefato do PR funcionou nos dois tamanhos de tela. |
| CA-05 | Aprovado | Quatro falhas isoladas foram reproduzidas localmente e no [PR temporário #2](https://github.com/frotaadriano/frota-ai-lab/pull/2), fechado sem merge. Em todos os casos o GitHub ignorou a etapa de upload e registrou zero artefatos. |
| CA-06 | Parcial | `actionlint` 1.7.12 retornou 0. A CI registrou `contents: read`. O YAML restringe a escrita e o OIDC ao deploy com `needs: build`. O Pages está desativado e o ambiente `github-pages` ainda não está configurado. Faltam validar suas regras e as permissões efetivas do deploy. |
| CA-07 | Simulado localmente | O controle em Bash e a condição do job de deploy aceitaram os dois casos autorizados e bloquearam nove casos inválidos. Os casos incluem conta e solicitante divergentes, outra branch, tag, SHA incorreto ou abreviado, reexecução, organização sem conta e proprietário desconhecido. A validação remota do workflow continua pendente. |
| CA-08 | Pendente | Sem autorização de publicação. Falta executar manualmente em `main`, registrar SHA, URL e link da execução e conferir o histórico do Pages. |
| CA-09 | Pendente | Aguardar a publicação autorizada para conferir os recursos e a navegação na URL real. |
| CA-10 | Aprovado | Conferidos README, regras obrigatórias em AGENTS.md, changelog e roadmap. Reproduzidos comandos locais e prévia do artefato. |
| CA-11 | Aprovado | No terminal interativo da cópia isolada, `npm run test:watch` detectou a alteração temporária de uma asserção e sua restauração. A suíte passou de 6 sucessos para 1 falha e voltou a 6 sucessos sem reiniciar. |
| CA-12 | Aprovado | Chrome 159, com dimensões emuladas de 375 × 812 e 1440 × 900. Início, leitura, recarga e retorno funcionaram no desenvolvimento em `/` e na prévia em `/frota-ai-lab/`. Sem erros de carregamento, rolagem horizontal ou regressões visuais observadas. |

### Falhas controladas do CA-05

| Revisão | Execução | Código de saída |
| --- | --- | --- |
| `56663e0` | [Lint com Hook condicional](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51869721632) | 1 |
| `6740b01` | [Asserção incorreta](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51869740563) | 1 |
| `a86b430` | [Suíte ausente](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51869765002) | 1 |
| `fe64a4e` | [Erro de tipo no build](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51869788575) | 2 |

O jsdom 31 exigia uma versão superior à 22.14.0 instalada localmente. Com o jsdom 29.1.1, lint, testes e build também passaram nessa instalação. A CI continua usando Node.js 24.x.

### Merge e validação da main em 26/12/2026

O responsável autorizou o merge do [PR #1](https://github.com/frotaadriano/frota-ai-lab/pull/1) condicionado à aprovação dos checks e à manutenção do commit validado. Antes da integração, a [CI do PR](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51870275877) estava aprovada, a origem permanecia em `3ea449c` e a base em `4fc1825`. O GitHub recebeu o SHA completo esperado na solicitação de merge.

O [commit de merge](https://github.com/frotaadriano/frota-ai-lab/commit/c31a3e0af671e0e7ea2f1b3a73f7378e8cd3acd1) tem os mesmos arquivos da revisão aprovada. A `main` local foi sincronizada com `origin/main`. No GitHub Actions, a execução automática por `push` usou Node.js 24.24.0 e terminou com sucesso.

Na repetição local após o merge, em cópia limpa com Node.js 24.24.0 e npm 10.9.2, `npm ci`, `npm run lint`, `npm run test` e `npm run build` retornaram 0. Os seis testes passaram.

- [Artefato da main](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51922877798/artifacts/17902570929) — `dist-c31a3e0af671e0e7ea2f1b3a73f7378e8cd3acd1`, 1.041.736 bytes.
- SHA-256 do ZIP da `main` conferido com o digest do GitHub — `921bb334f3c12c257abff2c762d7dac43d58fe9f5d0a5e55f80a123983599b32`.
- A comparação com o [artefato final do PR](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51870275877/artifacts/17881283691) verificou o CRC dos dois ZIPs e o SHA-256 de cada arquivo. O pacote contém apenas `index.html` na raiz, ícone, CSS, JavaScript, fonte e quatro imagens. As referências do HTML usam `/frota-ai-lab/` e apontam para arquivos presentes.

### Pendências para conclusão

Em 26/12/2026, o repositório continuava privado, sob conta pessoal, com Pages desativado e sem ambiente `github-pages`. A API não informou o nome do plano. Ao consultar a proteção de branches e os conjuntos de regras, o GitHub informou que esses recursos privados exigiam upgrade para Pro. A [documentação do Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/what-is-github-pages) também exige Pro para publicar a partir de um repositório pessoal privado. A publicação permanece bloqueada nas condições atuais.

O [workflow de publicação](https://github.com/frotaadriano/frota-ai-lab/actions/workflows/deploy.yml) está ativo na `main` e registrava zero execuções após o merge. Não houve mudança de plano, visibilidade ou configuração do Pages. Para concluir CA-06 a CA-09, ainda será necessário dispor do recurso, validar o ambiente e os bloqueios remotos, obter autorização específica para o deploy e conferir o site publicado.

**Conclusão** — Manter `in-progress` após a implementação local até validar os dois workflows no GitHub Actions e atender a todos os critérios. Sem autorização para publicar, CA-08 e CA-09 permanecem pendentes. Registrar falhas e verificações bloqueadas sem atribuir `done` à spec ou ao roadmap.
