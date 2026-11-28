# Turno 0

Execute `npm run build` e `npm start -- --seed 42`. Digite `/manter`, `/baixar 4`, `/baixar 4`, `/baixar 1` e `/encerrar`. A lista é renumerada conforme as cartas saem da mão. A demonstração faz o NecroLock manter a mão e encerrar a preparação quando recebe a vez.

O motor usa D6 reproduzível, alterna ações e entrega a iniciativa ao Turno 1 com contadores zerados. Efeitos registrados durante a preparação ficam pendentes para o resolvedor. A matriz registra as convenções locais de iniciativa e alternância.

`npm test` passou com 18 testes.
