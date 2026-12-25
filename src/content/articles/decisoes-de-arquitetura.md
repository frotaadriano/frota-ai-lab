Seis meses depois de uma entrega, alguém pergunta por que as notificações passam por uma fila. O diagrama mostra a fila, o repositório contém o consumidor e ninguém lembra qual problema justificou manter os dois.

Um registro de decisão de arquitetura, ou ADR, guarda o raciocínio que o diagrama deixa de fora. Uma página curta já pode evitar a repetição de uma discussão inteira.

## Comece pela restrição

Considere uma loja fictícia. O pedido precisa ser confirmado mesmo quando o serviço de e-mail está indisponível. O comprovante pode chegar alguns minutos depois, mas a equipe precisa saber se uma tentativa falhou.

Esse parágrafo explica por que a disponibilidade do serviço de e-mail afeta o desenho da solução. Agora a escolha da fila pode ser avaliada contra uma necessidade concreta.

## Um registro possível

**ADR 004 — Envio assíncrono de comprovantes**

- **Estado** — Aceito para a primeira versão da loja.
- **Contexto** — Falhas do serviço de e-mail atrasam a confirmação da compra.
- **Alternativas** — Enviar durante a requisição ou processar o envio em segundo plano.
- **Decisão** — Gravar a intenção de envio junto com o pedido e encaminhá-la a uma fila para processamento posterior.
- **Consequências** — A equipe passa a monitorar atrasos e falhas. O consumidor precisa tratar mensagens repetidas sem enviar o mesmo comprovante duas vezes.

Uma boa revisão perguntaria o que acontece entre a gravação do pedido e a publicação na fila. O registro já torna visível essa parte do trabalho.

## Defina quando rever

O prazo tolerado para o e-mail é uma premissa importante. Se o produto passar a exigir confirmação imediata de entrega, vale reabrir a discussão. Registre a nova decisão em outro arquivo e ligue os dois documentos.

Guardar esses registros perto do código permite que a equipe revise uma alteração técnica e a justificativa que a acompanha na mesma conversa.
