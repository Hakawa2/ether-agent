---
id: playmat-dois-jogadores
title: Renderizar o playmat dos dois jogadores
intent: mesa-web-ether
complexity: medium
mode: confirm
status: completed
depends_on:
  - base-frontend
created: 2026-11-27
run_id: run-agent-ether-010
completed_at: 2026-11-27T22:35:32.126Z
---

# Renderizar o playmat dos dois jogadores

## Descrição

Criar um componente de campo reutilizável, com adversário acima e jogador local abaixo.

## Critérios de aceitação

- [ ] Cada campo tem quatro slots de Criaturas ordenados da esquerda para a direita, quatro slots de Efeitos e Pilhas abaixo e um Terreno à esquerda.
- [ ] Baralho, Descarte e Éther aparecem como zonas distintas.
- [ ] Cartas adversárias ocultas aparecem pelo verso. Força/Vida atual fica no canto inferior direito e turnos em campo no superior esquerdo quando fornecidos pelo motor.
- [ ] Testes de componente verificam os slots, as zonas, os marcadores e a ocultação.

## Notas técnicas

Referência normativa no §3 do manual local. Usar dados de teste para renderizar as observações.

## Dependências

- [base-frontend](base-frontend.md)
