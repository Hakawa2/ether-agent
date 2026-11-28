# Matriz de regras do Éther TCG

Escopo: regras documentadas para Eras Místicas no [manual local](../.agents/skills/ether-rules/references/rules_manual.md) e nas skills de [regras](../.agents/skills/ether-rules/SKILL.md), [turnos](../.agents/skills/ether-turn-structure/SKILL.md), [evolução](../.agents/skills/ether-evolution-mechanics/SKILL.md) e [glossário](../.agents/skills/ether-glossary-keywords/SKILL.md). Os números de seção referem-se ao manual, salvo indicação de skill. Os cenários pressupõem a regra geral na ausência de texto de carta aplicável.

**Inicial** indica o comportamento previsto para a primeira partida. **Conforme decks** indica implementação inicial quando a auditoria identificar uma carta ou interação que o exija, com os demais cenários reservados à **Expansão**. **Pendente** indica uma questão sem resposta suficiente para fixar o comportamento. A matriz registra cobertura planejada.

| ID | Fonte | Cenário esperado | Cobertura |
| --- | --- | --- | --- |
| 01.01 | §1 | Inicializar ambos os jogadores com 20 PV e limitar ganho de vida a 40 PV. | Inicial |
| 01.02 | §1 | Reduzir o oponente a 0 PV declara vitória. Esvaziar o baralho só causa derrota quando o jogador precisa comprar. | Inicial |
| 01.03 | §1 | Aceitar 36 e 60 cartas, rejeitar 35 e 61. Rejeitar a quarta cópia de mesmo nome, exceto Pilha. Aceitar classes misturadas. | Inicial |
| 02.01 | §2.1 | Identificar NV1, NV2, NV3 e NVE e distinguir Força, Vida e requisitos impressos de evolução. | Inicial |
| 02.02 | §§2.1, 6 | Resolver habilidades de entrada, contínuas e de ativação conforme o texto. Uma Sinergia beneficia outras cartas da família e permanece após a saída da fonte. | Conforme decks |
| 02.03 | §2.2 | Colocar uma Pilha ativa em qualquer lado, salvo exceção textual de preparação. Usar Pilhas para condições de evolução, Efeitos ou Especiais. | Conforme decks |
| 02.04 | §§2.2, 9 | Manter Pilhas iguais de ambos os lados em seus respectivos slots. Contar ambos os lados para “no campo” e somente o próprio para “no seu campo”. | Conforme decks |
| 02.05 | §2.3 | Colocar Terreno em qualquer lado. Ao substituir o único Terreno daquele lado, descartar o anterior e retirar imediatamente os bônus da fonte removida. | Conforme decks |
| 02.06 | §2.4 e skill de turnos §4 | Colocar Efeito de Ativação virado para baixo. Permitir a ativação no próprio turno, na própria defesa e na transição do jogador que recebe a vez. Rejeitar as demais janelas adversárias. | Conforme decks |
| 02.07 | §2.5 e skill de turnos §4 | Colocar Armadilha virada para baixo. Além das janelas próprias, permitir ativação no turno rival depois da compra inicial, respeitando a proibição na defesa e transição adversárias. | Conforme decks |
| 02.08 | §2.6 | Ocupar slot de Pilha/Efeito com Selo. Contar eventos desde sua entrada. Cumprir a condição no prazo torna o efeito permanente. Expiração sem cumprir descarta o Selo. Quebra ou descarte remove o bônus. | Conforme decks |
| 03.01 | §3 | Preencher os quatro slots de criatura da esquerda para a direita. Colocar NV1 ativa e preparar NV2, NV3 ou NVE virada para baixo. | Inicial |
| 03.02 | §3 | Manter quatro slots de Efeitos/Pilhas, um de Terreno, descarte, baralho virado para baixo e zona do Éther por lado do playmat. | Inicial |
| 03.03 | §3 | Representar Força/Vida atual, modificadores e dano, bem como turnos em campo. Na mesa física, os marcadores ficam nos cantos inferior direito e superior esquerdo. | Inicial |
| 04.01 | §4 | Resolver a rolagem de iniciativa e registrar a ordem antes da preparação. Iniciar o Turno 1 após o Turno 0. | Inicial |
| 04.02 | §4 | Dar seis cartas a cada jogador. Em cada mulligan, devolver toda a mão, reembaralhar e comprar cinco, quatro e três cartas sucessivamente. Recusar o quarto. Na mesa física o adversário acompanha o reembaralhamento. | Inicial |
| 05.01 | §5 | Alternar a preparação dos jogadores, impedindo compra de turno e ataques. Iniciar a contagem de evolução no Turno 1. | Inicial |
| 05.02 | §5 | Permitir uma NV1 ativa no primeiro slot e uma evolução virada para baixo na preparação. | Inicial |
| 05.03 | §5 | Permitir uma escolha entre Terreno, Pilha ativa ou Efeito de Ativação, Armadilha ou Selo virado para baixo. | Inicial |
| 05.04 | §5 | Aceitar até três Instantâneas de mesmo nome em uma jogada da mão. Resolver imediatamente efeitos de entrada de Terrenos, criaturas e Sinergias. | Conforme decks |
| 06.01 | §6 e skill de turnos §3 | Comprar uma carta do topo no turno do jogador. Avançar a contagem compartilhada ao concluir as fases de ambos. | Inicial |
| 06.02 | §6 | Aplicar os limites de NV1 ou evolução, uma carta em preparação e uma escolha entre Terreno, Pilha, Efeito de Ativação, Armadilha e Selo. Aplicar as exceções de evolução do §7. | Inicial |
| 06.03 | §6 | Aceitar até três Instantâneas de mesmo nome da mão. Resolver efeitos de entrada, habilidades contínuas e acúmulo de Sinergias. Avaliar condições de evolução de criaturas ativas ou cartas preparadas. | Conforme decks |
| 06.04 | §6 | Declarar criaturas ativas como atacantes, inclusive as recém-entradas. O defensor escolhe criaturas ativas para bloquear. | Inicial |
| 06.05 | §6 | Aplicar dano simultâneo baseado em Força no combate bloqueado e dano ao jogador no ataque não bloqueado. Criatura derrotada vai ao descarte e sobrevivente conserva o dano. | Inicial |
| 06.06 | §6 e skill de turnos §§3–4 | Atualizar marcadores e turnos em campo, encerrar efeitos temporários e oferecer a janela de transição ao jogador que recebe a vez. | Inicial |
| 07.01 | §7 e skill de evolução §1 | Exigir ao menos um turno em preparação da carta de evolução e o cumprimento das condições impressas. A criatura base ativa pode receber a evolução sem preparação própria. | Conforme decks |
| 07.02 | §7 e skill de evolução §2 | Contar turnos completos da criatura base ativa a partir do Turno 1. | Conforme decks |
| 07.03 | §7 | Aceitar Pilhas já existentes quando o requisito pedir presença. Se o texto pedir que a criatura veja descarte ou derrota, contabilizar apenas eventos enquanto ela estiver ativa. | Conforme decks |
| 07.04 | §7 | Após evoluir uma NV1, permitir mais uma NV1 da mão. Se já baixou NV1, permitir evoluir outra criatura com os requisitos satisfeitos. Também permitir evoluir a NV1 recém-baixada se já cumprir os requisitos e a evolução estiver preparada pelo tempo exigido. | Conforme decks |
| 08.01 | §8 | Ordenar efeitos simultâneos por Terrenos, Instantâneas, Armadilhas, efeitos contínuos de criaturas e Selos contínuos, depois Efeitos ativados, Especiais, Efeitos de Ativação, Sinergias e Selos não contínuos. | Conforme decks |
| 09.01 | §9 | Reconhecer carta ativa pela face visível. Para “ao atacar ou ao defender”, exigir a escolha entre os momentos. | Conforme decks |
| 09.02 | §9 | “Coloque” move uma carta real da mão ao campo. “Crie” gera um marcador de Pilha e não dispara efeitos que exijam colocação. | Conforme decks |
| 09.03 | §9 | O controlador pode usar a criatura para atacar e bloquear. | Conforme decks |
| 09.04 | §9 | Chegar a 0 Vida por combate ou efeito derrota a criatura. Se estiver evoluída, todas as cartas empilhadas vão ao descarte e contam como descartes/derrotas. | Conforme decks |
| 09.05 | §9 | Descarte move ao cemitério. Respeitar a origem quando especificada e permitir mão ou campo quando omitida. Descarte direto de evoluída remove só o topo e reativa a carta anterior, com efeitos e Sinergias restaurados. | Conforme decks |
| 09.06 | §9 | Envio move permanentemente ao Éther a carta da origem especificada, incluindo mão, campo ou descarte. | Conforme decks |
| 09.07 | §9 | Imunidade a dano por Especial não impede dano por Efeito. Tratar as categorias conforme a carta. | Conforme decks |
| 09.08 | §9 | Disparar “início do turno” após a compra e reconhecer o gatilho de “fim do turno” ao declarar ataque ou passar a vez. Conferir a relação com o encerramento do §6. | Inicial |
| 09.09 | §9 | Representar Marca do Vazio conforme a carta. Manter Pesadelo separado por jogador. Para Presságio, disparar o efeito de revelação conforme a carta da mão ou do topo. | Conforme decks |
| 09.10 | §9 | Em Renascer/Substituir, descartar a base e trocar a carta no slot. Em Sequência/Despertar/Ascender, colocar a evolução sobre a anterior. | Conforme decks |
| 09.11 | §9 | Com “E”, falha de uma ação impede o conjunto. Com “DEPOIS”, a segunda ação resolve mesmo sem a primeira. Com “PARA”, só resolver o efeito se o custo obrigatório for cumprido. | Conforme decks |
| 09.12 | §9 | Com “Veja”, ignorar eventos anteriores à entrada ativa. “Ganhe 1 de vida” altera PV do jogador, enquanto “+1” altera Força/Vida da criatura. Vida Base permanece o valor impresso. | Conforme decks |

