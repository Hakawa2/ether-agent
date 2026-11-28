---
id: mulligan-web
title: Exibir a mão inicial e permitir mulligan
intent: mesa-web-ether
complexity: medium
mode: confirm
status: completed
depends_on:
  - playmat-dois-jogadores
  - sessao-web
created: 2026-11-27
run_id: run-agent-ether-013
completed_at: 2026-11-27T22:55:15.257Z
---

# Exibir a mão inicial e permitir mulligan

## Descrição

Conectar a mão inicial e as ações Mulligan e Manter mão à sessão.

## Critérios de aceitação

- [ ] A UI exibe seis cartas iniciais e permite a sequência de tamanhos 6, 5, 4 e 3.
- [ ] Após a terceira troca ou ao manter a mão, a ação de mulligan fica indisponível conforme a sessão.
- [ ] Testes verificam os comandos por clique e teclado e a atualização da observação.

## Notas técnicas

Referência no §4 do manual e no cenário 04.02 da matriz.

## Dependências

- [playmat-dois-jogadores](playmat-dois-jogadores.md)
- [sessao-web](sessao-web.md)
