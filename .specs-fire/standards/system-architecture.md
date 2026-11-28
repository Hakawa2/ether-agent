# Arquitetura inicial

O terminal envia escolhas ao motor TypeScript. O motor controla o estado, oferece ações legais, valida cada escolha e produz a observação permitida ao jogador. Os decks fixos serão definidos a partir do catálogo.

A mesa visual e o adversário com Ollama entram em etapas posteriores, usando a mesma fronteira entre motor e controlador.
