---
id: ciclo-de-turnos
title: Executar o ciclo de turnos
intent: partida-completa-no-terminal
complexity: medium
mode: confirm
status: completed
depends_on:
  - turno-zero
created: 2026-11-27T21:30:39Z
run_id: run-agent-ether-007
completed_at: 2026-11-27T22:13:27.495Z
---

# Executar o ciclo de turnos

## Descrição

Implementar o fluxo de turnos e sua lista de ações legais.

## Critérios de aceitação

- [ ] O motor controla compra, preparação e transição e aplica os limites de jogada (§6).
- [ ] Uma ação inválida é rejeitada sem alterar o estado.

## Notas técnicas

Ver [especificação inicial](../../../../ETHER_GAME_SPEC.md).

## Dependências

- [turno-zero](turno-zero.md)
