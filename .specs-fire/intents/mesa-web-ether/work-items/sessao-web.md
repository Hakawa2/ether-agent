---
id: sessao-web
title: Conectar a sessão de partida à UI
intent: mesa-web-ether
complexity: medium
mode: confirm
status: completed
depends_on:
  - base-frontend
  - turno-zero
created: 2026-11-27
run_id: run-agent-ether-011
completed_at: 2026-11-27T22:42:34.136Z
---

# Conectar a sessão de partida à UI

## Descrição

Criar um adaptador local entre navegador e motor para iniciar a sessão, consultar a visão autorizada e submeter ações.

## Critérios de aceitação

- [ ] A sessão usa Novo Delírio e NecroLock e entrega ao navegador somente a observação e as ações do jogador local.
- [ ] Testes verificam que a mão adversária, a ordem dos baralhos e a identidade das cartas adversárias ocultas ficam fora da resposta.
- [ ] O motor revalida ações e rejeita as ilegais sem alterar o estado.

## Notas técnicas

Reutilizar o motor existente e manter o estado completo fora do navegador.

## Dependências

- [base-frontend](base-frontend.md)
- [turno-zero](../../partida-completa-no-terminal/work-items/turno-zero.md)
