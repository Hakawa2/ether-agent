# Reorganização do repositório

- `cards/` contém os arquétipos, cartas utilitárias e materiais associados.
- `jsons/` contém o catálogo e dados avulsos. Decks de teste ficam em `jsons/playtest/`.
- `backend/` contém o código, testes e configuração TypeScript. `frontend/` está reservado para a UI.
- O pacote e o lockfile continuam na raiz para executar build, terminal e testes.

Os 41 arquivos movidos tiveram seus SHA-256 conferidos. Foram atualizados o pacote da raiz, o ignore, as referências da especificação, o AGENTS.md, os caminhos de dados dos guias e do script de playtest e o utilitário Gemini. O utilitário agora resolve os IDs da coleção pelo catálogo.

`npm run build`, `npm start`, `npm test` e a execução do utilitário de coleção passaram. O simulador legado não foi executado.
