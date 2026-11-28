---
id: mapear-armadilhas
title: "Mapear as 3 Armadilhas"
intent: partida-completa-no-terminal
complexity: medium
mode: confirm
status: pending
depends_on: [inventariar-ativacoes-armadilhas]
created: "2026-11-27T22:48:54Z"
---

# Mapear as 3 Armadilhas

## Descrição

Mapear Ressurreição, Véu da Guardiã e Homem do Saco.

## Critérios de aceitação

- [ ] Os três registros identificam as janelas próprias e adversárias, as escolhas, a execução e a prioridade quando documentadas.
- [ ] Registrar divergências e ambiguidades, incluindo o efeito incompleto de Véu da Guardiã.

## Notas técnicas

Usar o [catálogo](../../../../jsons/todas-cartas.json), a [especificação](../../../../ETHER_GAME_SPEC.md) e a [matriz de regras](../../../../doc/matriz-regras.md). O texto da carta fundamenta o mapeamento. Usar `effect_data` como auxílio à revisão.

## Dependências

- [inventariar-ativacoes-armadilhas](inventariar-ativacoes-armadilhas.md)
