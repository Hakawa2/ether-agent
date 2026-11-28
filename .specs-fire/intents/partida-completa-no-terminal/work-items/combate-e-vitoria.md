---
id: combate-e-vitoria
title: "Resolver combate e vitória"
intent: partida-completa-no-terminal
complexity: medium
mode: confirm
status: pending
depends_on: [ciclo-de-turnos]
created: "2026-11-27T21:30:39Z"
---

# Resolver combate e vitória

## Descrição

Resolver combate e encerrar a partida pelas condições documentadas.

## Critérios de aceitação

- [ ] Testes cobrem ataque bloqueado, dano direto e derrota de criaturas (§6).
- [ ] Testes distinguem vitória por 0 PV e tentativa de compra de baralho vazio (§1).

## Notas técnicas

Ver [especificação inicial](../../../../ETHER_GAME_SPEC.md).

## Dependências

- [ciclo-de-turnos](ciclo-de-turnos.md)
