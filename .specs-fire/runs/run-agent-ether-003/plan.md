---
run: run-agent-ether-003
work_item: organizar-repositorio
intent: partida-completa-no-terminal
mode: confirm
checkpoint: plan
---

# Plano de reorganização

- Mover para `cards/` as pastas de arquétipos e a pasta de cartas utilitárias, mantendo seu conteúdo e as edições locais.
- Mover para `jsons/` o catálogo, as coleções e os decks avulsos. Guardar os decks de teste em `jsons/playtest/` para preservar sua origem.
- Mover `src/`, `tests/` e `tsconfig.json` para `backend/`. Manter os scripts no pacote da raiz e direcionar a compilação para `backend/dist/`. Reservar `frontend/` com um arquivo de controle de versão.
- Atualizar referências ativas e regras de ignore. Preservar os diretórios de configuração e o histórico do FIRE. Manter os arquivos do simulador legado para a exclusão pelo usuário.

## Verificação

- Conferir os destinos e comparar hashes dos dados antes e depois do movimento.
- Executar `npm run build`, `npm start` e `npm test` da raiz.
- Conferir os links e caminhos alterados.
