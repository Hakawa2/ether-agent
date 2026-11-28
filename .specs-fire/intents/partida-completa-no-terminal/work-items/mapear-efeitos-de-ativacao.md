---
id: mapear-efeitos-de-ativacao
title: "Mapear os 67 Efeitos de Ativação"
intent: partida-completa-no-terminal
complexity: medium
mode: confirm
status: pending
depends_on: [inventariar-ativacoes-armadilhas]
created: "2026-11-27T22:48:54Z"
---

# Mapear os 67 Efeitos de Ativação

## Descrição

Mapear as regras dos Efeitos de Ativação e agrupar comportamentos reutilizáveis.

## Critérios de aceitação

- [ ] Cada registro documenta, quando aplicável, janela, restrições, responsável pela escolha, alvos, quantidades, custos, ordem das ações e destino da fonte.
- [ ] Etiquetar por mecânica e vincular versões equivalentes apenas após comparar o texto. Registrar divergências e lacunas por ID.

## Notas técnicas

Usar o [catálogo](../../../../jsons/todas-cartas.json), a [especificação](../../../../ETHER_GAME_SPEC.md) e a [matriz de regras](../../../../doc/matriz-regras.md). O texto da carta fundamenta o mapeamento. Usar `effect_data` como auxílio à revisão.

## Dependências

- [inventariar-ativacoes-armadilhas](inventariar-ativacoes-armadilhas.md)
