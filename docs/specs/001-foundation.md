# SPEC-001 — Foundation

**Estado** `proposed` · **Prioridade** 1 · [Roadmap](../ROADMAP.md)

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

CI/CD, publicação, tema escuro, execução remota pelo Codex, gestão de artigos, busca, filtros e assistente de IA ficam para os próximos itens do roadmap. Nesta versão, as categorias identificam temas e não precisam filtrar a listagem.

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

A aprovação humana está pendente. Os critérios CA-01 a CA-07 ainda não foram executados para esta versão. Durante a implementação, registrar os resultados por ID e os resultados dos testes automatizados disponíveis.
