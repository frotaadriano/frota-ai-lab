# SPEC-001 — Foundation

**Estado** `done` · **Prioridade** 1 · [Roadmap](../ROADMAP.md)

## Objetivo

Na primeira versão do Frota AI Lab, o visitante deve conseguir identificar o autor e os temas do blog, encontrar um artigo e lê-lo no celular ou no computador.

## Experiência do leitor

1. Ao abrir a página inicial, o visitante encontra o nome do blog e uma apresentação profissional de Adriano Frota em português, com foco em GenAI, arquitetura de soluções, engenharia de software e automação com IA.
2. A página apresenta as categorias **GenAI**, **Arquitetura** e **Automação**. O visitante pode acessar a seção de artigos pela navegação principal.
3. A listagem exibe pelo menos um artigo de exemplo. Cada entrada tem título, resumo, categoria e um link para o texto completo.
4. Ao abrir o artigo, o visitante lê o conteúdo renderizado em português e encontra um caminho de volta à listagem. A navegação também permite voltar à apresentação.

## Requisitos técnicos

- Manter React, TypeScript e Vite. Separar as responsabilidades de navegação, apresentação, categorias, listagem e leitura em componentes modulares.
- Usar CSS simples e responsivo. Preservar a legibilidade dos textos e o acesso à navegação em telas estreitas e largas.
- Manter pelo menos um arquivo local `.md` como fonte do corpo do artigo. Incluir um subtítulo, um parágrafo e uma lista para verificar a renderização. A listagem deve associar cada entrada ao arquivo correspondente.
- Renderizar o Markdown como HTML semântico tanto no desenvolvimento quanto no build de produção. Evitar duplicar o texto do artigo em JSX.
- Usar links funcionais, com foco visível e operação por teclado. A solução pode usar âncoras para navegar entre seções.

## Fora do escopo

CI/CD, publicação, alternância de tema, execução remota pelo Codex, gestão de artigos, busca, filtros e assistente de IA ficam para os próximos itens do roadmap. Nesta versão, as categorias identificam temas e não precisam filtrar a listagem.

## Critérios de aceite

Execute os comandos na raiz do projeto após `npm ci`. Para os testes de interface, use um navegador com as dimensões indicadas em pixels CSS.

| ID | Como verificar | Resultado esperado |
| --- | --- | --- |
| CA-01 | Executar `npm run dev` e abrir a URL exibida pelo Vite. | A página inicial carrega localmente sem erros de execução no console e exibe a apresentação de Adriano Frota em português. |
| CA-02 | Conferir as categorias e a seção de artigos. | GenAI, Arquitetura e Automação estão visíveis. Há pelo menos uma entrada com título, resumo, categoria e link de leitura. |
| CA-03 | Em 375 × 812 e 1440 × 900, percorrer a página, abrir um artigo e retornar. | Nos dois tamanhos, textos e controles ficam legíveis e acessíveis, sem sobreposição, cortes ou rolagem horizontal da página. |
| CA-04 | Abrir o artigo de exemplo e comparar o conteúdo com o arquivo `.md`. Inspecionar o HTML gerado. | O subtítulo, o parágrafo e a lista correspondem ao arquivo e aparecem como elementos HTML apropriados, sem os marcadores de formatação do Markdown. |
| CA-05 | Usar os links com o ponteiro e repetir com Tab e Enter, da apresentação até a lista, o artigo e de volta à lista e ao início. | Cada ação alcança o destino indicado, o foco do teclado é visível e não há links quebrados. |
| CA-06 | Executar `npm run lint`. | O Oxlint termina com código de saída zero. |
| CA-07 | Executar `npm run build` e, em seguida, `npm run preview`. Abrir o artigo na URL da prévia. | O build termina com código de saída zero, gera `dist/` e a prévia exibe o artigo formatado. |

## Aprovação e validação

O responsável aprovou explicitamente a implementação da SPEC-001 para a v0.1.0 em 25/12/2026, com identidade visual fixa em azul-marinho e detalhes em azul.

### Resultados da v0.1.0

Validação local no Chrome 159 em 25/12/2026, com instalação limpa por `npm ci`. O percurso foi executado em desenvolvimento e na prévia do build, com Playwright externo ao projeto.

| Critério | Resultado observado |
| --- | --- |
| CA-01 | A página abriu com `npm run dev`, apresentou Adriano Frota em português e não gerou erros no console. |
| CA-02 | As três categorias e as três entradas da listagem foram verificadas. Cada categoria abre o artigo mais recente do tema. |
| CA-03 | A página inicial e o leitor passaram em 375 × 812 e 1440 × 900, sem cortes ou sobreposição na inspeção visual. A verificação de largura também passou em 320 × 650, 768 × 1024, 1024 × 768 e 1280 × 720. |
| CA-04 | Os textos dos elementos `h2`, `p` e `ul li` foram comparados com os três arquivos Markdown locais e coincidiram com o conteúdo esperado. |
| CA-05 | O percurso início, listagem, leitura, listagem e início funcionou com ponteiro e com Tab e Enter, com foco visível. Menu móvel, apresentação do autor, recarga e histórico do navegador também passaram. |
| CA-06 | `npm run lint` terminou com código zero, sem erros ou avisos. |
| CA-07 | `npm run build` terminou com código zero e gerou `dist/`. A prévia com `npm run preview` exibiu os três artigos formatados. |

O repositório ainda não possui script de testes automatizados. As verificações de navegador usaram dimensões emuladas, sem testes em dispositivos físicos. A conclusão da SPEC-001 não inclui publicação.
