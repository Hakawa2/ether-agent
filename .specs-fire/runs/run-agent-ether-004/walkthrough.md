# Catálogo e decks iniciais

O módulo `backend/src/decks.ts` carrega Novo delírio e NecroLock, com 36 cartas cada. Ele retorna o nome, o total e as entradas resolvidas com quantidade e registro do catálogo.

A [auditoria](../../../doc/auditoria-decks-iniciais.md) relaciona 30 IDs distintos aos cenários da matriz. A próxima tarefa, sessão e mulligan, pode usar `loadInitialDecks()` para obter as listas iniciais.

Foram aprovados 13 testes. Dúvidas de efeitos e evoluções permanecem registradas para revisão quando forem implementadas.
