# Roadmap do Frota AI Lab

O backlog está em ordem de prioridade. Cada item mantém o mesmo identificador no roadmap e na sua especificação.

| Prioridade | ID | Funcionalidade | Resultado esperado | Estado |
| --- | --- | --- | --- | --- |
| 1 | [SPEC-001](specs/001-foundation.md) | Foundation | Apresentar Adriano Frota e permitir a leitura de um artigo em Markdown em mobile e desktop. | `done` |
| 2 | [SPEC-002](specs/002-ci-cd.md) | CI/CD & Quality Gates | Validar PRs e pushes para `main`, gerar o artefato e permitir publicação manual no GitHub Pages pelo proprietário. | `in-progress` |
| 3 | [SPEC-003](specs/003-theme-switcher.md) | Seletor de tema | Alternar entre claro e escuro e lembrar a escolha do leitor. | `in-progress` |
| 4 | SPEC-004 | Gestão de artigos | Facilitar a criação e a manutenção de conteúdo editorial. | `proposed` |
| 5 | SPEC-005 | Busca e filtros | Permitir que leitores encontrem artigos por termos e categorias. | `proposed` |
| 6 | SPEC-006 | Assistente de IA para conteúdos | Apoiar a produção de conteúdo com IA. | `proposed` |

A execução remota pelo Codex fica para uma proposta separada, sem prioridade definida.

## Ciclo de vida

| Estado | Significado |
| --- | --- |
| `proposed` | Ideia ou especificação em revisão, aguardando aprovação humana. |
| `approved` | Escopo e critérios de aceite aprovados por uma pessoa responsável. A implementação pode começar. |
| `in-progress` | Implementação aprovada em andamento, incluindo as validações. |
| `done` | Critérios de aceite atendidos, validações concluídas e documentação atualizada. |

Mantenha o estado da especificação sincronizado com esta tabela. Para detalhar os próximos itens, use o [modelo de especificação](templates/feature-spec.md). A conclusão de um item não autoriza merge ou deploy. Consulte as [instruções para agentes](../AGENTS.md).
