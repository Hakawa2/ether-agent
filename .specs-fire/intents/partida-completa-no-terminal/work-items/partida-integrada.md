---
id: partida-integrada
title: "Verificar a partida inteira pelo terminal"
intent: partida-completa-no-terminal
complexity: medium
mode: confirm
status: pending
depends_on: [combate-e-vitoria, evolucoes, efeitos-e-prioridades]
created: "2026-11-27T21:30:39Z"
---

# Verificar a partida inteira pelo terminal

## Descrição

Exercitar a integração do terminal com o motor em uma partida reproduzível.

## Critérios de aceitação

- [ ] Um roteiro joga dos preparativos até a vitória com os dois decks fixos.
- [ ] O terminal mostra ações legais e a observação do jogador. Um teste integrado verifica a ausência de vazamento de mãos adversárias e da ordem oculta do baralho.

## Notas técnicas

Ver [especificação inicial](../../../../ETHER_GAME_SPEC.md).

## Dependências

- [combate-e-vitoria](combate-e-vitoria.md)
- [evolucoes](evolucoes.md)
- [efeitos-e-prioridades](efeitos-e-prioridades.md)
