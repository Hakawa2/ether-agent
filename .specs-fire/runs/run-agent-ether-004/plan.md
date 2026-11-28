---
run: run-agent-ether-004
work_item: decks-e-catalogo
intent: partida-completa-no-terminal
mode: confirm
checkpoint: plan
---

# Plano de implementação

## Abordagem

- Carregar `jsons/todas-cartas.json` e resolver `card_id` nos exports de Novo delírio e NecroLock. Preservar os arquivos originais.
- Ler a quantidade de cada linha pelo valor numérico exportado, validar quantidades inteiras positivas e calcular o total a partir das linhas. Validar 36 a 60 cartas e até três cópias por nome, inclusive quando houver IDs diferentes para o mesmo nome. Aplicar a exceção de Pilhas dentro do limite total.
- Expor pelo back-end as listas resolvidas para uso na tarefa de sessão e mulligan.
- Auditar as cartas dos dois decks pelos IDs do catálogo e relacionar efeitos, evoluções e interações à matriz. Registrar dúvidas e divergências.

## Arquivos previstos

| Caminho | Finalidade |
| --- | --- |
| `backend/src/` | Tipos e carregamento local de catálogo e decks |
| `backend/tests/` | Testes dos dois exports e dos limites de validação |
| `doc/auditoria-decks-iniciais.md` | Inventário por deck e interações relevantes |

## Verificação

Carregar os dois decks originais e verificar 36 cartas em cada. Cobrir os limites de 35, 36, 60 e 61 cartas, cópias por nome, exceção de Pilhas, ID desconhecido e quantidade inválida. Executar `npm test`.
