---
id: mesa-web-ether
title: Jogar Éther na mesa web
status: in_progress
created: "2026-11-27"
---

# Jogar Éther na mesa web

## Objetivo

Jogar no navegador com o motor atual. A primeira entrega cobre a mão inicial, o mulligan e o Turno 0. A partida completa acompanha a conclusão do motor.

## Usuário e problema

O jogador precisa de uma mesa visual para treinar Éther em casa e verificar as ações legais sem operar a CLI.

## Critérios de sucesso

- Renderizar os campos dos dois jogadores conforme o §3 do manual local.
- Abrir uma sessão e jogar da mão inicial até o fim do Turno 0 por clique ou teclado.
- Preservar a separação entre estado completo e observação do jogador.
- Validar a UI com Vitest e React Testing Library.
- Estender a experiência até o fim da partida depois de validar a partida integrada no terminal.

## Restrições

- Implementar em `frontend/` com React, Vite e TypeScript, com comandos acessíveis na raiz.
- O motor decide a legalidade e executa as ações.
- A primeira entrega usa Novo Delírio e NecroLock. Na demonstração, NecroLock mantém a mão e encerra a preparação automaticamente, com indicação na tela.
- A primeira interação usa clique e teclado.

## Referências

- [Contexto do projeto](../../../ETHER_CODEX_CONTEXT.md)
- [Manual local](../../../.agents/skills/ether-rules/references/rules_manual.md)
- [Matriz de regras](../../../doc/matriz-regras.md)
