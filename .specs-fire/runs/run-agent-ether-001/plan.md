---
run: run-agent-ether-001
work_item: base-node
intent: partida-completa-no-terminal
mode: autopilot
checkpoint: none
---

# Plano de implementação

Criar um pacote npm privado com TypeScript em modo estrito, Node.js e Vitest. Separar os pontos de entrada do motor e do terminal.

| Arquivo | Finalidade |
| --- | --- |
| `package.json`, `package-lock.json`, `tsconfig.json` | Scripts, dependências reproduzíveis e compilação |
| `src/engine/index.ts`, `src/cli.ts` | Pontos de entrada separados |
| `tests/cli.test.ts` | Verificação da abertura do terminal usando a saída compilada |
| `.gitIgnore` | Ignorar dependências, saídas e dependência auxiliar do FIRE |

Validar com `npm run build`, `npm start` e `npm test`.
