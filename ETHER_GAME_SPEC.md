# Éther Training Arena — Especificação inicial

Rascunho para revisão. O objetivo é permitir que um jogador treine em casa uma partida completa de Éther TCG contra um adversário local, com jogadas legais e informações ocultas preservadas.

## Inventário das fontes

| Fonte | Uso |
| --- | --- |
| [Manual de regras](.agents/skills/ether-rules/references/rules_manual.md) | Referência normativa local para a coleção Eras Místicas. O PDF `doc/how_2_p.pdf` citado em `AGENTS.md` não foi localizado. A edição do manual aplicável ao Nacional ainda precisa ser confirmada. |
| [Skills de Éther](.agents/skills/) | Procedimentos derivados do manual para regras gerais, turnos, evolução e interpretação de efeitos. |
| [Catálogo](jsons/todas-cartas.json) e [pastas por arquétipo](cards/) | O catálogo contém 520 registros. Os textos e campos identificam as cartas e suas condições. Versões e eventuais divergências devem ser conferidas para as cartas escolhidas. |
| [Contexto do projeto](ETHER_CODEX_CONTEXT.md) | Objetivos do jogador, proposta de arquitetura e etapas de desenvolvimento. |

## Regras documentadas e critérios de aceitação iniciais

A [matriz de regras](doc/matriz-regras.md) registra cenários verificáveis, referências, cobertura prevista e pendências por regra.

## Automação de ativações e armadilhas

A cobertura deve alcançar todos os Efeitos de Ativação e Armadilhas do catálogo. Os decks iniciais validam a integração com uma partida. Cada registro deve ter uma definição revisada a partir do texto da carta ou uma pendência com a informação necessária para implementá-lo.

O motor oferece as ativações legais na janela atual. Ativações opcionais dependem da decisão do jogador. Ao ativar, o motor executa automaticamente as etapas determinadas pelas regras. Se precisar de uma decisão, como escolher um alvo, uma opção ou cartas para descarte, publica uma solicitação com identificador, jogador responsável, opções legais e quantidade permitida. Cada jogador recebe somente as opções que pode conhecer. A UI apresenta a escolha, devolve os identificadores selecionados e o motor revalida e continua a resolução. Uma escolha obrigatória com uma única opção legal pode ser aplicada automaticamente.

As escolhas normais do jogador incluem baixar cartas, declarar atacantes e bloqueadores, decidir se ativa efeitos opcionais e resolver escolhas previstas nas cartas. Compra por efeito, movimentação entre zonas, alterações de PV, prioridades e descarte da fonte são aplicados pelo motor conforme a definição. O limite compartilhado de colocação continua valendo para Terreno, Pilha, Selo, Armadilha e Efeito de Ativação.

Exemplo do catálogo. Em Abraço da Noite, o motor oferece apenas criaturas NV1 adversárias elegíveis. Depois da escolha válida, envia o alvo ao Éther e aplica a perda de 2 PV como ações dependentes. Em seguida, descarta a fonte. A UI usa o mesmo fluxo de seleção para qualquer efeito com alvo.

Os exemplos pressupõem que nenhum efeito de carta altere a regra geral. As referências por seção apontam para o manual local acima.

| Referência | Comportamento verificável |
| --- | --- |
| §1 e skill `ether-rules` | Cada jogador começa com 20 PV e tem teto de 40 PV. O oponente vence quando um jogador chega a 0 PV ou precisa comprar e não há carta no baralho. Ter baralho vazio antes de uma compra não encerra a partida por si só. |
| §1 | Aceitar baralhos de 36 a 60 cartas. Rejeitar a quarta cópia com o mesmo nome, exceto para Pilhas, respeitando o tamanho total do baralho. |
| §3 | Na colocação normal de criaturas, preencher os quatro slots da esquerda para a direita. O campo também tem quatro slots de efeitos/Pilhas, slot de Terreno e zonas de baralho, descarte e Éther. |
| §§4–5 | A mão inicial tem seis cartas. Até três mulligans devolvem a mão, reembaralham e geram mãos de cinco, quatro e três cartas. No Turno 0 não há compra de turno nem ataque, e a contagem para evolução começa no Turno 1. |
| §6 | Criatura que entra ativa pode atacar no mesmo turno. Criaturas em combate bloqueado trocam dano simultaneamente. Ataque não bloqueado causa dano direto ao defensor. Uma criatura sobrevivente mantém o dano recebido. |
| §§7 e 9 | A carta de evolução passa ao menos um turno em preparação e a evolução exige a condição da carta. A derrota por dano descarta todas as cartas da criatura empilhada. O descarte direto remove a carta do topo e reativa a anterior. |
| §8 | Cenários com efeitos simultâneos devem respeitar a ordem documentada de prioridade, incluindo Terrenos antes de Instantâneas e Armadilhas. |

## Questões para revisão

- Confirmar a edição oficial e eventuais erratas ou regras específicas do Nacional.
- Definir os dois decks iniciais a partir do catálogo e auditar cada carta, incluindo requisitos de evolução, janelas de ativação, alvos e efeitos que interagem entre si.
- Confirmar o desempate entre efeitos simultâneos de mesma prioridade caso as fontes não o resolvam para os decks escolhidos.

## Proposta técnica para a primeira entrega

Implementar um motor novo e validar uma partida completa no terminal com dois decks fixos e um subconjunto de cartas auditado. O motor controla o estado, gera as ações legais e revalida cada escolha antes de aplicá-la. Testes usam aleatoriedade reproduzível e apontam para a seção do manual ou o texto da carta que fundamenta o resultado esperado.

A mesa visual vem depois dessa passagem pelo terminal. O adversário recebe a observação disponível ao seu jogador e os identificadores das ações legais. A mão adversária e a ordem oculta do baralho ficam no estado do motor. A heurística serve de referência e de fallback legal quando a LLM local via Ollama falhar, responder com uma opção inválida ou exceder o tempo limite. A escolha da stack e do modelo local fica para decisões posteriores.

## Complemento proposto para `AGENTS.md`

- Para mudanças no simulador, fundamente a regra no manual ou no texto da carta e associe cada comportamento implementado a um cenário verificável. Registre lacunas nesta especificação para revisão.
- Mantenha o motor como autoridade sobre o estado e a legalidade das ações. Envie a cada controlador somente a observação permitida e revalide a ação escolhida antes de executá-la.
