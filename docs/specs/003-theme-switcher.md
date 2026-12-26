# SPEC-003 — Seletor de tema claro e escuro

**Estado** `done` · **Prioridade** 3 · [Roadmap](../ROADMAP.md)

## Objetivo

Permitir que leitores ajustem o contraste visual do site ao ambiente de leitura e mantenham o tema escolhido ao voltar no mesmo navegador.

## Escopo e comportamento esperado

1. Ao abrir o site, usar a escolha válida salva no navegador. Sem escolha, seguir a preferência do sistema operacional. Se a consulta ao sistema estiver indisponível, usar o tema claro.
2. Exibir um botão no cabeçalho da página inicial e da leitura de artigos. O ícone indica a ação disponível. No tema claro, mostrar a lua com o nome acessível “Ativar tema escuro”. No escuro, mostrar o sol com o nome “Ativar tema claro”.
3. Ao acionar o botão, aplicar o novo tema à página inteira, atualizar ícone e nome e salvar a escolha. Preservar a rota, a posição de leitura e o foco no botão durante a troca por teclado.
4. Se o navegador bloquear o armazenamento, permitir a troca em memória durante a navegação. Na próxima carga, repetir a consulta inicial.

## Fora do escopo

- Execução remota pelo Codex, também citada no roadmap. O roadmap reserva esse trabalho para uma proposta separada.
- Terceira opção “Sistema”, acompanhamento de mudanças do sistema com a página aberta e sincronização entre abas ou dispositivos.

## Requisitos técnicos

- Usar React, TypeScript, o cabeçalho e os recursos de ícones existentes. Centralizar as cores em propriedades personalizadas de CSS e aplicar o tema na raiz do documento. Sem novas dependências previstas.
- Ler e gravar apenas `light` ou `dark` na chave `frota-ai-lab.theme` do `localStorage`. Ignorar valores inválidos e tratar exceções de leitura e escrita. Consultar `matchMedia('(prefers-color-scheme: dark)')` quando necessário. Gravar somente após ação explícita.
- Usar botão HTML nativo, ícones decorativos ocultos da árvore de acessibilidade e foco visível. Manter o controle disponível em telas pequenas.
- Usar a suíte existente para simular preferências do sistema e falhas de armazenamento. Isolar os cenários entre testes.

## Critérios de aceite

| ID | Como verificar | Resultado esperado |
| --- | --- | --- |
| CA-01 | Abrir sem a chave salva com o sistema em claro e depois em escuro. Repetir com valor inválido e, por fim, sem preferência válida nem `matchMedia`. | O site segue o sistema nos dois primeiros cenários e ignora o valor inválido. Sem sinal do sistema, abre em claro. A carga inicial não grava a chave. |
| CA-02 | Na página inicial e em um artigo, alternar de claro para escuro e voltar por clique ou toque. | Cabeçalho, conteúdo e rodapé mudam juntos, sem recarga, mudança de URL ou salto de rolagem. Lua e sol correspondem à ação descrita no escopo. |
| CA-03 | Escolher o tema oposto ao do sistema, inspecionar a chave, abrir um artigo, recarregar e voltar ao início. Repetir para a outra preferência. | A chave contém o valor escolhido e o tema se mantém em todas as etapas. |
| CA-04 | Simular separadamente exceções ao ler e ao gravar a chave. Alternar e navegar para um artigo. | Falha de leitura aciona a preferência do sistema. Em ambos os casos a página continua utilizável e mantém a troca durante a navegação sem recarga. |
| CA-05 | Chegar ao botão com Tab, pressionar Enter e depois Espaço. Inspecionar a árvore de acessibilidade antes e após cada ação. | Cada tecla alterna uma vez. O foco permanece visível no botão. Há um único nome acessível correspondente à próxima ação, sem anúncio duplicado do ícone. |
| CA-06 | Conferir início e artigo nos dois temas em 375 × 812 e 1440 × 900 pixels CSS. | Botão com área de toque mínima de 44 × 44 pixels CSS, sem sobreposição, cortes ou rolagem horizontal da página. |
| CA-07 | Medir contraste nos dois temas, incluindo links, texto secundário, conteúdo Markdown, ícone e indicador de foco. | Contraste mínimo de 4,5:1 para texto comum, 3:1 para texto grande segundo WCAG AA e 3:1 para ícone e foco contra cores adjacentes. |
| CA-08 | Executar `npm ci`, `npm run lint`, `npm run test` e `npm run build`, nessa ordem, com a versão de Node.js do README. | Todos terminam com sucesso. Testes automatizados cobrem CA-01 a CA-05 quanto a tema, navegação, persistência, falhas, teclado, foco e nome acessível. Verificar rolagem, aparência e contraste também no navegador. |

## Aprovação e validação

- **Aprovação humana** — Escopo e CA-01 a CA-08 aprovados pelo responsável nesta conversa. Merge e publicação dependem de autorizações próprias.
- **Validação técnica** — Node.js 24.22.3. `npm ci`, `npm run lint`, `npm run test` (14 aprovados, 8 novos) e `npm run build` passaram. A dependência de desenvolvimento `@testing-library/user-event` simula Tab, Enter e Espaço no jsdom.
- **Documentação** — Roadmap alinhado e changelog atualizado em “Não lançado”.

| ID | Evidência local |
| --- | --- |
| CA-01 | Vitest confirmou as duas preferências, valor inválido e ausência de matchMedia sem gravação inicial. |
| CA-02 | Chromium 156, prévia do build. Troca por toque no início e no artigo sem salto de rolagem. Ícones conferidos nos dois temas. |
| CA-03 | Vitest confirmou persistência em ambos os sentidos ao remontar a aplicação. Chromium confirmou recarga e navegação. |
| CA-04 | Exceções simuladas em getItem e setItem mantiveram o seletor funcional e a escolha ao abrir o artigo. |
| CA-05 | Testing Library verificou nome acessível, Tab, Enter, Espaço e permanência do foco. Chromium confirmou foco visível. |
| CA-06 | Chromium em 375 × 812, 761 × 860 e 1440 × 900. Botão de 44 × 44 em ambas as páginas e temas, sem rolagem horizontal. |
| CA-07 | Após remover a transição de fundo dos cartões, a medição das cores CSS no Chromium indicou contraste mínimo de 5,58:1 nos textos comuns avaliados, 15,35:1 no ícone e 6,19:1 no foco do seletor. |
| CA-08 | Lint, 14 testes e build aprovados localmente. |

A [CI da implementação](https://github.com/frotaadriano/frota-ai-lab/actions/runs/51924451753) passou no commit `528f52ae26c2432e2fd35d638674585333e42aff`. O [PR #3](https://github.com/frotaadriano/frota-ai-lab/pull/3) reúne as verificações das revisões seguintes, incluindo o registro de conclusão. Merge e publicação aguardam autorização.
