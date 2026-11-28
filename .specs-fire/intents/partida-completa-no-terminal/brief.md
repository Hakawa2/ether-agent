---
id: partida-completa-no-terminal
title: Jogar uma partida completa no terminal
status: in_progress
created: "2026-11-27T18:15:19-03:00"
---

# Jogar uma partida completa no terminal

## Objetivo

Validar a base da Arena com uma partida completa de Éther TCG no terminal, usando dois decks fixos e regras verificadas.

## Usuário e problema

O jogador classificado para o Nacional precisa treinar em casa quando não consegue ir à loja. Esta etapa valida a aplicação das regras antes de adicionar mesa visual e adversário por LLM.

## Critérios de sucesso

- Completar uma partida desde a preparação até uma condição de vitória documentada.
- Aceitar somente ações legais e mostrar a cada jogador apenas as informações permitidas pelas regras.
- Cobrir as regras e interações usadas pelos dois decks com testes reproduzíveis ligados ao manual ou às cartas.

## Restrições

- Desenvolver um motor novo seguindo a [especificação inicial](../../../ETHER_GAME_SPEC.md).
- Documentar lacunas nas fontes antes de implementar as interações afetadas.
- Entregar a primeira etapa no terminal, com UI e integração Ollama previstas para etapas posteriores.

## Pendências

Escolher e auditar os dois decks a partir do catálogo. Confirmar a edição do manual aplicável ao Nacional.
