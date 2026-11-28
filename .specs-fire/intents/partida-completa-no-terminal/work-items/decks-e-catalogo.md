---
id: decks-e-catalogo
title: Definir os decks e carregar o catálogo
intent: partida-completa-no-terminal
complexity: medium
mode: confirm
status: completed
depends_on:
  - base-node
  - mapear-regras
created: 2026-11-27T21:30:39Z
run_id: run-agent-ether-004
completed_at: 2026-11-27T21:56:19.920Z
---

# Definir os decks e carregar o catálogo

## Descrição

Selecionar e auditar dois decks do catálogo e validar a entrada do motor.

## Critérios de aceitação

- [ ] Os dois decks fixos carregam com cartas identificadas e efeitos e interações auditados.
- [ ] Testes cobrem os limites de 36 a 60 cartas e três cópias por nome, com exceção para Pilhas (§1).

## Notas técnicas

Ver [especificação inicial](../../../../ETHER_GAME_SPEC.md).

## Dependências

- [base-node](base-node.md)
- [mapear-regras](mapear-regras.md)
