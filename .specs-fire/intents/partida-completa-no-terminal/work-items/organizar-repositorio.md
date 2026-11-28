---
id: organizar-repositorio
title: Organizar o repositório e manter comandos na raiz
intent: partida-completa-no-terminal
complexity: medium
mode: confirm
status: completed
depends_on:
  - base-node
created: 2026-11-27
run_id: run-agent-ether-003
completed_at: 2026-11-27T21:48:17.386Z
---

# Organizar o repositório e manter comandos na raiz

## Descrição

Reorganizar a base Node já concluída e os dados de cartas.

## Critérios de aceitação

- [ ] As pastas completas dos arquétipos ficam em `cards/`, com seus JSONs e materiais associados. O catálogo, os arquivos de coleção e os decks avulsos ficam em `jsons/`.
- [ ] O código do motor, a CLI, os testes e a configuração TypeScript ficam em `backend/`. `frontend/` fica reservado para a futura UI.
- [ ] `package.json` e `package-lock.json` ficam na raiz. Executar `npm run build`, `npm start` e `npm test` da raiz reproduz a validação da base Node.
- [ ] As referências ativas no `AGENTS.md`, na especificação e nos guias afetados apontam para os novos caminhos. As alterações locais nos dados são preservadas.

## Notas técnicas

Manter o caminho `.specsmd/` esperado pelas skills e pelos scripts do FIRE. O frontend ganha comandos quando a UI for criada.

## Dependências

- [base-node](base-node.md)