## Pendências e divergências

| ID | Fonte | Questão a resolver | Cobertura |
| --- | --- | --- | --- |
| P01 | Inventário da especificação | Confirmar a edição e erratas aplicáveis ao Nacional. O PDF citado no projeto segue pendente de confirmação. | Pendente |
| P02 | §§2 e 5–6 | A introdução fala em cinco tipos, mas há seis subseções e as Instantâneas aparecem no fluxo. Conferir a classificação no catálogo para os decks selecionados. | Pendente |
| P03 | §4 e skill de turnos §1 | A redação atribui ao vencedor do dado tanto a escolha da ordem quanto o início do Turno 1. Confirmar se pode ceder a iniciativa e como resolver empate na rolagem. | Pendente |
| P04 | §§4–7 | Confirmar a granularidade da alternância do Turno 0 e em que ponto se completa o primeiro turno da evolução preparada nessa fase. | Pendente |
| P05 | §§2.4–2.5, 6, 9 e skill de turnos §4 | Conciliar janelas de ativação com o gatilho de fim de turno ao declarar ataque, a resolução do combate e o encerramento administrativo. | Pendente |
| P06 | §§6–8 | Confirmar quais bloqueios múltiplos são permitidos e como desempatar efeitos simultâneos de mesma prioridade. | Pendente |
| P07 | §§1, 6 e 8 | Confirmar o resultado quando ambos atingem uma condição de derrota na mesma resolução. | Pendente |
| P08 | §§2.2, 2.6, 3 e 9 | Auditar nos textos das cartas a ocupação por marcadores de Pilha, o retorno a slots vazios após remoções e a contagem do prazo dos Selos. | Pendente |

A auditoria dos decks deve vincular o nome e a versão de cada carta aos IDs relevantes e atualizar a cobertura condicionada. As pendências devem manter a fonte e a decisão de revisão quando forem resolvidas.

### Convenções da demonstração local do Turno 0

Para P03, empates no D6 repetem a rolagem dos dois jogadores. O vencedor abre a preparação e inicia o Turno 1. Para P04, os jogadores alternam uma ação por vez até cada um encerrar sua preparação. Os contadores ficam em zero na entrega ao Turno 1. A confirmação oficial dos pontos em aberto segue registrada acima.
