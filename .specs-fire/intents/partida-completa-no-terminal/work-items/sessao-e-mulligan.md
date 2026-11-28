---
id: sessao-e-mulligan
title: Abrir uma sessão e implementar mulligan
intent: partida-completa-no-terminal
complexity: medium
mode: confirm
status: completed
depends_on:
  - decks-e-catalogo
created: 2026-11-27T21:30:39Z
run_id: run-agent-ether-005
completed_at: 2026-11-27T21:59:27.175Z
---

# Abrir uma sessão e implementar mulligan

## Descrição

Entregar a primeira demonstração interativa do terminal pela interface de aplicação.

## Critérios de aceitação

- [ ] A sessão abre com seis cartas por jogador e mostra somente a mão do jogador da sessão.
- [ ] O comando `/mulligan` devolve a mão, reembaralha e compra cinco, quatro e três cartas sucessivamente (§4).
- [ ] A quarta tentativa é rejeitada sem alterar o estado e uma semente permite reproduzir o cenário.

## Notas técnicas

O terminal chama a interface local em TypeScript prevista para atender à futura UI.

## Dependências

- [decks-e-catalogo](decks-e-catalogo.md)
