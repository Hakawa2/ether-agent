---
id: partida-completa-web
title: Jogar uma partida completa na mesa
intent: mesa-web-ether
complexity: high
mode: validate
status: pending
depends_on: [turno-zero-web, partida-integrada]
created: "2026-11-27"
---

# Jogar uma partida completa na mesa

## Descrição

Conectar o ciclo de turnos, combate, evolução, efeitos e vitória já verificados no motor.

## Critérios de aceitação

- [ ] Uma partida completa termina pela UI com as ações e resultados do motor.
- [ ] A mesa apresenta atualizações de fase, campo, PV e resultado sem expor dados ocultos.

## Notas técnicas

Gerar design e validar o plano no modo Validate quando as dependências estiverem concluídas.

## Dependências

- [turno-zero-web](turno-zero-web.md)
- [partida-integrada](../../partida-completa-no-terminal/work-items/partida-integrada.md)
