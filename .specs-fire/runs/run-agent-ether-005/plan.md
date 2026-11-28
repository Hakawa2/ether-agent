---
run: run-agent-ether-005
work_item: sessao-e-mulligan
intent: partida-completa-no-terminal
mode: confirm
checkpoint: plan
---

# Plano de sessão e mulligan

## Abordagem

- Usar Novo delírio e NecroLock como decks fixos e iniciar uma sessão com seis cartas para cada jogador. A CLI assume a perspectiva do jogador de Novo delírio.
- Manter as duas mãos e a ordem dos baralhos no motor. A interface de sessão retorna a mão do jogador e as ações disponíveis.
- Implementar o mulligan conforme o §4 do manual e o cenário 04.02 da matriz. A ação devolve a mão inteira, reembaralha e compra cinco, quatro ou três cartas. A quarta tentativa devolve erro sem alterar o estado.
- Oferecer `/mulligan` na CLI e permitir informar uma semente em `npm start -- --seed 42` para reproduzir a abertura e as compras. Encerrar a CLI com `/sair` ou fim da entrada.

## Arquivos previstos

| Caminho | Mudança |
| --- | --- |
| `backend/src/engine/` | Estado inicial, embaralhamento e interface de sessão |
| `backend/src/cli.ts` | Abertura da sessão, exibição da mão e leitura dos comandos |
| `backend/tests/` | Cenários do motor e verificação da CLI compilada |

## Verificação

Executar `npm test`. Verificar seis cartas para cada jogador, visibilidade das mãos, sequência 6 → 5 → 4 → 3, devolução e reembaralhamento, rejeição sem mudança de estado, repetição com a mesma semente e o fluxo completo pelo terminal.
