# Sessão e mulligan

Rode `npm run build` e `npm start` na raiz. A CLI exibe a mão de Novo delírio. Digite `/mulligan` para refazer a mão e `/sair` para encerrar.

Para reproduzir a abertura e as compras, rode `npm start -- --seed 42`. O primeiro `--` encaminha os argumentos seguintes à CLI. A CLI sorteia uma semente quando nenhuma é informada.

O motor abre duas mãos de seis cartas e fornece visões separadas. Cada mulligan devolve a mão inteira, reembaralha e compra uma carta a menos. A quarta tentativa preserva o estado. `npm test` passou com 16 testes.
