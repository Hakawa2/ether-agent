---
id: turno-zero-web
title: Jogar o Turno 0 por cliques
intent: mesa-web-ether
complexity: medium
mode: confirm
status: completed
depends_on:
  - mulligan-web
created: 2026-11-27
run_id: run-agent-ether-014
completed_at: 2026-11-27T22:59:56.297Z
---

# Jogar o Turno 0 por cliques

## Descrição

Permitir seleção de cartas, destinos legais e encerramento da preparação.

## Critérios de aceitação

- [ ] A tela mostra iniciativa, jogador da vez e as ações oferecidas pelo motor, com seleção por clique e teclado.
- [ ] Terrenos e Pilhas permitem escolher o lado quando a ação é legal. Cartas em preparação permanecem ocultas para o adversário.
- [ ] A demonstração usa NecroLock para o jogador local e informa que Novo Delírio mantém a mão e encerra sua preparação automaticamente.
- [ ] Um cenário integrado inicia a sessão, realiza mulligan, baixa carta legal e confirma a chegada ao Turno 1.

## Notas técnicas

Referência no §5 e cenários 05.01 a 05.04. Mostrar efeitos pendentes de forma explícita.

## Dependências

- [mulligan-web](mulligan-web.md)
