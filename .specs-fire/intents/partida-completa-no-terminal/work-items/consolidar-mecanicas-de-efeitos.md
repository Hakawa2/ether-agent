---
id: consolidar-mecanicas-de-efeitos
title: "Consolidar as mecânicas de efeitos"
intent: partida-completa-no-terminal
complexity: medium
mode: confirm
status: pending
depends_on: [mapear-efeitos-de-ativacao, mapear-armadilhas]
created: "2026-11-27T22:48:54Z"
---

# Consolidar as mecânicas de efeitos

## Descrição

Consolidar os padrões compartilhados para orientar o resolvedor e a interface de escolhas.

## Critérios de aceitação

- [ ] Verificar que todos os 70 registros estão mapeados ou têm pendência explícita com o que falta confirmar.
- [ ] Resumir por mecânica as ações automáticas, as escolhas da UI e os cenários de aceitação, incluindo visibilidade das informações e prioridade quando aplicável.

## Notas técnicas

Usar o [catálogo](../../../../jsons/todas-cartas.json), a [especificação](../../../../ETHER_GAME_SPEC.md) e a [matriz de regras](../../../../doc/matriz-regras.md). O texto da carta fundamenta o mapeamento. Usar `effect_data` como auxílio à revisão.

## Dependências

- [mapear-efeitos-de-ativacao](mapear-efeitos-de-ativacao.md)
- [mapear-armadilhas](mapear-armadilhas.md)
