---
id: inventariar-ativacoes-armadilhas
title: Inventariar Efeitos de Ativação e Armadilhas
intent: partida-completa-no-terminal
complexity: low
mode: autopilot
status: completed
depends_on: []
created: 2026-11-27T22:48:54Z
run_id: run-agent-ether-012
completed_at: 2026-11-27T22:51:20.292Z
---

# Inventariar Efeitos de Ativação e Armadilhas

## Descrição

Gerar o inventário único dos registros do catálogo.

## Critérios de aceitação

- [ ] Criar `doc/inventario-ativacoes-armadilhas.md` com seções separadas para os 67 Efeitos de Ativação e as 3 Armadilhas.
- [ ] Cada um dos 70 IDs aparece exatamente uma vez. Cada entrada informa ID, número e nome do catálogo.

## Notas técnicas

Usar o [catálogo](../../../../jsons/todas-cartas.json), a [especificação](../../../../ETHER_GAME_SPEC.md) e a [matriz de regras](../../../../doc/matriz-regras.md). O texto da carta fundamenta o mapeamento. Usar `effect_data` como auxílio à revisão.

## Dependências

Nenhuma.
