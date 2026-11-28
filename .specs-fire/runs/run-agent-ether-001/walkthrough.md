---
run: run-agent-ether-001
work_item: base-node
intent: partida-completa-no-terminal
mode: autopilot
---

# Base Node do Éther Training Arena

O pacote privado roda com Node.js 24 ou superior e compila TypeScript em modo estrito. `src/cli.ts` abre o terminal. `src/engine/index.ts` reserva a entrada do motor para as próximas tarefas.

## Arquivos

- `package.json` e `package-lock.json` configuram scripts e dependências. O lockfile registra TypeScript 6.0.3, tipos de Node 24.19.4, Vitest 4.1.12 e YAML 2.9.1.
- `tsconfig.json` compila o código de `src/` para `dist/`.
- `tests/cli.test.ts` executa a saída compilada da CLI e verifica a mensagem de inicialização.
- `.gitIgnore` exclui dependências, saídas compiladas e o diretório temporário de instalação do FIRE.

## Verificação

Em uma cópia nova, execute `npm ci`. Depois execute `npm test` para compilar e rodar o teste e `npm start` para abrir o terminal compilado.

O script de inicialização do FIRE precisou do pacote YAML antes da criação da run. A dependência foi instalada temporariamente e depois incluída nas dependências de desenvolvimento para as próximas execuções.
