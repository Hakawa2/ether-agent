---
id: turno-zero
title: Preparar a partida e executar o Turno 0
intent: partida-completa-no-terminal
complexity: medium
mode: confirm
status: completed
depends_on:
  - sessao-e-mulligan
created: 2026-11-27T21:30:39Z
run_id: run-agent-ether-006
completed_at: 2026-11-27T22:03:50.109Z
---

# Preparar a partida e executar o Turno 0

## Descrição

Executar iniciativa e preparação pelo motor.

## Critérios de aceitação

- [ ] Cenários verificam iniciativa, zonas, slots e jogadas permitidas na preparação (§§3–5).
- [ ] Compra de turno e ataque são rejeitados no Turno 0.

## Notas técnicas

Ver [especificação inicial](../../../../ETHER_GAME_SPEC.md).

## Dependências

- [sessao-e-mulligan](sessao-e-mulligan.md)
