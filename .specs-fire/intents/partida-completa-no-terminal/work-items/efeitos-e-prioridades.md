---
id: efeitos-e-prioridades
title: Resolver efeitos e prioridades
intent: partida-completa-no-terminal
complexity: high
mode: validate
status: completed
depends_on:
  - ciclo-de-turnos
created: 2026-11-27T21:30:39Z
run_id: run-agent-ether-009
completed_at: 2026-11-27T22:42:57.051Z
---

# Resolver efeitos e prioridades

## Descrição

Implementar um resolvedor orientado a dados para mecânicas compartilhadas e migrar três efeitos existentes como prova de integração. Usar os decks iniciais como cenários de regressão para a coleção.

## Critérios de aceitação

- [ ] O motor executa definições tipadas para compra, descarte da fonte, descarte selecionado da mão, envio ao Éther e alteração de PV. Valida janelas e escolhas antes de alterar o estado.
- [ ] Recuperação Óssea, Viajante do Éther e Abraço da Noite usam o mesmo resolvedor. Testes verificam ações dependentes, ações sucessivas e uma definição genérica sem um novo ramo por carta no motor.
- [ ] A prioridade, a informação oculta e a regressão da colocação compartilhada são preservadas. Definições incompletas ou incompatíveis e dúvidas de arbitragem ficam registradas para revisão.

## Notas técnicas

Ver [especificação inicial](../../../../ETHER_GAME_SPEC.md) e [design aprovado no primeiro checkpoint](efeitos-e-prioridades-design.md).

## Dependências

- [ciclo-de-turnos](ciclo-de-turnos.md)
