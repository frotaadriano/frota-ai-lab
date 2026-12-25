Imagine que a documentação de uma API descreva duas versões. Na primeira, uma exportação termina em até dez minutos. Na segunda, o limite caiu para dois. Alguém pergunta ao assistente quanto tempo deve esperar na versão atual. Ele responde “dez minutos” e ainda cita o manual.

O assistente encontrou uma fonte legítima. O problema é que encontrou a versão errada.

## Antes de mudar o prompt

Na geração aumentada por recuperação (RAG), a aplicação busca trechos de documentos e os envia ao modelo junto com a pergunta. Para investigar uma resposta como essa, o primeiro passo é olhar o que chegou ao modelo.

Eu começaria com três perguntas.

- O trecho que menciona os dois minutos apareceu entre os resultados?
- O texto enviado ao modelo ainda contém o título que identifica a versão?
- A instrução explica o que fazer quando as fontes discordam?

Se a busca só trouxe o manual antigo, reformular a pergunta no prompt final dificilmente vai resolver o problema. A evidência necessária ficou de fora.

## Um experimento com dois manuais

Separe duas cópias do manual de exemplo e marque cada uma com sua versão. Faça uma busca pela expressão “prazo de exportação” e guarde os três primeiros trechos. Repita a busca restringindo os resultados à versão atual.

Compare os trechos lado a lado. Se o prazo correto só aparece na segunda busca, você já tem um motivo para guardar a versão como metadado. Se ele aparece nas duas, verifique se o recorte preserva a relação entre prazo e versão.

Um detalhe faz diferença. Às vezes o título “Versão 2” fica em um bloco e o parágrafo “O prazo máximo é de dois minutos” fica em outro. Incluir o caminho dos títulos em cada trecho devolve ao parágrafo o contexto que ele perdeu.

## Como saber se melhorou

Monte um conjunto pequeno de perguntas com a resposta esperada e o trecho que a sustenta. Inclua uma pergunta sobre a versão antiga e outra sobre uma versão fictícia. Assim você consegue observar se o filtro passou a esconder informações válidas ou se o assistente inventa prazos.

Registre separadamente **quando a busca trouxe a evidência certa** e **quando a resposta usou essa evidência**. Essa distinção indica onde fazer a próxima mudança.
