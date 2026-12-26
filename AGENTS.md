# Instruções para agentes de desenvolvimento

Estas instruções valem para todo o repositório do Frota AI Lab.

## Antes de implementar

1. Leia o [roadmap](docs/ROADMAP.md) e a especificação correspondente em `docs/specs/`. Confira identificador, estado, escopo, exclusões e critérios de aceite.
2. Inicie a implementação somente após aprovação humana explícita da funcionalidade. Registre a aprovação como `approved` no roadmap e na spec antes de iniciar. A prioridade no backlog não autoriza a execução.
3. Se a spec estiver ausente, em `proposed` ou em conflito com o roadmap, limite o trabalho à documentação e esclareça a pendência com o responsável. Use o [modelo](docs/templates/feature-spec.md) para novas propostas.
4. Confira `git status` e preserve as alterações existentes. Use uma branch independente por funcionalidade, criada a partir da branch principal atualizada.
5. Ao iniciar, atualize a spec e o roadmap para `in-progress`. Para retomar trabalho nesse estado, confirme a aprovação anterior e use a mesma branch da funcionalidade.

## Durante a implementação

- Mantenha as mudanças dentro do escopo aprovado. Se surgir uma ampliação de escopo, documente a proposta e aguarde aprovação para executá-la.
- Use React, TypeScript, componentes modulares e CSS simples. Escreva a interface, o conteúdo editorial e a documentação em português.
- Reutilize os recursos do projeto e evite dependências desnecessárias. Justifique novas dependências e mantenha o lockfile sincronizado com `package.json`.
- Adicione ou atualize testes de regressão para cada mudança funcional. Cubra o comportamento observável pelo usuário e os casos de erro pertinentes à spec. Use `npm run test:watch` para acompanhar mudanças localmente.
- Não exponha credenciais, tokens, dados ou informações de clientes em código, conteúdo, documentação, logs, commits ou mensagens. Use exemplos fictícios. Não inclua segredos no código entregue ao navegador.

## Antes de concluir

1. Use a versão de Node.js do [README](README.md) e instale as dependências com `npm ci`. Execute obrigatoriamente `npm run lint`, `npm run test` e `npm run build`, nessa ordem. Uma suíte ausente ou uma etapa com erro bloqueia a conclusão. Corrija a causa e repita a sequência. Não ignore falhas nem desative testes para obter aprovação.
2. Verifique os critérios de aceite da spec. Em mudanças de interface, confira a aplicação localmente em mobile e desktop. Registre os resultados e indique falhas ou verificações pendentes.
3. Atualize a spec, o roadmap e a seção de mudanças não lançadas do [changelog](CHANGELOG.md). Atualize o [README](README.md) quando houver mudança de estrutura, instalação, execução ou validação.
4. Registre comandos, resultados, contagem de testes e pendências na spec. Para PRs, confira a CI da revisão atual e registre o link e o SHA. Se a CI falhar, corrija o problema e verifique a nova execução. Identifique explicitamente qualquer verificação remota indisponível.
5. Marque `done` nos dois registros apenas quando os critérios de aceite e as validações obrigatórias tiverem sido atendidos. A SPEC-002 exige também a validação remota dos dois workflows. Informe o que mudou e como foi verificado.

**Merge e deploy exigem aprovação humana explícita para cada ação.** A aprovação da funcionalidade autoriza sua implementação. Essa autorização não se estende a merge ou deploy, inclusive por automação.
