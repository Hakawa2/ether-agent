---
run: run-agent-ether-007
work_item: ciclo-de-turnos
intent: partida-completa-no-terminal
mode: confirm
checkpoint: plan
---

# Plano do ciclo de turnos

- Reaproveitar o estado entregue pelo Turno 0. O jogador com iniciativa começa o Turno 1. Cada jogador compra uma carta do topo ao iniciar sua vez.
- Expor preparação e transição no estado e na visão autorizada. Após passar, abrir a transição para quem recebe a vez. Incrementar o número do turno compartilhado após os dois jogadores concluírem suas respectivas vezes.
- Reiniciar os limites de colocação no começo da vez de cada jogador. Preservar a jogada compartilhada entre Terreno, Pilha, Efeito de Ativação, Armadilha e Selo e a jogada própria de Instantâneas.
- Registrar o início após a compra e o fim ao passar, preparando as janelas para efeitos. O fluxo ao declarar ataque e a resolução de combate, evoluções e efeitos continuam nos work items próprios. Em caso de baralho vazio, preservar a tentativa para o tratamento da condição de vitória.
- Atualizar a CLI e verificar a primeira compra, a troca de jogador, os limites reiniciados, a contagem compartilhada e a rejeição de ações fora da janela sem alterar o estado. Rodar `npm test` e demonstrar o fluxo no terminal.
