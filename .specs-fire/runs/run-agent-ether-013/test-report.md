# Verificação

- Build do frontend e cinco testes de UI passaram. Os cenários cobrem clique, Enter, Espaço, mão com duplicatas, o limite de três trocas e atualização após conflito.
- Os 62 testes do back-end passaram.
- Uma sessão HTTP real verificou a sequência 6 → 5 → 4 → 3, rejeitou a quarta troca e avançou ao Turno 0 ao manter a mão.
