“Minha fatura veio duplicada e agora não consigo entrar na conta.” Para um classificador que aceita uma única categoria, esse chamado é um problema. Ele reúne uma questão de cobrança e uma falha de acesso. Qual equipe deve receber a mensagem?

Esse é um bom caso para desenhar a revisão humana antes de automatizar o encaminhamento.

## Delimite a tarefa

Imagine uma fila com três destinos possíveis — acesso, cobrança e suporte técnico. O modelo recebe uma mensagem de exemplo sem dados pessoais e sugere uma categoria. Também indica qual trecho do texto sustenta a sugestão.

A aplicação verifica se a categoria existe e se o trecho realmente aparece na mensagem. Essas verificações eliminam alguns erros de formato. Ainda cabe avaliar se a interpretação faz sentido.

## Dê um destino às exceções

No primeiro experimento, eu reservaria uma fila de revisão para três situações.

- O chamado mistura assuntos que pertencem a equipes diferentes.
- A mensagem é curta demais para identificar a solicitação.
- A sugestão não contém uma categoria válida ou uma evidência verificável.

O chamado da fatura duplicada entraria na primeira situação. Quem revisa precisa ver a mensagem original, a sugestão e uma forma simples de corrigir o destino.

## Teste sem mover chamados

Antes de ligar a automação à fila real, rode o fluxo com exemplos fictícios. Compare as sugestões com as decisões de uma pessoa e conte quantos encaminhamentos seriam corrigidos em cada categoria.

Observe também quantos casos chegam à revisão. Uma redução na fila manual pode parecer uma vitória até você descobrir que uma equipe está gastando parte do dia devolvendo chamados classificados incorretamente.

Use os desacordos para melhorar as regras e os exemplos. Quando mudar o fluxo, repita o teste com as mesmas mensagens para descobrir quais situações melhoraram e quais voltaram a falhar.
