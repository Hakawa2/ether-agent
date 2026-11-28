---
run: run-agent-ether-006
work_item: turno-zero
intent: partida-completa-no-terminal
mode: confirm
checkpoint: plan
---

# Plano de implementação do Turno 0

## Fluxo

- Reaproveitar a abertura com os dois decks e as visões por jogador. Registrar a iniciativa por D6 reproduzível e encerrar o mulligan quando ambos mantiverem a mão.
- Modelar a preparação e as zonas do playmat. Validar uma NV1 ativa no primeiro slot, uma evolução virada para baixo e uma escolha entre Terreno, Pilha ou carta de preparação. Ocultar a identidade das cartas viradas para baixo na visão adversária.
- Validar a categoria de Instantâneas e o limite de três cartas de mesmo nome em uma jogada. Encaminhar efeitos de entrada, Sinergias e Instantâneas ao fluxo de resolução. Registrar interações que dependem do item de efeitos e prioridades, sem tratá-las como resolvidas.
- Rejeitar compra de turno e ataque durante a preparação. Entregar o estado pronto para o Turno 1 com contadores de evolução ainda zerados.
- Expor no terminal as opções de preparação e encerramento para demonstrar o fluxo com os dois decks.

## Decisões para confirmação

- **P03, iniciativa**. Proposta para a demonstração local: repetir as rolagens em caso de empate. O vencedor abre a preparação e inicia o Turno 1, seguindo a leitura mais direta da skill de turnos. A possibilidade de ceder a iniciativa segue pendente de confirmação oficial.
- **P04, alternância**. Proposta para a demonstração local: alternar uma ação por vez, permitir que cada jogador encerre sua própria preparação e concluir o Turno 0 quando ambos encerrarem. Validar a duração necessária para ativar evoluções no item de evoluções.

## Arquivos e verificação

Atualizar o motor e a CLI em `backend/src/`, adicionar cenários em `backend/tests/` e registrar as convenções em relação à matriz. Executar `npm test` e demonstrar no terminal a iniciativa, a preparação e a entrega ao Turno 1. Verificar slots, limites, cartas ocultas e rejeição sem mudança de estado.
